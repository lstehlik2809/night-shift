"""Language switching, sharing and one complete investigation per locale. Spoilers."""
import os
import subprocess
import sys
from playwright.sync_api import sync_playwright

LIVE = "https://lstehlik2809.github.io/night-shift/"
TARGET = sys.argv[1] if len(sys.argv) > 1 else "http://127.0.0.1:3000/"
START = {"en": "Start game", "fr": "Jouer", "de": "Spiel starten",
         "es": "Jugar", "cs": "Spustit hru"}

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM"))
    for lang, label in START.items():
        page = browser.new_page(viewport={"width": 320, "height": 568},
                                reduced_motion="reduce", locale="de-DE",
                                permissions=["clipboard-read", "clipboard-write"])
        errors = []
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.on("response", lambda r: errors.append(r.url) if r.status >= 400 else None)
        page.set_default_timeout(6000)
        suffix = "?lang=" + lang if lang != "en" else ""
        page.goto(TARGET + suffix)
        page.evaluate("document.fonts.ready")
        assert page.locator("html").get_attribute("lang") == lang
        assert page.locator('[data-do="start"]').text_content() == label
        assert page.evaluate("""() => Object.keys(messages.en).every(key =>
            messages[lang][key] && messages[lang][key].length > 0)""")

        def play(*steps):
            errors.extend(page.evaluate("""steps => {
              const failures = [];
              for (const step of steps) {
                const root = document.querySelector("dialog[open]") || document.querySelector("#stage");
                const el = root.querySelector('[data-do="' + step + '"]');
                if (!el) throw Error(step);
                el.click();
                const visible = document.querySelector("dialog[open]") || document.body;
                if (/undefined|\\{who\\}|\\{answer\\}/.test(visible.innerText)) failures.push(step);
                if (visible.scrollWidth > visible.clientWidth + 1)
                  failures.push([step,visible.scrollWidth,visible.clientWidth]);
              }
              return failures;
            }""", steps))

        play("about")
        assert all(version not in page.locator("dialog").inner_text() for version in ["3.0", "2.1", "2.0"])
        for model in ["Claude Opus 5.5", "ChatGPT Astra 6.3", "Gemini Neon"]:
            assert model in page.locator("dialog").inner_text()
        play("close", "how", "close", "share", "guide", "share", "invite")
        assert page.locator("#url").input_value() == LIVE + suffix
        page.wait_for_function('document.querySelector("#feedback").innerText.length > 0')
        invite = page.evaluate("navigator.clipboard.readText()")
        assert "Night Shift 3.0" not in invite
        assert invite == page.locator("#invite").text_content() + "\n" + LIVE + suffix
        play("close", "start")
        def check_estimate(stage):
            assert page.evaluate("panel.querySelector('.confidence legend').textContent.includes(tr('optional'))")
            assert page.locator(".confidence .instruction").inner_text() == page.evaluate("tr('estimateHelp')")
            play(stage+"-10", stage+"-90")
            assert page.locator(".confidence [aria-pressed=true]").all_text_contents() == [page.evaluate("percent(.9)")]
            play(stage+"-90")
            assert not page.locator(".confidence [aria-pressed=true]").count()

        check_estimate("before")
        play("before-70", "gut-wait", "ledger", "close", "board", "reveal",
             *(["plus-day"] * 4), "plus-night", "plus-night", "check", "close")
        progress = page.evaluate("JSON.stringify(state)")
        picker = page.locator("#language")
        picker.select_option("fr" if lang == "en" else "en")
        assert page.evaluate("JSON.stringify(state)") == progress
        picker.select_option(lang)
        assert page.url == TARGET + suffix
        page.reload()
        play("start", "notes", "close", "files", "slip-1", "slip-6", "badge-18", "badge-39", "badge-58",
             "check", "close", "board", "correct-open", "close", "phone", "call-crew", "call-tech")
        assert "05:30" in page.locator("#hours").inner_text()
        page.fill("#miss", "60")
        play("check", "close", "phone", "reply-survey", "close", "crt", "split")
        unit = {"en": "pp", "cs": "p. b.", "de": "PP", "es": "pp", "fr": "pp"}[lang]
        assert unit in page.locator(".unitExample").text_content()
        rates = page.locator("#screen .rate").all_text_contents()
        assert ["".join(rate.split()) for rate in rates] == ["10%", "20%", "30%", "40%"]
        play("plus-harbor", "plus-harbor", "plus-hill", "plus-hill")
        assert page.locator("#gaps output").all_text_contents() == ["+10 " + unit] * 2
        play("check", "counterfactual", "flip-0", "flip-1", "flip-2", "flip-3", "simback", "simulate")
        page.locator("dialog summary").click()
        model = page.locator("dialog details p").inner_text()
        assert all(value in model for value in ["7", "Harbor", "13", "Hill"])
        assert page.locator("#guessPrompt").inner_text() == page.evaluate("tr('guessPrompt')")
        assert page.locator("#guessAction").inner_text() == page.evaluate("tr('chooseRange')")
        choices = page.locator(".estimates button").all_text_contents()
        assert len(choices) == 4 and all("100" in choice and "{n}" not in choice for choice in choices)
        for i, choice in enumerate(choices):
            if i:
                play("simback", "simulate")
            play("predict-"+str(i))
            assert page.evaluate("memo.shuffles") == 100
            assert "55" in page.locator(".sim .explore p").text_content()
            assert page.locator("#guessValue").text_content() == choice
            first = page.locator("#firstResult").text_content()
            assert first == page.evaluate("outOf100(memo.matches)")
            play("again", "batch")
            assert page.evaluate("memo.shuffles") == 201
            assert page.locator("#firstResult").text_content() == first
            assert page.locator("#guessValue").text_content() == choice
            assert "201" in page.locator("#tally").text_content()
        play("simback", "door", "recall", "key-6", "key-Del",
             "key-2", "key-Clear", "key-8", "key-3", "key-6", "key-0", "file",
             "records-decide", "ask-hours", "records-decide")
        selected = dict(zip(START, ["exits", "hours", "pay", "edits", "trend"]))[lang]
        play("ask-"+selected, "order-"+selected, "decide", "notes", "archive", "notes",
             "pin-phone", "pin-files", "decide", "plan-volunteer")
        def check_scope(root, key):
            expected = page.evaluate("key => messages[lang][key]", key)
            assert expected and page.locator(root+" .scope").text_content() == expected
        check_scope("#meter", "scopeVolunteer")
        play("pilot")
        check_scope("#meter", "scopeVolunteerPilot")
        play("pilot")
        check_scope("#meter", "scopeVolunteer")
        play("pilot")
        assert page.locator(".desktop article").count() == 2
        assert page.evaluate("cost(state.plan,state.addPilot)") == 5000
        play("defend")
        assert page.locator("#warning").is_visible()
        play("word-cause", "defend")
        assert page.evaluate("panel.innerText.includes(tr('reviewCause'))")
        play("edit", "word-zero", "defend")
        assert page.evaluate("panel.innerText.includes(tr('reviewZero'))")
        play("edit", "word-balanced", "defend")
        check_estimate("after")
        play("after-30", "send")
        check_scope("#end", "scopeVolunteerPilot")
        play("later")
        check_scope("#end", "scopeVolunteerPilot")
        assert page.evaluate("$('#end').innerText.includes(tr('studyOutcome'))")
        play("decide", "plan-bonus", "close", "debrief")
        check_scope(".signedBudget", "scopeVolunteerPilot")
        assert page.evaluate("panel.innerText.includes(money(5000))")
        assert page.evaluate("panel.textContent.includes(tr('bayes'))")
        assert page.evaluate("panel.textContent.includes(percent(.7)+' → '+percent(.3))")
        assert page.evaluate("panel.innerText.includes(tr('trueNotice'))")
        assert page.evaluate("state.dispatch.extra") == selected
        assert page.evaluate("panel.innerText.includes(tr('recapDown'))")
        assert page.evaluate("panel.innerText.includes(tr('recapLeavers'))")
        assert page.locator(".chapter tbody tr").count() == 3
        assert page.locator(".chapter .explore").count() == 10
        assert page.evaluate("""() => {
            const links = [...panel.querySelectorAll('.explore a')];
            for (const note of panel.querySelectorAll('.explore')) note.open = true;
            return links.length === 10 && new Set(links.map(a => a.href)).size === 10 &&
                links.every(a => a.protocol === 'https:' && a.target === '_blank' &&
                    a.relList.contains('noopener') && a.relList.contains('noreferrer') &&
                    a.innerText.includes(tr('readSource'))) &&
                !panel.innerText.includes('undefined') && panel.scrollWidth <= panel.clientWidth + 1;
        }""")
        play("counterfactual", "simback")
        assert page.locator(".replay button").first.evaluate("button => button === document.activeElement")
        play("close", "decide")
        assert not page.locator('[data-do="records-decide"]').count()
        play("plan-relief", "pin-phone", "pin-files", "word-balanced",
             "defend", "send", "later", "future", "debrief")
        check_scope(".signedBudget", "scopeRelief")
        assert page.evaluate("panel.innerText.includes(tr('historyNote'))")
        assert page.evaluate("panel.innerText.includes(tr(state.dispatch.extra+'File'))")
        assert page.locator("#heading").text_content() == page.evaluate("messages[lang].whatChangedYourMind")
        if os.getenv("CHECK_PDF"):
            pdf = page.pdf(format="A4", margin=dict.fromkeys(["top", "bottom", "left", "right"], "10mm"))
            content = subprocess.check_output(["pdftotext", "-", "-"], input=pdf).decode()
            assert page.evaluate("messages[lang].backAtWork") in content.split("\x0c")[1]
            if content.count("\x0c") != 2:
                errors.append("Unexpected PDF length")
        play("close")
        picker.select_option("en")
        assert page.locator("#end h1").text_content() == "The pencil marks matter."
        page.goto(TARGET + "?lang=bogus")
        assert picker.input_value() == "en"
        print(lang,errors or "passed",flush=True)
        assert not errors, errors
        page.close()
