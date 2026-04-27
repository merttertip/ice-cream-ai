import { legalLinks } from "../data/homeData";

const Footer = () => {
  return (
    <footer
      id="contact"
      className="mt-24 w-full bg-surface shadow-[0_-1px_0_rgba(187,188,140,0.15)]"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 px-5 py-12 sm:px-8 md:flex-row">
        <div className="flex flex-col items-center gap-4 md:items-start">
          <span className="font-headline text-xl font-bold text-tertiary">
            The Artisanal Scoop
          </span>
          <p className="text-center font-body text-xs uppercase tracking-widest text-secondary md:text-left">
            © 2024 The Artisanal Scoop. Taze ve Zanaatkar.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-6">
          {legalLinks.map((link) => (
            <a
              key={link}
              href="#legal"
              className="font-body text-xs uppercase tracking-widest text-on-surface-variant underline-offset-4 transition-colors hover:text-primary hover:underline"
            >
              {link}
            </a>
          ))}
        </div>

        <div className="flex gap-4">
          <a
            href="#social"
            aria-label="Sosyal medya"
            className="text-tertiary transition-colors hover:text-primary"
          >
            <span className="material-symbols-outlined">social_leaderboard</span>
          </a>
          <a
            href="#social"
            aria-label="Retweet"
            className="text-tertiary transition-colors hover:text-primary"
          >
            <span className="material-symbols-outlined">retweet</span>
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
