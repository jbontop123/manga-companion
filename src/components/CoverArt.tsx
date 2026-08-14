type Props = {
  title: string;
  hue: number;
  className?: string;
};

export function CoverArt({ title, hue, className = "" }: Props) {
  const initials = title
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("");

  return (
    <div
      className={`relative overflow-hidden rounded-md ${className}`}
      style={{
        background: `linear-gradient(155deg, oklch(0.52 0.19 ${hue}), oklch(0.24 0.09 ${(hue + 45) % 360}) 70%, oklch(0.16 0.04 ${(hue + 90) % 360}))`,
      }}
      aria-hidden="true"
    >
      <div
        className="absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            "repeating-linear-gradient(115deg, rgba(255,255,255,0.18) 0 2px, transparent 2px 9px)",
        }}
      />
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-3xl font-black tracking-tighter text-foreground/70 mix-blend-overlay">
          {initials}
        </span>
      </div>
    </div>
  );
}