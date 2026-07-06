import { StarIcon } from "@/components/icons";

function stylesFor(rating: number): { text: string; bg: string } {
  if (rating >= 5) return { text: "text-rate-green", bg: "bg-rate-green/[0.08]" };
  if (rating >= 4) return { text: "text-rate-amber", bg: "bg-rate-amberBg/[0.08]" };
  if (rating >= 3) return { text: "text-rate-orange", bg: "bg-rate-orange/[0.08]" };
  return { text: "text-rate-red", bg: "bg-rate-red/[0.08]" };
}

export default function RatingBadge({ rating }: { rating: number }) {
  const { text, bg } = stylesFor(rating);
  return (
    <span
      className={`inline-flex items-center gap-0.5 rounded-md px-1 py-0.5 text-xs font-semibold leading-[18px] ${text} ${bg}`}
    >
      {rating.toFixed(1)}
      <StarIcon className="h-3 w-3 shrink-0" />
    </span>
  );
}