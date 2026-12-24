const fs = require('fs')
let s = fs.readFileSync('index.html', 'utf8')
const rep = (a, b) => { if (!s.includes(a)) { console.log('MISSING', a.slice(0, 60)); return } s = s.split(a).join(b) }
// dots y
rep("y: 640 + (i % 3 === 0 ? -34 : i % 3 === 1 ? 0 : 34) * 0 }", "y: ((i % 3) - 1) * 26 }")
// drawer window and image
rep('<div class="win" id="cDrawer" style="left:560px;width:800px"><img id="cDrawerImg" src="shots/drawer.png"', '<div class="win" id="cDrawer" style="left:640px;width:640px"><img id="cDrawerImg" src="shots/drawer2.png"')
rep("$('cDrawerImg').style.transform = `translate(${-0}px, ${-pan * 330}px) scale(1.81)`", "$('cDrawerImg').style.transform = `translate(0px, ${-pan * 150 * 1.42}px) scale(1.42)`")
// practice zoomer taller, auto-height images
rep('.zoomer { position: absolute; left: 0; top: 0; width: 1600px; height: 900px; transform-origin: 0 0; }\n  .zoomer img { width: 1600px; height: 900px; }', '.zoomer { position: absolute; left: 0; top: 0; width: 1600px; height: 1380px; transform-origin: 0 0; }\n  .zoomer img { width: 1600px; height: auto; }')
rep("const zoom = E.io(S(t, 28.2, 29.6))\n  const zs = lerp(1, 1.55, zoom), ox = 1060 * SC, oy = 600 * SC\n  $('dZoom').style.transformOrigin = `${ox}px ${oy}px`\n  $('dZoom').style.transform = `scale(${zs})`", "const zoom = E.io(S(t, 28.3, 29.9))\n  const zs = lerp(1, 1.5, zoom)\n  $('dZoom').style.transform = `translate(${lerp(0, -956, zoom)}px, ${lerp(0, -1255, zoom)}px) scale(${zs})`")
rep("`translate(${1010 * SC - 20}px, ${86 * SC + 20}px) rotate(${-10 + (1 - E.out(bs)) * 40}deg) scale(${E.back(bs)})`", "`translate(${1644 * SC - 70}px, ${665 * SC - 150}px) rotate(${-10 + (1 - E.out(bs)) * 40}deg) scale(${E.back(bs)})`")
// pitch 1660
rep('style="left:1740px;top:0"', 'style="left:1660px;top:0"')
rep('style="left:3480px;top:0"', 'style="left:3320px;top:0"')
rep("px = slide(34.9, 35.7, 0, 1740)", "px = slide(34.9, 35.7, 0, 1660)")
rep("px = lerp(px, 3480, E.io(S(t, 37.3, 38.1)))", "px = lerp(px, 3320, E.io(S(t, 37.3, 38.1)))")
rep("const s1 = 1, s2 = 0.34", "const s1 = 1, s2 = 0.37")
rep("const pitch = 1740 * s", "const pitch = 1660 * s")
// finale centering: lockup 1070 wide
rep('id="gShadow" style="position:absolute;left:560px', 'id="gShadow" style="position:absolute;left:425px')
rep('id="gLogo" width="300" height="319" viewBox="0 0 64 68" style="position:absolute;left:560px', 'id="gLogo" width="300" height="319" viewBox="0 0 64 68" style="position:absolute;left:425px')
rep('style="left:588px;top:640px;opacity:0;background:#ffe27a', 'style="left:453px;top:640px;opacity:0;background:#ffe27a')
rep('style="left:588px;top:640px;opacity:0;background:#56b8ff', 'style="left:453px;top:640px;opacity:0;background:#56b8ff')
rep('id="gWord" style="position:absolute;left:910px', 'id="gWord" style="position:absolute;left:775px')
fs.writeFileSync('index.html', s)
console.log('patched')
