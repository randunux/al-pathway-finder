import fs from 'node:fs';
import path from 'node:path';

const PHOTOS_DIR = path.resolve('public/universities/photos');
fs.mkdirSync(PHOTOS_DIR, { recursive: true });

const USER_AGENT = 'ALPathwayFinder/2.0 (https://zcore.randunu.com; contact@randunu.com)';

// Each university with Wikipedia page + targeted architectural/campus Commons search queries
const UNIVERSITIES = [
  {
    slug: 'university-of-colombo',
    wiki: 'University_of_Colombo',
    queries: ['College House University of Colombo', 'University of Colombo building', 'University of Colombo campus'],
  },
  {
    slug: 'university-of-peradeniya',
    wiki: 'University_of_Peradeniya',
    queries: ['Senate Building University of Peradeniya', 'University of Peradeniya campus', 'Galaha Road Peradeniya University'],
  },
  {
    slug: 'university-of-sri-jayewardenepura',
    wiki: 'University_of_Sri_Jayewardenepura',
    queries: ['University of Sri Jayewardenepura', 'Sri Jayewardenepura University building'],
  },
  {
    slug: 'university-of-kelaniya',
    wiki: 'University_of_Kelaniya',
    queries: ['University of Kelaniya', 'Kelaniya University campus'],
  },
  {
    slug: 'university-of-moratuwa',
    wiki: 'University_of_Moratuwa',
    queries: ['University of Moratuwa', 'Moratuwa University building', 'Moratuwa University campus'],
  },
  {
    slug: 'university-of-jaffna',
    wiki: 'University_of_Jaffna',
    queries: ['University of Jaffna', 'Jaffna University campus'],
  },
  {
    slug: 'university-of-ruhuna',
    wiki: 'University_of_Ruhuna',
    queries: ['University of Ruhuna', 'Ruhuna University Matara', 'Ruhuna University Geoffrey Bawa'],
  },
  {
    slug: 'eastern-university-sri-lanka',
    wiki: 'Eastern_University,_Sri_Lanka',
    queries: ['Eastern University Sri Lanka', 'Eastern University Batticaloa'],
  },
  {
    slug: 'south-eastern-university-of-sri-lanka',
    wiki: 'South_Eastern_University_of_Sri_Lanka',
    queries: ['South Eastern University of Sri Lanka', 'South Eastern University Oluvil'],
  },
  {
    slug: 'rajarata-university-of-sri-lanka',
    wiki: 'Rajarata_University_of_Sri_Lanka',
    queries: ['Rajarata University of Sri Lanka', 'Rajarata University Mihintale'],
  },
  {
    slug: 'sabaragamuwa-university-of-sri-lanka',
    wiki: 'Sabaragamuwa_University_of_Sri_Lanka',
    queries: ['Sabaragamuwa University of Sri Lanka', 'Sabaragamuwa University Belihuloya'],
  },
  {
    slug: 'wayamba-university-of-sri-lanka',
    wiki: 'Wayamba_University_of_Sri_Lanka',
    queries: ['Wayamba University of Sri Lanka', 'Wayamba University Kuliyapitiya', 'Wayamba University Makandura'],
  },
  {
    slug: 'uva-wellassa-university-of-sri-lanka',
    wiki: 'Uva_Wellassa_University',
    queries: ['Uva Wellassa University', 'Uva Wellassa University Badulla'],
  },
  {
    slug: 'university-of-the-visual-and-performing-arts',
    wiki: 'University_of_the_Visual_and_Performing_Arts',
    queries: ['University of the Visual and Performing Arts', 'Albert Crescent Colombo', 'Heywood Colombo'],
  },
  {
    slug: 'gampaha-wickramarachchi-university-of-indigenous-medicine-sri-lanka',
    wiki: 'Gampaha_Wickramarachchi_University_of_Indigenous_Medicine',
    queries: ['Gampaha Wickramarachchi', 'Wickramarachchi Ayurveda', 'Yakkala Gampaha Sri Lanka'],
  },
  {
    slug: 'university-of-vavuniya-sri-lanka',
    wiki: 'University_of_Vavuniya',
    queries: ['University of Vavuniya', 'Vavuniya Campus', 'Vavuniya Sri Lanka'],
  },
  {
    slug: 'university-of-colombo-school-of-computing',
    wiki: 'University_of_Colombo_School_of_Computing',
    queries: ['University of Colombo School of Computing', 'UCSC Colombo', 'Reid Avenue University of Colombo'],
  },
  {
    slug: 'sripalee-campus-university-of-colombo',
    wiki: 'Sri_Palee_Campus',
    queries: ['Sri Palee Campus', 'Sri Palee Horana', 'Horana Sri Lanka'],
  },
  {
    slug: 'trincomalee-campus-eastern-university-sri-lanka',
    wiki: 'Trincomalee_Campus,_Eastern_University',
    queries: ['Trincomalee Campus', 'Koneshwaram Trincomalee', 'Trincomalee Sri Lanka'],
  },
  {
    slug: 'swamy-vipulananda-institute-of-aesthetic-studies-eastern-university-sri-lanka',
    wiki: 'Swami_Vipulananda_Institute_of_Aesthetic_Studies',
    queries: ['Vipulananda Institute', 'Kallady Batticaloa', 'Batticaloa Sri Lanka'],
  },
];

const REJECT_RE =
  /(logo|crest|seal|emblem|coat_of_arms|flag|map|locator|icon|symbol|badge|insignia|portrait|chancellor|vice[-_ ]chancellor|professor|lecture|convocation|ceremony|award|medal|certificate|plaque|notice|poster|flyer|banner|brochure|newspaper|book|diagram|chart|graph|signature|grave|statue_of|bust_of|group_photo|students_at|meeting|conference|workshop|seminar|protest|strike|rally|flood|fire|accident|wikipedia|commons-logo|edit-clear|ambox|padlock|stub|screenshot)/i;

const BOOST_RE =
  /(campus|building|college_house|senate|faculty|library|entrance|gate|arch|tower|hall|auditorium|main|view|aerial|panorama|clock|garden|lake|bridge|courtyard|facade|front|exterior|landmark)/i;

async function fetchJson(url) {
  const res = await fetch(url, {
    headers: { 'User-Agent': USER_AGENT, Accept: 'application/json' },
    signal: AbortSignal.timeout(15000),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

async function getImageInfos(apiBase, titles) {
  const unique = [...new Set(titles)].slice(0, 30);
  if (!unique.length) return [];
  const url = `${apiBase}?action=query&titles=${encodeURIComponent(
    unique.join('|')
  )}&prop=imageinfo&iiprop=url|size|mime&iiurlwidth=1400&format=json`;
  const data = await fetchJson(url);
  const pages = Object.values(data?.query?.pages ?? {});
  return pages
    .map((p) => {
      const info = p.imageinfo?.[0];
      if (!info) return null;
      return {
        title: p.title,
        url: info.thumburl || info.url,
        width: info.width || 0,
        height: info.height || 0,
        mime: info.mime || '',
      };
    })
    .filter(Boolean);
}

function scoreCandidate(c, isDirectWiki) {
  if (!/jpeg|jpg/i.test(c.mime) && !/\.jpe?g$/i.test(c.title)) return -999;
  if (REJECT_RE.test(c.title)) return -999;
  if (c.width < 700 || c.height < 420) return -999;
  const ratio = c.width / c.height;
  if (ratio < 1.15 || ratio > 2.45) return -500; // reject vertical portraits & ultra-skinny banners

  let score = 0;
  // Resolution score
  if (c.width >= 2000) score += 40;
  else if (c.width >= 1200) score += 30;
  else if (c.width >= 900) score += 18;
  else score += 8;

  // Ideal 16:10 – 16:9 landscape aspect ratio
  if (ratio >= 1.3 && ratio <= 1.85) score += 25;
  else score += 10;

  if (isDirectWiki) score += 20;
  if (BOOST_RE.test(c.title)) score += 30;

  return score;
}

async function findBestPhoto(u) {
  const scored = [];
  const seen = new Set();

  // 1. Direct Wikipedia page images
  try {
    const pageUrl = `https://en.wikipedia.org/w/api.php?action=query&titles=${encodeURIComponent(
      u.wiki
    )}&prop=images&imlimit=50&redirects=1&format=json`;
    const data = await fetchJson(pageUrl);
    const page = Object.values(data?.query?.pages ?? {})[0];
    const titles = (page?.images ?? [])
      .map((i) => i.title)
      .filter((t) => /\.jpe?g$/i.test(t) && !REJECT_RE.test(t));
    const infos = await getImageInfos('https://en.wikipedia.org/w/api.php', titles);
    for (const info of infos) {
      if (seen.has(info.title)) continue;
      seen.add(info.title);
      const s = scoreCandidate(info, true);
      if (s > 0) scored.push({ ...info, score: s });
    }
  } catch {
    // ignore wiki lookup error
  }

  // 2. Targeted Wikimedia Commons searches (in priority order)
  for (let qIdx = 0; qIdx < u.queries.length; qIdx++) {
    const q = u.queries[qIdx];
    try {
      const searchUrl = `https://commons.wikimedia.org/w/api.php?action=query&list=search&srnamespace=6&srlimit=15&srsearch=${encodeURIComponent(
        q
      )}&format=json`;
      const data = await fetchJson(searchUrl);
      const titles = (data?.query?.search ?? [])
        .map((s) => s.title)
        .filter((t) => /\.jpe?g$/i.test(t) && !REJECT_RE.test(t));
      const infos = await getImageInfos('https://commons.wikimedia.org/w/api.php', titles);
      for (const info of infos) {
        if (seen.has(info.title)) continue;
        seen.add(info.title);
        // Prefer earlier (more specific) query matches slightly
        const s = scoreCandidate(info, qIdx === 0) - qIdx * 12;
        if (s > 0) scored.push({ ...info, score: s });
      }
      if (scored.some((x) => x.score >= 70) && qIdx === 0) break;
    } catch {
      // ignore search error
    }
  }

  scored.sort((a, b) => b.score - a.score);
  return scored;
}

async function downloadFile(url, dest) {
  const res = await fetch(url, {
    headers: { 'User-Agent': USER_AGENT },
    signal: AbortSignal.timeout(20000),
  });
  if (!res.ok) return false;
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 15000) return false; // reject tiny low-quality thumbs
  fs.writeFileSync(dest, buf);
  return true;
}

async function main() {
  console.log(`Searching & downloading best campus photos for all ${UNIVERSITIES.length} universities...\n`);
  let okCount = 0;
  for (const u of UNIVERSITIES) {
    const candidates = await findBestPhoto(u);
    const dest = path.join(PHOTOS_DIR, `${u.slug}.jpg`);
    let downloaded = null;
    for (const c of candidates.slice(0, 4)) {
      const ok = await downloadFile(c.url, dest);
      if (ok) {
        downloaded = c;
        break;
      }
    }
    if (downloaded) {
      okCount++;
      console.log(
        `✓ ${u.slug.padEnd(72)} ${downloaded.width}x${downloaded.height} (score ${downloaded.score}) -> ${downloaded.title}`
      );
    } else {
      console.log(`✗ ${u.slug.padEnd(72)} NO SUITABLE PHOTO FOUND`);
    }
  }
  console.log(`\nDone: ${okCount}/${UNIVERSITIES.length} crisp high-res campus photos saved.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
