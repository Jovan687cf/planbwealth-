const PARTNERS = [
  "SWISS PRIVATE BANK",
  "GLOBAL TRUST CO.",
  "ZURICH LEGAL",
  "CROWN ADVISORY",
  "PACIFIC WEALTH",
  "ALPINE CAPITAL",
];

export default function PartnerBar() {
  return (
    <section className="bg-navy-950 border-y border-white/5 py-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <p className="text-center text-xs uppercase tracking-[0.25em] text-gray-500 mb-8">
          Trusted By Leading Institutions
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
          {PARTNERS.map((name) => (
            <span
              key={name}
              className="font-sans font-semibold text-sm md:text-base tracking-[0.15em] text-white/20 hover:text-white/40 transition-colors duration-300"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
