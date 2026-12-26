import { getHobbies } from "@/lib/tina";
import { FunClientView, type HobbyEntry } from "./FunClientView";

// Refresh content from Tina Cloud at most every 60 seconds (ISR).
export const revalidate = 60;

function getStamp(category: string): string {
  if (category.includes("Photo")) return "35MM • ANALOG GRAIN";
  if (category.includes("Hardware")) return "QMK • RP2040 SOLDER";
  return "48H • PRODUCTION MVP";
}

export default async function FunPage() {
  const hobbies = await getHobbies();
  const entries: HobbyEntry[] = hobbies.map((hobby) => ({
    slug: hobby.slug,
    title: hobby.title,
    category: hobby.category,
    date: hobby.date,
    location: hobby.location,
    tagline: hobby.tagline,
    stamp: getStamp(hobby.category),
    photos: hobby.photos,
    body: hobby.body,
  }));

  return <FunClientView hobbies={entries} />;
}
