from __future__ import annotations

import json
import re
import sys
import unicodedata
import xml.etree.ElementTree as ET
import zipfile
from dataclasses import dataclass
from datetime import datetime, timedelta
from pathlib import Path


PROJECT_ROOT = Path(__file__).resolve().parents[1]
DEFAULT_WORKBOOK_CANDIDATES = [
    Path("/Users/miguel/Downloads/Polped_SEO_GEO_Blog_Calendar_UPDATED_to_2027.xlsx"),
    Path("/Users/miguel/Downloads/Polped_SEO_GEO_Blog_Calendar_to_2027.xlsx"),
]
OUTPUT_FILE = PROJECT_ROOT / "src/blog/data/generated/polped-seo-geo-calendar.ts"
SHEET_NAME = "Blog Calendar"
XML_NS = {"a": "http://schemas.openxmlformats.org/spreadsheetml/2006/main"}


@dataclass
class WorkbookSheetRef:
    name: str
    target: str


def slugify(value: str) -> str:
    normalized = unicodedata.normalize("NFD", value.lower())
    without_marks = "".join(ch for ch in normalized if unicodedata.category(ch) != "Mn")
    return re.sub(r"[^a-z0-9]+", "-", without_marks).strip("-")


def excel_serial_to_date(serial: str) -> str:
    base = datetime(1899, 12, 30)
    resolved = base + timedelta(days=float(serial))
    return resolved.strftime("%Y-%m-%d")


def default_workbook_path() -> Path:
    for candidate in DEFAULT_WORKBOOK_CANDIDATES:
        if candidate.exists():
            return candidate

    return DEFAULT_WORKBOOK_CANDIDATES[0]


def read_shared_strings(archive: zipfile.ZipFile) -> list[str]:
    if "xl/sharedStrings.xml" not in archive.namelist():
        return []

    root = ET.fromstring(archive.read("xl/sharedStrings.xml"))
    return [
        "".join((node.text or "") for node in item.findall(".//a:t", XML_NS))
        for item in root.findall("a:si", XML_NS)
    ]


def read_sheet_refs(archive: zipfile.ZipFile) -> dict[str, WorkbookSheetRef]:
    workbook = ET.fromstring(archive.read("xl/workbook.xml"))
    rels = ET.fromstring(archive.read("xl/_rels/workbook.xml.rels"))
    relationships = {
        rel.attrib["Id"]: rel.attrib["Target"]
        for rel in rels.findall("{http://schemas.openxmlformats.org/package/2006/relationships}Relationship")
    }

    refs: dict[str, WorkbookSheetRef] = {}

    for sheet in workbook.findall("a:sheets/a:sheet", XML_NS):
        relationship_id = sheet.attrib["{http://schemas.openxmlformats.org/officeDocument/2006/relationships}id"]
        target = relationships[relationship_id].lstrip("/")
        normalized_target = target if target.startswith("xl/") else f"xl/{target}"

        if not normalized_target.startswith("xl/worksheets/"):
            continue

        refs[sheet.attrib["name"]] = WorkbookSheetRef(name=sheet.attrib["name"], target=normalized_target)

    return refs


def read_sheet_rows(workbook_path: Path, sheet_name: str) -> list[list[str]]:
    with zipfile.ZipFile(workbook_path) as archive:
        shared_strings = read_shared_strings(archive)
        sheet_refs = read_sheet_refs(archive)
        sheet_ref = sheet_refs[sheet_name]
        sheet_root = ET.fromstring(archive.read(sheet_ref.target))
        rows: list[list[str]] = []

        for row in sheet_root.findall("a:sheetData/a:row", XML_NS):
            row_values: list[str] = []
            for cell in row.findall("a:c", XML_NS):
                value_node = cell.find("a:v", XML_NS)
                if value_node is None:
                    row_values.append("")
                    continue

                if cell.attrib.get("t") == "s":
                    row_values.append(shared_strings[int(value_node.text)])
                else:
                    row_values.append(value_node.text or "")

            rows.append(row_values)

        return rows


def map_row(headers: list[str], row: list[str]) -> dict[str, str]:
    return {header: row[index] if index < len(row) else "" for index, header in enumerate(headers)}


def unique_slug(title: str, source: dict[str, str], used: set[str], publish_date: str) -> str:
    candidates = [
        slugify(title),
        slugify(f"{title} {source.get('Customer Vertical', '')}"),
        slugify(f"{title} {source.get('Topic Cluster', '')}"),
        slugify(f"{title} {source.get('Customer Vertical', '')} {source.get('Topic Cluster', '')}"),
        slugify(f"{title} {publish_date}"),
        slugify(f"{title} {source.get('ID', '')}"),
    ]

    for candidate in candidates:
        if candidate and candidate not in used:
            used.add(candidate)
            return candidate

    suffix = 2
    base = slugify(title) or slugify(source.get("ID", "")) or "polped-article"
    while f"{base}-{suffix}" in used:
        suffix += 1

    resolved = f"{base}-{suffix}"
    used.add(resolved)
    return resolved


def validate_title_length(title: str, article_id: str) -> None:
    if len(title) > 40:
        raise ValueError(f'{article_id} has a title longer than 40 characters: "{title}"')


def convert_rows(rows: list[list[str]]) -> list[dict[str, object]]:
    headers = rows[0]
    entries: list[dict[str, object]] = []
    used_slugs: set[str] = set()

    for sequence, row in enumerate(rows[1:], start=1):
        source = map_row(headers, row)
        title = source["Blog Title (<40)"].strip()
        publish_date = excel_serial_to_date(source["Publish Date"])
        publish_time = "08:00"
        validate_title_length(title, source["ID"].strip())

        entry = {
            "sequence": sequence,
            "id": source["ID"].strip(),
            "slug": unique_slug(title, source, used_slugs, publish_date),
            "title": title,
            "publishDate": publish_date,
            "publishTime": publish_time,
            "month": source.get("Month", "").strip(),
            "quarter": source.get("Quarter", "").strip(),
            "funnel": source["Funnel"].strip(),
            "persona": source["ICP / Persona"].strip(),
            "vertical": source["Customer Vertical"].strip(),
            "topicCluster": source["Topic Cluster"].strip(),
            "titleLength": len(title),
            "primaryKeyword": source["Primary Keyword"].strip(),
            "searchIntent": source["Search Intent"].strip(),
            "cta": source["CTA"].strip(),
            "offerFit": source["Offer Fit"].strip(),
            "contentBrief": source["Content Brief"].strip(),
        }
        entries.append(entry)

    return entries


def write_typescript(entries: list[dict[str, object]]) -> None:
    OUTPUT_FILE.parent.mkdir(parents=True, exist_ok=True)
    file_contents = "\n".join(
        [
            "import type { SeoGeoCalendarEntry } from '@/blog/types';",
            "",
            "export const seoGeoCalendarEntries: SeoGeoCalendarEntry[] = "
            + json.dumps(entries, indent=2, ensure_ascii=False)
            + ";",
            "",
        ]
    )
    OUTPUT_FILE.write_text(file_contents, encoding="utf-8")


def main() -> int:
    workbook_path = Path(sys.argv[1]).expanduser() if len(sys.argv) > 1 else default_workbook_path()

    if not workbook_path.exists():
        print(f"Workbook not found: {workbook_path}", file=sys.stderr)
        return 1

    rows = read_sheet_rows(workbook_path, SHEET_NAME)
    entries = convert_rows(rows)
    write_typescript(entries)

    print(
        f"Wrote {len(entries)} SEO/GEO calendar entries to {OUTPUT_FILE.relative_to(PROJECT_ROOT)} "
        f"from {entries[0]['publishDate']} to {entries[-1]['publishDate']}"
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
