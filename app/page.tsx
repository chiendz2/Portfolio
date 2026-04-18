"use client";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, GraduationCap, Trophy, ExternalLink, Sparkles, Gamepad2, Wrench, Rocket } from "lucide-react";

export default function UnityDeveloperPortfolio() {
  const skills = [
    "Unity Engine",
    "C#",
    "2D/3D Game Development",
    "Gameplay Programming",
    "Mobile Optimization",
    "Firebase",
    "IAP Integration",
    "Ads SDK Integration",
    "Custom Level Tools",
    "Addressables",
    "Lua Scripting",
    "Animation & VFX",
  ];

  const stats = [
    { label: "Years Experience", value: "3+" },
    { label: "Published Projects", value: "5" },
    { label: "Main Focus", value: "Mobile Puzzle" },
  ];

  const experience = [
    {
      company: "KawaII Game Studio",
      role: "Unity Developer",
      period: "11/2024 - Present",
      icon: Rocket,
      points: [
        "Developed mobile puzzle games in Unity 3D with scalable gameplay architecture.",
        "Integrated Firebase for analytics, remote config, and real-time player data.",
        "Built custom level design tools to support large volumes of puzzle content.",
        "Integrated and optimized ad SDKs including IronSource, AppLovin MAX, AdMob, and Unity Ads.",
        "Implemented IAP systems, boosters, progression features, and mobile performance optimizations.",
      ],
    },
    {
      company: "HeliStudio",
      role: "Developer",
      period: "10/2022 - 10/2024",
      icon: Wrench,
      points: [
        "Worked on mobile game development with focus on Android, C#, and 2D/3D gameplay systems.",
        "Applied 2D physics principles to create engaging in-game interactions.",
        "Contributed to multiple casual game projects across design, development, and testing.",
        "Used Spine for 2D animation workflows and implemented VFX to improve game feel.",
        "Built hot-update event systems with Lua scripting for live game content.",
      ],
    },
  ];

  const projects = [
    {
      title: "Loopy Bus Escape",
      subtitle: "Unity Developer · Team size: 2",
      description:
        "Mobile puzzle game combining traffic-jam gameplay and color sorting with looped routes, data-driven levels, Addressables, live ops support, and playable ads workflows.",
      tags: ["Unity", "Addressables", "Playable Ads", "Optimization", "IAP", "Ads"],
      link: "https://play.google.com/store/apps/details?id=com.color.bus.out.loop.escape.jam",
    },
    {
      title: "Donut Shifting: Baker Sort",
      subtitle: "Unity Developer · Team size: 1",
      description:
        "Puzzle game with donut sorting mechanics, scalable level systems, custom editor tools, Firebase integration, and monetization through IAP and ads mediation.",
      tags: ["Unity", "Firebase", "Level Editor", "Puzzle Design", "AppLovin", "AdMob"],
      link: "https://play.google.com/store/apps/details?id=com.KawaiiGames.DonutShifting",
    },
    {
      title: "Hole Coin Puzzle Game",
      subtitle: "Unity Developer · Team size: 1",
      description:
        "Play-to-build puzzle game featuring pathfinding, dynamic puzzle logic, 300+ levels, booster systems, and optimized mobile UI/UX.",
      tags: ["Unity", "Pathfinding", "Booster System", "Progression", "Mobile UI"],
      link: "https://play.google.com/store/apps/details?id=com.KawaiiGamesStudio.HoleCoin",
    },
    {
      title: "Game Gatcha (Online AFK)",
      subtitle: "Developer · Team size: 6",
      description:
        "Designed UX/UI, implemented 2D animation and VFX, contributed to auto-battle gameplay, and developed Lua-based event systems for hot updates.",
      tags: ["Unity", "Lua", "UX/UI", "VFX", "Live Events"],
      link: "https://play.google.com/store/apps/details?id=vn.htmt.g63&hl=vi",
    },
    {
      title: "Shipping Jam",
      subtitle: "Unity Developer · Team size: 1",
      description:
        "Shelf-based color sorting puzzle game built in Unity, featuring Firebase integration, ads/IAP monetization, and clean mobile UI focused on logic gameplay.",
      tags: ["Unity", "Firebase", "Puzzle", "IAP", "Ads Monetization"],
      link: "#",
    },
  ];

  const fadeUp = {
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: { duration: 0.55 },
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white selection:bg-sky-400/30">
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(56,189,248,0.12),transparent_28%),radial-gradient(circle_at_80%_20%,rgba(168,85,247,0.12),transparent_22%),radial-gradient(circle_at_bottom_left,rgba(59,130,246,0.1),transparent_30%)]" />

      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.04),transparent)]" />
        <div className="relative mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
          <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <motion.div {...fadeUp}>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-sky-400/25 bg-sky-400/10 px-4 py-2 text-sm text-sky-300 shadow-lg shadow-sky-950/20 backdrop-blur">
                <Sparkles className="h-4 w-4" />
                Unity Developer Portfolio
              </div>

              <h1 className="max-w-3xl text-4xl font-black leading-tight tracking-tight text-white md:text-6xl lg:text-7xl">
                Truong Quang Chien
              </h1>

              <p className="mt-5 text-lg font-medium text-sky-200 md:text-2xl">
                Unity Developer with 3 years of experience building mobile games
              </p>

              <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 md:text-lg">
                I create polished Unity game experiences with strong focus on gameplay systems,
                puzzle mechanics, mobile optimization, monetization, and custom editor tooling that helps teams ship faster.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="mailto:anhchienbs.1@gmail.com"
                  className="rounded-2xl bg-white px-6 py-3 font-semibold text-slate-950 shadow-xl shadow-white/10 transition duration-300 hover:-translate-y-0.5 hover:shadow-2xl"
                >
                  Contact Me
                </a>
                <a
                  href="#projects"
                  className="rounded-2xl border border-white/15 bg-white/5 px-6 py-3 font-semibold text-white/90 backdrop-blur transition duration-300 hover:border-sky-300/30 hover:bg-white/10"
                >
                  View Projects
                </a>
              </div>

              <div className="mt-10 grid gap-4 sm:grid-cols-3">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur-sm"
                  >
                    <p className="text-2xl font-bold text-white">{stat.value}</p>
                    <p className="mt-1 text-sm text-slate-400">{stat.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              {...fadeUp}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="rounded-[2rem] border border-white/10 bg-white/[0.06] p-7 shadow-2xl shadow-sky-950/30 backdrop-blur-xl"
            >
              <div className="mb-6 flex items-center gap-3">
                <div className="rounded-2xl bg-sky-400/10 p-3 text-sky-300">
                  <Gamepad2 className="h-6 w-6" />
                </div>
                <div>
                  <h2 className="text-xl font-semibold">Quick Info</h2>
                  <p className="text-sm text-slate-400">Professional snapshot</p>
                </div>
              </div>

              <div className="space-y-4 text-sm text-slate-200">
                {[
                  { icon: Mail, label: "Email", value: "anhchienbs.1@gmail.com" },
                  { icon: Phone, label: "Phone", value: "0963481815" },
                  { icon: MapPin, label: "Location", value: "Kim Giang, Ha Noi" },
                  {
                    icon: GraduationCap,
                    label: "Education",
                    value: "Ha Noi Open University · Information Technology",
                  },
                  {
                    icon: Trophy,
                    label: "Highlight",
                    value: "FPT Aptech 100% scholarship for 2 years",
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="flex items-start gap-4 rounded-2xl border border-white/8 bg-slate-900/40 p-4"
                    >
                      <div className="rounded-xl bg-white/5 p-2 text-sky-300">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-xs uppercase tracking-[0.18em] text-slate-500">{item.label}</p>
                        <p className="mt-1 text-sm leading-6 text-slate-200">{item.value}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <motion.section {...fadeUp} className="mx-auto max-w-7xl px-6 py-16 md:px-10">
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 backdrop-blur-sm">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.22em] text-sky-300">About Me</p>
            <h2 className="text-3xl font-bold">Building scalable and engaging Unity games</h2>
            <p className="mt-5 leading-8 text-slate-300">
              I am a Unity Developer focused on mobile games, especially puzzle and casual experiences.
              My work covers gameplay programming, custom editor tools, ads and IAP integration,
              Firebase setup, live-ops support, and runtime optimization for Android and iOS.
            </p>
            <p className="mt-4 leading-8 text-slate-400">
              I enjoy turning design ideas into smooth, player-friendly systems while also improving production pipelines for teams.
            </p>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 backdrop-blur-sm">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.22em] text-sky-300">Core Skills</p>
            <h2 className="text-3xl font-bold">Technical strengths</h2>
            <div className="mt-6 flex flex-wrap gap-3">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-sky-400/20 bg-sky-400/10 px-4 py-2 text-sm font-medium text-sky-100 shadow-sm shadow-sky-950/20 transition hover:-translate-y-0.5 hover:bg-sky-400/15"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.section>

      <motion.section {...fadeUp} className="mx-auto max-w-7xl px-6 py-4 md:px-10">
        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-sky-300">Experience</p>
          <h2 className="mt-3 text-3xl font-bold">Work Experience</h2>
        </div>

        <div className="space-y-6">
          {experience.map((job, index) => {
            const Icon = job.icon;
            return (
              <motion.div
                key={job.company}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-7 backdrop-blur-sm"
              >
                <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
                  <div className="flex gap-4">
                    <div className="mt-1 rounded-2xl bg-sky-400/10 p-3 text-sky-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-semibold">{job.role}</h3>
                      <p className="mt-1 text-slate-300">{job.company}</p>
                    </div>
                  </div>
                  <span className="w-fit rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-400">
                    {job.period}
                  </span>
                </div>

                <ul className="mt-6 grid gap-3 text-slate-300 md:grid-cols-2">
                  {job.points.map((point) => (
                    <li key={point} className="flex gap-3 rounded-2xl border border-white/8 bg-slate-900/35 p-4">
                      <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-sky-400" />
                      <span className="leading-7">{point}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </motion.section>

      <motion.section id="projects" {...fadeUp} className="mx-auto max-w-7xl px-6 py-16 md:px-10">
        <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-sky-300">Projects</p>
            <h2 className="mt-3 text-3xl font-bold">Featured Projects</h2>
            <p className="mt-3 max-w-2xl text-slate-400">
              Selected Unity projects covering puzzle systems, live ops, monetization, optimization, and custom production tools.
            </p>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              className="group rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-sky-400/20 hover:bg-white/[0.06]"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-2xl font-semibold transition group-hover:text-sky-200">{project.title}</h3>
                  <p className="mt-1 text-sm text-slate-500">{project.subtitle}</p>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/5 p-2 text-slate-300 transition group-hover:border-sky-400/20 group-hover:text-sky-300">
                  <ExternalLink className="h-4 w-4" />
                </div>
              </div>

              <p className="mt-5 leading-8 text-slate-300">{project.description}</p>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/10 bg-slate-900/50 px-3 py-1.5 text-xs font-medium text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-6">
                <a
                  href={project.link}
                  className="inline-flex items-center gap-2 rounded-xl border border-sky-400/20 bg-sky-400/10 px-4 py-2.5 text-sm font-semibold text-sky-300 transition hover:bg-sky-400/15"
                >
                  View Project
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      <motion.section {...fadeUp} className="mx-auto max-w-7xl px-6 pb-24 md:px-10">
        <div className="relative overflow-hidden rounded-[2.25rem] border border-white/10 bg-gradient-to-r from-sky-500/15 via-indigo-500/15 to-fuchsia-500/15 p-8 text-center backdrop-blur-sm md:p-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.12),transparent_35%)]" />
          <div className="relative">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-sky-200">Contact</p>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">Let’s build great mobile games</h2>
            <p className="mx-auto mt-4 max-w-2xl leading-8 text-slate-200/90">
              I’m interested in Unity development roles involving gameplay systems, puzzle games, live ops, optimization, and playable ads.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a
                href="mailto:anhchienbs.1@gmail.com"
                className="rounded-2xl bg-white px-6 py-3 font-semibold text-slate-950 shadow-lg shadow-white/10 transition hover:-translate-y-0.5"
              >
                anhchienbs.1@gmail.com
              </a>
              <a
                href="tel:0963481815"
                className="rounded-2xl border border-white/20 bg-white/5 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
              >
                0963481815
              </a>
            </div>
          </div>
        </div>
      </motion.section>
    </div>
  );
}
