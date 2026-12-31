"""Harbour 11: turns the Kindlewick 10.3 page into Harbour.

Usage: python3 src/harbour/apply.py BASE.html OUT.html
BASE is the Kindlewick 10.3 index.html (git show <10.3 commit>:lumora/public/index.html).
Only the visible name changes: the add-on slug, saved data, sign-ins and the "Lumora" scene names stay.
"""
import os, re, sys, json
here = os.path.dirname(os.path.abspath(__file__))
src, out = sys.argv[1], sys.argv[2]
s = open(src, encoding='utf-8').read()
rd = lambda n: open(os.path.join(here, n), encoding='utf-8').read()

def rep(a, b, cnt=1):
    global s
    assert s.count(a) >= 1, 'missing: ' + a[:80]
    s = s.replace(a, b, cnt)

# 1. name (KindlewickTV is the TV app's internal name and stays)
s = s.replace('KindlewickTV', '\x00TV\x00').replace('Kindlewick', 'Harbour').replace('\x00TV\x00', 'KindlewickTV')

# 2. lighthouse logo (ids must look like k9 + one letter for the brand code)
LOGO = rd('logo-hd.svg').strip().replace(' xmlns="http://www.w3.org/2000/svg"', '')
m = re.search(r"const LOGO='<svg.*?</svg>';", s, flags=re.S)
assert m, 'LOGO'
s = s[:m.start()] + "const LOGO='" + LOGO + "';" + s[m.end():]

import urllib.parse
m = re.search(r'<link rel="icon" type="image/svg\+xml" href="data:image/svg\+xml,[^"]*">', s)
assert m, 'favicon'
svg = LOGO.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ', 1)
s = s[:m.start()] + '<link rel="icon" type="image/svg+xml" href="data:image/svg+xml,' + urllib.parse.quote(rd('logo-small.svg').strip(), safe='') + '">' + s[m.end():]
s = s.replace('<meta name="theme-color" content="#0f2f33">', '<meta name="theme-color" content="#0e1a24">')
open(os.path.join(here, 'logo.svg'), 'w').write(svg)

# 3. fonts
rep('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght,SOFT@9..144,500..700,100&family=Nunito:wght@500;600;700;800&display=swap',
    'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500..800&family=Inter:wght@400;500;600;700;800&display=swap')

rep('<html lang="en" data-design="nocturne">','<html lang="en" data-design="harbour">')

# 4. designs: new ones first, Kindlewick's kept, holiday one last
rep("const DESIGNS=[['Nocturne','#8c9bff','#0a0912']",
    "const DESIGNS=[['Harbour','#e0a458','#0e1a24'],['Northern lights','#6cf2b0','#071522'],['Sea glass','#2e8c80','#e7f2ef'],['Maple','#e2553b','#1a0f0c'],['Blizzard','#2f6fb8','#eef4fa'],['Lighthouse','#f5d04a','#121418'],['Driftwood','#8a6232','#f3eee6'],['High contrast','#ffe600','#000000'],['Nocturne','#8c9bff','#0a0912']")
rep("['Mono','#ffffff','#000000']];\nconst OLD_DESIGNS",
    "['Mono','#ffffff','#000000'],['Midnight glass','#a78bfa','#120e24'],['Hearth','#ffb457','#17100d'],['Snowy Christmas','#d8324a','#f2f6f8']];\nconst OLD_DESIGNS")
rep("if(!DESIGNS.some(x=>x[0]===n)) n='Nocturne';", "if(!DESIGNS.some(x=>x[0]===n)) n='Harbour';")
rep("let startDesign=(window.matchMedia&&matchMedia('(prefers-color-scheme:light)').matches)?'Daylight':'Nocturne';",
    "let startDesign=(window.matchMedia&&matchMedia('(prefers-color-scheme:light)').matches)?'Sea glass':'Harbour';\n"
    "try{ if(!localStorage.getItem('hub-h11')){ localStorage.setItem('hub-h11','1'); localStorage.setItem('hub-design',startDesign); } }catch(e){}")
rep("const LIGHTTHEME=['daylight','porcelain'];", "const LIGHTTHEME=['daylight','porcelain','sea glass','blizzard','driftwood','snowy christmas'];")

# 5. backgrounds
rep("['warp','Star warp','animated']\n  ];",
    "['warp','Star warp','animated'],\n    ['tides','Fundy tides','animated'],['beam','Lighthouse beam','animated'],['curtain','Northern lights curtain','animated'],['seaglass','Sea glass','animated'],['maple','Falling maple leaves','animated'],['rainwin','Rain on the window','animated'],['frost','Frost crystals','animated'],['globe','Snow globe','animated'],['harbour','Harbour at night','animated'],['fire','Crackling fireplace','animated']\n  ];")
rep("  return {css,canvas,init,draw};\n})();", rd('bg.js') + "  return {css,canvas,init,draw};\n})();")

# 5b. never add the Christmas routines by themselves (they turned every light on red, then green, each evening)
rep("if(inSeason(d)&&pref()!=='off'&&document.body.dataset.auth==='in'&&done!==String(yr)){", "if(false&&done!==String(yr)){")

# 6. Ctrl+K finds settings
rep("    return out;\n  }\n  const score=", "    try{ (window.__hbCmd?window.__hbCmd():[]).forEach(x=>out.push(x)); }catch(e){}\n    return out;\n  }\n  const score=")

# 7. styles and script, last so they win
i = s.rfind('</style>'); s = s[:i] + '\n' + rd('harbour.css') + '\n' + s[i:]
i = s.rfind('</script>\n</body>'); assert i > 0
s = s[:i] + rd('harbour.js') + s[i:]

# 8. version and What's new
rep("const APP_VERSION='10.3.0';", "const APP_VERSION='11.1.0';")
notes = ["Kindlewick is now Harbour, with a new look, a lighthouse logo and the Bricolage Grotesque and Inter fonts. Your lights, routines, settings, sign-ins and Home Assistant scenes are all kept.",
         "The dock is one glass shelf now. It has an All lights off button, shows what music is playing and shows the time, temperature and how many lights are on. Activity shows a count of alerts and Sky shows a ! when there is a weather warning.",
         "Eight new designs: Harbour, Northern lights, Sea glass, Maple, Blizzard, Lighthouse, Driftwood and High contrast. The Kindlewick designs are still there, plus Midnight glass, Hearth and Snowy Christmas.",
         "Follow my device: Harbour can switch between your light and dark design with your phone or computer.",
         "More seasons: Valentine’s, St. Patrick’s, Easter, Canada Day and Halloween change the colours by themselves, and New Year’s Eve turns them gold. Christmas works as before.",
         "Ten new backgrounds: Fundy tides, Lighthouse beam, Northern lights curtain, Sea glass, Falling maple leaves, Rain on the window, Frost crystals, Snow globe, Harbour at night and Crackling fireplace.",
         "Snooze pop-up alerts and beeps from the bell for an hour, four hours or until morning. Phone alerts still go out.",
         "Sounds are quieter from 10 pm to 7 am.",
         "Ctrl+K now finds settings too."]
fixes = ["Picking a design while Follow my device is on now sticks, and is kept for that time of day.","Turning Christmas off no longer keeps the other seasons off.","Nocturne has its own navy look again instead of matching Hearth.","On a TV the remote help bar no longer covers the dock.","The Windows app has the lighthouse icon."]
rep("  '10.3.0':{t:", "  '11.1.0':{t:'Your car, and staying signed in',items:[\"Harbour can read a Ford that's linked to Home Assistant (fuel, range, locks, tires) and pass it to Alloy on your PC. It only reads, and never says where the car is.\", \"TVs and PCs linked with a code stay signed in for as long as you use them, instead of asking again every 30 days.\"]},\n  '11.0.3':{t:'Christmas routines off',items:[\"Harbour no longer adds the three Christmas routines by itself. They turned every light on in red at sunset and switched them all to green at 8 pm. The ones already added are switched off; turn any back on in Routines if you want it.\"]},\n  '11.0.2':{t:'HD logo',items:[\"A new, more detailed lighthouse logo: a glowing lamp, light beams, a night sky and waves, sharp on big screens and 4K TVs. The app icons and the Windows taskbar icon use it too.\"]},\n  '11.0.1':{t:'Harbour fixes',items:" + json.dumps(fixes) + "},\n  '11.0.0':{t:'Welcome to Harbour',items:" + json.dumps(notes) + "},\n  '10.3.0':{t:")

open(out, 'w', encoding='utf-8').write(s)
print('Harbour written:', out, len(s), 'bytes')
