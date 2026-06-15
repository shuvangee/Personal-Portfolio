/* eslint-disable react/prop-types */
import { useEffect, useMemo, useRef, useState } from "react";
import "./App.css";

const helloTarget = "/hello-world.html";

const aboutParagraphs = [
  "I am a rising senior Computer Science student at Illinois Tech who likes creating software, solving puzzles, and accidentally turning a small task into a project.",
  "My interests bounce between software engineering, AI, data, design, systems, and whatever shiny new technology has managed to hijack my brain this week. I love building things that are useful, interactive, and a little unconventional.",
  "I am also usually vibe-coding anything that mildly inconveniences me. If a process feels annoying, repetitive, or unnecessarily dramatic, my first instinct is to build something that makes it easier.",
  "Outside of code, I am probably hunting for good food, visiting every cafe in Chicago like it is a personal mission, reading, crocheting, obsessing over Formula 1, or collecting hobbies at a pace that suggests I have far more free time than I actually do.",
  "If you have made it this far, we already have something in common: we are both spending an unreasonable amount of time on the internet.",
];

const aetherExperience = {
  company: "Aether Intelligence",
  role: "Software Engineering Intern",
  date: "Aug 2024 - Dec 2024",
  bullets: [
    "Engineered a crop recommendation ML pipeline in Python + MySQL, ingesting and transforming 10,000+ weather data points.",
    "Boosted prediction accuracy from 74% to 87% by benchmarking 5 classification models and applying feature engineering with cross-validation.",
    "Deployed the optimized model as a RESTful API endpoint, enabling real-time agricultural predictions for downstream consumers.",
  ],
};

const teachingAssistantExperience = {
  title: "Teaching Assistant",
  date: "Aug 2024 - Present",
  entries: [
    {
      company: "Illinois Institute of Technology",
      role: "Teaching Assistant - Systems Programming (CS 351)",
      date: "Jan 2026 - Present",
      bullets: [
        "Facilitate weekly lab sessions for 40+ students on C programming, memory management, and POSIX system calls.",
        "Debug and review student code submissions, delivering targeted feedback that improved average assignment scores by 12%.",
        "Develop supplementary lab exercises on pointer arithmetic and process scheduling, adopted by the course for 3 sections.",
      ],
    },
    {
      company: "Microsoft TEALS",
      role: "Teaching Assistant",
      date: "Aug 2024 - Present",
      bullets: [
        "Lead weekly 3-hour interactive labs for 30 high school students, delivering College Board's AP CS Principles curriculum.",
        "Designed hands-on coding exercises in Scratch and Python, increasing student engagement and boosting exam pass rates by 20%.",
      ],
    },
    {
      company: "Illinois Institute of Technology",
      role: "Teaching Assistant - DSA & Intro to CS",
      date: "Aug 2024 - Dec 2025",
      bullets: [
        "Conducted lab sessions and office hours for 100+ students across 2 courses, reinforcing recursion, sorting, trees, and OOP.",
        "Graded 200+ assignments/semester, identified recurring error patterns, and collaborated with faculty to refine 4 lab modules.",
      ],
    },
  ],
};

const scenes = [
  {
    label: "Shuvangee Seth",
    display: "Shuvangee Seth",
    theme: "landing",
    eyebrow: "Portfolio",
    body: "A cinematic portfolio for creative code, sharp interfaces, and playful digital systems.",
    cards: [],
  },
  {
    label: "About Me",
    display: "ABOUT ME",
    theme: "about",
    body: "",
    cards: [],
  },
  {
    label: "About Me Details",
    display: "",
    theme: "about",
    variant: "about-details about-layer-one",
    navHidden: true,
    bubbles: aboutParagraphs.slice(0, 2),
    bubbleOffset: 0,
    cards: [],
  },
  {
    label: "About Me Details Two",
    display: "",
    theme: "about",
    variant: "about-details about-layer-two",
    navHidden: true,
    bubbles: aboutParagraphs.slice(2, 4),
    bubbleOffset: 2,
    cards: [],
  },
  {
    label: "About Me Details Three",
    display: "",
    theme: "about",
    variant: "about-details about-layer-three",
    navHidden: true,
    bubbles: aboutParagraphs.slice(4),
    bubbleOffset: 4,
    cards: [],
  },
  {
    label: "Experience",
    display: "EXPERIENCE",
    theme: "experience",
    body: "Product thinking, front-end engineering, collaboration, and the quiet discipline of making complex things feel simple.",
    cards: [
      {
        type: "job-card aether-card",
        title: "Aether Intelligence",
        meta: "Software Engineering Intern",
        x: 38,
        y: 22,
        w: 27,
        h: 16,
        r: -1,
        depth: 0.44,
        details: aetherExperience,
      },
      {
        type: "job-card teaching-card",
        title: "Teaching Assistant",
        meta: "IIT + Microsoft TEALS",
        x: 64,
        y: 72,
        w: 25,
        h: 15,
        r: 1,
        depth: 0.62,
        details: teachingAssistantExperience,
      },
    ],
  },
  {
    label: "Projects",
    display: "PROJECTS",
    theme: "projects",
    body: "Selected work as a moving gallery: web apps, visual systems, and small interactions that make the page answer back.",
    cards: [
      {
        type: "project-card data-viz-card",
        title: "Data Visualization",
        meta: "Tableau + Excel",
        date: "Jan 2025 - May 2025",
        href: "/projects/data-visualization.html",
        x: 32,
        y: 21,
        w: 25,
        h: 15,
        r: -1,
        depth: 0.34,
      },
      {
        type: "project-card f1-card gif-card",
        title: "F1 Database",
        meta: "Python + MySQL",
        date: "Aug 2024 - Dec 2024",
        href: "/projects/f1-database.html",
        x: 66,
        y: 28,
        w: 24,
        h: 15,
        r: 1,
        depth: 0.52,
        image: "/media/max-verstappen-donuts.gif",
      },
      {
        type: "project-card crop-card",
        title: "Crop Recommendation ML Pipeline",
        meta: "Python + Scikit-learn + REST API",
        date: "Aug 2024 - Dec 2024",
        href: "/projects/crop-recommendation.html",
        x: 51,
        y: 78,
        w: 27,
        h: 16,
        r: 0,
        depth: 0.68,
      },
    ],
  },
  {
    label: "Skills",
    display: "SKILLS",
    theme: "skills",
    body: "React, accessible interfaces, interaction design, prototyping, design systems, and enough motion to make static pixels jealous.",
    cards: [
      { type: "code", title: "React", meta: "Components", x: 35, y: 17, w: 17, h: 13, r: -3, depth: 0.44 },
      { type: "systems", title: "Design Systems", meta: "Tokens", x: 62, y: 17, w: 19, h: 14, r: 2, depth: 0.3 },
      { type: "motion", title: "Motion", meta: "Micro-interactions", x: 35, y: 77, w: 18, h: 15, r: 2, depth: 0.62 },
      { type: "access", title: "Accessibility", meta: "UX quality", x: 66, y: 78, w: 19, h: 15, r: -2, depth: 0.52 },
    ],
  },
  {
    label: "Contact Me",
    display: "CONTACT ME",
    theme: "contact",
    body: "Send a note, an idea, a collaboration pitch, or the tiny spark of a project that might become something fun.",
    cards: [],
  },
];

const navScenes = scenes
  .map((scene, index) => ({ scene, index }))
  .filter(({ scene }) => !scene.navHidden);

function clamp(value, min = 0, max = 1) {
  return Math.min(max, Math.max(min, value));
}

function getScrollState() {
  const sceneHeight = Math.max(window.innerHeight * 1.2, 780);
  const total = sceneHeight * (scenes.length - 1);
  const scrollY = clamp(window.scrollY, 0, total);
  const camera = total ? (scrollY / total) * (scenes.length - 1) : 0;
  const scene = Math.min(scenes.length - 1, Math.floor(camera));
  const local = clamp(camera - scene);

  return { scene, local, camera, progress: total ? scrollY / total : 0 };
}

function getActiveNavSceneIndex(sceneIndex) {
  for (let index = sceneIndex; index >= 0; index -= 1) {
    if (!scenes[index]?.navHidden) return index;
  }

  return 0;
}

function getActivePageNumber(sceneIndex) {
  const activeNavSceneIndex = getActiveNavSceneIndex(sceneIndex);
  const pageIndex = navScenes.findIndex(({ index }) => index === activeNavSceneIndex);
  return pageIndex >= 0 ? pageIndex + 1 : 1;
}

function Icon({ name }) {
  if (name === "github") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 2.3a9.7 9.7 0 0 0-3.1 18.9c.5.1.7-.2.7-.5v-1.8c-2.9.6-3.5-1.2-3.5-1.2-.5-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 0 1.6 1.1 1.6 1.1.9 1.6 2.4 1.1 3 .9.1-.7.4-1.1.7-1.4-2.3-.3-4.7-1.2-4.7-5.1 0-1.1.4-2 1.1-2.8-.1-.3-.5-1.4.1-2.8 0 0 .9-.3 2.9 1.1.8-.2 1.7-.3 2.6-.3s1.8.1 2.6.3c2-1.4 2.9-1.1 2.9-1.1.6 1.4.2 2.5.1 2.8.7.8 1.1 1.7 1.1 2.8 0 4-2.4 4.8-4.7 5.1.4.3.8 1 .8 2v3c0 .3.2.6.8.5A9.7 9.7 0 0 0 12 2.3Z" />
      </svg>
    );
  }

  if (name === "linkedin") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5.1 8.6h3.2v10.2H5.1V8.6Zm1.6-5.1a1.9 1.9 0 1 1 0 3.8 1.9 1.9 0 0 1 0-3.8Zm3.6 5.1h3.1V10h.1c.4-.8 1.5-1.7 3.1-1.7 3.3 0 3.9 2.2 3.9 5v5.5h-3.2v-4.9c0-1.2 0-2.7-1.6-2.7s-1.9 1.3-1.9 2.6v5h-3.2V8.6Z" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3.5 5.2h17v13.6h-17V5.2Zm1.7 2.2V17h13.6V7.4L12 12.6 5.2 7.4Zm1.2-.5 5.6 4.2 5.6-4.2H6.4Z" />
    </svg>
  );
}

function CustomCursor() {
  const cursorRef = useRef(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return undefined;

    let raf = 0;
    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let currentX = targetX;
    let currentY = targetY;

    const move = (event) => {
      targetX = event.clientX;
      targetY = event.clientY;
    };
    const hover = (event) => {
      const interactive = event.target.closest("a, button, input, textarea, .portfolio-card");
      document.documentElement.classList.toggle("cursor-active", Boolean(interactive));
    };
    const tick = () => {
      currentX += (targetX - currentX) * 0.18;
      currentY += (targetY - currentY) * 0.18;
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;
      }
      raf = window.requestAnimationFrame(tick);
    };

    document.documentElement.classList.add("has-custom-cursor");
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerover", hover, { passive: true });
    raf = window.requestAnimationFrame(tick);

    return () => {
      document.documentElement.classList.remove("has-custom-cursor", "cursor-active");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", hover);
      window.cancelAnimationFrame(raf);
    };
  }, []);

  return <div className="custom-cursor" ref={cursorRef} aria-hidden="true" />;
}

function usePointerParallax() {
  const [parallax, setParallax] = useState({ x: 0, y: 0, rx: 0, ry: 0 });

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return undefined;

    let raf = 0;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const move = (event) => {
      targetX = (event.clientX / window.innerWidth - 0.5) * 2;
      targetY = (event.clientY / window.innerHeight - 0.5) * 2;
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.075;
      currentY += (targetY - currentY) * 0.075;
      setParallax({
        x: currentX,
        y: currentY,
        rx: currentY * -5,
        ry: currentX * 7,
      });
      raf = window.requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", move, { passive: true });
    raf = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("pointermove", move);
      window.cancelAnimationFrame(raf);
    };
  }, []);

  return parallax;
}

const jobHighlightPattern = /(Python \+ MySQL|10,000\+ weather data points|87%|RESTful API endpoint|40\+ students|12%|3 sections|3-hour interactive labs|30 high school students|20%|100\+ students|2 courses|200\+ assignments\/semester|4 lab modules)/g;
const jobHighlights = new Set([
  "Python + MySQL",
  "10,000+ weather data points",
  "87%",
  "RESTful API endpoint",
  "40+ students",
  "12%",
  "3 sections",
  "3-hour interactive labs",
  "30 high school students",
  "20%",
  "100+ students",
  "2 courses",
  "200+ assignments/semester",
  "4 lab modules",
]);

function HighlightedJobText({ text }) {
  return text.split(jobHighlightPattern).map((part, index) => (
    jobHighlights.has(part) ? <strong key={`${part}-${index}`}>{part}</strong> : part
  ));
}

function PortfolioCard({ card, sceneIndex, cardIndex, camera, onCardOpen }) {
  const sectionProgress = camera - sceneIndex;
  const arrivalPoint = 0.18 + cardIndex * 0.1;
  const distance = sectionProgress - arrivalPoint;
  const depthPlane = -680 + card.depth * 880 - cardIndex * 90;
  const cameraPush = clamp(distance, -0.35, 0.72) * (620 + card.depth * 360);
  const z = depthPlane + cameraPush;
  const visibleWindow = clamp(1 - Math.abs(distance - 0.28) * 1.15);
  const closeness = clamp((z + 720) / 1300);
  const sideDrift = clamp(distance, -0.45, 0.85) * (42 + card.depth * 58);
  const rise = clamp(distance, -0.45, 0.85) * (-28 - card.depth * 44);
  const opacity = clamp(0.18 + visibleWindow * 0.78, 0, 0.96);
  const rotateX = cardIndex * 1.2 - card.depth * 3 + distance * -2;
  const rotateY = card.r + (card.depth - 0.5) * 10 + distance * 4;
  const style = {
    "--x": `${card.x}%`,
    "--y": `${card.y}%`,
    "--w": `${card.w}vw`,
    "--h": `${card.h}vw`,
    "--r": `${card.r}deg`,
    "--card-z": `${z}px`,
    "--card-x-drift": `${sideDrift}px`,
    "--card-y-drift": `${rise}px`,
    "--card-depth": card.depth,
    "--delay": sceneIndex + card.x,
    "--card-opacity": opacity,
    "--card-rotate-x": `${rotateX}deg`,
    "--card-rotate-y": `${rotateY}deg`,
    zIndex: 80 + Math.round(closeness * 35),
  };

  const content = (
    <>
      {card.image ? (
        <img className="card-art card-image" src={card.image} alt="" />
      ) : (
        <span className="card-art" />
      )}
      <span className="card-copy">
        <strong>{card.title}</strong>
        <small>{card.meta}</small>
      </span>
      {(card.date || card.details?.date) && <span className="card-date">{card.date || card.details.date}</span>}
      <span className="view-pill">{card.details ? "Read" : "View"}</span>
    </>
  );

  if (card.details) {
    return (
      <button
        className={`portfolio-card ${card.type}`}
        type="button"
        style={style}
        aria-label={`Read ${card.title} experience details`}
        onClick={() => onCardOpen(card)}
      >
        {content}
      </button>
    );
  }

  return (
    <a
      className={`portfolio-card ${card.type}`}
      href={card.href ?? helloTarget}
      target="_blank"
      rel="noreferrer"
      style={style}
      aria-label={`View ${card.title}`}
    >
      {content}
    </a>
  );
}

function ExperienceDetailOverlay({ experience, onClose }) {
  const details = experience.details;
  const entries = details.entries ?? [details];
  const title = details.title ?? details.company;
  const date = details.date;

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  return (
    <div className="experience-modal-backdrop" onClick={onClose} role="presentation">
      <article
        className="experience-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="experience-modal-title"
        onClick={(event) => event.stopPropagation()}
      >
        <button className="modal-close" type="button" onClick={onClose} aria-label="Close experience details">
          Close
        </button>
        <p className="modal-eyebrow">{date}</p>
        <h3 id="experience-modal-title">{title}</h3>
        <div className="experience-entry-list">
          {entries.map((entry) => (
            <section className="experience-entry" key={`${entry.company}-${entry.role}`}>
              <div className="experience-entry-heading">
                <p>
                  <strong>{entry.company}</strong>
                  <span>{entry.role}</span>
                </p>
                <time>{entry.date}</time>
              </div>
              <ul>
                {entry.bullets.map((bullet) => (
                  <li key={bullet}>
                    <HighlightedJobText text={bullet} />
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </article>
    </div>
  );
}

function ContactChat() {
  const [sent, setSent] = useState(false);

  const submit = (event) => {
    event.preventDefault();
    setSent(true);
    event.currentTarget.reset();
  };

  return (
    <form className="chat-window" onSubmit={submit}>
      {sent && <p className="bubble incoming">Got it. This demo caught your message locally.</p>}
      <label>
        <span>Name</span>
        <input name="name" type="text" placeholder="Your name" required />
      </label>
      <label>
        <span>Email</span>
        <input name="email" type="email" placeholder="you@example.com" required />
      </label>
      <label>
        <span>Message</span>
        <textarea name="message" placeholder="Write your note..." rows="3" required />
      </label>
      <button type="submit">Send</button>
    </form>
  );
}

function ScrollCue() {
  return (
    <div className="scroll-cue" aria-hidden="true">
      <span className="scroll-cue-arrow">↓</span>
      <span>scroll</span>
    </div>
  );
}

function WorkStatus() {
  return (
    <div className="work-status" aria-label="Open to work">
      <span className="work-status-dot" aria-hidden="true" />
      <span>open to work</span>
    </div>
  );
}

function PageRail({ activeIndex }) {
  const scrollToScene = (index) => {
    const sceneHeight = Math.max(window.innerHeight * 1.2, 780);
    window.scrollTo({ top: sceneHeight * index, behavior: "smooth" });
  };
  const activeNavSceneIndex = getActiveNavSceneIndex(activeIndex);
  const activePageNumber = getActivePageNumber(activeIndex);

  return (
    <nav className="page-rail" aria-label="Portfolio sections">
      <div className="page-count" aria-label={`Page ${activePageNumber} of ${navScenes.length}`}>
        {activePageNumber} / {navScenes.length}
      </div>
      <div className="page-dots">
        {navScenes.map(({ scene, index }) => (
          <button
            className={`page-dot${activeNavSceneIndex === index ? " active" : ""}`}
            type="button"
            key={scene.label}
            onClick={() => scrollToScene(index)}
            aria-label={`Go to ${scene.label}`}
          >
            <span className="dot-mark" />
            <span className="dot-label">{scene.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
}

function AboutBubbles({ scene, sceneIndex, camera }) {
  const bubbles = scene.bubbles ?? [];
  const bubbleOffset = scene.bubbleOffset ?? 0;
  const layoutSets = {
    1: [
      { x: 50, y: 50, w: "min(56vw, 790px)", z: -430, r: -0.4, depth: 0.46 },
    ],
    2: [
      { x: 34, y: 42, w: "min(34vw, 520px)", z: -350, r: -0.9, depth: 0.32 },
      { x: 67, y: 58, w: "min(36vw, 560px)", z: -510, r: 0.7, depth: 0.56 },
    ],
  };
  const layouts = layoutSets[bubbles.length] ?? layoutSets[2];

  const sectionProgress = camera - sceneIndex;

  return (
    <div className="about-bubbles" aria-label="About me details">
      {bubbles.map((bubble, bubbleIndex) => {
        const layout = layouts[bubbleIndex % layouts.length];
        const arrivalPoint = 0.02 + bubbleIndex * 0.18;
        const distance = sectionProgress - arrivalPoint;
        const drift = clamp(distance, -0.24, 0.74);
        const visibleWindow = clamp(1 - Math.abs(distance - 0.32) * 1.1);
        const bubbleZ = layout.z + drift * (180 + layout.depth * 120);
        const bubbleScale = 0.9 + visibleWindow * 0.08 + layout.depth * 0.03;
        const bubbleOpacity = clamp(0.06 + visibleWindow * 0.96 - clamp((distance - 0.7) * 3.8));

        return (
          <p
            className="about-bubble"
            key={bubble}
            style={{
              "--bubble-x": `${layout.x}%`,
              "--bubble-y": `${layout.y}%`,
              "--bubble-w": layout.w,
              "--bubble-z": `${bubbleZ}px`,
              "--bubble-r": `${layout.r}deg`,
              "--bubble-scale": bubbleScale,
              "--bubble-opacity": bubbleOpacity,
              "--bubble-float-x": `${Math.sin((bubbleIndex + 1) * 1.7 + camera) * 6}px`,
              "--bubble-float-y": `${Math.cos((bubbleIndex + 1) * 1.2 + camera) * 5}px`,
              "--bubble-depth": layout.depth,
            }}
          >
            <span className="about-bubble-kicker">{String(bubbleOffset + bubbleIndex + 1).padStart(2, "0")}</span>
            <span>{bubble}</span>
          </p>
        );
      })}
    </div>
  );
}

function ReviewScene({ scene, index, camera, onCardOpen }) {
  const distance = index - camera;
  const isAboutDetails = scene.variant?.includes("about-details");
  const closeness = clamp(1 - Math.abs(distance) * 0.62);
  const passed = clamp(-distance, 0, 1.15);
  const ahead = clamp(distance, 0, 1.15);
  const sceneDepthTravel = isAboutDetails ? 360 : 1220;
  const rawSceneZ = -distance * sceneDepthTravel;
  const z = Math.min(rawSceneZ, isAboutDetails ? 280 : 420);
  const x = Math.sin(index * 1.8) * distance * 14;
  const y = Math.cos(index * 1.3) * distance * 11;
  const roll = Math.sin(index * 0.9) * distance * -4.2;
  const exitStart = isAboutDetails ? 0.96 : scene.cards.length ? 0.98 : 0.32;
  const opacity = clamp(1 - ahead * 1.45 - clamp((passed - exitStart) * 3.1));
  const headingOpacity = clamp(1 - passed * 2.15 - ahead * 0.18);
  const rawWordScale = index === 0
    ? 0.86 + closeness * 0.08 + passed * 1.8
    : 0.34 + closeness * 0.66 + passed * 1.45 - ahead * 0.08;
  const wordScale = index === 0 ? rawWordScale : Math.min(rawWordScale, 1.58);
  const rawWordZ = 150 + passed * 560 - ahead * 230;
  const wordZ = index === 0 ? rawWordZ : Math.min(rawWordZ, 430);

  return (
    <section
      className={`review-scene ${scene.theme}${scene.variant ? ` ${scene.variant}` : ""}`}
      style={{
        "--scene-x": `${x}vw`,
        "--scene-y": `${y}vh`,
        "--scene-z": `${z}px`,
        "--scene-roll": `${roll}deg`,
        "--word-scale": wordScale,
        "--word-z": `${wordZ}px`,
        "--scene-opacity": opacity,
        "--heading-opacity": headingOpacity,
        "--scene-distance": distance,
        "--closeness": closeness,
      }}
      aria-label={scene.label}
    >
      <div className="scene-collage">
        {scene.cards.map((card, cardIndex) => (
          <PortfolioCard
            key={`${card.type}-${card.x}-${card.y}`}
            card={card}
            sceneIndex={index}
            cardIndex={cardIndex}
            camera={camera}
            onCardOpen={onCardOpen}
          />
        ))}
      </div>

      {scene.display && (
        <div className="scene-text">
          {index === 0 ? (
            <h1>{scene.display}</h1>
          ) : (
            <h2>{scene.display}</h2>
          )}
        </div>
      )}

      {scene.bubbles && <AboutBubbles scene={scene} sceneIndex={index} camera={camera} />}

      {scene.theme === "contact" && <ContactChat />}
      {scene.theme === "contact" && (
        <p className="made-by">made with ❤️ by shuvangee</p>
      )}
    </section>
  );
}

export default function App() {
  const [scroll, setScroll] = useState({ scene: 0, local: 0, camera: 0, progress: 0 });
  const [selectedExperience, setSelectedExperience] = useState(null);
  const parallax = usePointerParallax();

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScroll(getScrollState());
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    const onResize = () => setScroll(getScrollState());

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  useEffect(() => {
    const openVisibleCard = (event) => {
      if (event.target.closest("a, button, input, textarea")) return;

      const cards = [...document.querySelectorAll(".portfolio-card")];
      const hit = cards
        .filter((card) => {
          const styles = window.getComputedStyle(card);
          if (styles.visibility === "hidden" || styles.display === "none" || Number(styles.opacity) <= 0) return false;
          const rect = card.getBoundingClientRect();
          return (
            rect.width > 1 &&
            rect.height > 1 &&
            rect.left <= event.clientX &&
            rect.right >= event.clientX &&
            rect.top <= event.clientY &&
            rect.bottom >= event.clientY
          );
        })
        .sort((a, b) => Number(window.getComputedStyle(b).zIndex) - Number(window.getComputedStyle(a).zIndex))[0];

      if (hit?.tagName === "A" && hit.href) {
        window.open(hit.href, hit.target || "_self", "noopener,noreferrer");
      }
    };

    window.addEventListener("click", openVisibleCard);
    return () => window.removeEventListener("click", openVisibleCard);
  }, []);

  const activeIndex = Math.min(scenes.length - 1, scroll.scene);
  const activeScene = scenes[activeIndex] ?? scenes[0];
  const appStyle = useMemo(
    () => ({
      "--progress": scroll.progress,
      "--local-progress": scroll.local,
      "--bg-parallax-x": `${parallax.x * -25}px`,
      "--bg-parallax-y": `${parallax.y * -25}px`,
      "--grain-parallax-x": `${parallax.x * -25}px`,
      "--grain-parallax-y": `${parallax.y * -25}px`,
      "--header-parallax-x": `${parallax.x * 18}px`,
      "--header-parallax-y": `${parallax.y * 14}px`,
      "--stack-parallax-x": `${parallax.x * 24}px`,
      "--stack-parallax-y": `${parallax.y * 24}px`,
      "--scene-parallax-x": `${parallax.x * 18}px`,
      "--scene-parallax-y": `${parallax.y * 18}px`,
      "--collage-parallax-x": `${parallax.x * 18}px`,
      "--collage-parallax-y": `${parallax.y * 18}px`,
      "--text-parallax-x": `${parallax.x * -55}px`,
      "--text-parallax-y": `${parallax.y * -55}px`,
      "--card-parallax-x": `${parallax.x * 12}px`,
      "--card-parallax-y": `${parallax.y * 12}px`,
      "--chat-parallax-x": `${parallax.x * -70}px`,
      "--chat-parallax-y": `${parallax.y * -70}px`,
      "--stage-rotate-x": `${parallax.rx}deg`,
      "--stage-rotate-y": `${parallax.ry}deg`,
      "--scroll-height": `${Math.max(100, scenes.length * 126)}vh`,
    }),
    [scroll, parallax],
  );

  const isLanding = activeScene.theme === "landing";

  return (
    <main className={`portfolio-site ${activeScene.theme}${isLanding ? " landing-active" : ""}`} style={appStyle}>
      <div className="scroll-space" aria-hidden="true" />
      <div className="fixed-stage">
        <header className="site-header">
          <a
            href="#top"
            className="brand"
            aria-label="Go to first page"
            onClick={(event) => {
              event.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            <span>Shuvangee</span>
            <span>Seth</span>
          </a>
          <WorkStatus />
          <nav className="icon-links" aria-label="Social links">
            <a href="https://github.com/" target="_blank" rel="noreferrer" aria-label="GitHub">
              <Icon name="github" />
            </a>
            <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <Icon name="linkedin" />
            </a>
            <a href="mailto:hello@example.com" aria-label="Email">
              <Icon name="email" />
            </a>
          </nav>
        </header>

        <div className="scene-stack" id="top">
          {scenes.map((scene, index) => (
            <ReviewScene
              key={scene.label}
              scene={scene}
              index={index}
              camera={scroll.camera}
              onCardOpen={setSelectedExperience}
            />
          ))}
        </div>
        <PageRail activeIndex={activeIndex} />
        {isLanding && <ScrollCue />}
      </div>
      {selectedExperience && (
        <ExperienceDetailOverlay
          experience={selectedExperience}
          onClose={() => setSelectedExperience(null)}
        />
      )}
      <CustomCursor />
    </main>
  );
}
