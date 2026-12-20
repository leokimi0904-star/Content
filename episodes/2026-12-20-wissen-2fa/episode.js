// Erklärvideo 2026-12-20: Zwei-Faktor-Authentisierung – 4 Regeln (langes Format, ~40 s)
(() => {
const S = TL => ({ A:0, B:TL['Zwei-Faktor']-0.2, C:TL['Erstens:']-0.2, D:TL['Zweitens:']-0.2, E:TL['Drittens:']-0.2,
                   F:TL['Viertens:']-0.2, G:TL['Im']-0.25, H:TL['Folg']-0.3 });

// Handy mit Einmalcode (Authenticator), Ziffern tippen sich ab t0 ein, Timer-Ring läuft
function phone2fa(x,y,t,t0,{code='482 913',label='Authenticator'}={}){
  ctx.save();ctx.translate(x,y);
  shadowBox(-110,-190,220,380,32,Q.ink,{lw:7,off:11});
  ctx.fillStyle=Q.white;rrect(-96,-164,192,330,18);ctx.fill();
  ctx.fillStyle=Q.ink;rrect(-30,-180,60,12,6);ctx.fill();
  txt(label,0,-100,{sz:fit(label,30,170,800,F),w:800,f:F,col:'#666',align:'center'});
  const k=prog(t,t0,t0+0.7), n=Math.floor(k*code.length+0.001);
  if(k>0) txt(code.slice(0,n),0,10,{sz:40,w:900,f:F,col:Q.blue,align:'center'});
  if(k>0){const r=prog(t,t0,t0+8);ctx.lineWidth=10;ctx.strokeStyle='#ddd';ctx.beginPath();ctx.arc(0,95,28,0,7);ctx.stroke();
    ctx.strokeStyle=Q.mint;ctx.beginPath();ctx.arc(0,95,28,-Math.PI/2,-Math.PI/2+Math.PI*2*(1-r));ctx.stroke();}
  ctx.restore();
}
// SMS-Kachel, ab tX rot durchgestrichen
function smsTile(x,y,t,t0,tX){
  const k=eBack(prog(t,t0,t0+.35)); if(k<=0)return;
  ctx.save();ctx.translate(x,y);ctx.scale(k,k);ctx.rotate(0.04);
  shadowBox(-130,-90,260,180,24,Q.white,{lw:7,off:11});
  txt('SMS',0,10,{sz:72,w:900,f:F,col:Q.steel,align:'center'});
  txt('Code: 4829',0,60,{sz:28,w:700,f:F,col:'#888',align:'center'});
  const x2=eOut(prog(t,tX,tX+.3));
  if(x2>0){ctx.strokeStyle=Q.red;ctx.lineWidth=16;ctx.lineCap='round';
    ctx.beginPath();ctx.moveTo(-150,-110);ctx.lineTo(-150+300*x2,-110+220*x2);ctx.stroke();
    if(x2>0.5){const y2=clamp((x2-0.5)*2);ctx.beginPath();ctx.moveTo(150,-110);ctx.lineTo(150-300*y2,-110+220*y2);ctx.stroke();}}
  ctx.restore();
}
// großer Schlüssel (Passkey)
function bigKey(x,y,t,t0){
  const k=eBack(prog(t,t0,t0+.4)); if(k<=0)return;
  ctx.save();ctx.translate(x,y);ctx.scale(k,k);ctx.rotate(-0.12+0.03*Math.sin(t*2));
  shadowBox(-190,-150,380,300,150,Q.yellow,{lw:8,off:12});
  ctx.fillStyle=Q.ink;ctx.strokeStyle=Q.ink;ctx.lineWidth=26;ctx.lineCap='round';ctx.lineJoin='round';
  ctx.beginPath();ctx.arc(-70,0,52,0,7);ctx.stroke();
  ctx.beginPath();ctx.moveTo(-18,0);ctx.lineTo(120,0);ctx.moveTo(80,0);ctx.lineTo(80,46);ctx.moveTo(120,0);ctx.lineTo(120,56);ctx.stroke();
  ctx.restore();
}
// Zettel mit Backup-Codes
function codeNote(x,y,t,t0){
  const k=eBack(prog(t,t0,t0+.35)); if(k<=0)return;
  const codes=['7F3K-92LA','Q8ZD-41MX','P2WN-6HTE','B5RC-07JY'];
  ctx.save();ctx.translate(x,y);ctx.scale(k,k);ctx.rotate(-0.03);
  shadowBox(-260,-200,520,400,18,Q.white,{lw:7,off:12});
  txt('BACKUP-CODES',0,-130,{sz:40,w:900,f:F,col:Q.ink,align:'center'});
  ctx.fillStyle=Q.ink;ctx.fillRect(-200,-108,400,6);
  codes.forEach((c,i)=>{const a=clamp((t-t0-0.25-i*0.18)/0.2);
    txt(c,0,-40+i*66,{sz:46,w:800,f:'monospace',col:Q.ink,align:'center',a});});
  ctx.restore();
}

window.EPISODE = {
  duration: 'auto',
  scenes: TL => { const s=S(TL); return [[s.A,Q.yellow],[s.B,Q.blue],[s.C,Q.coral],[s.D,Q.cream],[s.E,Q.blue],[s.F,Q.mint],[s.G,Q.yellow],[s.H,Q.blue]]; },

  render(t){
    const s=S(TL), X=SAFE_L;
    background(t); if(t<s.H) header(t,'WISSEN');

    // A – Hook: "Dein Passwort ist geklaut – und trotzdem kommt keiner rein? Das schafft Zwei-Faktor-Authentisierung."
    let a=sceneAlpha(t,s.A,s.B);
    if(a>0){ctx.save();ctx.globalAlpha=a;
      const sh=t>w('rein?')&&t<w('rein?')+0.4?Math.sin(t*60)*6:0;
      padlock(540+sh,600,t,1e9);
      sticker('PASSWORT',X,820,t,-1,{sz:64,w:900,fill:Q.white,rot:-2,lw:6,off:9});
      sticker('GEKLAUT?',X+measure('PASSWORT',64,900,F)+70,826,t,-1,{sz:64,w:900,fill:Q.ink,col:Q.yellow,rot:3,lw:6,off:9});
      bigSticker('KEIN ZUGRIFF!',X-6,950,t,w('keiner'),{max:110});
      sticker('dank 2FA',X,1140,t,w('Zwei-Faktor-Authentisierung.'),{sz:62,w:900,fill:Q.blue,col:Q.white,rot:-2});
      ctx.restore();}

    // B – "Zwei-Faktor heißt: Beim Login brauchst du neben dem Passwort einen zweiten Beweis, meist dein Handy."
    a=sceneAlpha(t,s.B,s.C);
    if(a>0){ctx.save();ctx.globalAlpha=a;
      sticker('Zwei-Faktor =',X,300,t,w('Zwei-Faktor'),{sz:66,w:900,fill:Q.yellow,rot:-2,lw:6,off:9});
      cardList(t,[['Passwort','key',2,w('Passwort2')],['+ zweiter Beweis','phone',2,w('zweiten')]],{y0:470,dy:136,placeholders:w('Login')});
      sticker('meist: dein Handy',X,900,t,w('meist'),{sz:50,w:900,fill:Q.white,rot:-2});
      const kp=eBack(prog(t,w('zweiten'),w('zweiten')+.35));
      if(kp>0){ctx.save();ctx.translate(800,960);ctx.scale(kp*0.8,kp*0.8);phone2fa(0,0,t,w('zweiten')+0.2);ctx.restore();}
      ctx.restore();}

    // C – 1: Überall einschalten, vor allem Mail, Banking, Social Media
    a=sceneAlpha(t,s.C,s.D);
    if(a>0){ctx.save();ctx.globalAlpha=a;
      chapter(1,'EINSCHALTEN',X,290,t,w('Erstens:'));
      sticker('überall, wo es geht',X,460,t,w('überall'),{sz:56,w:900,fill:Q.white,rot:-1});
      cardList(t,[['E-Mail','mail',2,w('Mail,')],['Banking','card',2,w('Banking')],['Social Media','person',2,w('Social')]],{y0:610,dy:136,placeholders:w('vor')});
      ctx.restore();}

    // D – 2: Lieber Authenticator-App als SMS
    a=sceneAlpha(t,s.D,s.E);
    if(a>0){ctx.save();ctx.globalAlpha=a;
      chapter(2,'APP STATT SMS',X,290,t,w('Zweitens:'));
      const kp=eBack(prog(t,w('Authenticator-App'),w('Authenticator-App')+.35));
      if(kp>0){ctx.save();ctx.translate(310,700);ctx.scale(kp,kp);phone2fa(0,0,t,w('Authenticator-App')+0.2);ctx.restore();}
      smsTile(740,700,t,w('als'),w('SMS.'));
      sticker('App ✓',X+40,960,t,w('Authenticator-App')+0.3,{sz:60,w:900,fill:Q.mint,rot:-2});
      sticker('SMS: nur Notlösung',X+300,1100,t,w('SMS.')+0.2,{sz:50,w:900,fill:Q.white,rot:2});
      ctx.restore();}

    // E – 3: Am sichersten sind Passkeys – die schützen sogar vor Phishing
    a=sceneAlpha(t,s.E,s.F);
    if(a>0){ctx.save();ctx.globalAlpha=a;
      chapter(3,'PASSKEYS',X,290,t,w('Drittens:'));
      sticker('am sichersten:',X,450,t,w('sichersten'),{sz:56,w:900,fill:Q.white,rot:-2});
      bigKey(540,720,t,w('Passkeys'));
      bigSticker('PHISHING-RESISTENT',X-6,960,t,w('Phishing.'),{max:84,fill:Q.mint,col:Q.ink});
      ctx.restore();}

    // F – 4: Sichere die Backup-Codes, falls dein Handy weg ist
    a=sceneAlpha(t,s.F,s.G);
    if(a>0){ctx.save();ctx.globalAlpha=a;
      chapter(4,'BACKUP-CODES',X,290,t,w('Viertens:'));
      codeNote(540,660,t,w('Backup-Codes,'));
      sticker('falls das Handy weg ist',X,960,t,w('falls'),{sz:fit('falls das Handy weg ist',54,MAXW-40,900,F),w:900,fill:Q.red,col:Q.white,rot:-2,lw:6,off:10});
      ctx.restore();}

    // G – Tipp + Speichern
    a=sceneAlpha(t,s.G,s.H);
    if(a>0){ctx.save();ctx.globalAlpha=a;
      sticker('Im Zweifel:',X,300,t,w('Zweifel:'),{sz:66,w:900,fill:Q.ink,col:Q.yellow,rot:-2,lw:6,off:9});
      cardList(t,[['Code nie weitergeben','lock',2,w('weiter,')],['auch nicht am Telefon','phone',2,w('Telefon.')]],{y0:440,dy:136});
      const kb=eBack(prog(t,w('Speicher'),w('Speicher')+.35));
      if(kb>0){ctx.save();ctx.translate(X+70,840);ctx.scale(kb,kb);ctx.rotate(-0.08);
        shadowBox(-60,-70,120,140,16,Q.blue,{lw:6,off:9});ctx.fillStyle=Q.white;ctx.beginPath();ctx.moveTo(-26,-40);ctx.lineTo(26,-40);ctx.lineTo(26,42);ctx.lineTo(0,20);ctx.lineTo(-26,42);ctx.closePath();ctx.fill();ctx.restore();}
      stickerSeq([['Video',w('Video'),Q.white],['speichern!',w('Video')+0.15,Q.blue,Q.white]],X+170,800,t,{sz:64});
      sticker('heute einrichten!',X,1000,t,w('heute'),{sz:60,w:900,fill:Q.red,col:Q.white,rot:-2,lw:6,off:10});
      ctx.restore();}

    // H – eigene Schluss-Sequenz
    outroFollow(t,s.H);

    captions(t,{until:s.H-0.05});
  },

  sfx(TL){
    const s=S(TL), ev=[];
    ev.push({t:0,type:'boom',g:.55},{t:w('rein?'),type:'clack',g:.3},{t:w('keiner'),type:'pop',f:880,g:.3});
    ev.push({t:w('Zwei-Faktor-Authentisierung.'),type:'pop',f:700,g:.22});
    [s.B,s.C,s.D,s.E,s.F,s.G].forEach(x=>ev.push({t:x-0.25,type:'whoosh',g:.26}));
    ev.push({t:w('Zwei-Faktor'),type:'pop',f:600,g:.2},{t:w('Passwort2'),type:'pop',f:520,g:.2},{t:w('zweiten'),type:'pop',f:620,g:.2},{t:w('Handy.'),type:'pop',f:760,g:.25});
    ['Erstens:','Zweitens:','Drittens:','Viertens:'].forEach(k=>ev.push({t:w(k),type:'ding',g:.22}));
    ev.push({t:w('überall'),type:'pop',f:600,g:.2});
    ['Mail,','Banking','Social'].forEach((k,i)=>ev.push({t:w(k),type:'pop',f:420+i*80,g:.2}));
    ev.push({t:w('Authenticator-App'),type:'pop',f:700,g:.25},{t:w('als'),type:'pop',f:400,g:.2},{t:w('SMS.'),type:'clack',g:.3});
    ev.push({t:w('sichersten'),type:'pop',f:600,g:.2},{t:w('Passkeys'),type:'pop',f:880,g:.3},{t:w('Phishing.'),type:'pop',f:760,g:.28});
    ev.push({t:w('Backup-Codes,'),type:'pop',f:640,g:.25},{t:w('falls'),type:'pop',f:500,g:.22});
    ev.push({t:w('weiter,'),type:'pop',f:640,g:.22},{t:w('Telefon.'),type:'pop',f:700,g:.22},{t:w('Speicher'),type:'pop',f:760,g:.25},{t:w('heute'),type:'pop',f:880,g:.25});
    ev.push({t:s.H-0.25,type:'whoosh',g:.28},{t:s.H+0.05,type:'pop',f:760,g:.3},{t:s.H+0.45,type:'pop',f:640,g:.25},{t:s.H+1.3,type:'click',g:.4});
    return ev;
  }
};
})();
