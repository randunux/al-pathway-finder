// scripts/generate-guide.mjs
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';

const BASE_URL = process.env.GUIDE_BASE_URL || 'http://localhost:3000';
const PUBLIC_IMG_DIR = path.resolve('public/howto');
fs.mkdirSync(PUBLIC_IMG_DIR, { recursive: true });

const PHONE_VIEWPORT = { width: 390, height: 720 };

async function injectBaseClean(page) {
  await page.addStyleTag({
    content: `
      html, body { scroll-behavior: auto !important; }
      nextjs-portal, [data-nextjs-toast], #__next-build-watcher { display: none !important; }
    `,
  });
}

function makePinsEvaluator(getTargetsSource) {
  return new Function(
    'frameHeight',
    `
    document.getElementById('guide-annotator-layer')?.remove();
    const layer = document.createElement('div');
    layer.id = 'guide-annotator-layer';
    layer.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:999999;font-family:-apple-system,BlinkMacSystemFont,sans-serif;';
    document.body.appendChild(layer);

    const targets = (${getTargetsSource})();
    targets.forEach((item, idx) => {
      const el = item?.el;
      if (!el) return;
      const r = el.getBoundingClientRect();
      if (r.width <= 0 || r.height <= 0) return;

      const top = Math.max(4, r.top - 4);
      const left = Math.max(4, r.left - 4);
      const width = Math.min(window.innerWidth - left - 4, r.width + 8);
      const height = Math.min(frameHeight - top - 4, r.height + 8);
      if (height <= 8) return;

      const box = document.createElement('div');
      box.style.cssText = [
        'position:fixed',
        'top:' + top + 'px',
        'left:' + left + 'px',
        'width:' + width + 'px',
        'height:' + height + 'px',
        'border:2.5px solid #E11D48',
        'border-radius:14px',
        'background:rgba(225,29,72,0.05)',
        'box-shadow:0 0 0 3px rgba(255,255,255,0.88)',
      ].join(';');
      layer.appendChild(box);

      const badge = document.createElement('div');
      const bTop = Math.max(6, Math.min(frameHeight - 30, top - 11));
      const bLeft = item.badgeRight
        ? Math.min(window.innerWidth - 30, left + width - 16)
        : Math.max(6, left - 8);
      badge.textContent = String(item.num || idx + 1);
      badge.style.cssText = [
        'position:fixed',
        'top:' + bTop + 'px',
        'left:' + bLeft + 'px',
        'width:25px',
        'height:25px',
        'border-radius:9999px',
        'background:#E11D48',
        'color:#FFFFFF',
        'font-weight:800',
        'font-size:13px',
        'display:flex',
        'align-items:center',
        'justify-content:center',
        'box-shadow:0 0 0 2.5px #FFFFFF, 0 4px 10px rgba(225,29,72,0.45)',
      ].join(';');
      layer.appendChild(badge);
    });
    `
  );
}

async function capturePageStep(page, filename, options) {
  const {
    keepStickyHeader = false,
    keepBottomNav = false,
    anchorFn,
    pinsFn,
    frameHeight = 580,
  } = options;

  await page.evaluate(
    ({ showHeader, showNav }) => {
      let styleEl = document.getElementById('guide-step-style');
      if (!styleEl) {
        styleEl = document.createElement('style');
        styleEl.id = 'guide-step-style';
        document.head.appendChild(styleEl);
      }
      styleEl.textContent = `
        .fixed.bottom-20, [class*="bottom-20"] { display: none !important; }
        ${showHeader ? '' : 'header.sticky { display: none !important; }'}
        ${showNav ? '' : 'nav.fixed { display: none !important; }'}
      `;
    },
    { showHeader: keepStickyHeader, showNav: keepBottomNav }
  );

  if (anchorFn) {
    await page.evaluate(anchorFn);
    await page.waitForTimeout(260);
  }

  if (pinsFn) {
    await page.evaluate(pinsFn, frameHeight);
    await page.waitForTimeout(140);
  }

  await page.screenshot({
    path: path.join(PUBLIC_IMG_DIR, filename),
    clip: { x: 0, y: 0, width: 390, height: frameHeight },
  });

  await page.evaluate(() => {
    document.getElementById('guide-annotator-layer')?.remove();
    document.getElementById('guide-step-style')?.remove();
  });

  console.log(`✓ Captured public/howto/${filename}`);
}

async function run() {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: PHONE_VIEWPORT,
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
  });
  const page = await context.newPage();

  await context.addInitScript(() => {
    window.localStorage.setItem('al_pathway_howto_banner_dismissed_v1', '1');
    window.localStorage.setItem(
      'al_bookmarks_v1',
      JSON.stringify({
        degrees: ['001', '008', '016'],
        universities: ['university-of-colombo', 'university-of-moratuwa'],
        posts: ['ugc-2nd-shy-trap-section-1-7'],
      })
    );
    window.localStorage.setItem(
      'ugc_readiness_checklist_v1',
      JSON.stringify(['nic-birth', 'al-result', 'ol-cert'])
    );
  });

  // ── STEP 01: /finder — Language, Stream, District, Z-Score & 3 Subjects ───
  await page.goto(`${BASE_URL}/finder`, { waitUntil: 'networkidle' });
  await injectBaseClean(page);
  await page.waitForTimeout(300);
  await page.locator('form input[inputmode="decimal"]').first().fill('1.8520');
  await page.waitForTimeout(150);

  await capturePageStep(page, 'path-01-input.png', {
    keepStickyHeader: true,
    frameHeight: 610,
    anchorFn: () => window.scrollTo({ top: 0, behavior: 'instant' }),
    pinsFn: makePinsEvaluator(`() => {
      const langBar = Array.from(document.querySelectorAll('header div')).find(
        (d) => d.textContent?.includes('සිං') && d.textContent?.includes('EN') && d.querySelectorAll('button').length === 3
      );
      const row1 = document.querySelector('form > div.grid');
      const row2 = document.querySelector('form > div.mt-5');
      return [
        { num: 1, el: langBar, badgeRight: true },
        { num: 2, el: row1 },
        { num: 3, el: row2 },
      ].filter((x) => x.el);
    }`),
  });

  // ── STEP 02: /finder — CGT, O/L Grades Toggle & Find Pathways Button ──────
  await page.evaluate(() => {
    const sw = document.querySelector('form button[role="switch"]');
    if (sw) sw.click();
  });
  await page.waitForTimeout(220);

  await capturePageStep(page, 'path-02-options.png', {
    frameHeight: 620,
    anchorFn: () => {
      const cgt = document.querySelector('form input[inputmode="numeric"]')?.closest('div.mt-5');
      if (cgt) {
        const y = window.scrollY + cgt.getBoundingClientRect().top - 26;
        window.scrollTo({ top: Math.max(0, y), behavior: 'instant' });
      }
    },
    pinsFn: makePinsEvaluator(`() => {
      const cgtInput = document.querySelector('form input[inputmode="numeric"]');
      const olCard = document.querySelector('form button[role="switch"]')?.closest('div.rounded-2xl');
      const submitBtn = document.querySelector('form button[type="submit"]');
      return [
        { num: 1, el: cgtInput },
        { num: 2, el: olCard },
        { num: 3, el: submitBtn },
      ].filter((x) => x.el);
    }`),
  });

  // Toggle O/L back OFF and submit real Z-Score 1.8520 via requestSubmit()
  await page.evaluate(() => {
    const sw = document.querySelector('form button[role="switch"]');
    if (sw) sw.click();
  });
  await page.waitForTimeout(150);
  await page.evaluate(() => {
    const form = document.querySelector('form');
    if (form) form.requestSubmit();
  });
  await page.waitForSelector('main .glass-card', { state: 'visible', timeout: 12000 });
  await page.waitForTimeout(450);

  // ── STEP 03: /finder — Matched State University Results ───────────────────
  await capturePageStep(page, 'path-03-results.png', {
    frameHeight: 590,
    anchorFn: () => {
      const card = document.querySelector('main .glass-card');
      if (card) {
        const y = window.scrollY + card.getBoundingClientRect().top - 28;
        window.scrollTo({ top: Math.max(0, y), behavior: 'instant' });
      }
    },
    pinsFn: makePinsEvaluator(`() => {
      const card = document.querySelector('main .glass-card');
      const badge = Array.from(card?.querySelectorAll('span') || []).find((s) =>
        /Safe|Stretch|Aptitude/i.test(s.textContent || '')
      );
      const cutoffs = card?.querySelector('.grid-cols-4');
      const actions = card?.querySelector('button[class*="rounded-full"]')?.parentElement;
      return [
        { num: 1, el: badge, badgeRight: true },
        { num: 2, el: cutoffs },
        { num: 3, el: actions },
      ].filter((x) => x.el);
    }`),
  });

  // Queue 2 courses for Compare & 3 courses for Uni-Code Table while live in state
  await page.evaluate(() => {
    const cmp = Array.from(document.querySelectorAll('main .glass-card button')).filter(
      (b) => b.querySelector('svg.lucide-scale') && b.offsetParent !== null
    );
    cmp.slice(0, 2).forEach((b) => b.click());
    const add = Array.from(document.querySelectorAll('main .glass-card button')).filter(
      (b) => /Add/i.test(b.textContent || '') && b.offsetParent !== null
    );
    add.slice(0, 3).forEach((b) => b.click());
  });
  await page.waitForTimeout(300);

  // ── STEP 04: /finder — Section B Alternatives (NCoE, DTET, SLIATE, MOH) ──
  await capturePageStep(page, 'path-04-inside.png', {
    frameHeight: 590,
    anchorFn: () => {
      const secB = Array.from(document.querySelectorAll('main h3')).find((h) =>
        /Alternative|Section B/i.test(h.textContent || '')
      );
      if (secB) {
        const y = window.scrollY + secB.getBoundingClientRect().top - 26;
        window.scrollTo({ top: Math.max(0, y), behavior: 'instant' });
      }
    },
    pinsFn: makePinsEvaluator(`() => {
      const secBHeading = Array.from(document.querySelectorAll('main h3')).find((h) =>
        /Alternative|Section B/i.test(h.textContent || '')
      );
      const secB = secBHeading?.closest('section');
      const ncoe = Array.from(secB?.querySelectorAll('section, div.glass-panel') || []).find((el) =>
        /Vidyapeeta|NCoE/i.test(el.textContent || '')
      );
      const dtet = Array.from(secB?.querySelectorAll('section, div.glass-panel') || []).find((el) =>
        /DTET|Technical College/i.test(el.textContent || '')
      );
      const firstCard = secB?.querySelector('.glass-card');
      return [
        { num: 1, el: ncoe },
        { num: 2, el: dtet },
        { num: 3, el: firstCard },
      ].filter((x) => x.el);
    }`),
  });

  // ── STEP 09: /finder — Compare Tab (with 2 live degrees!) ─────────────────
  const compareTab = page.locator('nav button:has-text("Compare")').first();
  await compareTab.click({ force: true });
  await page.waitForTimeout(450);

  await capturePageStep(page, 'path-09-backups.png', {
    keepBottomNav: true,
    frameHeight: 600,
    anchorFn: () => {
      const first = document.querySelector('main .glass-card');
      if (first) {
        const y = window.scrollY + first.getBoundingClientRect().top - 26;
        window.scrollTo({ top: Math.max(0, y), behavior: 'instant' });
      }
    },
    pinsFn: makePinsEvaluator(`() => {
      const cards = Array.from(document.querySelectorAll('main .glass-card'));
      const addBtn = cards[0]?.querySelector('button:last-of-type');
      return [
        { num: 1, el: cards[0] },
        { num: 2, el: cards[1] },
        { num: 3, el: addBtn },
      ].filter((x) => x.el);
    }`),
  });

  // ── STEP 10: /finder — Uni-Code Preference Table (with 3 live degrees!) ───
  const builderTab = page.locator('nav button:has-text("Uni-Code")').first();
  await builderTab.click({ force: true });
  await page.waitForTimeout(450);

  await capturePageStep(page, 'path-10-blog.png', {
    keepBottomNav: true,
    frameHeight: 600,
    anchorFn: () => {
      const toolbar = Array.from(document.querySelectorAll('main button')).find((b) =>
        /Print|Export|CSV/i.test(b.textContent || '')
      );
      if (toolbar) {
        const y = window.scrollY + toolbar.getBoundingClientRect().top - 28;
        window.scrollTo({ top: Math.max(0, y), behavior: 'instant' });
      }
    },
    pinsFn: makePinsEvaluator(`() => {
      const printBtn = Array.from(document.querySelectorAll('main button')).find((b) =>
        /Print|A4/i.test(b.textContent || '')
      );
      const firstCard = document.querySelector('main .glass-card');
      const arrows = firstCard?.querySelector('button[aria-label*="Move"]')?.parentElement;
      return [
        { num: 1, el: printBtn },
        { num: 2, el: firstCard },
        { num: 3, el: arrows },
      ].filter((x) => x.el);
    }`),
  });

  // ── STEP 05: Global Search Modal (⌘K) ─────────────────────────────────────
  await page.goto(`${BASE_URL}/finder`, { waitUntil: 'networkidle' });
  await injectBaseClean(page);
  await page.evaluate(() => window.dispatchEvent(new CustomEvent('open-command-search')));
  await page.waitForSelector('[role="dialog"]', { state: 'visible', timeout: 8000 });
  const modalInput = page.locator('[role="dialog"] input').first();
  await modalInput.fill('Colombo');
  await page.waitForTimeout(300);

  await capturePageStep(page, 'path-05-degrees.png', {
    keepStickyHeader: true,
    frameHeight: 590,
    pinsFn: makePinsEvaluator(`() => {
      const dlg = document.querySelector('[role="dialog"]');
      const inp = dlg?.querySelector('input');
      const items = Array.from(dlg?.querySelectorAll('button[role="option"], [data-search-item], ul button, div.overflow-y-auto button') || []);
      return [
        { num: 1, el: inp },
        { num: 2, el: items[0] },
        { num: 3, el: items[2] || items[1] },
      ].filter((x) => x.el);
    }`),
  });
  await page.keyboard.press('Escape');

  // ── STEP 06: /degrees/001 — Full Degree Page (Seat Split + Study/Reality) ─
  await page.goto(`${BASE_URL}/degrees/001`, { waitUntil: 'networkidle' });
  await injectBaseClean(page);

  await capturePageStep(page, 'path-06-universities.png', {
    frameHeight: 610,
    anchorFn: () => {
      const saveBar = document.querySelector('main > div');
      if (saveBar) {
        const y = window.scrollY + saveBar.getBoundingClientRect().top - 16;
        window.scrollTo({ top: Math.max(0, y), behavior: 'instant' });
      }
    },
    pinsFn: makePinsEvaluator(`() => {
      const topBar = document.querySelector('main > div');
      const splitBox = Array.from(document.querySelectorAll('main section')).find((s) =>
        /Seat Split|40% All-Island/i.test(s.textContent || '')
      );
      const studyCard = Array.from(document.querySelectorAll('main h2')).find((h) =>
        /What You Will Study/i.test(h.textContent || '')
      )?.closest('div.glass-panel');
      return [
        { num: 1, el: topBar },
        { num: 2, el: splitBox },
        { num: 3, el: studyCard },
      ].filter((x) => x.el);
    }`),
  });

  // ── STEP 07: /degrees/008 — Interactive 25-District Sri Lanka Map ─────────
  await page.goto(`${BASE_URL}/degrees/008`, { waitUntil: 'networkidle' });
  await injectBaseClean(page);

  await capturePageStep(page, 'path-07-compare.png', {
    frameHeight: 620,
    anchorFn: () => {
      const mapSec = Array.from(document.querySelectorAll('main h2')).find((h) =>
        /25-District/i.test(h.textContent || '')
      )?.closest('section');
      if (mapSec) {
        const y = window.scrollY + mapSec.getBoundingClientRect().top - 20;
        window.scrollTo({ top: Math.max(0, y), behavior: 'instant' });
      }
    },
    pinsFn: makePinsEvaluator(`() => {
      const mapSec = Array.from(document.querySelectorAll('main h2')).find((h) =>
        /25-District/i.test(h.textContent || '')
      )?.closest('section');
      const selector = mapSec?.querySelector('button[aria-label*="district"]');
      const legend = Array.from(mapSec?.querySelectorAll('div') || []).find((d) =>
        d.textContent?.includes('16 EDD') && d.textContent?.includes('Non-EDD')
      );
      const svg = mapSec?.querySelector('svg[role="img"]');
      return [
        { num: 1, el: selector },
        { num: 2, el: legend },
        { num: 3, el: svg },
      ].filter((x) => x.el);
    }`),
  });

  // ── STEP 08: /universities/university-of-kelaniya — Header, Links & Courses
  await page.goto(`${BASE_URL}/universities/university-of-kelaniya`, {
    waitUntil: 'networkidle',
  });
  await injectBaseClean(page);

  await capturePageStep(page, 'path-08-unicodes.png', {
    frameHeight: 600,
    anchorFn: () => {
      const hdr = document.querySelector('main header');
      if (hdr) {
        const y = window.scrollY + hdr.getBoundingClientRect().top - 24;
        window.scrollTo({ top: Math.max(0, y), behavior: 'instant' });
      }
    },
    pinsFn: makePinsEvaluator(`() => {
      const hdr = document.querySelector('main header');
      const topRow = hdr?.firstElementChild;
      const linksRow = hdr?.querySelector('a[href^="http"]')?.parentElement;
      const firstDeg = document.querySelector('main section a.glass-card');
      return [
        { num: 1, el: topRow },
        { num: 2, el: linksRow },
        { num: 3, el: firstDeg },
      ].filter((x) => x.el);
    }`),
  });

  // ── STEP 11: Saved Shortlist Drawer Open ──────────────────────────────────
  await page.goto(`${BASE_URL}/degrees`, { waitUntil: 'networkidle' });
  await injectBaseClean(page);
  await page.evaluate(() => window.dispatchEvent(new CustomEvent('open-saved-drawer')));
  await page.waitForSelector('[role="dialog"]', { state: 'visible', timeout: 8000 });
  await page.waitForTimeout(300);

  await capturePageStep(page, 'path-11-saved.png', {
    keepStickyHeader: true,
    frameHeight: 600,
    pinsFn: makePinsEvaluator(`() => {
      const dlg = document.querySelector('[role="dialog"]');
      const tabs = dlg?.querySelector('.grid-cols-3');
      const items = Array.from(dlg?.querySelectorAll('a[href^="/degrees/"]') || []).map((a) => a.closest('div.rounded-2xl') || a);
      return [
        { num: 1, el: tabs },
        { num: 2, el: items[0] },
        { num: 3, el: items[1] },
      ].filter((x) => x.el);
    }`),
  });

  // ── STEP 12: /ugc-handbook — Interactive Application Readiness Checklist ──
  await page.goto(`${BASE_URL}/ugc-handbook`, { waitUntil: 'networkidle' });
  await injectBaseClean(page);

  await capturePageStep(page, 'path-12-checklist.png', {
    frameHeight: 610,
    anchorFn: () => {
      const chk = Array.from(document.querySelectorAll('main h2')).find((h) =>
        /Readiness Checklist/i.test(h.textContent || '')
      )?.closest('section');
      if (chk) {
        const y = window.scrollY + chk.getBoundingClientRect().top - 26;
        window.scrollTo({ top: Math.max(0, y), behavior: 'instant' });
      }
    },
    pinsFn: makePinsEvaluator(`() => {
      const chk = Array.from(document.querySelectorAll('main h2')).find((h) =>
        /Readiness Checklist/i.test(h.textContent || '')
      )?.closest('section');
      const headerRow = chk?.firstElementChild;
      const items = Array.from(chk?.querySelectorAll('ul li') || []);
      return [
        { num: 1, el: headerRow },
        { num: 2, el: items[0] },
        { num: 3, el: items[1] },
      ].filter((x) => x.el);
    }`),
  });

  await browser.close();
  console.log('\n✅ All 12 red-pin annotated phone screenshots saved to public/howto/');
}

run().catch((err) => {
  console.error('Guide capture failed:', err);
  process.exit(1);
});
