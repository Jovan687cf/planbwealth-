interface CtaBannerProps {
  imageSrc: string;
  heading: string;
  body?: string;
  ctaText: string;
  ctaHref: string;
}

export default function CtaBanner({ imageSrc, heading, body, ctaText, ctaHref }: CtaBannerProps) {
  return (
    <section className="relative py-20 md:py-28 overflow-hidden">
      <img
        src={imageSrc}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-navy-950/70" />
      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
        <h2 className="display-md text-white mb-6">{heading}</h2>
        {body && (
          <p className="text-lg text-gray-300 mb-8 leading-relaxed">{body}</p>
        )}
        <a
          href={ctaHref}
          className="inline-flex items-center justify-center gap-2 border-2 border-white/40 text-white font-semibold px-10 py-4 rounded-lg hover:border-white/70 hover:bg-white/5 transition-all duration-300 text-lg"
        >
          {ctaText}
        </a>
      </div>
    </section>
  );
}
