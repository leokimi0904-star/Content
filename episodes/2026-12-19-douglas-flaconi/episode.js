// Daily News 2026-12-19: Datenlecks bei Douglas und Flaconi (langes Format, ~39 s)
(() => {
const S = TL => ({ A:0, B:TL['Bei']-0.2, C:TL['Möglicherweise']-0.2, D:TL['Wie']-0.2, E:TL['Bei2']-0.2, F:TL['Heißt']-0.25 });

function flagDE(x,y,s=1){ctx.save();ctx.translate(x,y);ctx.scale(s,s);shadowBox(0,0,120,78,8,Q.ink,{lw:5,off:5});
  [['#141414',0],['#dd0000',26],['#ffce00',52]].forEach(([c,yy])=>{ctx.fillStyle=c;ctx.fillRect(3,3+yy,114,24);});ctx.restore();}
function dashedArrow(x1,y1,x2,y2,k){if(k<=0)return;const x=lerp(x1,x2,k),y=lerp(y1,y2,k);
  ctx.save();ctx.setLineDash([16,12]);ctx.lineWidth=7;ctx.strokeStyle=Q.ink;ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x,y);ctx.stroke();ctx.setLineDash([]);
  const a=Math.atan2(y2-y1,x2-x1);ctx.translate(x,y);ctx.rotate(a);ctx.fillStyle=Q.ink;ctx.beginPath();ctx.moveTo(10,0);ctx.lineTo(-22,-18);ctx.lineTo(-22,18);ctx.closePath();ctx.fill();ctx.restore();}

window.EPISODE = {
  duration: 'auto',
  scenes: TL => { const s=S(TL); return [[s.A,Q.yellow],[s.B,Q.blue],[s.C,Q.coral],[s.D,Q.cream],[s.E,Q.blue],[s.F,Q.yellow]]; },

  render(t){
    const s=S(TL), X=SAFE_L, END=TL['_ende'];
    background(t); header(t,'NEWS');

    // A – Hook: "Datenleck bei Douglas – und auch bei Flaconi!"
    let a=sceneAlpha(t,s.A,s.B);
    if(a>0){ctx.save();ctx.globalAlpha=a;
      leakingCards(t,390,470,{maxY:820});leakingCards(t+0.4,820,500,{maxY:820});
      shopBag(330,500,1.0,t,{fill:Q.pink,label:'Douglas'});
      shopBag(760,530,0.9,t+1,{fill:Q.mint,label:'Flaconi'});
      const pk=1+0.05*(1-eOut(prog(t,0,.45)));
      ctx.save();ctx.translate(540,900);ctx.scale(pk,pk);ctx.translate(-540,-900);
      sticker('EILMELDUNG',X,760,t,-1,{sz:40,w:900,fill:Q.ink,col:Q.yellow,rot:-2,lw:5,off:7});
      bigSticker('DATENLECK!',X-6,850,t,-1);
      ctx.restore();
      stickerSeq([['bei Douglas',w('Douglas'),Q.white],['+ Flaconi!',w('Flaconi!'),Q.blue,Q.white]],X,1060,t,{sz:64});
      noteSticker('Quellen: heise online · Borns IT-Blog · Dez. 2026',X,1210,t,1.2,{max:24});
      ctx.restore();}

    // B – "Bei Douglas haben Unbekannte auf die Kundendatenplattform zugegriffen. Betroffen sind mehrere Länder, auch Deutschland."
    a=sceneAlpha(t,s.B,s.C);
    if(a>0){ctx.save();ctx.globalAlpha=a;
      const k=eBack(prog(t,s.B,s.B+.35));
      ctx.save();ctx.translate(540,460);ctx.scale(k,k);ctx.translate(-540,-460);database(540,330,t,w('zugegriffen.'));ctx.restore();
      sticker('Kundendaten',600,610,t,w('Kundendatenplattform'),{sz:40,w:900,fill:Q.yellow,rot:5});
      stickerSeq([['Unbekannte',w('Unbekannte'),Q.red,Q.white],['hatten',w('auf'),Q.white],['Zugriff!',w('zugegriffen.'),Q.ink,Q.yellow]],X,760,t,{sz:64});
      sticker('mehrere Länder',X,990,t,w('mehrere'),{sz:56,fill:Q.white,rot:-2});
      const kd=eBack(prog(t,w('Deutschland.'),w('Deutschland.')+.3));
      if(kd>0){ctx.save();ctx.translate(X+60,1160);ctx.scale(kd,kd);flagDE(-60,-39);ctx.restore();}
      sticker('auch Deutschland',X+150,1126,t,w('Deutschland.'),{sz:56,fill:Q.yellow,rot:2});
      ctx.restore();}

    // C – "Möglicherweise abgeflossen: Namen, Kontaktdaten und weitere Profildaten. Zahlungsdaten laut Douglas nicht."
    a=sceneAlpha(t,s.C,s.D);
    if(a>0){ctx.save();ctx.globalAlpha=a;
      sticker('Möglicherweise abgeflossen:',X,300,t,w('Möglicherweise'),{sz:fit('Möglicherweise abgeflossen:',54,MAXW-40,900,F),w:900,fill:Q.yellow,rot:-2});
      cardList(t,[['Namen','person',1,w('Namen,')],['Kontaktdaten','phone',1,w('Kontaktdaten')],
        ['Profildaten','id',1,w('Profildaten.')],['Zahlungsdaten','card',0,w('Zahlungsdaten'),'laut Douglas nicht']],{y0:440,placeholders:s.C});
      ctx.restore();}

    // D – "Wie viele Kunden betroffen sind, ist noch unklar."
    a=sceneAlpha(t,s.D,s.E);
    if(a>0){ctx.save();ctx.globalAlpha=a;
      sticker('Wie viele Kunden?',X,300,t,w('Wie'),{sz:72,w:900,fill:Q.white,rot:-2,lw:6,off:9});
      iconGrid(t,w('Kunden'),{n:15,cols:5,y0:560,dy:150,step:0.05,draw:(x,y,k,i)=>{ctx.save();ctx.translate(x,y);ctx.scale(k,k);
        ctx.beginPath();ctx.arc(5,5,52,0,7);ctx.fillStyle=Q.ink;ctx.fill();ctx.beginPath();ctx.arc(0,0,52,0,7);ctx.fillStyle=[Q.pink,Q.mint,Q.yellow,Q.white,Q.blue][i%5];ctx.fill();
        ctx.lineWidth=5;ctx.strokeStyle=Q.ink;ctx.stroke();icon('person',0,0);
        if(t>w('unklar.')){ctx.beginPath();ctx.arc(34,-34,22,0,7);ctx.fillStyle=Q.red;ctx.fill();ctx.stroke();txt('?',34,-23,{sz:30,w:900,f:F,col:Q.white,align:'center'});}
        ctx.restore();}});
      sticker('NOCH UNKLAR',X+60,1010,t,w('unklar.'),{sz:84,w:900,fill:Q.red,col:Q.white,rot:-3,lw:7,off:12});
      ctx.restore();}

    // E – "Bei Flaconi lief der Angriff über einen Dienstleister. Dort geht es um E-Mail-Adressen, Namen und Bestelldetails."
    a=sceneAlpha(t,s.E,s.F);
    if(a>0){ctx.save();ctx.globalAlpha=a;
      const kb=eBack(prog(t,s.E,s.E+.35));
      ctx.save();ctx.translate(250,470);ctx.scale(kb*0.8,kb*0.8);shopBag(0,0,1,t,{fill:Q.mint,label:'Flaconi'});ctx.restore();
      dashedArrow(380,470,520,470,eOut(prog(t,w('Angriff'),w('Angriff')+.4)));
      const kl=eBack(prog(t,w('über'),w('über')+.35));
      if(kl>0){ctx.save();ctx.translate(720,460);ctx.scale(0.68*kl,0.68*kl);laptop(0,0,t,w('Dienstleister.'),{label:'DIENSTLEISTER'});ctx.restore();}
      cardList(t,[['E-Mail-Adressen','mail',1,w('E-Mail-Adressen,')],['Namen','person',1,w('Namen')],['Bestelldetails','ticket',1,w('Bestelldetails.')]],{y0:760,dy:132,placeholders:s.E+0.6});
      ctx.restore();}

    // F – Tipp: "Rechne mit Phishing-Mails ... Klick keine Links, log dich nur direkt in der App ein. ... Passwort ... ändere es jetzt!"
    a=sceneAlpha(t,s.F,99);
    if(a>0){ctx.save();ctx.globalAlpha=a;
      phishingMail(560,520,t,s.F,{code:'Bestellung #48213'});
      sticker('Phishing!',690,290,t,w('Phishing-Mails,'),{sz:44,w:900,fill:Q.ink,col:Q.yellow,rot:6});
      cardList(t,[['Keine Links klicken','mail',2,w('Klick')],['Nur in der App einloggen','phone',2,w('log')],
        ['Passwort doppelt? Ändern!','key',2,w('Douglas-Passwort')]],{y0:780,dy:132});
      followCard(t,END+0.15,{y:1300,clickAt:END+0.95});
      ctx.restore();}

    captions(t,{until:END+0.1});
  },

  sfx(TL){
    const s=S(TL), ev=[], END=TL['_ende'];
    ev.push({t:0,type:'boom',g:.6});
    ev.push({t:w('Douglas'),type:'pop',f:600,g:.22},{t:w('Flaconi!'),type:'pop',f:760,g:.25});
    [s.B,s.C,s.D,s.E,s.F].forEach(x=>ev.push({t:x-0.25,type:'whoosh',g:.26}));
    ev.push({t:w('Unbekannte'),type:'pop',f:420,g:.16},{t:w('zugegriffen.'),type:'clack',g:.42});
    ev.push({t:w('mehrere'),type:'pop',f:520,g:.16},{t:w('Deutschland.'),type:'pop',f:700,g:.22});
    ['Namen,','Kontaktdaten','Profildaten.'].forEach(k=>ev.push({t:w(k),type:'pop',f:380,g:.22}));
    ev.push({t:w('Zahlungsdaten'),type:'pop',f:700,g:.2});
    for(let k=0;k<15;k++)ev.push({t:w('Kunden')+k*0.05,type:'pop',f:500+(k%5)*80,d:.07,g:.08,pan:-.5+(k%5)*.25});
    ev.push({t:w('unklar.'),type:'ding',g:.28});
    ev.push({t:w('Angriff'),type:'whoosh',d:.35,g:.2},{t:w('Dienstleister.'),type:'clack',g:.35});
    ['E-Mail-Adressen,','Namen','Bestelldetails.'].forEach(k=>ev.push({t:w(k),type:'pop',f:420,g:.2}));
    ev.push({t:w('Phishing-Mails,'),type:'pop',f:880,g:.25});
    ['Klick','log','Douglas-Passwort'].forEach(k=>ev.push({t:w(k),type:'pop',f:640,g:.22}));
    ev.push({t:END+0.15,type:'pop',f:640,g:.25},{t:END+0.95,type:'click',g:.35});
    return ev;
  }
};
})();
