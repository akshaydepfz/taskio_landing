#!/usr/bin/env python3
"""Generate multi-page site from design_refernce/*/code.html with shared chrome."""

import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
REF = ROOT / "design_refernce"

PAGE_MAP = [
    ("01_premium_homepage", "index.html", "home", "Taaskio — Trusted Help from Nearby Workers"),
    ("02_explore_all_16_services", "services.html", "services", "Explore Services — Taaskio"),
    ("03_how_taaskio_works", "how-it-works.html", "how-it-works", "How Taaskio Works"),
    ("04_for_customers", "customers.html", "customers", "For Customers — Taaskio"),
    ("05_for_skilled_professionals", "professionals.html", "professionals", "For Professionals — Taaskio"),
    ("06_smart_assist_ai_technology", "smart-assist.html", "smart-assist", "Smart Assist — Taaskio"),
    ("07_trust_safety_verification", "trust-safety.html", "trust-safety", "Trust & Safety — Taaskio"),
    ("08_family_care_remote_booking", "family-care.html", "family-care", "Family Care — Taaskio"),
    ("09_cities_service_locations", "cities.html", "cities", "Cities & Locations — Taaskio"),
    ("10_about_taaskio_founder", "about.html", "about", "About Taaskio & Founder"),
    ("11_business_enterprise_solutions", "business.html", "business", "Business Solutions — Taaskio"),
    ("12_become_a_taaskio_partner", "partner.html", "partner", "Become a Partner — Taaskio"),
    ("13_careers_opportunities", "careers.html", "careers", "Careers — Taaskio"),
    ("14_news_impact_success_stories", "news.html", "news", "News & Impact — Taaskio"),
    ("15_contact_us_help_centre", "contact.html", "contact", "Contact & Help — Taaskio"),
]

TAASKIO_APP = "https://app.taaskio.com"

DATA_PATH_HREF = {
    "home": "index.html",
    "01-homepage": "index.html",
    "services": TAASKIO_APP,
    "02-explore-all-16-services": TAASKIO_APP,
    "how-it-works": "how-it-works.html",
    "03-how-taaskio-works": "how-it-works.html",
    "customers": "customers.html",
    "04-for-customers": "customers.html",
    "professionals": "professionals.html",
    "05-for-skilled-professionals": "professionals.html",
    "smart-assist": "smart-assist.html",
    "06-smart-assist-ai-technology": "smart-assist.html",
    "trust-safety": "trust-safety.html",
    "07-trust-safety-verification": "trust-safety.html",
    "family-care": "family-care.html",
    "08-family-care-remote-booking": "family-care.html",
    "locations": "cities.html",
    "cities": "cities.html",
    "09-cities-service-locations": "cities.html",
    "about": "about.html",
    "about-us": "about.html",
    "10-about-taaskio-founder": "about.html",
    "business": "business.html",
    "11-business-enterprise-solutions": "business.html",
    "partner": "partner.html",
    "12-become-a-taaskio-partner": "partner.html",
    "careers": "careers.html",
    "13-careers-opportunities": "careers.html",
    "news": "news.html",
    "14-news-impact-success-stories": "news.html",
    "contact": "contact.html",
    "15-contact-us-help-centre": "contact.html",
}

HEAD = """<!DOCTYPE html>
<html class="scroll-smooth" lang="en">
<head>
<meta charset="utf-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1.0"/>
<title>{title}</title>
<link href="logo.png" rel="icon" type="image/png"/>
<link href="https://fonts.googleapis.com" rel="preconnect"/>
<link crossorigin="" href="https://fonts.gstatic.com" rel="preconnect"/>
<link href="https://fonts.googleapis.com/css2?family=Public+Sans:wght@400;500;600;700;800&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<script src="js/tailwind-config.js"></script>
<link href="css/styles.css" rel="stylesheet"/>
</head>
<body class="bg-surface font-body text-on-surface antialiased" data-page="{page_id}">
<div id="site-header"></div>
<main class="w-full pt-16 lg:pt-20 bg-surface min-h-screen">
{main_body}
</main>
<div id="site-footer"></div>
{modal}
<script src="js/site-chrome.js"></script>
<script src="js/taaskio-app.js"></script>
<script src="js/main.js"></script>
</body>
</html>
"""


def extract_main(html: str) -> str:
    m = re.search(r"<main[^>]*>(.*)</main>", html, re.DOTALL | re.IGNORECASE)
    if not m:
        return "<p class='p-12 text-center'>Content missing.</p>"
    body = m.group(1).strip()
    # drop duplicate pt-20 wrappers — keep inner flex col
    body = re.sub(r"^<div class=\"flex flex-col w-full\">", "<div class=\"flex flex-col w-full\">", body)
    return body


def fix_links(html: str) -> str:
    def repl_tag(match):
        tag = match.group(0)
        dp = re.search(r'data-path="([^"]+)"', tag)
        if not dp:
            return tag
        key = dp.group(1)
        href = DATA_PATH_HREF.get(key)
        if href and 'href="#"' in tag:
            tag = tag.replace('href="#"', f'href="{href}"', 1)
        elif href and re.search(r'href="#[^"]*"', tag):
            pass
        return tag

    html = re.sub(r"<a\s[^>]+>", repl_tag, html)
    # Plain internal hash links for same-page anchors stay as #
    html = html.replace("TAASKIO", "Taaskio")
    return html


def strip_header_footer(html: str) -> str:
    return html


def load_modal() -> str:
    src = ROOT / "index.monolithic.bak.html"
    if not src.exists():
        src = ROOT / "index.html"
    index = src.read_text(encoding="utf-8")
    m = re.search(r"(<!-- Join as Professional Modal -->.*?</div>\s*</div>\s*)\s*<!-- Site Scripts -->", index, re.DOTALL)
    if m:
        return m.group(1).strip()
    return ""


def normalize_media_frames(html: str) -> str:
    """Square corners + responsive aspect (design ref used rounded-full ovals)."""
    html = html.replace(
        "aspect-[4/5] max-h-[540px] rounded-full",
        "aspect-square sm:aspect-[4/5] max-h-[min(92vw,540px)] rounded-2xl taaskio-media-frame",
    )
    html = html.replace(
        "relative rounded-full overflow-hidden shadow-xl aspect-[4/3]",
        "relative rounded-2xl overflow-hidden shadow-xl aspect-square sm:aspect-[4/3] taaskio-media-frame",
    )
    html = html.replace(
        "relative rounded-full overflow-hidden shadow-xl bg-inverse-surface",
        "relative rounded-2xl overflow-hidden shadow-xl bg-inverse-surface",
    )
    html = html.replace(
        "rounded-full bg-gradient-to-br from-surface-container-low",
        "rounded-2xl bg-gradient-to-br from-surface-container-low",
    )
    html = html.replace(
        '<div class="rounded-full bg-[#116B45]',
        '<div class="rounded-2xl sm:rounded-3xl bg-[#116B45]',
    )
    html = html.replace(
        "bg-surface-container-lowest rounded-full p-6 sm:p-8",
        "bg-surface-container-lowest rounded-2xl sm:rounded-3xl p-6 sm:p-8",
    )
    return html


def post_process(filename: str, html: str) -> str:
    if filename == "index.html":
        # Homepage hero: use local workforce image once in first main img
        html = html.replace(
            "taskio2.jpeg",
            "taskio2.jpeg",
        )
        if "taskio2.jpeg" not in html:
            html = re.sub(
                r'(<section class="relative w-full -mt-20[^>]*>.*?<img class="w-full h-full object-cover")[^>]*src="[^"]*"',
                r'\1 src="taskio2.jpeg"',
                html,
                count=1,
                flags=re.DOTALL,
            )
        html = re.sub(
            r'(<div class="lg:col-span-5 relative">\s*<div class="relative w-full aspect-\[4/5\][^>]*>\s*<img class="w-full h-full object-cover") src="[^"]*"',
            r'\1 src="taskio2.jpeg"',
            html,
            count=1,
            flags=re.DOTALL,
        )
        # App download anchor id
        if 'id="download"' not in html:
            html = html.replace(
                "<!-- 11. APP EXPERIENCE -->",
                '<section id="download" class="scroll-mt-24"><!-- download anchor --></section>\n<!-- 11. APP EXPERIENCE -->',
                1,
            )
    if filename == "about.html":
        # Founder portrait
        html = re.sub(
            r'(<section[^>]*id="founder"[^>]*>.*?<img class="w-full h-full object-cover")[^>]*src="[^"]*"',
            r'\1 src="founder.jpeg"',
            html,
            count=1,
            flags=re.DOTALL,
        )
        html = re.sub(
            r'(Meet Our Founder.*?</h2>.*?<img class="w-full h-full object-cover")[^>]*src="[^"]*"',
            r'\1 src="founder.jpeg"',
            html,
            count=1,
            flags=re.DOTALL,
        )
        html = html.replace("founder.jpeg", "founder.jpeg")
        if "founder.jpeg" not in html:
            html = re.sub(
                r'(<img class="w-full h-full object-cover") src="https://[^"]+"',
                r'\1 src="founder.jpeg"',
                html,
                count=1,
            )
    return html


def build():
    modal = load_modal()
    for folder, out_name, page_id, title in PAGE_MAP:
        src = REF / folder / "code.html"
        if not src.exists():
            print(f"SKIP missing {src}")
            continue
        raw = src.read_text(encoding="utf-8")
        main_body = extract_main(raw)
        main_body = fix_links(main_body)
        use_modal = modal if out_name in ("index.html", "partner.html", "professionals.html", "faq.html") else ""
        main_body = normalize_media_frames(main_body)
        page = HEAD.format(title=title, page_id=page_id, main_body=main_body, modal=use_modal)
        page = normalize_media_frames(page)
        page = post_process(out_name, page)
        out_path = ROOT / out_name
        out_path.write_text(page, encoding="utf-8")
        print(f"Wrote {out_path.name}")


def build_faq_from_index():
    backup = ROOT / "index.monolithic.bak.html"
    index = backup if backup.exists() else (ROOT / "index.html")
    index = index.read_text(encoding="utf-8")
  # If index was already rebuilt, read backup - try extract from stitch or grep
    faq_match = re.search(r'(<!-- 17\. FAQ -->.*?</section>)', index, re.DOTALL)
    if not faq_match:
        # try without comment number
        faq_match = re.search(r'(<section class="faq-section[^"]*"[^>]*id="faq".*?</section>)', index, re.DOTALL)
    if not faq_match:
        print("FAQ section not found in index — skip faq.html")
        return
    faq_body = f'<div class="flex flex-col w-full">{faq_match.group(1)}</div>'
    modal = load_modal()
    page = HEAD.format(
        title="FAQ — Taaskio",
        page_id="faq",
        main_body=faq_body,
        modal=modal,
    )
    (ROOT / "faq.html").write_text(page, encoding="utf-8")
    print("Wrote faq.html")


if __name__ == "__main__":
    # Backup monolithic index before first overwrite
    idx = ROOT / "index.html"
    backup = ROOT / "index.monolithic.bak.html"
    if idx.exists() and not backup.exists() and "faq-section" in idx.read_text(encoding="utf-8"):
        backup.write_text(idx.read_text(encoding="utf-8"), encoding="utf-8")
        print("Backed up index.html → index.monolithic.bak.html")
    build_faq_from_index()
    build()
    print("Done.")