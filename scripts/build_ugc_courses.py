import json
import re
import pdfplumber

HANDBOOK_PATH = "raw-pdfs/2025_handbook.pdf"
ZSCORE_PATH = "src/data/zScoreCutoffs.json"
OUT_COURSES_PATH = "src/data/ugcCourses.json"

UNICODE_RE = re.compile(r"\b(\d{3}[A-Z])\b")

# Verified O/L Certificate & Physical Requirements (2025/2026 Handbook pp. 149-150)
OL_REQUIREMENTS = {
    "011": {"english": "C", "maths": "C", "science": "S"},
    "020": {"english": "S"},
    "041": {"english": "S"},
    "023": {"english": "S", "maths": "C"},
    "024": {"english": "S", "maths": "C", "science": "C"},
    "025": {"english": "C", "sinhalaOrTamil": "C"},
    "027": {"english": "C", "maths": "B"},
    "029": {"english": "C"},
    "030": {"english": "B", "maths": "C"},
    "034": {"english": "C", "maths": "C", "science": "C"},
    "037": {"english": "S"},
    "038": {"english": "C", "maths": "C"},
    "051": {"english": "S"},
    "052": {"english": "S"},
    "053": {"english": "S"},
    "054": {"english": "S"},
    "056": {"english": "C", "maths": "C", "science": "C"},
    "075": {"english": "C", "maths": "C"},
    "083": {"english": "S"},
    "091": {"english": "C", "maths": "C"},
    "095": {"english": "C"},
    "096": {"english": "C", "maths": "C"},
    "097": {"english": "S", "maths": "C"},
    "098": {"english": "B", "sinhalaOrTamil": "B"},
    "107": {"english": "C", "maths": "C", "science": "C"},
    "109": {"maths": "C"},
    "110": {"english": "C", "maths": "C"},
    "128": {"maths": "C"},
    "132": {"english": "C", "maths": "C"},
    "136": {"english": "C"},
    "137": {"sinhala": "C", "english": "S", "maths": "C", "science": "C"},
}

# Verified University-Specific Mediums (Handbook p. 34, 38-40, 55, 108)
UNICODE_MEDIUMS = {
    "019A": ["Sinhala", "Tamil", "English"],
    "019B": ["Sinhala", "Tamil", "English"],
    "019C": ["Sinhala"],
    "019D": ["Sinhala"],
    "019E": ["Tamil"],
    "019F": ["Sinhala"],
    "019H": ["Tamil"],
    "019J": ["Tamil"],
    "019K": ["Sinhala"],
    "020S": ["Sinhala"],
    "041S": ["Sinhala"],
    "036E": ["Tamil"],
    "036W": ["English"],
    "068C": ["Sinhala", "English"],
    "068E": ["Tamil"],
    "068Y": ["Tamil"],
    "068Z": ["Sinhala"],
    "069E": ["Tamil"],
    "069Y": ["Tamil"],
    "069Z": ["Sinhala"],
    "070E": ["Tamil"],
    "071Y": ["Tamil"],
    "071Z": ["Sinhala"],
    "072Y": ["Tamil"],
    "085Z": ["Sinhala"],
    "134C": ["Sinhala", "English"],
    "137A": ["Sinhala"],
}


def norm(s: str) -> str:
    s = s.upper()
    s = s.replace("SRI LANKA", "").replace("UNIVERSITY OF", "").replace("UNIVERSITY", "")
    s = s.replace("BIOLOGICAL SC", "BIOSC").replace("BIO.SC", "BIOSC").replace("BIO SC", "BIOSC")
    s = s.replace("PHYSICAL SC", "PHYSC").replace("PHY.SC", "PHYSC").replace("PHY SC", "PHYSC")
    s = s.replace("SWAMY", "SWAMI").replace("&", "AND")
    return re.sub(r"[^A-Z0-9]", "", s)


def parse_section_2_details(pdf):
    """Extracts Proposed Intake, Duration, Medium & Specializations from Section 2.2."""
    full_text = ""
    # Section 2.2 spans roughly PDF pages 36 to 118
    for idx in range(34, min(122, len(pdf.pages))):
        full_text += "\n" + (pdf.pages[idx].extract_text() or "")

    details_by_code = {}
    # Split into chunks by Course Code markers
    matches = list(re.finditer(r"\(Course\s+Code\s*[-–:]\s*(\d{3})\)", full_text, re.IGNORECASE))
    for i, m in enumerate(matches):
        code = m.group(1)
        start = m.start()
        end = matches[i + 1].start() if i + 1 < len(matches) else min(len(full_text), start + 3500)
        chunk = full_text[start:end]

        intake_m = re.search(r"Proposed\s+Intake\s*[-–:]\s*(\d+)", chunk, re.IGNORECASE)
        intake = int(intake_m.group(1)) if intake_m else None

        dur_m = re.search(r"Duration\s*[:\-]?\s*0?([3456])\s*year", chunk, re.IGNORECASE)
        duration = int(dur_m.group(1)) if dur_m else 4

        med_m = re.search(r"Medium(?:s of instruction)?\s*(?:is|are|:)\s*([A-Za-z/, &]+)", chunk, re.IGNORECASE)
        mediums = []
        if med_m:
            raw_m = med_m.group(1)
            for lang in ["English", "Sinhala", "Tamil"]:
                if lang.lower() in raw_m.lower():
                    mediums.append(lang)

        # Grab degree / specialization lines (Bachelor of ...)
        specs = []
        for line in chunk.splitlines():
            clean_line = re.sub(r"^[•▪■\-*\s]+", "", line).strip()
            if clean_line.startswith("Bachelor of ") and len(clean_line) < 110:
                if clean_line not in specs:
                    specs.append(clean_line)
            if len(specs) >= 6:
                break

        details_by_code[code] = {
            "proposedIntake": intake,
            "durationYears": duration,
            "mediums": mediums,
            "specializations": specs,
        }

    return details_by_code


def infer_metadata(course_name: str, is_aptitude: bool):
    c = course_name.upper()

    if any(k in c for k in [
        "MEDICINE", "DENTAL", "VETERINARY", "NURSING", "PHARMACY",
        "MEDICAL LABORATORY", "RADIOGRAPHY", "PHYSIOTHERAPY",
        "OPTOMETRY", "SPEECH", "OCCUPATIONAL THERAPY", "AYURVEDA",
        "UNANI", "SIDDHA", "HEALTH PROMOTION", "BIOCHEMISTRY", "MEDICAL IMAGING"
    ]):
        rules = [{"requiredAll": ["Biology", "Chemistry", "Physics"]}]
        if "MEDICINE" in c and not any(x in c for x in ["AYURVEDA", "UNANI", "SIDDHA"]):
            rules = [{"requiredAll": ["Biology", "Chemistry", "Physics"]}]
        if "PHARMACY" in c:
            rules = [{"requiredAll": ["Biology", "Chemistry", "Physics"], "minGrades": {"Chemistry": "C"}}]
        return ("Medicine & Healthcare", ["BIOLOGICAL_SCIENCE"], rules)

    if any(k in c for k in [
        "AGRICULTUR", "FOOD SCIENCE", "FOOD PRODUCTION", "ANIMAL",
        "FISHERIES", "AQUATIC", "PLANT", "EXPORT AGRICULTURE",
        "BIOLOGICAL SCIENCE", "MOLECULAR BIOLOGY", "MICROBIOLOGY",
        "ENVIRONMENTAL CONSERVATION", "GREEN TECHNOLOGY", "MARINE",
        "URBAN BIO", "APPLIED CHEMISTRY"
    ]):
        rules = [
            {"requiredAll": ["Biology", "Chemistry", "Physics"]},
            {"requiredAll": ["Biology", "Chemistry", "Agricultural Science"]},
        ]
        return ("Biological & Agricultural Sciences", ["BIOLOGICAL_SCIENCE"], rules)

    if "ENGINEERING" in c and "TECHNOLOGY" not in c and "SOFTWARE" not in c and "FINANCIAL" not in c:
        return (
            "Engineering",
            ["PHYSICAL_SCIENCE"],
            [{"requiredAll": ["Combined Mathematics", "Physics", "Chemistry"]}],
        )

    if any(k in c for k in [
        "COMPUTER SCIENCE", "SOFTWARE ENGINEERING", "INFORMATION TECHNOLOGY",
        "INFORMATION SYSTEMS", "DATA SCIENCE", "ARTIFICIAL INTELLIGENCE",
        "COMPUTING", "CYBER", "PHYSICAL SCIENCE - ICT", "PHYSICAL SCIENCE -ICT", "ICT",
        "INFORMATION & COMMUNICATION", "INFORMATION AND COMMUNICATION",
        "INFORMATION COMMUNICATION"
    ]):
        if any(k in c for k in [
            "INFORMATION SYSTEMS",
            "INFORMATION & COMMUNICATION",
            "INFORMATION AND COMMUNICATION",
            "INFORMATION COMMUNICATION",
            "MANAGEMENT AND INFORMATION TECHNOLOGY",
            "INDUSTRIAL INFORMATION TECHNOLOGY",
        ]):
            return (
                "IT & Computing",
                ["PHYSICAL_SCIENCE", "COMMERCE", "ENGINEERING_TECH", "BIOSYSTEMS_TECH", "COMMON"],
                [
                    {"requiredAll": ["Combined Mathematics", "Physics", "ICT"]},
                    {"requiredAll": ["Combined Mathematics", "Physics", "Chemistry"]},
                    {"requiredAll": ["Engineering Technology", "Science for Technology"]},
                    {"requiredAll": ["Biosystems Technology", "Science for Technology"]},
                    {"requiredAll": ["ICT"], "minGrades": {"ICT": "C"}},
                    {"requiredAll": ["Combined Mathematics"], "minGrades": {"Combined Mathematics": "C"}},
                    {"requiredAll": ["Physics"], "minGrades": {"Physics": "C"}},
                    {"requiredAll": ["Higher Mathematics"]},
                ],
            )
        return (
            "IT & Computing",
            ["PHYSICAL_SCIENCE"],
            [
                {"requiredAll": ["Combined Mathematics", "Physics", "ICT"]},
                {"requiredAll": ["Combined Mathematics", "Physics", "Chemistry"]},
                {"requiredAll": ["Combined Mathematics", "Chemistry", "ICT"]},
            ],
        )

    if any(k in c for k in [
        "PHYSICAL SCIENCE", "APPLIED SCIENCES (PHY", "STATISTICS",
        "MATHEMATICS", "SURVEYING", "QUANTITY SURVEYING", "FACILITIES MANAGEMENT",
        "TRANSPORT", "TOWN & COUNTRY", "ARCHITECTURE", "LANDSCAPE",
        "INDUSTRIAL STATISTICS", "FINANCIAL MATHEMATICS", "URBAN INFORMATICS"
    ]):
        rules = [
            {"requiredAll": ["Combined Mathematics", "Physics", "Chemistry"]},
            {"requiredAll": ["Combined Mathematics", "Physics", "ICT"]},
        ]
        if "QUANTITY SURVEYING" in c or "FINANCIAL MATHEMATICS" in c:
            rules.append({"requiredAll": ["Combined Mathematics"]})
        cat = (
            "Architecture & Design"
            if any(k in c for k in ["ARCHITECTURE", "LANDSCAPE", "URBAN INFORMATICS"])
            else "Physical & Applied Sciences"
        )
        return (cat, ["PHYSICAL_SCIENCE", "COMMON"], rules)

    if "ENGINEERING TECHNOLOGY" in c:
        return (
            "Technology (ET / BST)",
            ["ENGINEERING_TECH"],
            [{"requiredAll": ["Engineering Technology", "Science for Technology"]}],
        )

    if "BIOSYSTEMS TECHNOLOGY" in c:
        return (
            "Technology (ET / BST)",
            ["BIOSYSTEMS_TECH"],
            [{"requiredAll": ["Biosystems Technology", "Science for Technology"]}],
        )

    if any(k in c for k in [
        "MANAGEMENT", "COMMERCE", "BUSINESS", "ACCOUNTING", "FINANCE",
        "MARKETING", "ENTREPRENEURSHIP", "TOURISM", "HOSPITALITY",
        "REAL ESTATE", "BANKING", "FINANCIAL ENGINEERING", "FINANCIAL ECONOMICS"
    ]):
        return (
            "Management & Commerce",
            ["COMMERCE", "PHYSICAL_SCIENCE", "BIOLOGICAL_SCIENCE", "ARTS", "COMMON"],
            [
                {"requiredAll": ["Accounting", "Business Studies", "Economics"]},
                {"requiredAny": {"subjects": ["Economics", "Accounting", "Business Studies", "Combined Mathematics", "ICT"], "count": 2}},
            ],
        )

    if "LAW" in c:
        return (
            "Law & Humanities",
            ["ARTS", "COMMERCE", "PHYSICAL_SCIENCE", "BIOLOGICAL_SCIENCE", "COMMON"],
            [{"requiredAny": {"subjects": ["Any"], "count": 0}}],
        )

    if any(k in c for k in [
        "DESIGN", "FASHION", "FILM", "TELEVISION", "DRAMA", "MUSIC",
        "DANCE", "VISUAL ARTS", "SPORTS", "PHYSICAL EDUCATION", "PERFORMING"
    ]):
        return (
            "Design, Arts & Sports",
            ["ARTS", "COMMERCE", "PHYSICAL_SCIENCE", "BIOLOGICAL_SCIENCE", "ENGINEERING_TECH", "BIOSYSTEMS_TECH", "COMMON"],
            [{"requiredAny": {"subjects": ["Any"], "count": 0}}],
        )

    if any(k in c for k in [
        "ARTS", "COMMUNICATION", "MEDIA", "TRANSLATION", "ENGLISH",
        "PEACE", "SOCIAL WORK", "ISLAMIC", "ARABIC", "SANSKRIT",
        "TEACHING", "EDUCATION"
    ]):
        return (
            "Arts & Humanities",
            ["ARTS", "COMMON"],
            [{"requiredAny": {"subjects": ["Any"], "count": 0}}],
        )

    return (
        "Interdisciplinary & Other",
        ["PHYSICAL_SCIENCE", "BIOLOGICAL_SCIENCE", "COMMERCE", "ARTS", "ENGINEERING_TECH", "BIOSYSTEMS_TECH", "COMMON"],
        [{"requiredAny": {"subjects": ["Any"], "count": 0}}],
    )


def main():
    courses = {}
    aptitude_codes = set()

    with pdfplumber.open(HANDBOOK_PATH) as pdf:
        section2_details = parse_section_2_details(pdf)

        in_unicode_section = False
        for idx in range(148, min(156, len(pdf.pages))):
            text = pdf.pages[idx].extract_text() or ""
            upper = text.upper()

            if in_unicode_section and ("ORDINARY LEVEL" in upper or "G.C.E (O/L)" in upper or "APTITUDE TEST" in upper):
                break
            if "ASSIGNED FOR EACH COURSE OF STUDY" in upper or "UNI - CODE" in upper:
                in_unicode_section = True

            if in_unicode_section:
                tables = pdf.pages[idx].extract_tables()
                extracted_any = False
                for t in tables:
                    for row in t:
                        if not row:
                            continue
                        cells = [re.sub(r"\s+", " ", (c or "")).strip() for c in row]
                        code_match = None
                        for cell in reversed(cells):
                            m = UNICODE_RE.search(cell)
                            if m:
                                code_match = m.group(1)
                                break
                        if not code_match:
                            continue
                        cleaned = [
                            re.sub(r"^[^\w(]+", "", c).strip()
                            for c in cells
                            if c and code_match not in c
                        ]
                        cleaned = [c for c in cleaned if c]
                        if len(cleaned) >= 2:
                            cname = cleaned[0]
                            uname = cleaned[1]
                            if cname.upper() == "COURSE OF STUDY":
                                continue
                            courses[code_match] = {
                                "uniCode": code_match,
                                "courseCode": code_match[:3],
                                "courseName": cname,
                                "university": uname,
                                "handbookPage": idx + 1,
                            }
                            extracted_any = True

                if not extracted_any:
                    for line in text.splitlines():
                        m = re.search(
                            r"(.+?)\s+(UNIVERSITY.+?|EASTERN.+?|RAJARATA.+?|SABARAGAMUWA.+?|WAYAMBA.+?|UVA WELLASSA.+?|SOUTH EASTERN.+?|GAMPAHA.+?|VAVUNIYA.+?|SWAMI.+?|SWAMY.+?|INSTITUTE.+?|SRIPALEE.+?|TRINCOMALEE.+?)\s+(\d{3}[A-Z])\b",
                            line,
                            re.IGNORECASE,
                        )
                        if m:
                            cname = re.sub(r"^[^\w(]+", "", m.group(1)).strip()
                            uname = m.group(2).strip()
                            code = m.group(3).strip()
                            courses[code] = {
                                "uniCode": code,
                                "courseCode": code[:3],
                                "courseName": cname,
                                "university": uname,
                                "handbookPage": idx + 1,
                            }

        for idx in range(155, min(168, len(pdf.pages))):
            text = pdf.pages[idx].extract_text() or ""
            if "APTITUDE" in text.upper() or "PRACTICAL TEST" in text.upper():
                for code in UNICODE_RE.findall(text):
                    aptitude_codes.add(code)

    with open(ZSCORE_PATH, "r", encoding="utf-8") as f:
        z_records = json.load(f)

    z_lookup = {}
    for z in z_records:
        z.pop("uniCode", None)
        key = norm(z["courseName"]) + "||" + norm(z["university"])
        z_lookup[key] = z

    final_courses = []
    matched_count = 0

    for code, item in sorted(courses.items()):
        ccode = item["courseCode"]
        is_apt = code in aptitude_codes
        cat, streams, rules = infer_metadata(item["courseName"], is_apt)
        sec2 = section2_details.get(ccode, {})

        # Resolve Medium of Instruction
        mediums = UNICODE_MEDIUMS.get(code) or sec2.get("mediums") or ["English"]

        # Resolve Mandatory O/L & Physical Requirement Flags
        ol_req = OL_REQUIREMENTS.get(ccode)
        physical_req = (
            "Minimum height 4'10\" and no physical deformity required (Nursing Minute)."
            if ccode == "037"
            else None
        )

        # Special Grade Rule Flag (e.g., Medicine & Law require 2 C + 1 S)
        min_cs_rule = "Requires at least 2 'C' grades and 1 'S' grade at A/L." if ccode in ("001", "025") else None

        # Match Z-score dataset
        key = norm(item["courseName"]) + "||" + norm(item["university"])
        z_match = z_lookup.get(key)
        if not z_match:
            u_norm = norm(item["university"])
            c_norm = norm(item["courseName"])
            for zk, zv in z_lookup.items():
                zc, zu = zk.split("||")
                if u_norm and (u_norm in zu or zu in u_norm):
                    if c_norm in zc or zc in c_norm:
                        z_match = zv
                        break

        if z_match:
            matched_count += 1
            z_match["uniCode"] = code

        final_courses.append({
            "uniCode": code,
            "courseCode": ccode,
            "name": {"en": item["courseName"]},
            "university": {"en": item["university"]},
            "category": cat,
            "streams": streams,
            "subjectRules": rules,
            "requiresAptitudeTest": is_apt,
            "durationYears": sec2.get("durationYears", 4),
            "proposedIntake": sec2.get("proposedIntake"),
            "mediums": mediums,
            "specializations": sec2.get("specializations", []),
            "olRequirements": ol_req,
            "physicalRequirement": physical_req,
            "minGradeSummary": min_cs_rule,
            "handbookPage": item["handbookPage"],
            "hasZScoreData": bool(z_match),
        })

    with open(OUT_COURSES_PATH, "w", encoding="utf-8") as f:
        json.dump(final_courses, f, indent=2, ensure_ascii=False)

    with open(ZSCORE_PATH, "w", encoding="utf-8") as f:
        json.dump(z_records, f, indent=2, ensure_ascii=False)

    ol_count = sum(1 for c in final_courses if c["olRequirements"])
    spec_count = sum(1 for c in final_courses if c["specializations"])
    print(f"Total Uni-Codes: {len(final_courses)} | Z-Score Matched: {matched_count}")
    print(f"O/L Certificate Flags Attached: {ol_count} | Degree Details Extracted: {spec_count}")


if __name__ == "__main__":
    main()
