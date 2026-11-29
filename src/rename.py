import re as _re
NEWNAME='Kindlewick'
_keep=['Lumora all off','start with <b>Lumora</b>','<b>Lumora</b> scenes','X-Lumora','Lumora-TV','Lumora-Setup','lumora-addon']
_ph={k:'\x00%d\x00'%i for i,k in enumerate(_keep)}
for k,v in _ph.items(): s=s.replace(k,v)
s=_re.sub(r'Lumora(?! [0-9])',NEWNAME,s)
for k,v in _ph.items(): s=s.replace(v,k)

for _a,_b in [("'Set a color'","'Set a colour'"),("'Color and timer for '","'Colour and timer for '"),("<span>Custom color</span>","<span>Custom colour</span>"),('aria-label="Custom color"','aria-label="Custom colour"'),("l:'Color',d:'#ffb35c'","l:'Colour',d:'#ffb35c'"),("'set '+L+' to a custom color'","'set '+L+' to a custom colour'"),("['fav','Favorites']","['fav','Favourites']"),("' from favorites':' to favorites'","' from favourites':' to favourites'")]:
    assert _a in s,_a
    s=s.replace(_a,_b)
s=s.replace('Colored remote buttons','Coloured remote buttons')

s=s.replace('<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap">','<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght,SOFT@9..144,500..700,100&family=Nunito:wght@500;600;700;800&display=swap">')
assert 'family=Fraunces' in s
exec(open('/tmp/v3/hearth.py').read())
