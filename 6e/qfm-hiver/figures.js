'use strict';
// Each figure has a viewBox, so graduations and labels scale together.
function diagram(kind,solved){
  if(!kind)return '';
  const ink='#195543',green='#08815b',gold='#d47714',blue='#32709d',ice='#e1f5ed';
  let s='';
  const put=str=>{s+=str};
  const L=(x,y,a,b,c=ink,t=2,d='')=>put('<line x1="'+x+'" y1="'+y+'" x2="'+a+'" y2="'+b+'" stroke="'+c+'" stroke-width="'+t+'" stroke-dasharray="'+(d||'none')+'"/>');
  const C=(x,y,r=3,f=green,c='none',t=2)=>put('<circle cx="'+x+'" cy="'+y+'" r="'+r+'" stroke="'+c+'" stroke-width="'+t+'" fill="'+f+'"/>');
  const R=(x,y,w,h,f,c=ink,t=1.5,rx=0)=>put('<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+rx+'" fill="'+f+'" stroke="'+c+'" stroke-width="'+t+'"/>');
  const T=(x,y,str,sz=16,hot=false)=>put('<text x="'+x+'" y="'+y+'" dy=".34em" font-size="'+sz+'" text-anchor="middle" class="'+(hot?'hot':'')+'">'+str+'</text>');
  const P=(d,c=ink,t=2,f='none')=>put('<path d="'+d+'" stroke="'+c+'" stroke-width="'+t+'" fill="'+f+'"/>');
  const fig=(w,h,title)=>'<svg class="drawing" role="img" aria-label="'+title+'" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg">'+s+'</svg>';
  const vec=(x,y,r,d)=>[x+r*Math.cos(d*Math.PI/180),y-r*Math.sin(d*Math.PI/180)];
  const arc=(x,y,r,a,b,color=gold,t=2)=>P('M'+vec(x,y,r,a)+' A'+r+' '+r+' 0 0 0 '+vec(x,y,r,b),color,t);
  const segment=(x,y,r,d,c=green,t=2.5)=>L(x,y,...vec(x,y,r,d),c,t);
  const cross=(x,y,c=green)=>{L(x-4,y-4,x+4,y+4,c);L(x-4,y+4,x+4,y-4,c)};
  if(kind==='decimal'||kind==='quarters'){
    const dec=kind==='decimal',n=dec?20:8,at=i=>30+400*i/n;
    L(6,39,454,39);P('M444 34L454 39L444 44');
    for(let i=0;i<=n;i++){
      const major=i%(n/2)===0,ht=major?12:6;
      L(at(i),39-ht,at(i),39+ht,ink,major?2.6:1.7);
      if(major)T(at(i),67,dec?['4,7','4,8','4,9'][i/10]:i/4,19)
    }
    (dec?[3,16]:[2,3,5,7]).forEach((k,i)=>{C(at(k),39,4.5,gold);T(at(k),13,'ABCD'[i],18,true)});
    return fig(462,82,dec?'De 4,7 à 4,9, vingt intervalles égaux. A sur le troisième trait après 4,7, B sur le sixième après 4,8.':'De zéro à deux en huit intervalles égaux. A, B, C, D sur les traits 2, 3, 5 et 7 après zéro.')
  }
  if(kind==='line'){
    L(4,34,406,34);
    [38,125,205,285,364].forEach((x,i)=>{T(x,13,'DAMBE'[i],18);L(x,28,x,40,green,2.5)});
    return fig(410,51,'Points alignés dans l’ordre D, A, M, B et E.')
  }
  if(kind==='foot'||kind==='parallel'){
    L(7,83,366,83);T(345,65,'(d)');T(88,14,'P');T(259,103,'M');cross(102,23);cross(271,83);
    if(kind==='parallel'||solved){
      L(102,4,102,110,green);
      T(88,103,'H');P('M102 72h11v11',gold);
      if(kind==='parallel'){L(271,4,271,110,green);P('M271 72h11v11',gold)}
    }
    return fig(374,117,kind==='foot'?'P est extérieur à la droite (d) et M lui appartient.':'H et M sont sur (d). Les droites tracées en H et M forment des angles droits avec (d).')
  }
  if(kind==='circle'){
    const x=141,y=99,r=76,a=vec(x,y,r,54),f=vec(x,y,r,214),g=vec(x,y,r,-34);
    C(x,y,r,'#f0fcf6',green,2.5);L(x-r,y,x+r,y);L(x,y,...a,gold,2.4);L(...f,...g,blue,2.4);
    [[x,y,'O',0,15],[...a,'A',9,-13],[x-29,y-32,'B',-13,-6],[258,47,'C',13,-7],[x-r,y,'D',-16,0],[x+r,y,'E',15,0],[...f,'F',-13,9],[...g,'G',13,9]].forEach(([u,v,label,dx,dy])=>{C(u,v,3.5,ink);T(u+dx,v+dy,label,16)});
    return fig(292,192,'Cercle de centre O. A, D, E, F et G sont sur le cercle. B est à l’intérieur et C à l’extérieur. Les segments tracés sont [OA], [DE] et [FG].')
  }
  if(kind==='beacons'||kind==='apart'){
    const first=kind==='beacons',x=95,y=solved?92:21,u=21;
    if(solved){C(x,y,(first?4:2)*u,'#0b9c6310',green);C(x+6*u,y,3*u,'#3781cb0a',blue)}
    L(x,y,x+6*u,y);
    for(const i of [0,6]){C(x+i*u,y);T(x+i*u+(i?12:-12),y-9,i?'B':'A')}
    T(x+3*u,y+17,'6 cm',15);
    if(first&&solved)for(const k of [1,-1])C(x+43*u/12,y+k*Math.sqrt(16-(43/12)**2)*u,4.5,gold);
    return fig(300,solved?185:55,'A et B sont distants de 6 cm.'+(solved?(first?' Les cercles se coupent en deux points.':' Les cercles ne se coupent pas.'):''))
  }
  if(kind==='strips'||kind==='stripsDone'){
    const show=solved||kind==='stripsDone';
    [4,8].forEach((n,k)=>{let y=7+52*k;T(14,y+16,'AB'[k],18);for(let i=0;i<n;i++)R(40+i*40*8/n,y,320/n,32,i<n*.75&&(!k||show)?'#77d1a4':'#fff')});
    return fig(376,100,'Deux bandes de même longueur. Sur A, trois cases sur quatre sont colorées. B contient huit cases égales'+(show?' dont six colorées.':'.'))
  }
  if(kind==='angles'){
    [35,90,125].forEach((a,i)=>{
      const x=[16,160,337][i];
      segment(x,80,74,0);segment(x,80,69,a);
      if(i===1)P('M160 66h14v14',gold);
      else arc(x,80,23,0,a);
      T([53,197,344][i],103,i+1,18)
    });
    return fig(422,116,'Angle 1 plus petit qu’un angle droit, angle 2 droit et angle 3 plus ouvert que le deuxième.')
  }
  if(kind==='protractor'){
    arc(169,167,151,0,180,'#70a28f');arc(169,167,99,0,180,'#b4dacc');
    for(let a=0;a<=180;a++){
      const h=a%10===0?16:a%5===0?10:5;
      L(...vec(169,167,151-h,a),...vec(169,167,151,a),a%5?'#94b8ad':ink,a%5 ? .7 : 1.4);
      if(a%30===0)T(...vec(169,a===0||a===180?155:167,117,a),a+'°',13)
    }
    L(18,167,169,167,'#8ebead');segment(169,167,160,0);segment(169,167,162,35);arc(169,167,47,0,35);C(169,167);
    return fig(339,186,'Rapporteur gradué à partir de la droite. Le second côté se trouve entre 30 et 40 degrés sur l’échelle partant de zéro à droite.')
  }
  if(kind==='bisector'){
    const x=48,y=137;
    [0,40,80].forEach((d,i)=>{segment(x,y,113,d,i===1?gold:green);T(...vec(x,y,128,d),'ADC'[i])});
    T(x-13,y+8,'B');arc(x,y,37,0,40);arc(x,y,37,40,80);[20,60].forEach(a=>L(...vec(x,y,32,a),...vec(x,y,42,a),gold));
    return fig(216,161,'Angle ABC de 80 degrés. Les angles ABD et DBC portent le même codage.')
  }
  const tri=['triangleABC','triangleDEF','third','mnp','equilateral'].indexOf(kind);
  if(tri>=0){
    const h=[Math.sqrt(15.75)*28,108,97,127,120][tri],top=23,y=h+top;
    const left=[14,81,97,h*Math.tan(Math.PI/9),h/Math.sqrt(3)][tri],right=[126,81,97/Math.tan(65*Math.PI/180),left,left][tri];
    const x=150+(left-right)/2,A=[x-left,y],B=[x+right,y],J=[x,top],names=['ABC','EFD','','NPM',''][tri];
    const tick=(p,q)=>{const dx=p[0]-q[0],dy=p[1]-q[1],l=Math.hypot(dx,dy),a=(p[0]+q[0])/2,b=(p[1]+q[1])/2;L(a-6*dy/l,b+6*dx/l,a+6*dy/l,b-6*dx/l,gold,2.6)};
    P('M'+A+'L'+B+'L'+J+'Z',green,2.2,'#f1fcf6');
    if(names){T(A[0]-12,y+3,names[0]);T(B[0]+12,y+3,names[1]);T(x,10,names[2])}
    if([1,3,4].includes(tri)){tick(A,J);tick(B,J)}
    if(tri===4)tick(A,B);
    if([0,1,4].includes(tri)){
      T(150,y+15,['5 cm','6 cm','','','4 cm'][tri],15);
      if(tri<2){T(x-left/2-31,y-h/2,tri?'5 cm':'4 cm',15);T(x+right/2+31,y-h/2,tri?'5 cm':'6 cm',15)}
    }
    if(tri===2){T(A[0]+49,y-18,'45°');T(B[0]-35,y-18,'65°');T(x-6,top+24,solved?'70°':'?',16,true)}
    if(tri===3){T(x,top+51,'40°',14);T(x-24,y-14,solved?'70°':'?',14,true);T(x+24,y-14,solved?'70°':'?',14,true)}
    return fig(300,y+30,['Triangle ABC de côtés 4, 5 et 6 cm.','Triangle DEF de base EF, DE et DF de même longueur.','Triangle de deux angles connus, 45 et 65 degrés.','Triangle MNP, avec MN égal à MP, angle en M de 40 degrés.','Triangle dont les trois côtés portent le même codage.'][tri])
  }
  if(kind==='magic'||kind==='magicCenter'){
    const center=kind==='magicCenter';
    if(center){R(55,55,48,48,'#ffedac','none');[[7,79,151,79],[79,7,79,151],[7,7,151,151],[7,151,151,7]].forEach(p=>L(...p,'#86ccad',3))}
    [8,1,6,3,5,7,4,9,2].forEach((v,i)=>{
      const x=7+(i%3)*48,y=7+Math.floor(i/3)*48;R(x,y,48,48,'none');
      if(solved||(!center&&[8,6,4].includes(v))){C(x+24,y+24,14,'white');T(x+24,y+24,v,20,solved&&![8,6,4].includes(v))}
    });
    return fig(158,158,center?'Les deux diagonales, la ligne et la colonne centrales passent par la case du milieu.':'Carré de trois cases sur trois avec 8 et 6 en haut et 4 en bas à gauche.')
  }
  if(kind.startsWith('grid')){
    const counts=[[1,1,1,1,1],[1,2,0,1,2],[1,3,3,4,6],[1,4,7,11,17]],count=kind==='gridTotal'&&solved;
    const px=i=>33+i*53,py=j=>169-j*49;
    for(let i=0;i<5;i++)L(px(i),py(0),px(i),py(3),'#81aa9a');
    for(let j=0;j<4;j++)L(px(0),py(j),px(4),py(j),'#81aa9a');
    counts.forEach((row,j)=>row.forEach((v,i)=>{
      const x=px(i),y=py(j);C(x,y,3.8,green);
      if(v===0){C(x,y,14,'#fff0dd');T(x,y,'X',19,true)}
      else if(count){C(x,y,13,ice);T(x,y,v,16)}
      else if((i===0&&j===0)||(i===4&&j===3)||(i===1&&j===2))C(x,y,7,gold)
    }));
    T(11,169,'A');T(268,20,'B');T(px(1)-17,py(2)-16,'P');
    return fig(281,191,'Quatre colonnes et trois rangées de cases. Depuis A en bas à gauche, X est à deux pas vers la droite et un vers le haut. P est un pas à droite et deux vers le haut. B en haut à droite.')
  }
  return '';
}
