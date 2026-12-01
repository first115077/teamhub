/* Team XD · ดัมมี่ (Thai Dummy rummy) against bots.
   Rules used:
   - 2 players get 11 cards, 3 players 9, 4 players 7. One card is turned up to start the discard pile: the "head" (หัว).
   - On your turn: draw from the stock (จั่ว), or pick a card from the discard pile (เก็บ). Picking takes that card and every card
     discarded after it, and the picked card must be melded at once with cards from your hand.
   - Meld (เกิด) 3–4 of a kind, or 3+ in a row of one suit (A low as A-2-3 or high as Q-K-A, no wrap).
   - Lay off (ฝาก) a card onto any meld on the table. Then discard one card (ทิ้ง).
   - Knock (น็อค) by discarding your last card: +50. The hand also ends when the stock runs out.
   - Points: A 15, 2–9 5, 10/J/Q/K 10. สเปโต 2♣ and Q♠ are worth 50. Picking up and melding the head card: +50.
     Discarding a card that the next player picks up straight away to meld a สเปโต: โง่ −50.
   - Score = points of cards you melded or laid off + bonuses − points of cards left in your hand. */
(function(root){
'use strict';
const SU=['♣','♦','♥','♠'],RK=['A','2','3','4','5','6','7','8','9','10','J','Q','K'];
const su=c=>(c/13)|0,rk=c=>c%13,red=c=>su(c)===1||su(c)===2,isSp=c=>c===1||c===50;
const pts=c=>isSp(c)?50:rk(c)===0?15:rk(c)>=9?10:5,sum=a=>a.reduce((t,c)=>t+pts(c),0),cname=c=>RK[rk(c)]+SU[su(c)];
function consec(r){ r=r.slice().sort((a,b)=>a-b); for(let i=1;i<r.length;i++) if(r[i]!==r[i-1]+1) return false; return true; }
function isRun(a){ if(a.length<3) return false; const s=su(a[0]); if(!a.every(c=>su(c)===s)) return false; const r=a.map(rk); if(consec(r)) return true; return r.includes(0)&&consec(r.map(x=>x===0?13:x)); }
const isSet=a=>a.length>=3&&a.length<=4&&a.every(c=>rk(c)===rk(a[0]));
const valid=a=>new Set(a).size===a.length&&(isSet(a)||isRun(a));
function ordered(a){ if(isRun(a)){ const hi=!consec(a.map(rk)),R=c=>hi&&rk(c)===0?13:rk(c); return a.slice().sort((x,y)=>R(x)-R(y)); } return a.slice().sort((x,y)=>su(x)-su(y)); }
function uniq(list){ const seen=new Set(),out=[]; for(const m of list){ const k=m.slice().sort((a,b)=>a-b).join(','); if(!seen.has(k)){ seen.add(k); out.push(m); } } return out; }
// every meld that contains card x, using cards from pool
function meldsWith(x,pool){
  pool=pool.filter(c=>c!==x); const out=[],same=pool.filter(c=>rk(c)===rk(x));
  if(same.length>=2){ out.push([x,same[0],same[1]]); if(same.length>=3) out.push([x,...same.slice(0,3)]); if(same.length===3){ out.push([x,same[0],same[2]]); out.push([x,same[1],same[2]]); } }
  const mine=pool.filter(c=>su(c)===su(x));
  for(const hi of [false,true]){
    if(hi&&rk(x)!==0&&!mine.some(c=>rk(c)===0)) continue;
    const R=c=>hi&&rk(c)===0?13:rk(c),by={}; mine.forEach(c=>{ by[R(c)]=c; }); const rx=R(x);
    let lo=rx,up=rx; while(by[lo-1]!==undefined) lo--; while(by[up+1]!==undefined) up++;
    for(let a=lo;a<=rx;a++) for(let b=Math.max(rx,a+2);b<=up;b++){ const run=[]; for(let r=a;r<=b;r++) run.push(r===rx?x:by[r]); out.push(run); }
  }
  return uniq(out).filter(valid);
}
const allMelds=h=>uniq(h.flatMap(x=>meldsWith(x,h)));
function shuffle(a){ for(let i=a.length-1;i>0;i--){ const j=Math.random()*(i+1)|0; [a[i],a[j]]=[a[j],a[i]]; } return a; }
const DEAL={2:11,3:9,4:7};
function newGame(n,start){ const d=shuffle([...Array(52).keys()]),hands=[]; for(let p=0;p<n;p++) hands.push(d.splice(0,DEAL[n])); const head=d.pop();
  return {v:1,n,hands,stock:d,pile:[head],head,melds:[],mid:0,turn:start%n,phase:'draw',bonus:hands.map(()=>[]),lastBy:-1,log:[],res:null,knock:-1}; }
const removeAll=(h,cs)=>{ for(const c of cs){ const i=h.indexOf(c); if(i<0) return false; h.splice(i,1); } return true; };
const has=(h,cs)=>new Set(cs).size===cs.length&&removeAll(h.slice(),cs);
const note=(G,e)=>{ G.log.push(e); if(G.log.length>30) G.log.shift(); };
function addMeld(G,p,cs){ G.melds.push({id:++G.mid,owner:p,cards:ordered(cs).map(c=>({c,by:p}))}); }
function canPick(G,p,i,cs){ if(G.phase!=='draw'||G.turn!==p) return 'turn'; if(!(i>=0&&i<G.pile.length)) return 'idx'; if(!has(G.hands[p],cs)) return 'cards';
  if(!valid([G.pile[i],...cs])) return 'meld'; if(G.hands[p].length+(G.pile.length-i-1)-cs.length<1) return 'left'; return ''; }
function pick(G,p,i,cs){ const e=canPick(G,p,i,cs); if(e) return e; const x=G.pile[i],top=i===G.pile.length-1,taken=G.pile.slice(i+1),from=G.lastBy;
  G.pile=G.pile.slice(0,i); const h=G.hands[p]; removeAll(h,cs); h.push(...taken); const m=[x,...cs]; addMeld(G,p,m);
  if(x===G.head) G.bonus[p].push(['head',50]);
  if(top&&from>=0&&from!==p&&m.some(isSp)) G.bonus[from].push(['fool',-50]);
  G.phase='play'; note(G,{p,a:'pick',c:x,m:ordered(m),n:taken.length}); return ''; }
function draw(G,p){ if(G.phase!=='draw'||G.turn!==p) return 'turn'; if(!G.stock.length) return 'empty'; const c=G.stock.pop(); G.hands[p].push(c); G.phase='play'; note(G,{p,a:'draw',c}); return ''; }
function meld(G,p,cs){ if(G.phase!=='play'||G.turn!==p) return 'turn'; if(!has(G.hands[p],cs)) return 'cards'; if(!valid(cs)) return 'meld'; if(G.hands[p].length-cs.length<1) return 'left';
  removeAll(G.hands[p],cs); addMeld(G,p,cs); note(G,{p,a:'meld',m:ordered(cs)}); return ''; }
function canLay(G,p,c,id){ if(G.phase!=='play'||G.turn!==p) return 'turn'; const M=G.melds.find(m=>m.id===id); if(!M) return 'idx'; if(!G.hands[p].includes(c)) return 'cards';
  if(!valid([...M.cards.map(x=>x.c),c])) return 'meld'; if(G.hands[p].length<2) return 'left'; return ''; }
function layoff(G,p,c,id){ const e=canLay(G,p,c,id); if(e) return e; const M=G.melds.find(m=>m.id===id); removeAll(G.hands[p],[c]);
  const cs=ordered([...M.cards.map(x=>x.c),c]),by={}; M.cards.forEach(x=>{ by[x.c]=x.by; }); by[c]=p; M.cards=cs.map(x=>({c:x,by:by[x]})); note(G,{p,a:'lay',c,o:M.owner}); return ''; }
function discard(G,p,c){ if(G.phase!=='play'||G.turn!==p) return 'turn'; if(!G.hands[p].includes(c)) return 'cards';
  removeAll(G.hands[p],[c]); G.pile.push(c); G.lastBy=p; note(G,{p,a:'disc',c});
  if(!G.hands[p].length) return end(G,p); if(!G.stock.length) return end(G,-1);
  G.turn=(p+1)%G.n; G.phase='draw'; return ''; }
function end(G,k){ G.phase='over'; G.knock=k; if(k>=0) G.bonus[k].push(['knock',50]);
  G.res=G.hands.map((h,p)=>{ const placed=G.melds.reduce((t,M)=>t+M.cards.filter(x=>x.by===p).reduce((u,x)=>u+pts(x.c),0),0),bon=G.bonus[p].reduce((t,b)=>t+b[1],0),hand=sum(h);
    return {placed,bon,hand,total:placed+bon-hand}; });
  return ''; }
const placedBy=(G,p)=>G.melds.reduce((t,M)=>t+M.cards.filter(x=>x.by===p).reduce((u,x)=>u+pts(x.c),0),0);
/* ---------- bots ---------- */
function bestPick(G,p,minV){ const h=G.hands[p]; let best=null;
  for(let i=0;i<G.pile.length;i++){ const x=G.pile[i],tail=G.pile.slice(i+1);
    for(const m of meldsWith(x,h)){ const cs=m.filter(c=>c!==x); if(canPick(G,p,i,cs)) continue;
      const v=sum(m)+m.length*2+(x===G.head?50:0)-tail.filter(c=>!isSp(c)).length*4+tail.filter(isSp).length*8;
      if(!best||v>best.v) best={i,cs,v}; } }
  return best&&best.v>=minV?best:null; }
function bestMeld(h){ let best=null; for(const m of allMelds(h)){ if(h.length-m.length<1) continue; const v=sum(m)+m.length*2; if(!best||v>best.v) best={m,v}; } return best&&best.m; }
function bestLay(G,p){ const h=G.hands[p]; if(h.length<2) return null; let best=null;
  for(const c of h) for(const M of G.melds) if(!canLay(G,p,c,M.id)){ const v=pts(c); if(!best||v>best.v) best={c,id:M.id,v}; }
  return best; }
function keepScore(h,c){ const o=h.filter(x=>x!==c); let k=0; const n=o.filter(x=>rk(x)===rk(c)).length; k+=n>=2?16:n*8;
  for(const x of o) if(su(x)===su(c)){ const d=Math.abs(rk(x)-rk(c)); if(d===1||d===12) k+=7; else if(d===2||d===11) k+=3; }
  return k+(isSp(c)?80:0); }
function bestDiscard(G,p){ const h=G.hands[p]; let best=null;
  for(const c of h){ const fits=G.melds.some(M=>valid([...M.cards.map(x=>x.c),c]))?6:0; // the next player could lay it off later anyway; small nudge to keep it
    const v=keepScore(h,c)+fits-pts(c)*0.5; if(!best||v<best.v) best={c,v}; }
  return best.c; }
function botStep(G,p){
  if(G.phase==='draw'){ const b=bestPick(G,p,12); if(b){ pick(G,p,b.i,b.cs); return 'pick'; } draw(G,p); return 'draw'; }
  if(G.phase==='play'){ const m=bestMeld(G.hands[p]); if(m){ meld(G,p,m); return 'meld'; } const l=bestLay(G,p); if(l){ layoff(G,p,l.c,l.id); return 'lay'; } discard(G,p,bestDiscard(G,p)); return 'disc'; }
  return ''; }
const E={SU,RK,su,rk,red,isSp,pts,sum,cname,valid,isSet,isRun,ordered,meldsWith,allMelds,newGame,canPick,pick,draw,meld,canLay,layoff,discard,end,placedBy,bestPick,bestMeld,bestLay,bestDiscard,botStep,DEAL};
if(typeof module!=='undefined'&&module.exports){ module.exports=E; return; }

/* ---------- screen (runs inside Team XD) ---------- */
// The app passes its helpers in through init(), because its own code lives inside a block scope.
let X=null,ls,L3,esc,ic,toast,rr,render,sheet,addXP;
const BOTS=[['🐱','น้องขนม','Kanom','小糕'],['🐷','พี่หมูกรอบ','Moo Krob','脆猪'],['🧋','ลุงชาไทย','Uncle Cha','泰茶叔']];
const KEY='dummy-v1';
const DM={G:null,tot:null,n:3,round:0,sel:[],ps:-1,sort:'rank',tm:null,done:false,flash:0};
function load(){ try{ const s=JSON.parse(ls.get(KEY)||'null'); if(s&&s.G&&s.G.v===1){ Object.assign(DM,{G:s.G,tot:s.tot,n:s.n,round:s.round||0,done:!!s.done}); } }catch(e){} }
function save(){ ls.set(KEY,JSON.stringify({G:DM.G,tot:DM.tot,n:DM.n,round:DM.round,done:DM.done})); }
function start(n){ if(n){ if(n!==DM.n) DM.tot=null; DM.n=n; } DM.tot=DM.tot&&DM.tot.length===DM.n?DM.tot:Array(DM.n).fill(0); DM.G=newGame(DM.n,DM.round%DM.n); DM.round++; DM.done=false; DM.sel=[]; DM.ps=-1; save(); }
const nameOf=p=>p===0?L3('คุณ','You','你'):(b=>L3(b[1],b[2],b[3]))(BOTS[p-1]);
const faceOf=p=>p===0?'🙂':BOTS[p-1][0];
function cardH(c,cls,act,extra){ const tag=act?'button':'span';
  return `<${tag} class="cd ${red(c)?'rd':''} ${isSp(c)?'sp':''} ${cls||''}" ${act?`data-act="${act}" data-c="${c}" type="button"`:''} ${extra||''} aria-label="${cname(c)}${isSp(c)?' สเปโต':''}"><span class="cx"><b>${RK[rk(c)]}</b><i>${SU[su(c)]}</i></span><u>${SU[su(c)]}</u>${isSp(c)?'<em>50</em>':''}</${tag}>`; }
function sorted(h){ return h.slice().sort(DM.sort==='suit'?(a,b)=>su(a)-su(b)||rk(a)-rk(b):(a,b)=>rk(a)-rk(b)||su(a)-su(b)); }
function say(e){ if(!e) return ''; const who=nameOf(e.p);
  if(e.a==='draw') return e.p===0?L3('คุณจั่วไพ่','You drew a card','你摸了一张牌'):L3(`${who} จั่วไพ่`,`${who} drew`,`${who} 摸牌`);
  if(e.a==='pick') return L3(`${who} เก็บ ${cname(e.c)}${e.n?` (+${e.n} ใบ)`:''} เกิด ${e.m.map(cname).join(' ')}`,`${who} picked ${cname(e.c)}${e.n?` (+${e.n})`:''} and melded ${e.m.map(cname).join(' ')}`,`${who} 捡 ${cname(e.c)}${e.n?`（+${e.n}）`:''} 组成 ${e.m.map(cname).join(' ')}`);
  if(e.a==='meld') return L3(`${who} เกิด ${e.m.map(cname).join(' ')}`,`${who} melded ${e.m.map(cname).join(' ')}`,`${who} 组成 ${e.m.map(cname).join(' ')}`);
  if(e.a==='lay') return L3(`${who} ฝาก ${cname(e.c)}`,`${who} laid off ${cname(e.c)}`,`${who} 挂 ${cname(e.c)}`);
  if(e.a==='disc') return L3(`${who} ทิ้ง ${cname(e.c)}`,`${who} discarded ${cname(e.c)}`,`${who} 弃 ${cname(e.c)}`);
  return ''; }
const ERR={turn:()=>L3('ยังไม่ถึงตาคุณ หรือทำขั้นนี้ตอนนี้ไม่ได้','Not your move yet','还没轮到你'),idx:()=>L3('เลือกไพ่ในกองทิ้งก่อน','Choose a card in the discard pile','先选弃牌堆里的牌'),
  cards:()=>L3('เลือกไพ่ในมือก่อน','Choose cards from your hand','先选手里的牌'),meld:()=>L3('ไพ่ชุดนี้เกิดไม่ได้ ต้องเป็นตองหรือเรียงดอกเดียวกัน 3 ใบขึ้นไป','These cards do not make a meld: 3–4 of a kind, or 3+ in a row of one suit','不能组成：需要3–4张同点，或同花色3张以上顺子'),
  left:()=>L3('ต้องเหลือไพ่ในมืออย่างน้อย 1 ใบไว้ทิ้ง','Keep at least 1 card to discard','手里至少留1张用来弃'),empty:()=>L3('กองจั่วหมดแล้ว','The stock is empty','牌堆已空')};
function err(e){ if(e){ toast((ERR[e]||ERR.turn)(),'err'); return true; } return false; }
function after(){ // called by the app after each render of this screen
  if(!DM.G) return; if(DM.G.phase==='over'){ finish(); return; }
  if(DM.G.turn!==0&&!DM.tm) DM.tm=setTimeout(tick,DM.G.phase==='draw'?900:750);
  const p=document.querySelector('.dmpile'); if(p&&DM.flash!==DM.G.pile.length){ DM.flash=DM.G.pile.length; p.scrollLeft=p.scrollWidth; }
}
function tick(){ DM.tm=null; const G=DM.G; if(!G||G.phase==='over'||G.turn===0) return; if(X.view!=='dummy') return; // pause while away
  botStep(G,G.turn); save(); rr(); }
function finish(){ if(DM.done) return; DM.done=true; const G=DM.G; G.res.forEach((r,p)=>{ DM.tot[p]+=r.total; }); save();
  const best=Math.max(...G.res.map(r=>r.total)); if(G.res[0].total===best){ try{ addXP(G.knock===0?25:15,'ดัมมี่'); }catch(e){} } }
function oppH(p){ const G=DM.G,on=G.turn===p&&G.phase!=='over';
  return `<div class="dmo ${on?'on':''}"><span class="dmf">${faceOf(p)}</span><span class="dmon"><b>${esc(nameOf(p))}</b><small>${L3('เกิด','Melded','已组')} ${placedBy(G,p)}</small></span><span class="dmcn" aria-label="${G.hands[p].length} ${L3('ใบ','cards','张')}">${G.hands[p].length}</span></div>`; }
function meldH(M){ const G=DM.G,one=DM.sel.length===1&&G.turn===0&&G.phase==='play',ok=one&&!canLay(G,0,DM.sel[0],M.id);
  return `<button class="dmmd ${ok?'ok':''} o${M.owner}" data-act="dmM" data-i="${M.id}" type="button" aria-label="${esc(nameOf(M.owner))}"><span class="dmmo">${faceOf(M.owner)}</span>${M.cards.map(x=>cardH(x.c,'xs'+(x.by!==M.owner?' lay':''))).join('')}</button>`; }
function hintText(){ const G=DM.G;
  if(G.phase==='over') return '';
  if(G.turn!==0){ const e=G.log[G.log.length-1]; return `<span class="dmthink">${esc(nameOf(G.turn))} ${L3('กำลังเล่น…','is playing…','正在出牌…')}</span>`+(e?`<small>${esc(say(e))}</small>`:''); }
  const e=G.log[G.log.length-1],last=e&&e.p!==0?`<small>${esc(say(e))}</small>`:'';
  if(G.phase==='draw'){
    if(DM.ps>=0){ const x=G.pile[DM.ps],n=G.pile.length-1-DM.ps; return `<b>${L3(`เลือก ${cname(x)} ${n?`(ได้อีก ${n} ใบที่ทิ้งทีหลัง)`:''} แล้วเลือกไพ่ในมือที่เกิดด้วยกัน กด "เก็บ"`,`${cname(x)} chosen${n?` (+${n} later cards)`:''}. Pick hand cards that meld with it, then tap Pick up`,`已选 ${cname(x)}${n?`（+${n} 张）`:''}，再选能一起组成的手牌，点“捡”`)}</b>${last}`; }
    return `<b>${L3('ตาคุณ: จั่วไพ่ หรือแตะไพ่ในกองทิ้งที่เกิดได้','Your turn: draw, or tap a discard you can meld','轮到你：摸牌，或点能组成的弃牌')}</b>${last}`; }
  if(DM.sel.length===1) return `<b>${L3('ทิ้งใบนี้ หรือแตะกองไพ่บนโต๊ะที่เรืองแสงเพื่อฝาก','Discard it, or tap a glowing meld to lay it off','弃掉它，或点亮起的牌组来挂牌')}</b>`;
  return `<b>${L3('เกิด/ฝากได้ตามต้องการ แล้วเลือก 1 ใบเพื่อทิ้ง','Meld or lay off, then pick 1 card to discard','可以组牌/挂牌，然后选1张弃掉')}</b>`; }
function resultH(){ const G=DM.G,best=Math.max(...G.res.map(r=>r.total)),lbl={head:L3('หัว','Head','头牌'),knock:L3('น็อค','Knock','敲牌'),fool:L3('โง่','Fool','送牌')};
  const rows=G.res.map((r,p)=>({p,r})).sort((a,b)=>b.r.total-a.r.total);
  const win=G.res[0].total===best;
  return `<section class="card dmres"><h2>${win?L3('🎉 คุณชนะตานี้!','🎉 You won this hand!','🎉 你赢了这一局！'):L3('จบตา','Hand over','本局结束')}</h2>
  <p class="note" style="margin-top:0">${G.knock>=0?L3(`${nameOf(G.knock)} น็อค`,`${nameOf(G.knock)} knocked`,`${nameOf(G.knock)} 敲牌`):L3('กองจั่วหมด','The stock ran out','牌堆摸完了')}</p>
  <table class="slip"><tr><th></th><th>${L3('เกิด','Melds','组牌')}</th><th>${L3('โบนัส','Bonus','奖励')}</th><th>${L3('ในมือ','Left','手牌')}</th><th>${L3('ตานี้','Score','本局')}</th><th>${L3('รวม','Total','累计')}</th></tr>
  ${rows.map(({p,r})=>`<tr class="${r.total===best?'tot':''}"><td>${faceOf(p)} ${esc(nameOf(p))}${G.bonus[p].length?`<small>${G.bonus[p].map(b=>`${lbl[b[0]]} ${b[1]>0?'+':''}${b[1]}`).join(' · ')}</small>`:''}</td><td>${r.placed}</td><td class="${r.bon<0?'neg':''}">${r.bon>0?'+':''}${r.bon}</td><td class="${r.hand?'neg':''}">${r.hand?'−'+r.hand:0}</td><td class="${r.total<0?'neg':'pos'}">${r.total}</td><td><b>${DM.tot[p]}</b></td></tr>`).join('')}</table>
  ${G.hands.some(h=>h.length)?`<div class="dmleft">${G.hands.map((h,p)=>h.length?`<div><span>${faceOf(p)} ${L3('เหลือในมือ','Left in hand','剩余')}</span>${sorted(h).map(c=>cardH(c,'xs')).join('')}</div>`:'').join('')}</div>`:''}
  <div class="acts"><button class="btn" data-act="dmNext">${L3('เล่นตาต่อไป','Next hand','下一局')}</button></div>
  <div class="chips" style="padding:10px 0 0">${[2,3,4].map(n=>`<button class="chip ${DM.n===n?'on':''}" data-act="dmN" data-n="${n}">${L3(`${n} คน`,`${n} players`,`${n} 人`)}</button>`).join('')}<button class="chip" data-act="dmReset">${L3('ล้างคะแนนรวม','Reset totals','清空累计')}</button></div></section>`; }
function view_(){
  if(!DM.G){ load(); if(!DM.G) start(DM.n); }
  if(DM.G.phase==='over') finish(); // add this hand to the running totals before drawing the results
  const G=DM.G,my=G.turn===0&&G.phase!=='over',h=sorted(G.hands[0]),sel=new Set(DM.sel);
  const canPk=my&&G.phase==='draw'&&DM.ps>=0&&!canPick(G,0,DM.ps,DM.sel),canMd=my&&G.phase==='play'&&DM.sel.length>=3&&valid(DM.sel)&&G.hands[0].length-DM.sel.length>=1;
  const opps=[...Array(G.n-1)].map((_,i)=>oppH(i+1)).join('');
  const pile=G.pile.map((c,i)=>cardH(c,'s'+(i>=DM.ps&&DM.ps>=0?(i===DM.ps?' pk':' tk'):'')+(c===G.head?' hd':'')+(i===G.pile.length-1?' top':''),G.phase==='draw'&&my?'dmP':'',`data-i="${i}"`)).join('');
  const melds=G.melds.length?G.melds.map(meldH).join(''):`<p class="dmnone">${L3('ยังไม่มีใครเกิด','No melds yet','还没有人组牌')}</p>`;
  const hd=`<header class="hero sm"><div class="toprow"><button class="ib" data-act="go" data-v="party" aria-label="${L3('กลับ','Back','返回')}">${ic('l')}</button><h1>🃏 ${L3('ดัมมี่','Dummy','Dummy 拉米')}</h1><button class="ib" data-act="dmRules" aria-label="${L3('กติกา','Rules','规则')}">?</button></div></header>`;
  if(G.phase==='over') return hd+resultH()+`<section class="card"><h2>${L3('ไพ่บนโต๊ะ','Table','桌面')}</h2><div class="dmmelds">${melds}</div></section>`;
  return hd+`<section class="dmw">
    <div class="dmops">${opps}</div>
    <div class="dmtb">
      <div class="dmrow"><div class="dmstock" aria-label="${L3('กองจั่ว','Stock','牌堆')} ${G.stock.length}"><span class="cdb"></span><b>${G.stock.length}</b></div>
        <div class="dmpile" aria-label="${L3('กองทิ้ง','Discard pile','弃牌堆')}">${pile}</div></div>
      <div class="dmmelds">${melds}</div>
    </div>
    <div class="dmst ${my?'me':''}">${hintText()}</div>
    <div class="dmme ${my?'on':''}"><span>${faceOf(0)} ${L3('ไพ่ของคุณ','Your hand','你的手牌')} · ${G.hands[0].length} ${L3('ใบ','cards','张')} · ${L3('เกิดแล้ว','melded','已组')} ${placedBy(G,0)}</span><button class="lnk" data-act="dmSort">${DM.sort==='rank'?L3('เรียงตามดอก','Sort by suit','按花色'):L3('เรียงตามแต้ม','Sort by rank','按点数')}</button></div>
    <div class="dmh">${h.map(c=>cardH(c,sel.has(c)?'sel':'','dmC')).join('')}</div>
    <div class="dmact">
      ${G.phase==='draw'?`<button class="btn" data-act="dmDraw" ${my?'':'disabled'}>${L3('จั่ว','Draw','摸牌')}</button><button class="btn ${canPk?'':'ghost'}" data-act="dmPick" ${my?'':'disabled'}>${L3('เก็บ','Pick up','捡牌')}</button>`
        :`<button class="btn ${canMd?'':'ghost'}" data-act="dmMeld" ${my?'':'disabled'}>${L3('เกิด','Meld','组牌')}</button><button class="btn ${my&&DM.sel.length===1?'dmdisc':'ghost'}" data-act="dmDisc" ${my?'':'disabled'}>${L3('ทิ้ง','Discard','弃牌')}</button>`}
      <button class="btn ghost" data-act="dmHint" ${my?'':'disabled'} aria-label="${L3('ช่วยเลือก','Hint','提示')}">💡</button>
    </div>
    <p class="dmsc">${L3('สะสม','Totals','累计')}: ${[...Array(G.n)].map((_,p)=>`${faceOf(p)} ${DM.tot[p]}`).join(' · ')} · ${L3('ตาที่','Hand','第')} ${DM.round}</p>
  </section>`;
}
function act(fn){ const e=fn(); if(err(e)) return; DM.sel=[]; DM.ps=-1; save(); if(DM.G.phase==='over') finish(); render(); }
const ACTS={
  dmC:d=>{ const c=+d.c,i=DM.sel.indexOf(c); if(i>=0) DM.sel.splice(i,1); else DM.sel.push(c); render(); },
  dmP:d=>{ const i=+d.i; DM.ps=DM.ps===i?-1:i; render(); },
  dmDraw:()=>act(()=>draw(DM.G,0)),
  dmPick:()=>{ if(DM.ps<0) return err('idx'); if(DM.sel.length<2) return err('cards'); act(()=>pick(DM.G,0,DM.ps,DM.sel.slice())); },
  dmMeld:()=>{ if(DM.sel.length<3) return err(DM.G.phase==='draw'?'turn':'meld'); act(()=>meld(DM.G,0,DM.sel.slice())); },
  dmM:d=>{ const G=DM.G; if(G.turn!==0||G.phase!=='play') return; if(DM.sel.length!==1){ toast(L3('เลือกไพ่ในมือ 1 ใบ แล้วแตะกองนี้เพื่อฝาก','Choose 1 card, then tap this meld to lay it off','选1张手牌，再点这组来挂牌')); return; } act(()=>layoff(G,0,DM.sel[0],+d.i)); },
  dmDisc:()=>{ if(DM.sel.length!==1){ toast(L3('เลือกไพ่ 1 ใบที่จะทิ้ง','Choose 1 card to discard','选1张要弃的牌')); return; } act(()=>discard(DM.G,0,DM.sel[0])); },
  dmHint:()=>{ const G=DM.G; if(G.turn!==0) return;
    if(G.phase==='draw'){ const b=bestPick(G,0,1); if(b){ DM.ps=b.i; DM.sel=b.cs.slice(); toast(L3('เก็บใบนี้แล้วเกิดได้ กด "เก็บ"','You can pick this one up and meld: tap Pick up','可以捡这张组牌：点“捡”'),'ok'); } else { DM.ps=-1; DM.sel=[]; toast(L3('ไม่มีใบที่เก็บแล้วเกิดได้ จั่วเลย','Nothing to pick up: draw','没有能捡的牌：摸牌吧')); } }
    else { const m=bestMeld(G.hands[0]); if(m){ DM.sel=m.slice(); toast(L3('เกิดชุดนี้ได้ กด "เกิด"','You can meld these: tap Meld','可以组这些：点“组牌”'),'ok'); }
      else { const l=bestLay(G,0); if(l){ DM.sel=[l.c]; toast(L3('ฝากใบนี้ได้ แตะกองที่เรืองแสง','Lay this off: tap the glowing meld','可以挂这张：点亮起的牌组'),'ok'); } else { DM.sel=[bestDiscard(G,0)]; toast(L3('แนะนำให้ทิ้งใบนี้','Suggested discard','建议弃这张')); } } }
    render(); },
  dmSort:()=>{ DM.sort=DM.sort==='rank'?'suit':'rank'; render(); },
  dmNext:()=>{ start(); render(); },
  dmN:d=>{ start(+d.n); render(); },
  dmReset:()=>{ DM.tot=Array(DM.n).fill(0); save(); render(); },
  dmRules:()=>sheet(L3('กติกาดัมมี่','Dummy rules','Dummy 规则'),`<div class="dmrules">${L3(
    `<p><b>เป้าหมาย</b> เกิดไพ่ให้ได้แต้มมากที่สุด และน็อคให้ไวที่สุด</p><p><b>แจกไพ่</b> 2 คน 11 ใบ · 3 คน 9 ใบ · 4 คน 7 ใบ เปิด 1 ใบเป็น <b>หัว</b> ⭐</p><p><b>ในตาของคุณ</b> จั่ว 1 ใบ หรือ <b>เก็บ</b> จากกองทิ้ง (ได้ใบที่เลือกและทุกใบที่ทิ้งหลังจากนั้น และต้องเกิดใบที่เลือกทันที) → เกิด/ฝาก → ทิ้ง 1 ใบ</p><p><b>เกิด</b> ตอง 3–4 ใบ หรือเรียงดอกเดียวกัน 3 ใบขึ้นไป (A ต่อได้ทั้ง A-2-3 และ Q-K-A) · <b>ฝาก</b> ต่อไพ่กับกองบนโต๊ะของใครก็ได้</p><p><b>แต้มไพ่</b> A = 15 · 2–9 = 5 · 10 J Q K = 10 · <b>สเปโต</b> 2♣ และ Q♠ = 50</p><p><b>โบนัส</b> เก็บหัวแล้วเกิด +50 · น็อค (ทิ้งใบสุดท้าย) +50 · <b>โง่</b> ทิ้งใบที่ทำให้คนถัดไปเก็บไปเกิดสเปโต −50</p><p><b>จบตา</b> เมื่อมีคนน็อค หรือกองจั่วหมด · คะแนน = แต้มที่เกิด/ฝาก + โบนัส − แต้มที่ค้างในมือ</p>`,
    `<p><b>Goal</b> meld for the most points and knock fast.</p><p><b>Deal</b> 2 players 11 cards · 3 players 9 · 4 players 7. One card is turned up as the <b>head</b> ⭐.</p><p><b>Your turn</b> draw 1, or <b>pick up</b> from the discard pile (you take the chosen card and all later ones, and must meld the chosen card at once) → meld / lay off → discard 1.</p><p><b>Meld</b> 3–4 of a kind or 3+ in a row of one suit (A-2-3 and Q-K-A both work) · <b>Lay off</b> onto anyone's meld.</p><p><b>Card points</b> A 15 · 2–9 5 · 10 J Q K 10 · <b>Speto</b> 2♣ and Q♠ = 50.</p><p><b>Bonus</b> melding the head +50 · knock (discard your last card) +50 · <b>Fool</b>: your discard lets the next player meld a speto −50.</p><p><b>End</b> when someone knocks or the stock runs out · score = melded points + bonus − points left in hand.</p>`,
    `<p><b>目标</b> 组牌得分最多并尽快敲牌。</p><p><b>发牌</b> 2人11张 · 3人9张 · 4人7张，翻开1张作为<b>头牌</b> ⭐。</p><p><b>你的回合</b> 摸1张，或从弃牌堆<b>捡牌</b>（拿走所选的牌和之后弃的所有牌，所选的牌必须马上组牌）→ 组牌/挂牌 → 弃1张。</p><p><b>组牌</b> 3–4张同点，或同花色3张以上顺子（A-2-3 和 Q-K-A 都可以）· <b>挂牌</b> 可挂到任何人的牌组。</p><p><b>点数</b> A 15 · 2–9 5 · 10 J Q K 10 · <b>Speto</b> 2♣ 和 Q♠ = 50。</p><p><b>奖励</b> 捡头牌并组牌 +50 · 敲牌（弃最后一张）+50 · <b>送牌</b>：你的弃牌让下家组成 Speto −50。</p><p><b>结束</b> 有人敲牌或牌堆摸完 · 得分 = 组牌点数 + 奖励 − 手里剩余点数。</p>`)}</div>`)
};
function init(ctx){ X=ctx; ({ls,L3,esc,ic,toast,rr,render,sheet,addXP}=ctx); return ACTS; }
root.DMY={init,view:view_,after,E,DM};
})(typeof window!=='undefined'?window:globalThis);
