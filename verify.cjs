const {chromium}=require("playwright")
;(async()=>{
const browser=await chromium.launch({channel:"chrome"})
try {
const page=await browser.newPage()
page.on('pageerror',console.error)
page.on('console',m=>{if(m.type()==='error')console.error(m.text())})
for(const width of [1440,1024,768,390,320]){
await page.setViewportSize({width,height:860})
await page.emulateMedia({reducedMotion:width===1440?'no-preference':'reduce'})
await page.goto("http://localhost:3010",{waitUntil:'networkidle'})
await page.waitForTimeout(750)
console.log(width,await page.evaluate(()=>[document.documentElement.scrollWidth,...['h1','.avatar','.actions'].map(s=>document.querySelector(s).offsetHeight)]))
if([1440,390].includes(width))await require('sharp')(await page.screenshot()).resize({width:width/2}).png().toFile('check'+width+'.png')
if(width<1050)await page.click('.menu')
await page.click('nav a[href="#projects"]',{timeout:3000})
await page.click('.project',{timeout:4000})
await page.waitForSelector('.detail',{timeout:2000})
}
}finally{await browser.close()}
})()
