import{E as e,G as t,P as n,R as r,S as i,b as a,f as o,g as s,h as c,i as l,j as u,l as d,m as f,o as p,r as m,u as h,w as g}from"./three.module-MgJHRz5v.js";function _(_,v,y,b,x=null,S=`velhe`){let{cols:C,rows:w,ceiling:T}=v,E=100*w/C,D=S===`velhe`?14.8:11.7,O=e=>y[2*e]*D/(10*T)-8;function k(e,n){let r=e*(C-1),i=n*(w-1),o=Math.min(C-2,Math.floor(r)),s=Math.min(w-2,Math.floor(i)),c=s*C+o,l=a.lerp(a.lerp(O(c),O(c+1),r-o),a.lerp(O(c+C),O(c+C+1),r-o),i-s);return new t((e-.5)*100,l,(n-.5)*E)}let A=new d(b,2*C,2*w,n);A.needsUpdate=!0;let j={land:{value:x},heightScale:{value:T/D},cover:{value:A},theme:{value:0},time:{value:0},thematic:{value:0}},M=new u(100,E,C-1,w-1);M.rotateX(-Math.PI/2);let{position:N,uv:P}=M.attributes,F=[],I=[],L=new Float32Array(C*w*2),R=100/(C-1);function z(e,t,n){let r=Math.round(e*(C-1)),i=Math.round(t*(w-1)),o=i*C+r,s=O(o),c=0,l=0;for(let e=2;e<=64;e*=2){let t=O(Math.max(0,i-Math.floor(e*.68))*C+Math.max(0,r-e))-s;if(c=Math.max(c,t/(e*R*1.21)),e===4||e===16){let t=Math.min(r,C-1-r,e),n=Math.min(i,w-1-i,e)*C,c=(O(o+t)+O(o-t)+O(o+n)+O(o-n))*.25;l+=a.clamp((c-s)/(e*R),-.22,.42)}}L[n*2]=a.smoothstep(c,.34,1.32),L[n*2+1]=l}let B=817,V=()=>(B=Math.imul(B,1664525)+0x3c6ef35f>>>0)/4294967296;for(let e=0;e<w;e++)for(let t=0;t<C;t++){let n=e*C+t,r=t/(C-1)*2-1,i=e/(w-1)*2-1,a=.009*Math.sin(7*r+5*i)+.005*Math.cos(23*i-14*r)+.003*Math.sin(43*r+15*i),o=.5+.485*r*(Math.sqrt(1-.52*i*i)+a),s=.5+.485*i*(Math.sqrt(1-.54*r*r)+a),c=k(o,s);if(N.setXYZ(n,c.x,c.y,c.z),P.setXY(n,o,s),z(o,s,n),!e)F[t]=c;else if(t===C-1)F[C-1+e]=c;else if(e===w-1)F[2*(C-1)+(w-1)-t]=c;else if(!t)F[2*(C-1)+2*(w-1)-e]=c;else if(t>3&&t<C-4&&e>3&&e<w-4&&t%2&&e%2&&V()<.76){let e=o+(V()-.5)*.003,t=s+(V()-.5)*.004;b[Math.floor(t*2*w)*2*C+Math.floor(e*2*C)]===10&&I.push([k(e,t),L[n*2]])}}M.setAttribute(`exposure`,new m(L,2)),M.computeVertexNormals();let H=new r({uniforms:j,side:2,vertexShader:`
    uniform float heightScale;
    attribute vec2 exposure;
    varying vec2 shade;
    varying vec2 loc;
    varying vec3 slope;
    varying float elev;
    void main(){
      loc=uv;slope=normal;elev=(position.y+8.)*heightScale;shade=exposure;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,fragmentShader:`
   uniform sampler2D cover,land;
   uniform float theme,time,thematic;
   varying vec2 loc;
   varying vec3 slope;
   varying vec2 shade;
   varying float elev;
   float grain(vec2 p){return fract(52.982*fract(dot(floor(p),vec2(.06711,.00583))));}
   void main(){
     float c=floor(texture2D(cover,loc).r*255.+.5);
     vec3 n=normalize(slope);
     float sun=max(0.,dot(n,normalize(vec3(-.72,.83,-.49))));
     float direct=sun*(1.-.80*shade.x);
     float light=.69+.48*direct-.29*shade.y;
     vec3 raster=texture2D(land,vec2(loc.x,1.-loc.y)).rgb;
     // Preserve the raster's hill shading, with local contrast on the cliffs.
     float variation=(grain(loc*1740.)-.5)*.036+(grain(loc*380.)-.5)*.026;
     vec3 tint=raster*vec3(.84,.99,.95)+vec3(-.026,.009,.028);
     if(c==10.)tint=mix(tint,vec3(.065,.281,.158),.39);
     if(c==40.)tint=mix(tint,vec3(.85,.68,.325),.38);
     if(c==50.)tint=mix(tint,vec3(.91,.71,.55),.62);
     tint=mix(tint,vec3(.42,.341,.254),.52*(1.-smoothstep(.32,.78,n.y)));
     // A warmer grazing light on exposed ridges and cool bounce in valleys.
     tint=(tint+variation)*light + vec3(.09,.05,.006)*direct*direct;
     tint=mix(tint,vec3(.025,.145,.153),.32*(1.-direct));
     tint+=vec3(.026,.018,.005)*smoothstep(680.,1280.,elev);
     // The source raster already has highlights. Roll them off on slopes
     // which also face the key light, preserving detail along the skyline.
     float peak=max(tint.g,tint.r);
     tint=mix(tint,vec3(.92,.86,.71),.24*smoothstep(.62,1.06,peak));
     tint/=1.+.57*max(0.,peak-.72);
     float h=elev*.01;
     float stripe=abs(fract(h+.5)-.5)/max(fwidth(h),.0001);
     vec3 terrain=mix(vec3(.12,.35,.30),vec3(.94,.82,.55),smoothstep(180.,1300.,elev));
     tint=mix(tint,terrain*light*(.58+.42*smoothstep(.04,.92,stripe)),thematic);
     if(c==80.){
       float swell=sin(loc.x*75.+time*.45+sin(loc.y*63.));
       float glint=sin(loc.y*1045.+time*1.58+sin(loc.x*265.)+swell*2.7)*sin(loc.y*520.-time+sin(loc.x*191.)+swell);
       tint=mix(vec3(.026,.30,.375),vec3(.19,.755,.724),smoothstep(.18,.68,raster.g));
       tint+=.038*glint+.14*pow(max(glint,0.),6.);
       tint*=1.-.26*shade.x;
     }
     if(theme>1.5){
       float matchCode=theme==2.?80.:theme==3.?10.:theme==4.?40.:50.;
       vec3 ink=theme==2.?vec3(.13,.84,.93):theme==3.?vec3(.48,.72,.275):theme==4.?vec3(1.,.73,.24):vec3(1.,.46,.15);
       tint=c==matchCode?ink*clamp(light,.76,1.15):mix(vec3(.25,.39,.344)*light,tint,.4);
     }
     // This palette is specified in display sRGB.
     gl_FragColor=vec4(tint,1.);
   }`});_.add(new i(M,H));let U=[],W=[],G=[],K=[5851697,0xad8051,0x996540,0xb78757,7750446,8606516,4468518,2367004];F.forEach(({x:e,y:t,z:n},r)=>{K.forEach((i,o)=>{let s=o/(K.length-1),c=1-.05*s,l=r*K.length+o,u=(r+1)%F.length*K.length+o;U.push(e*c,a.lerp(t,S===`velhe`?-9.75:-12.6,s)+Math.sin(s*Math.PI)*.25*Math.sin(e*.65+n*.55+o*.3),n*c);let d=new p(i).multiplyScalar(.68+.18*V()+.09*Math.cos(r*.042)-e*.008);W.push(d.r,d.g,d.b),o&&G.push(l-1,u-1,l,u-1,u,l)})});let q=new l;q.setAttribute(`position`,new o(U,3)),q.setAttribute(`color`,new o(W,3)),q.setIndex(G);let J=new r({vertexColors:!0,side:2,vertexShader:`
     varying vec3 pigment, local;
     void main(){
       pigment=color;local=position;
       gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
     }`,fragmentShader:`
     varying vec3 pigment, local;
     void main(){
       float t=dot(local.xz,vec2(.27,.46));
       float level=local.y+sin(t)*.24+sin(t*2.6)*.06;
       float seam=smoothstep(.69,1.,sin(level*6.4+sin(level*3.8)));
       float grit=fract(sin(dot(floor(local*18.),vec3(13.7,71.9,43.3)))*12611.);
       gl_FragColor=vec4(pigment*(.81+.34*grit+.44*seam),1.);
       #include <colorspace_fragment>
     }`});_.add(new i(q,J));let Y=new s(new c(1,0),new g,I.length),X=new e,Z=[1461810,3238713,5011505,6721081,2384964,2315052];I.forEach(([e,t],n)=>{let r=.095+.146*V();X.position.copy(e),X.position.y+=r*.39,X.rotation.y=V()*6.28,X.scale.set(r,r*(1.07+.75*V()),r),X.updateMatrix(),Y.setMatrixAt(n,X.matrix),Y.setColorAt(n,new p(Z[Math.floor(V()*Z.length)]).multiplyScalar(1-.62*t))});let Q=new h(0xffefcc,2.48);return Q.position.set(-7.2,8.3,-4.9),_.add(Y,new f(0xfffeed,5276804,1.72),Q),{point:k,uniforms:j,land:x,setTheme(e){Y.visible=e===0||e===3}}}export{_ as velheRelief};