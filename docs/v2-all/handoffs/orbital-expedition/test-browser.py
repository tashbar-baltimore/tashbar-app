from playwright.sync_api import sync_playwright
import json, time, os
url=os.environ.get('ORBITAL_URL','http://127.0.0.1:8874/v2/app/lab/orbital-expedition/')
out=os.environ.get('ORBITAL_QA_OUT','/tmp/orbital-qa');os.makedirs(out,exist_ok=True)
with sync_playwright() as pw:
 browser=pw.chromium.launch(executable_path=os.environ.get('ORBITAL_CHROMIUM'),headless=True,args=['--no-sandbox','--disable-dev-shm-usage'])
 results=[]
 for w,h,touch in [(1366,768,False),(390,844,True)]:
  page=browser.new_page(viewport={'width':w,'height':h},has_touch=touch,is_mobile=touch,device_scale_factor=1)
  errors=[];page.on('pageerror',lambda ex:errors.append(str(ex)))
  page.goto(url,wait_until='networkidle')
  page.locator('#launch').click()
  state=lambda:page.evaluate('window.__orbital.state()')
  wait=lambda expr,timeout=12000:page.wait_for_function(expr,timeout=timeout)
  def map_to(p):
   s=state();g=s['geometry'];b=page.locator('#scene').bounding_box()
   x=b['x']+g['left']+p[0]*g['s'];y=b['y']+g['top']+(10-p[1])*g['s']
   if touch:page.touchscreen.tap(x,y)
   else: page.mouse.click(x,y)
   wait('!window.__orbital.state().target')
  def act():page.locator('#act').click()
  def lower():
   if touch:
    for _ in range(2):page.locator('#near').tap()
   else:
    page.keyboard.down('q');page.wait_for_timeout(610);page.keyboard.up('q')
   wait('Math.abs(window.__orbital.state().ship.z)<0.34',4000)
  # untouched: even if target would be on first cell no credit, pause stabilizes
  assert state()['total']==0 and page.locator('#act').is_disabled()
  page.wait_for_timeout(1000); assert state()['total']==0
  page.locator('#pause').click();pos=state()['ship'];page.keyboard.press('ArrowRight');page.wait_for_timeout(200);assert state()['ship']==pos
  page.locator('#resume').click()
  # genuine manual input (touch d-pad tap on mobile); compare position
  if touch:
    page.locator('[data-key=right]').tap();page.wait_for_timeout(350)
  else:
    page.keyboard.down('ArrowRight');page.wait_for_timeout(300);page.keyboard.up('ArrowRight')
  assert state()['ship']['x']>.4,state()['ship']
  lower()
  # wrong coordinate on first assignment; retry correct cannot earn mastery
  p=state()['item']['d']['at']; wrong=[1 if p[0]!=1 else 2,0]
  map_to(wrong);wait('!document.querySelector("#act").disabled');act();assert state()['attempts']==1 and state()['total']==0
  page.screenshot(path=f'{out}/{w}-wrong.png')
  for mission in range(3):
   for j in range(4):
    s=state(); assert s['stage']==mission and s['turn']==j,(s['stage'],s['turn'])
    if mission==0 and j>0:lower()
    if mission==1 and j==0:
     page.locator('#help').click(); assert state()['paused'];page.locator('#guide').click();assert state()['helped']
    p=state()['item']['d']['at'];map_to(p);wait('!document.querySelector("#act").disabled');act()
    if mission==2:
     assert state()['phase']=='tow' and not state()['pending']
     assert state()['total']==8+j
     page.screenshot(path=f'{out}/{w}-tow.png')
     map_to(state()['item']['d']['from']);wait('!document.querySelector("#act").disabled');act()
    assert state()['pending'],state()
    if j==0:page.screenshot(path=f'{out}/{w}-stage{mission+1}.png')
    page.locator('#next').click()
   page.screenshot(path=f'{out}/{w}-reward{mission+1}.png')
   page.locator('#advance').click()
   if mission<2:page.locator('#launch').click()
  end=state()
  assert end['completed'] and end['total']==12 and end['first']==10,end
  assert end['receipts'][0]['attempts']==1 and not end['receipts'][0]['firstTry']; assert end['receipts'][4]['helped'] and not end['receipts'][4]['firstTry']
  assert all(x['decision']!=None for x in end['receipts'])
  assert len(errors)==0,errors
  assert page.evaluate('document.documentElement.scrollWidth<=window.innerWidth')
  results.append({'size':f'{w}x{h}','input':'touch' if touch else 'keyboard + pointer','total':end['total'],'unaided':end['first'],'decisions':end['decisions'],'play_seconds':round(end['playTime'],1),'flight_seconds':round(end['flightTime'],1),'page_errors':errors,'receipt_check':'PASS','idle_and_pause':'PASS','visual_end':'present'})
  page.screenshot(path=f'{out}/{w}-final.png')
  page.close()
 browser.close()
 print(json.dumps(results,indent=2))
