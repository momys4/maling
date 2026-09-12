import {
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  ChevronRight,
  CircleDot,
  Eye,
  Gamepad2,
  Lightbulb,
  LockKeyhole,
  Menu,
  Radio,
  ScanLine,
  Search,
  Satellite,
  Share2,
  ShieldCheck,
  Sprout,
  Terminal,
  Users,
  X,
  Zap,
} from "lucide-react";
import { useEffect, useState } from "react";

type IconType = typeof Search;

type Mission = {
  id: string;
  category: string;
  title: string;
  description: string;
  progress: number;
  difficulty: string;
  status: string;
};

const navItems = [
  { label: "ABOUT", target: "about" },
  { label: "MISSIONS", target: "operations" },
  { label: "RULES", target: "rules" },
];

const pillars: { number: string; title: string; copy: string; icon: IconType }[] = [
  {
    number: "01",
    title: "RESEARCH",
    copy: "Ngulik project, ecosystem, narrative, dan peluang baru.",
    icon: Search,
  },
  {
    number: "02",
    title: "BRAINSTORM",
    copy: "Bertukar ide dan strategi tanpa takut dianggap sok tahu.",
    icon: Lightbulb,
  },
  {
    number: "03",
    title: "FARM",
    copy: "Bareng-bareng mengerjakan opportunity dan airdrop yang menarik.",
    icon: Sprout,
  },
  {
    number: "04",
    title: "SHARE",
    copy: "Temuan bagus jangan disimpan sendiri. Share ke komunitas.",
    icon: Share2,
  },
];

const missions: Mission[] = [
  {
    id: "001",
    category: "PROJECT RESEARCH",
    title: "FIND THE SIGNAL",
    description: "Petakan narrative baru sebelum semua orang membicarakannya.",
    progress: 82,
    difficulty: "MEDIUM",
    status: "ACTIVE",
  },
  {
    id: "002",
    category: "TESTNET",
    title: "ON-CHAIN SCOUT",
    description: "Eksplor ecosystem, pahami mekanik, dan catat temuan penting.",
    progress: 64,
    difficulty: "HARD",
    status: "ACTIVE",
  },
  {
    id: "003",
    category: "POINTS",
    title: "POINTS OF INTEREST",
    description: "Cari program loyalti yang worth di-research lebih dalam.",
    progress: 45,
    difficulty: "EASY",
    status: "SCANNING",
  },
];

const rules = [
  "No scam.",
  "No phishing.",
  "No stealing.",
  "No fake alpha.",
  "Don't blindly shill.",
  "DYOR.",
  "Share knowledge.",
  "Respect the discussion.",
  "No elitist circle.",
  "If you disagree, debate. Don't cry.",
];

function scrollToSection(target: string) {
  document.getElementById(target)?.scrollIntoView({ behavior: "smooth" });
}

function PixelButton({
  children,
  onClick,
  href,
  variant = "dark",
  className = "",
}: {
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  variant?: "dark" | "light";
  className?: string;
}) {
  const classes = `pixel-button pixel-button-${variant} ${className}`;
  if (href) {
    return (
      <a className={classes} href={href} target="_blank" rel="noreferrer">
        {children}
      </a>
    );
  }
  return (
    <button className={classes} onClick={onClick} type="button">
      {children}
    </button>
  );
}

function SectionLabel({ number, children }: { number: string; children: React.ReactNode }) {
  return (
    <div className="section-label">
      <span>{number}</span>
      <span className="section-label-line" />
      <span>{children}</span>
    </div>
  );
}

function ProgressBar({ progress }: { progress: number }) {
  const blocks = 12;
  const filled = Math.round((progress / 100) * blocks);
  return (
    <div className="progress-wrap" aria-label={`${progress}% complete`}>
      <div className="progress-blocks">
        {Array.from({ length: blocks }).map((_, index) => (
          <span className={index < filled ? "is-filled" : ""} key={index} />
        ))}
      </div>
      <span className="progress-value">{progress}%</span>
    </div>
  );
}

export default function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dramaButton, setDramaButton] = useState(false);
  const [consoleTilt, setConsoleTilt] = useState({ x: 2, y: -7 });

  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>(".reveal-on-scroll");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.12 },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  const handleNav = (target: string) => {
    setMenuOpen(false);
    scrollToSection(target);
  };

  const handleConsolePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    setConsoleTilt({ x: 2 - y * 8, y: -7 + x * 10 });
  };

  const resetConsoleTilt = () => setConsoleTilt({ x: 2, y: -7 });

  return (
    <div className="site-shell" id="top">
      <div className="noise-overlay" />
      <div className="scanline-overlay" />

      <header className="site-header">
        <div className="header-inner">
          <button className="brand-mark" onClick={() => handleNav("top")} type="button">
            <span className="brand-symbol">MW</span>
            <span className="brand-name">MALING <em>WEB3</em></span>
          </button>

          <nav className={`main-nav ${menuOpen ? "is-open" : ""}`}>
            {navItems.map((item) => (
              <button key={item.target} onClick={() => handleNav(item.target)} type="button">
                {item.label}
              </button>
            ))}
            <button className="nav-cta" onClick={() => handleNav("base")} type="button">
              ENTER BASE <ArrowUpRight size={14} />
            </button>
          </nav>

          <button
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="menu-toggle"
            onClick={() => setMenuOpen((open) => !open)}
            type="button"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      <main>
        <section className="hero-section page-grid" aria-labelledby="hero-title">
          <div className="hero-copy boot-sequence">
            <div className="eyebrow boot-text">
              <span className="live-dot" /> COMMUNITY TERMINAL / EST. 2024
            </div>
            <h1 id="hero-title">
              <span className="hero-word hero-word-primary" data-word="MALING">MALING</span>
              <span className="hero-word hero-word-accent" data-word="WEB3">WEB3</span>
            </h1>
            <div className="hero-tagline">
              <span className="tagline-mark">//</span>
              <p>Maling Opportunity, Bukan Duit Orang.</p>
            </div>
            <p className="hero-description">
              Komunitas Web3 buat yang suka riset, brainstorming, hunting peluang, dan ngulik airdrop bareng. Di sini informasi dibagi, strategi dibahas, dan peluang digarap bersama.
            </p>
            <div className="hero-actions">
              <PixelButton href="https://discord.com" variant="light">
                JOIN DISCORD <ArrowUpRight size={17} />
              </PixelButton>
              <PixelButton onClick={() => scrollToSection("about")}>
                EXPLORE THE CREW <ChevronRight size={17} />
              </PixelButton>
            </div>
            <div className="hero-meta mono-text">
              <span>RESEARCH.</span>
              <span>BRAINSTORM.</span>
              <span>FARM.</span>
              <span>REPEAT.</span>
            </div>
          </div>

          <div
            className="hero-console terminal-panel boot-sequence"
            onPointerLeave={resetConsoleTilt}
            onPointerMove={handleConsolePointerMove}
            style={{
              "--tilt-x": `${consoleTilt.x}deg`,
              "--tilt-y": `${consoleTilt.y}deg`,
            } as React.CSSProperties}
          >
            <div className="panel-topline">
              <span>SYS // MW-001</span>
              <span className="panel-dots"><i /><i /><i /></span>
            </div>
            <div className="console-screen">
              <div className="console-header">
                <Terminal size={16} />
                <span>OPPORTUNITY MONITOR</span>
                <span className="console-id">[LIVE]</span>
              </div>
              <div className="phone-display">
                <div className="phone-frame">
                  <div className="phone-bezel-label mono-text">MW // DEVICE_3310</div>
                  <img src="/nokia-3310.jpg" alt="Retro Nokia 3310 mobile phone" />
                  <div className="phone-glare" />
                  <div className="phone-hud mono-text">
                    <span>OPPORTUNITY</span>
                    <span>FOUND_01</span>
                  </div>
                </div>
                <div className="phone-side-label mono-text">SIGNAL / 01</div>
                <div className="phone-scanline" />
                <div className="phone-shadow" />
              </div>
              <div className="console-log">
                <p><span>&gt;</span> scanning open networks...</p>
                <p><span>&gt;</span> signal found: <strong>OPPORTUNITY</strong></p>
                <p className="console-cursor"><span>&gt;</span> welcome, hunter<span className="blink-caret">_</span></p>
              </div>
            </div>
            <div className="status-list mono-text">
              <div><span><CircleDot size={11} /> DISCORD</span><b>ONLINE</b></div>
              <div><span><Users size={11} /> MEMBERS</span><b>???</b></div>
              <div><span><Activity size={11} /> MODE</span><b>BRAINSTORMING</b></div>
              <div><span><Satellite size={11} /> MISSION</span><b>FIND OPPORTUNITY</b></div>
            </div>
          </div>

          <div className="hero-stamp"><span>OPPORTUNITY<br />HUNTERS<br /><b>ONLY</b></span></div>
          <div className="vertical-note">NOT A SCAM / NOT A SIGNAL GROUP / JUST A COMMUNITY</div>
        </section>

        <section className="intro-section section-pad reveal-on-scroll" id="about" aria-labelledby="about-title">
          <div className="content-grid">
            <div className="section-heading">
              <SectionLabel number="01">WHAT IS MALING WEB3?</SectionLabel>
              <h2 id="about-title">THE BASECAMP<br /><span>FOR OPPORTUNITY</span></h2>
              <div className="heading-rule" />
            </div>
            <div className="intro-copy">
              <p className="lead-copy">MALING WEB3 adalah tempat berkumpulnya orang-orang yang tertarik dengan Web3, airdrop, testnet, ecosystem research, on-chain activity, dan opportunity hunting.</p>
              <p className="body-copy">Branding “maling” adalah humor khas komunitas: kita maling opportunity, bukan duit orang. Tidak ada janji profit, tidak ada shortcut rahasia. Hanya riset yang lebih tajam, obrolan yang lebih terbuka, dan crew yang saling bantu.</p>
              <div className="signal-line"><span /> OPEN FOR EVERYONE <span /></div>
            </div>
          </div>

          <div className="pillar-grid">
            {pillars.map(({ number, title, copy, icon: Icon }) => (
              <article className="pillar-card reveal-on-scroll" key={title}>
                <div className="card-number">{number}</div>
                <Icon className="pillar-icon" size={24} strokeWidth={1.5} />
                <h3>{title}</h3>
                <p>{copy}</p>
                <div className="card-arrow"><ArrowDownRight size={17} /></div>
              </article>
            ))}
          </div>
        </section>

        <section className="vision-section section-pad reveal-on-scroll" aria-labelledby="vision-title">
          <div className="vision-content">
            <SectionLabel number="02">OUR VISION</SectionLabel>
            <h2 id="vision-title">SATU TEMPAT.<br />BANYAK OTAK.<br /><span>SATU PELUANG.</span></h2>
            <p>Membangun komunitas Web3 yang terbuka, aktif, dan egaliter — tempat setiap orang bisa berbagi informasi, melakukan riset, dan menemukan peluang bersama tanpa harus masuk ke dalam sirkel tertentu.</p>
            <div className="vision-signature mono-text"><span>DESIGNATION:</span> EVERYONE IS AN OPERATOR</div>
          </div>
        </section>

        <section className="mission-section section-pad reveal-on-scroll" aria-labelledby="mission-title">
          <div className="content-grid mission-header">
            <div className="section-heading">
              <SectionLabel number="03">OUR MISSION</SectionLabel>
              <h2 id="mission-title">THE RULES<br /><span>WE RUN ON.</span></h2>
            </div>
            <p className="mission-intro">Tidak ada yang terlalu kecil untuk dibagikan. Tidak ada pertanyaan yang terlalu basic. Kita datang untuk belajar, memberi insight, dan build bareng.</p>
          </div>
          <div className="mission-list">
            {[
              ["01", "OPEN INFORMATION", "Informasi dan insight boleh dibagikan. Tidak ada monopoli pengetahuan."],
              ["02", "BRAINSTORM TOGETHER", "Ide jelek pun boleh dilempar. Bisa jadi dari ide jelek muncul strategi bagus."],
              ["03", "NO CIRCLE", "Tidak ada kasta, inner circle, atau grup VIP yang menyembunyikan informasi penting."],
              ["04", "RESEARCH FIRST", "Jangan cuma ikut hype. Cari tahu project, ecosystem, dan risikonya."],
              ["05", "BUILD THE CREW", "Bangun komunitas yang saling membantu, bukan cuma tempat numpang info."],
            ].map(([number, title, copy]) => (
              <article className="mission-row reveal-on-scroll" key={number}>
                <span className="mission-index">{number}</span>
                <h3>{title}</h3>
                <p>{copy}</p>
                <ChevronRight className="mission-chevron" size={20} />
              </article>
            ))}
          </div>
        </section>

        <section className="no-circle-section section-pad reveal-on-scroll" aria-labelledby="circle-title">
          <div className="no-circle-grid">
            <div className="no-circle-copy">
              <SectionLabel number="//">POLICY STATEMENT</SectionLabel>
              <h2 id="circle-title">NO SIRKEL.<br /><span>NO DRAMA.</span></h2>
              <p>Semua orang boleh ngomong. Semua orang boleh bertanya. Semua orang boleh kasih alpha. Kalau ada ide bagus, kita bahas.</p>
              <div className="quote-line">“Kalau gampang baper, tombol EXIT ada di pojok kanan atas.”</div>
              <PixelButton onClick={() => setDramaButton((value) => !value)} variant="light">
                {dramaButton ? "[ TOUCH GRASS ]" : "[ EXIT DRAMA ]"} <ArrowUpRight size={16} />
              </PixelButton>
            </div>
            <div className="no-circle-type" aria-label="No circle policy">
              <span>GAK ADA SIRKEL.</span>
              <span>GAK ADA ANAK EMAS.</span>
              <span>GAK ADA INFO KHUSUS BUAT ORANG DALAM.</span>
              <div className="type-stamp">EQUAL<br />ACCESS<br /><b>FOR ALL</b></div>
            </div>
          </div>
        </section>

        <section className="operations-section section-pad reveal-on-scroll" id="operations" aria-labelledby="operations-title">
          <div className="operations-top content-grid">
            <div className="section-heading">
              <SectionLabel number="04">THE OPERATIONS</SectionLabel>
              <h2 id="operations-title">MISSION<br /><span>BOARD_</span></h2>
            </div>
            <div className="operations-side">
              <div className="ops-status"><span className="live-dot" /> BOARD STATUS: ACTIVE</div>
              <p>Opportunity bukan jaminan profit. Semua operasi butuh riset sendiri. <strong>DYOR.</strong></p>
            </div>
          </div>
          <div className="filter-row mono-text">
            <span>FILTER BY:</span>
            <button className="filter-active" type="button">ALL</button>
            <button type="button">AIRDROP</button>
            <button type="button">TESTNET</button>
            <button type="button">DEFI</button>
            <button type="button">L2</button>
            <button type="button">RWA</button>
            <button type="button">GAMING</button>
          </div>
          <div className="mission-card-grid">
            {missions.map((mission) => (
              <article className="mission-card reveal-on-scroll" key={mission.id}>
                <div className="mission-card-head mono-text"><span>MISSION #{mission.id}</span><span className="active-status"><i /> {mission.status}</span></div>
                <div className="mission-card-body">
                  <span className="mission-category">{mission.category}</span>
                  <h3>{mission.title}</h3>
                  <p>{mission.description}</p>
                  <div className="mission-progress-label mono-text"><span>RESEARCH PROGRESS</span><span>DIFFICULTY: {mission.difficulty}</span></div>
                  <ProgressBar progress={mission.progress} />
                  <button className="intel-button" type="button">VIEW INTEL <ArrowUpRight size={15} /></button>
                </div>
              </article>
            ))}
          </div>
          <div className="operations-bottom mono-text"><span><LockKeyhole size={14} /> INTEL IS COMMUNITY-SOURCED</span><span>MORE MISSIONS LOADING...</span></div>
        </section>

        <section className="base-section section-pad reveal-on-scroll" id="base" aria-labelledby="base-title">
          <div className="base-panel">
            <div className="base-panel-grid" />
            <div className="base-content">
              <div className="base-kicker"><Radio size={17} /> CHANNEL OPEN / FREQUENCY 03</div>
              <SectionLabel number="05">ENTER THE BASE</SectionLabel>
              <h2 id="base-title">SEMUA OPERASI<br /><span>DIMULAI DARI DISCORD.</span></h2>
              <p>Masuk ke tempat riset dimulai, alpha dibahas, dan crew dibangun. Tidak perlu undangan khusus. Just bring curiosity.</p>
              <PixelButton href="https://discord.com" variant="light">ENTER DISCORD <Gamepad2 size={18} /></PixelButton>
            </div>
            <div className="base-stats">
              {[
                ["DISCUSS", "01"],
                ["BRAINSTORM", "02"],
                ["RESEARCH", "03"],
                ["SHARE", "04"],
                ["FARM", "05"],
              ].map(([label, number]) => <div key={label}><span>{number}</span><strong>{label}</strong></div>)}
            </div>
          </div>
        </section>

        <section className="rules-section section-pad reveal-on-scroll" id="rules" aria-labelledby="rules-title">
          <div className="content-grid rules-header">
            <div className="section-heading">
              <SectionLabel number="06">RULES OF THE GAME</SectionLabel>
              <h2 id="rules-title">PLAY FAIR.<br /><span>FARM SMART.</span></h2>
            </div>
            <div className="rules-terminal mono-text">
              <span>&gt; loading community_protocol.exe</span>
              <span>&gt; 10 rules found</span>
              <span>&gt; status: <b>NON-NEGOTIABLE</b></span>
            </div>
          </div>
          <div className="rules-grid">
            {rules.map((rule, index) => (
              <div className="rule-item reveal-on-scroll" key={rule}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{rule}</p>
                <ShieldCheck size={16} />
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="site-footer section-pad reveal-on-scroll">
        <div className="footer-main">
          <div>
            <div className="footer-brand">MALING <span>WEB3</span></div>
            <p className="footer-tagline">Maling opportunity, bukan duit orang.</p>
          </div>
          <div className="footer-terminal mono-text">
            <div>MALING WEB3 // COMMUNITY TERMINAL</div>
            <div className="footer-terminal-lines">
              <span>STATUS: <b>ONLINE</b></span>
              <span>MISSION: OPPORTUNITY</span>
              <span>CIRCLE: NONE</span>
              <span>DRAMA: LOW</span>
              <span>BRAINSTORM: HIGH</span>
            </div>
          </div>
          <div className="footer-links mono-text">
            <a href="https://discord.com" target="_blank" rel="noreferrer">DISCORD <ArrowUpRight size={13} /></a>
            <a href="https://x.com" target="_blank" rel="noreferrer">X / TWITTER <ArrowUpRight size={13} /></a>
            <a href="https://github.com" target="_blank" rel="noreferrer">GITHUB <ArrowUpRight size={13} /></a>
            <a href="https://telegram.org" target="_blank" rel="noreferrer">TELEGRAM <ArrowUpRight size={13} /></a>
          </div>
        </div>
        <div className="footer-bottom mono-text"><span>© MALING WEB3 / ALL SYSTEMS NOMINAL</span><span>MADE FOR THE CURIOUS</span></div>
      </footer>
    </div>
  );
}
