export default function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="flex flex-col leading-none">
      <span className="display text-[1.35rem] tracking-[0.02em] text-ivory sm:text-2xl" style={{ letterSpacing: "0.04em" }}>
        Surprise
      </span>
      {!compact && <span className="label mt-1 text-[0.5rem] tracking-[0.42em] text-gold">The Men's Edit</span>}
    </span>
  );
}
