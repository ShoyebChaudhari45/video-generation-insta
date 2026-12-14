import { chromium } from 'playwright-core';
const b = await chromium.launch({ executablePath:'/opt/pw-browsers/chromium-1243/chrome-linux64/chrome' });
const p = await b.newPage();
await p.goto('file:///home/claude/route/route.html', { waitUntil: 'load' }); await p.evaluate(() => document.fonts.ready);
await p.pdf({ path: '/mnt/user-data/outputs/ROUTE_10_Algorithms_Interview_Sawal.pdf', format: 'A4', printBackground: true, displayHeaderFooter: true, headerTemplate: '<span></span>', footerTemplate: '<div style="width:100%;font-size:8px;color:#5B6575;text-align:center;font-family:sans-serif">@techwith_shoy · ROUTE PDF · <span class="pageNumber"></span>/<span class="totalPages"></span></div>', margin: { top: '16mm', bottom: '18mm', left: '15mm', right: '15mm' } });
await b.close(); console.log('done');
