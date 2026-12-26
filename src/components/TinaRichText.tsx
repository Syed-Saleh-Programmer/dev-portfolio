import { TinaMarkdown, type TinaMarkdownContent } from "tinacms/dist/rich-text";

interface TinaRichTextProps {
  content: TinaMarkdownContent | TinaMarkdownContent[] | null | undefined;
  className?: string;
  compact?: boolean;
}

/**
 * Renders TinaCMS rich-text JSON with the site's prose styling.
 * Use this instead of splitting markdown strings manually.
 */
export function TinaRichText({ content, className, compact = false }: TinaRichTextProps) {
  if (!content) return null;

  const classes = ["tina-content", compact ? "tina-compact" : "", className ?? ""]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes}>
      <TinaMarkdown content={content} />
    </div>
  );
}
