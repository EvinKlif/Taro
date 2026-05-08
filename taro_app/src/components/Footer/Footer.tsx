import React from "react";
import "./Footer.css";

const navLinks = [
  { label: "О проекте", href: "#about" },
  { label: "Новости", href: "#news" },
];

const socials = [
  {
    label: "Telegram",
    href: "#",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        <path
          d="M21.8 3.2L2.6 10.6c-1.3.5-1.3 1.3-.2 1.6l4.9 1.5 1.9 5.8c.2.7.5.9 1 .9.4 0 .6-.2.9-.4l2.7-2.6 5 3.7c.9.5 1.6.2 1.8-.9l3.3-15.5c.3-1.4-.5-2-1.1-1.7z"
          fill="currentColor"
        />
      </svg>
    ),
  },
  {
    label: "ВКонтакте",
    href: "https://vk.com",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        <path
          d="M13.2 17c-5.4 0-8.5-3.7-8.6-9.9H7.2c.1 4.5 2.1 6.4 3.6 6.8V7.1h2.6v3.9c1.5-.2 3-2 3.5-3.9H19c-.4 2.3-2.1 4.1-3.4 4.8 1.3.6 3.2 2.2 3.9 5H17c-.6-1.9-2.1-3.3-4-3.5V17h-.8z"
          fill="currentColor"
        />
      </svg>
    ),
  },

];

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div id="contacts" className="footer-nebula" aria-hidden="true" />

      {/* Top border glow */}
      <div className="footer-top-glow" aria-hidden="true" />

      <div className="footer-container">

        {/* ── Main row ── */}
        <div className="footer-main">

          {/* Brand */}
          <div className="footer-brand">
            <div className="footer-logo">
              <span className="footer-logo__symbol">☽</span>
              <span className="footer-logo__name">Таро</span>
            </div>
            <p className="footer-brand__desc">
              Пространство для тех, кто ищет в картах язык разговора с собой.
              Арканы, расклады, знания.
            </p>
            {/* Social icons */}
            <div className="footer-socials">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  className="footer-social"
                  aria-label={s.label}
                  title={s.label}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Nav */}
          <nav className="footer-nav">
            <p className="footer-nav__title">Навигация</p>
            <ul className="footer-nav__list">
              {navLinks.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="footer-nav__link">
                    <span className="footer-nav__dot" />
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

        </div>

        {/* ── Divider ── */}
        <div className="footer-divider">
          <span className="footer-divider-line" />
          <span className="footer-divider-symbol">◈</span>
          <span className="footer-divider-line" />
        </div>

        {/* ── Bottom row ── */}
        <div className="footer-bottom">
          <p className="footer-copy">
            © {new Date().getFullYear()} Таро. Все права защищены. ⚠️ Развлекательный характер, 18+
          </p>
          <div className="footer-bottom-links">
            <a href="#" className="footer-bottom-link">Политика конфиденциальности</a>
            <span className="footer-bottom-sep">·</span>
            <a href="#" className="footer-bottom-link">Условия использования</a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
