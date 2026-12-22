var ROOM=(function(){
var T=THREE;
var cv=document.getElementById('gl');
var R=new T.WebGLRenderer({canvas:cv,antialias:true,preserveDrawingBuffer:true});
R.setPixelRatio(Math.min(2,pixelRatio()));
function pixelRatio(){return window.devicePixelRatio||1}
var S=new T.Scene();S.background=new T.Color(0x14060c);
var C=new T.PerspectiveCamera(55,1.6,.05,80);
var IW=736,IH=1308,F=850,VX=355,VY=765,EYE=1.65,D=18.2;
var X0=(90-VX)*D/F,X1=(618-VX)*D/F,Y1=EYE+(VY-455)*D/F,NEAR=3.5;
var photo=new T.TextureLoader().load('hall.webp');
photo.minFilter=T.LinearFilter;photo.generateMipmaps=false;
var vs='varying vec3 w;void main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}';
var fs=['uniform sampler2D map;uniform int kind;uniform float zmin;uniform float zmax;varying vec3 w;',
'float mir(float v,float a,float b){float s=b-a;float t=mod(v-a,2.*s);return a+(t>s?2.*s-t:t);}',
'void main(){float d=-w.z;if(kind!=0)d=mir(d,zmin,zmax);',
'float u='+VX+'.+'+F+'.*w.x/d;float v='+VY+'.-'+F+'.*(w.y-'+EYE+')/d;',
'u=mir(u,1.,'+(IW-1)+'.);v=mir(v,1.,'+(IH-1)+'.);',
'vec3 c=texture2D(map,vec2(u/'+IW+'.,1.-v/'+IH+'.)).rgb;',
'float far=smoothstep(14.,30.,w.z+8.);c*=1.-far*.25;gl_FragColor=vec4(c,1.);}'].join('\n');
var walls=[];
function wall(wd,ht,x,y,z,rx,ry,kind,zmin,zmax){
  var m=new T.Mesh(new T.PlaneGeometry(wd,ht),new T.ShaderMaterial({uniforms:{map:{value:photo},kind:{value:kind},zmin:{value:zmin},zmax:{value:zmax||D}},vertexShader:vs,fragmentShader:fs}));
  m.position.set(x,y,z);m.rotation.set(rx,ry,0);S.add(m);walls.push(m);return m}
var W=X1-X0,MX=(X0+X1)/2,LEN=D+4,MZ=-D+LEN/2;
wall(W,Y1,MX,Y1/2,-D,0,0,0,0);
wall(W,LEN,MX,0,MZ,-Math.PI/2,0,1,NEAR,7.6);
wall(W,LEN,MX,Y1,MZ,Math.PI/2,0,1,9);
wall(LEN,Y1,X0,Y1/2,MZ,0,Math.PI/2,1,14);
wall(LEN,Y1,X1,Y1/2,MZ,0,-Math.PI/2,1,14.2);
var seed=11;function rnd(){seed=(seed*16807)%2147483647;return seed/2147483647}
function dot(size,stops){var c=document.createElement('canvas');c.width=c.height=size;var g=c.getContext('2d'),q=g.createRadialGradient(size/2,size/2,0,size/2,size/2,size/2);stops.forEach(function(s){q.addColorStop(s[0],s[1])});g.fillStyle=q;g.fillRect(0,0,size,size);return new T.CanvasTexture(c)}
var glow=dot(128,[[0,'rgba(255,255,255,1)'],[.12,'rgba(255,240,245,.9)'],[.3,'rgba(255,150,210,.22)'],[1,'rgba(255,60,160,0)']]);
var lamps=[],black=new T.MeshBasicMaterial({color:0x0c0508});
[-3.9,-1.3,1.4,3.8].forEach(function(x){[-5,-8.5,-12,-15.5].forEach(function(z){
  var y=Y1-1.1-rnd()*1.3,px=x+(rnd()-.5)*.7,pz=z+(rnd()-.5);
  var rod=new T.Mesh(new T.CylinderGeometry(.015,.015,Y1-y,6),black);rod.position.set(px,(Y1+y)/2,pz);S.add(rod);
  var can=new T.Mesh(new T.CylinderGeometry(.07,.12,.26,12),black);can.position.set(px,y,pz);S.add(can);
  var s=new T.Sprite(new T.SpriteMaterial({map:glow,transparent:true,blending:T.AdditiveBlending,depthWrite:false}));s.position.set(px,y-.17,pz);s.scale.set(.7,.7,1);S.add(s);lamps.push(s)})});
var round=dot(32,[[0,'rgba(255,230,240,1)'],[1,'rgba(255,230,240,0)']]);
var N=300,pos=new Float32Array(N*3);for(var i=0;i<N;i++){pos[i*3]=X0+rnd()*W;pos[i*3+1]=rnd()*5;pos[i*3+2]=-rnd()*17}
var dg=new T.BufferGeometry();dg.setAttribute('position',new T.BufferAttribute(pos,3));
var dust=new T.Points(dg,new T.PointsMaterial({map:round,size:.035,transparent:true,opacity:.6,blending:T.AdditiveBlending,depthWrite:false}));S.add(dust);
S.add(new T.HemisphereLight(0xffd9ec,0x2a1019,.8));
[[-3,3.5,-12.5,0xff4fb0],[3.5,3,-12.5,0x6f8cff],[0,4,-10,0xfff0e0]].forEach(function(l){var q=new T.PointLight(l[3],.55,10);q.position.set(l[0],l[1],l[2]);S.add(q)});
var live=[],tvs=[],chans=[],due=0;
function screen(kind,label){var c=document.createElement('canvas');c.width=256;c.height=192;var t=new T.CanvasTexture(c);live.push({t:t,g:c.getContext('2d'),k:kind,l:label,o:rnd()*9});return t}
function paint(s,time){var g=s.g,w=256,h=192,i,q;
  if(s.k==='label'){q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,'#1740d8');q.addColorStop(1,'#2f9cf0');g.fillStyle=q;g.fillRect(0,0,w,h);g.fillStyle='#fff';g.textAlign='center';g.font='900 46px Helvetica,Arial';g.textBaseline='middle';var ln=s.l.split(' ');ln.forEach(function(t,n){g.fillText(t,w/2,h/2+(n-(ln.length-1)/2)*52+3)})}
  else if(s.k==='static'){g.fillStyle='#55574f';g.fillRect(0,0,w,h);for(i=0;i<420;i++){var v=Math.random()*220|0;g.fillStyle='rgb('+v+','+v+','+v+')';g.fillRect(Math.random()*w,Math.random()*h,3+Math.random()*9,3)}}
  else if(s.k==='bars'){['#ddd','#dd3','#3dd','#3c3','#d3c','#d33','#33d'].forEach(function(c,n){g.fillStyle=c;g.fillRect(n*w/7,0,w/7+1,h)})}
  else if(s.k==='blue'){g.fillStyle='#1d55e0';g.fillRect(0,0,w,h);g.fillStyle='rgba(190,225,255,.35)';g.fillRect(0,((time*50+s.o*40)%(h+40))-40,w,28)}
  else{q=g.createLinearGradient(0,0,w,h);var u=(time*14+s.o*40)%360;q.addColorStop(0,'hsl('+u+',75%,58%)');q.addColorStop(1,'hsl('+(u+110)+',70%,32%)');g.fillStyle=q;g.fillRect(0,0,w,h)}
  g.fillStyle='rgba(0,0,0,.18)';for(i=0;i<h;i+=4)g.fillRect(0,i,w,1);s.t.needsUpdate=true}
function box(w,h,d,col,x,y,z){var m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshStandardMaterial({color:col,roughness:.65,metalness:.2}));m.position.set(x,y,z);S.add(m);return m}
var off=new T.MeshStandardMaterial({color:0x1d2220,roughness:.15,metalness:.5}),shells=[0x6d675c,0x2a2724,0x8b8271,0x4a2d22,0x7d231d,0x9a948a];
var labels=['PRODUCT','AI VIDEOS','WRITING','FOOD PHOTOS','SIZZLE REEL'],spots={'1,1':0,'1,3':1,'1,5':2,'2,2':3,'3,1':4};
var ty=0;[8,7,5,3].forEach(function(n,row){var rh=.66,widths=[],total=0,i;
  for(i=0;i<n;i++){widths.push(spots[row+','+i]!==undefined?1.02:.68+rnd()*.28);total+=widths[i]}
  var x=-total/2;widths.forEach(function(w,col){var lab=spots[row+','+col],hh=lab!==undefined?rh:rh-rnd()*.08,d=.5,z=-15.4+rnd()*.18,cx=x+w/2,cy=ty+hh/2;
    box(w-.03,hh-.015,d,shells[rnd()*shells.length|0],cx,cy,z);
    var sw=w*.68,sh=hh*.72,sx=cx-w*.09,mat;
    if(lab!==undefined)mat=new T.MeshBasicMaterial({map:screen('label',labels[lab])});
    else if(rnd()<.55)mat=new T.MeshBasicMaterial({map:screen(['static','blue','hue','bars','hue'][rnd()*5|0])});
    else mat=off;
    box(sw+.07,sh+.07,.03,0x0c0b0a,sx,cy,z+d/2);
    var m=new T.Mesh(new T.PlaneGeometry(sw,sh),mat);m.position.set(sx,cy,z+d/2+.022);S.add(m);m.userData={w:sw,ch:lab};if(lab!==undefined)chans[lab]=m;if(mat!==off)tvs.push(m);
    [0,1].forEach(function(k){box(.055,.055,.04,0xc9c2b2,cx+w*.38,cy+hh*(.18-k*.2),z+d/2)});
    x+=w});
  ty+=rh});
live.forEach(function(q){paint(q,0)});var painted=0;
var REEL=4,reel=document.getElementById('reel'),corner=new T.Vector3();
var hits=[0,1,2,3].map(function(n){var b=document.createElement('button');b.className='tvhit';b.setAttribute('aria-label','Open '+['Product','AI Videos','Writing','Food Photos'][n]);b.onclick=function(){this.blur();clearTimeout(due);go(chans[n]);due=setTimeout(function(){CHANNELS.open(n)},950)};document.body.insertBefore(b,document.getElementById('title'));return b});
reel.className='tvhit';hits[REEL]=reel;
function placeHits(p){C.updateMatrixWorld();hits.forEach(function(el,i){var m=chans[i],g=m.geometry.parameters,xs=[],ys=[],ok=p>.55&&!CHANNELS.isOpen();
  [[-1,-1],[1,-1],[1,1],[-1,1]].forEach(function(k){corner.set(m.position.x+k[0]*g.width/2,m.position.y+k[1]*g.height/2,m.position.z).project(C);if(corner.z>1)ok=false;xs.push((corner.x+1)/2*innerWidth);ys.push((1-corner.y)/2*innerHeight)});
  var x=Math.min.apply(0,xs),y=Math.min.apply(0,ys);el.style.display=ok?'block':'none';el.style.left=x+'px';el.style.top=y+'px';el.style.width=(Math.max.apply(0,xs)-x)+'px';el.style.height=(Math.max.apply(0,ys)-y)+'px'})}
var camX=0,focus=null,fk=0,fp=new T.Vector3(),look=new T.Vector3(),size='',rc=new T.Raycaster();
function clamp(v,a,b){return Math.max(a,Math.min(b,v))}
function ease(t){t=clamp(t,0,1);return t*t*(3-2*t)}
function go(o){focus={at:o.position.clone(),from:o.position.clone().add(new T.Vector3(0,0,o.userData.w*1.7+(C.aspect<1?.8:0)))}}
return{
focused:function(){return !!focus},
blur:function(){focus=null;clearTimeout(due)},
focusChannel:function(i){i=(i+chans.length)%chans.length;clearTimeout(due);go(chans[i]);if(i===REEL){reel.focus({preventScroll:true})}else CHANNELS.open(i)},
strafe:function(v){camX=clamp(camX+v,X0+1,X1-1)},
pick:function(px,py){rc.setFromCamera({x:px/innerWidth*2-1,y:1-py/innerHeight*2},C);var set=rc.intersectObjects(tvs)[0];
  if(set){var o=set.object;go(o);clearTimeout(due);if(o.userData.ch!==undefined&&o.userData.ch!==REEL)due=setTimeout(function(){CHANNELS.open(o.userData.ch)},950);return}
  var hit=rc.intersectObjects(walls)[0];
  if(!hit||hit.object===walls[1]||hit.object===walls[2])return;
  var n=new T.Vector3(0,0,1).applyQuaternion(hit.object.quaternion);
  focus={at:hit.point.clone()};focus.at.y=clamp(focus.at.y,1.2,4.5);focus.at.z=Math.max(focus.at.z,-D+(n.z?0:2));
  focus.from=focus.at.clone().addScaledVector(n,6);focus.from.x=clamp(focus.from.x,X0+1,X1-1);focus.from.y=clamp(focus.from.y,1.5,3);},
render:function(time,dt,p,mx,my,phase,amp){
  var key=innerWidth+'x'+innerHeight;if(key!==size){size=key;R.setSize(innerWidth,innerHeight,false);C.aspect=innerWidth/innerHeight;C.fov=C.aspect<1?70:52;C.updateProjectionMatrix()}
  var k=clamp((p-.5)/.5,0,1),z=-11*k,inside=ease((p-.45)/.15);
  if(p<.45)camX*=.9;
  var base=new T.Vector3(camX+Math.cos(phase)*.03*amp,EYE+Math.abs(Math.sin(phase))*.06*amp,z);
  var near=ease((p-.62)/.2),yaw=(mx-.5)*(1.25-.95*near)*inside,pit=(.5-my)*(.9-.76*near)*inside;
  var aim=new T.Vector3(base.x+Math.sin(yaw)*5,base.y+.45+Math.sin(pit)*5,base.z-Math.cos(yaw)*5);
  if(focus){fp.copy(focus.from);look.copy(focus.at)}
  fk+=((focus?1:0)-fk)*Math.min(1,dt*3);
  C.position.copy(base).lerp(fp,fk);aim.lerp(look,fk);C.lookAt(aim);
  dust.position.y=Math.sin(time*.25)*.15;dust.position.x=Math.sin(time*.13)*.2;
  if(time-painted>.09){painted=time;live.forEach(function(q){if(q.k!=='label'&&q.k!=='bars')paint(q,time)})}
  lamps.forEach(function(s,i){s.material.opacity=.88+Math.sin(time*1.7+i*2.1)*.1});
  R.render(S,C);placeHits(p)}
};
})();
