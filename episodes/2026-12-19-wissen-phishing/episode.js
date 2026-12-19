// Erklärvideo 2026-12-19: Phishing erkennen – 4 Warnzeichen (langes Format, ~38 s)
(() => {
const S = TL => ({ A:0, B:TL['Phishing']-0.2, C:TL['Warnzeichen2']-0.2, D:TL['Zwei:']-0.2, E:TL['Drei:']-0.2,
                   F:TL['Vier:']-0.2, G:TL['Im']-0.25 });

window.EPISODE = {
  duration: 'auto',
  scenes: TL => { const s=S(TL); return [[s.A,Q.yellow],[s.B,Q.blue],[s.C,Q.coral],[s.D,Q.cream],[s.E,Q.blue],[s.F,Q.mint],[s.G,Q.yellow]]; },

  render(t){
    const s=S(TL), X=SAFE_L, END=TL['_ende'];
    background(t); header(t,'WISSEN');

    // A – Hook: "Echte Mail – oder Phishing? Vier Warnzeichen verraten es dir."
    let a=sceneAlpha(t,s.A,s.B);
    if(a>0){ctx.save();ctx.globalAlpha=a;
      phishingMail(560,560,t,-1,{code:'Konto gesperrt!'});
      const pk=1+0.05*(1-eOut(prog(t,0,.45)));
      ctx.save();ctx.translate(540,920);ctx.scale(pk,pk);ctx.translate(-540,-920);
      sticker('ECHTE MAIL',X,800,t,-1,{sz:64,w:900,fill:Q.white,rot:-2,lw:6,off:9});
      sticker('ODER',X+measure('ECHTE MAIL',64,900,F)+66,815,t,-1,{sz:40,w:900,fill:Q.ink,col:Q.yellow,rot:4,lw:5,off:7});
      bigSticker('PHISHING?',X-6,920,t,-1);
      ctx.restore();
      sticker('4 Warnzeichen',X,1140,t,w('Vier'),{sz:62,w:900,fill:Q.blue,col:Q.white,rot:-2});
      ctx.restore();}

    // B – "Phishing heißt: Betrüger geben sich als Bank, Paketdienst oder Shop aus, um an deine Daten zu kommen."
    a=sceneAlpha(t,s.B,s.C);
    if(a>0){ctx.save();ctx.globalAlpha=a;
      sticker('Phishing =',X,300,t,w('Phishing'),{sz:66,w:900,fill:Q.yellow,rot:-2,lw:6,off:9});
      sticker('Betrüger tarnen sich als …',X,420,t,w('Betrüger'),{sz:44,fill:Q.white,rot:1});
      cardList(t,[['Bank','card',1,w('Bank,')],['Paketdienst','box',1,w('Paketdienst')],['Online-Shop','bag',1,w('Shop')]],{y0:540,dy:136,placeholders:w('Betrüger')});
      sticker('Ziel: deine Daten',X,990,t,w('Daten'),{sz:76,w:900,fill:Q.red,col:Q.white,rot:-3,lw:7,off:12});
      ctx.restore();}

    // C – 1: Druck. „Ihr Konto wird gesperrt!“
    a=sceneAlpha(t,s.C,s.D);
    if(a>0){ctx.save();ctx.globalAlpha=a;
      chapter(1,'DRUCK',X,290,t,w('eins:'));
      const kc=eBack(prog(t,s.C+0.1,s.C+0.45));
      if(kc>0){ctx.save();ctx.translate(540,720);ctx.scale(kc,kc);alarmClock(0,0,t,w('Druck.'));ctx.restore();}
      notification(X,970,t,w('„Ihr'),{title:'Ihre Bank · jetzt',text:'Ihr Konto wird gesperrt!'});
      ctx.restore();}

    // D – 2: unpersönliche Anrede wie „Sehr geehrter Kunde“
    a=sceneAlpha(t,s.D,s.E);
    if(a>0){ctx.save();ctx.globalAlpha=a;
      chapter(2,'ANREDE',X,290,t,w('Zwei:'));
      mailView(X,470,t,w('Zwei:')+0.15,{from:'info@kundenservice-24.net',subject:'Ihr Kundenkonto',
        lines:['Sehr geehrter Kunde,','bitte bestätigen Sie Ihre','Daten innerhalb von 24 h.'],mark:0,tMark:w('„Sehr')});
      sticker('Kein Name? Verdächtig!',X,1010,t,w('Kunde“.'),{sz:58,w:900,fill:Q.red,col:Q.white,rot:-2,lw:6,off:10});
      ctx.restore();}

    // E – 3: der Link. Gedrückt halten, Adresse prüfen, vertauschter Buchstabe = Finger weg
    a=sceneAlpha(t,s.E,s.F);
    if(a>0){ctx.save();ctx.globalAlpha=a;
      chapter(3,'DER LINK',X,290,t,w('Drei:'));
      urlBar(X,480,t,w('Link.'),{url:'meine-bnak.de/login',bad:[7,9],tBad:w('vertauschter')});
      sticker('gedrückt halten → Adresse prüfen',X,680,t,w('Halte'),{sz:fit('gedrückt halten → Adresse prüfen',44,MAXW-50,800,F),fill:Q.white,rot:1});
      sticker('echt wäre: meine-bank.de',X,790,t,w('Buchstabe'),{sz:44,w:800,fill:Q.mint,rot:-1});
      bigSticker('FINGER WEG!',X-6,920,t,w('Finger'),{max:110});
      ctx.restore();}

    // F – 4: Sie wollen PIN, TAN oder Passwort. Das fragt deine Bank niemals per Mail ab.
    a=sceneAlpha(t,s.F,s.G);
    if(a>0){ctx.save();ctx.globalAlpha=a;
      chapter(4,'DATEN-ABFRAGE',X,290,t,w('Vier:'));
      cardList(t,[['PIN','lock',1,w('PIN,')],['TAN','key',1,w('TAN')],['Passwort','id',1,w('Passwort.')]],{y0:470,dy:136,placeholders:w('Vier:')+0.1});
      sticker('Deine Bank fragt',X,920,t,w('fragt'),{sz:56,w:900,fill:Q.white,rot:-1});
      stickerSeq([['NIEMALS',w('niemals'),Q.red,Q.white,76],['per Mail!',w('Mail2'),Q.white]],X,1030,t,{sz:60});
      ctx.restore();}

    // G – Tipp + Speichern: "Im Zweifel: Mail löschen und direkt in der App nachsehen. Speicher dir das Video …"
    a=sceneAlpha(t,s.G,99);
    if(a>0){ctx.save();ctx.globalAlpha=a;
      sticker('Im Zweifel:',X,300,t,w('Zweifel:'),{sz:66,w:900,fill:Q.ink,col:Q.yellow,rot:-2,lw:6,off:9});
      cardList(t,[['Mail löschen','mail',2,w('löschen')],['In der App nachsehen','phone',2,w('nachsehen.')]],{y0:440,dy:136});
      const kb=eBack(prog(t,w('Speicher'),w('Speicher')+.35));
      if(kb>0){ctx.save();ctx.translate(X+70,840);ctx.scale(kb,kb);ctx.rotate(-0.08);
        shadowBox(-60,-70,120,140,16,Q.blue,{lw:6,off:9});ctx.fillStyle=Q.white;ctx.beginPath();ctx.moveTo(-26,-40);ctx.lineTo(26,-40);ctx.lineTo(26,42);ctx.lineTo(0,20);ctx.lineTo(-26,42);ctx.closePath();ctx.fill();ctx.restore();}
      stickerSeq([['Video',w('Video'),Q.white],['speichern!',w('Video')+0.15,Q.blue,Q.white]],X+170,800,t,{sz:64});
      followCard(t,END+0.15,{y:1300,clickAt:END+0.95});
      ctx.restore();}

    captions(t,{until:END+0.1});
  },

  sfx(TL){
    const s=S(TL), ev=[], END=TL['_ende'];
    ev.push({t:0,type:'boom',g:.55},{t:w('Vier'),type:'pop',f:760,g:.25});
    [s.B,s.C,s.D,s.E,s.F,s.G].forEach(x=>ev.push({t:x-0.25,type:'whoosh',g:.26}));
    ev.push({t:w('Phishing'),type:'pop',f:600,g:.2});
    ['Bank,','Paketdienst','Shop'].forEach((k,i)=>ev.push({t:w(k),type:'pop',f:420+i*80,g:.2}));
    ev.push({t:w('Daten'),type:'pop',f:880,g:.25});
    ['eins:','Zwei:','Drei:','Vier:'].forEach(k=>ev.push({t:w(k),type:'ding',g:.22}));
    ev.push({t:w('Druck.'),type:'ticks',until:w('Druck.')+0.6,g:.14},{t:w('„Ihr'),type:'pop',f:520,g:.25});
    ev.push({t:w('„Sehr'),type:'whoosh',d:.3,g:.15},{t:w('Kunde“.'),type:'pop',f:760,g:.25});
    ev.push({t:w('vertauschter'),type:'clack',g:.3},{t:w('Finger'),type:'pop',f:900,g:.3});
    ['PIN,','TAN','Passwort.'].forEach(k=>ev.push({t:w(k),type:'pop',f:380,g:.22}));
    ev.push({t:w('niemals'),type:'pop',f:880,g:.3});
    ev.push({t:w('löschen'),type:'pop',f:640,g:.22},{t:w('nachsehen.'),type:'pop',f:700,g:.22},{t:w('Speicher'),type:'pop',f:760,g:.25});
    ev.push({t:END+0.15,type:'pop',f:640,g:.25},{t:END+0.95,type:'click',g:.35});
    return ev;
  }
};
})();
