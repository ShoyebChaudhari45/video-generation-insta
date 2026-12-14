"""Render frames of a reel with headless Chromium.
  python engine/render.py reels/Y_pharma test 2 12.5 40      -> reels/Y_pharma/test_2.jpg ...
  python engine/render.py reels/Y_pharma full 0 2067         -> reels/Y_pharma/frames/00000.jpg ... (resumable)
Files are served from the reel folder first, then from engine/ (kit.js, kit.css, fonts, node_modules),
so reel folders need no copies or symlinks (works on Windows)."""
import asyncio,time,threading,http.server,socketserver,sys,os
ENGINE=os.path.dirname(os.path.abspath(__file__)); REEL=os.path.abspath(sys.argv[1])
class QH(http.server.SimpleHTTPRequestHandler):
    def translate_path(s,path):
        p=super().translate_path(path); rel=os.path.relpath(p,os.getcwd())
        a=os.path.join(REEL,rel)
        return a if os.path.exists(a) else os.path.join(ENGINE,rel)
    def log_message(s,*a): pass
os.chdir(REEL)
socketserver.TCPServer.allow_reuse_address=True
srv=socketserver.ThreadingTCPServer(('127.0.0.1',0),QH); PORT=srv.server_address[1]; threading.Thread(target=srv.serve_forever,daemon=True).start()
from playwright.async_api import async_playwright
mode=sys.argv[2]
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--enable-gpu','--ignore-gpu-blocklist'])
        pg=await b.new_page(viewport={'width':720,'height':1280})
        pg.on('pageerror',lambda e: print('ERR',e))
        await pg.goto(f'http://127.0.0.1:{PORT}/scene.html'); await pg.wait_for_function('window.ready===true',timeout=60000)
        os.makedirs('frames',exist_ok=True)
        if mode=='test':
            for tt in sys.argv[3:]:
                await pg.evaluate(f'renderAt({tt})'); await pg.screenshot(path=f'test_{tt}.jpg',type='jpeg',quality=90)
        else:
            a,bb=int(sys.argv[3]),int(sys.argv[4]); done=a
            for n in range(a,bb):
                if os.path.exists(f'frames/{n:05d}.jpg'): done=n+1; continue
                await pg.evaluate(f'renderAt({n/30})'); await pg.screenshot(path=f'frames/{n:05d}.jpg',type='jpeg',quality=93); done=n+1
                if n%150==0: print(os.path.basename(REEL),'frame',n,'/',bb,flush=True)
            print('done up to',done)
        await b.close()
asyncio.run(main())
