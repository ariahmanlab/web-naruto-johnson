interface QuoteBlockProps {
  quote: string;
  color?: string;
}

export default function QuoteBlock({
  quote,
  color = "#FFD700",
}: QuoteBlockProps) {
  return (
    <blockquote
      className="font-quote italic text-lg md:text-xl text-text-secondary pl-4 leading-relaxed"
      style={{ borderLeft: `3px solid ${color}` }}
    >
      &ldquo;{quote}&rdquo;
    </blockquote>
  );
}
