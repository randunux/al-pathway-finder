import { slugifyUniversity } from '@/lib/seoDirectory';

export interface UniversitySocials {
  facebook?: string;
  youtube?: string;
  linkedin?: string;
  instagram?: string;
  x?: string;
}

export interface UniversityMeta {
  slug: string;
  shortCode: string;
  logo: string;
  photo: string;
  logoAlt: { en: string; si: string; ta: string };
  photoAlt: { en: string; si: string; ta: string };
  website: string;
  mapUrl?: string;
  socials?: UniversitySocials;
}

function makeAlts(name: string) {
  return {
    logoAlt: {
      en: `Official crest and emblem of ${name}`,
      si: `${name} නිල ලාංඡනය`,
      ta: `${name} அதிகாரப்பூர்வ சின்னம்`,
    },
    photoAlt: {
      en: `Campus view of ${name}, Sri Lanka`,
      si: `${name} විශ්වවිද්‍යාල පරිශ්‍රය`,
      ta: `${name} வளாகக் காட்சி`,
    },
  };
}

export const UNIVERSITIES_META: Record<string, UniversityMeta> = {
  'university-of-colombo': {
    slug: 'university-of-colombo',
    shortCode: 'UOC',
    logo: '/universities/logos/university-of-colombo.png',
    photo: '/universities/photos/university-of-colombo.jpg',
    ...makeAlts('University of Colombo'),
    website: 'https://cmb.ac.lk',
    socials: {
      facebook: 'https://www.facebook.com/university.colombo',
      youtube: 'https://www.youtube.com/c/universitycolombo',
      linkedin: 'https://www.linkedin.com/school/university-of-colombo',
      instagram: 'https://www.instagram.com/colombouniversity',
      x: 'https://twitter.com/ColomboUni',
    },
  },
  'university-of-peradeniya': {
    slug: 'university-of-peradeniya',
    shortCode: 'UOP',
    logo: '/universities/logos/university-of-peradeniya.png',
    photo: '/universities/photos/university-of-peradeniya.jpg',
    ...makeAlts('University of Peradeniya'),
    website: 'https://www.pdn.ac.lk',
    socials: {
      facebook: 'https://www.facebook.com/UniversityOfPeradeniya',
      youtube: 'https://www.youtube.com/@webteamuop2944',
      linkedin: 'https://www.linkedin.com/school/250357/',
      x: 'https://x.com/UniPeradeniya',
    },
  },
  'university-of-sri-jayewardenepura': {
    slug: 'university-of-sri-jayewardenepura',
    shortCode: 'USJ',
    logo: '/universities/logos/university-of-sri-jayewardenepura.png',
    photo: '/universities/photos/university-of-sri-jayewardenepura.jpg',
    ...makeAlts('University of Sri Jayewardenepura'),
    website: 'https://www.sjp.ac.lk',
    socials: {
      facebook: 'https://www.facebook.com/unisjp/',
      youtube: 'https://www.youtube.com/channel/UCS2ZjE9iD7LxI67pd6GVKEw',
      linkedin: 'https://www.linkedin.com/school/university-of-sri-jayewardenepura/',
      instagram: 'https://www.instagram.com/universitysjp',
      x: 'https://twitter.com/usjp',
    },
  },
  'university-of-kelaniya': {
    slug: 'university-of-kelaniya',
    shortCode: 'UOK',
    logo: '/universities/logos/university-of-kelaniya.png',
    photo: '/universities/photos/university-of-kelaniya.jpg',
    ...makeAlts('University of Kelaniya'),
    website: 'https://www.kln.ac.lk',
    socials: {
      youtube: 'https://www.youtube.com/channel/UC2iSUG3_KzzdIRf1lKkLuwQ',
      instagram: 'https://www.instagram.com/ukelaniya',
      x: 'https://twitter.com/ukelaniya',
    },
  },
  'university-of-moratuwa': {
    slug: 'university-of-moratuwa',
    shortCode: 'UOM',
    logo: '/universities/logos/university-of-moratuwa.png',
    photo: '/universities/photos/university-of-moratuwa.jpg',
    ...makeAlts('University of Moratuwa'),
    website: 'https://uom.lk',
    socials: {
      facebook: 'https://www.facebook.com/mrt.ac.lk',
      youtube: 'https://www.youtube.com/@centerforinstructionaltech9172/streams',
      x: 'https://twitter.com/MoratuwaUni',
    },
  },
  'university-of-jaffna': {
    slug: 'university-of-jaffna',
    shortCode: 'UOJ',
    logo: '/universities/logos/university-of-jaffna.png',
    photo: '/universities/photos/university-of-jaffna.jpg',
    ...makeAlts('University of Jaffna'),
    website: 'https://www.jfn.ac.lk',
    socials: {
      facebook: 'https://www.facebook.com/university.jaffna',
      youtube: 'https://www.youtube.com/channel/UCMNzGVtXq9_Y4oYOYEkd-7Q',
      linkedin: 'https://www.linkedin.com/school/9667892/',
      instagram: 'https://www.instagram.com/jaffnauni',
      x: 'https://twitter.com/uojofficial',
    },
  },
  'university-of-ruhuna': {
    slug: 'university-of-ruhuna',
    shortCode: 'UOR',
    logo: '/universities/logos/university-of-ruhuna.png',
    photo: '/universities/photos/university-of-ruhuna.jpg',
    ...makeAlts('University of Ruhuna'),
    website: 'https://www.ruh.ac.lk',
  },
  'eastern-university-sri-lanka': {
    slug: 'eastern-university-sri-lanka',
    shortCode: 'EUSL',
    logo: '/universities/logos/eastern-university-sri-lanka.png',
    photo: '/universities/photos/eastern-university-sri-lanka.jpg',
    ...makeAlts('Eastern University, Sri Lanka'),
    website: 'https://www.esn.ac.lk',
    socials: {
      facebook: 'https://www.facebook.com/euslF',
      youtube: 'https://www.youtube.com/channel/UCKRJqvAtmN-Wd0t53HHBa2A',
      linkedin: 'https://www.linkedin.com/school/eastern-university-srilanka/',
    },
  },
  'south-eastern-university-of-sri-lanka': {
    slug: 'south-eastern-university-of-sri-lanka',
    shortCode: 'SEUSL',
    logo: '/universities/logos/south-eastern-university-of-sri-lanka.png',
    photo: '/universities/photos/south-eastern-university-of-sri-lanka.jpg',
    ...makeAlts('South Eastern University of Sri Lanka'),
    website: 'https://www.seu.ac.lk',
    socials: {
      facebook: 'https://www.facebook.com/pages/South-Eastern-University-of-Sri-Lanka/992110304136392',
      youtube: 'https://www.youtube.com/channel/UCUtXxXZnUq3OxnpHmCc8heg',
      x: 'https://twitter.com/SEUSL_Oluvil',
    },
  },
  'rajarata-university-of-sri-lanka': {
    slug: 'rajarata-university-of-sri-lanka',
    shortCode: 'RUSL',
    logo: '/universities/logos/rajarata-university-of-sri-lanka.png',
    photo: '/universities/photos/rajarata-university-of-sri-lanka.jpg',
    ...makeAlts('Rajarata University of Sri Lanka'),
    website: 'https://www.rjt.ac.lk',
    socials: {
      facebook: 'https://www.facebook.com/RajarataUniversity/',
      youtube: 'https://www.youtube.com/user/rutarusl',
      linkedin: 'https://www.linkedin.com/school/1563842/',
      x: 'https://twitter.com/RUofSL',
    },
  },
  'sabaragamuwa-university-of-sri-lanka': {
    slug: 'sabaragamuwa-university-of-sri-lanka',
    shortCode: 'SUSL',
    logo: '/universities/logos/sabaragamuwa-university-of-sri-lanka.png',
    photo: '/universities/photos/sabaragamuwa-university-of-sri-lanka.jpg',
    ...makeAlts('Sabaragamuwa University of Sri Lanka'),
    website: 'https://www.sab.ac.lk',
    socials: {
      facebook: 'https://www.facebook.com/susl.official',
      youtube: 'https://www.youtube.com/channel/UCr6N1fR_Lb9ftvHwqCsadSg',
      linkedin: 'https://www.linkedin.com/school/sabaragamuwa-university',
      x: 'https://twitter.com/susl_official',
    },
  },
  'wayamba-university-of-sri-lanka': {
    slug: 'wayamba-university-of-sri-lanka',
    shortCode: 'WUSL',
    logo: '/universities/logos/wayamba-university-of-sri-lanka.png',
    photo: '/universities/photos/wayamba-university-of-sri-lanka.jpg',
    ...makeAlts('Wayamba University of Sri Lanka'),
    website: 'https://www.wyb.ac.lk',
    socials: {
      facebook: 'https://www.facebook.com/wuslofficial',
      youtube: 'https://www.youtube.com/channel/UCCC3sx1ispa_2wCA3EYBotw/',
      linkedin: 'https://www.linkedin.com/company/wayamba-university/',
      instagram: 'https://www.instagram.com/wayambauniversity',
      x: 'https://twitter.com/WYBofficial',
    },
  },
  'uva-wellassa-university-of-sri-lanka': {
    slug: 'uva-wellassa-university-of-sri-lanka',
    shortCode: 'UWU',
    logo: '/universities/logos/uva-wellassa-university-of-sri-lanka.png',
    photo: '/universities/photos/uva-wellassa-university-of-sri-lanka.jpg',
    ...makeAlts('Uva Wellassa University of Sri Lanka'),
    website: 'https://www.uwu.ac.lk',
  },
  'university-of-the-visual-and-performing-arts': {
    slug: 'university-of-the-visual-and-performing-arts',
    shortCode: 'UVPA',
    logo: '/universities/logos/university-of-the-visual-and-performing-arts.png',
    photo: '/universities/photos/university-of-the-visual-and-performing-arts.jpg',
    ...makeAlts('University of the Visual & Performing Arts'),
    website: 'https://vpa.ac.lk',
    socials: {
      facebook: 'https://www.facebook.com/University-of-the-Visual-and-Performing-Arts-100121028651304',
      youtube: 'https://www.youtube.com/channel/UClxdwdguXWVC8Xi8xpSlTyA',
    },
  },
  'gampaha-wickramarachchi-university-of-indigenous-medicine-sri-lanka': {
    slug: 'gampaha-wickramarachchi-university-of-indigenous-medicine-sri-lanka',
    shortCode: 'GWUIM',
    logo: '/universities/logos/gampaha-wickramarachchi-university-of-indigenous-medicine-sri-lanka.png',
    photo: '/universities/photos/gampaha-wickramarachchi-university-of-indigenous-medicine-sri-lanka.jpg',
    ...makeAlts('Gampaha Wickramarachchi University of Indigenous Medicine'),
    website: 'https://gwu.ac.lk',
    socials: {
      facebook: 'https://www.facebook.com/GWUIM',
      youtube: 'https://www.youtube.com/channel/UCnynlhKSTA7BIDdO8EZX5zg',
      instagram: 'https://www.instagram.com/gwuimsl',
      x: 'https://twitter.com/GWUIMSL',
    },
  },
  'university-of-vavuniya-sri-lanka': {
    slug: 'university-of-vavuniya-sri-lanka',
    shortCode: 'UOV',
    logo: '/universities/logos/university-of-vavuniya-sri-lanka.png',
    photo: '/universities/photos/university-of-vavuniya-sri-lanka.jpg',
    ...makeAlts('University of Vavuniya, Sri Lanka'),
    website: 'https://vau.ac.lk',
    socials: {
      facebook: 'https://www.facebook.com/UoVavuniya',
      youtube: 'https://www.youtube.com/@universityofvavuniya9098',
      linkedin: 'https://www.linkedin.com/company/university-of-vavuniya/',
      instagram: 'https://www.instagram.com/university_of_vavuniya',
      x: 'https://x.com/UoVavuniya',
    },
  },
  'university-of-colombo-school-of-computing': {
    slug: 'university-of-colombo-school-of-computing',
    shortCode: 'UCSC',
    logo: '/universities/logos/university-of-colombo-school-of-computing.png',
    photo: '/universities/photos/university-of-colombo-school-of-computing.jpg',
    ...makeAlts('University of Colombo School of Computing (UCSC)'),
    website: 'https://ucsc.cmb.ac.lk',
    socials: {
      facebook: 'https://www.facebook.com/UCSC.LK',
      youtube: 'https://www.youtube.com/channel/UC0gdcqEL6ZZeT67s0IbOrHg',
      linkedin: 'https://www.linkedin.com/company/638346',
      instagram: 'https://www.instagram.com/ucsc_lk',
      x: 'https://twitter.com/ucsc_lk',
    },
  },
  'sripalee-campus-university-of-colombo': {
    slug: 'sripalee-campus-university-of-colombo',
    shortCode: 'SPC',
    logo: '/universities/logos/sripalee-campus-university-of-colombo.png',
    photo: '/universities/photos/sripalee-campus-university-of-colombo.jpg',
    ...makeAlts('Sri Palee Campus, University of Colombo'),
    website: 'https://spc.cmb.ac.lk',
    socials: {
      youtube: 'https://www.youtube.com/channel/UCFQC0zBGSowRbRI51ptmkGA',
    },
  },
  'trincomalee-campus-eastern-university-sri-lanka': {
    slug: 'trincomalee-campus-eastern-university-sri-lanka',
    shortCode: 'TC-EUSL',
    logo: '/universities/logos/trincomalee-campus-eastern-university-sri-lanka.png',
    photo: '/universities/photos/trincomalee-campus-eastern-university-sri-lanka.jpg',
    ...makeAlts('Trincomalee Campus, Eastern University'),
    website: 'https://tc.esn.ac.lk',
  },
  'swamy-vipulananda-institute-of-aesthetic-studies-eastern-university-sri-lanka': {
    slug: 'swamy-vipulananda-institute-of-aesthetic-studies-eastern-university-sri-lanka',
    shortCode: 'SVIAS',
    logo: '/universities/logos/swamy-vipulananda-institute-of-aesthetic-studies-eastern-university-sri-lanka.png',
    photo: '/universities/photos/swamy-vipulananda-institute-of-aesthetic-studies-eastern-university-sri-lanka.jpg',
    ...makeAlts('Swamy Vipulananda Institute of Aesthetic Studies (SVIAS)'),
    website: 'https://svias.esn.ac.lk',
  },
};

const UNI_MAP_QUERIES: Record<string, string> = {
  'university-of-colombo': 'University of Colombo, Colombo, Sri Lanka',
  'university-of-peradeniya': 'University of Peradeniya, Peradeniya, Sri Lanka',
  'university-of-sri-jayewardenepura': 'University of Sri Jayewardenepura, Nugegoda, Sri Lanka',
  'university-of-kelaniya': 'University of Kelaniya, Kelaniya, Sri Lanka',
  'university-of-moratuwa': 'University of Moratuwa, Moratuwa, Sri Lanka',
  'university-of-jaffna': 'University of Jaffna, Jaffna, Sri Lanka',
  'university-of-ruhuna': 'University of Ruhuna, Matara, Sri Lanka',
  'open-university-of-sri-lanka': 'The Open University of Sri Lanka, Nawala, Sri Lanka',
  'eastern-university-sri-lanka': 'Eastern University, Vantharumoolai, Batticaloa, Sri Lanka',
  'south-eastern-university-of-sri-lanka': 'South Eastern University of Sri Lanka, Oluvil, Sri Lanka',
  'rajarata-university-of-sri-lanka': 'Rajarata University of Sri Lanka, Mihintale, Sri Lanka',
  'sabaragamuwa-university-of-sri-lanka': 'Sabaragamuwa University of Sri Lanka, Belihuloya, Sri Lanka',
  'wayamba-university-of-sri-lanka': 'Wayamba University of Sri Lanka, Kuliyapitiya, Sri Lanka',
  'uva-wellassa-university-of-sri-lanka': 'Uva Wellassa University of Sri Lanka, Badulla, Sri Lanka',
  'university-of-the-visual-and-performing-arts': 'University of the Visual and Performing Arts, Colombo, Sri Lanka',
  'gampaha-wickramarachchi-university-of-indigenous-medicine-sri-lanka': 'Gampaha Wickramarachchi University of Indigenous Medicine, Yakkala, Sri Lanka',
  'university-of-vavuniya-sri-lanka': 'University of Vavuniya, Vavuniya, Sri Lanka',
  'university-of-colombo-school-of-computing': 'University of Colombo School of Computing (UCSC), Colombo, Sri Lanka',
  'sripalee-campus-university-of-colombo': 'Sri Palee Campus, University of Colombo, Horana, Sri Lanka',
  'trincomalee-campus-eastern-university-sri-lanka': 'Trincomalee Campus, Eastern University, Nilaveli, Trincomalee, Sri Lanka',
  'swamy-vipulananda-institute-of-aesthetic-studies-eastern-university-sri-lanka': 'Swamy Vipulananda Institute of Aesthetic Studies, Kallady, Batticaloa, Sri Lanka',
};

export function getUniversityMapUrl(nameOrSlug: string): string {
  const slug = UNIVERSITIES_META[nameOrSlug]
    ? nameOrSlug
    : slugifyUniversity(nameOrSlug);
  const q = UNI_MAP_QUERIES[slug] ?? `${nameOrSlug}, Sri Lanka`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
}

export function getUniversityMeta(nameOrSlug: string): UniversityMeta {
  const slug = UNIVERSITIES_META[nameOrSlug]
    ? nameOrSlug
    : slugifyUniversity(nameOrSlug);
  const found = UNIVERSITIES_META[slug];
  const mapUrl = getUniversityMapUrl(slug);
  if (found) return { ...found, mapUrl: found.mapUrl ?? mapUrl };

  const initials = nameOrSlug
    .split(/\s+/)
    .filter((w) => w.length > 2 && !/^(of|the|and|sri|lanka)$/i.test(w))
    .map((w) => w[0]?.toUpperCase() ?? '')
    .join('')
    .slice(0, 4) || 'UNI';

  return {
    slug,
    shortCode: initials,
    logo: `/universities/logos/${slug}.png`,
    photo: `/universities/photos/${slug}.jpg`,
    ...makeAlts(nameOrSlug),
    website: 'https://www.ugc.ac.lk',
    mapUrl,
  };
}

export function getUniversityHighlight(universityName: string): string {
  const u = universityName.toUpperCase();
  if (u.includes('UCSC') || u.includes('SCHOOL OF COMPUTING')) {
    return 'Sri Lanka’s pioneer computing institute — flagship Computer Science & Information Systems degrees with top tech-industry placement.';
  }
  if (u.includes('MORATUWA')) {
    return 'Premier engineering, IT, architecture, quantity surveying, facilities management & design university with strong corporate ties.';
  }
  if (u.includes('PERADENIYA')) {
    return 'Sri Lanka’s largest residential campus — the only state university offering Dental Surgery and Veterinary Science alongside Medicine, Engineering & Arts.';
  }
  if (u.includes('COLOMBO') && !u.includes('SRIPALEE') && !u.includes('INDIGENOUS')) {
    return 'Historic metropolitan university in Colombo — renowned for Medicine, Law, Science, Management, and Arts.';
  }
  if (u.includes('JAYEWARDENEPURA')) {
    return 'Home to Sri Lanka’s largest Management & Commerce faculty, alongside strong Medical, Engineering, Technology & Applied Sciences faculties.';
  }
  if (u.includes('KELANIYA')) {
    return 'Well-rounded Western Province university known for Software Engineering, MIT, Medicine, Speech Therapy, Commerce & Humanities.';
  }
  if (u.includes('RUHUNA')) {
    return 'Leading Southern university spanning Matara and Galle (Karapitiya & Hapugala) — strong in Engineering, Medicine, Agriculture, Fisheries & Science.';
  }
  if (u.includes('JAFFNA')) {
    return 'Northern Province flagship university offering Medicine, Engineering (Kilinochchi), Computer Science, Law, Agriculture & Performing Arts.';
  }
  if (u.includes('SABARAGAMUWA')) {
    return 'Scenic Belihuloya campus — sole state university for Surveying Sciences, plus strong Software Engineering, Food Science, Tourism & Medicine.';
  }
  if (u.includes('WAYAMBA')) {
    return 'North Western university across Kuliyapitiya and Makandura — known for Food Science & Nutrition, Agriculture, Applied Sciences, Technology & Medicine.';
  }
  if (u.includes('RAJARATA')) {
    return 'Mihintale-based North Central university offering Medicine, Agriculture, Technology, Applied Sciences, and Tourism & Hospitality.';
  }
  if (u.includes('UVA WELLASSA')) {
    return 'Industry-focused Badulla university specializing in value-addition degrees — IIT, Export Agriculture, Animal Science, Entrepreneurship & Tourism.';
  }
  if (u.includes('VIPULANANDA')) {
    return 'Batticaloa aesthetic institute under Eastern University specializing in Carnatic Music, Bharathanatyam, Drama & Visual Arts.';
  }
  if (u.includes('TRINCOMALEE')) {
    return 'Coastal Eastern University campus known for Communication Studies, Computer Science, Languages & Siddha Medicine.';
  }
  if (u.includes('EASTERN') && !u.includes('SOUTH') && !u.includes('TRINCOMALEE')) {
    return 'Eastern Province university in Batticaloa offering Healthcare, Agriculture, Science, Commerce, Arts & Technology.';
  }
  if (u.includes('SOUTH EASTERN')) {
    return 'Oluvil campus in Ampara offering Engineering, Applied Sciences, Management, Technology & Islamic/Arabic studies.';
  }
  if (u.includes('VAVUNIYA')) {
    return 'Focused Northern state university offering IT, Applied Sciences, Business Studies & Technology programs.';
  }
  if (u.includes('GAMPAHA') || u.includes('WICKRAMARACHCHI')) {
    return 'Dedicated university in Yakkala specializing in Indigenous Medicine (Ayurveda), Health Sciences, and Indigenous Technology.';
  }
  if (u.includes('INDIGENOUS MEDICINE')) {
    return 'Colombo-based national institute specializing in Ayurveda and Unani Medicine & Surgery.';
  }
  if (u.includes('VISUAL') && u.includes('PERFORMING')) {
    return 'Colombo’s dedicated state university for Music, Dance, Drama, and Visual Arts.';
  }
  if (u.includes('SRIPALEE')) {
    return 'Horana campus of the University of Colombo dedicated exclusively to Mass Media and Performing Arts.';
  }
  return 'UGC-recognized Sri Lankan state higher education institution offering free undergraduate degree programs.';
}
