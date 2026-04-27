import { hero } from "../data/homeData";

const Hero = () => {
  return (
    <section
      id="top"
      className="relative mx-auto grid max-w-7xl items-center gap-12 overflow-hidden px-5 py-12 sm:px-6 md:grid-cols-2 md:py-24"
    >
      <div className="z-10">
        <span className="mb-6 inline-block rounded-full bg-secondary-container px-4 py-1.5 font-headline text-xs font-bold uppercase tracking-[0.18em] text-on-secondary-container">
          {hero.eyebrow}
        </span>

        <h1 className="mb-8 max-w-2xl font-headline text-5xl font-extrabold leading-[1.08] text-tertiary sm:text-6xl md:text-7xl">
          {hero.titleStart}{" "}
          <span className="italic text-primary">{hero.titleAccent}</span>{" "}
          {hero.titleEnd}
        </h1>

        <p className="mb-10 max-w-lg text-lg leading-relaxed text-on-surface-variant md:text-xl">
          {hero.description}
        </p>

        <div className="flex flex-wrap gap-4">
          <button
            type="button"
            className="rounded-xl bg-primary px-8 py-4 font-headline font-bold text-on-primary shadow-[0_10px_30px_rgba(157,72,103,0.2)] transition-all hover:opacity-90 active:scale-95"
          >
            {hero.primaryAction}
          </button>
          <button
            type="button"
            className="rounded-xl bg-surface-container-highest px-8 py-4 font-headline font-bold text-on-secondary-container transition-all hover:bg-surface-container-high active:scale-95"
          >
            {hero.secondaryAction}
          </button>
        </div>
      </div>

      <div className="relative">
        <div className="absolute inset-0 -z-10 scale-110 rounded-full bg-primary-container/20 blur-3xl" />
        <img
          src={hero.image}
          alt={hero.imageAlt}
          className="h-auto w-full rotate-3 drop-shadow-[0_20px_50px_rgba(56,58,21,0.15)] transition-transform duration-700 hover:rotate-0"
        />
      </div>
    </section>
  );
};

export default Hero;
