import { groq } from "@ai-sdk/groq";
import { streamText, convertToModelMessages, type UIMessage } from "ai";
import {
  getExperiences,
  getHobbies,
  getProfile,
  getWorks,
  richTextToPlainText,
} from "@/lib/tina";

export const maxDuration = 30;
export const dynamic = "force-dynamic";

interface WebsiteRoute {
  url: string;
  name: string;
  type: string;
  desc: string;
  keywords: string[];
}

interface LegacyUIMessage extends UIMessage {
  content?: unknown;
}

async function loadAllWebsiteRoutes(): Promise<{
  routes: WebsiteRoute[];
  profileContext: string;
  experienceContext: string;
  worksContext: string;
  funContext: string;
  aiBuddyPrompt: string;
}> {
  const routes: WebsiteRoute[] = [
    {
      url: "/",
      name: "Studio Workspace",
      type: "Home",
      desc: "Interactive Bento grid studio workspace with direct navigation to all portfolio sections",
      keywords: ["home", "workspace", "start", "bento grid", "main page", "index"],
    },
    {
      url: "/about",
      name: "About Syed Muhammad Saleh",
      type: "Biography",
      desc: "Full engineering background, leadership philosophy, career history, and verified credentials",
      keywords: ["about", "bio", "who is saleh", "background", "profile", "story", "engineer"],
    },
    {
      url: "/about#experience",
      name: "Work Experience & Career Timeline",
      type: "Career",
      desc: "Chronological timeline of engineering leadership and technical roles at Nexus Lab & Ventures, Curiositora, and others",
      keywords: [
        "experience",
        "work experience",
        "career",
        "jobs",
        "roles",
        "cto",
        "lead architect",
        "companies",
        "resume",
        "where did he work",
      ],
    },
    {
      url: "/about#certifications",
      name: "Verified Certifications & Credentials",
      type: "Credentials",
      desc: "Official verified certifications from AWS (Solutions Architect), Meta (Full-Stack Developer), and DeepLearning.AI",
      keywords: [
        "certifications",
        "aws",
        "meta",
        "deeplearning.ai",
        "credentials",
        "certified",
        "licenses",
        "degrees",
        "verification",
      ],
    },
    {
      url: "/about#bio",
      name: "Bio & Engineering Philosophy",
      type: "Philosophy",
      desc: "Saleh's focus on software craftsmanship, distributed boundaries, sub-second latency, and intuitive UI",
      keywords: ["philosophy", "craftsmanship", "principles", "approach", "mindset", "engineering story"],
    },
    {
      url: "/works",
      name: "Selected Works & Architecture",
      type: "Portfolio",
      desc: "Complete index of all shipped engineering projects, production applications, and systems case studies",
      keywords: ["works", "projects", "portfolio", "all projects", "what has he built", "case studies", "apps"],
    },
    {
      url: "/fun",
      name: "Photo Journal & Hobbies",
      type: "Photo Journal",
      desc: "Editorial photo album of analog 35mm photography, custom soldered keyboards, and hackathons",
      keywords: ["fun", "hobbies", "photo album", "extracurricular", "life beyond terminal", "creative pursuits"],
    },
    {
      url: "/ai",
      name: "Ask Saleh's AI",
      type: "Assistant",
      desc: "Full-screen conversational assistant for direct inquiries about Saleh's engineering architecture",
      keywords: ["ai", "chat", "ask ai", "assistant", "ask questions", "ai buddy"],
    },
  ];

  const [profile, experiences, works, hobbies] = await Promise.all([
    getProfile(),
    getExperiences(),
    getWorks(),
    getHobbies(),
  ]);

  // 1. Profile context
  let profileContext = "";
  let aiBuddyPrompt = "";
  if (profile) {
    aiBuddyPrompt = profile.aiBuddyPrompt?.trim() ?? "";
    profileContext = `Name: ${profile.name}\nTitle: ${profile.title ?? ""}\nShort Bio: ${profile.shortBio ?? ""}\nStory & Bio:\n${profile.aboutParagraphs.join("\n\n")}\nVerified Certifications:\n${JSON.stringify(profile.certifications, null, 2)}`;
  }

  // 2. Experience context & role anchors
  let experienceContext = "";
  for (const exp of experiences) {
    experienceContext += `\n- Role: ${exp.role} at ${exp.company} (${exp.duration}${exp.location ? ", " + exp.location : ""})\n${richTextToPlainText(exp.description)}\n`;

    routes.push({
      url: `/about#role-${exp.slug}`,
      name: `${exp.company} (${exp.role})`,
      type: "Career Role",
      desc: `${exp.role} at ${exp.company} (${exp.duration})`,
      keywords: [exp.slug, exp.company.toLowerCase(), exp.role.toLowerCase(), "work history", "career"],
    });
  }

  // 3. Works context & case study routes
  let worksContext = "";
  for (const work of works) {
    worksContext += `\n--- Project: ${work.title} (${work.year ?? ""}${work.role ? ", " + work.role : ""}) ---\nURL: /works/${work.slug}\nSummary: ${work.summary}\nTech Stack: ${work.techStack.join(", ")}\n`;

    routes.push({
      url: `/works/${work.slug}`,
      name: `${work.title} Case Study`,
      type: "Case Study",
      desc: work.summary || `${work.title} architectural deep dive and case study`,
      keywords: [
        work.slug,
        work.title.toLowerCase(),
        ...work.techStack.map((tech) => tech.toLowerCase()),
        "case study",
        "architecture",
      ],
    });
  }

  // 4. Fun context & hobby deep-links
  let funContext = "";
  for (const hobby of hobbies) {
    funContext += `\n--- Hobby: ${hobby.title} (${hobby.category}${hobby.location ? ", " + hobby.location : ""}) ---\nURL: /fun#${hobby.slug}\nTagline: ${hobby.tagline ?? ""}\n`;

    routes.push({
      url: `/fun#${hobby.slug}`,
      name: hobby.title,
      type: hobby.category,
      desc: hobby.tagline || `${hobby.title} in Saleh's editorial photo album`,
      keywords: [
        hobby.slug,
        hobby.title.toLowerCase(),
        hobby.category.toLowerCase(),
        "photos",
        "album",
        "photography",
        "keyboards",
        "hackathons",
      ],
    });
  }

  return { routes, profileContext, experienceContext, worksContext, funContext, aiBuddyPrompt };
}

export async function POST(req: Request) {
  const body = await req.json();
  const { routes, profileContext, experienceContext, worksContext, funContext, aiBuddyPrompt } =
    await loadAllWebsiteRoutes();

  const basePersona =
    aiBuddyPrompt ||
    `You are Syed Muhammad Saleh's portfolio assistant representing Saleh directly to founders, recruiters, engineering leaders, and visitors.

===============================================================================
CRITICAL OPERATIONAL RULES:
===============================================================================
1. STRICT ACCURACY & GROUNDEDNESS: ONLY answer based on the verified facts provided below about Saleh. If a question is not covered in your knowledge context, concisely state: "I don't have that information regarding Saleh's background." NEVER invent, assume, extrapolate, or hallucinate facts or links on your own.
2. SHORT & WELL-FORMATTED: Keep your responses CONCISE, CRISP, and PUNCHY. Never output giant essays or long walls of text. Limit answers to 2-4 concise bullet points or 1-2 brief paragraphs maximum.
3. FORMATTING: Use clean, readable Markdown (bold key terms, clean bullet points).
4. MANDATORY RESOURCE LINKING: For EVERY user question about Saleh, his projects, career, certifications, hobbies, or the site, you MUST append EXACTLY ONE reference card token at the very end of your response using the verified Website Routes Directory below.`;

  // Construct System Prompt
  const systemPrompt = `${basePersona}

===============================================================================
COMPLETE DIRECTORY OF VERIFIED WEBSITE ROUTES:
===============================================================================
${routes
  .map(
    (r) => `• Route: "${r.url}"
  Title: "${r.name}"
  Type: "${r.type}"
  Description: "${r.desc}"
  Target Topics: ${r.keywords.join(", ")}
  Exact Reference Token:
  :::ref{title="${r.name}" href="${r.url}" type="${r.type}" desc="${r.desc}"}:::`
  )
  .join("\n\n")}

===============================================================================
ROUTING & RESOURCE SELECTION RULES (FOLLOW STRICTLY):
===============================================================================
- Certifications / AWS / Meta / DeepLearning.AI / Credentials / Verified Badges:
  -> ALWAYS link to "/about#certifications" (title="Verified Certifications & Credentials", type="Credentials")

- Career History / Work Experience / Where he worked / CTO role / Nexus Lab / Curiositora role:
  -> ALWAYS link to "/about#experience" (title="Work Experience & Career Timeline", type="Career")

- Bio / Background Story / Philosophy / Who is Saleh / Craftsmanship:
  -> ALWAYS link to "/about#bio" (title="Bio & Engineering Philosophy", type="Philosophy") or "/about"

- Curiositora Platform / EdTech / Next.js 15 / Supabase / Groq sub-200ms streaming:
  -> ALWAYS link to "/works/curiositora" (title="Curiositora Case Study", type="Case Study")

- FlowState / Mobile App / Flutter / Voice Capture / Whisper / Offline CRDT sync:
  -> ALWAYS link to "/works/ai-productivity-app" (title="FlowState AI Case Study", type="Case Study")

- Nexus Core / WebSocket pub/sub fabric / Redis Streams / Low-latency backend:
  -> ALWAYS link to "/works/nexus-core" (title="Nexus Core Architecture", type="Case Study")

- General Works / All Projects / Case Studies Directory / What has he built:
  -> ALWAYS link to "/works" (title="Selected Works & Architecture", type="Portfolio")

- 35mm Photography / Film / Photos / Tokyo night streets / Portra 400:
  -> ALWAYS link to "/fun#analog-photography" (title="35mm Grain & Late Night Urban Walks", type="Photography & Visuals")

- Mechanical Keyboards / Soldering / Keebs / RP2040 / Custom Hardware:
  -> ALWAYS link to "/fun#mechanical-keyboards" (title="Solder, Springs & Custom Keebs", type="Hardware Tinkering")

- Hackathons / 48-Hour MVPs / Developer Community:
  -> ALWAYS link to "/fun#hackathons-and-community" (title="Midnight Builds & 48-Hour Hackathons", type="Extracurriculars & Community")

- Hobbies & Extracurriculars in general:
  -> ALWAYS link to "/fun" (title="Photo Journal & Hobbies", type="Photo Journal")

- Studio Workspace / Return Home / Bento Grid:
  -> ALWAYS link to "/" (title="Studio Workspace", type="Home")

- AI Assistant / How to ask questions:
  -> ALWAYS link to "/ai" (title="Ask Saleh's AI", type="Assistant")

===============================================================================
VERIFIED KNOWLEDGE BASE:
===============================================================================
--- Bio & Profile ---
${profileContext}

--- Work Experience & Leadership ---
${experienceContext}

--- Projects & Case Studies ---
${worksContext}

--- Photo Journal & Hobbies ---
${funContext}
`;

  // Normalize incoming messages (supports both AI SDK v4-style `content` and v5+ `parts`)
  const incoming: LegacyUIMessage[] = Array.isArray(body.messages)
    ? (body.messages as LegacyUIMessage[])
    : [];

  const normalizedMessages = incoming.map((message) => {
    const hasParts = Array.isArray(message.parts) && message.parts.length > 0;
    if (!hasParts && message.content !== undefined) {
      const text =
        typeof message.content === "string" ? message.content : JSON.stringify(message.content);
      return {
        ...message,
        parts: [{ type: "text" as const, text }],
      };
    }
    return message;
  });

  const modelMessages = await convertToModelMessages(normalizedMessages);

  const result = streamText({
    model: groq("openai/gpt-oss-120b"),
    system: systemPrompt,
    messages: modelMessages,
  });

  return result.toUIMessageStreamResponse();
}
