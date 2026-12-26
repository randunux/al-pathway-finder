import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';
import QRCode from 'qrcode';

const BASE_URL = process.env.GUIDE_URL || 'http://localhost:3000';
const PUBLIC_IMG_DIR = path.resolve('public/howto');
const CLIENT_OUT_DIR = path.resolve('client-assets');
const PDF_OUTPUT = path.join(CLIENT_OUT_DIR, 'AL-Pathway-Finder-Client-Guide.pdf');

fs.mkdirSync(PUBLIC_IMG_DIR, { recursive: true });
fs.mkdirSync(CLIENT_OUT_DIR, { recursive: true });

const STEPS_META = [
  {
    num: '01',
    file: 'path-01-input.png',
    title: 'Pick Language, Stream, District, Z-Score & 3 Subjects',
    points: [
      'Tap EN / සිං / தமி at the top right to switch the whole app into your language.',
      'Select your A/L Stream, exam District, and type your exact Z-Score (e.g., 1.6500).',
      'Pick your exact 3 A/L subjects & grades—mixed subjects auto-switch to "Common".',
    ],
    rule: 'UGC Baseline: 3 "S" passes in one sitting + at least 30% in the Common General Test.',
  },
  {
    num: '02',
    file: 'path-02-options.png',
    title: 'Set O/L Grades, Check Sports Rule & Tap Search',
    points: [
      'Toggle O/L Grades ON and tap A / B / C / S / W for English, Maths & Science.',
      'Leave Sports Special Quota OFF unless you hold National/International colors (Sec 6.2).',
      'Tap the purple "Find My Best Pathways" button to scan all 255 UGC Uni-Codes.',
    ],
    rule: 'Over 50 UGC courses (Law, Nursing, IT, MIT, Management) require specific O/L passes.',
  },
  {
    num: '03',
    file: 'path-03-results.png',
    title: 'Read Matched Degrees & 4-Year District Cutoffs',
    points: [
      'Check Safe (above 2025 cutoff) vs. Stretch (within 0.15—still worth applying!) & Cleared X/4 yrs.',
      'Inspect all 4 years of your district’s official UGC cutoffs (2025, 2024, 2023, 2022).',
      'Tap the Scale icon to Compare (up to 3) or "+ Add to Uni-Code Table" to save.',
    ],
    rule: 'Never trust 1 year alone—"Cleared 4/4 yrs" is a rock-solid safety backup.',
  },
  {
    num: '04',
    file: 'path-04-inside.png',
    title: 'Open "Inside the Degree" for Seats, Medium & Hurdles',
    points: [
      'Tap "Inside the Degree" on any card to expand duration, intake seats & medium.',
      'Check special flags like O/L certificate copies, Nursing 4\'10" height, or Aptitude Tests.',
      'Tap "Read Career Brief & Job Roles →" to jump straight to that degree’s full guide.',
    ],
    rule: 'For 24 Aptitude Test courses, you must apply SEPARATELY to each university when gazettes open.',
  },
  {
    num: '05',
    file: 'path-05-degrees.png',
    title: 'Master the Degree Guide (Direct vs. Year-2 GPA Entry)',
    points: [
      'Check if the course is Direct Entry (field locked Day 1) or Broad Entry (Year-1 GPA competition).',
      'Switch between Overview, What You’ll Learn (Year 1–4 subjects), and Study Style.',
      'Review professional accreditation (SLMC, IESL, IQSSL, CA/CIMA) and honest Reality Checks.',
    ],
    rule: 'In Engineering (008) & Science (006/013), your Year-1 university GPA decides Year-2 specialization!',
  },
  {
    num: '06',
    file: 'path-06-universities.png',
    title: 'Inspect State Universities & True Faculty Cities',
    points: [
      'Open Explore → Universities and filter campuses by Province or search by city.',
      'Check the actual city of your faculty and campus strengths on each university card.',
      'Tap any university to view every UGC degree it offers and add/compare directly.',
    ],
    rule: 'Verify faculty cities: e.g., Jaffna Engineering is in Kilinochchi; Ruhuna Engineering is in Galle.',
  },
  {
    num: '07',
    file: 'path-07-compare.png',
    title: 'Compare Up to 3 Compatible Degrees Side-by-Side',
    points: [
      'Review Option A vs. Option B cards in the Compare tab.',
      'Check Auto-Winner badges (Safest Entry, Fastest, High Demand) and 4-year cutoff odds.',
      'Tap "+ Add to Uni-Code Table" on your winning choice.',
    ],
    rule: 'Smart Stream Lock prevents invalid A/L pairs; O/L students can toggle Cross-Stream Mode ON.',
  },
  {
    num: '08',
    file: 'path-08-unicodes.png',
    title: 'Order Your Final Uni-Code List (#1–#125) & Export',
    points: [
      'Verify each exact Uni-Code (e.g., 008F) and priority rank (#1, #2, #3... up to 125).',
      'Use ↑ / ↓ arrows to put Dream/Stretch courses ON TOP and Safe 4/4 backups AT THE BOTTOM.',
      'Share via WhatsApp or click Export CSV / Print PDF to copy cleanly into ugc.ac.lk.',
    ],
    rule: 'UGC stops at the FIRST cutoff you clear! Register online (Rs. 50) for your 1st offer to get "Boat" upgrades.',
  },
  {
    num: '09',
    file: 'path-09-backups.png',
    title: 'Check Section B Free Diplomas, Loans & 2nd-Shy Rules',
    points: [
      'Scroll below UGC matches to explore Free + Stipend (NTS Nursing), Free NVQ 6 (SLIATE/NDT) & 0% Govt Loans.',
      'Compare tuition (Rs. 0), monthly allowances (~Rs. 30,000+), and service bonds.',
      'Read the amber 2nd-Shy Warning before registering full-time if you plan to re-sit A/L.',
    ],
    rule: 'UGC Sec 1.7: Full-time registration at State Uni / NCoE / UNIVOTEC / SLIATE (>60d) blocks future 2nd/3rd shy UGC!',
  },
];

/**
 * Scrolls the exact anchor DOM element to `topOffset` from the top of the 390×540
 * mobile page frame, places numbered red ① ② ③ callout pins + rings on target
 * elements inside that page view, and captures a full-context 390×540 page screenshot.
 */
async function capturePageStep(page, filename, options) {
  const {
    keepStickyHeader = false,
    keepBottomNav = false,
    anchorFn,
    pinsFn,
    frameHeight = 540,
  } = options;

  // Hide sticky header on scrolled views so it never covers cards at the top of the shot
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
        ${showHeader ? '' : 'header.sticky { position: relative !important; }'}
        ${showNav ? '' : 'nav.fixed { display: none !important; }'}
      `;
    },
    { showHeader: keepStickyHeader, showNav: keepBottomNav }
  );

  // Scroll exact target anchor cleanly into position
  await page.evaluate(anchorFn);
  await page.waitForTimeout(260);

  // Inject crisp ① ② ③ pins + red highlight outlines on the actual page
  await page.evaluate(pinsFn, frameHeight);
  await page.waitForTimeout(140);

  await page.screenshot({
    path: path.join(PUBLIC_IMG_DIR, filename),
    clip: { x: 0, y: 0, width: 390, height: frameHeight },
  });

  await page.evaluate(() => {
    document.getElementById('guide-annotator-layer')?.remove();
    document.getElementById('guide-step-style')?.remove();
  });

  console.log(`✓ Captured ${filename}`);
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
      const bTop = Math.max(6, Math.min(frameHeight - 32, top - 11));
      const bLeft = item.badgeRight
        ? Math.min(window.innerWidth - 32, left + width - 16)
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
        'font-size:13px',
        'font-weight:800',
        'display:flex',
        'align-items:center',
        'justify-content:center',
        'border:2px solid #FFFFFF',
        'box-shadow:0 4px 10px rgba(225,29,72,0.45)',
      ].join(';');
      layer.appendChild(badge);
    });
  `
  );
}

async function captureMobileScreenshots() {
  console.log(`Launching headless mobile browser against ${BASE_URL}...`);
  const browser = await chromium.launch();
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
  });

  const page = await context.newPage();

  await page.addInitScript(() => {
    window.localStorage.setItem('al_pathway_howto_banner_dismissed_v1', '1');
  });

  await page.goto(BASE_URL, { waitUntil: 'networkidle' });

  // Permanently hide Next.js DevTools "N" badge
  await page.addStyleTag({
    content: `
      nextjs-portal,
      [data-nextjs-toast],
      [data-nextjs-dialog-overlay],
      #__next-build-watcher {
        display: none !important;
        visibility: hidden !important;
        opacity: 0 !important;
      }
    `,
  });
  await page.waitForTimeout(350);

  // Fill realistic Z-Score 1.6500
  await page.locator('input[inputmode="decimal"]').first().fill('1.6500');
  await page.waitForTimeout(150);

  // =========================================================================
  // STEP 01: Full Top Page — Language Switcher + Stream/District/Z + Subjects
  // =========================================================================
  await capturePageStep(page, 'path-01-input.png', {
    keepStickyHeader: true,
    frameHeight: 710,
    anchorFn: () => window.scrollTo({ top: 0, behavior: 'instant' }),
    pinsFn: makePinsEvaluator(`() => {
      const langBox = document.querySelector('header .shadow-inner');
      const zInput = document.querySelector('input[inputmode="decimal"]');
      const row1 = zInput?.closest('.grid');
      const s1 = document.querySelector('button[aria-label="Subject 1"]');
      const subjGrid = s1?.closest('.grid');
      return [
        { num: 1, el: langBox },
        { num: 2, el: row1 },
        { num: 3, el: subjGrid },
      ];
    }`),
  });

  // =========================================================================
  // STEP 02: Turn ON O/L Pills & Capture O/L + Sports Rule + Search Button
  // =========================================================================
  const switches = page.locator('form button[role="switch"]');
  if ((await switches.count()) >= 1) {
    await switches.nth(0).click(); // Expand O/L 1-tap A B C S W pills!
    await page.waitForTimeout(200);
  }

  await capturePageStep(page, 'path-02-options.png', {
    frameHeight: 650,
    anchorFn: () => {
      const switchesList = document.querySelectorAll('form button[role="switch"]');
      const olCard = switchesList[0]?.closest('.rounded-2xl');
      if (olCard) {
        const y = window.scrollY + olCard.getBoundingClientRect().top - 14;
        window.scrollTo({ top: Math.max(0, y), behavior: 'instant' });
      }
    },
    pinsFn: makePinsEvaluator(`() => {
      const switchesList = document.querySelectorAll('form button[role="switch"]');
      const olCard = switchesList[0]?.closest('.rounded-2xl');
      const sportsCard = switchesList[1]?.closest('.rounded-2xl');
      const submitBtn = document.querySelector('form button[type="submit"]');
      return [
        { num: 1, el: olCard },
        { num: 2, el: sportsCard },
        { num: 3, el: submitBtn },
      ];
    }`),
  });

  // =========================================================================
  // STEP 03: Submit & Scroll Directly to First Matched Course Card
  // =========================================================================
  await page.locator('form button[type="submit"]:visible').click();
  await page.waitForSelector('main .glass-card', { state: 'visible', timeout: 10000 });
  await page.waitForTimeout(350);

  await capturePageStep(page, 'path-03-results.png', {
    frameHeight: 500,
    anchorFn: () => {
      const card = document.querySelector('main .glass-card');
      if (card) {
        const y = window.scrollY + card.getBoundingClientRect().top - 22;
        window.scrollTo({ top: Math.max(0, y), behavior: 'instant' });
      }
    },
    pinsFn: makePinsEvaluator(`() => {
      const card = document.querySelector('main .glass-card');
      const statusBadge = card?.querySelector('div > div > span:last-child');
      const cutoffs = card?.querySelector('.grid-cols-4');
      const actions = card?.lastElementChild?.lastElementChild;
      return [
        { num: 1, el: statusBadge },
        { num: 2, el: cutoffs },
        { num: 3, el: actions },
      ];
    }`),
  });

  // =========================================================================
  // STEP 04: Expand "Inside the Degree" on First Card & Capture Full Details
  // =========================================================================
  const insideBtn = page.locator('main .glass-card button:has-text("Inside the Degree")').first();
  if ((await insideBtn.count()) > 0) {
    await insideBtn.click();
    await page.waitForTimeout(250);
  }

  await capturePageStep(page, 'path-04-inside.png', {
    frameHeight: 520,
    anchorFn: () => {
      const btn = Array.from(document.querySelectorAll('main .glass-card button')).find((b) =>
        b.textContent?.includes('Inside the Degree')
      );
      if (btn) {
        const y = window.scrollY + btn.getBoundingClientRect().top - 48;
        window.scrollTo({ top: Math.max(0, y), behavior: 'instant' });
      }
    },
    pinsFn: makePinsEvaluator(`() => {
      const btn = Array.from(document.querySelectorAll('main .glass-card button')).find((b) =>
        b.textContent?.includes('Inside the Degree')
      );
      const detailsBox = btn?.nextElementSibling;
      const statsGrid = detailsBox?.querySelector('.grid-cols-3');
      const careerBtn = Array.from(detailsBox?.querySelectorAll('button') || []).find((b) =>
        b.textContent?.includes('Career Brief')
      );
      return [
        { num: 1, el: btn },
        { num: 2, el: statsGrid },
        { num: 3, el: careerBtn },
      ];
    }`),
  });

  // Save 2 courses to Compare & 2 courses to Uni-Code Table before leaving Finder
  const compareBtns = page.locator('main .glass-card button[title*="Compare"]:visible');
  if ((await compareBtns.count()) >= 2) {
    await compareBtns.nth(0).click();
    await compareBtns.nth(1).click();
  }
  const addBtns = page.locator('main .glass-card button:has-text("Add"):visible');
  if ((await addBtns.count()) >= 2) {
    await addBtns.nth(0).click();
    await addBtns.nth(1).click();
  }

  // =========================================================================
  // STEP 09 (captured while still on Finder!): Section B Alternative Pathways
  // =========================================================================
  // Reveal Section B if High-Score Mode hid it behind the toggle switch
  const altSwitches = page.locator('main button[role="switch"]:visible');
  if ((await altSwitches.count()) >= 3) {
    await altSwitches.nth(2).click();
    await page.waitForTimeout(300);
  }

  await capturePageStep(page, 'path-09-backups.png', {
    frameHeight: 600,
    anchorFn: () => {
      const secBCard = Array.from(document.querySelectorAll('main .glass-card')).find((c) =>
        c.textContent?.includes('Cost & Stipend Reality')
      );
      if (secBCard) {
        const y = window.scrollY + secBCard.getBoundingClientRect().top - 18;
        window.scrollTo({ top: Math.max(0, y), behavior: 'instant' });
      }
    },
    pinsFn: makePinsEvaluator(`() => {
      const secBCard = Array.from(document.querySelectorAll('main .glass-card')).find((c) =>
        c.textContent?.includes('Cost & Stipend Reality')
      );
      const fundingPill = secBCard?.querySelector('span');
      const boxes = secBCard?.querySelectorAll('.rounded-2xl');
      const costBox = boxes?.[0];
      const warnBox = boxes?.[boxes.length - 1];
      return [
        { num: 1, el: fundingPill },
        { num: 2, el: costBox },
        { num: 3, el: warnBox },
      ];
    }`),
  });

  // =========================================================================
  // STEP 05: Explore -> Open Engineering (Code 008) Detail Page
  // =========================================================================
  await page.locator('nav button:has-text("Explore"):visible').click();
  await page.waitForTimeout(450);
  const engCard = page.locator('main button.glass-card:has-text("008"):visible').first();
  if ((await engCard.count()) > 0) {
    await engCard.click();
  } else {
    await page.locator('main button.glass-card:visible').first().click();
  }
  await page.waitForTimeout(450);

  await capturePageStep(page, 'path-05-degrees.png', {
    frameHeight: 560,
    anchorFn: () => {
      const hero = document.querySelector('main section.glass-panel');
      if (hero) {
        const y = window.scrollY + hero.getBoundingClientRect().top - 14;
        window.scrollTo({ top: Math.max(0, y), behavior: 'instant' });
      }
    },
    pinsFn: makePinsEvaluator(`() => {
      const hero = document.querySelector('main section.glass-panel');
      const badgesRow = hero?.querySelector('.flex-wrap.items-center.gap-2');
      const tabGrid = hero?.querySelector('.grid-cols-3');
      const bodyPanel = document.querySelectorAll('main .glass-panel')[1];
      const specOrRoles = bodyPanel?.querySelector('.rounded-2xl') || bodyPanel;
      return [
        { num: 1, el: badgesRow },
        { num: 2, el: tabGrid },
        { num: 3, el: specOrRoles },
      ];
    }`),
  });

  // =========================================================================
  // STEP 06: Explore -> Universities Directory (Scrolled to Campus Cards!)
  // =========================================================================
  await page.locator('main button:has-text("Universities"):visible').first().click();
  await page.waitForTimeout(500);

  await capturePageStep(page, 'path-06-universities.png', {
    frameHeight: 560,
    anchorFn: () => {
      const headerSection = document.querySelector('main section.glass-panel');
      if (headerSection) {
        const y = window.scrollY + headerSection.getBoundingClientRect().top - 14;
        window.scrollTo({ top: Math.max(0, y), behavior: 'instant' });
      }
    },
    pinsFn: makePinsEvaluator(`() => {
      const searchInput = document.querySelector('main section input[type="text"]');
      const provRow = searchInput?.parentElement?.nextElementSibling;
      const firstUniCard = document.querySelector('main button.glass-card');
      return [
        { num: 1, el: searchInput },
        { num: 2, el: provRow },
        { num: 3, el: firstUniCard },
      ];
    }`),
  });

  // =========================================================================
  // STEP 07: Compare Tab -> Scrolled Directly to Option A / B + Admission Odds!
  // =========================================================================
  await page.locator('nav button:has-text("Compare"):visible').click();
  await page.waitForTimeout(600);

  await capturePageStep(page, 'path-07-compare.png', {
    frameHeight: 560,
    anchorFn: () => {
      const mobileStack = Array.from(document.querySelectorAll('main div')).find(
        (d) => d.className.includes('md:hidden') && d.querySelectorAll('.glass-card').length >= 2
      );
      const secondOptionCard = mobileStack?.querySelectorAll('.glass-card')?.[1];
      if (secondOptionCard) {
        const y = window.scrollY + secondOptionCard.getBoundingClientRect().top - 18;
        window.scrollTo({ top: Math.max(0, y), behavior: 'instant' });
      }
    },
    pinsFn: makePinsEvaluator(`() => {
      const mobileStack = Array.from(document.querySelectorAll('main div')).find(
        (d) => d.className.includes('md:hidden') && d.querySelectorAll('.glass-card').length >= 2
      );
      const optCard = mobileStack?.querySelectorAll('.glass-card')?.[1];
      const addWinnerBtn = optCard?.lastElementChild;
      const oddsPanel = mobileStack?.querySelector('.glass-panel');
      return [
        { num: 1, el: optCard },
        { num: 2, el: addWinnerBtn },
        { num: 3, el: oddsPanel },
      ];
    }`),
  });

  // =========================================================================
  // STEP 08: Uni-Codes Tab -> Scrolled Directly to Preference Table (#1 & #2)!
  // =========================================================================
  await page.locator('nav button:has-text("Uni-Codes"):visible').click();
  await page.waitForTimeout(550);

  await capturePageStep(page, 'path-08-unicodes.png', {
    frameHeight: 560,
    anchorFn: () => {
      const waBtn = document.querySelector('main a[href*="whatsapp"]');
      const builderPanel = waBtn?.closest('.glass-panel');
      if (builderPanel) {
        const y = window.scrollY + builderPanel.getBoundingClientRect().top - 14;
        window.scrollTo({ top: Math.max(0, y), behavior: 'instant' });
      }
    },
    pinsFn: makePinsEvaluator(`() => {
      const waBtn = document.querySelector('main a[href*="whatsapp"]');
      const builderPanel = waBtn?.closest('.glass-panel');
      const exportBar = waBtn?.parentElement;
      const firstRow = builderPanel?.querySelector('.glass-card');
      const reorderBtns = firstRow?.lastElementChild;
      return [
        { num: 1, el: exportBar },
        { num: 2, el: firstRow },
        { num: 3, el: reorderBtns },
      ];
    }`),
  });

  await browser.close();
}

async function buildPrivateClientPdf() {
  console.log('Building private client PDF...');
  const qrDataUrl = await QRCode.toDataURL('https://zcore.randunu.com', {
    width: 240,
    margin: 1,
    color: { dark: '#1A172B', light: '#FFFFFF' },
  });

  const stepPagesHtml = STEPS_META.map((step) => {
    const imgPath = path.join(PUBLIC_IMG_DIR, step.file);
    const imgBase64 = fs.readFileSync(imgPath).toString('base64');
    return `
      <section class="step-page">
        <div class="step-header">
          <span class="step-badge">STEP ${step.num} OF 09</span>
          <h2>${step.title}</h2>
        </div>
        <div class="step-body">
          <div class="shot-card">
            <img src="data:image/png;base64,${imgBase64}" alt="${step.title}" />
          </div>
          <div class="step-details">
            <h3>On This Screen</h3>
            <ol>
              ${step.points
                .map((p, idx) => `<li><span class="num-dot">${idx + 1}</span><span>${p}</span></li>`)
                .join('')}
            </ol>
            <div class="rule-box">
              <strong>Official UGC Rule / Pro Tip:</strong><br/>${step.rule}
            </div>
          </div>
        </div>
        <div class="footer">A/L Pathway Finder · https://zcore.randunu.com · Complete Visual Walkthrough</div>
      </section>
    `;
  }).join('');

  const html = `<!DOCTYPE html>
  <html lang="en">
  <head>
    <meta charset="utf-8" />
    <style>
      * { box-sizing: border-box; margin: 0; padding: 0; }
      body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; color: #1A172B; background: #fff; }
      .cover {
        height: 297mm; width: 210mm; padding: 28mm 22mm;
        background: linear-gradient(145deg, #F3F0FF 0%, #FFFFFF 55%, #FDECF5 100%);
        display: flex; flex-direction: column; justify-content: space-between;
        page-break-after: always;
      }
      .pill { display: inline-block; background: #ECEAFE; color: #584ED4; font-weight: 700; font-size: 12px; padding: 6px 14px; border-radius: 999px; }
      .cover h1 { font-size: 40px; line-height: 1.15; margin-top: 18px; color: #1A172B; }
      .cover p.lead { font-size: 16px; line-height: 1.6; color: #534D6B; margin-top: 16px; max-width: 520px; }
      .stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; margin-top: 32px; }
      .stat-card { background: #fff; border: 1px solid #E5E0FA; border-radius: 18px; padding: 18px; }
      .stat-card strong { display: block; font-size: 24px; color: #584ED4; }
      .stat-card span { font-size: 12px; color: #6E6886; }
      .qr-box { display: flex; align-items: center; gap: 20px; background: #fff; border: 1px solid #E5E0FA; border-radius: 22px; padding: 20px; }
      .qr-box img { width: 110px; height: 110px; border-radius: 12px; }
      .qr-box h3 { font-size: 16px; margin-bottom: 6px; }
      .qr-box p { font-size: 12.5px; color: #534D6B; line-height: 1.5; }
      .qr-box .url { font-family: monospace; font-weight: 700; color: #584ED4; margin-top: 6px; display: block; }

      .step-page {
        height: 297mm; width: 210mm; padding: 18mm 18mm;
        display: flex; flex-direction: column; justify-content: space-between;
        page-break-after: always;
      }
      .step-page:last-child { page-break-after: auto; }
      .step-badge { display: inline-block; background: #1A172B; color: #fff; font-family: monospace; font-size: 11px; font-weight: 700; padding: 4px 10px; border-radius: 999px; }
      .step-header h2 { font-size: 22px; margin-top: 10px; }
      .step-body { display: flex; align-items: center; gap: 24px; margin-top: 16px; flex: 1; }
      .shot-card {
        width: 265px; flex-shrink: 0; border: 4px solid #1A172B; border-radius: 26px;
        overflow: hidden; background: #F5F3FF; box-shadow: 0 12px 28px rgba(26,23,43,0.12);
      }
      .shot-card img { width: 100%; display: block; }
      .step-details { flex: 1; }
      .step-details h3 { font-size: 12px; text-transform: uppercase; letter-spacing: 0.06em; color: #584ED4; margin-bottom: 12px; }
      .step-details ol { list-style: none; display: flex; flex-direction: column; gap: 12px; }
      .step-details li { display: flex; align-items: flex-start; gap: 10px; font-size: 13.5px; line-height: 1.5; color: #2D2842; }
      .num-dot {
        flex-shrink: 0; width: 23px; height: 23px; border-radius: 999px;
        background: #E11D48; color: #fff; font-size: 12px; font-weight: 800;
        display: inline-flex; align-items: center; justify-content: center; margin-top: 1px;
      }
      .rule-box {
        margin-top: 18px; background: #F5F3FF; border: 1px solid #DCD5FC;
        border-radius: 14px; padding: 13px; font-size: 12.5px; line-height: 1.5; color: #342B6A;
      }
      .footer { border-top: 1px solid #EFEBF9; padding-top: 10px; font-size: 11px; color: #7A7492; text-align: center; }
    </style>
  </head>
  <body>
    <section class="cover">
      <div>
        <span class="pill">Complete Visual Walkthrough · 9-Step Mastery Path</span>
        <h1>A/L Pathway Finder<br/>User &amp; UGC Strategy Guide</h1>
        <p class="lead">
          A trilingual Sri Lankan UGC University &amp; Career Finder built for A/L students and parents—combining 4 years of official UGC cutoffs across 255 Uni-Codes with real UGC selection rules.
        </p>
        <div class="stats">
          <div class="stat-card"><strong>255</strong><span>UGC Uni-Codes</span></div>
          <div class="stat-card"><strong>2022–2025</strong><span>Official Cutoffs</span></div>
          <div class="stat-card"><strong>EN · සිං · தமி</strong><span>Full Trilingual UI</span></div>
        </div>
      </div>

      <div class="qr-box">
        <img src="${qrDataUrl}" alt="QR Code for zcore.randunu.com" />
        <div>
          <h3>Try the Live Web App on Your Phone</h3>
          <p>Scan this QR code with your phone camera to explore the interactive Z-Score matcher, Degree Guide, Universities directory, and Comparator.</p>
          <span class="url">https://zcore.randunu.com</span>
        </div>
      </div>
    </section>

    ${stepPagesHtml}
  </body>
  </html>`;

  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.setContent(html, { waitUntil: 'networkidle' });
  await page.pdf({
    path: PDF_OUTPUT,
    format: 'A4',
    printBackground: true,
    margin: { top: '0mm', right: '0mm', bottom: '0mm', left: '0mm' },
  });
  await browser.close();
  console.log(`✓ Private client PDF saved to: ${PDF_OUTPUT}`);
}

(async () => {
  await captureMobileScreenshots();
  await buildPrivateClientPdf();
  console.log('Done! 9 full-page annotated screenshots saved to public/howto/ and PDF saved to client-assets/.');
})();
