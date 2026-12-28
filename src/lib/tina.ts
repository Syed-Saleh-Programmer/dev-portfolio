import { client } from "../../tina/__generated__/client";
import type {
  ExperienceConnectionQuery,
  HobbyConnectionQuery,
  ProfileQuery,
  WorkConnectionQuery,
  WorkQuery,
} from "../../tina/__generated__/types";
import type { TinaMarkdownContent } from "tinacms/dist/rich-text";

export interface WorkGalleryItem {
  image: string;
  caption: string | null;
}

export interface WorkRecord {
  slug: string;
  relativePath: string;
  title: string;
  summary: string;
  previewImage: string | null;
  liveLink: string | null;
  githubLink: string | null;
  year: string | null;
  role: string | null;
  techStack: string[];
  gallery: WorkGalleryItem[];
  body: TinaMarkdownContent | null;
}

export interface ExperienceRecord {
  slug: string;
  relativePath: string;
  role: string;
  company: string;
  duration: string;
  location: string | null;
  description: TinaMarkdownContent | null;
}

export interface HobbyPhoto {
  image: string;
  caption: string | null;
  rotation: string | null;
}

export interface HobbyRecord {
  slug: string;
  relativePath: string;
  title: string;
  category: string;
  date: string | null;
  location: string | null;
  tagline: string | null;
  photos: HobbyPhoto[];
  body: TinaMarkdownContent | null;
}

export interface CertificationRecord {
  name: string;
  issuer: string;
  date: string | null;
  image: string | null;
  credentialUrl: string | null;
  skills: string[];
}

export interface ProfileRecord {
  name: string;
  title: string | null;
  shortBio: string | null;
  resumeLink: string | null;
  aboutParagraphs: string[];
  certifications: CertificationRecord[];
  aiBuddyPrompt: string | null;
  homeAboutHighlights: string[];
  homeWorksDescription: string | null;
  homeWorksFeatured: string[];
  homeHobbiesDescription: string | null;
  homeHobbiesFooter: string | null;
  homeAiDescription: string | null;
  homeAiFooter: string | null;
  githubUrl: string | null;
  linkedinUrl: string | null;
  emailAddress: string | null;
}

type WorkNode = NonNullable<
  NonNullable<NonNullable<WorkConnectionQuery["workConnection"]["edges"]>[number]>["node"]
>;
type ExperienceNode = NonNullable<
  NonNullable<NonNullable<ExperienceConnectionQuery["experienceConnection"]["edges"]>[number]>["node"]
>;
type HobbyNode = NonNullable<
  NonNullable<NonNullable<HobbyConnectionQuery["hobbyConnection"]["edges"]>[number]>["node"]
>;
type ProfileNode = ProfileQuery["profile"];

function slugFromRelativePath(relativePath: string): string {
  return relativePath.replace(/\.(md|mdx)$/i, "");
}

function mapWork(node: WorkNode | WorkQuery["work"]): WorkRecord {
  return {
    slug: slugFromRelativePath(node._sys.relativePath),
    relativePath: node._sys.relativePath,
    title: node.title,
    summary: node.summary,
    previewImage: node.previewImage,
    liveLink: node.liveLink,
    githubLink: node.githubLink,
    year: node.year,
    role: node.role,
    techStack: (node.techStack ?? []).filter((tech): tech is string => Boolean(tech)),
    gallery: (node.gallery ?? [])
      .filter((item): item is NonNullable<typeof item> => Boolean(item?.image))
      .map((item) => ({ image: item.image as string, caption: item.caption ?? null })),
    body: node.body,
  };
}

function mapExperience(node: ExperienceNode): ExperienceRecord {
  return {
    slug: slugFromRelativePath(node._sys.relativePath),
    relativePath: node._sys.relativePath,
    role: node.role,
    company: node.company,
    duration: node.duration,
    location: node.location,
    description: node.description,
  };
}

function mapHobby(node: HobbyNode): HobbyRecord {
  return {
    slug: slugFromRelativePath(node._sys.relativePath),
    relativePath: node._sys.relativePath,
    title: node.title,
    category: node.category,
    date: node.date,
    location: node.location,
    tagline: node.tagline,
    photos: (node.photos ?? [])
      .filter((photo): photo is NonNullable<typeof photo> => Boolean(photo?.image))
      .map((photo) => ({
        image: photo.image as string,
        caption: photo.caption ?? null,
        rotation: photo.rotation ?? null,
      })),
    body: node.body,
  };
}

function mapProfile(node: ProfileNode): ProfileRecord {
  const home = node as ProfileNode & Partial<ProfileRecord>;
  return {
    name: node.name,
    title: node.title,
    shortBio: node.shortBio,
    resumeLink: node.resumeLink,
    aboutParagraphs: (node.aboutParagraphs ?? []).filter(
      (paragraph): paragraph is string => Boolean(paragraph)
    ),
    certifications: (node.certifications ?? [])
      .filter((cert): cert is NonNullable<typeof cert> => Boolean(cert))
      .map((cert) => ({
        name: cert.name,
        issuer: cert.issuer,
        date: cert.date,
        image: cert.image,
        credentialUrl: cert.credentialUrl,
        skills: (cert.skills ?? []).filter((skill): skill is string => Boolean(skill)),
      })),
    aiBuddyPrompt: node.aiBuddyPrompt,
    homeAboutHighlights: home.homeAboutHighlights ?? [],
    homeWorksDescription: home.homeWorksDescription ?? null,
    homeWorksFeatured: home.homeWorksFeatured ?? [],
    homeHobbiesDescription: home.homeHobbiesDescription ?? null,
    homeHobbiesFooter: home.homeHobbiesFooter ?? null,
    homeAiDescription: home.homeAiDescription ?? null,
    homeAiFooter: home.homeAiFooter ?? null,
    githubUrl: home.githubUrl ?? null,
    linkedinUrl: home.linkedinUrl ?? null,
    emailAddress: home.emailAddress ?? null,
  };
}

export async function getWorks(): Promise<WorkRecord[]> {
  const { data } = await client.queries.workConnection();
  return (data.workConnection.edges ?? [])
    .map((edge) => edge?.node)
    .filter((node): node is WorkNode => Boolean(node))
    .map(mapWork);
}

export async function getWork(slug: string): Promise<WorkRecord | null> {
  const relativePath = /\.(md|mdx)$/i.test(slug) ? slug : `${slug}.mdx`;
  try {
    const { data } = await client.queries.work({ relativePath });
    if (!data.work) return null;
    return mapWork(data.work);
  } catch {
    return null;
  }
}

export async function getExperiences(): Promise<ExperienceRecord[]> {
  const { data } = await client.queries.experienceConnection();
  return (data.experienceConnection.edges ?? [])
    .map((edge) => edge?.node)
    .filter((node): node is ExperienceNode => Boolean(node))
    .map(mapExperience);
}

export async function getHobbies(): Promise<HobbyRecord[]> {
  const { data } = await client.queries.hobbyConnection();
  return (data.hobbyConnection.edges ?? [])
    .map((edge) => edge?.node)
    .filter((node): node is HobbyNode => Boolean(node))
    .map(mapHobby);
}

export async function getProfile(): Promise<ProfileRecord | null> {
  const { data } = await client.queries.profile({ relativePath: "main.json" });
  if (!data.profile) return null;
  return mapProfile(data.profile);
}

interface RichTextNode {
  type?: string;
  text?: string;
  children?: RichTextNode[];
}

const BLOCK_TYPES = new Set([
  "p",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "li",
  "blockquote",
  "code_block",
]);

/** Convert Tina rich-text JSON into plain text for prompts and metadata. */
export function richTextToPlainText(content: unknown): string {
  if (!content) return "";

  const nodes = (Array.isArray(content) ? content : [content]) as RichTextNode[];

  const walk = (node: RichTextNode): string => {
    if (typeof node.text === "string") return node.text;
    if (node.type === "break") return "\n";
    if (node.type === "code_block") return `${node.text ?? ""}\n`;

    const inner = (node.children ?? []).map(walk).join("");
    if (node.type && BLOCK_TYPES.has(node.type)) return `${inner}\n`;
    return inner;
  };

  return nodes
    .map(walk)
    .join("")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}
