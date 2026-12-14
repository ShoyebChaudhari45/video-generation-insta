from playwright.sync_api import sync_playwright
import pathlib
WA="https://wa.me/917499601744?text=Hi%20Shoy%2C%20GPS%20PDF%20se%20aaya%20hoon"
IG="https://instagram.com/techwith_shoy"
FONT="file:///home/claude/studio/techwith_shoy_studio/episodes/EP39/fonts/"
facts=[
("⏱️","Satellite ki ghadi roz +38 µs aage","Speed (special relativity) ghadi ko roz ~7 µs slow karti hai. Kam gravity (general relativity) ~45 µs fast. Net: roz ~+38 µs."),
("📏","1 µs = ~300 meter","Light ek microsecond mein ~300 m chalti hai. Isliye 38 µs ki galti = roz ~10 km ki location galti, aur ye roz badhti jaati."),
("⚙️","Ghadi launch se pehle hi 'galat' set hoti hai","GPS clocks ko 10.23 MHz ki jagah 10.22999999543 MHz pe set kiya jaata hai, taaki orbit mein pahunch ke Einstein ke hisaab se sahi chalein."),
("🛰️","1977 ka test: NTS-2","23 June 1977 ko NTS-2 orbit mein pehli cesium atomic clock le gaya. Kuch log relativity effect pe shak kar rahe the, isliye ~20 din correction band rakha gaya. Measured drift prediction se ~1% ke andar match hua."),
("🌍","~20,200 km upar, 12 ghante ka chakkar","GPS satellites ~20,200 km altitude pe hain aur din mein do baar Earth ka chakkar lagate hain (~11 ghante 58 min)."),
("4️⃣","3 nahi, 4 satellites kyun?","3 se x, y, z milte hain. Chautha chahiye tumhare phone ki sasti quartz ghadi ki galti nikalne ke liye. 4 unknowns = 4 equations."),
("📻","Phone sirf sunta hai","GPS one-way broadcast hai. Phone satellite ko kuch nahi bhejta, isliye ye internet ke bina bhi location nikal leta hai (map tiles alag baat hai)."),
("🔇","Signal noise se bhi kamzor","Zameen pe GPS signal ~−130 dBm hota hai, background noise se neeche. Receiver ek known code se 'correlate' karke usse nikalta hai."),
("🇮🇳","GPS akela nahi: NavIC bhi","India ka NavIC, Europe ka Galileo, Russia ka GLONASS, China ka BeiDou. Modern phones kai systems ek saath use karte hain (multi-GNSS)."),
("🏦","GPS sirf maps nahi, TIME bhi hai","Telecom towers, power grids, stock exchanges aur data centers exact time ke liye GPS/atomic clocks use karte hain (jaise Google Spanner ka TrueTime)."),
]
qa=[
("GPS ke liye minimum kitne satellites chahiye aur kyun?","4. Teen distances se position (x,y,z) milti hai, chautha receiver clock bias solve karta hai. Bonus: zyada satellites = better accuracy (DOP kam)."),
("Airplane mode / bina internet ke GPS kaam karta hai?","Haan, GPS receive-only hai. Bas pehla fix slow ho sakta hai kyunki A-GPS (internet se ephemeris/almanac) nahi milta, aur offline maps download hone chahiye."),
("Indoors ya bade buildings ke beech location kyun bhatakti hai?","Weak signal + multipath (signal buildings se takra ke aata hai). Fix: Wi-Fi/cell positioning, IMU sensors, sensor fusion (Kalman filter), map matching."),
("Maps ka blue dot ke aas-paas circle kya hai?","Accuracy radius: estimated error (aksar ~68% confidence). Signal achha to circle chhota, kharab to bada."),
("Uber/Swiggy jaisa live tracking kaise design karoge?","Driver app har 3–5 s location bhejta hai → WebSocket/MQTT gateway → stream (Kafka) → latest location cache (Redis) → geo-index (geohash/H3) for nearby search → rider ko push updates. Batching + adaptive frequency for battery."),
("'Mere paas 2 km mein drivers dhoondo' efficiently kaise?","Geohash/H3/S2 cells mein index karo, apne cell + neighbours query karo, phir exact distance (haversine) se filter + sort. Full table scan kabhi nahi."),
("Geofencing kya hai, server pe kaise?","Area ke andar aane/jaane pe event. Polygon ko cells mein convert karke pre-index; har location update pe point-in-polygon check sirf candidate fences pe."),
("Location tracking mein battery kaise bachaoge?","Fused location provider, accuracy level kam jab zaroorat na ho, batching, significant-motion/activity detection, OS geofence APIs."),
("Distributed systems mein time sync kyun mushkil hai?","Har machine ki clock drift karti hai. NTP ms-level deta hai; GPS/atomic clocks µs-level. Google Spanner TrueTime uncertainty interval expose karke consistency deta hai."),
("Relativity correction phone karta hai ya satellite?","Basic rate correction satellite clock mein pehle se (frequency offset). Orbit thoda elliptical hone ka chhota periodic effect receiver software correct karta hai."),
]
fhtml="".join(f'<div class="f"><div class="e">{e}</div><div><h3>{i+1}. {h}</h3><p>{p}</p></div></div>' for i,(e,h,p) in enumerate(facts))
qhtml="".join(f'<div class="q"><h3><span>Q{i+1}</span> {q}</h3><p><b>Answer:</b> {a}</p></div>' for i,(q,a) in enumerate(qa))
html=f"""<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{{font-family:IDX;src:url({FONT}InterDisplay-ExtraBold.ttf)}}@font-face{{font-family:IDB;src:url({FONT}InterDisplay-Bold.ttf)}}@font-face{{font-family:ISB;src:url({FONT}Inter-SemiBold.ttf)}}@font-face{{font-family:JBB;src:url({FONT}JetBrainsMono-Bold.ttf)}}
*{{-webkit-print-color-adjust:exact;print-color-adjust:exact;box-sizing:border-box}}
body{{margin:0;font:10.8pt/1.42 ISB,sans-serif;color:#1e293b}}
.cover{{height:255mm;background:radial-gradient(120% 80% at 50% 20%,#14306b,#060b18);color:#fff;border-radius:18px;padding:22mm 16mm;display:flex;flex-direction:column;justify-content:space-between;page-break-after:always}}
.cover h1{{font:44pt/1.02 IDX;margin:8mm 0 4mm}}.cover h1 span{{color:#fbbf24}}.cover .k{{font:11pt JBB;letter-spacing:3px;color:#93c5fd}}
.cover p{{font:14pt/1.45 IDB;color:#cbd5e1;max-width:150mm}}
.btn{{display:inline-block;padding:12px 22px;border-radius:999px;font:13pt IDX;text-decoration:none;margin:4px 8px 4px 0}}
.wa{{background:#22c55e;color:#04150b}}.ig{{background:linear-gradient(135deg,#f59e0b,#ec4899,#8b5cf6);color:#fff}}
h2{{font:22pt IDX;color:#0f172a;margin:2mm 0 4mm}}h2 small{{display:block;font:10pt JBB;color:#3b82f6;letter-spacing:2px}}
.f{{display:flex;gap:12px;padding:8px 12px;border:1px solid #e2e8f0;border-radius:14px;margin:0 0 7px;break-inside:avoid;background:#f8fafc}}
.f .e{{font-size:24pt;line-height:1}}.f h3,.q h3{{font:13pt IDB;margin:0 0 2px;color:#0f172a}}.f p,.q p{{margin:0}}
.q{{padding:10px 14px;border-left:5px solid #3b82f6;background:#eff6ff;border-radius:10px;margin:0 0 9px;break-inside:avoid}}.q h3 span{{font:10pt JBB;background:#1d4ed8;color:#fff;padding:2px 8px;border-radius:6px;margin-right:6px}}
.pb{{page-break-before:always}}
.cta{{background:linear-gradient(135deg,#0f172a,#1e3a8a);color:#fff;border-radius:18px;padding:12mm;margin-top:6mm;break-inside:avoid}}.cta h2{{color:#fff}}.cta li{{margin:3px 0}}
.note{{font-size:9pt;color:#64748b;margin-top:5mm}}
</style></head><body>
<div class="cover"><div><div class="k">TECHWITH_SHOY · FREE PDF · EP39</div><h1>Agar Einstein<br>galat hota…<br><span>GPS ke 10 mind-blowing facts</span></h1><p>+ 10 interview sawal (location, maps, live tracking) Hinglish mein — reel ke saath padho, interview mein chamko.</p></div>
<div><p style="font-size:12pt">Location-based app, live tracking, delivery ya booking app chahiye? Seedha message karo 👇</p><a class="btn wa" href="{WA}">💬 WhatsApp: +91 74996 01744</a><a class="btn ig" href="{IG}">📸 Instagram: @techwith_shoy</a></div></div>
<h2><small>PART 1</small>10 facts jo GPS ko 'magic' banate hain</h2>{fhtml}
<h2 class="pb"><small>PART 2 · INTERVIEW</small>10 sawal jo interview mein poochhe jaate hain</h2>{qhtml}
<div class="cta"><h2>Tumhare business ke liye bhi bana sakte hain 🚀</h2><ul><li>📍 Live tracking / delivery / booking apps</li><li>🌐 Business websites & Google Business Profile</li><li>🤖 WhatsApp bots & automations</li><li>📱 Android apps + Play Store publishing</li></ul>
<a class="btn wa" href="{WA}">💬 WhatsApp: +91 74996 01744</a><a class="btn ig" href="{IG}">📸 DM @techwith_shoy</a><p style="margin-top:8px;color:#cbd5e1">Tech dost ho? Partner program ke baare mein bhi poochho — business owners refer karo.</p></div>
<p class="note">Numbers rounded hain (−7 / +45 / +38 µs per day; ~10 km/day; 1 µs ≈ 300 m). Sources: N. Ashby, "Relativity in the Global Positioning System", Living Reviews in Relativity (2003); GPS.gov; NavIC / ISRO public info.</p>
</body></html>"""
pathlib.Path('/home/claude/gpspdf/gps.html').write_text(html,encoding='utf-8')
HDR=f'<div style="width:100%;margin:-4mm 0 0;padding:3mm 14mm;background:#0b1220;color:#e2e8f0;font:9px sans-serif;display:flex;justify-content:space-between;-webkit-print-color-adjust:exact"><span>📸 Instagram: <b style="color:#93c5fd">@techwith_shoy</b></span><span>💬 WhatsApp: <b style="color:#86efac">+91 74996 01744</b></span></div>'
FTR='<div style="width:100%;font-size:8px;color:#64748b;text-align:center;font-family:sans-serif">@techwith_shoy · GPS PDF · <span class="pageNumber"></span>/<span class="totalPages"></span></div>'
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(); pg.goto('file:///home/claude/gpspdf/gps.html'); pg.evaluate('document.fonts.ready')
    pg.pdf(path='/mnt/user-data/outputs/GPS_10_Mind_Blowing_Facts_Interview_QA.pdf',format='A4',print_background=True,display_header_footer=True,header_template=HDR,footer_template=FTR,margin={'top':'20mm','bottom':'16mm','left':'14mm','right':'14mm'}); b.close()
print('ok')
