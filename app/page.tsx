import Image from "next/image";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Blocks,
  Gamepad2,
  GitBranch,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  Trophy,
  Zap,
} from "lucide-react";

const name = "Truong Quang Chien";
const email = "anhchienbs.1@gmail.com";
const github = "https://github.com/chiendz2";
const dauAnDietQuyTrailer = "uoCmK50d9kI";

const projects = [
  {
    title: "Loopy Bus Escape",
    genre: "Puzzle",
    slug: "loopy",
    cover: "/games/loopy-bus.webp",
    description:
      "Built the color-matching traffic puzzles, a data-driven level pipeline, and remote content delivery with Unity Addressables.",
    tags: ["Level tooling", "Addressables", "Object pooling"],
    links: [
      {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.color.bus.out.loop.escape.jam",
      },
    ],
  },
  {
    title: "Negamon Lite: Monster Battle",
    genre: "Monster RPG",
    slug: "negamon",
    cover: "/games/negamon-lite.webp",
    description:
      "Implemented real-time combat, enemy AI, and data-driven monster progression, including skills and evolutions.",
    tags: ["Combat AI", "Progression", "Live ops"],
    links: [
      {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=ngx.monster.battle.master.trainer.island",
      },
      {
        label: "App Store",
        href: "https://apps.apple.com/vn/app/negamon-lite-monster-battle/id6711354362",
      },
    ],
  },
  {
    title: "Spear Master: Aim & Hit",
    genre: "Hyper-casual",
    slug: "spear",
    cover: "/games/spear-master.webp",
    description:
      "Built the spring-powered aiming and projectile physics, along with level progression, obstacles, and weapon upgrades.",
    tags: ["Projectile physics", "Level progression", "VFX"],
    links: [
      {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.spear.throwing.aim.hit",
      },
    ],
  },
  {
    title: "Dấu Ấn Diệt Quỷ",
    lang: "vi",
    genre: "Online AFK gacha · HeliStudio",
    slug: "dau-an-diet-quy",
    videoId: dauAnDietQuyTrailer,
    description:
      "Designed the UI/UX, implemented 2D animation and VFX, contributed to auto-battle gameplay, and built Lua event systems for live content updates.",
    tags: ["Lua", "Auto-battle", "UI/UX", "2D animation & VFX"],
    links: [
      {
        label: "Watch on YouTube",
        href: `https://www.youtube.com/watch?v=${dauAnDietQuyTrailer}`,
      },
    ],
  },
];

const experience = [
  {
    company: "KawaII Game Studio",
    role: "Unity Developer",
    period: "Nov 2024 – Present",
    contributions: [
      "Developed mobile puzzle mechanics, boosters, and progression systems in C#.",
      "Built Unity editor tools to author and tune hundreds of levels.",
      "Integrated Firebase Analytics and Remote Config, in-app purchases, and ad mediation.",
    ],
  },
  {
    company: "HeliStudio",
    role: "Game Developer",
    period: "Oct 2022 – Oct 2024",
    contributions: [
      "Developed 2D and 3D mobile gameplay, including physics-based interactions.",
      "Implemented Spine animation, visual effects, and Lua events for live content updates.",
    ],
  },
];

const skills = [
  {
    title: "Gameplay",
    icon: Gamepad2,
    items: ["Unity & C#", "2D/3D physics", "Battle AI", "Progression systems"],
  },
  {
    title: "Tools & performance",
    icon: Blocks,
    items: ["Custom Unity editors", "ScriptableObjects", "Addressables", "Object pooling"],
  },
  {
    title: "Live ops & monetization",
    icon: Zap,
    items: ["Firebase", "Remote Config", "Ads mediation & IAP", "Playable ads"],
  },
];

export default function Portfolio() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="site-container header-inner">
          <a className="brand" href="#top" aria-label={`${name} home`}>
            <span className="brand-mark" aria-hidden="true">C</span>
            <span>Chien<span className="brand-dot">.</span></span>
          </a>
          <nav className="site-nav" aria-label="Main navigation">
            <a href="#projects">Work</a>
            <a href="#experience">Experience</a>
            <a href="#skills">Skills</a>
          </nav>
          <a className="button button-outline header-contact" href="#contact">
            Contact <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </header>

      <main id="main" tabIndex={-1}>
        <section className="site-container hero" aria-labelledby="hero-title">
          <div className="hero-content">
            <p className="eyebrow hero-eyebrow"><span />Unity Developer</p>
            <h1 id="hero-title">Truong Quang <strong>Chien.</strong></h1>
            <p className="hero-intro">
              I build mobile games in <strong>Unity and C#</strong>, from core
              gameplay and level tools to mobile optimization and live ops.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                Explore my work <ArrowDown aria-hidden="true" />
              </a>
              <a className="button button-outline" href={github} target="_blank" rel="noopener noreferrer">
                <GitBranch aria-hidden="true" /> GitHub
              </a>
            </div>
            <p className="hero-location"><MapPin aria-hidden="true" /> Hanoi, Vietnam</p>
          </div>

          <figure className="showcase">
            <div className="showcase-orbit" aria-hidden="true" />
            <div className="showcase-screen showcase-screen-loopy">
              <Image
                src="/games/loopy-gameplay.webp"
                alt="A heart-shaped puzzle in Loopy Bus Escape with colored buses and matching gates"
                fill
                sizes="(max-width: 600px) 36vw, 158px"
                fetchPriority="high"
                loading="eager"
              />
            </div>
            <div className="showcase-screen showcase-screen-negamon">
              <Image
                src="/games/negamon-gameplay.webp"
                alt="Two monsters face off in a Negamon Lite battle arena"
                fill
                sizes="(max-width: 600px) 32vw, 143px"
                loading="eager"
              />
            </div>
            <figcaption className="showcase-caption">
              <Gamepad2 aria-hidden="true" />
              <span>Loopy Bus Escape <span className="caption-divider">/</span> Negamon Lite</span>
            </figcaption>
          </figure>
        </section>

        <section className="section section-work" id="projects" aria-labelledby="work-title">
          <div className="site-container">
            <div className="section-heading">
              <p className="eyebrow">Portfolio</p>
              <h2 id="work-title">Selected games</h2>
            </div>
            <div className="project-grid">
              {projects.map((project) => (
                <article
                  className={`project-card project-${project.slug}${project.videoId ? " project-with-video" : ""}`}
                  id={project.slug}
                  key={project.slug}
                >
                  {project.videoId !== undefined ? (
                    <div className="project-video">
                      <iframe
                        src={`https://www.youtube-nocookie.com/embed/${project.videoId}?playsinline=1`}
                        title={`${project.title} official trailer`}
                        loading="lazy"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allow="encrypted-media; picture-in-picture"
                        allowFullScreen
                      />
                    </div>
                  ) : (
                    <div className="project-art">
                      <Image
                        src={project.cover}
                        alt=""
                        fill
                        sizes="(max-width: 540px) calc(100vw - 36px), (max-width: 760px) 45vw, (max-width: 1280px) 30vw, 386px"
                      />
                    </div>
                  )}
                  <div className="project-content">
                    <p className="project-genre">{project.genre}</p>
                    <h3 lang={project.lang}>{project.title}</h3>
                    <p className="project-description">{project.description}</p>
                    <ul className="tags" aria-label="Project skills">
                      {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
                    </ul>
                    <div className="project-links">
                      {project.links.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${link.label} · ${project.title}`}
                        >
                          {link.label} <ArrowUpRight aria-hidden="true" />
                        </a>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="site-container section" id="experience" aria-labelledby="experience-title">
          <div className="section-heading">
            <h2 id="experience-title">Experience</h2>
          </div>
          <div className="experience-list">
            {experience.map((job) => (
              <article className="experience-row" key={job.company}>
                <div>
                  <p className="experience-period">{job.period}</p>
                  <h3>{job.company}</h3>
                  <p className="experience-role">{job.role}</p>
                </div>
                <ul className="contributions">
                  {job.contributions.map((contribution) => <li key={contribution}>{contribution}</li>)}
                </ul>
              </article>
            ))}
          </div>
          <div className="credentials">
            <div>
              <GraduationCap aria-hidden="true" />
              <p><strong>Hanoi Open University</strong><span>Information Technology · 2021–2026</span></p>
            </div>
            <div>
              <Trophy aria-hidden="true" />
              <p><strong>FPT Aptech Scholarship</strong><span>Full scholarship for two years</span></p>
            </div>
          </div>
        </section>

        <section className="site-container section section-skills" id="skills" aria-labelledby="skills-title">
          <div className="section-heading">
            <h2 id="skills-title">Technical skills</h2>
          </div>
          <div className="skills-grid">
            {skills.map(({ title, icon: Icon, items }) => (
              <article className="skill-card" key={title}>
                <Icon aria-hidden="true" />
                <h3>{title}</h3>
                <ul className="tags">
                  {items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="site-container section section-contact" id="contact" aria-labelledby="contact-title">
          <div className="contact-panel">
            <div>
              <p className="eyebrow">Contact</p>
              <h2 id="contact-title">Let’s talk games.</h2>
            </div>
            <div className="contact-actions">
              <a className="button button-primary" href={`mailto:${email}`}>
                <Mail aria-hidden="true" /> {email}
              </a>
              <a className="button button-outline" href="tel:+84963481815">
                <Phone aria-hidden="true" /> 0963 481 815
              </a>
            </div>
          </div>
        </section>
      </main>
      <footer className="site-container site-footer">
        <p>{name} <span>·</span> Unity Developer</p>
        <a href="#top">Back to top <ArrowUp aria-hidden="true" /></a>
      </footer>
    </>
  );
}
