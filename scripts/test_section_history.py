"""Offline Chromium regression: pip install playwright; playwright install chromium.

Run with: python scripts/test_section_history.py
"""
import os
from pathlib import Path
from urllib.parse import urlsplit

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
ORIGIN = "https://deli.test"


def serve(route):
    url = urlsplit(route.request.url)
    if url.netloc != "deli.test":
        route.abort()
        return
    path = (ROOT / (url.path.lstrip("/") or "index.html")).resolve()
    if not path.is_relative_to(ROOT) or not path.is_file():
        route.fulfill(status=404, body="")
        return
    route.fulfill(path=path)


def check(browser, width, motion):
    context = browser.new_context(
        viewport={"width": width, "height": 800}, reduced_motion=motion,
        service_workers="block",
    )
    try:
        context.route("**/*", serve)
        page = context.new_page()
        page.goto(ORIGIN + "/privacy.html")
        page.goto(ORIGIN + "/")
        def in_view(name):
            page.wait_for_function(
                "id => { const r = document.getElementById(id).getBoundingClientRect(); "
                "return r.bottom > 0 && r.top < innerHeight; }", arg=name, timeout=3000,
            )
            return True

        scrollbox = page.locator("#scroller" if width <= 960 else "html")
        behavior = scrollbox.evaluate("el => getComputedStyle(el).scrollBehavior")
        assert behavior == ("auto" if motion == "reduce" else "smooth")

        def section(name):
            if width <= 960:
                page.locator("#burger").press("Enter")
            page.locator(f'#nav a[href="#{name}"]').press("Enter")
            page.wait_for_url(ORIGIN + "/#" + name)
            assert page.evaluate("document.activeElement.id") == name
            assert in_view(name), f"{name} outside the viewport"
        section("menu")
        section("contacts")
        page.go_back()
        assert page.url == ORIGIN + "/#menu", ("Back skipped the menu", page.url)
        assert in_view("menu")
        page.wait_for_function("document.activeElement.id === 'menu'")
        page.go_forward()
        assert page.url == ORIGIN + "/#contacts", ("Forward lost contacts", page.url)
        assert in_view("contacts")
        page.wait_for_function("document.activeElement.id === 'contacts'")
        page.locator(".logo").click()
        assert page.url == ORIGIN + "/#top", ("Home kept previous section", page.url)
        assert in_view("top")
        page.reload()
        assert in_view("top"), "Home did not survive reload"
        page.go_back()
        assert page.url == ORIGIN + "/#contacts"
        print(f"{width}px {motion}: section history, home and reload OK")
    finally:
        context.close()


if __name__ == "__main__":
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.environ.get("CHROMIUM_PATH"))
        try:
            for viewport, motion in ((390, "reduce"), (1280, "reduce"), (390, "no-preference")):
                check(browser, viewport, motion)
            with browser.new_context(java_script_enabled=False, reduced_motion="reduce",
                                     viewport={"width": 390, "height": 800}) as ctx:
                ctx.route("**/*", serve)
                page = ctx.new_page()
                page.goto(ORIGIN + "/")
                assert not page.locator("#burger").is_visible()
                for name in ("menu", "contacts"):
                    page.locator(f'#nav a[href="#{name}"]').click()
                    page.wait_for_url(ORIGIN + "/#" + name)
                page.go_back()
                assert page.url == ORIGIN + "/#menu"
                print("390px without JavaScript: native links and Back OK")
        finally:
            browser.close()