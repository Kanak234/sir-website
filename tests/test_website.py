from pathlib import Path
import re
import xml.etree.ElementTree as ET
import pytest

REPO_ROOT = Path(__file__).resolve().parent.parent
SITE_DIR = REPO_ROOT / "ranjan-coding-classes" / "ranjan-coding-classes"


def test_root_redirect_exists_and_points_to_site():
    root_index = REPO_ROOT / "index.html"
    assert root_index.exists(), "Root index.html redirect must exist"
    content = root_index.read_text(encoding="utf-8")
    assert "ranjan-coding-classes/ranjan-coding-classes/index.html" in content


def test_main_index_structure_and_meta():
    main_index = SITE_DIR / "index.html"
    assert main_index.exists(), "Main index.html must exist"
    content = main_index.read_text(encoding="utf-8")

    assert "<!doctype html>" in content.lower()
    assert 'lang="en"' in content.lower()
    assert 'charset="utf-8"' in content.lower()
    assert 'name="viewport"' in content.lower()
    assert "Ranjan Coding Classes" in content


def test_css_files_exist_and_non_empty():
    main_index = SITE_DIR / "index.html"
    content = main_index.read_text(encoding="utf-8")
    css_links = re.findall(r'<link[^>]+rel=["\']stylesheet["\'][^>]+href=["\']([^"\']+)["\']', content, re.I)
    assert len(css_links) > 0

    for link in css_links:
        if not link.startswith(("http://", "https://")):
            css_file = SITE_DIR / link
            assert css_file.exists(), f"CSS file {link} must exist"
            assert css_file.stat().st_size > 0, f"CSS file {link} must not be empty"


def test_js_files_exist_and_non_empty():
    main_index = SITE_DIR / "index.html"
    content = main_index.read_text(encoding="utf-8")
    js_scripts = re.findall(r'<script[^>]+src=["\']([^"\']+)["\']', content, re.I)
    assert len(js_scripts) > 0

    for script in js_scripts:
        if not script.startswith(("http://", "https://")):
            js_file = SITE_DIR / script
            assert js_file.exists(), f"JS file {script} must exist"
            assert js_file.stat().st_size > 0, f"JS file {script} must not be empty"


def test_image_assets_exist_and_non_empty():
    main_index = SITE_DIR / "index.html"
    content = main_index.read_text(encoding="utf-8")
    img_sources = re.findall(r'<img[^>]+src=["\']([^"\']+)["\']', content, re.I)
    assert len(img_sources) > 0

    for src in img_sources:
        if not src.startswith(("http://", "https://", "data:")):
            img_file = SITE_DIR / src
            assert img_file.exists(), f"Image file {src} must exist"
            assert img_file.stat().st_size > 0, f"Image file {src} must not be empty"


def test_svg_assets_are_valid_xml():
    assets_dir = SITE_DIR / "assets"
    assert assets_dir.exists(), "Assets directory must exist"
    svg_files = list(assets_dir.glob("*.svg"))
    assert len(svg_files) > 0, "Must have SVG assets"

    for svg_file in svg_files:
        tree = ET.parse(svg_file)
        root = tree.getroot()
        assert root.tag.endswith("svg"), f"{svg_file.name} root tag must be svg"


def test_course_offerings_and_contact_details():
    main_index = SITE_DIR / "index.html"
    content = main_index.read_text(encoding="utf-8")
    for course in ["BCA", "B.Tech", "MCA", "C", "C++", "Java", "Python"]:
        assert course in content, f"Expected course {course} in page"

    assert "7979895798" in content, "Expected contact phone in page"
    assert "Hazaribagh" in content, "Expected location in page"
