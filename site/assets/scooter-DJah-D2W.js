import{D as e,E as t,_ as n,a as r,d as i,g as a,i as o,n as s,o as c,x}from"./index-ctM3P9BD.js";var u=(e,t,n,r,i=10)=>({color:e,finish:t,attr:n,section:{color:r,finish:i}}),d=u(5990771,2,c.plastic,0xa7b0b6),f=u(2635073,1,c.plastic,0x99a4ac),p=u(2107955,1,c.plastic,7436677),m=u(0xadb9c0,2,c.steel,0xc1c9d3),h=u(0xdde4e4,2,c.steel,0x9fa8b4),g=u(4804434,2,c.steel,0x9babb6),_=u(3553597,3,c.steel,0x9babb6),v=u(2237993,3,c.plastic,5594464),y=u(2369066,4,c.plastic,3225405,11),b=u(2697521,5,c.plastic,0xe3c696,12),l=u(0xf8fbea,6,c.glass,9810619),S=u(0xff9228,6,c.glass,0xfba445),C=u(0xde3021,6,c.glass,0xfb5235),w=u(0xffd549,7,c.steel,0xe0bd5b),T=u(4410708,2,c.machine,0xc17c3a,13),E=u(4543834,2,c.machine,0xc4a373,14),D=u(0xcf4927,3,c.machine,0xe09245),O=u(0xd18b3b,2,c.steel,0xe9be79),k=2*Math.PI,A=(e,n,r)=>new t(e,n,r),j=(e,t)=>Math.sign(e)*Math.abs(e)**t;function M(e,t,n,r=.77,i=20,o=0){N(e,t.map(([e,t,n,s])=>Array.from({length:i},(c,x)=>{let u=k*x/i,d=j(Math.cos(u),r),f=j(Math.sin(u),r),p=(t+n)/2,m=(n-t)/2,h=e+o*a.smoothstep(-p-m*d,.83,1.91);return[A(p+m*d,h,s*f),A(p+(m-.046)*d,h,(s-.046)*f)]})),n)}function N(e,t,n,r){let i=t[0].length,a={...n,normals:new WeakMap},o={...d,normals:a.normals},s=t.map((e,n)=>e.map((r,a)=>{let o=t[Math.min(n+1,t.length-1)][a][0].clone().sub(t[Math.max(0,n-1)][a][0]),s=e[(a+1)%i][0].clone().sub(e[(a-1+i)%i][0]);return o.cross(s).normalize()}));for(let n=1;n<t.length;n++)for(let c=0;c<i;c++){let x=(c+1)%i,u=[[n-1,c],[n-1,x],[n,x],[n,c]],d=u.flatMap(([e,n])=>t[e][n]);e.hull(d.map(e=>e.toArray()),r?.(c)?o:a);for(let t of e.parts.at(-1).faces)for(let e of t.points){if(a.normals.has(e))continue;let t=d.findIndex(t=>t.equals(e)),[n,r]=u[t>>1],i=s[n][r];a.normals.set(e,t%2?i.clone().negate():i)}}}function P(e,t,n,r,i,a=0,o=k,s=32){let c=e=>r.map(([r,i])=>[t+r*Math.cos(e),n+r*Math.sin(e),i]),x=c(a);for(let t=1;t<=s;t++){let n=c(a+(o-a)*t/s);e.hull([...x,...n],i),x=n}}var F=[-1.56,1.56],I=.568;function L(e,t){let{link:n,block:r}=e,i=I,a=(e,r,a,o)=>n([t,i,e-r/2],[t,i,e+r/2],2*a,2*a,o,1,24,.12);P(e,t,i,[[.367,-.101],[.396,-.14],[.494,-.145],[.552,-.092],[.568,-.038],[.568,.038],[.552,.092],[.494,.145],[.396,.14],[.367,.101]],y),P(e,t,i,[[.333,-.108],[.389,-.113],[.389,.113],[.333,.108]],_),a(0,.248,.128,_);for(let e of[-1,1]){let o=e*.082;for(let e=0;e<5;e++){let r=e*k/5+.27,a=(e,n)=>[t+e*Math.cos(n),i+e*Math.sin(n),o];n(a(.092,r),a(.351,r+.34),.056,.078,_,.65,6),n(a(.265,r+.26),a(.359,r+.08),.038,.052,_,1,5)}a(e*.126,.03,t<0?.287:.208,t<0?T:_),a(e*.146,.026,.119,_),a(e*.187,.084,.055,h);for(let n=0;n<8;n++){let a=k*n/8;r([t+.161*Math.cos(a),i+.161*Math.sin(a),e*.144],[.037,.012,.037],v,[Math.PI/2,0,0],1,0,8)}}t>0&&P(e,t,i,[[.59,-.19],[.658,-.176],[.678,0],[.658,.176],[.59,.19]],v,.49,2.79,24)}function R(e,t,n,r){let i={...r,normals:new WeakMap},a=n.map(([e,r,i,a],o)=>{let s=n[Math.max(0,o-1)],c=n[Math.min(n.length-1,o+1)],x=(s[3]-c[3])/(c[0]-s[0]),u=Math.min(.034,(i-r)*.21);return[[r,a-.134,-1],[i,a-.134,1],[i,a,.52],[r+(i-r)*.36,a+u,.09],[r,a,-.73]].map(([n,r,i])=>[A(e,n,t*r),A(x,i,t).normalize()])});for(let t=1;t<a.length;t++){let n=[...a[t-1],...a[t]];e.hull(n.map(([e])=>e.toArray()),i);for(let t of e.parts.at(-1).faces)for(let e of t.points)i.normals.has(e)||i.normals.set(e,n.find(([t])=>t.equals(e))[1])}}function z(){let t=o(.002);(function(e){let{link:t,block:n}=e;for(let t of F)L(e,t);for(let e of[-1,1]){let r=e*.192;t([1.56,.57,r],[1.351,1.31,r],.149,.131,_,.79,12),t([1.39,1.16,r],[.849,2.08,r],.077,.077,h,1,12),t([-.53,.553,r],[-1.56,.56,r],.168,.13,g,.77),t([-1.51,.59,r],[-1.82,1.39,r],.081,.081,h);for(let e=0;e<9;e++){let t=.69+.053*e;n([-1.55-.021*e,t,r],[.134,.033,.134],g,[0,0,.37],1,.2,10)}let i=e*.329;t([-.82,.414,i],[.86,.414,i],.119,.119,g),t([-.78,.41,i],[-1.26,1.36,i],.11,.11,g),t([.8,.41,i],[1.19,1.75,i],.11,.11,m),t([-.387,.39,i],[-.568,.037,.434*e],.068,.068,g),n([-.59,.031,e*.433],[.176,.058,.122],v)}t([1.075,1.751,0],[.608,2.59,0],.144,.144,g,1,12),t([.769,2.253,0],[.631,2.522,0],.312,.343,p,.94,14),t([1.18,1.81,-.219],[1.18,1.81,.219],.116,.14,g),M(e,[[.386,-.989,.794,.384],[.483,-1.05,.961,.504],[.62,-1.03,.994,.529],[.689,-.987,.921,.476]],p,.36,24),n([-.042,.402,0],[1.766,.106,.824],v,[],.94,.76),n([-.063,.651,0],[1.721,.091,.963],v,[],1,.71),M(e,[[.559,.448,.988,.459],[.74,.518,1.003,.491],[.937,.606,1.101,.493],[1.208,.701,1.201,.484],[1.569,.678,1.13,.358]],p,.64);for(let t of[-1,1]){for(let e=1;e<=5;e++)n([.028,.704,t*(.037+.073*e)],[.991,.014,.037],v);R(e,t,[[-1.016,.549,.607,.411],[-.761,.536,.662,.521],[-.318,.497,.628,.543],[.298,.463,.609,.546],[.626,.483,.68,.531],[.821,.554,.858,.5],[1.013,.927,1.172,.419],[1.24,1.254,1.342,.39]],f)}t([-.535,.048,-.438],[-.924,.066,-.547],.041,.041,g)})(t),function(e){let{block:t,link:n}=e;(function(e){let{block:t,link:n,hull:r}=e,i=(e,n,r,i,a,o)=>t([e,n,r],[2*i,a,2*i],o,[],1,.1,18),a=(e,t,r,i,a,o)=>n([e,t,r-a/2],[e,t,r+a/2],2*i,2*i,o,1,20),o=-.65;a(o,.817,0,.215,.574,T),a(o,.817,.295,.152,.04,m),a(o,.817,.325,.053,.037,O);let s=(e,t,n,i,a)=>{let s=r=>[n,i].flatMap(n=>[e-t/2,e+t/2].map(e=>[o+n*Math.cos(r),e,n*Math.sin(r)]));for(let e=0;e<12;e++)r([...s(e*k/12),...s((e+1)*k/12)],a)};s(1.119,.261,.132,.179,T);for(let e=0;e<6;e++)s(.997+e*.048,.02,.177,.231,m);n([-.7150000000000001,.829,0],[o,1.097,0],.065,.083,O),i(o,1.122,0,.122,.103,h),i(o,1.143,0,.125,.012,v),i(o,1.263,0,.211,.065,g);for(let e of[-1,1])n([o+.056*e,1.22,0],[o+.088*e,1.317,0],.021,.021,h),i(o+.056*e,1.206,0,.048,.019,m),n([-.962,.769,e*.251],[-1.498,.605,e*.251],.103,.103,g);a(-1.56,I,-.269,.217,.157,T),a(o,.817,-.303,.134,.09,T);for(let e of[-1,1])n([-1.56,I+e*.18,-.315],[o,.817+e*.116,-.315],.042,.066,v);n([-1.603,.563,-.382],[-.623,.818,-.382],.395,.104,_,.74,10),n([-.647,1.218,.21],[-.494,.849,.338],.077,.077,O),n([-.494,.849,.338],[-.72,.466,.38],.077,.077,g),n([-.72,.466,.38],[-1.233,.532,.41],.083,.083,g),n([-2.199,.755,.42],[-1.09,.516,.42],.269,.269,g,.73,18),n([-2.139,.748,.486],[-1.15,.534,.486],.205,.209,h,.78,16),n([-2.224,.757,.42],[-2.195,.752,.42],.133,.133,v,1,16);for(let e of[.14,.84]){let t=-2.139+e;n([t,.748-e*.216,.548],[t,.748-e*.216,.6],.034,.034,g)}M(e,[[1.284,-1.79,-.316,.32],[1.387,-1.864,-.243,.409],[1.581,-1.81,-.246,.424],[1.624,-1.72,-.338,.366]],E,.56,14),t([-1.038,1.295,0],[1.466,.029,.624],E,[],1,.42),t([-1.038,1.61,0],[1.391,.032,.706],E,[],1,.45);for(let e of[-1.42,-.99,-.56])t([e,1.457,0],[.022,.286,.589],g);i(-1.56,1.657,0,.12,.056,h),n([-.417,1.374,.208],[-.439,1.21,.219],.044,.044,D),n([-.439,1.21,.219],[-.527,1.189,.127],.038,.038,D);for(let e of[-1,1])n([-.524,1.2,e*.207],[-.394,.484,e*.284],.031,.031,v),n([-.397,.484,e*.284],[.84,.491,e*.284],.037,.037,D),n([.84,.491,e*.284],[1.161,1.67,e*.241],.036,.036,D)})(e),M(e,[[.617,-1.065,-.282,.466],[.84,-1.19,-.271,.485],[1.08,-1.908,-.321,.476],[1.306,-2.016,-.273,.493],[1.54,-1.972,-.152,.49],[1.687,-1.857,-.076,.453]],p,.59,24,.237);for(let t of[-1,1])R(e,t,[[-.387,1.266,1.299,.411],[-.501,1.301,1.431,.48],[-.725,1.351,1.591,.519],[-1.047,1.396,1.689,.533],[-1.421,1.411,1.813,.51],[-1.73,1.523,1.879,.455],[-1.909,1.593,1.817,.314]],f),R(e,t,[[-.67,1.091,1.132,.483],[-.981,1.164,1.249,.506],[-1.31,1.261,1.351,.517],[-1.706,1.383,1.466,.45],[-1.972,1.49,1.566,.215]],d),n([-1.375,1.866,t*.453],[-1.954,2.187,t*.377],.071,.071,m,1,10),n([-1.947,2.187,t*.377],[-2.184,2.155,t*.307],.067,.067,m,1,10),n([-2.082,2.15,t*.324],[-1.903,1.829,t*.31],.039,.039,g);for(let[e,t,r]of[[-2.184,2.155,.307],[-2.014,2.177,.355],[-1.868,2.143,.37]])n([e,t,-r],[e,t,r],.057,.057,m,1,10);t([-1.961,1.728,0],[.151,.211,.786],C,[0,0,-.29],.9,.63),t([-2.017,1.218,0],[.076,.657,.359],p,[0,0,-.196],1.28,.56);for(let[t,n,r,i,a]of[[-1.216,-.018,1.626,.062,.484],[-1.889,-.943,1.712,.233,.461]]){let o=(e,o,s)=>Array.from({length:28},(c,x)=>{let u=k*x/28,d=(n+t)/2+((n-t)/2-o)*j(Math.cos(u),.675);return[d,r+e+i*(n-d)/(n-t),a*s*j(Math.sin(u),.674)]});e.hull([...o(-.084,.103,.864),...o(.037,.05,.921)],v);let s={...b,normals:new WeakMap};e.hull([...o(0,.059,.894),...o(.083,0,1),...o(.203,.022,.986),...o(.264,.092,.876),...o(.286,.171,.691)],s);let c=new Set(e.parts.at(-1).faces.flatMap(e=>e.points));for(let e of c){let o=e.y-r-i*(n-e.x)/(n-t);s.normals.set(e,A(j((2*e.x-t-n)/(n-t),3),1.6*(o-.135)/.15,j(e.z/a,3)).normalize())}}}(t);let a=function(e){let{hull:t,link:r,block:i}=e,a=[[2.143,1.268,1.347,.091],[2.083,1.198,1.453,.286],[1.889,1.158,1.591,.453],[1.641,1.167,1.772,.542],[1.306,1.21,1.991,.585],[1.025,1.251,2.187,.577],[.849,1.338,2.315,.487],[.753,1.452,2.351,.398],[.642,1.494,2.307,.307],[.581,1.617,2.236,.147]].map(([e,t,n,r])=>Array.from({length:24},(i,a)=>{let o=k*a/24,s=j(Math.cos(o),.82),c=j(Math.sin(o),.82),x=(n-t)/2,u=(t+n)/2;return[A(e,u+x*s,r*c),A(e,u+(x-.034)*s,(r-.034)*c)]}));N(e,a,f,e=>e===6||e===17);for(let e of[a[0],a.at(-1)])t(e.flatMap(([e])=>[e.toArray(),[e.x-.018,e.y,e.z]]),p);for(let e of[-1,1])r([.628,2.425,e*.068],[1.282,1.611,e*.172],.029,.029,e>0?D:O);let o=(e,t,n)=>Array.from({length:24},(r,i)=>{let a=e*j(Math.cos(k*i/24),.78);return[1.115+a*.824+n*.567,2.113-a*.567+n*.824,t*j(Math.sin(k*i/24),.77)*(1-a*.45)]});t([...o(.274,.362,-.153),...o(.273,.36,.047)],p),t([...o(.237,.316,.035),...o(.22,.296,.061)],m),t([...o(.204,.279,.055),...o(.174,.251,.086),...o(.087,.155,.107)],l),i([.715,2.372,0],[.102,.075,.092],h,[0,0,-.72],1,.32,12);let s=A(1.539,1.855,0),c=new x().setFromAxisAngle(A(0,0,1),-.626),u=(e,t,n,r,a,o,x)=>i(A(e,t,n).applyQuaternion(c).add(s).toArray(),[r,a,o],x,[],1,.2,4,c);u(0,0,0,.243,.046,.812,v);let d=A(0,.026,0).applyQuaternion(c).add(s),_=A(.221,.02,.787);i(d.toArray(),_.toArray(),w,[],1,.2,4,c);for(let e of[-1,1])u(0,-.064,e*.312,.137,.098,.083,v),u(0,.04,e*.363,.021,.01,.021,g);return new n().compose(d,c,_).invert()}(t);return function(e){let{block:t,link:n}=e;M(e,[[2.418,.437,.817,.421],[2.493,.351,.942,.623],[2.593,.327,.977,.632],[2.712,.382,.891,.493],[2.783,.441,.779,.327]],f,.78),t([.61,2.749,0],[.337,.087,.633],p,[0,0,.096],1,.68),t([.617,2.715,0],[.258,.189,.482],p,[],1,.86),n([.607,2.69,-.855],[.607,2.496,.855],.079,.079,g,1,12);for(let r of[-1,1]){let i=(e,t,n,i)=>[[t-.123,n,e*r],[t-.123,i,e*r],[t-.009,i,e*r],[t,n,e*r]],a=[i(0,1.003,2.462,2.562),i(.17,.991,2.468,2.575),i(.355,.962,2.496,2.599),i(.51,.906,2.523,2.652),i(.618,.793,2.56,2.629)];for(let t=1;t<a.length;t++)e.hull([...a[t-1],...a[t]],t<3?m:S);n([.61,2.597-r*.063,r*.553],[.507,2.576-r*.105,r*.921],.093,.093,v,1,12),n([.507,2.576-r*.105,r*.913],[.5,2.576-r*.105,r*.939],.089,.089,g,1,12),n([.651,2.553-r*.063,r*.601],[.709,2.515-r*.107,r*.913],.024,.024,m),n([.583,2.697-r*.04,r*.36],[.563,2.974-r*.106,r*.763],.042,.042,v,1,10),n([.583,2.697-r*.04,r*.36],[.577,2.781-r*.057,r*.489],.069,.069,g,.73,10);let o=[-r*.17,-r*.34,0],s=3.051-r*.132;t([.527,s,r*.899],[.107,.216,.388],v,o,.874,.74),t([.478,s,r*.878],[.022,.181,.319],h,o,.874,.55)}}(t),{parts:t.parts,material:function(t){return s({uniforms:{guide:{value:new e(0,0,0,100)},environment:{value:null},plateFrame:{value:t},lettering:{value:function(){if(typeof document>`u`)return null;let e=document.createElement(`canvas`);e.width=768,e.height=216;let t=e.getContext(`2d`);t.lineWidth=6,t.beginPath(),t.roundRect(10,10,748,196,15),t.stroke(),t.font=`bold 160px Arial, "Noto Sans CJK SC", sans-serif`;let n=48;for(let e of`冀Z E7168`){if(e===` `){n+=28;continue}let r=e===`冀`?128:76,{actualBoundingBoxLeft:i,actualBoundingBoxRight:a,actualBoundingBoxAscent:o,actualBoundingBoxDescent:s}=t.measureText(e);t.setTransform(r/(i+a),0,0,148/(o+s),n,34),t.fillText(e,i,o),n+=r+10}let r=new i(e);return r.anisotropy=4,r}()}},vertexShader:`
      attribute vec4 pigment;
      varying vec4 paint;
      varying vec3 P,N,W;
      void surface(mat4 objectTransform,vec4 worldPosition,vec3 worldNormal){
        P=position;
        W=worldPosition.xyz;
        N=worldNormal;
        paint=pigment;
        gl_Position=projectionMatrix*viewMatrix*worldPosition;
      }`,fragmentShader:`
      uniform sampler2D environment;
      uniform sampler2D lettering;
      uniform mat4 plateFrame;
      uniform vec4 guide;
      varying vec4 paint;
      varying vec3 P,N,W;
      float hash(vec3 p){
        p=fract(p*.1031);
        p+=dot(p,p.yzx+33.33);
        return fract((p.x+p.y)*p.z);
      }
      float line(float d,float w){
        return 1.-smoothstep(w,w+max(.0004,fwidth(d)),abs(d));
      }
      vec3 section(float id,vec3 c,float grain,vec2 axle){
        if(id<10.5)return c*(.68+.19*sin(P.y*411.+P.z*76.)+.28*grain);
        if(id<11.5){
          float r=length(axle);
          c*=.85+.4*grain;
          c+=vec3(.22)*line(r-.524,.004)+vec3(.1)*line(r-.5,.005);
          return mix(c,vec3(.009,.012,.016),line(r-.453,.027)*(1.-smoothstep(.058,.093,abs(P.z))));
        }
        if(id<12.5)return c*(.62+.48*grain-.25*step(.85,hash(floor(P*48.))));
        if(id<13.5){
          float tool=sin(487.*length(P.xy-vec2(-.65,.817)));
          return vec3(.43,.48,.49)*(.77+.17*tool+.18*grain);
        }
        return c*(.65+.29*grain+.11*sin(P.x*377.));
      }
      void main(){
        vec3 n=normalize(N),v=normalize(cameraPosition-W),r=reflect(-v,n);
        float id=paint.w,grain=hash(floor(P*326.));
        vec3 key=normalize(vec3(-.53,.79,.48));
        float shadow=.18+.82*getShadowMask();
        float light=shadow*max(0.,dot(n,key));
        float edge=pow(1.-clamp(dot(n,v),0.,1.),3.);
        vec2 axle=vec2(abs(P.x)-1.56,P.y-.568);
        vec3 c=paint.rgb;
        if(id>9.5)c=section(id,c,grain,axle);
        else if(abs(id-4.)<.25){
          float angle=atan(axle.y,axle.x);
          float tread=sin(42.*angle+abs(P.z)*46.);
          float groove=line(abs(P.z)-.054,.005)+.6*line(abs(P.z)-.109,.002);
          c*=.85+.32*grain-.47*groove-.32*smoothstep(.55,.96,tread)*step(.525,length(axle));
        }else if(abs(id-5.)<.25)c*=.81+.39*grain;
        else if(abs(id-7.)<.25){
          vec3 plate=(plateFrame*vec4(P,1.)).xyz;
          if(plate.y>.49){
            float ink=texture2D(lettering,.5-plate.zx).a;
            c=mix(vec3(.006),c,(1.-ink)*(1.-ink));
          }
        }
        float side=max(dot(n,normalize(vec3(.81,.48,-.32))),0.);
        vec3 rgb=c*(vec3(.31,.35,.41)+vec3(1.17,1.12,1.05)*light+vec3(.31,.49,.63)*side);
        vec2 sky=vec2(.57+atan(r.x,-r.z)*.139,.48+.52*r.y);
        float spec=max(0.,dot(n,normalize(key+v)));
        if(id<2.5||abs(id-6.)<.25){
          float metal=step(1.5,id)*step(id,2.5);
          vec3 env=texture2D(environment,sky,1.7).rgb;
          float stripe=exp(-abs(r.y-.39)*16.);
          rgb+=env*(.21+.38*metal+.29*edge)+vec3(.58,.76,.98)*(.24*edge+stripe*(.11+.35*metal));
          rgb+=vec3(.86,.92,1.)*(.59+metal)*pow(spec,74.)*shadow;
          rgb+=vec3(.22,.54,.81)*pow(max(0.,dot(r,normalize(vec3(.2,.3,-1.)))),12.);
          rgb*=.63;
          if(id>5.5){
            float lens=.45+.093*sin(P.z*157.)+.088*cos(P.y*202.);
            float glow=exp(-26.*dot(vec2(P.z,P.y-2.135),vec2(P.z,P.y-2.135)));
            rgb=rgb*.23+c*(lens+.52*glow)+vec3(.45,.5,.6)*pow(spec,29.);
          }
        }else{
          rgb+=vec3(.48,.61,.74)*(.13*edge+.18*pow(spec,24.))*shadow;
        }
        rgb*=.59+.41*smoothstep(.0,.35,W.y);
        float gap=abs(dot(guide.xyz,W)+guide.w);
        rgb+=vec3(.09,.74,1.)*(2.3*exp(-gap/max(.004,fwidth(gap)))+.38*exp(-gap/.029));
        gl_FragColor=vec4(rgb,1.);
        #include <colorspace_fragment>
      }`})}(a),clusters:e=>r(e,.051),place(e){e.position.x=.69,e.rotation.y=-Math.PI+.803,e.userData.wheels=F}}}export{z as scooter};