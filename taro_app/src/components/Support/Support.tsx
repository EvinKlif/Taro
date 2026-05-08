import React, { useState } from "react";
import "./Support.css";
const url = import.meta.env.VITE_SBP
// Замени src на путь к своему QR-коду: import qrImage from "./your-qr.png";
const QR_PLACEHOLDER = "/image/qr.jpg";

const Support: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <section className="support-section">
      <div className="support-nebula" aria-hidden="true" />

      <div className="support-container">

        {/* ── Header ── */}
        <div className="support-header">
          <div className="support-divider">
            <span className="support-divider-line" />
            <span className="support-divider-symbol">✦</span>
            <span className="support-divider-line" />
          </div>
          <h2 className="support-title">Помощь проекту</h2>
          <p className="support-subtitle">
            Этот проект существует благодаря людям, которым он важен.
            <br />Если он важен и вам — вы можете поддержать его.
          </p>
        </div>

        {/* ── Main card ── */}
        <div className="support-card">
          <div className="support-card__glow" aria-hidden="true" />

          {/* Left: text */}
          <div className="support-card__left">

            <p className="support-card__eyebrow">Почему это важно</p>
            <p className="support-card__text">
              Мы не размещаем рекламу и не продаём данные. Весь контент создаётся с любовью и
              остаётся бесплатным. Ваша поддержка позволяет нам продолжать.
            </p>

            <p className="support-card__note">
              Любая сумма имеет значение — даже самая небольшая.
            </p>
          </div>

          {/* Right: QR */}
          <div className="support-card__right">
            <div className="support-qr-wrap">
              <div className="support-qr-ring support-qr-ring--1" aria-hidden="true" />
              <div className="support-qr-ring support-qr-ring--2" aria-hidden="true" />

              <div className="support-qr-frame">
                {/* Угловые уголки */}
                <span className="qr-corner qr-corner--tl" />
                <span className="qr-corner qr-corner--tr" />
                <span className="qr-corner qr-corner--bl" />
                <span className="qr-corner qr-corner--br" />

                <img
                  src={QR_PLACEHOLDER}
                  alt="QR-код для перевода"
                  className="support-qr-img"
                  width={180}
                  height={180}
                />
              </div>

              <p className="support-qr-label">Отсканируй камерой телефона</p>

              <button className="support-copy-btn" onClick={handleCopy}>
                {copied ? (
                  <>
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    Скопировано
                  </>
                ) : (
                  <>
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <rect x="9" y="9" width="13" height="13" rx="2" />
                      <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
                    </svg>
                    Скопировать ссылку
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* ── Bottom divider ── */}
        <div className="support-divider support-divider--bottom">
          <span className="support-divider-line" />
          <span className="support-divider-symbol" style={{ fontSize: "12px" }}>◈</span>
          <span className="support-divider-line" />
        </div>
      </div>
    </section>
  );
};

export default Support;
