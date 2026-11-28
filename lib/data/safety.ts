import type { SafetyScenario, SuspiciousProfileSample } from "@/types/luma";

export const SUSPICIOUS_PROFILE_SAMPLES: SuspiciousProfileSample[] = [
  {
    id: "profile-giveaway-clone",
    handle: "@nova_support_team09",
    displayName: "Nova Official Giveaways",
    platformType: "Social Media Direct Message",
    bio: "Official Creator Reward Desk • Claim your verified prize within 2 hours • DM for verification link",
    accountAgeLabel: "Created 4 days ago (Educational training profile)",
    followerRatioLabel: "Following 4,120 • Followers 83",
    recentMessages: [
      "Congrats!! You were randomly picked for the Creator Tech Bundle 🎉",
      "To confirm you are not a bot, reply with your login email and click our fast claim portal before it expires in 20 minutes!",
    ],
    redFlags: [
      {
        id: "rf-1",
        category: "Impersonation warning signs",
        clue: "Extra numbers ('_team09') pretending to be an official support desk",
        explanation:
          "Legitimate creator brands and support teams do not run prize giveaways from newly created numbered side accounts.",
      },
      {
        id: "rf-2",
        category: "Pressure tactics",
        clue: "'Expires in 20 minutes' countdown urgency",
        explanation:
          "Artificial deadlines push you to click before verifying with the real brand account.",
      },
      {
        id: "rf-3",
        category: "Attempts to obtain personal information",
        clue: "Requests login email and redirects to an external verification link",
        explanation:
          "Asking for account credentials or 'verification' on an external page is a classic credential-harvesting pattern.",
      },
    ],
    question: "How should someone respond to this training profile?",
    options: [
      {
        id: "opt-click",
        label: "Click the link quickly so the reward does not expire",
        isSafe: false,
        feedback: "Urgency combined with an unverified link is a common phishing trap.",
        saferAlternative: "Ignore countdown pressure and verify on the brand's real official page.",
      },
      {
        id: "opt-reply-email",
        label: "Reply with an email address just to see what it is",
        isSafe: false,
        feedback: "Confirming active contact info invites follow-up targeting.",
        saferAlternative: "Do not share personal contact details with unverified accounts.",
      },
      {
        id: "opt-ignore-report",
        label: "Do not click, check the real official account independently, and block/report",
        isSafe: true,
        feedback: "Well spotted! Checking independently and blocking stops impersonation attempts safely.",
        saferAlternative: "Always inspect handle spelling, account age, and never enter logins from DM links.",
      },
    ],
  },
  {
    id: "profile-college-peer",
    handle: "@aria.k_backup26",
    displayName: "Aria K (New Account)",
    platformType: "Messaging / Social Profile",
    bio: "Locked out of my old account 😭 add me here! Ask me anything",
    accountAgeLabel: "Created yesterday (Educational training profile)",
    followerRatioLabel: "Following 190 • Followers 12",
    recentMessages: [
      "Hey!! My main account got locked and it says I need 2 friends to receive a recovery code for me.",
      "Can you forward the 6-digit code texted to your phone?",
    ],
    redFlags: [
      {
        id: "rf-4",
        category: "Impersonation warning signs",
        clue: "'Backup account' using a friend's name and photo",
        explanation:
          "Cloned 'backup' profiles copy public photos to trick friends into trusting unusual favors.",
      },
      {
        id: "rf-5",
        category: "Unusual requests",
        clue: "Asking you to forward a 6-digit SMS code",
        explanation:
          "Those 6-digit codes are actually password-reset or MFA codes for YOUR own account.",
      },
      {
        id: "rf-6",
        category: "Inconsistent information",
        clue: "Claims to be locked out while messaging urgently about codes",
        explanation:
          "Genuine platform friend-recovery tools never ask you to read back your own SMS login codes.",
      },
    ],
    question: "What is the safest decision when a 'friend's backup account' asks for a texted code?",
    options: [
      {
        id: "opt-send-code",
        label: "Forward the 6-digit code to help them recover their account",
        isSafe: false,
        feedback: "Never share one-time codes—forwarding it gives an attacker access to your account.",
        saferAlternative: "Contact your real friend via phone call or an existing verified chat.",
      },
      {
        id: "opt-verify-offline",
        label: "Refuse to share any code and check directly with your friend on their real number",
        isSafe: true,
        feedback: "Exactly right! Out-of-band verification defeats account-cloning social engineering.",
        saferAlternative: "Warn your friend if someone is cloning their name and photo.",
      },
    ],
  },
  {
    id: "profile-remote-recruiter",
    handle: "@talent_hub_global",
    displayName: "Alex Mercer • Talent Scout",
    platformType: "Professional / Student Network",
    bio: "Hiring part-time remote assistants • $35/hr flexible student schedule • Instant onboarding",
    accountAgeLabel: "Created 11 days ago (Educational training profile)",
    followerRatioLabel: "Following 820 • Followers 41",
    recentMessages: [
      "Hi! Loved your public portfolio. No interview needed—we can onboard you today.",
      "Just fill out this quick form with your date of birth, home address, and upload a photo of your ID for payroll setup.",
    ],
    redFlags: [
      {
        id: "rf-7",
        category: "Inconsistent information",
        clue: "Offers high pay with 'no interview needed' and generic profile details",
        explanation:
          "Skipping normal company verification and interviews is a hallmark of fraudulent job offers.",
      },
      {
        id: "rf-8",
        category: "Attempts to obtain personal information",
        clue: "Requests date of birth, home address, and government ID via DM form",
        explanation:
          "Collecting identity documents before verified employment contracts puts you at identity-theft risk.",
      },
      {
        id: "rf-9",
        category: "Suspicious links",
        clue: "External unverified form link instead of an official corporate domain",
        explanation:
          "Legitimate employers use verifiable company domains and formal onboarding channels.",
      },
    ],
    question: "How should you handle an unsolicited job offer asking for an ID upload right away?",
    options: [
      {
        id: "opt-upload",
        label: "Send the ID photo so you don't miss the remote job",
        isSafe: false,
        feedback: "Never upload identity documents to unverified DM forms.",
        saferAlternative: "Verify the employer independently via their official careers website.",
      },
      {
        id: "opt-verify-company",
        label: "Decline to send documents, verify the company domain independently, and block if unverified",
        isSafe: true,
        feedback: "Smart choice! Real employers verify candidates through official domains before payroll onboarding.",
        saferAlternative: "Keep sensitive documents off unverified chat forms.",
      },
    ],
  },
];

export const SAFETY_LAB_SCENARIOS: SafetyScenario[] = [
  {
    id: "sc-phishing-delivery",
    category: "Phishing awareness",
    title: "Urgent Parcel Fee Text",
    difficulty: "Foundational",
    situation:
      "You receive a text message claiming a package cannot be delivered unless you update your address and pay a small redelivery fee.",
    uiMockup: {
      channel: "SMS Message",
      sender: "+1 (555) 019-4832",
      timestamp: "10:14 AM",
      body: "POST-NOTICE: Your parcel #4829 is paused due to incomplete address. Confirm details within 12 hours to avoid return: http://parcel-track-verify.example.invalid/pay",
      linkPreview: "parcel-track-verify.example.invalid",
      badgeNote: "Interactive training scenario",
    },
    decisions: [
      {
        id: "d1",
        label: "Tap the link and enter your address to clear the delivery",
        outcome: "risky",
        feedback: "Unfamiliar lookalike domains in SMS messages are a common phishing vector.",
        explanation:
          "Attackers send mass texts hoping someone actually ordered a package that day and will enter address or card details.",
        saferAlternative: "Open the official retailer or carrier app directly without using the SMS link.",
      },
      {
        id: "d2",
        label: "Delete the message and check any real order inside the store's official app",
        outcome: "safe",
        feedback: "Great instinct! Checking directly in the official app removes link-spoofing risk.",
        explanation:
          "Going straight to the trusted app or bookmark guarantees you are talking to the real service.",
        saferAlternative: "Report suspicious SMS messages through your carrier's spam-reporting number.",
      },
      {
        id: "d3",
        label: "Reply 'STOP' with your real name so they check if it's yours",
        outcome: "caution",
        feedback: "Replying confirms your phone number is active and watched.",
        explanation:
          "Never send personal details in response to unexpected delivery texts.",
        saferAlternative: "Ignore/delete and check your real order history independently.",
      },
    ],
    takeaway: "Never judge a message by urgency—always navigate to official apps or bookmarks directly.",
  },
  {
    id: "sc-suspicious-dm-collab",
    category: "Suspicious messages",
    title: "Unexpected Brand Sponsorship DM",
    difficulty: "Intermediate",
    situation:
      "A small lifestyle account sends a DM offering free merchandise and commission—but asks you to download a zipped 'media brief.exe' or 'contract.scr' on desktop.",
    uiMockup: {
      channel: "Social Direct Message",
      sender: "@aurawear_partners",
      timestamp: "3:22 PM",
      body: "Hey! Love your feed—we want to send a promo kit + $300 sponsorship. Download our media kit & brief archive here to preview the products before Friday.",
      linkPreview: "files-cloud-mirror.example.invalid/MediaKit_2026.zip",
      badgeNote: "Interactive training scenario",
    },
    decisions: [
      {
        id: "d1",
        label: "Download and extract the archive on your laptop to see the contract",
        outcome: "risky",
        feedback: "Unsolicited ZIP files with disguised executables are a common session-hijacking malware route.",
        explanation:
          "Fake sponsorship offers often hide infostealers inside archives disguised as PDFs or product mockups, targeting saved browser cookies.",
        saferAlternative: "Ask for details in plain text or a verifiable official corporate email domain—never run unsolicited downloads.",
      },
      {
        id: "d2",
        label: "Refuse to download archives from DMs and check the brand's official verified domain first",
        outcome: "safe",
        feedback: "Excellent security discipline! Real brand inquiries use official domains and never force executable downloads.",
        explanation:
          "Refusing unsolicited file downloads protects your browser sessions and stored accounts.",
        saferAlternative: "Keep a dedicated public creator email separate from your primary personal login email.",
      },
    ],
    takeaway: "Legitimate brand partnerships don't require running downloaded files from random DMs.",
  },
  {
    id: "sc-fake-giveaway",
    category: "Fake giveaways",
    title: "Livestream Creator Giveaway",
    difficulty: "Foundational",
    situation:
      "In the comments of a popular livestream, an account using the creator's photo says you won headphones and asks you to pay shipping.",
    uiMockup: {
      channel: "Video Comment Thread",
      sender: "Creator_Official_Prize_Desk",
      timestamp: "2 mins ago",
      body: "CONGRATS!! You won our subscriber giveaway! Message me on Telegram or click my bio link to cover $4 shipping and claim today!",
      badgeNote: "Interactive training scenario",
    },
    decisions: [
      {
        id: "d1",
        label: "Click the bio link—$4 is tiny for free headphones",
        outcome: "risky",
        feedback: "Asking winners to pay small shipping fees via off-platform links is a classic scam pattern.",
        explanation:
          "Comment impersonators copy creator avatars to collect card numbers or move victims onto unmoderated chat apps.",
        saferAlternative: "Legitimate creator giveaways are announced on the verified channel itself, never via reply spam.",
      },
      {
        id: "d2",
        label: "Check whether the comment actually has the creator's official verified channel badge and ignore off-platform links",
        outcome: "safe",
        feedback: "Spot on! Verifying the exact channel identity stops comment impersonation immediately.",
        explanation:
          "Real creators do not ask winners in random replies to pay fees over external chat apps.",
        saferAlternative: "Use the platform's report impersonation button on the fake comment.",
      },
    ],
    takeaway: "Impersonators hide in reply threads and push you off-platform—always verify the original creator channel.",
  },
  {
    id: "sc-impersonation-admin",
    category: "Impersonation",
    title: "Discord / Community Moderator Lookalike",
    difficulty: "Intermediate",
    situation:
      "A user with a moderator's avatar DMs you claiming someone accidentally mass-reported your account and you must appeal via an external verification bot.",
    uiMockup: {
      channel: "Community DM",
      sender: "Mod_Helpdesk#0000",
      timestamp: "8:05 PM",
      body: "URGENT: Your account was flagged for accidental fraud report. Contact our official safety appeal officer @trust_appeal_bot within 30 mins or face permanent ban.",
      badgeNote: "Interactive training scenario",
    },
    decisions: [
      {
        id: "d1",
        label: "Message the appeal account and share your email or screen-share your settings",
        outcome: "risky",
        feedback: "'Accidental report' is one of the most widespread social engineering scripts on gaming and chat platforms.",
        explanation:
          "Platform Trust & Safety teams handle moderation inside official system notifications, never through third-party user DMs.",
        saferAlternative: "Check official in-app Account Standing settings and block the DM sender.",
      },
      {
        id: "d2",
        label: "Ignore the DM, check your official in-app Account Status page, and report the impersonator",
        outcome: "safe",
        feedback: "Spot on! Official platforms never force you to DM an external 'appeal officer' to avoid a ban.",
        explanation:
          "Checking official system notifications directly prevents panic-driven account handovers.",
        saferAlternative: "Restrict DMs from non-friends on large public servers.",
      },
    ],
    takeaway: "'I accidentally reported you' DMs are always social engineering—verify status only inside official app settings.",
  },
  {
    id: "sc-oversharing-photo",
    category: "Oversharing",
    title: "First-Day Badges & Street Signs",
    difficulty: "Foundational",
    situation:
      "You're excited about starting a new internship or school term and want to post a photo holding your new ID badge outside the building.",
    uiMockup: {
      channel: "Public Story Draft",
      sender: "Your Draft Post",
      timestamp: "Ready to post",
      body: "New chapter starts today! 🙌 [Photo shows full name, badge barcode, school/office entrance sign, and live city neighborhood tag]",
      badgeNote: "Interactive training scenario",
    },
    decisions: [
      {
        id: "d1",
        label: "Post publicly with the badge and live neighborhood tag",
        outcome: "risky",
        feedback: "Photos of badges and live locations expose physical security details and daily schedules.",
        explanation:
          "Badge layouts, employee/student IDs, and street signs can aid impersonation or unwanted real-world tracking.",
        saferAlternative: "Crop or cover the badge, remove live location tags, or share only with close friends.",
      },
      {
        id: "d2",
        label: "Cover/omit the ID badge, skip the live location tag, and share with a smaller audience",
        outcome: "safe",
        feedback: "Smart balance! You still celebrate the milestone without broadcasting sensitive metadata.",
        explanation:
          "Sharing milestones safely means keeping access cards, barcodes, and real-time routines private.",
        saferAlternative: "Wait until you've left a place before sharing location-specific photos publicly.",
      },
    ],
    takeaway: "Check photo backgrounds for ID badges, barcodes, house numbers, and live location tags before posting.",
  },
  {
    id: "sc-suspicious-link-shortener",
    category: "Suspicious links",
    title: "Shortened Link in Group Chat",
    difficulty: "Applied",
    situation:
      "A classmate's usually quiet account drops a shortened URL in a group chat saying 'OMG is this you in this video??'",
    uiMockup: {
      channel: "Group Chat",
      sender: "Sam (unusual behavior)",
      timestamp: "4:08 PM",
      body: "bro look at this clip 😂 -> shorturl.example.invalid/7xK9p",
      badgeNote: "Interactive training scenario",
    },
    decisions: [
      {
        id: "d1",
        label: "Click immediately out of curiosity to see the video",
        outcome: "risky",
        feedback: "Curiosity-bait + shortened links often come from compromised accounts.",
        explanation:
          "The destination page typically mimics a social login screen to steal your password and spread the same message to your friends.",
        saferAlternative: "Warn the group chat not to click and verify with Sam through another channel.",
      },
      {
        id: "d2",
        label: "Don't click the link; ask Sam via another channel if their account was hijacked and warn the group",
        outcome: "safe",
        feedback: "Sharp awareness! Recognizing 'is this you?' link bait protects the entire group chat.",
        explanation:
          "Shortened links hide the real domain, making curiosity-bait effective unless you pause first.",
        saferAlternative: "If Sam's account was hijacked, advise them to reset their password and enable MFA.",
      },
    ],
    takeaway: "Shock or curiosity messages with shortened links from friends' accounts are often automated credential traps.",
  },
  {
    id: "sc-account-security-reuse",
    category: "Account security",
    title: "Same Password Across Study & Gaming Apps",
    difficulty: "Foundational",
    situation:
      "You get a real breach alert from an old trivia forum where you signed up two years ago—and you realize you used the same password there as on your main email.",
    uiMockup: {
      channel: "Security Decision",
      sender: "Self-Assessment Prompt",
      timestamp: "Now",
      body: "Old forum notified users of an incident. Your main email and cloud drive still share a similar password.",
      badgeNote: "Interactive training scenario",
    },
    decisions: [
      {
        id: "d1",
        label: "Ignore it because you don't care about the old trivia forum anyway",
        outcome: "risky",
        feedback: "Attackers run leaked forum passwords against major email, cloud, and banking logins automatically.",
        explanation:
          "Credential stuffing targets your important accounts using passwords leaked from minor sites.",
        saferAlternative: "Change your primary email password immediately to a unique password and enable MFA.",
      },
      {
        id: "d2",
        label: "Update your email and major accounts to unique passwords via a password manager and verify MFA is active",
        outcome: "safe",
        feedback: "Exactly right! Isolating each site with a unique password stops breach domino effects.",
        explanation:
          "Once every account has a unique password and MFA protects email, a leak on one old site stays contained.",
        saferAlternative: "Request deletion of the old forum account too.",
      },
    ],
    takeaway: "Unique passwords + MFA on your primary email prevent minor-site breaches from spreading.",
  },
  {
    id: "sc-harassment-boundary",
    category: "Online harassment",
    title: "Unwanted Persistent DMs & Pressure",
    difficulty: "Foundational",
    situation:
      "An unfamiliar account starts sending repetitive uncomfortable messages and threatens to share edited screenshots if you stop replying.",
    uiMockup: {
      channel: "Direct Messages",
      sender: "@anon_watcher44",
      timestamp: "11:42 PM",
      body: "If you mute me I'll tag everyone in your followers list. Reply right now.",
      badgeNote: "Interactive training scenario",
    },
    decisions: [
      {
        id: "d1",
        label: "Keep replying to negotiate or calm them down",
        outcome: "caution",
        feedback: "Engaging with pressure tactics often prolongs harassment.",
        explanation:
          "Preserving evidence and cutting off contact while involving trusted support is far more effective.",
        saferAlternative: "Take screenshots of threats, block and report the account, tighten DM settings, and tell a trusted adult or support channel.",
      },
      {
        id: "d2",
        label: "Screenshot for evidence, block & report the account, restrict DMs to followers only, and reach out to a trusted person",
        outcome: "safe",
        feedback: "Strong, calm response! Documenting, blocking, and tightening privacy settings removes their leverage.",
        explanation:
          "You never have to handle online threats alone—platforms and trusted support channels exist for this.",
        saferAlternative: "Check who can tag you or view your follower list in privacy settings.",
      },
    ],
    takeaway: "Save evidence, block and report immediately, tighten message privacy, and talk to someone you trust.",
  },
  {
    id: "sc-privacy-settings-default",
    category: "Privacy settings",
    title: "New App 'Recommended' Setup",
    difficulty: "Intermediate",
    situation:
      "You download a new video/social app and see a prominent 'Accept Recommended Settings' button alongside a smaller 'Manage Privacy' link.",
    uiMockup: {
      channel: "App Onboarding Modal",
      sender: "StreamLoop App",
      timestamp: "Setup Step 2/2",
      body: "Recommended defaults include: Sync device contacts • Personalized ad partners • Public profile discovery • Background activity insights.",
      badgeNote: "Interactive training scenario",
    },
    decisions: [
      {
        id: "d1",
        label: "Tap 'Accept Recommended Settings' to start using the app faster",
        outcome: "caution",
        feedback: "'Recommended' defaults often maximize data collection and contact syncing.",
        explanation:
          "Taking 20 seconds to open 'Manage Privacy' avoids uploading your whole address book unnecessarily.",
        saferAlternative: "Open 'Manage Privacy' and turn off contact syncing and third-party ad sharing.",
      },
      {
        id: "d2",
        label: "Tap 'Manage Privacy', turn off contact sync & ad sharing, and keep profile discovery limited",
        outcome: "safe",
        feedback: "Great habit! Customizing onboarding settings stops unnecessary sharing from day one.",
        explanation:
          "Dark patterns highlight 'Accept Recommended'—pausing to customize protects your contacts and activity.",
        saferAlternative: "Revisit settings after app updates in case new toggles are added.",
      },
    ],
    takeaway: "Never let 'Recommended' onboarding rush you past contact-sync and ad-sharing toggles.",
  },
  {
    id: "sc-oauth-permissions",
    category: "Data-sharing decisions",
    title: "Personality Quiz App Permission Prompt",
    difficulty: "Intermediate",
    situation:
      "A viral 'Which Movie Character Matches Your Year?' web app asks you to sign in with your main email account and approve broad permissions.",
    uiMockup: {
      channel: "OAuth Consent Screen",
      sender: "FunQuizLabs App",
      timestamp: "Authorization Request",
      body: "FunQuizLabs wants access to: • View your full contact list • Read your profile and email • View your calendar events",
      badgeNote: "Interactive training scenario",
    },
    decisions: [
      {
        id: "d1",
        label: "Click Allow—everyone on social media is posting their quiz results",
        outcome: "risky",
        feedback: "A fun quiz has zero reason to read your contacts or calendar.",
        explanation:
          "Over-privileged third-party logins harvest social graphs and calendar details that stay connected long after the trend ends.",
        saferAlternative: "Cancel the sign-in whenever requested permissions exceed what the feature actually needs.",
      },
      {
        id: "d2",
        label: "Cancel and skip the app because contact & calendar access is unnecessary",
        outcome: "safe",
        feedback: "Excellent data-minimization judgment!",
        explanation:
          "Applying least-privilege thinking to OAuth prompts protects both your own data and your friends' contact details.",
        saferAlternative: "Audit existing connected apps in your account security settings.",
      },
    ],
    takeaway: "Always compare what an app does against the permissions it demands before clicking Allow.",
  },
  {
    id: "sc-social-eng-support",
    category: "Social engineering awareness",
    title: "Urgent 'Security Alert' Call",
    difficulty: "Intermediate",
    situation:
      "Someone calls claiming to be from your bank or email provider's fraud team, saying suspicious logins occurred and asking you to read back an MFA code to 'cancel' them.",
    uiMockup: {
      channel: "Incoming Voice Call",
      sender: "Caller ID: Support Desk",
      timestamp: "Just now",
      body: "We blocked a login from overseas. To verify you are the real owner and cancel the transfer, read me the 6-digit security code we just texted you.",
      badgeNote: "Interactive training scenario",
    },
    decisions: [
      {
        id: "d1",
        label: "Read the 6-digit code so they can block the attacker",
        outcome: "risky",
        feedback: "Real support teams NEVER ask you to read back one-time MFA or password-reset codes.",
        explanation:
          "The caller triggered a real login or reset on your account and needs your code to finish breaking in.",
        saferAlternative: "Hang up immediately and contact your provider via the official number on their website or card.",
      },
      {
        id: "d2",
        label: "Hang up, never share the code, and check your account security directly via the official app",
        outcome: "safe",
        feedback: "Textbook defense! Caller ID can be spoofed, so independent verification is essential.",
        explanation:
          "One-time codes are strictly for you to enter into an official login screen—never to read to another person.",
        saferAlternative: "Change your password if you suspect anyone attempted a sign-in.",
      },
    ],
    takeaway: "Caller ID can be faked. Never share one-time verification codes with anyone who calls or messages you.",
  },
  {
    id: "sc-footprint-old-forum",
    category: "Digital footprint management",
    title: "Cleaning Up Legacy Public Accounts",
    difficulty: "Applied",
    situation:
      "When searching your favorite username in a private tab, you spot an old gaming forum profile from 5 years ago still displaying your city and hobbies publicly.",
    uiMockup: {
      channel: "Search Engine Result",
      sender: "Public Web Archive",
      timestamp: "Indexed Publicly",
      body: "Member Profile: skyrunner99 • City listed • Birthday month/day visible • 140 public forum posts.",
      badgeNote: "Interactive training scenario",
    },
    decisions: [
      {
        id: "d1",
        label: "Leave it alone—nobody reads old forum pages",
        outcome: "caution",
        feedback: "Search engines and automated aggregators still index old public pages.",
        explanation:
          "Reused handles link old profile clues (like birthday and city) to your newer accounts.",
        saferAlternative: "Log in to delete or anonymize the profile, or submit a removal request to the site.",
      },
      {
        id: "d2",
        label: "Sign in to remove personal bio fields, delete/close the dormant account, and switch to distinct handles",
        outcome: "safe",
        feedback: "Proactive footprint hygiene! Removing dormant profiles shrinks long-term correlation.",
        explanation:
          "Closing inactive accounts removes both public exposure and future breach surface.",
        saferAlternative: "Check your inbox for old registration emails once a year to prune unused accounts.",
      },
    ],
    takeaway: "Periodically searching your handles in a private window uncovers forgotten accounts worth closing.",
  },
];
