import React, { useState } from "react";
import "./News.css";

interface NewsItem {
  id: number;
  category: string;
  date: string;
  title: string;
  description: string;
  arcana: string;
  symbol: string;
}

const newsData: NewsItem[] = [
  {
    id: 1,
    category: "Событие",
    date: "7 апреля 2026",
    title: "Taro Mystery открыт! Добро пожаловать в мир карт",
    description:
      "Мы рады приветствовать вас на нашем новом проекте. Сейчас сайт находится на стадии активного развития. Спасибо, что вы с нами в самом начале пути!",
    arcana: "",
    symbol: "",
  },
  {
    id: 2,
    category: "Инфо",
    date: "7 апреля 2026",
    title: "Старт проекта: функция «Карта дня» уже доступна",
    description:
      "«Сегодня мы запускаем Taro Mystery! На данном этапе сайт сосредоточен на одной главной функции — Карта дня.",
    arcana: "",
    symbol: "",
  }
];

// const FILTERS = ["Все", "Предсказания", "Расклады", "Арканы", "Практика"];

const categoryColor: Record<string, string> = {
  Событие: "cat--violet",
  Инфо: "cat--blue",
  Арканы: "cat--rose",
  Практика: "cat--teal",
};

const News: React.FC = () => {
  const [activeFilter, /*setActiveFilter*/] = useState("Все");

  const filtered =
    activeFilter === "Все"
      ? newsData
      : newsData.filter((n) => n.category === activeFilter);

  const [featured, ...rest] = filtered;

  return (
    <section className="news-section">
      <div id="news" className="news-nebula" aria-hidden="true" />
      <div className="footer-top-glow" aria-hidden="true" />

      <div className="news-container">
        <div className="news-header">
          <div className="news-divider">
            <span className="news-divider-line" />
            <span className="news-divider-symbol">✦</span>
            <span className="news-divider-line" />
          </div>
          <h2 className="news-title">Новости</h2>
        </div>


        {filtered.length === 0 && (
          <p className="news-empty">Статей в этой категории пока нет.</p>
        )}

        {filtered.length > 0 && (
          <div className="news-grid">
            {featured && (
              <article className="news-card news-card--featured">
                <div className="news-card__glow" />
                <div className="news-card__arcana">
                  <span className="arcana-symbol">{featured.symbol}</span>
                  <span className="arcana-name">{featured.arcana}</span>
                </div>
                <div className="news-card__body">
                  <div className="news-card__meta">
                    <span className={`news-cat ${categoryColor[featured.category] ?? ""}`}>
                      {featured.category}
                    </span>
                    <span className="news-date">{featured.date}</span>
                  </div>
                  <h3 className="news-card__title">{featured.title}</h3>
                  <p className="news-card__desc">{featured.description}</p>
                </div>
              </article>
            )}

            <div className="news-secondary">
              {rest.map((item) => (
                <article key={item.id} className="news-card news-card--small">
                  <div className="news-card__glow news-card__glow--sm" />
                  <div className="news-card__body">
                    <div className="news-card__meta">
                      <span className="news-symbol">{item.symbol}</span>
                      <span className={`news-cat ${categoryColor[item.category] ?? ""}`}>
                        {item.category}
                      </span>
                      <span className="news-date">{item.date}</span>
                    </div>
                    <h3 className="news-card__title news-card__title--sm">{item.title}</h3>
                    <p className="news-card__desc news-card__desc--sm">{item.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        <div className="news-divider news-divider--bottom">
          <span className="news-divider-line" />
          <span className="news-divider-symbol" style={{ fontSize: "12px" }}>◈</span>
          <span className="news-divider-line" />
        </div>
      </div>
    </section>
  );
};

export default News;
