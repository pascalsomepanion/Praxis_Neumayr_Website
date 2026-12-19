/* eslint-disable */
// Scrollytelling-Engine der Startseite (Desktop). Wird von StoryDesktop.tsx gestartet und wieder beendet.
// Alle Abschnitte liegen in einer gemeinsamen, mitwandernden Bühne (1440 × 900), die auf das Fenster skaliert wird.
import { STORY_HTML, MIX_TPL } from "./markup";


class MixComponent {
  componentDidMount() {
    this.target = 0; this.sp = 0; this.vel = 0; this.t0 = performance.now();
    this.reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.onScroll = () => {
      const el = this.track; if (!el) return;
      const r = el.getBoundingClientRect(), vh = Math.min(window.innerHeight || 900, 900);
      this.target = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - vh)));
    };
    document.addEventListener('scroll', this.onScroll, true);
    window.addEventListener('resize', this.onScroll);
    this.onScroll();
    this.build();
    const loop = (now) => {
      if (this.dead) return;
      const prev = this.sp;
      this.sp = this.reduce ? this.target : this.sp + (this.target - this.sp) * 0.12; if (Math.abs(this.target - this.sp) < 0.00002) this.sp = this.target;
      this.vel = this.vel * 0.9 + Math.abs(this.sp - prev) * 0.1;
      this.time = (now - this.t0) / 1000;
      if (this.drawn !== this.sp || !this.drawnOnce) { this.draw(); this.drawn = this.sp; this.drawnOnce = !!this.pts; }
      if (!this.state || this.state.sp !== this.sp) this.setState({ sp: this.sp });
      this.raf = requestAnimationFrame(loop);
    };
    this.raf = requestAnimationFrame(loop);
  }
  componentWillUnmount() { this.dead = true; cancelAnimationFrame(this.raf); document.removeEventListener('scroll', this.onScroll, true); window.removeEventListener('resize', this.onScroll); }
  async build() {
    const img = new Image(); img.src = '/hero-herz-titel.png';
    try { await img.decode(); } catch (e) {}
    const H = 640, Wd = Math.round(H * 716 / 1024), ox = 1110 - Wd / 2, oy = 430 - H / 2, pts = [];
    let rnd = 7; const R = () => { rnd = (rnd * 16807) % 2147483647; return rnd / 2147483647; };
    try {
      const c = document.createElement('canvas'); c.width = Wd; c.height = H; const g = c.getContext('2d');
      g.drawImage(img, 0, 0, Wd, H); const d = g.getImageData(0, 0, Wd, H).data;
      for (let y = 0; y < H; y += 4) for (let x = 0; x < Wd; x += 4) { const i = (y * Wd + x) * 4; if (d[i] + d[i + 1] + d[i + 2] > 690) continue;
        const gx = Math.sqrt(-2 * Math.log(R() + 1e-9)) * Math.cos(6.2832 * R()), gy = Math.sqrt(-2 * Math.log(R() + 1e-9)) * Math.cos(6.2832 * R());
        pts.push({ tx: ox + x, ty: oy + y, sx: 1140 + gx * 120 + (x / Wd - .5) * 120, sy: 430 + gy * 210, c: 'rgb(' + d[i] + ',' + d[i + 1] + ',' + d[i + 2] + ')', d: R() * 0.55 + (1 - y / H) * 0.25, ph: R() * 6.28 }); }
    } catch (e) {}
    this.pts = pts;
  }
  phase() { const p = this.sp; return Math.max(0, (p - 0.30) / 0.032); }
  beatAmp(ph) { const f = ph - Math.floor(ph); return Math.exp(-Math.pow((f - 0.30) / 0.03, 2)) + 0.5 * Math.exp(-Math.pow((f - 0.40) / 0.035, 2)); }
  draw() {
    const cv = this.cv; if (!cv || !this.pts) return; const g = cv.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, 2440, 1900); g.setTransform(1, 0, 0, 1, 500, 500);
    const p = this.sp / 0.708, cl = x => Math.min(1, Math.max(0, x)), t = this.time || 0;
    const k = cl(p / 0.30), turb = 26;
    const live = p > 0.30 && p < 0.58 ? 1 : 0, beat = 1 + 0.04 * this.beatAmp(this.phase()) * live;
    const go = cl((p - 0.54) / 0.08), ge = go < .5 ? 4 * go * go * go : 1 - Math.pow(-2 * go + 2, 3) / 2;
    const scl = beat * (1 - ge * (1 - 240 / 640)), cx = 1110 + (240 - 1110) * ge, cy = 430 + (650 - 430) * ge;
    const fade = 1 - cl((p - 0.26) / 0.06), size = 3.3;
    if (fade <= 0) return;
    g.globalAlpha = fade;
    for (const q of this.pts) {
      const kk = cl((k - q.d * 0.8) / 0.45), e = 1 - Math.pow(1 - kk, 3), ga = 0.35 + 0.65 * e;
      const drift = 0;
      let x = q.sx + (q.tx - q.sx) * e + Math.sin(q.ph * 3 + t * 1.1) * turb * (1 - e) * (1 - e) + drift;
      let y = q.sy + (q.ty - q.sy) * e + Math.cos(q.ph * 2 + t * 0.9) * turb * (1 - e) * (1 - e) + drift * 0.6;
      x = cx + (x - 1110) * scl; y = cy + (y - 430) * scl;
      g.globalAlpha = fade * ga; g.fillStyle = q.c; g.fillRect(x, y, size, size);
    }
    g.globalAlpha = 1;
  }
  renderVals() {
    const raw = (this.state && this.state.sp) || 0, p = raw / 0.708, EX = (this.state && this.state.ex) || 0, exo = Math.min(1, EX / 0.09), exe = 1 - Math.pow(1 - exo, 3);
    const cl = x => Math.min(1, Math.max(0, x)), win = (a, b) => cl((p - a) / (b - a)), mix = (a, b, k) => a + (b - a) * k;
    const eio = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2, eo = x => 1 - Math.pow(1 - x, 3), f = (x, d) => (+x).toFixed(d == null ? 2 : d);
    if (!this._st) { this._st = el => { this.track = el; }; this._sc = el => { this.cv = el; }; }
    // the name, then "Wahlarztpraxis in Lienz" letter by letter
    const out = eio(win(0.54, 0.60));
    const S = "Wahlarztpraxis in Lienz | Osttirol";
    const L = win(0.26, 0.40) * (S.length + 8);
    const letters = S.split('').map((c, i) => { const a = eo(cl((L - i) / 8)); return { c: c, o: f(a, 3), y: f(14 * (1 - a)) }; });
    const nm = { o: f(1 - out, 3), y: f(-80 * out), rule: f(eo(win(0.24, 0.32)), 3), ls: f(0.32 - 0.17 * eo(win(0.26, 0.42)), 3) };
    // the pulse is driven by scrolling alone: one beat about every 160 px of scroll
    const phNow = Math.max(0, (p - 0.28) / 0.026);
    const ecgY = u => { const fr = u - Math.floor(u);
      let y = 0;
      y -= 6 * Math.exp(-Math.pow((fr - 0.10) / 0.025, 2));
      y += 5 * Math.exp(-Math.pow((fr - 0.205) / 0.007, 2));
      y -= 62 * Math.exp(-Math.pow((fr - 0.23) / 0.008, 2));
      y += 16 * Math.exp(-Math.pow((fr - 0.255) / 0.009, 2));
      y -= 13 * Math.exp(-Math.pow((fr - 0.45) / 0.05, 2));
      return y; };
    const X0 = 140, X1 = 1300, perBeat = 150;
    let d = '';
    for (let x = X0; x <= X1; x += 1) { const ph = phNow - (X1 - x) / perBeat; d += (x === X0 ? 'M' : 'L') + x + ' ' + (830 + (ph > 0 ? ecgY(ph) : 0)).toFixed(2) + ' '; }
    const drawIn = eo(win(0.28, 0.38)), reveal = X1 - (X1 - X0) * drawIn;
    const fr = phNow - Math.floor(phNow), near = phNow > 0 ? Math.exp(-Math.pow((fr - 0.23) / 0.05, 2)) : 0;
    const ecg = { d: d, o: f(Math.min(1, drawIn * 3) * (1 - win(0.54, 0.59)), 3), hx: X1, hy: f(830 + (phNow > 0 ? ecgY(phNow) : 0)), ring: f(5 + 12 * near), ringO: f(0.45 * near, 3), x1: f(reveal), x2: f(Math.min(X1, reveal + 420)) };
    this._beat = phNow > 0 ? Math.exp(-Math.pow((fr - 0.24) / 0.035, 2)) + 0.55 * Math.exp(-Math.pow((fr - 0.36) / 0.04, 2)) : 0;
    // then the horizontal chapter from variant D
    const hi = eo(win(0.58, 0.66));
    const hout = exe, hd = { o: f(hi * (1 - hout), 3), y: f(30 * (1 - hi) - 50 * hout), prog: f(win(0.66, 0.97), 4) };
    const ti = eo(win(0.60, 0.68));
    
    const bt = 0;
    const ge = eio(win(0.54, 0.62)), ih = mix(640, 240, ge), iw = ih * 716 / 1024, icx = mix(1110, 240, ge) + 90 * exe, icy = mix(430, 650, ge);
    const img = { x: f(icx - iw / 2), y: f(icy - ih / 2), w: f(iw), h: f(ih), o: f(eo(win(0.25, 0.32)), 3), s: '1' };
    const orb = { ax: f(mix(420, 980, eio(win(0.5, 0.75)))), ay: f(mix(-20, 40, p)), bx: f(mix(-160, 420, eio(win(0.5, 0.8)))), by: f(mix(420, 300, p)) };
    // the four areas, one after another, each with its own drawing driven by the scroll
    const R = raw, wr = (a, b) => cl((R - a) / (b - a)), sm = x => x * x * (3 - 2 * x);
    const C = {}, starts = [0.47, 0.605, 0.74, 0.875], LEN = 0.135;
    starts.forEach((a, i) => {
      const inn = eo(wr(a, a + 0.025)), out = i === 3 ? 0 : eo(wr(a + LEN - 0.02, a + LEN)), k = wr(a + 0.01, a + LEN - 0.025);
      const c = { o: f(inn * (1 - out) * (1 - exe), 3), y: f(40 * (1 - inn) - 40 * out - 60 * exe) };
      const seg = (s, e) => f(1 - sm(cl((k - s) / (e - s))), 4);
      for (let j = 0; j < 4; j++) { const q = eo(cl((k - 0.15 - j * 0.16) / 0.12)); c['b' + j] = f(q, 3); c['by' + j] = f(12 * (1 - q)); c['k' + j] = f(1 - cl((k - 0.2 - j * 0.16) / 0.08), 4); }
      if (i === 0) { Object.assign(c, { s0: seg(0, 0.2), s1: seg(0.14, 0.34), s2: seg(0.3, 0.42), s3: seg(0.4, 0.56), s4: seg(0.52, 0.66), s5: seg(0.62, 0.74) });
        const P = [[115, 160], [160, 194], [118, 240], [194, 254], [150, 330]], u = cl((k - 0.74) / 0.24) * (P.length - 1), n = Math.min(P.length - 2, Math.floor(u)), t = sm(u - n);
        c.lx = f(P[n][0] + (P[n + 1][0] - P[n][0]) * t); c.ly = f(P[n][1] + (P[n + 1][1] - P[n][1]) * t); c.lo = f(cl((k - 0.72) / 0.05), 3); }
      if (i === 1) { for (let j = 0; j < 8; j++) c['h' + j] = seg(j * 0.035, 0.12 + j * 0.035);
        const pr = eo(cl((k - 0.4) / 0.12)); c.po = f(pr, 3); c.px = f(70 * (1 - pr));
        const wk = Math.max(0, (k - 0.55) / 0.11);
        for (let j = 0; j < 4; j++) { const ph = wk - j * 0.25, fr = ph - Math.floor(ph), on = ph > 0 ? 1 : 0; c['ws' + j] = f(0.7 + 2.7 * fr, 3); c['wo' + j] = f(on * Math.min(1, fr * 6) * (1 - fr) * cl((k - 0.55) / 0.04), 3); }
        c.hl = f(0.9 * eo(cl((k - 0.7) / 0.12)), 3); }
      if (i === 2) { Object.assign(c, { s0: seg(0, 0.22), s1: seg(0.14, 0.34), s2: seg(0.3, 0.42), s3: seg(0.4, 0.55), s4: seg(0.52, 0.7), rot: f(k * 1080, 1), rot2: f(k * 2160, 1), co: f(cl((k - 0.2) / 0.1), 3) }); }
      if (i === 3) { for (let j = 0; j < 5; j++) { c['r' + j] = seg(j * 0.08, 0.2 + j * 0.08); const a2 = 0.45 + j * 0.08; c['n' + j] = f(eo(cl((k - a2) / 0.05)), 3); c['m' + j] = f(1 - cl((k - a2 - 0.04) / 0.05), 4); }
        c.hc = seg(0.02, 0.2); }
      C['c' + i] = c;
    });
    const ci = R < starts[1] ? 0 : R < starts[2] ? 1 : R < starts[3] ? 2 : 3;
    const chap = { o: f(eo(wr(0.47, 0.5)) * (1 - exe), 3) }; for (let i = 0; i < 4; i++) chap['d' + i] = i === ci ? '#b86308' : 'rgba(28,25,23,0.15)';
    Object.assign(C, { chap: chap });

    return { glass: f(Math.min(1, p * 60), 3), setTrack: this._st, setCanvas: this._sc, letters: letters, nm: nm, ecg: ecg, hd: hd, img: img, c0: C.c0, c1: C.c1, c2: C.c2, c3: C.c3, chap: C.chap, orb: orb, cue: f(Math.max(0.0001, 1 - win(0, 0.04)), 3) };
  }
}


function makeKosten(ROOT){let k=0;
const cl=x=>Math.min(1,Math.max(0,x)),eo=x=>1-Math.pow(1-x,3),eio=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2,w=(k,a,b)=>cl((k-a)/(b-a)),mix=(a,b,t)=>a+(b-a)*t;
const S=ROOT,$=s=>S.querySelector(s),cards=[...S.querySelectorAll('[data-card]')];
function fit(){const z=Math.min(1,innerWidth/1440);document.querySelectorAll('.frame').forEach(f=>{f.style.transform='scale('+z+')';f.style.transformOrigin='50% 0'})}
const D=(n,v)=>{const e=$('[data-d="'+n+'"]');if(e){e.style.strokeDashoffset=1-v;e.style.opacity=v>0.002?1:0}};
// final, fanned-out places of the three cards
const STACK=[700,300]; let FIN=null;
let FS=1;function fin(){const hs=cards.map(c=>c.offsetHeight),g=22,tot=hs.reduce((a,b)=>a+b,0)+2*g;FS=Math.min(1,760/tot);let y=Math.max(104,(900-tot*FS)/2+20);FIN=hs.map(h=>{const p=[680+(1-FS)*330,y];y+=(h+g)*FS;return p});cards.forEach(c=>c.style.transformOrigin='0 0')}

function apply(){ if(!FIN)fin();
 // 1 the heart stays where it was in "Leistungen"; a ring and a small euro badge draw around it
 $('[data-euro]').style.transform='translate(170px,490px) scale(1.6)';
 D('eu0',eo(w(k,.1,.2)));
 const ti=eo(w(k,.07,.16));$('[data-title]').style.opacity=ti;$('[data-title]').style.transform='translateY('+(30*(1-ti))+'px)';
  const e1=1;
 // 2 cards arrive one by one onto a stack; older cards step back
 const arr=[.24,.46,.68];
 let prog=w(k,arr[0]+.08,arr[2]+.30);
 cards.forEach((c,j)=>{
  const a=eio(w(k,arr[j],arr[j]+.1)); 
  const x=mix(FIN[j][0]+90,FIN[j][0],a), y=mix(FIN[j][1]+70,FIN[j][1],a);
  c.style.transform='translate('+x+'px,'+y+'px) rotate('+(2.5*(1-a))+'deg) scale('+FS+')';
  c.style.opacity=a; c.style.zIndex=10+j; c.style.filter='none';
  const ic=eo(w(k,arr[j]+.05,arr[j]+.14)); D('i'+j+'a',ic); D('i'+j+'b',eo(w(k,arr[j]+.09,arr[j]+.16)));
  const on=eo(cl((prog-j/3+(j?0.012:-0.004))*40)), bd=$('[data-bd="'+j+'"]'), ap=eo(w(k,.14+j*.02,.2+j*.02));
  bd.setAttribute('transform',bd.getAttribute('data-t')+' scale('+(0.6+0.4*ap+0.25*Math.sin(Math.PI*w(k,arr[j]+.03,arr[j]+.11))).toFixed(3)+')');
  bd.style.opacity=ap*(0.45+0.55*on);
  $('[data-bdc="'+j+'"]').setAttribute('fill', on>0.5?'#b86308':'#fff'); $('[data-bdi="'+j+'"]').setAttribute('stroke', on>0.5?'#fff':'#b86308');
 });
 D('prog',prog);
 S.querySelectorAll('[data-pulse]').forEach((p,j)=>{const u=w(k,arr[j]+.03,arr[j]+.12);p.setAttribute('r',86+60*eo(u));p.setAttribute('opacity',(u>0&&u<1?(1-u)*.7:0).toFixed(3))});
}

return function(kk){k=kk;apply()}}

function makeTeam(ROOT){let k=0;
const cl=x=>Math.min(1,Math.max(0,x)),eo=x=>1-Math.pow(1-x,3),eio=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2,w=(k,a,b)=>cl((k-a)/(b-a)),mix=(a,b,t)=>a+(b-a)*t;
const S=ROOT,$=q=>S.querySelector(q),$$=q=>[...S.querySelectorAll(q)];
function loadImg(src){return new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.src=src})}
function sample(img,W,H,step,skipWhite,cover){const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');
 if(cover){const s=Math.max(W/img.width,H/img.height);g.drawImage(img,(W-img.width*s)/2,(H-img.height*s)/2,img.width*s,img.height*s)}else g.drawImage(img,0,0,W,H);
 const d=g.getImageData(0,0,W,H).data,o=[];for(let y=0;y<H;y+=step)for(let x=0;x<W;x+=step){const i=(y*W+x)*4;if(skipWhite&&d[i]+d[i+1]+d[i+2]>690)continue;o.push([x,y,d[i],d[i+1],d[i+2]])}return o}
let R=7;const rnd=()=>{R=(R*16807)%2147483647;return R/2147483647};
const HEART={x:246,y:530,w:168,h:240},HEART2={x:675,y:170,w:90,h:128},GROUP=[560,150,820,350],FULL=[600,270,740,345];
let A1=[],A2=[];
(async()=>{const h=await loadImg('/hero-herz-titel.png'),ta=await loadImg('/team/team_a.jpg'),tb=await loadImg('/team/team_b.jpg');
 const hp2=sample(h,HEART2.w,HEART2.h,2,true).map(p=>({x:HEART2.x+p[0],y:HEART2.y+p[1],c:[p[2],p[3],p[4]]}));const hp=sample(h,HEART.w,HEART.h,3,true).map(p=>({x:HEART.x+p[0],y:HEART.y+p[1],c:[p[2],p[3],p[4]]}));
 A1=sample(ta,820,350,7,false).map(p=>{const s=hp[Math.floor(rnd()*hp.length)];return {sx:s.x,sy:s.y,sc:s.c,tx:GROUP[0]+p[0],ty:GROUP[1]+p[1],c:[p[2],p[3],p[4]],d:rnd()}});
 // photo pixels flow back into the heart
 const fp=sample(tb,FULL[2],FULL[3],6,false,true);A2=hp2.map(t=>{const s=fp[Math.floor(rnd()*fp.length)];return {sx:FULL[0]+s[0],sy:FULL[1]+s[1],sc:[s[2],s[3],s[4]],tx:t.x,ty:t.y,c:t.c,d:rnd()}})})();
function flow(g,P,v,size,fade){for(const q of P){const e=eio(cl((v-q.d*.35)/.65));const x=mix(q.sx,q.tx,e)+Math.sin(q.d*40+e*6)*120*(1-e)*e,y=mix(q.sy,q.ty,e)-Math.sin(e*3.14)*70*q.d;
 const c=[0,1,2].map(i=>Math.round(mix(q.sc[i],q.c[i],e)));g.globalAlpha=fade;g.fillStyle='rgb('+c+')';g.fillRect(x,y,size,size)}g.globalAlpha=1}
const FACE=[750,300,1200],SEG=[.15,.27,.39],PT=[140,190,440,520];
function set(el,o,y,x){el.style.opacity=o;el.style.transform='translate('+(x||0)+'px,'+(y||0)+'px)'}
function apply(){const g=$('[data-cv]').getContext('2d');g.clearRect(0,0,1440,900);
 const oh=$('[data-oh]'),lens=$('[data-lens]'),li=$('[data-li]'),lb=$('[data-lb]');
 // 1 heart pixels build the team photo
 const b1=w(k,0,.1);if(b1>0&&b1<1)flow(g,A1,b1,6,(b1<.03?b1/.03:1)*(1-cl((b1-.9)/.1)));
 // 2 photo pixels go back into the heart
 const b2=w(k,.66,.74);if(b2>0&&b2<1)flow(g,A2,b2,4,(b2<.05?b2/.05:1)*(1-cl((b2-.92)/.08)));
 oh.style.opacity=1-cl(b1*5);$('[data-oh2]').style.opacity=cl((b2-.85)/.15);
 const head=$('[data-head]');set(head,eo(w(k,.02,.07))*(1-eo(w(k,.14,.17))),24*(1-eo(w(k,.02,.07))));
 const intro=$('[data-intro]');set(intro,eo(w(k,.08,.11))*(1-eo(w(k,.14,.16))),20*(1-eo(w(k,.08,.11))));
 // camera: group -> portrait (per person) -> full screen group photo
 let foc=0,fe=0;SEG.forEach((a,j)=>{const e=eio(w(k,a,a+.04));if(e>0){foc=j;fe=e}});
 const into=eio(w(k,.15,.19)),full=eio(w(k,.51,.56));
 const cx=foc===0?750:mix(FACE[foc-1],FACE[foc],fe);
 let r=GROUP.map((v,i)=>mix(v,PT[i],into*(1-full)));r=r.map((v,i)=>mix(v,FULL[i],full));
 const scP=PT[3]/640,sc=mix(mix(GROUP[2]/1500,scP,into),FULL[3]/640*1.02,full),tx=mix(mix(0,PT[2]/2-cx*scP,into),(FULL[2]-1500*FULL[3]/640*1.02)/2,full);
 Object.assign(lens.style,{left:r[0]+'px',top:r[1]+'px',width:r[2]+'px',height:r[3]+'px',opacity:w(k,.09,.11)*(1-cl((b2-.05)/.3)),borderRadius:'18px'});
 li.style.transform='translate('+tx+'px,0) scale('+sc+')';li.style.opacity=1-eo(w(k,.53,.57));
 // final photo: slow ken burns while the goal is read
 const kb=w(k,.53,.72),bs=FULL[3]/700*(1.04+.05*kb);lb.style.opacity=eo(w(k,.53,.57));lb.style.transform='translate('+((FULL[2]-1500*bs)/2-14*kb)+'px,'+((FULL[3]-700*bs)/2)+'px) scale('+bs+')';
 
 set($('[data-gk]'),eo(w(k,.57,.6))*(1-eo(w(k,.66,.69))),16*(1-eo(w(k,.57,.6))));$('[data-gw]').style.opacity=1-eo(w(k,.66,.69));
 $$('[data-gl]').forEach((el,i)=>{const v=eo(w(k,.59+i*.025,.615+i*.025));set(el,v,0,-20*(1-v))});
 $$('[data-pt]').forEach((p,j)=>{const a=SEG[j],v=eo(w(k,a+.025,a+.06))*(1-eo(w(k,a+.105,a+.12)));set(p,v,0,40*(1-eo(w(k,a+.025,a+.06))))});
 const d=$('[data-dots]');d.style.opacity=eo(w(k,.18,.21))*(1-eo(w(k,.5,.52)));$$('[data-dot]').forEach((x,j)=>x.style.borderColor=foc===j&&k>.15?'#b86308':'transparent');

}

return function(kk){k=kk;apply()}}

function makeKontakt(ROOT){
const cl=x=>Math.min(1,Math.max(0,x)),eo=x=>1-Math.pow(1-x,3),w=(k,a,b)=>cl((k-a)/(b-a));
 // live opening status in Vienna time
 const now=new Date(new Date().toLocaleString('en-US',{timeZone:'Europe/Vienna'})),wd=(now.getDay()+6)%7,hr=now.getHours()+now.getMinutes()/60;
 const open=wd<4&&hr>=7.5&&hr<13.5;
 const st1=open?'Jetzt geöffnet':'Derzeit geschlossen',st2=open?'bis 13:30':(wd<4&&hr<7.5?'öffnet heute um 07:30':(wd===4?'Freitag nach Vereinbarung':'öffnet '+(wd>=4||hr>=13.5?(wd>=3?'Montag':'morgen'):'')+' um 07:30'));
 ROOT.querySelectorAll('[data-status]').forEach(s=>{s.querySelector('[data-st1]').textContent=st1;s.querySelector('[data-st2]').textContent=st2;if(!open)s.classList.add('closed')});
 [ROOT].forEach(s=>{const r=s.querySelectorAll('[data-row]')[wd];if(r)r.classList.add('today')});
 
 function set(el,o,y,x){if(!el)return;el.style.opacity=o;el.style.transform='translate('+(x||0)+'px,'+(y||0)+'px)'}
 function run(s,K){const v=s.dataset.kv,$=q=>s.querySelector(q),$$=q=>[...s.querySelectorAll(q)];let k=K;
  if(v==='4'){const mix=(a,b,t)=>a+(b-a)*t,eio=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
   const out=eio(w(K,.3,.42));
   $$('[data-ql]').forEach((p,i)=>{const e=eo(w(K,.04+i*.06,.1+i*.06));p.style.opacity=e*(1-eio(w(K,.3+i*.025,.38+i*.025)));p.style.transform='translateY('+(22*(1-e)-50*eio(w(K,.3+i*.025,.38+i*.025)))+'px)';p.style.filter='blur('+(6*(1-e)+4*eio(w(K,.3+i*.025,.38+i*.025)))+'px)'});
   const r=$('[data-q4r]');r.style.transform='scaleX('+(eo(w(K,.22,.28))*(1+5*out))+')';r.style.opacity=1-eio(w(K,.38,.44));
   // the heart glides from the middle to its place on the left
   const h=$('[data-oh]'),g=eio(w(K,.3,.44));Object.assign(h.style,{left:mix(675,246,g)+'px',top:mix(170,530,g)+'px',width:mix(90,168,g)+'px',height:mix(128,240,g)+'px',opacity:1});
   k=cl((K-.38)/.62)}
  if(v==='4'){set($('[data-kh]'),eo(w(k,.02,.1)),24*(1-eo(w(k,.02,.1))))}else{
  set($('[data-kh]'),eo(w(k,.02,.1)),24*(1-eo(w(k,.02,.1))));$('[data-oh]').style.opacity=eo(w(k,0,.06));}
  $$('[data-c]').forEach((c,i)=>{const a=i===0?(v==='4'?.04:.12):(v==='4'?.66:.3),e=eo(w(k,a,a+.1));set(c,e,v==='4'&&i===0?0:40*(1-e))});
  const rows=$$('[data-row]');rows.forEach((r,i)=>{const a=(v==='4'?.3:.4)+i*.06,e=eo(w(k,a,a+.08));
   if(v==='3'){r.style.opacity=e;r.style.transform='rotateX('+(-80*(1-e))+'deg)'}else set(r,e,0,v==='4'?0:16*(1-e));
   const b=r.querySelector('[data-bar]');if(b){if(b.classList.contains('off'))b.style.opacity=e;else b.style.transform='scaleX('+eo(w(k,a+.03,a+.12))+')'}});
  if(v==='1'){$$('[data-seg]').forEach((p,i)=>{p.style.strokeDashoffset=1-eo(w(k,.4+i*.06,.48+i*.06))});$$('[data-lb]').forEach((t,i)=>t.style.opacity=eo(w(k,.42+i*.06,.48+i*.06)))}
  if(v==='2'){const n=$('[data-now]');const x=cl((hr-7)/7);n.style.left='calc(46px + (100% - 46px) * '+x+')';n.style.opacity=hr>=7&&hr<=14?eo(w(k,.85,.92)):0}
  if(v==='4'){const p=$('[data-open]'),dt=$('[data-sundot]');const e=eo(w(k,.08,.4));p.style.strokeDasharray=(0.75*e)+' 1';
   const hh=7.5+6*e,an=Math.PI*(hh-6)/8;dt.setAttribute('cx',320-260*Math.cos(an));dt.setAttribute('cy',280-260*Math.sin(an));dt.style.opacity=w(k,.08,.1)}
 }
 
return function(K){run(ROOT,K)}}

function look(v, p) { return p.split(".").reduce((o, k) => (o == null ? o : o[k]), v); }
function fill(t, v) { return t.replace(/\{\{\s*([\w.$]+)\s*\}\}/g, (m, k) => { const r = look(v, k); return r == null || typeof r === "function" ? "" : String(r).replace(/"/g, "&quot;"); }); }
function expand(v) { return MIX_TPL.replace(/<sc-for list="\{\{\s*(\w+)\s*\}\}" as="(\w+)"[^>]*>([\s\S]*?)<\/sc-for>/g, (m, l, as, inner) => (v[l] || []).map((it) => fill(inner, Object.assign({}, v, { [as]: it }))).join("")); }
function patch(a, b) {
  if (a.nodeType !== b.nodeType || a.nodeName !== b.nodeName) { a.replaceWith(b.cloneNode(true)); return; }
  if (a.nodeType === 3) { if (a.nodeValue !== b.nodeValue) a.nodeValue = b.nodeValue; return; }
  if (a.nodeType !== 1) return;
  for (const at of Array.from(b.attributes)) if (a.getAttribute(at.name) !== at.value) a.setAttribute(at.name, at.value);
  for (const at of Array.from(a.attributes)) if (!b.hasAttribute(at.name)) a.removeAttribute(at.name);
  const ac = a.childNodes, bc = b.childNodes;
  if (ac.length !== bc.length) { a.innerHTML = b.innerHTML; return; }
  for (let i = 0; i < bc.length; i++) patch(ac[i], bc[i]);
}

// Länge der Abschnitte in Bühnen-Pixeln (bei Maßstab 1)
const H0 = 4089, CH = 6915, E = 4600, KO = 500, TE = 8060, KL = 6500;
const MIX_END = H0 + CH, KOS_END = MIX_END + E, TEAM_START = KOS_END + KO, TEAM_END = TEAM_START + TE, ALL = TEAM_END + KL;
const HEADER = 76;
export const STORY_TARGETS = { leistungen: H0 + 900, kosten: MIX_END + 0.88 * E, team: TEAM_START + (0.12 / 0.76) * TE, kontakt: TEAM_END + 0.93 * KL };

export function startStory(root, onSection) {
  root.innerHTML = STORY_HTML;
  const track = root.querySelector(".st-track"), frame = root.querySelector(".st-frame");
  const lay = (n) => root.querySelector('[data-layer="' + n + '"]');
  const Lmix = lay("mix"), Lkos = lay("kos"), Lteam = lay("team"), Lk4 = lay("k4");
  const C = new MixComponent(); C.state = { sp: 0, ex: 0 }; C.sp = 0; C.time = 0; C.build();
  let first = true, lastKey = "";
  function paintMix() {
    const v = C.renderVals(); const html = fill(expand(v), v);
    if (first) { Lmix.innerHTML = html; first = false; }
    else { const t = document.createElement("div"); t.innerHTML = html; if (Lmix.firstElementChild && t.firstElementChild) { const a = Lmix.childNodes, b = t.childNodes; if (a.length !== b.length) Lmix.innerHTML = html; else for (let i = 0; i < b.length; i++) patch(a[i], b[i]); } }
    Lmix.querySelectorAll("[data-ref]").forEach((el) => { const f = v[el.getAttribute("data-ref")]; if (typeof f === "function") f(el); });
  }
  const kos = makeKosten(Lkos), team = makeTeam(Lteam), kon = makeKontakt(Lk4);
  let s = 1, u = 0, target = 0, raf = 0, dead = false, section = "";
  function layout() {
    const vw = document.documentElement.clientWidth, vh = window.innerHeight;
    s = Math.min(vw / 1320, (vh - HEADER) / 810);
    const hf = Math.max(900, (vh - HEADER) / s + 90), dy = (hf - 900) / 2;
    const x = (vw - 1440 * s) / 2, y = HEADER - 90 * s;
    frame.style.height = hf.toFixed(1) + "px";
    frame.style.setProperty("--dy", dy.toFixed(1) + "px");
    root.querySelectorAll(".L").forEach((l) => { l.style.top = dy.toFixed(1) + "px"; });
    frame.style.transform = "translate(" + x.toFixed(1) + "px," + y.toFixed(1) + "px) scale(" + s.toFixed(4) + ")";
    // der Footer schiebt sich am Ende über die stehende Bühne, statt dass die Bühne wegscrollt
    const foot = document.querySelector("footer");
    const fh = foot ? foot.offsetHeight : 0;
    if (foot) foot.style.marginTop = -fh + "px";
    track.style.height = Math.round(ALL * s + vh + fh) + "px";
  }
  const vis = (el, on, o) => { el.style.visibility = on ? "visible" : "hidden"; el.style.opacity = on ? (o == null ? 1 : o) : 0; };
  const cl = (x) => Math.min(1, Math.max(0, x));
  function frameTick() {
    if (dead) return;
    const r = track.getBoundingClientRect();
    target = Math.min(ALL, Math.max(0, -r.top / s));
    if (Math.abs(target - u) > 4000) u = target; else u += (target - u) * 0.12;
    if (Math.abs(target - u) < 0.05) u = target;
    // Startbild und Leistungen
    const px = Math.min(u, MIX_END), sp = px < H0 ? px / 8700 : Math.min(1, 0.47 + ((px - H0) / CH) * 0.53), ex = cl((u - MIX_END) / E);
    C.sp = sp; C.time = performance.now() / 1000;
    const key = sp.toFixed(5) + "|" + ex.toFixed(4);
    if (u < TEAM_START + 5) { const live = sp < 0.33; if (key !== lastKey || live) { C.state = { sp, ex }; paintMix(); if (C.draw) { C.cv = Lmix.querySelector("canvas") || C.cv; C.draw(); } lastKey = key; } vis(Lmix, true); } else vis(Lmix, false);
    // Honorar & Kosten
    if (u > MIX_END - 5 && u < TEAM_START + 5) { kos(ex); vis(Lkos, true, 1 - cl((u - KOS_END) / KO)); } else vis(Lkos, false);
    // Team
    if (u >= TEAM_START && u < TEAM_END + 5) { team(0.76 * cl((u - TEAM_START) / TE)); vis(Lteam, true); } else vis(Lteam, false);
    // Zitat und Kontakt
    if (u >= TEAM_END) { kon(cl((u - TEAM_END) / KL)); vis(Lk4, true); } else vis(Lk4, false);
    const sec = u < H0 - 600 ? "" : u < MIX_END + 300 ? "leistungen" : u < TEAM_START ? "kosten" : u < TEAM_END + 0.38 * KL ? "team" : "kontakt";
    if (sec !== section) { section = sec; if (onSection) onSection(sec); }
    raf = requestAnimationFrame(frameTick);
  }
  const onResize = () => { layout(); };
  layout(); window.addEventListener("resize", onResize);
  raf = requestAnimationFrame(frameTick);
  return {
    scrollTo(id) {
      const t0 = STORY_TARGETS[id]; if (t0 == null) return false;
      const top = track.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: Math.round(top + t0 * s), behavior: "auto" });
      return true;
    },
    stop() { dead = true; cancelAnimationFrame(raf); window.removeEventListener("resize", onResize); const foot = document.querySelector("footer"); if (foot) foot.style.marginTop = ""; root.innerHTML = ""; },
  };
}
