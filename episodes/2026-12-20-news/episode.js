// Daily News 2026-12-20: 5 Cyber-News (Überblick, ~48 s)
(() => {
const S = TL => ({ I:0, N1:TL['Eins:']-0.2, N2:TL['Zwei:']-0.2, N3:TL['Drei:']-0.2, N4:TL['Vier:']-0.2, N5:TL['Fünf:']-0.2, O:TL['Tipp']-0.25, F:TL['Folg']-0.3 });
const TEASER = ['Hugendubel erneut angegriffen','Booking.com: Ausweisdaten','1Password: Fake-Bewerbung','Linux-Lücke „Dirty Wrap“','IP-Speicherpflicht beschlossen'];

function newsScene(t,a,n,title,t0,draw,facts,source){
  if(a<=0)return;ctx.save();ctx.globalAlpha=a;
  newsHead(t,n,5,title,t0);
  draw();
  stickerSeq(facts,SAFE_L,880,t,{sz:54});
  noteSticker(source,SAFE_L,1200,t,t0+0.4,{max:24});
  ctx.restore();
}
function pop(t,t0,x,y,s,fn){const k=eBack(prog(t,t0,t0+.35));if(k<=0)return;ctx.save();ctx.translate(x,y);ctx.scale(k*s,k*s);fn();ctx.restore();}

// Ausweis-Karte, ab tLeak fliegen Kopien davon
function idCard(t,tLeak){
  const draw=(rot,a)=>{ctx.save();ctx.rotate(rot);ctx.globalAlpha*=a;
    shadowBox(-230,-140,460,280,22,Q.white,{lw:7,off:11});
    ctx.fillStyle=Q.blue;ctx.fillRect(-226,-136,452,50);txt('AUSWEIS',0,-98,{sz:34,w:900,f:F,col:Q.white,align:'center'});
    shadowBox(-200,-66,150,180,14,'#dfe6f5',{lw:5,off:0});
    ctx.fillStyle=Q.ink;ctx.beginPath();ctx.arc(-125,-6,34,0,7);ctx.fill();ctx.beginPath();ctx.roundRect(-175,40,100,60,[40,40,6,6]);ctx.fill();
    ctx.fillStyle='#bbb';[[-20,-40,190],[-20,0,150],[-20,40,170],[-20,80,110]].forEach(([x,y,w2])=>{ctx.fillRect(x,y,w2,16);});
    ctx.restore();};
  const k=prog(t,tLeak,tLeak+1.2);
  if(k>0)[0,1].forEach(i=>{const kk=clamp(k*1.3-i*0.3);if(kk<=0)return;ctx.save();ctx.translate(230+i*40,60+i*50);ctx.translate(kk*90,kk*20);ctx.scale(0.45,0.45);draw(0.2+i*0.15,1-kk*0.6);ctx.restore();});
  draw(-0.04,1);
}
// Terminal: whoami -> root
function terminal(t,t0,tRoot){
  shadowBox(-300,-170,600,330,22,Q.ink,{lw:7,off:11});
  [Q.red,Q.yellow,Q.mint].forEach((c,i)=>{ctx.beginPath();ctx.arc(-260+i*34,-136,10,0,7);ctx.fillStyle=c;ctx.fill();});
  const l1='$ whoami', n=Math.floor(clamp((t-t0)/0.6)*l1.length);
  txt(l1.slice(0,n),-260,-60,{sz:48,w:700,f:'monospace',col:Q.mint});
  if(t>t0+0.7&&t<tRoot)txt('user',-260,10,{sz:48,w:700,f:'monospace',col:'#ccc'});
  if(t>=tRoot){const k=eBack(prog(t,tRoot,tRoot+.3));ctx.save();ctx.translate(-260,10);ctx.scale(k,k);txt('root',0,0,{sz:64,w:900,f:'monospace',col:Q.red});ctx.restore();}
  if(Math.floor(t*2)%2===0)ctx.fillStyle=Q.white,ctx.fillRect(-260,60,26,40);
}
// IP-Liste mit Stempel "3 MONATE"
function ipLog(t,tStamp){
  shadowBox(-260,-190,520,360,20,Q.white,{lw:7,off:11});
  txt('IP-ADRESSEN',0,-130,{sz:40,w:900,f:F,col:Q.ink,align:'center'});ctx.fillStyle=Q.ink;ctx.fillRect(-210,-110,420,6);
  ['203.0.113.7','198.51.100.24','192.0.2.181','203.0.113.92'].forEach((s,i)=>txt(s,0,-50+i*58,{sz:40,w:700,f:'monospace',col:'#444',align:'center'}));
  const k=eBack(prog(t,tStamp,tStamp+.3));
  if(k>0){ctx.save();ctx.translate(90,90);ctx.rotate(-0.25);ctx.scale(k,k);ctx.lineWidth=10;ctx.strokeStyle=Q.red;ctx.fillStyle='rgba(255,255,255,0.85)';
    ctx.beginPath();ctx.roundRect(-170,-60,340,120,16);ctx.fill();ctx.stroke();txt('3 MONATE',0,22,{sz:64,w:900,f:F,col:Q.red,align:'center'});ctx.restore();}
}

window.EPISODE = {
  duration: 'auto',
  scenes: TL => { const s=S(TL); return [[s.I,Q.yellow],[s.N1,Q.blue],[s.N2,Q.coral],[s.N3,Q.cream],[s.N4,Q.mint],[s.N5,Q.blue],[s.O,Q.yellow],[s.F,Q.blue]]; },

  render(t){
    const s=S(TL), X=SAFE_L;
    background(t); if(t<s.F)header(t,'NEWS');

    // Intro – Frame 0 = Vorschaubild
    let a=sceneAlpha(t,s.I,s.N1);
    if(a>0){ctx.save();ctx.globalAlpha=a;
      sticker('SO · 20.12.2026',X,290,t,-1,{sz:36,w:900,fill:Q.ink,col:Q.yellow,rot:-2,lw:5,off:7});
      const pk=1+0.05*(1-eOut(prog(t,0,.45)));
      ctx.save();ctx.translate(540,450);ctx.scale(pk,pk);ctx.translate(-540,-450);bigSticker('5 CYBER-NEWS',X-6,380,t,-1);ctx.restore();
      TEASER.forEach((s2,i)=>{const y=600+i*104;
        ctx.save();ctx.translate(X+40,y+40);ctx.beginPath();ctx.arc(5,5,38,0,7);ctx.fillStyle=Q.ink;ctx.fill();ctx.beginPath();ctx.arc(0,0,38,0,7);ctx.fillStyle=Q.white;ctx.fill();
        ctx.lineWidth=5;ctx.strokeStyle=Q.ink;ctx.stroke();txt(String(i+1),0,17,{sz:46,w:900,f:F,col:Q.ink,align:'center'});ctx.restore();
        sticker(s2,X+100,y,t,-1,{sz:fit(s2,46,MAXW-130,800,F),fill:Q.white,rot:(hash(i*3.3)-.5)*3,lw:5,off:7});});
      ctx.restore();}

    // 1 Hugendubel
    newsScene(t,sceneAlpha(t,s.N1,s.N2),1,'HUGENDUBEL',s.N1+0.05,
      ()=>pop(t,s.N1+0.1,540,650,0.95,()=>laptop(0,0,t,w('offline,'),{label:'SHOP OFFLINE'})),
      [['erneut angegriffen',w('erneut'),Q.red,Q.white],['Shop, App, E-Books offline',w('Onlineshop,'),Q.yellow],['Filialen offen',w('Filialen'),Q.mint]],
      'Quellen: heise online · Borns IT-Blog · Caschys Blog');

    // 2 Booking.com
    newsScene(t,sceneAlpha(t,s.N2,s.N3),2,'BOOKING.COM',s.N2+0.05,
      ()=>pop(t,s.N2+0.1,500,660,1,()=>idCard(t,w('abgeflossen'))),
      [['Dienstleister gehackt',w('Dienstleister'),Q.yellow],['Ausweisdaten',w('Ausweisdaten'),Q.white],['Selfies',w('Selfies'),Q.white],['könnten abgeflossen sein',w('abgeflossen'),Q.red,Q.white]],
      'Quellen: heise online · Neowin');

    // 3 1Password
    newsScene(t,sceneAlpha(t,s.N3,s.N4),3,'1PASSWORD',s.N3+0.05,
      ()=>{notification(X,470,t,s.N3+0.3,{title:'Recruiter · Jobangebot',text:'Bitte Coding-Test ausführen!'});
        pop(t,w('Passwort-Tresore'),800,810,0.48,()=>padlock(0,0,t,1e9));},
      [['Fake-Bewerbung',w('gefälschten'),Q.red,Q.white],['Namen & E-Mails weg',w('Namen'),Q.yellow],['Tresore sicher',w('Passwort-Tresore'),Q.mint]],
      'Quellen: golem · The Hacker News · TechRadar');

    // 4 Linux Dirty Wrap
    newsScene(t,sceneAlpha(t,s.N4,s.N5),4,'LINUX: DIRTY WRAP',s.N4+0.05,
      ()=>pop(t,s.N4+0.1,540,660,0.95,()=>terminal(t,s.N4+0.3,w('Root-Rechte.'))),
      [['lokal → Root',w('Root-Rechte.'),Q.red,Q.white],['Patches da!',w('Patches'),Q.mint],['Kernel updaten!',w('da!'),Q.ink,Q.yellow]],
      'Quellen: heise online · TuxCare · CVE-2026-145930');

    // 5 IP-Speicherpflicht
    newsScene(t,sceneAlpha(t,s.N5,s.O),5,'BUNDESTAG',s.N5+0.05,
      ()=>pop(t,s.N5+0.1,540,660,0.95,()=>ipLog(t,w('drei'))),
      [['IP-Speicherpflicht',w('Speicherpflicht'),Q.yellow],['beschlossen',w('beschließt'),Q.white],['3 Monate',w('drei'),Q.red,Q.white]],
      'Quellen: Handelsblatt · heise online · golem');

    // Tipp des Tages
    a=sceneAlpha(t,s.O,s.F);
    if(a>0){ctx.save();ctx.globalAlpha=a;
      sticker('Tipp des Tages',X,300,t,w('Tipp'),{sz:62,w:900,fill:Q.ink,col:Q.yellow,rot:-2,lw:6,off:9});
      notification(X,470,t,s.O+0.2,{title:'Recruiter · Jobangebot',text:'Kleiner Test: Datei öffnen?'});
      cardList(t,[['Keine Testaufgaben öffnen','mail',2,w('Öffne')],['…von fremden Recruitern','person',2,w('Recruitern.')]],{y0:700,dy:136});
      sticker('So begann der 1Password-Hack',X,1010,t,w('Genau'),{sz:fit('So begann der 1Password-Hack',50,MAXW-40,900,F),w:900,fill:Q.red,col:Q.white,rot:-2,lw:6,off:10});
      ctx.restore();}

    outroFollow(t,s.F);
    captions(t,{until:s.F-0.05});
  },

  sfx(TL){
    const s=S(TL), ev=[];
    ev.push({t:0,type:'boom',g:.6},{t:w('fünf'),type:'pop',f:760,g:.22});
    [s.N1,s.N2,s.N3,s.N4,s.N5,s.O].forEach(x=>ev.push({t:x-0.25,type:'whoosh',g:.26},{t:x+0.05,type:'ding',g:.18}));
    ev.push({t:w('erneut'),type:'pop',f:420,g:.2},{t:w('offline,'),type:'clack',g:.35},{t:w('Filialen'),type:'pop',f:700,g:.18});
    ev.push({t:w('Dienstleister'),type:'pop',f:480,g:.18},{t:w('Ausweisdaten'),type:'pop',f:560,g:.18},{t:w('Selfies'),type:'pop',f:620,g:.18},{t:w('abgeflossen'),type:'whoosh',d:.4,g:.2});
    ev.push({t:w('gefälschten'),type:'clack',g:.3},{t:w('Namen'),type:'pop',f:520,g:.18},{t:w('Passwort-Tresore'),type:'pop',f:760,g:.22});
    ev.push({t:s.N4+0.3,type:'ticks',until:s.N4+0.9,g:.12},{t:w('Root-Rechte.'),type:'clack',g:.32},{t:w('Patches'),type:'pop',f:700,g:.22},{t:w('da!'),type:'pop',f:880,g:.24});
    ev.push({t:w('beschließt'),type:'pop',f:520,g:.18},{t:w('Speicherpflicht'),type:'pop',f:620,g:.2},{t:w('drei'),type:'clack',g:.32});
    ev.push({t:w('Öffne'),type:'pop',f:640,g:.22},{t:w('Recruitern.'),type:'pop',f:700,g:.22},{t:w('Genau'),type:'pop',f:880,g:.24});
    ev.push({t:s.F-0.25,type:'whoosh',g:.28},{t:s.F+0.05,type:'pop',f:760,g:.3},{t:s.F+0.45,type:'pop',f:640,g:.25},{t:s.F+1.3,type:'click',g:.4});
    return ev;
  }
};
})();
