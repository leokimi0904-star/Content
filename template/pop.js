// ============================================================================
// cyberlage.daily – POP-Design-Bibliothek (freigegebener Kanal-Stil)
// Farbflächen je Szene, dicke Konturen, harte Schatten, Sticker-Captions.
// Wird von template/player.html geladen; jede Folge liefert episodes/<id>/episode.js
// ============================================================================
const Q = { yellow:'#ffd43b', blue:'#3e6bff', coral:'#ff6b57', cream:'#fff4df', mint:'#4bd6a2',
            ink:'#141414', white:'#ffffff', red:'#ff3b30', pink:'#ff9ad5', steel:'#c9ced6' };
const F = 'Rubik';
const SCENES = [];          // [[startzeit, farbe], ...] – setzt die Episode über setScenes()
let TL = {};                // Wort-Timing aus timeline.json (Schlüssel = Wort, Wert = Sekunden)

function setScenes(list){ SCENES.splice(0, SCENES.length, ...list); }
// Zeit eines Wortes, 0,1 s vorgezogen (Sticker poppen kurz vor dem gesprochenen Wort)
function w(key, lead = 0.10){
  if(!(key in TL)) throw new Error('Wort nicht in timeline.json: ' + key);
  return TL[key] - lead;
}

// ---------- Hintergrund mit Farbwischer ----------
function background(t){
  let i=0;for(let k=0;k<SCENES.length;k++)if(t>=SCENES[k][0])i=k;
  const prev=i>0?SCENES[i-1][1]:SCENES[0][1];
  ctx.fillStyle=prev;ctx.fillRect(0,0,W,H);
  const k=eInOut(prog(t,SCENES[i][0]-0.18,SCENES[i][0]+0.22));
  if(i===0){ctx.fillStyle=SCENES[0][1];ctx.fillRect(0,0,W,H);}
  else{ctx.save();ctx.beginPath();const off=k*(W+H+400)-200;ctx.moveTo(off,0);ctx.lineTo(off-H*0.35,H);ctx.lineTo(-400,H);ctx.lineTo(-400,0);ctx.closePath();
    ctx.fillStyle=SCENES[i][1];ctx.fill();ctx.restore();}
  ctx.fillStyle='rgba(20,20,20,0.06)';for(let y=30;y<H;y+=48)for(let x=(y/48)%2?30:54;x<W;x+=48){ctx.beginPath();ctx.arc(x,y,3,0,7);ctx.fill();}
}
// Sichtbarkeit einer Szene von Szenenstart a bis Szenenstart b
function sceneAlpha(t,a,b){ return vis(t, a<=0?-1:a, b); }

// ---------- Kopfzeile ----------
function header(t, label='NEWS'){
  shadowBox(SAFE_L,168,330,62,31,Q.white,{lw:4,off:5});
  ctx.beginPath();ctx.arc(SAFE_L+34,199,13,0,7);ctx.fillStyle=Q.red;ctx.fill();
  txt('cyberlage.daily',SAFE_L+58,210,{sz:30,w:800,f:F,col:Q.ink});
  const lw=measure(label,28,900,F)+60;
  shadowBox(SAFE_R-lw,168,lw,62,31,Q.ink,{lw:4,off:5});txt(label,SAFE_R-lw/2,210,{sz:28,w:900,f:F,col:Q.yellow,align:'center'});
}

// ---------- Sticker ----------
// Ein Sticker: Box mit Kontur + hartem Schatten, poppt zur Zeit t0 ein. Gibt die Breite zurück.
function sticker(s,x,y,t,t0,{sz=64,fill=Q.white,col=Q.ink,rot=0,w=800,pad=22,lw=5,off=8}={}){
  const k=eBack(prog(t,t0,t0+.28));if(k<=0)return 0;
  const tw=measure(s,sz,w,F),bw=tw+pad*2,bh=sz*1.34;
  ctx.save();ctx.translate(x+bw/2,y+bh/2);ctx.rotate(rot*Math.PI/180);ctx.scale(k,k);
  shadowBox(-bw/2,-bh/2,bw,bh,12,fill,{lw,off});
  txt(s,0,sz*0.36,{sz,w,f:F,col,align:'center'});ctx.restore();return bw;
}
// Großer Titel-Sticker (Hook), passt sich der Breite an
function bigSticker(s,x,y,t,t0,{fill=Q.red,col=Q.white,rot=-4,max=128}={}){
  return sticker(s,x,y,t,t0,{sz:fit(s,max,MAXW-60,900,F),w:900,fill,col,rot,lw:7,off:12});
}
// Kleiner Info-Sticker (Quelle, Hinweis)
function noteSticker(s,x,y,t,t0,{fill=Q.white,rot=0,max=28}={}){
  return sticker(s,x,y,t,t0,{sz:fit(s,max,MAXW-40,700,F),w:700,fill,pad:14,lw:4,off:5,rot});
}
// Wort-Sticker-Folge mit eigener Zeit pro Wort, automatischer Umbruch in der Safe-Zone.
// items: [[text, startzeit, füllfarbe?, textfarbe?, größe?], ...]  -> gibt die y-Position unter der letzten Zeile zurück
function stickerSeq(items,x,y,t,{sz=64}={}){
  const gap=14,lh=sz*1.34+22;let cx=x,cy=y;
  items.forEach(([s,t0,fill,col,szi],i)=>{const z=szi||sz;const bw=measure(s,z,800,F)+44;
    if(cx+bw>SAFE_R+20&&cx>x){cx=x;cy+=lh;}
    sticker(s,cx,cy+(sz-z)*0.6,t,t0,{sz:z,fill:fill||Q.white,col:col||Q.ink,rot:(hash(i*7.3+z)-.5)*5});cx+=bw+gap;});
  return cy+lh;
}

// ---------- Datenbausteine ----------
// Großer Zähler mit Kontur: zählt von c0 bis c1 auf value hoch, kurzer Pop bei c1
function counter(t,value,c0,c1,{x=540,y=560,fill=Q.coral,format=v=>v.toLocaleString('de-DE'),round=1000,appear=c0-0.1}={}){
  const kc=eOut(prog(t,c0,c1)),n=Math.round(value*kc/round)*round,s=format(n);
  const csz=fit(format(value),230,MAXW,900,F);const pop=1+0.07*Math.sin(Math.PI*prog(t,c1,c1+.3));const ki=eBack(prog(t,appear,appear+.3));
  if(ki<=0)return;
  ctx.save();ctx.translate(x,y);ctx.scale(pop*ki,pop*ki);setFont(csz,900,F);ctx.textAlign='center';ctx.lineJoin='round';
  ctx.lineWidth=16;ctx.strokeStyle=Q.ink;ctx.fillStyle=Q.ink;ctx.fillText(s,10,10);ctx.strokeText(s,10,10);
  ctx.strokeText(s,0,0);ctx.fillStyle=fill;ctx.fillText(s,0,0);ctx.restore();
}
// Raster aus Symbolen (z. B. 20 Tickets = 500.000) – draw(x,y,scale,i)
function iconGrid(t,t0,{n=20,cols=5,x0=SAFE_L+80,y0=800,dx=172,dy=92,step=0.04,draw}){
  for(let i=0;i<n;i++){const c=i%cols,r=Math.floor(i/cols),ti=t0+i*step,kk=eBack(prog(t,ti,ti+.3));if(kk<=0)continue;
    ctx.save();ctx.globalAlpha*=clamp(kk);draw(x0+c*dx,y0+r*dy,kk,i);ctx.restore();}
}
// Liste aus Karten mit Symbol und Status-Badge.
// rows: [[label, icon, schlecht(1)/gut(0), startzeit, zusatz?], ...]; placeholders: Zeit, ab der gestrichelte "?"-Karten erscheinen
function cardList(t,rows,{y0=470,dy=140,placeholders=null}={}){
  const X=SAFE_L;
  if(placeholders!==null){
    rows.forEach((r,i)=>{const kp=eOut(prog(t,placeholders+0.15+i*0.07,placeholders+0.4+i*0.07));if(kp<=0)return;
      ctx.save();ctx.globalAlpha*=kp*(1-clamp(prog(t,r[3],r[3]+.2)));ctx.setLineDash([18,14]);ctx.lineWidth=5;ctx.strokeStyle='rgba(20,20,20,0.45)';
      rrect(X,y0+i*dy,MAXW-20,112,18);ctx.stroke();ctx.setLineDash([]);
      txt('?',X+62,y0+i*dy+74,{sz:56,w:900,f:F,col:'rgba(20,20,20,0.35)',align:'center'});ctx.restore();});
  }
  rows.forEach(([lab,ic,bad,t0,extra],i)=>{
    const k=eBack(prog(t,t0,t0+.3));if(k<=0)return;const y=y0+i*dy;
    ctx.save();ctx.translate((1-clamp(k))*-300,0);
    const tip=bad===2;
    shadowBox(X,y,MAXW-20,112,18,bad?Q.white:'#ffe9e5',{lw:5,off:8});
    ctx.beginPath();ctx.arc(X+62,y+56,36,0,7);ctx.fillStyle=bad?Q.cream:'#f3f3f3';ctx.fill();ctx.lineWidth=4;ctx.strokeStyle=Q.ink;ctx.stroke();icon(ic,X+62,y+56);
    txt(lab,X+122,y+72,{sz:fit(lab,tip?44:48,560,800,F),w:800,f:F,col:bad?Q.ink:'#8b6b66'});
    const kb=eBack(prog(t,t0+.12,t0+.37));if(kb>0){ctx.save();ctx.translate(SAFE_R-82,y+56);ctx.scale(kb,kb);
      ctx.beginPath();ctx.arc(0,0,34,0,7);ctx.fillStyle=tip?Q.mint:bad?Q.red:Q.mint;ctx.fill();ctx.lineWidth=5;ctx.strokeStyle=Q.ink;ctx.stroke();
      ctx.strokeStyle=Q.white;ctx.lineWidth=7;ctx.lineCap='round';ctx.beginPath();
      if(bad===1){ctx.moveTo(0,-14);ctx.lineTo(0,4);ctx.stroke();ctx.fillStyle=Q.white;ctx.beginPath();ctx.arc(0,15,4,0,7);ctx.fill();}
      else{ctx.moveTo(-12,0);ctx.lineTo(-3,10);ctx.lineTo(13,-10);ctx.stroke();}ctx.restore();}
    if(extra)sticker(extra,X+380,y+86,t,t0+0.05,{sz:24,w:700,fill:bad===1?Q.yellow:Q.mint,pad:12,lw:3,off:4,rot:3});
    ctx.restore();});
}
// Folgen-Karte (Call to Action) mit Klick-Effekt
function followCard(t,t0,{y=1430,clickAt=t0+0.6}={}){
  const kf=eBack(prog(t,t0,t0+.35));if(kf<=0)return;
  ctx.save();ctx.translate(SAFE_L,y);ctx.scale(kf,kf);
  shadowBox(0,0,600,110,20,Q.white,{lw:5,off:8});ctx.beginPath();ctx.arc(55,55,30,0,7);ctx.fillStyle=Q.red;ctx.fill();ctx.lineWidth=4;ctx.strokeStyle=Q.ink;ctx.stroke();
  txt('@cyberlage.daily',100,50,{sz:30,w:800,f:F,col:Q.ink});txt('Täglich Cyber-News',100,84,{sz:22,w:500,f:F,col:'#666'});
  shadowBox(430,28,145,54,27,Q.mint,{lw:4,off:4});txt('Folgen',502,64,{sz:26,w:800,f:F,col:Q.ink,align:'center'});
  const kc=prog(t,clickAt,clickAt+.25);if(kc>0){ctx.beginPath();ctx.arc(502,55,lerp(12,50,kc),0,7);ctx.strokeStyle=`rgba(20,20,20,${1-kc})`;ctx.lineWidth=4;ctx.stroke();}
  ctx.restore();
}

// ---------- Illustrationen (flach, dicke Kontur) ----------
function plane(x,y,s,t){
  ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.rotate(-0.06+0.03*Math.sin(t*3));ctx.lineWidth=6;ctx.strokeStyle=Q.ink;ctx.lineJoin='round';
  ctx.fillStyle='#d8e2ff';ctx.beginPath();ctx.moveTo(-10,-20);ctx.lineTo(-90,-110);ctx.lineTo(-50,-110);ctx.lineTo(60,-20);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.fillStyle=Q.white;ctx.beginPath();ctx.moveTo(-210,-30);ctx.lineTo(150,-30);ctx.quadraticCurveTo(230,-28,240,10);ctx.quadraticCurveTo(230,40,150,40);ctx.lineTo(-200,40);ctx.quadraticCurveTo(-225,30,-210,-30);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.fillStyle=Q.blue;ctx.beginPath();ctx.moveTo(-200,-28);ctx.lineTo(-240,-120);ctx.lineTo(-190,-120);ctx.lineTo(-130,-28);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.fillStyle=Q.blue;for(let i=0;i<7;i++){ctx.beginPath();ctx.arc(-130+i*40,-2,9,0,7);ctx.fill();}
  ctx.fillStyle=Q.ink;ctx.beginPath();ctx.moveTo(185,-18);ctx.quadraticCurveTo(222,-14,228,4);ctx.lineTo(190,4);ctx.closePath();ctx.fill();
  ctx.fillStyle='#e9efff';ctx.beginPath();ctx.moveTo(-20,15);ctx.lineTo(-100,120);ctx.lineTo(-55,120);ctx.lineTo(70,15);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.restore();
}
function miniCard(x,y,s,rot,fill){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(s,s);
  shadowBox(-40,-26,80,52,6,fill,{lw:4,off:4});ctx.fillStyle=Q.ink;ctx.beginPath();ctx.arc(-20,-4,8,0,7);ctx.fill();ctx.fillRect(-2,-12,30,6);ctx.fillRect(-2,2,22,6);ctx.restore();}
// Datenkarten, die aus einer Quelle (sx,sy) herausfallen – Symbol für "Leck"
function leakingCards(t,sx,sy,{n=9,every=0.25,maxY=860}={}){
  for(let i=0;i<n;i++){const t0=i*every-0.6,ph=t-t0;if(ph<0)continue;const cx=sx-120-ph*90+hash(i)*40,cy=sy+90+ph*ph*160+ph*60;
    if(cy<maxY)miniCard(cx,cy,0.9,(hash(i*3)-.5)*1.2+ph*1.5*(hash(i)>.5?1:-1),[Q.white,Q.mint,Q.pink][i%3]);}
}
// Vorhängeschloss, springt zur Zeit tOpen auf
function padlock(x,y,t,tOpen){
  const open=eBack(prog(t,tOpen,tOpen+.35));
  ctx.save();ctx.translate(x,y);ctx.lineWidth=8;ctx.strokeStyle=Q.ink;ctx.lineJoin='round';
  ctx.save();ctx.translate(95,-60);ctx.rotate(-0.5*open);ctx.translate(-95,-60-40*open);
  ctx.beginPath();ctx.moveTo(-95,-40);ctx.lineTo(-95,-120);ctx.arc(0,-120,95,Math.PI,0);ctx.lineTo(95,-40);
  ctx.lineWidth=46;ctx.strokeStyle=Q.ink;ctx.stroke();ctx.lineWidth=30;ctx.strokeStyle=Q.steel;ctx.stroke();ctx.restore();
  shadowBox(-170,-70,340,250,30,Q.yellow,{lw:8,off:12});
  ctx.fillStyle=Q.ink;ctx.beginPath();ctx.arc(0,30,30,0,7);ctx.fill();ctx.fillRect(-11,40,22,70);
  if(open>0.1){ctx.strokeStyle=Q.ink;ctx.lineWidth=7;ctx.lineCap='round';[[-260,-150,-210,-110],[260,-150,210,-110],[-290,40,-225,40],[290,40,225,40]].forEach(([a,b,c,d])=>{ctx.globalAlpha=clamp(open);ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(c,d);ctx.stroke();});}
  ctx.restore();
}
function ticket(x,y,s,rot,fill){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(s,s);
  const w=140,h=70;ctx.fillStyle=Q.ink;rrect(-w/2+5,-h/2+5,w,h,10);ctx.fill();
  ctx.fillStyle=fill;rrect(-w/2,-h/2,w,h,10);ctx.fill();ctx.lineWidth=4;ctx.strokeStyle=Q.ink;ctx.stroke();
  ctx.setLineDash([6,6]);ctx.beginPath();ctx.moveTo(28,-h/2+6);ctx.lineTo(28,h/2-6);ctx.stroke();ctx.setLineDash([]);
  ctx.fillStyle=Q.ink;ctx.fillRect(-56,-16,60,8);ctx.fillRect(-56,0,40,8);
  ctx.beginPath();ctx.moveTo(42,-6);ctx.lineTo(58,0);ctx.lineTo(42,6);ctx.closePath();ctx.fill();ctx.restore();}
// rows: [label, icon, bad, t0, extra]  bad: 1 = betroffen (rot !), 0 = nicht betroffen (grün, blass), 2 = Tipp (grün ✓)
// Kleine Symbole für cardList: person, phone, ticket, card, mail, lock, key, home, id, box, bag, bookmark
function icon(kind,x,y){ctx.save();ctx.translate(x,y);ctx.fillStyle=Q.ink;ctx.strokeStyle=Q.ink;ctx.lineWidth=5;ctx.lineJoin='round';
  if(kind==='person'){ctx.beginPath();ctx.arc(0,-10,12,0,7);ctx.fill();ctx.beginPath();ctx.roundRect(-18,6,36,22,[18,18,4,4]);ctx.fill();}
  if(kind==='phone'){ctx.beginPath();ctx.roundRect(-14,-24,28,48,6);ctx.stroke();ctx.fillRect(-5,15,10,4);}
  if(kind==='ticket'){ctx.beginPath();ctx.roundRect(-24,-16,48,32,5);ctx.stroke();ctx.setLineDash([4,4]);ctx.beginPath();ctx.moveTo(8,-14);ctx.lineTo(8,14);ctx.stroke();ctx.setLineDash([]);}
  if(kind==='card'){ctx.beginPath();ctx.roundRect(-26,-17,52,34,5);ctx.stroke();ctx.fillRect(-26,-8,52,7);}
  if(kind==='mail'){ctx.beginPath();ctx.roundRect(-24,-16,48,32,4);ctx.stroke();ctx.beginPath();ctx.moveTo(-22,-14);ctx.lineTo(0,4);ctx.lineTo(22,-14);ctx.stroke();}
  if(kind==='lock'){ctx.beginPath();ctx.arc(0,-8,11,Math.PI,0);ctx.stroke();ctx.fillRect(-16,-8,32,26);}
  if(kind==='key'){ctx.beginPath();ctx.arc(-10,0,10,0,7);ctx.stroke();ctx.fillRect(0,-3,24,6);ctx.fillRect(16,0,5,10);}
  if(kind==='home'){ctx.beginPath();ctx.moveTo(-20,-2);ctx.lineTo(0,-20);ctx.lineTo(20,-2);ctx.stroke();ctx.strokeRect(-14,-2,28,22);}
  if(kind==='box'){ctx.strokeRect(-22,-12,44,32);ctx.beginPath();ctx.moveTo(-22,-12);ctx.lineTo(-14,-24);ctx.lineTo(14,-24);ctx.lineTo(22,-12);ctx.stroke();ctx.fillRect(-4,-12,8,14);}
  if(kind==='bag'){ctx.beginPath();ctx.roundRect(-20,-10,40,34,4);ctx.stroke();ctx.beginPath();ctx.arc(0,-10,11,Math.PI,0);ctx.stroke();}
  if(kind==='bookmark'){ctx.beginPath();ctx.moveTo(-16,-24);ctx.lineTo(16,-24);ctx.lineTo(16,24);ctx.lineTo(0,10);ctx.lineTo(-16,24);ctx.closePath();ctx.fill();}
  if(kind==='id'){ctx.beginPath();ctx.roundRect(-26,-17,52,34,5);ctx.stroke();ctx.beginPath();ctx.arc(-12,-2,6,0,7);ctx.fill();ctx.fillRect(2,-8,16,4);ctx.fillRect(2,2,12,4);}
  ctx.restore();}
// Briefumschlag am Angelhaken (Phishing). Fällt ab t0 von oben ein und pendelt.
function phishingMail(x,y,t,t0,{code='Code: K7Q2XM'}={}){
  const kin=eOut(prog(t,t0,t0+.45));const sw=0.12*Math.sin((t-t0)*3.2)*Math.exp(-Math.max(0,t-t0)*0.4);
  ctx.save();ctx.translate(0,(1-kin)*-500);ctx.translate(x,250);
  ctx.strokeStyle=Q.ink;ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(0,0);ctx.rotate(sw);ctx.lineTo(0,y-250-150);ctx.stroke();
  ctx.translate(0,y-250);
  ctx.lineWidth=12;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(0,-150);ctx.lineTo(0,-95);ctx.arc(-26,-95,26,0,Math.PI*0.95);ctx.stroke();
  ctx.lineWidth=7;ctx.strokeStyle=Q.steel;ctx.stroke();
  ctx.rotate(-0.05);shadowBox(-210,-110,420,270,18,Q.white,{lw:7,off:12});
  ctx.strokeStyle=Q.ink;ctx.lineWidth=7;ctx.lineJoin='round';ctx.beginPath();ctx.moveTo(-205,-104);ctx.lineTo(0,40);ctx.lineTo(205,-104);ctx.stroke();
  if(code){ctx.fillStyle=Q.red;rrect(-140,85,280,50,10);ctx.fill();ctx.strokeStyle=Q.ink;ctx.lineWidth=4;ctx.stroke();
    txt(code,0,119,{sz:fit(code,26,250,800,F),w:800,f:F,col:Q.white,align:'center'});}
  ctx.restore();
}
// Bildschirm/Laptop mit Warnsymbol (z. B. Ransomware, Systemausfall)
function laptop(x,y,t,tAlert,{label='GESPERRT'}={}){
  const ka=eBack(prog(t,tAlert,tAlert+.35));
  ctx.save();ctx.translate(x,y);
  shadowBox(-230,-170,460,290,22,Q.ink,{lw:7,off:10});
  ctx.fillStyle=ka>0?Q.red:'#2b3a8f';rrect(-205,-145,410,240,10);ctx.fill();
  if(ka>0){ctx.save();ctx.scale(ka,ka);ctx.fillStyle=Q.white;ctx.beginPath();ctx.moveTo(0,-90);ctx.lineTo(70,30);ctx.lineTo(-70,30);ctx.closePath();ctx.fill();
    ctx.fillStyle=Q.red;ctx.fillRect(-7,-55,14,50);ctx.beginPath();ctx.arc(0,13,8,0,7);ctx.fill();ctx.restore();
    txt(label,0,80,{sz:fit(label,34,380,900,F),w:900,f:F,col:Q.white,align:'center',a:clamp(ka)});}
  shadowBox(-290,130,580,40,12,Q.steel,{lw:6,off:6});
  ctx.restore();
}


// ============================================================================
// Langes Format (30–60 s): Untertitel, Kapitel, weitere Illustrationen
// ============================================================================
// Untertitel im Sticker-Stil aus captions.json (WORDS). Gruppen à 2–4 Wörter, aktuelles Wort gelb.
// Bühne für Szenen-Grafik: y 280–1250. Untertitel: y 1300–1500.
let WORDS = [], CHUNKS = null;
function buildChunks(){
  CHUNKS=[];let cur=[];
  WORDS.forEach((w,i)=>{cur.push(w);const nx=WORDS[i+1];
    const chars=cur.map(c=>c.w).join(' ').length;
    if(!nx||w.b||nx.s-w.e>0.3||cur.length>=4||chars+1+nx.w.length>24){CHUNKS.push(cur);cur=[];}});
}
function captions(t,{y=1310,sz=58,until=1e9}={}){
  if(!WORDS.length||t>until)return;if(!CHUNKS)buildChunks();
  let ci=-1;for(let i=0;i<CHUNKS.length;i++){if(t>=CHUNKS[i][0].s-0.08)ci=i;}
  if(ci<0)return;const ch=CHUNKS[ci],nx=CHUNKS[ci+1];
  const end=Math.min(nx?nx[0].s-0.08:1e9,ch[ch.length-1].e+0.7);if(t>end)return;
  // Zeilen umbrechen, zentriert
  const gap=16,lines=[[]];let lw=0;
  ch.forEach(w=>{const bw=measure(w.w,sz,900,F)+40;if(lw+bw>MAXW&&lines[lines.length-1].length){lines.push([]);lw=0;}
    lines[lines.length-1].push([w,bw]);lw+=bw+gap;});
  lines.forEach((ln,li)=>{const tot=ln.reduce((a,[,bw])=>a+bw,0)+gap*(ln.length-1);let x=540-tot/2;
    ln.forEach(([w,bw],k)=>{const kk=eBack(prog(t,w.s-0.06,w.s+0.14));if(kk>0){
      const cur=t>=w.s-0.06&&t<w.e+0.05,bh=sz*1.3;
      ctx.save();ctx.translate(x+bw/2,y+li*(bh+18)+bh/2);ctx.rotate(((hash(w.s*13)-.5)*4)*Math.PI/180);ctx.scale(kk,kk);
      shadowBox(-bw/2,-bh/2,bw,bh,12,cur?Q.yellow:Q.white,{lw:5,off:6});
      txt(w.w,0,sz*0.36,{sz,w:900,f:F,col:Q.ink,align:'center'});ctx.restore();}
      x+=bw+gap;});});
}
// Kapitel-Nummer für Erklärvideos: runder Button "1" + Titel-Sticker
function chapter(n,label,x,y,t,t0,{fill=Q.yellow}={}){
  const k=eBack(prog(t,t0,t0+.3));if(k<=0)return;
  ctx.save();ctx.translate(x+60,y+60);ctx.scale(k,k);ctx.rotate(-0.08);
  ctx.beginPath();ctx.arc(8,8,60,0,7);ctx.fillStyle=Q.ink;ctx.fill();
  ctx.beginPath();ctx.arc(0,0,60,0,7);ctx.fillStyle=Q.ink;ctx.fill();ctx.beginPath();ctx.arc(0,0,52,0,7);ctx.fillStyle=fill;ctx.fill();
  txt(String(n),0,26,{sz:76,w:900,f:F,col:Q.ink,align:'center'});ctx.restore();
  if(label)sticker(label,x+150,y+18,t,t0+0.12,{sz:fit(label,64,MAXW-170,900,F),w:900,fill:Q.white,rot:-2,lw:6,off:9});
}
// Einkaufstüte (Online-Shop), Beschriftung als Sticker
function shopBag(x,y,s,t,{fill=Q.pink,label=''}={}){
  ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.rotate(0.04*Math.sin(t*2.2));
  ctx.lineWidth=7;ctx.strokeStyle=Q.ink;ctx.beginPath();ctx.arc(0,-95,52,Math.PI,0);ctx.stroke();
  shadowBox(-120,-95,240,230,18,fill,{lw:7,off:12});
  ctx.fillStyle=Q.ink;ctx.beginPath();ctx.arc(-52,-60,9,0,7);ctx.arc(52,-60,9,0,7);ctx.fill();
  if(label){const sz=fit(label,40,210,900,F);txt(label,0,50,{sz,w:900,f:F,col:Q.ink,align:'center'});}
  ctx.restore();
}
// Datenbank (Kundendaten), bekommt ab tHit ein Warnsymbol und wackelt
function database(x,y,t,tHit,{fill=Q.white}={}){
  const hit=prog(t,tHit,tHit+.3),sh=hit>0&&hit<1?Math.sin(t*60)*6:0;
  ctx.save();ctx.translate(x+sh,y);ctx.lineWidth=7;ctx.strokeStyle=Q.ink;
  for(let i=2;i>=0;i--){const yy=i*90;
    ctx.fillStyle=Q.ink;ctx.beginPath();ctx.ellipse(10,yy+70+10,170,45,0,0,7);ctx.fill();
    ctx.fillStyle=i===0&&hit>0?'#ffe1dc':fill;ctx.fillRect(-170,yy,340,70);
    ctx.beginPath();ctx.moveTo(-170,yy);ctx.lineTo(-170,yy+70);ctx.ellipse(0,yy+70,170,45,0,Math.PI,0,true);ctx.lineTo(170,yy);ctx.stroke();
    ctx.beginPath();ctx.ellipse(0,yy+70,170,45,0,0,Math.PI);ctx.fill();ctx.stroke();
    ctx.beginPath();ctx.ellipse(0,yy,170,45,0,0,7);ctx.fill();ctx.stroke();
    ctx.fillStyle=Q.mint;ctx.beginPath();ctx.arc(120,yy+48,9,0,7);ctx.fill();}
  const k=eBack(hit);if(k>0){ctx.save();ctx.translate(150,-40);ctx.scale(k,k);
    ctx.fillStyle=Q.red;ctx.strokeStyle=Q.ink;ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(0,-60);ctx.lineTo(62,48);ctx.lineTo(-62,48);ctx.closePath();ctx.fill();ctx.stroke();
    txt('!',0,36,{sz:72,w:900,f:F,col:Q.white,align:'center'});ctx.restore();}
  ctx.restore();
}
// Wecker (Zeitdruck), klingelt ab t0
function alarmClock(x,y,t,t0){
  const ring=t>t0?Math.sin(t*45)*0.12*Math.exp(-Math.max(0,t-t0-1.2)):0;
  ctx.save();ctx.translate(x,y);ctx.rotate(ring);ctx.lineWidth=8;ctx.strokeStyle=Q.ink;
  [[-95,-120],[95,-120]].forEach(([a,b])=>{ctx.beginPath();ctx.arc(a,b,48,0,7);ctx.fillStyle=Q.red;ctx.fill();ctx.stroke();});
  ctx.beginPath();ctx.arc(10,10,160,0,7);ctx.fillStyle=Q.ink;ctx.fill();
  ctx.beginPath();ctx.arc(0,0,160,0,7);ctx.fillStyle=Q.white;ctx.fill();ctx.stroke();
  ctx.lineCap='round';const a=t*0.6;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-110);ctx.stroke();
  ctx.lineWidth=10;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(Math.cos(a)*80,Math.sin(a)*80);ctx.stroke();
  ctx.fillStyle=Q.ink;ctx.beginPath();ctx.arc(0,0,14,0,7);ctx.fill();
  if(t>t0){ctx.globalAlpha*=0.8;ctx.lineWidth=7;[[-200,-60,-240,-90],[200,-60,240,-90],[-210,40,-255,40],[210,40,255,40]].forEach(([a,b,c,d])=>{ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(c,d);ctx.stroke();});}
  ctx.restore();
}
// Push-Benachrichtigung (Handy) – rutscht ab t0 von oben herein
function notification(x,y,t,t0,{title='Ihre Bank',text='Ihr Konto wird gesperrt!',fill=Q.white,accent=Q.red}={}){
  const k=eOut(prog(t,t0,t0+.35));if(k<=0)return;
  ctx.save();ctx.translate(x,y-(1-k)*160);ctx.globalAlpha*=k;
  shadowBox(0,0,MAXW-20,150,28,fill,{lw:6,off:9});
  ctx.beginPath();ctx.roundRect(28,30,90,90,20);ctx.fillStyle=accent;ctx.fill();ctx.lineWidth=5;ctx.strokeStyle=Q.ink;ctx.stroke();
  txt('!',73,98,{sz:62,w:900,f:F,col:Q.white,align:'center'});
  txt(title,142,66,{sz:30,w:700,f:F,col:'#555'});
  txt(text,142,114,{sz:fit(text,42,MAXW-190,800,F),w:800,f:F,col:Q.ink});
  ctx.restore();
}
// Mail-Ansicht mit Absender, Betreff und Textzeilen. mark: Index der Zeile, die ab tMark markiert wird
function mailView(x,y,t,t0,{from='service@meine-bank.de',subject='Wichtige Mitteilung',lines=[],mark=-1,tMark=1e9}={}){
  const k=eBack(prog(t,t0,t0+.35));if(k<=0)return;const w=MAXW-20,h=150+lines.length*70;
  ctx.save();ctx.translate(x+w/2,y+h/2);ctx.scale(k,k);ctx.translate(-w/2,-h/2);
  shadowBox(0,0,w,h,24,Q.white,{lw:7,off:12});
  ctx.fillStyle='#eef1f7';ctx.beginPath();ctx.roundRect(4,4,w-8,110,[20,20,0,0]);ctx.fill();
  ctx.strokeStyle=Q.ink;ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(0,114);ctx.lineTo(w,114);ctx.stroke();
  txt('Von: '+from,32,48,{sz:fit('Von: '+from,30,w-60,600,F),w:600,f:F,col:'#555'});
  txt(subject,32,94,{sz:fit(subject,36,w-60,800,F),w:800,f:F,col:Q.ink});
  lines.forEach((ln,i)=>{const yy=150+i*70;
    if(i===mark){const km=eOut(prog(t,tMark,tMark+.4));if(km>0){ctx.fillStyle='rgba(255,212,59,0.85)';ctx.fillRect(24,yy-10,(measure(ln,36,700,F)+20)*km,58);}}
    txt(ln,32,yy+32,{sz:36,w:700,f:F,col:Q.ink});});
  ctx.restore();
}
// Adressleiste: zeigt eine Web-Adresse; ab tBad wird die Stelle [a,b) als Fälschung markiert (Lupe + rot)
function urlBar(x,y,t,t0,{url='meine-bnak.de/login',bad=[7,10],tBad=1e9}={}){
  const k=eBack(prog(t,t0,t0+.35));if(k<=0)return;const w=MAXW-20,h=120,sz=50;
  ctx.save();ctx.translate(x+w/2,y+h/2);ctx.scale(k,k);ctx.translate(-w/2,-h/2);
  shadowBox(0,0,w,h,60,Q.white,{lw:7,off:10});
  icon('lock',62,62);
  const pre=url.slice(0,bad[0]),mid=url.slice(bad[0],bad[1]),post=url.slice(bad[1]);
  const x0=112,w1=measure(pre,sz,700,F),w2=measure(mid,sz,700,F);
  const kb=eOut(prog(t,tBad,tBad+.3));
  if(kb>0){ctx.fillStyle=`rgba(255,59,48,${0.25*kb})`;ctx.fillRect(x0+w1-4,22,w2+8,76);}
  txt(pre,x0,78,{sz,w:700,f:F,col:Q.ink});txt(mid,x0+w1,78,{sz,w:900,f:F,col:kb>0.5?Q.red:Q.ink});txt(post,x0+w1+w2,78,{sz,w:700,f:F,col:Q.ink});
  if(kb>0){const cx=x0+w1+w2/2,cy=60,r=w2/2+34,s=0.6+0.4*eBack(kb);ctx.save();ctx.translate(cx,cy);ctx.scale(s,s);
    ctx.lineWidth=12;ctx.strokeStyle=Q.ink;ctx.lineCap='round';const d=r*0.72;ctx.beginPath();ctx.moveTo(d,d);ctx.lineTo(d+60,d+60);ctx.stroke();
    ctx.lineWidth=8;ctx.strokeStyle=Q.red;ctx.beginPath();ctx.arc(0,0,r,0,7);ctx.stroke();ctx.restore();}
  ctx.restore();
}

// ============================================================================
// Daily-News-Überblick (5 Meldungen): Fortschritt, Meldungs-Kopf, Illustrationen
// ============================================================================
// Fünf Punkte unter der Kopfzeile, aktueller Punkt gelb und breit
function progressDots(t,n,total,{y=262}={}){
  const gap=18,dw=26,aw=74;let tot=0;for(let i=1;i<=total;i++)tot+=(i===n?aw:dw)+(i<total?gap:0);
  let x=540-tot/2;
  for(let i=1;i<=total;i++){const ww=i===n?aw:dw;ctx.beginPath();ctx.roundRect(x+3,y+3,ww,22,11);ctx.fillStyle=Q.ink;ctx.fill();
    ctx.beginPath();ctx.roundRect(x,y,ww,22,11);ctx.fillStyle=i<n?Q.ink:i===n?Q.yellow:Q.white;ctx.fill();ctx.lineWidth=4;ctx.strokeStyle=Q.ink;ctx.stroke();x+=ww+gap;}
}
// Kopf einer Meldung: Fortschritt + Nummer + Titel
function newsHead(t,n,total,title,t0,{fill=Q.yellow}={}){
  progressDots(t,n,total);chapter(n,title,SAFE_L,320,t,t0,{fill});
}
// Zapfsäule (Energie, Tankstellen) – ab tAlert rot mit Warnung
function fuelPump(x,y,t,tAlert){
  const ka=eBack(prog(t,tAlert,tAlert+.35));
  ctx.save();ctx.translate(x,y);ctx.lineWidth=7;ctx.strokeStyle=Q.ink;ctx.lineJoin='round';
  ctx.beginPath();ctx.moveTo(120,-60);ctx.lineTo(180,-60);ctx.lineTo(180,120);ctx.quadraticCurveTo(180,160,150,160);ctx.stroke();
  shadowBox(-140,-180,260,340,22,ka>0?Q.red:Q.white,{lw:7,off:12});
  shadowBox(-105,-140,190,110,12,ka>0?Q.ink:'#cfe0ff',{lw:6,off:0});
  if(ka>0){ctx.save();ctx.translate(-10,-85);ctx.scale(ka,ka);txt('STOPP',0,16,{sz:44,w:900,f:F,col:Q.yellow,align:'center'});ctx.restore();}
  else{txt('0,00 €',-10,-70,{sz:40,w:800,f:F,col:Q.ink,align:'center'});}
  shadowBox(-160,160,300,40,10,Q.ink,{lw:0,off:0});
  ctx.restore();
}
// Cloud-Dienst mit Warnung ab tHit
function cloudService(x,y,t,tHit,{fill=Q.white,label=''}={}){
  const k=eBack(prog(t,tHit,tHit+.3)),sh=prog(t,tHit,tHit+.4)<1&&t>tHit?Math.sin(t*60)*5:0;
  ctx.save();ctx.translate(x+sh,y);
  const path=()=>{ctx.beginPath();ctx.arc(-110,30,70,Math.PI*0.5,Math.PI*1.5);ctx.arc(-30,-40,95,Math.PI*1.05,Math.PI*1.9);ctx.arc(95,-5,80,Math.PI*1.3,Math.PI*0.5);ctx.closePath();};
  ctx.save();ctx.translate(12,12);path();ctx.fillStyle=Q.ink;ctx.fill();ctx.restore();
  path();ctx.fillStyle=fill;ctx.fill();ctx.lineWidth=7;ctx.strokeStyle=Q.ink;ctx.stroke();
  if(label)txt(label,0,40,{sz:fit(label,44,240,900,F),w:900,f:F,col:Q.ink,align:'center'});
  if(k>0){ctx.save();ctx.translate(130,-90);ctx.scale(k,k);ctx.fillStyle=Q.red;ctx.strokeStyle=Q.ink;ctx.lineWidth=6;
    ctx.beginPath();ctx.moveTo(0,-56);ctx.lineTo(58,44);ctx.lineTo(-58,44);ctx.closePath();ctx.fill();ctx.stroke();txt('!',0,32,{sz:64,w:900,f:F,col:Q.white,align:'center'});ctx.restore();}
  ctx.restore();
}
// Smartphone; ab tUpd erscheint auf dem Display ein Update-Symbol mit Text
function smartphone(x,y,t,tUpd,{label='iOS 27.3',fill=Q.blue}={}){
  ctx.save();ctx.translate(x,y);
  shadowBox(-120,-220,240,440,36,Q.ink,{lw:7,off:12});
  ctx.fillStyle=fill;rrect(-104,-190,208,380,20);ctx.fill();
  ctx.fillStyle=Q.ink;rrect(-36,-206,72,14,7);ctx.fill();
  const k=eBack(prog(t,tUpd,tUpd+.35));
  if(k>0){ctx.save();ctx.scale(k,k);ctx.rotate((t-tUpd)*2.5);ctx.lineWidth=14;ctx.strokeStyle=Q.white;ctx.lineCap='round';
    ctx.beginPath();ctx.arc(0,-30,58,0.3,Math.PI*1.7);ctx.stroke();
    ctx.fillStyle=Q.white;ctx.beginPath();const a=Math.PI*1.7;ctx.translate(Math.cos(a)*58,-30+Math.sin(a)*58);ctx.rotate(a+Math.PI/2);ctx.moveTo(0,-22);ctx.lineTo(22,6);ctx.lineTo(-22,6);ctx.closePath();ctx.fill();ctx.restore();
    txt(label,0,110,{sz:fit(label,40,190,900,F),w:900,f:F,col:Q.white,align:'center',a:clamp(k)});}
  ctx.restore();
}
// Virtuelle Maschine bricht aus: Rechner-Kasten mit Fenster "VM", ab tOut springt ein roter Block heraus
function vmEscape(x,y,t,tOut){
  ctx.save();ctx.translate(x,y);
  shadowBox(-230,-170,460,320,22,Q.white,{lw:7,off:12});
  ctx.fillStyle='#eef1f7';ctx.fillRect(-226,-166,452,50);ctx.lineWidth=5;ctx.strokeStyle=Q.ink;ctx.beginPath();ctx.moveTo(-230,-116);ctx.lineTo(230,-116);ctx.stroke();
  [Q.red,Q.yellow,Q.mint].forEach((c,i)=>{ctx.beginPath();ctx.arc(-196+i*34,-141,10,0,7);ctx.fillStyle=c;ctx.fill();ctx.stroke();});
  txt('SERVER',140,-128,{sz:26,w:900,f:F,col:'#666',align:'center'});
  shadowBox(-150,-80,240,180,16,'#cfe0ff',{lw:6,off:6});txt('VM',-30,30,{sz:64,w:900,f:F,col:Q.ink,align:'center'});
  const k=eOut(prog(t,tOut,tOut+.45));
  if(k>0){const bx=lerp(-30,150,k),by=lerp(10,-230,k);ctx.save();ctx.translate(bx,by);ctx.rotate(k*0.5);
    shadowBox(-50,-50,100,100,14,Q.red,{lw:6,off:7});txt('!',0,28,{sz:72,w:900,f:F,col:Q.white,align:'center'});ctx.restore();
    ctx.strokeStyle=Q.ink;ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(60,-80);ctx.lineTo(80,-50);ctx.lineTo(70,-20);ctx.lineTo(90,10);ctx.stroke();}
  ctx.restore();
}

// ============================================================================
// Schluss-Sequenz „Folg uns für die tägliche Cyberlage“ – eigene Szene, nichts anderes im Bild
// Aufruf: outroFollow(t, startzeit). Im Episoden-Render vorher KEIN header() und keine Untertitel zeigen.
// ============================================================================
function outroFollow(t,t0,{handle='@cyberlage.daily',sub='Täglich Cyber-News',line='für die tägliche Cyberlage',clickAt=t0+1.3}={}){
  const a=eOut(prog(t,t0,t0+.25));if(a<=0)return;
  ctx.save();ctx.globalAlpha*=a;
  // „FOLG UNS!“ zentriert
  const s1='FOLG UNS!',sz1=fit(s1,150,MAXW-40,900,F),w1=measure(s1,sz1,900,F)+44;
  bigSticker(s1,540-w1/2,560,t,t0+0.05,{max:150,rot:-3});
  const sz2=fit(line,56,MAXW-40,800,F),w2=measure(line,sz2,800,F)+44;
  sticker(line,540-w2/2,780,t,t0+0.25,{sz:sz2,fill:Q.white,rot:1.5});
  // große Folgen-Karte mit Klick
  const k=eBack(prog(t,t0+0.45,t0+0.8));
  if(k>0){ctx.save();ctx.translate(540,1010);ctx.scale(1.45*k,1.45*k);ctx.translate(-300,-55);
    shadowBox(0,0,600,110,20,Q.white,{lw:5,off:8});
    ctx.beginPath();ctx.arc(55,55,30,0,7);ctx.fillStyle=Q.red;ctx.fill();ctx.lineWidth=4;ctx.strokeStyle=Q.ink;ctx.stroke();
    txt(handle,100,50,{sz:30,w:800,f:F,col:Q.ink});txt(sub,100,84,{sz:22,w:500,f:F,col:'#666'});
    const clicked=t>clickAt+0.12;
    shadowBox(430,28,145,54,27,clicked?Q.ink:Q.mint,{lw:4,off:clicked?1:4});
    txt(clicked?'Gefolgt ✓':'Folgen',502,64,{sz:clicked?22:26,w:800,f:F,col:clicked?Q.white:Q.ink,align:'center'});
    const kc=prog(t,clickAt,clickAt+.3);
    if(kc>0&&kc<1){ctx.beginPath();ctx.arc(502,55,lerp(12,60,kc),0,7);ctx.strokeStyle=`rgba(20,20,20,${1-kc})`;ctx.lineWidth=4;ctx.stroke();}
    // Finger/Cursor tippt auf den Button
    const kp=eOut(prog(t,clickAt-0.5,clickAt));const px=lerp(620,512,kp),py=lerp(150,70,kp)+(t>clickAt&&t<clickAt+.15?4:0);
    ctx.save();ctx.translate(px,py);ctx.rotate(-0.35);ctx.fillStyle=Q.white;ctx.strokeStyle=Q.ink;ctx.lineWidth=4;
    ctx.beginPath();ctx.roundRect(-9,-4,18,44,9);ctx.fill();ctx.stroke();ctx.beginPath();ctx.roundRect(-16,26,34,40,12);ctx.fill();ctx.stroke();ctx.restore();
    ctx.restore();}
  ctx.restore();
}
