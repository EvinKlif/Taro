import React from "react";
import "./HeroTitle.css";

const HeroTitle: React.FC = () => {
  return (
    <div className="ht-wrap">
      <h1 className="ht-title">
        <span className="ht-taro">Taro</span>

        {/* Thin gradient rule separating the two words */}
        <span className="ht-divider" aria-hidden="true" />

        {/* data-text is used by the ::after pseudo-element for the glow layer */}
        <span className="ht-mystery" data-text="Mystery">
          Mystery
        </span>

        {/* Optional tagline — remove if not needed */}
        <span className="ht-sub">oracle · divination · fate</span>
      </h1>
    </div>
  );
};

export default HeroTitle;
