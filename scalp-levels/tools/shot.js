const { chromium } = require('playwright');
const fs = require('fs');
(async () => {
  const b = await chromium.launch();
  const html = fs.readFileSync('/home/user/mu-candles.html', 'utf8');
  const page = '<!doctype html><html><head><meta charset=utf8><meta name=viewport content="width=device-width,initial-scale=1">'
    + '<style>:root{color-scheme:light}body{margin:0;font:14px system-ui}img{max-width:100%}</style></head><body>'
    + html + '</body></html>';
  for (const [name, w, h, scheme] of [['term',1280,900,'dark'],['phone',400,900,'dark']]) {
    const ctx = await b.newContext({ viewport:{width:w,height:h}, deviceScaleFactor:2, colorScheme:scheme });
    const p = await ctx.newPage();
    const errs = [];
    p.on('console', m => { if (m.type()==='error') errs.push(m.text()); });
    p.on('pageerror', e => errs.push('PAGEERROR ' + e.message));
    await p.setContent(page, { waitUntil:'load' });
    await p.waitForTimeout(500); await p.evaluate(()=>{ for(let i=0;i<250;i++) document.getElementById('fwd').click(); }); await p.waitForTimeout(600);
    const over = await p.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    await p.screenshot({ path:`/home/user/shot-${name}.png`, fullPage:false });
    console.log(`${name}: horizontal overflow=${over} console errors=${errs.length}${errs.length?' :: '+errs.slice(0,3).join(' | '):''}`);
    await ctx.close();
  }
  await b.close();
})();
