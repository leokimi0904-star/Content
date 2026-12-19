// Folge 2026-12-19: Datenleck bei Ryanair-Zahlungspartner APEXX
// Jede Szene hängt am Wort-Timing (TL) aus timeline.json; w('Wort') = Startzeit des Wortes minus 0,1 s.
(() => {
const S = TL => ({ A:0, B:TL['Unbekannte']-0.16, C:TL['Rund']-0.16, D:TL['Abgeflossen:']-0.16, E:TL['Mail']-0.36 });

window.EPISODE = {
  duration: 15,

  scenes: TL => { const s=S(TL); return [[s.A,Q.yellow],[s.B,Q.blue],[s.C,Q.cream],[s.D,Q.coral],[s.E,Q.yellow]]; },

  render(t){
    const s=S(TL), X=SAFE_L;
    background(t); header(t);

    // A – "Eilmeldung: Datenleck bei Ryanair!"  (Hook: Frame 0 muss sofort lesbar sein)
    let a=sceneAlpha(t,s.A,s.B);
    if(a>0){ctx.save();ctx.globalAlpha=a;
      const px=lerp(470,610,t/s.B);
      leakingCards(t,px,470);
      ctx.setLineDash([16,14]);ctx.strokeStyle='rgba(20,20,20,0.45)';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(-50,560);ctx.quadraticCurveTo(px-300,470,px-230,500);ctx.stroke();ctx.setLineDash([]);
      plane(px,470,1.0,t);
      const pk=1+0.05*(1-eOut(prog(t,0,.45)));
      ctx.save();ctx.translate(540,960);ctx.scale(pk,pk);ctx.translate(-540,-960);
      sticker('EILMELDUNG',X,770,t,-1,{sz:40,w:900,fill:Q.ink,col:Q.yellow,rot:-2,lw:5,off:7});
      bigSticker('DATENLECK!',X-6,870,t,-1);
      ctx.restore();
      stickerSeq([['bei',w('bei'),Q.white],['Ryanair!',w('Ryanair!'),Q.blue,Q.white,84]],X,1110,t,{sz:84});
      noteSticker('Quelle: RTÉ · BleepingComputer · 11.12.2026',X,1300,t,1.9,{max:24});
      ctx.restore();}

    // B – "Unbekannte sind beim Zahlungsdienstleister APEXX eingedrungen."
    a=sceneAlpha(t,s.B,s.C);
    if(a>0){ctx.save();ctx.globalAlpha=a;
      const k=eBack(prog(t,s.B,s.B+.35)), tOpen=w('eingedrungen.');
      ctx.save();ctx.translate(540,620);ctx.scale(k,k);ctx.translate(-540,-620);padlock(540,620,t,tOpen);ctx.restore();
      sticker('APEXX',650,770,t,w('APEXX'),{sz:44,w:900,fill:Q.white,rot:8});
      const e=stickerSeq([['Unbekannte',w('Unbekannte')],['sind',w('sind'),Q.yellow],['beim',w('beim')],['Zahlungs-',w('Zahlungsdienstleister'),Q.yellow],
        ['dienstleister',w('Zahlungsdienstleister')+0.32,Q.yellow],['APEXX',w('APEXX'),Q.red,Q.white],['eingedrungen.',w('eingedrungen.'),Q.ink,Q.yellow]],X,930,t,{sz:66});
      noteSticker('APEXX = Zahlungspartner von Ryanair',X,e+6,t,tOpen+0.25,{fill:Q.mint,max:30});
      ctx.restore();}

    // C – "Rund 500.000 Passagiere sind betroffen."
    a=sceneAlpha(t,s.C,s.D);
    if(a>0){ctx.save();ctx.globalAlpha=a;
      counter(t,500000,s.C+0.05,TL['Passagiere']-0.15,{appear:s.C-0.05});
      sticker('Passagiere',540-measure('Passagiere',52,800,F)/2-22,620,t,w('Passagiere'),{sz:52,fill:Q.mint,rot:-2});
      const g0=w('Passagiere')+0.1;
      iconGrid(t,g0,{draw:(x,y,k,i)=>ticket(x,y,k,(hash(i*5.1)-.5)*0.25,[Q.yellow,Q.mint,Q.pink,Q.blue,Q.white][(i+Math.floor(i/5))%5])});
      noteSticker('1 Ticket = 25.000 Passagiere',X,1150,t,g0+0.7,{max:26});
      sticker('betroffen!',X-4,1250,t,w('betroffen.'),{sz:96,w:900,fill:Q.red,col:Q.white,rot:-3,lw:7,off:12});
      ctx.restore();}

    // D – "Abgeflossen: Namen, Kontaktdaten und Buchungscodes."
    a=sceneAlpha(t,s.D,s.E);
    if(a>0){ctx.save();ctx.globalAlpha=a;
      sticker('Abgeflossen:',X,330,t,w('Abgeflossen:'),{sz:56,w:900,fill:Q.yellow,rot:-2});
      cardList(t,[['Namen','person',1,w('Namen,')],['Kontaktdaten','phone',1,w('Kontaktdaten')],
        ['Buchungscodes','ticket',1,w('Buchungscodes.')],['Zahlungsdaten','card',0,w('Buchungscodes.')+0.25,'laut Ryanair sicher']],{placeholders:s.D});
      ctx.restore();}

    // E – "Mail mit deinem Buchungscode? Kann trotzdem Fake sein!"
    a=sceneAlpha(t,s.E,99);
    if(a>0){ctx.save();ctx.globalAlpha=a;
      phishingMail(560,640,t,s.E);
      sticker('Phishing!',700,300,t,w('Buchungscode?')+0.3,{sz:44,w:900,fill:Q.ink,col:Q.yellow,rot:6});
      const e=stickerSeq([['Mail',w('Mail')],['mit',w('mit')],['deinem',w('deinem')],['Buchungscode?',w('Buchungscode?'),Q.blue,Q.white]],X,880,t,{sz:62});
      stickerSeq([['Kann',w('Kann')],['trotzdem',w('trotzdem')],['FAKE',w('Fake'),Q.red,Q.white,92],['sein!',w('sein!')]],X,e+4,t,{sz:70});
      followCard(t,TL['sein!']-0.45,{clickAt:14.55});
      ctx.restore();}
  },

  // Soundeffekte synchron zu den Animationen (tools/sound.py mischt sie ins Musikbett)
  sfx(TL){
    const s=S(TL), ev=[];
    ev.push({t:0,type:'boom',g:.6});
    ev.push({t:w('bei'),type:'pop',f:600,g:.2},{t:w('Ryanair!'),type:'pop',f:760,g:.25});
    [s.B,s.C,s.D,s.E].forEach(x=>ev.push({t:x-0.25,type:'whoosh',g:.28}));
    ['Unbekannte','sind','beim','Zahlungsdienstleister','APEXX'].forEach((k,i)=>ev.push({t:w(k),type:'pop',f:420+i*60,g:.16}));
    ev.push({t:w('eingedrungen.'),type:'clack',g:.45});
    ev.push({t:s.C+0.05,type:'ticks',until:TL['Passagiere']-0.15,g:.12});
    ev.push({t:TL['Passagiere']-0.15,type:'ding',g:.3});
    for(let k=0;k<20;k++)ev.push({t:w('Passagiere')+0.1+k*0.04,type:'pop',f:500+(k%5)*80,d:.07,g:.1,pan:-.5+(k%5)*.25});
    ev.push({t:w('betroffen.'),type:'pop',f:900,g:.25});
    ['Namen,','Kontaktdaten','Buchungscodes.'].forEach(k=>ev.push({t:w(k),type:'pop',f:380,g:.22}));
    ev.push({t:w('Buchungscodes.')+0.25,type:'pop',f:700,g:.2});
    ev.push({t:w('Fake'),type:'pop',f:880,g:.3});
    ev.push({t:TL['sein!']-0.45,type:'pop',f:640,g:.25},{t:14.55,type:'click',g:.35});
    return ev;
  }
};
})();
