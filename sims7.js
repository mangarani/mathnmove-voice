/* Class 7 simulations, loaded from GitHub Pages */
(()=>{const{SIMS,sv,T}=window.MM_SIM;
// --- Class 7 · Geometric Twins (congruence) — follows the textbook: superimpose, SSS, SAS, SSA ✗, ASA/AAS, RHS, AAA ✗, isosceles ---
const TW=(()=>{const R=d=>d*Math.PI/180,D=r=>r*180/Math.PI,r1=v=>Math.round(v*10)/10;
  const cen=p=>[p.reduce((t,q)=>t+q[0],0)/p.length,p.reduce((t,q)=>t+q[1],0)/p.length];
  const tf=(p,ang,flip,dx,dy)=>{const c=cen(p),a=R(ang);return p.map(q=>{let x=q[0]-c[0],y=q[1]-c[1];if(flip)x=-x;return[c[0]+dx+x*Math.cos(a)-y*Math.sin(a),c[1]+dy+x*Math.sin(a)+y*Math.cos(a)];});};
  const sss=(c,a,b)=>{const x=(b*b+c*c-a*a)/(2*c),y=Math.sqrt(Math.max(0,b*b-x*x));return[[0,0],[c,0],[x,y]];};
  const len=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1]);
  const angAt=(p,i)=>{const a=p[i],b=p[(i+1)%p.length],c=p[(i+p.length-1)%p.length];let t=Math.abs(Math.atan2(b[1]-a[1],b[0]-a[0])-Math.atan2(c[1]-a[1],c[0]-a[0]));if(t>Math.PI)t=2*Math.PI-t;return D(t);};
  // draw: shapes in cm coords, fitted into W×H
  const draw=(shapes,extra,W,H)=>{W=W||400;H=H||230;const pts=[];shapes.forEach(s=>pts.push(...s.p));(extra||[]).forEach(e=>(e.pts||[]).forEach(q=>pts.push(q)));
    const xs=pts.map(q=>q[0]),ys=pts.map(q=>q[1]),mnx=Math.min(...xs),mxx=Math.max(...xs),mny=Math.min(...ys),mxy=Math.max(...ys);
    const k=Math.min(42,(W-60)/Math.max(.1,mxx-mnx),(H-50)/Math.max(.1,mxy-mny)),ox=(W-(mxx-mnx)*k)/2-mnx*k,oy=(H+(mxy-mny)*k)/2+mny*k;
    const M=q=>[ox+q[0]*k,oy-q[1]*k],f=v=>Math.round(v*10)/10;let b='';
    (extra||[]).forEach(e=>{if(e.t==='line'){const a=M(e.pts[0]),c=M(e.pts[1]);b+='<line x1="'+f(a[0])+'" y1="'+f(a[1])+'" x2="'+f(c[0])+'" y2="'+f(c[1])+'" stroke="'+(e.c||'#94a3b8')+'" stroke-width="'+(e.w||2)+'" '+(e.dash?'stroke-dasharray="6 5"':'')+'/>';}
      if(e.t==='arc'){const c=M(e.c0),r=e.r*k;b+='<path d="M'+f(c[0]+r*Math.cos(R(e.a0)))+' '+f(c[1]-r*Math.sin(R(e.a0)))+' A'+f(r)+' '+f(r)+' 0 '+(e.a1-e.a0>180?1:0)+' 0 '+f(c[0]+r*Math.cos(R(e.a1)))+' '+f(c[1]-r*Math.sin(R(e.a1)))+'" fill="none" stroke="'+(e.col||'#a855f7')+'" stroke-width="2" stroke-dasharray="5 4"/>';}
      if(e.t==='dot'){const a=M(e.pts[0]);b+='<circle cx="'+f(a[0])+'" cy="'+f(a[1])+'" r="4" fill="'+(e.c||'#111')+'"/>'+(e.n?T(f(a[0]+7),f(a[1]-7),e.n,'font-weight="900" font-size="14" fill="#14313a"'):'');}});
    shapes.forEach(s=>{const P=s.p.map(M),c=cen(P);
      b+='<polygon points="'+P.map(q=>f(q[0])+','+f(q[1])).join(' ')+'" fill="'+(s.fill||'rgba(59,130,246,.18)')+'" stroke="'+(s.stroke||'#2563eb')+'" stroke-width="3" '+(s.dash?'stroke-dasharray="7 5"':'')+' stroke-linejoin="round"/>';
      P.forEach((q,i)=>{const n=(i+1)%P.length,m=[(q[0]+P[n][0])/2,(q[1]+P[n][1])/2],dx=P[n][0]-q[0],dy=P[n][1]-q[1],L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L,sg=((m[0]-c[0])*nx+(m[1]-c[1])*ny)>0?1:-1;
        if(s.ticks&&s.ticks[i]){const t=s.ticks[i];for(let j=0;j<t;j++){const o=(j-(t-1)/2)*6,px=m[0]+dx/L*o,py=m[1]+dy/L*o;b+='<line x1="'+f(px-nx*7)+'" y1="'+f(py-ny*7)+'" x2="'+f(px+nx*7)+'" y2="'+f(py+ny*7)+'" stroke="'+(s.stroke||'#2563eb')+'" stroke-width="2.5"/>';}}
        if(s.sl&&s.sl[i])b+=T(f(m[0]+nx*sg*16),f(m[1]+ny*sg*16+5),s.sl[i],'text-anchor="middle" font-size="13" font-weight="800" fill="'+(s.slc&&s.slc[i]||'#334155')+'"');
        if(s.n&&s.n[i]){const vx=q[0]-c[0],vy=q[1]-c[1],vl=Math.hypot(vx,vy)||1;b+=T(f(q[0]+vx/vl*14),f(q[1]+vy/vl*14+5),s.n[i],'text-anchor="middle" font-weight="900" font-size="15" fill="#14313a"');}
        if(s.al&&s.al[i]){const vx=c[0]-q[0],vy=c[1]-q[1],vl=Math.hypot(vx,vy)||1,o=Math.min(30,vl*.45);b+=T(f(q[0]+vx/vl*o),f(q[1]+vy/vl*o+5),s.al[i],'text-anchor="middle" font-size="12.5" font-weight="800" fill="'+(s.alc&&s.alc[i]||'#16a34a')+'"');}
        if(s.rt===i){const a=P[(i+1)%3],z=P[(i+2)%3],u=[(a[0]-q[0]),(a[1]-q[1])],w=[(z[0]-q[0]),(z[1]-q[1])],lu=Math.hypot(...u),lw=Math.hypot(...w),e=12;
          b+='<path d="M'+f(q[0]+u[0]/lu*e)+' '+f(q[1]+u[1]/lu*e)+' L'+f(q[0]+u[0]/lu*e+w[0]/lw*e)+' '+f(q[1]+u[1]/lu*e+w[1]/lw*e)+' L'+f(q[0]+w[0]/lw*e)+' '+f(q[1]+w[1]/lw*e)+'" fill="none" stroke="#dc2626" stroke-width="2"/>';}});});
    return sv(W,H,b);};
  const ok=t=>'<b style="color:#16a34a">✓ '+t+'</b>',no=t=>'<b style="color:#dc2626">✗ '+t+'</b>';
  const BLUE={fill:'rgba(59,130,246,.18)',stroke:'#2563eb'},ORG={fill:'rgba(249,115,22,.18)',stroke:'#ea580c'},GRN={fill:'rgba(34,197,94,.16)',stroke:'#16a34a'};
  const sc=['#2563eb','#ea580c','#16a34a'];
  return{R,D,r1,tf,sss,len,angAt,draw,ok,no,BLUE,ORG,GRN,sc};})();
SIMS.twins={c:[{id:'m',l:'Explore (as in the textbook)',opts:['9.1 Superimpose','SSS','SAS','SSA ✗','ASA / AAS','RHS','AAA ✗','9.3 Isosceles','9.1 Signboard symbol','Fig 9.1 Rectangle','Midpoint O'],v:0},
  {id:'th',l:'Angle ∠ABC of the replica (°)',min:20,max:170,s:5,v:50,show:V=>V.m===8},{id:'cr',l:'Match the vertices of △ABD with △CDB',opts:['A↔C, B↔B, D↔D','A↔C, B↔D, D↔B'],v:0,show:V=>V.m===9},
  {id:'rot',l:'Rotate the twin (°)',min:0,max:360,s:15,v:90,show:V=>V.m===0},{id:'fl',l:'Flip the twin',opts:['Not flipped','Flipped'],v:1,show:V=>V.m===0},
  {id:'c',l:V=>V.m===5?'Side QR (cm)':'Side AB (cm)',min:3,max:8,s:.5,v:6,show:V=>V.m>=1&&V.m<=5},
  {id:'a',l:'Side BC (cm)',min:2,max:9,s:.5,v:4,show:V=>V.m===1||V.m===3},
  {id:'h',l:'Hypotenuse PR (cm)',min:3,max:10,s:.5,v:8,show:V=>V.m===5},
  {id:'b',l:'Side CA (cm)',min:2,max:9,s:.5,v:8,show:V=>V.m===1||V.m===2},
  {id:'A',l:'Angle A (°)',min:20,max:140,s:5,v:30,show:V=>V.m>=2&&V.m<=4||V.m===6||V.m===7},
  {id:'B',l:'Angle B (°)',min:20,max:120,s:5,v:70,show:V=>V.m===4||V.m===6},
  {id:'sd',l:'Where is the equal side?',opts:['Between the angles (ASA)','Not between (AAS)'],v:0,show:V=>V.m===4},
  {id:'k',l:'Size of the second triangle (×)',min:.5,max:2,s:.25,v:1.5,show:V=>V.m===6},
  {id:'L',l:'Equal sides AB = AC (cm)',min:3,max:8,s:.5,v:5,show:V=>V.m===7}],
 d:V=>{const{tf,sss,len,angAt,draw,ok,no,BLUE,ORG,GRN,r1,R}=TW;const m=V.m;
  if(m===0){const P=[[0,0],[4,0],[1,3]],Q=tf(P,V.rot,V.fl,6.5,0),G=tf(P,0,0,6.5,0),fit=V.rot%360===0&&!V.fl;
    return[draw([{p:P,...BLUE,n:['A','B','C'],ticks:[1,2,3]},{p:G,fill:'none',stroke:'#94a3b8',dash:1},{p:Q,...(fit?GRN:ORG),n:['X','Y','Z'],ticks:[1,2,3]}]),
      fit?ok('The twin fits exactly over the outline: △ABC ≅ △XYZ')+' — same shape and same size. A→X, B→Y, C→Z.':'Rotate'+(V.fl?' and flip':'')+' the orange twin until it sits exactly on the dashed outline. Turning or flipping a figure does <b>not</b> change its shape or size, so it stays congruent.'];}
  if(m===1){const c=V.c,a=V.a,b=V.b;if(a+b<=c||a+c<=b||b+c<=a)return[sv(400,70,T(10,30,'No triangle: any two sides must add to more than the third','font-size="15" fill="#dc2626" font-weight="800"')+T(10,55,a+' + '+b+' = '+(a+b)+(a+b<=c?' ≤ '+c:''),'font-size="14" fill="#334155"')),''];
    const P=sss(c,a,b),F=[P[0],P[1],[P[2][0],-P[2][1]]];
    return[draw([{p:P,...BLUE,n:['A','B','E'],sl:[c+' cm',a+' cm',b+' cm'],ticks:[0,2,1]},{p:F,...ORG,n:['','','F'],ticks:[0,2,1]}],[{t:'arc',c0:P[0],r:b,a0:-80,a1:80,col:'#a855f7'},{t:'arc',c0:P[1],r:a,a0:100,a1:260,col:'#a855f7'}]),
      'Arcs of '+b+' cm from A and '+a+' cm from B meet at E (above) and F (below). △ABE and △ABF have the same three sides, and one is just the other flipped over AB. '+ok('SSS: same sidelengths → congruent')];}
  if(m===2){const c=V.c,b=V.b,A=V.A,P=[[0,0],[c,0],[b*Math.cos(R(A)),b*Math.sin(R(A))]],a=r1(len(P[1],P[2])),Q=tf(P,40,0,c+4,0);
    return[draw([{p:P,...BLUE,n:['A','B','C'],sl:[c+'',' ',b+''],al:[A+'°'],ticks:[1,0,2]},{p:Q,...ORG,n:['X','Y','Z'],al:[A+'°'],ticks:[1,0,2]}]),
      'AB = XY = '+c+' cm, AC = XZ = '+b+' cm and the angle <b>between</b> them ∠A = ∠X = '+A+'°. Only one triangle can be drawn, so BC = YZ ≈ '+a+' cm automatically. '+ok('SAS → △ABC ≅ △XYZ')];}
  if(m===3){const c=V.c,a=V.a,A=V.A,h=c*Math.sin(R(A)),ux=Math.cos(R(A)),uy=Math.sin(R(A)),pr=c*ux,ex=[{t:'line',pts:[[0,0],[ux*(c+a+1),uy*(c+a+1)]],dash:1},{t:'arc',c0:[c,0],r:a,a0:60,a1:240,col:'#a855f7'}];
    if(a<h-1e-9)return[draw([{p:[[0,0],[c,0],[ux*c,uy*c]],fill:'none',stroke:'#cbd5e1',dash:1,n:['A','B','']}],ex),'BC = '+a+' cm is too short: the arc from B does not reach the ray from A. No triangle.'];
    const d=Math.sqrt(Math.max(0,a*a-h*h)),t1=pr-d,t2=pr+d,C1=[ux*t1,uy*t1],C2=[ux*t2,uy*t2];
    if(t1>0.05&&Math.abs(d)>1e-6)return[draw([{p:[[0,0],[c,0],C2],...BLUE,n:['A','B','C₁'],sl:[c+'',a+'',''],al:[A+'°']},{p:[[0,0],[c,0],C1],...ORG,n:['','','C₂'],sl:['',a+'','']}],ex),
      'AB = '+c+' cm, BC = '+a+' cm, ∠A = '+A+'°. The angle is <b>not between</b> the two sides. The arc from B cuts the ray twice, giving two <b>different</b> triangles ABC₁ and ABC₂. '+no('SSA does not guarantee congruence')];
    return[draw([{p:[[0,0],[c,0],C2],...BLUE,n:['A','B','C'],sl:[c+'',a+'',''],al:[A+'°']}],ex),'Here the arc meets the ray only once, so only one triangle is possible. This happens in special cases (e.g. RHS). In general '+no('SSA is NOT a congruence rule')];}
  if(m===4){const A=V.A,B=V.B,C=180-A-B;if(C<=0)return[sv(400,60,T(10,35,'∠A + ∠B must be less than 180°','font-size="16" fill="#dc2626" font-weight="800"')),''];
    const s=V.c,AB=V.sd?s*Math.sin(R(C))/Math.sin(R(A)):s,P=[[0,0],[AB,0],[0,0]];const AC=AB*Math.sin(R(B))/Math.sin(R(C));P[2]=[AC*Math.cos(R(A)),AC*Math.sin(R(A))];const Q=tf(P,-30,0,AB+3.5,0),sl=V.sd?['',s+' cm','']:[s+' cm','',''],tk=V.sd?[0,1,0]:[1,0,0];
    return[draw([{p:P,...BLUE,n:['A','B','C'],al:[A+'°',B+'°',C+'°'],alc:['#16a34a','#16a34a','#94a3b8'],sl,ticks:tk},{p:Q,...ORG,n:['X','Y','Z'],al:[A+'°',B+'°',C+'°'],alc:['#16a34a','#16a34a','#94a3b8'],ticks:tk}]),
      V.sd?'∠A = ∠X = '+A+'°, ∠B = ∠Y = '+B+'° and the side BC = YZ = '+s+' cm is <b>not between</b> them. The third angle is 180 − ('+A+' + '+B+') = '+C+'° in both, so ∠C = ∠Z and the side lies between ∠B and ∠C → it becomes ASA. '+ok('AAS → △ABC ≅ △XYZ')
      :'∠A = ∠X = '+A+'°, ∠B = ∠Y = '+B+'° and the side AB = XY = '+s+' cm <b>between</b> them. The two arms meet at only one point C. '+ok('ASA → △ABC ≅ △XYZ')];}
  if(m===5){const s=V.c,h=V.h;if(h<=s)return[sv(400,70,T(10,30,'The hypotenuse must be the longest side!','font-size="16" fill="#dc2626" font-weight="800"')+T(10,55,'Make PR longer than QR = '+s+' cm','font-size="14" fill="#334155"')),''];
    const p=Math.sqrt(h*h-s*s),P=[[0,0],[s,0],[0,p]],P2=[[0,0],[s,0],[0,-p]];
    return[draw([{p:P,...BLUE,n:['Q','R','P'],sl:[s+' cm',h+' cm (hyp)',''],rt:0,ticks:[1,2,0]},{p:P2,...ORG,n:['','',"P'"],rt:0,ticks:[1,2,0]}],[{t:'line',pts:[[0,-p-1],[0,p+1]],dash:1,c:'#64748b'},{t:'arc',c0:[s,0],r:h,a0:80,a1:280,col:'#a855f7'}]),
      'Step 1: QR = '+s+' cm. Step 2: line l ⟂ QR at Q. Step 3: arc of '+h+' cm from R cuts l at P (and at P′ below). △PQR and △P′QR are mirror images, so they are congruent; PQ = √('+h+'² − '+s+'²) ≈ '+r1(p)+' cm. '+ok('RHS: Right angle, Hypotenuse, Side → congruent')];}
  if(m===6){const A=V.A,B=V.B,C=180-A-B;if(C<=0)return[sv(400,60,T(10,35,'∠A + ∠B must be less than 180°','font-size="16" fill="#dc2626" font-weight="800"')),''];
    const mk=c=>{const b=c*Math.sin(R(B))/Math.sin(R(C));return[[0,0],[c,0],[b*Math.cos(R(A)),b*Math.sin(R(A))]];},P=mk(3),Q=mk(3*V.k).map(q=>[q[0]+5,q[1]]);
    return[draw([{p:P,...BLUE,n:['A','B','C'],al:[A+'°',B+'°',C+'°']},{p:Q,...ORG,n:['X','Y','Z'],al:[A+'°',B+'°',C+'°']}]),
      'All three angles are equal ('+A+'°, '+B+'°, '+C+'°), but '+(V.k===1?'here the sizes happen to match. Change the size slider:':'the triangles have different sizes.')+' Same shape is not enough. '+no('AAA is NOT a congruence rule')];}
  if(m===8){const th=V.th,sym=t=>{const a=R(t);return[[4*Math.cos(a)+0,4*Math.sin(a)],[0,0],[8,0]];},o=sym(80).map(q=>[q[0],q[1]]),r=sym(th).map(q=>[q[0]+10,q[1]]),same=th===80;
    const L=(P,c,w,d)=>[{t:'line',pts:[P[0],P[1]],c,w,dash:d},{t:'line',pts:[P[1],P[2]],c,w,dash:d}];
    return[draw([],[...L(o,'#2563eb',5),...L(r,same?'#16a34a':'#ea580c',5)]),'Signboard symbol: AB = 4 cm, BC = 8 cm, ∠ABC = 80° (blue). Your replica (right) has the same arms but ∠ABC = '+th+'°. '+(same?ok('Same arms and same angle → an exact replica: congruent'):'Same arm lengths alone are not enough — many different symbols are possible. '+no('Fix the angle too (80°)'))];}
  if(m===9){const A=[0,3],B=[5,3],C=[5,0],Dd=[0,0],good=V.cr===1,sh=q=>[q[0]+7,q[1]];
    return[draw([{p:[A,B,Dd],...BLUE,n:['A','B','D'],ticks:[1,3,2]},{p:[C,Dd,B].map(sh),...(good?GRN:ORG),n:['C','D','B'],ticks:[1,3,2]}]),'Rectangle ABCD, diagonal BD. AB = CD, AD = CB and BD is common → SSS. '+(good?ok('A↔C, B↔D, D↔B puts equal sides together: △ABD ≅ △CDB'):no('A↔C, B↔B, D↔D lays AB over CB — these need not be equal, so this is the wrong correspondence'))];}
  if(m===10){const A=[0,3],O=[3,1],Dd=[6,-1],B=[0,-0.5],C=[6,2.5];
    return[draw([{p:[A,O,B],...BLUE,n:['A','O','B'],ticks:[1,2,0]},{p:[Dd,O,C],...ORG,n:['D','','C'],ticks:[1,2,0]}]),'O is the midpoint of AD and of BC: AO = OD, BO = OC, and ∠AOB = ∠DOC (vertically opposite angles). '+ok('SAS → △AOB ≅ △DOC')+' So AB = DC (corresponding sides).'];}
  const A=V.A,L=V.L,Bc=r1((180-A)/2),hx=L*Math.sin(R(A/2)),hy=L*Math.cos(R(A/2)),P=[[0,hy],[-hx,0],[hx,0]],Dp=[0,0];
  return[draw([{p:[P[0],P[1],Dp],...BLUE,n:['A','B','D'],al:['',Bc+'°',''],rt:2,ticks:[1,0,0]},{p:[P[0],Dp,P[2]],...ORG,n:['','','C'],al:['','',Bc+'°'],rt:1,ticks:[0,0,1]}]),
    'AB = AC = '+L+' cm, ∠A = '+A+'°. Draw the altitude AD ⟂ BC. In △ADB and △ADC: AB = AC, ∠ADB = ∠ADC = 90°, AD is common → RHS, so △ADB ≅ △ADC and <b>∠B = ∠C</b> = (180 − '+A+') ÷ 2 = <b>'+Bc+'°</b>. Angles opposite equal sides are equal.'+(A===60?' '+ok('∠A = 60° → equilateral: all angles 60°'):'')];}};


// --- Class 7 Ch 1 · Large Numbers Around Us (follows the textbook activities) ---
SIMS.lakhs=(()=>{const fI=x=>x.toLocaleString('en-IN'),fA=x=>x.toLocaleString('en-US');
 const amW=n=>{const b=Math.floor(n/1e9),m=Math.floor(n%1e9/1e6),t=Math.floor(n%1e6/1e3),r=n%1e3;return [b?b+' billion':'',m?m+' million':'',t?t+' thousand':'',r?r:''].filter(Boolean).join(' ')||'0';};
 const inW=n=>{const a=Math.floor(n/1e9),c=Math.floor(n%1e9/1e7),l=Math.floor(n%1e7/1e5),t=Math.floor(n%1e5/1e3),r=n%1e3;return [a?a+' arab':'',c?c+' crore':'',l?l+' lakh':'',t?t+' thousand':'',r?r:''].filter(Boolean).join(' ')||'0';};
 const bar=(items,mx,W)=>{let b='';const bw=Math.min(70,(W-40)/items.length-14);items.forEach((it,i)=>{const h=Math.max(2,150*it.v/mx),x=30+i*(bw+14);b+='<rect x="'+x+'" y="'+(175-h)+'" width="'+bw+'" height="'+h+'" rx="6" fill="'+it.c+'"/>'+T(x+bw/2,168-h,it.t,'text-anchor="middle" font-size="12" font-weight="800"')+T(x+bw/2,192,it.n,'text-anchor="middle" font-size="11"');});return b;};
 const NB=[67285183,49999800,84736512,20549870],SUMS=[[463128,419682,1],[1463128,490020,-1]];
 const SC=[['1 lakh buses × 50 people',100000,50,12442373,'Population of Mumbai'],['5000 Titanic ships × 2500',5000,2500,12442373,'Population of Mumbai'],['100 km a day × 365 × 10 years',36500,10,384400,'Earth to Moon (km)'],['1000 km a day × 365 × 100 years',365000,100,149600000,'Earth to Sun (km)'],['1 lakh sheets × 5 g',100000,5,50000,'50 kg — about what a child can lift (g)'],['250 babies × 60 min × 24 h',15000,24,1000000,'One million'],['1 coin a second × 86,400 s',86400,1,1000000,'One million coins']];
 const BK=[100000,1000000,10000000,100000000,1000000000,9876501234,1278830];
 return{c:[{id:'m',l:'Explore (as in the textbook)',opts:['1.1 How big is a lakh?','1.2 Land of Tens','1.3 Indian ↔ American','1.4 Nearest neighbours','1.4 Estimate','1.6 Did you ever wonder?'],v:0},
  {id:'pd',l:'Rice varieties eaten each day',opts:['1','2','3'],v:0,show:V=>V.m===0},{id:'y',l:'Years',min:1,max:100,v:100,show:V=>V.m===0},
  {id:'btn',l:'Calculator',opts:['Tedious Tens (+10)','Handy Hundreds (+100)','Thoughtful Thousands (+1000)','Systematic Sippy (fewest clicks)'],v:3,show:V=>V.m===1},
  {id:'n',l:'Number to show',min:10,max:1000000,s:1,v:5072,show:V=>V.m===1},
  {id:'bk',l:'Number',opts:['1 lakh','10 lakh','1 crore','10 crore','1 arab','9876501234','12,78,830'],v:5,show:V=>V.m===2},
  {id:'nb',l:'Number',opts:['6,72,85,183','4,99,99,800','8,47,36,512','2,05,49,870'],v:0,show:V=>V.m===3},
  {id:'es',l:'Expression',opts:['4,63,128 + 4,19,682','14,63,128 − 4,90,020'],v:0,show:V=>V.m===4},
  {id:'sc',l:'Question',opts:['Mumbai in buses?','Mumbai in Titanics?','Reach the Moon?','Reach the Sun?','Lift 1 lakh sheets?','A million babies a day?','Count a million coins?'],v:0,show:V=>V.m===5}],
 d:V=>{const m=V.m;
  if(m===0){const per=V.pd+1,t=per*365*V.y,ok=t>=100000;
   return[sv(400,200,bar([{n:per+' a day × '+V.y+' yr',v:t,t:fI(t),c:ok?'#22c55e':'#3b82f6'},{n:'1 lakh',v:100000,t:'1,00,000',c:'#f59e0b'}],Math.max(t,100000),400)),
    per+' variet'+(per>1?'ies':'y')+' a day × 365 days × '+V.y+' years = <b>'+fI(t)+'</b>. '+(ok?'<b style="color:#16a34a">That reaches one lakh!</b>':'Still '+fI(100000-t)+' short of one lakh.')+' (1 lakh days ≈ 274 years.)'];}
  if(m===1){const n=V.n,st=[10,100,1000][V.btn];
   if(V.btn<3){const ok=n%st===0;return[sv(400,120,T(200,50,ok?'+'+fI(st)+' × '+fI(n/st):'Cannot show '+fI(n),'text-anchor="middle" font-size="26" font-weight="900" fill="'+(ok?'#0f6e78':'#dc2626')+'"')+T(200,90,ok?'= '+fI(n):'(it is not a multiple of '+fI(st)+')','text-anchor="middle" font-size="18" font-weight="800"')),
     ok?'Press <b>+'+fI(st)+'</b> <b>'+fI(n/st)+'</b> times to show '+fI(n)+'. '+(st===10?'1 lakh needs 10,000 presses.':st===100?'1 lakh needs 1,000 presses.':'1 lakh needs 100 presses.'):'This calculator can only make multiples of '+fI(st)+'. Try Systematic Sippy.'];}
   const P=[[1000000,'+10,00,000'],[100000,'+1,00,000'],[10000,'+10,000'],[1000,'+1,000'],[100,'+100'],[10,'+10'],[1,'+1']];let r=n,b='',tot=0,ex=[];
   P.forEach(([v,l],i)=>{const k=Math.floor(r/v);r-=k*v;tot+=k;if(k)ex.push(k+' × '+fI(v));const y=14+i*24;b+=T(10,y+12,l,'font-size="13" font-weight="800"')+'<rect x="110" y="'+y+'" width="'+Math.max(0,k*26)+'" height="18" rx="4" fill="'+(k?'#22c55e':'#e2e8f0')+'"/>'+T(120+k*26,y+14,k,'font-size="13" font-weight="800"');});
   return[sv(400,186,b),'Fewest clicks for <b>'+fI(n)+'</b>: '+ex.join(' + ')+' → <b>'+tot+' clicks</b>. The number of clicks on each button is just the digit in that place, so the fewest clicks = sum of the digits.'];}
  if(m===2){const n=BK[V.bk],I=fI(n),A=fA(n);
   return[sv(400,130,T(10,32,'Indian','font-size="12" fill="#0f6e78" font-weight="800"')+T(10,62,I,'font-size="28" font-weight="900" fill="#0f6e78"')+T(10,92,'American','font-size="12" fill="#7c3aed" font-weight="800"')+T(10,122,A,'font-size="28" font-weight="900" fill="#7c3aed"')),
    '<b>Indian:</b> '+I+' — '+inW(n)+(n===9876501234?' (or 987 crore 65 lakh 1 thousand 234)':'')+'<br><b>American:</b> '+A+' — '+amW(n)+'<br>Indian commas: 3 digits from the right, then every 2. American: every 3. 1 lakh = 5 zeros, 1 crore = 7 zeros, 1 arab = 9 zeros.'];}
  if(m===3){const n=NB[V.nb],R=[[1000,'thousand'],[10000,'ten thousand'],[100000,'lakh'],[1000000,'ten lakh'],[10000000,'crore']];let b='';
   R.forEach(([u,l],i)=>{const r=Math.round(n/u)*u,y=20+i*34;b+=T(10,y+12,'Nearest '+l,'font-size="13"')+T(390,y+12,fI(r),'text-anchor="end" font-size="17" font-weight="900" fill="#0f6e78"')+'<line x1="10" y1="'+(y+22)+'" x2="390" y2="'+(y+22)+'" stroke="#e2e8f0"/>';});
   return[sv(400,190,b),'The five nearest neighbours of <b>'+fI(n)+'</b>. For each, look at the next digit to the right: 5 or more → round up, less than 5 → round down.'+(V.nb===1?' Here all five are 5,00,00,000! Any number from 4,99,99,500 to 5,00,00,499 works.':'')];}
  if(m===4){const[a,c,sg]=SUMS[V.es],ex=a+sg*c,lo=Math.floor(ex/100000)*100000,hi=lo+100000,X=x=>45+310*(x-lo)/100000,px=X(ex);
   const b='<line x1="20" y1="70" x2="380" y2="70" stroke="#14313a" stroke-width="2"/>'+[lo,lo+50000,hi].map(v=>'<line x1="'+X(v)+'" y1="62" x2="'+X(v)+'" y2="78" stroke="#14313a" stroke-width="2"/>'+T(X(v),98,fI(v),'text-anchor="middle" font-size="11" font-weight="800"')).join('')+'<circle cx="'+px+'" cy="70" r="7" fill="#dc2626"/>'+T(px,50,fI(ex),'text-anchor="middle" font-size="14" font-weight="900" fill="#dc2626"');
   const near=ex-lo<hi-ex?lo:hi;
   return[sv(400,110,b),fI(a)+(sg>0?' + ':' − ')+fI(c)+' = <b>'+fI(ex)+'</b>. It lies between '+fI(lo)+' and '+fI(hi)+', '+(ex>lo+50000?'more':'less')+' than '+fI(lo+50000)+', and is closer to <b>'+fI(near)+'</b>. '+(sg>0?'Hasantika (near 8 lakh, more) and Srestha (near 9 lakh, less) are both right; Srestha is closer.':'Hasantika (near 10 lakh, less) and Srestha (near 9 lakh, more) are both right; Hasantika is closer.')];}
  const[q,x,k,t,tl]=SC[V.sc],v=x*k,ok=v>=t;
  return[sv(400,200,bar([{n:'We get',v,t:fI(v),c:ok?'#22c55e':'#3b82f6'},{n:tl.split(' (')[0].slice(0,22),v:t,t:fI(t),c:'#f59e0b'}],Math.max(v,t),400)),
   q+' = <b>'+fI(v)+'</b>'+' compared with '+tl+' = <b>'+fI(t)+'</b>. '+(ok?'<b style="color:#16a34a">Yes!</b>':'<b style="color:#dc2626">No.</b>')+' Work in stages: per day → per year → many years.'];}};})();


// --- Class 7 Ch 2 · Arithmetic Expressions (follows the textbook) ---
SIMS.exprs=(()=>{const CMP=[['1023 + 125','1022 + 128',1023,125,1022,128,1],['113 − 25','112 − 24',113,25,112,24,-1],['245 + 289','246 + 285',245,289,246,285,1],['364 + 587','363 + 589',364,587,363,589,1],['124 + 245','129 + 245',124,245,129,245,1]];
 const TE=[['30 + 5 × 4',[['30',30],['5 × 4',20]],'Mallesh has 30 marbles; Arun brings 5 bags of 4. Multiply inside the term first, then add the terms. (Purna added first and got 140 — wrong.)'],
  ['(30 + 5) × 4',[['(30 + 5) × 4',140]],'With brackets, the whole bracket is one term: 35 × 4 = 140. Brackets change the meaning!'],
  ['100 − (15 + 56)',[['100',100],['−(15 + 56)',-71]],'Irfan pays ₹100 for biscuits ₹15 and dal ₹56. The bracket is worked out first: change = ₹29.'],
  ['4 × 23 + 5',[['4 × 23',92],['5',5]],'Four dosas at ₹23 each and a ₹5 tip: two terms, 92 and 5.'],
  ['6 × 5 + 3',[['6 × 5',30],['3',3]],'Fire in the mountain: 33 children in groups of 5 → 6 groups and 3 children out.'],
  ['4 + 100 ÷ 2',[['4',4],['100 ÷ 2',50]],'Raghu had 4 packets and packs 100 kg into 2 kg packets: 4 + 50 = 54 packets.'],
  ['13 − 2 + 6',[['13',13],['−2',-2],['6',6]],'Subtraction is adding the inverse: 13 + (−2) + 6. Terms: 13, −2, 6.']];
 const RB=[['200 − (40 + 3)','200 − 40 − 3',[0,1],157],['100 − (15 + 56)','100 − 15 − 56',[0,1],29],['500 − (250 − 100)','500 − 250 + 100',[0,1],350],['28 + (35 − 10)','28 + 35 − 10',[],53]];
 const TK=[['(−7) + 10 + (−11)',[-7,10,-11]],['10 + (−11) + (−7)',[10,-11,-7]],['(−11) + (−7) + 10',[-11,-7,10]],['6 + (−4)  (Madhu’s drone)',[6,-4]],['(−4) + 6',[-4,6]]];
 const col=['#2563eb','#ea580c','#16a34a'],fI=x=>x.toLocaleString('en-IN');
 const barW=(v,mx)=>Math.max(4,300*v/mx);
 return{c:[{id:'m',l:'Explore (as in the textbook)',opts:['2.1.1 Compare','2.2 Terms','2.2.3 Swap & group','Removing brackets','2.2.6 Tinker the terms','Distributive property'],v:0},
  {id:'cp',l:'Which is greater?',opts:CMP.map(x=>x[0]+' ? '+x[1]),v:0,show:V=>V.m===0},
  {id:'te',l:'Expression',opts:TE.map(x=>x[0]),v:0,show:V=>V.m===1},
  {id:'tk',l:'Order of the terms',opts:TK.map(x=>x[0]),v:0,show:V=>V.m===2},
  {id:'rb',l:'Expression',opts:RB.map(x=>x[0]),v:0,show:V=>V.m===3},
  {id:'da',l:'Change the first term (53) by',min:-3,max:3,v:1,show:V=>V.m===4},{id:'db',l:'Change the second term (−16) by',min:-3,max:3,v:0,show:V=>V.m===4},
  {id:'r1',l:'Rows of scouts',min:1,max:8,v:4,show:V=>V.m===5},{id:'r2',l:'Rows of guides',min:1,max:8,v:3,show:V=>V.m===5},{id:'n',l:'Children in each row',min:2,max:9,v:5,show:V=>V.m===5}],
 d:V=>{const m=V.m;
  if(m===0){const[e1,e2,a,b,c,d,sg]=CMP[V.cp],v1=a+sg*b,v2=c+sg*d,rel=v1>v2?'>':v1<v2?'<':'=',ba=Math.min(a,c),bb=Math.min(b,d);
   const blk=(x,y,w,t,f)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="26" rx="6" fill="'+f+'"/>'+T(x+w/2,y+18,t,'text-anchor="middle" font-size="13" font-weight="800"');
   const row=(y,nm,x0,ch)=>{let h=T(8,y+18,nm,'font-size="13" font-weight="800"'),x=56;h+=blk(x,y,130,fI(ba),'#bfdbfe');x+=132;if(x0>ba){h+=blk(x,y,34,'+'+(x0-ba),'#60a5fa');x+=36;}
     h+=T(x+8,y+19,sg>0?'+':'−','text-anchor="middle" font-size="18" font-weight="900"');x+=18;h+=blk(x,y,110,fI(bb),sg>0?'#bbf7d0':'#fecaca');x+=112;if(ch>bb)h+=blk(x,y,34,'+'+(ch-bb),sg>0?'#4ade80':'#f87171');return h;};
   const why=sg>0?'Raja starts with '+(a>c?(a-c)+' more':a<c?(c-a)+' fewer':'the same')+'; '+(b>d?'he gets '+(b-d)+' more':b<d?'Joy gets '+(d-b)+' more':'they get the same')+'.':'Raja has '+(a-c)+' more but also loses '+(b-d)+' more.';
   return[sv(400,84,row(8,'Raja',a,b)+row(48,'Joy',c,d)),'<b>'+e1+' '+rel+' '+e2+'</b>. Only the extra parts (darker) are different. '+why+' No need to work out the totals!'];}
  if(m===1){const[ex,ts,story]=TE[V.te];let b='',x=10;const w=380/ts.length-14;
   ts.forEach(([t,v],i)=>{b+='<rect x="'+x+'" y="20" width="'+w+'" height="46" rx="10" fill="none" stroke="'+col[i%3]+'" stroke-width="3"/>'+T(x+w/2,49,t,'text-anchor="middle" font-size="16" font-weight="800" fill="'+col[i%3]+'"')+T(x+w/2,92,'= '+v,'text-anchor="middle" font-size="16" font-weight="900"');if(i<ts.length-1)b+=T(x+w+7,49,'+','text-anchor="middle" font-size="20" font-weight="900"');x+=w+14;});
   const tot=ts.reduce((s,t)=>s+t[1],0);b+=T(200,124,'Sum of terms = '+tot,'text-anchor="middle" font-size="18" font-weight="900" fill="#0f6e78"');
   return[sv(400,136,b),'<b>'+ex+' = '+tot+'</b>. Terms are the parts joined by +. '+story];}
  if(m===2){const ts=TK[V.tk][1];let b='',y=12;const neg=ts.reduce((s,t)=>s+(t<0?-t:0),0),pos=ts.reduce((s,t)=>s+(t>0?t:0),0),pairs=Math.min(neg,pos);let pz=pairs,nz=pairs;
   ts.forEach((t,i)=>{b+=T(10,y+17,(t>0?'+':'−')+Math.abs(t),'font-size="14" font-weight="900" fill="'+(t>0?'#16a34a':'#dc2626')+'"');for(let k=0;k<Math.abs(t);k++){let z=false;if(t>0&&pz>0){pz--;z=true;}if(t<0&&nz>0){nz--;z=true;}b+='<circle cx="'+(58+k*27)+'" cy="'+(y+12)+'" r="11" fill="'+(t>0?'#22c55e':'#ef4444')+'" opacity="'+(z?.3:1)+'"/>'+T(58+k*27,y+17,t>0?'+':'−','text-anchor="middle" font-size="14" font-weight="900" fill="#fff"');}y+=32;});
   const s=ts.reduce((a,c)=>a+c,0);
   return[sv(400,y+4,b),'Faded tokens are <b>zero pairs</b> (+1 and −1 cancel). What is left: <b>'+String(s).replace('-','−')+'</b>. Change the order — the answer stays '+String(s).replace('-','−')+'. Swapping (commutative) and grouping (associative) do not change a sum.'];}
  if(m===3){const[e1,e2,fl,v]=RB[V.rb];const p=e2.split(' ');let b=T(200,34,e1,'text-anchor="middle" font-size="24" font-weight="900" fill="#2563eb"')+T(200,64,'=','text-anchor="middle" font-size="20" font-weight="900"');
   let x=200-p.length*17,s='';p.forEach((w,i)=>{const sgn=i%2===1,k=(i-1)/2,red=sgn&&fl.includes(k);s+='<tspan fill="'+(red?'#dc2626':'#14313a')+'">'+w+' </tspan>';});
   b+='<text x="200" y="96" text-anchor="middle" font-size="24" font-weight="900">'+s+'</text>'+T(200,128,'= '+v,'text-anchor="middle" font-size="22" font-weight="900" fill="#16a34a"');
   return[sv(400,140,b),fl.length?'A <b>minus sign before the bracket</b>: removing the bracket <b style="color:#dc2626">changes the signs</b> of the terms inside. Both forms give '+v+'.':'A <b>plus sign before the bracket</b>: the signs inside stay the same. Both forms give '+v+'.'];}
  if(m===4){const a=53+V.da,b2=-16+V.db,v=a+b2,ch=V.da+V.db;
   return[sv(400,110,T(200,40,'53 + (−16) = 37','text-anchor="middle" font-size="22" font-weight="800" fill="#64748b"')+T(200,86,a+' + ('+String(b2).replace('-','−')+') = '+v,'text-anchor="middle" font-size="28" font-weight="900" fill="#0f6e78"')),
    (V.da?'The first term is '+Math.abs(V.da)+(V.da>0?' more':' less')+'. ':'')+(V.db?'The second term is '+Math.abs(V.db)+(V.db>0?' more':' less')+'. ':'')+'So the value is '+(ch===0?'the same, 37':Math.abs(ch)+(ch>0?' more':' less')+' than 37 = <b>'+v+'</b>')+'. No need to add again!'];}
  const r1=V.r1,r2=V.r2,n=V.n;let b='';for(let r=0;r<r1+r2;r++)for(let c=0;c<n;c++)b+='<circle cx="'+(30+c*30)+'" cy="'+(16+r*20)+'" r="8" fill="'+(r<r1?'#3b82f6':'#ec4899')+'"/>';
  b+=T(310,16+(r1-1)*10+4,r1+' × '+n+' = '+r1*n,'font-size="13" font-weight="800" fill="#2563eb"')+T(310,16+(r1+(r2-1)/2)*20+4,r2+' × '+n+' = '+r2*n,'font-size="13" font-weight="800" fill="#db2777"');
  return[sv(400,24+(r1+r2)*20,b),'Scouts '+r1+' × '+n+' + guides '+r2+' × '+n+' = '+(r1*n)+' + '+(r2*n)+' = <b>'+(r1+r2)*n+'</b>. Or count rows first: ('+r1+' + '+r2+') × '+n+' = <b>'+(r1+r2)*n+'</b>. The multiple of a sum = the sum of the multiples (distributive property). Quick trick: 97 × 25 = 100 × 25 − 3 × 25 = 2425.'];}};})();

// --- Class 7 Ch 3 · A Peek Beyond the Point (follows the textbook) ---
SIMS.peek=(()=>{const fx=(v,d)=>v.toFixed(d);
 const PV=[['2 ones, 3 tenths, 5 hundredths',2.35],['1 ten and 5 tenths',10.5],['4 ones and 6 hundredths',4.06],['1 hundred, 1 one, 1 hundredth',101.01],['705',705],['70.5',70.5],['7.05',7.05],['234 tenths',23.4],['234 hundredths',2.34],['105 tenths',10.5],['0.274',0.274]];
 const PL=[['Hundreds',100],['Tens',10],['Units',1],['Tenths',.1],['Hundredths',.01],['Thousandths',.001]];
 const UN=[['mm → cm',10,'mm','cm',1,200],['cm → m',100,'cm','m',1,500],['g → kg',1000,'g','kg',1,5000],['paise → ₹',100,'paise','rupee',1,500]];
 const CP=[['6.456','6.465'],['1.04','1.4'],['0.2','0.20'],['2.35','2.5'],['4.05','4.5'],['0.9','1.01']];
 const MI=['Karthik’s claim: 25.936 + 8.202','4.5 hours after noon','2.5 ft door','0.05 mg or 0.5 mg?','Amsterdam: cents or euros?'];
 const digits=(n)=>{const s=fx(n,3).split('.');const w=s[0].padStart(3,' ');return [w[0],w[1],w[2],s[1][0],s[1][1],s[1][2]];};
 const ruler=(lo,hi,mk,val,lab)=>{let b='<line x1="20" y1="60" x2="380" y2="60" stroke="#14313a" stroke-width="2"/>';const X=x=>20+360*(x-lo)/(hi-lo);
   for(let i=0;i<=mk;i++){const v=lo+(hi-lo)*i/mk,big=i%10===0;b+='<line x1="'+X(v)+'" y1="'+(big?46:52)+'" x2="'+X(v)+'" y2="60" stroke="#14313a" stroke-width="'+(big?2:1)+'"/>';if(big)b+=T(X(v),78,+v.toFixed(3),'text-anchor="middle" font-size="12" font-weight="800"');}
   if(val!=null)b+='<rect x="20" y="24" width="'+Math.max(2,X(val)-20)+'" height="16" rx="8" fill="#f59e0b"/>'+T(Math.min(370,X(val)),18,lab,'text-anchor="middle" font-size="13" font-weight="900" fill="#b45309"');return b;};
 return{c:[{id:'m',l:'Explore (as in the textbook)',opts:['3.1 Tenths','3.2 Hundredths','3.3 Place value','3.4 Units','3.5 Compare','3.6 Add & subtract','3.7 Estimate & mishaps'],v:0},
  {id:'u',l:'Units',min:0,max:4,v:3,show:V=>V.m===0},{id:'t',l:'One-tenths',min:0,max:9,v:4,show:V=>V.m===0},
  {id:'h',l:'Length (hundredths of a unit)',min:400,max:500,v:445,show:V=>V.m===1},
  {id:'pv',l:'Quantity',opts:PV.map(x=>x[0]),v:0,show:V=>V.m===2},
  {id:'un',l:'Conversion',opts:UN.map(x=>x[0]),v:0,show:V=>V.m===3},{id:'q',l:'Amount',min:1,max:5000,v:56,show:V=>V.m===3},
  {id:'cp',l:'Which is greater?',opts:CP.map(x=>x[0]+' or '+x[1]),v:0,show:V=>V.m===4},
  {id:'a',l:'First (tenths)',min:1,max:99,v:27,show:V=>V.m===5},{id:'b',l:'Second (tenths)',min:1,max:99,v:35,show:V=>V.m===5},{id:'op',l:'Operation',opts:['Add','Subtract'],v:0,show:V=>V.m===5},
  {id:'mi',l:'Situation',opts:MI,v:0,show:V=>V.m===6}],
 d:V=>{const m=V.m;
  if(m===0){const v=V.u+V.t/10;return[sv(400,90,ruler(0,5,50,v,fx(v,1)+' units')),
   'The pencil is <b>'+V.u+' units and '+V.t+' one-tenths</b> = '+V.u+' '+V.t+'⁄10 = <b>'+(V.u*10+V.t)+' one-tenths</b> = <b>'+fx(v,1)+'</b>. 10 one-tenths make 1 unit.'];}
  if(m===1){const v=V.h/100,t0=Math.floor(v*10)/10;let b=ruler(4,5,10,v,fx(v,2));
   b+='<g transform="translate(0,82)">'+ruler(t0,t0+.1,10,v,fx(v,2)).replace(/y1="24"|y="24"/g,'y="24"')+'</g>';
   const X=x=>20+360*(x-4);b+='<path d="M'+X(t0)+' 62 L20 128 M'+X(t0+.1)+' 62 L380 128" stroke="#a855f7" stroke-dasharray="4 4" fill="none"/>';
   return[sv(400,170,b),'Zoom into one-tenth: it splits into 10 one-hundredths. <b>'+fx(v,2)+'</b> = '+Math.floor(V.h/100)+' units + '+(Math.floor(V.h/10)%10)+' tenths + '+(V.h%10)+' hundredths, or '+Math.floor(V.h/100)+' units and '+(V.h%100)+' hundredths. (The folded sheet of 8.9 units is 4.45 units long.)'];}
  if(m===2){const[q,n]=PV[V.pv],d=digits(n),nd=n===0.274?3:String(n).includes('.')?String(n).split('.')[1].length:0;let b='';
   PL.forEach((p,i)=>{const show=d[i]!==' '&&(i<3||i-2<=nd),x=8+i*65;b+='<rect x="'+x+'" y="10" width="60" height="58" rx="8" fill="'+(i<3?'#bfdbfe':'#fde68a')+'"/>'+T(x+30,52,show?d[i]:'','text-anchor="middle" font-size="28" font-weight="900"')+T(x+30,84,p[0],'text-anchor="middle" font-size="10"');if(i===2)b+='<circle cx="'+(x+62)+'" cy="62" r="4" fill="#dc2626"/>';});
   const s=String(n);return[sv(400,96,b),q+' = <b>'+s+'</b>. The decimal point separates whole units from parts. '+(n===0.274?'Read “zero point two seven four”, not “two hundred seventy-four”.':n===70.5?'Read “seventy point five”.':n===7.05?'Read “seven point zero five”.':'')];}
  if(m===3){const[nm,f,a,bU,,mx]=UN[V.un],q=Math.min(V.q,mx),r=q/f,dp=Math.log10(f);
   return[sv(400,110,T(200,40,q+' '+a,'text-anchor="middle" font-size="26" font-weight="900" fill="#2563eb"')+T(200,64,'÷ '+f+'  (point moves '+dp+' place'+(dp>1?'s':'')+' left)','text-anchor="middle" font-size="13" fill="#64748b"')+T(200,98,+r.toFixed(3)+' '+bU,'text-anchor="middle" font-size="28" font-weight="900" fill="#16a34a"')),
    '1 '+bU+' = '+f+' '+a+', so 1 '+a+' = 1⁄'+f+' '+bU+' = '+(1/f)+' '+bU+'. '+q+' '+a+' = <b>'+(+r.toFixed(3))+' '+bU+'</b>.'+(V.un===3?' In the 1970s a masala dosa cost just 50 paise = ₹0.50!':'')];}
  if(m===4){const[a,c]=CP[V.cp],A=digits(+a),C=digits(+c);let k=A.findIndex((x,i)=>x!==C[i]&&!(x===' '&&C[i]===' '));let b='';
   [[a,A,10],[c,C,54]].forEach(([s,D,y])=>{D.forEach((x,i)=>{const X0=8+i*65;b+='<rect x="'+X0+'" y="'+y+'" width="60" height="38" rx="7" fill="'+(i===k?'#fecaca':i<k||k<0?'#dcfce7':'#f1f5f9')+'"/>'+T(X0+30,y+27,x===' '?'':x,'text-anchor="middle" font-size="22" font-weight="900"');});});
   PL.forEach((p,i)=>b+=T(38+i*65,108,p[0],'text-anchor="middle" font-size="10"'));
   const r=+a>+c?'>':+a<+c?'<':'=';return[sv(400,116,b),'<b>'+a+' '+r+' '+c+'</b>. '+(k<0?'Every digit is the same — extra zeros on the right do not change the value (no zero dilemma!).':'Compare from the left. The first different place is '+PL[k][0].toLowerCase()+' (red): '+(A[k]===' '?0:A[k])+' vs '+(C[k]===' '?0:C[k])+'.')];}
  if(m===5){const a=V.a/10,b2=V.b/10,sub=V.op===1,r=sub?a-b2:a+b2;let b='';
   const row=(y,v,c)=>{const u=Math.floor(v+1e-9),t=Math.round((v-u)*10);let h='';for(let i=0;i<u;i++)h+='<rect x="'+(10+i*30)+'" y="'+y+'" width="26" height="26" rx="4" fill="'+c+'"/>';for(let i=0;i<t;i++)h+='<rect x="'+(12+u*30+i*9)+'" y="'+y+'" width="6" height="26" rx="2" fill="'+c+'" opacity=".7"/>';return h+T(395,y+19,fx(v,1),'text-anchor="end" font-size="15" font-weight="900"');};
   b+=row(8,a,'#3b82f6')+row(42,b2,'#ec4899')+'<line x1="10" y1="76" x2="395" y2="76" stroke="#14313a"/>'+(r>=0?row(84,r,'#22c55e'):T(10,104,'Negative — swap the numbers','font-size="14" fill="#dc2626"'));
   return[sv(400,120,b),'Big squares are units, thin strips are tenths. '+fx(a,1)+(sub?' − ':' + ')+fx(b2,1)+' = <b>'+fx(r,1)+'</b>. '+(sub?'If there are not enough tenths, split 1 unit into 10 tenths.':'10 tenths make 1 unit — carry it, just like whole numbers. Lakshmi 2.7 m + Devi 3.5 m = 6.2 m.')];}
  const i=V.mi;const tx=[['25 + 8 = 33 < sum < 35 = 25 + 1 + 8 + 1','Exact: 25.936 + 8.202 = 34.138 ✓ The sum is more than the sum of the whole parts and less than 2 more.'],
   ['4.5 h = 4 h + 5 × 6 min = 4 h 30 min','0.5 hour = 5 tenths of 60 minutes = 30 minutes. The bus arrives at 4:30 p.m., not 4:05 or 4:50.'],
   ['2 ft 5 in ≠ 2.5 ft (= 2 ft 6 in)','1 ft = 12 inches, so 0.5 ft = 6 inches. The door was too wide and would not close.'],
   ['0.5 mg = 10 × 0.05 mg','Reading the decimal point wrongly gives a dose 10 times too big — always check the point and units.'],
   ['188 million instead of 1.8 million','Cents were processed as euros (1 cent = 1⁄100 euro): every amount became 100 times too big.']][i];
  return[sv(400,80,T(200,48,tx[0],'text-anchor="middle" font-size="16" font-weight="900" fill="#0f6e78"')),'<b>'+MI[i]+':</b> '+tx[1]];}};})();

// --- Class 7 Ch 4 · Expressions using Letter-Numbers (follows the textbook) ---
SIMS.letters=(()=>{const mn=v=>String(v).replace('-','−');
 const MM=[['a = −4','10 − a',6,14,'10 − (−4) = 10 + 4'],['d = 6','3d',36,18,'3d means 3 × d = 3 × 6, not 36'],['s = 7','3s − 2',15,19,'3 × 7 − 2 = 21 − 2'],['r = 8','2r + 1',29,17,'2 × 8 + 1 = 16 + 1, not 28 + 1'],['j = 5','2j',10,10,'2 × 5 = 10 — this one is correct!'],['m = −6','3(m + 1)',19,-15,'3 × (−6 + 1) = 3 × (−5)'],['f = 3, g = 1','2f − 2g',2,4,'2 × 3 − 2 × 1 = 6 − 2'],['t = 4, b = 3','2t + b',24,11,'2 × 4 + 3 = 8 + 3, not 24'],['h = 5, n = 6','h − (3 − n)',4,8,'5 − (3 − 6) = 5 − (−3) = 5 + 3']];
 const D=['A','B','C'],DC=['#3b82f6','#ec4899','#22c55e'];
 return{c:[{id:'m',l:'Explore (as in the textbook)',opts:['4.1 Sita & Geeta','4.1 Matchstick Ls','4.1 Laddu cost','4.3 Mind the mistake','4.4 Like terms','4.5 Calendar','4.5 Matchstick triangles','4.5 Saree designs'],v:0},
  {id:'g',l:'Geeta’s age g (years)',min:1,max:60,v:10,show:V=>V.m===0},
  {id:'n',l:'Number of Ls, n',min:1,max:10,v:4,show:V=>V.m===1},
  {id:'c',l:'Coconuts c',min:0,max:15,v:10,show:V=>V.m===2},{id:'j',l:'Jaggery j (kg)',min:0,max:10,v:5,show:V=>V.m===2},
  {id:'mm',l:'Check the work',opts:MM.map(x=>x[0]+': '+x[1]),v:0,show:V=>V.m===3},
  {id:'v',l:'Breadth v',min:1,max:5,v:3,show:V=>V.m===4},{id:'x',l:'First length',min:1,max:7,v:4,show:V=>V.m===4},{id:'y',l:'Second length',min:1,max:6,v:3,show:V=>V.m===4},
  {id:'a',l:'Top-left date a',min:1,max:22,v:12,show:V=>V.m===5},{id:'sh',l:'Shape',opts:['2 × 2 square','Plus shape'],v:0,show:V=>V.m===5},
  {id:'st',l:'Step y',min:1,max:9,v:4,show:V=>V.m===6},
  {id:'p',l:'Position',min:1,max:150,v:122,show:V=>V.m===7}],
 d:V=>{const m=V.m;
  if(m===0){const g=V.g,s=g+3,H=x=>16+x*1.2;return[sv(400,120,'<rect x="40" y="'+(98-H(g))+'" width="40" height="'+H(g)+'" rx="5" fill="#ec4899"/>'+T(60,114,'Geeta '+g,'text-anchor="middle" font-size="12" font-weight="800"')+'<rect x="110" y="'+(98-H(s))+'" width="40" height="'+H(s)+'" rx="5" fill="#3b82f6"/>'+T(130,114,'Sita '+s,'text-anchor="middle" font-size="12" font-weight="800"')+
    T(200,40,'g = '+g,'font-size="22" font-weight="900" fill="#db2777"')+T(200,76,'s = g + 3 = '+s,'font-size="22" font-weight="900" fill="#2563eb"')+T(200,108,'g = s − 3','font-size="15" fill="#64748b"')),
   'Sita is 3 years older than Geeta. With the letter-number g for Geeta’s age, Sita’s age is the algebraic expression <b>g + 3</b>. When g = '+g+', s = '+g+' + 3 = <b>'+s+'</b>.'];}
  if(m===1){const n=V.n;let b='';for(let i=0;i<n;i++){const x=20+i*36;b+='<line x1="'+x+'" y1="20" x2="'+x+'" y2="70" stroke="#b45309" stroke-width="5" stroke-linecap="round"/><line x1="'+x+'" y1="70" x2="'+(x+28)+'" y2="70" stroke="#b45309" stroke-width="5" stroke-linecap="round"/><circle cx="'+x+'" cy="20" r="4" fill="#dc2626"/><circle cx="'+(x+28)+'" cy="70" r="4" fill="#dc2626"/>';}
   return[sv(400,110,b+T(200,100,n+' Ls → 2 × '+n+' = '+2*n+' matchsticks','text-anchor="middle" font-size="16" font-weight="900" fill="#0f6e78"')),'Each L needs 2 matchsticks, so n Ls need <b>2n</b> matchsticks (we write 2n for 2 × n). For n = '+n+': <b>'+2*n+'</b>.'];}
  if(m===2){const c=V.c,j=V.j,t=35*c+60*j;return[sv(400,110,T(200,36,'35c + 60j','text-anchor="middle" font-size="26" font-weight="900" fill="#0f6e78"')+T(200,72,'= 35 × '+c+' + 60 × '+j,'text-anchor="middle" font-size="18" font-weight="800"')+T(200,102,'= '+(35*c)+' + '+(60*j)+' = ₹'+t,'text-anchor="middle" font-size="20" font-weight="900" fill="#16a34a"')),
   'Rumana pays ₹35 per coconut and ₹60 per kg of jaggery. For c coconuts and j kg jaggery: <b>35c + 60j</b>. Its terms are 35c and 60j. Here: <b>₹'+t+'</b>.'];}
  if(m===3){const[g,e,w,r,why]=MM[V.mm],ok=w===r;return[sv(400,110,T(200,30,'If '+g+', then '+e+' = ?','text-anchor="middle" font-size="18" font-weight="800"')+T(200,64,'Written: '+mn(w)+(ok?'  ✓':'  ✗'),'text-anchor="middle" font-size="20" font-weight="900" fill="'+(ok?'#16a34a':'#dc2626')+'"')+(ok?'':T(200,98,'Correct: '+mn(r),'text-anchor="middle" font-size="22" font-weight="900" fill="#16a34a"'))),
   (ok?'<b>No mistake.</b> ':'<b>Mind the mistake, mend the mistake:</b> ')+why+' = <b>'+mn(r)+'</b>.'];}
  if(m===4){const v=V.v,x=V.x,y=V.y,u=26;let b='';for(let i=0;i<x+y;i++)for(let k=0;k<v;k++)b+='<rect x="'+(20+i*u)+'" y="'+(16+k*u)+'" width="'+(u-2)+'" height="'+(u-2)+'" rx="3" fill="'+(i<x?'#93c5fd':'#f9a8d4')+'"/>';
   b+=T(20+x*u/2,16+v*u+18,x+'v','text-anchor="middle" font-size="15" font-weight="900" fill="#2563eb"')+T(20+(x+y/2)*u,16+v*u+18,y+'v','text-anchor="middle" font-size="15" font-weight="900" fill="#db2777"');
   return[sv(400,40+v*u,b),'Area of the two parts: <b>'+x+'v + '+y+'v</b>. The whole rectangle is v by ('+x+' + '+y+'), so its area is <b>'+(x+y)+'v</b>. Like terms add: '+x+'v + '+y+'v = '+(x+y)+'v. Here v = '+v+': '+(x+y)*v+' squares.'];}
  if(m===5){let a=V.a;const cw=46,ch=30;if((a-1)%7===6)a-=1;if(V.sh===1&&(a-1)%7===0)a+=1;let b='';const col=k=>(k-1)%7,row=k=>Math.floor((k-1)/7);const plus=V.sh===1;
   const sel=plus?[a,a+6,a+7,a+8,a+14].map(z=>z):[a,a+1,a+7,a+8];const cen=a+7;
   for(let k=1;k<=42;k++){const x=10+col(k)*cw+(plus?0:0),y=8+row(k)*ch,on=sel.includes(k);b+='<rect x="'+x+'" y="'+y+'" width="'+(cw-3)+'" height="'+(ch-3)+'" rx="5" fill="'+(on?(plus&&k===cen?'#f59e0b':'#fde68a'):'#f1f5f9')+'"/>'+T(x+(cw-3)/2,y+20,k,'text-anchor="middle" font-size="13" font-weight="'+(on?900:500)+'"');}
   if(!plus){const s1=a+a+8,s2=a+1+a+7;return[sv(400,190,b),'Diagonals: '+a+' + '+(a+8)+' = <b>'+s1+'</b> and '+(a+1)+' + '+(a+7)+' = <b>'+s2+'</b>. With top-left a: a + (a + 8) = 2a + 8 and (a + 1) + (a + 7) = 2a + 8. Always equal!'];}
   const S=sel.reduce((p,q)=>p+q,0);return[sv(400,190,b),'Plus shape with centre a = '+cen+': (a − 7) + (a − 1) + a + (a + 1) + (a + 7) = <b>5a</b>. Sum = '+S+' = 5 × '+cen+'.'];}
  if(m===6){const y=V.st;let b='';const L=Math.min(70,700/(y+1));for(let i=0;i<y;i++){const x0=20+i*L/2,up=i%2===0;const p=up?[[x0,90],[x0+L/2,90-L*.87],[x0+L,90]]:[[x0,90-L*.87],[x0+L/2,90],[x0+L,90-L*.87]];
    b+='<polygon points="'+p.map(q=>q.join(',')).join(' ')+'" fill="'+(up?'#fde68a':'#fef3c7')+'"/>';}
   const segs=[];for(let i=0;i<=y;i++){const x=20+i*L/2;segs.push([x,i%2===0?90:90-L*.87,x+L/2,i%2===0?90-L*.87:90,'#ea580c']);}
   for(let i=0;i<y;i++){const x=20+i*L/2;if(i%2===0)segs.push([x,90,x+L,90,'#2563eb']);else segs.push([x,90-L*.87,x+L,90-L*.87,'#2563eb']);}
   segs.forEach(s=>b+='<line x1="'+s[0]+'" y1="'+s[1]+'" x2="'+s[2]+'" y2="'+s[3]+'" stroke="'+s[4]+'" stroke-width="5" stroke-linecap="round"/>');
   return[sv(400,104,b),'Step '+y+': '+y+' triangles. Horizontal sticks (blue) = '+y+', slanting sticks (orange) = '+(y+1)+'. Total = '+y+' + ('+y+' + 1) = <b>2y + 1 = '+(2*y+1)+'</b>. Also 3 + 2(y − 1) = 2y + 1. Step 33 needs 67.'];}
  const p=V.p,r=p%3,d=r===1?0:r===2?1:2,nth=Math.ceil(p/3);let b='';for(let i=Math.max(1,p-5);i<=Math.max(1,p-5)+11;i++){const dd=(i-1)%3,x=10+(i-Math.max(1,p-5))*32;b+='<rect x="'+x+'" y="20" width="30" height="44" rx="6" fill="'+DC[dd]+'" opacity="'+(i===p?1:.35)+'"/>'+T(x+15,48,D[dd],'text-anchor="middle" font-size="16" font-weight="900" fill="#fff"')+T(x+15,82,i,'text-anchor="middle" font-size="10"');}
  return[sv(400,92,b),'Position <b>'+p+'</b> ÷ 3 leaves remainder '+r+' → <b>Design '+D[d]+'</b> (its '+nth+'th time). Design A is at 3n − 2, B at 3n − 1, C at 3n.'];}};})();

// --- Class 7 Ch 5 · Parallel and Intersecting Lines (follows the textbook) ---
SIMS.plines=(()=>{const R=Math.PI/180,f=v=>Math.round(v*10)/10;
 const arc=(cx,cy,t1,t2,r,col,txt)=>{const m=(t1+t2)/2;return '<path d="M'+f(cx)+' '+f(cy)+' L'+f(cx+r*Math.cos(t1*R))+' '+f(cy-r*Math.sin(t1*R))+' A'+r+' '+r+' 0 0 0 '+f(cx+r*Math.cos(t2*R))+' '+f(cy-r*Math.sin(t2*R))+' Z" fill="'+col+'" fill-opacity=".3" stroke="'+col+'" stroke-width="1.5"/>'+(txt?T(f(cx+(r+14)*Math.cos(m*R)),f(cy-(r+14)*Math.sin(m*R)+4),txt,'text-anchor="middle" font-size="11.5" font-weight="900" stroke="#fff" stroke-width="3" paint-order="stroke"'):'');};
 const ln=(x,y,ang,L,c,w)=>'<line x1="'+f(x-L*Math.cos(ang*R))+'" y1="'+f(y+L*Math.sin(ang*R))+'" x2="'+f(x+L*Math.cos(ang*R))+'" y2="'+f(y-L*Math.sin(ang*R))+'" stroke="'+(c||'#14313a')+'" stroke-width="'+(w||3)+'"/>';
 // four angles at a crossing of a line at angle base with transversal at angle tr: returns [UR,UL,LL,LR] spans
 const four=(base,tr)=>[[base,tr],[tr,base+180],[base+180,tr+180],[tr+180,base+360]];
 const REL=[['Corresponding (∠1, ∠5)',[0,4],'equal'],['Alternate (∠3, ∠5)',[2,4],'equal'],['Interior, same side (∠4, ∠5)',[3,4],'add to 180°'],['Vertically opposite (∠1, ∠3)',[0,2],'equal'],['Linear pair (∠5, ∠6)',[4,5],'add to 180°']];
 const scene=(al,dm,hi,showAll)=>{const P=[200+100/Math.tan(al*R)*.5,62],Q=[200-100/Math.tan(al*R)*.5,162];let b=ln(P[0],P[1],0,190)+ln(Q[0],Q[1],dm,190)+ln(200,112,al,120,'#dc2626',3);
   b+=T(388,56,'l','font-size="15" font-style="italic" font-weight="800"')+T(388,156-190*Math.sin(dm*R)*.9,'m','font-size="15" font-style="italic" font-weight="800"')+T(200+118*Math.cos(al*R)+6,112-118*Math.sin(al*R),'t','font-size="15" font-style="italic" font-weight="800" fill="#dc2626"');
   const sp=four(0,al).concat(four(dm,al)),val=sp.map(([a,c])=>f(c-a));const C=['#2563eb','#f59e0b','#2563eb','#f59e0b','#22c55e','#ec4899','#22c55e','#ec4899'];
   sp.forEach(([a,c],i)=>{const on=showAll||hi.includes(i);if(on)b+=arc(i<4?P[0]:Q[0],i<4?P[1]:Q[1],a,c,i<4?20:20,hi.includes(i)?'#dc2626':C[i],'∠'+(i+1)+'='+val[i]+'°');});return[b,val];};
 return{c:[{id:'m',l:'Explore (as in the textbook)',opts:['5.1 Intersecting lines','5.5 Transversal: 8 angles','5.6 Parallel or not?','5.8 Angle pairs on parallel lines','5.7 Drawing parallel lines','Example 4: parallelogram'],v:0},
  {id:'a',l:'∠a (°)',min:10,max:170,s:5,v:120,show:V=>V.m===0},
  {id:'al',l:'Transversal angle (°)',min:35,max:145,s:5,v:60,show:V=>V.m>=1&&V.m<=3},
  {id:'dm',l:'Tilt of line m (°)',min:-20,max:20,v:10,show:V=>V.m===2},
  {id:'rel',l:'Angle pair',opts:REL.map(x=>x[0]),v:0,show:V=>V.m===3},
  {id:'x',l:'Slide the set square',min:0,max:100,v:60,show:V=>V.m===4},
  {id:'p',l:'∠DAC (°)',min:30,max:80,s:5,v:65,show:V=>V.m===5},{id:'q',l:'∠ADC (°)',min:40,max:90,s:5,v:60,show:V=>V.m===5}],
 d:V=>{const m=V.m;
  if(m===0){const a=V.a,cx=200,cy=110;let b=ln(cx,cy,0,170)+ln(cx,cy,180-a,130,'#2563eb');const sp=[[0,180-a],[180-a,180],[180,360-a],[360-a,360]],nm=['a','b','c','d'],v=[180-a,a,180-a,a];
   const vv=[a,180-a,a,180-a];
   const S=[[0,180-a],[180-a,180],[180,360-a],[360-a,360]];const lab=['∠a','∠b','∠c','∠d'];const val=[180-a,a,180-a,a];
   b='';b+=ln(cx,cy,0,170)+ln(cx,cy,180-a,130,'#2563eb');[[180-a,180,'a',a],[0,180-a,'b',180-a],[360-a,360,'c',a],[180,360-a,'d',180-a]].forEach(([s1,s2,n,vl],i)=>b+=arc(cx,cy,s1,s2,26,i%2?'#f59e0b':'#2563eb','∠'+n+' = '+vl+'°'));
   if(a===90)b+='<rect x="'+cx+'" y="'+(cy-14)+'" width="14" height="14" fill="none" stroke="#dc2626" stroke-width="2"/>';
   return[sv(400,220,b),'∠a + ∠b = 180° (a <b>linear pair</b>), so ∠b = '+(180-a)+'°. Then ∠c = '+a+'° and ∠d = '+(180-a)+'°. <b>Vertically opposite angles are equal</b>: ∠a = ∠c, ∠b = ∠d.'+(a===90?' All four are 90° — the lines are <b>perpendicular</b>.':'')];}
  if(m===1||m===2||m===3){const dm=m===2?V.dm:0,hi=m===3?REL[V.rel][1]:m===2?[0,4]:[];const[b,val]=scene(V.al,dm,hi,m!==3);
   if(m===1){const dist=[...new Set(val)];return[sv(400,224,b),'A transversal t crossing two lines makes <b>8 angles</b>. Vertically opposite angles are equal (∠1 = ∠3, ∠5 = ∠7 …), so there are at most <b>4 different measures</b>. Here l ∥ m, so only <b>'+dist.length+'</b>: '+dist.join('° and ')+'°.'];}
   if(m===2)return[sv(400,224,b),dm===0?'Corresponding angles ∠1 = ∠5 = '+val[0]+'° → the lines are <b>parallel</b>.':'∠1 = '+val[0]+'° but ∠5 = '+val[4]+'° — corresponding angles are <b>not equal</b>, so l and m are <b>not parallel</b> (like Example 2). Tilt m to 0° to make them parallel.'];
   const r=REL[V.rel],i=r[1];return[sv(400,224,b),'<b>'+r[0]+'</b>: ∠'+(i[0]+1)+' = '+val[i[0]]+'°, ∠'+(i[1]+1)+' = '+val[i[1]]+'° → they <b>'+r[2]+'</b>.'+(V.rel===1?' Why? ∠5 = ∠1 (corresponding) and ∠1 = ∠3 (vertically opposite).':'')];}
  if(m===4){const x2=150+V.x*1.8;let b='<line x1="20" y1="170" x2="390" y2="170" stroke="#14313a" stroke-width="3"/>'+T(392,166,'l','font-size="15" font-style="italic" font-weight="800"')+
    '<line x1="80" y1="170" x2="80" y2="20" stroke="#2563eb" stroke-width="3"/><rect x="80" y="156" width="14" height="14" fill="none" stroke="#dc2626" stroke-width="2"/>'+
    '<polygon points="'+x2+',170 '+x2+',40 '+(x2+70)+',170" fill="#a5f3fc" fill-opacity=".6" stroke="#0891b2" stroke-width="2"/><line x1="'+x2+'" y1="170" x2="'+x2+'" y2="20" stroke="#2563eb" stroke-width="3" stroke-dasharray="'+(V.x>0?'0':'6 4')+'"/><rect x="'+x2+'" y="156" width="14" height="14" fill="none" stroke="#dc2626" stroke-width="2"/>'+
    '<rect x="20" y="172" width="370" height="16" fill="#fde68a" stroke="#b45309"/>';
   return[sv(400,196,b),'Slide the set square along the ruler and draw another line. Both lines make <b>90°</b> with l — equal <b>corresponding angles</b> — so the two blue lines are <b>parallel</b>.'];}
  const p=V.p,q=V.q;let AD=120,DC=AD*Math.sin(p*R)/Math.sin((p+q)*R);const sc=Math.min(1,200/(DC+AD*Math.cos(q*R)));AD*=sc;DC*=sc;
  const D=[20,170],A=[D[0]+AD*Math.cos(q*R),D[1]-AD*Math.sin(q*R)],Cc=[D[0]+DC,D[1]],B=[A[0]+DC,A[1]];
  let b='<polygon points="'+[A,B,Cc,D].map(z=>z.map(f).join(',')).join(' ')+'" fill="#e0f2fe" stroke="#14313a" stroke-width="3"/><line x1="'+f(A[0])+'" y1="'+f(A[1])+'" x2="'+f(Cc[0])+'" y2="'+f(Cc[1])+'" stroke="#2563eb" stroke-width="2.5"/>';
  [['A',A,-6,-8],['B',B,4,-8],['C',Cc,4,16],['D',D,-6,16]].forEach(([n,z,ox,oy])=>b+=T(f(z[0]+ox),f(z[1]+oy),n,'font-size="15" font-weight="900"'));
  const cab=180-p-q,bcd=180-q;
  b+=T(258,40,'Given: ∠DAC = '+p+'°','font-size="12" font-weight="800" fill="#2563eb"')+T(258,58,'∠ADC = '+q+'°','font-size="12" font-weight="800" fill="#2563eb"')+T(258,96,'∠CAB = '+cab+'°','font-size="15" font-weight="900" fill="#16a34a"')+T(258,120,'∠BCD = '+bcd+'°','font-size="15" font-weight="900" fill="#16a34a"')+T(258,144,'∠ABC = '+q+'°','font-size="15" font-weight="900" fill="#16a34a"');
  return[sv(400,190,b),'AB ∥ CD with transversal AD: interior angles ∠DAB + ∠ADC = 180°, so ∠CAB = 180° − '+p+'° − '+q+'° = <b>'+cab+'°</b>. AD ∥ BC with transversal CD: ∠BCD = 180° − '+q+'° = <b>'+bcd+'°</b>. Similarly ∠ABC = <b>'+q+'°</b>. (Book: 55°, 60°, 120°.)'];}};})();

// --- Class 7 Ch 6 · Number Play (follows the textbook) ---
SIMS.nplay=(()=>{const ARR=[[4,6,2,5,7,3,1],[7,6,5,4,3,2,1],[1,2,3,4,5,6,7],[3,7,1,6,2,5,4]];
 const rhythms=n=>{if(n===0)return[[]];if(n<0)return[];return rhythms(n-1).map(r=>[1].concat(r)).concat(rhythms(n-2).map(r=>[2].concat(r)));};
 const VIR=[1,2,3,5,8,13,21,34,55,89];
 const sq=(G,lab)=>{let b='';G.forEach((v,i)=>{const x=40+(i%3)*58,y=14+Math.floor(i/3)*58;b+='<rect x="'+x+'" y="'+y+'" width="54" height="54" rx="8" fill="'+(i===4?'#fde68a':'#e0f2fe')+'" stroke="#0f6e78" stroke-width="2"/>'+T(x+27,y+35,lab?lab[i]:v,'text-anchor="middle" font-size="'+(lab?13:20)+'" font-weight="900"');});
   const S=k=>k.reduce((p,i)=>p+G[i],0);[[0,1,2],[3,4,5],[6,7,8]].forEach((r,i)=>b+=T(222,14+i*58+35,'= '+S(r),'font-size="14" font-weight="800" fill="#16a34a"'));[[0,3,6],[1,4,7],[2,5,8]].forEach((c,i)=>b+=T(40+i*58+27,200,S(c),'text-anchor="middle" font-size="14" font-weight="800" fill="#16a34a"'));
   b+=T(275,40,'Diagonals:','font-size="12"')+T(275,62,S([0,4,8])+' and '+S([2,4,6]),'font-size="15" font-weight="900" fill="#dc2626"');return b;};
 return{c:[{id:'m',l:'Explore (as in the textbook)',opts:['6.1 Numbers tell us things','6.2 Picking parity','6.2 Parity of grids','6.2 nth even and odd','6.3 Magic squares','6.4 Virahanka rhythms'],v:0},
  {id:'ar',l:'Arrangement',opts:['1','2','3','4'],v:0,show:V=>V.m===0},
  {id:'ne',l:'Even numbers added',min:0,max:5,v:2,show:V=>V.m===1},{id:'no',l:'Odd numbers added',min:0,max:6,v:3,show:V=>V.m===1},
  {id:'r',l:'Rows',min:1,max:9,v:3,show:V=>V.m===2},{id:'cc',l:'Columns',min:1,max:9,v:4,show:V=>V.m===2},
  {id:'n',l:'Position n',min:1,max:100,v:100,show:V=>V.m===3},
  {id:'ms',l:'Magic square',opts:['Lo Shu (1–9)','Add 1 to each','Double each','General: centre m'],v:0,show:V=>V.m===4},{id:'c',l:'Centre m',min:5,max:30,v:20,show:V=>V.m===4&&V.ms===3},
  {id:'bt',l:'Beats',min:1,max:8,v:5,show:V=>V.m===5}],
 d:V=>{const m=V.m;
  if(m===0){const H=ARR[V.ar];let b='';const say=H.map((h,i)=>H.slice(0,i).filter(x=>x>h).length);
   H.forEach((h,i)=>{const x=30+i*52,ht=20+h*14;b+='<circle cx="'+(x+14)+'" cy="'+(150-ht-8)+'" r="9" fill="#f59e0b"/><rect x="'+(x+6)+'" y="'+(150-ht)+'" width="16" height="'+ht+'" rx="6" fill="#3b82f6"/>'+T(x+14,176,say[i],'text-anchor="middle" font-size="20" font-weight="900" fill="#dc2626"');});
   b+='<line x1="20" y1="150" x2="390" y2="150" stroke="#14313a"/>'+T(10,14,'← front','font-size="11" fill="#64748b"');
   return[sv(400,186,b),'Each child says how many children <b>in front</b> are taller: <b>'+say.join(', ')+'</b>. The first child always says 0; the tallest child always says 0; the largest number possible for 7 children is 6.'];}
  if(m===1){const ne=V.ne,no=V.no;let b='',x=10,s=0;const ev=[2,4,6,8,10],od=[1,3,5,7,9,11];
   const draw=(n,c)=>{for(let k=0;k<n;k++){const col=Math.floor(k/2),row=k%2;b+='<circle cx="'+(x+col*13+6)+'" cy="'+(40+row*14)+'" r="5.5" fill="'+c+'"/>';}x+=Math.ceil(n/2)*13+12;};
   for(let i=0;i<ne;i++){draw(ev[i],'#3b82f6');s+=ev[i];}for(let i=0;i<no;i++){draw(od[i],'#f97316');s+=od[i];}
   const odd=no%2===1;b+=T(200,100,'Sum = '+s+' → '+(odd?'ODD':'EVEN'),'text-anchor="middle" font-size="22" font-weight="900" fill="'+(odd?'#ea580c':'#2563eb')+'"');
   return[sv(400,112,b),'Even numbers (blue) make full pairs. Each odd number (orange) has <b>one left over</b>; two leftovers make a pair. With '+no+' odd number'+(no===1?'':'s')+' the sum is <b>'+(odd?'odd':'even')+'</b> — only the count of odd numbers matters. Kishore cannot make 30 with 5 odd cards, and Ravi and Krishna’s consecutive ages can never add to 112.'];}
  if(m===2){const r=V.r,c=V.cc;let b='';for(let i=0;i<r;i++)for(let j=0;j<c;j++)b+='<rect x="'+(14+j*20)+'" y="'+(10+i*20)+'" width="18" height="18" rx="3" fill="'+((r*c)%2?'#fdba74':'#93c5fd')+'"/>';
   const ev=(r*c)%2===0;return[sv(400,Math.max(60,20+r*20),b+T(320,50,r+' × '+c+' = '+r*c,'text-anchor="middle" font-size="18" font-weight="900"')+T(320,76,ev?'even':'odd','text-anchor="middle" font-size="18" font-weight="900" fill="'+(ev?'#2563eb':'#ea580c')+'"')),
    ev?'At least one side is even, so the rows (or columns) pair up: the number of squares is <b>even</b>.':'Both sides are odd, so the number of squares is <b>odd</b>. odd × odd = odd; anything × even = even.'];}
  if(m===3){const n=V.n;return[sv(400,120,T(200,36,'n-th even number = 2n = '+2*n,'text-anchor="middle" font-size="20" font-weight="900" fill="#2563eb"')+T(200,70,'n-th odd number = 2n − 1 = '+(2*n-1),'text-anchor="middle" font-size="20" font-weight="900" fill="#ea580c"')+T(200,104,'3n + 4 = '+(3*n+4)+' ('+((3*n+4)%2?'odd':'even')+')','text-anchor="middle" font-size="16" font-weight="800" fill="#64748b"')),
   'Evens 2, 4, 6 … and odds 1, 3, 5 …: at every position the odd number is 1 less. So the '+n+'th even is <b>'+2*n+'</b> and the '+n+'th odd is <b>'+(2*n-1)+'</b>. 3n + 4 is even when n is even and odd when n is odd.'];}
  if(m===4){const L=[2,7,6,9,5,1,4,3,8];let G=L,lab=null,txt;
   if(V.ms===0)txt='Numbers 1–9 add to 45, so each of the 3 rows adds to <b>15</b>. The centre must be <b>5</b>, and 1 and 9 cannot be in a corner. This is the 2000-year-old Lo Shu square.';
   if(V.ms===1){G=L.map(v=>v+1);txt='Add 1 to every number: still magic! The magic sum goes up by 3 (15 → 18). This is a magic square with 2–10.';}
   if(V.ms===2){G=L.map(v=>v*2);txt='Double every number: still magic! The magic sum doubles (15 → 30).';}
   if(V.ms===3){const c=V.c,D=[-3,2,1,4,0,-4,-1,-2,3];G=D.map(d=>c+d);lab=D.map(d=>d?'m'+(d>0?'+':'−')+Math.abs(d)+'\n':'m');lab=lab.map((s,i)=>s.trim()+'='+G[i]);txt='General form with centre m: every row, column and diagonal adds to <b>3m = '+3*c+'</b>. For magic sum 60, take m = 20.';}
   return[sv(400,210,sq(G,lab)),txt];}
  const n=V.bt,R=rhythms(n);let b='';const show=R.slice(0,12);
  show.forEach((r,i)=>{let x=10+(i%2)*200,y=8+Math.floor(i/2)*24;r.forEach(v=>{b+='<rect x="'+x+'" y="'+y+'" width="'+(v*20-3)+'" height="18" rx="4" fill="'+(v===1?'#60a5fa':'#f472b6')+'"/>'+T(x+(v*20-3)/2,y+13,v===1?'S':'L','text-anchor="middle" font-size="10" font-weight="900" fill="#fff"');x+=v*20;});});
  return[sv(400,Math.max(40,14+Math.ceil(show.length/2)*24),b),'Rhythms of <b>'+n+' beats</b> using short (1 beat, S) and long (2 beats, L) syllables: <b>'+R.length+' ways</b>'+(R.length>12?' (first 12 shown)':'')+'. Count for n = rhythms for (n − 1) + rhythms for (n − 2): 1, 2, 3, 5, 8, 13, 21, 34 — the <b>Virahanka numbers</b> (Virahanka, about 700 CE). Parities repeat odd, even, odd.'];}};})();

// --- Class 7 Ch 7 · A Tale of Three Intersecting Lines (follows the textbook) ---
SIMS.tri3=(()=>{const R=Math.PI/180,f=v=>Math.round(v*10)/10,D=r=>r/R;
 const pt=(p,n,dx,dy)=>'<circle cx="'+f(p[0])+'" cy="'+f(p[1])+'" r="3.5" fill="#14313a"/>'+T(f(p[0]+(dx||0)),f(p[1]+(dy||0)),n,'font-size="15" font-weight="900" text-anchor="middle"');
 const seg=(a,b,c,w,da)=>'<line x1="'+f(a[0])+'" y1="'+f(a[1])+'" x2="'+f(b[0])+'" y2="'+f(b[1])+'" stroke="'+(c||'#14313a')+'" stroke-width="'+(w||3)+'"'+(da?' stroke-dasharray="6 5"':'')+'/>';
 const ang=(v,a,b,r,col,txt)=>{const t1=Math.atan2(-(a[1]-v[1]),a[0]-v[0]),t2=Math.atan2(-(b[1]-v[1]),b[0]-v[0]);let s=t1,e=t2;let d=e-s;while(d<0)d+=2*Math.PI;if(d>Math.PI){[s,e]=[e,s];d=2*Math.PI-d;}const m=s+d/2;
   return '<path d="M'+f(v[0])+' '+f(v[1])+' L'+f(v[0]+r*Math.cos(s))+' '+f(v[1]-r*Math.sin(s))+' A'+r+' '+r+' 0 0 0 '+f(v[0]+r*Math.cos(e))+' '+f(v[1]-r*Math.sin(e))+' Z" fill="'+col+'" fill-opacity=".3" stroke="'+col+'" stroke-width="1.5"/>'+(txt?T(f(v[0]+(r+13)*Math.cos(m)),f(v[1]-(r+13)*Math.sin(m)+4),txt,'text-anchor="middle" font-size="12" font-weight="900" fill="'+col+'" stroke="#fff" stroke-width="3" paint-order="stroke"'):'');};
 const arc=(c,r,col)=>'<circle cx="'+f(c[0])+'" cy="'+f(c[1])+'" r="'+f(r)+'" fill="none" stroke="'+col+'" stroke-width="1.6" stroke-dasharray="5 4"/>';
 const angAt=(v,a,b)=>{const x1=a[0]-v[0],y1=a[1]-v[1],x2=b[0]-v[0],y2=b[1]-v[1];return D(Math.acos((x1*x2+y1*y2)/Math.hypot(x1,y1)/Math.hypot(x2,y2)));};
 const fitM=(P,W,H)=>{const xs=P.map(p=>p[0]),ys=P.map(p=>p[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys),k=Math.min(1.4,(W-60)/Math.max(1,x1-x0),(H-70)/Math.max(1,y1-y0)),ox=W/2-k*(x0+x1)/2,oy=H/2-k*(y0+y1)/2+8;return{k,M:p=>[ox+k*p[0],oy+k*p[1]]};};
 const fit=(P,W,H)=>{const xs=P.map(p=>p[0]),ys=P.map(p=>p[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys),k=Math.min(1,(W-50)/Math.max(1,x1-x0),(H-46)/Math.max(1,y1-y0));return 'translate('+f(W/2-k*(x0+x1)/2)+','+f(H/2-k*(y0+y1)/2+4)+') scale('+f(k*1000)/1000+')';};
 const typ=(a,b,c,A)=>{const s=a===b&&b===c?'equilateral':(a===b||b===c||a===c)?'isosceles':'scalene',mx=Math.max(...A),t=Math.abs(mx-90)<.5?'right-angled':mx>90?'obtuse-angled':'acute-angled';return s+' and '+t;};
 return{c:[{id:'m',l:'Explore (as in the textbook)',opts:['7.1–7.2 Construct from 3 sides','7.2.1 Triangle inequality','7.3.1 Two sides + included angle','7.3.2 Two angles + included side','7.3.3 Angle sum (parallel line)','7.3.4 Exterior angle','7.4 Altitudes'],v:0},
  {id:'ab',l:'Base AB (cm)',min:2,max:10,s:.5,v:4,show:V=>V.m===0},{id:'ac',l:'AC: arc from A (cm)',min:1,max:10,s:.5,v:5,show:V=>V.m===0},{id:'bc',l:'BC: arc from B (cm)',min:1,max:10,s:.5,v:6,show:V=>V.m===0},
  {id:'p',l:'First length',min:1,max:40,v:10,show:V=>V.m===1},{id:'q',l:'Second length',min:1,max:40,v:15,show:V=>V.m===1},{id:'r',l:'Third length',min:1,max:40,v:30,show:V=>V.m===1},
  {id:'sb',l:'AB (cm)',min:2,max:8,s:.5,v:5,show:V=>V.m===2||V.m===3},{id:'sc',l:'AC (cm)',min:2,max:8,s:.5,v:4,show:V=>V.m===2},
  {id:'A',l:'∠A (°)',min:10,max:170,s:5,v:45,show:V=>V.m===2||V.m===3||V.m===5},{id:'B',l:'∠B (°)',min:10,max:170,s:5,v:80,show:V=>V.m===3||V.m===5},
  {id:'B2',l:'∠B (°)',min:10,max:150,s:5,v:50,show:V=>V.m===4},
  {id:'C',l:'∠C (°)',min:10,max:150,s:5,v:70,show:V=>V.m===4},
  {id:'ax',l:'Move vertex A',min:-40,max:140,v:30,show:V=>V.m===6}],
 d:V=>{const m=V.m,K=30;
  if(m===0){const c=V.ab,b=V.ac,a=V.bc,L=[a,b,c].sort((x,y)=>x-y),ok=L[0]+L[1]>L[2]+1e-9,touch=Math.abs(L[0]+L[1]-L[2])<1e-9;let C0=null;
   if(ok){const x=(b*b+c*c-a*a)/(2*c),y=Math.sqrt(b*b-x*x);C0=[x*K,-y*K];}
   const F=fitM(ok?[[0,0],[c*K,0],C0]:[[-b*K,0],[c*K+a*K,0],[0,-40],[0,40]],400,230),A=F.M([0,0]),B=F.M([c*K,0]);
   let s=arc(A,b*K*F.k,'#2563eb')+arc(B,a*K*F.k,'#ea580c')+seg(A,B)+pt(A,'A',-10,16)+pt(B,'B',10,16);
   if(ok){const C=F.M(C0);s+=seg(A,C,'#2563eb')+seg(B,C,'#ea580c')+pt(C,'C',0,-9);
    const An=[angAt(A,B,C),angAt(B,A,C),angAt(C,A,B)];return[sv(400,230,s),'Arc of '+b+' cm from A and arc of '+a+' cm from B meet at <b>C</b>. Angles ≈ '+An.map(v=>Math.round(v)+'°').join(', ')+'. This is a <b>'+typ(a,b,c,An)+'</b> triangle.'];}
   return[sv(400,230,s),(touch?'The arcs only <b>touch</b>: the two smaller lengths add up exactly to the longest ('+L[0]+' + '+L[1]+' = '+L[2]+'). The points lie on a line — no triangle.':'The arcs <b>do not meet</b>: '+L[0]+' + '+L[1]+' < '+L[2]+'. No triangle is possible.')];}
  if(m===1){const p=V.p,q=V.q,r=V.r,rows=[['BC',p,'BA + AC',q+r],['AB',q,'BC + CA',p+r],['CA',r,'AB + BC',p+q]];let b='',ok=true;
   rows.forEach(([n,d,rn,rd],i)=>{const g=d<rd;ok=ok&&g;const y=24+i*40;b+=T(10,y+8,'Direct '+n+' = '+d,'font-size="15" font-weight="800"')+T(170,y+8,(g?'<':'≥'),'font-size="18" font-weight="900" fill="'+(g?'#16a34a':'#dc2626')+'"')+T(195,y+8,rn+' = '+rd,'font-size="15" font-weight="800"')+T(380,y+8,g?'✓':'✗','text-anchor="end" font-size="20" font-weight="900" fill="'+(g?'#16a34a':'#dc2626')+'"');});
   return[sv(400,140,b),'Like the tent, the tree and the pole: the direct path must be shorter than the roundabout path. '+(ok?'All three are true — the lengths satisfy the <b>triangle inequality</b>, so a triangle <b>exists</b>.':'One direct path is not shorter — <b>no triangle</b> with sides '+p+', '+q+', '+r+'.')+' Shortcut: check only the longest side against the sum of the other two.'];}
  if(m===2){const c=V.sb,b=V.sc,A0=V.A,A=[70,190],B=[70+c*K,190],C=[A[0]+b*K*Math.cos(A0*R),A[1]-b*K*Math.sin(A0*R)];const sh=Math.max(0,190-Math.min(C[1],190)-160);
   const s=seg(A,[A[0]+9*K*Math.cos(A0*R),A[1]-9*K*Math.sin(A0*R)],'#94a3b8',1.5,1)+seg(A,B)+seg(A,C,'#2563eb')+seg(B,C,'#16a34a')+ang(A,B,C,24,'#dc2626',A0+'°')+pt(A,'A',-10,16)+pt(B,'B',10,16)+pt(C,'C',0,-9);
   return[sv(400,210,'<g transform="translate('+(C[0]<20?40:0)+','+sh+')">'+s+'</g>'),'Step 1: AB = '+c+' cm. Step 2: ∠A = '+A0+'°. Step 3: mark C on the arm so AC = '+b+' cm. Step 4: join BC. Two sides and the angle <b>between</b> them always give exactly one triangle (BC ≈ '+f(Math.hypot(B[0]-C[0],B[1]-C[1])/K)+' cm).'];}
  if(m===3){const c=V.sb,a1=V.A,b1=V.B,ok=a1+b1<180,t=ok?c*Math.sin(b1*R)/Math.sin((a1+b1)*R):0,C0=ok?[t*K*Math.cos(a1*R),-t*K*Math.sin(a1*R)]:null;
   const F=fitM(ok?[[0,0],[c*K,0],C0]:[[0,0],[c*K,0],[0,-120],[c*K,-120]],400,210),A=F.M([0,0]),B=F.M([c*K,0]),Ln=600;
   let s='<svg viewBox="0 0 400 210" overflow="hidden">'+seg(A,B)+seg(A,[A[0]+Ln*Math.cos(a1*R),A[1]-Ln*Math.sin(a1*R)],'#2563eb',2.5)+seg(B,[B[0]-Ln*Math.cos(b1*R),B[1]-Ln*Math.sin(b1*R)],'#ea580c',2.5)+pt(A,'A',-10,16)+pt(B,'B',10,16);
   if(ok){const C=F.M(C0);s+=ang(A,B,C,22,'#2563eb',a1+'°')+ang(B,A,C,22,'#ea580c',b1+'°')+pt(C,'C',0,-9)+ang(C,A,B,18,'#16a34a',(180-a1-b1)+'°')+'</svg>';
    return[sv(400,210,s),'The arms at A ('+a1+'°) and B ('+b1+'°) meet at C. The third angle is 180° − '+a1+'° − '+b1+'° = <b>'+(180-a1-b1)+'°</b>, whatever the length of AB.'];}
   return[sv(400,210,s+'</svg>'),'∠A + ∠B = '+(a1+b1)+'°'+(a1+b1===180?': the arms are <b>parallel</b> (interior angles add to 180°)':' > 180°: the arms bend away')+' and <b>never meet</b>. A triangle exists only when the two angles add to <b>less than 180°</b>. (With ∠A = 40°, ∠B must be less than 140°.)'];}
  if(m===4){let b1=V.B2,c1=V.C;if(b1+c1>=175)c1=175-b1;const a0=180-b1-c1,ab=260*Math.sin(c1*R)/Math.sin(a0*R),A0=[ab*Math.cos(b1*R),-ab*Math.sin(b1*R)];
   const F=fitM([[0,0],[260,0],A0,[A0[0]-90,A0[1]],[A0[0]+90,A0[1]]],400,210),Bp=F.M([0,0]),Cp=F.M([260,0]),A=F.M(A0),X=[A[0]-110,A[1]],Y=[A[0]+110,A[1]];
   const s=seg(X,Y,'#a855f7',2.5,1)+T(f(X[0]+8),f(X[1]-6),'X','font-size="13" font-weight="800" fill="#7c3aed"')+T(f(Y[0]-12),f(Y[1]-6),'Y','font-size="13" font-weight="800" fill="#7c3aed"')+seg(Bp,Cp)+seg(Bp,A)+seg(Cp,A)+ang(Bp,Cp,A,26,'#2563eb',b1+'°')+ang(Cp,Bp,A,26,'#ea580c',c1+'°')+ang(A,X,Bp,22,'#2563eb',b1+'°')+ang(A,Y,Cp,22,'#ea580c',c1+'°')+ang(A,Bp,Cp,16,'#16a34a',a0+'°')+pt(Bp,'B',-10,16)+pt(Cp,'C',10,16)+pt(A,'A',0,-10);
   return[sv(400,210,s),'Draw XY through A parallel to BC. ∠XAB = ∠B and ∠YAC = ∠C (alternate angles). ∠XAB + ∠BAC + ∠YAC = 180° (straight angle), so ∠A = 180° − '+b1+'° − '+c1+'° = <b>'+a0+'°</b>. <b>Angle sum property:</b> ∠A + ∠B + ∠C = 180° (Euclid, about 300 BCE).'];}
  if(m===5){let a1=V.A,b1=V.B;if(a1+b1>=175)b1=175-a1;const ab=200*Math.sin((180-a1-b1)*R)/Math.sin(a1*R),A0=[ab*Math.cos(b1*R),-ab*Math.sin(b1*R)],D0=[Math.max(300,A0[0]+60),0];
   const F=fitM([[0,0],[200,0],D0,A0],400,210),Bp=F.M([0,0]),Cp=F.M([200,0]),Dp=F.M(D0),Ap=F.M(A0);
   const s=seg(Cp,Dp,'#94a3b8',2,1)+seg(Bp,Cp)+seg(Bp,Ap)+seg(Cp,Ap)+ang(Ap,Bp,Cp,18,'#2563eb',a1+'°')+ang(Bp,Cp,Ap,24,'#ea580c',b1+'°')+ang(Cp,Dp,Ap,28,'#dc2626',(a1+b1)+'°')+pt(Bp,'B',-10,16)+pt(Cp,'C',0,18)+pt(Dp,'D',-6,16)+pt(Ap,'A',0,-10);
   return[sv(400,210,s),'Extend BC to D. ∠ACD is an <b>exterior angle</b>. ∠ACB = 180° − '+a1+'° − '+b1+'° = '+(180-a1-b1)+'°, and ∠ACD + ∠ACB = 180°, so <b>∠ACD = ∠A + ∠B = '+(a1+b1)+'°</b>.'];}
  const B=[100,170],C=[300,170],A=[100+V.ax*2.5,40],Dp=[A[0],170],out=A[0]<B[0]||A[0]>C[0];
  let s=(out?seg(A[0]<B[0]?[A[0]-10,170]:B,A[0]>C[0]?[A[0]+10,170]:C,'#94a3b8',2,1):'')+seg(B,C)+seg(A,B)+seg(A,C)+seg(A,Dp,'#dc2626',3,0)+'<rect x="'+(A[0]<=B[0]?A[0]:A[0]-12)+'" y="158" width="12" height="12" fill="none" stroke="#dc2626" stroke-width="2"/>'+pt(B,'B',-6,18)+pt(C,'C',6,18)+pt(A,'A',0,-10)+pt(Dp,'D',0,18);
  const An=[angAt(A,B,C),angAt(B,A,C),angAt(C,A,B)];
  return[sv(400,200,s),'<b>AD</b> is the altitude from A: the perpendicular from A to BC, its length is the <b>height</b> of A. '+(Math.abs(A[0]-B[0])<1||Math.abs(A[0]-C[0])<1?'Here a side is itself the altitude — a <b>right-angled</b> triangle.':out?'∠'+(A[0]<B[0]?'B':'C')+' is obtuse, so the foot D falls <b>outside</b>: we extend BC (dashed) first.':'The foot D lies on BC.')+' Use a ruler and set square to draw it. Triangle: '+(Math.max(...An)>90.5?'obtuse-angled':Math.max(...An)>89.5?'right-angled':'acute-angled')+'.'];}};})();

// --- Class 7 Sem 2 · Ch 8 · Working with Fractions (follows the textbook) ---
SIMS.fracw=(()=>{const g=(a,b)=>b?g(b,a%b):a,red=(n,d)=>{const k=g(n,d);return[n/k,d/k];};
 const F=(x,y,n,d,c,sz)=>{sz=sz||18;return T(x,y-4,n,'text-anchor="middle" font-size="'+sz+'" font-weight="900" fill="'+(c||'#14313a')+'"')+'<line x1="'+(x-sz*.6)+'" y1="'+(y+1)+'" x2="'+(x+sz*.6)+'" y2="'+(y+1)+'" stroke="'+(c||'#14313a')+'" stroke-width="2"/>'+T(x,y+sz,d,'text-anchor="middle" font-size="'+sz+'" font-weight="900" fill="'+(c||'#14313a')+'"');};
 const fs=(n,d)=>{if(d===1)return ''+n;const[a,b]=red(n,d);return n+'/'+d+(a!==n?' = '+(b===1?a:a+'/'+b):'');};
 const P=[['Leena’s tea','1/4 litre of milk in 5 cups: 1/4 ÷ 5 = 1/4 × 1/5 = 1/20 litre per cup.'],['Baudhayana’s bricks','Bricks of side 1/5 have area 1/25. Area 7½ = 15/2. Bricks = 15/2 ÷ 1/25 = 15/2 × 25 = 375/2 = 187½.'],['Four fountains','In a day they fill 1 + 2 + 4 + 5 = 12 cisterns together, so one cistern takes 1/12 of a day.'],['A dramatic donation','1/2 × 2/3 × 3/4 × 1/5 × 1/16 × 1/4 = 6/7680 = 1/1280 of a dramma = just 1 cowrie shell! (Lilavati, 1150 CE)'],['Shaded part of a square','Red square = 1/4; yellow triangle = 1/2 × 1/4 = 1/8; shaded = 3/4 × 1/8 = 3/32 of the square.']];
 return{c:[{id:'m',l:'Explore (as in the textbook)',opts:['8.1 Whole × fraction','8.1 Fraction × whole','8.1 Fraction × fraction','Is the product bigger?','8.2 Division of fractions','8.3 Problems with fractions'],v:0},
  {id:'h',l:'Hours walked',min:1,max:6,v:3,show:V=>V.m===0},{id:'a',l:'km in 1 hour (top of fraction)',min:1,max:5,v:1,show:V=>V.m===0},{id:'b',l:'km in 1 hour (bottom)',min:2,max:8,v:4,show:V=>V.m===0},
  {id:'p',l:'Numerator',min:1,max:9,v:2,show:V=>V.m===1},{id:'q',l:'Denominator',min:2,max:10,v:5,show:V=>V.m===1},{id:'N',l:'Whole number',min:2,max:30,v:15,show:V=>V.m===1},
  {id:'n1',l:'Multiplier: top',min:1,max:9,v:3,show:V=>V.m===2},{id:'d1',l:'Multiplier: bottom',min:1,max:9,v:4,show:V=>V.m===2},{id:'n2',l:'Multiplicand: top',min:1,max:9,v:2,show:V=>V.m===2},{id:'d2',l:'Multiplicand: bottom',min:1,max:9,v:5,show:V=>V.m===2},
  {id:'k',l:'Multiply 8 by (quarters)',min:1,max:12,v:2,show:V=>V.m===3},
  {id:'dv',l:'Dividend',opts:['1','3','2/3','3/4','6','8'],v:1,show:V=>V.m===4},{id:'ds',l:'Divisor',opts:['1/2','1/4','2/3','3/5','2','5'],v:0,show:V=>V.m===4},
  {id:'pr',l:'Problem',opts:P.map(x=>x[0]),v:0,show:V=>V.m===5}],
 d:V=>{const m=V.m;
  if(m===0){const h=V.h,a=V.a,b=V.b,tot=h*a/b,mx=Math.max(1,Math.ceil(tot)),X=x=>20+360*x/mx;let s='<line x1="20" y1="70" x2="380" y2="70" stroke="#14313a" stroke-width="2"/>';
   for(let i=0;i<=mx*b;i++){const big=i%b===0;s+='<line x1="'+X(i/b)+'" y1="'+(big?58:64)+'" x2="'+X(i/b)+'" y2="76" stroke="#14313a"/>'+(big?T(X(i/b),94,i/b+' km','text-anchor="middle" font-size="11" font-weight="800"'):'');}
   for(let i=0;i<h;i++){const x0=X(i*a/b),x1=X((i+1)*a/b);s+='<path d="M'+x0+' 58 Q'+(x0+x1)/2+' '+(20)+' '+x1+' 58" fill="none" stroke="#16a34a" stroke-width="2.5"/>'+T((x0+x1)/2,34,a+'/'+b,'text-anchor="middle" font-size="12" font-weight="900" fill="#16a34a"');}
   return[sv(400,110,s),'The tortoise walks '+a+'/'+b+' km each hour. In '+h+' hours: '+h+' × '+a+'/'+b+' = '+Array(h).fill(a+'/'+b).join(' + ')+' = <b>'+fs(h*a,b)+' km</b>.'];}
  if(m===1){const p=V.p,q=V.q,N=V.N,w=340/q;let s='<rect x="30" y="20" width="340" height="34" rx="6" fill="#fdba74"/>'+T(200,14,N,'text-anchor="middle" font-size="13" font-weight="900"');
   for(let i=0;i<q;i++){s+='<rect x="'+(30+i*w)+'" y="70" width="'+(w-2)+'" height="34" rx="5" fill="'+(i<p?'#ea580c':'#fff')+'" stroke="#ea580c" stroke-width="2"/>'+T(30+i*w+w/2,92,fs(N,q).split(' ')[0].replace(/^(\d+)$/,'$1'),'text-anchor="middle" font-size="11" font-weight="900" fill="'+(i<p?'#fff':'#ea580c')+'"');}
   return[sv(400,120,s),'Step 1: divide '+N+' by the denominator '+q+' → '+fs(N,q)+'. Step 2: multiply by the numerator '+p+'. So '+p+'/'+q+' × '+N+' = '+p+' × '+N+'/'+q+' = <b>'+fs(p*N,q)+'</b>.'];}
  if(m===2){const a=V.n1,b=V.d1,c=V.n2,d=V.d2,W=200,H=200,cw=W/b,rh=H/d;let s='';
   for(let r=0;r<Math.max(d,c);r++)for(let k=0;k<Math.max(b,a);k++){const inY=r<c,inX=k<a,x=20+k*cw,y=10+r*rh;if(r>=d&&!inY||k>=b&&!inX)continue;s+='<rect x="'+x+'" y="'+y+'" width="'+cw+'" height="'+rh+'" fill="'+(inY&&inX?'#facc15':inY?'#fef08a':'#fff')+'" stroke="#94a3b8"/>'+(inY&&inX?'<path d="M'+x+' '+(y+rh)+' L'+(x+cw)+' '+y+'" stroke="#1e3a8a" stroke-width="1.5"/>':'');}
   s+='<rect x="20" y="10" width="'+W+'" height="'+H+'" fill="none" stroke="#14313a" stroke-width="3"/>'+F(300,70,a*c,b*d,'#b45309',22)+T(300,140,'= '+a+'/'+b+' × '+c+'/'+d,'text-anchor="middle" font-size="14" font-weight="800"');
   return[sv(400,Math.max(220,20+Math.max(d,c)*rh),s),'The unit square is the whole. Shade '+c+'/'+d+' (rows), then take '+a+'/'+b+' of it (columns, hatched). The whole is split into '+b+' × '+d+' = '+b*d+' parts and '+a+' × '+c+' = '+a*c+' are hatched: <b>'+a+'/'+b+' × '+c+'/'+d+' = '+fs(a*c,b*d)+'</b>. Brahmagupta (628 CE): product of numerators ÷ product of denominators. The hatched rectangle’s area = length × breadth.'];}
  if(m===3){const k=V.k,v=8*k/4,mx=24,Y=x=>160-140*x/mx;let s='<rect x="60" y="'+Y(8)+'" width="80" height="'+(160-Y(8))+'" rx="6" fill="#93c5fd"/>'+T(100,Y(8)-6,'8','text-anchor="middle" font-size="16" font-weight="900"')+'<rect x="220" y="'+Y(v)+'" width="80" height="'+(160-Y(v))+'" rx="6" fill="'+(k<4?'#fca5a5':k===4?'#d1d5db':'#86efac')+'"/>'+T(260,Y(v)-6,fs(8*k,4).split(' = ').pop(),'text-anchor="middle" font-size="16" font-weight="900"')+T(100,180,'8','text-anchor="middle" font-size="13"')+T(260,180,k+'/4 × 8','text-anchor="middle" font-size="13"');
   return[sv(400,190,s),k<4?k+'/4 is between 0 and 1, so the product is <b>less</b> than 8.':k===4?'Multiplying by 1 leaves 8 unchanged.':k+'/4 is greater than 1, so the product is <b>greater</b> than 8.'];}
  if(m===4){const pr=t=>{const x=t.split('/');return[+x[0],+(x[1]||1)];};const[A,B]=pr(['1','3','2/3','3/4','6','8'][V.dv]),[C,D]=pr(['1/2','1/4','2/3','3/5','2','5'][V.ds]);const qn=A*D,qd=B*C,qv=qn/qd,dv=A/B;
   const mx=Math.max(dv,1),X=x=>20+360*x/Math.max(mx,qv>dv?dv:mx);let s='<rect x="20" y="20" width="'+(360*dv/mx)+'" height="30" rx="5" fill="#bfdbfe"/>'+T(26,40,'Dividend '+A+(B>1?'/'+B:''),'font-size="12" font-weight="800"');
   const step=360*(C/D)/mx;let x=20,i=0;while(x+step<=20+360*dv/mx+0.5&&i<40){s+='<rect x="'+x+'" y="64" width="'+(step-2)+'" height="26" rx="4" fill="#fdba74" stroke="#ea580c"/>';x+=step;i++;}
   if(x<20+360*dv/mx-1)s+='<rect x="'+x+'" y="64" width="'+(20+360*dv/mx-x)+'" height="26" rx="4" fill="#fed7aa" stroke="#ea580c" stroke-dasharray="4 3"/>';
   const dvs=C+(D>1?'/'+D:''),rec=D+(C>1?'/'+C:'');
   return[sv(400,104,s),'How many '+dvs+' fit in '+A+(B>1?'/'+B:'')+'? Multiply by the <b>reciprocal</b> of the divisor ('+rec+'): '+A+(B>1?'/'+B:'')+' × '+rec+' = <b>'+fs(qn,qd)+'</b>. The divisor is '+(C/D<1?'between 0 and 1, so the quotient is <b>greater</b> than the dividend.':'greater than 1, so the quotient is <b>less</b> than the dividend.')];}
  const[t,x]=P[V.pr];return[sv(400,60,T(200,38,t,'text-anchor="middle" font-size="20" font-weight="900" fill="#0f6e78"')),x];}};})();

// --- Class 7 Sem 2 · Ch 10 · Operations with Integers (follows the textbook) ---
SIMS.intop=(()=>{const G='#16a34a',RD='#dc2626',tk=(x,y,c,o)=>'<circle cx="'+x+'" cy="'+y+'" r="9" fill="'+c+'" stroke="#14313a" stroke-width="1.5" opacity="'+(o||1)+'"/>'+T(x,y+4,c===G?'+':'−','text-anchor="middle" font-size="12" font-weight="900" fill="#fff"'),
 sg=v=>v<0?'('+v+')':''+v,cross=(x,y)=>'<path d="M'+(x-9)+' '+(y-9)+'L'+(x+9)+' '+(y+9)+'M'+(x+9)+' '+(y-9)+'L'+(x-9)+' '+(y+9)+'" stroke="#14313a" stroke-width="2.5"/>';
 const NL=(lo,hi,y,W)=>{W=W||400;const X=v=>20+(W-40)*(v-lo)/(hi-lo);let s='<line x1="14" y1="'+y+'" x2="'+(W-14)+'" y2="'+y+'" stroke="#14313a" stroke-width="2"/>';for(let v=lo;v<=hi;v++)s+='<line x1="'+X(v)+'" y1="'+(y-5)+'" x2="'+X(v)+'" y2="'+(y+5)+'" stroke="#14313a"/>'+((hi-lo<=24||v%2===0)?T(X(v),y+20,v,'text-anchor="middle" font-size="10" font-weight="'+(v===0?900:600)+'"'):'');return[s,X];};
 const arr=(x0,x1,y,c,l)=>'<path d="M'+x0+' '+y+' L'+x1+' '+y+'" stroke="'+c+'" stroke-width="4"/><path d="M'+x1+' '+y+' l'+(x1>x0?-8:8)+' -6 l0 12z" fill="'+c+'"/>'+T((x0+x1)/2,y-7,l,'text-anchor="middle" font-size="12" font-weight="900" fill="'+c+'"');
 return{c:[{id:'m',l:'Explore (as in the textbook)',opts:['10.1 Rakesh’s puzzle','Carrom coin','Tokens: subtract','10.2 Tokens: multiply','Patterns (× 3)','Division & Brahmagupta','Example 1: exam marks','Distributive property'],v:0},
  {id:'S',l:'Sum',min:-20,max:30,v:25,show:V=>V.m===0},{id:'D',l:'Difference (first − second)',min:-20,max:20,v:11,show:V=>V.m===0},
  {id:'a',l:'First strike a',min:-8,max:8,v:5,show:V=>V.m===1},{id:'b',l:'Second strike b',min:-8,max:8,v:-7,show:V=>V.m===1},
  {id:'p',l:'Start with',min:-9,max:12,v:7,show:V=>V.m===2},{id:'q',l:'Subtract',min:-9,max:18,v:18,show:V=>V.m===2},
  {id:'x',l:'Multiplier (times)',min:-5,max:5,v:-4,show:V=>V.m===3},{id:'y',l:'Multiplicand (tokens each time)',min:-4,max:4,v:2,show:V=>V.m===3},
  {id:'z',l:'Multiplicand',opts:['3','−3'],v:0,show:V=>V.m===4},
  {id:'dv',l:'Division',opts:['(−100) ÷ 25','(−100) ÷ (−4)','50 ÷ (−25)','36 ÷ (−18)','(−46) ÷ (−23)','(−27) ÷ 9'],v:0,show:V=>V.m===5},
  {id:'cr',l:'Correct answers (+5 each)',min:0,max:50,v:30,show:V=>V.m===6},{id:'wr',l:'Wrong answers (−2 each)',min:0,max:50,v:20,show:V=>V.m===6},
  {id:'r',l:'Rows a',min:-4,max:4,v:4,show:V=>V.m===7},{id:'u',l:'b',min:-4,max:4,v:2,show:V=>V.m===7},{id:'w',l:'c',min:-4,max:4,v:-3,show:V=>V.m===7}],
 d:V=>{const m=V.m;
  if(m===0){const S=V.S,D=V.D;if((S+D)%2)return[sv(400,60,T(10,36,'Sum and difference must be both even or both odd!','font-size="15" fill="#dc2626" font-weight="800"')),'Try another pair: for whole-number answers, S + D must be even.'];
   const a=(S+D)/2,b=(S-D)/2;let s='';[[0,'First','Second','Sum','Difference'],[1,a-3,b+3,S,D-6],[2,a,b,S,D]].forEach(r=>{for(let c=0;c<4;c++)s+='<rect x="'+(20+c*92)+'" y="'+(10+r[0]*32)+'" width="90" height="30" fill="'+(r[0]===0?'#0f6e78':r[0]===2?'#dcfce7':'#fff')+'" stroke="#94a3b8"/>'+T(65+c*92,30+r[0]*32,r[c+1],'text-anchor="middle" font-size="14" font-weight="800" fill="'+(r[0]===0?'#fff':'#14313a')+'"');});
   return[sv(400,110,s),'Rakesh: “Their sum is '+S+' and their difference is '+D+'.” Try pairs that add to '+S+' until the difference is '+D+': <b>'+a+' and '+b+'</b> ('+a+' + '+sg(b)+' = '+S+', '+a+' − '+sg(b)+' = '+D+'). Swap them and the difference becomes '+(-D)+'.'];}
  if(m===1){const a=V.a,b=V.b,P=a+b,[s,X]=NL(-12,12,80);
   return[sv(400,110,s+arr(X(0),X(a),30,'#2563eb','a = '+a)+arr(X(a),X(P),56,'#ea580c','b = '+b)+'<circle cx="'+X(P)+'" cy="80" r="7" fill="#facc15" stroke="#14313a"/>'),'Right is +, left is −. First strike '+a+', second strike '+b+'. Final position <b>P = a + b = '+a+' + '+sg(b)+' = '+P+'</b>'+(P<0?' ('+(-P)+' units left of 0).':P>0?' ('+P+' units right of 0).':' — back at 0.')];}
  if(m===2){const p=V.p,q=V.q,res=p-q;let s='';const pos=[];for(let i=0;i<Math.abs(p);i++)pos.push(p>0?G:RD);
   let need=0;if(q>0)need=Math.max(0,q-Math.max(p,0));else need=Math.max(0,-q-Math.max(-p,0));
   for(let i=0;i<need;i++){pos.push(G);pos.push(RD);}
   let rm=Math.abs(q),cols=pos.length>20?Math.ceil(pos.length/2):pos.length;pos.forEach((c,i)=>{const x=24+(i%cols)*(352/Math.max(cols-1,1)),y=30+Math.floor(i/cols)*34;s+=tk(x,y,c);if(rm>0&&c===(q>0?G:RD)){s+=cross(x,y);rm--;}});
   return[sv(400,pos.length>20?100:66,s),'To find '+sg(p)+' − '+sg(q)+', remove '+Math.abs(q)+(q>0?' positives':' negatives')+'. '+(need?'There are not enough, so put in <b>'+need+' zero pairs</b> first (a green and a red make 0). ':'')+'What is left: <b>'+sg(p)+' − '+sg(q)+' = '+res+'</b> = '+sg(p)+' + '+sg(-q)+' (subtracting = adding the additive inverse).'];}
  if(m===3){const x=V.x,y=V.y,P=x*y,n=Math.abs(x),k=Math.abs(y);let s='';const col=y>0?G:RD,oth=y>0?RD:G;
   for(let g=0;g<n;g++){const gx=20+g*76;s+='<rect x="'+(gx-4)+'" y="8" width="70" height="'+(x<0?84:46)+'" rx="8" fill="#f8fafc" stroke="#94a3b8"/>';for(let i=0;i<k;i++){const tx=gx+12+(i%2)*30,ty=30+Math.floor(i/2)*0;
     if(x>0)s+=tk(gx+12+i*14,30+(i%2)*0,col);else{s+=tk(gx+12+i*14,30,col)+cross(gx+12+i*14,30)+tk(gx+12+i*14,64,oth);}}}
   if(!n||!k)s+=T(200,50,'Empty bag → 0','text-anchor="middle" font-size="18" font-weight="900"');
   return[sv(400,x<0?100:62,s),(x>0?'Multiplier '+x+' is positive: <b>place</b> '+k+(y>0?' positive':' negative')+' tokens into the empty bag '+n+' times.':x<0?'Multiplier '+x+' is negative: <b>remove</b> '+k+(y>0?' positives':' negatives')+' '+n+' times. The bag is empty, so first put in '+k+' zero pairs each time, then remove.':'Multiplier 0: do nothing.')+' Left in the bag: <b>'+sg(x)+' × '+sg(y)+' = '+P+'</b>.'];}
  if(m===4){const z=V.z?-3:3;let s='';for(let i=0;i<9;i++){const mu=4-i,pr=mu*z,y=18+i*19;s+=T(150,y,sg(mu)+' × '+sg(z)+' = '+pr,'text-anchor="end" font-size="13" font-weight="800" fill="'+(mu<0?'#b45309':'#14313a')+'"');if(i<8)s+=T(200,y+10,(z>0?'− 3':'+ 3'),'font-size="11" font-weight="800" fill="'+(z>0?RD:G)+'"');}
   return[sv(400,180,s),'Each time the multiplier goes down by 1, the product '+(z>0?'<b>decreases by 3</b>':'<b>increases by 3</b>')+'. The pattern continues below zero: '+(z>0?'(−1) × 3 = −3, (−2) × 3 = −6.':'(−1) × (−3) = 3, (−2) × (−3) = 6.')+' Same signs → positive; different signs → negative.'];}
  if(m===5){const D=[[-100,25],[-100,-4],[50,-25],[36,-18],[-46,-23],[-27,9]][V.dv],q=D[0]/D[1],w=n=>n<0?'debt':'fortune';
   return[sv(400,80,T(200,32,sg(D[1])+' × ? = '+sg(D[0]),'text-anchor="middle" font-size="22" font-weight="900" fill="#0f6e78"')+T(200,66,sg(D[1])+' × '+sg(q)+' = '+sg(D[0])+'  so  '+sg(D[0])+' ÷ '+sg(D[1])+' = '+q,'text-anchor="middle" font-size="16" font-weight="800"')),
    'Division as multiplication: what times '+sg(D[1])+' gives '+sg(D[0])+'? Answer <b>'+q+'</b>. Brahmagupta (628 CE): the quotient of a '+w(D[0])+' and a '+w(D[1])+' is a <b>'+w(q)+'</b>.'];}
  if(m===6){const c=V.cr,w=Math.min(V.wr,50-c),M=5*c-2*w;
   return[sv(400,70,T(200,30,c+' × 5 + '+w+' × (−2)','text-anchor="middle" font-size="20" font-weight="900"')+T(200,60,'= '+5*c+' + ('+(-2*w)+') = '+M,'text-anchor="middle" font-size="18" font-weight="800" fill="'+(M<0?RD:G)+'"')),
    '50 questions: +5 for each correct, −2 for each wrong'+(w<V.wr?' (wrong answers limited to '+w+')':'')+'. Total = <b>'+M+'</b> marks. Mala: 30 correct, 20 wrong → 110. Maximum 250 (all correct), minimum −100 (all wrong).'];}
  const a=V.r,b=V.u,c=V.w,n=Math.abs(a);let s='';const row=v=>{const o=[];for(let i=0;i<Math.abs(v);i++)o.push(v>0?G:RD);return o;};
  for(let r=0;r<n;r++){const ts=[...row(b).map(t=>[t,0]),...row(c).map(t=>[t,1])];ts.forEach((t,i)=>{let col=t[0];if(a<0)col=col===G?RD:G;s+=tk(30+i*28+(t[1]?16:0),22+r*26,col);});}
  if(!n)s+=T(200,40,'a = 0 → 0','text-anchor="middle" font-size="18" font-weight="900"');
  return[sv(400,Math.max(60,n*26+16),s),sg(a)+' × ('+sg(b)+' + '+sg(c)+') = '+sg(a)+' × '+sg(b+c)+' = <b>'+a*(b+c)+'</b>, and '+sg(a)+' × '+sg(b)+' + '+sg(a)+' × '+sg(c)+' = '+a*b+' + '+sg(a*c)+' = <b>'+(a*b+a*c)+'</b>. '+(a<0?'(A negative multiplier adds the inverse tokens.) ':'')+'Distributive property: a × (b + c) = a × b + a × c.'];}};})();

// --- Class 7 Sem 2 · Ch 11 · Finding Common Ground (HCF & LCM, follows the textbook) ---
SIMS.hcfl=(()=>{const gcd=(a,b)=>b?gcd(b,a%b):a,PF=n=>{const f=[];for(let p=2;p*p<=n;p++)while(n%p===0){f.push(p);n/=p;}if(n>1)f.push(n);return f;},
 cnt=n=>{const o={};PF(n).forEach(p=>o[p]=(o[p]||0)+1);return o;},sup=k=>k===1?'':String(k).split('').map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join(''),
 pw=o=>Object.keys(o).map(Number).sort((a,b)=>a-b).filter(p=>o[p]).map(p=>p+sup(o[p])).join(' × ')||'1',fac=n=>{const f=[];for(let i=1;i<=n;i++)if(n%i===0)f.push(i);return f;},
 chip=(x,y,t,on,w)=>'<rect x="'+x+'" y="'+(y-14)+'" width="'+(w||30)+'" height="20" rx="6" fill="'+(on?'#facc15':'#f1f5f9')+'" stroke="'+(on?'#b45309':'#cbd5e1')+'"/>'+T(x+(w||30)/2,y,t,'text-anchor="middle" font-size="11" font-weight="800"');
 const PR=[[45,75],[112,84],[96,275],[30,72],[225,750],[14,35],[96,360],[105,95],[45,105],[222,370]];
 return{c:[{id:'m',l:'Explore (as in the textbook)',opts:['11.1 Sudeepthi’s tiles','Lekhana’s rice bags','Prime factorisation','Factors from primes','HCF by primes (minimum)','11.2 Toran & puthareku','LCM by primes (maximum)','HCF × LCM = product'],v:0},
  {id:'t',l:'Side of the square tile (ft)',opts:['1','2','4'],v:2,show:V=>V.m===0},
  {id:'w',l:'Bag weight (kg)',opts:['1','2','3','4','6','12'],v:5,show:V=>V.m===1},
  {id:'n',l:'Number',opts:['90','105','30','1200','225','840','360','96','121'],v:0,show:V=>V.m===2||V.m===3},
  {id:'p',l:'Numbers',opts:PR.map(x=>x[0]+', '+x[1]),v:0,show:V=>V.m===4||V.m===6||V.m===7},
  {id:'a',l:'Strip / days A',min:2,max:12,v:6,show:V=>V.m===5},{id:'b',l:'Strip / days B',min:2,max:12,v:8,show:V=>V.m===5}],
 d:V=>{const m=V.m;
  if(m===0){const t=[1,2,4][V.t],k=18;let s='<rect x="40" y="10" width="'+16*k+'" height="'+12*k+'" fill="#fef3c7" stroke="#14313a" stroke-width="2"/>';
   for(let x=0;x<16;x+=t)for(let y=0;y<12;y+=t)s+='<rect x="'+(40+x*k)+'" y="'+(10+y*k)+'" width="'+t*k+'" height="'+t*k+'" fill="'+((x/t+y/t)%2?'#93c5fd':'#bfdbfe')+'" stroke="#1e3a8a" stroke-width=".8"/>';
   s+=T(40+8*k,12*k+28,'16 ft','text-anchor="middle" font-size="12" font-weight="800"')+T(28,10+6*k,'12 ft','text-anchor="middle" font-size="12" font-weight="800" transform="rotate(-90 28 '+(10+6*k)+')"');
   return[sv(400,12*k+36,s),'The tile side must divide 12 and 16. Factors of 12: 1, 2, 3, 4, 6, 12 · of 16: 1, 2, 4, 8, 16. Common: 1, 2, 4. '+t+' ft tiles → <b>'+(12/t)*(16/t)+' tiles</b>.'+(t===4?' The <b>highest</b> common factor, HCF(12, 16) = 4, uses the fewest tiles.':'')];}
  if(m===1){const w=[1,2,3,4,6,12][V.w],F1=fac(84),F2=fac(108);let s='';F1.forEach((f,i)=>s+=chip(70+i*27,26,f,F2.includes(f),25));F2.forEach((f,i)=>s+=chip(70+i*27,60,f,F1.includes(f),25));s+=T(8,26,'84 kg','font-size="11" font-weight="900"')+T(8,60,'108 kg','font-size="11" font-weight="900"');
   return[sv(400,76,s),'Common factors (yellow): 1, 2, 3, 4, 6, 12. Bags of '+w+' kg → '+84/w+' + '+108/w+' = <b>'+(84/w+108/w)+' bags</b>.'+(w===12?' The HCF, 12 kg, gives the fewest bags.':' Try a bigger common factor.')];}
  if(m===2||m===3){const n=[90,105,30,1200,225,840,360,96,121][V.n],f=PF(n);
   if(m===2){let s='',r=n;f.forEach((p,i)=>{s+=T(40,22+i*22,p,'text-anchor="end" font-size="14" font-weight="900" fill="#b45309"')+'<line x1="46" y1="'+(8+i*22)+'" x2="46" y2="'+(28+i*22)+'" stroke="#14313a"/><line x1="46" y1="'+(28+i*22)+'" x2="110" y2="'+(28+i*22)+'" stroke="#14313a"/>'+T(54,22+i*22,r,'font-size="14" font-weight="800"');r/=p;});s+=T(54,22+f.length*22,'1','font-size="14" font-weight="800"');
    return[sv(400,Math.max(60,30+f.length*22),s+T(150,40,n+' = '+f.join(' × '),'font-size="16" font-weight="900" fill="#0f6e78"')),'Division method: keep dividing by a prime until you reach 1. The primes on the left give the prime factorisation <b>'+n+' = '+f.join(' × ')+'</b> = '+pw(cnt(n))+'. The prime factors are always the same, only the order may change.'+(n===96||n===121?' (96 has 6 prime factors, 121 only 2: bigger numbers need not have longer factorisations — a counterexample to Asrita’s conjecture.)':'')];}
   const F=fac(n);let s='';F.forEach((x,i)=>s+=chip(10+(i%11)*35,24+Math.floor(i/11)*26,x,0,32));
   return[sv(400,30+Math.ceil(F.length/11)*26,s),n+' = '+f.join(' × ')+'. Every factor is a <b>subpart</b> of this product (plus 1): <b>'+F.length+' factors</b>. E.g. '+(n===840?'2 × 2 × 7 = 28 is a factor, since 840 = 28 × 30.':n===225?'3 × 5 = 15, 3 × 3 × 5 = 45, 3 × 5 × 5 = 75.':'pick some primes from the list and multiply.')];}
  const[a,b]=PR[V.p],A=cnt(a),B=cnt(b),P=[...new Set([...Object.keys(A),...Object.keys(B)])].map(Number).sort((x,y)=>x-y),H={},L={};P.forEach(p=>{H[p]=Math.min(A[p]||0,B[p]||0);L[p]=Math.max(A[p]||0,B[p]||0);});const h=gcd(a,b),l=a*b/h;
  if(m===5){const A2=V.a,B2=V.b,L2=A2*B2/gcd(A2,B2);let s='';for(let i=1;i<=12;i++){s+=chip(40+(i-1)*30,26,A2*i,(A2*i)%B2===0,28)+chip(40+(i-1)*30,58,B2*i,(B2*i)%A2===0,28);}s+=T(4,26,'×'+A2,'font-size="11" font-weight="900"')+T(4,58,'×'+B2,'font-size="11" font-weight="900"');
   return[sv(400,72,s),'Multiples of '+A2+' and '+B2+'. Common multiples are yellow. The <b>lowest</b> is <b>LCM = '+L2+'</b>. (Toran: strips 6 cm and 8 cm → 24 cm. Puthareku: every 7 days and every 10 days → 70 days.) There is no largest common multiple.'];}
  let s='';const row=(y,n,o,mk)=>{let x=70;s+=T(8,y,n+' =','font-size="13" font-weight="900"');P.forEach(p=>{for(let i=0;i<(o[p]||0);i++){s+=chip(x,y,p,i<mk[p],26);x+=29;}});};
  const MK=m===4?H:Object.fromEntries(P.map(p=>[p,(A[p]||0)>=(B[p]||0)?A[p]:0]));const MK2=m===4?H:Object.fromEntries(P.map(p=>[p,(A[p]||0)>=(B[p]||0)?0:B[p]]));
  row(26,a,A,m===7?{}:MK);row(58,b,B,m===7?{}:MK2);
  if(m===4)return[sv(400,70,s),'Common primes, each taken the <b>minimum</b> number of times (yellow): HCF = '+pw(H)+' = <b>'+h+'</b>.'+(h===1?' No common subpart: only 1 is common.':'')];
  if(m===6)return[sv(400,70,s),'Every prime, taken the <b>maximum</b> number of times it appears in either (yellow): LCM = '+pw(L)+' = <b>'+l+'</b>.'];
  return[sv(400,70,s),'HCF = '+pw(H)+' = '+h+', LCM = '+pw(L)+' = '+l+'. HCF × LCM = '+h+' × '+l+' = <b>'+h*l+'</b> = '+a+' × '+b+'. The common primes go into both, the others into the LCM only — so together they use every prime factor of the product exactly once.'];}};})();

// --- Class 7 Sem 2 · Ch 12 · Another Peek Beyond the Point (decimal × and ÷, follows the textbook) ---
SIMS.decmd=(()=>{const fd=x=>String(+(+x).toFixed(9)),dp=s=>(String(s).split('.')[1]||'').length,
 PL=['Ten thousands','Thousands','Hundreds','Tens','Ones','Tenths','Hundredths','Thousandths','Ten-thousandths','Lakh-ths'],
 box=(x,y,t,c)=>'<rect x="'+x+'" y="'+(y-18)+'" width="26" height="26" rx="4" fill="'+(c||'#f1f5f9')+'" stroke="#94a3b8"/>'+T(x+13,y,t,'text-anchor="middle" font-size="15" font-weight="900"');
 const LD=(D,d)=>{const k=dp(D),N=Math.round(+D*10**k),ds=String(N).padStart(k+1,'0'),out=[];let r=0,q='',started=false,i=0;const nInt=ds.length-k;
  for(;i<ds.length+6;i++){const dig=i<ds.length?+ds[i]:0;if(i>=ds.length&&r===0)break;const pi=i-nInt;const name=PL[4+pi+1]||'';const cur=r*10+dig;const qq=Math.floor(cur/d);r=cur%d;
   if(i===nInt&&!q.includes('.'))q+=(q===''?'0':'')+'.';if(qq||started||i>=nInt-1){q+=qq;started=true;}
   out.push((i<ds.length?'':'(regroup) ')+cur+' '+name+' ÷ '+d+' → '+qq+' '+name+(r?', '+r+' left':''));}
  if(q.startsWith('.'))q='0'+q;return[out,q,r];};
 return{c:[{id:'m',l:'Explore (as in the textbook)',opts:['12.1 Recap: ÷ 10, 100, 1000','12.2 Multiply decimals','Product bigger or smaller?','× and ÷ by 10, 100, 1000','12.3 Long division (place value)','Decimal divisor','Does this ever end?','Quotient vs dividend'],v:0},
  {id:'f',l:'Fraction',opts:['254/1000','847/10000','173/100','23/1000','123/10','24/100','12/1000'],v:0,show:V=>V.m===0},
  {id:'mu',l:'Multiplication',opts:['9.5 × 5 (pens)','12.5 × 7.5 (car)','0.827 × 2','5.7 × 13.3 (area)','5.96 × 24.8','5.8 × 1.24','0.432 × 0.23'],v:0,show:V=>V.m===1},
  {id:'k',l:'Multiply 8 by',min:1,max:30,v:3,show:V=>V.m===2,fmt:v=>(v/10)},
  {id:'n',l:'Number',opts:['5.7','23.02','0.92','0.306','18.7','2.146'],v:0,show:V=>V.m===3},{id:'op',l:'Operation',opts:['× 10','× 100','× 1000','÷ 10','÷ 100','÷ 1000'],v:0,show:V=>V.m===3},
  {id:'dv',l:'Division',opts:['1324 ÷ 4','1325 ÷ 4','237 ÷ 8','9.5 ÷ 4 (sugar)','0.06 ÷ 5','29 ÷ 4 (ribbon)','3.9 ÷ 10'],v:1,show:V=>V.m===4},
  {id:'dd',l:'Division',opts:['126 ÷ 2.5 (Ravi)','4.68 ÷ 1.3','4.68 ÷ 0.13','24.86 ÷ 1.2','128 ÷ 0.4'],v:0,show:V=>V.m===5},
  {id:'ne',l:'Division',opts:['10 ÷ 3','1 ÷ 7','10 ÷ 9','100 ÷ 11','1 ÷ 17'],v:1,show:V=>V.m===6},
  {id:'q',l:'Divide 128 by',min:1,max:40,v:4,show:V=>V.m===7}],
 d:V=>{const m=V.m;
  if(m===0){const[a,b]=['254/1000','847/10000','173/100','23/1000','123/10','24/100','12/1000'][V.f].split('/').map(Number),z=String(b).length-1,v=fd(a/b);let s='';const ds=String(a);
   [...ds].forEach((c,i)=>s+=box(30+i*30,40,c,'#fde68a'));s+=T(30+ds.length*30+10,40,'.','font-size="24" font-weight="900"');
   const vs=v.includes('.')?v:v+'.';[...vs].forEach((c,i)=>s+=c==='.'?T(200+i*30+13,90,'.','text-anchor="middle" font-size="24" font-weight="900" fill="#dc2626"'):box(200+i*30,90,c,'#bbf7d0'));
   return[sv(400,104,s),a+' ÷ '+b+': write '+a+'. and move the point <b>'+z+' place'+(z>1?'s':'')+' left</b> (one for each zero in '+b+'), adding zeros in front if needed → <b>'+v+'</b>.'];}
  if(m===1){const[x,y]=['9.5 × 5','12.5 × 7.5','0.827 × 2','5.7 × 13.3','5.96 × 24.8','5.8 × 1.24','0.432 × 0.23'][V.mu].split(' × '),ix=x.replace('.',''),iy=y.replace('.',''),P=(+ix)*(+iy),k=dp(x)+dp(y),v=fd(+x*+y);
   return[sv(400,96,T(200,30,(+ix)+' × '+(+iy)+' = '+P,'text-anchor="middle" font-size="20" font-weight="900"')+T(200,60,dp(x)+' + '+dp(y)+' = '+k+' decimal place'+(k>1?'s':''),'text-anchor="middle" font-size="14" font-weight="800" fill="#b45309"')+T(200,88,x+' × '+y+' = '+v,'text-anchor="middle" font-size="20" font-weight="900" fill="#0f6e78"')),
    'Remove the points and multiply: '+P+'. As fractions the denominators are 10s, so count the decimal places: '+dp(x)+' + '+dp(y)+' = '+k+'. Product <b>'+v+'</b>.'+(V.mu===0?' Eswari pays ₹47.50 for 5 pens.':V.mu===1?' The car goes 93.75 km.':V.mu===3?' Area 75.81 sq cm.':'')];}
  if(m===2){const k=V.k/10,p=8*k,Y=v=>150-120*v/24;return[sv(400,170,'<rect x="80" y="'+Y(8)+'" width="80" height="'+(150-Y(8))+'" rx="6" fill="#93c5fd"/>'+T(120,Y(8)-6,'8','text-anchor="middle" font-size="16" font-weight="900"')+'<rect x="240" y="'+Y(p)+'" width="80" height="'+(150-Y(p))+'" rx="6" fill="'+(k<1?'#fca5a5':k===1?'#d1d5db':'#86efac')+'"/>'+T(280,Y(p)-6,fd(p),'text-anchor="middle" font-size="16" font-weight="900"')+T(280,166,fd(k)+' × 8','text-anchor="middle" font-size="13"')),
    k<1?fd(k)+' is between 0 and 1, so the product is <b>less</b> than 8 (like 0.25 × 8 = 2).':k===1?'× 1 leaves 8 unchanged.':fd(k)+' is greater than 1, so the product is <b>greater</b> than 8 (like 2.25 × 8 = 18).'];}
  if(m===3){const n=['5.7','23.02','0.92','0.306','18.7','2.146'][V.n],o=V.op,z=o%3+1,mul=o<3,v=fd(mul?+n*10**z:+n/10**z);let s='';
   const show=(str,y,c)=>{[...str].forEach((ch,i)=>s+=ch==='.'?T(60+i*30+13,y,'.','text-anchor="middle" font-size="24" font-weight="900" fill="#dc2626"'):box(60+i*30,y,ch,c));};show(n,36,'#fde68a');show(v,86,'#bbf7d0');
   return[sv(400,100,s),n+' '+['× 10','× 100','× 1000','÷ 10','÷ 100','÷ 1000'][o]+': move the decimal point <b>'+z+' place'+(z>1?'s':'')+' to the '+(mul?'right':'left')+'</b> → <b>'+v+'</b>.'];}
  if(m===4||m===5){let D,d,pre='';if(m===4){[D,d]=['1324 ÷ 4','1325 ÷ 4','237 ÷ 8','9.5 ÷ 4','0.06 ÷ 5','29 ÷ 4','3.9 ÷ 10'][V.dv].split(' ÷ ');}
   else{const[a,b]=['126 ÷ 2.5','4.68 ÷ 1.3','4.68 ÷ 0.13','24.86 ÷ 1.2','128 ÷ 0.4'][V.dd].split(' ÷ '),z=dp(b);D=fd(+a*10**z);d=fd(+b*10**z);pre=a+' ÷ '+b+' = ('+a+' × '+10**z+') ÷ ('+b+' × '+10**z+') = <b>'+D+' ÷ '+d+'</b>. ';}
   const[st,q,r]=LD(D,+d);let s='';st.slice(0,9).forEach((t,i)=>s+=T(10,18+i*18,t,'font-size="12" font-weight="700" fill="'+(t.includes('Tenth')||t.includes('dth')?'#b45309':'#14313a')+'"'));
   return[sv(400,24+Math.min(9,st.length)*18,s),pre+'Divide place by place, regrouping what is left into the next smaller unit. When Ones are regrouped into Tenths, put the <b>decimal point</b> in the quotient. '+D+' ÷ '+d+' = <b>'+q+(r?'…':'')+'</b>'+(m===5&&V.dd===0?' Ravi’s average speed: 50.4 km per hour.':'')];}
  if(m===6){const[a,b]=['10 ÷ 3','1 ÷ 7','10 ÷ 9','100 ÷ 11','1 ÷ 17'][V.ne].split(' ÷ ').map(Number);let r=a%b,q=Math.floor(a/b)+'.',rs=[r];for(let i=0;i<18;i++){r*=10;q+=Math.floor(r/b);r%=b;rs.push(r);}
   const P=V.ne===1?[1,2,3,4,5,6].map(k=>k+' × 142857 = '+k*142857).join(' · '):'';
   return[sv(400,70,T(200,28,a+' ÷ '+b+' = '+q+'…','text-anchor="middle" font-size="18" font-weight="900" fill="#0f6e78"')+T(200,56,'Remainders: '+rs.slice(0,12).join(' → ')+' …','text-anchor="middle" font-size="12" font-weight="700"')),
    'The remainders repeat in a cycle, so the quotient digits repeat too and the division <b>never ends</b>.'+(P?' Magic number: '+P+' — the same digits cycled! 7 × 142857 = 999999.':'')+(V.ne===4?' Its repeating block gives another cyclic number (Artin’s conjecture, 1927: are there infinitely many?).':'')];}
  const dv=V.q/10,Q=128/dv;return[sv(400,60,T(200,38,'128 ÷ '+fd(dv)+' = '+fd(+Q.toFixed(4)),'text-anchor="middle" font-size="22" font-weight="900" fill="'+(dv<1?'#16a34a':'#14313a')+'"')),
   dv<1?'The divisor '+fd(dv)+' is between 0 and 1, so the quotient is <b>greater</b> than the dividend (128 ÷ 0.4 = 320).':dv===1?'Dividing by 1 changes nothing.':'The divisor is greater than 1, so the quotient is <b>less</b> than the dividend (128 ÷ 4 = 32).'];}};})();

// --- Class 7 Sem 2 · Ch 13 · Connecting the Dots (statistics, follows the textbook) ---
SIMS.dots=(()=>{const r2=v=>Math.round(v*100)/100,mean=a=>a.reduce((s,x)=>s+x,0)/a.length,med=a=>{const s=a.slice().sort((x,y)=>x-y),n=s.length;return n%2?s[(n-1)/2]:(s[n/2-1]+s[n/2])/2;};
 const KU=[25,24,26,28,30,35,39,43,49,56,59,44],TI=[19,17,23,30,38,35,42,39,53,60,52,42],MO=['J','F','M','A','M','J','J','A','S','O','N','D'];
 const DP=(data,lo,hi,y0,col,lbl,W)=>{W=W||400;const X=v=>30+(W-50)*(v-lo)/(hi-lo),cnt={};let s='<line x1="24" y1="'+y0+'" x2="'+(W-14)+'" y2="'+y0+'" stroke="#14313a" stroke-width="1.5"/>';
  const st=(hi-lo)/10;for(let v=lo;v<=hi+1e-9;v+=st)s+='<line x1="'+X(v)+'" y1="'+(y0-3)+'" x2="'+X(v)+'" y2="'+(y0+3)+'" stroke="#14313a"/>'+T(X(v),y0+14,r2(v),'text-anchor="middle" font-size="9"');
  data.forEach(v=>{cnt[v]=(cnt[v]||0)+1;s+='<circle cx="'+X(v)+'" cy="'+(y0-6-(cnt[v]-1)*9)+'" r="4" fill="'+col+'"/>';});
  const M=mean(data),D=med(data);s+='<line x1="'+X(M)+'" y1="'+(y0-46)+'" x2="'+X(M)+'" y2="'+y0+'" stroke="#dc2626" stroke-width="2"/><line x1="'+X(D)+'" y1="'+(y0-46)+'" x2="'+X(D)+'" y2="'+y0+'" stroke="#2563eb" stroke-width="2" stroke-dasharray="4 3"/>'+T(28,y0-34,lbl,'font-size="11" font-weight="900" fill="'+col+'"');return[s,M,D];};
 const BARS=(A,B,lab,max,cA,cB,H)=>{H=H||170;const n=A.length,w=340/n;let s='<line x1="40" y1="'+(H-20)+'" x2="390" y2="'+(H-20)+'" stroke="#14313a"/>';
  for(let t=0;t<=max;t+=max/5)s+='<line x1="36" y1="'+(H-20-(H-40)*t/max)+'" x2="390" y2="'+(H-20-(H-40)*t/max)+'" stroke="#e2e8f0"/>'+T(32,H-16-(H-40)*t/max,r2(t),'text-anchor="end" font-size="9"');
  A.forEach((v,i)=>{const x=44+i*w,h1=(H-40)*v/max,h2=(H-40)*B[i]/max;s+='<rect x="'+x+'" y="'+(H-20-h1)+'" width="'+(w/2-2)+'" height="'+h1+'" fill="'+cA+'"/><rect x="'+(x+w/2-2)+'" y="'+(H-20-h2)+'" width="'+(w/2-2)+'" height="'+h2+'" fill="'+cB+'"/>'+T(x+w/2-2,H-6,lab[i],'text-anchor="middle" font-size="10" font-weight="700"');});return s;};
 const SETS=[['Joseph’s bat bounces',[6,2,9,5,4,6,3,5],0,10],['Newspaper pages (Mon–Sun)',[16,18,20,22,26,16,10],0,30],['Nikhil’s 100 m times (s)',[17,18,17,16,19,17,18],10,20],['Sunil’s 100 m times (s)',[20,18,18,17,16,16,17],10,20],['GK quiz group 1',[85,76,90,85,39,48,56,95,81,75],30,100],['GK quiz group 2',[68,59,73,86,47,79,90,93,86],30,100],['Sudoku times week 1 (s)',[410,400,370,340,360,400,320,330,310],200,420],['Sudoku times week 2 (s)',[320,290,380,280,270,230,220,240],200,420]];
 return{c:[{id:'m',l:'Explore (as in the textbook)',opts:['13.1 Who batted better?','Average as fair share','Dot plot: onion prices','Outliers & median','Mean & median of data','13.2 Clustered column graph','Daylight in two cities','Zero vs no value'],v:0},
  {id:'g',l:'Group',opts:['Tanmayi’s group: 3, 8, 10, 5, 4','Danish’s group: 5, 4, 6, 3, 4, 8','Adhya’s hibiscus: 2, 7, 9, 4, 3'],v:0,show:V=>V.m===1},
  {id:'fam',l:'Family',opts:['Karthik’s family','Keerthi’s family','Keerthi’s without 118 (outlier)'],v:1,show:V=>V.m===3},
  {id:'ds',l:'Data',opts:SETS.map(x=>x[0]),v:0,show:V=>V.m===4},
  {id:'z',l:'Match 3 score',opts:['0 runs (played)','Did not play'],v:0,show:V=>V.m===7}],
 d:V=>{const m=V.m;
  if(m===0){const S=[23,7,10,52,18],Y=[26,53,2,15];return[sv(400,120,BARS([23,7,10,52,18],[26,53,2,0,15],['M1','M2','M3','M4','M5'],60,'#2563eb','#ea580c',120)),
   'Second series: Shubman 23, 07, 10, 52, 18 (total '+S.reduce((a,b)=>a+b)+' in 5 matches); Yashasvi 26, 53, 02, –, 15 (total 96 in 4 matches — he did not play Match 4). Totals mislead when the counts differ. <b>Average</b>: Shubman 110 ÷ 5 = <b>22</b>, Yashasvi 96 ÷ 4 = <b>24</b>. Yashasvi’s average is higher.'];}
  if(m===1){const D=[[3,8,10,5,4],[5,4,6,3,4,8],[2,7,9,4,3]][V.g],M=mean(D),Y=v=>140-11*v;let s='';D.forEach((v,i)=>{s+='<rect x="'+(30+i*55)+'" y="'+Y(v)+'" width="40" height="'+(140-Y(v))+'" rx="4" fill="#86efac" stroke="#16a34a"/>'+T(50+i*55,Y(v)-4,v,'text-anchor="middle" font-size="12" font-weight="900"');});
   s+='<line x1="20" y1="'+Y(M)+'" x2="'+(40+D.length*55)+'" y2="'+Y(M)+'" stroke="#dc2626" stroke-width="3" stroke-dasharray="6 4"/>'+T(48+D.length*55,Y(M)+4,'mean '+r2(M),'font-size="13" font-weight="900" fill="#dc2626"');
   return[sv(400,150,s),'Total '+D.join(' + ')+' = '+D.reduce((a,b)=>a+b)+'. Shared equally among '+D.length+': each gets <b>'+r2(M)+'</b>. The mean levels the highs and lows — the fair share. (Tanmayi’s group gets 6 each, Danish’s 5: one more guava each.)'];}
  if(m===2){const[a,M1,D1]=DP(KU,10,60,70,'#16a34a','Kuppam'),[b,M2,D2]=DP(TI,10,60,150,'#7c3aed','Tirupati');
   return[sv(400,170,a+b),'Each dot is one month’s price (₹/kg). Red line = mean, blue dashes = median. Kuppam: mean ₹'+r2(M1)+', range 59 − 24 = 35. Tirupati: mean ₹'+r2(M2)+', range 60 − 17 = 43 — more spread out. The dot plot sorts the data but loses the month order.'];}
  if(m===3){const F=[[169,173,155,165,160,164],[170,173,165,118,175],[170,173,165,175]][V.fam],[s,M,D]=DP(F,115,175,80,V.fam?'#ea580c':'#2563eb',['Karthik','Keerthi','Keerthi'][V.fam]);
   return[sv(400,100,s),'Mean (red) = <b>'+r2(M)+' cm</b>, median (blue) = <b>'+r2(D)+' cm</b>. '+(V.fam===1?'The outlier 118 cm (a young child) pulls the mean down below 4 of the 5 heights; the median 170 represents the family better. Mean < median when the outlier is low.':V.fam===2?'Without the outlier, mean and median are close.':'No outlier: mean and median are close (164.3 and 164.5; even count → average of the two middle values).')];}
  if(m===4){const[n,D,lo,hi]=SETS[V.ds],[s,M,Md]=DP(D,lo,hi,80,'#0f6e78',''),so=D.slice().sort((x,y)=>x-y);
   return[sv(400,100,s),n+'. Sorted: '+so.join(', ')+'. Mean = '+D.reduce((a,b)=>a+b)+' ÷ '+D.length+' = <b>'+r2(M)+'</b>. Median = <b>'+r2(Md)+'</b>'+(D.length%2?' (middle value).':' (average of the two middle values).')+' Min '+so[0]+', max '+so[so.length-1]+', range '+(so[so.length-1]-so[0])+'.'];}
  if(m===5)return[sv(400,190,BARS(KU,TI,MO,60,'#16a34a','#7c3aed',190)+'<rect x="300" y="4" width="10" height="10" fill="#16a34a"/>'+T(314,13,'Kuppam','font-size="10"')+'<rect x="348" y="4" width="10" height="10" fill="#7c3aed"/>'+T(362,13,'Tirupati','font-size="10"')),'A <b>clustered (double) column graph</b>: the two towns’ bars stand side by side for each month, so month-wise comparison is easy. Scale: 1 gridline = ₹12. Tirupati is costlier in Apr, May, Jul, Sep, Oct; Kuppam in Jan, Feb, Mar, Aug, Nov, Dec; equal in June.'];
  if(m===6){const C1=[210,257,372,441,536,564,555,465,394,310,222,186],C2=[459,384,381,327,304,276,295,318,369,409,435,468],DY=[31,28,31,30,31,30,31,31,30,31,30,31],A=C1.map((v,i)=>r2(v/DY[i])),B=C2.map((v,i)=>r2(v/DY[i]));
   return[sv(400,190,BARS(A,B,MO,20,'#f59e0b','#0ea5e9',190)),'Monthly daylight hours ÷ days in the month = average daylight per day. City 1 (orange) peaks in June (~'+A[5]+' h), City 2 (blue) is lowest in June (~'+B[5]+' h). City 1 is <b>Helsinki</b> (Northern Hemisphere), City 2 is <b>Wellington</b> (Southern) — summer in one is winter in the other.'];}
  const P=V.z?[57,13,84,51,27]:[57,13,0,84,51,27],M=mean(P);return[sv(400,120,BARS([57,13,V.z?0:0,84,0,51,27],[0,0,0,0,0,0,0],['M1','M2','M3','M4','M5','M6','M7'],90,'#2563eb','#fff',120)),
   'Scores 57, 13, '+(V.z?'–':'0')+', 84, –, 51, 27. '+(V.z?'Match 3 not played either: divide by 5 → ':'A score of 0 is a value (he played); “–” means he did not play Match 5. So divide by 6 → ')+'mean = '+P.reduce((a,b)=>a+b)+' ÷ '+P.length+' = <b>'+r2(M)+'</b>.'];}};})();

// --- Class 7 Sem 2 · Ch 14 · Constructions and Tilings (ruler-and-compass, follows the textbook) ---
SIMS.ctil=(()=>{const R=d=>d*Math.PI/180,f=v=>Math.round(v*10)/10,
 L=(a,b,c,w,d)=>'<line x1="'+f(a[0])+'" y1="'+f(a[1])+'" x2="'+f(b[0])+'" y2="'+f(b[1])+'" stroke="'+(c||'#14313a')+'" stroke-width="'+(w||2)+'"'+(d?' stroke-dasharray="6 4"':'')+'/>',
 P=(p,n,c)=>'<circle cx="'+f(p[0])+'" cy="'+f(p[1])+'" r="4" fill="'+(c||'#14313a')+'"/>'+(n?T(p[0]+6,p[1]-6,n,'font-size="13" font-weight="900" fill="'+(c||'#14313a')+'"'):''),
 A=(c,r,a0,a1,col,w)=>{const p0=[c[0]+r*Math.cos(R(a0)),c[1]-r*Math.sin(R(a0))],p1=[c[0]+r*Math.cos(R(a1)),c[1]-r*Math.sin(R(a1))];return'<path d="M'+f(p0[0])+' '+f(p0[1])+' A'+f(r)+' '+f(r)+' 0 '+(Math.abs(a1-a0)>180?1:0)+' 0 '+f(p1[0])+' '+f(p1[1])+'" fill="none" stroke="'+(col||'#a855f7')+'" stroke-width="'+(w||2)+'"/>';},
 at=(c,r,a)=>[c[0]+r*Math.cos(R(a)),c[1]-r*Math.sin(R(a))],ang=(p,q)=>Math.atan2(-(q[1]-p[1]),q[0]-p[0])*180/Math.PI,
 STEP={id:'s',l:'Step',min:1,max:4,v:4};
 return{c:[{id:'m',l:'Explore (as in the textbook)',opts:['14.1 Eyes & perpendicular bisector','90° at a point','Angle bisector (45°)','Copy an angle','Parallel line','60° angle & regular hexagon','Angles around a point','14.2 Tiling'],v:0},
  {...STEP,max:4,show:V=>V.m<=5&&V.m!==1&&V.m!==4},{id:'s4',l:'Step',min:1,max:3,v:3,show:V=>V.m===4},{id:'s1',l:'Step',min:1,max:3,v:3,show:V=>V.m===1},
  {id:'r',l:'Arc radius',min:60,max:130,v:95,show:V=>V.m===0},
  {id:'a',l:'Angle (°)',min:30,max:150,s:5,v:90,show:V=>V.m===2||V.m===3},
  {id:'g',l:'Try to fit this angle in the gap (°)',min:30,max:90,s:5,v:70,show:V=>V.m===6},
  {id:'t',l:'Tile',opts:['Equilateral triangles','Squares','Regular hexagons','Regular pentagons'],v:2,show:V=>V.m===7}],
 d:V=>{const m=V.m,s=V.s;
  if(m===0){const X=[110,120],Y=[290,120],r=V.r,h=Math.sqrt(Math.max(0,r*r-90*90)),Ap=[200,120-h],Bp=[200,120+h];let o=L(X,Y,'#94a3b8')+P(X,'X')+P(Y,'Y');
   if(r<=90)return[sv(400,240,o),'The radius must be <b>more than half of XY</b>, or the arcs from X and Y do not meet.'];
   const a1=ang(X,Ap),a2=ang(Y,Ap);if(s>=1)o+=A(X,r,a1-12,a1+12)+A(Y,r,a2-12,a2+12);if(s>=2)o+=A(X,r,-a1-12,-a1+12)+A(Y,r,-a2-12,-a2+12)+P(Ap,'A','#7c3aed')+P(Bp,'B','#7c3aed');
   if(s>=3)o+=L([200,Ap[1]-20],[200,Bp[1]+20],'#dc2626',2.5)+'<rect x="200" y="108" width="12" height="12" fill="none" stroke="#dc2626"/>'+P([200,120],'O','#dc2626');
   if(s>=4){const rr=Math.hypot(90,h);o+=A(Ap,rr,ang(Ap,X),ang(Ap,Y),'#0f6e78',3)+A(Bp,rr,ang(Bp,Y),ang(Bp,X),'#0f6e78',3)+'<circle cx="200" cy="120" r="18" fill="#1e3a8a"/>';}
   return[sv(400,240,o),['Step 1: with any radius more than half XY, draw arcs from X and Y above XY; they meet at A.','Step 2: the same radius below gives B. AX = AY = BX = BY.','Step 3: AB is the <b>perpendicular bisector</b> of XY: it passes through the midpoint O at 90° (△ABX ≅ △ABY by SSS, then △AOX ≅ △AOY by SAS).','Step 4: arcs from A and from B through X and Y make a symmetric <b>eye</b>. Any point equally far from X and Y lies on AB — change the radius for other eye shapes.'][s-1]];}
  if(m===1){const O=[200,160],X=[130,160],Y=[270,160],s1=V.s1,h=Math.sqrt(100*100-70*70),Ap=[200,160-h*1.6];let o=L([40,160],[360,160])+P(O,'O');
   if(s1>=1)o+=A(O,70,-15,15,'#a855f7')+A(O,70,165,195,'#a855f7')+P(X,'X')+P(Y,'Y');const r=110,hh=Math.sqrt(r*r-70*70),Aq=[200,160-hh];
   if(s1>=2)o+=A(X,r,ang(X,Aq)-12,ang(X,Aq)+12)+A(Y,r,ang(Y,Aq)-12,ang(Y,Aq)+12)+P(Aq,'A','#7c3aed');
   if(s1>=3)o+=L(O,[200,Aq[1]-15],'#dc2626',2.5)+'<rect x="200" y="148" width="12" height="12" fill="none" stroke="#dc2626"/>';
   return[sv(400,180,o),['Step 1: with centre O, cut the line at X and Y so that O is the midpoint of XY.','Step 2: with a bigger radius, draw arcs from X and Y meeting at A.','Step 3: OA is the perpendicular bisector of XY, so <b>∠AOY = 90°</b>. Only one pair of arcs is needed because O is already on the bisector.'][s1-1]];}
  if(m===2){const O=[60,200],a=V.a,rA=170,X=at(O,rA,a),Y=[O[0]+rA,200],r1=100,Ap=at(O,r1,0),Bp=at(O,r1,a),C=at(O,r1*Math.cos(R(a/2))*1.85,a/2);let o=L(O,X)+L(O,Y)+P(O,'O')+T(X[0]+6,X[1],'X','font-size="13" font-weight="900"')+T(Y[0]-4,Y[1]+16,'Y','font-size="13" font-weight="900"');
   if(s>=1)o+=A(O,r1,-5,a+5,'#a855f7')+P(Ap,'A','#7c3aed')+P(Bp,'B','#7c3aed');const rc=Math.hypot(C[0]-Ap[0],C[1]-Ap[1]);
   if(s>=2)o+=A(Ap,rc,ang(Ap,C)-12,ang(Ap,C)+12)+A(Bp,rc,ang(Bp,C)-12,ang(Bp,C)+12);if(s>=3)o+=P(C,'C','#dc2626');if(s>=4)o+=L(O,at(O,210,a/2),'#dc2626',2.5)+T(O[0]+48*Math.cos(R(a/4)),O[1]-48*Math.sin(R(a/4)),f(a/2)+'°','font-size="12" font-weight="800" fill="#dc2626"')+T(O[0]+48*Math.cos(R(3*a/4)),O[1]-48*Math.sin(R(3*a/4)),f(a/2)+'°','font-size="12" font-weight="800" fill="#dc2626"');
   return[sv(400,220,o),['Step 1: an arc from O cuts the arms at A and B, so OA = OB.','Step 2: with one radius, draw arcs from A and B.','Step 3: they meet at C, so AC = BC.','Step 4: OC <b>bisects ∠XOY</b>: △OAC ≅ △OBC by SSS, so each half is '+f(a/2)+'°.'+(a===90?' Bisecting 90° gives <b>45°</b> — for the 8-petalled design (360° ÷ 8 = 45°).':'')][s-1]];}
  if(m===3){const a=V.a,A0=[40,190],X0=[220,190],r=90,B=at(A0,r,a),C=[A0[0]+r,190],Bx=at(X0,r,a),Z=[X0[0]+r,190];let o=L(A0,at(A0,150,a))+L(A0,[180,190])+P(A0,'A')+L(X0,[390,190])+P(X0,'X');
   if(s>=1)o+=A(A0,r,-5,a+5,'#a855f7')+P(B,'B','#7c3aed')+P(C,'C','#7c3aed');if(s>=2)o+=A(X0,r,-5,a+15,'#a855f7')+P(Z,'Z','#7c3aed');
   const bc=Math.hypot(B[0]-C[0],B[1]-C[1]);if(s>=3)o+=L(B,C,'#16a34a',1.5,1)+A(Z,bc,ang(Z,Bx)-15,ang(Z,Bx)+15,'#16a34a')+P(Bx,'Y','#16a34a');if(s>=4)o+=L(X0,at(X0,150,a),'#dc2626',2.5);
   return[sv(400,210,o),['Step 1: an arc from A cuts the arms at B and C (△ABC is isosceles).','Step 2: an arc of the same radius from X cuts the new line at Z.','Step 3: take the length BC on the compass and cut it from Z: YZ = BC.','Step 4: join XY. △ABC ≅ △XYZ by SSS, so <b>∠X = ∠A = '+a+'°</b> — an exact copy without a protractor.'][s-1]];}
  if(m===4){const Ap=[150,190],a=60,Bp=at(Ap,110,a),r=55;let o=L([30,190],[380,190])+T(370,182,'m','font-size="14" font-weight="900"')+L(at(Ap,-60,a),at(Ap,180,a))+T(at(Ap,175,a)[0]+6,at(Ap,175,a)[1],'l','font-size="14" font-weight="900"')+P(Ap,'A')+P(Bp,'B');
   const C=[Ap[0]+r,190],D=at(Ap,r,a),F=at(Bp,r,a),E=[Bp[0]+r,Bp[1]];
   const s4=V.s4;if(s4>=1)o+=A(Ap,r,-5,a+10,'#a855f7')+A(Bp,r,-5,a+10,'#a855f7')+P(C,'C','#7c3aed')+P(D,'D','#7c3aed')+P(F,'F','#7c3aed');
   if(s4>=2)o+=L(C,D,'#16a34a',1.5,1)+A(F,Math.hypot(C[0]-D[0],C[1]-D[1]),ang(F,E)-15,ang(F,E)+15,'#16a34a')+P(E,'E','#16a34a');
   if(s4>=3)o+=L([Bp[0]-130,Bp[1]],[Bp[0]+230,Bp[1]],'#dc2626',2.5)+T(Bp[0]+215,Bp[1]-8,'n','font-size="14" font-weight="900" fill="#dc2626"');
   return[sv(400,210,o),['Draw a transversal l through A on m, and choose B on l. Arcs of equal radius from A and B.','Transfer the length CD to the arc from F (copying the angle).','Draw line n through B and E. Equal corresponding angles, so <b>m ∥ n</b> — a parallel line with only a ruler and compass.'][s4-1]];}
  if(m===5){const O=[200,120],r=80;let o='';const H=[0,1,2,3,4,5].map(k=>at(O,r,k*60));
   if(s>=1)o+=L(O,H[0])+P(O,'A')+P(H[0],'B')+A(O,r,-10,75,'#a855f7');if(s>=2)o+=A(H[0],r,100,140,'#a855f7')+P(H[1],'C','#7c3aed')+L(O,H[1],'#dc2626',2.5)+T(O[0]+26,O[1]-8,'60°','font-size="12" font-weight="800" fill="#dc2626"');
   if(s>=3)H.forEach((p,i)=>o+=L(O,p,'#cbd5e1',1.5)+L(p,H[(i+1)%6],'#94a3b8',1.5));if(s>=4){o+='<polygon points="'+H.map(p=>f(p[0])+','+f(p[1])).join(' ')+'" fill="#bae6fd88" stroke="#0369a1" stroke-width="3"/>';H.forEach(p=>o+=P(p,'','#0369a1'));}
   return[sv(400,240,o),['Arc with centre A through B.','Same radius from B cuts the arc at C: △ABC is equilateral, so <b>∠CAB = 60°</b>.','Six equilateral triangles fit around a point: 6 × 60° = 360°.','A <b>regular hexagon</b>: equal sides, each angle 60° + 60° = 120°. AOD, BOE, COF are straight lines.'][s-1]];}
  if(m===6){const K=[40,60,50,30,40,90],gap=360-K.reduce((x,y)=>x+y),O=[200,120];let o='',a0=0;const C=['#fca5a5','#fdba74','#fde68a','#86efac','#93c5fd','#c4b5fd'];
   K.forEach((k,i)=>{const p1=at(O,90,a0),p2=at(O,90,a0+k);o+='<path d="M200 120 L'+f(p1[0])+' '+f(p1[1])+' A90 90 0 0 0 '+f(p2[0])+' '+f(p2[1])+'Z" fill="'+C[i]+'" stroke="#fff"/>';const q=at(O,60,a0+k/2);o+=T(q[0],q[1]+4,k+'°','text-anchor="middle" font-size="11" font-weight="800"');a0+=k;});
   const g=V.g,p1=at(O,100,a0),p2=at(O,100,a0+g);o+='<path d="M200 120 L'+f(p1[0])+' '+f(p1[1])+' A100 100 0 0 0 '+f(p2[0])+' '+f(p2[1])+'Z" fill="'+(g===gap?'#22c55e88':'#ef444466')+'" stroke="#14313a" stroke-dasharray="4 3"/>';
   return[sv(400,240,o),'40° + 60° + 50° + 30° + 40° + 90° + gap = 360°, so the <b>gap is '+gap+'°</b>. A '+g+'° angle '+(g===gap?'fits exactly!':g>gap?'overlaps.':'leaves a gap.')+' Angles that add up to 360° cover the region around a point exactly — that is why 6 equilateral triangles (6 × 60°) fit.'];}
  const t=V.t,n=[3,4,6,5][t],ia=180-360/n;let o='';const tile=(cx,cy,r,rot,col)=>{const pts=[];for(let k=0;k<n;k++)pts.push(at([cx,cy],r,rot+k*360/n));return'<polygon points="'+pts.map(p=>f(p[0])+','+f(p[1])).join(' ')+'" fill="'+col+'" stroke="#14313a" stroke-width="1.5"/>';};
  const cols=['#fde68a','#bae6fd','#bbf7d0','#fecaca'];
  if(n===4){for(let i=0;i<8;i++)for(let j=0;j<5;j++)o+='<rect x="'+(20+i*45)+'" y="'+(10+j*45)+'" width="45" height="45" fill="'+cols[(i+j)%2]+'" stroke="#14313a"/>';}
  else if(n===6){const r=26,w=r*Math.sqrt(3);for(let j=0;j<6;j++)for(let i=0;i<9;i++)o+=tile(30+i*w+(j%2)*w/2,20+j*r*1.5,r,30,cols[(i+j)%3]);}
  else if(n===3){const a=50,h=a*Math.sqrt(3)/2;for(let j=0;j<5;j++)for(let i=0;i<16;i++){const x=10+i*a/2,y=12+j*h,up=(i+j)%2===0;o+='<polygon points="'+(up?[x,y+h,x+a/2,y,x+a,y+h]:[x,y,x+a,y,x+a/2,y+h]).map(f).join(',')+'" fill="'+cols[(i+j)%3]+'" stroke="#14313a"/>';}}
  else{o+=tile(130,120,60,90,cols[0])+tile(130+2*60*Math.cos(R(36)),120-0,60,90+36,cols[1])+T(300,60,'gap!','font-size="16" font-weight="900" fill="#dc2626"');}
  return[sv(400,240,o),'Each angle of a regular '+['triangle','square','hexagon','pentagon'][t]+' is '+ia+'°. '+(360%ia===0?'360 ÷ '+ia+' = '+360/ia+' tiles meet at each point — <b>no gaps, no overlaps</b>: a tiling.':'360 ÷ 108 is not a whole number, so regular pentagons <b>cannot</b> tile a floor — gaps appear.')+' (Tangram pieces can also tile shapes like an arrow.)'];}};})();

// --- Class 7 Sem 2 · Ch 15 · Finding the Unknown (equations, follows the textbook) ---
SIMS.unkn=(()=>{const box=(x,y,w,h,c,t,tc)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="6" fill="'+c+'" stroke="#14313a"/>'+(t!==undefined?T(x+w/2,y+h/2+5,t,'text-anchor="middle" font-size="13" font-weight="900" fill="'+(tc||'#14313a')+'"'):'');
 const EQ=[['5x − 4 = 7',['5x − 4 + 4 = 7 + 4','5x = 11','5x ÷ 5 = 11 ÷ 5','x = 11/5','Check: 5 × 11/5 − 4 = 11 − 4 = 7 ✓']],
  ['11y + (−5) = 61',['11y + (−5) − (−5) = 61 − (−5)','11y = 66','y = 66 ÷ 11','y = 6','Check: 66 + (−5) = 61 ✓']],
  ['6y + 7 = 4y + 21',['6y + 7 − 4y = 4y + 21 − 4y','2y + 7 = 21','2y = 21 − 7 = 14','y = 14 ÷ 2 = 7','Check: 49 = 49 ✓']],
  ['2n + 1 = 99 (matchsticks)',['2n + 1 − 1 = 99 − 1','2n = 98','n = 98 ÷ 2','n = 49','Check: 2 × 49 + 1 = 99 ✓']],
  ['28(x + 4) + 300 = 1000',['28(x + 4) = 1000 − 300 = 700','x + 4 = 700 ÷ 28 = 25','x = 25 − 4','x = 21','Check: 28 × 25 + 300 = 1000 ✓']],
  ['4000 + 650m = 5050 + 500m (savings)',['4000 + 150m = 5050 (− 500m both sides)','150m = 5050 − 4000 = 1050','m = 1050 ÷ 150','m = 7 months','Check: 4000 + 4550 = 8550 = 5050 + 3500 ✓']],
  ['300 + 6x = 10x − 100 (Bhaskara’s horses)',['300 + 6x + 100 = 10x','400 + 6x = 10x','400 = 4x','x = 100 — ₹100 per horse','Check: 300 + 600 = 900 = 1000 − 100 ✓']],
  ['u ÷ 15 = 6',['Remove the divisor 15:','u = 6 × 15','u = 90','','Check: 90 ÷ 15 = 6 ✓']]];
 return{c:[{id:'m',l:'Explore (as in the textbook)',opts:['15.1 Hanging mobiles','Balance: sacks & weights','Matchsticks: 2n + 1','Trial and error','15.2 Solve step by step','Uma’s party','Jahnavi & Sunita save','Riyaz’s number trick'],v:0},
  {id:'f',l:'Figure',opts:['Fig 15.6: bread & eggs','Fig 15.7: crosses & buttons','Fig 15.8: fruit'],v:0,show:V=>V.m===0},
  {id:'a',l:'Sacks on left',min:1,max:6,v:4,show:V=>V.m===1},{id:'b',l:'Sacks on right',min:0,max:5,v:2,show:V=>V.m===1},{id:'p',l:'kg on left',min:0,max:20,v:0,show:V=>V.m===1},{id:'x',l:'(Secret) sack weight',min:1,max:12,v:7,show:V=>V.m===1},{id:'st',l:'Step',min:1,max:3,v:1,show:V=>V.m===1},
  {id:'S',l:'Matchsticks used',min:3,max:201,v:99,show:V=>V.m===2},
  {id:'n',l:'Try n =',min:1,max:60,v:30,show:V=>V.m===3},
  {id:'e',l:'Equation',opts:EQ.map(x=>x[0]),v:0,show:V=>V.m===4},{id:'k',l:'Step',min:1,max:5,v:1,show:V=>V.m===4},
  {id:'B',l:'Budget (₹)',min:100,max:1000,s:25,v:500,show:V=>V.m===5},
  {id:'mo',l:'Months',min:0,max:12,v:3,show:V=>V.m===6},
  {id:'F',l:'Akash’s final answer',min:-8,max:60,s:4,v:24,show:V=>V.m===7}],
 d:V=>{const m=V.m;
  if(m===0){const F=[[[['bread','#fcd34d','2'],['bread','#fcd34d','2'],['bread','#fcd34d','2']],[['egg','#fff','e'],['egg','#fff','e']],'bread = 2','2 + 2 + 2 = e + e','2e = 6 → e = 3'],[[['✕','#facc15','4'],['✕','#facc15','4'],['✕','#facc15','4'],['✕','#facc15','4']],[['button','#f87171','y'],['✕','#facc15','4'],['button','#f87171','y']],'✕ = 4','4 + 4 + 4 + 4 = 4 + 2y','2y = 12 → y = 6'],[[['melon','#fb7185','10']],[['banana','#fde047','b'],['orange','#fb923c','4'],['banana','#fde047','b']],'watermelon = 10, orange = 4','10 = b + 4 + b','2b = 6 → b = 3']][V.f];
   const col=(arr,x)=>arr.map((it,i)=>box(x-34,46+i*28,68,24,it[1],it[0]+' '+it[2])).join('');
   return[sv(400,200,'<line x1="200" y1="6" x2="200" y2="26" stroke="#14313a" stroke-width="2"/><line x1="90" y1="26" x2="310" y2="26" stroke="#14313a" stroke-width="4"/><line x1="110" y1="26" x2="110" y2="46" stroke="#14313a"/><line x1="290" y1="26" x2="290" y2="46" stroke="#14313a"/>'+col(F[0],110)+col(F[1],290)+T(200,172,F[3],'text-anchor="middle" font-size="16" font-weight="900" fill="#0f6e78"')+T(200,194,F[4],'text-anchor="middle" font-size="15" font-weight="900" fill="#b45309"')),
    'The mobile hangs level, so both sides weigh the same. '+F[2]+'. Equation: <b>'+F[3]+'</b>, so <b>'+F[4]+'</b>.'];}
  if(m===1){const a=V.a,b=V.b,p=V.p,x=V.x,q=(a-b)*x+p;if(a<=b)return[sv(400,60,T(10,36,'Put more sacks on the left so the right side can balance with kg.','font-size="14" fill="#dc2626" font-weight="800"')),''];
   const st=V.st,sl=st>=2?a-b:a,sr=st>=2?0:b;let o='<line x1="200" y1="40" x2="200" y2="150" stroke="#14313a" stroke-width="5"/><line x1="40" y1="60" x2="360" y2="60" stroke="#14313a" stroke-width="5"/><polygon points="170,170 230,170 200,150" fill="#94a3b8"/>';
   for(let i=0;i<sl;i++)o+=box(30+(i%4)*36,80+Math.floor(i/4)*34,32,30,'#d6b27a',st===3?x:'?');if(p)o+=box(30+(sl%4)*36,80+Math.floor(sl/4)*34,40,30,'#a3e635',p+'kg');
   for(let i=0;i<sr;i++)o+=box(230+(i%4)*36,80+Math.floor(i/4)*34,32,30,'#d6b27a','?');o+=box(230+(sr%4)*36,80+Math.floor(sr/4)*34,48,30,'#f472b6',q+'kg');
   const eq=a+'s'+(p?' + '+p:'')+' = '+(b?b+'s + ':'')+q;
   return[sv(400,180,o),['Balanced: <b>'+eq+'</b> (s = weight of one sack).','Remove '+b+' sack'+(b===1?'':'s')+' from <b>both</b> plates — it stays balanced: <b>'+(a-b)+'s'+(p?' + '+p:'')+' = '+q+'</b>.'+(p?' Remove '+p+' kg from both: '+(a-b)+'s = '+(q-p)+'.':''),'So s = '+(q-p)+' ÷ '+(a-b)+' = <b>'+x+' kg</b>. Check: '+a+' × '+x+(p?' + '+p:'')+' = '+(a*x+p)+' and '+(b?b+' × '+x+' + ':'')+q+' = '+(b*x+q)+' ✓'][st-1]];}
  if(m===2){const S=V.S,n=(S-1)/2;let o='';const k=Math.min(8,Math.max(1,Math.floor(n)));for(let i=0;i<k;i++){const x=20+i*40;o+=(i%2?'<polygon points="'+x+',30 '+(x+40)+',30 '+(x+20)+',64" fill="none" stroke="#b45309" stroke-width="4"/>':'<polygon points="'+x+',64 '+(x+40)+',64 '+(x+20)+',30" fill="none" stroke="#b45309" stroke-width="4"/>');}
   return[sv(400,80,o+(n>8?T(360,52,'…','font-size="24" font-weight="900"'):'')),'Position n uses <b>2n + 1</b> sticks. Solve 2n + 1 = '+S+': 2n = '+(S-1)+', n = '+n+'. '+(Number.isInteger(n)?'Jasmine’s arrangement is <b>position '+n+'</b>.':'<b>Not possible</b> — '+S+' is even, but 2n + 1 is always odd (e.g. 200 sticks).')];}
  if(m===3){const n=V.n,L=2*n+1,X=v=>20+360*v/130;return[sv(400,70,'<rect x="20" y="20" width="'+(X(L)-20)+'" height="22" rx="5" fill="'+(L===99?'#22c55e':L<99?'#93c5fd':'#fca5a5')+'"/><line x1="'+X(99)+'" y1="10" x2="'+X(99)+'" y2="52" stroke="#dc2626" stroke-width="3"/>'+T(X(99)+4,64,'RHS 99','font-size="11" font-weight="800" fill="#dc2626"')+T(26,36,'LHS = 2 × '+n+' + 1 = '+L,'font-size="12" font-weight="900"')),
   'Trial and error for 2n + 1 = 99: n = '+n+' gives '+L+(L===99?' — <b>LHS = RHS, n = 49!</b>':L<99?' — too low, try bigger.':' — too high, try smaller.')+' (n = 5 → 11, 10 → 21, 30 → 61, 40 → 81, 50 → 101, 49 → 99.) It works but can be slow.'];}
  if(m===4){const[E,S]=EQ[V.e],k=V.k;let o=T(20,24,E,'font-size="17" font-weight="900" fill="#0f6e78"');S.slice(0,k).forEach((t,i)=>o+=T(36,52+i*24,t,'font-size="14" font-weight="800" fill="'+(i===k-1?'#b45309':'#14313a')+'"'));
   return[sv(400,52+k*24,o),'Do the <b>same operation on both sides</b> to keep the balance: remove added terms with their inverse, then divide by the factor (or multiply by the divisor). Always <b>check</b> by substituting back.'];}
  if(m===5){const B=V.B,p=(B-50)/25,f=Math.floor(p)-5;return[sv(400,70,T(200,30,'25p + 50 = '+B,'text-anchor="middle" font-size="20" font-weight="900"')+T(200,60,'25p = '+(B-50)+' → p = '+(Number.isInteger(p)?p:Math.floor(p)+' (and ₹'+(B-50-25*Math.floor(p))+' left)'),'text-anchor="middle" font-size="15" font-weight="800" fill="#b45309"')),
   '₹25 a plate + ₹50 delivery. With ₹'+B+', '+Math.floor(p)+' plates. Uma’s family is 5, so she can invite <b>'+Math.max(0,f)+' friends</b>. (Srikanth: 25(f + 5) = '+(B-50)+'.)'];}
  if(m===6){const mo=V.mo,J=4000+650*mo,S=5050+500*mo,Y=v=>150-120*v/12000;return[sv(400,170,box(90,Y(J),70,150-Y(J),'#93c5fd','₹'+J)+box(240,Y(S),70,150-Y(S),'#fcd34d','₹'+S)+T(125,166,'Jahnavi','text-anchor="middle" font-size="12" font-weight="800"')+T(275,166,'Sunita','text-anchor="middle" font-size="12" font-weight="800"')),
   'After m = '+mo+' months: Jahnavi 4000 + 650m = ₹'+J+', Sunita 5050 + 500m = ₹'+S+'. '+(J===S?'<b>Equal!</b> 4000 + 650m = 5050 + 500m gives 150m = 1050, <b>m = 7</b>.':J<S?'Jahnavi is behind but catching up by ₹150 a month.':'Jahnavi is now ahead.')];}
  const F=V.F,x=(F+4)/4;return[sv(400,130,['Think of a number: x','Subtract 3: x − 3','Multiply by 4: 4x − 12','Add 8: 4x − 4 = '+F].map((t,i)=>T(30,24+i*24,t,'font-size="14" font-weight="800"')).join('')+T(30,122,'4x − 4 = '+F+' → x − 1 = '+((F)/4)+' → x = '+x,'font-size="15" font-weight="900" fill="#b45309"')),
   'Riyaz’s trick: the final answer is 4x − 4. Undo it: add 4, divide by 4. Akash’s answer '+F+' means he thought of <b>'+x+'</b>. (Akash said 24 → 7.)'];}};})();

})();
(()=>{const{GEN,CONCEPT,mkQ,fixed2,rand,pick,fr,frT,frR,fmtN,par,gcd}=window.MM_SIM;if(!GEN)return;
const MG=(lx,cc)=>Object.keys(cc).forEach(k=>{const L=lx[k],C=cc[k];if(L.a)C.p=C.p.concat(L.a);C.steps=L.s||[];if(L.x)C.e=C.e.concat(L.x);C.mis=L.m||'';C.sim=L.sim||'';CONCEPT[k]=C;});
MG({s7b:{a:['a/b × c/d = (a × c)/(b × d) — Brahmagupta, 628 CE.','Reciprocal of a/b is b/a; a/b × b/a = 1.','a/b ÷ c/d = a/b × d/c = (a × d)/(b × c).'],s:['Whole × fraction: divide the whole number by the denominator, then multiply by the numerator (2/5 × 15 = 2 × 3 = 6).','Fraction × fraction on a unit square: rows = denominator of the multiplicand, columns = denominator of the multiplier.','Cancel common factors before multiplying (apavartana).','Multiplying by a number between 0 and 1 makes the product smaller; greater than 1 makes it bigger.','Divide: multiply the dividend by the reciprocal of the divisor. A divisor between 0 and 1 gives a quotient greater than the dividend.'],x:['3/4 × 2/5 = 6/20 = 3/10','12/7 × 5/24 = 5/14 (cancel 12)','3 ÷ 2/3 = 3 × 3/2 = 9/2','Leena: 1/4 litre ÷ 5 cups = 1/20 litre','Lilavati: 1/2 × 2/3 × 3/4 × 1/5 × 1/16 × 1/4 = 1/1280 dramma = 1 cowrie'],m:'Flipping the first fraction (the dividend) instead of the divisor, or thinking a product is always bigger.',sim:'fracw'},s7c:{a:['Congruent figures: same shape and same size — one fits exactly over the other (rotating or flipping allowed).','SSS, SAS, ASA, AAS and RHS guarantee congruence; SSA and AAA do not.'],s:['List the equal parts (sides S, angles A) of the two triangles.','Check where the angle is: between the two sides (SAS) or not (SSA ✗).','For two angles and any side, find the third angle (sum 180°) — AAS becomes ASA.','Right triangles: right angle + hypotenuse + one side → RHS.','Write the vertices in matching order: △ABC ≅ △XYZ means A↔X, B↔Y, C↔Z.'],x:['Signboard symbol: AB = 4 cm, BC = 8 cm and ∠ABC = 80° fix the figure.','Rectangle ABCD: △ABD ≅ △CDB (SSS, BD common).','O midpoint of AD and BC → △AOB ≅ △DOC (SAS) → AB = DC.','Isosceles AB = AC, ∠A = 80° → ∠B = ∠C = 50°.'],m:'Using AAA or SSA as a rule, or writing △ACB ≅ △XYZ when it should be △ACB ≅ △XZY.',sim:'twins'},s7a:{a:['Multiplying or dividing: same signs → positive, different signs → negative (Brahmagupta’s fortunes and debts, 628 CE).','Multiplication of integers is commutative, associative and distributive over addition.'],s:['Subtracting a number = adding its additive inverse: 7 − 18 = 7 + (−18) = −11.','Tokens: a positive multiplier places tokens; a negative multiplier removes them (add zero pairs first).','The magnitude of a product does not depend on the signs.','Division: think “what times the divisor gives the dividend?”','Many factors: an even number of negatives → positive, odd → negative.'],x:['Rakesh: sum 25, difference 11 → 18 and 7','Carrom: 5 + (−7) = −2','(−4) × (−2) = 8','(−100) ÷ 25 = −4','Mala: 30 × 5 + 20 × (−2) = 110','Elevator: 15 + 45 × (−3) = −120'],m:'Thinking (−4) × (−2) = −8, or that the sign of a product changes when you swap the numbers.',sim:'intop'}},{s7b:{t:'Working with Fractions (Sem 2 · Ch 8)',te:'భిన్నాలతో పనిచేయడం',p:['Whole × fraction: 3 × 1/4 = 1/4 + 1/4 + 1/4 = 3/4.','Fraction × fraction = area of a rectangle on the unit square.','Brahmagupta: a/b × c/d = (a × c)/(b × d); cancel common factors first.','Reciprocal: a/b × b/a = 1. To divide, multiply by the reciprocal of the divisor.','Between 0 and 1: × makes smaller, ÷ makes bigger.'],e:['1/2 × 1/4 = 1/8','2/5 × 15 = 6','2/3 ÷ 3/5 = 10/9','6 ÷ 1/2 = 12']},s7c:{t:'Geometric Twins (Sem 2 · Ch 9)',te:'జ్యామితీయ కవలలు',p:['Congruent figures have the same shape and size; one fits exactly over the other, even after turning or flipping.','Triangle rules: SSS, SAS, ASA, AAS, RHS.','AAA and SSA are NOT congruence rules.','△ABC ≅ △XYZ: A↔X, B↔Y, C↔Z (order matters).','Angles opposite equal sides are equal (isosceles); an equilateral triangle has all angles 60°.'],e:['AB=PQ, BC=QR, CA=RP → SSS','∠A=35°, ∠C=75° → ∠B=70° (AAS → ASA)','AB = AC, ∠A = 80° → ∠B = ∠C = 50°']},s7a:{t:'Operations with Integers (Sem 2 · Ch 10)',te:'పూర్ణసంఖ్యలతో పరిక్రియలు',p:['Positions and movements: right is +, left is −; P = a + b.','Green token = +1, red token = −1; together they make 0.','Subtracting a number = adding its additive inverse.','Multiplying: same signs → +, different signs → −. Dividing follows the same rule.'],e:['5 + (−7) = −2','7 − 18 = −11','4 × (−2) = −8 · (−4) × (−2) = 8','(−100) ÷ (−4) = 25']}});
Object.assign(GEN,{ s7b(){const t=(window.__TS?pick(window.__TS):pick([0, 1, 2, 3, 4, 5, 6]));
  if(t===3){const q=pick([3,4,5,6,8]),p=rand(1,q-1),N=q*rand(2,6),A=p*N/q;return mkQ(fr(p,q)+' × '+N+' = ?',A,[N/q,A+p,N*p,A-1].filter(x=>x!==A&&x>0),'First '+N+' ÷ '+q+' = '+N/q+', then × '+p+' = '+A+'.',frT(p,q)+' × '+N+' = '+p+' × '+N/q+' = '+A);}
  if(t===4){const c=pick([[12,7,5,24,5,14],[14,15,25,42,5,9],[3,8,4,9,1,6],[5,6,9,10,3,4],[4,15,5,8,1,6],[7,12,6,7,1,2]]);return mkQ('Cancel first: '+fr(c[0],c[1])+' × '+fr(c[2],c[3])+' = ?',fr(c[4],c[5]),[fr(c[0]*c[2],c[1]+c[3]),fr(c[5],c[4]),fr(c[4]+1,c[5])].filter(x=>x!==fr(c[4],c[5])),'Cancel common factors (apavartana), then multiply: '+frT(c[4],c[5])+'.',frT(c[0],c[1])+' × '+frT(c[2],c[3])+' = '+frT(c[4],c[5]));}
  if(t===5){const d=rand(2,9),n=rand(1,d-1);return mkQ('Reciprocal of '+fr(n,d)+' = ?',fr(d,n),[fr(n,d),fr(1,d),fr(d+n,n)].filter(x=>x!==fr(d,n)),'Swap the numerator and denominator: '+frT(n,d)+' × '+frT(d,n)+' = 1.','Reciprocal of '+frT(n,d)+' is '+frT(d,n));}
  if(t===6){const N=pick([6,8,10,12]),d=pick([2,3,4]),big=rand(0,1);return big?fixed2(N+' ÷ '+fr(1,d)+' is … than '+N,'greater','less',0,'Dividing by a number between 0 and 1 gives a quotient greater than the dividend: '+N+' ÷ 1/'+d+' = '+N*d+'.'):fixed2(fr(1,d)+' × '+N+' is … than '+N,'greater','less',1,'Multiplying by a number between 0 and 1 makes the product less: '+fr(1,d)+' × '+N+' = '+fr(N,d)+'.');}
  if(t===7){const k=pick([[4,5,1,20,'Leena: 1/4 litre milk shared in 5 cups. Milk per cup?'],[2,3,1,6,'1/2 litre juice shared in 3 glasses. Juice per glass?'],[3,4,3,16,'3/4 kg rice in 4 equal packets. Each packet?']]);return mkQ(k[4],fr(k[2],k[3]),[fr(k[0],k[1]),fr(k[2]*k[1],k[0]),fr(1,k[0]+k[1])].filter(x=>x!==fr(k[2],k[3])),'Divide by '+k[1]+' = multiply by its reciprocal 1/'+k[1]+': '+frT(k[2],k[3])+'.','Answer: '+frT(k[2],k[3]));}

  if(t===0){const a=rand(1,4),b=rand(a+1,6),c=rand(1,4),d=rand(c+1,7);return mkQ(frR(a,b)+' × '+frR(c,d)+' = ?',fr(a*c,b*d),[fr(a+c,b+d),fr(a*d,b*c),fr(a*c,b+d)].filter(x=>x!==fr(a*c,b*d)),'Multiply the tops and the bottoms: '+a+'×'+c+' / '+b+'×'+d+' = '+frT(a*c,b*d)+'.',frT(a,b)+' × '+frT(c,d)+' = '+frT(a*c,b*d));}
  if(t===1){const d=rand(2,6),n=rand(1,d-1),N=d*rand(2,8);return mkQ(fr(n,d)+' of '+N+' = ?',n*N/d,[N/d,N*d/n|0,n*N/d+n].filter(x=>x!==n*N/d),N+' ÷ '+d+' = '+N/d+', then × '+n+' = '+n*N/d+'.',frT(n,d)+' of '+N+' = '+n*N/d);}
  let a,b,c,d;do{b=rand(2,7);a=rand(1,b-1);d=rand(2,7);c=rand(1,d-1);}while(a*d===b*c);return mkQ(fr(a,b)+' ÷ '+fr(c,d)+' = ?',fr(a*d,b*c),[fr(a*c,b*d),fr(b*c,a*d),fr(a+d,b+c)].filter(x=>x!==fr(a*d,b*c)),'Dividing means multiply by the reciprocal: '+frT(a,b)+' × '+d+'/'+c+' = '+frT(a*d,b*c)+'.',frT(a,b)+' ÷ '+frT(c,d)+' = '+frT(a*d,b*c));},
 s7c(){const t=(window.__TS?pick(window.__TS):rand(0,6));
  if(t===3){const A=pick([20,40,50,70,80,100,110]),B=(180-A)/2;return mkQ('Isosceles △ABC: AB = AC and ∠A = '+A+'°. Find ∠B.',B+'°',[A+'°',(180-A)+'°',(B+10)+'°',(90-A/2+20)+'°'].filter(x=>x!==B+'°'),'Angles opposite equal sides are equal: ∠B = ∠C = (180 − '+A+') ÷ 2 = '+B+'°.','∠B = ∠C = '+B+'°');}
  if(t===4){const P=pick([['ABC','XYZ'],['ACB','XZY'],['PQR','LMN'],['AIR','FLY'],['HEN','BIG'],['ABD','CDB']]),k=rand(0,2),x=k,y=(k+1)%3,S1=P[0][x]+P[0][y],S2=P[1][x]+P[1][y],o=[0,1,2].filter(z=>z!==k).map(z=>P[1][z]+P[1][(z+1)%3]);return mkQ('△'+P[0]+' ≅ △'+P[1]+'. Which side matches <b>'+S1+'</b>?',S2,[...o,P[1][y]+P[1][(y+1)%3]===S2?P[0][y]+P[0][(y+1)%3]:P[1][y]+P[1][(y+1)%3]].filter(z=>z!==S2),'Match the letters in order (1st↔1st, 2nd↔2nd, 3rd↔3rd): '+P[0][x]+'↔'+P[1][x]+', '+P[0][y]+'↔'+P[1][y]+', so '+S1+' ↔ '+S2+'.',S1+' ↔ '+S2);}
  if(t===5){const A=pick([30,35,40,45]),C=pick([60,75,80]),B=180-A-C;return mkQ('∠A = ∠X = '+A+'°, ∠C = ∠Z = '+C+'°. Find ∠B (= ∠Y).',B+'°',[(180-A)+'°',(180-C)+'°',(A+C)+'°',(B+10)+'°'].filter(x=>x!==B+'°'),'Angle sum: ∠B = 180 − ('+A+' + '+C+') = '+B+'°. So AAS becomes ASA.','∠B = '+B+'°');}
  if(t===6){const R=pick([['the angles of an equilateral triangle','60°'],['each angle of a triangle with all sides equal','60°']]);return mkQ('What is '+R[0]+'?',R[1],['90°','45°','30°','120°'],'All sides equal → all angles equal, and 3 × angle = 180°, so each is 60°.','Equilateral: 60° each');}
  if(t===0){const R=pick([['all three sides (SSS)',1],['two sides and the angle between them (SAS)',1],['two angles and the side between them (ASA)',1],['a right angle, the hypotenuse and one side (RHS)',1],['all three angles only (AAA)',0],['two sides and an angle NOT between them (SSA)',0]]);
   return fixed2('Two triangles have <b>'+R[0]+'</b> equal. Are they <b>always congruent</b>?','YES ✓','NO ✗',R[1]?0:1,R[1]?'Yes. '+R[0].replace(/^.*\((\w+)\)$/,'$1')+' is a congruence rule.':'No. '+R[0].replace(/^.*\((\w+)\)$/,'$1')+' is not a congruence rule: the triangles can have the same angles (or parts) but different sizes.');}
  if(t===1){const R=pick([['AB = PQ, BC = QR, CA = RP','SSS'],['AB = PQ, ∠B = ∠Q, BC = QR','SAS'],['∠A = ∠P, AB = PQ, ∠B = ∠Q','ASA'],['∠C = ∠R = 90°, AB = PQ, BC = QR','RHS']]);
   return mkQ('In ΔABC and ΔPQR: <b>'+R[0]+'</b>. Which rule?',R[1],['SSS','SAS','ASA','RHS','AAA'].filter(x=>x!==R[1]),'The equal parts are '+R[0]+', which is the '+R[1]+' rule.',R[0]+' → '+R[1]);}
  return mkQ('Congruent figures have the same…','shape and size',['shape only','colour','size only'],'Congruent means an exact copy: the same shape AND the same size.','Congruent = same shape and same size');},
 s7a(){const t=(window.__TS?pick(window.__TS):pick([0, 2, 3, 4, 8])),S=v=>v<0?'('+v+')':''+v;
  if(t===0){const a=rand(-9,9)||-4,b=rand(-9,9)||5,plus=Math.random()<.5,v=plus?a+b:a-b;const q=fmtN(a)+(plus?' + ':' − ')+par(b);
   return mkQ('<b>'+q+' = ?</b>',v,[-v,plus?a-b:a+b,v+1,v-1].filter(x=>x!==v),plus?'Start at '+fmtN(a)+' and move '+Math.abs(b)+' steps '+(b>0?'right':'left')+': '+fmtN(v)+'.':'Subtracting '+par(b)+' is the same as adding '+par(-b)+': '+fmtN(v)+'.',q+' = '+fmtN(v));}
  if(t===1){const a=rand(-10,20),b=rand(-10,20);if(a===b)return GEN.s7a();return mkQ('Rakesh: “Two numbers. Their sum is <b>'+(a+b)+'</b> and their difference (first − second) is <b>'+(a-b)+'</b>.” The <b>first</b> number?',a,[b,a+b,a-b,-a].filter(x=>x!==a),'Try pairs that add to '+(a+b)+': '+a+' + '+S(b)+' = '+(a+b)+' and '+a+' − '+S(b)+' = '+(a-b)+'.','First '+a+', second '+b);}
  if(t===2){const a=(rand(1,9))*(Math.random()<.5?-1:1),b=(rand(2,9))*(Math.random()<.5?-1:1),v=a*b;return mkQ('<b>'+S(a)+' × '+S(b)+' = ?</b>',v,[-v,a+b,v+1].filter(x=>x!==v),(a<0)===(b<0)?'Same signs → positive: '+v+'.':'Different signs → negative: '+v+'.',S(a)+' × '+S(b)+' = '+v);}
  if(t===3){const q=rand(2,9)*(Math.random()<.5?-1:1),b=rand(2,9)*(Math.random()<.5?-1:1),a=q*b;return mkQ('<b>'+S(a)+' ÷ '+S(b)+' = ?</b>',q,[-q,a-b,q*2].filter(x=>x!==q),'Think: '+S(b)+' × ? = '+S(a)+'. '+S(b)+' × '+S(q)+' = '+S(a)+', so the quotient is '+q+'.',S(a)+' ÷ '+S(b)+' = '+q);}
  if(t===4){const n=rand(2,9),v=n%2?-1:1;return mkQ('(−1) multiplied by itself <b>'+n+' times</b> = ?',v,[-v,n,-n].filter(x=>x!==v),n%2?'An odd number of negative factors → negative.':'An even number of negative factors → positive.','(−1)^'+n+' = '+v);}
  if(t===5){const c=rand(10,40),w=rand(0,50-c),v=5*c-2*w;return mkQ('Exam: +5 for correct, −2 for wrong. <b>'+c+'</b> correct, <b>'+w+'</b> wrong. Marks?',v,[5*c+2*w,5*c,v-5].filter(x=>x!==v),c+' × 5 + '+w+' × (−2) = '+5*c+' + ('+(-2*w)+') = '+v+'.','Marks = '+v);}
  if(t===6){const T0=pick([32,20,15,8,0]),r=pick([2,3,5]),h=rand(2,10),v=T0+h*(-r);return mkQ('Temperature <b>'+T0+'°C</b> falls <b>'+r+'°C</b> every hour. After <b>'+h+'</b> hours?',v+'°C',[(T0+h*r)+'°C',(h*-r)+'°C',(v+r)+'°C'],T0+' + '+h+' × (−'+r+') = '+T0+' + ('+(-h*r)+') = '+v+'°C.',v+'°C');}
  if(t===7){const a=rand(-8,8)||-4,P=rand(-8,8),b=P-a;return mkQ('Carrom coin: first movement <b>'+S(a)+'</b>, final position <b>'+S(P)+'</b>. Second movement?',b,[-b,P+a,a-P].filter(x=>x!==b),'P = a + b, so b = P − a = '+S(P)+' − '+S(a)+' = '+b+'.','b = '+b);}
  const a=rand(-5,5)||-2,b=rand(-6,6),c=rand(-6,6),v=a*(b+c);return mkQ('<b>'+S(a)+' × ('+S(b)+' + '+S(c)+') = ?</b>',v,[a*b+c,-v,a*b-a*c].filter(x=>x!==v),'Distributive: '+S(a)+' × '+S(b)+' + '+S(a)+' × '+S(c)+' = '+a*b+' + '+S(a*c)+' = '+v+'.',S(a)+' × ('+S(b)+' + '+S(c)+') = '+v);},
});
})();
(()=>{const{GEN,CONCEPT,mkQ,rand,pick,gcd}=window.MM_SIM;if(!GEN)return;const lcm=(a,b)=>a*b/gcd(a,b);
CONCEPT.s7d={t:'Finding Common Ground: HCF & LCM (Sem 2 · Ch 11)',te:'ఉమ్మడి స్థలం: గ.సా.భా, క.సా.గు',p:['HCF (GCD): the highest common factor of the numbers.','LCM: the lowest common multiple of the numbers.','HCF: take each common prime the minimum number of times. LCM: take each prime the maximum number of times.','HCF × LCM = product of the two numbers.'],e:['HCF(12, 16) = 4 → 4 ft tiles','LCM(6, 8) = 24 cm toran'],
 steps:['Prime factorise each number (division method: keep dividing by primes until 1).','Every factor is a subpart of the prime factorisation.','HCF: common primes, minimum number of times each.','LCM: all primes, maximum number of times each.','“Biggest equal pieces / fewest tiles or bags” → HCF. “Together again / same length / smallest common” → LCM.'],mis:'Taking the maximum powers for the HCF (or the minimum for the LCM), or thinking a bigger number always has more prime factors.',sim:'hcfl'};
CONCEPT.s7d.e=CONCEPT.s7d.e.concat(['Lekhana: HCF(84, 108) = 12 kg bags','30 = 2 × 3 × 5, 72 = 2³ × 3² → HCF = 2 × 3 = 6','96 = 2⁵ × 3, 360 = 2³ × 3² × 5 → LCM = 2⁵ × 3² × 5 = 1440','105 × 95 = HCF 5 × LCM 1995']);
GEN.s7d=function(){const t=(window.__TS?pick(window.__TS):pick([0, 1, 4, 5]));
 if(t<=1){let h=rand(2,9),m,k;do{m=rand(2,7);k=rand(2,7);}while(m===k||gcd(m,k)!==1);const a=h*m,b=h*k;
  if(t===0)return mkQ('<b>HCF</b> of '+a+' and '+b+'? <span class="te">గ.సా.భా</span>',h,[h*m*k,m,k,1,2*h].filter(x=>x!==h),'Common primes, minimum times each: '+a+' = '+h+' × '+m+', '+b+' = '+h+' × '+k+' → HCF '+h+'.','HCF('+a+', '+b+') = '+h);
  const L=lcm(a,b);return mkQ('<b>LCM</b> of '+a+' and '+b+'? <span class="te">క.సా.గు</span>',L,[a*b,h,L+a,L/2|0].filter(x=>x!==L&&x>0),'All primes, maximum times each: LCM = '+h+' × '+m+' × '+k+' = '+L+'.','LCM('+a+', '+b+') = '+L);}
 if(t===2){const R=pick([[12,16],[84,108],[18,24],[30,45],[20,28]]),h=gcd(R[0],R[1]);return mkQ('A room '+R[0]+' ft × '+R[1]+' ft. Largest square tile (whole feet) to cover it exactly?',h+' ft',[(h/2|0||1)+' ft',R[1]-R[0]+' ft',(2*h)+' ft'].filter(x=>x!==h+' ft'),'The side must divide both: HCF('+R[0]+', '+R[1]+') = '+h+' ft → '+(R[0]/h)*(R[1]/h)+' tiles.','HCF = '+h+' ft');}
 if(t===3){const R=pick([[6,8,'Toran strips of','cm','Shortest toran both can make?'],[7,10,'Free sweets every','days','Dhatri gets free puthareku again after?'],[4,6,'Bells ring every','minutes','Together again after?'],[9,12,'Buses leave every','minutes','Together again after?']]),L=lcm(R[0],R[1]);return mkQ(R[2]+' <b>'+R[0]+'</b> and <b>'+R[1]+'</b> '+R[3]+'. '+R[4],L+' '+R[3],[(R[0]*R[1]===L?2*L:R[0]*R[1])+' '+R[3],gcd(R[0],R[1])+' '+R[3],(R[0]+R[1])+' '+R[3]],'Lowest common multiple: LCM('+R[0]+', '+R[1]+') = '+L+'.',L+' '+R[3]);}
 if(t===4){const R=pick([[105,95],[45,105],[12,18],[20,30],[15,25]]),h=gcd(R[0],R[1]),L=lcm(R[0],R[1]);return mkQ('HCF of '+R[0]+' and '+R[1]+' is '+h+'. Their LCM?',L,[R[0]*R[1],L+h,R[0]*R[1]/2].filter(x=>x!==L),'HCF × LCM = product: LCM = '+R[0]+' × '+R[1]+' ÷ '+h+' = '+L+'.','LCM = '+L);}
 if(t===5){const n=pick([90,105,30,225,84,72,96,121,360]),f=[];let r=n;for(let p=2;p*p<=r;p++)while(r%p===0){f.push(p);r/=p;}if(r>1)f.push(r);const ans=f.join(' × '),w=f.slice();w[0]=w[0]===2?4:w[0]*w[0];return mkQ('Prime factorisation of <b>'+n+'</b>?',ans,[w.join(' × '),f.slice(1).join(' × ')+' × '+(f[0]+1),(n/f[0])+' × '+f[0]].filter(x=>x!==ans),'Divide by primes until you reach 1: '+n+' = '+ans+'.',n+' = '+ans);}
 if(t===6)return mkQ('Cows pass equally through 3 gates, then 5 gates, then 7 gates. Fewer than 200 cows. How many?',105,[35,210,15,150],'The number must be a common multiple of 3, 5, 7: LCM = 105 (the next, 210, is too many).','105 cows');
 const R=pick([[12,18,36,6],[12,18,36,3],[12,18,36,2]]);return mkQ('Box 12 cm × 18 cm × 36 cm. Which cube packs it without gaps?',R[3]+' cm',['9 cm','4 cm','5 cm'],'The cube side must divide 12, 18 and 36: common factors 1, 2, 3, 6 (HCF 6).',R[3]+' cm divides all three');};
})();
(()=>{const{GEN,CONCEPT,mkQ,rand,pick}=window.MM_SIM;if(!GEN)return;const fd=x=>String(+(+x).toFixed(9)),dp=s=>(String(s).split('.')[1]||'').length;
CONCEPT.s7e={t:'Another Peek Beyond the Point (Sem 2 · Ch 12)',te:'దశాంశ బిందువు దాటి మరోసారి',p:['Decimals extend place value: tenths, hundredths, thousandths…','× or ÷ by 10, 100, 1000: move the point right or left, one place per zero.','Multiply: multiply without points, then the product has (decimal places of both) decimal places.','Divide using place value: regroup Ones into Tenths and put the decimal point in the quotient.'],e:['9.5 × 5 = 47.5','12.5 × 7.5 = 93.75','1325 ÷ 4 = 331.25','126 ÷ 2.5 = 1260 ÷ 25 = 50.4'],
 steps:['To multiply: 596 × 248 = 147808, so 5.96 × 24.8 = 147.808 (2 + 1 = 3 places).','A factor between 0 and 1 makes the product smaller; greater than 1 makes it bigger.','Decimal divisor: multiply dividend and divisor by the same 10, 100, … to make the divisor a counting number.','Long division continues past the Ones: Tenths, Hundredths, Thousandths…','Some divisions never end: 10 ÷ 3 = 3.333…, 1 ÷ 7 = 0.142857 142857…'],mis:'Counting the decimal places of only one number, or forgetting the decimal point when regrouping Ones into Tenths.',sim:'decmd'};
CONCEPT.s7e.e=CONCEPT.s7e.e.concat(['237 ÷ 8 = 29.625','0.06 ÷ 5 = 0.012','128 ÷ 0.4 = 320 (quotient > dividend)']);
GEN.s7e=function(){const t=(window.__TS?pick(window.__TS):pick([0, 1, 2, 3, 4, 5, 6, 8]));
 if(t===0){const x=rand(11,99)/10,m=pick([10,100,1000]),mul=Math.random()<.5,v=fd(mul?x*m:x/m);return mkQ('<b>'+fd(x)+(mul?' × ':' ÷ ')+m+' = ?</b>',v,[fd(mul?x/m:x*m),fd(mul?x*m/10:x/m*10),fd(mul?x*m*10:x/m/10)].filter(y=>y!==v),'Move the point '+(String(m).length-1)+' places to the '+(mul?'right':'left')+'.',fd(x)+(mul?' × ':' ÷ ')+m+' = '+v);}
 if(t===1){const R=pick([[596,248,'5.96','24.8'],[18,12,'1.8','1.2'],[18,12,'0.18','0.12'],[18,12,'18','0.12'],[156,12,'15.6','1.2'],[58,124,'5.8','1.24']]),P=R[0]*R[1],k=dp(R[2])+dp(R[3]),v=fd(P/10**k);return mkQ(R[0]+' × '+R[1]+' = '+P+'. So <b>'+R[2]+' × '+R[3]+'</b> = ?',v,[fd(P/10**(k+1)),fd(P/10**Math.max(k-1,0)),fd(P/10**(k+2))].filter(y=>y!==v),dp(R[2])+' + '+dp(R[3])+' = '+k+' decimal places → '+v+'.',R[2]+' × '+R[3]+' = '+v);}
 if(t===2){const a=rand(11,99)/10,b=rand(2,9)/10,v=fd(a*b);return mkQ('<b>'+fd(a)+' × '+fd(b)+' = ?</b>',v,[fd(a*b*10),fd(a*b/10),fd(a+b)].filter(y=>y!==v),'Multiply '+Math.round(a*10)+' × '+Math.round(b*10)+' = '+Math.round(a*b*100)+', then 2 decimal places.',fd(a)+' × '+fd(b)+' = '+v);}
 if(t===3){const R=pick([['1325','4','331.25'],['237','8','29.625'],['9.5','4','2.375'],['0.06','5','0.012'],['29','4','7.25'],['3.9','10','0.39'],['13.2','4','3.3'],['12.6','8','1.575']]);return mkQ('<b>'+R[0]+' ÷ '+R[1]+' = ?</b>',R[2],[fd(+R[2]*10),fd(+R[2]/10),fd(+R[2]+1)].filter(y=>y!==R[2]),'Long division by place value: regroup the remainder into the next smaller place; put the point when you reach Tenths. '+R[0]+' ÷ '+R[1]+' = '+R[2]+'.',R[0]+' ÷ '+R[1]+' = '+R[2]);}
 if(t===4){const R=pick([['126','2.5','50.4'],['4.68','1.3','3.6'],['4.68','0.13','36'],['128','0.4','320'],['2.46','1.5','1.64'],['2.46','0.15','16.4']]);return mkQ('<b>'+R[0]+' ÷ '+R[1]+' = ?</b>',R[2],[fd(+R[2]/10),fd(+R[2]*10),fd(+R[0]*+R[1])].filter(y=>y!==R[2]),'Make the divisor a counting number: multiply both by '+10**dp(R[1])+'. Then divide: '+R[2]+'.',R[0]+' ÷ '+R[1]+' = '+R[2]);}
 if(t===5){const R=pick([['0.7 × 0.6','yes'],['7 × 0.6','no'],['0.7 × 6','no'],['0.07 × 0.06','yes'],['0.25 × 8','no'],['0.25 × 0.8','yes']]),y=R[1]==='yes';return{q:'Is <b>'+R[0]+'</b> less than 1?',opts:['YES ✓','NO ✗'],ans:y?0:1,exp:(y?'Both factors are between 0 and 1, so the product is less than both.':'One factor is greater than 1, so the product is not that small.')+' ('+R[0]+' = '+fd(eval(R[0].replace('×','*')))+')',miss:R[0]+' = '+fd(eval(R[0].replace('×','*')))};}
 if(t===6){const R=pick([['1/2','0.5'],['1/4','0.25'],['3/4','0.75'],['1/8','0.125'],['3/8','0.375'],['1/5','0.2'],['1/25','0.04'],['29/4','7.25']]);return mkQ('Write <b>'+R[0]+'</b> as a decimal.',R[1],[fd(+R[1]*10),R[0].replace('/','.'),fd(+R[1]+0.1)].filter(y=>y!==R[1]),'Make the denominator 10, 100 or 1000 (e.g. 1/4 = 25/100), or divide by long division: '+R[1]+'.',R[0]+' = '+R[1]);}
 if(t===7){const R=pick([['5 pens at ₹9.5 each. Cost?','₹47.5','9.5 × 5'],['36 coins, each 1.45 mm thick. Height of the stack?','52.2 mm','1.45 × 36'],['A car goes 12.5 km per litre. 7.5 litres?','93.75 km','12.5 × 7.5'],['3 shirts need 1.65 m each. Cloth?','4.95 m','1.65 × 3'],['13.5 kg flour shared by 15 students. Each?','0.9 kg','13.5 ÷ 15'],['3 litres of juice shared by 8 friends. Each?','0.375 l','3 ÷ 8']]);const n=parseFloat(R[1].replace('₹','')),u=R[1].replace(/[\d.₹]/g,''),pf=R[1][0]==='₹'?'₹':'';return mkQ(R[0],R[1],[pf+fd(n*10)+u,pf+fd(n/10)+u,pf+fd(n+1)+u],R[2]+' = '+R[1]+'.',R[1]);}
 const R=pick([['10 ÷ 3','3.333…'],['1 ÷ 7','0.142857…'],['10 ÷ 9','1.111…'],['100 ÷ 11','9.0909…']]);return mkQ('<b>'+R[0]+'</b> in decimals?',R[1],['3.3','0.7','1.9','9.1'],'The remainder keeps repeating, so the digits repeat and the division never ends: '+R[1],R[0]+' = '+R[1]);};
})();
(()=>{const{GEN,CONCEPT,mkQ,rand,pick,fixed2}=window.MM_SIM;if(!GEN)return;const r2=v=>Math.round(v*100)/100,med=a=>{const s=a.slice().sort((x,y)=>x-y),n=s.length;return n%2?s[(n-1)/2]:(s[n/2-1]+s[n/2])/2;};
CONCEPT.s7g={t:'Connecting the Dots (Sem 2 · Ch 13)',te:'చుక్కలను కలపడం',p:['A statistical question is answered by collecting data that varies.','Mean (average) = sum of all values ÷ number of values — the fair share.','Median = middle value of the sorted data (even count: average of the two middle values).','Range = maximum − minimum. Dot plots show spread; clustered column graphs compare groups.'],e:['Shubman 110 ÷ 5 = 22, Yashasvi 96 ÷ 4 = 24','Keerthi’s family 118, 165, 170, 173, 175 → median 170'],
 steps:['Sort the data first; spot the minimum, maximum and any outlier.','Mean: add all values, divide by how many (count 0 as a value, skip “did not play”).','Median: the middle of the sorted list.','An outlier pulls the mean towards it; the median hardly moves.','Read a clustered column graph: check the scale, then compare the bars side by side.'],mis:'Dividing by the wrong count (including matches not played), or finding the median without sorting.',sim:'dots'};
CONCEPT.s7g.e=CONCEPT.s7g.e.concat(['Guavas 3, 8, 10, 5, 4 → fair share 30 ÷ 5 = 6','Onions: Kuppam range 59 − 24 = 35, Tirupati 60 − 17 = 43','Helsinki and Wellington daylight: opposite seasons']);
GEN.s7g=function(){const t=(window.__TS?pick(window.__TS):pick([0, 1, 2, 3, 4, 5, 6]));
 if(t===0){const n=rand(4,6),M=rand(4,15),a=[];let s=0;for(let i=0;i<n-1;i++){const v=Math.max(0,M+rand(-4,4));a.push(v);s+=v;}const last=M*n-s;if(last<0)return GEN.s7g();a.push(last);return mkQ('Find the <b>mean</b>: '+a.join(', '),M,[med(a)===M?M+1:med(a),M+2,M-1,Math.max(...a)].filter(x=>x!==M),'Sum '+a.join(' + ')+' = '+M*n+', ÷ '+n+' = '+M+'.','Mean = '+M);}
 if(t===1||t===2){const n=t===1?pick([5,7]):pick([4,6]),a=[];for(let i=0;i<n;i++)a.push(rand(10,60));const D=med(a),s=a.slice().sort((x,y)=>x-y);return mkQ('Find the <b>median</b>: '+a.join(', '),r2(D),[a[Math.floor(n/2)],r2(a.reduce((x,y)=>x+y)/n),s[n-1]-s[0]].map(r2).filter(x=>x!==r2(D)),'Sort: '+s.join(', ')+'. '+(n%2?'Middle value: '+D+'.':'Average of the two middle values: ('+s[n/2-1]+' + '+s[n/2]+') ÷ 2 = '+r2(D)+'.'),'Median = '+r2(D));}
 if(t===3){const a=[];for(let i=0;i<6;i++)a.push(rand(15,60));const R=Math.max(...a)-Math.min(...a);return mkQ('Onion prices (₹): '+a.join(', ')+'. <b>Range</b>?',R,[Math.max(...a),R+5,Math.min(...a)].filter(x=>x!==R),'Range = max − min = '+Math.max(...a)+' − '+Math.min(...a)+' = '+R+'.','Range = '+R);}
 if(t===4){const s=pick([[57,13,0,84,51,27],[40,0,22,18],[14,16,10,10],[0,8,6,4]]),T=s.reduce((x,y)=>x+y);return mkQ('Scores: '+s.slice(0,2).join(', ')+', –, '+s.slice(2).join(', ')+' (– = did not play). Mean per game?',r2(T/s.length),[r2(T/(s.length+1)),r2(T/(s.length-1)),T].filter(x=>x!==r2(T/s.length)),'0 is a score (he played) but “–” is no value: divide '+T+' by '+s.length+' = '+r2(T/s.length)+'.','Mean = '+r2(T/s.length));}
 if(t===5){const R=pick([['How old are the dogs that live on this street?',1],['What fraction of students in your class like walking up a hill?',1],['What was the rainfall pattern in Kuppam last year?',1],['How tall are Grade 7 students in our school?',1],['Do you like reading?',0],['Who was the best bowler in the match yesterday?',0]]);return fixed2('Is this a <b>statistical question</b>? “'+R[0]+'”','YES ✓','NO ✗',R[1]?0:1,R[1]?'Yes: we collect data that varies to answer it.':'No: it has a single answer (or asks one person’s opinion), not varying data.');}
 if(t===6){const R=pick([['Heights 170, 173, 165, 118, 175 (118 is an outlier)','mean < median'],['Stories read 2, 4, 5, 6, 6, 7, 40 (40 is an outlier)','mean > median'],['Heights 155, 160, 164, 165, 169, 173 (no outlier)','mean ≈ median']]);return mkQ(R[0]+'. Which is true?',R[1],['mean < median','mean > median','mean ≈ median'].filter(x=>x!==R[1]),'An outlier pulls the mean towards itself; the median barely changes.',R[1]);}
 const R=pick([[[3,8,10,5,4],[5,4,6,3,4,8]],[[6,2,9,5],[4,7,5,3,6]]]),A=R[0].reduce((x,y)=>x+y)/R[0].length,B=R[1].reduce((x,y)=>x+y)/R[1].length,w=A>B?'Group 1':A<B?'Group 2':'Same';return mkQ('Guavas shared equally. Group 1: '+R[0].join(', ')+'. Group 2: '+R[1].join(', ')+'. Who gets the bigger share each?',w,['Group 1','Group 2','Same'].filter(x=>x!==w),'Fair share = mean: Group 1 '+r2(A)+', Group 2 '+r2(B)+'.',w+' ('+r2(A)+' vs '+r2(B)+')');};
})();
(()=>{const{GEN,CONCEPT,mkQ,rand,pick,fixed2}=window.MM_SIM;if(!GEN)return;
CONCEPT.s7h={t:'Constructions and Tilings (Sem 2 · Ch 14)',te:'నిర్మాణాలు, టైలింగ్',p:['Only an unmarked ruler and a compass are used.','Perpendicular bisector: equal arcs from X and Y meet at A (above) and B (below); AB bisects XY at 90°.','Angle bisector: OA = OB, then AC = BC; OC halves the angle (SSS). 90° → 45°.','60°: an equilateral triangle; six of them make a regular hexagon (each angle 120°).','Tiling covers a region with no gaps or overlaps: angles at a point add up to 360°.'],e:['Eyes: arcs from A and B on the perpendicular bisector of XY','8-petal design: 360° ÷ 8 = 45°'],
 steps:['Perpendicular bisector: same radius (more than half XY) from X and Y, above and below; join A and B.','90° at a point O: mark X and Y equally far from O, then arcs from X and Y meet at A; OA ⟂ the line.','Copy an angle: arc from A gives B and C; same arc from X gives Z; cut BC from Z to get Y.','Parallel line: copy the corresponding angle at B on the transversal.','Gap angle = 360° − sum of the other angles at the point.'],mis:'Using a radius less than half of XY (the arcs never meet), or measuring with a protractor instead of constructing.',sim:'ctil'};
CONCEPT.s7h.e=CONCEPT.s7h.e.concat(['Gap: 360 − (40 + 60 + 50 + 30 + 40 + 90) = 50°, so 70° does not fit','Regular hexagon: 6 × 60° = 360° at the centre','Śulba-sūtras: perpendicular bisector with a rope (Kātyāyana 1.2)']);
GEN.s7h=function(){const t=(window.__TS?pick(window.__TS):rand(0,7));
 if(t<=1){const R=pick([['Can <b>regular hexagons</b> tile a floor with no gaps?',1,'Each angle is 120°, and 3 × 120° = 360°.'],['Can <b>squares</b> tile a floor?',1,'4 × 90° = 360° at each point.'],['Can <b>equilateral triangles</b> tile a floor?',1,'6 × 60° = 360° at each point.'],['Can <b>regular pentagons</b> tile a floor?',0,'Each angle is 108°; 360 ÷ 108 is not whole.'],['Can <b>regular octagons alone</b> tile a floor?',0,'Each angle is 135°; 360 ÷ 135 is not whole.']]);return fixed2(R[0],'YES ✓','NO ✗',R[1]?0:1,(R[1]?'Yes. ':'No. ')+R[2]);}
 if(t===2){const K=[];let s=0;for(let i=0;i<4;i++){const k=pick([30,40,50,60,70,80,90]);K.push(k);s+=k;}const g=360-s;return mkQ('Angles at a point: '+K.join('°, ')+'° and a gap. The gap angle?',g+'°',[(180-s+360)%360+'°',(g+10)+'°',(g-10)+'°'],'All angles around a point add up to 360°: 360 − '+s+' = '+g+'°.','Gap = '+g+'°');}
 if(t===3){const a=pick([90,60,120,80,70,50]);return mkQ('Bisecting a <b>'+a+'°</b> angle gives?',(a/2)+'°',[(a*2)+'°',(a/3|0)+'°',(a-10)+'°'],'An angle bisector cuts it into two equal parts: '+a+' ÷ 2 = '+a/2+'°.',a+'° bisected = '+a/2+'°');}
 if(t===4){const R=pick([['45°','Construct 90°, then bisect it.'],['30°','Construct 60° (equilateral triangle), then bisect it.'],['15°','Construct 60°, bisect to 30°, bisect again.'],['120°','Construct 60° twice, side by side.'],['22.5°','90° → 45° → 22.5° by bisecting twice.']]);return mkQ('How do we construct <b>'+R[0]+'</b> with ruler and compass?',R[1],['Measure it with a protractor.','Draw any arc and guess.','Copy a 100° angle.'].concat([]).slice(0,3),'Only ruler and compass: '+R[1],R[0]+': '+R[1]);}
 if(t===5)return fixed2(pick(['A point is 5 cm from X and 5 cm from Y. Does it lie on the perpendicular bisector of XY?','AX = AY and BX = BY. Is AB the perpendicular bisector of XY?']),'YES ✓','NO ✗',0,'Any point equally distant from X and Y lies on the perpendicular bisector of XY (proved by congruence).');
 if(t===6){const n=pick([3,4,6,5,8]),a=180-360/n;return mkQ('Each angle of a regular polygon with '+n+' sides?',a+'°',[(360/n)+'°',(a+10)+'°',(180-a)+'°'].filter(x=>x!==a+'°'),'Interior angle = 180° − 360° ÷ '+n+' = '+a+'°.',a+'°');}
 return mkQ(pick(['Why is ∠CAB = 60° when arcs of the same radius from A and B meet at C?','A regular hexagon is made of which triangles?']),'Equilateral triangles',['Right triangles','Isosceles right triangles','Scalene triangles'],'AB = AC = BC (same radius), so △ABC is equilateral: every angle is 60°. Six of them make a regular hexagon.','Equilateral (60°)');};
})();
(()=>{const{GEN,CONCEPT,mkQ,rand,pick}=window.MM_SIM;if(!GEN)return;const S=v=>v<0?'('+v+')':''+v;
CONCEPT.s7f={t:'Finding the Unknown (Sem 2 · Ch 15)',te:'తెలియని దానిని కనుగొనడం',p:['An equation is a statement of equality between two expressions (LHS = RHS).','Solving finds the value of the letter-number that makes LHS = RHS.','Doing the same operation on both sides keeps the balance.','A term moved across becomes its additive inverse; a factor removed divides the other side; a divisor removed multiplies it.'],e:['2n + 1 = 99 → n = 49','5x − 4 = 7 → 5x = 11 → x = 11/5','6y + 7 = 4y + 21 → y = 7'],
 steps:['Frame the equation: let a letter stand for the unknown.','Bring the unknown terms to one side (subtract the same term from both sides).','Undo + and − first, then × and ÷.','Check by substituting the value back into the equation.','Trial and error works too, but can be slow.'],mis:'Changing only one side, or forgetting to change the sign when a term moves across (2y + 7 = 21 → 2y = 21 − 7).',sim:'unkn'};
CONCEPT.s7f.e=CONCEPT.s7f.e.concat(['Uma: 25p + 50 = 500 → p = 18, so 13 friends','Jahnavi & Sunita: 4000 + 650m = 5050 + 500m → m = 7','Bhaskara’s horses: 300 + 6x = 10x − 100 → x = ₹100']);
GEN.s7f=function(){const t=(window.__TS?pick(window.__TS):pick([0, 1, 2, 4, 8]));
 if(t===0){const x=rand(2,15),a=rand(2,9),b=rand(1,20),c=a*x+b;return mkQ('Solve: <b>'+a+'x + '+b+' = '+c+'</b>',x,[(c+b)/a%1?c-b:(c+b)/a,c-b,x+1].filter(v=>v!==x),'Subtract '+b+' from both sides: '+a+'x = '+(c-b)+'. Divide by '+a+': x = '+x+'.',a+'x + '+b+' = '+c+' → x = '+x);}
 if(t===1){const x=rand(1,12),a=rand(2,9),b=rand(1,15),c=a*x-b;return mkQ('Solve: <b>'+a+'x − '+b+' = '+c+'</b>',x,[(c-b)/a%1?c+b+1:(c-b)/a,c+b,x+2].filter(v=>v!==x),'Add '+b+' to both sides: '+a+'x = '+(c+b)+'. Divide by '+a+': x = '+x+'.',a+'x − '+b+' = '+c+' → x = '+x);}
 if(t===2){const y=rand(1,12),b=rand(2,5),a=b+rand(1,4),c=rand(1,9),d=(a-b)*y+c;return mkQ('Solve: <b>'+a+'y + '+c+' = '+b+'y + '+d+'</b>',y,[y+1,(d-c),(d+c)/(a+b)|0].filter(v=>v!==y),'Subtract '+b+'y: '+(a-b)+'y + '+c+' = '+d+'. Subtract '+c+': '+(a-b)+'y = '+(d-c)+'. y = '+y+'.','y = '+y);}
 if(t===3){const n=rand(5,60),S2=2*n+1;return mkQ('Matchstick triangles: position n uses 2n + 1 sticks. Which position uses <b>'+S2+'</b> sticks?',n,[S2/2|0,n+1,S2-1].filter(v=>v!==n),'2n + 1 = '+S2+' → 2n = '+(S2-1)+' → n = '+n+'.','Position '+n);}
 if(t===4){const a=rand(2,9),b=rand(2,9);return mkQ('Solve: <b>u ÷ '+a+' = '+b+'</b>',a*b,[a+b,b,a*b+a].filter(v=>v!==a*b),'Multiply both sides by '+a+': u = '+b+' × '+a+' = '+a*b+'.','u = '+a*b);}
 if(t===5){const R=pick([[500,25,50,5,'Uma: plates ₹25 each + ₹50 delivery, budget ₹500, family of 5. How many friends?',13],[2200,20,800,0,'Taxi: ₹800 a day + ₹20 per km. Total ₹2200. How many km?',70],[750,150,0,0,'Ramya gets ₹750 in equal numbers of ₹50 and ₹100 notes. How many of each?',5]]);return mkQ(R[4],R[5],[R[5]+5,R[5]-3,R[5]*2].filter(v=>v>0&&v!==R[5]),R[0]===500?'25p + 50 = 500 → p = 18 people; 18 − 5 = 13 friends.':R[0]===2200?'800 + 20k = 2200 → 20k = 1400 → k = 70.':'50n + 100n = 750 → 150n = 750 → n = 5.',''+R[5]);}
 if(t===6){const x=rand(2,15),F=4*x-4;return mkQ('Think of a number, subtract 3, multiply by 4, add 8. The answer is <b>'+F+'</b>. The number?',x,[F/4|0,x+3,x-1].filter(v=>v!==x),'The answer is 4x − 4. So 4x − 4 = '+F+' → 4x = '+(F+4)+' → x = '+x+'.','x = '+x);}
 if(t===7){const s=rand(10,40),d=2*rand(3,15),y=s,x=s+d;return mkQ('Two numbers add to <b>'+(x+y)+'</b>; one is <b>'+d+'</b> more than the other. The smaller?',y,[x,(x+y)/2|0,d].filter(v=>v!==y),'y + (y + '+d+') = '+(x+y)+' → 2y = '+(x+y-d)+' → y = '+y+'.','Smaller '+y+', larger '+x);}
 const x=rand(-6,9)||3,a=rand(2,6),b=rand(-9,9)||4,c=a*(x+b);return mkQ('Solve: <b>'+a+'(x + '+S(b)+') = '+c+'</b>',x,[x+b,c/a|0,x-1].filter(v=>v!==x),'Divide by '+a+': x + '+S(b)+' = '+c/a+'. Subtract '+S(b)+': x = '+x+'.','x = '+x);};
})();

// --- Class 6 Sem 1 · Ch 1 · Patterns in Mathematics: picture sequences (Tables 1–3), relations (1.5), shapes (1.6–1.7) ---
(()=>{const{SIMS,sv,T}=window.MM_SIM;if(!SIMS)return;
 const SEQ=[['Counting numbers',n=>n],['Odd numbers',n=>2*n-1],['Even numbers',n=>2*n],['Triangular numbers',n=>n*(n+1)/2],['Squares',n=>n*n],['Cubes',n=>n*n*n],['Powers of 2',n=>Math.pow(2,n-1)],['Virahanka numbers',n=>{let a=1,b=2;for(let i=1;i<n;i++){[a,b]=[b,a+b];}return a;}]];
 const COL=['#3a86ff','#ff5a5f','#10b981','#f59e0b','#8b5cf6','#ec4899','#0ea5e9','#84cc16'];
 const dot=(x,y,c,r)=>'<circle cx="'+x+'" cy="'+y+'" r="'+(r||6)+'" fill="'+c+'"/>';
 const cap=(s)=>T(200,222,s,'text-anchor="middle" font-size="15" font-weight="900" fill="#14313a"');
 const reg=(cx,cy,r,n,rot)=>{const p=[];for(let i=0;i<n;i++){const a=(rot||-Math.PI/2)+i*2*Math.PI/n;p.push([cx+r*Math.cos(a),cy+r*Math.sin(a)]);}return p;};
 const koch=(p,q,d)=>{if(!d)return[p];const dx=(q[0]-p[0])/3,dy=(q[1]-p[1])/3,a=[p[0]+dx,p[1]+dy],c=[p[0]+2*dx,p[1]+2*dy],ux=c[0]-a[0],uy=c[1]-a[1],cs=.5,sn=-Math.sqrt(3)/2,m=[a[0]+ux*cs-uy*sn,a[1]+ux*sn+uy*cs];return[].concat(koch(p,a,d-1),koch(a,m,d-1),koch(m,c,d-1),koch(c,q,d-1));};
 SIMS.seqpic={c:[{id:'m',l:'Explore (as in the textbook)',opts:['1.4 Pictures of sequences','1.5 Adding odd numbers','1.5 Adding up and down','1.6 Shape sequences'],v:0},
  {id:'s',l:'Sequence',opts:SEQ.map(x=>x[0]),v:3,show:V=>V.m===0},
  {id:'g',l:'Shape sequence',opts:['Regular polygons','Complete graphs','Stacked squares','Stacked triangles','Koch snowflake'],v:0,show:V=>V.m===3},
  {id:'n',l:'Term number',min:1,max:7,v:4,show:V=>V.m!==3||V.g!==4},{id:'k',l:'Step',min:0,max:3,v:1,show:V=>V.m===3&&V.g===4}],
 d:V=>{let b='';const n=V.n;
  if(V.m===0){const S=SEQ[V.s],c=COL[V.s];let vals=[];for(let i=1;i<=Math.min(n+2,8);i++)vals.push(S[1](i));
   const v=S[1](n);
   if(V.s===3){for(let r=0;r<n;r++)for(let j=0;j<=r;j++)b+=dot(200-r*10+j*20,30+r*22,c,7);}
   else if(V.s===4){const k=Math.min(26,170/n);for(let r=0;r<n;r++)for(let j=0;j<n;j++)b+=dot(200-(n-1)*k/2+j*k,30+r*k,c,Math.min(7,k/2.6));}
   else if(V.s===5){const k=Math.min(14,360/(n*n+n));const W=n*k+8;for(let z=0;z<n;z++){const x0=200-n*W/2+z*W+4;for(let r=0;r<n;r++)for(let j=0;j<n;j++)b+='<rect x="'+(x0+j*k)+'" y="'+(60+r*k)+'" width="'+(k-1.5)+'" height="'+(k-1.5)+'" fill="'+c+'"/>';}b+=T(200,48,n+' layers of '+n+' × '+n,'text-anchor="middle" font-size="13" fill="#475569"');}
   else if(V.s===1){for(let j=0;j<n;j++)b+=dot(150+j*20,170,c,7);for(let j=0;j<n-1;j++)b+=dot(150,170-(j+1)*20,c,7);}
   else if(V.s===2){for(let j=0;j<n;j++){b+=dot(130+j*22,150,c,7)+dot(130+j*22,172,c,7);}}
   else if(V.s===0){for(let j=0;j<n;j++)b+=dot(200-(n-1)*12+j*24,120,c,8);}
   else{const v2=Math.min(v,64),per=Math.ceil(Math.sqrt(v2));const k=Math.min(22,180/per);for(let i=0;i<v2;i++)b+=dot(200-(per-1)*k/2+(i%per)*k,30+Math.floor(i/per)*k,c,Math.min(7,k/2.6));}
   b+=T(200,200,S[0]+': '+vals.slice(0,Math.min(n,8)).join(', ')+' …','text-anchor="middle" font-size="13" fill="#475569"');
   b+=cap('Term '+n+' = '+v.toLocaleString('en-IN'));return sv(400,232,b);}
  if(V.m===1){const k=Math.min(26,170/n);for(let r=0;r<n;r++)for(let j=0;j<n;j++){const L=Math.max(r,j);b+=dot(200-(n-1)*k/2+j*k,24+r*k,COL[L%8],Math.min(8,k/2.4));}
   const odd=[];for(let i=1;i<=n;i++)odd.push(2*i-1);b+=T(200,200,'Each L-shape is the next odd number','text-anchor="middle" font-size="13" fill="#475569"');
   b+=cap(odd.join(' + ')+' = '+n*n+' = '+n+'²');return sv(400,232,b);}
  if(V.m===2){const k=Math.min(24,180/(2*n-1));const up=[];for(let i=1;i<=n;i++)up.push(i);const seq=up.concat(up.slice(0,-1).reverse());
   seq.forEach((h,j)=>{for(let r=0;r<h;r++)b+=dot(200-(2*n-2)*k/2+j*k,180-r*k,COL[(j<n?0:1)],Math.min(8,k/2.4));});
   b+=T(200,200,'Turn the staircase to make an '+n+' × '+n+' square','text-anchor="middle" font-size="13" fill="#475569"');
   b+=cap(seq.join(' + ')+' = '+n*n);return sv(400,232,b);}
  // shape sequences
  if(V.g===0){const s=n+2,P=reg(200,100,80,s);b+='<polygon points="'+P.map(p=>p.join(',')).join(' ')+'" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="3"/>';P.forEach(p=>b+=dot(p[0],p[1],'#ff5a5f',5));
   const N=['triangle','quadrilateral (square)','pentagon','hexagon','heptagon','octagon','nonagon','decagon','11-gon'];b+=cap('Regular '+N[s-3]+': '+s+' sides, '+s+' corners');return sv(400,232,b);}
  if(V.g===1){const s=n+1,P=reg(200,100,85,s);let L=0;for(let i=0;i<s;i++)for(let j=i+1;j<s;j++){L++;b+='<line x1="'+P[i][0]+'" y1="'+P[i][1]+'" x2="'+P[j][0]+'" y2="'+P[j][1]+'" stroke="#8b5cf6" stroke-width="2.5"/>';}P.forEach(p=>b+=dot(p[0],p[1],'#14313a',6));
   b+=cap('K'+s+': '+s+' dots, '+L+' lines (triangular number)');return sv(400,232,b);}
  if(V.g===2){const k=Math.min(28,170/n);for(let r=0;r<n;r++)for(let j=0;j<n;j++)b+='<rect x="'+(200-n*k/2+j*k)+'" y="'+(20+r*k)+'" width="'+k+'" height="'+k+'" fill="#fde68a" stroke="#b45309" stroke-width="2"/>';
   b+=cap(n+' × '+n+' = '+n*n+' little squares');return sv(400,232,b);}
  if(V.g===3){const h=Math.min(34,180/n),w=h*1.15;for(let r=0;r<n;r++){for(let j=0;j<=r;j++){const x=200-r*w/2+j*w,y=15+r*h;b+='<polygon points="'+x+','+y+' '+(x-w/2)+','+(y+h)+' '+(x+w/2)+','+(y+h)+'" fill="#a7f3d0" stroke="#047857" stroke-width="1.5"/>';if(j<r)b+='<polygon points="'+x+','+y+' '+(x+w)+','+y+' '+(x+w/2)+','+(y+h)+'" fill="#fecaca" stroke="#047857" stroke-width="1.5"/>';}}
   const rows=[];for(let i=1;i<=n;i++)rows.push(2*i-1);b+=cap(rows.join(' + ')+' = '+n*n+' little triangles');return sv(400,232,b);}
  const P=reg(200,112,88,3,-Math.PI/2);let pts=[];for(let i=0;i<3;i++)pts=pts.concat(koch(P[i],P[(i+1)%3],V.k));
  b+='<polygon points="'+pts.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' ')+'" fill="#e0f2fe" stroke="#0369a1" stroke-width="1.6"/>';
  b+=cap('Step '+(V.k+1)+': '+3*Math.pow(4,V.k)+' line segments (3 × 4'+'⁰¹²³'[V.k]+')');return sv(400,232,b);}};
 const _d=SIMS.seqpic.d,INF=['Table 2: each sequence drawn with dots. Draw the next picture yourself!','1 + 3 + 5 + … : every new L-shape adds the next odd number, so the total is always a square.','Go up to n and back down: the staircase rearranges into an n × n square.',''],SH=['Sides 3, 4, 5, 6 … : counting numbers from 3. Regular = equal sides and equal angles.','Lines 1, 3, 6, 10, 15 … : triangular numbers.','1, 4, 9, 16 … : square numbers.','Rows have 1, 3, 5, 7 … triangles, so the total is a square number.','Each segment becomes 4 smaller ones: 3, 12, 48, 192 … (3 × powers of 4).'];
 SIMS.seqpic.d=V=>[_d(V),'<p>'+(V.m===3?SH[V.g]:INF[V.m])+'</p>'];
})();
(()=>{const{GEN,CONCEPT,mkQ,rand,pick}=window.MM_SIM;if(!GEN)return;
CONCEPT.c6c={t:'Patterns in Mathematics (Ch 1)',te:'గణితంలో అమరికలు',p:['A pattern repeats or grows in a regular way and helps us predict what comes next.','Table 1: counting 1, 2, 3 … · odd 1, 3, 5 … · even 2, 4, 6 … · triangular 1, 3, 6, 10 … · squares 1, 4, 9, 16 … · cubes 1, 8, 27, 64 …','Virahanka numbers 1, 2, 3, 5, 8, 13 … (each = sum of the two before) · powers of 2: 1, 2, 4, 8 … · powers of 3: 1, 3, 9, 27 …','Adding odd numbers gives squares: 1 + 3 + 5 + 7 = 16 = 4².','Adding up and down gives squares: 1 + 2 + 3 + 2 + 1 = 9 = 3².','Shapes: regular polygons have 3, 4, 5 … sides; complete graphs have 1, 3, 6, 10 … lines; stacked squares and stacked triangles give 1, 4, 9, 16 …; the Koch snowflake has 3, 12, 48 … segments.'],
 e:['1, 4, 9, 16, ? → 5 × 5 = 25','1 + 3 + 5 + 7 + 9 = 25 = 5²','1 + 2 + 3 + 4 + 3 + 2 + 1 = 16','3 + 6 = 9, 6 + 10 = 16 (triangular + next triangular = square)','1 + 2 + 4 + 8 = 15, 15 + 1 = 16 (power of 2)'],
 steps:['Find the difference between neighbouring numbers.','Is the difference the same (+2, +3), growing (+2, +3, +4), or do the numbers multiply (×2, ×3)?','Check for special sequences: squares, cubes, triangular, Virahanka.','Draw a picture: dots in a line, triangle, square or cube.','Continue the rule to find the next number.'],
 mis:'Using only the last difference for squares and triangular numbers (the difference itself grows), or adding instead of multiplying for powers of 2.',sim:'seqpic'};
const SQ=[['Counting numbers',n=>n],['Odd numbers',n=>2*n-1],['Even numbers',n=>2*n],['Triangular numbers',n=>n*(n+1)/2],['Squares',n=>n*n],['Cubes',n=>n*n*n],['Virahanka numbers',n=>{let a=1,b=2;for(let i=1;i<n;i++){[a,b]=[b,a+b];}return a;}],['Powers of 2',n=>Math.pow(2,n-1)],['Powers of 3',n=>Math.pow(3,n-1)]];
const PN=['Triangle','Quadrilateral','Pentagon','Hexagon','Heptagon','Octagon','Nonagon','Decagon'];
GEN.c6c=function(){const t=(window.__TS?pick(window.__TS):pick([0,2,3,4,5,6,7,8,10,11,12]));
 if(t===0){const i=rand(0,8),S=SQ[i],k=rand(1,i===5||i===8?2:4),seq=[0,1,2,3].map(j=>S[1](k+j)),nx=S[1](k+4),d=seq[3]-seq[2];return mkQ('Next number: <b>'+seq.join(', ')+', ?</b>',nx,[seq[3]+d,nx+1,nx-1,seq[3]*2,nx+d].filter(v=>v!==nx&&v>0),'These are '+S[0].toLowerCase()+'. The next one is '+nx+'.',S[0]+': after '+seq[3]+' comes '+nx);}
 if(t===1){const i=rand(1,8),S=SQ[i],seq=[1,2,3,4,5].map(j=>S[1](j));const others=SQ.filter((x,j)=>j!==i&&j!==0).map(x=>x[0]);return mkQ('Which sequence is this? <b>'+seq.join(', ')+' …</b>',S[0],others.sort(()=>Math.random()-.5).slice(0,3),seq.join(', ')+' … are '+S[0].toLowerCase()+'.',seq.join(', ')+' = '+S[0]);}
 if(t===2){const n=rand(3,8),odd=[];for(let i=1;i<=n;i++)odd.push(2*i-1);return mkQ('Add: <b>'+odd.join(' + ')+'</b> = ?',n*n,[n*n+n,(n+1)*(n+1),n*n-1,2*n*n],'Adding the first '+n+' odd numbers gives '+n+' × '+n+' = '+n*n+'.','First '+n+' odd numbers add to '+n+'² = '+n*n);}
 if(t===3){const n=pick([10,20,100]);return mkQ('Sum of the <b>first '+n+' odd numbers</b> = ?',n*n,[n*2,n*(n+1)/2,n*n*2,(n-1)*(n-1)],'The sum of the first n odd numbers is n × n. '+n+' × '+n+' = '+n*n+'.','First '+n+' odd numbers → '+n+' × '+n+' = '+(n*n).toLocaleString('en-IN'));}
 if(t===4){const n=rand(3,7),up=[];for(let i=1;i<=n;i++)up.push(i);const s=up.concat(up.slice(0,-1).reverse());return mkQ('Add up and down: <b>'+s.join(' + ')+'</b> = ?',n*n,[n*(n+1)/2,(n+1)*(n+1),n*n+n,n*n-n],'Up to '+n+' and back down gives '+n+' × '+n+' = '+n*n+'.','Up and down to '+n+' → '+n+'² = '+n*n);}
 if(t===5){const n=rand(4,10),up=[];for(let i=1;i<=n;i++)up.push(i);const v=n*(n+1)/2;return mkQ('Add: <b>'+up.join(' + ')+'</b> = ?',v,[n*n,v+n,v-1,v+1],'Adding counting numbers gives triangular numbers: '+v+'.','1 + 2 + … + '+n+' = '+v+' (triangular)');}
 if(t===6){const k=rand(1,7),a=k*(k+1)/2,b=(k+1)*(k+2)/2;return mkQ('Add two triangular numbers: <b>'+a+' + '+b+'</b> = ?',a+b,[a+b+1,a+b-1,b*2,(k+2)*(k+2)].filter(v=>v!==a+b),'Two consecutive triangular numbers make a square: '+a+' + '+b+' = '+(a+b)+' = '+(k+1)+'².',a+' + '+b+' = '+(k+1)+'² = '+(a+b));}
 if(t===7){const n=rand(3,7),P=[];for(let i=0;i<n;i++)P.push(Math.pow(2,i));const v=Math.pow(2,n)-1;return (Math.random()<.5?mkQ('Add: <b>'+P.join(' + ')+'</b> = ?',v,[v+1,v-1,Math.pow(2,n-1)*3,v+2],'Adding powers of 2 gives one less than the next power of 2: '+v+' = '+(v+1)+' − 1.',P.join(' + ')+' = '+v):mkQ('<b>'+P.join(' + ')+' + 1</b> = ?',v+1,[v,v+2,(v+1)*2,v-1],'Powers of 2 added up, plus 1, give the next power of 2: '+(v+1)+'.',P.join(' + ')+' + 1 = '+(v+1)));}
 if(t===8){const k=rand(1,6),tr=k*(k+1)/2,v=6*tr+1;return mkQ('6 × (triangular number <b>'+tr+'</b>) + 1 = ?',v,[6*tr,v+6,6*(tr+1),v-2].filter(x=>x!==v),'6 × '+tr+' = '+6*tr+', plus 1 = '+v+'. These are hexagonal numbers: 1, 7, 19, 37, 61 …','6 × '+tr+' + 1 = '+v+' (hexagonal)');}
 if(t===9){if(Math.random()<.5){const s=rand(3,10);return mkQ('How many sides does a regular <b>'+PN[s-3].toLowerCase()+'</b> have?',s,[s+1,s-1,s+2].filter(v=>v>=3),'Regular polygons: triangle 3, quadrilateral 4, pentagon 5, hexagon 6, heptagon 7, octagon 8, nonagon 9, decagon 10.',PN[s-3]+' → '+s+' sides');}
  const s=rand(3,10);return mkQ('Which regular polygon has <b>'+s+' sides</b>?',PN[s-3],PN.filter((x,i)=>i!==s-3),'The number of sides gives the name: '+s+' sides → '+PN[s-3].toLowerCase()+'.',s+' sides → '+PN[s-3]);}
 if(t===10){const d=rand(3,7),v=d*(d-1)/2;return mkQ('Complete graph <b>K'+d+'</b>: '+d+' dots, every pair joined. How many lines?',v,[d,d*(d-1),v+1,v-1].filter(x=>x!==v&&x>0),'Lines in complete graphs: K2 = 1, K3 = 3, K4 = 6, K5 = 10, K6 = 15 — triangular numbers.','K'+d+' → '+v+' lines');}
 if(t===11){if(Math.random()<.5){const n=rand(3,9);return mkQ('Stacked '+pick(['squares','triangles'])+': shape number <b>'+n+'</b> has how many little pieces?',n*n,[n*(n+1)/2,n*2,(n+1)*(n+1),n*n-1],'Stacked squares and stacked triangles both give square numbers: '+n+' × '+n+' = '+n*n+'.','Shape '+n+' → '+n*n);}
  const k=rand(2,4),v=3*Math.pow(4,k),seq=[0,1,2,3,4].map(j=>3*Math.pow(4,j));return mkQ('Koch snowflake line segments: <b>'+seq.slice(0,k).join(', ')+', ?</b>',v,[v*2,seq[k-1]+3,v*3,seq[k-1]*2],'Each segment becomes 4 segments: 3, 12, 48, 192 … (3 × powers of 4).','Step '+(k+1)+' → '+v+' segments');}
 const i=rand(4,8),a=SQ[6][1](i),b=SQ[6][1](i+1);return mkQ('Virahanka numbers: <b>…, '+a+', '+b+', ?</b>',a+b,[a*2,b+1,b*2,a+b+1],'Each Virahanka number is the sum of the two before it: '+a+' + '+b+' = '+(a+b)+'.',a+' + '+b+' = '+(a+b));};
})();


// --- Class 6 Sem 1 · Ch 2 · Lines and Angles: points, segments, lines, rays, angles, degrees, clock, straight line ---
(()=>{const{SIMS,sv,T}=window.MM_SIM;if(!SIMS)return;
 const R=Math.PI/180,P=(cx,cy,r,a)=>[cx+r*Math.cos(-a*R),cy+r*Math.sin(-a*R)];
 const ln=(a,b,c,w,ex)=>'<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" stroke="'+c+'" stroke-width="'+(w||4)+'" stroke-linecap="round" '+(ex||'')+'/>';
 const dt=(p,c,r)=>'<circle cx="'+p[0]+'" cy="'+p[1]+'" r="'+(r||6)+'" fill="'+(c||'#14313a')+'"/>';
 const lb=(p,s,c)=>T(p[0],p[1],s,'text-anchor="middle" font-size="16" font-weight="800" fill="'+(c||'#14313a')+'"');
 const arc=(cx,cy,r,a1,a2,c)=>{const s=P(cx,cy,r,a1),e=P(cx,cy,r,a2),big=(a2-a1)>180?1:0;return '<path d="M'+cx+','+cy+' L'+s[0]+','+s[1]+' A'+r+','+r+' 0 '+big+' 0 '+e[0]+','+e[1]+' Z" fill="'+c+'" opacity=".35"/>';};
 const arr='<defs><marker id="ah6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#1d4ed8"/></marker></defs>';
 const cap=s=>T(200,222,s,'text-anchor="middle" font-size="15" font-weight="900" fill="#14313a"');
 const typ=d=>d<90?'acute':d===90?'right':d<180?'obtuse':d===180?'straight':d<360?'reflex':'full turn';
 const TC={acute:'#10b981',right:'#f59e0b',obtuse:'#3a86ff',straight:'#8b5cf6',reflex:'#ec4899','full turn':'#ef4444'};
 const NL=['point','line segment','line','ray'];
 SIMS.lines2={c:[{id:'m',l:'Explore (as in the textbook)',opts:['2.1–2.4 Point, segment, line, ray','2.5–2.11 Angle and its measure','Clock angles (Figure it Out 2.7)','Angles on a straight line','Lines through points'],v:1},
  {id:'f',l:'Figure',opts:['Point','Line segment','Line','Ray'],v:3,show:V=>V.m===0},
  {id:'a',l:'Turn the arm (degrees)',min:0,max:360,s:5,v:60,show:V=>V.m===1},
  {id:'h',l:'Time (o’clock)',min:1,max:12,v:2,show:V=>V.m===2},
  {id:'x',l:'∠TER (degrees)',min:10,max:170,s:5,v:80,show:V=>V.m===3},
  {id:'n',l:'Number of points (no three on one line)',min:2,max:6,v:4,show:V=>V.m===4}],
 d:V=>{let b=arr,info='';
  if(V.m===0){const A=[110,110],B=[290,110];
   if(V.f===0){b+=dt([200,110],'#ef4444',7)+lb([200,90],'P');info='A point shows an exact place. It has no length, breadth or height. Name it with a capital letter: point P.';b+=cap('Point P');}
   if(V.f===1){b+=ln(A,B,'#1d4ed8')+dt(A)+dt(B)+lb([110,90],'A')+lb([290,90],'B');info='A line segment is the shortest path from A to B. It has two end points: segment AB (or BA).';b+=cap('Line segment AB: 2 end points');}
   if(V.f===2){b+=ln([40,110],[360,110],'#1d4ed8',4,'marker-start="url(#ah6)" marker-end="url(#ah6)"')+dt(A)+dt(B)+lb([110,90],'A')+lb([290,90],'B');info='A line goes on forever in both directions. Only one line passes through two points A and B.';b+=cap('Line AB: no end points');}
   if(V.f===3){b+=ln(A,[360,110],'#1d4ed8',4,'marker-end="url(#ah6)"')+dt(A)+dt(B)+lb([110,90],'A')+lb([290,90],'P');info='A ray starts at one point and goes on endlessly in one direction, like sun rays. Ray AP starts at A.';b+=cap('Ray AP: 1 starting point');}
   return [sv(400,232,b),'<p>'+info+'</p>'];}
  if(V.m===1){const a=V.a,O=[200,110],t=typ(a),c=TC[t];if(a>0)b+=arc(200,110,32,0,Math.min(a,359.9),c);b+=ln(O,P(200,110,85,0),'#14313a')+ln(O,P(200,110,85,a),c)+dt(O)+lb(P(200,116,22,a/2+180),'O')+lb(P(200,116,98,-5),'A')+lb(P(200,116,98,a+5),'B');
   const fr=a===90?' = quarter turn':a===180?' = half turn':a===270?' = three-quarter turn':a===360?' = full turn':'';
   return [sv(400,232,b+cap('∠AOB = '+a+'° · '+t+fr)),'<p>Acute: less than 90° · Right: 90° · Obtuse: between 90° and 180° · Straight: 180° · Reflex: between 180° and 360° · Full turn: 360°.</p>'];}
  if(V.m===2){const C=[200,110],h=V.h,ang=h*30,sm=Math.min(ang,360-ang);b+='<circle cx="200" cy="110" r="92" fill="#fff" stroke="#14313a" stroke-width="4"/>';
   for(let i=1;i<=12;i++){const p=P(200,110,76,90-i*30);b+=T(p[0],p[1]+5,i,'text-anchor="middle" font-size="14" font-weight="800" fill="#475569"');}
   b+=ang<=180?arc(200,110,40,90-ang,90,TC[typ(sm)]):arc(200,110,40,90,450-ang,TC[typ(sm)]);
   const mn=P(200,110,70,90),hr=P(200,110,50,90-ang);b+=ln(C,mn,'#14313a',4)+ln(C,hr,'#ef4444',6)+dt(C,'#14313a',5);
   return [sv(400,232,b+cap(h+' o’clock: '+sm+'° ('+typ(sm)+')')),'<p>The 12 numbers split 360° into 12 equal parts, so each hour mark is 360° ÷ 12 = 30°. At '+h+' o’clock the hands are '+Math.min(h,12-h)+' × 30° = '+sm+'° apart.</p>'];}
  if(V.m===3){const x=V.x,E=[200,160];b+=arc(200,160,40,0,x,'#10b981')+arc(200,160,55,x,180,'#3a86ff');
   b+=ln([40,160],[360,160],'#14313a',4)+ln(E,P(200,160,130,x),'#ef4444')+dt(E)+lb([200,190],'E')+lb([360,185],'R')+lb([40,185],'B')+lb(P(200,160,145,x),'T');
   return [sv(400,232,b+cap('∠TER = '+x+'°, so ∠BET = 180° − '+x+'° = '+(180-x)+'°')),'<p>∠REB is a straight angle = 180°. The two angles on a straight line add up to 180°.</p>'];}
  const n=V.n,pts=[];for(let i=0;i<n;i++){const a=90+i*360/n;pts.push(P(200,105,80,a));}let L=0;
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){L++;const dx=pts[j][0]-pts[i][0],dy=pts[j][1]-pts[i][1],k=.1;b+=ln([pts[i][0]-dx*k,pts[i][1]-dy*k],[pts[j][0]+dx*k,pts[j][1]+dy*k],'#8b5cf6',2.5);}
  const N='ABCDEF';pts.forEach((p,i)=>{b+=dt(p,'#14313a',7)+lb([p[0]+(p[0]>=200?14:-14),p[1]-8],N[i]);});
  return [sv(400,232,b+cap(n+' points → '+L+' lines')),'<p>Exactly one line passes through two points. With '+n+' points (no three on one line) every pair gives a line: '+L+' lines. Through one point, countless lines can be drawn.</p>'];}};
})();
(()=>{const{GEN,CONCEPT,mkQ,rand,pick}=window.MM_SIM;if(!GEN)return;const G0=GEN.c6a;if(!G0)return;
CONCEPT.c6a={t:'Lines and Angles (Ch 2)',te:'రేఖలు మరియు కోణాలు',p:['A point shows an exact place. A line segment AB has 2 end points. A line goes on forever both ways. A ray starts at one point and goes on in one direction.','Through 2 points exactly one line can be drawn; through 1 point countless lines.','An angle is made by two rays with a common starting point (the vertex). In ∠DBE the vertex B is the middle letter; BD and BE are the arms.','The size of an angle is the amount of turn. Full turn = 360°, half turn (straight angle) = 180°, quarter turn (right angle) = 90°.','Acute: less than 90° · Right: 90° · Obtuse: between 90° and 180° · Straight: 180° · Reflex: between 180° and 360°.','Angles on a straight line add up to 180°. The three angles of a triangle also add up to 180°.'],
 e:['1 o’clock: hands 30° apart; 3 o’clock: 90°; 6 o’clock: 180°','∠TER = 80° → ∠BET = 180° − 80° = 100°','Ashoka Chakra: 24 spokes → 360° ÷ 24 = 15° between two spokes','Bisect 90° → two angles of 45°'],
 steps:['Find the vertex (where the two arms meet).','Compare the angle with a right angle (the corner of a book).','Less than 90° → acute; exactly 90° → right; between 90° and 180° → obtuse.','180° → straight; more than 180° → reflex.','For a missing angle on a straight line, subtract from 180°; in a full turn, subtract from 360°.'],
 mis:'Thinking longer arms make a bigger angle — the angle depends only on the turn, not on the length of the arms. Also reading the wrong scale of the protractor.',sim:'lines2'};
const TY=['Acute','Right','Obtuse','Straight','Reflex'],ty=d=>d<90?0:d===90?1:d<180?2:d===180?3:4;
GEN.c6a=function(){const t=(window.__TS?pick(window.__TS):pick([0,0,1,2,3,4,5,6,10,11,12,13]));
 if(t===0)return G0();
 if(t===1){const d=pick([rand(1,17)*5,90,rand(19,35)*5,180,rand(37,71)*5]);const k=ty(d);return mkQ('<b>'+d+'°</b> is which type of angle?',TY[k],TY.filter((x,i)=>i!==k),d+'°: '+['less than 90°','exactly 90°','between 90° and 180°','exactly 180°','between 180° and 360°'][k]+' → '+TY[k].toLowerCase()+' angle.',d+'° → '+TY[k]);}
 if(t===2){const F=[['a quarter turn',90],['a half turn',180],['three-quarters of a turn',270],['a full turn',360],['half of a quarter turn',45],['one-third of a turn',120],['one-sixth of a turn',60]],f=pick(F);return mkQ('How many degrees in <b>'+f[0]+'</b>?',f[1]+'°',[90,180,270,360,45,60,120].filter(v=>v!==f[1]).map(v=>v+'°'),'A full turn is 360°, so '+f[0]+' is '+f[1]+'°.',f[0]+' = '+f[1]+'°');}
 if(t===3){const x=rand(2,34)*5;return mkQ('Two angles on a straight line. One is <b>'+x+'°</b>. The other = ?',(180-x)+'°',[(90-x>0?90-x:x+20),360-x,180-x+10,180-x-10].filter(v=>v>0&&v!==180-x).map(v=>v+'°'),'A straight angle is 180°: 180° − '+x+'° = '+(180-x)+'°.','180° − '+x+'° = '+(180-x)+'°');}
 if(t===4){const x=rand(1,17)*5;return mkQ('A right angle is split into two. One part is <b>'+x+'°</b>. The other = ?',(90-x)+'°',[180-x,90-x+10,x,90+x].filter(v=>v>0&&v!==90-x).map(v=>v+'°'),'A right angle is 90°: 90° − '+x+'° = '+(90-x)+'°.','90° − '+x+'° = '+(90-x)+'°');}
 if(t===5){const h=rand(1,11),s=Math.min(h,12-h)*30;return mkQ('Angle between the clock hands at <b>'+h+' o’clock</b>?',s+'°',[s+30,Math.abs(s-30)||60,h*10,360-s].filter(v=>v!==s&&v>0).map(v=>v+'°'),'Each hour mark is 360° ÷ 12 = 30°. At '+h+' o’clock: '+Math.min(h,12-h)+' × 30° = '+s+'°.',h+' o’clock → '+s+'°');}
 if(t===6){const n=pick([4,6,8,10,12,24,36]),v=360/n;return mkQ('A wheel has <b>'+n+'</b> equal spokes. Angle between two spokes next to each other?',v+'°',[v*2,v+5,180/n,n].filter(x=>x!==v&&x>0).map(x=>(Number.isInteger(x)?x:x.toFixed(1))+'°'),'The spokes share a full turn of 360° equally: 360° ÷ '+n+' = '+v+'°.'+(n===24?' (Ashoka Chakra)':''),'360° ÷ '+n+' = '+v+'°');}
 if(t===7){const L=pick(['PQR','ABC','DBE','XOY','TIN','LMN','RST']);return mkQ('In <b>∠'+L+'</b>, the vertex is?',L[1],[L[0],L[2],pick(['O','Z','K'].filter(c=>!L.includes(c)))],'The vertex is always the middle letter: ∠'+L+' has vertex '+L[1]+'. The arms are '+L[1]+L[0]+' and '+L[1]+L[2]+'.','∠'+L+' → vertex '+L[1]);}
 if(t===8){const F=[['lines through <b>one point</b>','Countless',['1','2','0']],['lines through <b>two points</b>','1',['2','Countless','0']],['lines through <b>3 points</b> not on one line','3',['1','6','2']],['lines through <b>4 points</b>, no three on one line','6',['4','8','3']],['lines through <b>5 points</b>, no three on one line','10',['5','8','15']]],f=pick(F);return mkQ('How many '+f[0]+'?',f[1],f[2],'Exactly one line passes through two points. Through one point countless lines pass. With more points, count every pair: 3, 6, 10 …',f[0].replace(/<\/?b>/g,'')+' → '+f[1]);}
 if(t===9){const F=[['A line segment has how many end points?','2',['1','0','Countless']],['A ray has how many starting points?','1',['2','0','Countless']],['A line has how many end points?','0',['1','2','3']],['A point has length?','No',['Yes, 1 cm','Yes, 1 mm','Yes, very long']],['Which goes on forever in both directions?','Line',['Ray','Line segment','Point']],['Which starts at a point and goes on in one direction?','Ray',['Line','Line segment','Point']],['Which has two end points?','Line segment',['Line','Ray','Point']]],f=pick(F);return mkQ(f[0],f[1],f[2],'Point: an exact place · Line segment: 2 end points · Ray: 1 starting point, goes on one way · Line: goes on both ways, no end points.',f[0]+' → '+f[1]);}
 if(t===10){const a=rand(6,14)*5,b=rand(6,14)*5,c=180-a-b;return mkQ('A triangle has angles <b>'+a+'°</b> and <b>'+b+'°</b>. The third angle = ?',c+'°',[c+10,360-a-b,90-Math.min(a,b)>0?c-10:c+20].filter(v=>v>0&&v!==c).map(v=>v+'°'),'The three angles of a triangle add up to 180°: 180° − '+a+'° − '+b+'° = '+c+'°.','180° − '+(a+b)+'° = '+c+'°');}
 if(t===11){const x=rand(4,34)*5;return mkQ('An angle is <b>'+x+'°</b>. The rest of the full turn (reflex angle) = ?',(360-x)+'°',[180-x,360-x+10,360-x-10,x+180].filter(v=>v>0&&v!==360-x).map(v=>v+'°'),'A full turn is 360°: 360° − '+x+'° = '+(360-x)+'°.','360° − '+x+'° = '+(360-x)+'°');}
 if(t===12){const x=pick([20,30,40,50,60,70,80,90,100,120,140,160,180]);return mkQ('The bisector cuts <b>'+x+'°</b> into two equal angles. Each = ?',(x/2)+'°',[x*2,x/2+10,x,x/2-5].filter(v=>v>0&&v!==x/2).map(v=>v+'°'),'Bisect = cut into two equal parts: '+x+'° ÷ 2 = '+x/2+'°.',x+'° ÷ 2 = '+x/2+'°');}
 const x=rand(3,20)*5,k=rand(2,Math.min(5,Math.floor(355/x))),v=x*k,j=ty(v);return mkQ('<b>'+x+'° × '+k+' = '+v+'°</b>. What type of angle is it?',TY[j],TY.filter((y,i)=>i!==j),x+'° × '+k+' = '+v+'°, which is '+TY[j].toLowerCase()+'.',v+'° → '+TY[j]);};
})();


// --- Class 6 Sem 1 · Ch 3 · Number Play: taller neighbours, supercells, digit sums, palindromes, Kaprekar, Collatz ---
(()=>{const{SIMS,sv,T}=window.MM_SIM;if(!SIMS)return;
 const f=n=>Number(n).toLocaleString('en-IN'),rev=n=>+String(n).split('').reverse().join(''),pal=n=>String(n)===String(n).split('').reverse().join('');
 const cap=s=>T(200,222,s,'text-anchor="middle" font-size="15" font-weight="900" fill="#14313a"');
 const box=(x,y,w,h,fill,txt,tc,fs)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="8" fill="'+fill+'" stroke="#14313a" stroke-width="1.5"/>'+T(x+w/2,y+h/2+5,txt,'text-anchor="middle" font-size="'+(fs||14)+'" font-weight="800" fill="'+(tc||'#14313a')+'"');
 const ARR=[[3,5,1,4,2],[1,2,3,4,5],[5,4,3,2,1],[2,5,1,4,3],[4,1,5,2,3],[1,5,2,4,3],[3,1,5,2,4]];
 SIMS.nplay3={c:[{id:'m',l:'Explore (as in the textbook)',opts:['3.1 Taller neighbours','3.3 Supercells','3.5 Reverse and add','3.7 Kaprekar 6174','3.11 Collatz'],v:2},
  {id:'r',l:'Arrangement',min:1,max:7,v:1,show:V=>V.m===0},
  {id:'t',l:'Table',min:1,max:4,v:1,show:V=>V.m===1},
  {id:'a',l:'Start number',min:10,max:99,v:39,show:V=>V.m===2},
  {id:'k',l:'Start number (4 digits)',min:1000,max:9998,s:7,v:6382,show:V=>V.m===3},
  {id:'c',l:'Start number',min:2,max:40,v:12,show:V=>V.m===4}],
 d:V=>{let b='';
  if(V.m===0){const h=ARR[V.r-1],say=h.map((x,i)=>(i>0&&h[i-1]>x?1:0)+(i<4&&h[i+1]>x?1:0));
   h.forEach((x,i)=>{const X=60+i*70,H=30+x*20;b+='<circle cx="'+(X+20)+'" cy="'+(190-H-12)+'" r="12" fill="#fcd34d"/>'+'<rect x="'+(X+6)+'" y="'+(190-H)+'" width="28" height="'+H+'" rx="8" fill="#3a86ff"/>'+T(X+20,190-H-32,say[i],'text-anchor="middle" font-size="22" font-weight="900" fill="#ef4444"');});
   b+='<line x1="40" y1="190" x2="380" y2="190" stroke="#14313a" stroke-width="3"/>';
   return [sv(400,232,b+cap('Each child says: '+say.join(', '))),'<p>Each child says how many of their neighbours are taller: 0, 1 or 2. Children at the ends have only one neighbour, so they can never say 2.</p>'];}
  if(V.m===1){const TB=[[43,79,75,63,10,29,28,34],[200,577,626,345,790,694,109,198],[6828,670,9435,3780,3708,7308,8000,5583],[1234,4321,2143,3412,1432,4123,2341,3214]][V.t-1];const sup=TB.map((x,i)=>(i===0||TB[i-1]<x)&&(i===TB.length-1||TB[i+1]<x));
   TB.forEach((x,i)=>{b+=box(8+i*48,80,46,44,sup[i]?'#fde68a':'#fff',f(x),'#14313a',x>999?10.5:14);});
   return [sv(400,232,b+cap('Supercells: '+TB.filter((x,i)=>sup[i]).map(f).join(', '))),'<p>A cell is a supercell if its number is larger than the numbers in the cells next to it. The largest number is always a supercell.</p>'];}
  if(V.m===2){let n=V.a,st=[];for(let i=0;i<8&&!pal(n);i++){st.push(n+' + '+rev(n)+' = '+(n+rev(n)));n=n+rev(n);}
   if(pal(V.a))st=[V.a+' is already a palindrome'];
   st.forEach((s,i)=>b+=T(200,30+i*22,s,'text-anchor="middle" font-size="15" font-weight="700" fill="#334155"'));
   const done=pal(n);return [sv(400,232,b+cap(done?'Palindrome reached: '+f(n)+' ('+(pal(V.a)?0:st.length)+' step'+(st.length===1?'':'s')+')':'Not yet a palindrome after 8 steps… keep going!')),'<p>Reverse the digits and add. Stop when you get a palindrome (a number that reads the same both ways, like 121).</p>'];}
  if(V.m===3){let n=V.k;const ds=String(n).split('');if(new Set(ds).size<2)return [sv(400,232,cap('Use at least two different digits')),''];
   const st=[];for(let i=0;i<7&&n!==6174;i++){const s=String(n).padStart(4,'0').split('').sort(),B=+s.join(''),A=+s.slice().reverse().join('');st.push(A+' − '+String(B).padStart(4,'0')+' = '+(A-B));n=A-B;}
   st.forEach((s,i)=>b+=T(200,30+i*24,s,'text-anchor="middle" font-size="15" font-weight="700" fill="'+(s.endsWith('6174')?'#dc2626':'#334155')+'"'));
   return [sv(400,232,b+cap(V.k+' reaches 6174 in '+st.length+' round'+(st.length===1?'':'s'))),'<p>Largest number from the digits (A) − smallest number (B) = C. Repeat with C. You always reach 6174, the Kaprekar constant (D. R. Kaprekar, 1949).</p>'];}
  let n=V.c;const sq=[n];while(n!==1&&sq.length<500){n=n%2?3*n+1:n/2;sq.push(n);}
  const mx=Math.max(...sq),w=Math.min(24,380/sq.length);const sc=x=>Math.sqrt(x/mx);sq.forEach((x,i)=>{const H=Math.max(3,sc(x)*150);b+='<rect x="'+(10+i*w)+'" y="'+(175-H)+'" width="'+Math.max(1,w-(w>4?2:0.5))+'" height="'+H+'" fill="'+(x%2?'#f59e0b':'#3a86ff')+'"/>';});
  b+=T(200,196,sq.slice(0,14).join(', ')+(sq.length>14?', …':''),'text-anchor="middle" font-size="12" fill="#475569"');
  return [sv(400,232,b+cap(V.c+' reaches 1 after '+(sq.length-1)+' steps (highest '+f(mx)+')')),'<p>Even → take half (blue). Odd → × 3 + 1 (orange). Collatz (1937) guessed every start reaches 1. Nobody has proved it yet!</p>'];}};
})();
(()=>{const{GEN,CONCEPT,GAMES,mkQ,rand,pick}=window.MM_SIM;if(!GEN)return;
 if(GAMES&&GAMES.c6e)GAMES.c6e.title='Number Play Arrows';
CONCEPT.c6e={t:'Number Play (Ch 3)',te:'సంఖ్యలతో ఆట',p:['Taller neighbours: each child says how many neighbours are taller (0, 1 or 2).','Supercell: a number larger than all the numbers next to it. The largest number is always a supercell.','Digit sum: add all the digits (4534 → 4 + 5 + 3 + 4 = 16). There are 9 one-digit, 90 two-digit and 900 three-digit numbers.','Palindrome: reads the same both ways (66, 848, 12321). Reverse and add (39 + 93 = 132, 132 + 231 = 363) usually reaches a palindrome.','Kaprekar: largest − smallest number from the 4 digits, repeated, always reaches 6174.','Collatz: even → half, odd → × 3 + 1. Every start tried so far reaches 1 (still unsolved!).'],
 e:['4534 → digit sum 16 → 1 + 6 = 7','Smallest number with digit sum 14 → 59','6382 → 8632 − 2368 = 6264 → 6642 − 2466 = 4176 → 7641 − 1467 = 6174','12 → 6 → 3 → 10 → 5 → 16 → 8 → 4 → 2 → 1','Smallest 5-digit palindrome 10,001; largest 99,999'],
 steps:['Read the rule carefully (neighbours, digits, reverse, largest − smallest, half or × 3 + 1).','Work one step at a time and write each answer.','Check: is it a palindrome? Is it 6174? Is it 1?','Look for the pattern and explain why it happens.'],
 mis:'Forgetting that the end cells/children have only one neighbour, or writing the smallest number with a 0 in front wrongly in Kaprekar (use 0 as a digit: 2466, 0999).',sim:'nplay3'};
 const f=n=>Number(n).toLocaleString('en-IN'),rev=n=>+String(n).split('').reverse().join(''),pal=n=>String(n)===String(n).split('').reverse().join(''),ds=n=>String(n).split('').reduce((a,c)=>a+ +c,0);
 const mk4=()=>{let s;do{s=[rand(1,9),rand(0,9),rand(0,9),rand(0,9)];}while(new Set(s).size<3);return s;};
GEN.c6e=function(){const t=(window.__TS?pick(window.__TS):rand(0,13));
 if(t===0){const n=pick([rand(100,999),rand(1000,9999)]),s=ds(n);return mkQ('Digit sum of <b>'+f(n)+'</b> = ?',s,[s+1,s-1,s+2,s+9].filter(v=>v>0),'Add the digits: '+String(n).split('').join(' + ')+' = '+s+'.',String(n).split('').join(' + ')+' = '+s);}
 if(t===1){const a=rand(1,9),b=rand(0,9),c=rand(0,9);const p=pick([a*11,a*101+b*10,a*1001+b*110,a*10001+b*1010+c*100]);const non=[];while(non.length<4){const x=rand(10,99999);if(!pal(x)&&!non.includes(x))non.push(x);}return mkQ('Which number is a <b>palindrome</b>?',f(p),non.map(f),f(p)+' reads the same from left to right and from right to left.',f(p)+' is a palindrome');}
 if(t===2){let n;do{n=rand(12,98);}while(pal(n));const r=rev(n);return mkQ('Reverse and add: <b>'+n+' + '+String(n).split('').reverse().join('')+'</b> = ?',n+r,[n+r+1,n+r-10,n+r+10,n*2].filter(v=>v!==n+r),'The reverse of '+n+' is '+String(n).split('').reverse().join('')+'. '+n+' + '+r+' = '+(n+r)+'.'+(pal(n+r)?' It is a palindrome!':''),n+' + '+r+' = '+(n+r));}
 if(t===3){const s=mk4(),B=+s.slice().sort().join(''),A=+s.slice().sort().reverse().join('');const Bs=s.slice().sort().join('');return mkQ('Kaprekar step for <b>'+s.join('')+'</b>: largest − smallest = ?',A-B,[A-B+10,A-B-90,A+B,A-B+100].filter(v=>v>0&&v!==A-B),'Largest: '+A+', smallest: '+Bs+'. '+A+' − '+Bs+' = '+(A-B)+'.',A+' − '+Bs+' = '+(A-B));}
 if(t===4){const s=mk4().filter((x,i)=>i<4),big=Math.random()<.5,A=s.slice().sort().reverse().join(''),nz=s.slice().sort(),k=nz.findIndex(x=>x>0),Bm=[nz[k]].concat(nz.filter((x,i)=>i!==k)).join('');const ans=big?A:Bm;return mkQ((big?'Largest':'Smallest')+' 4-digit number using <b>'+s.join(', ')+'</b>?',+ans,[+A,+Bm,+s.join(''),+s.slice().reverse().join(''),+(A.slice(0,2)+A[3]+A[2])].filter(v=>v!==+ans&&v>=1000).map(v=>v),big?'Put the biggest digit first: '+A+'.':'Put the smallest non-zero digit first, then the rest in increasing order: '+Bm+'.',(big?'Largest = ':'Smallest = ')+ans);}
 if(t===5){const n=rand(3,80),nx=n%2?3*n+1:n/2;return mkQ('Collatz rule: next number after <b>'+n+'</b>?',nx,[n%2?n/2+.5|0:3*n+1,n*2,n+1,n%2?3*n:n/2+1].filter(v=>v!==nx&&v>0),n+' is '+(n%2?'odd, so 3 × '+n+' + 1 = '+nx:'even, so half of '+n+' = '+nx)+'.',n%2?'odd → 3 × '+n+' + 1 = '+nx:'even → '+n+' ÷ 2 = '+nx);}
 if(t===6){let a,b,c;do{a=rand(100,999);b=rand(100,999);c=rand(100,999);}while(!(b>a&&b>c)||new Set([a,b,c]).size<3);return mkQ('Cells <b>'+a+' | '+b+' | '+c+'</b>. Which is a supercell?',b,[a,c,a+c].filter(v=>v!==b),b+' is larger than both its neighbours '+a+' and '+c+', so it is a supercell.',b+' > '+a+' and '+b+' > '+c);}
 if(t===7){const h=[1,2,3,4,5].sort(()=>Math.random()-.5),i=rand(0,4),say=(i>0&&h[i-1]>h[i]?1:0)+(i<4&&h[i+1]>h[i]?1:0);return mkQ('Heights in a line: <b>'+h.join(', ')+'</b>. The child of height <b>'+h[i]+'</b> says?',say,[0,1,2,3].filter(v=>v!==say),'Count the neighbours taller than '+h[i]+': '+say+'.',h[i]+' has '+say+' taller neighbour'+(say===1?'':'s'));}
 if(t===8){const F=[['1-digit',9],['2-digit',90],['3-digit',900],['4-digit',9000],['5-digit',90000]],x=pick(F);return mkQ('How many <b>'+x[0]+'</b> numbers are there?',f(x[1]),[x[1]/9*10,x[1]+1,x[1]/9*8,x[1]*10].map(f),'1-digit: 9 · 2-digit: 90 (10 to 99) · 3-digit: 900 · 4-digit: 9,000 · 5-digit: 90,000.',x[0]+' numbers: '+f(x[1]));}
 if(t===9){const k=rand(10,27),r=k%9,sm=+((r?String(r):'')+'9'.repeat(Math.floor(k/9)));return mkQ('Smallest number whose digit sum is <b>'+k+'</b>?',sm,[rev(sm)!==sm?rev(sm):sm+90,sm+1,+(String(sm)+'0')],'Use as many 9s as possible, with the smallest digit in front: '+sm+' ('+String(sm).split('').join(' + ')+' = '+k+').','Smallest with digit sum '+k+' = '+sm);}
 if(t===10){const T=[['4:44','4:45'],['10:01','10:10'],['12:21','12:12'],['1:01','1:10'],['11:11','11:12'],['5:05','5:50'],['2:22','2:23']],x=pick(T),o=T.filter(y=>y!==x).map(y=>y[1]);return mkQ('Which clock time is a <b>palindrome</b>?',x[0],[x[1]].concat(o.slice(0,4)).filter((v,i,a)=>a.indexOf(v)===i),x[0]+' reads the same backwards: '+x[0].replace(':','')+'.',x[0]+' is a palindromic time');}
 if(t===11){const d=mk4();let ns=[];let g=0;while(ns.length<4&&g++<200){const n=+d.slice().sort(()=>Math.random()-.5).join('');if(n>=1000&&!ns.includes(n))ns.push(n);}if(ns.length<4)ns=[9950,9590,9905,9059];const big=Math.random()<.5,ans=big?Math.max(...ns):Math.min(...ns);return mkQ('Which is the <b>'+(big?'largest':'smallest')+'</b>?',f(ans),ns.filter(v=>v!==ans).map(f),'Compare the thousands first, then hundreds, tens and units: '+f(ans)+' is the '+(big?'largest':'smallest')+'.',f(ans)+' is the '+(big?'largest':'smallest'));}
 if(t===12){const A=pick([[25000,13000,400],[40000,1500,300],[12000,7000,800],[63000,1500,400]]),k=rand(1,3),v=A[0]+A[1]+A[2]*k;return mkQ('<b>'+f(A[0])+' + '+f(A[1])+' + '+f(A[2])+' × '+k+'</b> = ?',f(v),[v+1000,v-A[2],v+A[2],v+10000].map(f),f(A[0])+' + '+f(A[1])+' = '+f(A[0]+A[1])+'; '+f(A[2])+' × '+k+' = '+f(A[2]*k)+'; total '+f(v)+'.','= '+f(v));}
 const q=pick([['smallest 5-digit palindrome',10001,[10000,11111,10101]],['largest 5-digit palindrome',99999,[99899,98889,100001]],['sum of the smallest and largest 5-digit palindromes',110000,[109999,100000,111110]],['difference between the largest and smallest 5-digit palindromes',89998,[89999,90000,88888]],['smallest 3-digit palindrome',101,[100,111,110]],['largest 4-digit palindrome',9999,[9889,9998,1001]]]);return mkQ('What is the <b>'+q[0]+'</b>?',f(q[1]),q[2].map(f),'Smallest 5-digit palindrome 10,001; largest 99,999. Sum 1,10,000; difference 89,998.',q[0]+' = '+f(q[1]));};
})();


// --- Class 6 Sem 1 · Ch 4 · Data Handling and Presentation: tally, frequency table, pictograph, bar graph, scale ---
(()=>{const MS=window.MM_SIM;if(!MS||!MS.SIMS)return;const{SIMS,sv,T}=MS;
 const tal=(x0,y0,n,c)=>{let b='';for(let i=0;i<n;i++){const g=Math.floor(i/5),k=i%5,x=x0+g*34+k*6;if(k<4)b+='<line x1="'+x+'" y1="'+y0+'" x2="'+x+'" y2="'+(y0+22)+'" stroke="'+(c||'#14313a')+'" stroke-width="2.6" stroke-linecap="round"/>';else b+='<line x1="'+(x0+g*34-3)+'" y1="'+(y0+18)+'" x2="'+(x0+g*34+22)+'" y2="'+(y0+4)+'" stroke="#ef4444" stroke-width="2.6" stroke-linecap="round"/>';}return b;};
 const ico=(x,y,r,frac,c)=>frac>=1?'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/><circle cx="'+x+'" cy="'+(y-r*.25)+'" r="'+(r*.35)+'" fill="#fff" opacity=".85"/>':'<path d="M'+x+','+(y-r)+' A'+r+','+r+' 0 0 0 '+x+','+(y+r)+' Z" fill="'+c+'"/>';
 MS.TALLY6=tal;MS.ICO6=ico;
 const cap=s=>T(200,224,s,'text-anchor="middle" font-size="15" font-weight="900" fill="#14313a"');
 const DS=[{n:'Favourite sweets (Table 2)',c:['Jilebi','Gulab jamun','Laddu','Barfi','Rasgulla'],v:[6,9,13,3,7],s:1,u:'students'},{n:'Students absent (Vijay)',c:['I','II','III','IV','V','VI','VII','VIII'],v:[3,5,4,2,0,1,5,7],s:1,u:'students'},{n:'Vehicles at a crossing (Bar Graph 2)',c:['6-7','7-8','8-9','9-10','10-11','11-12'],v:[150,800,1000,1200,700,600],s:100,u:'vehicles'},{n:'Runs scored by Smruti',c:['M1','M2','M3','M4','M5','M6','M7','M8'],v:[60,40,100,50,30,90,80,20],s:10,u:'runs'}];
 const TR=['walk','bus','auto','walk','auto','bus','walk','bicycle','walk','auto','bus','walk','bicycle','walk','walk','bicycle','bus','walk','bus','bus','walk','bicycle','walk','walk','tricycle','auto','bus','walk','auto','walk'];
 SIMS.data4={c:[{id:'m',l:'Explore (as in the textbook)',opts:['4.1 Tally marks','4.1 Frequency table','4.2 Pictograph with a key','4.3 Bar graph and scale'],v:1},
  {id:'n',l:'Count',min:1,max:30,v:13,show:V=>V.m===0},
  {id:'p',l:'Items counted',min:1,max:30,v:20,show:V=>V.m===1},
  {id:'k',l:'Key: 1 picture =',opts:['1','5','10'],v:2,show:V=>V.m===2},
  {id:'d',l:'Data',opts:DS.map(x=>x.n),v:0,show:V=>V.m===3}],
 d:V=>{let b='';
  if(V.m===0){const n=V.n;b+=tal(60,90,n);return [sv(400,232,b+cap(n+' = '+Math.floor(n/5)+' bundle'+(Math.floor(n/5)===1?'':'s')+' of 5 + '+n%5)),'<p>Draw one line for each item. The 5th line goes across the first four, making a bundle of 5. Count in 5s, then add the rest.</p>'];}
  if(V.m===1){const L=TR.slice(0,V.p),K=['walk','bus','auto','bicycle','tricycle'],C=['#10b981','#3a86ff','#f59e0b','#8b5cf6','#ef4444'];
   K.forEach((k,i)=>{const f=L.filter(x=>x===k).length,y=22+i*36;b+=T(14,y+18,k,'font-size="15" font-weight="800" fill="'+C[i]+'"')+tal(110,y,f)+T(370,y+18,f,'text-anchor="end" font-size="16" font-weight="900" fill="#14313a"');});
   b+=T(370,14,'Frequency','text-anchor="end" font-size="11" fill="#64748b"');
   return [sv(400,232,b+cap('Total: '+V.p+' students')),'<p>Anjali’s data on how students come to school, read one by one into a frequency distribution table. Frequency = how many times an item appears.</p>'];}
  if(V.m===2){const key=[1,5,10][V.k],rows=[['Always',50],['Sometimes',25],['Never',40]];
   rows.forEach(([r,v],i)=>{const y=40+i*58,nf=Math.floor(v/key),hf=(v%key)/key;b+=T(10,y+6,r,'font-size="15" font-weight="800" fill="#14313a"');const sz=key===1?5:key===5?11:13,st=key===1?5.3:key===5?24:28;let x=110;
    for(let j=0;j<nf;j++){b+=ico(x,y,sz,1,'#8b5cf6');x+=st;}if(hf)b+=ico(x,y,sz,.5,'#8b5cf6');b+=T(392,y+6,v,'text-anchor="end" font-size="16" font-weight="900" fill="#ef4444"');});
   return [sv(400,232,b+cap('Key: 1 picture = '+key+' child'+(key>1?'ren':'')+(key===10?' · half picture = 5':''))),'<p>Nanda Kishore’s pictograph (sleeping at least 9 hours). A bigger key means fewer pictures: 50 children = '+(50/key)+' pictures when 1 picture = '+key+'.</p>'];}
  const D=DS[V.d],mx=Math.max(...D.v),top=Math.ceil(mx/D.s/2)*2,H=160,w=Math.min(48,300/D.c.length);
  for(let g=0;g<=top;g+=2){const y=190-g/top*H;b+='<line x1="54" y1="'+y+'" x2="390" y2="'+y+'" stroke="#e2e8f0"/>'+T(48,y+4,g*D.s,'text-anchor="end" font-size="10" fill="#64748b"');}
  D.v.forEach((v,i)=>{const h=v/D.s/top*H,x=64+i*(330/D.c.length);b+='<rect x="'+x+'" y="'+(190-h)+'" width="'+w*.8+'" height="'+h+'" fill="'+(v===mx?'#f59e0b':'#3a86ff')+'" rx="3"/>'+T(x+w*.4,204,D.c[i],'text-anchor="middle" font-size="'+(D.c[i].length>6?8:10)+'" fill="#334155"')+T(x+w*.4,186-h,v,'text-anchor="middle" font-size="10" font-weight="800" fill="#14313a"');});
  b+='<line x1="54" y1="190" x2="390" y2="190" stroke="#14313a" stroke-width="2"/><line x1="54" y1="20" x2="54" y2="190" stroke="#14313a" stroke-width="2"/>';
  return [sv(400,232,b+cap('Scale: 1 unit = '+D.s+' '+(D.s===1?D.u.replace(/s$/,''):D.u)+' · tallest: '+D.c[D.v.indexOf(mx)]+' ('+mx+')')),'<p>Bars have equal width and equal gaps. The height of each bar shows the number. Choose a scale (1 unit = '+D.s+') so the bars fit on the paper.</p>'];}};
})();
(()=>{const MS=window.MM_SIM;const{GEN,CONCEPT,GAMES,mkQ,rand,pick,sv,T}=MS;if(!GEN||!GEN.c6d)return;const G0=GEN.c6d;
 if(GAMES&&GAMES.c6d)GAMES.c6d.title='Data Treasure Grab';
CONCEPT.c6d={t:'Data Handling and Presentation (Ch 4)',te:'దత్తాంశ నిర్వహణ',p:['Data: a collection of facts, numbers or observations. We collect it, then organise it.','Tally marks: one line for each item; the 5th line crosses the first four (a bundle of 5).','Frequency: how many times an item appears. A table of items and frequencies is a frequency distribution table.','Pictograph: pictures show the data. A key tells how many each picture stands for (1 picture = 10 children; half picture = 5).','Bar graph: bars of equal width and equal gaps; the height shows the number. Use a scale such as 1 unit = 10 runs when numbers are large.'],
 e:['|||| |||| ||| = 13','Key 1 picture = 10: 2½ pictures = 25','Bar of 5 units with scale 1 unit = 10 crores → 50 crores','Wickets table: 0×2 + 1×4 + 2×6 … gives total wickets, not 0 + 1 + 2 + …'],
 steps:['Read the title and the key or scale first.','Count the tally bundles in 5s, or the pictures (half pictures too).','Multiply by the key or scale.','Compare bars: the tallest is the most, the shortest the least.'],
 mis:'Forgetting the key/scale (counting pictures or units instead of what they stand for), or adding the row labels instead of the frequencies.',sim:'data4'};
 const tal=MS.TALLY6,ico=MS.ICO6;
 const svg=(w,h,inner)=>{const r=sv(w,h,inner);return '<div class="anglecard">'+(Array.isArray(r)?r[0]:r)+'</div>';};
 const barSvg=(cs,vs,s,hi)=>{const mx=Math.max(...vs),top=Math.ceil(mx/s),H=120;let b='';for(let g=0;g<=top;g+=1){const y=140-g/top*H;b+='<line x1="44" y1="'+y+'" x2="300" y2="'+y+'" stroke="#e2e8f0"/>'+T(40,y+4,g*s,'text-anchor="end" font-size="11" fill="#64748b"');}
  vs.forEach((v,i)=>{const h=v/s/top*H,x=56+i*(240/vs.length);b+='<rect x="'+x+'" y="'+(140-h)+'" width="'+(240/vs.length*.65)+'" height="'+h+'" fill="'+(i===hi?'#f59e0b':'#3a86ff')+'" rx="3"/>'+T(x+240/vs.length*.33,156,cs[i],'text-anchor="middle" font-size="12" font-weight="700" fill="#334155"');});
  return svg(310,165,b+'<line x1="44" y1="140" x2="300" y2="140" stroke="#14313a" stroke-width="2"/><line x1="44" y1="14" x2="44" y2="140" stroke="#14313a" stroke-width="2"/>');};
 const picSvg=(rows,key,nm)=>{let b='';rows.forEach(([r,v],i)=>{const y=24+i*40,nf=Math.floor(v/key),hf=v%key;b+=T(8,y+5,r,'font-size="13" font-weight="800" fill="#14313a"');let x=96;for(let j=0;j<nf;j++){b+=ico(x,y,11,1,'#8b5cf6');x+=26;}if(hf)b+=ico(x,y,11,.5,'#8b5cf6');});
  b+=T(310,rows.length*40+14,'Key: ● = '+key+' '+nm,'text-anchor="end" font-size="12" font-weight="800" fill="#ef4444"');return svg(320,rows.length*40+22,b);};
 const CAT=[['Cricket','Hockey','Kabaddi','Football'],['Jilebi','Laddu','Barfi','Halwa'],['Walk','Bus','Auto','Cycle'],['Red','Blue','Green','Yellow'],['Mango','Banana','Apple','Guava']];
GEN.c6d=function(){const t=(window.__TS?pick(window.__TS):pick([0,1,2,3,4,5,6,7,8,10]));
 if(t===0)return G0();
 if(t===1){const key=pick([5,10]),C=pick(CAT),vals=C.slice(0,3).map(()=>rand(1,6)*key/(Math.random()<.4?2:1)).map(v=>Math.max(key/2,Math.round(v/(key/2))*(key/2)));const i=rand(0,2),v=vals[i];return mkQ('Pictograph: how many chose <b>'+C[i]+'</b>?',v,[v+key/2,v-key/2,v/key,v+key].filter(x=>x>0&&x!==v&&Number.isInteger(x)),'Count the pictures for '+C[i]+': '+(v/key)+' × '+key+' = '+v+'.',(v/key)+' pictures × '+key+' = '+v,picSvg(C.slice(0,3).map((c,j)=>[c,vals[j]]),key,'children'));}
 if(t===2){const key=pick([5,10]),n=rand(2,9)*key/(Math.random()<.4?2:1);const N=Math.round(n/(key/2))*(key/2)||key,p=N/key;const h=x=>(Math.floor(x)||'')+(x%1?'½':'')||'0';return mkQ('Key: 1 picture = <b>'+key+'</b>. How many pictures show <b>'+N+'</b>?',h(p),[p+1,p*2,N,p+.5,Math.max(.5,p-.5)].filter(x=>x!==p).map(h),N+' ÷ '+key+' = '+p+(p%1?' (a half picture shows '+key/2+')':'')+'.',N+' ÷ '+key+' = '+p+' pictures');}
 if(t===3||t===4||t===10){const C=pick(CAT),s=pick([1,5,10]),vs=C.map(()=>rand(1,9)*s);if(new Set(vs).size<4){vs[0]=vs[0]+s*(vs[0]<5*s?1:-1);}
  const mx=Math.max(...vs),mn=Math.min(...vs);
  if(t===3){const i=rand(0,3);return mkQ('Bar graph: how many chose <b>'+C[i]+'</b>?',vs[i],[vs[i]+s,vs[i]-s,vs[i]+2*s].filter(x=>x>0&&x!==vs[i]),'Read the top of the '+C[i]+' bar against the scale: '+vs[i]+'.',C[i]+' → '+vs[i],barSvg(C,vs,s,-1));}
  if(t===4){const big=Math.random()<.5,val=big?mx:mn;if(vs.filter(x=>x===val).length>1)return GEN.c6d();const k=vs.indexOf(val);return mkQ('Which is the <b>'+(big?'most':'least')+'</b> popular?',C[k],C.filter((x,j)=>j!==k),(big?'The tallest':'The shortest')+' bar is '+C[k]+' ('+val+').',C[k]+': '+(big?'tallest':'shortest')+' bar',barSvg(C,vs,s,-1));}
  let i=vs.indexOf(mx),j=vs.indexOf(mn);if(i===j)return GEN.c6d();return mkQ('How many more chose <b>'+C[i]+'</b> than <b>'+C[j]+'</b>?',mx-mn,[mx+mn,mx-mn+s,Math.abs(mx-mn-s)||s*3].filter(x=>x!==mx-mn&&x>0),mx+' − '+mn+' = '+(mx-mn)+'.',mx+' − '+mn+' = '+(mx-mn),barSvg(C,vs,s,-1));}
 if(t===5){const C=pick(CAT),L=[];for(let i=0;i<10;i++)L.push(C[rand(0,3)]);const k=rand(0,3),f=L.filter(x=>x===C[k]).length;return mkQ('Data: <b>'+L.join(', ').toLowerCase()+'</b>. Frequency of <b>'+C[k].toLowerCase()+'</b>?',f,[f+1,f+2,Math.max(0,f-1),10-f].filter(x=>x!==f),C[k]+' appears '+f+' time'+(f===1?'':'s')+'. Frequency = number of times it appears.',C[k]+' → '+f+' times');}
 if(t===6){const L=[];for(let i=0;i<9;i++)L.push(rand(3,8));const s=L.slice().sort((a,b)=>a-b),q=rand(0,2);if(q===0)return mkQ('Shoe sizes: <b>'+L.join(', ')+'</b>. Largest size?',s[8],[s[0],s[4],s[8]+1].filter(x=>x!==s[8]),'In ascending order: '+s.join(', ')+'. The largest is '+s[8]+'.','Largest = '+s[8]);
  if(q===1)return mkQ('Shoe sizes: <b>'+L.join(', ')+'</b>. Smallest size?',s[0],[s[8],s[4],Math.max(1,s[0]-1)].filter(x=>x!==s[0]),'In ascending order: '+s.join(', ')+'. The smallest is '+s[0]+'.','Smallest = '+s[0]);
  const v=pick(L),f=L.filter(x=>x===v).length;return mkQ('Shoe sizes: <b>'+L.join(', ')+'</b>. How many wear size <b>'+v+'</b>?',f,[f+1,f+2,Math.max(0,f-1)].filter(x=>x!==f),'Arrange: '+s.join(', ')+'. Size '+v+' appears '+f+' time'+(f===1?'':'s')+'.','Size '+v+' → '+f);}
 if(t===7){const n=rand(3,4),rows=[];for(let i=0;i<n;i++)rows.push([i,rand(1,6)]);const tot=rows.reduce((a,[w,m])=>a+w*m,0),tm=rows.reduce((a,[w,m])=>a+m,0);const tb='<div class="anglecard"><table style="margin:auto;border-collapse:collapse;font-size:16px;color:#14313a;background:#fff">'+'<tr><th style="border:1px solid #94a3b8;padding:4px 10px">Wickets</th><th style="border:1px solid #94a3b8;padding:4px 10px">Matches</th></tr>'+rows.map(([w,m])=>'<tr><td style="border:1px solid #94a3b8;padding:3px 10px;text-align:center">'+w+'</td><td style="border:1px solid #94a3b8;padding:3px 10px;text-align:center">'+m+'</td></tr>').join('')+'</table></div>';
  return Math.random()<.5?mkQ('From the table: total <b>matches</b>?',tm,[tm+1,tot,rows.length*(n-1)/2|0||tm+2].filter(x=>x!==tm),'Add the frequencies: '+rows.map(r=>r[1]).join(' + ')+' = '+tm+'.','Matches = '+tm,tb):mkQ('From the table: total <b>wickets</b>?',tot,[tm,tot+1,rows.reduce((a,[w])=>a+w,0)].filter(x=>x!==tot),'Wickets × matches: '+rows.map(([w,m])=>w+'×'+m).join(' + ')+' = '+tot+'.','Total wickets = '+tot,tb);}
 if(t===8){const s=pick([10,100,5,2]),u=rand(2,9),v=u*s;return Math.random()<.5?mkQ('Scale: 1 unit = <b>'+s+'</b>. A bar is <b>'+u+' units</b> tall. Value = ?',v,[u,v+s,s,v*10].filter(x=>x!==v),u+' units × '+s+' = '+v+'.',u+' × '+s+' = '+v):mkQ('Scale: 1 unit = <b>'+s+'</b>. How tall is the bar for <b>'+v+'</b>?',u+' units',[v,u+1,u*2,s].filter(x=>x!==u).map(x=>x+' units'),v+' ÷ '+s+' = '+u+' units.',v+' ÷ '+s+' = '+u+' units');}
 const F=[['most popular TV show among classmates','Collect data',['Not needed']],['amount of water wasted in your locality','Collect data',['Not needed']],['when India got independence','Not needed',['Collect data']],['the capital of India','Not needed',['Collect data']],['favourite sweet of your class','Collect data',['Not needed']]],x=pick(F);return mkQ('To find <b>'+x[0]+'</b>, do we need to collect data?',x[1],x[2].concat(['Only guess']),x[1]==='Collect data'?'The answer changes from place to place or person to person, so we must collect data.':'This is a fixed fact; we can look it up, no data collection needed.',x[1]);};
})();

// ===== Class 7: three concept games per chapter + chapter-wise arrangement with quick navigation =====
(()=>{const M=window.MM_SIM;if(!M||!M.GAMES||!M.CLASSG)return;const{GEN,CONCEPT,GAMES,CLASSG,CLASSG2,MECH}=M;
 const CH7={'Large Numbers Around Us':1,'Arithmetic Expressions':2,'A Peek Beyond the Point':3,'Expressions using Letter-Numbers':4,'Parallel and Intersecting Lines':5,'Number Play':6,'A Tale of Three Intersecting Lines':7,'Working with Fractions':8,'Geometric Twins':9,'Operations with Integers':10,'Finding Common Ground':11,'Another Peek Beyond the Point':12,'Connecting the Dots':13,'Constructions and Tilings':14,'Finding the Unknown':15};
 const CH6={'Patterns in Mathematics':1,'Lines and Angles':2,'Number Play':3,'Data Handling':4,'Data Handling and Presentation':4,'Prime Time':5,'Perimeter and Area':6,'Fractions':7,'Playing with Constructions':8,'Symmetry':9,'The Other Side of Zero':10};
 const NEW=[ // [base key, sem, [ [title, move, types], ×3 ]]
  ['c7f',1,[['Indian & American Numbers','touch',[0,1,4,6]],['Rounding Race','run',[2,8]],['Compare Numbers Arrows','arrow',[3]]]],
  ['c7b',1,[['Brackets First Balloons','balloon',[0,1,2,3]],['Compare Expressions Catch','catch',[4,5,7]],['Smart Multiplying Grab','jump',[6,8]]]],
  ['c7a',1,[['Decimal Place Value Balloons','balloon',[0,1,3,7]],['Bigger Decimal Bend','bend',[5,9]],['Decimal Units Basket','basket',[2,4,6,8]]]],
  ['c7c',1,[['Write the Expression Arrows','arrow',[1,5]],['Evaluate Race','run',[0,6]],['Simplify Grab','jump',[2,3,4]]]],
  ['c7e',1,[['Intersecting Lines Bend','bend',[1,2,5]],['Transversal Angles Balloons','balloon',[0,3]],['Parallel Problems Touch','touch',[4,0]]]],
  ['c7g',1,[['Odd or Even Arrows','arrow',[0,1,2,7]],['Virahanka Patterns Catch','catch',[3,6]],['Magic Squares & Sequences','basket',[4,5]]]],
  ['c7d',1,[['Angle Sum Balloons','balloon',[0,3]],['Triangle Sides Bend','bend',[1,4]],['Exterior Angles & Types','touch',[2,5]]]],
  ['s7b',2,[['Multiply Fractions Butterflies','whack',[0,1,3,4]],['Reciprocal & Divide Clap','clap',[2,5,6]],['Greater or Smaller? Basket','basket',[6,1]]]],
  ['s7c',2,[['Congruence Rules Clap','clap',[0,1,2]],['Matching Parts Fruit Slice','slice',[4,5]],['Isosceles Angles Butterflies','whack',[3,6]]]],
  ['s7a',2,[['Add & Subtract Fruit Slice','slice',[0]],['Multiply & Divide Clap','clap',[2,3]],['Powers of −1 & Brackets Basket','basket',[4,8]]]],
  ['s7d',2,[['HCF Fruit Slice','slice',[0]],['LCM Butterflies','whack',[1]],['Prime Factors Hands Up','hands',[5,4]]]],
  ['s7e',2,[['Multiply Decimals Clap','clap',[1,2,5]],['Divide Decimals Butterflies','whack',[3,4,8,6]],['Powers of Ten Basket','basket',[0]]]],
  ['s7g',2,[['Mean Butterflies','whack',[0,4]],['Median Fruit Slice','slice',[1,2,6]],['Range & Questions Hands Up','hands',[3,5]]]],
  ['s7h',2,[['Construction Clap','clap',[3,4,5,7]],['Angles at a Point Slice','slice',[2,6]],['Which Shapes Tile? Basket','basket',[0,1]]]],
  ['s7f',2,[['Two-Step Fruit Slice','slice',[0,1]],['Both Sides Clap','clap',[2]],['Divide & Brackets Butterflies','whack',[4,8]]]]];
 NEW.push(['c6d',1,[['Pictograph Balloons','balloon',[1,2,8]],['Bar Graph Arrows','arrow',[3,4,10]],['Frequency Table Catch','catch',[5,6,7,9]]]]);
 NEW.push(['c6e',1,[['Digit Play Balloons','balloon',[0,4,8,9,11]],['Palindrome & Kaprekar Catch','catch',[1,2,3,10,13]],['Number Patterns Race','run',[5,6,7,12]]]]);
 NEW.push(['c6a',1,[['Angle Measures Catch','catch',[1,2,6,12,13]],['Missing Angle Race','run',[3,4,5,10,11]],['Points, Lines & Rays Arrows','arrow',[7,8,9]]]]);
 NEW.push(['c6c',1,[['Next Number Balloons','balloon',[0,12]],['Adding Up Patterns Catch','catch',[2,3,4,5,6,7,8]],['Sequences & Shapes Arrows','arrow',[1,9,10,11]]]]);
 NEW.forEach(([b,sem,L])=>{const B=GAMES[b];if(!B||!GEN[b])return;const C=String(B.cls);const list=sem===2?CLASSG2[C]:CLASSG[C];if(!list)return;
  L.forEach(([t,m,ts],i)=>{const k='q'+C+b.slice(0,1)+b.slice(2)+(i+1);if(GAMES[k])return;
   GEN[k]=()=>{window.__TS=ts;try{return GEN[b]();}finally{window.__TS=null;}};
   if(CONCEPT[b])CONCEPT[k]=CONCEPT[b];
   GAMES[k]={title:t,cls:C,sem,chapter:B.chapter,move:m,total:m==='run'?8:10,concept:1,round(g){MECH[m](g,GEN[k]());}};
   const at=list.findIndex(x=>x[0]===b);list.splice(at+1+i,0,[k,t,m,B.chapter]);});});
 // ---- chapter tabs: one chapter open at a time (first chapter by default) ----
 const css=document.createElement('style');css.textContent='.chnav{position:sticky;top:72px;z-index:5;display:flex;gap:8px;overflow-x:auto;padding:10px;margin:0 0 4px;background:linear-gradient(135deg,#0b4f58,#0f6e78);border-radius:16px;grid-column:1/-1;box-shadow:0 6px 16px rgba(0,0,0,.18);scrollbar-width:thin}.chnav button{flex:0 0 auto;display:flex;align-items:center;gap:8px;border:0;border-radius:14px;padding:7px 12px 7px 7px;font-family:inherit;background:rgba(255,255,255,.12);color:#fff;cursor:pointer;text-align:left;max-width:200px;min-height:52px;transition:transform .15s,background .15s}.chnav button:hover{background:rgba(255,255,255,.22);transform:translateY(-2px)}.chnav button i{flex:0 0 auto;width:34px;height:34px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:900;font-size:15px;background:#fff;color:#0f6e78}.chnav button span{display:flex;flex-direction:column;line-height:1.15}.chnav button b{font-size:12.5px;font-weight:800;white-space:normal;max-width:132px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.chnav button small{font-size:11px;opacity:.85}.chnav button.on{background:#ffd23f;color:#14313a;box-shadow:0 4px 0 #b8860b}.chnav button.on i{background:#14313a;color:#ffd23f}.chsec{display:contents}.chsec[hidden]{display:none}.chgrp{grid-column:1/-1;margin:8px 0 2px;padding:12px 16px;border-radius:16px;background:linear-gradient(90deg,#fff7d6,#ffe9a8);color:#14313a;font-size:19px;font-weight:900;display:flex;align-items:center;gap:12px}.chgrp i{font-style:normal;background:#0f6e78;color:#fff;border-radius:12px;padding:4px 12px;font-size:14px}.chgrp small{margin-left:auto;font-size:13px;font-weight:700;color:#0f6e78}.chpn{grid-column:1/-1;display:flex;justify-content:space-between;gap:10px;margin:4px 0 10px}.chpn button{border:0;border-radius:999px;padding:9px 16px;font-family:inherit;font-weight:800;font-size:14px;background:#fff;color:#0f6e78;cursor:pointer}.chpn button:hover{background:#ffd23f;color:#14313a}.gtile .alltag{background:#ffd23f;color:#14313a}';document.head.appendChild(css);css.textContent+='.chpills{grid-column:1/-1;display:flex;flex-wrap:wrap;gap:8px;margin:0 0 6px}.chpills button{border:0;border-radius:999px;padding:7px 16px;font-family:inherit;font-size:14px;font-weight:800;background:#fff;color:#0f6e78;cursor:pointer;box-shadow:0 3px 0 rgba(0,0,0,.15);transition:transform .12s}.chpills button:hover{transform:translateY(-2px)}.chpills button.on{background:#ffd23f;color:#14313a;box-shadow:0 3px 0 #b8860b}.chgrid{position:static;display:grid;grid-template-columns:repeat(auto-fill,minmax(165px,1fr));overflow:visible}.chgrid button{max-width:none;width:100%}.chgrid button b{max-width:none}@media(max-width:600px){.chgrid{grid-template-columns:1fr 1fr}}.chdd{align-items:center;flex-wrap:nowrap;overflow:visible}.chdd label{flex:1;display:flex;align-items:center;gap:10px;color:#fff;font-weight:800;font-size:14px;min-width:0}.chdd label span{white-space:nowrap}.chdd select{flex:1;min-width:0;font-family:inherit;font-size:16px;font-weight:800;color:#14313a;background:#ffd23f;border:0;border-radius:12px;padding:11px 12px;cursor:pointer;box-shadow:0 4px 0 #b8860b}.chdd .chpv,.chdd .chnx{flex:0 0 auto;width:44px;height:44px;border-radius:50%;padding:0;justify-content:center;font-size:26px;font-weight:900;background:#fff;color:#0f6e78;min-height:0}.chdd .chpv:disabled,.chdd .chnx:disabled{opacity:.35;cursor:default;transform:none}@media(max-width:600px){.chdd label span{display:none}}';
 const group=()=>{const gl=document.getElementById('glist');if(!gl||gl.dataset.grp||!gl.querySelector('.gtile'))return;gl.dataset.grp=1;
  const stop=gl.querySelector('h3.cls-head');const tiles=[...gl.querySelectorAll(':scope>.gtile')].filter(t=>!stop||(t.compareDocumentPosition(stop)&4));
  const G=t=>GAMES[t.dataset.g]||{};const cls=String(G(tiles[0]||{dataset:{}}).cls||'');
  const chs=[];tiles.forEach(t=>{const c=G(t).chapter;if(c&&!/^Review/.test(c)&&!chs.includes(c))chs.push(c);});if(chs.length<2)return;
  const CHM={'6':CH6,'7':CH7}[cls]||{};const num=c=>CHM[c]||0;chs.sort((a,b)=>(num(a)||99)-(num(b)||99));
  const rev=tiles.filter(t=>/^Review/.test(G(t).chapter||''));const tabs=chs.map((c,i)=>({c,n:num(c)||i+1,ts:tiles.filter(t=>G(t).chapter===c)}));if(rev.length)tabs.push({c:'Review',n:'★',ts:rev});
  const ref=document.createComment('g');gl.insertBefore(ref,tiles[0]);
  const nav=document.createElement('div');nav.className='chpills';nav.innerHTML=tabs.map((T,i)=>'<button data-j="'+i+'" title="'+T.c.replace(/"/g,'')+'">'+(T.c==='Review'?'★ Review':'Ch '+T.n)+'</button>').join('');gl.insertBefore(nav,ref);
  const secs=tabs.map((T,i)=>{const sec=document.createElement('div');sec.className='chsec';sec.innerHTML='<div class="chgrp"><i>'+(T.c==='Review'?'★':'Ch '+T.n)+'</i>'+T.c+'<small>'+T.ts.length+' games</small></div>';
   T.ts.sort((a,b)=>(G(a).concept?1:0)-(G(b).concept?1:0)).forEach(t=>{if(T.c!=='Review'&&!G(t).concept&&T.ts.some(x=>G(x).concept)){const p=t.querySelector('.tag');if(p&&!t.querySelector('.alltag'))p.insertAdjacentHTML('afterend',' <span class="tag alltag">All topics</span>');}sec.appendChild(t);});
   const pn=document.createElement('div');pn.className='chpn';pn.innerHTML=(i>0?'<button data-go="'+(i-1)+'">← '+(tabs[i-1].c==='Review'?'Review':'Ch '+tabs[i-1].n)+'</button>':'<span></span>')+(i<tabs.length-1?'<button data-go="'+(i+1)+'">'+(tabs[i+1].c==='Review'?'Review':'Ch '+tabs[i+1].n)+' →</button>':'<span></span>');sec.appendChild(pn);gl.insertBefore(sec,ref);return sec;});
  const key='mm_chtab_'+cls+'_'+(gl.querySelector('.gtile')?G(tiles[0]).sem:'');
  const show=(j,scroll)=>{secs.forEach((s,i)=>s.hidden=i!==j);nav.querySelectorAll('button').forEach((b,i)=>b.classList.toggle('on',i===j));try{sessionStorage.setItem(key,j);}catch(e){}if(scroll)nav.scrollIntoView({behavior:'smooth',block:'start'});};
  nav.querySelectorAll('button').forEach(b=>b.onclick=()=>show(+b.dataset.j));gl.querySelectorAll('.chpn button').forEach(b=>b.onclick=()=>show(+b.dataset.go,1));
  let st=0;try{st=+(sessionStorage.getItem(key)||0);}catch(e){}show(st<secs.length?st:0);};
 new MutationObserver(()=>{const gl=document.getElementById('glist');if(gl&&!gl.querySelector('.chpills'))delete gl.dataset.grp;group();}).observe(document.body,{childList:true,subtree:true});
 const on=document.querySelector('#seg button.on');if(on)on.click();else group();
})();
