import { getExperiences, getProfile, type ProfileRecord } from "@/lib/tina";
import { AboutClientView } from "./AboutClientView";

// Refresh content from Tina Cloud at most every 60 seconds (ISR).
export const revalidate = 60;

const FALLBACK_PROFILE: ProfileRecord = {
  name: "Syed Muhammad Saleh",
  title: "Software Engineer & Product Architect",
  shortBio: null,
  resumeLink: null,
  aboutParagraphs: [
    "I am an engineer and builder obsessed with software craftsmanship. I operate at the intersection of robust backend infrastructure, thoughtful human-computer interaction, and modern generative intelligence.",
    "Currently leading technical systems architecture, I focus on building products that solve real friction, obsess over sub-second latency, and write software that feels tactile and alive.",
    "My engineering philosophy emphasizes clean distributed boundaries, predictable performance under spike loads, and intuitive UX.",
  ],
  certifications: [],
  aiBuddyPrompt: null,
  homeAboutHighlights: [],
  homeWorksDescription: null,
  homeWorksFeatured: [],
  homeHobbiesDescription: null,
  homeHobbiesFooter: null,
  homeAiDescription: null,
  homeAiFooter: null,
  githubUrl: null,
  linkedinUrl: null,
  emailAddress: null,
};

export default async function AboutPage() {
  const [profile, experiences] = await Promise.all([getProfile(), getExperiences()]);

  return <AboutClientView profile={profile ?? FALLBACK_PROFILE} experiences={experiences} />;
}
