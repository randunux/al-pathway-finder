import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';

const OUT_DIR = path.resolve('public/og');
fs.mkdirSync(OUT_DIR, { recursive: true });

const CARDS = [
  {
    file: 'home.png',
    eyebrow: 'OFFICIAL 2022–2025 UGC DATA · EN · සිං · தமி',
    title: 'A/L Pathway Finder',
    subtitle: 'Sri Lanka Z-Score & UGC University Guide',
    route: 'zcore.randunu.com',
    accent: '#584ED4',
    accentSoft: 'rgba(88, 78, 212, 0.14)',
  },
  {
    file: 'finder.png',
    eyebrow: 'INSTANT MATCHER · 255 UNI-CODES · 25 DISTRICTS',
    title: 'Z-Score Matcher & Uni-Code Builder',
    subtitle: 'Check 2022–2025 UGC Cutoffs, Re-Scrutiny Hints & Print A4 Sheet',
    route: 'zcore.randunu.com/finder',
    accent: '#584ED4',
    accentSoft: 'rgba(88, 78, 212, 0.14)',
  },
  {
    file: 'degrees.png',
    eyebrow: 'COMPLETE UGC DEGREE DIRECTORY',
    title: '121 UGC State Degrees',
    subtitle: 'Syllabi, Career Reality Checks & Interactive 25-District Maps',
    route: 'zcore.randunu.com/degrees',
    accent: '#0E8A96',
    accentSoft: 'rgba(14, 138, 150, 0.14)',
  },
  {
    file: 'universities.png',
    eyebrow: 'SRI LANKA STATE HIGHER EDUCATION',
    title: 'Sri Lankan State Universities',
    subtitle: '17+ Campuses, Official Portals, Locations & All Offered Courses',
    route: 'zcore.randunu.com/universities',
    accent: '#179B63',
    accentSoft: 'rgba(23, 155, 99, 0.14)',
  },
  {
    file: 'blog.png',
    eyebrow: 'TRILINGUAL STUDENT & PARENT GUIDES',
    title: 'A/L & UGC Guides Blog',
    subtitle: '2nd-Shy Rules, 40/55/5 Quotas & Alternatives (EN / සිං / தமி)',
    route: 'zcore.randunu.com/blog',
    accent: '#6258DC',
    accentSoft: 'rgba(98, 88, 220, 0.14)',
  },
  {
    file: 'how-to.png',
    eyebrow: 'STEP-BY-STEP WALKTHROUGH',
    title: '12-Step Visual Guide',
    subtitle: 'How to Build & Print a Winning UGC Uni-Code Preference List',
    route: 'zcore.randunu.com/how-to',
    accent: '#E69A28',
    accentSoft: 'rgba(230, 154, 40, 0.16)',
  },
  {
    file: 'handbook.png',
    eyebrow: 'OFFICIAL ADMISSIONS REFERENCE',
    title: '2025/2026 UGC Handbook',
    subtitle: 'Official PDF, 40/55/5 District Quotas & Readiness Checklist',
    route: 'zcore.randunu.com/ugc-handbook',
    accent: '#4F46E5',
    accentSoft: 'rgba(79, 70, 229, 0.14)',
  },
];

function renderCardHtml(card) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body {
    width: 1200px;
    height: 630px;
    overflow: hidden;
    font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", Roboto, "Noto Sans Sinhala", "Noto Sans Tamil", sans-serif;
    background: #F6F4FF;
    color: #1A172B;
    position: relative;
  }

  /* Soft brand aurora mesh */
  .aurora {
    position: absolute;
    inset: 0;
    background:
      radial-gradient(circle at 18% 20%, rgba(98, 88, 220, 0.22) 0%, transparent 48%),
      radial-gradient(circle at 84% 22%, rgba(167, 139, 250, 0.24) 0%, transparent 46%),
      radial-gradient(circle at 78% 82%, rgba(45, 212, 191, 0.18) 0%, transparent 45%),
      radial-gradient(circle at 22% 84%, rgba(240, 171, 252, 0.18) 0%, transparent 44%),
      linear-gradient(135deg, #F8F6FF 0%, #EFEBFF 52%, #F4F8FF 100%);
  }

  /* Subtle architectural dot grid */
  .dots {
    position: absolute;
    inset: 0;
    background-image: radial-gradient(rgba(88, 78, 212, 0.16) 1.25px, transparent 1.25px);
    background-size: 28px 28px;
    opacity: 0.55;
  }

  /* Soft outer framing border */
  .frame {
    position: absolute;
    inset: 22px;
    border-radius: 30px;
    border: 1.5px solid rgba(98, 88, 220, 0.16);
    background: rgba(255, 255, 255, 0.42);
    backdrop-filter: blur(8px);
  }

  /* STRICT 900x480 CENTER SAFE ZONE so square/WhatsApp crops never clip text */
  .safe-zone {
    position: absolute;
    left: 150px;
    top: 75px;
    width: 900px;
    height: 480px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-between;
    text-align: center;
    padding: 14px 28px;
  }

  .brand-row {
    display: inline-flex;
    align-items: center;
    gap: 14px;
  }

  .z-logo {
    width: 54px;
    height: 54px;
    border-radius: 16px;
    background: linear-gradient(135deg, #6A5FF0 0%, #4E44C8 100%);
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 10px 24px rgba(88, 78, 212, 0.30);
    border: 2px solid rgba(255, 255, 255, 0.85);
  }

  .z-letter {
    color: #FFFFFF;
    font-size: 31px;
    font-weight: 900;
    letter-spacing: -0.04em;
    line-height: 1;
  }

  .brand-name {
    font-size: 22px;
    font-weight: 800;
    color: #251F47;
    letter-spacing: -0.02em;
  }

  .center-stack {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 18px;
    max-width: 820px;
  }

  .eyebrow {
    display: inline-flex;
    align-items: center;
    padding: 8px 18px;
    border-radius: 999px;
    background: ${card.accentSoft};
    border: 1.5px solid ${card.accent}33;
    color: ${card.accent};
    font-size: 14px;
    font-weight: 800;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }

  h1 {
    font-size: 54px;
    font-weight: 900;
    line-height: 1.1;
    letter-spacing: -0.03em;
    color: #1A172B;
  }

  .subtitle {
    font-size: 24px;
    font-weight: 600;
    line-height: 1.38;
    color: #463F66;
    max-width: 760px;
  }

  .footer-pill {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    padding: 11px 24px;
    border-radius: 999px;
    background: #FFFFFF;
    border: 1.5px solid rgba(88, 78, 212, 0.22);
    box-shadow: 0 8px 22px rgba(26, 23, 43, 0.07);
    font-size: 18px;
    font-weight: 800;
    color: #584ED4;
    letter-spacing: -0.01em;
  }

  .dot-live {
    width: 10px;
    height: 10px;
    border-radius: 999px;
    background: ${card.accent};
  }
</style>
</head>
<body>
  <div class="aurora"></div>
  <div class="dots"></div>
  <div class="frame"></div>
  <div class="safe-zone">
    <div class="brand-row">
      <div class="z-logo"><span class="z-letter">Z</span></div>
      <span class="brand-name">A/L Pathway Finder</span>
    </div>

    <div class="center-stack">
      <div class="eyebrow">${card.eyebrow}</div>
      <h1>${card.title}</h1>
      <p class="subtitle">${card.subtitle}</p>
    </div>

    <div class="footer-pill">
      <span class="dot-live"></span>
      <span>${card.route}</span>
    </div>
  </div>
</body>
</html>`;
}

async function run() {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({
    viewport: { width: 1200, height: 630 },
    deviceScaleFactor: 1,
  });

  for (const card of CARDS) {
    await page.setContent(renderCardHtml(card), { waitUntil: 'load' });
    const outPath = path.join(OUT_DIR, card.file);
    await page.screenshot({ path: outPath, type: 'png' });
    console.log(`✓ public/og/${card.file}`);
  }

  await browser.close();
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
