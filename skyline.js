/* CSS perspective and layered depth; decorative only, never changes game hitboxes. */
(()=>{const reduced=matchMedia('(prefers-reduced-motion: reduce)');for(const el of document.querySelectorAll('.art-screen')){el.addEventListener('pointermove',e=>{if(reduced.matches||document.documentElement.classList.contains('v14-motion-off')||e.pointerType==='touch')return;const b=el.getBoundingClientRect();el.style.setProperty('--mx',((e.clientX-b.left)/b.width-.5)*20+'px');el.style.setProperty('--my',((e.clientY-b.top)/b.height-.5)*12+'px');});el.addEventListener('pointerleave',()=>{el.style.setProperty('--mx','0px');el.style.setProperty('--my','0px');});}})();
/* Native WebGL decorative crystal sculptures. CSS scene remains fully usable without WebGL. */
(()=>{
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const sceneEls=[document.getElementById('home'),document.getElementById('map')];
 function makeCrystal(screen){
  const canvas=document.createElement('canvas');canvas.className='sky-crystal-canvas';canvas.setAttribute('aria-hidden','true');screen.append(canvas);
  let gl;try{gl=canvas.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:true});}catch{}if(!gl){canvas.remove();return null;}
  const vert=`attribute vec3 pos;attribute vec3 nor;uniform float spin;uniform float aspect;uniform float scale;uniform vec2 offset;uniform vec3 base;varying vec3 col;
   void main(){float c=cos(spin),s=sin(spin);mat3 rot=mat3(c,0.,-s,0.,1.,0.,s,0.,c);mat3 tilt=mat3(1.,0.,0.,0.,.93,.37,0.,-.37,.93);vec3 p=tilt*rot*pos;vec3 n=normalize(tilt*rot*nor);float light=.42+.58*max(0.,dot(n,normalize(vec3(-.7,.8,1.))));float edge=pow(1.-abs(n.z),3.);col=mix(base*light,vec3(1.,.94,1.),edge*.44);float perspective=1./(1.0+p.z*.32);gl_Position=vec4(offset+vec2(p.x/aspect,p.y)*scale*perspective,p.z*.25,1.);}`;
  const frag=`precision mediump float;varying vec3 col;void main(){gl_FragColor=vec4(col,1.);}`;
  function shader(kind,src){const sh=gl.createShader(kind);gl.shaderSource(sh,src);gl.compileShader(sh);if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));return sh;}
  try{
   const prog=gl.createProgram();gl.attachShader(prog,shader(gl.VERTEX_SHADER,vert));gl.attachShader(prog,shader(gl.FRAGMENT_SHADER,frag));gl.linkProgram(prog);if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(prog));gl.useProgram(prog);
   const v=[],norm=[];const ring=(k,y,r)=>[Math.cos(k*Math.PI/3)*r,y,Math.sin(k*Math.PI/3)*r];
   function tri(a,b,c){const u=b.map((z,i)=>z-a[i]),w=c.map((z,i)=>z-a[i]),n=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]],l=Math.hypot(...n)||1;for(const x of [a,b,c]){v.push(...x);norm.push(...n.map(z=>z/l));}}
   for(let i=0;i<6;i++){const a=ring(i,.24,.46),b=ring(i+1,.24,.46),c=ring(i,-.48,.35),d=ring(i+1,-.48,.35);tri([0,1.15,0],b,a);tri(a,b,c);tri(b,d,c);tri(c,d,[0,-.92,0]);}
   for(const [name,arr] of [['pos',v],['nor',norm]]){const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(arr),gl.STATIC_DRAW);const at=gl.getAttribLocation(prog,name);gl.enableVertexAttribArray(at);gl.vertexAttribPointer(at,3,gl.FLOAT,false,0,0);}
   const u=Object.fromEntries(['spin','aspect','scale','offset','base'].map(k=>[k,gl.getUniformLocation(prog,k)]));gl.enable(gl.DEPTH_TEST);gl.clearColor(0,0,0,0);
   canvas.dataset.renderer='webgl';
   return (ms)=>{if(screen.classList.contains('hidden')||document.hidden||document.documentElement.classList.contains('v14-motion-off'))return;const r=canvas.getBoundingClientRect();if(!r.width||!r.height)return;const dpr=Math.min(1.5,window.devicePixelRatio||1);const w=Math.round(r.width*dpr),h=Math.round(r.height*dpr);if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;gl.viewport(0,0,w,h);}gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.uniform1f(u.aspect,w/h);
    const t=reduced.matches?0:ms/1000;const small=r.width<700;
    for(const [x,y,s,a,color] of [[-.83,-.03,.115,.4,[.57,.87,.98]],[.84,-.04,.10,2.4,[.99,.66,.83]],[-.90,-.16,.055,1.8,[.97,.82,.68]],[.91,-.17,.065,1.1,[.70,.66,.98]]]){
     gl.uniform2f(u.offset,x,y+Math.sin(t*.9+a)*.025);gl.uniform1f(u.spin,t*.45+a);gl.uniform1f(u.scale,s*(small?.65:1));gl.uniform3fv(u.base,color);gl.drawArrays(gl.TRIANGLES,0,v.length/3);}
   };
  }catch(e){canvas.remove();return null;}
 }
 const draw=sceneEls.map(makeCrystal).filter(Boolean);if(draw.length){let last=0;function frame(t){if(t-last>=32){last=t;draw.forEach(fn=>fn(t));}requestAnimationFrame(frame);}requestAnimationFrame(frame);}
})();
