"""Play Night Shift through in a fresh browser, including all endings."""
import os
import sys
from playwright.sync_api import sync_playwright, expect

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM"))
    page = browser.new_page(viewport={"width": 1440, "height": 900},
                            permissions=["clipboard-read", "clipboard-write"])
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.set_default_timeout(15000)
    page.goto(sys.argv[1] if len(sys.argv)>1 else "http://localhost:3000/")

    def click(*names):
        for name in names:
            page.locator(f'[data-do="{name}"]:visible').last.click()

    def screen(w, h):
        page.set_viewport_size({"width": w, "height": h})
        page.wait_for_timeout(200)
        assert page.evaluate("document.body.scrollWidth <= innerWidth")

    def office_image():
        page.locator(".world:not(.waiting)").wait_for()
        assert page.evaluate("document.querySelector('.world img').naturalWidth > 0")

    expect(page.locator("h1 img")).to_have_attribute("alt", "Night Shift")
    screen(390, 844)
    click("how", "close", "share", "copy")
    expect(page.locator("#feedback")).to_have_text("Game link copied.")
    assert page.evaluate("navigator.clipboard.readText()") == "https://lstehlik2809.github.io/night-shift/"
    click("close", "about", "close", "start", "investigate")
    office_image()
    click("door", "close", "board", "check")
    expect(page.locator("#warning")).to_be_visible()
    click("reveal", "reveal", "reveal", *(["plus-day"]*4), "plus-night", "plus-night", "check")
    expect(page.locator(".code strong")).to_have_text("2")
    click("close", "files", "badge-14", "check")
    expect(page.locator("#warning")).to_be_visible()
    click("badge-14", "badge-18", "badge-39", "badge-58", "check", "close")
    page.reload()
    screen(1440, 900)
    click("start")
    office_image()
    expect(page.locator(".mission small")).to_contain_text("2 / 4")
    click("phone", "call-crew", "call-tech")
    page.locator("#miss").fill("60")
    click("check", "close", "crt", "split", "plus-harbor", "plus-harbor",
          "plus-hill", "plus-hill", "check", "door", "recall")
    screen(375, 667)
    click("key-1", "key-2", "key-3", "key-4")
    expect(page.locator("#warning")).to_contain_text("Still locked")
    page.keyboard.type("6213")
    for choice in ["all", "names", "bonus", "test"]:
        click("send-"+choice)
        expect(page.locator(".ending h2")).to_have_text("You caught the train.")
        if choice != "test":
            click("decide")
    click("debrief")
    expect(page.locator("#heading")).to_contain_text("People Analytics")
    click("close", "home", "menu", "reset", "restart", "investigate", "hint", "close")
    expect(page.locator(".mission small")).to_contain_text("0 / 4")
    assert not errors, errors
    print("All four endings passed", page.url)
    browser.close()
