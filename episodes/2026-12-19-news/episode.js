// Daily News 2026-12-19: 5 Cyber-News (Überblick, ~50 s)
(() => {
const S = TL => ({ I:0, N1:TL['Eins:']-0.2, N2:TL['Zwei:']-0.2, N3:TL['Drei:']-0.2, N4:TL['Vier:']-0.2, N5:TL['Fünf:']-0.2, O:TL['Tipp']-0.25, F:TL['Folg']-0.3 });
const TEASER = ['Orlen: Cyberangriff','Shelly Cloud gehackt','Datenleck Douglas & Flaconi','Apple: Update!','VMware: kritische Lücken'];

// Szene einer Meldung: Kopf, Grafik (draw), Fakten-Sticker, Quelle
function newsScene(t,a,n,title,t0,draw,facts,source){
  if(a<=0)return;ctx.save();ctx.globalAlpha=a;
  newsHead(t,n,5,title,t0);
  draw();
  stickerSeq(facts,SAFE_L,880,t,{sz:54});
  noteSticker(source,SAFE_L,1200,t,t0+0.4,{max:24});
  ctx.restore();
}

window.EPISODE = {
  duration: 'auto',
  scenes: TL => { const s=S(TL); return [[s.I,Q.yellow],[s.N1,Q.blue],[s.N2,Q.coral],[s.N3,Q.cream],[s.N4,Q.mint],[s.N5,Q.blue],[s.O,Q.yellow],[s.F,Q.blue]]; },

  render(t){
    const s=S(TL), X=SAFE_L, END=TL['_ende'];
    background(t); if(t<s.F)header(t,'NEWS');

    // Intro: "Deine Cyber-News für heute: fünf Meldungen, eine Minute!" – Frame 0 = Vorschaubild
    let a=sceneAlpha(t,s.I,s.N1);
    if(a>0){ctx.save();ctx.globalAlpha=a;
      sticker('SA · 19.12.2026',X,290,t,-1,{sz:36,w:900,fill:Q.ink,col:Q.yellow,rot:-2,lw:5,off:7});
      const pk=1+0.05*(1-eOut(prog(t,0,.45)));
      ctx.save();ctx.translate(540,450);ctx.scale(pk,pk);ctx.translate(-540,-450);bigSticker('5 CYBER-NEWS',X-6,380,t,-1);ctx.restore();
      TEASER.forEach((s2,i)=>{const y=600+i*104;
        ctx.save();ctx.translate(X+40,y+40);ctx.beginPath();ctx.arc(5,5,38,0,7);ctx.fillStyle=Q.ink;ctx.fill();ctx.beginPath();ctx.arc(0,0,38,0,7);ctx.fillStyle=Q.white;ctx.fill();
        ctx.lineWidth=5;ctx.strokeStyle=Q.ink;ctx.stroke();txt(String(i+1),0,17,{sz:46,w:900,f:F,col:Q.ink,align:'center'});ctx.restore();
        sticker(s2,X+100,y,t,-1,{sz:fit(s2,46,MAXW-130,800,F),fill:Q.white,rot:(hash(i*3.3)-.5)*3,lw:5,off:7});});
      ctx.restore();}

    // 1 Orlen
    newsScene(t,sceneAlpha(t,s.N1,s.N2),1,'ORLEN (POLEN)',s.N1+0.05,
      ()=>{const k=eBack(prog(t,s.N1+0.1,s.N1+0.45));if(k>0){ctx.save();ctx.translate(520,660);ctx.scale(k,k);fuelPump(0,0,t,w('gestoppt,'));ctx.restore();}},
      [['Cyberangriff',w('Cyberangriff'),Q.red,Q.white],['Gashandel gestoppt',w('Gashandel'),Q.yellow],['Tankstellen in Litauen zu',w('Tankstellen')]],
      'Quellen: heise online · Notes from Poland · TVP World');

    // 2 Shelly
    newsScene(t,sceneAlpha(t,s.N2,s.N3),2,'SHELLY CLOUD',s.N2+0.05,
      ()=>{const k=eBack(prog(t,s.N2+0.1,s.N2+0.45));if(k>0){ctx.save();ctx.translate(540,670);ctx.scale(k,k);cloudService(0,0,t,w('Angreifer'),{label:'Shelly'});ctx.restore();}},
      [['E-Mail-Adressen',w('E-Mail-Adressen'),Q.yellow],['Geräte-IPs',w('Geräte-IPs.'),Q.yellow],['Passwort in der App ändern!',w('Ändere'),Q.ink,Q.yellow]],
      'Quellen: heise online · Caschys Blog');

    // 3 Douglas & Flaconi
    newsScene(t,sceneAlpha(t,s.N3,s.N4),3,'DOUGLAS & FLACONI',s.N3+0.05,
      ()=>{leakingCards(t-s.N3,400,600,{maxY:840});leakingCards(t-s.N3+0.4,760,620,{maxY:840});
        const k=eBack(prog(t,s.N3+0.1,s.N3+0.45));if(k>0){ctx.save();ctx.translate(540,640);ctx.scale(k,k);ctx.translate(-540,-640);
          shopBag(380,640,0.85,t,{fill:Q.pink,label:'Douglas'});shopBag(740,660,0.8,t+1,{fill:Q.mint,label:'Flaconi'});ctx.restore();}},
      [['Namen',w('Namen,')],['Kontaktdaten',w('Kontaktdaten')],['Bestelldaten',w('Bestelldaten')],['könnten abgeflossen sein',w('abgeflossen'),Q.red,Q.white]],
      'Quellen: heise online · Borns IT-Blog');

    // 4 Apple
    newsScene(t,sceneAlpha(t,s.N4,s.N5),4,'APPLE',s.N4+0.05,
      ()=>{const k=eBack(prog(t,s.N4+0.1,s.N4+0.45));if(k>0){ctx.save();ctx.translate(540,655);ctx.scale(0.82*k,0.82*k);smartphone(0,0,t,w('iOS'),{label:'iOS 27.3'});ctx.restore();}},
      [['100+ Lücken',w('hundert')],['Passwörter mitlesbar',w('Passwörter'),Q.red,Q.white],['UPDATE!',w('Update!'),Q.ink,Q.yellow]],
      'Quellen: heise online · Malwarebytes');

    // 5 VMware
    newsScene(t,sceneAlpha(t,s.N5,s.O),5,'VMWARE',s.N5+0.05,
      ()=>{const k=eBack(prog(t,s.N5+0.1,s.N5+0.45));if(k>0){ctx.save();ctx.translate(540,680);ctx.scale(0.9*k,0.9*k);vmEscape(0,0,t,w('Ausbruch'));ctx.restore();}},
      [['3 kritische Lücken',w('kritische'),Q.red,Q.white],['Ausbruch aus der VM',w('Ausbruch')],['Patches da!',w('Patches'),Q.mint]],
      'Quellen: heise online · Broadcom VMSA-2026-0012');

    // Tipp des Tages + Folgen
    a=sceneAlpha(t,s.O,s.F);
    if(a>0){ctx.save();ctx.globalAlpha=a;
      sticker('Tipp des Tages',X,300,t,w('Tipp'),{sz:62,w:900,fill:Q.ink,col:Q.yellow,rot:-2,lw:6,off:9});
      phishingMail(720,600,t,s.O+0.1,{code:'Passwort ändern!'});
      cardList(t,[['Phishing-Mails erwarten','mail',2,w('Rechne')],['Passwort nur in der App','phone',2,w('Passwörter2')]],{y0:880,dy:132});
      ctx.restore();}

    // Schluss: eigene Sequenz nur mit „Folg uns“
    outroFollow(t,s.F);

    captions(t,{until:s.F-0.05});
  },

  sfx(TL){
    const s=S(TL), ev=[], END=TL['_ende'];
    ev.push({t:0,type:'boom',g:.6},{t:w('fünf'),type:'pop',f:760,g:.22});
    [s.N1,s.N2,s.N3,s.N4,s.N5,s.O].forEach(x=>ev.push({t:x-0.25,type:'whoosh',g:.26},{t:x+0.05,type:'ding',g:.18}));
    ev.push({t:w('Cyberangriff'),type:'pop',f:420,g:.2},{t:w('gestoppt,'),type:'clack',g:.35},{t:w('Tankstellen'),type:'pop',f:560,g:.18});
    ev.push({t:w('Angreifer'),type:'clack',g:.3},{t:w('E-Mail-Adressen'),type:'pop',f:480,g:.18},{t:w('Geräte-IPs.'),type:'pop',f:560,g:.18},{t:w('Ändere'),type:'pop',f:700,g:.22});
    ['Namen,','Kontaktdaten','Bestelldaten'].forEach(k=>ev.push({t:w(k),type:'pop',f:420,g:.18}));
    ev.push({t:w('abgeflossen'),type:'pop',f:880,g:.24});
    ev.push({t:w('iOS'),type:'whoosh',d:.3,g:.15},{t:w('hundert'),type:'pop',f:520,g:.18},{t:w('Passwörter'),type:'pop',f:760,g:.22},{t:w('Update!'),type:'pop',f:900,g:.26});
    ev.push({t:w('kritische'),type:'pop',f:420,g:.2},{t:w('Ausbruch'),type:'clack',g:.32},{t:w('Patches'),type:'pop',f:700,g:.22});
    ev.push({t:w('Rechne'),type:'pop',f:640,g:.22},{t:w('Passwörter2'),type:'pop',f:700,g:.22});
    ev.push({t:s.F-0.25,type:'whoosh',g:.28},{t:s.F+0.05,type:'pop',f:760,g:.3},{t:s.F+0.45,type:'pop',f:640,g:.25},{t:s.F+1.3,type:'click',g:.4});
    return ev;
  }
};
})();
