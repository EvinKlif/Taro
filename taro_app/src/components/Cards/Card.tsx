// CardOfDay.tsx
import React, { useState, useCallback, useRef, useEffect } from "react";
import "./Card.css";

// 1. ИМПОРТ АНАЛИТИКИ
// Убедитесь, что путь к файлу правильный!
import { trackEvent } from "../Analytics/analytics.ts"; 

// ─── API ──────────────────────────────────────────────────────────────────────
const API_BASE = "http://127.0.0.1:8000";

interface TarotCard {
  id: number;
  name: string;
  image_url: string;
  description: string;
}

async function fetchRandomCards(): Promise<TarotCard[]> {
  const res = await fetch(`${API_BASE}/card/random`);
  if (!res.ok) throw new Error(`Server error: ${res.status}`);
  return res.json();
}

function getImageUrl(image_url: string): string {
  return `${API_BASE}/images/${image_url}.jpg`;
}

// ─── Card Back Image ──────────────────────────────────────────────────────────
// 👇 Замени путь на свою картинку рубашки, например: "/images/card-back.jpg"
const CARD_BACK_IMAGE = "/image/card_back.jpg";

const CardBack: React.FC<{ dimmed?: boolean; selected?: boolean }> = ({ dimmed, selected }) => (
  <img
    src={CARD_BACK_IMAGE}
    alt="Card back"
    aria-hidden="true"
    className={`cod-back-svg${dimmed ? ` cod-back-svg--dimmed` : ""}${selected ? ` cod-back-svg--selected` : ""}`}
  />
);

// ─── Phase type ───────────────────────────────────────────────────────────────
type Phase = "idle" | "loading" | "choosing" | "revealing" | "revealed";

// ─── Main Component ───────────────────────────────────────────────────────────
const CardOfDay: React.FC = () => {
  const [phase, setPhase]           = useState<Phase>("idle");
  const [cards, setCards]           = useState<TarotCard[]>([]);
  const [chosen, setChosen]         = useState<TarotCard | null>(null);
  const [chosenIdx, setChosenIdx]   = useState<number | null>(null);
  const [showInfo, setShowInfo]     = useState(false);
  const [error, setError]           = useState<string | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Реф для защиты от повторной отправки события просмотра
  const hasTrackedView = useRef(false);

  const clearTimer = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
  };

  // Reset showInfo when leaving revealed state
  useEffect(() => {
    if (phase !== "revealed") setShowInfo(false);
  }, [phase]);

  // 2. ОТСЛЕЖИВАНИЕ ПРОСМОТРА (VIEW)
  // Срабатывает один раз при появлении компонента на экране
  useEffect(() => {
    if (hasTrackedView.current) return;
    
    trackEvent('view_card_section');
    hasTrackedView.current = true;
  }, []);

  // ── Step 1: button click → fetch 3 cards ──
  const handleDraw = useCallback(async () => {
    clearTimer();
    if (phase === "loading") return;

    // 3. ОТСЛЕЖИВАНИЕ КЛИКА (CLICK)
    // Отправляем событие сразу при нажатии на кнопку "Карта Дня"
    trackEvent('click_get_card');

    setPhase("loading");
    setError(null);
    setChosen(null);
    setChosenIdx(null);
    setCards([]);

    try {
      const results = await fetchRandomCards();
      setCards(results);
      setPhase("choosing");
    } catch {
      setError("Не удалось получить карты. Попробуй ещё раз.");
      setPhase("idle");
    }
  }, [phase]);

  // ── Step 2: user picks one of the 3 cards ──
  const handleChoose = useCallback((card: TarotCard, idx: number) => {
    if (phase !== "choosing") return;
    setChosen(card);
    setChosenIdx(idx);
    setPhase("revealing");
    
    // Опционально: можно отслеживать выбор конкретной позиции
    // trackEvent('select_card_position', { position: idx + 1 });

    // After the flip animation, show info
    timerRef.current = setTimeout(() => {
      setPhase("revealed");
      timerRef.current = setTimeout(() => setShowInfo(true), 580);
    }, 700);
  }, [phase]);

  const isExpanded = phase !== "idle" && phase !== "loading";
  const imageUrl = chosen ? getImageUrl(chosen.image_url) : null;

  return (
    <div className="cod-wrapper">
      {/* ── Expanding panel ── */}
      <div className={`cod-panel ${isExpanded ? "cod-panel--expanded" : ""}`}>

        {/* ── Idle / loading: collapsed card back ── */}
        <div
          className={`cod-thumb ${isExpanded ? "cod-thumb--hidden" : ""}`}
          onClick={phase === "idle" ? handleDraw : undefined}
          style={phase === "idle" ? { cursor: "pointer", pointerEvents: "all" } : undefined}
          role={phase === "idle" ? "button" : undefined}
          aria-label={phase === "idle" ? "Карта Дня" : undefined}
        >
          {phase === "loading" ? <div className="cod-spinner" /> : <CardBack />}
        </div>

        {/* ── Choosing: 3 face-down cards ── */}
        <div className={`cod-choose-inner ${phase === "choosing" || phase === "revealing" ? "cod-choose-inner--visible" : ""} ${phase === "revealing" || phase === "revealed" ? "cod-choose-inner--hidden" : ""}`}>
          <p className="cod-choose-prompt">✦ Выбери свою карту дня ✦</p>
          <div className="cod-cards-row">
            {[0, 1, 2].map((idx) => (
              <button
                key={idx}
                className={`cod-card-pick${chosenIdx === idx ? " cod-card-pick--chosen" : ""}${chosenIdx !== null && chosenIdx !== idx ? " cod-card-pick--unchosen" : ""}`}
                onClick={() => cards[idx] && handleChoose(cards[idx], idx)}
                disabled={phase !== "choosing"}
                aria-label={`Выбрать карту ${idx + 1}`}
                style={{ animationDelay: `${idx * 0.12}s` }}
              >
                <CardBack
                  selected={chosenIdx === idx}
                  dimmed={chosenIdx !== null && chosenIdx !== idx}
                />
                <span className="cod-card-pick__num">{idx + 1}</span>
              </button>
            ))}
          </div>
        </div>

        {/* ── Revealed: left text, right image (unchanged layout) ── */}
        <div className={`cod-expanded-inner ${showInfo ? "cod-expanded-inner--visible" : ""}`}>
          <div className="cod-info">
            <p className="cod-info__eyebrow">✦ Карта Дня ✦</p>
            <h2 className="cod-info__name">{chosen?.name}</h2>
            <div className="cod-info__rule" aria-hidden="true" />
            <p className="cod-info__description">{chosen?.description}</p>
          </div>

          <div className="cod-image-wrap">
            {imageUrl && (
              <img
                className="cod-image"
                src={imageUrl}
                alt={chosen?.name}
                onError={(e) => { (e.target as HTMLImageElement).style.opacity = "0"; }}
              />
            )}
          </div>
        </div>
      </div>

      {/* ── Error ── */}
      {error && <p className="cod-error" role="alert">{error}</p>}

      {/* ── Button ── */}
      <button
        className="cod-btn"
        onClick={handleDraw}
        disabled={phase === "loading" || phase === "choosing" || phase === "revealing"}
      >
        {phase === "loading"
          ? <span className="cod-btn-spinner" />
          : <>✦ {phase === "revealed" ? "Новая карта" : "Карта Дня"} </>
        }
      </button>

    </div>
  );
};

export default CardOfDay;