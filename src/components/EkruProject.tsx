import Image from 'next/image';

const screenshots = [
  {
    src: '/images/ekru/tea-tin.webp',
    alt: 'EKRU homepage with a black tea tin beside the introduction to its botanical blend',
    width: 1900,
    height: 957,
  },
  {
    src: '/images/ekru/formulation.webp',
    alt: 'EKRU formulation section showing swirling tea and tasting notes for licorice, peppermint, fennel and basil',
    width: 1897,
    height: 1020,
  },
];

export default function EkruProject({ standalone = false }: { standalone?: boolean }) {
  return (
    <section className="mt-16" aria-labelledby="ekru-title">
      <h3 id="ekru-title" className={`mb-8 text-xl font-bold ${standalone ? 'text-white/80' : 'text-[#326789]/80'}`}>
        <a
          href="https://thejake.design/EKRU"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 hover:underline underline-offset-4"
        >
          EKRU <span aria-hidden="true">↗</span>
        </a>
      </h3>
      <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-2">
        {screenshots.map(({ src, alt, width, height }) => (
          <Image
            key={src}
            src={src}
            alt={alt}
            width={width}
            height={height}
            className="h-auto w-full border border-[#326789]/8 shadow-sm"
          />
        ))}
      </div>
    </section>
  );
}
