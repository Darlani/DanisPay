/**
 * Subtle pure-CSS Deep Navy + Cyan ambient top glow matching DaPay dark surfaces.
 */
export default function DaPayAmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 z-0 h-96 overflow-hidden"
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 50% 0%, rgba(14,165,233,0.14), transparent 72%)",
        }}
      />
      <div className="absolute -top-24 right-0 h-80 w-96 rounded-full bg-sky-500/10 blur-[110px]" />
      <div className="absolute top-8 left-0 h-72 w-80 rounded-full bg-blue-600/10 blur-[110px]" />
    </div>
  );
}
