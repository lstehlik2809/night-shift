"""Reproduce the 2.0 review findings and check the new 3.0 decision paths."""
import os
import sys
import subprocess
from playwright.sync_api import sync_playwright

TARGET = sys.argv[1] if len(sys.argv) > 1 else "http://127.0.0.1:3000/"

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM"))
    page = browser.new_page(viewport={"width": 1280, "height": 720}, reduced_motion="reduce")
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.goto(TARGET + "?lang=FR")
    assert page.locator("html").get_attribute("lang") == "fr"
    page.goto(TARGET + "?lang=cs-CZ")
    assert page.locator("html").get_attribute("lang") == "cs"
    page.select_option("#language", "en")
    page.evaluate("document.fonts.ready")

    def play(*steps):
        page.evaluate("""steps => {
          for(const action of steps){
            const root = document.querySelector("dialog[open]") || document.querySelector("#stage");
            const button=root.querySelector('[data-do="'+action+'"]');
            if (!button || button.disabled) throw Error(action);
            button.click();
          }
        }""", steps)

    play("start", "gut-wait", "board", *(["plus-day"]*4), "plus-night", "plus-night", "check",
         "close", "phone", "call-crew", "call-tech")
    page.fill("#miss", "60")
    play("check", "close", "phone", "reply-private", "close", "door")
    page.keyboard.type("8800")
    page.keyboard.press("Enter")
    play("shortcut", "later")
    assert page.locator(".ending h1").text_content() == "Five familiar faces."
    play("debrief")
    assert page.locator(".chapter").count() == 5
    assert page.evaluate("panel.textContent.includes(tr('recapDraft'))")
    assert not page.locator(".signedDraft, .replay, .sentRecords, .belief").count()
    play("close", "resume", "files", "slip-1", "check")
    assert "copy" in page.locator("#warning").text_content()
    play("slip-6", "badge-18", "badge-39", "badge-58", "check", "close", "board",
         "correct-open", "close", "crt", "split", "plus-harbor", "plus-harbor",
         "plus-hill", "plus-hill", "check", "counterfactual")
    original = page.evaluate("JSON.stringify(depotRows)")
    assert page.locator(".slotColumn .ticks").evaluate_all(
        "rows => rows.map(row=>[row.children.length,row.querySelectorAll('.empty').length])"
    ) == [[10, 1], [30, 6], [30, 9], [10, 4]]
    for group, (small, large) in enumerate([(0, 1), (3, 2)]):
        counter = page.locator(f"#slots-{group} b")
        assert counter.text_content().endswith("= +10 pts")
        play(f"flip-{small}")
        assert counter.text_content().endswith("= 0 pts")
        play(f"flip-{large}")
        assert counter.text_content().endswith("= +6.7 pts")
        assert page.locator(".ticks .changed").count() == 1
        play(f"flip-{large}")
        assert counter.text_content().endswith("= +10 pts")
        assert page.locator(".ticks .changed").count() == 0
    assert page.evaluate("JSON.stringify(depotRows)") == original

    page.reload()
    play("start", "notes")
    assert page.locator(".report s").count() == 3
    play("close")
    for clue in ["board", "files", "phone", "crt"]:
        play(clue, "review-"+clue)
        if clue == "board":
            assert page.locator("output").all_text_contents() == ["20", "10"]
        elif clue == "files":
            assert page.locator(".slips [aria-pressed=true]").count() == 2
            assert page.locator(".badges [aria-pressed=true]").all_text_contents() == ["18","39","58"]
        elif clue == "phone":
            assert page.locator("#miss").input_value() == "60"
        else:
            assert page.locator("#gaps").is_visible()
            assert page.locator("output").all_text_contents() == ["+10 pts", "+10 pts"]
        play("findings", "close")
    for code in ["8800", "8860"]:
        play("door")
        page.keyboard.type(code)
        page.keyboard.press("Enter")
        assert "five transfers" in page.locator("dialog").inner_text()
        play("shortcut", "later")
        assert "Finance lays your notes" in page.locator(".ending").inner_text()
        play("resume")
    play("door")
    page.keyboard.type("83601")
    assert page.locator(".fields strong").all_text_contents() == ["8","3","6 0"]
    page.keyboard.press("Delete")
    assert page.locator("#pin0").text_content() == "_"
    page.keyboard.type("8360")
    page.keyboard.press("Enter")
    assert page.evaluate("""() => [...document.querySelectorAll('.plans button')].length === 4 &&
      [...document.querySelectorAll('.plans button')].every(b=>
        b.getBoundingClientRect().bottom <= document.querySelector('dialog').getBoundingClientRect().bottom)""")
    play("plan-bonus", "pin-files", "pin-board", "decide", "plan-test")
    assert page.locator(".pin[aria-pressed=true]").count() == 0
    play("pin-board", "pin-phone", "word-balanced", "defend", "send")
    assert "Dispatch has the list" in page.locator(".ending").inner_text()
    play("later")
    if os.getenv("CHECK_PDF"):
        assert subprocess.check_output(["pdftotext","-","-"],input=page.pdf(format="A4")).strip()

    for locale in ["en","fr","de","es","cs"]:
        page.select_option("#language",locale)
        total = page.evaluate("""() => {
          const check=(ok,message)=>{if(!ok) throw Error(message)};
          function click(action){
            const root=document.querySelector('dialog[open]') || document.querySelector('#end');
            root.querySelector('[data-do="'+action+'"]').click();
          }
          let count=0;
          for(const plan of ['bonus','test','relief','volunteer'])
          for(const pair of ['board files','board phone','board crt','files phone','files crt','phone crt'])
          for(const reply of ['send','insist']){
            click('decide'); click('plan-'+plan);
            for(const k of state.pins.slice()) click('pin-'+k);
            const keys=pair.split(' ');
            for(const k of keys) click('pin-'+k);
            click('word-balanced');click('defend');
            const challenge=objection(plan,keys);
            const needs={reason:'files',count:'files',sample:'phone',cause:'crt',noise:'crt'};
            if(needs[challenge]) check(keys.includes(needs[challenge]),plan+pair+challenge);
            if(['budget','reason'].includes(challenge))check(plan==='bonus',challenge);
            if(challenge==='trial')check(plan==='test',challenge);
            if(challenge==='rest')check(plan==='volunteer',challenge);
            check(challenge===objection(plan,keys.slice().reverse()),'pin order');
            check(panel.innerText.includes(tr('privacyEcho')),'missing privacy callback');
            click(reply);click('later');
            check(state.ending===plan && state.sent.join(' ')===pair,plan+pair);
            check(document.querySelector('.ending').innerText.includes(
              tr(reply==='send'?'trustOpen':'trustClosed')),'privacy outcome');
            click('future');
            check(panel.innerText.includes(tr('futureQuestion')),plan);
            click('debrief');
            check(!/undefined|\\{who\\}|\\{answer\\}/.test(panel.innerText),plan+pair);
            const [,question,answer] = objections[challenge];
            check(panel.textContent.includes(question),'missing question');
            check(panel.textContent.includes(answer)===(reply==='send'),'reply mismatch');
            check(panel.textContent.includes(tr(pairFindings[pairId(keys)])),'pair finding');
            check(panel.textContent.includes(outcomeStory()),'outcome');
            check(panel.querySelectorAll('.skillList li').length===(reply==='send'?6:5),'skills');
            click('close');
            count++;
          }
          return count;
        }""")
        assert total == 48
        print(locale, total, "decision paths passed")
    assert not errors, errors
    browser.close()
