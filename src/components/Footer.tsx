import { profile } from "../data/portfolio";

const Footer = () => (
  <footer className="site-footer">
    <div className="container site-footer__inner">
      <div className="site-footer__row">
        <p className="site-footer__identity">
          © {new Date().getFullYear()} {profile.name}
        </p>
        <p className="site-footer__role">
          {profile.role} — {profile.specialization}
        </p>
        <a href="#top" className="site-footer__top">
          Back to top <span aria-hidden="true">↑</span>
        </a>
      </div>

      <div className="site-footer__row site-footer__row--meta">
        <p>
          Set in Instrument Serif, IBM Plex Sans &amp; IBM Plex Mono. Built with
          React and Vite.
        </p>
        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
          <span className="sr-only"> (opens in a new tab)</span>{" "}
          <span aria-hidden="true">↗</span>
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;
