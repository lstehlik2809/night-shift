"""Night Shift 3.0 browser regression test. Contains spoilers."""
import os
import subprocess
import sys
from itertools import combinations
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

LIVE = "https://lstehlik2809.github.io/night-shift/"
TARGET = sys.argv[1] if len(sys.argv) > 1 else "http://127.0.0.1:3000/"
KEY = "northline.night.v3"
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM"))
    page = browser.new_page(viewport={"width": 1440, "height": 900},
                            permissions=["clipboard-read", "clipboard-write"])
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.on("response", lambda r: errors.append(r.url) if r.status >= 400 else None)
    page.set_default_timeout(12000)
    page.goto(TARGET)
    heading = page.locator("#heading")

    def click(*names):
        for name in names:
            page.locator(f'[data-do="{name}"]:visible').last.click()

    def screen(w, h):
        page.set_viewport_size({"width": w, "height": h})
        page.wait_for_timeout(150)
        assert page.evaluate("document.body.scrollWidth <= innerWidth")

    def check_layout(label):
        page.wait_for_timeout(210)
        assert page.evaluate("""() => {
            const p=document.querySelector('dialog');
            return document.body.scrollWidth <= innerWidth &&
                (!p.open || p.scrollWidth <= p.clientWidth + 1)
        }"""), label
        if os.getenv("AXE_PATH"):
            if not page.evaluate("!!window.axe"):
                page.add_script_tag(path=os.environ["AXE_PATH"])
            issues = page.evaluate("""async () => (await axe.run()).violations.map(v =>
                [v.id,v.impact,v.nodes.map(n => n.target)])""")
            print(label, issues, flush=True)

    def state():
        return page.evaluate("key=>JSON.parse(localStorage.getItem(key))", KEY)

    def assert_print():
        if os.environ.get("CHECK_PDF"):
            pdf = page.pdf(format="A4", margin=dict(top="10mm", bottom="10mm",
                                                   left="10mm", right="10mm"))
            content = subprocess.check_output(["pdftotext", "-", "-"], input=pdf)
            assert b"Back at work" in content and b"What changed your mind?" in content
            assert content.count(b"\x0c") == 2
            Path(os.environ["CHECK_PDF"]).write_bytes(pdf)

    def office_image():
        page.locator(".world:not(.waiting)").wait_for()
        assert page.evaluate("document.querySelector('.world img').naturalWidth > 0")
        expect(page.locator("h1:visible")).to_contain_text("Dispatch office")

    def board():
        click("board", "check")
        expect(page.locator("#warning")).to_be_visible()
        click(*(["plus-day"]*4), "check")
        expect(page.locator("#warning")).to_contain_text("Day is right")
        click("plus-night", "plus-night", "check")

    def files():
        click("files", "badge-14", "check")
        expect(page.locator("#warning")).to_be_visible()
        check_layout("files")
        click("badge-14", "slip-1", "slip-6", "badge-18", "check")
        expect(page.locator("#warning")).to_contain_text("no slip")
        click("badge-39", "badge-58", "check")
        expect(page.locator(".correction")).to_contain_text("3 resigned")

    def phone(response):
        click("phone", "call-crew")
        page.locator("#miss").fill("60")
        click("check")
        expect(page.locator("#warning")).to_be_visible()
        click("call-tech", "check", "phone")
        expect(heading).to_contain_text("90%")
        click("reply-"+response, "close")
        assert state()["reply"] == response

    expect(page).to_have_title("Night Shift · A People Analytics Escape Room")
    expect(page.locator("h1 img")).to_have_attribute("alt", "Night Shift")
    check_layout("home")
    assert page.evaluate("!sound && !audio")
    click("sound")
    page.wait_for_function("sound && audio.state === 'running'")
    # Headless tabs do not consistently change visibility when focus moves.
    def visibility(hidden):
        page.evaluate("""hidden => {
            Object.defineProperty(document, 'hidden', {value: hidden, configurable: true});
            document.dispatchEvent(new Event('visibilitychange'));
        }""", hidden)

    visibility(True)
    page.wait_for_function("sound && audio.state === 'suspended'")
    visibility(False)
    page.wait_for_function("sound && audio.state === 'running'")
    click("sound")
    page.wait_for_function("!sound && audio.state === 'suspended'")
    visibility(True)
    visibility(False)
    assert page.evaluate("!sound && audio.state === 'suspended'")
    page.evaluate("delete document.hidden")
    screen(390, 844)
    click("how", "close", "share", "copy")
    expect(page.locator("#feedback")).to_have_text("Game link copied.")
    assert page.evaluate("navigator.clipboard.readText()") == LIVE
    click("close", "about")
    expect(page.locator("#panel")).to_contain_text("Claude Opus 5.5")
    expect(page.locator("#panel")).to_contain_text("ChatGPT Astra 6.3")
    click("close", "start")
    check_layout("brief")
    click("gut-yes")
    office_image()
    check_layout("office")
    click("door", "close", "hint")
    assert not state()["hints"]
    click("help-crt", "split")
    expect(page.locator("#tip")).to_contain_text("Within each row")
    click("reveal", "reveal")
    page.locator("dialog").evaluate("e => e.scrollTop = e.scrollHeight")
    expect(page.locator("dialog [data-do=close]")).to_be_in_viewport(ratio=1)
    check_layout("terminal")
    click("close")
    files()
    click("close")
    phone("private")
    click("door")
    page.keyboard.type("8800")
    click("file")
    expect(page.locator('[data-do="shortcut"]')).to_have_text("Sign the false count")
    click("shortcut")
    expect(page.locator(".ending h1")).to_have_text("You caught the train.")
    click("later")
    expect(page.locator(".ending h1")).to_have_text("Your name is on the report.")
    click("resume")
    page.reload()
    screen(1440, 900)
    click("start")
    office_image()
    assert state()["gut"] == "yes" and len(state()["found"]) == 2
    board()
    click("board", "correct-day")
    expect(page.locator("#warning")).to_be_visible()
    click("correct-open", "close", "crt", "split", "minus-harbor")
    expect(page.locator("#harbor")).to_have_text("-5 pp")
    click("plus-harbor", "plus-harbor", "plus-harbor", "plus-hill", "plus-hill",
          "check", "counterfactual", "flip-1", "flip-3")
    check_layout("one-slot change")
    click("simback", "simulate")
    check_layout("prediction")
    click("predict-1", "batch")
    expect(page.locator("#draw")).to_contain_text("200")
    assert page.locator(".ticks i").count() == 80
    check_layout("simulation")
    click("simback", "door", "recall")
    screen(320, 568)
    check_layout("gate")
    click("key-1", "key-2", "key-3", "key-4", "file")
    expect(page.locator("#warning")).to_be_visible()
    page.keyboard.type("8360")
    click("file")
    check_layout("decision")
    screen(375, 667)
    endings = {"test": "The trial has a blind spot.", "bonus": "The payment landed.",
               "volunteer": "One shift at a time.", "relief": "The pencil marks matter."}
    objections = set()
    for plan, expected in endings.items():
        click("plan-"+plan)
        if plan == "test":
            click("defend")
            expect(page.locator("#warning")).to_be_visible()
            click("pin-board", "pin-phone", "pin-files")
            expect(page.locator("#warning")).to_be_visible()
            check_layout("make the case")
        for a,b in combinations(["board", "files", "phone", "crt"], 2):
            for key in state()["pins"]:
                if key not in (a, b):
                    click("pin-"+key)
            for key in (a, b):
                if key not in state()["pins"]:
                    click("pin-"+key)
            click("word-balanced", "defend")
            objections.add(page.locator(".letter p").last.inner_text())
            if (a,b) != ("phone", "crt"):
                click("edit")
        click("insist" if plan == "test" else "send", "later")
        expect(page.locator(".ending h1")).to_have_text(expected)
        expect(page.locator(".compare")).to_contain_text("Fund the bonus")
        assert bool(page.locator(".unanswered").count()) == (plan == "test")
        check_layout(plan)
        click("debrief")
        if plan == "relief":
            # Stay offline for this test. Only the new tab gets the stubbed article.
            page.locator(".explore summary").first.click()
            link = page.locator(".explore a").first
            url = link.get_attribute("href")
            page.context.route(url, lambda route: route.fulfill(content_type="text/html", body="<p>Article</p>"))
            saved = state()
            with page.expect_popup() as popup:
                link.click()
            article = popup.value
            article.wait_for_load_state()
            assert article.url == url and article.evaluate("!window.opener && !document.referrer")
            article.close()
            assert state() == saved and page.locator("dialog[open] .explore[open]").count() == 1
            check_layout("reading")
        assert_print()
        click("close")
        if plan != "relief":
            click("decide")
    assert len(objections) == 9
    page.reload()
    click("start")
    expect(page.locator(".ending h1")).to_have_text(endings["relief"])
    screen(844,390)
    click("reset", "restart", "gut-no")
    assert not state()["found"]
    board()
    click("close")
    files()
    click("board", "correct-open", "close")
    phone("survey")
    click("home", "menu", "reset", "restart", "gut-wait")
    phone("pay")
    assert not errors, errors
    print("All five endings, all 24 evidence pairs across plans and both roster orders passed", page.url)
    browser.close()
