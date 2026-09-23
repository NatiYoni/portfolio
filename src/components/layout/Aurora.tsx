/**
 * Soft colour fields that drift slowly behind the hero. Purely decorative;
 * the base stylesheet stops the drift for reduced-motion visitors.
 */
export function Aurora() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div
        className="animate-aurora-a absolute -top-[20%] -left-[10%] h-[60vh] w-[60vw] max-w-[720px] rounded-full opacity-60 blur-[110px] will-change-transform"
        style={{
          background: "radial-gradient(closest-side, rgb(246 184 91 / 0.42), transparent)",
        }}
      />
      <div
        className="animate-aurora-b absolute top-[5%] right-[-15%] h-[65vh] w-[55vw] max-w-[680px] rounded-full opacity-60 blur-[120px] will-change-transform"
        style={{
          background: "radial-gradient(closest-side, rgb(240 100 126 / 0.36), transparent)",
        }}
      />
      <div
        className="animate-aurora-c absolute bottom-[-25%] left-[25%] h-[55vh] w-[60vw] max-w-[760px] rounded-full opacity-70 blur-[130px] will-change-transform"
        style={{
          background: "radial-gradient(closest-side, rgb(91 75 214 / 0.42), transparent)",
        }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-40"
        style={{ background: "linear-gradient(to bottom, transparent, var(--color-ink))" }}
      />
    </div>
  );
}
