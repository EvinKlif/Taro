import React, { useState } from "react";
import "./About.css";

const pillars = [
  {
    symbol: "✦",
    title: "Древняя мудрость",
    text: "Таро уходит корнями в XV век. Мы бережно сохраняем символизм классических колод, открывая его смысл современному человеку.",
  },
  {
    symbol: "☽",
    title: "Интуиция прежде всего",
    text: "Карты не предсказывают будущее — они отражают внутреннее состояние. Мы учим слышать собственный голос через язык арканов.",
  },
  {
    symbol: "◈",
    title: "Глубина практики",
    text: "От первого расклада до медитаций с Мажорными арканами — здесь есть путь для каждого, кто готов идти вглубь.",
  },
  {
    symbol: "⚡",
    title: "Честный разговор",
    text: "Без эзотерического тумана. Мы говорим о таро прямо: как инструменте самопознания, а не магическом оракуле.",
  },
];

const timeline = [
  { year: "2026", text: "Личный кабинет, регистрация/авторизация, история сохраненных гаданий." },
  { year: "2026", text: "Разные виды гаданий" },
  { year: "2026", text: "ИИ-чат" },
  { year: "2026", text: "Углубленная статистика для пользователя" },
  { year: "2026", text: "Мобильное приложение" },
];

const About: React.FC = () => {
  const [activePillar, setActivePillar] = useState<number | null>(null);

  return (
    <section className="about-section">
      <div id="about" className="about-nebula" aria-hidden="true" />
      <div className="footer-top-glow" aria-hidden="true" />
      <div className="about-container">

        {/* ── Hero ── */}
        <div className="about-hero">
          <div className="about-divider">
            <span className="about-divider-line" />
            <span className="about-divider-symbol">✦</span>
            <span className="about-divider-line" />
          </div>
          <h1 className="about-title">О проекте</h1>
          <p className="about-lead">
            Мы — пространство для тех, кто ищет в таро не гадание,<br />
            а язык разговора с собой.
          </p>
        </div>

        {/* ── Quote block ── */}
        <div className="about-quote">
          <div className="about-quote__mark">"</div>
          <blockquote className="about-quote__text">
            Карты не говорят тебе, что произойдёт.<br />
            Они показывают, кем ты являешься прямо сейчас.
          </blockquote>
          <cite className="about-quote__author">— из предисловия к нашей колоде</cite>
        </div>

        {/* ── Description ── */}
        <div className="about-text-block">
          <p>
            Этот проект появился из простой идеи: таро — слишком богатая система, чтобы оставаться
            уделом только тех, кто «верит» или «не верит». Это архив человеческих состояний, зашифрованный
            в образах. Радость Шута, неподвижность Отшельника, катастрофа Башни — всё это происходит
            внутри нас ежедневно.
          </p>
          <p>
            Мы создали пространство, где карты изучают думающие люди: психологи, художники,
            философы и просто те, кому важно понять себя глубже.
          </p>
        </div>

        {/* ── Pillars ── */}
        <div className="about-pillars-header">
          <span className="about-eyebrow">Наши принципы</span>
        </div>
        <div className="about-pillars">
          {pillars.map((p, i) => (
            <div
              key={i}
              className={`pillar-card ${activePillar === i ? "pillar-card--active" : ""}`}
              onMouseEnter={() => setActivePillar(i)}
              onMouseLeave={() => setActivePillar(null)}
            >
              <div className="pillar-card__glow" />
              <span className="pillar-card__symbol">{p.symbol}</span>
              <h3 className="pillar-card__title">{p.title}</h3>
              <p className="pillar-card__text">{p.text}</p>
            </div>
          ))}
        </div>

        {/* ── Timeline ── */}
        <div className="about-timeline-header">
          <div className="about-divider">
            <span className="about-divider-line" />
            <span className="about-divider-symbol" style={{ fontSize: "12px" }}>◈</span>
            <span className="about-divider-line" />
          </div>
          <span className="about-eyebrow">Развитие проекта</span>
        </div>

        <div className="about-timeline">
          {timeline.map((item, i) => (
            <div key={i} className="timeline-item">
              <div className="timeline-item__year">{item.year}</div>
              <div className="timeline-item__dot" />
              <div className="timeline-item__text">{item.text}</div>
            </div>
          ))}
          <div className="timeline-line" />
        </div>

      </div>
    </section>
  );
};

export default About;
