
"use client";

import { useState } from "react";

const translations = {
  ar: {
    home: "الرئيسية",
    games: "الألعاب",
    tournaments: "البطولات",
    teams: "الفرق",
    about: "من نحن",
    login: "تسجيل الدخول",
    badge: "مستقبل الرياضات الإلكترونية التونسية",
    line1: "هل أنت مستعد",
    line2: "للمنافسة؟",
    description: "منصتك التونسية للألعاب الإلكترونية والبطولات. اكتشف المنافسة، كوّن فريقك، واصنع اسمك في عالم الرياضات الإلكترونية.",
    explore: "اكتشف الألعاب",
    discover: "اكتشف المنصة",
    gamesTitle: "الألعاب المتوفرة",
    gamesSubtitle: "اختر لعبتك وابدأ المنافسة",
    tournamentsTitle: "البطولات",
    tournamentsSubtitle: "المنافسة تبدأ من هنا",
    comingSoon: "قريباً",
    teamsTitle: "كوّن فريقك",
    teamsDescription: "اعثر على لاعبين واصنع فريقك للمنافسة في البطولات التونسية.",
    join: "اكتشف المزيد",
    footer: "العب. نافس. انتصر."
  },
  fr: {
    home: "Accueil",
    games: "Jeux",
    tournaments: "Tournois",
    teams: "Équipes",
    about: "À propos",
    login: "Connexion",
    badge: "L'avenir de l'esport tunisien",
    line1: "ÊTES-VOUS PRÊT",
    line2: "À COMPÉTIR ?",
    description: "La plateforme tunisienne dédiée aux jeux vidéo et aux tournois. Découvrez la compétition et créez votre équipe.",
    explore: "Découvrir les jeux",
    discover: "Découvrir la plateforme",
    gamesTitle: "Nos jeux",
    gamesSubtitle: "Choisissez votre jeu et commencez",
    tournamentsTitle: "Tournois",
    tournamentsSubtitle: "La compétition commence ici",
    comingSoon: "Bientôt",
    teamsTitle: "Créez votre équipe",
    teamsDescription: "Trouvez des joueurs et créez votre équipe pour les tournois tunisiens.",
    join: "En savoir plus",
    footer: "Jouez. Compétitionnez. Gagnez."
  },
  en: {
    home: "Home",
    games: "Games",
    tournaments: "Tournaments",
    teams: "Teams",
    about: "About",
    login: "Sign in",
    badge: "The future of Tunisian esports",
    line1: "ARE YOU READY",
    line2: "TO COMPETE?",
    description: "Your Tunisian platform for esports and gaming tournaments. Discover competition, build your team and make your name.",
    explore: "Explore games",
    discover: "Discover the platform",
    gamesTitle: "Featured Games",
    gamesSubtitle: "Choose your game and start competing",
    tournamentsTitle: "Tournaments",
    tournamentsSubtitle: "The competition starts here",
    comingSoon: "Coming soon",
    teamsTitle: "Build your team",
    teamsDescription: "Find players and build your team for Tunisian esports tournaments.",
    join: "Discover more",
    footer: "PLAY. COMPETE. CONQUER."
  }
};

const games = [
  { name: "EA SPORTS FC", category: "Football", icon: "⚽" },
  { name: "Free Fire", category: "Battle Royale", icon: "🔥" },
  { name: "PUBG Mobile", category: "Battle Royale", icon: "🎯" },
  { name: "Valorant", category: "FPS", icon: "⚡" },
  { name: "Rocket League", category: "Sports", icon: "🚀" },
  { name: "Call of Duty", category: "FPS", icon: "🎮" },
  { name: "Fortnite", category: "Battle Royale", icon: "🏆" },
  { name: "Brawl Stars", category: "Action", icon: "💥" }
];

const languages = ["ar", "fr", "en"] as const;
type Language = (typeof languages)[number];

export default function Home() {
  const [language, setLanguage] = useState<Language>("ar");

  const t = translations[language];
  const isArabic = language === "ar";

  function changeLanguage() {
    const currentIndex = languages.indexOf(language);
    const nextIndex = (currentIndex + 1) % languages.length;
    setLanguage(languages[nextIndex]);
  }

  return (
    <main
      dir={isArabic ? "rtl" : "ltr"}
      lang={language}
      className="min-h-screen overflow-hidden bg-[#08070d] text-white"
    >
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0b0912]/95 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-5">

          <a href="#" className="text-2xl font-black tracking-wide">
            <span className="text-purple-500">TEA</span>
            <span className="ml-2">ARENA</span>
          </a>

          <div className="hidden items-center gap-7 text-sm font-semibold text-gray-300 md:flex">
            <a href="#" className="transition hover:text-purple-400">{t.home}</a>
            <a href="#games" className="transition hover:text-purple-400">{t.games}</a>
            <a href="#tournaments" className="transition hover:text-purple-400">{t.tournaments}</a>
            <a href="#teams" className="transition hover:text-purple-400">{t.teams}</a>
            <a href="#about" className="transition hover:text-purple-400">{t.about}</a>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={changeLanguage}
              className="rounded-lg border border-purple-500/40 px-3 py-2 text-sm font-bold text-purple-300 transition hover:bg-purple-500/20"
              aria-label="Change language"
            >
              {language === "ar" ? "🇹🇳 AR" : language === "fr" ? "🇫🇷 FR" : "🇬🇧 EN"}
              <span className="ml-2">↻</span>
            </button>

            <button className="rounded-lg bg-purple-600 px-4 py-2.5 text-sm font-bold transition hover:bg-purple-500">
              {t.login}
            </button>
          </div>
        </nav>
      </header>

      <section className="relative mx-auto flex min-h-[580px] max-w-7xl flex-col items-center justify-center px-6 py-28 text-center">

        <div className="pointer-events-none absolute left-1/2 top-1/2 -z-0 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-700/20 blur-[120px]" />

        <div className="relative">
          <p className="inline-block rounded-full border border-purple-500/40 bg-purple-500/10 px-5 py-2 text-sm font-semibold text-purple-300">
            {t.badge}
          </p>

          <h1 className="mt-9 text-5xl font-black leading-tight tracking-tight md:text-7xl">
            {t.line1}
            <br />
            <span className="bg-gradient-to-r from-purple-400 to-fuchsia-500 bg-clip-text text-transparent">
              {t.line2}
            </span>
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-gray-400 md:text-lg">
            {t.description}
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a
              href="#games"
              className="rounded-xl bg-purple-600 px-8 py-4 font-bold shadow-lg shadow-purple-900/30 transition hover:-translate-y-1 hover:bg-purple-500"
            >
              {t.explore}
            </a>

            <a
              href="#about"
              className="rounded-xl border border-white/20 px-8 py-4 font-bold transition hover:border-purple-500 hover:bg-purple-500/10"
            >
              {t.discover}
            </a>
          </div>
        </div>
      </section>

      <section id="games" className="mx-auto max-w-7xl px-6 py-20">
        <p className="font-bold text-purple-400">TEA / GAMES</p>
        <h2 className="mt-3 text-3xl font-black">{t.gamesTitle}</h2>
        <p className="mt-3 text-gray-400">{t.gamesSubtitle}</p>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {games.map((game) => (
            <article
              key={game.name}
              className="group rounded-2xl border border-white/10 bg-[#12101b] p-7 transition duration-300 hover:-translate-y-2 hover:border-purple-500/70 hover:shadow-xl hover:shadow-purple-950/30"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-purple-500/10 text-3xl">
                {game.icon}
              </div>

              <h3 className="mt-6 text-xl font-black">{game.name}</h3>
              <p className="mt-2 text-sm text-gray-400">{game.category}</p>
              <div className="mt-6 h-1 w-10 rounded-full bg-purple-600 transition-all group-hover:w-full" />
            </article>
          ))}
        </div>
      </section>

      <section id="tournaments" className="mx-auto max-w-7xl px-6 py-20">
        <div className="rounded-3xl border border-purple-500/20 bg-gradient-to-br from-[#191027] to-[#0d0b14] p-10 md:p-16">
          <p className="font-bold text-purple-400">TEA / ESPORTS</p>
          <h2 className="mt-4 text-3xl font-black md:text-4xl">{t.tournamentsTitle}</h2>
          <p className="mt-4 text-gray-400">{t.tournamentsSubtitle}</p>
          <span className="mt-8 inline-block rounded-full border border-purple-500/40 bg-purple-500/10 px-5 py-2 text-sm text-purple-300">
            {t.comingSoon}
          </span>
        </div>
      </section>

      <section id="teams" className="mx-auto max-w-7xl px-6 py-16">
        <div className="rounded-3xl border border-white/10 bg-[#12101b] p-10 text-center">
          <h2 className="text-3xl font-black">{t.teamsTitle}</h2>
          <p className="mx-auto mt-5 max-w-xl leading-8 text-gray-400">
            {t.teamsDescription}
          </p>
          <a href="#about" className="mt-7 inline-block rounded-xl bg-purple-600 px-7 py-3 font-bold hover:bg-purple-500">
            {t.join}
          </a>
        </div>
      </section>

      <footer id="about" className="mt-20 border-t border-white/10 px-6 py-10 text-center">
        <p className="text-xl font-black">
          <span className="text-purple-500">TEA</span> ARENA
        </p>
        <p className="mt-3 text-sm text-gray-500">
          © 2026 TUNISIA ESPORTS ARENA — {t.footer}
        </p>
      </footer>
    </main>
  );
}
