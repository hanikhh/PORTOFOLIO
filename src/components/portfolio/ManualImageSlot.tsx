import { ImagePlus } from "lucide-react";

interface ManualImageSlotProps {
  label: string;
}

/** Compact floating corner tag indicating a placeholder image can be swapped with Hanik's real screenshot/photo. */
export function ManualImageSlot({ label }: ManualImageSlotProps) {
  return (
    <div className="inline-flex items-center gap-1.5 rounded-lg border border-ink/35 bg-background/90 px-2.5 py-1 text-[10px] font-semibold text-ink backdrop-blur-sm">
      <ImagePlus className="h-3 w-3 shrink-0 text-petal" />
      <span>{label}</span>
    </div>
  );
}
