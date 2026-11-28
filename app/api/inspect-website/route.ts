import { NextRequest, NextResponse } from "next/server";
import { checkRateLimit } from "@/lib/security/rateLimit";
import { WebsiteInspectSchema } from "@/schemas/luma";
import type {
  DiscoveredThirdParty,
  HttpHeaderAudit,
  WebsiteInspectionResult,
} from "@/types/luma";

function isPrivateOrLocalHostname(hostname: string): boolean {
  const host = hostname.toLowerCase();
  if (
    host === "localhost" ||
    host.endsWith(".local") ||
    host.endsWith(".internal") ||
    host === "::1" ||
    host === "[::1]"
  ) {
    return true;
  }
  if (/^127\./.test(host) || /^10\./.test(host) || /^192\.168\./.test(host)) {
    return true;
  }
  if (/^169\.254\./.test(host)) return true;
  const match172 = host.match(/^172\.(\d+)\./);
  if (match172) {
    const second = Number(match172[1]);
    if (second >= 16 && second <= 31) return true;
  }
  if (/^0\./.test(host) || /^fc00:|^fe80:/i.test(host)) {
    return true;
  }
  return false;
}

function getRootDomain(host: string): string {
  const parts = host.toLowerCase().replace(/^www\./, "").split(".");
  if (parts.length <= 2) return parts.join(".");
  return parts.slice(-2).join(".");
}

function classifyThirdPartyHost(
  host: string
): DiscoveredThirdParty["category"] {
  const h = host.toLowerCase();
  if (
    /google-analytics|googletagmanager|analytics|segment|mixpanel|amplitude|plausible|posthog|matomo|hotjar|clarity\.ms|sentry|datadog/.test(
      h
    )
  ) {
    return "Analytics / Telemetry";
  }
  if (
    /doubleclick|googlesyndication|googleadservices|facebook\.net|connect\.facebook|tiktok\.com|ads-twitter|snapchat|taboola|outbrain|criteo|adnxs|bing\.com/.test(
      h
    )
  ) {
    return "Advertising / Pixel";
  }
  if (
    /cloudflare|cloudfront|fastly|akamai|jsdelivr|unpkg|gstatic|googleapis|aws|azure|vercel|stackpath/.test(
      h
    )
  ) {
    return "CDN / Infrastructure";
  }
  if (/fonts\.|typekit|fontawesome|gravatar|vimeo|youtube|ytimg|twimg/.test(h)) {
    return "Fonts / Media";
  }
  return "External Resource";
}

export async function POST(request: NextRequest) {
  const clientIp = request.headers.get("x-forwarded-for") || "local";
  const rate = checkRateLimit(`inspect:${clientIp}`, 15, 60_000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Rate limit exceeded. Please wait before inspecting another website." },
      { status: 429 }
    );
  }

  try {
    const body = await request.json();
    const parsed = WebsiteInspectSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid website URL." },
        { status: 400 }
      );
    }

    let rawUrl = parsed.data.url.trim();
    if (!/^https?:\/\//i.test(rawUrl)) {
      rawUrl = `https://${rawUrl}`;
    }

    let target: URL;
    try {
      target = new URL(rawUrl);
    } catch {
      return NextResponse.json(
        { error: "Please enter a valid website domain or URL (e.g., https://github.com)." },
        { status: 400 }
      );
    }

    if (target.protocol !== "https:" && target.protocol !== "http:") {
      return NextResponse.json({ error: "Only HTTP/HTTPS URLs are allowed." }, { status: 400 });
    }

    if (isPrivateOrLocalHostname(target.hostname)) {
      return NextResponse.json(
        { error: "Private or local network addresses cannot be inspected." },
        { status: 400 }
      );
    }

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 7000);

    try {
      const res = await fetch(target.toString(), {
        method: "GET",
        signal: controller.signal,
        redirect: "follow",
        headers: {
          "User-Agent": "LUMA-Privacy-Inspector/2.0 (Educational Header & Link Check)",
          Accept: "text/html,application/xhtml+xml;q=0.9,*/*;q=0.8",
        },
      });

      const finalUrlObj = new URL(res.url || target.toString());
      if (isPrivateOrLocalHostname(finalUrlObj.hostname)) {
        return NextResponse.json(
          { error: "Redirect target blocked for network safety." },
          { status: 400 }
        );
      }

      const rawHtml = (await res.text()).slice(0, 320_000);
      const titleMatch = rawHtml.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
      const title = titleMatch
        ? titleMatch[1].replace(/\s+/g, " ").trim().slice(0, 140)
        : finalUrlObj.hostname;

      // Inspect real HTTP privacy & security headers
      const headerSpecs: {
        name: string;
        privacyMeaning: string;
      }[] = [
        {
          name: "Strict-Transport-Security",
          privacyMeaning: "Enforces encrypted HTTPS connections to stop downgrade eavesdropping.",
        },
        {
          name: "Content-Security-Policy",
          privacyMeaning: "Restricts which external script/tracker origins are allowed to execute.",
        },
        {
          name: "Referrer-Policy",
          privacyMeaning: "Controls how much URL path info is sent to other sites when clicking links.",
        },
        {
          name: "Permissions-Policy",
          privacyMeaning: "Controls whether embedded frames can request camera, mic, or geolocation.",
        },
        {
          name: "X-Frame-Options",
          privacyMeaning: "Prevents third-party websites from embedding this page in hidden frames.",
        },
      ];

      const securityHeaders: HttpHeaderAudit[] = headerSpecs.map((spec) => {
        const val = res.headers.get(spec.name);
        return {
          name: spec.name,
          present: Boolean(val),
          valuePreview: val ? (val.length > 110 ? `${val.slice(0, 107)}...` : val) : "Not set",
          privacyMeaning: spec.privacyMeaning,
        };
      });

      // Inspect Set-Cookie flags safely without exposing cookie values
      const rawCookies =
        typeof res.headers.getSetCookie === "function"
          ? res.headers.getSetCookie()
          : res.headers.get("set-cookie")
            ? [res.headers.get("set-cookie")!]
            : [];

      const cookieNotes = rawCookies.slice(0, 8).map((c) => {
        const namePart = c.split("=")[0]?.trim() || "cookie";
        const flags: string[] = [];
        if (/;\s*secure/i.test(c)) flags.push("Secure");
        if (/;\s*httponly/i.test(c)) flags.push("HttpOnly");
        const sameSite = c.match(/;\s*samesite=([a-z]+)/i);
        if (sameSite) flags.push(`SameSite=${sameSite[1]}`);
        return `${namePart} (${flags.length > 0 ? flags.join(", ") : "no explicit flags"})`;
      });

      // Extract real privacy policy links from HTML anchors
      const privacyLinksMap = new Map<string, string>();
      const anchorRegex = /<a\b[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi;
      let anchorMatch: RegExpExecArray | null;
      while ((anchorMatch = anchorRegex.exec(rawHtml)) !== null) {
        const href = anchorMatch[1].trim();
        const text = anchorMatch[2].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
        if (
          /privacy|cookie|data[- ]protection|legal/i.test(href) ||
          /privacy policy|privacy notice|cookie policy/i.test(text)
        ) {
          try {
            const resolved = new URL(href, finalUrlObj.toString()).toString();
            if (resolved.startsWith("https://") || resolved.startsWith("http://")) {
              if (!privacyLinksMap.has(resolved)) {
                privacyLinksMap.set(resolved, text || "Privacy Link");
              }
            }
          } catch {
            // Skip malformed hrefs
          }
        }
        if (privacyLinksMap.size >= 5) break;
      }

      // Extract real third-party host references from script/link/iframe/img tags
      const targetRoot = getRootDomain(finalUrlObj.hostname);
      const thirdPartyMap = new Map<
        string,
        { count: number; sample: string; category: DiscoveredThirdParty["category"] }
      >();

      const attrRegex = /<(?:script|iframe|link|img)\b[^>]+(?:src|href)=["']([^"']+)["']/gi;
      let resMatch: RegExpExecArray | null;
      while ((resMatch = attrRegex.exec(rawHtml)) !== null) {
        const ref = resMatch[1].trim();
        if (!ref || ref.startsWith("data:") || ref.startsWith("javascript:")) continue;
        try {
          const resolved = new URL(ref, finalUrlObj.toString());
          const host = resolved.hostname.toLowerCase();
          if (!host || getRootDomain(host) === targetRoot) continue;
          const existing = thirdPartyMap.get(host);
          if (existing) {
            existing.count += 1;
          } else {
            thirdPartyMap.set(host, {
              count: 1,
              sample: `${resolved.origin}${resolved.pathname.slice(0, 48)}`,
              category: classifyThirdPartyHost(host),
            });
          }
        } catch {
          // Ignore invalid URLs
        }
      }

      const thirdPartyConnections: DiscoveredThirdParty[] = Array.from(
        thirdPartyMap.entries()
      )
        .map(([host, info]) => ({
          host,
          category: info.category,
          resourceCount: info.count,
          evidenceSample: info.sample,
        }))
        .sort((a, b) => b.resourceCount - a.resourceCount)
        .slice(0, 20);

      const result: WebsiteInspectionResult = {
        requestedUrl: target.toString(),
        finalUrl: finalUrlObj.toString(),
        hostname: finalUrlObj.hostname,
        inspectedAt: new Date().toISOString(),
        httpStatus: res.status,
        httpsEnabled: finalUrlObj.protocol === "https:",
        title,
        privacyPolicyLinks: Array.from(privacyLinksMap.entries()).map(([url, label]) => ({
          url,
          label: label.slice(0, 80),
        })),
        cookieCountSetOnLoad: rawCookies.length,
        cookieNotes,
        securityHeaders,
        thirdPartyConnections,
        limitations: [
          "Inspects the initial unauthenticated HTTP response and HTML tags returned by the server.",
          "Scripts injected dynamically via client-side JavaScript after page load require a live browser devtools inspection.",
          "Some sites return bot-challenge HTML (403/429) to automated requests; check HTTP status above.",
        ],
      };

      return NextResponse.json({ result });
    } catch {
      return NextResponse.json(
        {
          error:
            "Could not connect to that website within the timeout window. Verify the URL is public and reachable.",
        },
        { status: 422 }
      );
    } finally {
      clearTimeout(timeout);
    }
  } catch {
    return NextResponse.json(
      { error: "Unable to process website inspection request." },
      { status: 400 }
    );
  }
}
