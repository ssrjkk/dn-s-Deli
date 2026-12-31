"""Validate the tracked site and its downloads without network or dependencies."""

import json
import re
import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit
from xml.etree import ElementTree

ROOT = Path(__file__).resolve().parents[1]
HOST = "dikmansdeli.ru"
PAGES = ("index.html", "privacy.html", "404.html")
DOWNLOADS = {
    "docs/dikmans-deli-menu.pdf": b"%PDF-",
    "docs/dikmans-deli-declaration.pdf": b"%PDF-",
    "dikmans-deli-horeca.pdf": b"%PDF-",
    "dikmans-price-2026.xlsx": b"PK\x03\x04",
}


class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = set()
        self.duplicates = set()
        self.urls = set()
        self.json_ld = []
        self.collect_json_ld = False
        self.in_style = False
        self.in_lead_form = False
        self.lead_controls = []

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "form" and attrs.get("id") == "zayavka":
            self.in_lead_form = True
        if self.in_lead_form and tag in ("input", "textarea", "select", "button"):
            self.lead_controls.append((attrs.get("name") or attrs.get("type"), "disabled" in attrs))
        if tag == "style":
            self.in_style = True
        if identifier := attrs.get("id"):
            if identifier in self.ids:
                self.duplicates.add(identifier)
            self.ids.add(identifier)
        for key in ("href", "src"):
            if attrs.get(key):
                self.urls.add(attrs[key])
        for key in ("srcset", "imagesrcset"):
            for candidate in (attrs.get(key) or "").split(","):
                if candidate.strip():
                    self.urls.add(candidate.split()[0])
        if tag == "meta" and (
            attrs.get("property") == "og:image" or attrs.get("name") == "twitter:image"
        ) and attrs.get("content"):
            self.urls.add(attrs["content"])
        if tag == "script" and attrs.get("type") == "application/ld+json":
            self.json_ld.append("")
            self.collect_json_ld = True

    def handle_endtag(self, tag):
        if tag == "form":
            self.in_lead_form = False
        if tag == "script":
            self.collect_json_ld = False
        elif tag == "style":
            self.in_style = False

    def handle_data(self, data):
        if self.collect_json_ld:
            self.json_ld[-1] += data
        elif self.in_style:
            self.urls.update(re.findall(r"""url\(\s*['"]?([^'"\s)]+)""", data))


def main():
    errors = []
    pages = {}
    for filename in PAGES:
        try:
            source = (ROOT / filename).read_text(encoding="utf-8")
        except (OSError, UnicodeError) as exc:
            errors.append(f"{filename}: {exc}")
            continue
        page = pages[filename] = Page()
        page.feed(source)
        page.close()
        if filename == "index.html":
            # Without the submit handler, HTML defaults to GET (private values
            # in the URL/history/logs). The fields must be disabled until JS
            # has installed the mailto-only handler.
            expected = {"name", "phone", "type", "msg", "submit"}
            if {name for name, disabled in page.lead_controls if disabled} != expected:
                errors.append("lead form controls must be disabled before its submit handler initializes")
        for duplicate in sorted(page.duplicates):
            errors.append(f"{filename}: duplicate ID {duplicate!r}")

    link_count = 0
    for filename, page in pages.items():
        for value in sorted(page.urls):
            url = urlsplit(value)
            if url.scheme.lower() not in ("", "https", "http") or (
                url.netloc and url.hostname not in (HOST, "www." + HOST)
            ):
                continue
            link_count += 1
            path = unquote(url.path).lstrip("/")
            if not url.path:
                name = filename
            elif not path or path == ".":
                name = "index.html"
            else:
                name = path + "index.html" if path.endswith("/") else path
            target = (ROOT / name).resolve()
            fragment = unquote(url.fragment)
            if not target.is_relative_to(ROOT) or not target.is_file():
                errors.append(f"{filename}: broken local reference {value!r}")
            elif fragment and name in pages and fragment not in pages[name].ids:
                errors.append(f"{filename}: missing fragment in {value!r}")
        for document in page.json_ld:
            try:
                json.loads(document)
            except ValueError as exc:
                errors.append(f"{filename}: invalid JSON-LD: {exc}")

    for filename, signature in DOWNLOADS.items():
        try:
            with (ROOT / filename).open("rb") as file:
                if file.read(len(signature)) != signature:
                    errors.append(f"{filename}: invalid document signature")
        except OSError as exc:
            errors.append(f"{filename}: {exc}")

    try:
        root = ElementTree.parse(ROOT / "sitemap.xml").getroot()
        locations = [node.text for node in root.findall(".//{*}loc")]
        if "https://dikmansdeli.ru/" not in locations:
            errors.append("sitemap.xml: homepage is missing")
    except (OSError, ElementTree.ParseError) as exc:
        errors.append(f"sitemap.xml: {exc}")

    if errors:
        print("\n".join(errors), file=sys.stderr)
        return 1
    print(f"Validated {len(pages)} pages, {link_count} references and {len(DOWNLOADS)} downloads.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
