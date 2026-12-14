import asyncio,time,threading,http.server,socketserver,sys,os
class QH(http.server.SimpleHTTPRequestHandler):
    def __init__(s,*a,**k): super().__init__(*a,directory=os.path.dirname(os.path.abspath(__file__)),**k)
    def log_message(s,*a): pass
socketserver.TCPServer.allow_reuse_address=True
srv=socketserver.ThreadingTCPServer(('127.0.0.1',0),QH); PORT=srv.server_address[1]; threading.Thread(target=srv.serve_forever,daemon=True).start()
from playwright.async_api import async_playwright
mode=sys.argv[1]
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--enable-gpu','--ignore-gpu-blocklist'])
        pg=await b.new_page(viewport={'width':720,'height':1280})
        pg.on('pageerror',lambda e: print('ERR',e))
        await pg.goto(f'http://127.0.0.1:{PORT}/scene.html'); await pg.wait_for_function('window.ready===true',timeout=60000)
        os.makedirs('./frames',exist_ok=True)
        if mode=='test':
            for tt in sys.argv[2:]:
                await pg.evaluate(f'renderAt({tt})'); await pg.screenshot(path=f'./test_{tt}.jpg',type='jpeg',quality=90)
        else:
            a,bb=int(sys.argv[2]),int(sys.argv[3]); t0=time.time(); budget=float(sys.argv[4]) if len(sys.argv)>4 else 1e9
            done=a
            for n in range(a,bb):
                if os.path.exists(f'./frames/{n:05d}.jpg'): done=n+1; continue
                if time.time()-t0>budget: break
                await pg.evaluate(f'renderAt({n/30})'); await pg.screenshot(path=f'./frames/{n:05d}.jpg',type='jpeg',quality=93); done=n+1
            print('done up to',done)
        await b.close()
asyncio.run(main())
