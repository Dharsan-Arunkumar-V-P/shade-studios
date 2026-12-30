"use client";

import { useEffect, useState } from "react";

const identities = ["DHARSAN", "SHADE"];
const disciplines = ["Graphic Design", "Creative Strategy", "Branding", "App Development", "Digital Art", "Music Production"];

export function HeroRotator() {
  const [identity, setIdentity] = useState(0);
  const [discipline, setDiscipline] = useState(0);

  useEffect(() => {
    const identityTimer = window.setInterval(() => setIdentity((value) => (value + 1) % identities.length), 2800);
    const disciplineTimer = window.setInterval(() => setDiscipline((value) => (value + 1) % disciplines.length), 2100);
    return () => {
      window.clearInterval(identityTimer);
      window.clearInterval(disciplineTimer);
    };
  }, []);

  return (
    <div className="hero__intro-rotator" aria-label="Here's Dharsan, also known as Shade. Creative disciplines include graphic design, creative strategy, branding, app development, digital art and music production.">
      <p className="hero__identity-line">
        Here&apos;s <span key={identity} className={identity === 0 ? "hero__identity hero__identity--champagne" : "hero__identity hero__identity--purple"}>{identities[identity]}</span>
      </p>
      <p className="hero__discipline-line">
        and I do <span key={discipline} className="hero__discipline">{disciplines[discipline]}</span>
      </p>
    </div>
  );
}
