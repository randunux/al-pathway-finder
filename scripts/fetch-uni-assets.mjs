import fs from 'node:fs';
import path from 'node:path';

const LOGOS_DIR = path.resolve('public/universities/logos');
const PHOTOS_DIR = path.resolve('public/universities/photos');
fs.mkdirSync(LOGOS_DIR, { recursive: true });
fs.mkdirSync(PHOTOS_DIR, { recursive: true });

const USER_AGENT = 'ALPathwayFinder/1.0 (https://zcore.randunu.com; contact@randunu.com)';

const UNIVERSITIES = [
  { slug: 'university-of-colombo', wiki: 'University_of_Colombo', website: 'https://cmb.ac.lk', query: 'University of Colombo' },
  { slug: 'university-of-peradeniya', wiki: 'University_of_Peradeniya', website: 'https://www.pdn.ac.lk', query: 'University of Peradeniya' },
  { slug: 'university-of-sri-jayewardenepura', wiki: 'University_of_Sri_Jayewardenepura', website: 'https://www.sjp.ac.lk', query: 'University of Sri Jayewardenepura' },
  { slug: 'university-of-kelaniya', wiki: 'University_of_Kelaniya', website: 'https://www.kln.ac.lk', query: 'University of Kelaniya' },
  { slug: 'university-of-moratuwa', wiki: 'University_of_Moratuwa', website: 'https://uom.lk', query: 'University of Moratuwa' },
  { slug: 'university-of-jaffna', wiki: 'University_of_Jaffna', website: 'https://www.jfn.ac.lk', query: 'University of Jaffna' },
  { slug: 'university-of-ruhuna', wiki: 'University_of_Ruhuna', website: 'https://www.ruh.ac.lk', query: 'University of Ruhuna' },
  { slug: 'eastern-university-sri-lanka', wiki: 'Eastern_University,_Sri_Lanka', website: 'https://www.esn.ac.lk', query: 'Eastern University Sri Lanka' },
  { slug: 'south-eastern-university-of-sri-lanka', wiki: 'South_Eastern_University_of_Sri_Lanka', website: 'https://www.seu.ac.lk', query: 'South Eastern University of Sri Lanka' },
  { slug: 'rajarata-university-of-sri-lanka', wiki: 'Rajarata_University_of_Sri_Lanka', website: 'https://www.rjt.ac.lk', query: 'Rajarata University of Sri Lanka' },
  { slug: 'sabaragamuwa-university-of-sri-lanka', wiki: 'Sabaragamuwa_University_of_Sri_Lanka', website: 'https://www.sab.ac.lk', query: 'Sabaragamuwa University of Sri Lanka' },
  { slug: 'wayamba-university-of-sri-lanka', wiki: 'Wayamba_University_of_Sri_Lanka', website: 'https://www.wyb.ac.lk', query: 'Wayamba University of Sri Lanka' },
  { slug: 'uva-wellassa-university-of-sri-lanka', wiki: 'Uva_Wellassa_University', website: 'https://www.uwu.ac.lk', query: 'Uva Wellassa University' },
  { slug: 'university-of-the-visual-and-performing-arts', wiki: 'University_of_the_Visual_and_Performing_Arts', website: 'https://vpa.ac.lk', query: 'University of the Visual and Performing Arts Colombo' },
  { slug: 'gampaha-wickramarachchi-university-of-indigenous-medicine-sri-lanka', wiki: 'Gampaha_Wickramarachchi_University_of_Indigenous_Medicine', website: 'https://gwu.ac.lk', query: 'Gampaha Wickramarachchi University' },
  { slug: 'university-of-vavuniya-sri-lanka', wiki: 'University_of_Vavuniya', website: 'https://vau.ac.lk', query: 'University of Vavuniya' },
  { slug: 'university-of-colombo-school-of-computing', wiki: 'University_of_Colombo_School_of_Computing', website: 'https://ucsc.cmb.ac.lk', query: 'University of Colombo School of Computing' },
  { slug: 'sripalee-campus-university-of-colombo', wiki: 'Sri_Palee_Campus', website: 'https://spc.cmb.ac.lk', query: 'Sri Palee Campus Horana' },
  { slug: 'trincomalee-campus-eastern-university-sri-lanka', wiki: 'Trincomalee_Campus,_Eastern_University', website: 'https://tc.esn.ac.lk', query: 'Trincomalee Campus Eastern University' },
  { slug: 'swamy-vipulananda-institute-of-aesthetic-studies-eastern-university-sri-lanka', wiki: 'Swami_Vipulananda_Institute_of_Aesthetic_Studies', website: 'https://svias.esn.ac.lk', query: 'Swami Vipulananda Institute of Aesthetic Studies' },
];

const IGNORE_FILE_RE = /(commons-logo|wiki|flag_of|location_map|increase|decrease|steady|padlock|ambox|edit-clear|question_book|symbol|icon|oojs|crystal_clear|nuvola|gnome|map_of|sri_lanka_adm|locator|stub|portal|red_pog|blue_pog|speaker|graduation_hat)/i;
const LOGO_RE = /(logo|crest|seal|emblem|coat_of_arms|arms|badge|insignia)/i;

async function fetchJson(url) {
  const res = await fetch(url, {
    headers: { 'User-Agent': USER_AGENT, Accept: 'application/json' },
    signal: AbortSignal.timeout(12000),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  return res.json();
}

async function downloadBinary(url, destPath) {
  const res = await fetch(url, {
    headers: { 'User-Agent': USER_AGENT },
    signal: AbortSignal.timeout(15000),
  });
  if (!res.ok) return false;
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 1500) return false;
  fs.writeFileSync(destPath, buf);
  return true;
}

async function getImageInfo(apiBase, fileTitles, thumbWidth) {
  if (!fileTitles.length) return [];
  const url = `${apiBase}?action=query&titles=${encodeURIComponent(fileTitles.slice(0, 25).join('|'))}&prop=imageinfo&iiprop=url|size|mime&iiurlwidth=${thumbWidth}&format=json`;
  const data = await fetchJson(url);
  const pages = Object.values(data?.query?.pages ?? {});
  return pages
    .map((p) => {
      const info = p.imageinfo?.[0];
      if (!info) return null;
      return {
        title: p.title,
        url: info.thumburl || info.url,
        origUrl: info.url,
        width: info.width || 0,
        height: info.height || 0,
        mime: info.mime || '',
      };
    })
    .filter(Boolean);
}

async function searchCommonsPhotos(query) {
  const url = `https://commons.wikimedia.org/w/api.php?action=query&list=search&srnamespace=6&srlimit=10&srsearch=${encodeURIComponent(query)}&format=json`;
  const data = await fetchJson(url);
  const titles = (data?.query?.search ?? [])
    .map((s) => s.title)
    .filter((t) => /\.(jpe?g)$/i.test(t) && !IGNORE_FILE_RE.test(t) && !LOGO_RE.test(t));
  if (!titles.length) return null;
  const infos = await getImageInfo('https://commons.wikimedia.org/w/api.php', titles, 1200);
  const landscape = infos.find((i) => i.width >= 600 && i.width >= i.height);
  return landscape || infos[0] || null;
}

async function scrapeSocials(website) {
  try {
    const res = await fetch(website, {
      headers: { 'User-Agent': 'Mozilla/5.0 (compatible; ALPathwayFinder/1.0)' },
      signal: AbortSignal.timeout(8000),
      redirect: 'follow',
    });
    if (!res.ok) return {};
    const html = await res.text();
    const socials = {};
    const patterns = {
      facebook: /https?:\/\/(?:www\.)?(?:facebook|fb)\.com\/[A-Za-z0-9._\-/%]+/gi,
      youtube: /https?:\/\/(?:www\.)?youtube\.com\/(?:@|channel\/|c\/|user\/)[A-Za-z0-9._\-/%]+/gi,
      linkedin: /https?:\/\/(?:www\.)?linkedin\.com\/(?:school|company|in)\/[A-Za-z0-9._\-/%]+/gi,
      instagram: /https?:\/\/(?:www\.)?instagram\.com\/[A-Za-z0-9._\-]+/gi,
      x: /https?:\/\/(?:www\.)?(?:twitter|x)\.com\/[A-Za-z0-9_]+/gi,
    };
    const skip = /(sharer|share\.php|intent\/|watch\?v=|plugins\/|facebook\.com\/tr|wix|wordpress|elementor|theme)/i;
    for (const [key, re] of Object.entries(patterns)) {
      const matches = html.match(re) || [];
      const clean = matches
        .map((m) => m.replace(/["'<>),;]+$/, ''))
        .find((m) => !skip.test(m) && m.length > 22);
      if (clean) socials[key] = clean;
    }
    return socials;
  } catch {
    return {};
  }
}

async function processUniversity(u) {
  const logoPath = path.join(LOGOS_DIR, `${u.slug}.png`);
  const photoPath = path.join(PHOTOS_DIR, `${u.slug}.jpg`);

  let logoOk = fs.existsSync(logoPath) && fs.statSync(logoPath).size > 1500;
  let photoOk = fs.existsSync(photoPath) && fs.statSync(photoPath).size > 1500;

  try {
    const pageUrl = `https://en.wikipedia.org/w/api.php?action=query&titles=${encodeURIComponent(u.wiki)}&prop=images|pageimages&imlimit=50&pithumbsize=1200&redirects=1&format=json`;
    const data = await fetchJson(pageUrl);
    const page = Object.values(data?.query?.pages ?? {})[0];
    const allImages = (page?.images ?? [])
      .map((i) => i.title)
      .filter((t) => !IGNORE_FILE_RE.test(t));

    // 1. Logo
    if (!logoOk) {
      const logoCandidates = allImages.filter((t) => LOGO_RE.test(t));
      if (logoCandidates.length > 0) {
        const infos = await getImageInfo('https://en.wikipedia.org/w/api.php', logoCandidates, 400);
        const bestLogo = infos.find((i) => /png|svg/i.test(i.mime)) || infos[0];
        if (bestLogo) {
          logoOk = await downloadBinary(bestLogo.url, logoPath);
        }
      }
    }

    // 2. Campus Photo
    if (!photoOk) {
      const photoCandidates = allImages.filter(
        (t) => /\.(jpe?g)$/i.test(t) && !LOGO_RE.test(t)
      );
      let bestPhoto = null;
      if (photoCandidates.length > 0) {
        const infos = await getImageInfo('https://en.wikipedia.org/w/api.php', photoCandidates, 1200);
        bestPhoto =
          infos.find((i) => i.width >= 600 && i.width > i.height) ||
          infos.find((i) => i.width >= 500) ||
          infos[0];
      }
      if (!bestPhoto && page?.thumbnail?.source && !LOGO_RE.test(page.thumbnail.source) && /\.jpe?g/i.test(page.thumbnail.source)) {
        bestPhoto = { url: page.thumbnail.source };
      }
      if (!bestPhoto) {
        bestPhoto = await searchCommonsPhotos(u.query);
      }
      if (bestPhoto) {
        photoOk = await downloadBinary(bestPhoto.url, photoPath);
      }
    }
  } catch (err) {
    console.warn(`  [warn] ${u.slug}: ${err.message}`);
  }

  const socials = await scrapeSocials(u.website);
  return { slug: u.slug, logoOk, photoOk, socials };
}

(async () => {
  console.log(`Fetching logos, campus photos & verifying socials for ${UNIVERSITIES.length} universities...\n`);
  const results = [];
  for (const u of UNIVERSITIES) {
    const r = await processUniversity(u);
    results.push(r);
    const status = `logo:${r.logoOk ? 'OK' : 'MISS'}  photo:${r.photoOk ? 'OK' : 'MISS'}  socials:${Object.keys(r.socials).join(',') || '-'}`;
    console.log(`- ${r.slug.padEnd(74)} ${status}`);
  }

  const logosOk = results.filter((r) => r.logoOk).length;
  const photosOk = results.filter((r) => r.photoOk).length;
  console.log(`\nSummary: ${logosOk}/${UNIVERSITIES.length} logos downloaded, ${photosOk}/${UNIVERSITIES.length} photos downloaded.`);
  console.log('\nVerified socials JSON:');
  const socialsMap = {};
  for (const r of results) {
    if (Object.keys(r.socials).length > 0) socialsMap[r.slug] = r.socials;
  }
  console.log(JSON.stringify(socialsMap, null, 2));
})();
