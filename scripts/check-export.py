from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urljoin, urlsplit
from xml.etree import ElementTree

ROOT = Path("out")
ORIGIN = "https://www.maheshnatham.tech"

class Page(HTMLParser):
    def __init__(self, file):
        super().__init__()
        self.links, self.ids, self.headings, self.canonical = [], set(), 0, []
        self.feed(file.read_text(encoding="utf-8"))

    def handle_starttag(self, tag, fields):
        a = dict(fields)
        if a.get("id"):
            self.ids.add(a["id"])
        if tag == "h1": self.headings += 1
        if tag in {"a", "link", "script", "img"}:
            self.links.append(a.get("href") or a.get("src") or "")
        if tag == "link" and a.get("rel") == "canonical":
            self.canonical.append(a.get("href"))

def route_file(path):
    rel = Path(unquote(path).lstrip("/"))
    assert ".." not in rel.parts, path
    f = ROOT / rel
    return f / "index.html" if f.is_dir() else f

pages = {file: Page(file) for file in ROOT.rglob("index.html") if not any(part.startswith("_") or part == "404" for part in file.relative_to(ROOT).parts)}
assert ROOT / "index.html" in pages
assert ROOT / "blog/index.html" in pages
assert len(list(ROOT.glob("work/*/index.html"))) >= 6
assert (ROOT / "404.html").is_file()
assert (ROOT / "robots.txt").is_file()
assert (ROOT / "images/og.png").is_file()
assert (ROOT / ".nojekyll").is_file()

for f, page in pages.items():
    parent = f.parent.relative_to(ROOT)
    current = ORIGIN + "/" + (str(parent) + "/" if parent.parts else "")
    assert page.headings == 1, (f, page.headings)
    assert page.canonical == [current], (f, page.canonical, current)
    for link in filter(None, page.links):
        target = urlsplit(urljoin(current, link))
        if target.scheme not in {"http", "https"} or target.netloc != urlsplit(ORIGIN).netloc:
            continue
        path = route_file(target.path)
        assert path.is_file(), (f, link, path)
        if target.fragment and path in pages:
            assert unquote(target.fragment) in pages[path].ids, (f, link)

sitemap = ElementTree.parse(ROOT / "sitemap.xml")
urls = {element.text for element in sitemap.findall(".//{*}loc")}
assert len(urls) == len(pages), (len(urls), len(pages))
assert all(route_file(urlsplit(url).path) in pages for url in urls), urls
print(f"Validated {len(pages)} pages, internal links and assets, search metadata and sitemap.")
