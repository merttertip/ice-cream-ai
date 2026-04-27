import { features } from "../data/homeData";

const toneStyles = {
  secondary: {
    panel: "bg-secondary-container",
    text: "text-on-secondary-container",
    muted: "text-on-secondary-container/80",
  },
  tertiary: {
    panel: "bg-tertiary-container",
    text: "text-on-tertiary-container",
    muted: "text-on-tertiary-container/80",
  },
  primary: {
    panel: "bg-primary-container",
    text: "text-on-primary-container",
    muted: "text-on-primary-container/80",
  },
  surface: {
    panel: "bg-surface-container-highest",
    text: "text-tertiary",
    muted: "text-on-surface-variant",
  },
};

const FeatureCard = ({ feature }) => {
  const styles = toneStyles[feature.tone];
  const isWide = feature.layout === "wide" || feature.layout === "wideReverse";
  const isReverse = feature.layout === "wideReverse";

  return (
    <article
      className={`rounded-xl p-8 sm:p-10 ${styles.panel} ${
        isWide
          ? `overflow-hidden md:col-span-2 md:flex md:items-center md:gap-8 ${
              isReverse ? "md:flex-row-reverse" : ""
            }`
          : "flex flex-col justify-between"
      }`}
    >
      <div className="relative z-10">
        {feature.icon ? (
          <span className={`material-symbols-outlined mb-6 text-4xl ${styles.text}`}>
            {feature.icon}
          </span>
        ) : null}

        <h3
          className={`mb-4 font-headline font-extrabold ${styles.text} ${
            isWide ? "text-3xl" : "text-2xl"
          }`}
        >
          {feature.title}
        </h3>

        <p className={`max-w-md text-sm leading-relaxed ${styles.muted}`}>
          {feature.description}
        </p>

        {feature.action ? (
          <a
            href="#about"
            className={`mt-6 inline-flex items-center gap-2 font-headline font-bold ${styles.text} hover:underline underline-offset-4`}
          >
            {feature.action}
            <span className="material-symbols-outlined text-[20px]">
              arrow_forward
            </span>
          </a>
        ) : null}

        {feature.stats ? (
          <div className="mt-6 flex gap-4">
            {feature.stats.map((stat, index) => (
              <div key={stat.label} className="flex items-center gap-4">
                {index > 0 ? (
                  <div className="h-10 w-px bg-outline-variant/30" />
                ) : null}
                <div className="text-center">
                  <span className="block font-headline text-2xl font-extrabold text-primary">
                    {stat.value}
                  </span>
                  <span className="text-xs font-bold uppercase text-on-surface-variant">
                    {stat.label}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : null}
      </div>

      {feature.image ? (
        <img
          src={feature.image}
          alt={feature.imageAlt}
          className={`mt-8 h-auto w-64 shrink-0 object-cover md:mt-0 ${
            isReverse
              ? "rounded-lg shadow-[0_14px_28px_rgba(56,58,21,0.14)]"
              : "drop-shadow-lg"
          }`}
        />
      ) : null}
    </article>
  );
};

const FeatureBento = () => {
  return (
    <section id="features" className="mx-auto max-w-7xl px-5 py-24 sm:px-6">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {features.map((feature) => (
          <FeatureCard key={feature.title} feature={feature} />
        ))}
      </div>
    </section>
  );
};

export default FeatureBento;
