import { NextRequest, NextResponse } from "next/server";
import { analyzePolicyText } from "@/lib/engines/policyAnalyzer";
import { checkRateLimit } from "@/lib/security/rateLimit";
import { PolicyAnalyzeSchema } from "@/schemas/luma";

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

export async function POST(request: NextRequest) {
  const clientIp = request.headers.get("x-forwarded-for") || "local";
  const rate = checkRateLimit(`policy:${clientIp}`, 15, 60_000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Rate limit exceeded. Please wait a moment before analyzing another policy." },
      { status: 429 }
    );
  }

  try {
    const body = await request.json();
    const parsed = PolicyAnalyzeSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid policy analysis request.", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const { mode, policyText, policyUrl } = parsed.data;

    if (mode === "text") {
      const text = (policyText || "").trim();
      if (text.length < 40) {
        return NextResponse.json(
          { error: "Please paste at least 40 characters of real privacy policy text." },
          { status: 400 }
        );
      }
      const result = analyzePolicyText(text, "User-submitted policy text");
      return NextResponse.json({ result });
    }

    if (!policyUrl) {
      return NextResponse.json(
        { error: "Provide a valid public HTTPS privacy policy URL." },
        { status: 400 }
      );
    }

    const url = new URL(policyUrl);
    if (url.protocol !== "https:") {
      return NextResponse.json(
        { error: "Only public HTTPS URLs are permitted for server-side retrieval." },
        { status: 400 }
      );
    }
    if (isPrivateOrLocalHostname(url.hostname)) {
      return NextResponse.json(
        { error: "Private or local network URLs cannot be fetched." },
        { status: 400 }
      );
    }

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 7000);
    try {
      const res = await fetch(url.toString(), {
        method: "GET",
        signal: controller.signal,
        headers: {
          "User-Agent": "LUMA-Privacy-Explainer/2.0 (Educational Policy Reader)",
          Accept: "text/html,text/plain;q=0.9",
        },
        redirect: "follow",
      });

      if (!res.ok) {
        return NextResponse.json(
          {
            error: `Could not retrieve the policy URL (HTTP ${res.status}). Some websites block automated fetches—try copying and pasting the policy text directly.`,
          },
          { status: 422 }
        );
      }

      const contentType = res.headers.get("content-type") || "";
      if (!contentType.includes("text/") && !contentType.includes("html")) {
        return NextResponse.json(
          { error: "The target URL did not return readable HTML or plain text." },
          { status: 422 }
        );
      }

      const raw = (await res.text()).slice(0, 260_000);
      const result = analyzePolicyText(raw, url.hostname, [
        `Retrieved live from ${url.origin}${url.pathname}; client-rendered sections may require pasting text directly.`,
      ]);
      return NextResponse.json({ result });
    } catch {
      return NextResponse.json(
        {
          error:
            "Unable to fetch that URL within the timeout or network boundary. Please copy and paste the public policy text directly.",
        },
        { status: 422 }
      );
    } finally {
      clearTimeout(timeout);
    }
  } catch {
    return NextResponse.json(
      { error: "Unable to process policy analysis request." },
      { status: 400 }
    );
  }
}
