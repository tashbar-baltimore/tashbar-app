"""Real browser viewport regression; run from repo root with local HTTP server."""
import os, json
from playwright.sync_api import sync_playwright
URL=os.environ.get("ORBITAL_URL","http://127.0.0.1:8874/v2/app/lab/orbital-expedition/index.html")
sizes=[(1366,768),(390,844),(911,512),(1024,576),(260,563)]
with sync_playwright() as p:
    opts={"headless":True}
    if os.environ.get("ORBITAL_CHROMIUM"):
        opts["executable_path"]=os.environ["ORBITAL_CHROMIUM"]
    browser=p.chromium.launch(**opts)
    for w,h in sizes:
        page=browser.new_page(viewport={"width":w,"height":h},has_touch=w<651,is_mobile=w<651,device_scale_factor=1)
        errors=[];page.on("pageerror",lambda e:errors.append(str(e)))
        def state(): return page.evaluate("window.__orbital.state()")
        def check(label):
            result=page.evaluate("""() => {
              const rect=s=>{const x=document.querySelector(s).getBoundingClientRect();return {top:x.top,bottom:x.bottom,left:x.left,right:x.right,width:x.width,height:x.height}};
              return {ask:rect('#ask'),task:rect('.task'),world:rect('.world'),act:rect('#act'),height:innerHeight,width:innerWidth,scroll:scrollY};
            }""")
            assert result["ask"]["top"]>=-1 and result["ask"]["bottom"]<=h+1,(w,h,label,result)
            assert result["world"]["top"]>=-1 and result["world"]["bottom"]<=h+1,(w,h,label,result)
            if w>=651: assert result["act"]["top"]>=-1 and result["act"]["bottom"]<=h+1,(w,h,label,result)
            return result
        def click_map(pt):
            st=state();g=st["geometry"]
            page.locator("#scene").click(position={"x":g["left"]+pt[0]*g["s"],"y":g["top"]+(10-pt[1])*g["s"]})
            page.wait_for_function("() => !window.__orbital.state().target",timeout=15000)
        page.goto(URL);page.locator("#launch").click();page.wait_for_function("() => window.__orbital.state().mode==='play'")
        evidence=[]
        for stage in range(3):
            for j in range(4):
                st=state();assert st["stage"]==stage and st["turn"]==j
                evidence.append(check(f"stage{stage}-job{j}-before"))
                click_map(st["item"]["d"]["at"])
                evidence.append(check(f"stage{stage}-job{j}-after-flight"))
                page.locator("#act").click()
                if stage==2:
                    page.wait_for_function("() => window.__orbital.state().phase==='tow'")
                    if w<651: page.evaluate("window.scrollTo(0,0)")
                    evidence.append(check(f"stage{stage}-job{j}-return"));click_map(state()["returnDock"])
                    evidence.append(check(f"stage{stage}-job{j}-after-return"));page.locator("#act").click()
                page.wait_for_function("() => window.__orbital.state().pending");page.locator("#next").click()
                if w<651: page.evaluate("window.scrollTo(0,0)")
            page.locator("#advance").click()
            if stage<2:page.locator("#launch").click()
        end=state();assert end["completed"] and end["total"]==12 and end["first"]==12;assert not errors,errors
        print(json.dumps({"viewport":[w,h],"jobs":end["total"],"visibilityChecks":len(evidence),"pageErrors":errors,"status":"PASS"}))
        page.close()
    browser.close()
