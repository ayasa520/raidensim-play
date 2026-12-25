const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/chairs-wM_Wlp5d.js","assets/rolldown-runtime-BLXQ4ufn.js","assets/photo-vMLsdMT3.js","assets/photo-B2zbWF9n.css"])))=>i.map(i=>d[i]);
(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var y=e=>document.getElementById(e),ed=`blade-loadout-v1`,wm={pl1010:`雷电`,pl1030:`蓝色装甲`,pl1040:`橙色装甲`,pl1050:`白色装甲`,pl1060:`墨西哥装`,pl1070:`西装`,pl1080:`亡命徒`,pl1090:`战损装甲`,pl1210:`金色`,pl1220:`红色`,pl1012:`高频刀`,pl3005:`村正`};function a_(e,t,n){e.replaceChildren(...t.map(t=>{let n=new Option(wm[t],t);return n.dataset[e.id]=t===`pl1010`?`native`:t===`pl1012`?`hf`:t,n})),e.value=n,e.disabled=t.length<2}function i(){try{return JSON.parse(localStorage.getItem(ed))||{}}catch{return{}}}var a=class e{constructor(e){e===void 0&&(e=[0,0,0,0,0,0,0,0,0]),this.elements=e}identity(){let e=this.elements;e[0]=1,e[1]=0,e[2]=0,e[3]=0,e[4]=1,e[5]=0,e[6]=0,e[7]=0,e[8]=1}setZero(){let e=this.elements;e[0]=0,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=0,e[6]=0,e[7]=0,e[8]=0}setTrace(e){let t=this.elements;t[0]=e.x,t[4]=e.y,t[8]=e.z}getTrace(e){e===void 0&&(e=new s);let t=this.elements;return e.x=t[0],e.y=t[4],e.z=t[8],e}vmult(e,t){t===void 0&&(t=new s);let n=this.elements,r=e.x,i=e.y,a=e.z;return t.x=n[0]*r+n[1]*i+n[2]*a,t.y=n[3]*r+n[4]*i+n[5]*a,t.z=n[6]*r+n[7]*i+n[8]*a,t}smult(e){for(let t=0;t<this.elements.length;t++)this.elements[t]*=e}mmult(t,n){n===void 0&&(n=new e);let r=this.elements,i=t.elements,a=n.elements,o=r[0],s=r[1],c=r[2],l=r[3],u=r[4],d=r[5],f=r[6],p=r[7],m=r[8],h=i[0],g=i[1],_=i[2],v=i[3],y=i[4],b=i[5],x=i[6],S=i[7],C=i[8];return a[0]=o*h+s*v+c*x,a[1]=o*g+s*y+c*S,a[2]=o*_+s*b+c*C,a[3]=l*h+u*v+d*x,a[4]=l*g+u*y+d*S,a[5]=l*_+u*b+d*C,a[6]=f*h+p*v+m*x,a[7]=f*g+p*y+m*S,a[8]=f*_+p*b+m*C,n}scale(t,n){n===void 0&&(n=new e);let r=this.elements,i=n.elements;for(let e=0;e!==3;e++)i[3*e+0]=t.x*r[3*e+0],i[3*e+1]=t.y*r[3*e+1],i[3*e+2]=t.z*r[3*e+2];return n}solve(e,t){t===void 0&&(t=new s);let n=[],r,i;for(r=0;r<12;r++)n.push(0);for(r=0;r<3;r++)for(i=0;i<3;i++)n[r+4*i]=this.elements[r+3*i];n[3]=e.x,n[7]=e.y,n[11]=e.z;let a=3,o=a,c,l;do{if(r=o-a,n[r+4*r]===0){for(i=r+1;i<o;i++)if(n[r+4*i]!==0){c=4;do l=4-c,n[l+4*r]+=n[l+4*i];while(--c);break}}if(n[r+4*r]!==0)for(i=r+1;i<o;i++){let e=n[r+4*i]/n[r+4*r];c=4;do l=4-c,n[l+4*i]=l<=r?0:n[l+4*i]-n[l+4*r]*e;while(--c)}}while(--a);if(t.z=n[11]/n[10],t.y=(n[7]-n[6]*t.z)/n[5],t.x=(n[3]-n[2]*t.z-n[1]*t.y)/n[0],isNaN(t.x)||isNaN(t.y)||isNaN(t.z)||t.x===1/0||t.y===1/0||t.z===1/0)throw`Could not solve equation! Got x=[${t.toString()}], b=[${e.toString()}], A=[${this.toString()}]`;return t}e(e,t,n){if(n===void 0)return this.elements[t+3*e];this.elements[t+3*e]=n}copy(e){for(let t=0;t<e.elements.length;t++)this.elements[t]=e.elements[t];return this}toString(){let e=``;for(let t=0;t<9;t++)e+=this.elements[t]+`,`;return e}reverse(t){t===void 0&&(t=new e);let n=o,r,i;for(r=0;r<3;r++)for(i=0;i<3;i++)n[r+6*i]=this.elements[r+3*i];n[3]=1,n[9]=0,n[15]=0,n[4]=0,n[10]=1,n[16]=0,n[5]=0,n[11]=0,n[17]=1;let a=3,s=a,c,l;do{if(r=s-a,n[r+6*r]===0){for(i=r+1;i<s;i++)if(n[r+6*i]!==0){c=6;do l=6-c,n[l+6*r]+=n[l+6*i];while(--c);break}}if(n[r+6*r]!==0)for(i=r+1;i<s;i++){let e=n[r+6*i]/n[r+6*r];c=6;do l=6-c,n[l+6*i]=l<=r?0:n[l+6*i]-n[l+6*r]*e;while(--c)}}while(--a);r=2;do{i=r-1;do{let e=n[r+6*i]/n[r+6*r];c=6;do l=6-c,n[l+6*i]=n[l+6*i]-n[l+6*r]*e;while(--c)}while(i--)}while(--r);r=2;do{let e=1/n[r+6*r];c=6;do l=6-c,n[l+6*r]=n[l+6*r]*e;while(--c)}while(r--);r=2;do{i=2;do{if(l=n[3+i+6*r],isNaN(l)||l===1/0)throw`Could not reverse! A=[${this.toString()}]`;t.e(r,i,l)}while(i--)}while(r--);return t}setRotationFromQuaternion(e){let t=e.x,n=e.y,r=e.z,i=e.w,a=t+t,o=n+n,s=r+r,c=t*a,l=t*o,u=t*s,d=n*o,f=n*s,p=r*s,m=i*a,h=i*o,g=i*s,_=this.elements;return _[0]=1-(d+p),_[1]=l-g,_[2]=u+h,_[3]=l+g,_[4]=1-(c+p),_[5]=f-m,_[6]=u-h,_[7]=f+m,_[8]=1-(c+d),this}transpose(t){t===void 0&&(t=new e);let n=this.elements,r=t.elements,i;return r[0]=n[0],r[4]=n[4],r[8]=n[8],i=n[1],r[1]=n[3],r[3]=i,i=n[2],r[2]=n[6],r[6]=i,i=n[5],r[5]=n[7],r[7]=i,t}},o=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],s=class e{constructor(e,t,n){e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0),this.x=e,this.y=t,this.z=n}cross(t,n){n===void 0&&(n=new e);let r=t.x,i=t.y,a=t.z,o=this.x,s=this.y,c=this.z;return n.x=s*a-c*i,n.y=c*r-o*a,n.z=o*i-s*r,n}set(e,t,n){return this.x=e,this.y=t,this.z=n,this}setZero(){this.x=this.y=this.z=0}vadd(t,n){if(n)n.x=t.x+this.x,n.y=t.y+this.y,n.z=t.z+this.z;else return new e(this.x+t.x,this.y+t.y,this.z+t.z)}vsub(t,n){if(n)n.x=this.x-t.x,n.y=this.y-t.y,n.z=this.z-t.z;else return new e(this.x-t.x,this.y-t.y,this.z-t.z)}crossmat(){return new a([0,-this.z,this.y,this.z,0,-this.x,-this.y,this.x,0])}normalize(){let e=this.x,t=this.y,n=this.z,r=Math.sqrt(e*e+t*t+n*n);if(r>0){let e=1/r;this.x*=e,this.y*=e,this.z*=e}else this.x=0,this.y=0,this.z=0;return r}unit(t){t===void 0&&(t=new e);let n=this.x,r=this.y,i=this.z,a=Math.sqrt(n*n+r*r+i*i);return a>0?(a=1/a,t.x=n*a,t.y=r*a,t.z=i*a):(t.x=1,t.y=0,t.z=0),t}length(){let e=this.x,t=this.y,n=this.z;return Math.sqrt(e*e+t*t+n*n)}lengthSquared(){return this.dot(this)}distanceTo(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z;return Math.sqrt((i-t)*(i-t)+(a-n)*(a-n)+(o-r)*(o-r))}distanceSquared(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z;return(i-t)*(i-t)+(a-n)*(a-n)+(o-r)*(o-r)}scale(t,n){n===void 0&&(n=new e);let r=this.x,i=this.y,a=this.z;return n.x=t*r,n.y=t*i,n.z=t*a,n}vmul(t,n){return n===void 0&&(n=new e),n.x=t.x*this.x,n.y=t.y*this.y,n.z=t.z*this.z,n}addScaledVector(t,n,r){return r===void 0&&(r=new e),r.x=this.x+t*n.x,r.y=this.y+t*n.y,r.z=this.z+t*n.z,r}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}isZero(){return this.x===0&&this.y===0&&this.z===0}negate(t){return t===void 0&&(t=new e),t.x=-this.x,t.y=-this.y,t.z=-this.z,t}tangents(e,t){let n=this.length();if(n>0){let r=c,i=1/n;r.set(this.x*i,this.y*i,this.z*i);let a=l;Math.abs(r.x)<.9?a.set(1,0,0):a.set(0,1,0),r.cross(a,e),r.cross(e,t)}else e.set(1,0,0),t.set(0,1,0)}toString(){return`${this.x},${this.y},${this.z}`}toArray(){return[this.x,this.y,this.z]}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}lerp(e,t,n){let r=this.x,i=this.y,a=this.z;n.x=r+(e.x-r)*t,n.y=i+(e.y-i)*t,n.z=a+(e.z-a)*t}almostEquals(e,t){return t===void 0&&(t=1e-6),!(Math.abs(this.x-e.x)>t||Math.abs(this.y-e.y)>t||Math.abs(this.z-e.z)>t)}almostZero(e){return e===void 0&&(e=1e-6),!(Math.abs(this.x)>e||Math.abs(this.y)>e||Math.abs(this.z)>e)}isAntiparallelTo(e,t){return this.negate(u),u.almostEquals(e,t)}clone(){return new e(this.x,this.y,this.z)}};s.ZERO=new s(0,0,0),s.UNIT_X=new s(1,0,0),s.UNIT_Y=new s(0,1,0),s.UNIT_Z=new s(0,0,1);var c=new s,l=new s,u=new s,d=class e{constructor(e){e===void 0&&(e={}),this.lowerBound=new s,this.upperBound=new s,e.lowerBound&&this.lowerBound.copy(e.lowerBound),e.upperBound&&this.upperBound.copy(e.upperBound)}setFromPoints(e,t,n,r){let i=this.lowerBound,a=this.upperBound;i.copy(e[0]),n&&n.vmult(i,i),a.copy(i);for(let t=1;t<e.length;t++){let r=e[t];n&&(n.vmult(r,f),r=f),r.x>a.x&&(a.x=r.x),r.x<i.x&&(i.x=r.x),r.y>a.y&&(a.y=r.y),r.y<i.y&&(i.y=r.y),r.z>a.z&&(a.z=r.z),r.z<i.z&&(i.z=r.z)}return t&&(t.vadd(i,i),t.vadd(a,a)),r&&(i.x-=r,i.y-=r,i.z-=r,a.x+=r,a.y+=r,a.z+=r),this}copy(e){return this.lowerBound.copy(e.lowerBound),this.upperBound.copy(e.upperBound),this}clone(){return new e().copy(this)}extend(e){this.lowerBound.x=Math.min(this.lowerBound.x,e.lowerBound.x),this.upperBound.x=Math.max(this.upperBound.x,e.upperBound.x),this.lowerBound.y=Math.min(this.lowerBound.y,e.lowerBound.y),this.upperBound.y=Math.max(this.upperBound.y,e.upperBound.y),this.lowerBound.z=Math.min(this.lowerBound.z,e.lowerBound.z),this.upperBound.z=Math.max(this.upperBound.z,e.upperBound.z)}overlaps(e){let t=this.lowerBound,n=this.upperBound,r=e.lowerBound,i=e.upperBound,a=r.x<=n.x&&n.x<=i.x||t.x<=i.x&&i.x<=n.x,o=r.y<=n.y&&n.y<=i.y||t.y<=i.y&&i.y<=n.y,s=r.z<=n.z&&n.z<=i.z||t.z<=i.z&&i.z<=n.z;return a&&o&&s}volume(){let e=this.lowerBound,t=this.upperBound;return(t.x-e.x)*(t.y-e.y)*(t.z-e.z)}contains(e){let t=this.lowerBound,n=this.upperBound,r=e.lowerBound,i=e.upperBound;return t.x<=r.x&&n.x>=i.x&&t.y<=r.y&&n.y>=i.y&&t.z<=r.z&&n.z>=i.z}getCorners(e,t,n,r,i,a,o,s){let c=this.lowerBound,l=this.upperBound;e.copy(c),t.set(l.x,c.y,c.z),n.set(l.x,l.y,c.z),r.set(c.x,l.y,l.z),i.set(l.x,c.y,l.z),a.set(c.x,l.y,c.z),o.set(c.x,c.y,l.z),s.copy(l)}toLocalFrame(e,t){let n=p,r=n[0],i=n[1],a=n[2],o=n[3],s=n[4],c=n[5],l=n[6],u=n[7];this.getCorners(r,i,a,o,s,c,l,u);for(let t=0;t!==8;t++){let r=n[t];e.pointToLocal(r,r)}return t.setFromPoints(n)}toWorldFrame(e,t){let n=p,r=n[0],i=n[1],a=n[2],o=n[3],s=n[4],c=n[5],l=n[6],u=n[7];this.getCorners(r,i,a,o,s,c,l,u);for(let t=0;t!==8;t++){let r=n[t];e.pointToWorld(r,r)}return t.setFromPoints(n)}overlapsRay(e){let{direction:t,from:n}=e,r=1/t.x,i=1/t.y,a=1/t.z,o=(this.lowerBound.x-n.x)*r,s=(this.upperBound.x-n.x)*r,c=(this.lowerBound.y-n.y)*i,l=(this.upperBound.y-n.y)*i,u=(this.lowerBound.z-n.z)*a,d=(this.upperBound.z-n.z)*a,f=Math.max(Math.max(Math.min(o,s),Math.min(c,l)),Math.min(u,d)),p=Math.min(Math.min(Math.max(o,s),Math.max(c,l)),Math.max(u,d));return!(p<0||f>p)}},f=new s,p=[new s,new s,new s,new s,new s,new s,new s,new s],m=class{constructor(){this.matrix=[]}get(e,t){let{index:n}=e,{index:r}=t;if(r>n){let e=r;r=n,n=e}return this.matrix[(n*(n+1)>>1)+r-1]}set(e,t,n){let{index:r}=e,{index:i}=t;if(i>r){let e=i;i=r,r=e}this.matrix[(r*(r+1)>>1)+i-1]=+!!n}reset(){for(let e=0,t=this.matrix.length;e!==t;e++)this.matrix[e]=0}setNumObjects(e){this.matrix.length=e*(e-1)>>1}},h=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;return n[e]===void 0&&(n[e]=[]),n[e].includes(t)||n[e].push(t),this}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return!!(n[e]!==void 0&&n[e].includes(t))}hasAnyEventListener(e){return this._listeners!==void 0&&this._listeners[e]!==void 0}removeEventListener(e,t){if(this._listeners===void 0)return this;let n=this._listeners;if(n[e]===void 0)return this;let r=n[e].indexOf(t);return r!==-1&&n[e].splice(r,1),this}dispatchEvent(e){if(this._listeners===void 0)return this;let t=this._listeners[e.type];if(t!==void 0){e.target=this;for(let n=0,r=t.length;n<r;n++)t[n].call(this,e)}return this}},g=class e{constructor(e,t,n,r){e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0),r===void 0&&(r=1),this.x=e,this.y=t,this.z=n,this.w=r}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}toString(){return`${this.x},${this.y},${this.z},${this.w}`}toArray(){return[this.x,this.y,this.z,this.w]}setFromAxisAngle(e,t){let n=Math.sin(t*.5);return this.x=e.x*n,this.y=e.y*n,this.z=e.z*n,this.w=Math.cos(t*.5),this}toAxisAngle(e){e===void 0&&(e=new s),this.normalize();let t=2*Math.acos(this.w),n=Math.sqrt(1-this.w*this.w);return n<.001?(e.x=this.x,e.y=this.y,e.z=this.z):(e.x=this.x/n,e.y=this.y/n,e.z=this.z/n),[e,t]}setFromVectors(e,t){if(e.isAntiparallelTo(t)){let t=_,n=v;e.tangents(t,n),this.setFromAxisAngle(t,Math.PI)}else{let n=e.cross(t);this.x=n.x,this.y=n.y,this.z=n.z,this.w=Math.sqrt(e.length()**2*t.length()**2)+e.dot(t),this.normalize()}return this}mult(t,n){n===void 0&&(n=new e);let r=this.x,i=this.y,a=this.z,o=this.w,s=t.x,c=t.y,l=t.z,u=t.w;return n.x=r*u+o*s+i*l-a*c,n.y=i*u+o*c+a*s-r*l,n.z=a*u+o*l+r*c-i*s,n.w=o*u-r*s-i*c-a*l,n}inverse(t){t===void 0&&(t=new e);let n=this.x,r=this.y,i=this.z,a=this.w;this.conjugate(t);let o=1/(n*n+r*r+i*i+a*a);return t.x*=o,t.y*=o,t.z*=o,t.w*=o,t}conjugate(t){return t===void 0&&(t=new e),t.x=-this.x,t.y=-this.y,t.z=-this.z,t.w=this.w,t}normalize(){let e=Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w);return e===0?(this.x=0,this.y=0,this.z=0,this.w=0):(e=1/e,this.x*=e,this.y*=e,this.z*=e,this.w*=e),this}normalizeFast(){let e=(3-(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w))/2;return e===0?(this.x=0,this.y=0,this.z=0,this.w=0):(this.x*=e,this.y*=e,this.z*=e,this.w*=e),this}vmult(e,t){t===void 0&&(t=new s);let n=e.x,r=e.y,i=e.z,a=this.x,o=this.y,c=this.z,l=this.w,u=l*n+o*i-c*r,d=l*r+c*n-a*i,f=l*i+a*r-o*n,p=-a*n-o*r-c*i;return t.x=u*l+p*-a+d*-c-f*-o,t.y=d*l+p*-o+f*-a-u*-c,t.z=f*l+p*-c+u*-o-d*-a,t}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w,this}toEuler(e,t){t===void 0&&(t=`YZX`);let n,r,i,a=this.x,o=this.y,s=this.z,c=this.w;switch(t){case`YZX`:let e=a*o+s*c;if(e>.499&&(n=2*Math.atan2(a,c),r=Math.PI/2,i=0),e<-.499&&(n=-2*Math.atan2(a,c),r=-Math.PI/2,i=0),n===void 0){let t=a*a,l=o*o,u=s*s;n=Math.atan2(2*o*c-2*a*s,1-2*l-2*u),r=Math.asin(2*e),i=Math.atan2(2*a*c-2*o*s,1-2*t-2*u)}break;default:throw Error(`Euler order ${t} not supported yet.`)}e.y=n,e.z=r,e.x=i}setFromEuler(e,t,n,r){r===void 0&&(r=`XYZ`);let i=Math.cos(e/2),a=Math.cos(t/2),o=Math.cos(n/2),s=Math.sin(e/2),c=Math.sin(t/2),l=Math.sin(n/2);return r===`XYZ`?(this.x=s*a*o+i*c*l,this.y=i*c*o-s*a*l,this.z=i*a*l+s*c*o,this.w=i*a*o-s*c*l):r===`YXZ`?(this.x=s*a*o+i*c*l,this.y=i*c*o-s*a*l,this.z=i*a*l-s*c*o,this.w=i*a*o+s*c*l):r===`ZXY`?(this.x=s*a*o-i*c*l,this.y=i*c*o+s*a*l,this.z=i*a*l+s*c*o,this.w=i*a*o-s*c*l):r===`ZYX`?(this.x=s*a*o-i*c*l,this.y=i*c*o+s*a*l,this.z=i*a*l-s*c*o,this.w=i*a*o+s*c*l):r===`YZX`?(this.x=s*a*o+i*c*l,this.y=i*c*o+s*a*l,this.z=i*a*l-s*c*o,this.w=i*a*o-s*c*l):r===`XZY`&&(this.x=s*a*o-i*c*l,this.y=i*c*o-s*a*l,this.z=i*a*l+s*c*o,this.w=i*a*o+s*c*l),this}clone(){return new e(this.x,this.y,this.z,this.w)}slerp(t,n,r){r===void 0&&(r=new e);let i=this.x,a=this.y,o=this.z,s=this.w,c=t.x,l=t.y,u=t.z,d=t.w,f,p,m,h,g;return(p=i*c+a*l+o*u+s*d)<0&&(p=-p,c=-c,l=-l,u=-u,d=-d),1-p>1e-6?(f=Math.acos(p),m=Math.sin(f),h=Math.sin((1-n)*f)/m,g=Math.sin(n*f)/m):(h=1-n,g=n),r.x=h*i+g*c,r.y=h*a+g*l,r.z=h*o+g*u,r.w=h*s+g*d,r}integrate(t,n,r,i){i===void 0&&(i=new e);let a=t.x*r.x,o=t.y*r.y,s=t.z*r.z,c=this.x,l=this.y,u=this.z,d=this.w,f=n*.5;return i.x+=f*(a*d+o*u-s*l),i.y+=f*(o*d+s*c-a*u),i.z+=f*(s*d+a*l-o*c),i.w+=f*(-a*c-o*l-s*u),i}},_=new s,v=new s,e={SPHERE:1,PLANE:2,BOX:4,COMPOUND:8,CONVEXPOLYHEDRON:16,HEIGHTFIELD:32,PARTICLE:64,CYLINDER:128,TRIMESH:256},b=class e{constructor(t){t===void 0&&(t={}),this.id=e.idCounter++,this.type=t.type||0,this.boundingSphereRadius=0,this.collisionResponse=!t.collisionResponse||t.collisionResponse,this.collisionFilterGroup=t.collisionFilterGroup===void 0?1:t.collisionFilterGroup,this.collisionFilterMask=t.collisionFilterMask===void 0?-1:t.collisionFilterMask,this.material=t.material?t.material:null,this.body=null}updateBoundingSphereRadius(){throw`computeBoundingSphereRadius() not implemented for shape type ${this.type}`}volume(){throw`volume() not implemented for shape type ${this.type}`}calculateLocalInertia(e,t){throw`calculateLocalInertia() not implemented for shape type ${this.type}`}calculateWorldAABB(e,t,n,r){throw`calculateWorldAABB() not implemented for shape type ${this.type}`}};b.idCounter=0,b.types=e;var x=class e{constructor(e){e===void 0&&(e={}),this.position=new s,this.quaternion=new g,e.position&&this.position.copy(e.position),e.quaternion&&this.quaternion.copy(e.quaternion)}pointToLocal(t,n){return e.pointToLocalFrame(this.position,this.quaternion,t,n)}pointToWorld(t,n){return e.pointToWorldFrame(this.position,this.quaternion,t,n)}vectorToWorldFrame(e,t){return t===void 0&&(t=new s),this.quaternion.vmult(e,t),t}static pointToLocalFrame(e,t,n,r){return r===void 0&&(r=new s),n.vsub(e,r),t.conjugate(S),S.vmult(r,r),r}static pointToWorldFrame(e,t,n,r){return r===void 0&&(r=new s),t.vmult(n,r),r.vadd(e,r),r}static vectorToWorldFrame(e,t,n){return n===void 0&&(n=new s),e.vmult(t,n),n}static vectorToLocalFrame(e,t,n,r){return r===void 0&&(r=new s),t.w*=-1,t.vmult(n,r),t.w*=-1,r}},S=new g,C=class e extends b{constructor(e){e===void 0&&(e={});let{vertices:t=[],faces:n=[],normals:r=[],axes:i,boundingSphereRadius:a}=e;super({type:b.types.CONVEXPOLYHEDRON}),this.vertices=t,this.faces=n,this.faceNormals=r,this.faceNormals.length===0&&this.computeNormals(),a?this.boundingSphereRadius=a:this.updateBoundingSphereRadius(),this.worldVertices=[],this.worldVerticesNeedsUpdate=!0,this.worldFaceNormals=[],this.worldFaceNormalsNeedsUpdate=!0,this.uniqueAxes=i?i.slice():null,this.uniqueEdges=[],this.computeEdges()}computeEdges(){let e=this.faces,t=this.vertices,n=this.uniqueEdges;n.length=0;let r=new s;for(let i=0;i!==e.length;i++){let a=e[i],o=a.length;for(let e=0;e!==o;e++){let i=(e+1)%o;t[a[e]].vsub(t[a[i]],r),r.normalize();let s=!1;for(let e=0;e!==n.length;e++)if(n[e].almostEquals(r)||n[e].almostEquals(r)){s=!0;break}s||n.push(r.clone())}}}computeNormals(){this.faceNormals.length=this.faces.length;for(let e=0;e<this.faces.length;e++){for(let t=0;t<this.faces[e].length;t++)if(!this.vertices[this.faces[e][t]])throw Error(`Vertex ${this.faces[e][t]} not found!`);let t=this.faceNormals[e]||new s;this.getFaceNormal(e,t),t.negate(t),this.faceNormals[e]=t;let n=this.vertices[this.faces[e][0]];if(t.dot(n)<0){console.error(`.faceNormals[${e}] = Vec3(${t.toString()}) looks like it points into the shape? The vertices follow. Make sure they are ordered CCW around the normal, using the right hand rule.`);for(let t=0;t<this.faces[e].length;t++)console.warn(`.vertices[${this.faces[e][t]}] = Vec3(${this.vertices[this.faces[e][t]].toString()})`)}}}getFaceNormal(t,n){let r=this.faces[t],i=this.vertices[r[0]],a=this.vertices[r[1]],o=this.vertices[r[2]];e.computeNormal(i,a,o,n)}static computeNormal(e,t,n,r){let i=new s,a=new s;t.vsub(e,a),n.vsub(t,i),i.cross(a,r),r.isZero()||r.normalize()}clipAgainstHull(e,t,n,r,i,a,o,c,l){let u=new s,d=-1,f=-Number.MAX_VALUE;for(let e=0;e<n.faces.length;e++){u.copy(n.faceNormals[e]),i.vmult(u,u);let t=u.dot(a);t>f&&(f=t,d=e)}let p=[];for(let e=0;e<n.faces[d].length;e++){let t=n.vertices[n.faces[d][e]],a=new s;a.copy(t),i.vmult(a,a),r.vadd(a,a),p.push(a)}d>=0&&this.clipFaceAgainstHull(a,e,t,p,o,c,l)}findSeparatingAxis(e,t,n,r,i,a,o,c){let l=new s,u=new s,d=new s,f=new s,p=new s,m=new s,h=Number.MAX_VALUE,g=this;if(g.uniqueAxes)for(let o=0;o!==g.uniqueAxes.length;o++){n.vmult(g.uniqueAxes[o],l);let s=g.testSepAxis(l,e,t,n,r,i);if(s===!1)return!1;s<h&&(h=s,a.copy(l))}else{let s=o?o.length:g.faces.length;for(let c=0;c<s;c++){let s=o?o[c]:c;l.copy(g.faceNormals[s]),n.vmult(l,l);let u=g.testSepAxis(l,e,t,n,r,i);if(u===!1)return!1;u<h&&(h=u,a.copy(l))}}if(e.uniqueAxes)for(let o=0;o!==e.uniqueAxes.length;o++){i.vmult(e.uniqueAxes[o],u);let s=g.testSepAxis(u,e,t,n,r,i);if(s===!1)return!1;s<h&&(h=s,a.copy(u))}else{let o=c?c.length:e.faces.length;for(let s=0;s<o;s++){let o=c?c[s]:s;u.copy(e.faceNormals[o]),i.vmult(u,u);let l=g.testSepAxis(u,e,t,n,r,i);if(l===!1)return!1;l<h&&(h=l,a.copy(u))}}for(let o=0;o!==g.uniqueEdges.length;o++){n.vmult(g.uniqueEdges[o],f);for(let o=0;o!==e.uniqueEdges.length;o++)if(i.vmult(e.uniqueEdges[o],p),f.cross(p,m),!m.almostZero()){m.normalize();let o=g.testSepAxis(m,e,t,n,r,i);if(o===!1)return!1;o<h&&(h=o,a.copy(m))}}return r.vsub(t,d),d.dot(a)>0&&a.negate(a),!0}testSepAxis(t,n,r,i,a,o){let s=this;e.project(s,t,r,i,w),e.project(n,t,a,o,T);let c=w[0],l=w[1],u=T[0],d=T[1];if(c<d||u<l)return!1;let f=c-d,p=u-l;return f<p?f:p}calculateLocalInertia(e,t){let n=new s,r=new s;this.computeLocalAABB(r,n);let i=n.x-r.x,a=n.y-r.y,o=n.z-r.z;t.x=1/12*e*(2*a*2*a+2*o*2*o),t.y=1/12*e*(2*i*2*i+2*o*2*o),t.z=1/12*e*(2*a*2*a+2*i*2*i)}getPlaneConstantOfFace(e){let t=this.faces[e],n=this.faceNormals[e],r=this.vertices[t[0]];return-n.dot(r)}clipFaceAgainstHull(e,t,n,r,i,a,o){let c=new s,l=new s,u=new s,d=new s,f=new s,p=new s,m=new s,h=new s,g=this,_=[],v=-1,y=Number.MAX_VALUE;for(let t=0;t<g.faces.length;t++){c.copy(g.faceNormals[t]),n.vmult(c,c);let r=c.dot(e);r<y&&(y=r,v=t)}if(v<0)return;let b=g.faces[v];b.connectedFaces=[];for(let e=0;e<g.faces.length;e++)for(let t=0;t<g.faces[e].length;t++)b.indexOf(g.faces[e][t])!==-1&&e!==v&&b.connectedFaces.indexOf(e)===-1&&b.connectedFaces.push(e);let x=b.length;for(let e=0;e<x;e++){let i=g.vertices[b[e]],a=g.vertices[b[(e+1)%x]];i.vsub(a,l),u.copy(l),n.vmult(u,u),t.vadd(u,u),d.copy(this.faceNormals[v]),n.vmult(d,d),t.vadd(d,d),u.cross(d,f),f.negate(f),p.copy(i),n.vmult(p,p),t.vadd(p,p);let o=b.connectedFaces[e];m.copy(this.faceNormals[o]);let s=this.getPlaneConstantOfFace(o);h.copy(m),n.vmult(h,h);let c=s-h.dot(t);for(this.clipFaceAgainstPlane(r,_,h,c);r.length;)r.shift();for(;_.length;)r.push(_.shift())}m.copy(this.faceNormals[v]);let S=this.getPlaneConstantOfFace(v);h.copy(m),n.vmult(h,h);let C=S-h.dot(t);for(let e=0;e<r.length;e++){let t=h.dot(r[e])+C;if(t<=i&&(console.log(`clamped: depth=${t} to minDist=${i}`),t=i),t<=a){let n=r[e];if(t<=1e-6){let e={point:n,normal:h,depth:t};o.push(e)}}}}clipFaceAgainstPlane(e,t,n,r){let i,a,o=e.length;if(o<2)return t;let c=e[e.length-1],l=e[0];i=n.dot(c)+r;for(let u=0;u<o;u++){if(l=e[u],a=n.dot(l)+r,i<0){if(a<0){let e=new s;e.copy(l),t.push(e)}else{let e=new s;c.lerp(l,i/(i-a),e),t.push(e)}}else if(a<0){let e=new s;c.lerp(l,i/(i-a),e),t.push(e),t.push(l)}c=l,i=a}return t}computeWorldVertices(e,t){for(;this.worldVertices.length<this.vertices.length;)this.worldVertices.push(new s);let n=this.vertices,r=this.worldVertices;for(let i=0;i!==this.vertices.length;i++)t.vmult(n[i],r[i]),e.vadd(r[i],r[i]);this.worldVerticesNeedsUpdate=!1}computeLocalAABB(e,t){let n=this.vertices;e.set(Number.MAX_VALUE,Number.MAX_VALUE,Number.MAX_VALUE),t.set(-Number.MAX_VALUE,-Number.MAX_VALUE,-Number.MAX_VALUE);for(let r=0;r<this.vertices.length;r++){let i=n[r];i.x<e.x?e.x=i.x:i.x>t.x&&(t.x=i.x),i.y<e.y?e.y=i.y:i.y>t.y&&(t.y=i.y),i.z<e.z?e.z=i.z:i.z>t.z&&(t.z=i.z)}}computeWorldFaceNormals(e){let t=this.faceNormals.length;for(;this.worldFaceNormals.length<t;)this.worldFaceNormals.push(new s);let n=this.faceNormals,r=this.worldFaceNormals;for(let i=0;i!==t;i++)e.vmult(n[i],r[i]);this.worldFaceNormalsNeedsUpdate=!1}updateBoundingSphereRadius(){let e=0,t=this.vertices;for(let n=0;n!==t.length;n++){let r=t[n].lengthSquared();r>e&&(e=r)}this.boundingSphereRadius=Math.sqrt(e)}calculateWorldAABB(e,t,n,r){let i=this.vertices,a,o,c,l,u,d,f=new s;for(let n=0;n<i.length;n++)f.copy(i[n]),t.vmult(f,f),e.vadd(f,f),(a===void 0||f.x<a)&&(a=f.x),(l===void 0||f.x>l)&&(l=f.x),(o===void 0||f.y<o)&&(o=f.y),(u===void 0||f.y>u)&&(u=f.y),(c===void 0||f.z<c)&&(c=f.z),(d===void 0||f.z>d)&&(d=f.z);n.set(a,o,c),r.set(l,u,d)}volume(){return 4*Math.PI*this.boundingSphereRadius/3}getAveragePointLocal(e){e===void 0&&(e=new s);let t=this.vertices;for(let n=0;n<t.length;n++)e.vadd(t[n],e);return e.scale(1/t.length,e),e}transformAllPoints(e,t){let n=this.vertices.length,r=this.vertices;if(t){for(let e=0;e<n;e++){let n=r[e];t.vmult(n,n)}for(let e=0;e<this.faceNormals.length;e++){let n=this.faceNormals[e];t.vmult(n,n)}}if(e)for(let t=0;t<n;t++){let n=r[t];n.vadd(e,n)}}pointIsInside(e){let t=this.vertices,n=this.faces,r=this.faceNormals,i=new s;this.getAveragePointLocal(i);for(let a=0;a<this.faces.length;a++){let o=r[a],c=t[n[a][0]],l=new s;e.vsub(c,l);let u=o.dot(l),d=new s;i.vsub(c,d);let f=o.dot(d);if(u<0&&f>0||u>0&&f<0)return!1}return-1}static project(e,t,n,r,i){let a=e.vertices.length,o=E,s=0,c=0,l=D,u=e.vertices;l.setZero(),x.vectorToLocalFrame(n,r,t,o),x.pointToLocalFrame(n,r,l,l);let d=l.dot(o);c=s=u[0].dot(o);for(let e=1;e<a;e++){let t=u[e].dot(o);t>s&&(s=t),t<c&&(c=t)}if(c-=d,s-=d,c>s){let e=c;c=s,s=e}i[0]=s,i[1]=c}},w=[],T=[];new s;var E=new s,D=new s,O=class e extends b{constructor(e){super({type:b.types.BOX}),this.halfExtents=e,this.convexPolyhedronRepresentation=null,this.updateConvexPolyhedronRepresentation(),this.updateBoundingSphereRadius()}updateConvexPolyhedronRepresentation(){let e=this.halfExtents.x,t=this.halfExtents.y,n=this.halfExtents.z,r=s,i=new C({vertices:[new r(-e,-t,-n),new r(e,-t,-n),new r(e,t,-n),new r(-e,t,-n),new r(-e,-t,n),new r(e,-t,n),new r(e,t,n),new r(-e,t,n)],faces:[[3,2,1,0],[4,5,6,7],[5,4,0,1],[2,3,7,6],[0,4,7,3],[1,2,6,5]],axes:[new r(0,0,1),new r(0,1,0),new r(1,0,0)]});this.convexPolyhedronRepresentation=i,i.material=this.material}calculateLocalInertia(t,n){return n===void 0&&(n=new s),e.calculateInertia(this.halfExtents,t,n),n}static calculateInertia(e,t,n){n.x=1/12*t*(2*e.y*2*e.y+2*e.z*2*e.z),n.y=1/12*t*(2*e.x*2*e.x+2*e.z*2*e.z),n.z=1/12*t*(2*e.y*2*e.y+2*e.x*2*e.x)}getSideNormals(e,t){let n=this.halfExtents;if(e[0].set(n.x,0,0),e[1].set(0,n.y,0),e[2].set(0,0,n.z),e[3].set(-n.x,0,0),e[4].set(0,-n.y,0),e[5].set(0,0,-n.z),t!==void 0)for(let n=0;n!==e.length;n++)t.vmult(e[n],e[n]);return e}volume(){return 8*this.halfExtents.x*this.halfExtents.y*this.halfExtents.z}updateBoundingSphereRadius(){this.boundingSphereRadius=this.halfExtents.length()}forEachWorldCorner(e,t,n){let r=this.halfExtents,i=[[r.x,r.y,r.z],[-r.x,r.y,r.z],[-r.x,-r.y,r.z],[-r.x,-r.y,-r.z],[r.x,-r.y,-r.z],[r.x,r.y,-r.z],[-r.x,r.y,-r.z],[r.x,-r.y,r.z]];for(let r=0;r<i.length;r++)k.set(i[r][0],i[r][1],i[r][2]),t.vmult(k,k),e.vadd(k,k),n(k.x,k.y,k.z)}calculateWorldAABB(e,t,n,r){let i=this.halfExtents;A[0].set(i.x,i.y,i.z),A[1].set(-i.x,i.y,i.z),A[2].set(-i.x,-i.y,i.z),A[3].set(-i.x,-i.y,-i.z),A[4].set(i.x,-i.y,-i.z),A[5].set(i.x,i.y,-i.z),A[6].set(-i.x,i.y,-i.z),A[7].set(i.x,-i.y,i.z);let a=A[0];t.vmult(a,a),e.vadd(a,a),r.copy(a),n.copy(a);for(let i=1;i<8;i++){let a=A[i];t.vmult(a,a),e.vadd(a,a);let o=a.x,s=a.y,c=a.z;o>r.x&&(r.x=o),s>r.y&&(r.y=s),c>r.z&&(r.z=c),o<n.x&&(n.x=o),s<n.y&&(n.y=s),c<n.z&&(n.z=c)}}},k=new s,A=[new s,new s,new s,new s,new s,new s,new s,new s],j=class e extends h{constructor(t){t===void 0&&(t={}),super(),this.id=e.idCounter++,this.index=-1,this.world=null,this.vlambda=new s,this.collisionFilterGroup=typeof t.collisionFilterGroup==`number`?t.collisionFilterGroup:1,this.collisionFilterMask=typeof t.collisionFilterMask==`number`?t.collisionFilterMask:-1,this.collisionResponse=typeof t.collisionResponse!=`boolean`||t.collisionResponse,this.position=new s,this.previousPosition=new s,this.interpolatedPosition=new s,this.initPosition=new s,t.position&&(this.position.copy(t.position),this.previousPosition.copy(t.position),this.interpolatedPosition.copy(t.position),this.initPosition.copy(t.position)),this.velocity=new s,t.velocity&&this.velocity.copy(t.velocity),this.initVelocity=new s,this.force=new s;let n=typeof t.mass==`number`?t.mass:0;this.mass=n,this.invMass=n>0?1/n:0,this.material=t.material||null,this.linearDamping=typeof t.linearDamping==`number`?t.linearDamping:.01,this.type=n<=0?e.STATIC:e.DYNAMIC,typeof t.type==typeof e.STATIC&&(this.type=t.type),this.allowSleep=t.allowSleep===void 0||t.allowSleep,this.sleepState=e.AWAKE,this.sleepSpeedLimit=t.sleepSpeedLimit===void 0?.1:t.sleepSpeedLimit,this.sleepTimeLimit=t.sleepTimeLimit===void 0?1:t.sleepTimeLimit,this.timeLastSleepy=0,this.wakeUpAfterNarrowphase=!1,this.torque=new s,this.quaternion=new g,this.initQuaternion=new g,this.previousQuaternion=new g,this.interpolatedQuaternion=new g,t.quaternion&&(this.quaternion.copy(t.quaternion),this.initQuaternion.copy(t.quaternion),this.previousQuaternion.copy(t.quaternion),this.interpolatedQuaternion.copy(t.quaternion)),this.angularVelocity=new s,t.angularVelocity&&this.angularVelocity.copy(t.angularVelocity),this.initAngularVelocity=new s,this.shapes=[],this.shapeOffsets=[],this.shapeOrientations=[],this.inertia=new s,this.invInertia=new s,this.invInertiaWorld=new a,this.invMassSolve=0,this.invInertiaSolve=new s,this.invInertiaWorldSolve=new a,this.fixedRotation=t.fixedRotation!==void 0&&t.fixedRotation,this.angularDamping=t.angularDamping===void 0?.01:t.angularDamping,this.linearFactor=new s(1,1,1),t.linearFactor&&this.linearFactor.copy(t.linearFactor),this.angularFactor=new s(1,1,1),t.angularFactor&&this.angularFactor.copy(t.angularFactor),this.aabb=new d,this.aabbNeedsUpdate=!0,this.boundingRadius=0,this.wlambda=new s,this.isTrigger=!!t.isTrigger,t.shape&&this.addShape(t.shape),this.updateMassProperties()}wakeUp(){let t=this.sleepState;this.sleepState=e.AWAKE,this.wakeUpAfterNarrowphase=!1,t===e.SLEEPING&&this.dispatchEvent(e.wakeupEvent)}sleep(){this.sleepState=e.SLEEPING,this.velocity.set(0,0,0),this.angularVelocity.set(0,0,0),this.wakeUpAfterNarrowphase=!1}sleepTick(t){if(this.allowSleep){let n=this.sleepState,r=this.velocity.lengthSquared()+this.angularVelocity.lengthSquared(),i=this.sleepSpeedLimit**2;n===e.AWAKE&&r<i?(this.sleepState=e.SLEEPY,this.timeLastSleepy=t,this.dispatchEvent(e.sleepyEvent)):n===e.SLEEPY&&r>i?this.wakeUp():n===e.SLEEPY&&t-this.timeLastSleepy>this.sleepTimeLimit&&(this.sleep(),this.dispatchEvent(e.sleepEvent))}}updateSolveMassProperties(){this.sleepState===e.SLEEPING||this.type===e.KINEMATIC?(this.invMassSolve=0,this.invInertiaSolve.setZero(),this.invInertiaWorldSolve.setZero()):(this.invMassSolve=this.invMass,this.invInertiaSolve.copy(this.invInertia),this.invInertiaWorldSolve.copy(this.invInertiaWorld))}pointToLocalFrame(e,t){return t===void 0&&(t=new s),e.vsub(this.position,t),this.quaternion.conjugate().vmult(t,t),t}vectorToLocalFrame(e,t){return t===void 0&&(t=new s),this.quaternion.conjugate().vmult(e,t),t}pointToWorldFrame(e,t){return t===void 0&&(t=new s),this.quaternion.vmult(e,t),t.vadd(this.position,t),t}vectorToWorldFrame(e,t){return t===void 0&&(t=new s),this.quaternion.vmult(e,t),t}addShape(e,t,n){let r=new s,i=new g;return t&&r.copy(t),n&&i.copy(n),this.shapes.push(e),this.shapeOffsets.push(r),this.shapeOrientations.push(i),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,e.body=this,this}removeShape(e){let t=this.shapes.indexOf(e);return t===-1?console.warn(`Shape does not belong to the body`):(this.shapes.splice(t,1),this.shapeOffsets.splice(t,1),this.shapeOrientations.splice(t,1),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,e.body=null),this}updateBoundingRadius(){let e=this.shapes,t=this.shapeOffsets,n=e.length,r=0;for(let i=0;i!==n;i++){let n=e[i];n.updateBoundingSphereRadius();let a=t[i].length(),o=n.boundingSphereRadius;a+o>r&&(r=a+o)}this.boundingRadius=r}updateAABB(){let e=this.shapes,t=this.shapeOffsets,n=this.shapeOrientations,r=e.length,i=M,a=N,o=this.quaternion,s=this.aabb,c=ee;for(let l=0;l!==r;l++){let r=e[l];o.vmult(t[l],i),i.vadd(this.position,i),o.mult(n[l],a),r.calculateWorldAABB(i,a,c.lowerBound,c.upperBound),l===0?s.copy(c):s.extend(c)}this.aabbNeedsUpdate=!1}updateInertiaWorld(e){let t=this.invInertia;if(t.x!==t.y||t.y!==t.z||e){let e=te,n=P;e.setRotationFromQuaternion(this.quaternion),e.transpose(n),e.scale(t,e),e.mmult(n,this.invInertiaWorld)}}applyForce(t,n){if(n===void 0&&(n=new s),this.type!==e.DYNAMIC)return;this.sleepState===e.SLEEPING&&this.wakeUp();let r=ne;n.cross(t,r),this.force.vadd(t,this.force),this.torque.vadd(r,this.torque)}applyLocalForce(t,n){if(n===void 0&&(n=new s),this.type!==e.DYNAMIC)return;let r=re,i=ie;this.vectorToWorldFrame(t,r),this.vectorToWorldFrame(n,i),this.applyForce(r,i)}applyTorque(t){this.type===e.DYNAMIC&&(this.sleepState===e.SLEEPING&&this.wakeUp(),this.torque.vadd(t,this.torque))}applyImpulse(t,n){if(n===void 0&&(n=new s),this.type!==e.DYNAMIC)return;this.sleepState===e.SLEEPING&&this.wakeUp();let r=n,i=ae;i.copy(t),i.scale(this.invMass,i),this.velocity.vadd(i,this.velocity);let a=oe;r.cross(t,a),this.invInertiaWorld.vmult(a,a),this.angularVelocity.vadd(a,this.angularVelocity)}applyLocalImpulse(t,n){if(n===void 0&&(n=new s),this.type!==e.DYNAMIC)return;let r=F,i=se;this.vectorToWorldFrame(t,r),this.vectorToWorldFrame(n,i),this.applyImpulse(r,i)}updateMassProperties(){let e=ce;this.invMass=this.mass>0?1/this.mass:0;let t=this.inertia,n=this.fixedRotation;this.updateAABB(),e.set((this.aabb.upperBound.x-this.aabb.lowerBound.x)/2,(this.aabb.upperBound.y-this.aabb.lowerBound.y)/2,(this.aabb.upperBound.z-this.aabb.lowerBound.z)/2),O.calculateInertia(e,this.mass,t),this.invInertia.set(t.x>0&&!n?1/t.x:0,t.y>0&&!n?1/t.y:0,t.z>0&&!n?1/t.z:0),this.updateInertiaWorld(!0)}getVelocityAtWorldPoint(e,t){let n=new s;return e.vsub(this.position,n),this.angularVelocity.cross(n,t),this.velocity.vadd(t,t),t}integrate(t,n,r){if(this.previousPosition.copy(this.position),this.previousQuaternion.copy(this.quaternion),this.type!==e.DYNAMIC&&this.type!==e.KINEMATIC||this.sleepState===e.SLEEPING)return;let i=this.velocity,a=this.angularVelocity,o=this.position,s=this.force,c=this.torque,l=this.quaternion,u=this.invMass,d=this.invInertiaWorld,f=this.linearFactor,p=u*t;i.x+=s.x*p*f.x,i.y+=s.y*p*f.y,i.z+=s.z*p*f.z;let m=d.elements,h=this.angularFactor,g=c.x*h.x,_=c.y*h.y,v=c.z*h.z;a.x+=t*(m[0]*g+m[1]*_+m[2]*v),a.y+=t*(m[3]*g+m[4]*_+m[5]*v),a.z+=t*(m[6]*g+m[7]*_+m[8]*v),o.x+=i.x*t,o.y+=i.y*t,o.z+=i.z*t,l.integrate(this.angularVelocity,t,this.angularFactor,l),n&&(r?l.normalizeFast():l.normalize()),this.aabbNeedsUpdate=!0,this.updateInertiaWorld()}};j.idCounter=0,j.COLLIDE_EVENT_NAME=`collide`,j.DYNAMIC=1,j.STATIC=2,j.KINEMATIC=4,j.AWAKE=0,j.SLEEPY=1,j.SLEEPING=2,j.wakeupEvent={type:`wakeup`},j.sleepyEvent={type:`sleepy`},j.sleepEvent={type:`sleep`};var M=new s,N=new g,ee=new d,te=new a,P=new a;new a;var ne=new s,re=new s,ie=new s,ae=new s,oe=new s,F=new s,se=new s,ce=new s,le=class{constructor(){this.world=null,this.useBoundingBoxes=!1,this.dirty=!0}collisionPairs(e,t,n){throw Error(`collisionPairs not implemented for this BroadPhase class!`)}needBroadphaseCollision(e,t){return(e.collisionFilterGroup&t.collisionFilterMask)!==0&&(t.collisionFilterGroup&e.collisionFilterMask)!==0&&((e.type&j.STATIC)===0&&e.sleepState!==j.SLEEPING||(t.type&j.STATIC)===0&&t.sleepState!==j.SLEEPING)}intersectionTest(e,t,n,r){this.useBoundingBoxes?this.doBoundingBoxBroadphase(e,t,n,r):this.doBoundingSphereBroadphase(e,t,n,r)}doBoundingSphereBroadphase(e,t,n,r){let i=ue;t.position.vsub(e.position,i);let a=(e.boundingRadius+t.boundingRadius)**2;i.lengthSquared()<a&&(n.push(e),r.push(t))}doBoundingBoxBroadphase(e,t,n,r){e.aabbNeedsUpdate&&e.updateAABB(),t.aabbNeedsUpdate&&t.updateAABB(),e.aabb.overlaps(t.aabb)&&(n.push(e),r.push(t))}makePairsUnique(e,t){let n=de,r=fe,i=pe,a=e.length;for(let n=0;n!==a;n++)r[n]=e[n],i[n]=t[n];e.length=0,t.length=0;for(let e=0;e!==a;e++){let t=r[e].id,a=i[e].id,o=t<a?`${t},${a}`:`${a},${t}`;n[o]=e,n.keys.push(o)}for(let a=0;a!==n.keys.length;a++){let a=n.keys.pop(),o=n[a];e.push(r[o]),t.push(i[o]),delete n[a]}}setWorld(e){}static boundingSphereCheck(e,t){let n=new s;e.position.vsub(t.position,n);let r=e.shapes[0],i=t.shapes[0];return(r.boundingSphereRadius+i.boundingSphereRadius)**2>n.lengthSquared()}aabbQuery(e,t,n){return console.warn(`.aabbQuery is not implemented in this Broadphase subclass.`),[]}},ue=new s;new s,new g,new s;var de={keys:[]},fe=[],pe=[];new s,new s,new s;var me=class extends le{constructor(){super()}collisionPairs(e,t,n){let r=e.bodies,i=r.length,a,o;for(let e=0;e!==i;e++)for(let i=0;i!==e;i++)a=r[e],o=r[i],this.needBroadphaseCollision(a,o)&&this.intersectionTest(a,o,t,n)}aabbQuery(e,t,n){n===void 0&&(n=[]);for(let r=0;r<e.bodies.length;r++){let i=e.bodies[r];i.aabbNeedsUpdate&&i.updateAABB(),i.aabb.overlaps(t)&&n.push(i)}return n}},he=class{constructor(){this.rayFromWorld=new s,this.rayToWorld=new s,this.hitNormalWorld=new s,this.hitPointWorld=new s,this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}reset(){this.rayFromWorld.setZero(),this.rayToWorld.setZero(),this.hitNormalWorld.setZero(),this.hitPointWorld.setZero(),this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}abort(){this.shouldStop=!0}set(e,t,n,r,i,a,o){this.rayFromWorld.copy(e),this.rayToWorld.copy(t),this.hitNormalWorld.copy(n),this.hitPointWorld.copy(r),this.shape=i,this.body=a,this.distance=o}},ge=b.types.SPHERE,_e=b.types.PLANE,ve=b.types.BOX,ye=b.types.CYLINDER,be=b.types.CONVEXPOLYHEDRON,xe=b.types.HEIGHTFIELD,Se=b.types.TRIMESH,I=class e{get[ge](){return this._intersectSphere}get[_e](){return this._intersectPlane}get[ve](){return this._intersectBox}get[ye](){return this._intersectConvex}get[be](){return this._intersectConvex}get[xe](){return this._intersectHeightfield}get[Se](){return this._intersectTrimesh}constructor(t,n){t===void 0&&(t=new s),n===void 0&&(n=new s),this.from=t.clone(),this.to=n.clone(),this.direction=new s,this.precision=1e-4,this.checkCollisionResponse=!0,this.skipBackfaces=!1,this.collisionFilterMask=-1,this.collisionFilterGroup=-1,this.mode=e.ANY,this.result=new he,this.hasHit=!1,this.callback=e=>{}}intersectWorld(t,n){return this.mode=n.mode||e.ANY,this.result=n.result||new he,this.skipBackfaces=!!n.skipBackfaces,this.collisionFilterMask=n.collisionFilterMask===void 0?-1:n.collisionFilterMask,this.collisionFilterGroup=n.collisionFilterGroup===void 0?-1:n.collisionFilterGroup,this.checkCollisionResponse=n.checkCollisionResponse===void 0||n.checkCollisionResponse,n.from&&this.from.copy(n.from),n.to&&this.to.copy(n.to),this.callback=n.callback||(()=>{}),this.hasHit=!1,this.result.reset(),this.updateDirection(),this.getAABB(Ce),we.length=0,t.broadphase.aabbQuery(t,Ce,we),this.intersectBodies(we),this.hasHit}intersectBody(e,t){t&&(this.result=t,this.updateDirection());let n=this.checkCollisionResponse;if(n&&!e.collisionResponse||(this.collisionFilterGroup&e.collisionFilterMask)===0||(e.collisionFilterGroup&this.collisionFilterMask)===0)return;let r=Ee,i=R;for(let t=0,a=e.shapes.length;t<a;t++){let a=e.shapes[t];if((!n||a.collisionResponse)&&(e.quaternion.mult(e.shapeOrientations[t],i),e.quaternion.vmult(e.shapeOffsets[t],r),r.vadd(e.position,r),this.intersectShape(a,i,r,e),this.result.shouldStop))break}}intersectBodies(e,t){t&&(this.result=t,this.updateDirection());for(let t=0,n=e.length;!this.result.shouldStop&&t<n;t++)this.intersectBody(e[t])}updateDirection(){this.to.vsub(this.from,this.direction),this.direction.normalize()}intersectShape(e,t,n,r){if(function(e,t,n){n.vsub(e,yt);let r=yt.dot(t);return t.scale(r,bt),bt.vadd(e,bt),n.distanceTo(bt)}(this.from,this.direction,n)>e.boundingSphereRadius)return;let i=this[e.type];i&&i.call(this,e,t,n,r,e)}_intersectBox(e,t,n,r,i){return this._intersectConvex(e.convexPolyhedronRepresentation,t,n,r,i)}_intersectPlane(e,t,n,r,i){let a=this.from,o=this.to,c=this.direction,l=new s(0,0,1);t.vmult(l,l);let u=new s;a.vsub(n,u);let d=u.dot(l);if(o.vsub(n,u),d*u.dot(l)>0||a.distanceTo(o)<d)return;let f=l.dot(c);if(Math.abs(f)<this.precision)return;let p=new s,m=new s,h=new s;a.vsub(n,p);let g=-l.dot(p)/f;c.scale(g,m),a.vadd(m,h),this.reportIntersection(l,h,i,r,-1)}getAABB(e){let{lowerBound:t,upperBound:n}=e,r=this.to,i=this.from;t.x=Math.min(r.x,i.x),t.y=Math.min(r.y,i.y),t.z=Math.min(r.z,i.z),n.x=Math.max(r.x,i.x),n.y=Math.max(r.y,i.y),n.z=Math.max(r.z,i.z)}_intersectHeightfield(e,t,n,r,i){e.data,e.elementSize;let a=at;a.from.copy(this.from),a.to.copy(this.to),x.pointToLocalFrame(n,t,a.from,a.from),x.pointToLocalFrame(n,t,a.to,a.to),a.updateDirection();let o=ot,s,c,l,u;s=c=0,l=u=e.data.length-1;let f=new d;a.getAABB(f),e.getIndexOfPosition(f.lowerBound.x,f.lowerBound.y,o,!0),s=Math.max(s,o[0]),c=Math.max(c,o[1]),e.getIndexOfPosition(f.upperBound.x,f.upperBound.y,o,!0),l=Math.min(l,o[0]+1),u=Math.min(u,o[1]+1);for(let o=s;o<l;o++)for(let s=c;s<u;s++){if(this.result.shouldStop)return;if(e.getAabbAtIndex(o,s,f),f.overlapsRay(a)){if(e.getConvexTrianglePillar(o,s,!1),x.pointToWorldFrame(n,t,e.pillarOffset,it),this._intersectConvex(e.pillarConvex,t,it,r,i,rt),this.result.shouldStop)return;e.getConvexTrianglePillar(o,s,!0),x.pointToWorldFrame(n,t,e.pillarOffset,it),this._intersectConvex(e.pillarConvex,t,it,r,i,rt)}}}_intersectSphere(e,t,n,r,i){let a=this.from,o=this.to,s=e.radius,c=(o.x-a.x)**2+(o.y-a.y)**2+(o.z-a.z)**2,l=2*((o.x-a.x)*(a.x-n.x)+(o.y-a.y)*(a.y-n.y)+(o.z-a.z)*(a.z-n.z)),u=(a.x-n.x)**2+(a.y-n.y)**2+(a.z-n.z)**2-s**2,d=l**2-4*c*u,f=st,p=ct;if(!(d<0)){if(d===0)a.lerp(o,d,f),f.vsub(n,p),p.normalize(),this.reportIntersection(p,f,i,r,-1);else{let e=(-l-Math.sqrt(d))/(2*c),t=(-l+Math.sqrt(d))/(2*c);if(e>=0&&e<=1&&(a.lerp(o,e,f),f.vsub(n,p),p.normalize(),this.reportIntersection(p,f,i,r,-1)),this.result.shouldStop)return;t>=0&&t<=1&&(a.lerp(o,t,f),f.vsub(n,p),p.normalize(),this.reportIntersection(p,f,i,r,-1))}}}_intersectConvex(t,n,r,i,a,o){let s=lt,c=ut,l=o&&o.faceList||null,u=t.faces,d=t.vertices,f=t.faceNormals,p=this.direction,m=this.from,h=this.to,g=m.distanceTo(h),_=l?l.length:u.length,v=this.result;for(let t=0;!v.shouldStop&&t<_;t++){let o=l?l[t]:t,h=u[o],_=f[o];c.copy(d[h[0]]),n.vmult(c,c),c.vadd(r,c),c.vsub(m,c),n.vmult(_,s);let y=p.dot(s);if(Math.abs(y)<this.precision)continue;let b=s.dot(c)/y;if(!(b<0)){p.scale(b,z),z.vadd(m,z),et.copy(d[h[0]]),n.vmult(et,et),r.vadd(et,et);for(let t=1;!v.shouldStop&&t<h.length-1;t++){tt.copy(d[h[t]]),nt.copy(d[h[t+1]]),n.vmult(tt,tt),n.vmult(nt,nt),r.vadd(tt,tt),r.vadd(nt,nt);let c=z.distanceTo(m);!(e.pointInTriangle(z,et,tt,nt)||e.pointInTriangle(z,tt,et,nt))||c>g||this.reportIntersection(s,z,a,i,o)}}}}_intersectTrimesh(t,n,r,i,a,o){let s=dt,c=_t,l=vt,u=ut,d=ft,f=pt,p=mt,m=gt,h=ht,g=t.indices;t.vertices;let _=this.from,v=this.to,y=this.direction;l.position.copy(r),l.quaternion.copy(n),x.vectorToLocalFrame(r,n,y,d),x.pointToLocalFrame(r,n,_,f),x.pointToLocalFrame(r,n,v,p),p.x*=t.scale.x,p.y*=t.scale.y,p.z*=t.scale.z,f.x*=t.scale.x,f.y*=t.scale.y,f.z*=t.scale.z,p.vsub(f,d),d.normalize();let b=f.distanceSquared(p);t.tree.rayQuery(this,l,c);for(let o=0,l=c.length;!this.result.shouldStop&&o!==l;o++){let l=c[o];t.getNormal(l,s),t.getVertex(g[l*3],et),et.vsub(f,u);let p=d.dot(s),_=s.dot(u)/p;if(_<0)continue;d.scale(_,z),z.vadd(f,z),t.getVertex(g[l*3+1],tt),t.getVertex(g[l*3+2],nt);let v=z.distanceSquared(f);!(e.pointInTriangle(z,tt,et,nt)||e.pointInTriangle(z,et,tt,nt))||v>b||(x.vectorToWorldFrame(n,s,h),x.pointToWorldFrame(r,n,z,m),this.reportIntersection(h,m,a,i,l))}c.length=0}reportIntersection(t,n,r,i,a){let o=this.from,s=this.to,c=o.distanceTo(n),l=this.result;if(!(this.skipBackfaces&&t.dot(this.direction)>0))switch(l.hitFaceIndex=a===void 0?-1:a,this.mode){case e.ALL:this.hasHit=!0,l.set(o,s,t,n,r,i,c),l.hasHit=!0,this.callback(l);break;case e.CLOSEST:(c<l.distance||!l.hasHit)&&(this.hasHit=!0,l.hasHit=!0,l.set(o,s,t,n,r,i,c));break;case e.ANY:this.hasHit=!0,l.hasHit=!0,l.set(o,s,t,n,r,i,c),l.shouldStop=!0}}static pointInTriangle(e,t,n,r){r.vsub(t,yt),n.vsub(t,Te),e.vsub(t,L);let i=yt.dot(yt),a=yt.dot(Te),o=yt.dot(L),s=Te.dot(Te),c=Te.dot(L),l,u;return(l=s*o-a*c)>=0&&(u=i*c-a*o)>=0&&l+u<i*s-a*a}};I.CLOSEST=1,I.ANY=2,I.ALL=4;var Ce=new d,we=[],Te=new s,L=new s,Ee=new s,R=new g,z=new s,et=new s,tt=new s,nt=new s;new s,new he;var rt={faceList:[0]},it=new s,at=new I,ot=[],st=new s,ct=new s,lt=new s;new s,new s;var ut=new s,dt=new s,ft=new s,pt=new s,mt=new s,ht=new s,gt=new s;new d;var _t=[],vt=new x,yt=new s,bt=new s,xt=class e extends le{static checkBounds(e,t,n){let r,i;n===0?(r=e.position.x,i=t.position.x):n===1?(r=e.position.y,i=t.position.y):n===2&&(r=e.position.z,i=t.position.z);let a=e.boundingRadius,o=t.boundingRadius,s=r+a;return i-o<s}static insertionSortX(e){for(let t=1,n=e.length;t<n;t++){let n=e[t],r;for(r=t-1;r>=0&&!(e[r].aabb.lowerBound.x<=n.aabb.lowerBound.x);r--)e[r+1]=e[r];e[r+1]=n}return e}static insertionSortY(e){for(let t=1,n=e.length;t<n;t++){let n=e[t],r;for(r=t-1;r>=0&&!(e[r].aabb.lowerBound.y<=n.aabb.lowerBound.y);r--)e[r+1]=e[r];e[r+1]=n}return e}static insertionSortZ(e){for(let t=1,n=e.length;t<n;t++){let n=e[t],r;for(r=t-1;r>=0&&!(e[r].aabb.lowerBound.z<=n.aabb.lowerBound.z);r--)e[r+1]=e[r];e[r+1]=n}return e}constructor(e){super(),this.axisList=[],this.world=null,this.axisIndex=0;let t=this.axisList;this._addBodyHandler=e=>{t.push(e.body)},this._removeBodyHandler=e=>{let n=t.indexOf(e.body);n!==-1&&t.splice(n,1)},e&&this.setWorld(e)}setWorld(e){this.axisList.length=0;for(let t=0;t<e.bodies.length;t++)this.axisList.push(e.bodies[t]);e.removeEventListener(`addBody`,this._addBodyHandler),e.removeEventListener(`removeBody`,this._removeBodyHandler),e.addEventListener(`addBody`,this._addBodyHandler),e.addEventListener(`removeBody`,this._removeBodyHandler),this.world=e,this.dirty=!0}collisionPairs(t,n,r){let i=this.axisList,a=i.length,o=this.axisIndex,s,c;for(this.dirty&&=(this.sortList(),!1),s=0;s!==a;s++){let t=i[s];for(c=s+1;c<a;c++){let a=i[c];if(this.needBroadphaseCollision(t,a)){if(!e.checkBounds(t,a,o))break;this.intersectionTest(t,a,n,r)}}}}sortList(){let t=this.axisList,n=this.axisIndex,r=t.length;for(let e=0;e!==r;e++){let n=t[e];n.aabbNeedsUpdate&&n.updateAABB()}n===0?e.insertionSortX(t):n===1?e.insertionSortY(t):n===2&&e.insertionSortZ(t)}autoDetectAxis(){let e=0,t=0,n=0,r=0,i=0,a=0,o=this.axisList,s=o.length,c=1/s;for(let c=0;c!==s;c++){let s=o[c],l=s.position.x;e+=l,t+=l*l;let u=s.position.y;n+=u,r+=u*u;let d=s.position.z;i+=d,a+=d*d}let l=t-e*e*c,u=r-n*n*c,d=a-i*i*c;this.axisIndex=l>u?l>d?0:2:u>d?1:2}aabbQuery(e,t,n){n===void 0&&(n=[]),this.dirty&&=(this.sortList(),!1);let r=this.axisIndex,i=`x`;r===1&&(i=`y`),r===2&&(i=`z`);let a=this.axisList;t.lowerBound[i],t.upperBound[i];for(let e=0;e<a.length;e++){let r=a[e];r.aabbNeedsUpdate&&r.updateAABB(),r.aabb.overlaps(t)&&n.push(r)}return n}},St=class{static defaults(e,t){e===void 0&&(e={});for(let n in t)n in e||(e[n]=t[n]);return e}},Ct=class{constructor(){this.spatial=new s,this.rotational=new s}multiplyElement(e){return e.spatial.dot(this.spatial)+e.rotational.dot(this.rotational)}multiplyVectors(e,t){return e.dot(this.spatial)+t.dot(this.rotational)}},wt=class e{constructor(t,n,r,i){r===void 0&&(r=-1e6),i===void 0&&(i=1e6),this.id=e.idCounter++,this.minForce=r,this.maxForce=i,this.bi=t,this.bj=n,this.a=0,this.b=0,this.eps=0,this.jacobianElementA=new Ct,this.jacobianElementB=new Ct,this.enabled=!0,this.multiplier=0,this.setSpookParams(1e7,4,1/60)}setSpookParams(e,t,n){this.a=4/(n*(1+4*t)),this.b=4*t/(1+4*t),this.eps=4/(n*n*e*(1+4*t))}computeB(e,t,n){let r=this.computeGW(),i=this.computeGq(),a=this.computeGiMf();return-i*e-r*t-a*n}computeGq(){let e=this.jacobianElementA,t=this.jacobianElementB,n=this.bi,r=this.bj,i=n.position,a=r.position;return e.spatial.dot(i)+t.spatial.dot(a)}computeGW(){let e=this.jacobianElementA,t=this.jacobianElementB,n=this.bi,r=this.bj,i=n.velocity,a=r.velocity,o=n.angularVelocity,s=r.angularVelocity;return e.multiplyVectors(i,o)+t.multiplyVectors(a,s)}computeGWlambda(){let e=this.jacobianElementA,t=this.jacobianElementB,n=this.bi,r=this.bj,i=n.vlambda,a=r.vlambda,o=n.wlambda,s=r.wlambda;return e.multiplyVectors(i,o)+t.multiplyVectors(a,s)}computeGiMf(){let e=this.jacobianElementA,t=this.jacobianElementB,n=this.bi,r=this.bj,i=n.force,a=n.torque,o=r.force,s=r.torque,c=n.invMassSolve,l=r.invMassSolve;return i.scale(c,Tt),o.scale(l,Et),n.invInertiaWorldSolve.vmult(a,en),r.invInertiaWorldSolve.vmult(s,tn),e.multiplyVectors(Tt,en)+t.multiplyVectors(Et,tn)}computeGiMGt(){let e=this.jacobianElementA,t=this.jacobianElementB,n=this.bi,r=this.bj,i=n.invMassSolve,a=r.invMassSolve,o=n.invInertiaWorldSolve,s=r.invInertiaWorldSolve,c=i+a;return o.vmult(e.rotational,nn),c+=nn.dot(e.rotational),s.vmult(t.rotational,nn),c+=nn.dot(t.rotational)}addToWlambda(e){let t=this.jacobianElementA,n=this.jacobianElementB,r=this.bi,i=this.bj,a=rn;r.vlambda.addScaledVector(r.invMassSolve*e,t.spatial,r.vlambda),i.vlambda.addScaledVector(i.invMassSolve*e,n.spatial,i.vlambda),r.invInertiaWorldSolve.vmult(t.rotational,a),r.wlambda.addScaledVector(e,a,r.wlambda),i.invInertiaWorldSolve.vmult(n.rotational,a),i.wlambda.addScaledVector(e,a,i.wlambda)}computeC(){return this.computeGiMGt()+this.eps}};wt.idCounter=0;var Tt=new s,Et=new s,en=new s,tn=new s,nn=new s,rn=new s,an=class extends wt{constructor(e,t,n){n===void 0&&(n=1e6),super(e,t,0,n),this.restitution=0,this.ri=new s,this.rj=new s,this.ni=new s}computeB(e){let t=this.a,n=this.b,r=this.bi,i=this.bj,a=this.ri,o=this.rj,s=on,c=sn,l=r.velocity,u=r.angularVelocity;r.force,r.torque;let d=i.velocity,f=i.angularVelocity;i.force,i.torque;let p=cn,m=this.jacobianElementA,h=this.jacobianElementB,g=this.ni;a.cross(g,s),o.cross(g,c),g.negate(m.spatial),s.negate(m.rotational),h.spatial.copy(g),h.rotational.copy(c),p.copy(i.position),p.vadd(o,p),p.vsub(r.position,p),p.vsub(a,p);let _=g.dot(p),v=this.restitution+1,y=v*d.dot(g)-v*l.dot(g)+f.dot(c)-u.dot(s),b=this.computeGiMf();return-_*t-y*n-e*b}getImpactVelocityAlongNormal(){let e=ln,t=un,n=dn,r=fn,i=pn;return this.bi.position.vadd(this.ri,n),this.bj.position.vadd(this.rj,r),this.bi.getVelocityAtWorldPoint(n,e),this.bj.getVelocityAtWorldPoint(r,t),e.vsub(t,i),this.ni.dot(i)}},on=new s,sn=new s,cn=new s,ln=new s,un=new s,dn=new s,fn=new s,pn=new s;new s,new s,new s,new s,new s,new s,new s,new s,new s,new s;var mn=class extends wt{constructor(e,t,n){super(e,t,-n,n),this.ri=new s,this.rj=new s,this.t=new s}computeB(e){this.a;let t=this.b;this.bi,this.bj;let n=this.ri,r=this.rj,i=hn,a=gn,o=this.t;n.cross(o,i),r.cross(o,a);let s=this.jacobianElementA,c=this.jacobianElementB;o.negate(s.spatial),i.negate(s.rotational),c.spatial.copy(o),c.rotational.copy(a);let l=this.computeGW(),u=this.computeGiMf();return-l*t-e*u}},hn=new s,gn=new s,_n=class e{constructor(t,n,r){r=St.defaults(r,{friction:.3,restitution:.3,contactEquationStiffness:1e7,contactEquationRelaxation:3,frictionEquationStiffness:1e7,frictionEquationRelaxation:3}),this.id=e.idCounter++,this.materials=[t,n],this.friction=r.friction,this.restitution=r.restitution,this.contactEquationStiffness=r.contactEquationStiffness,this.contactEquationRelaxation=r.contactEquationRelaxation,this.frictionEquationStiffness=r.frictionEquationStiffness,this.frictionEquationRelaxation=r.frictionEquationRelaxation}};_n.idCounter=0;var vn=class e{constructor(t){t===void 0&&(t={});let n=``;typeof t==`string`&&(n=t,t={}),this.name=n,this.id=e.idCounter++,this.friction=t.friction===void 0?-1:t.friction,this.restitution=t.restitution===void 0?-1:t.restitution}};vn.idCounter=0,new s,new s,new s,new s,new s,new s,new s,new s,new s,new s,new s,new s,new s,new s,new s,new s,new s,new s,new s,new I,new s,new s,new s,new s(1,0,0),new s(0,1,0),new s(0,0,1),new s,new s,new s,new s,new s,new s,new s,new s,new s,new s,new s,new s,new s,new s,new s,new s,new s,new s,new s,new s;var yn=class extends b{constructor(){super({type:b.types.PLANE}),this.worldNormal=new s,this.worldNormalNeedsUpdate=!0,this.boundingSphereRadius=Number.MAX_VALUE}computeWorldNormal(e){let t=this.worldNormal;t.set(0,0,1),e.vmult(t,t),this.worldNormalNeedsUpdate=!1}calculateLocalInertia(e,t){return t===void 0&&(t=new s),t}volume(){return Number.MAX_VALUE}calculateWorldAABB(e,t,n,r){bn.set(0,0,1),t.vmult(bn,bn);let i=Number.MAX_VALUE;n.set(-i,-i,-i),r.set(i,i,i),bn.x===1?r.x=e.x:bn.x===-1&&(n.x=e.x),bn.y===1?r.y=e.y:bn.y===-1&&(n.y=e.y),bn.z===1?r.z=e.z:bn.z===-1&&(n.z=e.z)}updateBoundingSphereRadius(){this.boundingSphereRadius=Number.MAX_VALUE}},bn=new s;new s,new s,new s,new s,new s,new s,new s,new s,new s,new s,new d,new s,new d,new s,new s,new s,new s,new s,new s,new s,new d,new s,new x,new d;var xn=class{constructor(){this.equations=[]}solve(e,t){return 0}addEquation(e){e.enabled&&!e.bi.isTrigger&&!e.bj.isTrigger&&this.equations.push(e)}removeEquation(e){let t=this.equations,n=t.indexOf(e);n!==-1&&t.splice(n,1)}removeAllEquations(){this.equations.length=0}},Sn=class extends xn{constructor(){super(),this.iterations=10,this.tolerance=1e-7}solve(e,t){let n=0,r=this.iterations,i=this.tolerance*this.tolerance,a=this.equations,o=a.length,s=t.bodies,c=s.length,l,u,d,f,p,m;if(o!==0)for(let e=0;e!==c;e++)s[e].updateSolveMassProperties();let h=wn,g=Tn,_=Cn;h.length=o,g.length=o,_.length=o;for(let t=0;t!==o;t++){let n=a[t];_[t]=0,g[t]=n.computeB(e),h[t]=1/n.computeC()}if(o!==0){for(let e=0;e!==c;e++){let t=s[e],n=t.vlambda,r=t.wlambda;n.set(0,0,0),r.set(0,0,0)}for(n=0;n!==r;n++){f=0;for(let e=0;e!==o;e++){let t=a[e];l=g[e],u=h[e],m=_[e],p=t.computeGWlambda(),d=u*(l-p-t.eps*m),m+d<t.minForce?d=t.minForce-m:m+d>t.maxForce&&(d=t.maxForce-m),_[e]+=d,f+=d>0?d:-d,t.addToWlambda(d)}if(f*f<i)break}for(let e=0;e!==c;e++){let t=s[e],n=t.velocity,r=t.angularVelocity;t.vlambda.vmul(t.linearFactor,t.vlambda),n.vadd(t.vlambda,n),t.wlambda.vmul(t.angularFactor,t.wlambda),r.vadd(t.wlambda,r)}let t=a.length,v=1/e;for(;t--;)a[t].multiplier=_[t]*v}return n}},Cn=[],wn=[],Tn=[];j.STATIC;var En=class{constructor(){this.objects=[],this.type=Object}release(){let e=arguments.length;for(let t=0;t!==e;t++)this.objects.push(t<0||arguments.length<=t?void 0:arguments[t]);return this}get(){return this.objects.length===0?this.constructObject():this.objects.pop()}constructObject(){throw Error(`constructObject() not implemented in this Pool subclass yet!`)}resize(e){let t=this.objects;for(;t.length>e;)t.pop();for(;t.length<e;)t.push(this.constructObject());return this}},er=class extends En{constructor(){super(...arguments),this.type=s}constructObject(){return new s}},tr={sphereSphere:b.types.SPHERE,spherePlane:b.types.SPHERE|b.types.PLANE,boxBox:b.types.BOX|b.types.BOX,sphereBox:b.types.SPHERE|b.types.BOX,planeBox:b.types.PLANE|b.types.BOX,convexConvex:b.types.CONVEXPOLYHEDRON,sphereConvex:b.types.SPHERE|b.types.CONVEXPOLYHEDRON,planeConvex:b.types.PLANE|b.types.CONVEXPOLYHEDRON,boxConvex:b.types.BOX|b.types.CONVEXPOLYHEDRON,sphereHeightfield:b.types.SPHERE|b.types.HEIGHTFIELD,boxHeightfield:b.types.BOX|b.types.HEIGHTFIELD,convexHeightfield:b.types.CONVEXPOLYHEDRON|b.types.HEIGHTFIELD,sphereParticle:b.types.PARTICLE|b.types.SPHERE,planeParticle:b.types.PLANE|b.types.PARTICLE,boxParticle:b.types.BOX|b.types.PARTICLE,convexParticle:b.types.PARTICLE|b.types.CONVEXPOLYHEDRON,cylinderCylinder:b.types.CYLINDER,sphereCylinder:b.types.SPHERE|b.types.CYLINDER,planeCylinder:b.types.PLANE|b.types.CYLINDER,boxCylinder:b.types.BOX|b.types.CYLINDER,convexCylinder:b.types.CONVEXPOLYHEDRON|b.types.CYLINDER,heightfieldCylinder:b.types.HEIGHTFIELD|b.types.CYLINDER,particleCylinder:b.types.PARTICLE|b.types.CYLINDER,sphereTrimesh:b.types.SPHERE|b.types.TRIMESH,planeTrimesh:b.types.PLANE|b.types.TRIMESH},nr=class{get[tr.sphereSphere](){return this.sphereSphere}get[tr.spherePlane](){return this.spherePlane}get[tr.boxBox](){return this.boxBox}get[tr.sphereBox](){return this.sphereBox}get[tr.planeBox](){return this.planeBox}get[tr.convexConvex](){return this.convexConvex}get[tr.sphereConvex](){return this.sphereConvex}get[tr.planeConvex](){return this.planeConvex}get[tr.boxConvex](){return this.boxConvex}get[tr.sphereHeightfield](){return this.sphereHeightfield}get[tr.boxHeightfield](){return this.boxHeightfield}get[tr.convexHeightfield](){return this.convexHeightfield}get[tr.sphereParticle](){return this.sphereParticle}get[tr.planeParticle](){return this.planeParticle}get[tr.boxParticle](){return this.boxParticle}get[tr.convexParticle](){return this.convexParticle}get[tr.cylinderCylinder](){return this.convexConvex}get[tr.sphereCylinder](){return this.sphereConvex}get[tr.planeCylinder](){return this.planeConvex}get[tr.boxCylinder](){return this.boxConvex}get[tr.convexCylinder](){return this.convexConvex}get[tr.heightfieldCylinder](){return this.heightfieldCylinder}get[tr.particleCylinder](){return this.particleCylinder}get[tr.sphereTrimesh](){return this.sphereTrimesh}get[tr.planeTrimesh](){return this.planeTrimesh}constructor(e){this.contactPointPool=[],this.frictionEquationPool=[],this.result=[],this.frictionResult=[],this.v3pool=new er,this.world=e,this.currentContactMaterial=e.defaultContactMaterial,this.enableFrictionReduction=!1}createContactEquation(e,t,n,r,i,a){let o;this.contactPointPool.length?(o=this.contactPointPool.pop(),o.bi=e,o.bj=t):o=new an(e,t),o.enabled=e.collisionResponse&&t.collisionResponse&&n.collisionResponse&&r.collisionResponse;let s=this.currentContactMaterial;o.restitution=s.restitution,o.setSpookParams(s.contactEquationStiffness,s.contactEquationRelaxation,this.world.dt);let c=n.material||e.material,l=r.material||t.material;return c&&l&&c.restitution>=0&&l.restitution>=0&&(o.restitution=c.restitution*l.restitution),o.si=i||n,o.sj=a||r,o}createFrictionEquationsFromContact(e,t){let n=e.bi,r=e.bj,i=e.si,a=e.sj,o=this.world,s=this.currentContactMaterial,c=s.friction,l=i.material||n.material,u=a.material||r.material;if(l&&u&&l.friction>=0&&u.friction>=0&&(c=l.friction*u.friction),c>0){let i=c*(o.frictionGravity||o.gravity).length(),a=n.invMass+r.invMass;a>0&&(a=1/a);let l=this.frictionEquationPool,u=l.length?l.pop():new mn(n,r,i*a),d=l.length?l.pop():new mn(n,r,i*a);return u.bi=d.bi=n,u.bj=d.bj=r,u.minForce=d.minForce=-i*a,u.maxForce=d.maxForce=i*a,u.ri.copy(e.ri),u.rj.copy(e.rj),d.ri.copy(e.ri),d.rj.copy(e.rj),e.ni.tangents(u.t,d.t),u.setSpookParams(s.frictionEquationStiffness,s.frictionEquationRelaxation,o.dt),d.setSpookParams(s.frictionEquationStiffness,s.frictionEquationRelaxation,o.dt),u.enabled=d.enabled=e.enabled,t.push(u,d),!0}return!1}createFrictionFromAverage(e){let t=this.result[this.result.length-1];if(!this.createFrictionEquationsFromContact(t,this.frictionResult)||e===1)return;let n=this.frictionResult[this.frictionResult.length-2],r=this.frictionResult[this.frictionResult.length-1];rr.setZero(),ir.setZero(),ar.setZero();let i=t.bi;t.bj;for(let n=0;n!==e;n++)(t=this.result[this.result.length-1-n]).bi===i?(rr.vsub(t.ni,rr),ir.vadd(t.rj,ir),ar.vadd(t.ri,ar)):(rr.vadd(t.ni,rr),ir.vadd(t.ri,ir),ar.vadd(t.rj,ar));let a=1/e;ir.scale(a,n.ri),ar.scale(a,n.rj),r.ri.copy(n.ri),r.rj.copy(n.rj),rr.normalize(),rr.tangents(n.t,r.t)}getContacts(e,t,n,r,i,a,o){this.contactPointPool=i,this.frictionEquationPool=o,this.result=r,this.frictionResult=a;let s=cr,c=lr,l=or,u=sr;for(let r=0,i=e.length;r!==i;r++){let i=e[r],a=t[r],o=null;i.material&&a.material&&(o=n.getContactMaterial(i.material,a.material)||null);let d=i.type&j.KINEMATIC&&a.type&j.STATIC||i.type&j.STATIC&&a.type&j.KINEMATIC||i.type&j.KINEMATIC&&a.type&j.KINEMATIC;for(let e=0;e<i.shapes.length;e++){i.quaternion.mult(i.shapeOrientations[e],s),i.quaternion.vmult(i.shapeOffsets[e],l),l.vadd(i.position,l);let t=i.shapes[e];for(let e=0;e<a.shapes.length;e++){a.quaternion.mult(a.shapeOrientations[e],c),a.quaternion.vmult(a.shapeOffsets[e],u),u.vadd(a.position,u);let r=a.shapes[e];if(!(t.collisionFilterMask&r.collisionFilterGroup&&r.collisionFilterMask&t.collisionFilterGroup)||l.distanceTo(u)>t.boundingSphereRadius+r.boundingSphereRadius)continue;let f=null;t.material&&r.material&&(f=n.getContactMaterial(t.material,r.material)||null),this.currentContactMaterial=f||o||n.defaultContactMaterial;let p=t.type|r.type,m=this[p];m&&(t.type<r.type?m.call(this,t,r,l,u,s,c,i,a,t,r,d):m.call(this,r,t,u,l,c,s,a,i,t,r,d))&&d&&(n.shapeOverlapKeeper.set(t.id,r.id),n.bodyOverlapKeeper.set(i.id,a.id))}}}}sphereSphere(e,t,n,r,i,a,o,s,c,l,u){if(u)return n.distanceSquared(r)<(e.radius+t.radius)**2;let d=this.createContactEquation(o,s,e,t,c,l);r.vsub(n,d.ni),d.ni.normalize(),d.ri.copy(d.ni),d.rj.copy(d.ni),d.ri.scale(e.radius,d.ri),d.rj.scale(-t.radius,d.rj),d.ri.vadd(n,d.ri),d.ri.vsub(o.position,d.ri),d.rj.vadd(r,d.rj),d.rj.vsub(s.position,d.rj),this.result.push(d),this.createFrictionEquationsFromContact(d,this.frictionResult)}spherePlane(e,t,n,r,i,a,o,s,c,l,u){let d=this.createContactEquation(o,s,e,t,c,l);if(d.ni.set(0,0,1),a.vmult(d.ni,d.ni),d.ni.negate(d.ni),d.ni.normalize(),d.ni.scale(e.radius,d.ri),n.vsub(r,ti),d.ni.scale(d.ni.dot(ti),ni),ti.vsub(ni,d.rj),-ti.dot(d.ni)<=e.radius){if(u)return!0;let e=d.ri,t=d.rj;e.vadd(n,e),e.vsub(o.position,e),t.vadd(r,t),t.vsub(s.position,t),this.result.push(d),this.createFrictionEquationsFromContact(d,this.frictionResult)}}boxBox(e,t,n,r,i,a,o,s,c,l,u){return e.convexPolyhedronRepresentation.material=e.material,t.convexPolyhedronRepresentation.material=t.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexConvex(e.convexPolyhedronRepresentation,t.convexPolyhedronRepresentation,n,r,i,a,o,s,e,t,u)}sphereBox(e,t,n,r,i,a,o,s,c,l,u){let d=this.v3pool,f=di;n.vsub(r,si),t.getSideNormals(f,a);let p=e.radius,m=!1,h=pi,g=mi,_=hi,v=null,y=0,b=0,x=0,S=null;for(let e=0,t=f.length;e!==t&&m===!1;e++){let t=ci;t.copy(f[e]);let n=t.length();t.normalize();let r=si.dot(t);if(r<n+p&&r>0){let i=li,a=ui;i.copy(f[(e+1)%3]),a.copy(f[(e+2)%3]);let o=i.length(),s=a.length();i.normalize(),a.normalize();let c=si.dot(i),l=si.dot(a);if(c<o&&c>-o&&l<s&&l>-s){let e=Math.abs(r-n-p);if((S===null||e<S)&&(S=e,b=c,x=l,v=n,h.copy(t),g.copy(i),_.copy(a),y++,u))return!0}}}if(y){m=!0;let i=this.createContactEquation(o,s,e,t,c,l);h.scale(-p,i.ri),i.ni.copy(h),i.ni.negate(i.ni),h.scale(v,h),g.scale(b,g),h.vadd(g,h),_.scale(x,_),h.vadd(_,i.rj),i.ri.vadd(n,i.ri),i.ri.vsub(o.position,i.ri),i.rj.vadd(r,i.rj),i.rj.vsub(s.position,i.rj),this.result.push(i),this.createFrictionEquationsFromContact(i,this.frictionResult)}let C=d.get(),w=fi;for(let i=0;i!==2&&!m;i++)for(let a=0;a!==2&&!m;a++)for(let d=0;d!==2&&!m;d++)if(C.set(0,0,0),i?C.vadd(f[0],C):C.vsub(f[0],C),a?C.vadd(f[1],C):C.vsub(f[1],C),d?C.vadd(f[2],C):C.vsub(f[2],C),r.vadd(C,w),w.vsub(n,w),w.lengthSquared()<p*p){if(u)return!0;m=!0;let i=this.createContactEquation(o,s,e,t,c,l);i.ri.copy(w),i.ri.normalize(),i.ni.copy(i.ri),i.ri.scale(p,i.ri),i.rj.copy(C),i.ri.vadd(n,i.ri),i.ri.vsub(o.position,i.ri),i.rj.vadd(r,i.rj),i.rj.vsub(s.position,i.rj),this.result.push(i),this.createFrictionEquationsFromContact(i,this.frictionResult)}d.release(C),C=null;let T=d.get(),E=d.get(),D=d.get(),O=d.get(),k=d.get(),A=f.length;for(let i=0;i!==A&&!m;i++)for(let a=0;a!==A&&!m;a++)if(i%3!=a%3){f[a].cross(f[i],T),T.normalize(),f[i].vadd(f[a],E),D.copy(n),D.vsub(E,D),D.vsub(r,D);let d=D.dot(T);T.scale(d,O);let h=0;for(;h===i%3||h===a%3;)h++;k.copy(n),k.vsub(O,k),k.vsub(E,k),k.vsub(r,k);let g=Math.abs(d),_=k.length();if(g<f[h].length()&&_<p){if(u)return!0;m=!0;let i=this.createContactEquation(o,s,e,t,c,l);E.vadd(O,i.rj),i.rj.copy(i.rj),k.negate(i.ni),i.ni.normalize(),i.ri.copy(i.rj),i.ri.vadd(r,i.ri),i.ri.vsub(n,i.ri),i.ri.normalize(),i.ri.scale(p,i.ri),i.ri.vadd(n,i.ri),i.ri.vsub(o.position,i.ri),i.rj.vadd(r,i.rj),i.rj.vsub(s.position,i.rj),this.result.push(i),this.createFrictionEquationsFromContact(i,this.frictionResult)}}d.release(T,E,D,O,k)}planeBox(e,t,n,r,i,a,o,s,c,l,u){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,t.convexPolyhedronRepresentation.id=t.id,this.planeConvex(e,t.convexPolyhedronRepresentation,n,r,i,a,o,s,e,t,u)}convexConvex(e,t,n,r,i,a,o,s,c,l,u,d,f){let p=ra;if(!(n.distanceTo(r)>e.boundingSphereRadius+t.boundingSphereRadius)&&e.findSeparatingAxis(t,n,i,r,a,p,d,f)){let d=[],f=ia;e.clipAgainstHull(n,i,t,r,a,p,-100,100,d);let m=0;for(let i=0;i!==d.length;i++){if(u)return!0;let a=this.createContactEquation(o,s,e,t,c,l),h=a.ri,g=a.rj;p.negate(a.ni),d[i].normal.negate(f),f.scale(d[i].depth,f),d[i].point.vadd(f,h),g.copy(d[i].point),h.vsub(n,h),g.vsub(r,g),h.vadd(n,h),h.vsub(o.position,h),g.vadd(r,g),g.vsub(s.position,g),this.result.push(a),m++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(a,this.frictionResult)}this.enableFrictionReduction&&m&&this.createFrictionFromAverage(m)}}sphereConvex(e,t,n,r,i,a,o,s,c,l,u){let d=this.v3pool;n.vsub(r,gi);let f=t.faceNormals,p=t.faces,m=t.vertices,h=e.radius,g=!1;for(let i=0;i!==m.length;i++){let d=m[i],f=bi;a.vmult(d,f),r.vadd(f,f);let p=yi;if(f.vsub(n,p),p.lengthSquared()<h*h){if(u)return!0;g=!0;let i=this.createContactEquation(o,s,e,t,c,l);i.ri.copy(p),i.ri.normalize(),i.ni.copy(i.ri),i.ri.scale(h,i.ri),f.vsub(r,i.rj),i.ri.vadd(n,i.ri),i.ri.vsub(o.position,i.ri),i.rj.vadd(r,i.rj),i.rj.vsub(s.position,i.rj),this.result.push(i),this.createFrictionEquationsFromContact(i,this.frictionResult);return}}for(let i=0,_=p.length;i!==_&&g===!1;i++){let _=f[i],v=p[i],y=xi;a.vmult(_,y);let b=Si;a.vmult(m[v[0]],b),b.vadd(r,b);let x=Ci;y.scale(-h,x),n.vadd(x,x);let S=wi;x.vsub(b,S);let C=S.dot(y),w=Ti;if(n.vsub(b,w),C<0&&w.dot(y)>0){let i=[];for(let e=0,t=v.length;e!==t;e++){let t=d.get();a.vmult(m[v[e]],t),r.vadd(t,t),i.push(t)}if(oi(i,y,n)){if(u)return!0;g=!0;let a=this.createContactEquation(o,s,e,t,c,l);y.scale(-h,a.ri),y.negate(a.ni);let f=d.get();y.scale(-C,f);let p=d.get();y.scale(-h,p),n.vsub(r,a.rj),a.rj.vadd(p,a.rj),a.rj.vadd(f,a.rj),a.rj.vadd(r,a.rj),a.rj.vsub(s.position,a.rj),a.ri.vadd(n,a.ri),a.ri.vsub(o.position,a.ri),d.release(f),d.release(p),this.result.push(a),this.createFrictionEquationsFromContact(a,this.frictionResult);for(let e=0,t=i.length;e!==t;e++)d.release(i[e]);return}for(let f=0;f!==v.length;f++){let p=d.get(),g=d.get();a.vmult(m[v[(f+1)%v.length]],p),a.vmult(m[v[(f+2)%v.length]],g),r.vadd(p,p),r.vadd(g,g);let _=_i;g.vsub(p,_);let y=vi;_.unit(y);let b=d.get(),x=d.get();n.vsub(p,x);let S=x.dot(y);y.scale(S,b),b.vadd(p,b);let C=d.get();if(b.vsub(n,C),S>0&&S*S<_.lengthSquared()&&C.lengthSquared()<h*h){if(u)return!0;let a=this.createContactEquation(o,s,e,t,c,l);b.vsub(r,a.rj),b.vsub(n,a.ni),a.ni.normalize(),a.ni.scale(h,a.ri),a.rj.vadd(r,a.rj),a.rj.vsub(s.position,a.rj),a.ri.vadd(n,a.ri),a.ri.vsub(o.position,a.ri),this.result.push(a),this.createFrictionEquationsFromContact(a,this.frictionResult);for(let e=0,t=i.length;e!==t;e++)d.release(i[e]);d.release(p),d.release(g),d.release(b),d.release(C),d.release(x);return}d.release(p),d.release(g),d.release(b),d.release(C),d.release(x)}for(let e=0,t=i.length;e!==t;e++)d.release(i[e])}}}planeConvex(e,t,n,r,i,a,o,s,c,l,u){let d=Ei,f=ea;f.set(0,0,1),i.vmult(f,f);let p=0,m=ta;for(let i=0;i!==t.vertices.length;i++)if(d.copy(t.vertices[i]),a.vmult(d,d),r.vadd(d,d),d.vsub(n,m),f.dot(m)<=0){if(u)return!0;let i=this.createContactEquation(o,s,e,t,c,l),a=na;f.scale(f.dot(m),a),d.vsub(a,a),a.vsub(n,i.ri),i.ni.copy(f),d.vsub(r,i.rj),i.ri.vadd(n,i.ri),i.ri.vsub(o.position,i.ri),i.rj.vadd(r,i.rj),i.rj.vsub(s.position,i.rj),this.result.push(i),p++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(i,this.frictionResult)}this.enableFrictionReduction&&p&&this.createFrictionFromAverage(p)}boxConvex(e,t,n,r,i,a,o,s,c,l,u){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexConvex(e.convexPolyhedronRepresentation,t,n,r,i,a,o,s,e,t,u)}sphereHeightfield(e,t,n,r,i,a,o,s,c,l,u){let d=t.data,f=e.radius,p=t.elementSize,m=va,h=_a;x.pointToLocalFrame(r,a,n,h);let g=Math.floor((h.x-f)/p)-1,_=Math.ceil((h.x+f)/p)+1,v=Math.floor((h.y-f)/p)-1,y=Math.ceil((h.y+f)/p)+1;if(_<0||y<0||g>d.length||v>d[0].length)return;g<0&&(g=0),_<0&&(_=0),v<0&&(v=0),y<0&&(y=0),g>=d.length&&(g=d.length-1),_>=d.length&&(_=d.length-1),y>=d[0].length&&(y=d[0].length-1),v>=d[0].length&&(v=d[0].length-1);let b=[];t.getRectMinMax(g,v,_,y,b);let S=b[0],C=b[1];if(h.z-f>C||h.z+f<S)return;let w=this.result;for(let c=g;c<_;c++)for(let l=v;l<y;l++){let d=w.length,f=!1;if(t.getConvexTrianglePillar(c,l,!1),x.pointToWorldFrame(r,a,t.pillarOffset,m),n.distanceTo(m)<t.pillarConvex.boundingSphereRadius+e.boundingSphereRadius&&(f=this.sphereConvex(e,t.pillarConvex,n,m,i,a,o,s,e,t,u)),u&&f||(t.getConvexTrianglePillar(c,l,!0),x.pointToWorldFrame(r,a,t.pillarOffset,m),n.distanceTo(m)<t.pillarConvex.boundingSphereRadius+e.boundingSphereRadius&&(f=this.sphereConvex(e,t.pillarConvex,n,m,i,a,o,s,e,t,u)),u&&f))return!0;if(w.length-d>2)return}}boxHeightfield(e,t,n,r,i,a,o,s,c,l,u){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexHeightfield(e.convexPolyhedronRepresentation,t,n,r,i,a,o,s,e,t,u)}convexHeightfield(e,t,n,r,i,a,o,s,c,l,u){let d=t.data,f=t.elementSize,p=e.boundingSphereRadius,m=ha,h=ga,g=ma;x.pointToLocalFrame(r,a,n,g);let _=Math.floor((g.x-p)/f)-1,v=Math.ceil((g.x+p)/f)+1,y=Math.floor((g.y-p)/f)-1,b=Math.ceil((g.y+p)/f)+1;if(v<0||b<0||_>d.length||y>d[0].length)return;_<0&&(_=0),v<0&&(v=0),y<0&&(y=0),b<0&&(b=0),_>=d.length&&(_=d.length-1),v>=d.length&&(v=d.length-1),b>=d[0].length&&(b=d[0].length-1),y>=d[0].length&&(y=d[0].length-1);let S=[];t.getRectMinMax(_,y,v,b,S);let C=S[0],w=S[1];if(!(g.z-p>w||g.z+p<C))for(let c=_;c<v;c++)for(let l=y;l<b;l++){let d=!1;if(t.getConvexTrianglePillar(c,l,!1),x.pointToWorldFrame(r,a,t.pillarOffset,m),n.distanceTo(m)<t.pillarConvex.boundingSphereRadius+e.boundingSphereRadius&&(d=this.convexConvex(e,t.pillarConvex,n,m,i,a,o,s,null,null,u,h,null)),u&&d||(t.getConvexTrianglePillar(c,l,!0),x.pointToWorldFrame(r,a,t.pillarOffset,m),n.distanceTo(m)<t.pillarConvex.boundingSphereRadius+e.boundingSphereRadius&&(d=this.convexConvex(e,t.pillarConvex,n,m,i,a,o,s,null,null,u,h,null)),u&&d))return!0}}sphereParticle(e,t,n,r,i,a,o,s,c,l,u){let d=ca;if(d.set(0,0,1),r.vsub(n,d),d.lengthSquared()<=e.radius*e.radius){if(u)return!0;let n=this.createContactEquation(s,o,t,e,c,l);d.normalize(),n.rj.copy(d),n.rj.scale(e.radius,n.rj),n.ni.copy(d),n.ni.negate(n.ni),n.ri.set(0,0,0),this.result.push(n),this.createFrictionEquationsFromContact(n,this.frictionResult)}}planeParticle(e,t,n,r,i,a,o,s,c,l,u){let d=aa;d.set(0,0,1),o.quaternion.vmult(d,d);let f=oa;if(r.vsub(o.position,f),d.dot(f)<=0){if(u)return!0;let n=this.createContactEquation(s,o,t,e,c,l);n.ni.copy(d),n.ni.negate(n.ni),n.ri.set(0,0,0);let i=sa;d.scale(d.dot(r),i),r.vsub(i,i),n.rj.copy(i),this.result.push(n),this.createFrictionEquationsFromContact(n,this.frictionResult)}}boxParticle(e,t,n,r,i,a,o,s,c,l,u){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexParticle(e.convexPolyhedronRepresentation,t,n,r,i,a,o,s,e,t,u)}convexParticle(e,t,n,r,i,a,o,s,c,l,u){let d=-1,f=da,p=pa,m=null,h=ua;if(h.copy(r),h.vsub(n,h),i.conjugate(la),la.vmult(h,h),e.pointIsInside(h)){e.worldVerticesNeedsUpdate&&e.computeWorldVertices(n,i),e.worldFaceNormalsNeedsUpdate&&e.computeWorldFaceNormals(i);for(let t=0,n=e.faces.length;t!==n;t++){let n=[e.worldVertices[e.faces[t][0]]],i=e.worldFaceNormals[t];r.vsub(n[0],fa);let a=-i.dot(fa);if(m===null||Math.abs(a)<Math.abs(m)){if(u)return!0;m=a,d=t,f.copy(i)}}if(d!==-1){let i=this.createContactEquation(s,o,t,e,c,l);f.scale(m,p),p.vadd(r,p),p.vsub(n,p),i.rj.copy(p),f.negate(i.ni),i.ri.set(0,0,0);let a=i.ri,u=i.rj;a.vadd(r,a),a.vsub(s.position,a),u.vadd(n,u),u.vsub(o.position,u),this.result.push(i),this.createFrictionEquationsFromContact(i,this.frictionResult)}else console.warn(`Point found inside convex, but did not find penetrating face!`)}}heightfieldCylinder(e,t,n,r,i,a,o,s,c,l,u){return this.convexHeightfield(t,e,r,n,a,i,s,o,c,l,u)}particleCylinder(e,t,n,r,i,a,o,s,c,l,u){return this.convexParticle(t,e,r,n,a,i,s,o,c,l,u)}sphereTrimesh(e,t,n,r,i,a,o,s,c,l,u){let d=_r,f=vr,p=yr,m=br,h=xr,g=Sr,_=Er,v=gr,y=mr,b=ei;x.pointToLocalFrame(r,a,n,h);let S=e.radius;_.lowerBound.set(h.x-S,h.y-S,h.z-S),_.upperBound.set(h.x+S,h.y+S,h.z+S),t.getTrianglesInAABB(_,b);let C=hr,w=e.radius*e.radius;for(let i=0;i<b.length;i++)for(let d=0;d<3;d++)if(t.getVertex(t.indices[b[i]*3+d],C),C.vsub(h,y),y.lengthSquared()<=w){if(v.copy(C),x.pointToWorldFrame(r,a,v,C),C.vsub(n,y),u)return!0;let i=this.createContactEquation(o,s,e,t,c,l);i.ni.copy(y),i.ni.normalize(),i.ri.copy(i.ni),i.ri.scale(e.radius,i.ri),i.ri.vadd(n,i.ri),i.ri.vsub(o.position,i.ri),i.rj.copy(C),i.rj.vsub(s.position,i.rj),this.result.push(i),this.createFrictionEquationsFromContact(i,this.frictionResult)}for(let i=0;i<b.length;i++)for(let _=0;_<3;_++){t.getVertex(t.indices[b[i]*3+_],d),t.getVertex(t.indices[b[i]*3+(_+1)%3],f),f.vsub(d,p),h.vsub(f,g);let v=g.dot(p);h.vsub(d,g);let y=g.dot(p);if(y>0&&v<0&&(h.vsub(d,g),m.copy(p),m.normalize(),y=g.dot(m),m.scale(y,g),g.vadd(d,g),g.distanceTo(h)<e.radius)){if(u)return!0;let i=this.createContactEquation(o,s,e,t,c,l);g.vsub(h,i.ni),i.ni.normalize(),i.ni.scale(e.radius,i.ri),i.ri.vadd(n,i.ri),i.ri.vsub(o.position,i.ri),x.pointToWorldFrame(r,a,g,g),g.vsub(s.position,i.rj),x.vectorToWorldFrame(a,i.ni,i.ni),x.vectorToWorldFrame(a,i.ri,i.ri),this.result.push(i),this.createFrictionEquationsFromContact(i,this.frictionResult)}}let T=Cr,E=wr,D=Tr,O=pr;for(let i=0,d=b.length;i!==d;i++){t.getTriangleVertices(b[i],T,E,D),t.getNormal(b[i],O),h.vsub(T,g);let d=g.dot(O);if(O.scale(d,g),h.vsub(g,g),d=g.distanceTo(h),I.pointInTriangle(g,T,E,D)&&d<e.radius){if(u)return!0;let i=this.createContactEquation(o,s,e,t,c,l);g.vsub(h,i.ni),i.ni.normalize(),i.ni.scale(e.radius,i.ri),i.ri.vadd(n,i.ri),i.ri.vsub(o.position,i.ri),x.pointToWorldFrame(r,a,g,g),g.vsub(s.position,i.rj),x.vectorToWorldFrame(a,i.ni,i.ni),x.vectorToWorldFrame(a,i.ri,i.ri),this.result.push(i),this.createFrictionEquationsFromContact(i,this.frictionResult)}}b.length=0}planeTrimesh(e,t,n,r,i,a,o,c,l,u,d){let f=new s,p=ur;p.set(0,0,1),i.vmult(p,p);for(let i=0;i<t.vertices.length/3;i++){t.getVertex(i,f);let m=new s;m.copy(f),x.pointToWorldFrame(r,a,m,f);let h=dr;if(f.vsub(n,h),p.dot(h)<=0){if(d)return!0;let n=this.createContactEquation(o,c,e,t,l,u);n.ni.copy(p);let r=fr;p.scale(h.dot(p),r),f.vsub(r,r),n.ri.copy(r),n.ri.vsub(o.position,n.ri),n.rj.copy(f),n.rj.vsub(c.position,n.rj),this.result.push(n),this.createFrictionEquationsFromContact(n,this.frictionResult)}}}},rr=new s,ir=new s,ar=new s,or=new s,sr=new s,cr=new g,lr=new g,ur=new s,dr=new s,fr=new s,pr=new s,mr=new s;new s;var hr=new s,gr=new s,_r=new s,vr=new s,yr=new s,br=new s,xr=new s,Sr=new s,Cr=new s,wr=new s,Tr=new s,Er=new d,ei=[],ti=new s,ni=new s,ri=new s,ii=new s,ai=new s;function oi(e,t,n){let r=null,i=e.length;for(let a=0;a!==i;a++){let o=e[a],s=ri;e[(a+1)%i].vsub(o,s);let c=ii;s.cross(t,c);let l=ai;n.vsub(o,l);let u=c.dot(l);if(r===null||u>0&&r===!0||u<=0&&r===!1)r===null&&(r=u>0);else return!1}return!0}var si=new s,ci=new s,li=new s,ui=new s,di=[new s,new s,new s,new s,new s,new s],fi=new s,pi=new s,mi=new s,hi=new s,gi=new s,_i=new s,vi=new s,yi=new s,bi=new s,xi=new s,Si=new s,Ci=new s,wi=new s,Ti=new s;new s,new s;var Ei=new s,ea=new s,ta=new s,na=new s,ra=new s,ia=new s,aa=new s,oa=new s,sa=new s,ca=new s,la=new g,ua=new s;new s;var da=new s,fa=new s,pa=new s,ma=new s,ha=new s,ga=[0],_a=new s,va=new s,ya=class{constructor(){this.current=[],this.previous=[]}getKey(e,t){if(t<e){let n=t;t=e,e=n}return e<<16|t}set(e,t){let n=this.getKey(e,t),r=this.current,i=0;for(;n>r[i];)i++;if(n!==r[i]){for(let e=r.length-1;e>=i;e--)r[e+1]=r[e];r[i]=n}}tick(){let e=this.current;this.current=this.previous,this.previous=e,this.current.length=0}getDiff(e,t){let n=this.current,r=this.previous,i=n.length,a=r.length,o=0;for(let t=0;t<i;t++){let i=n[t];for(;i>r[o];)o++;i===r[o]||ba(e,i)}o=0;for(let e=0;e<a;e++){let i=r[e];for(;i>n[o];)o++;n[o]===i||ba(t,i)}}};function ba(e,t){e.push((t&0xffff0000)>>16,t&65535)}var xa=(e,t)=>e<t?`${e}-${t}`:`${t}-${e}`,Sa=class{constructor(){this.data={keys:[]}}get(e,t){let n=xa(e,t);return this.data[n]}set(e,t,n){let r=xa(e,t);this.get(e,t)||this.data.keys.push(r),this.data[r]=n}delete(e,t){let n=xa(e,t),r=this.data.keys.indexOf(n);r!==-1&&this.data.keys.splice(r,1),delete this.data[n]}reset(){let e=this.data,t=e.keys;for(;t.length>0;){let n=t.pop();delete e[n]}}},Ca=class extends h{constructor(e){e===void 0&&(e={}),super(),this.dt=-1,this.allowSleep=!!e.allowSleep,this.contacts=[],this.frictionEquations=[],this.quatNormalizeSkip=e.quatNormalizeSkip===void 0?0:e.quatNormalizeSkip,this.quatNormalizeFast=e.quatNormalizeFast!==void 0&&e.quatNormalizeFast,this.time=0,this.stepnumber=0,this.default_dt=1/60,this.nextId=0,this.gravity=new s,e.gravity&&this.gravity.copy(e.gravity),e.frictionGravity&&(this.frictionGravity=new s,this.frictionGravity.copy(e.frictionGravity)),this.broadphase=e.broadphase===void 0?new me:e.broadphase,this.bodies=[],this.hasActiveBodies=!1,this.solver=e.solver===void 0?new Sn:e.solver,this.constraints=[],this.narrowphase=new nr(this),this.collisionMatrix=new m,this.collisionMatrixPrevious=new m,this.bodyOverlapKeeper=new ya,this.shapeOverlapKeeper=new ya,this.contactmaterials=[],this.contactMaterialTable=new Sa,this.defaultMaterial=new vn(`default`),this.defaultContactMaterial=new _n(this.defaultMaterial,this.defaultMaterial,{friction:.3,restitution:0}),this.doProfiling=!1,this.profile={solve:0,makeContactConstraints:0,broadphase:0,integrate:0,narrowphase:0},this.accumulator=0,this.subsystems=[],this.addBodyEvent={type:`addBody`,body:null},this.removeBodyEvent={type:`removeBody`,body:null},this.idToBodyMap={},this.broadphase.setWorld(this)}getContactMaterial(e,t){return this.contactMaterialTable.get(e.id,t.id)}collisionMatrixTick(){let e=this.collisionMatrixPrevious;this.collisionMatrixPrevious=this.collisionMatrix,this.collisionMatrix=e,this.collisionMatrix.reset(),this.bodyOverlapKeeper.tick(),this.shapeOverlapKeeper.tick()}addConstraint(e){this.constraints.push(e)}removeConstraint(e){let t=this.constraints.indexOf(e);t!==-1&&this.constraints.splice(t,1)}rayTest(e,t,n){n instanceof he?this.raycastClosest(e,t,{skipBackfaces:!0},n):this.raycastAll(e,t,{skipBackfaces:!0},n)}raycastAll(e,t,n,r){return n===void 0&&(n={}),n.mode=I.ALL,n.from=e,n.to=t,n.callback=r,wa.intersectWorld(this,n)}raycastAny(e,t,n,r){return n===void 0&&(n={}),n.mode=I.ANY,n.from=e,n.to=t,n.result=r,wa.intersectWorld(this,n)}raycastClosest(e,t,n,r){return n===void 0&&(n={}),n.mode=I.CLOSEST,n.from=e,n.to=t,n.result=r,wa.intersectWorld(this,n)}addBody(e){this.bodies.includes(e)||(e.index=this.bodies.length,this.bodies.push(e),e.world=this,e.initPosition.copy(e.position),e.initVelocity.copy(e.velocity),e.timeLastSleepy=this.time,e instanceof j&&(e.initAngularVelocity.copy(e.angularVelocity),e.initQuaternion.copy(e.quaternion)),this.collisionMatrix.setNumObjects(this.bodies.length),this.addBodyEvent.body=e,this.idToBodyMap[e.id]=e,this.dispatchEvent(this.addBodyEvent))}removeBody(e){e.world=null;let t=this.bodies.length-1,n=this.bodies,r=n.indexOf(e);if(r!==-1){n.splice(r,1);for(let e=0;e!==n.length;e++)n[e].index=e;this.collisionMatrix.setNumObjects(t),this.removeBodyEvent.body=e,delete this.idToBodyMap[e.id],this.dispatchEvent(this.removeBodyEvent)}}getBodyById(e){return this.idToBodyMap[e]}getShapeById(e){let t=this.bodies;for(let n=0;n<t.length;n++){let r=t[n].shapes;for(let t=0;t<r.length;t++){let n=r[t];if(n.id===e)return n}}return null}addContactMaterial(e){this.contactmaterials.push(e),this.contactMaterialTable.set(e.materials[0].id,e.materials[1].id,e)}removeContactMaterial(e){let t=this.contactmaterials.indexOf(e);t!==-1&&(this.contactmaterials.splice(t,1),this.contactMaterialTable.delete(e.materials[0].id,e.materials[1].id))}fixedStep(e,t){e===void 0&&(e=1/60),t===void 0&&(t=10);let n=Ta.now()/1e3;if(!this.lastCallTime)this.step(e,void 0,t);else{let r=n-this.lastCallTime;this.step(e,r,t)}this.lastCallTime=n}step(e,t,n){if(n===void 0&&(n=10),t===void 0)this.internalStep(e),this.time+=e;else{this.accumulator+=t;let r=Ta.now(),i=0;for(;this.accumulator>=e&&i<n&&(this.internalStep(e),this.accumulator-=e,i++,!(Ta.now()-r>e*1e3)););this.accumulator%=e;let a=this.accumulator/e;for(let e=0;e!==this.bodies.length;e++){let t=this.bodies[e];t.previousPosition.lerp(t.position,a,t.interpolatedPosition),t.previousQuaternion.slerp(t.quaternion,a,t.interpolatedQuaternion),t.previousQuaternion.normalize()}this.time+=t}}internalStep(e){this.dt=e;let t=this.contacts,n=io,r=ao,i=this.bodies.length,a=this.bodies,o=this.solver,s=this.gravity,c=this.doProfiling,l=this.profile,u=j.DYNAMIC,d=-1/0,f=this.constraints,p=ro;s.length();let m=s.x,h=s.y,g=s.z,_=0;for(c&&(d=Ta.now()),_=0;_!==i;_++){let e=a[_];if(e.type===u){let t=e.force,n=e.mass;t.x+=n*m,t.y+=n*h,t.z+=n*g}}for(let e=0,t=this.subsystems.length;e!==t;e++)this.subsystems[e].update();c&&(d=Ta.now()),n.length=0,r.length=0,this.broadphase.collisionPairs(this,n,r),c&&(l.broadphase=Ta.now()-d);let v=f.length;for(_=0;_!==v;_++){let e=f[_];if(!e.collideConnected)for(let t=n.length-1;t>=0;--t)(e.bodyA===n[t]&&e.bodyB===r[t]||e.bodyB===n[t]&&e.bodyA===r[t])&&(n.splice(t,1),r.splice(t,1))}this.collisionMatrixTick(),c&&(d=Ta.now());let y=no,b=t.length;for(_=0;_!==b;_++)y.push(t[_]);t.length=0;let x=this.frictionEquations.length;for(_=0;_!==x;_++)p.push(this.frictionEquations[_]);for(this.frictionEquations.length=0,this.narrowphase.getContacts(n,r,this,t,y,this.frictionEquations,p),c&&(l.narrowphase=Ta.now()-d),c&&(d=Ta.now()),_=0;_<this.frictionEquations.length;_++)o.addEquation(this.frictionEquations[_]);let S=t.length;for(let e=0;e!==S;e++){let n=t[e],r=n.bi,i=n.bj,a=n.si,s=n.sj,c;c=r.material&&i.material&&this.getContactMaterial(r.material,i.material)||this.defaultContactMaterial,c.friction,r.material&&i.material&&(r.material.friction>=0&&i.material.friction>=0&&r.material.friction*i.material.friction,r.material.restitution>=0&&i.material.restitution>=0&&(n.restitution=r.material.restitution*i.material.restitution)),o.addEquation(n),r.allowSleep&&r.type===j.DYNAMIC&&r.sleepState===j.SLEEPING&&i.sleepState===j.AWAKE&&i.type!==j.STATIC&&i.velocity.lengthSquared()+i.angularVelocity.lengthSquared()>=i.sleepSpeedLimit**2*2&&(r.wakeUpAfterNarrowphase=!0),i.allowSleep&&i.type===j.DYNAMIC&&i.sleepState===j.SLEEPING&&r.sleepState===j.AWAKE&&r.type!==j.STATIC&&r.velocity.lengthSquared()+r.angularVelocity.lengthSquared()>=r.sleepSpeedLimit**2*2&&(i.wakeUpAfterNarrowphase=!0),this.collisionMatrix.set(r,i,!0),this.collisionMatrixPrevious.get(r,i)||(to.body=i,to.contact=n,r.dispatchEvent(to),to.body=r,i.dispatchEvent(to)),this.bodyOverlapKeeper.set(r.id,i.id),this.shapeOverlapKeeper.set(a.id,s.id)}for(this.emitContactEvents(),c&&(l.makeContactConstraints=Ta.now()-d,d=Ta.now()),_=0;_!==i;_++){let e=a[_];e.wakeUpAfterNarrowphase&&=(e.wakeUp(),!1)}for(v=f.length,_=0;_!==v;_++){let e=f[_];e.update();for(let t=0,n=e.equations.length;t!==n;t++){let n=e.equations[t];o.addEquation(n)}}o.solve(e,this),c&&(l.solve=Ta.now()-d),o.removeAllEquations();let C=Math.pow;for(_=0;_!==i;_++){let t=a[_];if(t.type&u){let n=C(1-t.linearDamping,e),r=t.velocity;r.scale(n,r);let i=t.angularVelocity;if(i){let n=C(1-t.angularDamping,e);i.scale(n,i)}}}this.dispatchEvent(eo),c&&(d=Ta.now());let w=this.stepnumber%(this.quatNormalizeSkip+1)===0,T=this.quatNormalizeFast;for(_=0;_!==i;_++)a[_].integrate(e,w,T);this.clearForces(),this.broadphase.dirty=!0,c&&(l.integrate=Ta.now()-d),this.stepnumber+=1,this.dispatchEvent(Ea);let E=!0;if(this.allowSleep)for(E=!1,_=0;_!==i;_++){let e=a[_];e.sleepTick(this.time),e.sleepState!==j.SLEEPING&&(E=!0)}this.hasActiveBodies=E}emitContactEvents(){let e=this.hasAnyEventListener(`beginContact`),t=this.hasAnyEventListener(`endContact`);if((e||t)&&this.bodyOverlapKeeper.getDiff(oo,so),e){for(let e=0,t=oo.length;e<t;e+=2)co.bodyA=this.getBodyById(oo[e]),co.bodyB=this.getBodyById(oo[e+1]),this.dispatchEvent(co);co.bodyA=co.bodyB=null}if(t){for(let e=0,t=so.length;e<t;e+=2)lo.bodyA=this.getBodyById(so[e]),lo.bodyB=this.getBodyById(so[e+1]),this.dispatchEvent(lo);lo.bodyA=lo.bodyB=null}oo.length=so.length=0;let n=this.hasAnyEventListener(`beginShapeContact`),r=this.hasAnyEventListener(`endShapeContact`);if((n||r)&&this.shapeOverlapKeeper.getDiff(oo,so),n){for(let e=0,t=oo.length;e<t;e+=2){let t=this.getShapeById(oo[e]),n=this.getShapeById(oo[e+1]);uo.shapeA=t,uo.shapeB=n,t&&(uo.bodyA=t.body),n&&(uo.bodyB=n.body),this.dispatchEvent(uo)}uo.bodyA=uo.bodyB=uo.shapeA=uo.shapeB=null}if(r){for(let e=0,t=so.length;e<t;e+=2){let t=this.getShapeById(so[e]),n=this.getShapeById(so[e+1]);fo.shapeA=t,fo.shapeB=n,t&&(fo.bodyA=t.body),n&&(fo.bodyB=n.body),this.dispatchEvent(fo)}fo.bodyA=fo.bodyB=fo.shapeA=fo.shapeB=null}}clearForces(){let e=this.bodies,t=e.length;for(let n=0;n!==t;n++){let t=e[n];t.force,t.torque,t.force.set(0,0,0),t.torque.set(0,0,0)}}};new d;var wa=new I,Ta=globalThis.performance||{};if(!Ta.now){let e=Date.now();Ta.timing&&Ta.timing.navigationStart&&(e=Ta.timing.navigationStart),Ta.now=()=>Date.now()-e}new s;var Ea={type:`postStep`},eo={type:`preStep`},to={type:j.COLLIDE_EVENT_NAME,body:null,contact:null},no=[],ro=[],io=[],ao=[],oo=[],so=[],co={type:`beginContact`,bodyA:null,bodyB:null},lo={type:`endContact`,bodyA:null,bodyB:null},uo={type:`beginShapeContact`,bodyA:null,bodyB:null,shapeA:null,shapeB:null},fo={type:`endShapeContact`,bodyA:null,bodyB:null,shapeA:null,shapeB:null},po=`attached`,mo=1e3,ho=1001,go=1002,_o=1003,vo=1004,yo=1005,bo=1006,xo=1007,So=1008,Co=1009,wo=1010,To=1011,Eo=1012,es=1013,ts=1014,ns=1015,rs=1016,is=1017,as=1018,os=1020,ss=35902,cs=35899,ls=1021,us=1022,ds=1023,fs=1026,ps=1027,ms=1028,hs=1029,gs=1030,_s=1031,vs=1033,ys=33776,bs=33777,xs=33778,Ss=33779,Cs=35840,ws=35841,Ts=35842,Es=35843,ec=36196,tc=37492,nc=37496,rc=37488,ic=37489,ac=37490,oc=37491,sc=37808,cc=37809,lc=37810,uc=37811,dc=37812,fc=37813,pc=37814,mc=37815,hc=37816,gc=37817,_c=37818,vc=37819,yc=37820,bc=37821,xc=36492,Sc=36494,Cc=36495,wc=36283,Tc=36284,Ec=36285,el=36286,tl=2300,nl=2301,rl=2302,il=2303,al=2400,ol=2401,sl=2402,cl=3200,ll=`srgb`,ul=`srgb-linear`,dl=`linear`,fl=`srgb`,pl=7680,ml=35044,hl=35048,gl=2e3;function _l(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var vl={};function yl(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function bl(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function B(...e){e=bl(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function V(...e){e=bl(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function xl(...e){let t=e.join(` `);t in vl||(vl[t]=!0,B(...e))}var Sl={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},Cl=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},wl=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),Tl=1234567,El=Math.PI/180,eu=180/Math.PI;function tu(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(wl[e&255]+wl[e>>8&255]+wl[e>>16&255]+wl[e>>24&255]+`-`+wl[t&255]+wl[t>>8&255]+`-`+wl[t>>16&15|64]+wl[t>>24&255]+`-`+wl[n&63|128]+wl[n>>8&255]+`-`+wl[n>>16&255]+wl[n>>24&255]+wl[r&255]+wl[r>>8&255]+wl[r>>16&255]+wl[r>>24&255]).toLowerCase()}function H(e,t,n){return Math.max(t,Math.min(n,e))}function nu(e,t){return(e%t+t)%t}function ru(e,t,n){return(1-n)*e+n*t}function iu(e){return 2**Math.floor(Math.log2(e))}function au(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function ou(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=au(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function su(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=au(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var U={DEG2RAD:El,RAD2DEG:eu,generateUUID:tu,clamp:H,euclideanModulo:nu,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:ru,damp:function(e,t,n,r){return ru(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(nu(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(Tl=e);let t=Tl+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*El},radToDeg:function(e){return e*eu},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:iu,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:B(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:su,denormalize:ou},W=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=H(this.x,e.x,t.x),this.y=H(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=H(this.x,e,t),this.y=H(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(H(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},cu=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:B(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(H(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(uu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(uu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=H(this.x,e.x,t.x),this.y=H(this.y,e.y,t.y),this.z=H(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=H(this.x,e,t),this.y=H(this.y,e,t),this.z=H(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return lu.copy(this).projectOnVector(e),this.sub(lu)}reflect(e){return this.sub(lu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(H(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},lu=new G,uu=new cu,K=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return xl(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(du.makeScale(e,t)),this}rotate(e){return xl(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(du.makeRotation(-e)),this}translate(e,t){return xl(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(du.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},du=new K,fu=new K().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pu=new K().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),q=function(){let e={enabled:!0,workingColorSpace:ul,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=mu(e.r),e.g=mu(e.g),e.b=mu(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=hu(e.r),e.g=hu(e.g),e.b=hu(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?dl:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[ul]:{primaries:t,whitePoint:r,transfer:dl,toXYZ:fu,fromXYZ:pu,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ll},outputColorSpaceConfig:{drawingBufferColorSpace:ll}},[ll]:{primaries:t,whitePoint:r,transfer:fl,toXYZ:fu,fromXYZ:pu,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ll}}}),e}();function mu(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function hu(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var gu,_u=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{gu===void 0&&(gu=_l(`canvas`)),gu.width=e.width,gu.height=e.height;let t=gu.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=gu}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=_l(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=mu(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(mu(t[e]/255)*255):t[e]=mu(t[e]);return{data:t,width:e.width,height:e.height}}return B(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},vu=0,yu=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:vu++}),this.uuid=tu(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(bu(r[t].image)):e.push(bu(r[t]))}else e=bu(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function bu(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?_u.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(B(`Texture: Unable to serialize Texture.`),{})}var xu=0,Su=new G,Cu=class e extends Cl{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=ho,i=ho,a=bo,o=So,s=ds,c=Co,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xu++}),this.uuid=tu(),this.name=``,this.source=new yu(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new W(0,0),this.repeat=new W(1,1),this.center=new W(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new K,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Su).x}get height(){return this.source.getSize(Su).y}get depth(){return this.source.getSize(Su).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){B(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case mo:e.x-=Math.floor(e.x);break;case ho:e.x=e.x<0?0:1;break;case go:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case mo:e.y-=Math.floor(e.y);break;case ho:e.y=e.y<0?0:1;break;case go:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Cu.DEFAULT_IMAGE=null,Cu.DEFAULT_MAPPING=300,Cu.DEFAULT_ANISOTROPY=1;var J=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=H(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=H(this.x,e.x,t.x),this.y=H(this.y,e.y,t.y),this.z=H(this.z,e.z,t.z),this.w=H(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=H(this.x,e,t),this.y=H(this.y,e,t),this.z=H(this.z,e,t),this.w=H(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},wu=class extends Cl{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bo,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new J(0,0,e,t),this.scissorTest=!1,this.viewport=new J(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Cu({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:bo,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new yu(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Tu=class extends wu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Eu=class extends Cu{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=_o,this.minFilter=_o,this.wrapR=ho,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},t=class extends Cu{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=_o,this.minFilter=_o,this.wrapR=ho,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Y=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/td.setFromMatrixColumn(e,0).length(),i=1/td.setFromMatrixColumn(e,1).length(),a=1/td.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(rd,e,id)}lookAt(e,t,n){let r=this.elements;return sd.subVectors(e,t),sd.lengthSq()===0&&(sd.z=1),sd.normalize(),ad.crossVectors(n,sd),ad.lengthSq()===0&&(Math.abs(n.z)===1?sd.x+=1e-4:sd.z+=1e-4,sd.normalize(),ad.crossVectors(n,sd)),ad.normalize(),od.crossVectors(sd,ad),r[0]=ad.x,r[4]=od.x,r[8]=sd.x,r[1]=ad.y,r[5]=od.y,r[9]=sd.y,r[2]=ad.z,r[6]=od.z,r[10]=sd.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],ee=r[7],te=r[11],P=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*ee,i[8]=a*C+o*D+s*j+c*te,i[12]=a*w+o*O+s*M+c*P,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*ee,i[9]=l*C+u*D+d*j+f*te,i[13]=l*w+u*O+d*M+f*P,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*ee,i[10]=p*C+m*D+h*j+g*te,i[14]=p*w+m*O+h*M+g*P,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*ee,i[11]=_*C+v*D+y*j+b*te,i[15]=_*w+v*O+y*M+b*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=td.set(r[0],r[1],r[2]).length(),o=td.set(r[4],r[5],r[6]).length(),s=td.set(r[8],r[9],r[10]).length();i<0&&(a=-a),nd.copy(this);let c=1/a,l=1/o,u=1/s;return nd.elements[0]*=c,nd.elements[1]*=c,nd.elements[2]*=c,nd.elements[4]*=l,nd.elements[5]*=l,nd.elements[6]*=l,nd.elements[8]*=u,nd.elements[9]*=u,nd.elements[10]*=u,t.setFromRotationMatrix(nd),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=gl,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=gl,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},td=new G,nd=new Y,rd=new G(0,0,0),id=new G(1,1,1),ad=new G,od=new G,sd=new G,cd=new Y,ld=new cu,ud=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(H(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-H(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(H(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-H(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(H(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-H(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:B(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return cd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(cd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ld.setFromEuler(this),this.setFromQuaternion(ld,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ud.DEFAULT_ORDER=`XYZ`;var dd=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},fd=0,pd=new G,md=new cu,hd=new Y,gd=new G,_d=new G,vd=new G,yd=new cu,bd=new G(1,0,0),xd=new G(0,1,0),Sd=new G(0,0,1),Cd={type:`added`},wd={type:`removed`},Td={type:`childadded`,child:null},Ed={type:`childremoved`,child:null},ef=!0,tf=!0,nf=class e extends Cl{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fd++}),this.uuid=tu(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new G,n=new ud,r=new cu,i=new G(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Y},normalMatrix:{value:new K}}),this.matrix=new Y,this.matrixWorld=new Y,this.matrixAutoUpdate=ef,this.matrixWorldAutoUpdate=tf,this.matrixWorldNeedsUpdate=!1,this.layers=new dd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return md.setFromAxisAngle(e,t),this.quaternion.multiply(md),this}rotateOnWorldAxis(e,t){return md.setFromAxisAngle(e,t),this.quaternion.premultiply(md),this}rotateX(e){return this.rotateOnAxis(bd,e)}rotateY(e){return this.rotateOnAxis(xd,e)}rotateZ(e){return this.rotateOnAxis(Sd,e)}translateOnAxis(e,t){return pd.copy(e).applyQuaternion(this.quaternion),this.position.add(pd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bd,e)}translateY(e){return this.translateOnAxis(xd,e)}translateZ(e){return this.translateOnAxis(Sd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hd.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?gd.copy(e):gd.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),_d.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hd.lookAt(_d,gd,this.up):hd.lookAt(gd,_d,this.up),this.quaternion.setFromRotationMatrix(hd),r&&(hd.extractRotation(r.matrixWorld),md.setFromRotationMatrix(hd),this.quaternion.premultiply(md.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?V(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Cd),Td.child=e,this.dispatchEvent(Td),Td.child=null):V(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(wd),Ed.child=e,this.dispatchEvent(Ed),Ed.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hd.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hd.multiply(e.parent.matrixWorld)),e.applyMatrix4(hd),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Cd),Td.child=e,this.dispatchEvent(Td),Td.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_d,e,vd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_d,yd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return xl(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ef}static set DEFAULT_MATRIX_AUTO_UPDATE(e){xl(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ef=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return xl(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),tf}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){xl(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),tf=e}};nf.DEFAULT_UP=new G(0,1,0);var rf=class extends nf{constructor(){super(),this.isGroup=!0,this.type=`Group`}},af={type:`move`},of=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new rf,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new rf,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new rf,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(af)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new rf;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},sf={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},cf={h:0,s:0,l:0},lf={h:0,s:0,l:0};function uf(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var X=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ll){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,q.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=q.workingColorSpace){return this.r=e,this.g=t,this.b=n,q.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=q.workingColorSpace){if(e=nu(e,1),t=H(t,0,1),n=H(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=uf(i,r,e+1/3),this.g=uf(i,r,e),this.b=uf(i,r,e-1/3)}return q.colorSpaceToWorking(this,r),this}setStyle(e,t=ll){function n(t){t!==void 0&&parseFloat(t)<1&&B(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:B(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);B(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ll){let n=sf[e.toLowerCase()];return n===void 0?B(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=mu(e.r),this.g=mu(e.g),this.b=mu(e.b),this}copyLinearToSRGB(e){return this.r=hu(e.r),this.g=hu(e.g),this.b=hu(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ll){return q.workingToColorSpace(df.copy(this),e),Math.round(H(df.r*255,0,255))*65536+Math.round(H(df.g*255,0,255))*256+Math.round(H(df.b*255,0,255))}getHexString(e=ll){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=q.workingColorSpace){q.workingToColorSpace(df.copy(this),t);let n=df.r,r=df.g,i=df.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=q.workingColorSpace){return q.workingToColorSpace(df.copy(this),t),e.r=df.r,e.g=df.g,e.b=df.b,e}getStyle(e=ll){q.workingToColorSpace(df.copy(this),e);let t=df.r,n=df.g,r=df.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(cf),this.setHSL(cf.h+e,cf.s+t,cf.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(cf),e.getHSL(lf),cf.s===0&&(cf.h=lf.h),lf.s===0&&(lf.h=cf.h);let n=ru(cf.h,lf.h,t),r=ru(cf.s,lf.s,t),i=ru(cf.l,lf.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},df=new X;X.NAMES=sf;var ff=class extends nf{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ud,this.environmentIntensity=1,this.environmentRotation=new ud,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},pf=new G,mf=new G,hf=new G,gf=new G,_f=new G,vf=new G,yf=new G,bf=new G,xf=new G,Sf=new G,Cf=new J,wf=new J,Tf=new J,Ef=class e{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),pf.subVectors(e,t),r.cross(pf);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){pf.subVectors(r,t),mf.subVectors(n,t),hf.subVectors(e,t);let a=pf.dot(pf),o=pf.dot(mf),s=pf.dot(hf),c=mf.dot(mf),l=mf.dot(hf),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,gf)!==null&&gf.x>=0&&gf.y>=0&&gf.x+gf.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,gf)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,gf.x),s.addScaledVector(a,gf.y),s.addScaledVector(o,gf.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Cf.setScalar(0),wf.setScalar(0),Tf.setScalar(0),Cf.fromBufferAttribute(e,t),wf.fromBufferAttribute(e,n),Tf.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Cf,i.x),a.addScaledVector(wf,i.y),a.addScaledVector(Tf,i.z),a}static isFrontFacing(e,t,n,r){return pf.subVectors(n,t),mf.subVectors(e,t),pf.cross(mf).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pf.subVectors(this.c,this.b),mf.subVectors(this.a,this.b),pf.cross(mf).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;_f.subVectors(r,n),vf.subVectors(i,n),bf.subVectors(e,n);let s=_f.dot(bf),c=vf.dot(bf);if(s<=0&&c<=0)return t.copy(n);xf.subVectors(e,r);let l=_f.dot(xf),u=vf.dot(xf);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(_f,a);Sf.subVectors(e,i);let f=_f.dot(Sf),p=vf.dot(Sf);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(vf,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return yf.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(yf,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(_f,a).addScaledVector(vf,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ep=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(np.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(np.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=np.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,np):np.fromBufferAttribute(r,t),np.applyMatrix4(e.matrixWorld),this.expandByPoint(np);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),rp.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),rp.copy(e.boundingBox)),rp.applyMatrix4(e.matrixWorld),this.union(rp)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,np),np.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(up),dp.subVectors(this.max,up),ip.subVectors(e.a,up),ap.subVectors(e.b,up),op.subVectors(e.c,up),!hp(mp,ip,ap,op,dp)))return!1;sp.subVectors(ap,ip),cp.subVectors(op,ap),lp.subVectors(ip,op);let t=[0,-sp.z,sp.y,0,-cp.z,cp.y,0,-lp.z,lp.y,sp.z,0,-sp.x,cp.z,0,-cp.x,lp.z,0,-lp.x,-sp.y,sp.x,0,-cp.y,cp.x,0,-lp.y,lp.x,0];return hp(t,ip,ap,op,dp)?(fp.crossVectors(sp,cp),t=[fp.x,fp.y,fp.z],hp(t,ip,ap,op,dp)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,np).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(np).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(tp[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),tp[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),tp[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),tp[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),tp[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),tp[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),tp[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),tp[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(tp)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},tp=[new G,new G,new G,new G,new G,new G,new G,new G],np=new G,rp=new ep,ip=new G,ap=new G,op=new G,sp=new G,cp=new G,lp=new G,up=new G,dp=new G,fp=new G,pp=new G,mp=[1,0,0,0,1,0,0,0,1];function hp(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){pp.fromArray(e,a);let o=i.x*Math.abs(pp.x)+i.y*Math.abs(pp.y)+i.z*Math.abs(pp.z),s=t.dot(pp),c=n.dot(pp),l=r.dot(pp);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var gp=new G,_p=new W,vp=0,yp=class extends Cl{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vp++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=ml,this.updateRanges=[],this.gpuType=ns,this.version=0,this._normalizationScale=e===void 0?void 0:au(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)_p.fromBufferAttribute(this,t),_p.applyMatrix3(e),this.setXY(t,_p.x,_p.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)gp.fromBufferAttribute(this,t),gp.applyMatrix3(e),this.setXYZ(t,gp.x,gp.y,gp.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)gp.fromBufferAttribute(this,t),gp.applyMatrix4(e),this.setXYZ(t,gp.x,gp.y,gp.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)gp.fromBufferAttribute(this,t),gp.applyNormalMatrix(e),this.setXYZ(t,gp.x,gp.y,gp.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)gp.fromBufferAttribute(this,t),gp.transformDirection(e),this.setXYZ(t,gp.x,gp.y,gp.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?ou(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?su(e,this.array):Math.round(e*t)}},bp=class extends yp{constructor(e,t,n){super(new Uint16Array(e),t,n)}},xp=class extends yp{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Sp=class extends yp{constructor(e,t,n){super(new Float32Array(e),t,n)}},Cp=new ep,wp=new G,Tp=new G,Ep=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Cp.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;wp.subVectors(e,this.center);let t=wp.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(wp,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Tp.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(wp.copy(e.center).add(Tp)),this.expandByPoint(wp.copy(e.center).sub(Tp)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},em=0,tm=new Y,nm=new nf,rm=new G,im=new ep,am=new ep,om=new G,sm=new G,cm=new G,lm=class e extends Cl{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=tu(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?xp:bp)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new K().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return tm.makeRotationFromQuaternion(e),this.applyMatrix4(tm),this}rotateX(e){return tm.makeRotationX(e),this.applyMatrix4(tm),this}rotateY(e){return tm.makeRotationY(e),this.applyMatrix4(tm),this}rotateZ(e){return tm.makeRotationZ(e),this.applyMatrix4(tm),this}translate(e,t,n){return tm.makeTranslation(e,t,n),this.applyMatrix4(tm),this}scale(e,t,n){return tm.makeScale(e,t,n),this.applyMatrix4(tm),this}lookAt(e){return nm.lookAt(e),nm.updateMatrix(),this.applyMatrix4(nm.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(rm).negate(),this.translate(rm.x,rm.y,rm.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Sp(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&B(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ep);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)V(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];im.setFromBufferAttribute(n),this.morphTargetsRelative?(sm.addVectors(this.boundingBox.min,im.min),cm.addVectors(this.boundingBox.max,im.max),this.boundingBox.expandByPoint(sm),this.boundingBox.expandByPoint(cm)):(this.boundingBox.expandByPoint(im.min),this.boundingBox.expandByPoint(im.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&V(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ep);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)V(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new G,1/0);else if(e){let n=this.boundingSphere.center;if(im.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];am.setFromBufferAttribute(n),this.morphTargetsRelative?(sm.addVectors(im.min,am.min),cm.addVectors(im.max,am.max),im.expandByPoint(sm),im.expandByPoint(cm)):(im.expandByPoint(am.min),im.expandByPoint(am.max))}im.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)om.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(om));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)om.fromBufferAttribute(a,t),o&&(rm.fromBufferAttribute(e,t),om.add(rm)),r=Math.max(r,n.distanceToSquared(om))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&V(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){V(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new yp(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new G,s[e]=new G;let l=new G,u=new G,d=new G,f=new W,p=new W,m=new W,h=new G,g=new G;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new G,b=new G,x=new G,S=new G;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new yp(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new G,i=new G,a=new G,o=new G,s=new G,c=new G,l=new G,u=new G;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)om.fromBufferAttribute(e,t),om.normalize(),e.setXYZ(t,om.x,om.y,om.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new yp(a,r,i)}if(this.index===null)return B(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},um=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=ml,this.updateRanges=[],this.version=0,this.uuid=tu()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=dm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=dm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function dm(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=tu()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var fm=new G,pm=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:au(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)fm.fromBufferAttribute(this,t),fm.applyMatrix4(e),this.setXYZ(t,fm.x,fm.y,fm.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)fm.fromBufferAttribute(this,t),fm.applyNormalMatrix(e),this.setXYZ(t,fm.x,fm.y,fm.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)fm.fromBufferAttribute(this,t),fm.transformDirection(e),this.setXYZ(t,fm.x,fm.y,fm.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){yl(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new yp(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){yl(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?ou(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?su(e,this.data.array):Math.round(e*t)}},mm=new G,hm=new G,gm=new K,_m=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=mm.subVectors(n,t).cross(hm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(mm),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||gm.getNormalMatrix(e),r=this.coplanarPoint(mm).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},vm=0,ym=class extends Cl{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=tu(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new X(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pl,this.stencilZFail=pl,this.stencilZPass=pl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){B(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new X().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new _m().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new W().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new W().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},bm=new G,xm=new G,Sm=new G,Cm=new G,n=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bm)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=bm.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(bm.copy(this.origin).addScaledVector(this.direction,t),bm.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){xm.copy(e).add(t).multiplyScalar(.5),Sm.copy(t).sub(e).normalize(),Cm.copy(this.origin).sub(xm);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Sm),o=Cm.dot(this.direction),s=-Cm.dot(Sm),c=Cm.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(xm).addScaledVector(Sm,d),f}intersectSphere(e,t){if(e.radius<0)return null;bm.subVectors(e.center,this.origin);let n=bm.dot(this.direction),r=bm.dot(bm)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,bm)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let ee=S/w,te=C/w,P=1/w,ne=T-ee*D,re=E-te*D,ie=O-ee*A,ae=k-te*A,oe=j-ee*N,F=M-te*N,se=oe*ae-F*ie,ce=ne*F-re*oe,le=ie*re-ae*ne;if(r){if(se<0||ce<0||le<0)return null}else if((se<0||ce<0||le<0)&&(se>0||ce>0||le>0))return null;let ue=se+ce+le;if(ue===0)return null;let de=P*(se*D+ce*A+le*N);return(ue>0?de<0:de>0)?null:this.at(de/ue,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Tm=class extends ym{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new X(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ud,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Em=new Y,eh=new n,th=new Ep,nh=new G,rh=new G,ih=new G,ah=new G,oh=new G,sh=new G,ch=new G,lh=new W,uh=new W,dh=new W,fh=new J,ph=new J,mh=new G,hh=new G,gh=class extends nf{constructor(e=new lm,t=new Tm){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){ph.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(fh.fromBufferAttribute(a[e],t),o?ph.addScaledVector(fh,r):ph.addScaledVector(fh.sub(n),r))}n.add(ph)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),th.copy(n.boundingSphere),th.applyMatrix4(i),eh.copy(e.ray).recast(e.near),th.containsPoint(eh.origin)===!1&&(eh.intersectSphere(th,nh)===null||eh.origin.distanceToSquared(nh)>(e.far-e.near)**2)||(Em.copy(i).invert(),eh.copy(e.ray).applyMatrix4(Em),(n.boundingBox===null||eh.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,eh)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=_h(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=_h(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=_h(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=_h(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function _h(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,rh),e.getVertexAttribute(`position`,c,ih),e.getVertexAttribute(`position`,l,ah);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;hh.copy(s),hh.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(hh);return c<n.near||c>n.far?null:{distance:c,point:hh.clone(),object:e}}(e,t,n,r,rh,ih,ah,mh);if(u){let t=new G;Ef.getBarycoord(mh,rh,ih,ah,t),i&&(e.getVertexAttribute(`uv`,s,lh),e.getVertexAttribute(`uv`,c,uh),e.getVertexAttribute(`uv`,l,dh),u.uv=new W().addScaledVector(lh,t.x).addScaledVector(uh,t.y).addScaledVector(dh,t.z)),a&&(e.getVertexAttribute(`uv1`,s,lh),e.getVertexAttribute(`uv1`,c,uh),e.getVertexAttribute(`uv1`,l,dh),u.uv1=new W().addScaledVector(lh,t.x).addScaledVector(uh,t.y).addScaledVector(dh,t.z)),o&&(e.getVertexAttribute(`normal`,s,oh),e.getVertexAttribute(`normal`,c,sh),e.getVertexAttribute(`normal`,l,ch),u.normal=new G().addScaledVector(oh,t.x).addScaledVector(sh,t.y).addScaledVector(ch,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new G,materialIndex:0};Ef.getNormal(rh,ih,ah,n.normal),u.face=n,u.barycoord=t}return u}var vh=new J,yh=new J,bh=new J,xh=new J,Sh=new J,Ch=new G,wh=new Ep,Th=new Y,Eh=new n,eg=class extends gh{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=po,this.bindMatrix=new Y,this.bindMatrixInverse=new Y,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ep),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,Ch),this.boundingBox.expandByPoint(Ch)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ep),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,Ch),this.boundingSphere.expandByPoint(Ch)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wh.copy(this.boundingSphere),wh.applyMatrix4(r),e.ray.intersectsSphere(wh)!==!1&&(Th.copy(r).invert(),Eh.copy(e.ray).applyMatrix4(Th),this.boundingBox===null||Eh.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,Eh))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(Sh.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Sh),n.x=Sh.x,n.y=Sh.y,n.z=Sh.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new J,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():B(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;yh.fromBufferAttribute(r.attributes.skinIndex,e),bh.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(vh.copy(t),t.set(0,0,0,0)):(vh.set(t.x,t.y,t.z,1),t.set(0,0,0)),vh.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=bh.getComponent(e);if(r!==0){let i=yh.getComponent(e);xh.copy(vh).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(xh,r)}}return t.isVector4&&(t.w=vh.w),t.applyMatrix4(this.bindMatrixInverse)}},tg=class extends nf{constructor(){super(),this.isBone=!0,this.type=`Bone`}},ng=class extends Cu{constructor(e=null,t=1,n=1,r,i,a,o,s,c=_o,l=_o,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},rg=new Y,ig=new Y,ag=class e{constructor(e=[],t=[]){this.uuid=tu(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){B(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new Y)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new Y;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:ig;rg.multiplyMatrices(i,t[r]),rg.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ng(t,e,e,ds,ns);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(B(`Skeleton: No bone found with UUID:`,r),i=new tg),this.bones.push(i),this.boneInverses.push(new Y().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},og=class extends yp{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},sg=new Y,cg=new Y,lg=[],ug=new ep,dg=new Y,fg=new gh,pg=new Ep,mg=class extends gh{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new og(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,dg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ep),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,sg),ug.copy(e.boundingBox).applyMatrix4(sg),this.boundingBox.union(ug)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ep),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,sg),pg.copy(e.boundingSphere).applyMatrix4(sg),this.boundingSphere.union(pg)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(fg.geometry=this.geometry,fg.material=this.material,fg.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pg.copy(this.boundingSphere),pg.applyMatrix4(n),e.ray.intersectsSphere(pg)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,sg),cg.multiplyMatrices(n,sg),fg.matrixWorld=cg,fg.raycast(e,lg);for(let e=0,n=lg.length;e<n;e++){let n=lg[e];n.instanceId=i,n.object=this,t.push(n)}lg.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new og(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ng(new Float32Array(r*this.count),r,this.count,ms,ns));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},hg=new Ep,gg=new W(.5,.5),_g=new G,vg=class{constructor(e=new _m,t=new _m,n=new _m,r=new _m,i=new _m,a=new _m){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=gl,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),hg.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),hg.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(hg)}intersectsSprite(e){return hg.center.set(0,0,0),hg.radius=.7071067811865476+gg.distanceTo(e.center),hg.applyMatrix4(e.matrixWorld),this.intersectsSphere(hg)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(_g.x=r.normal.x>0?e.max.x:e.min.x,_g.y=r.normal.y>0?e.max.y:e.min.y,_g.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(_g)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},yg=new Y,bg=class e{constructor(){this.coordinateSystem=gl,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];yg.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new vg),n[e].setFromProjectionMatrix(yg,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new vg),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},xg=class extends Cu{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Sg=class extends Cu{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Cg=class extends Cu{constructor(e,t,n=ts,r,i,a,o=_o,s=_o,c,l=fs,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new yu(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},wg=class extends Cg{constructor(e,t=ts,n=301,r,i,a=_o,o=_o,s,c=fs){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Tg=class extends Cu{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Eg=class e extends lm{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Sp(c,3)),this.setAttribute(`normal`,new Sp(l,3)),this.setAttribute(`uv`,new Sp(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new G;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},e_=class e extends lm{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new G,l=new W;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new Sp(a,3)),this.setAttribute(`normal`,new Sp(o,3)),this.setAttribute(`uv`,new Sp(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},t_=class e extends lm{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Sp(p,3)),this.setAttribute(`normal`,new Sp(m,3)),this.setAttribute(`uv`,new Sp(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},n_=class e extends lm{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new G,d=new G,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Sp(p,3)),this.setAttribute(`normal`,new Sp(m,3)),this.setAttribute(`uv`,new Sp(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},r_=class extends ym{constructor(e){super(),this.isShadowMaterial=!0,this.type=`ShadowMaterial`,this.color=new X(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function i_(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(o_(i))i.isRenderTargetTexture?(B(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(o_(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function r(e){let t={};for(let n=0;n<e.length;n++){let r=i_(e[n]);for(let e in r)t[e]=r[e]}return t}function o_(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function s_(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:q.workingColorSpace}var c_={clone:i_,merge:r},l_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,u_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,d_=class extends ym{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=l_,this.fragmentShader=u_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=i_(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new X().setHex(r.value);break;case`v2`:this.uniforms[n].value=new W().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new G().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new J().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new K().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new Y().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},f_=class extends d_{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},p_=class extends ym{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new X(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new X(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new W(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ud,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},m_=class extends ym{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=cl,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},h_=class extends ym{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function g_(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function __(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var v_=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},y_=class extends v_{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:al,endingEnd:al}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ol:i=e,o=2*t-n;break;case sl:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case ol:a=e,s=2*n-t;break;case sl:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},b_=class extends v_{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},x_=class extends v_{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},S_=class extends v_{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=T_(n,t,g,y,r);i[p]=C_(x,o,_,b,m)}return i}};function C_(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function w_(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function T_(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=C_(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=w_(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var E_=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=g_(t,this.TimeBufferType),this.values=g_(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:g_(e.times,Array),values:g_(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),__(e.settings)&&(n.settings={inTangents:g_(e.settings.inTangents,Array),outTangents:g_(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new x_(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new b_(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new y_(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new S_(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case tl:t=this.InterpolantFactoryMethodDiscrete;break;case nl:t=this.InterpolantFactoryMethodLinear;break;case rl:t=this.InterpolantFactoryMethodSmooth;break;case il:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return B(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return tl;case this.InterpolantFactoryMethodLinear:return nl;case this.InterpolantFactoryMethodSmooth:return rl;case this.InterpolantFactoryMethodBezier:return il}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;__(this.settings)&&(e1(this.settings.inTangents,e),e1(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;__(this.settings)&&(t1(this.settings.inTangents,e),t1(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(V(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(V(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){V(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){V(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){V(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===rl,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,__(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function e1(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function t1(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}E_.prototype.ValueTypeName=``,E_.prototype.TimeBufferType=Float32Array,E_.prototype.ValueBufferType=Float32Array,E_.prototype.DefaultInterpolation=nl;var n1=class extends E_{constructor(e,t,n){super(e,t,n)}};n1.prototype.ValueTypeName=`bool`,n1.prototype.ValueBufferType=Array,n1.prototype.DefaultInterpolation=tl,n1.prototype.InterpolantFactoryMethodLinear=void 0,n1.prototype.InterpolantFactoryMethodSmooth=void 0;var r1=class extends E_{constructor(e,t,n,r){super(e,t,n,r)}};r1.prototype.ValueTypeName=`color`;var i1=class extends E_{constructor(e,t,n,r){super(e,t,n,r)}};i1.prototype.ValueTypeName=`number`;var a1=class extends v_{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)cu.slerpFlat(i,0,a,c-o,a,c,s);return i}},o1=class extends E_{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new a1(this.times,this.values,this.getValueSize(),e)}};o1.prototype.ValueTypeName=`quaternion`,o1.prototype.InterpolantFactoryMethodSmooth=void 0;var s1=class extends E_{constructor(e,t,n){super(e,t,n)}};s1.prototype.ValueTypeName=`string`,s1.prototype.ValueBufferType=Array,s1.prototype.DefaultInterpolation=tl,s1.prototype.InterpolantFactoryMethodLinear=void 0,s1.prototype.InterpolantFactoryMethodSmooth=void 0;var c1=class extends E_{constructor(e,t,n,r){super(e,t,n,r)}};c1.prototype.ValueTypeName=`vector`;var l1={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(u1(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!u1(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function u1(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var d1=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},f1=class{constructor(e){this.manager=e===void 0?d1:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};f1.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var p1=new WeakMap,m1=class extends f1{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=l1.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=p1.get(a);e===void 0&&(e=[],p1.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=_l(`img`);function s(){l(),t&&t(this);let n=p1.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}p1.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),l1.remove(`image:${e}`);let n=p1.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}p1.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),l1.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},h1=class extends f1{constructor(e){super(e)}load(e,t,n,r){let i=new Cu,a=new m1(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},g1=class extends nf{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new X(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},_1=class extends g1{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(nf.DEFAULT_UP),this.updateMatrix(),this.groundColor=new X(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},v1=new Y,y1=new G,b1=new G,x1=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new W(512,512),this.mapType=Co,this.map=null,this.mapPass=null,this.matrix=new Y,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vg,this._frameExtents=new W(1,1),this._viewportCount=1,this._viewports=[new J(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;y1.setFromMatrixPosition(e.matrixWorld),t.position.copy(y1),b1.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(b1),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){v1.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(v1,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(v1)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},S1=new G,C1=new cu,w1=new G,T1=class extends nf{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Y,this.projectionMatrix=new Y,this.projectionMatrixInverse=new Y,this.coordinateSystem=gl,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(S1,C1,w1),w1.x===1&&w1.y===1&&w1.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(S1,C1,w1.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(S1,C1,w1),w1.x===1&&w1.y===1&&w1.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(S1,C1,w1.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},E1=new G,e0=new W,t0=new W,n0=class extends T1{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=eu*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(El*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return eu*2*Math.atan(Math.tan(El*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){E1.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(E1.x,E1.y).multiplyScalar(-e/E1.z),E1.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(E1.x,E1.y).multiplyScalar(-e/E1.z)}getViewSize(e,t){return this.getViewBounds(e,e0,t0),t.subVectors(t0,e0)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(El*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},r0=class extends x1{constructor(){super(new n0(90,1,.5,500)),this.isPointLightShadow=!0}},i0=class extends g1{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new r0}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},a0=class extends T1{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},o0=class extends x1{constructor(){super(new a0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},s0=class extends g1{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(nf.DEFAULT_UP),this.updateMatrix(),this.target=new nf,this.shadow=new o0}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},c0=class extends lm{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},l0=-90,u0=1,d0=class extends nf{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new n0(l0,u0,e,t);r.layers=this.layers,this.add(r);let i=new n0(l0,u0,e,t);i.layers=this.layers,this.add(i);let a=new n0(l0,u0,e,t);a.layers=this.layers,this.add(a);let o=new n0(l0,u0,e,t);o.layers=this.layers,this.add(o);let s=new n0(l0,u0,e,t);s.layers=this.layers,this.add(s);let c=new n0(l0,u0,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},f0=class extends n0{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},p0=RegExp(`[\\[\\]\\.:\\/]`,`g`),m0=`[^\\[\\]\\.:\\/]`,h0=`((?:WC+[\\/:])*)`.replace(`WC`,m0),g0=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,m0),_0=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,m0),v0=RegExp(`^`+h0+`([^\\[\\]:\\/]+)?`+g0+_0+`$`),y0=[`material`,`materials`,`bones`,`map`],b0=[`__proto__`,`constructor`,`prototype`],x0=class{constructor(e,t,n){let r=n||S0.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},S0=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(p0,``)}static parseTrackName(e){let t=v0.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);y0.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){B(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(b0.includes(r)||b0.includes(n.objectIndex)||b0.includes(i)||b0.includes(a)){V(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){V(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){V(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){V(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){V(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){V(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){V(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){V(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};S0.Composite=x0,S0.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},S0.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},S0.prototype.GetterByBindingType=[S0.prototype._getValue_direct,S0.prototype._getValue_array,S0.prototype._getValue_arrayElement,S0.prototype._getValue_toArray],S0.prototype.SetterByBindingTypeAndVersioning=[[S0.prototype._setValue_direct,S0.prototype._setValue_direct_setNeedsUpdate,S0.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[S0.prototype._setValue_array,S0.prototype._setValue_array_setNeedsUpdate,S0.prototype._setValue_array_setMatrixWorldNeedsUpdate],[S0.prototype._setValue_arrayElement,S0.prototype._setValue_arrayElement_setNeedsUpdate,S0.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[S0.prototype._setValue_fromArray,S0.prototype._setValue_fromArray_setNeedsUpdate,S0.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};var C0=new G,w0=new G,T0=new G,E0=new G,ev=new G,tv=new G,nv=new G,rv=class{constructor(e=new G,t=new G){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){C0.subVectors(e,this.start),w0.subVectors(this.end,this.start);let n=w0.dot(w0);if(n===0)return 0;let r=w0.dot(C0)/n;return t&&(r=H(r,0,1)),r}closestPointToPoint(e,t,n){let r=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(r).add(this.start)}distanceSqToLine3(e,t=tv,n=nv){let r=1e-8*1e-8,i,a,o=this.start,s=e.start,c=this.end,l=e.end;T0.subVectors(c,o),E0.subVectors(l,s),ev.subVectors(o,s);let u=T0.dot(T0),d=E0.dot(E0),f=E0.dot(ev);if(u<=r&&d<=r)return t.copy(o),n.copy(s),t.distanceToSquared(n);if(u<=r)i=0,a=f/d,a=H(a,0,1);else{let e=T0.dot(ev);if(d<=r)a=0,i=H(-e/u,0,1);else{let t=T0.dot(E0),n=u*d-t*t;i=n===0?0:H((t*f-e*d)/n,0,1),(a=(t*i+f)/d)<0?(a=0,i=H(-e/u,0,1)):a>1&&(a=1,i=H((t-e)/u,0,1))}}return t.copy(o).addScaledVector(T0,i),n.copy(s).addScaledVector(E0,a),t.distanceToSquared(n)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},iv=function(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=0x47800000,o[32]=0x80000000;for(let e=33;e<63;++e)o[e]=0x80000000+(e-32<<23);o[63]=0xc7800000;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}(),av=class{static toHalfFloat(e){return function(e){Math.abs(e)>65504&&B(`DataUtils.toHalfFloat(): Value out of range.`),e=H(e,-65504,65504),iv.floatView[0]=e;let t=iv.uint32View[0],n=t>>23&511;return iv.baseTable[n]+((t&8388607)>>iv.shiftTable[n])}(e)}static fromHalfFloat(e){return function(e){let t=e>>10;return iv.uint32View[0]=iv.mantissaTable[iv.offsetTable[t]+(e&1023)]+iv.exponentTable[t],iv.floatView[0]}(e)}};function ov(e,t,n,r){let i=function(e){switch(e){case Co:case wo:return{byteLength:1,components:1};case Eo:case To:case rs:return{byteLength:2,components:1};case is:case as:return{byteLength:2,components:4};case ts:case es:case ns:return{byteLength:4,components:1};case ss:case cs:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case ls:return e*t;case ms:case hs:return e*t/i.components*i.byteLength;case gs:case _s:return e*t*2/i.components*i.byteLength;case us:return e*t*3/i.components*i.byteLength;case ds:case vs:return e*t*4/i.components*i.byteLength;case ys:case bs:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case xs:case Ss:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ws:case Es:return Math.max(e,16)*Math.max(t,8)/4;case Cs:case Ts:return Math.max(e,8)*Math.max(t,8)/2;case ec:case tc:case rc:case ic:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case nc:case ac:case oc:case sc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case cc:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case lc:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case uc:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case dc:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case fc:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case pc:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case mc:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case hc:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case gc:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case _c:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case vc:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case yc:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case bc:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case xc:case Sc:case Cc:return Math.ceil(e/4)*Math.ceil(t/4)*16;case wc:case Tc:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Ec:case el:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?B(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function sv(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function cv(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var Z={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},lv=class extends Tu{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new xg(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Eg(5,5,5),i=new d_({name:`CubemapFromEquirect`,uniforms:i_(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new gh(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=bo),new d0(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},uv=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new d0(1,10,null),this._boxMesh=new gh(new Eg(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=mv(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=pv(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mv(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pv(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function dv(e,t,n){return new lv(e,{minFilter:So,generateMipmaps:t,type:rs,colorSpace:ul,depthBuffer:n})}function fv(e,t,n){return new d_({name:e,uniforms:t,vertexShader:Z.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function pv(e){return fv(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function mv(e){return fv(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var hv=256,gv=256,_v=512,vv=class{constructor(e){this._cubeMapGenerator=new uv(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(iu(6/i),16),hv),o=Math.min(2*a,gv),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=dv(a,!1,!1),n.texture.minFilter=bo);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=fv(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(iu(n),gv),_v);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=dv(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},Q={common:{diffuse:{value:new X(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new K},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new K}},envmap:{envMap:{value:null},envMapRotation:{value:new K},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new K}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new K}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new K},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new K},normalScale:{value:new W(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new K},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new K}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new K}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new K}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new X(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new X(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0},uvTransform:{value:new K}},sprite:{diffuse:{value:new X(0xffffff)},opacity:{value:1},center:{value:new W(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new K},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0}}},yv={basic:{uniforms:r([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.fog]),vertexShader:Z.meshbasic_vert,fragmentShader:Z.meshbasic_frag},lambert:{uniforms:r([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new X(0)},envMapIntensity:{value:1}}]),vertexShader:Z.meshlambert_vert,fragmentShader:Z.meshlambert_frag},phong:{uniforms:r([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new X(0)},specular:{value:new X(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Z.meshphong_vert,fragmentShader:Z.meshphong_frag},standard:{uniforms:r([Q.common,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.roughnessmap,Q.metalnessmap,Q.fog,Q.lights,{emissive:{value:new X(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Z.meshphysical_vert,fragmentShader:Z.meshphysical_frag},toon:{uniforms:r([Q.common,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.gradientmap,Q.fog,Q.lights,{emissive:{value:new X(0)}}]),vertexShader:Z.meshtoon_vert,fragmentShader:Z.meshtoon_frag},matcap:{uniforms:r([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,{matcap:{value:null}}]),vertexShader:Z.meshmatcap_vert,fragmentShader:Z.meshmatcap_frag},points:{uniforms:r([Q.points,Q.fog]),vertexShader:Z.points_vert,fragmentShader:Z.points_frag},dashed:{uniforms:r([Q.common,Q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Z.linedashed_vert,fragmentShader:Z.linedashed_frag},depth:{uniforms:r([Q.common,Q.displacementmap]),vertexShader:Z.depth_vert,fragmentShader:Z.depth_frag},normal:{uniforms:r([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,{opacity:{value:1}}]),vertexShader:Z.meshnormal_vert,fragmentShader:Z.meshnormal_frag},sprite:{uniforms:r([Q.sprite,Q.fog]),vertexShader:Z.sprite_vert,fragmentShader:Z.sprite_frag},background:{uniforms:{uvTransform:{value:new K},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Z.background_vert,fragmentShader:Z.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new K}},vertexShader:Z.backgroundCube_vert,fragmentShader:Z.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Z.cube_vert,fragmentShader:Z.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Z.equirect_vert,fragmentShader:Z.equirect_frag},distance:{uniforms:r([Q.common,Q.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Z.distance_vert,fragmentShader:Z.distance_frag},shadow:{uniforms:r([Q.lights,Q.fog,{color:{value:new X(0)},opacity:{value:1}}]),vertexShader:Z.shadow_vert,fragmentShader:Z.shadow_frag}};yv.physical={uniforms:r([yv.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new K},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new K},clearcoatNormalScale:{value:new W(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new K},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new K},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new K},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new K},sheen:{value:0},sheenColor:{value:new X(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new K},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new K},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new K},transmissionSamplerSize:{value:new W},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new K},attenuationDistance:{value:0},attenuationColor:{value:new X(0)},specularColor:{value:new X(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new K},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new K},anisotropyVector:{value:new W},anisotropyMap:{value:null},anisotropyMapTransform:{value:new K}}]),vertexShader:Z.meshphysical_vert,fragmentShader:Z.meshphysical_frag};var bv={r:0,b:0,g:0},xv=new Y,Sv=new K;Sv.set(-1,0,0,0,1,0,0,0,1);function Cv(e,t,n,r,i,a){let o=new X(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new vv(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(bv,s_(e)),n.buffers.color.setClear(bv.r,bv.g,bv.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new gh(new Eg(1,1,1),new d_({name:`BackgroundCubeMaterial`,uniforms:i_(yv.backgroundCube.uniforms),vertexShader:yv.backgroundCube.vertexShader,fragmentShader:yv.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(xv.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Sv),l.material.toneMapped=q.getTransfer(i.colorSpace)!==fl,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new gh(new t_(2,2),new d_({name:`BackgroundMaterial`,uniforms:i_(yv.background.uniforms),vertexShader:yv.background.vertexShader,fragmentShader:yv.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=q.getTransfer(i.colorSpace)!==fl,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function wv(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function Tv(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Ev(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(B(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&B(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&B(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function ey(e){let t=this,n=null,r=0,i=!1,a=!1,o=new _m,s=new K,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var ty=256,ny=3,ry=20,iy=256,ay=16,oy=3,sy=new G,cy=new X,ly=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new uv(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=sy}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(cy));let h=new d0(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ty,iu(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?ty:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=dv(e,!1,!1),n=Math.log2(e)-ny;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=dv(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=fv(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${iy}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=fv(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ay}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/ay);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-oy)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(iy*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=fv(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ry}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function uy(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new ly(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new ly(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new lv(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function dy(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&xl(`WebGLRenderer: `+e+` extension not supported.`),t}}}function fy(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?xp:bp)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function py(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function my(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:V(`WebGLInfo: Unknown draw mode:`,r)}}}}function hy(e,t,n){let r=new WeakMap,i=new J;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new Eu(h,p,m,u);g.type=ns,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new W(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function gy(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var _y={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function vy(e,t,n,r,i,a){let o=new Tu(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new lm;u.setAttribute(`position`,new Sp([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Sp([0,2,0,0,2,0],2));let d=new f_({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new gh(u,d),p=new a0(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new Tu(t,n,{type:rs,depthBuffer:!1,stencilBuffer:!1}),c=new Tu(t,n,{type:rs,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Cg(t,n),a===!0&&(l.format=ps,l.type=os)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},q.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=_y[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var yy=new Cu,by=new Cg(1,1),xy=new wg(1),Sy=new Eu,Cy=new t,wy=new xg,Ty=[],Ey=[],e2=new Float32Array(16),t2=new Float32Array(9),n2=new Float32Array(4);function r2(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Ty[i];if(a===void 0&&(a=new Float32Array(i),Ty[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function i2(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function a2(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function o2(e,t){let n=Ey[t];n===void 0&&(n=new Int32Array(t),Ey[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function s2(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function c2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(i2(n,t))return;e.uniform2fv(this.addr,t),a2(n,t)}}function l2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(i2(n,t))return;e.uniform3fv(this.addr,t),a2(n,t)}}function u2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(i2(n,t))return;e.uniform4fv(this.addr,t),a2(n,t)}}function d2(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(i2(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),a2(n,t)}else{if(i2(n,r))return;n2.set(r),e.uniformMatrix2fv(this.addr,!1,n2),a2(n,r)}}function f2(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(i2(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),a2(n,t)}else{if(i2(n,r))return;t2.set(r),e.uniformMatrix3fv(this.addr,!1,t2),a2(n,r)}}function p2(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(i2(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),a2(n,t)}else{if(i2(n,r))return;e2.set(r),e.uniformMatrix4fv(this.addr,!1,e2),a2(n,r)}}function m2(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function h2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(i2(n,t))return;e.uniform2iv(this.addr,t),a2(n,t)}}function g2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(i2(n,t))return;e.uniform3iv(this.addr,t),a2(n,t)}}function _2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(i2(n,t))return;e.uniform4iv(this.addr,t),a2(n,t)}}function v2(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function y2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(i2(n,t))return;e.uniform2uiv(this.addr,t),a2(n,t)}}function b2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(i2(n,t))return;e.uniform3uiv(this.addr,t),a2(n,t)}}function x2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(i2(n,t))return;e.uniform4uiv(this.addr,t),a2(n,t)}}function S2(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function C2(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?S2(by):yy,n.setTexture2D(t||a,i)}function w2(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Cy,i)}function T2(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?S2(xy):wy,n.setTextureCube(t||a,i)}function E2(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Sy,i)}function e4(e,t){e.uniform1fv(this.addr,t)}function t4(e,t){let n=r2(t,this.size,2);e.uniform2fv(this.addr,n)}function n4(e,t){let n=r2(t,this.size,3);e.uniform3fv(this.addr,n)}function r4(e,t){let n=r2(t,this.size,4);e.uniform4fv(this.addr,n)}function i4(e,t){let n=r2(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function a4(e,t){let n=r2(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function o4(e,t){let n=r2(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function s4(e,t){e.uniform1iv(this.addr,t)}function c4(e,t){e.uniform2iv(this.addr,t)}function l4(e,t){e.uniform3iv(this.addr,t)}function u4(e,t){e.uniform4iv(this.addr,t)}function d4(e,t){e.uniform1uiv(this.addr,t)}function f4(e,t){e.uniform2uiv(this.addr,t)}function p4(e,t){e.uniform3uiv(this.addr,t)}function m4(e,t){e.uniform4uiv(this.addr,t)}function h4(e,t,n){let r=this.cache,i=t.length,a=o2(n,i),o;i2(r,a)||(e.uniform1iv(this.addr,a),a2(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?S2(by):yy;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function g4(e,t,n){let r=this.cache,i=t.length,a=o2(n,i);i2(r,a)||(e.uniform1iv(this.addr,a),a2(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Cy,a[e])}function _4(e,t,n){let r=this.cache,i=t.length,a=o2(n,i),o;i2(r,a)||(e.uniform1iv(this.addr,a),a2(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?S2(xy):wy;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function v4(e,t,n){let r=this.cache,i=t.length,a=o2(n,i);i2(r,a)||(e.uniform1iv(this.addr,a),a2(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Sy,a[e])}var y4=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return s2;case 35664:return c2;case 35665:return l2;case 35666:return u2;case 35674:return d2;case 35675:return f2;case 35676:return p2;case 5124:case 35670:return m2;case 35667:case 35671:return h2;case 35668:case 35672:return g2;case 35669:case 35673:return _2;case 5125:return v2;case 36294:return y2;case 36295:return b2;case 36296:return x2;case 35678:case 36198:case 36298:case 36306:case 35682:return C2;case 35679:case 36299:case 36307:return w2;case 35680:case 36300:case 36308:case 36293:return T2;case 36289:case 36303:case 36311:case 36292:return E2}}(t.type)}},b4=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return e4;case 35664:return t4;case 35665:return n4;case 35666:return r4;case 35674:return i4;case 35675:return a4;case 35676:return o4;case 5124:case 35670:return s4;case 35667:case 35671:return c4;case 35668:case 35672:return l4;case 35669:case 35673:return u4;case 5125:return d4;case 36294:return f4;case 36295:return p4;case 36296:return m4;case 35678:case 36198:case 36298:case 36306:case 35682:return h4;case 35679:case 36299:case 36307:return g4;case 35680:case 36300:case 36308:case 36293:return _4;case 36289:case 36303:case 36311:case 36292:return v4}}(t.type)}},x4=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},S4=/(\w+)(\])?(\[|\.)?/g;function C4(e,t){e.seq.push(t),e.map[t.id]=t}function w4(e,t,n){let r=e.name,i=r.length;for(S4.lastIndex=0;;){let a=S4.exec(r),o=S4.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){C4(n,l===void 0?new y4(s,e,t):new b4(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new x4(s),C4(n,e)),n=e}}}var T4=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);w4(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function E4(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var e3=37297,t3=0,n3=new K;function r3(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var i3={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},a3=new G;function o3(e){return e!==``}function s3(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function c3(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var l3=/^[ \t]*#include +<([\w\d./]+)>/gm;function u3(e){return e.replace(l3,d3)}function d3(e,t){let n=Z[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return u3(n)}var f3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function p3(e){return e.replace(f3,m3)}function m3(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function h3(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var g3={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},_3={302:`ENVMAP_MODE_REFRACTION`},v3={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function y3(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return g3[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:_3[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:v3[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(o3).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(o3).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(o3).join(`
`)).length>0&&(g+=`
`)):(h=[h3(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(o3).join(`
`),g=[h3(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Z.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=i3[t];return n===void 0?(B(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Z.colorspace_pars_fragment,function(e,t){let n=function(e){q._getMatrix(n3,q.workingColorSpace,e);let t=`mat3( ${n3.elements.map(e=>e.toFixed(4))} )`;switch(q.getTransfer(e)){case dl:return[t,`LinearTransferOETF`];case fl:return[t,`sRGBTransferOETF`];default:return B(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(q.getLuminanceCoefficients(a3),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${a3.x.toFixed(4)}, ${a3.y.toFixed(4)}, ${a3.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(o3).join(`
`)),o=u3(o),o=s3(o,n),o=c3(o,n),s=u3(s),s=s3(s,n),s=c3(s,n),o=p3(o),s=p3(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=E4(i,i.VERTEX_SHADER,v),x=E4(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=r3(i,b,`vertex`),n=r3(i,x,`fragment`);V(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):B(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new T4(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,e3)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=t3++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var b3=0,x3=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new S3(e),t.set(e,n)),n}},S3=class{constructor(e){this.id=b3++,this.code=e,this.usedTimes=0}};function C3(e,t,n,r,i,a){let o=new dd,s=new x3,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&B(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=yv[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,ee=m.isBatchedMesh===!0,te=!!i.map,P=!!i.matcap,ne=!!x,re=ne&&x.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,F=!!i.normalMap,se=!!i.displacementMap,ce=!!i.emissiveMap,le=!!i.metalnessMap,ue=!!i.roughnessMap,de=i.anisotropy>0,fe=i.clearcoat>0,pe=i.diffuseRoughness>0,me=i.dispersion>0,he=i.retroreflectivity>0,ge=i.iridescence>0,_e=i.sheen>0,ve=i.transmission>0,ye=de&&!!i.anisotropyMap,be=fe&&!!i.clearcoatMap,xe=fe&&!!i.clearcoatNormalMap,Se=fe&&!!i.clearcoatRoughnessMap,I=pe&&!!i.diffuseRoughnessMap,Ce=ge&&!!i.iridescenceMap,we=ge&&!!i.iridescenceThicknessMap,Te=_e&&!!i.sheenColorMap,L=_e&&!!i.sheenRoughnessMap,Ee=!!i.specularMap,R=!!i.specularColorMap,z=!!i.specularIntensityMap,et=ve&&!!i.transmissionMap,tt=ve&&!!i.thicknessMap,nt=!!i.gradientMap,rt=!!i.alphaMap,it=i.alphaTest>0,at=!!i.alphaHash,ot=!!i.extensions,st=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(st=e.toneMapping);let ct=re?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,lt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:ee,batchingColor:ee&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:q.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:P,envMap:ne,envMapMode:ne&&x.mapping,envMapPMREM:re,envMapMaxLod:re?ct.length-1:null,envMapSize:re?ct[0].width:null,aoMap:ie,lightMap:ae,bumpMap:oe,normalMap:F,displacementMap:se,emissiveMap:ce,normalMapObjectSpace:F&&i.normalMapType===1,normalMapTangentSpace:F&&i.normalMapType===0,packedNormalMap:F&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:le,roughnessMap:ue,anisotropy:de,anisotropyMap:ye,clearcoat:fe,clearcoatMap:be,clearcoatNormalMap:xe,clearcoatRoughnessMap:Se,diffuseRoughness:pe,diffuseRoughnessMap:I,dispersion:me,retroreflection:he,iridescence:ge,iridescenceMap:Ce,iridescenceThicknessMap:we,sheen:_e,sheenColorMap:Te,sheenRoughnessMap:L,specularMap:Ee,specularColorMap:R,specularIntensityMap:z,transmission:ve,transmissionMap:et,thicknessMap:tt,gradientMap:nt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:rt,alphaTest:it,alphaHash:at,combine:i.combine,mapUv:te&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:oe&&p(i.bumpMap.channel),normalMapUv:F&&p(i.normalMap.channel),displacementMapUv:se&&p(i.displacementMap.channel),emissiveMapUv:ce&&p(i.emissiveMap.channel),metalnessMapUv:le&&p(i.metalnessMap.channel),roughnessMapUv:ue&&p(i.roughnessMap.channel),anisotropyMapUv:ye&&p(i.anisotropyMap.channel),clearcoatMapUv:be&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:xe&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:I&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ce&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:we&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:L&&p(i.sheenRoughnessMap.channel),specularMapUv:Ee&&p(i.specularMap.channel),specularColorMapUv:R&&p(i.specularColorMap.channel),specularIntensityMapUv:z&&p(i.specularIntensityMap.channel),transmissionMapUv:et&&p(i.transmissionMap.channel),thicknessMapUv:tt&&p(i.thicknessMap.channel),alphaMapUv:rt&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(F||de),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(te||rt),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&F===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:st,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&q.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ce&&i.emissiveMap.isVideoTexture===!0&&q.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ot&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ot&&i.extensions.multiDraw===!0||ee)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return lt.vertexUv1s=c.has(1),lt.vertexUv2s=c.has(2),lt.vertexUv3s=c.has(3),c.clear(),lt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=yv[t];n=c_.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new y3(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function w3(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function T3(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function E3(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function e6(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||T3),r.length>1&&r.sort(t||E3),i.length>1&&i.sort(t||E3)}}}function t6(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new e6,e.set(t,[i])):n>=r.length?(i=new e6,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function n6(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new G,color:new X};break;case`SpotLight`:n={position:new G,direction:new G,color:new X,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new G,color:new X,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new G,skyColor:new X,groundColor:new X};break;case`RectAreaLight`:n={color:new X,position:new G,halfWidth:new G,halfHeight:new G}}return e[t.id]=n,n}}}var r6=0;function i6(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function a6(e){let t=new n6,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new G,a=new Y,o=new Y;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(i6);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Q.LTC_FLOAT_1,r.rectAreaLTC2=Q.LTC_FLOAT_2):(r.rectAreaLTC1=Q.LTC_HALF_1,r.rectAreaLTC2=Q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=r6++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function o6(e){let t=new a6(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function s6(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new o6(e),t.set(n,[a])):r>=i.length?(a=new o6(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var c6=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,l6=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,u6=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],d6=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],f6=new Y,p6=new G,m6=new G;function h6(e,t,n){let r=new vg,i=new W,a=new W,o=new J,s=new m_,c=new h_,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new d_({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new W},radius:{value:4}},vertexShader:c6,fragmentShader:l6}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new lm;m.setAttribute(`position`,new yp(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new gh(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(B(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){B(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){B(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new Tu(i.x,i.y,{format:gs,type:rs,minFilter:bo,magFilter:bo,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new Cg(i.x,i.y,ns),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=fs,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=_o,d.map.depthTexture.magFilter=_o}else l.isPointLight?(d.map=new lv(i.x),d.map.depthTexture=new wg(i.x,ts)):(d.map=new Tu(i.x,i.y),d.map.depthTexture=new Cg(i.x,i.y,ts)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=fs,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=bo,d.map.depthTexture.magFilter=bo):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=_o,d.map.depthTexture.magFilter=_o);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),p6.setFromMatrixPosition(l.matrixWorld),e.position.copy(p6),m6.copy(e.position),m6.add(u6[t]),e.up.copy(d6[t]),e.lookAt(m6),e.updateMatrixWorld(),n.makeTranslation(-p6.x,-p6.y,-p6.z),f6.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(f6,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new Tu(i.x,i.y,{format:gs,type:rs}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function g6(e,t){let n=new function(){let t=!1,n=new J,r=null,i=new J(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?oe(e.DEPTH_TEST):F(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Sl[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?oe(e.STENCIL_TEST):F(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new X(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,ee={},te=e.getParameter(e.SCISSOR_BOX),P=e.getParameter(e.VIEWPORT),ne=new J().fromArray(te),re=new J().fromArray(P);function ie(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ae={};ae[e.TEXTURE_2D]=ie(e.TEXTURE_2D,e.TEXTURE_2D,1),ae[e.TEXTURE_CUBE_MAP]=ie(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[e.TEXTURE_2D_ARRAY]=ie(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ae[e.TEXTURE_3D]=ie(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),oe(e.DEPTH_TEST),r.setFunc(3),ue(!1),de(1),oe(e.CULL_FACE),le(0);function oe(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function F(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let se={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};se[103]=e.MIN,se[104]=e.MAX;let ce={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function le(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(F(e.BLEND),p=!1);else if(p===!1&&(oe(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:V(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:V(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:V(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:V(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(se[n],se[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ce[r],ce[i],ce[o],ce[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ue(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function de(t){t===0?F(e.CULL_FACE):(oe(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function fe(t,n,i){t?(oe(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):F(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:oe,disable:F,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:le,setMaterial:function(t,a){t.side===2?F(e.CULL_FACE):oe(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ue(o),t.blending===1&&t.transparent===!1?le(0):le(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),fe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?oe(e.SAMPLE_ALPHA_TO_COVERAGE):F(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ue,setCullFace:de,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:fe,setScissorTest:function(t){t?oe(e.SCISSOR_TEST):F(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=ee[r];i===void 0&&(i={type:void 0,texture:void 0},ee[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||ae[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=ee[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},scissor:function(t){ne.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ne.copy(t))},viewport:function(t){re.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),re.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,ee={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new X(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ne.set(0,0,e.canvas.width,e.canvas.height),re.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function _6(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new W,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):_l(`canvas`)}function v(e,t,n){let r=1,i=me(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),B(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&B(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];B(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||B(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?dl:q.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,B(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&j(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(t){t.removeEventListener(`dispose`,O),E(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function j(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let M=0;function N(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)B(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)B(`WebGLRenderer: Texture marked for update but image is incomplete`);else{oe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ee(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=ie(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=q.getPrimaries(q.workingColorSpace),r=o.colorSpace===``?null:q.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=pe(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(re(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===ps,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=me(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let te={[mo]:e.REPEAT,[ho]:e.CLAMP_TO_EDGE,[go]:e.MIRRORED_REPEAT},P={[_o]:e.NEAREST,[vo]:e.NEAREST_MIPMAP_NEAREST,[yo]:e.NEAREST_MIPMAP_LINEAR,[bo]:e.LINEAR,[xo]:e.LINEAR_MIPMAP_NEAREST,[So]:e.LINEAR_MIPMAP_LINEAR},ne={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function re(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&xl(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=_o,s=s!==1003&&s!==1006&&a.mipmaps.length>0?vo:_o),e.texParameteri(n,e.TEXTURE_WRAP_S,te[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,te[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,te[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,P[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,P[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ne[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ie(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&j(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ae(e,t,n){return Math.floor(Math.floor(e/n)/t)}function oe(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ie(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=q.getPrimaries(q.workingColorSpace),r=o.colorSpace===``?null:q.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=pe(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);re(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===ps,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ae(n.start,r.width,4),c=ae(t.start,r.width,4);n.start<=i+1&&a===c&&ae(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=ov(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=ov(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=me(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=me(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function F(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),fe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,de(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function se(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;fe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,de(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,de(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);fe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,de(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,de(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ce(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ee(i.depthTexture,0):N(i.depthTexture,0);let u=c.__webglTexture,d=de(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)fe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)fe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function le(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ce(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ce(i.__webglFramebuffer[0],t,0):ce(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),se(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),se(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ue=[];function de(e){return Math.min(i.maxSamples,e.samples)}function fe(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function pe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(q.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&B(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):V(`WebGLTextures: Unsupported texture color space:`,n)),t}function me(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=M;return e>=i.maxTextures&&B(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),M+=1,e},this.resetTextureUnits=function(){M=0},this.getTextureUnits=function(){return M},this.setTextureUnits=function(e){M=e},this.setTexture2D=N,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?oe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?oe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ee,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&F(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&le(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&fe(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=de(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),se(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),re(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)F(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else F(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),re(c,a),F(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),re(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)F(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else F(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&le(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(fe(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(ue.length=0,ue.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ue.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ue))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=le,this.setupFrameBufferTexture=F,this.useMultisampledRTT=fe,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function v6(e,t){return{convert:function(n,r=``){let i,a=q.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var y6=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,b6=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,x6=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Tg(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new d_({vertexShader:y6,fragmentShader:b6,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new gh(new t_(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},S6=class extends Cl{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new x6,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new W,C=null,w=null,T=new n0;T.viewport=new J;let E=new n0;E.viewport=new J;let D=[T,E],O=new f0,k=null,A=null;function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,P.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function ee(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new of,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new of,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new of,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?ps:fs,a=_.stencil?os:ts);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Tu(d.textureWidth,d.textureHeight,{format:ds,type:Co,depthTexture:new Cg(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Tu(f.framebufferWidth,f.framebufferHeight,{format:ds,type:Co,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),P.setContext(r),P.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;ee(O,i);for(let e=0;e<a.length;e++)ee(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=eu*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,O,i)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let te=null,P=new sv;P.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new n0,o.layers.enable(n),o.viewport=new J,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new Tg,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}te&&te(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){te=e},this.dispose=function(){}}},C6=new Y,w6=new K;w6.set(-1,0,0,0,1,0,0,0,1);function T6(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(C6.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(w6),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,s_(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function E6(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?B(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):B(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var eb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),tb=null,nb=class{constructor(e={}){let{canvas:t=function(){let e=_l(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Co}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([vs,_s,hs]),g=new Set([Co,ts,Eo,os,is,as]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=ll;let j=0,M=0,N=null,ee=-1,te=null,P=new J,ne=new J,re=null,ie=new X(0),ae=0,oe=t.width,F=t.height,se=1,ce=null,le=null,ue=new J(0,0,oe,F),de=new J(0,0,oe,F),fe=!1,pe=new vg,me=new bg,he=!1,ge=!1,_e=new Y,ve=new G,ye=new J,be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xe=!1;function Se(){return N===null?se:1}let I=n;function Ce(e,n){return t.getContext(e,n)}let we,Te,L,Ee,R,z,et,tt,nt,rt,it,at,ot,st,ct,lt,ut,dt,ft,pt,mt,ht,gt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,yt,!1),t.addEventListener(`webglcontextrestored`,bt,!1),t.addEventListener(`webglcontextcreationerror`,xt,!1),I===null){let t=`webgl2`;if((I=Ce(t,e))===null)throw Ce(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}_t()}catch(e){throw t.removeEventListener(`webglcontextlost`,yt,!1),t.removeEventListener(`webglcontextrestored`,bt,!1),t.removeEventListener(`webglcontextcreationerror`,xt,!1),V(`WebGLRenderer: `+e.message),e}function _t(){we=new dy(I),we.init(),mt=new v6(I,we),Te=new Ev(I,we,e,mt),L=new g6(I,we),Te.reversedDepthBuffer&&d&&L.buffers.depth.setReversed(!0),O=I.createFramebuffer(),k=I.createFramebuffer(),A=I.createFramebuffer(),Ee=new my(I),R=new w3,z=new _6(I,we,L,R,Te,mt,Ee),et=new uy(T),tt=new cv(I),ht=new wv(I,tt),nt=new fy(I,tt,Ee,ht),rt=new gy(I,nt,tt,ht,Ee),dt=new hy(I,Te,z),ct=new ey(R),it=new C3(T,et,we,Te,ht,ct),at=new T6(T,R),ot=new t6,st=new s6(we),ut=new Cv(T,et,L,rt,p,s),lt=new h6(T,rt,Te),gt=new E6(I,Ee,Te,L),ft=new Tv(I,we,Ee),pt=new py(I,we,Ee),Ee.programs=it.programs,T.capabilities=Te,T.extensions=we,T.properties=R,T.renderLists=ot,T.shadowMap=lt,T.state=L,T.info=Ee}m!==1009&&(w=new vy(m,t.width,t.height,o,r,i));let vt=new S6(T,I);function yt(e){e.preventDefault(),yl(`WebGLRenderer: Context Lost.`),E=!0}function bt(){yl(`WebGLRenderer: Context Restored.`),E=!1;let e=Ee.autoReset,t=lt.enabled,n=lt.autoUpdate,r=lt.needsUpdate,i=lt.type;_t(),Ee.autoReset=e,lt.enabled=t,lt.autoUpdate=n,lt.needsUpdate=r,lt.type=i}function xt(e){V(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function St(e){let t=e.target;t.removeEventListener(`dispose`,St),function(e){(function(e){let t=R.get(e).programs;t!==void 0&&(t.forEach(function(e){it.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&it.releaseShaderCache(e)})(e),R.remove(e)}(t)}function Ct(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),he===!0&&ct.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,cn(e,t,r),e.side=0,e.needsUpdate=!0,cn(e,t,r),e.side=2):cn(e,t,r)}this.xr=vt,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let e=we.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=we.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return se},this.setPixelRatio=function(e){e!==void 0&&e!==se&&(se=e,this.setSize(oe,F,!1))},this.getSize=function(e){return e.set(oe,F)},this.setSize=function(e,n,r=!0){vt.isPresenting?B(`WebGLRenderer: Can't change size while VR device is presenting.`):(oe=e,F=n,t.width=Math.floor(e*se),t.height=Math.floor(n*se),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(oe*se,F*se).floor()},this.setDrawingBufferSize=function(e,n,r){oe=e,F=n,se=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)V(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){B(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(P)},this.getViewport=function(e){return e.copy(ue)},this.setViewport=function(e,t,n,r){e.isVector4?ue.set(e.x,e.y,e.z,e.w):ue.set(e,t,n,r),L.viewport(P.copy(ue).multiplyScalar(Se()).round())},this.getScissor=function(e){return e.copy(de)},this.setScissor=function(e,t,n,r){e.isVector4?de.set(e.x,e.y,e.z,e.w):de.set(e,t,n,r),L.scissor(ne.copy(de).multiplyScalar(Se()).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(e){L.setScissorTest(fe=e)},this.setOpaqueSort=function(e){ce=e},this.setTransparentSort=function(e){le=e},this.getClearColor=function(e){return e.copy(ut.getClearColor())},this.setClearColor=function(){ut.setClearColor(...arguments)},this.getClearAlpha=function(){return ut.getClearAlpha()},this.setClearAlpha=function(){ut.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=ut.getClearColor(),r=ut.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,I.clearBufferuiv(I.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,I.clearBufferiv(I.COLOR,0,v))}else r|=I.COLOR_BUFFER_BIT}t&&(r|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&I.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,yt,!1),t.removeEventListener(`webglcontextrestored`,bt,!1),t.removeEventListener(`webglcontextcreationerror`,xt,!1),w!==null&&w.dispose(),ut.dispose(),ot.dispose(),st.dispose(),z.dispose(),R.dispose(),et.dispose(),rt.dispose(),nt.dispose(),ht.dispose(),gt.dispose(),it.dispose(),vt.dispose(),vt.removeEventListener(`sessionstart`,Tt),vt.removeEventListener(`sessionend`,Et),en.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=be);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=be),z.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:q.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=et.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=R.get(r),b=x.state.lights;if(he===!0&&(ge===!0||e!==te)){let t=e===te&&r.id===ee;ct.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==ct.numPlanes||v.numIntersection!==ct.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===sn(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=R.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=cn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,h):cn(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(L.useProgram(w.program)&&(k=O=E=!0),r.id!==ee&&(ee=r.id,O=!0),E||te!==e){L.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(I,`projectionMatrix`,e.projectionMatrix),A.setValue(I,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(I,ve.setFromMatrixPosition(e.matrixWorld)),Te.logarithmicDepthBuffer&&A.setValue(I,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(I,`isOrthographic`,e.isOrthographicCamera===!0),te!==e&&(te=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(I,`sunShadowMap`,b.state.sunShadowMap,z),b.state.directionalShadowMap.length>0&&A.setValue(I,`directionalShadowMap`,b.state.directionalShadowMap,z),b.state.spotShadowMap.length>0&&A.setValue(I,`spotShadowMap`,b.state.spotShadowMap,z),b.state.pointShadowMap.length>0&&A.setValue(I,`pointShadowMap`,b.state.pointShadowMap,z)),i.isSkinnedMesh){A.setOptional(I,i,`bindMatrix`),A.setOptional(I,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(I,`boneTexture`,e.boneTexture,z))}i.isBatchedMesh&&(A.setOptional(I,i,`batchingTexture`),A.setValue(I,`batchingTexture`,i._matricesTexture,z),A.setOptional(I,i,`batchingIdTexture`),A.setValue(I,`batchingIdTexture`,i._indirectTexture,z),A.setOptional(I,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(I,`batchingColorTexture`,i._colorsTexture,z));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&dt.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(I,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=(tb===null&&(tb=new ng(eb,16,16,gs,rs),tb.name=`DFG_LUT`,tb.minFilter=bo,tb.magFilter=bo,tb.wrapS=ho,tb.wrapT=ho,tb.generateMipmaps=!1,tb.needsUpdate=!0),tb)),O){if(A.setValue(I,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(j,k),a&&r.fog===!0&&at.refreshFogUniforms(j,a),at.refreshMaterialUniforms(j,r,se,F,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}T4.upload(I,ln(v),j,z)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(T4.upload(I,ln(v),j,z),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(I,`center`,i.center),A.setValue(I,`modelViewMatrix`,i.modelViewMatrix),A.setValue(I,`normalMatrix`,i.normalMatrix),A.setValue(I,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];gt.update(n,w),gt.bind(n,w)}}return w}(e,t,n,r,i);L.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=nt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;ht.setup(i,r,s,n,c);let h,g=ft;if(c!==null&&(h=tt.get(c),(g=pt).setIndex(h)),i.isMesh)r.wireframe===!0?(L.setLineWidth(r.wireframeLinewidth*Se()),g.setMode(I.LINES)):g.setMode(I.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),L.setLineWidth(e*Se()),i.isLineSegments?g.setMode(I.LINES):i.isLineLoop?g.setMode(I.LINE_LOOP):g.setMode(I.LINE_STRIP)}else i.isPoints?g.setMode(I.POINTS):i.isSprite&&g.setMode(I.TRIANGLES);if(i.isBatchedMesh){if(we.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?tt.get(c).bytesPerElement:1,o=R.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(I,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=st.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),ge=this.localClippingEnabled,(he=ct.init(this.clippingPlanes,ge))===!0&&ct.setGlobalState(this.clippingPlanes,t),D!==null&&lt.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];Ct(o,n,t,e),r.add(o)}else Ct(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=R.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}we.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let wt=null;function Tt(){en.stop()}function Et(){en.start()}let en=new sv;function tn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?me:pe;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ye.setFromMatrixPosition(e.matrixWorld).applyMatrix4(_e);let i=rt.update(e),a=e.material;a.visible&&b.push(e,i,a,n,ye.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?me:pe;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=rt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ye.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ye.copy(e.boundingSphere.center)),ye.applyMatrix4(e.matrixWorld).applyMatrix4(_e)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,ye.z,s,t)}}else a.visible&&b.push(e,i,a,n,ye.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)tn(i[e],t,n,r)}function nn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),he===!0&&ct.setGlobalState(T.clippingPlanes,n),r&&L.viewport(P.copy(r)),i.length>0&&an(i,t,n),a.length>0&&an(a,t,n),o.length>0&&an(o,t,n),L.buffers.depth.setTest(!0),L.buffers.depth.setMask(!0),L.buffers.color.setMask(!0),L.setPolygonOffset(!1)}function rn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=we.has(`EXT_color_buffer_half_float`)||we.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new Tu(1,1,{generateMipmaps:!0,type:e?rs:Co,minFilter:So,samples:Math.max(4,Te.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:q.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||P;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ie),(ae=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),xe&&ut.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),he===!0&&ct.setGlobalState(T.clippingPlanes,r),an(e,n,r),z.updateMultisampleRenderTarget(a),z.updateRenderTargetMipmap(a),we.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,on(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(z.updateMultisampleRenderTarget(a),z.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ie,ae),d!==void 0&&(r.viewport=d),T.toneMapping=u}function an(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&on(o,t,n,s,l,c)}}function on(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function sn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function cn(e,t,n){t.isScene!==!0&&(t=be);let r=R.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=it.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=it.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=et.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,St),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return un(e,s),d}else s.uniforms=it.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=it.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=ct.uniform),un(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=sn(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function ln(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=T4.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function un(e,t){let n=R.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function dn(e){let t=R.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Te.textureFormatReadable(e.format),t.__typeReadable=Te.textureTypeReadable(e.type)),t}en.setAnimationLoop(function(e){wt&&wt(e)}),typeof self<`u`&&en.setContext(self),this.setAnimationLoop=function(e){wt=e,vt.setAnimationLoop(e),e===null?en.stop():en.start()},vt.addEventListener(`sessionstart`,Tt),vt.addEventListener(`sessionend`,Et),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){V(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=vt.enabled===!0&&vt.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),vt.enabled===!0&&vt.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(vt.cameraAutoUpdate===!0&&vt.updateCamera(t),t=vt.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=st.get(e,C.length),x.init(t),x.state.textureUnits=z.getTextureUnits(),C.push(x),_e.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?me.setFromArrayCamera(t):pe.setFromProjectionMatrix(_e,gl,t.reversedDepth),ge=this.localClippingEnabled,he=ct.init(this.clippingPlanes,ge),b=ot.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,vt.enabled===!0&&vt.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&tn(e,t,-1/0,T.sortObjects)}tn(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(ce,le),(xe=vt.enabled===!1||vt.isPresenting===!1||vt.hasDepthSensing()===!1)&&ut.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),he===!0&&ct.beginShadows();let i=x.state.shadowsArray;if(lt.render(i,e,t),he===!0&&ct.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)rn(n,r,e,i[t]);xe&&ut.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];nn(b,e,n,n.viewport)}}else r.length>0&&rn(n,r,e,t),xe&&ut.render(e),nn(b,e,t)}N!==null&&M===0&&(z.updateMultisampleRenderTarget(N),z.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),ht.resetDefaultState(),ee=-1,te=null,C.pop(),C.length>0?(x=C[C.length-1],z.setTextureUnits(x.state.textureUnits),he===!0&&ct.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()},this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=R.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),R.get(e.texture).__webglTexture=t,R.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=R.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=R.get(e);if(o.__useDefaultFramebuffer!==void 0){L.bindFramebuffer(I.FRAMEBUFFER,o.__webglFramebuffer),P.copy(e.viewport),ne.copy(e.scissor),re=e.scissorTest,L.viewport(P),L.scissor(ne),L.setScissorTest(re),ee=-1;return}if(o.__webglFramebuffer===void 0)z.setupRenderTarget(e);else if(o.__hasExternalTextures)z.rebindTextures(e,R.get(e.texture).__webglTexture,R.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&R.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);z.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=R.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&z.useMultisampledRTT(e)===!1?R.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,P.copy(e.viewport),ne.copy(e.scissor),re=e.scissorTest}else P.copy(ue).multiplyScalar(se).round(),ne.copy(de).multiplyScalar(se).round(),re=fe;if(n!==0&&(r=O),L.bindFramebuffer(I.FRAMEBUFFER,r)&&L.drawBuffers(e,r),L.viewport(P),L.scissor(ne),L.setScissorTest(re),i){let r=R.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=R.get(e.textures[r]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=R.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,t.__webglTexture,n)}ee=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=R.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=L.getBoundFramebuffer(I.READ_FRAMEBUFFER);L.bindFramebuffer(I.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let u=dn(o);if(u.__formatReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&I.readPixels(t,n,r,i,mt.convert(c),mt.convert(l),a)}finally{L.bindFramebuffer(I.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=R.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=L.getBoundFramebuffer(I.READ_FRAMEBUFFER);L.bindFramebuffer(I.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let f=dn(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,p),I.bufferData(I.PIXEL_PACK_BUFFER,a.byteLength,I.STREAM_READ),I.readPixels(t,n,r,i,mt.convert(u),mt.convert(d),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),L.bindFramebuffer(I.READ_FRAMEBUFFER,o);let m=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(I,m,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,p),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,a),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(p),I.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;z.setTexture2D(e,0),L.activeTexture(I.TEXTURE0),I.copyTexSubImage2D(I.TEXTURE_2D,n,0,0,o,s,i,a),L.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=mt.convert(t.format),_=mt.convert(t.type),v;t.isData3DTexture?(z.setTexture3D(t,0),v=I.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(z.setTexture2DArray(t,0),v=I.TEXTURE_2D_ARRAY):(z.setTexture2D(t,0),v=I.TEXTURE_2D),L.activeTexture(I.TEXTURE0),L.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,t.flipY),L.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),L.pixelStorei(I.UNPACK_ALIGNMENT,t.unpackAlignment);let y=L.getParameter(I.UNPACK_ROW_LENGTH),b=L.getParameter(I.UNPACK_IMAGE_HEIGHT),x=L.getParameter(I.UNPACK_SKIP_PIXELS),S=L.getParameter(I.UNPACK_SKIP_ROWS),C=L.getParameter(I.UNPACK_SKIP_IMAGES);L.pixelStorei(I.UNPACK_ROW_LENGTH,h.width),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,h.height),L.pixelStorei(I.UNPACK_SKIP_PIXELS,l),L.pixelStorei(I.UNPACK_SKIP_ROWS,u),L.pixelStorei(I.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=R.get(e),r=R.get(t),h=R.get(n.__renderTarget),g=R.get(r.__renderTarget);L.bindFramebuffer(I.READ_FRAMEBUFFER,h.__webglFramebuffer),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,R.get(e).__webglTexture,i,d+n),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,R.get(t).__webglTexture,a,m+n)),I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.DEPTH_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||R.has(e)){let n=R.get(e),r=R.get(t);L.bindFramebuffer(I.READ_FRAMEBUFFER,k),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,n.__webglTexture,i),T?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,r.__webglTexture,a),i===0?T?I.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):I.copyTexSubImage2D(v,a,f,p,l,u,o,s):I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.COLOR_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?I.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h);L.pixelStorei(I.UNPACK_ROW_LENGTH,y),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,b),L.pixelStorei(I.UNPACK_SKIP_PIXELS,x),L.pixelStorei(I.UNPACK_SKIP_ROWS,S),L.pixelStorei(I.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&I.generateMipmap(v),L.unbindTexture()},this.initRenderTarget=function(e){R.get(e).__webglFramebuffer===void 0&&z.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?z.setTextureCube(e,0):e.isData3DTexture?z.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?z.setTexture2DArray(e,0):z.setTexture2D(e,0),L.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,L.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return gl}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=q._getDrawingBufferColorSpace(e),t.unpackColorSpace=q._getUnpackColorSpace()}},rb=0,ib=1,ab=new G,ob=new rv,sb=new _m,cb=new G,lb=new Ef,ub=class{constructor(){this.tolerance=-1,this.faces=[],this.newFaces=[],this.assigned=new mb,this.unassigned=new mb,this.vertices=[]}setFromPoints(e){if(e.length>=4){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.vertices.push(new pb(e[t]));this._compute()}return this}setFromObject(e){let t=[];return e.updateMatrixWorld(!0),e.traverse(function(e){let n=e.geometry;if(n!==void 0){let r=n.attributes.position;if(r!==void 0)for(let n=0,i=r.count;n<i;n++){let i=new G;i.fromBufferAttribute(r,n).applyMatrix4(e.matrixWorld),t.push(i)}}}),this.setFromPoints(t)}containsPoint(e){let t=this.faces;for(let n=0,r=t.length;n<r;n++)if(t[n].distanceToPoint(e)>this.tolerance)return!1;return!0}intersectRay(e,t){let n=this.faces,r=-1/0,i=1/0;for(let t=0,a=n.length;t<a;t++){let a=n[t],o=a.distanceToPoint(e.origin),s=a.normal.dot(e.direction);if(o>0&&s>=0)return null;let c=s===0?0:-o/s;if(!(c<=0)&&(s>0?i=Math.min(c,i):r=Math.max(c,r),r>i))return null}return r===-1/0?e.at(i,t):e.at(r,t),t}intersectsRay(e){return this.intersectRay(e,ab)!==null}makeEmpty(){return this.faces=[],this.vertices=[],this}_addVertexToFace(e,t){return e.face=t,t.outside===null?this.assigned.append(e):this.assigned.insertBefore(t.outside,e),t.outside=e,this}_removeVertexFromFace(e,t){return e===t.outside&&(t.outside=e.next!==null&&e.next.face===t?e.next:null),this.assigned.remove(e),this}_removeAllVerticesFromFace(e){if(e.outside!==null){let t=e.outside,n=e.outside;for(;n.next!==null&&n.next.face===e;)n=n.next;return this.assigned.removeSubList(t,n),t.prev=n.next=null,e.outside=null,t}}_deleteFaceVertices(e,t){let n=this._removeAllVerticesFromFace(e);if(n!==void 0){if(t===void 0)this.unassigned.appendChain(n);else{let e=n;do{let n=e.next;t.distanceToPoint(e.point)>this.tolerance?this._addVertexToFace(e,t):this.unassigned.append(e),e=n}while(e!==null)}}return this}_resolveUnassignedPoints(e){if(this.unassigned.isEmpty()===!1){let t=this.unassigned.first();do{let n=t.next,r=this.tolerance,i=null;for(let n=0;n<e.length;n++){let a=e[n];if(a.mark===rb){let e=a.distanceToPoint(t.point);if(e>r&&(r=e,i=a),r>1e3*this.tolerance)break}}i!==null&&this._addVertexToFace(t,i),t=n}while(t!==null)}return this}_computeExtremes(){let e=new G,t=new G,n=[],r=[];for(let e=0;e<3;e++)n[e]=r[e]=this.vertices[0];e.copy(this.vertices[0].point),t.copy(this.vertices[0].point);for(let i=0,a=this.vertices.length;i<a;i++){let a=this.vertices[i],o=a.point;for(let t=0;t<3;t++)o.getComponent(t)<e.getComponent(t)&&(e.setComponent(t,o.getComponent(t)),n[t]=a);for(let e=0;e<3;e++)o.getComponent(e)>t.getComponent(e)&&(t.setComponent(e,o.getComponent(e)),r[e]=a)}return this.tolerance=3*2**-52*(Math.max(Math.abs(e.x),Math.abs(t.x))+Math.max(Math.abs(e.y),Math.abs(t.y))+Math.max(Math.abs(e.z),Math.abs(t.z))),{min:n,max:r}}_computeInitialHull(){let e=this.vertices,t=this._computeExtremes(),n=t.min,r=t.max,i=0,a=0;for(let e=0;e<3;e++){let t=r[e].point.getComponent(e)-n[e].point.getComponent(e);t>i&&(i=t,a=e)}let o=n[a],s=r[a],c,l;i=0,ob.set(o.point,s.point);for(let t=0,n=this.vertices.length;t<n;t++){let n=e[t];if(n!==o&&n!==s){ob.closestPointToPoint(n.point,!0,cb);let e=cb.distanceToSquared(n.point);e>i&&(i=e,c=n)}}i=-1,sb.setFromCoplanarPoints(o.point,s.point,c.point);for(let t=0,n=this.vertices.length;t<n;t++){let n=e[t];if(n!==o&&n!==s&&n!==c){let e=Math.abs(sb.distanceToPoint(n.point));e>i&&(i=e,l=n)}}let u=[];if(sb.distanceToPoint(l.point)<0){u.push(db.create(o,s,c),db.create(l,s,o),db.create(l,c,s),db.create(l,o,c));for(let e=0;e<3;e++){let t=(e+1)%3;u[e+1].getEdge(2).setTwin(u[0].getEdge(t)),u[e+1].getEdge(1).setTwin(u[t+1].getEdge(0))}}else{u.push(db.create(o,c,s),db.create(l,o,s),db.create(l,s,c),db.create(l,c,o));for(let e=0;e<3;e++){let t=(e+1)%3;u[e+1].getEdge(2).setTwin(u[0].getEdge((3-e)%3)),u[e+1].getEdge(0).setTwin(u[t+1].getEdge(1))}}for(let e=0;e<4;e++)this.faces.push(u[e]);for(let t=0,n=e.length;t<n;t++){let n=e[t];if(n!==o&&n!==s&&n!==c&&n!==l){i=this.tolerance;let e=null;for(let t=0;t<4;t++){let r=this.faces[t].distanceToPoint(n.point);r>i&&(i=r,e=this.faces[t])}e!==null&&this._addVertexToFace(n,e)}}return this}_reindexFaces(){let e=[];for(let t=0;t<this.faces.length;t++){let n=this.faces[t];n.mark===rb&&e.push(n)}return this.faces=e,this}_nextVertexToAdd(){if(this.assigned.isEmpty()===!1){let e,t=0,n=this.assigned.first().face,r=n.outside;do{let i=n.distanceToPoint(r.point);i>t&&(t=i,e=r),r=r.next}while(r!==null&&r.face===n);return e}}_computeHorizon(e,t,n,r){this._deleteFaceVertices(n),n.mark=ib;let i;i=t===null?t=n.getEdge(0):t.next;do{let t=i.twin,n=t.face;n.mark===rb&&(n.distanceToPoint(e)>this.tolerance?this._computeHorizon(e,t,n,r):r.push(i)),i=i.next}while(i!==t);return this}_addAdjoiningFace(e,t){let n=db.create(e,t.tail(),t.head());return this.faces.push(n),n.getEdge(-1).setTwin(t.twin),n.getEdge(0)}_addNewFaces(e,t){this.newFaces=[];let n=null,r=null;for(let i=0;i<t.length;i++){let a=t[i],o=this._addAdjoiningFace(e,a);n===null?n=o:o.next.setTwin(r),this.newFaces.push(o.face),r=o}return n.next.setTwin(r),this}_addVertexToHull(e){let t=[];return this.unassigned.clear(),this._removeVertexFromFace(e,e.face),this._computeHorizon(e.point,null,e.face,t),this._addNewFaces(e,t),this._resolveUnassignedPoints(this.newFaces),this}_cleanup(){return this.assigned.clear(),this.unassigned.clear(),this.newFaces=[],this}_compute(){let e;for(this._computeInitialHull();(e=this._nextVertexToAdd())!==void 0;)this._addVertexToHull(e);return this._reindexFaces(),this._cleanup(),this}},db=class e{constructor(){this.normal=new G,this.midpoint=new G,this.area=0,this.constant=0,this.outside=null,this.mark=rb,this.edge=null}static create(t,n,r){let i=new e,a=new fb(t,i),o=new fb(n,i),s=new fb(r,i);return a.next=s.prev=o,o.next=a.prev=s,s.next=o.prev=a,i.edge=a,i.compute()}getEdge(e){let t=this.edge;for(;e>0;)t=t.next,e--;for(;e<0;)t=t.prev,e++;return t}compute(){let e=this.edge.tail(),t=this.edge.head(),n=this.edge.next.head();return lb.set(e.point,t.point,n.point),lb.getNormal(this.normal),lb.getMidpoint(this.midpoint),this.area=lb.getArea(),this.constant=this.normal.dot(this.midpoint),this}distanceToPoint(e){return this.normal.dot(e)-this.constant}},fb=class{constructor(e,t){this.vertex=e,this.prev=null,this.next=null,this.twin=null,this.face=t}head(){return this.vertex}tail(){return this.prev?this.prev.vertex:null}length(){let e=this.head(),t=this.tail();return t===null?-1:t.point.distanceTo(e.point)}lengthSquared(){let e=this.head(),t=this.tail();return t===null?-1:t.point.distanceToSquared(e.point)}setTwin(e){return this.twin=e,e.twin=this,this}},pb=class{constructor(e){this.point=e,this.prev=null,this.next=null,this.face=null}},mb=class{constructor(){this.head=null,this.tail=null}first(){return this.head}last(){return this.tail}clear(){return this.head=this.tail=null,this}insertBefore(e,t){return t.prev=e.prev,t.next=e,t.prev===null?this.head=t:t.prev.next=t,e.prev=t,this}insertAfter(e,t){return t.prev=e,t.next=e.next,t.next===null?this.tail=t:t.next.prev=t,e.next=t,this}append(e){return this.head===null?this.head=e:this.tail.next=e,e.prev=this.tail,e.next=null,this.tail=e,this}appendChain(e){for(this.head===null?this.head=e:this.tail.next=e,e.prev=this.tail;e.next!==null;)e=e.next;return this.tail=e,this}remove(e){return e.prev===null?this.head=e.next:e.prev.next=e.next,e.next===null?this.tail=e.prev:e.next.prev=e.prev,this}removeSubList(e,t){return e.prev===null?this.head=t.next:e.prev.next=t.next,t.next===null?this.tail=e.prev:t.next.prev=e.prev,this}isEmpty(){return this.head===null}},hb=Object.freeze({concrete:0,steel:1,wood:2,grass:3,plastic:6,glass:7,fruit:12,machine:13}),gb=(e,t,n)=>Object.freeze({friction:e,restitution:t,linearDamping:n,angularDamping:n,maxLinearVelocity:7,maxAngularVelocity:10}),_b={[hb.concrete]:gb(1.3,.1,.2),[hb.steel]:gb(.5,.4,.2),[hb.wood]:gb(.8,.2,.05),[hb.plastic]:gb(.4,.8,.05),[hb.glass]:gb(.2,.2,.05),[hb.fruit]:gb(1.3,0,.4),[hb.machine]:gb(.5,.4,.2)},vb,yb={hit:16,section:71},bb={hit:16,section:72,radius:.4},xb={hit:17,section:null},Sb={hit:18,section:null},Cb={hit:16,section:null};function wb(e,t){return vb?t&&vb.has(e+`/`+t)?vb.get(e+`/`+t):vb.get(String(e))??vb.get(`*`):e===hb.fruit?t===`bh0064`?Sb:xb:e===hb.machine?bb:e===hb.grass?Cb:yb}var Tb=new Map;function Eb(e,t){let n=e.lengthSquared();n>t*t&&e.scale(t/Math.sqrt(n),e)}var e8=[];for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++)for(let n=-1;n<=1;n++)(e||t||n)&&e8.push(new G(e,t,n));var t8=class{constructor(){let e=this.world=new Ca({allowSleep:!0});e.gravity.set(0,-9.81,0),e.broadphase=new xt(e),e.broadphase.useBoundingBoxes=!0,e.solver.iterations=6,e.defaultContactMaterial.friction=.54,e.defaultContactMaterial.restitution=.16;let t=new j({mass:0,shape:new yn,material:new vn({friction:1,restitution:1})});t.quaternion.setFromEuler(-Math.PI/2,0,0),e.addBody(t),e.addEventListener(`postStep`,()=>{for(let t of e.bodies){let e=t.cutProfile;e&&t.sleepState!==j.SLEEPING&&(Eb(t.velocity,e.maxLinearVelocity),Eb(t.angularVelocity,e.maxAngularVelocity))}}),this.offset=new G}get count(){return this.world.bodies.length-1}remove(e){let t=e.userData.body;t&&this.world.removeBody(t)}detach(e,t,n,r,i){let{center:a,mass:o,shape:c,rotation:l}=function(e,t){let{parts:n}=e.userData,r=n?new Set:function(e){let t=new Float64Array(e8.length).fill(-1/0),n=new Uint32Array(e8.length),r=new G;for(let i=0;i<e.count;i++){r.fromBufferAttribute(e,i);for(let e=0;e<e8.length;e++){let a=r.dot(e8[e]);a>t[e]&&(n[e]=i,t[e]=a)}}return new Set(Array.from(new Set(n),t=>new G().fromBufferAttribute(e,t)))}(e.geometry.attributes.position);if(n)for(let e of n)for(let t of e.faces)for(let e of t.points)r.add(e);let i=e.geometry.boundingBox,a=i.getSize(new G),o=a.x*a.y*a.z,c=Math.min(16,Math.max(.06,o*.7)),l=()=>function(e,t,n,r){let i=new cu().setFromUnitVectors(new G(0,1,0),n),a=i.clone().invert(),o=new ep,c=new G;for(let t of e)o.expandByPoint(c.copy(t).applyQuaternion(a));let l=e=>{let t=e.getSize(c);return t.x*t.y*t.z};l(o)>l(t)&&(o.copy(t),i.identity());let u=o.getCenter(new G).applyQuaternion(i),d=o.getSize(c).multiplyScalar(.417).max(new G(.003,.003,.003)),f=new O(new s().copy(d)),p=f.convexPolyhedronRepresentation;return p.uniqueEdges=p.uniqueAxes,{center:u,shape:f,mass:r,rotation:i}}(r,i,t.clone().applyQuaternion(e.quaternion.clone().invert()),c);if(o<.75)return l();let u=new Set;for(let e of e8){let t=-1/0,n;for(let i of r){let r=i.dot(e);r>t&&(t=r,n=i)}u.add(n)}let d=[...u];if(d.length<4)return l();let f=new ub().setFromPoints(d),p=d.reduce((e,t)=>e.add(t),new G).multiplyScalar(1/d.length),m=d.map(e=>new s().copy(e).vsub(p).scale(.972)),h=f.faces.map(({edge:e})=>[e.head(),e.next.head(),e.prev.head()].map(e=>d.indexOf(e.point)));if(!h.length||h.some(([e,t,n])=>m[t].vsub(m[e]).cross(m[n].vsub(m[e])).dot(m[e])<=1e-12))return l();let g=new C({vertices:m,faces:h}),_=[];for(let e of g.uniqueEdges)_.some(t=>Math.abs(e.dot(t))>1-1e-8)||_.push(e);return g.uniqueEdges=_,{shape:g,center:p,mass:c}}(e,n),u=a.clone().applyQuaternion(e.quaternion).add(e.position),d=function(e){return _b[e]}(e.userData.attr),f=new j({mass:o,material:d?(Tb.has(d)||Tb.set(d,new vn(d)),Tb.get(d)):null,linearDamping:d?.linearDamping??.42,angularDamping:d?.angularDamping??.47,sleepTimeLimit:.35});f.cutProfile=d,f.addShape(c,void 0,l&&new g().copy(l)),f.position.copy(u),f.quaternion.copy(e.quaternion),f.previousPosition.copy(f.position),f.previousQuaternion.copy(f.quaternion);let p=t.userData.body,m=t.userData.center.clone().applyQuaternion(t.quaternion).add(t.position),h=u.sub(m);p&&(p.getVelocityAtWorldPoint(f.position,f.velocity),f.angularVelocity.copy(p.angularVelocity));let _=1/(1+Math.sqrt(o)),v=n.clone().multiplyScalar(i*(.44+_*.55)).addScaledVector(h.normalize(),.23+.52*_);f.applyImpulse(new s().copy(v).scale(o));let y=r.clone().multiplyScalar(i*(.27+_*1.1));f.angularVelocity.vadd(y,f.angularVelocity),e.userData.age=0,e.userData.body=f,e.userData.center=a,this.world.bodies.length===1&&(this.world.accumulator=1/60),this.world.addBody(f)}update(e,t){this.world.step(1/60,t,3);for(let t of e){let{body:e,center:n}=t.userData;e&&(t.quaternion.copy(e.interpolatedQuaternion),t.position.copy(e.interpolatedPosition).sub(this.offset.copy(n).applyQuaternion(t.quaternion)))}}},n8=G,r8=e=>new n8(...e),i8=`#ff5823`,a8=1e-6;function o8(e,t=e[0]?.color?.attr){let n=new ep;for(let t of e)for(let e of t.points)n.expandByPoint(e);return{faces:e,box:n,attr:t}}function s8(e=0){let t=[];function n(e,n){let r=new ub().setFromPoints(e.map(r8)).faces.map(e=>{let{edge:t}=e;return{points:[t.head().point,t.next.head().point,t.prev.head().point],color:n}});t.push(o8(r))}function r(n,r,i,a=[0,0,0],o=1,s=.11,c=4,l=null){let u=l||new cu().setFromEuler(new ud(...a)),d=r8(n),[f,p,m]=r.map(e=>e/2),h=Math.min(f,p,m)*s,g=h>e,_=g?[[-p,o,h],[-p+h,o,0],[p-h,1,0],[p,1,h]]:[[-p,o,0],[p,1,0]],v=[];for(let[e,t,n]of _){let r=[];function i(i,a){r.push(new n8(i*(f*t-n),e,a*(m*t-n)).applyQuaternion(u).add(d))}if(c===4&&!g)i(1,1),i(-1,1),i(-1,-1),i(1,-1);else if(c===4){let e=1-h/f,t=1-h/m;for(let[n,r]of[[e,1],[-e,1],[-1,t],[-1,-t],[-e,-1],[e,-1],[1,-t],[1,t]])i(n,r)}else for(let e=0;e<c;e++)i(Math.cos(e*2*Math.PI/c),Math.sin(e*2*Math.PI/c));v.push(r)}let y=[{points:v[0],color:i},{points:v.at(-1).slice().reverse(),color:i}];for(let e=0;e<v.length-1;e++){let t=v[e],n=v[e+1];for(let r=0;r<t.length;r++){let a=(r+1)%t.length;!g||e===1?y.push({points:[t[r],n[r],n[a],t[a]],color:i}):y.push({points:[t[r],n[r],n[a]],color:i},{points:[t[r],n[a],t[a]],color:i})}}t.push(o8(y))}return{parts:t,block:r,hull:n,link:function(e,t,n,i,a,o=1,s=8,c=.14){let l=r8(t).sub(r8(e)),u=new cu().setFromUnitVectors(new n8(0,1,0),l.clone().normalize());r(r8(e).lerp(r8(t),.5).toArray(),[n,l.length(),i],a,[],o,c,s,u)},spike:function(e,t,r,i,a=7,o=r){let s=r8(t).sub(r8(e)).normalize(),c=new cu().setFromUnitVectors(new n8(0,1,0),s),l=[t];for(let t=0;t<a;t++){let n=t*Math.PI*2/a;l.push(new n8(r*Math.cos(n),0,o*Math.sin(n)).applyQuaternion(c).add(r8(e)).toArray())}n(l,i)}}}function c8(e,t,n){let r=[[],[]],i=[];for(let n of e.faces){let e=[[],[]],a=n.points.at(-1),o=t.distanceToPoint(a);for(let r of n.points){let s=t.distanceToPoint(r);if(o>a8&&s<-1e-6||o<-1e-6&&s>a8){let t=a.clone().lerp(r,o/(o-s)),c=n.color.normals;c&&c.set(t,c.get(a).clone().lerp(c.get(r),o/(o-s)).normalize()),i.push(t),e[0].push(t),e[1].push(t)}Math.abs(s)<=a8&&i.push(r),s>=-1e-6&&e[0].push(r),s<=a8&&e[1].push(r),a=r,o=s}e.forEach((e,t)=>{e.length>=3&&r[t].push({points:e,color:n.color})})}let a=[];for(let e of i)a.some(t=>t.distanceToSquared(e)<1e-20)||a.push(e);if(a.length<3)return null;let o=a.reduce((e,t)=>e.add(t),new n8).multiplyScalar(1/a.length),s=a[0].clone().sub(o).normalize(),c=t.normal.clone().cross(s),l=e=>Math.atan2(c.dot(e)-c.dot(o),s.dot(e)-s.dot(o));return a.sort((e,t)=>l(e)-l(t)),r[1].push({points:a,color:i8}),r[0].push({points:a.slice().reverse(),color:i8}),{pieces:r.map(t=>o8(t,e.attr)),hit:n(a,e)}}function l8(e,t,n=()=>!0){let r=[[],[]],i=!1;for(let a of e){if(a.box.intersectsPlane(t)){let e=1/0,o=-1/0;for(let n of a.faces)for(let r of n.points){let n=t.distanceToPoint(r);e=Math.min(e,n),o=Math.max(o,n)}if(e<-1e-6&&o>a8){let e=c8(a,t,n);if(e){i||=e.hit,r[0].push(e.pieces[0]),r[1].push(e.pieces[1]);continue}}}r[t.distanceToPoint(a.box.getCenter(new n8))>0?0:1].push(a)}return i?r:null}var u8=new WeakMap,d8=new Map;function f8(e){let t=0;for(let n of e.faces)t+=n.points.length-2;let n=new Float32Array(t*30),r=new n8,i=new n8,a=0;for(let{points:t,color:o}of e.faces){let e=d8.get(o);e||(e=new X(o.color??o),d8.set(o,e));let s=o.finish??(o===`#ff5823`?2:+(typeof o==`string`));for(let c=2;c<t.length;c++){r.subVectors(t[c-1],t[0]).cross(i.subVectors(t[c],t[0])).normalize();for(let i of[t[0],t[c-1],t[c]]){let t=o.normals?.get(i)??r;n[a++]=i.x,n[a++]=i.y,n[a++]=i.z,n[a++]=t.x,n[a++]=t.y,n[a++]=t.z,n[a++]=e.r,n[a++]=e.g,n[a++]=e.b,n[a++]=s}}}return u8.set(e,n),n}function p8(e){let t=new ep,n=[],r=0;for(let i of e){t.union(i.box);let e=u8.get(i)||f8(i);n.push(e),r+=e.length}let i=n.length===1?n[0]:new Float32Array(r);if(n.length>1){let e=0;for(let t of n)i.set(t,e),e+=t.length}let a=new lm,o=new um(i,10);return a.setAttribute(`position`,new pm(o,3,0)),a.setAttribute(`normal`,new pm(o,3,3)),a.setAttribute(`pigment`,new pm(o,4,6)),a.boundingBox=t,a.boundingSphere=t.getBoundingSphere(new Ep),a}new d_({uniforms:{guide:{value:new J(0,0,0,100)}},vertexShader:`
    attribute vec4 pigment;
    varying vec4 paint;
    varying vec3 N,W,P;
    void main() {
      paint=pigment;
      P=position;
      W=(modelMatrix * vec4(position,1.)).xyz;
      N=mat3(modelMatrix)*normal;
      gl_Position=projectionMatrix*viewMatrix*vec4(W,1.);
    }`,fragmentShader:`
    varying vec3 N,W,P;
    varying vec4 paint;
    uniform vec4 guide;
    float noise(vec3 p) {
      p=fract(p*vec3(.1031,.1030,.0973));
      p+=dot(p,p.yzx+33.33);
      return fract((p.x+p.y)*p.z);
    }
    void main(){
      vec3 n=normalize(N), e=normalize(cameraPosition-W);
      vec3 r=reflect(-e,n);
      vec3 light=normalize(vec3(-.45,.86,.48));
      float key=max(dot(n,light),0.);
      float rim=pow(1.-clamp(dot(e,n),0.,1.),3.);
      float scratch=noise(floor(P*vec3(110.,750.,110.)));
      float highlight=smoothstep(.84,.99,dot(r,light));
      float sky=smoothstep(.12,.4,r.y)*(1.-smoothstep(.42,.7,r.y));
      float edge=max(0.,dot(n,normalize(vec3(.78,.5,-.66))));
      vec3 rgb=paint.rgb*(vec3(.24,.31,.46)+key*1.14+edge*.56);
      rgb+=vec3(.42,.68,1.)*(.054*sky+rim*.54+edge*edge*.6);
      rgb+=vec3(.9,.95,1.)*highlight*.22;
      rgb+=vec3(1.,.23,.08)*pow(max(0.,dot(n,normalize(vec3(-.9,.05,-.46)))),5.)*.48;
      rgb*=.95+.09*scratch;
      if(paint.w>.5)rgb=paint.rgb*1.45;
      if(paint.w>1.5)rgb=paint.rgb*(.57+.32*scratch+1.4*rim);
      float gap=abs(dot(guide.xyz,W)+guide.w);
      float size=max(.005,fwidth(gap));
      rgb+=vec3(.08,.74,1.)*(2.5*exp(-gap/size)+.55*exp(-gap/.042));
      gl_FragColor=vec4(rgb,1.);
      #include <colorspace_fragment>
    }`});function m8(e,t=.04){let n=new Set(e),r=[];for(;n.size;){let e=[n.values().next().value];n.delete(e[0]);for(let r of e){let i=r.box.clone().expandByScalar(t);for(let t of n)i.intersectsBox(t.box)&&(n.delete(t),e.push(t))}r.push(e)}return r}var h8={towers:`双子塔`,fruit:`水果摊`,vergil:`维吉尔椅`,tree:`树椅`,photo:`照片模型`},g8=[{name:`南塔`,north:!1,x:.03,z:.32},{name:`北塔`,north:!0,x:1.58,z:-.5}],_8=5.23/1368,v8=207*_8,y8=.105,b8=e=>(e?1368:1362)*_8,x8=362*_8,S8=[3,4].map(e=>({color:0x9daab5,finish:e,attr:hb.steel})),C8={color:0xabb8c5,attr:hb.steel},w8={color:0xd9dcd9,attr:hb.steel},T8={color:9933458,attr:hb.concrete},E8={color:3423820,attr:hb.concrete},ex={color:7436679,attr:hb.machine};function tx(e,t,n,r){let i=new Float32Array(e*t),a=new Uint8Array(e*t*4);for(let r=0;r<t;r++)for(let o=0;o<e;o++){let s=r*e+o,[c,l]=n(o/e,r/t);i[s]=c,a[s*4+3]=Math.round(255*l)}for(let t=0;t<i.length;t++){let n=t%e,o=(i[n?t-1:t+e-1]-i[n===e-1?t-e+1:t+1])*r,s=(i[(t-e+i.length)%i.length]-i[(t+e)%i.length])*r,c=127/Math.hypot(o,s,1);a[t*4]=128+o*c,a[t*4+1]=128+s*c,a[t*4+2]=128+c}let o=new ng(a,e,t);return o.wrapS=o.wrapT=mo,o.magFilter=bo,o.minFilter=So,o.generateMipmaps=!0,o.anisotropy=4,o.needsUpdate=!0,o}async function nx(){let e=document.querySelector(`link[data-player-pack]`);if(!e)throw Error(`缺少角色资源包地址`);let t=performance.now(),n=await fetch(e.href);if(!n.ok)throw Error(`角色资源包 HTTP `+n.status);let r=n.body.pipeThrough(new DecompressionStream(`gzip`)),i=function(e){let t=new DataView(e.buffer,e.byteOffset,e.byteLength),n=new TextDecoder,r=new Map,i=0;for(;i<e.length;){let a=t.getUint32(i,!0),o=t.getUint32(i+4,!0);i+=8;let s=n.decode(e.subarray(i,i+a));if(i+=Math.ceil(a/4)*4,!s||!o||i+o>e.length||r.has(s))throw Error(`角色资源包损坏`);r.set(s,e.subarray(i,i+o)),i+=Math.ceil(o/4)*4}if(i!==e.length||!r.has(`index.json`))throw Error(`角色资源包不完整`);return r}(new Uint8Array(await new Response(r).arrayBuffer()));return console.info(`[player] archive`,i.size,`files`,Math.round(performance.now()-t),`ms`),i}function rx(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new lm;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=ix(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=ix(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function ix(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?ns:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new yp(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);function ax(e){let t=new DataView(e.buffer,e.byteOffset,e.byteLength),n=e=>t.getUint32(e,!0),r=e=>t.getInt16(e,!0),i=e=>t.getFloat32(e,!0);if(n(0)!==876760407)throw Error(`需要 WMB4 模型`);let a=(e,t)=>Array.from({length:e},(e,n)=>t(n)),o=(e,t,r)=>a(n(e+4),i=>r(n(e)+t*i)),s=o(60,32,e=>({id:r(e),parent:r(e+4),local:a(3,t=>i(e+8+t*4)),world:a(3,t=>i(e+20+t*4))})),c=o(76,8,t=>e.subarray(n(t),n(t)+n(t+4))),l=o(92,8,e=>n(e+4)),u=t=>new TextDecoder().decode(e.subarray(t,e.indexOf(0,t))),d=o(84,24,e=>u(n(e))),f=o(100,68,e=>u(n(e))),p=o(84,24,e=>Object.fromEntries(a(r(e+18),t=>{let r=n(e+4)+8*t;return[n(r),l[n(r+4)]]}))),m=o(48,20,e=>({group:n(e),v:n(e+4),start:n(e+8),length:n(e+12),count:n(e+16)}));for(let e=0;e<4;e++)o(n(56)+e*8,16,t=>{Object.assign(m[n(t)],{material:r(t+8),mesh:f[n(t+4)],layer:e,palette:c[r(t+10)]})});let h=n(8)===263?24:32;return{bones:s,batches:m,materials:p,shaders:d,geometry:function(r){let{v:a,length:o,start:s,count:c,group:l,palette:u}=r,d=new lm,f=n(40)+l*28,p=new Float32Array(3*o),m=new Float32Array(3*o),g=new Float32Array(2*o),_=new Uint16Array(4*o),v=new Float32Array(4*o);for(let r=0;r<o;r++){let o=n(f)+(a+r)*h;for(let e=0;e<3;e++)p[r*3+e]=i(o+e*4);for(let e=0;e<2;e++)g[r*2+e]=av.fromHalfFloat(t.getUint16(o+12+2*e,!0));let s=n(o+16);if(m[r*3]=(s<<21>>21)/1023,m[r*3+1]=(s<<10>>21)/1023,m[r*3+2]=(s>>22)/511,u)for(let t=0;t<4;t++)_[r*4+t]=u[e[o+24+t]]??0,v[r*4+t]=e[o+28+t]/255}let y=new Uint16Array(e.buffer,e.byteOffset+n(f+20)+s*2,c).slice(),b=new G,x=b.clone(),S=b.clone(),C=b.clone(),w=0;for(let e=0;e<c;e+=3)b.fromArray(p,y[e]*3),x.fromArray(p,y[e+1]*3),S.fromArray(p,y[e+2]*3),w+=x.sub(b).cross(S.sub(b)).dot(C.fromArray(m,y[e]*3));return w<0&&y.reverse(),d.setIndex(new yp(y,1)),d.setAttribute(`position`,new yp(p,3)),d.setAttribute(`normal`,new yp(m,3)),d.setAttribute(`uv`,new yp(g,2)),u&&(d.setAttribute(`skinIndex`,new yp(_,4)),d.setAttribute(`skinWeight`,new yp(v,4))),d}}}function ox({bones:e,joints:t}){let n=[15,19].map(n=>({chain:[0,n,n+1,n+2].map(n=>e.indexOf(t[n])),goal:new G,rotation:new cu})),r=new G,i=new G,a=new G,o=new G,s=new G,c=new cu,l=new cu,u=new cu;function d(e,{chain:[t,n,o,s]}){let c=e[t],d=e[n],f=e[o],p=e[s];r.copy(d.position).applyQuaternion(c.quaternion).add(c.position),l.multiplyQuaternions(c.quaternion,d.quaternion),i.copy(f.position).applyQuaternion(l),u.multiplyQuaternions(l,f.quaternion),a.copy(p.position).applyQuaternion(u)}return{capture:function(e){for(let t of n)d(e,t),t.goal.copy(r).add(i).add(a),t.rotation.multiplyQuaternions(u,e[t.chain[3]].quaternion)},restore:function(e){for(let t of n){d(e,t);let[n,f,p,m]=t.chain;o.subVectors(t.goal,r);let h=o.length(),g=i.lengthSq(),_=a.lengthSq(),v=(g+h*h-_)/(2*h);o.normalize(),s.copy(i).addScaledVector(o,-i.dot(o)).normalize(),s.multiplyScalar(Math.sqrt(Math.max(0,g-v*v))).addScaledVector(o,v),r.add(s),l.premultiply(c.setFromUnitVectors(i.normalize(),s.normalize())),u.premultiply(c.setFromUnitVectors(a.normalize(),o.subVectors(t.goal,r).normalize())),e[f].quaternion.copy(e[n].quaternion).invert().multiply(l),e[p].quaternion.copy(l).invert().multiply(u),e[m].quaternion.copy(u).invert().multiply(t.rotation)}}}}var{euclideanModulo:sx,smootherstep:cx,radToDeg:lx}=U,ux=e=>e.map(()=>({position:new G,quaternion:new cu,scale:new G}));function dx(e){return sx(270-lx(e),360)}var fx=G,px=cu,mx=e=>new fx().setFromMatrixPosition(e.matrixWorld),hx=e=>e.getWorldQuaternion(new px),gx=(e,t)=>{e.quaternion.copy(hx(e.parent)).invert().multiply(t),e.updateWorldMatrix(!1,!0)},_x=new fx(0,0,1),vx={transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0,blending:5,blendSrc:204,blendDst:201,blendSrcAlpha:201,blendDstAlpha:205};function yx(e,t=0,n=-1/0){let{position:r}=e.attributes,i=new Map;for(let e=0;e<r.count;e++){let a=new G().fromBufferAttribute(r,e);Math.abs(a.x-t)<1e-5&&a.z>n&&i.set(a.z,a)}return[...i.values()].sort((e,t)=>e.z-t.z)}async function bx(e,t,n){if(!e)return;let r=new Map;return await Promise.all(Object.entries(e.maps).map(async([e,i])=>{let[a,o,s,c,l]=i,u=await t.loadAsync(n+`core/`+e+`.png`);if(u.image.width!==c*a||u.image.height!==l*o)throw Error(`特效贴图尺寸不符`);u.name=e,u.flipY=!1,u.colorSpace=ll,s>1&&(u.minFilter=bo,u.generateMipmaps=!1),u.userData.grid=new G(a,o,s),r.set(e,u)})),{layers:e.layers,map:e=>e?.texture?r.get(function(e){let t=e.texture;return String(t.file).padStart(3,`0`)+`-`+(t.single?t.index:`anim`)}(e)):null}}var xx=`
  vec4 sampleFrame(sampler2D sheet,vec3 grid,float localFrame,vec2 coord){
    float f=clamp(floor(localFrame),0.,grid.z-1.);
    vec2 cell=vec2(mod(f,grid.x),floor(f/grid.x));
    vec2 pad=grid.xy*.5/vec2(textureSize(sheet,0));
    return texture2D(sheet,(cell+clamp(coord,pad,1.-pad))/grid.xy);
  }
`;function Sx(e,t){let n=t-e.delay;return n<-1e-8||!e.count||!e.showAtOnce?0:e.decay**+Math.max(0,n-e.showAtOnce+1)}function Cx(e,t){let[,,n,r]=e.work;if(!n||!t[r])return;let i=e.work[1];if(!i||i>64)return;let a=new G,o=a.clone(),s=a.clone(),c=o.clone(),l=Array.from({length:i},()=>[a.clone(),o.clone()]);return{frames:i,pose:function(n,u,d,f){if(a.fromArray(e.offset).applyMatrix4(t[e.bone].matrixWorld).applyMatrix4(n),o.setFromMatrixPosition(t[r].matrixWorld).applyMatrix4(n),d===null||u-d>=i)for(let e of l)e[0].copy(a),e[1].copy(o);else for(let e=Math.ceil(d);e<u;e++){let t=l.pop(),n=(e-d)/(u-d);t[0].lerpVectors(s,a,n),t[1].lerpVectors(c,o,n),l.unshift(t)}s.copy(a),c.copy(o),a.toArray(f,0),o.toArray(f,3);for(let e=0;e<i;e++)l[e][0].toArray(f,6+e*6),l[e][1].toArray(f,9+e*6)}}}var wx=`./local-player/`,Tx=[10,11,12,13,14,17],Ex=new ud,e5={head_neck_lower:4,spine_upper:3};for(let[e,t]of[[`right`,0],[`left`,4]]){for(let[n,r]of Object.entries({shoulder_2:7,elbow:8,wrist:9}))e5[`arm_`+e+`_`+n]=r+t;for(let[n,r]of Object.entries({thigh:15,knee:16}))e5[`leg_`+e+`_`+n]=r+t}var t5=async e=>{let t=performance.now(),n=await fetch(wx+e);if(!n.ok)throw Error(e+` HTTP `+n.status);let r=new Uint8Array(await n.arrayBuffer());return console.info(`[player]`,e,r.length,`bytes`,Math.round(performance.now()-t),`ms`),r};async function n5(){let e=await nx();function t(t){let n=e.get(t);if(!n)throw Error(`角色资源包缺少 `+t);return n}let n=new h1,r={async loadAsync(r,i=!1){if(i&&!e.has(r))return n.loadAsync(wx+r);let a=t(r),o=URL.createObjectURL(new Blob([a],{type:`image/png`}));try{return await n.loadAsync(o)}finally{URL.revokeObjectURL(o)}}},i=JSON.parse(new TextDecoder().decode(t(`index.json`))),a=new Map;{for(let[e,t]of Object.entries(i.rigidMaterials??{})){let[n,r,i,a,o,s]=t;t.length===6&&t.every(Number.isFinite)&&(_b[e]=Object.freeze({friction:n,restitution:r,linearDamping:i,angularDamping:a,maxLinearVelocity:o,maxAngularVelocity:s}))}let e=i.coreEffects?.calls;if(e){vb=new Map;for(let t of new Set([...Object.keys(e[0]),...Object.keys(e[256])])){let n=t.split(`/`)[0],r=e=>e[t]??e[n]??e[`*`],[i]=r(e[0]),[a,o]=r(e[256]);vb.set(t,o?{hit:i,section:a,radius:o}:{hit:i,section:a})}}}let o=t(`game-motions.bin`);if(o.length!==i.gameMotions.size)throw Error(`game-motions.bin 长度异常`);let s=await bx(i.coreEffects,r,``);async function c(n,o){let s=performance.now(),c=function(e,t,n){let{hair:r,sheath:i,visor:a,face:o}=e.characters[t];return[t,r,n,i,a,o]}(i,n,o),l=n!==`pl1010`||o!==`pl1012`,u=await Promise.all(c.map(n=>function(n,r){if(!a.has(n)){let i=n+`.wmb`,o=r&&!e.has(i)?t5(i):Promise.resolve(t(i));a.set(n,o.then(ax).catch(e=>{throw a.delete(n),e}))}return a.get(n)}(n,l))),d=function(e,t,n){let r=new Set(e.maps),i=new Set(e.alpha),a=new Map;for(let e of t)for(let t of e.materials){for(let e of[t[0],t[2],t[8]])r.has(e)&&a.set(e,e+`.png`);i.has(t[0])&&a.set(`a`+t[0],t[0]+`-a.png`)}return n===`pl1013`&&e.sheathSlot&&a.set(`sheath`,e.sheathSlot.image),a}(i,u,c[3]),f={};return await Promise.all([...d].map(async([e,t])=>{let n=await r.loadAsync(t,l).catch(e=>{throw Error(t+` 加载失败`,{cause:e})});n.flipY=!1,e!==`sheath`&&(n.wrapS=n.wrapT=mo),n.anisotropy=4,f[e]=n})),console.info(`[player]`,n,d.size,`maps ready`,Math.round(performance.now()-s),`ms`),{models:u,maps:f,ids:c}}return{characters:Object.keys(i.characters),weapons:i.weapons,load:async function(e,t=`pl1010`,n=`pl1012`){let{models:r,maps:a,ids:l}=await c(t,n),u=r5(e,i,r,o,a,l,s,i.gameMotions.offsets);return u.disposeMaps=()=>{for(let e of Object.values(a))e.dispose()},u},core:s}}function r5(e,t,n,r,i={},a=Tx.map(e=>`pl10`+e),o,s){for(let e of n)for(let t of e.materials)i[t[0]]&&(i[t[0]].colorSpace=ll);let[c,l,u,d,f,p]=n.map((e,t)=>function(e,t,n,r){let i=new rf;i.name=r;let a={},o=t.bones.map(e=>{let t=new tg;return t.name=r+`_`+e.id,t.position.fromArray(e.local),a[e.id]=t,t});for(let[e,n]of t.bones.entries())(o[n.parent]||i).add(o[e]);i.updateMatrixWorld(!0);let s=new ag(o),c=t.materials.map((i,a)=>{let o=t.shaders[a].startsWith(`har`),s=e===17,c=e===12,l=r===`pl1070`||r===`pl1061`&&!o,u=new p_({map:n[i[0]]||null,normalMap:n[i[2]]||null,normalScale:new W(.81,-.81),roughness:o?.56:s?.43:c?.24:l?.62:.325,metalness:o?.08:s?.14:c?.63:l?.1:.48,side:o?2:0});o?(u.alphaMap=n[i[8]]||null,u.alphaTest=.055,u.color.setScalar(3.7),u.emissive.setHex(2567993)):c?(u.color.setScalar(r===`pl3005`?1.85:2.9),u.emissiveMap=u.map,u.emissive.setHex(r===`pl3005`?0x999999:3233137)):u.color.setScalar(s?1.32:1.56);let d=n[`a`+i[0]];return d&&!o&&!s&&(u.roughnessMap=d,u.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <roughnessmap_fragment>`,`float roughnessFactor=roughness+.16-.24*texture2D(roughnessMap,vRoughnessMapUv).r;`)}),u}),l=new Map;for(let[n,i]of t.batches.entries()){if(i.layer===3||r===`pl1090`&&[`armor_no`,`blood_R`,`blood_W`].includes(i.mesh)||r===`pl1060`&&i.mesh===`hide_armor`||r===`pl3005`&&i.mesh===`item_mesh_IM`)continue;let a=e===11?i.material:n;l.has(a)||l.set(a,{batch:i,j:n,geometries:[]}),l.get(a).geometries.push(t.geometry(i))}for(let{batch:e,j:t,geometries:n}of l.values()){let a=n.length===1?n[0]:rx(n),o=c[e.material],l=e.palette?new eg(a,o):new gh(a,o);l.name=r+`-batch-`+t,l.userData.meshName=e.mesh,l.isSkinnedMesh&&(l.normalizeSkinWeights(),l.bind(s,new Y)),l.frustumCulled=!1,i.add(l)}let u=o.map(e=>e.position.clone()),d=new Map(t.bones.map(e=>[e.id,new Float32Array([...e.local,0,0,0,1,1,1])]));return{group:i,joints:a,bones:o,rest:u,sample:function(e,n,r=o){let i=U.clamp(n,0,e.frames-1);for(let e=0;e<o.length;e++){let n=d.get(t.bones[e].id);u[e].toArray(n),n[3]=n[4]=n[5]=0,n[6]=n[7]=n[8]=1}for(let t of e.tracks){let e=d.get(t.bone);e&&(e[t.axis]=t.value(i))}for(let e=0;e<o.length;e++){let n=r[e],i=d.get(t.bones[e].id);n.position.fromArray(i),n.quaternion.setFromEuler(Ex.set(i[3],i[4],i[5],`ZYX`)),n.scale.fromArray(i,6)}}}}(Tx[t],e,i,a[t])),m=t.motions.pl0010,h=new Map;function g(e,n=`pl0010`){let i=t.motions[n],a=typeof e==`string`?i.find(([t])=>t.endsWith(`_`+e)):i[e];if(!a)return null;let[,o,c]=a;if(!h.has(o)){let e=s?s[o]:o;if(e===void 0)throw Error(`Missing gameplay motion `+a[0]);let i=function(e){let t=new DataView(e.buffer,e.byteOffset,e.byteLength),n=e=>t.getUint16(e,!0),r=e=>t.getUint32(e,!0),i=e=>t.getFloat32(e,!0),a=e=>{let t=n(e);return t&32767?(t&32768?-1:1)*(1+(t&511)/512)*2**((t>>9&63)-47):0},o=n(10),s=r(16),c=r(12),l=[];for(let o=0;o<s;o++){let s=c+o*12,u=t.getInt16(s,!0),d=e[s+2],f=e[s+3],p=n(s+4);if(d>8)continue;let m=s+r(s+8),h;if(f===0){let e=i(s+8);h=()=>e}else if(f<=3){let t=new Float32Array(p),r=f===2?i(m):f===3?a(m):0,o=f===2?i(m+4):f===3?a(m+2):1;for(let a=0;a<p;a++)t[a]=r+o*(f===2?n(m+8+a*2):f===3?e[m+4+a]:i(m+4*a));h=e=>{e=Math.min(p-1,e);let n=e|0;return t[n]+(t[Math.min(n+1,p-1)]-t[n])*(e-n)}}else{let r=f===5?i:a,o=Array.from({length:6},(e,t)=>r(m+t*(f===5?4:2))),s=new Float32Array(4*p),c=m+(f===5?24:f===4?0:12);for(let r=0;r<s.length;r+=4){s[r]=f===8?t.getUint16(c):f<6?n(c):e[c]+(f===7&&r?s[r-4]:0),c+=f===4?4:f<6||f===8?2:1;for(let t=0;t<3;t++)s[r+1+t]=f===4?i(c):o[2*t]+o[2*t+1]*(f===5?n(c):e[c]),c+=f===4?4:f===5?2:1}let l=0;h=e=>{for(;l>0&&e<s[l];)l-=4;for(;l+4<s.length&&e>=s[l+4];)l+=4;if(e<=s[l]||l+4===s.length)return s[l+1];let t=(e-s[l])/(s[l+4]-s[l]),n=1-t;return s[l+1]*n*n*(1+2*t)+s[l+5]*t*t*(3-2*t)+t*n*(s[l+3]*n-s[l+6]*t)}}l.push({bone:u,axis:d,value:h})}return{frames:o,tracks:l}}(r.subarray(e,e+c));i.name=a[0],n===`pl0010`&&(i.settings=t.animationMap[m.indexOf(a)],i.sequence=t.timing[a[0]]),h.set(o,i)}return h.get(o)}let _=function(e,t,n){if(!t?.layers?.length)return;let{group:r,joints:i}=e,a=n?.map(t.layers.find(e=>e.type===0)),o=n?.map(t.layers.find(e=>e.type===5)),s=[],c=[],l=[],u=[],d=[],f=[],p={center:new G,range:new W(0,1),color:new G},m=0;for(let e of t.layers)if(i[e.bone]){if(e.type===60){let t=new G().fromArray(e.rgba).multiplyScalar(e.rgba[3]);e.gain&&t.multiply(new G().fromArray(e.gain)),s.push({color:t,delay:e.delay})}else if(e.type===8)p.layer=e,p.range.fromArray(e.size);else if(e.type===5){let t=Cx(e,i);if(!t)continue;l.push({layer:e,trail:t,start:m});for(let e=0;e<=t.frames;e++)e&&u.push(m-2,m-1,m,m-1,m,m+1),d.push(-1,e/t.frames,1,e/t.frames),f.push(0,0,0,0),m+=2}else if(e.type===0){let[t,n]=e.size,r=n*.5,i=(e.texture?.rate??100)/100,o=e.decay<1?Math.log(1/(255*e.rgba[3]))/Math.log(e.decay):1/0,s=Math.min(o,a?a.userData.grid.z/i:1/0),l=Number.isFinite(s)&&e.step?Math.max(1,Math.ceil(s/e.step)):1;c.push({layer:e,slots:l,rate:i,start:m});for(let e=0;e<l;e++){u.push(m,m+1,m+2,m,m+2,m+3);for(let[e,n]of[[-1,-1],[1,-1],[1,1],[-1,1]])d.push(e,n),f.push(e*r*t,n*r);m+=4}}}if(!m)return;let h=new G;(s.length||p.layer)&&function(e,t,n){let r=new Set(e.children.filter(e=>e.isSkinnedMesh).map(e=>e.material));for(let e of r){if(!e.isMeshStandardMaterial)continue;let r=e.onBeforeCompile,i=e.customProgramCacheKey();e.customProgramCacheKey=()=>i+`-pl0010-100`,e.onBeforeCompile=function(e,i){r.call(this,e,i),e.uniforms.ripperTint={value:t},e.uniforms.ripperCenter={value:n.center},e.uniforms.ripperRange={value:n.range},e.uniforms.ripperLight={value:n.color},e.vertexShader=`
        uniform vec3 ripperCenter;
        uniform vec2 ripperRange;
        varying float ripperAttenuation;
      `+e.vertexShader.replace(`#include <project_vertex>`,`
        #include <project_vertex>
        ripperAttenuation=1.-smoothstep(ripperRange.x,ripperRange.y,distance(transformed,ripperCenter));
      `),e.fragmentShader=`
        uniform vec3 ripperTint,ripperLight;
        varying float ripperAttenuation;
      `+e.fragmentShader.replace(`#include <opaque_fragment>`,`
        float edgeGlow=1.-abs(dot(normal,normalize(vViewPosition)));
        outgoingLight+=(ripperTint+ripperLight*ripperAttenuation)*edgeGlow*edgeGlow;
        #include <opaque_fragment>`)},e.needsUpdate=!0}}(r,h,p);let g=new lm,_=new yp(new Float32Array(m*3),3).setUsage(hl),v=new yp(new Float32Array(m*4),4).setUsage(hl),y=new yp(new Float32Array(m),1).setUsage(hl);g.setIndex(u),g.setAttribute(`position`,_),g.setAttribute(`uv`,new Sp(d,2)),g.setAttribute(`corner`,new Sp(f,2)),g.setAttribute(`ink`,v),g.setAttribute(`localFrame`,y);for(let e of l)e.out=_.array.subarray(3*e.start,3*(e.start+2*(e.trail.frames+1)));let b=new gh(g,new d_({...vx,defines:a&&o?{RIPPER_TEXTURES:1}:{},uniforms:{aura:{value:a},grid:{value:a?.userData.grid},ribbon:{value:o}},vertexShader:`
      attribute vec2 corner;
      attribute vec4 ink;
      attribute float localFrame;
      varying float frame;
      varying vec4 color;
      varying vec3 st;
      void main(){
        if(ink.a<.0039){
          gl_Position=vec4(2.,2.,2.,1.);
          return;
        }
        frame=localFrame;
        vec4 p=modelViewMatrix*vec4(position,1.);
        p.xy+=corner*length(modelViewMatrix[0].xyz);
        gl_Position=projectionMatrix*p;
        color=ink;
        st=vec3(uv,step(.00001,dot(corner,corner)));
      }`,fragmentShader:`
      varying vec4 color;
      varying vec3 st;
      varying float frame;
      #ifdef RIPPER_TEXTURES
      uniform sampler2D aura,ribbon;
      uniform vec3 grid;
      ${xx}
      #endif
      void main(){
        #ifdef RIPPER_TEXTURES
        vec4 sampleColor=st.z>.5
          ?sampleFrame(aura,grid,frame,vec2(.5)+st.xy*vec2(.5,-.5))
          :texture2D(ribbon,vec2(.5+.5*st.x,st.y));
        gl_FragColor=sampleColor*color;
        #else
        float d=clamp(1.-dot(st.xy,st.xy),0.,1.);
        float tail=(1.-st.x*st.x)*(1.-st.y);
        float opacity=mix(tail,d*d,st.z);
        gl_FragColor=vec4(color.rgb,opacity*color.a);
        #endif
        #include <colorspace_fragment>
      }`}));b.name=`pl0010-100`,b.renderOrder=4,b.frustumCulled=!1,b.visible=!1,r.add(b);let x=new Y,S=new G,C=null;function w(){C=null,b.visible=!1,h.setScalar(0),p.color.setScalar(0)}return{sample:function(e,t){if(!t){C!==null&&w();return}let n=C===null?0:C+60*e;b.visible=!0,x.copy(r.matrixWorld).invert(),h.setScalar(0);for(let e of s)n>=e.delay&&h.add(e.color);if(p.layer&&n>=p.layer.delay){let{offset:e,bone:t,rgba:n}=p.layer;p.center.fromArray(e).applyMatrix4(i[t].matrixWorld).applyMatrix4(x);let r=Math.max(n[0],n[1],n[2])*n[3];p.color.fromArray(n).multiplyScalar(n[3]/(1+r))}for(let{layer:e,start:t,slots:r,rate:a}of c){S.fromArray(e.offset).applyMatrix4(i[e.bone].matrixWorld).applyMatrix4(x);let[o,s,c,l]=e.rgba,u=n-e.delay,d=e.step||1/0;for(let n=0;n<r;n++){let r=u%d+n*(e.step||0),i=r<0||r>u+1e-6?0:l*e.decay**r,f=S.y+.5*(e.gravity||0)*r*r;for(let e=t+4*n;e<t+4*n+4;e++)_.setXYZ(e,S.x,f,S.z),v.setXYZW(e,o,s,c,i),y.setX(e,r*a)}}for(let{layer:e,trail:t,start:r,out:i}of l){t.pose(x,n,C,i);let[a,o,s,c]=e.rgba;for(let t=r;t<r+i.length/3;t++)v.setXYZW(t,a,o,s,n>=e.delay?c:0)}_.needsUpdate=v.needsUpdate=y.needsUpdate=!0,C=n},reset:w}}(c,t.ripperEffects,o),v=c.group,y=c.joints,b=function(e){let t=t=>{let n=e[t],r=e[t+1],i=e[t+2];return{a:n,b:r,w:i,upper:r.position.length(),lower:i.position.length()}},n=t(7),r=t(11);function i({a:e,b:t,w:n,upper:r,lower:i},a,o,s){let c=mx(e),l=mx(t).sub(c),u=a.clone().sub(c),d=Math.max(1e-5,u.length()),f=r*s,p=i*s;u.normalize();let m=(d*d+f*f-p*p)/(2*d),h=l.clone().addScaledVector(u,-u.dot(l)).normalize(),g=u.multiplyScalar(m).addScaledVector(h,Math.sqrt(Math.max(0,f*f-m*m))),_=new px().setFromUnitVectors(l.normalize(),g.normalize());gx(e,_.multiply(hx(e)));let v=mx(t);_.setFromUnitVectors(mx(n).sub(v).normalize(),a.clone().sub(v).normalize()),gx(t,_.multiply(hx(t))),gx(n,o)}return{solve:function(t){let a=new fx(-.014,0,-.118);if(t<.001)return a;let o=e[1792],s=o.getWorldScale(new fx).x,c=hx(o),l=c.clone().invert().multiply(hx(e[1793])),u=U.clamp(2*Math.atan2(l.z*Math.sign(l.w),Math.abs(l.w)),-1.3,1.3),d=c.clone().multiply(new px().setFromAxisAngle(_x,u)),f=d.clone().multiply(e[1793].quaternion.clone().invert()),p=new fx(a.x,.012,a.z-.062).applyQuaternion(c).add(new fx(-.014,0,0).applyQuaternion(d)).sub(e[1793].position.clone().applyQuaternion(f)),m=mx(n.w),h=mx(r.w),g=mx(o).addScaledVector(p,s).sub(m),_=mx(n.a),v=mx(r.a).sub(g),y=m.clone(),b=e=>(e.upper+e.lower-.001)*s;for(let e=0;e<6;e++)y.sub(v).clampLength(.1*s,b(r)).add(v),y.sub(_).clampLength(.1*s,b(n)).add(_);let x=m.clone().lerp(y,t),S=h.lerp(y.add(g),t);return i(n,x,hx(n.w),s),i(r,S,hx(r.w).slerp(f,t),s),a}}}(y),x=a[0]===`pl1070`?[l,p]:[l,p,f];for(let e of x)v.add(e.group);function S(e,t,n=t){let r=e.joints[t];r&&(y[n].add(r),r.position.set(0,0,0))}for(let e of[3,4,5,6,10,1280])S(p,e);S(l,0,4),S(l,1,5),S(l,3),S(l,1280),x.includes(f)&&S(f,0,5),y[1808].add(d.group),d.sample(g(`0000`,a[3]),0),d.bones[0].position.set(0,0,0);let C=function(e,t,n,r,i){let a=e.group.getObjectByName(`pl1013-batch-0`),o=Object.keys(t??{}).sort();if(!a||!o.length||!n)return;let s=a.material;s.emissiveMap=r??null;let c=new J,l=i?.map(t[o[0]][0]),u=new d_({...vx,side:0,uniforms:{ink:{value:c},art:{value:l??null},textured:{value:!!l}},vertexShader:`
      varying vec2 st;
      void main(){
        st=uv*2.-1.;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec2 st;
      uniform vec4 ink;
      uniform sampler2D art;
      uniform bool textured;
      void main(){
        vec2 d=abs(st);
        float haze=exp(-d.x*d.x*5.-d.y*d.y*3.5);
        float cutoff=(1.-smoothstep(.75,1.,max(d.x,d.y)));
        vec4 texel=textured?texture2D(art,st*.5+.5):vec4(1.,1.,1.,.32*haze*cutoff);
        gl_FragColor=vec4(texel.rgb*ink.rgb,min(1.,ink.a*texel.a));
        #include <colorspace_fragment>
      }`}),d=t[o[0]],f=d.reduce((e,t)=>e+t.offset[0],0)/d.length,p=d.map((t,r)=>{let i=new t_(t.size[1],t.size[0]),a=new gh(i,u);a.name=`pl1013-light-`+r,a.position.fromArray(t.offset);let o=Math.sign(t.offset[0]-f);return a.rotation.y=U.degToRad(t.angle)*o,i.translate(0,0,o*n.surfaceOffset[r]+2e-4),a.renderOrder=6,e.joints[t.bone].add(a),a}),m,h;function g(e,n=h??o[0]){if(m!==e||n!==h){h=o.includes(n)?n:o[0],m=e;for(let e of p)e.visible=m;c.fromArray(t[h][0].rgba),s.emissive.setRGB(c.x,c.y,c.z),s.emissiveIntensity=m&&r?1/Math.max(1,c.x,c.y,c.z):0}}return g(!0),{ids:o,sample:g}}(d,t.sheathEffects,t.sheathSlot,i.sheath,o),w=Object.fromEntries(Object.entries(e5).map(([e,t])=>[e,{bone:y[t]}]));e.highFrequency(u.group,t.bladeEffects,u.joints[1].position,a[2],o);let T=function(e,t,n){if(!t||!e)return;let r=new t_(1,1),i=Object.values(t).flat(),a=t=>function(e,t,n,r){let i=r?.userData.grid,a={size:{value:0},color:{value:new J},glint:{value:e===3},atlas:{value:r},grid:{value:i},frame:{value:0},aspect:{value:r?r.image.width*i.y/(r.image.height*i.x):1}},o=new gh(n,new d_({...vx,uniforms:a,defines:r?{CUE_TEXTURE:1}:{},vertexShader:`
      varying vec2 v;
      uniform float size,aspect;
      void main(){
        v=uv*2.-1.;
        vec4 p=modelViewMatrix[3];
        float scale=length(modelViewMatrix[0].xyz);
        p.xy+=v*vec2(aspect,1.)*size*scale;
        // The socket sits inside the closed hand. Use the front of the
        // luminous volume, still respecting occlusion by the forearm.
        p.z+=min(.067,size*.25)*scale;
        gl_Position=projectionMatrix*p;
      }`,fragmentShader:`
      #ifdef CUE_TEXTURE
      ${xx}
      uniform sampler2D atlas;
      uniform vec3 grid;
      uniform float frame;
      #endif
      uniform vec4 color;
      uniform bool glint;
      varying vec2 v;
      void main(){
        #ifdef CUE_TEXTURE
        gl_FragColor=sampleFrame(atlas,grid,frame,vec2(.5)+v*vec2(.5,-.5))*color;
        #else
        float r=length(v);
        float light;
        if(glint){
          vec2 d=abs(v);
          light=.35*exp(-r*15.)+.37*exp(-d.y*86.-d.x*4.)+.11*exp(-d.x*65.-d.y*6.);
        }else{
          light=.69*exp(-r*6.)+.21*exp(-r*r*6.);
        }
        float a=light*color.a*(1.-smoothstep(.8,1.,r));
        gl_FragColor=vec4(color.rgb,min(1.,a));
        #endif
        #include <colorspace_fragment>
      }`}));return o.name=e===3?`weapon-flash`:`weapon-aura`,o.renderOrder=7,o.frustumCulled=!1,o.visible=!1,t.add(o),o}(t,e,r,n?.map(i.find(e=>e.type===t&&e.bone===1792))),o=a(0),s=a(3);return{sample:function(e){if(o.visible=s.visible=!1,e?.track)for(let n of e.track){let r=t[n.id];if(!r)continue;let i=e.frame-n.start*60;for(let e of r){if(e.bone!==1792||e.type!==0&&e.type!==3)continue;let t=Sx(e,i);if(t<.004)continue;let r=e.type===3?s:o;r.visible=!0,r.position.fromArray(e.offset);let{size:a,color:c,frame:l}=r.material.uniforms;l.value=(i-e.delay)*(e.texture?.rate??100)/100,a.value=n.scale*e.scale*(e.type===3?18:1),c.value.fromArray(e.rgba),c.value.w*=t}}},aura:o,flash:s}}(y[1792],t.bladeEffects,o),E=e.tip.clone().add(new G(-.014,0,-.118)),D=function(e,t,n){let{bones:r,sample:i}=e,a=[9,13].map(t=>{let n=[];for(let i=e.joints[t];i.isBone;i=i.parent)n.unshift(r.indexOf(i));return n}),o=new cu,s=new cu,c=new cu;function l(e,t,n,r){e.identity();for(let i=0;i<r;i++)e.multiply(t[n[i]].quaternion);return e}function u(e,t,n=t,r=0){if(function(e,t,n,r){for(let i=0;i<e.length;i++){let a=e[i],o=t[i],s=n[i];a.position.lerpVectors(o.position,s.position,r),a.quaternion.slerpQuaternions(o.quaternion,s.quaternion,r),a.scale.lerpVectors(o.scale,s.scale,r)}}(e,t,n,r),!(r<=0||r>=1))for(let i of a){let a=i.length-1;l(o,t,i,i.length),l(s,n,i,i.length),l(c,e,i,a),e[i[a]].quaternion.copy(c).invert().multiply(o.slerp(s,r))}}let d=t(`0200`),f=t(`8009`),p=t(`8030`),m=t(`8031`),h=ux(r),g=ux(r);i(m,0,h);let _=ox(e),v=new cu,y=function(e,t,n){let r=[`8103`,`8106`,`8101`,`8105`,`8102`,`8107`,`8100`,`8104`].map((r,i)=>{let a=t(r),{SpeedTrack:o,FlagsTrack:s}=a.sequence,{elapsed:c,frameAt:l}=function(e){let t=[],n=0;for(let[r,i,a]of e){if(a<=0||i<=r)continue;let e=r+n;n+=(i-r)*(1/a-1),t.push({start:r,end:i,rate:a,wall:e,duration:(i-r)/a})}return{elapsed:e=>{let n=e/60,r=n;for(let{start:e,end:i,rate:a}of t)r+=U.clamp(n-e,0,i-e)*(1/a-1);return r},frameAt:e=>{let n=e;for(let{wall:r,duration:i,rate:a}of t)n+=U.clamp(e-r,0,i)*(a-1);return n*60}}}(o),[u,d]=o[0],f=function(e,t,n,r,i,a){let o=new G,s=new G,c=new G(-Math.cos(i),Math.sin(i),0),l=e.group;for(let i=0;i<16;i++){let i=(n+r)/2;e.sample(t,i),l.updateMatrixWorld(!0),o.copy(a).applyMatrix4(e.joints[1792].matrixWorld),s.setFromMatrixPosition(e.joints[3].matrixWorld),o.sub(s).dot(c)<0?n=i:r=i}return(n+r)/2}(e,a,u*60,d*60,i*Math.PI/4,n),p=Math.max(a.settings.cancelStartFrame,(e=>Math.round(s.find(t=>t[2]===e)[0]*60))(2));return{motion:a,frameAt:l,contact:c(f),duration:c(p),end:c(a.frames-1),windup:u}});return e.sample(t(`0200`),0),e=>{let t=Math.atan2(e.a.y-e.b.y,e.b.x-e.a.x),n=U.euclideanModulo(t*4/Math.PI,8),i=Math.floor(n),a=n-i,o=r[i],s=r[(i+1)%8],c=e=>U.lerp(o[e],s[e],a),l=c(`contact`),u=c(`duration`),d=c(`end`);return{left:o,right:s,t:a,tick:function(e,t){let n=t<=l?t*e.contact/l:t>=u?e.duration+(e.end-e.duration)*Math.min(1,(t-u)/(d-u)):e.contact+(t-l)*(e.duration-e.contact)/(u-l);return e.frameAt(n)},contact:l,duration:u,end:d,windup:c(`windup`),radians:t}}}(e,t,n),b=ux(r),x=ux(r),S=ux(r),C=ux(r),w=ux(r),T=ux(r),E=null,D=0,O=0,k=0,A=null,j=0,M=0,N=null,ee=0,te=0;function P(e,t,n=C){let{left:r,right:a,t:o,tick:s}=e;if(n!==w){let e=o<.5?r:a;F(e.motion,s(e,t))}i(r.motion,s(r,t),x),i(a.motion,s(a,t),S),u(n,x,S,o)}function ne(e){if(!(!N||ee>=N.end)){ee+=e,P(N,ee,w);for(let e=0;e<r.length;e++){let t=b[e],n=T[e],r=w[e];t.position.add(re.subVectors(r.position,n.position)),t.quaternion.multiply(v.copy(n.quaternion).invert().multiply(r.quaternion))}u(T,w)}}let re=new G;function ie(e,t,n,r,i){let a=cx(n-i,0,r),o=cx(n,0,r);u(e,b,t,o>=1?1:(o-a)/(1-a))}let ae={frame:0,track:null,grip:0,sound:null},oe={name:``,frame:0,restart:!1};function F(e,t){oe.name=e.name,oe.frame=t,ae.sound=oe}function se(e,t){F(e,t),ae.frame=t,ae.track=e.sequence?.EffectTrack,i(e,t,C)}return{update:function(e,n,a,o,s,c,l,x,S){ae.track=ae.sound=null;let w=x!==null,re=A&&!w&&!c&&(!a||(a.aimRevision??0)===M),F=c&&w?`preview`:c?`idle`:l?`attack`:re&&j<A.end?`recover`:re&&a?`ready`:a?`aim`:`idle`,ce=a?dx(Math.atan2(a.screen.y,a.screen.x)):0,le=F!==E||s;oe.restart=!!le&&F!==`recover`;let ue=E===null;if(le&&(D=+!!ue,te=ae.grip,A&&j<A.end&&(F===`attack`||F===`aim`)?(N=A,ee=j,u(T,b)):N=null,F===`attack`?(A=S?.plan??(!w&&a?.line?y(a.line):null),M=S?.aimRevision??a.aimRevision??0):F!==`recover`&&F!==`ready`&&(A=null),F===`aim`&&(O=N?dx(N.radians+Math.PI):ce,k=0),E=F),D+=e,ae.grip=0,E===`attack`){if(w){let n=t(x);se(n,(o+1)*.5*(n.frames-1)),ie(r,C,D,(n.settings.interpolate||1)/60,e)}else j=S?.plan?S.elapsed??S.age:o<0?(1+o)*A.contact:A.contact+o*(A.duration-A.contact),ae.grip=te*(1-cx(j,0,A.windup)),j<A.windup&&ne(e),P(A,j),ue?u(r,C):ie(r,C,j,A.windup,e)}else if(E===`recover`)j+=e,P(A,j,r);else if(E===`ready`)j+=e,se(f,(j-A.end)*60%(f.frames-1)),ie(r,C,D,f.settings.interpolate/60,e);else if(E===`aim`){let a=N?.windup??p.settings.interpolate/60;D<a&&ne(e),function(e,t){let n=sx(O-e+180,360)-180,r=60/p.settings.interpolate,i=Math.exp(-r*t),a=k+r*n;O=sx(e+(n+a*t)*i,360),k=(k-r*a*t)*i}(ce,e),i(w?t(x):p,w?0:O,C),w||function(e,t){_.capture(e),i(m,t*60%(m.frames-1),g);for(let t=0;t<r.length;t++){let n=h[t],r=g[t];e[t].position.add(r.position.sub(n.position)),e[t].quaternion.multiply(v.copy(n.quaternion).invert().multiply(r.quaternion))}_.restore(e)}(C,n),ie(r,C,D,a,e),w||(ae.grip=U.lerp(te,1,cx(D,0,a)))}else{let i=E===`preview`?t(x):d;se(i,n*60%Math.max(1,i.frames-1)),ie(r,C,D,d.settings.interpolate/60,e),w||(ae.grip=te*(1-cx(D,0,d.settings.interpolate/60)))}return u(b,r),ae},plan:y,get recovering(){return!!A&&j<A.end},reset(){E=null,k=j=ae.grip=0,N=A=null}}}(c,g,E),O=new Map,k=y[0].position.clone(),A=null,j=0,M=new G,N=new G,ee=new Y;return{group:v,update:function(t,n,r,i,a,o,s,c,l,u=!0,d=!1){j+=t;let f=D.update(t,j,r,i,o,s,c,A,l);T?.sample(u?f:null),C?.sample(u),v.updateMatrixWorld(!0);let p=y[1792],m=e.blade,h=b.solve(f.grip);return f.grip>0&&v.updateMatrixWorld(!0),_?.sample(t,d),ee.copy(v.parent.matrixWorld).invert().multiply(p.matrixWorld),ee.decompose(m.position,m.quaternion,m.scale),m.position.add(h.applyQuaternion(m.quaternion)),m.updateMatrixWorld(),e.effect?M.copy(e.effect.edge[0]).applyMatrix4(m.matrixWorld):M.set(0,0,.2).applyMatrix4(m.matrixWorld),N.copy(e.tip).applyMatrix4(m.matrixWorld),f.sound},base:M,tip:N,bones:w,records:m,sheath:C,ripper:_,feet:[17,18,21,22].map(e=>y[e]),get recovering(){return D.recovering},preview(e){return A===null?(e.set(0,0,0),0):(e.subVectors(y[0].position,k),O.get(A))},weaponEvents(e){return t.timing[e]?.EffectTrack?.some(e=>t.bladeEffects?.[e.id]?.some(e=>e.bone===1792))},plan(e){return A===null?D.plan(e):null},select(e){_?.reset(),T?.sample(null),A=e,e!==null&&function(e){if(O.has(e))return O.get(e);let t=g(e),n=new Y,r=new G,i=0,a=Math.max(1,Math.ceil((t.frames-1)/96));for(let e=0;e<t.frames;e+=a){c.sample(t,e),v.updateMatrixWorld(!0),n.copy(v.matrixWorld).invert();for(let e of[5,9,13,18,22,1792])e===1792?r.copy(E):r.set(0,0,0),r.applyMatrix4(y[e].matrixWorld).applyMatrix4(n),i=Math.max(i,r.distanceTo(y[0].position))}return O.set(e,i),i}(e),j=0,D.reset()},reset(){_?.reset(),T?.sample(null),j=0,D.reset()}}}var i5=new G(0,1,0);async function a5(e){let t=await n5(),n=new rf,r=new G,a=new cu,o,s,c,l,u=!0,d=!1,f=.53;async function p(e,r){if(l===e&&s.code===r)return;let i=function(){let e=new rf,t=new G,n={value:new X},r={value:0};e.name=`katana`;let i,a=!1,o=`pl1012`;function s(t){a=!!t,i?.select(a),i?n.value.fromArray(i.uniforms.farTint.value.toArray()):a?n.value.setRGB(1,.1,0):n.value.set(`#47d9ff`);let{r,g:s,b:c}=n.value;n.value.multiplyScalar(1/Math.max(1,r,s,c)),e.userData.weapon=o+(a?`/red`:`/blue`)}return{blade:e,accent:n,tip:t,selectEdge:s,get code(){return o},get color(){return`#`+n.value.getHexString()},get red(){return a},highFrequency(n,a,c,l=`pl1012`,u){o=l,l===`pl3005`?n.position.set(0,-.006,.18-(.3407-.2502)):n.position.z=.18,t.copy(c).add(n.position),i=function(e,t,n,r){let i=e.name===`pl3005`,a=e.getObjectByName(`pl1012-batch-0`),o=i?e.children.find(e=>e.userData.meshName===`blade_mesh_BM`):e.getObjectByName(`pl1012-batch-1`),s=t?.[1];if(!o||!i&&!a||!s?.length)return null;let c=i?yx(o.geometry,1e-4,e.getObjectByName(`pl3005_2`).position.z):yx(a.geometry);if(c.length<2)return null;let l=s[0],u=s[1],d=s[2],f=o.material.roughnessMap,p={charge:n,edgeMask:{value:f},bandMap:{value:r?.map(l)??null},glowMap:{value:r?.map(u)??null},useGlow:{value:!!r?.map(u)},core:{value:new J(...l.rgba)},near:{value:new J(...d.rgba)},farTint:{value:new J(...u.rgba)},spread:{value:new W(d.fvwk[2],u.fvwk[2])},splitAt:{value:u.offset[2]}};a&&(a.material.dispose(),a.material=new d_({...vx,side:0,uniforms:p,vertexShader:`
        varying vec2 tex;
        varying vec3 eyeNormal,eyePosition;
        void main(){
          tex=uv;
          eyeNormal=normalMatrix*normal;
          vec4 p=modelViewMatrix*vec4(position,1.);
          eyePosition=p.xyz;
          gl_Position=projectionMatrix*p;
        }`,fragmentShader:`
        uniform sampler2D edgeMask;
        uniform float charge;
        uniform vec4 core,farTint;
        varying vec2 tex;
        varying vec3 eyeNormal,eyePosition;
        void main(){
          float polished=texture2D(edgeMask,tex).r;
          vec3 V=normalize(-eyePosition);
          vec3 N=normalize(eyeNormal);
          vec3 reflected=reflect(-V,N);
          float spec=pow(max(0.,dot(reflected,normalize(vec3(-.35,.5,.65)))),12.);
          float grazing=pow(1.-abs(dot(V,N)),3.);
          float bevel=smoothstep(.21,.67,polished);
          float shine=bevel*(.45+.19*charge)+(.13+.14*charge)*spec+.06*grazing;
          vec3 color=mix(farTint.rgb,core.rgb,.83);
          gl_FragColor=vec4(color,clamp(shine,0.,1.));
          #include <colorspace_fragment>
        }`}),a.renderOrder=4);let m=new gh(function(e){let t=[],n=[],r=[],i=[],a=e.length,o=e[a-1].z-e[0].z;for(let s=0;s<a;s++){let c=e[s],l=e[Math.min(a-1,s+1)].clone().sub(e[Math.max(0,s-1)]).normalize();for(let i of[-1,1])t.push(...c),n.push(...l),r.push((c.z-e[0].z)/o,i);let u=s*2;s&&i.push(u-2,u-1,u,u-1,u,u+1)}let s=new lm;return s.setAttribute(`position`,new Sp(t,3)),s.setAttribute(`direction`,new Sp(n,3)),s.setAttribute(`uv`,new Sp(r,2)),s.setIndex(i),s}(c),new d_({...vx,uniforms:p,vertexShader:`
      attribute vec3 direction;
      uniform float charge,splitAt;
      uniform vec2 spread;
      varying vec2 st;
      varying float visibleWidth;
      void main(){
        st=uv;
        vec4 p=modelViewMatrix*vec4(position,1.);
        vec3 v=mat3(modelViewMatrix)*direction;
        vec2 dir=v.xy-v.z*p.xy/p.z;
        float len=max(length(dir),.0001);
        visibleWidth=min(1.,len/length(v));
        float w=mix(spread.x,spread.y,smoothstep(0.,splitAt,position.z));
        p.xy+=vec2(-dir.y,dir.x)/len*uv.y*w*(.51+.33*charge)*length(v);
        gl_Position=projectionMatrix*p;
      }`,fragmentShader:`
      uniform float charge,splitAt;
      uniform vec4 core,near,farTint;
      uniform sampler2D glowMap;
      uniform bool useGlow;
      varying vec2 st;
      varying float visibleWidth;
      void main(){
        float t=clamp(st.x,0.,1.);
        float d=abs(st.y);
        vec4 tint=mix(near,farTint,smoothstep(0.,splitAt,t));
        float aa=max(fwidth(st.y)*.5,.012);
        float edge=1.-smoothstep(.025,.025+aa,d);
        float falloff=useGlow?texture2D(glowMap,vec2(st.y*.5+.5,.125)).a:exp(-4.5*d);
        float v=falloff*tint.a*(.88+1.62*charge);
        v+=edge*core.a*.265/(1.+aa*2.);
        v*=smoothstep(.0,.09,t)*(1.-smoothstep(.978,1.,t))*sqrt(visibleWidth);
        gl_FragColor=vec4(mix(tint.rgb,core.rgb,edge*.95),min(1.,v));
        #include <colorspace_fragment>
      }`}));return m.name=`hf-cutting-edge`,m.frustumCulled=!1,m.renderOrder=5,e.add(m),{bank:t,edge:c.map(t=>t.clone().add(e.position)),uniforms:p,select(e){let t=e&&s.length>=5?3:1,n=s[t],r=s[t+1];p.near.value.fromArray(r.rgba),p.farTint.value.fromArray(n.rgba),p.spread.value.set(r.fvwk[2],n.fvwk[2]),p.splitAt.value=n.offset[2]},enable(e){m.visible=e,a&&(a.visible=e&&!!f)}}}(n,a,r,u);let d=n.getObjectByName(`pl1012-batch-0`);d&&!i&&(d.visible=!1),e.add(n),s(l===`pl3005`)},update(e,t,n){r.value=t,i?.enable(n)},get effect(){return i}}}(),a=await t.load(i,e,r);(function(){if(!o)return;let e=new Set;n.traverse(t=>{for(let n of[t.geometry,t.material,t.skeleton])n&&e.add(n)});for(let t of e)t.dispose();o.disposeMaps(),n.clear()})(),o=a,s=i,l=e,n.add(o.group,s.blade),n.userData.feet=o.feet,c=function(e,t,n){let r=new lm,i=()=>new yp(new Float32Array(576),3).setUsage(hl),a=i(),o=i(),s=i();r.setAttribute(`position`,a),r.setAttribute(`tangentDir`,o),r.setAttribute(`field`,s);let c=[];for(let e=2;e<a.count;e+=2)c.push(e-2,e-1,e,e-1,e,e+1);r.setIndex(c);let l=new gh(r,new d_({...vx,uniforms:{accent:n.accent},vertexShader:`
      attribute vec3 tangentDir,field;
      varying vec2 st;
      void main(){
        vec4 pos=modelViewMatrix*vec4(position,1.);
        vec3 axis=mat3(modelViewMatrix)*tangentDir;
        vec2 dir=axis.xy-axis.z*pos.xy/pos.z;
        vec2 side=vec2(-dir.y,dir.x)/max(.00001,length(dir));
        pos.xy+=side*field.x*field.y*length(modelViewMatrix[0].xyz);
        gl_Position=projectionMatrix*pos;
        st=field.xz;
      }`,fragmentShader:`
      uniform vec3 accent;
      varying vec2 st;
      void main(){
        float d=abs(st.x),aa=max(.015,fwidth(st.x)*.5);
        float core=(1.-smoothstep(.02,.078+aa,d))/(1.+aa*2.);
        float haze=.64*exp(-d*4.2)*(1.-d);
        vec3 c=mix(accent,vec3(.95,1.,1.),.11+.88*core);
        gl_FragColor=vec4(c,clamp(st.y*(core*1.13+haze),0.,1.));
        #include <colorspace_fragment>
      }`}));l.name=`blade-discharge`,l.frustumCulled=!1,l.renderOrder=6;let u=new i0(0xffffff,0,4.2,2);e.add(l,u);let d=new G,f=new G,p=new G,m=Array.from({length:24},()=>new G),h=new Y,g=0,_=0;function v(e,t){let r=n.effect?.edge;if(r){let n=U.lerp(r[0].z,r.at(-1).z,t),i=1;for(;i<r.length-1&&r[i].z<n;)i++;let a=r[i-1],o=r[i];e.lerpVectors(a,o,(n-a.z)/(o.z-a.z))}else e.set(0,0,.18).lerp(n.tip,t);return e.applyMatrix4(n.blade.matrix)}function y(e,t,n,r,i,c){for(let i=0;i<=n;i++){let a=i/n,o=r*Math.sin(Math.PI*a),s=m[i].lerpVectors(e,t,a),l=c*4.37+a*10;s.x+=o*(.76*Math.sin(l)+.3*Math.cos(i*16.4+c)),s.y+=o*(.64*Math.cos(l*.72)+.39*Math.sin(i*13.2-c)),s.z+=o*(.8*Math.sin(l*.48)+.44*Math.sin(i*2.3+c))}for(let e=0;e<=n;e++){let t=m[e],r=e/n,c=Math.sin(r*Math.PI)**.45;p.subVectors(m[Math.min(n,e+1)],m[Math.max(e-1,0)]).normalize();for(let r of[-1,1])a.setXYZ(g,t.x,t.y,t.z),o.setXYZ(g,p.x,p.y,p.z),s.setXYZ(g++,r,e===0||e===n?0:.008+.011*c,i*c)}}return function(i,c,p,m,b,x){_=!b||!p?0:m?1:Math.max(0,_-i*6.4);let S=x&&(x.plan?x.age>=x.plan.windup:x.phase>-.9),C=b?(p?.34:0)+(S?.46:0)+.91*_:0;n.update(c,C,b);let w=Math.floor(c*24),T=_>.16||S;if(l.visible=b&&p&&(T||w%17<3),u.visible=b&&p,!b||!p||(u.color.copy(n.accent.value),u.intensity=.72+C*1.55,v(u.position,.39),!l.visible))return;g=0;let E=.05+.5*(.5+.5*Math.sin(w*13.97));if(y(v(d,E),v(f,E+(T?.43:.21)),14,T?.047:.024,T?1:.63,w),T){y(v(d,.67),v(f,.99),12,.052,.66,w+1),h.copy(e.matrixWorld).invert();let n=t.arm_right_wrist.bone,r=t.arm_right_elbow.bone;d.setFromMatrixPosition(n.matrixWorld).applyMatrix4(h),f.setFromMatrixPosition(r.matrixWorld).applyMatrix4(h),d.z-=.044,f.z-=.078,y(d,f,13,.036,.38+_*.36,w+3)}r.setDrawRange(0,6*(g/2-1));for(let e of[a,o,s])e.clearUpdateRanges(),e.addUpdateRange(0,g*3),e.needsUpdate=!0}}(n,o.bones,s)}let m=i(),h=t.characters.includes(m.character)?m.character:`pl1010`,g=t.weapons.includes(m.weapon)?m.weapon:`pl1012`;try{await p(h,g)}catch(e){if(h===`pl1010`&&g===`pl1012`)throw e;console.warn(`无法恢复上次装备`,e),await p(`pl1010`,`pl1012`)}return e.add(n),{root:n,place:function(e,t=0){let i=U.smoothstep(1.32-e.aspect,0,.85);return n.position.set(-2.45+.21*i,0,4.22),n.scale.setScalar(2.43),a.setFromAxisAngle(i5,t),n.rotation.set(0,2.86+t,0),r.set(.12,1.33,-.15).applyQuaternion(a).multiplyScalar(2.43).add(n.position)},update:function(e,t,r,i,a,s=!1){f=U.damp(f,r||o.recovering?0:.53,22,e),s||(n.rotation.y+=f),n.updateMatrixWorld(!0);let l=o.update(e,t,r,i?.phase??-1,i?.contact,i?.start,s,!!i,i,u,d);return c(e,t,a||s,i?.contact,u,i),l},library:t,equip:p,scale:2.43,get kit(){return s},get native(){return o},get character(){return l},plan(e){return o.plan(e)},preview(e){let t=o.preview(e);return e.multiply(n.scale).applyQuaternion(n.quaternion),t*n.scale.x},effects(e,t=!1){u=e,d=t},reset(){f=.53,o.reset()}}}var o5=`
  uniform sampler2D city;
  vec3 skyline(vec3 p,vec3 d,float blur){
    vec2 dir=normalize(d.xz+vec2(.000001));
    float offset=dot(p.xz,dir);
    float reach=sqrt(max(0.,offset*offset+6400.-dot(p.xz,p.xz)))-offset;
    vec2 hit=p.xz+dir*reach;
    vec2 uv=vec2(.585+atan(hit.x,-hit.y)*.82,.395+(p.y+7.8+reach*d.y/max(.01,length(d.xz)))*.013);
    vec3 c=texture2D(city,clamp(uv,vec2(-2.,.372),vec2(3.,.995)),blur).rgb;
    // Fade before the texture edge so high pitch cannot stretch a row of lights.
    return mix(c,vec3(.016,.043,.095),smoothstep(.88,.994,uv.y));
  }
`,s5=e=>e.name===`vergil-chair`||e.name===`tree-chair`;function c5(e){let t=new rf,n={value:e},r={value:function(){let e=262144,t=new Float32Array(e),n=new Uint8Array(4*e),r=531481,i=()=>(r=Math.imul(r,1664525)+0x3c6ef35f>>>0)/4294967296,a=e=>Math.min(255,Math.max(0,Math.round(e*255)));for(let e=4;e<=512;e*=2){let n=Float32Array.from({length:e*e},()=>i()-.5),r=e-1,a=e/512,o=(4/e)**.55;for(let i=0;i<512;i++){let s=Math.floor(i*a),c=s*e,l=(s+1&r)*e,u=i*a-s;u=u*u*(3-2*u);for(let e=0;e<512;e++){let s=Math.floor(e*a),d=s+1&r,f=e*a-s;f=f*f*(3-2*f),t[i*512+e]+=o*((1-u)*(n[c+s]*(1-f)+n[c+d]*f)+u*(n[l+s]*(1-f)+n[l+d]*f))}}}for(let r=0;r<e;r++){let o=r%512,s=r-o;n[4*r]=a(.5+5*(t[s+(o+512-1)%512]-t[s+(o+1)%512])),n[4*r+1]=a(.5+5*(t[(r+e-512)%e]-t[(r+512)%e])),n[4*r+2]=a(.5+t[r]*.68),n[4*r+3]=a(i())}let o=new ng(n,512,512);return o.wrapS=o.wrapT=mo,o.minFilter=So,o.magFilter=bo,o.anisotropy=4,o.generateMipmaps=!0,o.needsUpdate=!0,o}()};t.name=`rooftop`;let i=function(e,t){let n=new gh(new t_(64,114).translate(0,-39,0),new d_({uniforms:{city:e,relief:t},vertexShader:`
      varying vec3 world;
      void main(){
        vec4 p=modelMatrix*vec4(position,1.);
        world=p.xyz;
        gl_Position=projectionMatrix*viewMatrix*p;
      }`,fragmentShader:o5+`
      uniform sampler2D relief;
      varying vec3 world;
      float line(float d,float width,float aa){
        return (1.-smoothstep(width-aa,width+aa,abs(d)))*min(1.,width/aa);
      }
      float hash(vec2 p){
        vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));
        q+=dot(q,q.yzx+33.33);
        return fract((q.x+q.y)*q.z);
      }
      void main(){
        vec2 p=world.xz;
        vec3 view=normalize(cameraPosition-world);
        vec4 stone=texture2D(relief,p*.19);
        vec4 fine=texture2D(relief,p.yx*.64+.31);
        vec4 film=texture2D(relief,p*.086-.17);
        float wet=smoothstep(.37,.63,film.b*.57+stone.b*.33+.10*fine.b);
        float grain=mix(.8,1.2,fine.a)*mix(.8,1.24,stone.a);
        vec2 grid=p/2.1+vec2(.5,.25);
        vec2 edge=(fract(grid+.5)-.5)*2.1;
        float d=min(abs(edge.x),abs(edge.y));
        float aa=clamp(.6*fwidth(d),.001,.07);
        float slab=hash(floor(grid));
        float joint=line(d,.009,aa);
        float bevel=line(d-.018,.005,aa);
        vec2 slope=stone.rg-.5+(fine.gr-.5)*.68+(film.rg-.5)*.42;
        vec3 normal=normalize(vec3(slope.x*mix(.28,.068,wet),1.,slope.y*mix(.28,.068,wet)));
        vec3 ray=reflect(-view,normal);
        vec3 reflection=skyline(world,ray,1.8-1.7*wet);
        float fresnel=pow(1.-clamp(dot(normal,view),0.,1.),3.);
        vec3 concrete=vec3(.018,.039,.064)*(.65+.46*slab+.32*stone.b)*grain;
        vec3 color=concrete*(1.-wet*.63);
        color+=reflection*(.08+.32*fresnel+.22*wet)*(1.-.77*joint);
        vec2 ceiling=p+ray.xz*(6.8/max(.1,ray.y));
        float spec=dot(ceiling-vec2(4.,-8.),ceiling-vec2(4.,-8.));
        color+=vec3(.12,.23,.31)*exp(-spec*.034)*(.15+wet*.55);
        color+=vec3(.085,.15,.24)*bevel*(.16+.48*wet)*grain;
        color*=1.-joint*.72;
        float r=length(p),width=max(.001,fwidth(r)*.58);
        float phase=atan(p.y,p.x)*.15915494;
        float stripe=step(.17,fract(phase*12.));
        float marks=1.-smoothstep(.07,.23,abs(fract(phase*132.)-.5));
        float band=line(r-3.22,.011,width)*stripe+line(r-3.37,.006,width)
                 +line(r-3.31,.032,width)*marks*(1.-smoothstep(.025,.1,width));
        float glow=exp(-17.*abs(r-3.22))*stripe;
        color*=1.-.36*line(r-3.29,.113,width);
        color+=vec3(.027,.46,.61)*(.52*band+.13*glow)*(.7+.45*wet);
        // Spill from the lamps on the perimeter curb, broken by the water film.
        float side=abs(mod(p.x+.07*normal.x+4.,8.)-4.);
        float edgeLight=exp(-abs(p.y+18.)*1.36)*exp(-side*side*1.8);
        color+=vec3(.004,.43,.61)*edgeLight*(.24+1.8*wet)*grain;
        float fog=smoothstep(11.,38.,r);
        color=mix(color,vec3(.021,.050,.091),fog*.78);
        gl_FragColor=vec4(color,1.);
        #include <colorspace_fragment>
      }`}));return n.rotation.x=-Math.PI/2,n.name=`wet-terrace`,n.renderOrder=-5,n}(n,r),a=new gh(new t_(19,19),new r_({opacity:.47,depthWrite:!1}));a.rotation.x=-Math.PI/2,a.position.y=.002,a.receiveShadow=!0,a.renderOrder=-2,a.name=`cast-shadows`;let o=new mg(new t_(2,2).rotateX(-Math.PI/2),new d_({transparent:!0,depthWrite:!1,vertexShader:`
      varying vec2 xy;
      void main(){
        xy=position.xz;
        gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec2 xy;
      void main(){
        float r=dot(xy,xy);
        gl_FragColor=vec4(.002,.005,.012,.69*exp(-r*5.1));
      }`}),64);o.name=`foot-contact`,o.frustumCulled=!1,o.renderOrder=-1;let s=new Y,c=new G,l=function(e){return new d_({uniforms:{relief:e},transparent:!0,side:1,depthWrite:!1,vertexShader:`
      varying vec3 point;
      varying float height;
      void main(){
        vec3 p=(modelMatrix*vec4(position,1.)).xyz;
        height=p.y;
        p.y=-p.y;
        float t=(cameraPosition.y-.001)/max(.0001,cameraPosition.y-p.y);
        point=mix(cameraPosition,p,t);
        gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
      }`,fragmentShader:`
      uniform sampler2D relief;
      varying vec3 point;
      varying float height;
      void main(){
        if(height<0.||height>1.8)discard;
        vec4 grain=texture2D(relief,point.xz*vec2(.48,1.62));
        float water=texture2D(relief,point.xz*.086-.17).b;
        float a=exp(-height*2.1)*(.25+.72*water)*(.19+.84*grain.b)*(.54+.6*grain.a);
        gl_FragColor=vec4(vec3(.32,.53,.64),a);
        #include <colorspace_fragment>
      }`})}(r),u=[],d=new WeakMap;function f(e,t,n){o.count>=64||n<.018||(s.makeScale(n,1,n).setPosition(e,.003,t),o.setMatrixAt(o.count++,s))}return t.add(function(e){let t=new gh(new n_(1,32,12),new d_({side:1,depthWrite:!1,uniforms:{city:e},vertexShader:`
      varying vec3 dir;
      void main(){
        dir=position;
        vec4 clip=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
        gl_Position=clip.xyww;
      }`,fragmentShader:o5+`
      varying vec3 dir;
      void main(){
        vec3 c=skyline(cameraPosition,normalize(dir),0.);
        gl_FragColor=vec4(mix(c,vec3(dot(c,vec3(.22,.63,.15))),.09)*.5,1.);
        #include <colorspace_fragment>
      }`}));return t.name=`skyline`,t.frustumCulled=!1,t.renderOrder=-6,t}(n),i,function(){let e=new mg(new Eg(64,.22,.26),new d_({vertexShader:`
      varying vec3 p;
      void main(){
        p=position;
        gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(p,1.);
      }`,fragmentShader:`
      varying vec3 p;
      void main(){
        float panel=abs(mod(p.x+2.,4.)-2.);
        float lamp=abs(mod(p.x+4.,8.)-4.);
        float led=max(abs(p.y-.006)-.021,lamp-.64);
        float bevel=smoothstep(.085,.102,p.y);
        vec3 color=mix(vec3(.003,.010,.024),vec3(.053,.109,.154),bevel);
        color*=.22+.78*smoothstep(.012,.027,abs(panel-1.98));
        color+=vec3(.012,.72,1.2)*(exp(-max(0.,led)*29.)+.38*exp(-max(0.,led)*7.));
        gl_FragColor=vec4(color,1.);
        #include <colorspace_fragment>
      }`}),3);e.name=`terrace-rim`;let t=new Y;e.setMatrixAt(0,t.makeTranslation(0,.11,-17.9));for(let n of[-1,1])t.makeRotationY(Math.PI/2).scale(new G(114/64,1,1)),e.setMatrixAt(n<0?1:2,t.setPosition(n*31.9,.11,39));return e}(),a,o),t.update=(e,n)=>{o.count=0;let r=0;if(i.material.depthWrite=!e[0]?.material.uniforms?.facade,n)for(let e of n.userData.feet)e&&(c.setFromMatrixPosition(e.matrixWorld),f(c.x,c.z,.57*(1-U.smoothstep(c.y,.33,.82))));for(let n of e){if(!s5(n))continue;n.updateMatrix();let e=n.geometry;if(r<6&&n.name===`vergil-chair`){let i=u[r];i||(i=u[r]=new gh(e,l),i.matrixAutoUpdate=i.frustumCulled=!1,i.name=`chair-reflection`,i.renderOrder=-3,t.add(i)),i.geometry=e,i.matrix.copy(n.matrix),i.matrixWorldNeedsUpdate=!0,r++}if(o.count===64)continue;let i=!!n.userData.body,a=n.name===`tree-chair`?.48:.17;if(i&&e.boundingSphere){let t=e.boundingSphere;if(c.copy(t.center).applyMatrix4(n.matrix).y>t.radius+.075)continue}let s=d.get(e);if(s||(s=[],d.set(e,s)),i||!s.length){let t=e.attributes.position,r=0;for(let e=0;e<t.count;e++){if(c.fromBufferAttribute(t,e),i&&c.applyMatrix4(n.matrix),c.y>.075||c.y<-.15)continue;let l=0;for(;l<r&&c.distanceToSquared(s[l].point)>a*a;)l++;if(l===r){let e=s[l]??={point:new G};if(e.point.copy(c),e.count=1,++r>=64-o.count)break}else{let e=s[l];e.count++,e.point.lerp(c,1/e.count)}}s.length=r}for(let e of s)c.copy(e.point),i||c.applyMatrix4(n.matrix),f(c.x,c.z,a*1.52*(1-U.smoothstep(c.y,.025,.085)))}for(;u.length>r;)t.remove(u.pop());o.instanceMatrix.needsUpdate=!0},t}function l5(e,t,n,r,i,a=.54){let{a:o,b:s}=t,c=new G((o.x+s.x)/r-1,1-(o.y+s.y)/i,.5).unproject(e).sub(e.position).normalize(),l=c.multiplyScalar((a-e.position.z)/c.z).add(e.position),u=new G(s.x-o.x,o.y-s.y,0).normalize(),d=u.clone().applyQuaternion(e.quaternion),f=l.clone().sub(n).normalize(),p=d.clone().cross(f).normalize();return{line:t,screen:u,point:l,tangent:d,forward:f,plane:new _m().setFromNormalAndCoplanarPoint(p,l)}}var u5=class{constructor(){this.clear()}clear(){this.current=null,this.queue=[]}enqueue(e,t,n=0){return this.queue.length>=3?!1:(this.queue.push({line:{a:e,b:t},aimRevision:n}),!0)}advance(e,t){if(!this.current&&this.queue.length){let{line:e,aimRevision:n}=this.queue.shift();this.current={line:e,aimRevision:n,age:0,plan:t?.(e)}}let n=this.current;if(!n)return null;let r=n.age;n.age+=e;let{plan:i,line:a}=n,o=i?.contact??.079,s=i?.duration??.154,c=r<o&&n.age>=o,l=Math.min(n.age,s),u=c?0:i?(l-o)/(l<o?o:s-o):2*U.smoothstep(l,.012,.146)-1;return n.age>=s&&!c&&(this.current=null),{line:a,phase:u,contact:c,start:r===0,age:l,elapsed:n.age,plan:i,aimRevision:n.aimRevision}}},d5=new G(0,1,0),f5=new G,p5=new cu,m5=new G;function h5(e,t,n){if(f5.set(1,0,0).applyQuaternion(e.quaternion),n>0){m5.subVectors(e.position,t);let r=m5.z*f5.x-m5.x*f5.z,i=Math.hypot(r,m5.y),a=Math.min(1,(t.y-2*e.near)/Math.max(i,1e-6));n=Math.min(n,Math.atan2(m5.y,r)+Math.asin(Math.max(-1,a)))}p5.setFromAxisAngle(f5,n),e.position.sub(t).applyQuaternion(p5).add(t),e.quaternion.premultiply(p5)}var g5=new G(-1.11,1.45,-2.14),_5=new G(0,1.26,2.5),v5=new G(0,1.3,.5),y5=_5.clone().sub(g5),b5=Math.atan2(y5.x,y5.z),x5=Math.atan2(y5.y,Math.hypot(y5.x,y5.z)),S5=Math.sin(b5),C5=Math.cos(b5),w5=(g5.y-v5.y)*Math.cos(x5)-((g5.x-v5.x)*S5+(g5.z-v5.z)*C5)*Math.sin(x5),T5=e=>Math.asin(U.clamp(e,-1,1)),E5=new n0(28),e7=new G,t7=new G;function n7(e,t,n,r){let i=(e.x-t.x)/n,a=(e.y-t.y)/n,o=(e.z-t.z)/n,s=Math.atan2(i,o)-b5+T5((g5.z*S5-g5.x*C5)/Math.max(1e-9,Math.hypot(i,o))),c=i*Math.cos(s)-o*Math.sin(s),l=i*Math.sin(s)+o*Math.cos(s),u=(c-v5.x)*S5+(l-v5.z)*C5,d=a-v5.y,f=Math.atan2(d,u)-x5-T5(w5/Math.max(1e-9,Math.hypot(d,u)));return r.set(s,f)}function r7(e,t,n,r,i,a=1){p5.setFromAxisAngle(d5,r),E5.position.copy(g5).multiplyScalar(n).applyQuaternion(p5).add(t),t7.copy(_5).multiplyScalar(n).applyQuaternion(p5).add(t),e7.copy(v5).multiplyScalar(n).applyQuaternion(p5).add(t),E5.lookAt(t7),h5(E5,e7,i),e.position.lerp(E5.position,a),e.quaternion.slerp(E5.quaternion,a),e.fov=U.lerp(e.fov,E5.fov,a)}function i7({uniforms:e,vertexShader:t,fragmentShader:n}){return new d_({lights:!0,uniforms:{...c_.clone(Q.lights),...e},vertexShader:`
      #include <common>
      #include <shadowmap_pars_vertex>
      ${t}
      void main(){
        mat4 objectTransform=modelMatrix;
        #ifdef USE_INSTANCING
          objectTransform*=instanceMatrix;
        #endif
        vec4 worldPosition=objectTransform*vec4(position,1.);
        vec3 worldNormal=mat3(objectTransform)*normal;
        vec3 transformedNormal=mat3(viewMatrix)*worldNormal;
        surface(objectTransform,worldPosition,worldNormal);
        #include <shadowmap_vertex>
      }`,fragmentShader:`
      #include <common>
      #include <bsdfs>
      #include <lights_pars_begin>
      #include <shadowmap_pars_fragment>
      #include <shadowmask_pars_fragment>
      ${n}`})}var a7=[[`西瓜`,.309,.313,.302,5414964,0xff2944,0xff2049,0],[`甜橙`,.181,.17,.181,0xff7706,0xff9c0c,0xff8c00,0],[`红苹果`,.188,.173,.18,0xe20b16,0xffecbb,0xffb037,.14],[`柠檬`,.138,.186,.138,0xffd600,0xffee38,0xffdb14,0],[`青柠`,.135,.149,.135,8900113,0xd5ff48,0x9ff50e,0],[`黑布林`,.14,.151,.14,7479425,0xf43768,0xb035ed,.06],[`火龙果`,.181,.215,.172,0xf30e68,0xffefef,0xff2098,-.05],[`猕猴桃`,.148,.176,.145,0x9c622d,0x9edc1f,9628946,0],[`香梨`,.168,.222,.162,0xbcdc24,0xfff1c4,0xe7f83f,-.31],[`草莓`,.135,.148,.128,0xf51827,0xff4553,0xff182e,.31],[`芒果`,.177,.218,.149,0xffb011,0xffbf01,0xffaa00,.1],[`菠萝`,.269,.328,.261,0xb9791b,0xffcb3d,0xffc400,0]].map(([e,t,n,r,i,a,o,s],c)=>({id:c,name:e,radius:new G(t,n,r),skin:{color:i,finish:3,normals:new WeakMap},flesh:a,juice:o,taper:s})),o7=`
  varying vec4 paint;
  varying vec3 P,W,N,L,Tangent;
  uniform vec4 guide;
  uniform int kind;
  uniform sampler2D skinMap,surfaceMap;
  uniform float taper;
  uniform vec3 skin,flesh,radii;
  float hash(vec3 p){
    p=fract(p*.1031);
    p+=dot(p,p.yzx+33.33);
    return fract((p.x+p.y)*p.z);
  }
  float noise(vec3 p){
    vec3 f=fract(p),i=floor(p);
    f=f*f*(3.-2.*f);
    vec3 k=vec3(1.,0.,0.);
    return mix(mix(mix(hash(i),hash(i+k.xyy),f.x),mix(hash(i+k.yxy),hash(i+k.xxy),f.x),f.y),
               mix(mix(hash(i+k.yyx),hash(i+k.xyx),f.x),mix(hash(i+k.yxx),hash(i+1.),f.x),f.y),f.z);
  }
  vec3 section(vec3 p,float grain,float m){
    // Axial coordinates on the current cut, with the rind anchored in the
    // original ellipsoid so a second cut doesn't recenter the seeds.
    vec3 n=normalize(L*radii);
    vec3 axis=normalize(cross(n,abs(n.y)<.9?vec3(0.,1.,0.):vec3(1.,0.,0.)));
    vec2 uv=vec2(dot(axis,p),dot(cross(n,axis),p));
    float r=length(uv),a=atan(uv.y,uv.x);
    float depth=length(p)+.009*grain;
    vec3 c=flesh;
    if(kind==0){
      c=mix(c,vec3(.9,1.,.58),smoothstep(.79,.89,depth));
      vec2 f=vec2((fract(a*2.546)-.5)*.22,r-.57-.075*sin(5.*a));
      c=mix(c,vec3(.025,.009,.004),(1.-smoothstep(.021,.037,length(f)))*step(depth,.81));
    }else if(kind==1||kind==3||kind==4){
      float membrane=abs(sin(a*5.))*r;
      float white=max(1.-smoothstep(.0,.043,membrane),max(1.-smoothstep(.04,.1,r),smoothstep(.84,.91,depth)));
      c=mix(c*(.75+.5*grain),vec3(1.,.96,.69),white);
    }else if(kind==11){
      depth=length(vec3(p.xz*pow(max(.05,1.-p.y*p.y),.23)/(1.-.078*p.y),p.y));
      float ray=sin(a*29.+.2*sin(r*17.)+m*.8);
      c*=.94+.085*ray+.14*grain;
      c=mix(c,vec3(1.,.82,.37),1.-smoothstep(.16,.23,length(p.xz)));
      c*=1.-.28*smoothstep(.76,.87,depth);
    }else if(kind==7){
      c=mix(c,vec3(.98,1.,.62),1.-smoothstep(.14,.30,r));
      float seeds=smoothstep(.62,.9,sin(a*23.))*(1.-smoothstep(.01,.10,abs(r-.42-.07*sin(a*9.))));
      c=mix(c,vec3(.016,.007,.004),seeds);
    }else if(kind==6){
      c*=1.-.98*step(.84,hash(floor(p*18.)));
    }else if(kind==5||kind==10){
      c=mix(c,vec3(.62,.25,.036),1.-smoothstep(.26,.33,depth));
    }else if(kind==2||kind==8){
      c=mix(c,vec3(.21,.06,.013),(1.-smoothstep(.022,.066,abs(r-.19)))*smoothstep(.7,.96,sin(5.*a))*step(depth,.56));
    }else if(kind==9)c=mix(c,vec3(1.,.78,.62),1.-smoothstep(.05,.7,depth));
    return mix(c,skin,smoothstep(.92,.967,depth))*(.79+.24*m+.16*grain);
  }
  void main(){
    vec3 n=normalize(N),v=normalize(cameraPosition-W),p=P;
    float inv=max(.6,1.+taper*p.y);
    p.xz/=inv;
    float grain=hash(floor(p*79.));
    bool cut=paint.w>1.5&&paint.w<2.5;
    vec3 albedo=paint.rgb;
    float rough=.61;
    if(paint.w>2.5&&paint.w<3.5){
      float u=atan(p.z,p.x)*.15915494+.5;
      vec2 cell=vec2(mod(float(kind),4.),floor(float(kind)/4.));
      vec2 uv=(cell*vec2(256.,128.)+vec2(4.)+vec2(u,.5-.5*p.y)*vec2(248.,120.))/vec2(1024.,384.);
      vec2 dx=dFdx(uv),dy=dFdy(uv);
      if(abs(dx.x)>.12)dx.x=0.;
      if(abs(dy.x)>.12)dy.x=0.;
      vec4 detail=textureGrad(surfaceMap,uv,dx,dy);
      vec3 map=detail.rgb*2.-1.;
      vec3 t=normalize(Tangent-n*dot(Tangent,n)+vec3(.00001));
      n=normalize(mat3(t,cross(t,n),n)*map);
      rough=detail.a;
      albedo=textureGrad(skinMap,uv,dx,dy).rgb;
    }else if(cut){
      albedo=section(p,grain,noise(p*7.));
      rough=.24+.20*grain;
    }
    vec3 key=normalize(vec3(-.52,.81,.60));
    float visibility=.26+.74*getShadowMask();
    float light=max(0.,dot(n,key))*visibility;
    float rim=pow(1.-clamp(dot(n,v),0.,1.),3.);
    float right=max(0.,dot(n,normalize(vec3(.84,.63,-.21))));
    float ao=cut?1.:.45+.55*smoothstep(-.91,.46,n.y);
    vec3 rgb=albedo*(vec3(.27,.25,.29)+light*vec3(1.18,1.01,.81)+vec3(.39,.46,.55)*right)*ao;
    vec3 refl=reflect(-v,n);
    float spec=pow(max(0.,dot(n,normalize(key+v))),mix(128.,14.,rough));
    float sky=smoothstep(.32,.93,refl.y)*(.68-.23*refl.x);
    rgb+=vec3(1.,.87,.69)*spec*(1.-rough)*(.29+.34*grain)*visibility;
    rgb+=vec3(.16,.28,.47)*(rim*(.1+.48*right)+sky*.21*(1.-rough));
    float gap=abs(dot(guide.xyz,W)+guide.w);
    rgb+=vec3(.11,.76,1.)*(2.6*exp(-gap/max(.004,fwidth(gap)))+.43*exp(-gap/.025));
    gl_FragColor=vec4(rgb,1.);
    #include <colorspace_fragment>
  }`,s7=.81,c7=1.34,l7=[[7,9,3,8],[2,1,4,5],[11,0,10,6]],u7=e=>s7+(e-1.5)*c7,d7=e=>1.25+.997*e,f7=e=>1.41-e*.92,p7=e=>({color:e,finish:1,attr:hb.wood}),m7=p7(0xb26530),h7=p7(0xe6a25a),g7=p7(7091741),_7=0xd89e49,v7={color:0xffcb5b,finish:4},y7={color:0xe72c19,finish:3},b7={color:0xffeecb,finish:3},x7=`
  attribute vec4 source,velocity,tint,shape;
  uniform float clock;
  varying vec2 st;
  varying vec3 dye;
  varying float alpha,stream;
  void main(){
    float t=clock-source.w;
    float age=t/shape.y;
    if(age<0.||age>1.){gl_Position=vec4(2.,2.,2.,1.);return;}
    st=uv*2.-1.;
    dye=tint.rgb;
    stream=shape.z;
    float tail=min(t,shape.x*(1.-.65*age));
    float at=t-(1.-uv.y)*tail;
    vec3 pos=source.xyz+velocity.xyz*at;
    pos.y-=6.8*at*at;
    vec3 speed=velocity.xyz-vec3(0.,13.6*at,0.);
    vec4 eye=viewMatrix*vec4(pos,1.);
    vec2 dir=normalize((mat3(viewMatrix)*speed).xy+vec2(.0001));
    float r=velocity.w*(1.-.43*age);
    float taper=.48+.52*smoothstep(-1.,.26,st.y);
    float pinch=taper*(.75+.3*sin(st.y*5.+shape.w)+.09*cos(st.y*8.-age*9.));
    float curl=stream*sin(st.y*3.+shape.w)*.52;
    eye.xy+=r*(vec2(-dir.y,dir.x)*(st.x*mix(1.,pinch,stream)+curl)+dir*st.y);
    alpha=tint.a*(1.-smoothstep(.48,1.,age))*smoothstep(.0,.05,pos.y);
    gl_Position=projectionMatrix*eye;
  }`,S7=`
  varying vec2 st;
  varying vec3 dye;
  varying float alpha,stream;
  void main(){
    vec2 q=st;
    q.y=mix(q.y,sign(q.y)*pow(abs(q.y),3.),stream);
    float r=dot(q,q);
    if(r>1.)discard;
    float z=sqrt(1.-r);
    float glint=pow(max(0.,dot(vec3(q,z),normalize(vec3(-.42,.52,.68)))),22.);
    float edge=pow(1.-z,2.);
    float light=.47-.34*q.y+.61*z;
    float shine=smoothstep(.80,.98,z)*smoothstep(.0,.35,q.y);
    light+=.34*smoothstep(.58,.84,q.y);
    vec3 c=dye*light+vec3(1.,.94,.82)*(1.38*glint+.41*edge+.28*shine);
    gl_FragColor=vec4(c,alpha*(1.-smoothstep(.75,1.,r)));
  }`,C7=9600,w7=class{constructor(e){let t=new c0,n=new t_(2,2,1,5);t.index=n.index,t.setAttribute(`position`,n.attributes.position),t.setAttribute(`uv`,n.attributes.uv);for(let e of[`source`,`velocity`,`tint`,`shape`])t.setAttribute(e,new og(new Float32Array(C7*4),4).setUsage(hl));let r=new d_({transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0,uniforms:{clock:{value:0}},vertexShader:x7,fragmentShader:S7});this.mesh=new gh(t,r),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5,e.add(this.mesh),this.expiry=new Float64Array(C7),this.clear()}clear(){this.clock=this.count=this.cursor=0,this.expiry.fill(0),this.full=!1,this.first=C7,this.last=-1,this.leaks=[],this.mesh.visible=!1,this.mesh.geometry.instanceCount=0,this.mesh.material.uniforms.clock.value=0}put(e,t,n,r,i,a,o,s,c=0){let l=this.cursor;if(this.expiry[l]>this.clock){if(this.full)return;do if((l=(l+1)%C7)===this.cursor){this.full=!0;return}while(this.expiry[l]>this.clock)}this.cursor=(l+1)%C7;let u=this.mesh.geometry.attributes,d=this.clock+c;this.expiry[l]=d+a,this.count=Math.max(this.count,l+1);let f=.74+.35*Math.random(),p=Math.random()*.11;u.source.setXYZW(l,e.x,e.y,e.z,d),u.velocity.setXYZW(l,n.x,n.y,n.z,r),u.tint.setXYZW(l,t.r*f+p,t.g*f+p*.75,t.b*f+p*.65,s),u.shape.setXYZW(l,i,a,o,Math.random()*6.28),this.first=Math.min(this.first,l),this.last=Math.max(this.last,l)}spray(e,t,n,r,i,a){if(this.full||i<=0||a<=0)return;let o=new X(t.juice).convertLinearToSRGB(),s=new G,c=new G,l=new G,u=new G().crossVectors(r,n).normalize(),d=Math.random,f=Math.min(1.55,i/.17)*a,p=Math.ceil((5+d()*3)*f),m=Math.sqrt(f),h=d()<.5?-1:1,g=Math.round(p*.19),_=Math.min(p-g-1,Math.floor(p*.105+d())),v=p-g-_;function y(t){l.copy(e).addScaledVector(r,i*t).addScaledVector(u,i*Math.sqrt(1-t*t)*(.65+.31*d()))}for(let e=0;e<p;e++){let t=1.4*((e+d())/p-.5);y(t);let i=e%2?h:-h,a=e<v,g=e>=p-_,b=a?.08+.4*d():.67+.77*d(),x=a?3.9+d()*2.7:2.6+d()*1.4;c.copy(r).multiplyScalar(a?1:g?-.63:.67).addScaledVector(n,i*b).addScaledVector(u,.23+d()*.31).normalize().multiplyScalar(x);let S=e===0?0:.023*(t+.76)+d()*.015,C=(.017+d()*.024)*f*(a?1:.8);this.put(l,o,c,C,.057+d()*.083,.24+d()*.18,1,.88,S);for(let e=0;e<11;e++){let e=d()**2;s.copy(c).multiplyScalar(.53+d()*.71).addScaledVector(n,(d()-.5)*(1.49-e)).addScaledVector(u,(d()-.38)*.82),this.put(l,o,s,(.006+.034*e)*m,d()*.013,.52+d()*.66,0,.94,S+.044*d())}}for(let e=0;e<34*f;e++){y((d()-.5)*1.6);let e=d(),t=e<.72?1:e<.86?.48:-.65;s.copy(r).multiplyScalar(t).addScaledVector(n,(d()-.5)*(e<.72?1.16:2.5)).addScaledVector(u,.04+d()*.5).normalize().multiplyScalar(2.6+d()*5.2),this.put(l,o,s,.004+d()*.01,.006,.36+d()*.56,0,.76,d()*.047)}this.flush()}drip(e,t,n,r){r<.28||this.leaks.push({mesh:e,cap:t,dye:new X(n.juice).convertLinearToSRGB(),next:this.clock+.05+Math.random()*.08,end:this.clock+r*(.29+Math.random()*.46)})}flush(){if(this.last<0)return;let e=this.mesh.geometry;for(let t of[`source`,`velocity`,`tint`,`shape`]){let n=e.attributes[t];n.addUpdateRange(this.first*4,(this.last-this.first+1)*4),n.needsUpdate=!0}e.instanceCount=this.count,this.mesh.visible=!0,this.first=C7,this.last=-1}update(e){this.clock+=e,this.full=!1;for(let e=this.leaks.length-1;e>=0;e--){let t=this.leaks[e],{mesh:n,cap:r,dye:i,end:a}=t;if(!n.parent||this.clock>a){this.leaks.splice(e,1);continue}if(this.clock<t.next)continue;t.next+=.034+Math.random()*.05;let o=r[Math.floor(Math.random()*r.length)].clone(),s=o.clone().sub(n.userData.center).applyQuaternion(n.quaternion),{body:c}=n.userData;s.crossVectors(c.angularVelocity,s).add(c.velocity),o.applyQuaternion(n.quaternion).add(n.position),this.put(o,i,s,.012+Math.random()*.019,.023,.55+Math.random()*.32,0,.94)}for(;this.count&&this.expiry[this.count-1]<=this.clock;)this.count--;this.count||(this.cursor=0),this.mesh.geometry.instanceCount=this.count,this.mesh.visible=this.count>0,this.mesh.material.uniforms.clock.value=this.clock,this.flush()}},T7=1/120,E7=()=>({p:new G,q:new cu,s:new G});function e9(e,t,n,r,i,a){let o=new t_(1,1),s=new c0;s.setIndex(o.index),s.setAttribute(`position`,o.attributes.position),s.setAttribute(`uv`,o.attributes.uv);let c=(e,t=4)=>{let n=new og(new Float32Array(i*t),t).setUsage(hl);return s.setAttribute(e,n),n},l=c(`origin`),u=c(`motion`),d=c(`timing`),f=c(`shape`),p=c(`ink`),m=c(`rate`,1),h=new gh(s,new d_({...vx,...r?{}:{blending:1},defines:n?{STRIP:1}:{},uniforms:{now:a,art:{value:t},grid:{value:t.userData.grid}},vertexShader:`
      uniform float now;
      attribute vec4 origin,motion,timing,shape,ink;
      attribute float rate;
      varying vec3 frameUV;
      varying vec4 tint;
      void main(){
        float age=now-origin.w;
        if(age<0.||age>timing.x||timing.x<=0.){
          gl_Position=vec4(2.,2.,2.,1.);
          return;
        }
        float frames=age;
        #ifdef STRIP
          frames+=timing.w;
        #endif
        tint=vec4(ink.rgb,ink.a*pow(timing.y,frames));
        float drag=timing.z;
        float travel=abs(drag-1.)<.0001?frames:(1.-pow(drag,frames))/(1.-drag);
        vec3 p=origin.xyz+motion.xyz*travel;
        p.y+=.5*motion.w*frames*frames;
        vec4 eye=viewMatrix*vec4(p,1.);
        #ifdef STRIP
          vec3 v=motion.xyz*pow(drag,frames);
          v.y+=motion.w*frames;
          vec3 dir=mat3(viewMatrix)*v;
          vec2 axis=dir.xy-dir.z*eye.xy/eye.z;
          float speed=max(.0001,length(axis));
          axis/=speed;
          vec2 across=vec2(-axis.y,axis.x);
          float span=shape.y*pow(shape.z,max(0.,frames-shape.w));
          eye.xy+=across*position.x*shape.x+axis*(uv.y-1.)*span;
          frameUV=vec3(uv.x,1.-uv.y,0.);
        #else
          vec2 delta=position.xy*shape.xy*pow(shape.zw,vec2(age));
          float c=cos(timing.w),s=sin(timing.w);
          eye.xy+=mat2(c,s,-s,c)*delta;
          frameUV=vec3(uv.x,1.-uv.y,age*rate);
        #endif
        gl_Position=projectionMatrix*eye;
      }`,fragmentShader:`
      varying vec4 tint;
      varying vec3 frameUV;
      uniform sampler2D art;
      uniform vec3 grid;
      ${xx}

      void main(){
        vec4 a=sampleFrame(art,grid,frameUV.z,frameUV.xy);
        gl_FragColor=vec4(tint.rgb*a.rgb,min(1.,tint.a*a.a));
        #include <colorspace_fragment>
      }`}));h.frustumCulled=!1,h.visible=!1,h.renderOrder=r?6:5,h.name=`effect-`+t.name,e.add(h);let g=0,_=0;return{add:function(e,r,a,o,s,c=0){let h=g++%i,v=a.life||Math.ceil(Math.log(1/(255*Math.max(a.rgba[3],.01)))/Math.log(a.decay)),y=Number.isFinite(v)&&v>0?v:t.userData.grid.z;l.setXYZW(h,e.x,e.y,e.z,o),u.setXYZW(h,r.x,r.y,r.z,s*a.gravity),d.setXYZW(h,y,a.decay,a.velocityScale,n?a.work[1]:c),m.setX(h,a.texture.rate/100),p.setXYZW(h,...a.rgba);let[b,x]=a.size;if(n){let e=a.work,t=s*.01*Math.max(0,10+e[3]+(Math.random()*2-1)*e[7]);f.setXYZW(h,s*x*.1,t,e[6]?e[6]/100:1,e[5])}else f.setXYZW(h,s*b*x,s*x,...a.sizeScale);_=Math.max(_,o+y)},commit:function(){for(let e of[l,u,d,f,p,m])e.needsUpdate=!0;s.instanceCount=Math.min(g,i),h.visible=!0},mesh:h,update(){a.value>=_&&(h.visible=!1)},clear(){h.visible=!1,g=_=s.instanceCount=0}}}var t9=G,n9=(e,t)=>{let n=e.clone().project(t);return[(1+n.x)*innerWidth/2,(1-n.y)*innerHeight/2]},r9=`blade-mode.records.10s.v1`;try{localStorage.removeItem(`blade-mode.records.v1`)}catch{}function i9(){try{return JSON.parse(localStorage.getItem(r9)||`[]`).filter(e=>e.image?.startsWith(`data:image/jpeg;`)&&Number.isInteger(e.hits)&&Number.isInteger(e.pieces))}catch{return[]}}var a9=([e,t])=>e+(t-e)*Math.random();function o9(e,t){switch(t){case 2:return 1-(1-e)**2;case 3:return Math.acos(1-2*e)/Math.PI;case 5:return(1-Math.cos(Math.PI*e))/2;case 7:return 1-Math.cos(Math.PI*e/2);default:return e}}function s9(e,t,n,r,i,a){e.setValueAtTime(t,r);let o=a?20:1;for(let s=1;s<=o;s++)e.linearRampToValueAtTime(t+(n-t)*o9(s/o,a),r+s/o*i)}var c9=new WeakMap,l9={0:{width:.032,height:.03666},6:{width:.02,height:.02},8:{width:.025,height:.025}};function u9(e,t){let{width:n,height:r}=l9[t],i={};for(let[a,[o,s,c,l]]of Object.entries(e[t])){let t=e.width/c*100+`% `+e.height/l*100+`%`,u=o/(e.width-c)*100+`% `+s/(e.height-l)*100+`%`;i[a]=`width:`+c*n+`em;height:`+l*r+`em;mask-size:`+t+`;mask-position:`+u}return i[` `]=`width:.13em;background:none`,i}function d9(e,t){let{run:n,glyphs:r,strip:i,tabular:a}=e,o=i?t.replace(/^0+(?=\d)/,``):t;for(;n.children.length>o.length;)n.lastChild.remove();for(let e=0;e<o.length;e++){let t=o[e],i=n.children[e];i||(i=document.createElement(`em`),i.append(document.createElement(`em`)),n.append(i)),i.dataset.char!==t&&(i.dataset.char=t,i.style.width=a&&t!==`.`?`.76em`:``,i.firstChild.style.cssText=r[t])}}function f9(e,t){let n=c9.get(e);n?n.text.data!==t&&(n.text.data=t,d9(n,t)):e.textContent!==t&&(e.textContent=t)}var p9=`modulepreload`,m9={},h9={},g9=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},_9=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=function(e){return`/raidensim-play/`+e}(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=i.pathname.endsWith(`.css`);return g9(m9,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?h9[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:p9,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete h9[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(h9[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},$=e=>document.querySelector(e),v9=$(`#game`),y9=$(`#effects`),b9=function(){let e,t=!0,n=document.hidden,r=0,i,a=new Map,o=new Set,s=new Map,c={blade:!1,slow:!1,ripper:!1},l={blade:0,slow:0,ripper:0},u=fetch(`./sfx/native/index.json`).then(e=>e.ok?e.json():null).then(e=>i=e).catch(()=>null),d=()=>t&&!n&&!!e;function f(t){return a.has(t)||a.set(t,fetch(`./sfx/native/`+t+`.wav`).then(e=>e.ok?e.arrayBuffer():null).then(t=>t&&e.decodeAudioData(t)).catch(()=>null)),a.get(t)}function p(e){for(let t of e??[])for(let[e]of t.pool??[])f(e)}function m(){t&&!n&&window.AudioContext&&(e||(e=new window.AudioContext({latencyHint:`interactive`}),u.then(()=>{for(let e of[`pl0010_se_blade_swish_m`,`pl0010_se_move_cloth_s`]){let t=i?.events[e];if(t)for(let e of Array.isArray(t)?[t]:Object.values(t))p(e)}for(let e of[`enter`,`slowIn`,`slowOut`])p(i?.modes?.[e])}),b()),e.state===`suspended`&&e.resume().catch(()=>{}))}function h(t,n=e.currentTime,r=0,i){let{source:a,gain:s,start:c,volume:l,rise:u}=t;if(r){if(t.stopping)return;t.stopping=!0;let e=u?Math.min(1,Math.max(0,(n-c)/u)):1;s.gain.cancelScheduledValues(n),s9(s.gain,l*o9(e,t.curve),0,n,r,i)}a.stop(n+r),r||o.delete(t)}function g(){r++;for(let e of o)h(e);e?.state===`running`&&e.suspend().then(()=>{d()&&m()}).catch(()=>{})}function _({id:e,pool:t,avoid:n}){let r=s.get(e)??[],i=t.filter(([e])=>!r.includes(e)),a=i[Math.floor(Math.random()*i.length)];return n&&t.length>1&&(r.push(a[0]),r.length>Math.min(n,t.length-1)&&r.shift(),s.set(e,r)),a}async function v(t,n,i){if(!d()||!t?.length)return;let a=e.currentTime,s=r,c=await Promise.all(t.map(async e=>{let n=a+a9(e.delay)/1e3,r=a9([e.fade,e.fadeMax??e.fade])/1e3;if(e.stop){if(t.some(t=>t.id===e.stop))return{layer:e,when:n,fade:r};for(let t of o)t.id===e.stop&&h(t,n,r,e.curve);return null}let[i,s]=_(e);return{layer:e,when:n,fade:r,buffer:await f(i),db:s}}));if(d()&&s===r&&!(n&&l[n]!==i))for(let t of c){if(!t)continue;let{layer:n,buffer:r,db:i,when:a,fade:s}=t;if(n.stop){for(let e of o)e.id===n.stop&&h(e,a,s,n.curve);continue}if(!r)continue;let c=a9(n.pitch),l=Math.max(0,e.currentTime-a)*2**(c/1200);if(!n.loop&&l>=r.duration)continue;let u=e.createBufferSource(),d=e.createGain();u.buffer=r,u.detune.value=c,n.loop&&(u.loop=!0,u.loopStart=n.loop[0],u.loopEnd=n.loop[1]);let f=10**((i+a9(n.db))/20);if(s?s9(d.gain,0,f,a,s,n.curve):d.gain.value=f,u.connect(d).connect(e.destination),n.limit){let e=[...o].filter(e=>e.id===n.id);e.length>=n.limit&&h(e[0])}if(o.size>=24){let e=[...o].find(e=>!e.source.loop);e&&h(e)}let p={source:u,gain:d,id:n.id,start:a,volume:f,rise:s,curve:n.curve};u.onended=()=>o.delete(p),o.add(p),u.start(a,l)}}function y(e,t,n=!1){if(!n&&c[e]===t)return;c[e]=t;let a=++l[e],o=r;if(!d())return;let s=e===`blade`?t?`enter`:`exit`:e+(t?`In`:`Out`);return u.then(()=>{if(!d()||r!==o||a!==l[e])return;let t=i?.modes?.[s];return v(n?t?.filter(e=>e.loop):t,e,a)})}function b(){for(let e of[`slow`,`ripper`])c[e]&&y(e,!0,!0)}function x(r){r!==n&&(n=r,r?(c.blade=c.slow=!1,g()):e&&t&&(m(),b()))}window.addEventListener(`pointerdown`,m,!0),window.addEventListener(`keydown`,m,!0),window.addEventListener(`blur`,()=>x(!0)),window.addEventListener(`focus`,()=>x(document.hidden)),window.addEventListener(`pagehide`,()=>x(!0)),window.addEventListener(`pageshow`,()=>x(document.hidden)),document.addEventListener(`visibilitychange`,()=>x(document.hidden||!document.hasFocus()));let S=function(e){let t,n=-1;return function(r,i,a){if(!r){t=null;return}let{name:o,frame:s,restart:c}=r,l=c||o!==t||s<n-1e-7?-1:n;t=o,n=s;let u=i?.[o];if(u)for(let[t,n]of u){if(t>s+1e-7)break;t>l+1e-7&&e(n,a)}}}((e,t)=>v(function(e,t){return Array.isArray(e)?e:e?.[t]??[]}(i.events[e],t)));return{play:function(e,t,r=`pl1012`){if(e===`motion`)return S(t,i?.tracks,r);if(e===`hit`)return v(i?.objectHit?.[t?.objectId]??i?.hit?.[t?.attr]);if(!(n&&e!==`ripper`)){if(e===`enter`||e===`exit`)return y(`blade`,e===`enter`);if(e===`slow`||e===`ripper`)return y(e,!!t)}},toggle:function(){return(t=!t)?(e&&b(),m()):g(),t}}}();(async function(){let e=new Image;e.src=`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAgAAAAIACAQAAABecRxxAABLwUlEQVR4nO2deZwVxdWwH0RcAsqAbCrCoIALIFdj3IFBhbiLiRg3ZBE/jRoFTaLvGyO4L4mCu77IJmgUo2g07sigxuDKoOCCooO4IaAjKijL1PfHre7pu3R31e2+M3emz9O/+XXP7dOnTldXna6tq5opBEFIKps1tAGCIDQc4gAEIcGIAxCEBCMOQBASjDgAQUgw4gAEIcGIAxCEBCMOQBASjDgAQUgw4gAEIcGIAxCEBCMOQBASjDgAQUgw4gAEIcGIAxCEBCMOQBASjDgAQUgw4gAEIcGIAxDMSKFytlSM+kRXnCEbs3neX3vQlQ2Rdc+zvmJfYOsCrzVngN5HCaMwHXX3Z05zvmaR5TWFUEFl4PmOwF3AloxkKrCOc+gQIbwy4G6+QQE9GEpZRF338wkAO3MyrWKwaxPQkTMj2/V/fA1AJ0aH6GoNTGMZAOUMjxSyObluXR2m4iGfbr+tlZqhVmVcPU3tYnTlpepQq5AoyL6oOlrm3J8dU1SbSPaGbWOUUmMCJcrVl6pclauBSqmBag/VVX2mukYIsUIpVaGPO6kFqjyirkP08cFKqYNjsst7XHxdA5RSA2IK2XjLVwK4tF48j5f9mM32Wb8N5wRO4onA6w7iPrryDnsWz7RY+CUz2S2ShpEM4TheismeQqjWT6gbAO8CnWPT/RV7Rbq+koG6/NKNm2KwJ0HkrwLUL63yZH+AljxAX5b6XNWWv3AhAH24lKuKZl0cRM3+AG14jF34NgZr8jGRiUXSHMQ+wEZ9/HIkTZUAHMJ9bEm/iLrSdgH0iagHoLfe7xuDriKQzwE4SwVU1pMNZ7jZ/xve42dgH7YFoCWXMjLvNcO4gnL3vzO5vWhZIzojPNl/HrYLMTRjT9oA0IbzuTxGuwpDgfU9+PE3z/FeVEXU1p05zOEEaiLqybQrCgq4NSZdRSKoBDCwnmwYovf3cKb72xgmAFCRR74Fj3GE5/+buKqEsz8crveTGV2ghr9yBQBDSsABxMlYnelTTIihyasLcE0M2T/TrijMo4Jm+thMV2Wk8AqgFKoAFXp/tee3iQwnBZ63vMMwrvHUPqs5lVeKZ1osdNL7iwrWcCVjaQNF7BgawmyO59Gi6c9PVf0neCPis8u2p8nbC1AvlIIDcKjO+K8mj0RXpmWUCcY3ijdild5/F0HH227HY3FIkc/ZCtEoZyojs9J1MNO0y6hIkgP4VtdxD+N597e2eVr2L2C8p6D4BufxakHhraJdTnjFZExkDa2LnP1hIpWGb71m+i+YMUxgbGjDYiprH434WidSWftCKaeCIW51IozNsBmYV5HxX6WPVAs66qPP8gsEOYDCEp39wJVnOAmASZwJ/AzAlbQFYKGW2Ze7PVH4BTdxI/uxH7AVtgWtVzjWE170AU82FBanE/W+MIdnQo1xoXe1/oseIhm14prIGuOxrIb47LLTlW1/kHSKuRn/+zWh9nTzoo/TbpbHZc7N2/Rmx1Su5wND2f4BGXg497INf+Fiz2+VnM2FnKR7CtJM4zrj8E5jhqFkOOHvwkyivaFO5f5I18dDW74xkCoPLfqmPOW5msh9AAA783EMWuK0y06X1/6w+DPT3CvMAeQbHTQ3woi1Or5VuxqPR/qHj44qhdpXLcnQepHaVX0eMbzHYrlDpexHE0ZhvmpbH2PDZGtCW6+wlJqvCvBVoOcxpYyFlBvqOpmvcmrKiqcZwy38Qf+/HniG49nEYnbIG94L7M9yo/BOZ5rb+dh4SLFFQ5sgNDJqmBkskK8KsDuXUc5PBQa5GX10ox5caNGPOoARlAPNAVjEE8AT1BVd1jOEZ4HhTHavqQQ2Z0+3MnAH51qHVxgVem9bBZgbLpJFofEpCCYUpeBxmS52vF6whu3Uk6pW1aparWmCaq43p7owWXXMCe/zIhWkcrdCqwCFbdHjUzbZ8m75SwBdgXWRPpf9Rr+1bN+Qac7hKreJoxnVjGCeLhnAc3qEYidWeK5YQo8I4dnjRJtJeH31vTRcfAqCD/naAO7QBdwoie19Dijwyi7MpJ/n//FM5Dtgk/6/Vu9XZFy1SjuAUmRig8anIAQQNPDgsIK1tik4uV7Km57s/wZ7cLnPCLpDPccd3W+uSpmGiE9BCCRfCaBa7wsbKLOW7m7L/aNWV6a4i/3c/37kGq7JI7VEZ/179Kc1CriKbQBi6UuOn2q9r+/4TOMMPaqKNBRZaJz0ZI4+2slHIk/DwIBIvdVehls1SMz3XPmi2t1Hqkds4UXZbBoBGyo+My0dUMC1sjX2LXQcQL4qwDymxeJ9nma6lfxv9Ee9X3EW/XnPR+pD3xHmtuHVFw0Vn4IQSv42gJExJNmn9Qh/c75gPDCHPfi/QLn8H5nYh1d/NEx8CkIo+boB00QZKFPtftZoi+kXel0Z4/k4qPDwCsUZ0GM+aUrDxOcA9yOfinqOIaFR4O8AhKZA3eOVEQRCHmRhkGQgb38hL+IAksC3/E9DmyCUJqUwI5BQPCppxv3czw8NbYhQmkgbgCAkGKkCCEKCEQcgCAlG2gCEfHTyTRnprzK/tNborOWwoqBpWB17VrMuUAq2BFYYTWcTvLbhT6yysMsf+/gyW3NxDWssdPrT4KOVZSu1bYz6IfSrhGXW3xY4/KzuVC2sbVqsrx4aKDVLS40L1XeOWmtwj/2M7YorvkzsSjPeOg7zblIFEDKZzgRahkp1oZLTCtK/BWczj18UdK0pYYOepnM7W4dq6cKLnBCPQYbxZWZXrIgDELwM4nRj2esKTj0HWIQSP4MtQp8Uw5qFDmHxZWNXbEgbgODlRL3/mYd8ZVrpGZV35JSwOWc9pNdiGKRXSjyduwqyLw5O1fufeRC/V2BLjgegjEN5OEDX4yzgWD0bxTw+p27GqjpM48vErjoWhpw3RByA4MWZNuIC7g6Qmq2TdB8Lzem320G8DBRzmdNwnMWygu/xMb1+1J6BDuAS4G0dD7fxTx8ps/gysytmpAogeHEcQPDaP047flCLfH5q9N62puss/946UKp54FkHZxL54LT/s96Hj5RzQvVveTCLL7O4jxkpAQiNgWUcBMB1vqsr1gJ7G+pKz7B4Db8CWvhI7WtlX/E4mLOBXEf0CLPjUC8OQGgMzOQUALYrsO/Byww9tUoZIyPrKj7t3LaBTJbG4wCkCiA0Bp7iwdh0PckDselq9IgDEBoHJzGRjWyMRdfp/J3vY9HU6JEqgNBYGMtYdvFdIUEBZ3OwkaYN/Ik/kSIFvi7lfH5lb2IRqNL9J04bwB/ibZ0QByA0JpayNODsb610VQWuI3FsiTiAanddiTTHxusApAogeFmi970CpdoV35AGZ7sYdZnFl1ncx4yUAAQv1Xo/jrN8Cse1bEsZ6SLp/PoxyhjzFoI59Aw8vzVt9Ji+V0L09NBjG+FObsojYR5fTtlmHKPxH38Qp2NCHICQyT2M0UedgsQA+JCni2pLMekU+tFtOvt/6E4A76enbsmtsKwZFl+TuUgf7RiiKUakCiB4WczFxrJHFdGOUuHogmYvyE9YfL3HH2MLyxhxAEImN9Cd10ImEa3hYXryUT1Z1FA8xa4x3aNpfN3IHrwcU1enITIpqCAkGCkBCEKCEQcgCAlGHIAgJBhxAIKQYMQBCEKCEQcgCAlGHIAgJBhxAIKQYMQBCEKCEQcgCAlGHIAgJBhxAIKQYMQBCEKCCZ4QZF/s13BpztcsKtieXJyFIGqBz/k4Rs31f3/1H591y2hs4nM+KViP0FTxWTe8q5qhVhmuVJ6PKaprPOuXZ+mdEJPW+r6/1g0Un8WJPdkazzZHLVfL1XJ1dP7z+ecDOIAnIy+LvIJ+fBhRB+TOjVbGd5F11vf9/ZIZ7B4xvBoG8Yb1VcWIPaExsZg9ADgx/3rP+doAWsWQPaAjL9EjspZcUpE11P/9Rc/+UMZzbBFZSyqyBqFJka8N4BQ3e9QEzpyeJpUj7fzSkT/x/yJZB1Cp9xWRNTnY3V8utvd3qif7V1qHthl9aANAGX/jAsurnfAqrMMVkkGeesE8XWOcalDDGO7WL79Vfd1fp+rfvoqxLuMwILImm/vLv9nd38ORw7tMa6gsWEN8sSdbk9rytQE4P5WzLMR7DGeaPqqhgoV5dPivmW6Lo7GCeTFp6hmhjcLm/ubq928rfiw4vBV0MA4vH/HFntCkCOoGLDz7lzaVAKhYmihtKDz7w1LtAAQhVgpfGKSxZn8YGFlD2KIS+dmngFZ8QSgqhTqAxpv9vfSgi/Us7FsD1+jjKqMrqvX+fq7kPVpahifztgtFpDAH0Pizf1tuZERkLX8zkpqmQ+rBvZFDFIRYKcQBNP7s359HdddaFF7lfiO5eUx0V9xLEukV7sKaLX+gxkLnDr5fr2wC4EsLXcEVOTO7OhnnoObACn4ylM6P1+I1rImkyyFP14BD/o6D/B1/djoK2eLryGqrvgkfexvKfNXWIswJMYSoVOHx6VCf3YCLDe9pqTrASN+Fal2ormWGd3iOWhuLXab3mGZcxBj1Mj6ep2RbAmj8b384yX37FzYQCKqpZLrVFWN5lBGUFxQaeIdbNT125hXOYEqI1BRGGujqQqXfoFcP93FKbHY1dgL8TO6Z4e65oLd/sI6o3i/6O2yu1lT4wJz63+ZGjM/4Ys98W2TxbqxRZYG6Blno+lQ1D9Q12ELXGtU6UJddCWB8xBiNU5febEoATeHtD3XDYsfXU3g96QJsSNwQnH+xkPRn3P605HgAWnMoDwfIOW/sdQFSrRgCwE6czMwAXUP1fgMzwOf7CseubTiURwJ0ObzkO2qmFugfoeznZSbQj66x6NKYO4Cmkv3rCBvoFBd36ZEH8Y2KbBz8r5HUbJ1t+wQ6gC56fz73GOjqHRjiTnr//9wUnY+ZnArAnkYO4NbAasfDMTmAYcCs4juAGl3fHOB5Z9ll/1hNbDIMKLgM0FqXWmriMiXR7BQuAryp928Xz5BSIJ8DeJmjAZjBRXzGFkCKie7Z8ZR55pnJZT07cbE+Lu2Rb0F3YYZZhl6u93XxaYM3Pp+0vLY0mBFwriVH6aMlgTqq9f5a36e2iTYcro9fNLIreGj2BCMdDhsCz26y0lWv5HMAN2oHsBOz8pydaKH95gIsqj8qI2swK9RP5XTALz5t+EfE6xuG0wxkNvBE4Pn7GQVAOwNttbFOSRfMJbq0XFVvIcZMPgdQyWTOiEH3G4FNMcmhkpu4MAY994dkksbMrJBhLf/ha+PPoe7n0+gGGfJ4jLquoSuguI35MWoNIf+4qtFMjqz5H/w6so7iUF3vIV7ETZF13M95MVhSqpxKt8DzJ1t8DXma22TYuDiWUziFU/UIynrCrxdgNDMiDFypZlrsnV6Vel8TWdNv+DNdWB9Zjw0X8a8Gjc9Kva+JpKUwhuX9tbne36Cz9iGBL51j9L6KG30ktgCu1boGBepyKm4tAmQaAudlvGV9BurfDTivxPqto3/E67CAk2PTZU7Dxmd8sWdPcEXwSE4Ewtrmy/X+hsB2kOPd1qvo3Kl13WTZHNjIkIVBhIalvZFUtd7vGkOI7+p9n0CpnnSmM51pHUOIZpjZ1S7eQAufEEQQgplDz4CzzqtnB71/JVBXtd6PY7Q+yp4nYQtw2wmCdX2u95dwCn6vwK3ZTh/9J1BXnNjZFXyPxuRfF0BIKsGZ1osCbuC2AAlnRvpg0n3kH9EnsC+9l3HXXi0fslugxB4sjs0uM2bp4ceXBw4/r3+7kBKAkEknq+nOOsYW7tEhyXkxF3O9sa5g3mWscb0+zK44aRC7pA1AaGieZjc+CpW6ge68xg+BMmt4mF0NdE2kFy+HZiEzu+KkAeySKoAgJBgpAQhCghEHIAgJRhyAICQYcQCCkGDEAQhCghEHIAgJRhyAICQYcQCCkGDEAQhCghEHIAgJRhyAICQY+RpQEJo61+l5Bm/ltexT8jGQIDRlNgPepzvNIN+yqVIFEIQEIw5AEJoyT7CR7vo4z4pJ4gAEoSnT3T16ghW5p6URUBCaMhv0Oghf5l9UTUoAgtDUWcmd7M53+U5JL4AgJBgpAQhCghEHIAgJRhyAICQYcQCCkGDEAQhCgpFxAIKXTqEpIr023ZcWOoMXG2sOrOCnEB1x2pX+MKaZgSTAGtYEnA23yyH8PnfU4cH3BiEG22WOkk22um2xMmOZ2s9I37lqrYG2cfVql6muNONj1BV8n46ur9UBvjKnGNplvEkVQCiELsx3F+r2Zya3sXU9WFOHmV2lTXse44C8Z07hvrgDEwcgFMq1tAw8P4hT68mSTMLsKn3a8xh9c34tQvaXNgAhk8dZoI/8hohupA3HAdCOw3k4QNeJ7tF00nXgfDQD/mtgVxXH0gqAOawENhZsl0N+PdksDLHrraxfWnOMPpqZI/22gVVp2vM8h2WEXZTsj7QByFbA9qhRPfRpLTUyplDf0fp+G9GuxaF6omy93Fq67ZXZ7QkrVV/33MmWbRPGm1QBhGKxU0Mb0EjZoPfteF5XBE7m/mIFJlUAIZd96c1An3MbacPh+vgjI22nMwD/KsCzPJvvO/UAfs8J5K8C2NmVX4/Da9xqZVV8XMAf2RlIu4DD+BWT3HMPAUPjDCzYAewL1q24zfmaRZbXbEtvWlhek0s1yyyvqK/786cvZQDMi01jVNrxLHsZSX5v+F6qCDx7GnA7f2JdqB6ntHpoiNx6njExK0TPlg3mAL6nDwvoCUA7/utJoQ9xIrPiDczPAbThFo5gu4L1TuUivjWUPYu7Cg4nkzHcbCgZ/f6uMXzPBDNRZw/TYSmFMpV5TDOSNM3+MIbagu3J5FzgvJh0wUxWxqarYVjLXnzE9gBZ2T928rcB9GMpp0XIHjCSpfQzlL0mQjiZTDSUi+P+XvdMtlTqjGMEU5lgIDnCMPv/zBlMiWZUBudSHpuuUbSPTVdDsZY9s0Y1FiX75y8BtOEx2kTW3IbH2MWoFNA2clh2xHN/ZbzOr2IpBRSbIYwHYAwwNkT2CL1fwE0+Et8B77LUIvw8s9G7tOJ6tgXgMO6JpG8L4HraAXCq0asgyC6sq5Nxs4o9eVuXAoqW/fM7gNPd7PEN77ltkuakdL22DedzucV1ldYh1dHH4n0e1/2VcW5ohmp4+jJdH33LjaHSu+r9DTwQOWSngjA/sK3gEN2otaOx3pdyZ7fXHMlvAQzdu7+ehuVnva9zAY8VK/vndwBD9P4ezixQ61RGADDCygH4tTubMDekqcnLEL2Pfn9DSt4BbMsk/YaFk/gsVD56U2wdH9MbgD6BUnEW18ti1FUKrGJP/stiN8UWgXwOoELvry5Y60idQcoL1mDHLRbZvzHeX+E8xK/00VietbjuNv5mIHVDYEv5x3p/Cafi18y5tVtyezUwpDn0pKM+vpmbcb7+q2M9bdw3/+JAXXEyR7fW11GXo5bnSAfHVz5W0cveKBuCugGrixu0S2Wkq7fhX26WrrG6sjpCqJURrq0/7mCwPppp3ECaxqxC1THw7CTG6KPwIUHVPB14vpPno+LtA+QA3o+7qyyATgEfO+eeCY6v/Kwv4BoLghzAYTxfoNbgL8CziVL0P5Cn3CLuj7oGWB9EsdlL2HfwURjO7/XRfP5YlBCCx9G/y1ijngdYx6/jMEfrOiZcqIEI++6gAcjnAF6kPwCTOBOsG8m2pq5j753CDTPiXG5zj+dzHF9bXT2g4HDthu3kDyddJO5iYEthg4T6uu/8HxliOdYuLibyNJPYL7BlYR3/5CqWxBLeGp7jkkbRM1M65PlAYLjVJAdBjCjK5xbpbWt1jyekSaqD8ZVxMFXtWm/hFRI7Zepb9/pDi/gUZGvkW/6FQR7mNzH4lucZFIOW/PRlCnu7/9kNSolnLZQa9ueDegmvkFGCC0jpI/PRkUJTxKmOr8hfls8/EjCeMW7bubXzuDmVOW72/4RfxTomzZQyXijZ793uc7P/ZMn+CWe53n7kLrbMPZ2vBHCBW3uMNlAGrmCc9dXh3M457vFrDGSt5fXOLVcWGH7d/d3BuQbycw10Bdli2+A43B31/ypD+MryaqFp4c3gr9HfHWZUdz5nm6PrjpMKrllM1Rreir3O0kYt8NSO/16Qjih168z7+zzy/cyNbEv21s+9vx9Vpxj1ytY4t0zOzj6frwTg/NQtQk+5oyPer9z68S/37buCs3isIC1x2BbX/TkjGOOKp3Je1+PhYVDB3bhC02EGAIfq0ROvsV/m6VIYCGTKBZ7BLFWMCJmtLYm0ZJab/cdK9heAYQAcyH+Aum89XPI1Aq7W+8MKDtRuIJAJLZntyf7TOTRC9i/F+4uHu9yBv1MsR/4JTZvv9L519ol8JYBX9Fiq6AOBqiyv9eOXzGQ397+xERN36d1fPPyV0/TRa1zaoJYIjYc8zQbDoo1b8TA8poaM91yN36qBkbWV0v3N1Zqix9HvXKt+VNvHoE+2prT5zlWcrwowg0dj8S1Pu1+iR+Ukva+iPLBTzYy47m9+bPcXnZRnOo2DrFbuExJN/oFAI2LIIk+72TY6CxkBTGMvty4TjTjub747B20pME4vmgEjS6xiIpQ0+YcCAwxgRMHfu1czLfZ5bgfErDHa/VXG9PafoMfsRf+6cDKjgCmcEVmT0PTo5c5kndXh7O8AhMbGaIbG+Fmt0JQQByAICcbXAcjSYIKQYMQBCEKCEQcgCAlGHIAgJBhpBBSEBCMlAEFIMOIABCHBiAMQhAQjDkAQEow4AEFIMOIABCHBiAMQhAQjDkAQEow4AEFIMOIABCHBiAMQhAQjDkAQEow4AEFIMOIABCHBiAMQhAQjDkAQEow4AEFIMOIABCHB5FsduKmxLbCm4KudpcBXZKwjvK27FNcXBWv2siWt3GXLBaHeaNolgA5cxNd8x3e8wAm0KEjHcr31zPj1Qj7ncz6PuFA59GEkz/EVP3FnRE2CUABNtwRwEcPo6/43kIHAG1zPPxvOJJd2nMDR9KFLQxsiJJ2m6wD+7h6tBNoDsA8Xl4QDaJ/zvl/BsgaxREg4TdcBAHzEA0ziU2BvLuI4WmavjGbAfXpfk/HrQu4H4JWC7NrC1bmY53iaKn4uSI8gRKTprgtwJQ+wOOu3FMdyRYNYk8mOjOZlFvNVQxsiJJ2m5QB2IN2suZp1AVLbA7AVK1gbILWj3v/AdwFS7fgFACsC3+GOXQBOhG/S+y2z/m8RYpdDd+Aj39Bgvf5vlaFdYZja1Tnw7Dqjvo447XKe4zeBaWI7WgKmzzE4fZnh2PUj2aVLe7vC2B5oro/XZPWIqaa0LVZphgZKzdJS44x0HRkodZ+WusxIlxnBdqFQ56i1qlbVqlr1b9Uu69yv1QallFKb1Cb1Vs7Z4tsVxjI1wPg5xmGXXZowe47Busy2untcoQ6KaFfwNlinCKWUel21yDzbtLsBgzFrD2gZeNbpWgyOR7tiVtgzmcrtbK2Pj+Bj/cZPcyRP6HadzXiL/QLf/7aE2TXdY5c/XajktHgM0sSZhus/Pyja8xJ7h0gVbtcRPO629L3BgRmjWSIpFhqGwYzI+H8bLnePj+TRoIddVAZzurHsdZLusniDA4ui90gedZuc86aIpt0LUCr8i4XU6uP0I9iJw/T/M7NkFQsCdZ3sHn3MzgD8jjOB9MN2SiSvcbBF9p/H5659foTZdare/8yDQP5XSyuGALAjp+Tcd7HsaizM5SymxazTmyJ8XgjiAOqD/835pQ9v66Nhlro66v3/MEkX8LdhB76IkP3hthhGRzh2XcDdAVKztQvoY6QzDrtKnfP5I12ALZgKsboAb4p4y688KEWxhiHsveaP0yfxR56kGc2An/iCX2f4+v3ZGNVAa3bS++BWB6c1JHorui3BMd5wL8KV7MFbuj1qKhfHpvcIZmekCJ8XgpQAGhszOAmAdrTTvzyTlf33tdZ5Hsf7ZpB1zOeRgI6qfLogt+Ez/f9esdm1kQXcYqkrLrviZS39eZFfAnAdv2BcDDqPZHZw3d9BHEBj40ke0C4gzU88y6Nspf97neH8D7vxPg+y1FjngMCzZzKZSZxrWKmoMA41nGC7trFyABWRLCkua+nPc7oZ8DLKGR5Rn0Hd30EcQOPjTHBdwHvcxo2e7L+Qd/Xx1Tyq33nxhNlMNzUKxWAtA/g/RgJwOjA6Qg+OUd3fQdoAGh8/cDK/YHeOZgv+xM06+2/kA+ZndBEOYXqIJpvxCaPpamlnsWkag1idKs5GRnGPPj6dR/X4k015rwnCsO7vICWAxsk6lrKUwTzmDvFcSorvs6ROZxzVAVouonPoENO2XEFrAA4PbN93uIU3gdxGt3R2PZuDDXTU6XrLNwvU8rmFpnjtKhZn8gNjADiSlzmYH601GNf9HRrKAUwgBUAVYxvIgsbPYB5zj19jAIP08TdcxI20BeAYbg3Q8IxROPvorspORtLzeCTg7G+NdDi8yMNW8kHEaVfxGMvXXANAipetnZJF3d+hoaoAKSqooEK7gbhYove9AqXaBZ4thq5ikJn9M5PKDBbqox2IThw6BFOu5f/poxQvs5vFlVZ1f4emVQVwJtUYxwi3aJxNG3d0/6s0w78m6TiAcZzl26u+Fe10kXJ+oF0v0DMrnLp4X54lW8sN3B6oDeAoHnXv8A0OZgMbWM3mgKING3CKuvMs7cqlLr5eC4wvB794T2M3PuFugynXzOIrXrvu5KZQGVO7cpnEah6gBVi9HjPr/sbDwJuWA5jEBfoovMHqQ54OPD+DP+uj8KJvmK4O7sefueR+Ptsxj1QmRzE7z5j/V3iR/rHZlU2YrmKwnZFUeHzFTbHteoSTmKE/NDfjaB62q/s7NJQDmE4lQMwTYS3mAm42kvyRo0IkFnGusQc/2lAuHo7y+PrMQb9Hs4wyj2R8doXHlxAnj1DNS8Yu4GgeKeTtD/kdQPDwi3CCi51ppkUMw49beI67st6D2fzILMbnFL1zuYMXuYe9A2cTXsNLjPGZmKM4+Gd/+J6uXM/JtOY7/hObXabxJcTJW/QzdAHe7G9c93fINyNQ1P5V+3n3BEFoEGQgkCAkGHEAgpBg8rUBVNa3EYIgNAwNNSvwCN1Rt6xozYGCIITSUA5grv48s5KBDWOAIAjSBiAIiUYcgCAkmIYaCViVtQ/GGZpkMsRIEARjGsfSYI6RMsRIEGJFqgCCkGDEAQhCgmkcnwNXNrQBgtA0aRxtAIIgFAWpAghCghEHIAgJRhyAICQYcQCCkGDEAQhCghEHIAgJRhyAICQYcQCCkGDEAQhCghEHIAgJRhyAICQYcQCCkGDEAQhCghEHIAgJRhyAICQYcQCCkGDEAQhCghEHIAgJRhyAICQYcQCCkGDEAQhCghEHIAgJRhyAICQYcQCCkGDEAQiClw71EEZLWka6vg1tYrJEHIAgZLCCjbzFNI6nU8yam9OLs3icpfzAAwXq2I4xLOAbvuElfsvW0Y2SpcEEwYvK2H/ISzzKE5E0tuN3HMgg2nt+e5ZfW+sZy1h2yvptPlfx7yjGiQMQBC9v0weocwTNeIc9I2nci7eyfvmcWVxoracuq64BttXHi+ldsGU0ltWBBaG+2BPoQh8Gczg9YtW8knd4hwdYzPcF61jObTzCR8DejOEo2kY1SkoAguBPd3bjV4yLpKMdf+RB3mddRFvG8iQfZP22N8dFs87PAezg2zy4CYAvDXTvmA4hRGoNawx0OYhdDsH2ddL2rOGHQCnYEljBT6F21bKGHwOkdtD7H+rZrnjiyyGO5+jQOQZ7HOK0KxOVu12o1qkwlqn98lyZuS0O1ZLmC3VAqC6xK5vxRrqGBkrN0lLjYtRV/3bFEV9xPkcU6ly1NlRXfaevvFuuX5nCjWwV6je6MJ/RBXudTLbnFQNdYpdQTOJ8jjO5zaCLriTSV7YDGMxI42uvjTicwcsVtA48L3YJxSTO5ziIU411NXj6yu4FGIrTKHCf7zWtGAJAO47kIYMw5rAS2Jj3XEuOB2B7DuPhAB2lateJer+Gf/lINAdO1nYdHqjr8YzuovXATgzS/83MkV4YoMkW03p0MdgK2IWleWv7wXY9ntO9BlCr90fofnfn/+Ba8lC938CDPhKKVjpNhKWvE92j6aSffy516WtwoK447cpLtgNwBhqcxx0BV83WWa2XUYB3BiZ7R1efQKlStaur3l/EPQFS89lfN9YEcUnOL715Rx8NC726+LSLcDaIXXiHjziQVZbX5caXQweezRh28yFH81GgLid9jebeAKlHdFYLTl+OrlFMDZB6mN9Y6IrDrrz4OYCvAq/aYBtMZErVrvDaGcAt3FJkO+qDO1jlm8AmMbBArbvwDtCd+exv7QLy0YFh/D3jl1sZE3pV9gi7KJSqrrzUx0Cg33MC/kXto/RRsIcuBnHYVc3BANzIAB+J5sA/mc8XBdlYClSxhz6axYl5XcAkTwOUXYfUPrymj3aJxQUcyo309fw/h7OtUtYwt9KVjQL2srLldAbgVwWAX1rpitOuDHIdQLre5Wd2IRxqILOex0Mksu1qy0T9e6HF4zjs+genANCK0wKkTgYmca51CaU0RmmNoIwj9XE+F+DN/pdyt4XmfXjFPVbs7LqALQuyc0smcrbn/w0czguWOg4rKOT8VMSoK067MiiVrwFP4jvLKzozjGEMC8x40Qmz60meMtR0JrdHN6dB2MAQnnT/m+U2TKXJzP5XW+jdh1dokfHLzsxnu4JshLP4LiP7T2UH6+yfQErBAaznN8xuaCPyYGbX0dxqqO9Mdo5mUIPh7wLiyf5L3V935pUCXMAuvM1dnnLDR+zBqFhaFJo89dEGcKtbz8tlJdU545vri0y7JnjascfynoVdYxhDd/b3ObsFcL3WfTAfF2JoCbCBITyaUxGIkv3v82T/vuzM2/q/nrzC+1a2/Z3fZ/w/NrCnKJigtAp/YN8moCuDbAdQm1cqG6fcYNZ//JJ950QOuXbl61aLYtd/me+6gL+wu+X746PApqYj+S0Au1jpjEL8z9FxAel2iQeBwQVnf/ize/Q2B7CORezFf/XouZ70NNbTjwfZ3vP/85weYVx8WFo91iqjlaquDLKrAM4bqlfgVWWFBlcwxbdrqacNuh3vGfZrz2Q5y1nuSdBx21UYxYiv7IpA4dm/joUcoL+SqzsyZRum8KIn+6/kdAZFyv4JJLsE4CSccZzl00G23jMj2eJimZVDnV3pZOftFFkek11L2d8tBbTjPaNSwFf6m6/rGVui8RXnc9zAEB7j8Kxf48j+zn//tZjmal5O99eN3MjPPtI3McHewKZPtgOY5A6aCJ8R7X1mxW2OL3V27ZhzLvuzy8LtsncB07hIH5VqfMVr1waO5V8ZLiCu7O/8YuMCMmkfeDZ4zH1iya4CvMvFhleu45i4jQkg2y7/3otodtlWBBY1kvjyx9aujRzHU26rwbgYs7//r/kpbLSAkEFuRrqB7rwWOF0DrOFh9qznsXv1ZVe2C9g+UDqJ8VXXFnAhVxRonX9Gt28LECIgU4IJhdCC2cyRWnXjRxyAICSYUhgJKAhCAyEOQBASjDgAQUgw4gAEIcGIAxCEBCMOQBASjDgAQUgw4gAEIcGIAxCEBCMOQBASjDgAQUgw4gAEIcGIAxCEBCMOQBASjDgAQUgw4gAEIcH4LwzizPomM4YIQpMlbGWg7qjIc9mlZ+1VfJ2xOOaWer7aH1htqa87AD9l/bqBFYWZV4J0ClkGPQ5aQciMgcFsA3xf8NWd9YslM038go76udrN7l+s+GoDfFvw1XGn++Kg/LYe6gNVq2rVRrVRPaG6u78f5XuF3+bQK+PXcfrXWVa6hqpaveWySnW0tq00N6XWqyXqZnW4J97j2bZS3dUf1JNqiXXM1207qLPVJ0oppV5UQ9WWBd5hfGmiGPHVQY1RC5RSSr2kfqu2LoF7LNLmd2K0m9E26u1/VRfVT72nlHpbdWmwiKhStapWfaA+UMuztlVKqTsaOjpj2rxsUO+rW9VxETW2VsPVU2p5huZCkuAfddb38qI6vuA7jMsBxBlfF6mqnHt8SR3bwPdYpC23CpCu+19OM+B7FrMFewNwtTsDfB+u4vQCChu/yPivsFndO9KMKcwldz27M+lX8JISpcbb7Okeb86u7Ep/HouksTPTsn6pKWih0r+5R9/hLLbRj20KXt05M004y4VuyBUMJN74+rt7tAbYFoCDacu/CtSXP92brd5YdPzaADpzD0PpzadAF2ZrJwCg+LMnikyYCUAtn2f8+jr3AvCGla7Z/J5RjPI5+5yVrtKlL9CZPpxKH0/SjoO1vMXzPM/HEdbQW8ITTOAzoBuXcnpBK0zPJN0GkJkm3mAaWwCvWmqLP76WcDf/5FPgEH7H7wpaVyg43S+IaGFM5E4Lnr/1fyDn0wN4kpvqoYEqiNMYCOSWAJpxN/Pr35x6YCf60IfrI+nozFAWsSjy0pnjuYfPsn7rxu+4LqLeOIkaXzdyU1amhUPYj2ujmVWa+DmA8pzltzdl7G2cQLo11CnyZI88WGfVGtrF1ZPtANKLQn5tbVcYa1gTWZfZPXbK+y71644NtitXV/bzdKpL6wvQBXXFdQen2G6qyy89eCnErqjx5VzXXO+dxUa9RXcbu8Lus5B7zMYuD2WSp2HgXLU2pxEkm2VqH6NGhnMMdH2lDjDSVd92pRlfb3YtNrTIxC47XZc3SrsWiV0upuk+Z8v1S/dym0FjWhdeZ2So1DRuN9DVkVc4LVSq/u0yI067BKEwCk5f2Q5gMMOMr72WrQLPD2a4sa6/hzSzNJRdYcRplyBEoaD0lV3DGKr363jY5wpFK44HoCMnMzVA9ymhuqClq2swDwXoKq5drd0lsmfmSC8M0BSvXQ4vscxAKtguc10K0xbpUrPrXywkszut8Of4OG9l/eKnq/7tOpoywC/O7NNX9vUZ2zO6TnF2YM3hEaP6i6Pr/wVKPWylqzh29XbrUrZ1KEfX6ECpR7WUWV37BGsr/HUNjVFXqdmVu/Uq+DmWsq639bW/85WYbZTu827ZJQCnNdumNd0PR9fKGHWVql3fBUrNYQ3NKJm+X6GJYTtwyoNfJ8MFuliRiwL2sgrjXIaS2w3l8EsrXfHbtQ7Yyf1thnv0GrdaaQvCTtPZ/BbY6HPWzq4/cKzPmVrgTW5pAnY1Za6jM+X6+Fx+zUURPk7Ki58D6B9jGIfGqKvYdtX1RmwZowOwIzi+7OzqR7+As9tYZbRStaspcwx7uMf96McdliNnQ5EJQZKMX6msoSlVuxqeH+NWKA5AEBKMXxXgVl7zOaOAczjQIoxbeAP/mYX+wL4WuuK3axPQlWv0b3W9+iZdXsUhOL7s7PKPrw3AKitdpWpXU+YSyriR9gBM5M3I33Lk4OcAXgrslT/BKozKwI9Fj7VyAMWxq7frAHL7aePgTo4G4CYmGEgHx5cdwfFlR6na1ZR5HBijHcCbxUidhVUB7LodCvlctDAKtavweQ+X6H2vQKld6cwO7EB5zidMwXaVFqVqV1PHGd/3s69EO6CWWtoYpa8M5KFmsjznl+C39id6P46zfDrIFL9gO338tJENN3Mz4Q1hZqWJO7kpREIBN3BbI7TrBXp4/stM+rbPcQ49s36pyxmZuurfro76OH/826evDMQBZJL7WW/wNwqTGauPOoXq/sjwAW1vJGU2RcV24SLgJrFgSs2uDgEfYds+x05WuhrGrrD4N01fGUgvQDQWuw4gnKOLaIcgFJS+xAFEZSJ78x/WBcqs4WE68yEqQmtDMSnVfvdgu6zru7FRanZFSF+5MwIJUTlX1xDfZ/cGtkQQQpA2gPhwpj7bsYHtEARjxAHER3YL7+MNYoUgWCBVgPjIjMqF/CrKZ5qCUB9II2Ax+JhzJPsLjQEpAQhCgpESgCAkGHEAgpBgxAEIQoIRByAICUYcgCAkGHEAgpBgxAEIQoIRByAICUYcgCAkGHEAgpBgxAEIQoIRByAICUYcgCAkmOAJQXrQi21YwqsRQ9mBLyJqMGEXlka4emsImdkvmJbAIGBbFrLQ87szQ5z5Z5edtfzXGR8Ub6nnHf6B1RGsjEZjeI5NnY6siFWf8tt6qIXKYZ0a5v4+WfX3vcZvU2qTWqJuVoer7tbXBm9bqe7qD+pJtUStU48WqGMHdbb6RCml1Fw1WrUoUMtFqo6Vqq/+9UB1i2qmmqlmVrGVplfGr+P0r7NijkGbrbSfY1PeytVINUV9qJR6J17NfieGqo0qk3+rw9Xh6gOllFJ/tQzGy3r1nrpVHRfR8NZquHpKLffoLSzh/FFnfS+vqxOs9TybpWOlulYdqK5VG5VSS1SPJuMASvU5Ns1tCzVM3aVWZMS7mQNIZVwzxl/S78R4tVEptVH9RQ1TVUoppWr1ppRSky1vZIHalJVB3osYNb1ysu06dWMBeupYrVZ7XICdlq5qiVJKqWdUH3W6Wplj2xFNxAGU7nNsmttuObGzXj1sdGWFUmqqGq/Gq/FKqfH+kn5tAOOZwQOcxCfUMoOL+Ltbl/2YUcyzrGfsBXSmD6fShz0BWF9gjSWbtbzF8zzPxxHWTV3CE0zgM+BXnMdJbGHdNLqMnowHxgPvcC9PcoR7bi6nWtp2LwCb8V3Gr+/opSH/Y2lbnOwFdOFgDqYfvQHb1Rj9WcFSnuYZljZgC0fp0Vbv1/A2L/AkH/KNxdXTqQRgHLX+Qv5TgjmZIH1xB05gf2AGz1mYkJ+d6EMfro+kozNDWcSiyMsl/5n7+Szrt26cGNE66M4oduRzZvN6RE2lS1d604frIunYkT/yAIv4MSabmhZtuJRHeIc11ldWMJeB2gEoxnGFn2C2A+jklgmc9t583qMTsCWwgp8MjMlcDy27Vfwnq9Xg6+zLvzqLjUPoAtTdn2PPFnr/vZVdu7hrtzprua7N0Gtj104Z9mSznq8tdPmzg96n7Q5676bXOWjG6sBeEkffD4HJ1Xl+wbrM0leYXeleEyedrPTRspPe/+Qrlb4zp8zqlyri0VOXvn8EvvXVEvbcKpjLWKqAzZjDrZzvI5fTBrDYUyfeRW2mNstbc/i3lhkXWhc5R63Nqcdks0z1M6rXjFE/GOgaYKTrHLU+NrvOVetDtX1lbNfPoXYtN9SF2lx19tlOcC3epN5S2wVqcdLE0ECpWVpqfIy6gtNXsK5BnpisUu19tezkabNZmUfu12qDjqdN6i3Vrsh6dvFoqVZtcs4fYfjcKrLSTF8/Sb9IVUqpH9SBIQ9ofOADQk0PTcwO4e3u5rpOi1FX47ULdZlaZ6BpiWqumqvmAXoazgEUrmuA5w6rQrp2d8nIuplZ8zc62yql1OuR9PxgqCdIy/GeF02wlgql1BhVoSpUhRqjlKrwk/SL1DR+LsDsAQ02SH4O36qyQF2DLHR95lNuSZJdqEcMNdWqI5ucAxjgyShh2R/ln+l+Y5zh4tSTqaWuFODN/i+HaKlQdZnee5yzBY8EbMmzjOShQBl/TtX7n3kQv0HHLTkegDIO5eEAXSe6uvytacUQAHbkFN1inly7Bms5E56ghbFsY2AAz7l39Bb7G/RULGV/5tMOgHa8x+6sAn7DA66e1zg4Fj0vc0ionlwt3wLH86Cr5T8MjKv/xc8BnMPfaAm0ZBZnck9Bujvq/QXcHSD1GMcCsGdggnaaWIJ1zdZZrU/i7Rqq9z/xz4zff+lZsfhT3QwK53J7oGWNiczsf4BhRsnNdP2ts3+4npepMFqK3aulI++xOydyq3X2T2Xt8+LnAFbRgbnsC8AkWnKzQYDZOJkjuO/SaT0PHitvpsuJluAx/Umwaw+9/0OG8z6S37nH77APMziRZkBbo2RZqnhj4hCecdP0QqO3v0Nm1l3KVm6Ge8M4++fq+ZAWrp55DDKO50wX8DmbZ2gJt6YGmJD1f178qwBrGei6gIl05H9DAxVKhzK99w4mOpJHPYn6oNgGYzU053E8jpMd7v5qvzirN9Nt6/76BgdG0FPm/mqWcfNr2dpaSxV7ecKuocpPMKgNwOsC/ocdGGEQsFCqZGZ/20RdygzI89sC9ivgDpeyP295Mj+8WVBMLWV/3vBkQHjZMvs7WhwXkMbGiVSZiQUPel3LQGbp4+FMa2KNRUmi6Wb//Awp8A6X8teM/48pWM8+nmL3y1QUpGcp+3uGFNmWIYwIG/W+lt+5tcjhPKfHyQX3HQilhjf7/4d92eiOx2yqvMn2BV13JNdk/P92xhvYhqW64RfgkILbWJa6zbkUI/ubZeUz+Z6xAAzgWY7h+/jNEIqIN/vPY2CD2lIMbuEtoDkAl+uB5+14mz2tvxTxxhRaj9OZZ0/dVVEybjxafDF7l1/Iaq4CYACv6VYBoZRZrvsByrOy/xEZUh1pCrzo6RB9iI/dFnhbF+CNqZfZLac/v0li+uHr1YzWR7vxmuE1S/S+V6CUWRFLdNnpWq73N2S80/bkcz7zbE7z2Sv1ZlecuvLxvSeztuNti4pAZvavYH+PnvciWFTimNfmJ7OGmWwB7MZuRlc4M7uNYzR+/dZb00Z/jxecCKtdXWexMa9ELdtSpsOZn3i7/s912N4ibRv9l2nfhzxbb3ZVu7qix5dD5ktsFbu7Gda8FHAUj7p5Id1fnz2kZw/f7wkbN8bjq1GooVnfqo0PHI+8u9FY9E1qk9qk3g8Z25w7c4wfteqDkLHWSbALdb6hXZtC5/cr1fjyT6vtMkbTbx+iB3WUZ5R9pecOdgn5wi94q7tXu+uKocV3s5v75iH24Qdj6ff4o7Hs0SFNHIu52FjXUSHnk2AXLDVoNFrHw+zKR/VoV5zx5c8qq4rAUcz2DPr1trUvzagIvEv7gi0qXbI8QvjXWn3V965PGh/qYXZXL3k+qMz/5njCcI7ZXdSrnrDz8a36p6Gupm7XcZbfsTXG+ApOq6alAO/b/9U8MVV4KaBRlAD8pwQTBKHJIysDCUKCEQcgCAlGHIAgJBhxAIKQYMQBCEKCEQcgCAlGHIAgJBhxAIKQYMQBCEKCEQcgCAlGHIAgJBhxAIKQYMQBCEKCEQcgCAlGHIAgJBhxAIKQYMQBCEKCEQcgCAlGHIAgJJjSdQAVetbCuVm/z9W/VzSEUYLQtChdBxCVXlnTn6YCpVMeyUmhulNZurtbWRIsnfLYmgq1u47BKJReECwe3Tahw8EoDtbHBxjpPsDKEu8WvK6Q3ZMvPJ2EW2KXTgp/OuYxuHv2iaa7zm8H4B5WsA7ozUkZq7XnUgZMpxrYl9HAmYbS0IHf0zNwbv2OwFQ+BaCc4fQIlC7Tf9nHYcxnMmfQmXdj020TepqZlANtmG6kezr78a2xJU58d2EkHVkcIJ0d38G6nXSy0Ui6zpLN6choOgRa4rU7PJ2UUejTCZeuZgqjmMJn2SeargMAuF9XILrT212Uyp9pVAIwidHcyVuG0t052l3xzp+ZvABAOf34MFS6ENYwizMs5FNFsKErf+VKLqGHkXQPLrFYJsSJ70MYaSDtxHcFww2knXRiJu1YMtBdfs1E2iydFIsaHmQUD+au7F26DqDSZw170+WtFXXr2H1EH4uQ72M02xpLf0SXEIla/QdQzS4WltixXv8FsyUAv2YCD+qkGQ8tgJX8gdf5MyuM1h1eyZ+ZyJdsAjYZh+ONzUIlvHjTiR12V4anEzu8sZZ/lcVMfFJHsANoQQedDXOKDkXDiaZ1AHkXZNwBgJ/0f98U3aL8pPT+fb4yvmYA8B1VxrpTATKF0o1fAw/yFmNi130J1/EUKxjBUwbSV3AZ/yhSY24qax8nffV+bytLoMbgydc7wQ6gJ4v0Uf63cXF4012MeVWeNVkH8wQtSPv4hRxWj3ZlMkHvK43LJBcwEYC9QhPChJDzUbhT74+ycFymfMIlTGa8ofS7XMGtnMay2O0obgxOtJL2WhL+5O3ozUt6XzClVwX4lF+6LqAd73qWeYTMVdwXcliDvf9hrH6Y7xtfMZ0qUkw0aFhzdKeKkJB/zyd0404mclLsumEKX/A0hxtK38YJXMYVRbBjrCerVcasewwLacvDzOWKEN3el0OKCZZNqsG8xDyu5EG+oYyrmFfoXZaeA4BPM1ZmX0JP1wUM5T43+7/FgQbr3xbCZph0j1ZZR3kN8wxLUua6y5lLP6sK2gfMBdYxjZ+NmrxMcWrET1NXPQumFhjPXM7Aps5uhu3TKWceBxvmhoVUAhMYy59CZe2ssOM83uFCxnMl23FWqLRPi0VpjgPwLsvchiXaGXiz/zyr7N+VZyg3lu5pLAnQg+cMW72LQTnl7FrAddO5gdMtio5lsTqLOiq5rSSGdJXTxTIeL2El14fI9OQFi3RnyyKu5i+cy3ncxtJClZRiCQDSLsApBbRhCT0ZmJH9Bxll/xTpltL+DKY8tCMwBcCxjOVe3YkULg0pDqNHaNdeKmsfJ+mEu8lS97P8mY5uG48fKf3WSDGR5QaxYs+lnOS2+QRbkrmPk7ROOwewnouZwi95M0CmCwMZ4lbnzC0xlb6Uk5nIR4wNlSwjBaRYSE3miWI4gOvY0UDqEWYHns92Aa0ss38NmQ0wNcbS94a+7bJ1h/fsm1vilQiXBLjdSMrRt1ofrzCS9tq92keuTrom638T6e+4lLssLTHVbUKd7tsMdTu8Har7UwpNg+HSaf7CP4x6c1JMBCZSxbzME82yqgWZmbc1x+ijme5vCniERwMCWxQyQDLN5Qatxbu4LqAO07c/pDyNLuFdMHXSlUXUbSLtLauYlFsap+76siScFGWkmMBYqho8Bsvd42rDeygzdHYVQL60nTlYWS1WJlyusq/zbouMdIwP1OFsu6ivM66qVC2MrpNNNpstpZRKNbgVDbCVZiNgHUv5pWckgPnbXxBsqKJZKQ7TKT7FaAMYS2cIzajhNag0yzmNZ/SxZH9BiJXsNoBjaK2PNgHlXKP/G5Yh9bZx9o2DXg0yHlEQEkC2A8ikNLJeaVghCE2QUm8DEAShiIgDEIQEIw5AEBKMOABBSDDiAAQhwQT3AgiC0KSREoAgJBhxAIKQYMQBCEKCEQcgCAlGHIAgJBhxAIKQYMQBCEKCEQcgCAlGHIAgJBhxAIKQYMQBCEKCEQcgCAlGHIAgJBhxAIKQYMQBCEKCEQcgCAlGHIAgJBhxAIKQYJqWA/iU163k3+d9Y9mtuZCtDWWvRDGf9ij2D5Udg2KMZx9GH72qY8rQlmJSGvFtG4ON124bLkPxMu1RDAgSa1oOYAL76GWQTTiMXbnZULYbs7mR2UaPdmcuZRhP8zWvMt/YGlM6AFPBs+x0w1Ea8W1PY7XbnHIu5zSe5WuqmBcombVcsHeZ5PAlk3srpfp6jnuHSjsSfUOle2YtJx5sSXrrpGrVHcZLI9+olqttDGW/Ud1Vd9VdfWcgu5u6UqFQFYa6y93rTKQrlFIVSqlDQuR65VmSfYyFfMrAlhZqubrN8C6bqevVZ6qZofRKtavaVe2qfjCS7pEVk2FbW1WjrjWURd2palRbQ9nvVDfVTXVTq42kd8/aB23e53NPqHQ3dZ1CoQ4Mk8z+IZ28co/zb4copQZ5joMTpVdiUKj00Uqpu9WF6lp1rVKqKuRGUqpWb2mCnUsqK7H3CpQ+yCpr7GYlnW1JsBOwsXugUmqSukpNVko9qa5WVyqlHVOw/F/UX9Q/Qp98tiXnW0mPCZQ+0Eq6h5W0s7VVbYzk0rKm2d92213bbOIAnOdztXpchbmAPkq5WT/kNR59efBTeA6APkbSfXhBXxXGEr7kRpYA1wIXhEiXATN5G2hFB35P+1Dpm/RxG0bSkcUh+v+hV4/fnREhhe8OwCRW6NWVh4dIlwHTqQY2pxNn0DGwtlknDV0M7L6fufRjFAv4C3AgSwKl0/IA3emtQwmy5CkWAeuAy9jOQPodANZzaYg0wHz+pY+uCZHuArzAS6Tntx9vUDXqrwvFfY3WuHak99IpIJj9+S8AO/OJgfRypjCKKSw3kIW653MPZ3BbgD3bAZM5mNWk474sQGeWR7ArAaCmKKWmKtSpSqnJoV5sslLqVIWaqpSaYugld1RKPRQqVaFq1WCPrxwYIq3Ufvo4vORykFLqIH18TGic9FdK9TeOQa/EAKXUAGPpMLudWOinlLo6NP5MYi3bkhvc/55Vp4VKX6+aqWaqmULNUcMCpQ9USo13/wuTPjRDeq4aEWp7W3WnUuo+wzJAWvpOVWYk/Qs1SSk1SXUzjMfBSrnpNnjzPp+wdFWhlFK6EhAim68E8AugnGo2h9ASwihgJD04iGmcESILZ7AZM7mKcqYxKlQ6zf18ayTbjPX6qFb/BeM002zSf/544+F7AzvqZxnzMLudWNgM2IEBLAt5pyv9Z057BgDNWMZgA+kO9AdgGYeGSLYAuupGunDpjUBXBtAMWMZAA0u+4UHOZhLfGsg60g9SYyS9lvsYzX1G73+A9fovjAr6An2pDWnSq+MrLmYiX4U91/wZ/Ej+zSDDgEZRwUF8wkgj6ZHACKYZSsOZ9Odsg2wnBDGCEcTvltJaMdRcOtKNj5Qu+k/AtCoCV/JX7gt1nz4O4EFgBsOMAppCNz6hG1MNM/V0RjDdSBJacQ0vcreh9FxDuUKkK4soXTy7HTumMY3vrEIxYRrTgGastpDG0I5pOo2Y625mLN34qGIvKpjAWF4yzP7wHtszhy8ZGyyWzwFcRiuO4t/MMAhmKiOYyiimMBKM3+umXE07/sdYOt08pih33wfh0tDVSHoay4B0s56JdDXNjKWLZ/c0qilnBNXGBUe07mmMDKkyYKnVVrqyaLobI1W0BhbwptVVV/ECZwaL5HMA+3EnT3IdlxBW591TZ38YxSZG8/fQ1nSbOvKvOZ+/8wpQzt2cFZogp+lEU8EIgxDMpZsB013psCxtJ21niY20Y0ed3GQe5Flf+fXAvqynBbAXFZSHxncL9+geHuD5EOk6W4PtgOYZuiczi2eMpafyOI+EWGLb3lEa0t58s5uB/GbAXCYwNjiEfA7gG8YB1zEkNKB2wH36+J+MprOBAzDnOuB5+gP9GGyQIAU/yqlgC0axPDDjwfWe45pQrR0ZSDoDnsGnoQ6gXDfrmdgBHdyReqNYHugA0tKH6AbREVSHOoAyUkCKhUYNe6UjDSlgM45mLPcalpCu5LTgLvFsB1AD/JaVwHdcp2tt/qwCvtbHn+m/MFZjVlfrQQp4OsMyf2qytAaHsDpLX7D0N/qvMOkaH7m6s8Wx22vHcIOSyCscBBzM9YxlAT+E1DVrgNGMDtVaJ21iQ5qVwJlhRVeXr62kAfoyEZgYOkg2U3qhUZZLFaTbRLqGdCMgwL0hcbka+BKAbxnHHUGizXJKB+1Z6R63Dm2yaePpTCkz9GNtMzKIPz3YmfRAE/g09P3fzdP10i20G8ZOemc+LlA6vNxSPLsdO8opB7YAXuEHX+nO3MnvOYXrqTBKvL3oAKRLAPAKawOlU+5glDA7APrQ3u3I3ZL5IamwNx2o6xKtMmhmTH8eY9puUCrS6TjcDPRguiC8aWO7oBdFrgMQkkmKBfrItKNJaAKIAxAc0m+YGsn+SUIcgCAkmKY1H4AgCFaIAxCEBCMOQBASjDgAQUgw4gAEIcGIAxCEBCMOQBASjDgAQUgw4gAEIcFEnxXYFsflhM/aJ+TD+SZchnAKMZC/BLDacoaVSlZZSJ9nLHkFivl0QnGQlT3FwfQu7ZZ8KmSBqHMN5dLYPR2hNLFLJ5+6n3aFkN8BXEZ/i6WTBjCAywxlu/EEN/OEoexfOY1n+JJX+Y+h/uJNCmlzl8VkFx5nIo/T1lC+VOwW6pOrSXGYkWTe2cLbq9VqguHM5qjb1SrVzlD2e9VT9VQ91RID2W7qCoXCnZM/fGumtlCo1qq/2qhSqr1q7iOXuVLNmNjvsjxrH6f0Rr1I2VeGttjYbb5lr/WTMpIeo0wWnMu+0ky3nSXFkk7lOY5DN8ounbRXa9T1JjGc3QZQ91X4GMYAvQMn+aqTTk8i0ot3A6T3YDHwget5gr8778Ui4K/u/8HSdZak2xaOYgk/+bYzlAH/p+cyujR0LZnevEMf/sytrGI33qMPiwKk+/A2e+rjbULvMsUC9nKtCpOGulabTiFyju6/cBOr6M07sX7nX0Z6/SPYnB78lm0DpVsD0zmF5sD2/Mz2LGKjUTidgK1CLZmuJ2HtzikGKzE9xIdAM9pyVoj0dsDdOp1sz2gD3WV5jv2l7+YbvSpA2EfYqawivX++TD/1KvZitclTz3YAZdQtVdWR0XQIdAB10s5SVUEOoCMwlU8Bk0WzOgD3sIKNRtJlwIMsA3pyLADrQ5oZ/6GneLo0UMqxpAOLeB/YSf8fJl13XBYoXYZNonEebvZxkO4aakjP3his2577dQzuQA8+MpA+BdiB2SzVi8mF04WHqOa9UDlnotT9Q5ecq6aK8/kKgArOCpFewifcqnNAhfEEaOY8YDz3cRmm+bJM/y0lPYdgWbDifL0ATnQONLrlOmmTScFn6HntzebLvd9KeiYv04UFjOYewlb7scVZ0/AkQ+k5AJwWqw227qK++IK+BlLXAvA4cLyx5lnAycYrGuzPLaEy1W55y4Tl7GwhXWzs8qUh9d8NWEy68L9ug1dYN1lv96h1iOQLTGEi3zOFyYxiasiMbHOYygS+5n6mMsJ9aI2BVIZDqQqd4TG9HGwtH/FFiOQyKtmWd7gWOM4zY2Iwk9mPI5hvKH0atxrJHaz3m7OPkXx7nVJ+ZSSdytoHU2dBg83DFOQA4p7hvJjzq9eyic3Zmb24jnI246fQK+qSyximh0T/GWzGZP5quKbhKJpxH1dTbrEEWsNTnlXLvJzxIVc479vK0BX5qhkInMpMxvNUiKzTL3U6o7jGMyt0kPxmPMDveIQHmBUineKlUI2ZTOI4C+kJ4SIe/uY5Nm+hsV/FMYCmVALYmRvYmzWGcxOPdevSEwyK0nZrGtqugFgKVGdl46rQK9IxqPSaSWHsx0xWczhH8xEX6kmr/dmZqTzEX4w0wyy24wrG6Tl2gyij7smDySJuF+qF5PcOzdxeR5iyli4LtaQoNBUHsA0wiLsxWdAiTZVl4dxmTUOYZiVdGlRaytvEYCf+zXyeZjxvcBK3hziAnXmDKv5gYcuhBlNlO9g9+Y91lcVk0LyNXvv4LgpN41uAVq4D+NjYAQj1RyeeAj1+LWSxSiDd+Hc4K4z1n2iR/W3oytwiNgOOKJpmC/KVAFJZ+2AaXnprNrE1zbmZ7rRnk6Fu9FhHU2nzNQ1tpVNZ+4aTLha7k2Ikr3IE6YavoHJnLRXsxfHG2b8W2FN3+aaMrvBKVQZKdqOCY92qYrxUMJUyK92prH0cknmXBpuQ9b8/pSC9NdCbk4ALuMBQd5q6hbZNpE2XNKvTaDICv4aGj8FCsNO1inSbQg1pi4KvrgGLdSAdnd7/zaWDm97sdGdfaWdJXNJ2evOsC+DtDArvnGh46bQDeIzzSK89v8lAd4oFniYY0y4Y0yXN0ngXTQsivXBXmurQhF9MaTvsFmt1YiNFmYElpovM4ep0aNgU6yU8foplidVTT+rCIClZ/0YQkusABEGgqfQCCIJQEOIABCHBiAMQhAQjDkAQEow4AEFIMOIABCHBiAMQhAQjDkAQEow4AEFIMOIABCHBiAMQhAQjDkAQEow4AEFIMLkOYDcUuzWAJYIg1DvZDqCCi0mv4SMIQpMn2wEcxwiKucauIAglRLYDGBu6yIMgCE0GaQQUhAQjDkAQEow4AEFIMOIABCHBiAMQhAST7QDKSQEpz9ICgiA0WbLXBZiqlywMX/NdEIRGT7YDKGNPABZbrIMnCEIjRVYGEoQEI42AgpBgxAEIQoIRByAICUYcgCAkGHEAgpBgxAEIQoIRByAICUYcgCAkGHEAgpBgxAEIQoIRByAICUYcgCAkGHEAgpBgxAEIQoIRByAICUYcgCAkGHEAgpBg/j+JZ4xw0y8BOgAAAABJRU5ErkJggg==`;let t={width:512,height:512,0:{"%":[306,455,10,12],"-":[260,459,9,3],".":[299,28,3,3],"/":[328,455,10,12],0:[352,455,9,12],1:[7,482,5,12],2:[375,455,9,12],3:[398,455,9,12],4:[421,455,9,12],5:[444,455,9,12],6:[316,19,9,12],7:[354,19,9,12],8:[392,19,9,12],9:[430,19,9,12],":":[259,20,3,9],A:[453,19,9,12],B:[491,342,9,12],C:[108,385,9,12],D:[131,385,9,12],E:[154,385,9,12],F:[283,455,9,12],G:[177,385,9,12],H:[200,385,9,12],I:[499,385,5,12],J:[223,385,9,12],K:[246,385,9,12],L:[269,385,9,12],M:[292,385,9,12],N:[315,385,9,12],O:[338,385,9,12],P:[361,385,9,12],Q:[384,385,9,13],R:[407,385,9,12],S:[430,385,9,12],T:[276,19,11,12],U:[453,385,9,12],V:[476,385,9,12],W:[7,428,9,12],X:[30,428,9,12],Y:[53,428,9,12],Z:[76,428,9,12],_:[475,28,9,3]},6:{"#":[239,82,9,23],"%":[65,20,38,23],"+":[177,144,32,23],",":[239,38,6,9],"-":[9,215,32,5],".":[82,224,4,5],"/":[227,145,20,23],0:[9,82,38,23],1:[80,82,9,23],2:[121,82,38,23],3:[177,20,38,23],4:[121,20,38,23],5:[9,20,38,23],6:[121,144,38,23],7:[65,144,38,23],8:[9,144,38,23],9:[177,82,38,23],":":[59,210,5,15]},8:{"#":[496,155,8,18],"%":[216,198,24,18],"+":[7,389,20,18],",":[496,123,7,7],"-":[41,395,20,5],".":[496,83,5,4],"/":[481,198,24,18],0:[263,50,24,18],1:[308,50,8,18],2:[263,136,24,18],3:[301,93,24,18],4:[339,50,24,18],5:[254,198,26,18],6:[301,136,24,18],7:[415,93,24,18],8:[339,93,24,18],9:[377,50,24,18],":":[495,28,5,14],A:[292,198,24,18],B:[339,136,24,18],C:[377,93,24,18],D:[415,50,24,18],E:[330,198,24,18],F:[377,136,24,18],G:[453,50,24,18],H:[368,198,24,18],I:[415,136,24,18],J:[453,93,24,18],K:[349,346,23,18],L:[406,198,24,18],M:[453,136,24,18],N:[444,198,24,18],O:[7,260,24,18],P:[45,260,24,18],Q:[83,260,24,18],R:[121,260,24,18],S:[159,260,24,18],T:[197,260,24,18],U:[235,260,24,18],V:[273,260,24,19],W:[311,260,24,18],X:[384,346,24,18],Y:[420,346,24,18],Z:[349,260,24,18],_:[263,108,24,3]}};try{await e.decode()}catch{return}if(!t||t.width!==e.naturalWidth||t.height!==e.naturalHeight)return;document.documentElement.style.setProperty(`--mask-common`,`url(`+e.src+`)`);let n={};for(let e of document.querySelectorAll(`.nativeFace[data-font]`)){let r=e.dataset.font,i=n[r]??=u9(t,r),a=e.textContent;if([...a].some(e=>!i[e]))continue;let o=document.createTextNode(a),s=document.createElement(`em`);s.className=`nativeText`,s.append(o);let c=document.createElement(`em`);c.className=`nativeRun`,c.setAttribute(`aria-hidden`,`true`);let l={text:o,run:c,glyphs:i,strip:e.id===`hits`,tabular:e.id===`sec`||e.id===`ms`};c9.set(e,l),d9(l,a),e.replaceChildren(s,c)}})();var x9=function(e,t,n,r,i){let a=new nb({canvas:e,alpha:!0,antialias:!1,powerPreference:`high-performance`}),o=new ff,s=new n0(36,1,.1,100),c=new u5,l=new t8,u=function(e){let t=new Cu(e);return t.colorSpace=ll,t.wrapS=go,e.complete&&e.naturalWidth?t.needsUpdate=!0:e.addEventListener(`load`,()=>t.needsUpdate=!0,{once:!0}),new d_({uniforms:{facade:{value:function(){let e=document.createElement(`canvas`),t=1100;e.width=2048,e.height=2*t;let n=e.getContext(`2d`),r=19461,i=()=>(r=Math.imul(r,1664525)+0x3c6ef35f>>>0)/4294967296;function a(e,t,r,i,a){n.fillStyle=a,n.fillRect(e,t,r,i)}for(let e=0;e<8;e++){n.save(),n.translate(e%4*512,e<4?0:t),n.beginPath(),n.rect(0,0,512,t),n.clip();let r=500/59;function o(e,t=0,n=0){return`rgb(`+Math.round(e)+`,`+Math.round(t)+`,`+Math.round(n)+`)`}a(0,0,512,t,`#000000`);for(let e=0;e<110;e++){let n=t-(e+1)*10,s=i()<.14?.6:i()*.31,c;if([7,8,41,42,75,76,107,108,109].includes(e)){a(0,n,512,10,o(6));for(let e=1;e<10;e+=2)a(0,n+e,512,.86,o(47))}else{a(0,n,512,2.4,o(9,4));for(let e=0;e<59;e++){let t=6+e*r;(!e||i()<.25)&&(c=i()<s?55+190*i():0);let l=i()>.14?c*(.72+i()*.28):0;a(t,n+2.4,r,7.6,o(0,75+165*i(),l)),l>0&&i()<.55&&a(t,n+2.4,r,i()*3.8,o(3,68)),a(t,n+9.5,r,.5,o(16))}}}for(let e=0;e<59;e++){let t=6+e*r,n=115+i()*62;a(t-1,0,5.1,1045,o(4,2)),a(t,0,2.6,1045,o(n)),a(t,0,.74,1045,o(252)),a(t+2.55,0,.9,1045,o(51));for(let e=0;e<35;e++)i()>.48&&a(t,e*30,2.6,29,o(n*(.72+.31*i()))),a(t,e*30,2.6,.75,o(20))}for(let e of[7,41,75,107]){let n=t-(e+(e===107?3:2))*10;a(0,n,512,e===107?30:20,`#000000ad`),a(0,n,512,1.5,o(154)),a(0,t-e*10,512,1.4,o(113));for(let e=0;e<5;e++)a(0,n+3*e+3,512,.65,o(43))}a(0,1045,512,55,o(14,45));for(let e=0;e<20;e++){let s=6+(e*3+1)*r;a(s-10,1050,20,47,o(0,90,52+i()*125)),a(s-10,1067,20,2,o(13)),a(s-10,1082,20,2,o(13));for(let e=-1;e<=1;e++)n.strokeStyle=o(231),n.lineWidth=3.4,n.beginPath(),n.moveTo(s+1,t),n.lineTo(s+1,1073),n.bezierCurveTo(s+1,1058,s+e*r+1,1058,s+e*r+1,1043),n.stroke()}a(0,0,6,t,o(124)),a(506,0,6,t,o(145)),a(0,0,512,4,o(206)),n.restore()}let o=new Sg(e);return o.anisotropy=4,o}()},cladding:{value:tx(64,64,(e,t)=>{let n=U.smoothstep(e,.02,.13)*(1-U.smoothstep(e,.27,.42)),r=1-U.smoothstep(Math.abs(t-.69),.04,.13);return[.7*n+r*.2,.16+.38*n+.13*r]},1.24)},environment:{value:t},guide:{value:new J(0,0,0,100)},size:{value:new J(v8,y8,b8(!1),b8(!0))}},vertexShader:`
      attribute vec4 pigment;
      varying vec4 paint;
      varying vec3 P,W,N,L,rayLocal,up;
      void main(){
        paint=pigment;
        P=position;
        L=normal;
        W=(modelMatrix*vec4(position,1.)).xyz;
        N=mat3(modelMatrix)*normal;
        up=modelMatrix[1].xyz;
        rayLocal=(W-cameraPosition)*mat3(modelMatrix);
        gl_Position=projectionMatrix*viewMatrix*vec4(W,1.);
      }`,fragmentShader:`
      varying vec4 paint;
      varying vec3 P,W,N,L,rayLocal,up;
      uniform sampler2D facade,environment,cladding;
      uniform vec4 size,guide;

      float hash(vec2 p){
        vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));
        q+=dot(q,q.yzx+33.33);
        return fract((q.x+q.y)*q.z);
      }
      // Evaluate the cut in the original local frame. Each fragment looks
      // into the exposed bay until it meets the next slab or partition.
      vec3 interior(vec3 p,vec3 ray,vec3 normal,float grit){
        vec3 scale=vec3(12./size.x,110./size.z,12./size.x);
        vec3 q=(p-vec3(0.,size.y,0.))*scale;
        vec3 cell=floor(q),f=fract(q),d=ray*scale;
        vec3 farFace=abs(step(vec3(0.),d)-f)/max(abs(d),vec3(.0001));
        float depth=min(farFace.x,min(farFace.y,farFace.z));
        vec3 inside=clamp(f+d*depth,0.,1.);
        vec3 edge=min(f,1.-f);
        vec2 offset=abs(cell.xz+.5);
        bool shaft=offset.x<3.&&offset.y<2.;
        bool hall=!shaft&&offset.x<4.&&offset.y<3.;
        bool slab=farFace.y<=min(farFace.x,farFace.z);
        vec2 uv=slab?inside.xz:vec2(farFace.x<farFace.z?inside.z:inside.x,inside.y);
        vec2 border=min(uv,1.-uv);
        float ao=.28+.72*smoothstep(.0,.23,min(border.x,border.y));
        float room=hash(cell.xz+cell.y*vec2(3.13,7.78));
        float lit=smoothstep(.44,.84,room);
        vec3 tint=mix(vec3(.52,.72,1.),vec3(1.,.64,.31),step(.37,hash(cell.xz+cell.y)));
        float lamp=step(.24,border.x)*step(.30,border.y);
        vec3 wall=slab?vec3(.095,.114,.14):vec3(.15,.18,.21);
        vec3 rgb=wall*(.28+room*.62)*ao;
        rgb+=tint*lit*(.10+.24*lamp)*ao;
        if(hall)rgb=vec3(.20,.21,.22)*(.58+.35*ao);
        if(shaft){
          // A dark bank of elevator shafts with pale concrete core walls.
          rgb=vec3(.006,.009,.014)+vec3(.028,.039,.048)*lamp;
          rgb+=vec3(.13,.15,.18)*(1.-smoothstep(.04,.11,min(border.x,border.y)));
        }
        float floorEdge=1.-smoothstep(.035,.079,edge.y);
        float divider=1.-smoothstep(.018,.054,min(edge.x,edge.z));
        float column=1.-smoothstep(.068,.113,length(edge.xz));
        float beam=max(column,max(floorEdge*(1.-abs(normal.y)),divider*(shaft?1.:.60)));
        rgb=mix(rgb,vec3(.23,.24,.24)*(.63+grit*.47),beam);
        // Heat is restricted to exposed edges. Keep the slab faces dark.
        float boundary=max(abs(q.x),abs(q.z));
        float shell=smoothstep(5.72,5.97,boundary);
        float metal=max(shell,beam*.54);
        float rough=.54+.46*grit;
        rgb*=.64+.52*grit;
        rgb+=vec3(1.,.19,.022)*rough*(shell*1.18+.26*metal*metal);
        return rgb;
      }
      void main(){
        vec3 n=normalize(N);
        vec3 view=normalize(cameraPosition-W);
        float north=step(3.5,paint.w);
        float y=(P.y-size.y)/mix(size.z,size.w,north);
        bool side=abs(L.x)>.7;
        float x=side?-sign(L.x)*P.z:sign(L.z)*P.x;
        float face=side?(L.x>0.?1.:3.):(L.z>0.?0.:2.);
        vec2 uv=clamp(vec2(.5+x/size.x,y),.003,.997);
        float roughness=.52;
        if(paint.w>2.5&&abs(L.y)<.99){
          vec4 detail=texture2D(cladding,vec2((uv.x*512.-6.)*59./500.,uv.y*110.));
          vec3 t=normalize(cross(up,n));
          n=normalize(mat3(t,up,n)*(detail.xyz*2.-1.));
          roughness=detail.a;
        }
        vec3 refl=reflect(-view,n);
        float edge=pow(1.-clamp(dot(n,view),0.,1.),3.);
        float sun=max(0.,dot(n,normalize(vec3(-.75,.53,.62))));
        float fill=max(0.,dot(n,normalize(vec3(.4,.2,.9))));
        vec3 channels=texture2D(facade,vec2((uv.x+face)*.25,(uv.y+1.-north)*.5)).rgb;
        float grit=hash(floor(P.xy*188.)+floor(P.z*202.));
        vec3 rgb=paint.rgb*(vec3(.105,.153,.205)+sun*.42+fill*.065)*(.77+grit*.3)+edge*.024;
        if(paint.w>2.5){
          vec2 panel=floor(uv*vec2(59.,110.));
          float offset=hash(panel)-.5;
          // The panes reflect the same skyline as the scene. A small tilt
          // per pane breaks the reflection at transoms as the camera turns.
          vec2 mirror=vec2(.5+atan(refl.x,refl.z)*.37,.48+refl.y*1.43);
          mirror+=vec2(offset*.012,offset*.017);
          vec3 reflected=texture2D(environment,mirror,.55+roughness*2.).rgb;
          vec3 sky=vec3(.014,.043,.081)*smoothstep(-.21,.08,refl.y);
          float fresnel=.18+.58*pow(1.-clamp(dot(view,n),0.,1.),4.);
          vec3 glass=(sky+reflected*(.65+fresnel))*vec3(.63,.85,1.)+vec3(.002,.007,.016);
          // Glancing light on brushed metal, broken up by vertical streaks.
          float strip=hash(vec2(panel.x,face));
          float rain=.82+.20*strip+.12*grit;
          float key=pow(max(0.,dot(normalize(vec3(-.57,.78,.26)),n)),1.3);
          float cloud=.74+.26*sin(uv.y*11.+uv.x*1.8+face);
          float height=.29+.71*smoothstep(.08,.95,uv.y);
          vec3 metal=vec3(.077,.125,.177)+sun*vec3(.18,.21,.25)+vec3(.16,.2,.25)*key;
          metal*=height*rain*(cloud+.34);
          metal+=reflected*vec3(.19,.25,.3)+vec3(.028,.061,.09)*edge;
          float lip=smoothstep(.455,.492,abs(uv.x-.5));
          float backlight=pow(max(0.,dot(n,normalize(vec3(.84,.12,.5)))),5.);
          metal+=vec3(.074,.19,.28)*backlight*(.38+.62*uv.y)*(1.45-roughness);
          rgb=metal*channels.r+glass*channels.g;
          rgb+=lip*vec3(.024,.043,.056)*height;
          // The equipment floors are recessed behind the steel cladding.
          float vent=min(min(abs(y-.073),abs(y-.382)),min(abs(y-.691),abs(y-.983)));
          rgb*=.52+.48*smoothstep(.008,.019,vent);
          float warm=smoothstep(.12,.42,hash(vec2(panel.y,face+north*9.)));
          vec3 lamps=mix(vec3(.51,.76,.97),vec3(1.,.57,.23),warm);
          rgb+=lamps*channels.b*(1.32+1.52*hash(vec2(panel.y,face)));
          float spot=pow(.5+.5*cos(uv.x*50.265),2.);
          rgb+=vec3(.32,.15,.046)*(.32+.68*spot)*exp(-max(0.,y)*24.);
          rgb+=vec3(.09,.17,.27)*exp(-max(0.,1.-y)*46.)*channels.r;
          rgb+=vec3(.003,.007,.012);
        }else if(paint.w>1.5){
          rgb=interior(P,normalize(rayLocal),L,grit);
        }else if(paint.w>.5){
          rgb=paint.rgb*2.4;
        }else if(P.y<size.y+.008){
          float mortar=abs(fract((P.x+P.z)*19.)-.5);
          rgb*=.5+.24*grit+.26*smoothstep(.02,.14,mortar);
          rgb+=vec3(.145,.069,.017)*smoothstep(.02,.1,P.y);
        }
        float gap=abs(dot(guide.xyz,W)+guide.w);
        rgb+=vec3(.08,.74,1.)*(2.2*exp(-gap/max(.003,fwidth(gap)*.8))+.37*exp(-gap/.023));
        gl_FragColor=vec4(rgb,1.);
        #include <colorspace_fragment>
      }`})}(n),d=c5(u.uniforms.environment.value);o.add(d);let f=function(e){let t={value:1},n=new gh(new e_(1,96),new d_({uniforms:{opacity:t},transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0,vertexShader:`
      varying vec2 disk;
      void main(){
        disk=position.xy;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec2 disk;
      uniform float opacity;
      void main(){
        float radius=length(disk);
        float aa=max(.0005,fwidth(radius));
        float rim=(1.-smoothstep(0.,.009+aa,1.-radius))*.009/(aa+.009);
        float veil=1.-smoothstep(.38,1.,radius);
        float fringe=exp(-14.*(1.-radius));
        vec3 color=mix(vec3(.001,.18,.45),vec3(.025,.66,.92),.14+.48*veil+rim);
        float alpha=.16+.19*veil+.12*fringe+.34*rim;
        gl_FragColor=vec4(color,opacity*alpha);
        #include <colorspace_fragment>
      }`}));n.name=`cut-plane`,n.visible=!1,n.renderOrder=2,e.add(n);let r=new gh(new t_(2,2),new d_({transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0,uniforms:{opacity:{value:0}},vertexShader:`
      varying vec2 st;
      void main(){
        st=position.xy;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec2 st;
      uniform float opacity;
      void main(){
        float beam=exp(-24.*abs(st.y));
        float glow=exp(-5.*st.y*st.y);
        float fade=1.-smoothstep(.66,1.,abs(st.x));
        vec3 color=mix(vec3(.002,.25,.74),vec3(.36,.9,1.),beam);
        gl_FragColor=vec4(color,(.28*glow+.54*beam)*fade*opacity);
        #include <colorspace_fragment>
      }`}));r.rotation.x=Math.PI/2,r.renderOrder=3,n.add(r);let i=new G,a=new Y,o=new G;return(e,s,c,l,u,d)=>{if(n.visible=!!e&&e.tangent.lengthSq()>.99&&e.plane.normal.lengthSq()>.99,!n.visible)return;let{plane:f,tangent:p,point:m,line:{a:h,b:g}}=e;i.crossVectors(f.normal,p),n.position.copy(m),n.quaternion.setFromRotationMatrix(a.makeBasis(p,i,f.normal));let _=2*-o.copy(m).applyMatrix4(c.matrixWorldInverse).z/c.projectionMatrix.elements[5],v=Math.min(m.distanceTo(s),.5*Math.hypot(g.x-h.x,g.y-h.y)*_/l);n.scale.set(v,v,1),t.value=d?U.smoothstep(Math.abs(d.phase),0,1):1;let y=Math.abs(f.distanceToPoint(c.position))/c.position.distanceTo(m);r.visible=y<.12,r.scale.y=_*.019,r.material.uniforms.opacity.value=(1-U.smoothstep(y,0,.12))*t.value}}(o),p=new d_({uniforms:{facade:u.uniforms.facade,size:u.uniforms.size},transparent:!0,depthWrite:!1,side:1,vertexShader:`
      attribute vec4 pigment;
      varying vec3 P,L,W;
      varying float finish;
      void main(){
        P=position;
        L=normal;
        W=(modelMatrix*vec4(position,1.)).xyz;
        finish=pigment.w;
        gl_Position=projectionMatrix*viewMatrix*vec4(W.x,-W.y,W.z,1.);
      }`,fragmentShader:`
      varying vec3 P,L,W;
      varying float finish;
      uniform sampler2D facade;
      uniform vec4 size;
      float noise(vec2 p){
        return fract(52.982*fract(dot(p,vec2(.06711,.00584))));
      }
      void main(){
        if(W.y<0.||W.y>1.45)discard;
        float t=noise(floor(gl_FragCoord.xy*vec2(.06,.97)));
        float wave=noise(floor(gl_FragCoord.xy*vec2(.022,.39)));
        float north=step(3.5,finish);
        float y=(P.y-size.y)/mix(size.z,size.w,north);
        float x=abs(L.x)>.7?-sign(L.x)*P.z:sign(L.z)*P.x;
        vec2 uv=clamp(vec2(.5+x/size.x,y)+vec2(wave-.5,t-.5)*vec2(.13,.038),.004,.996);
        vec3 panes=texture2D(facade,vec2(uv.x*.25,(uv.y+1.-north)*.5),1.).rgb;
        vec3 rgb=vec3(.025,.069,.12)+panes.b*vec3(.9,.43,.09);
        if(finish<2.5)rgb=vec3(.035,.036,.04);
        gl_FragColor=vec4(rgb,(.21+.39*t)*exp(-W.y*2.65));
        #include <colorspace_fragment>
      }`}),m,h,g,_=!1,v=!1,y=0,b=!1,x=!1,S=new t9,C=t.getContext(`2d`),w=new W,T=new t9,E=new W,D=new t9,O=0,k=0;a.shadowMap.enabled=!0,a.shadowMap.type=1,s.position.set(0,3.8,17.1),s.lookAt(0,2.98,0),o.add(new _1(0xd0edff,6647214,2.15));for(let[e,t,n,r,i]of[[0xcceaff,4,-4,6,2],[6082559,8,3,2,-4],[9554687,5,-2,1,-3]]){let a=new s0(e,t);if(a.position.set(n,r,i),e===0xcceaff){a.castShadow=!0;let e=a.shadow;Object.assign(e.camera,{left:-5,right:6,bottom:-5,top:6,near:.1,far:20}),e.camera.updateProjectionMatrix(),e.mapSize.set(1024,1024),e.radius=3,e.bias=-4e-4,e.normalBias=.012}o.add(a)}let A=function(e){let t=5/60,n={tint:{value:new J},white:{value:new J},base:{value:new J},bandMap:{value:null},glowMap:{value:null},nativeMaps:{value:!1}},r=new d_({...vx,uniforms:n,vertexShader:`
      attribute vec3 history;
      varying vec3 sweep;
      void main(){
        sweep=history;
        gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec3 sweep;
      uniform vec4 tint,white,base;
      uniform sampler2D bandMap,glowMap;
      uniform bool nativeMaps;
      void main(){
        float lengthwise=sweep.x;
        float age=clamp(sweep.y,0.,1.);
        float weight=sweep.z;
        if(nativeMaps){
          vec4 band=texture2D(bandMap,vec2(lengthwise,age))*white;
          vec4 a=texture2D(glowMap,vec2(.5+.5*lengthwise,age))*base;
          vec4 b=texture2D(glowMap,vec2(.5*lengthwise,age))*tint;
          float opacity=band.a+a.a+b.a;
          vec3 color=(band.rgb*band.a+a.rgb*a.a+b.rgb*b.a)/max(opacity,.0001);
          gl_FragColor=vec4(color,min(1.,weight*opacity));
        }else{
        float phase=age*5.;
        float pixels=max(fwidth(phase),.0001);
        float d=abs(fract(phase+.5)-.5);
        float ridge=(1.-smoothstep(.026,.085+pixels*.6,d))/(1.+pixels*2.);
        ridge*=1.-smoothstep(.33,.83,pixels);
        float outer=1.-lengthwise;
        float point=exp(-outer*74.);
        float veil=.54*exp(-outer*2.8)+1.21*exp(-outer*19.);
        float edge=white.a*(.17*ridge+.115*point);
        float falloff=(1.-age)*(1.-age*.56)*smoothstep(.0,.39,lengthwise);
        float intensity=(edge+tint.a*veil)*weight*falloff;
        gl_FragColor=vec4(mix(tint.rgb,white.rgb,clamp(.23+ridge*.74+point*.4,0.,1.)),min(1.,intensity));
        }
        #include <colorspace_fragment>
      }`}),i=new gh(new lm,r);i.name=`blade-sweep`,i.frustumCulled=!1,i.renderOrder=4,i.visible=!1,e.add(i);let a=E7(),o=E7(),s=E7(),c=new Y,l=new G,u=new G,d=Array.from({length:24},()=>({time:0,matrix:new Y,weight:0})),f=0,p,m,h,g,_,v=0;function y(){f=0,v=0,_=void 0,i.visible=!1,i.geometry.setDrawRange(0,0)}function b(e){y(),p=e.blade.userData.weapon,m=e.effect?.edge??function(e){let{tip:t}=e;return Array.from({length:12},(e,n)=>{let r=n/11;return new G(0,t.y*r*r,.18+(t.z-.18)*r)})}(e);let r=e.effect?.bank[1],a=e.effect?.uniforms;t=(r?.[0]?.work?.[1]||5)/60,n.bandMap.value=a?.bandMap.value??null,n.glowMap.value=a?.glowMap.value??null,n.nativeMaps.value=!!(n.bandMap.value&&n.glowMap.value),a&&n.base.value.copy(a.near.value);let o=n.tint.value;r?o.copy(e.effect.uniforms.farTint.value):o.set(...e.accent.value,.25),n.white.value.fromArray(r?.[0].rgba??[1,1,1,2.6]);let s=m.length,c=s*d.length,l=()=>new yp(new Float32Array(3*c),3).setUsage(hl);h=l(),g=l();let u=[];for(let e=s;e<c;e++)e%s&&u.push(e-s-1,e-1,e,e-s-1,e,e-s);i.geometry.dispose();let f=i.geometry=new lm;f.setIndex(u),f.setAttribute(`position`,h),f.setAttribute(`history`,g),f.setDrawRange(0,0)}let x=e=>d[(v+e)%d.length];function S(e,t,n){let r=x(f++);r.time=e,r.matrix.copy(t),r.weight=n}return{advance:function(e,n,r){for(n.blade.userData.weapon===p&&m||b(n),(r?.start||e<_||e-_>t)&&y();f>0&&e-x(0).time>t+T7;)v=(v+1)%d.length,f--;if(r&&(r.plan?r.age>=r.plan.windup:r.phase>-.94)){let t=n.blade.matrixWorld;if(t.decompose(o.p,o.q,o.s),_===void 0||!f)S(e,t,0);else if(e>_){let r=x(f-1);u.copy(n.tip).applyMatrix4(r.matrix),l.copy(n.tip).applyMatrix4(t);let i=u.distanceTo(l)/((e-_)*o.s.x*n.tip.length()),d=U.smoothstep(i,1.8,14);f>1&&r.time-x(f-2).time<.008323333333333334&&f--;let p=x(f-1);for(let t=p.time+T7;t<e-1e-5;t+=T7){let n=U.clamp((t-_)/(e-_),0,1);s.p.lerpVectors(a.p,o.p,n),s.s.lerpVectors(a.s,o.s,n),s.q.slerpQuaternions(a.q,o.q,n),S(t,c.compose(s.p,s.q,s.s),U.lerp(p.weight,d,n))}S(e,t,d)}a.p.copy(o.p),a.q.copy(o.q),a.s.copy(o.s),_=e}else _=void 0;if(i.visible=f>1&&e-x(f-1).time<t,!i.visible){i.geometry.setDrawRange(0,0);return}let C=m[0].z,w=m[m.length-1].z-C,T=0;for(let n=0;n<f;n++){let r=x(n),i=(e-r.time)/t;for(let e of m)l.copy(e).applyMatrix4(r.matrix),h.setXYZ(T,l.x,l.y,l.z),g.setXYZ(T++,(e.z-C)/w,i,r.weight)}for(let e of[h,g])e.clearUpdateRanges(),e.addUpdateRange(0,T*3),e.needsUpdate=!0;i.geometry.setDrawRange(0,6*(f-1)*(m.length-1))},clear:y,mesh:i}}(o),j=function(e){let t={value:0},n=new Map,r=new Set,i=new G,a=i.clone(),o=i.clone(),s,c;return{bind:function(e,t=1){s=e,c=t},emit:function(l,u,d){if(!s)return;o.crossVectors(u,d).normalize();let f=()=>2*Math.random()-1;function p(l,p){for(let m of s.layers[l]??[]){if(m.type!==45&&(m.type!==0||m.release===-1))continue;let l=s.map(m);if(!l)continue;let h=m.type===45,g=l.name+`/`+m.texture.blend+`/`+m.type;n.has(g)||n.set(g,e9(e,l,h,m.texture.blend===1,h?512:64,t));let _=n.get(g);r.add(_);let[v,y,b]=m.velocity,[x,S,C]=m.random,[w,T,E]=m.scatter,D=-Math.sign(m.orientation?.[1]||-1),O=h?m.work[0]:m.count,k=h?Math.max(1,m.work[4]):1;for(let e=0;e<O;e++){let n=t.value+m.delay+e%k;i.copy(p).addScaledVector(u,f()*c*(T+(m.range?.[1]||0))).addScaledVector(d,f()*c*w).addScaledVector(o,f()*c*E),a.copy(u).multiplyScalar((y+S*f())*D).addScaledVector(d,v+x*f()).addScaledVector(o,b+C*f()).multiplyScalar(c),_.add(i,a,m,n,c,Math.atan2(u.y,u.x))}}}for(let[e,t]of l)p(e,t.point),e===16&&t.response.section===71&&p(71,t.point);for(let e of r)e.commit();r.clear()},update:function(e){t.value+=e*60;for(let e of n.values())e.update()},clear:function(){t.value=0;for(let e of n.values())e.clear()}}}(o),M=function(){let e={sectionTime:{value:0},sectionDecay:{value:new J},sectionInk:{value:new J},sectionSize:{value:new W(1,1)},sectionMap:{value:null},hasSectionMap:{value:!1}},t=new WeakSet;function n(n){if(t.has(n))return;t.add(n);let r=n.onBeforeCompile,i=n.customProgramCacheKey();n.customProgramCacheKey=()=>i+`-section-light`,n.onBeforeCompile=function(t,n){r.call(this,t,n),Object.assign(t.uniforms,e),t.vertexShader=`
  attribute mat4 sectionSources;
  varying vec3 sectionDelta[4];
  flat varying vec4 sectionWeight;
  uniform float sectionTime;
  uniform vec4 sectionDecay;
  uniform vec2 sectionSize;
  void sectionVertex(){
    sectionWeight=vec4(0.);
    // A mesh without this attribute has the WebGL default (0,0,0,1).
    if(abs(sectionSources[0].w)<1.5)return;
    for(int i=0;i<4;i++){
      vec4 source=sectionSources[i];
      if(abs(source.w)<.5)break;
      bool machine=source.w<0.;
      float age=max(0.,(sectionTime+2.-abs(source.w))*60.);
      vec2 response=machine?sectionDecay.yw:sectionDecay.xz;
      if(age>=response.y)continue;
      float radius=machine?sectionSize.y:sectionSize.x;
      sectionDelta[i]=mat3(modelViewMatrix)*(position-source.xyz)/radius;
      sectionWeight[i]=pow(response.x,age);
    }
  }`+t.vertexShader.replace(/void\s+main\s*\(\s*\)\s*\{/,e=>e+`
sectionVertex();
`),t.fragmentShader=`
  varying vec3 sectionDelta[4];
  flat varying vec4 sectionWeight;
  uniform vec4 sectionInk;
  uniform sampler2D sectionMap;
  uniform bool hasSectionMap;
  vec3 surfaceLight(){
    if(!hasSectionMap)return vec3(0.);
    float intensity=0.;
    for(int i=0;i<4;i++){
      if(sectionWeight[i]<.003)continue;
      vec3 d=sectionDelta[i];
      float r2=dot(d,d);
      if(r2>=1.)continue;
      float mask=textureLod(sectionMap,vec2(.5)+vec2(.5,-.5)*d.xy,0.).a;
      intensity+=sectionWeight[i]*(1.-r2)*mask;
    }
    return sectionInk.rgb*min(1.,sectionInk.a*intensity);
  }`+t.fragmentShader.replace(`#include <colorspace_fragment>`,`gl_FragColor.rgb+=surfaceLight();
#include <colorspace_fragment>`)},n.needsUpdate=!0}let r=new G;return{bind:function(t,n=1){let r=t?.layers?.[71],i=t?.layers?.[72];r&&i&&(e.sectionDecay.value.set(r[1].decay,i[1].decay,r[0].life,i[0].life),e.sectionInk.value.fromArray(r[1].rgba),e.sectionSize.value.set(r[1].size[1],i[1].size[1]).multiplyScalar(.5*n),e.sectionMap.value=t.map(r[1]),e.hasSectionMap.value=!!e.sectionMap.value)},cut:function(t,i,a,o){if(!o?.section||!e.hasSectionMap.value)return;let s=i.geometry.boundingBox,c=e.sectionTime.value+2,l=t.geometry.getAttribute(`sectionSources`)?.array,u=new Float32Array(16),d=0;if(s.distanceToPoint(a)<1e-4&&(a.toArray(u),u[3]=o.section===72?-c:c,d=4),l)for(let t=0;t<16&&d<16;t+=4){let n=l[t+3];!n||(c-Math.abs(n))*60>(n<0?e.sectionDecay.value.w:e.sectionDecay.value.z)||s.distanceToPoint(r.fromArray(l,t))>1e-4||(u.set(l.subarray(t,t+4),d),d+=4)}d&&(n(i.material),i.geometry.setAttribute(`sectionSources`,new og(u,16)))},connect:n,update(t){e.sectionTime.value+=t},clear(){e.sectionTime.value=0}}}(),N=new n0(35,1,.1,60),ee=null,te=!0,P,ne=[],re,ie,ae=0,oe=!1,F=!1,se=0,ce=a5(o).then(e=>(M.bind(e.library.core,e.scale),j.bind(e.library.core,e.scale),P=e)).catch(e=>{console.error(e),document.querySelector(`#notice`).textContent=`角色加载失败：`+e.message});function le(){let e=innerWidth,n=innerHeight,r=Math.min(Math.max(devicePixelRatio,1.17),1.75,Math.sqrt(3686400/(e*n))),i=Math.min(r,1.4,Math.sqrt(2304e3/(e*n)));s.aspect=e/n,s.fov=40,s.updateProjectionMatrix(),a.setPixelRatio(r),a.setSize(e,n),t.width=e*i,t.height=n*i,t.style.width=e+`px`,t.style.height=n+`px`,C.setTransform(i,0,0,i,0,0),ie=null}le(),window.addEventListener(`resize`,le);function ue(e){l.remove(e);let{batch:t,index:n}=e.userData;if(t){let r=t.members.pop();r!==e&&(t.members[n]=r,r.userData.index=n,t.mesh.setMatrixAt(n,r.matrix),t.mesh.instanceMatrix.needsUpdate=!0),t.mesh.count=t.members.length,t.mesh.visible=t.mesh.count>0}else e.userData.release?.(),e.geometry.dispose(),o.remove(e)}function de(e,t=null){let n=!!t?.geometry&&t.parts===e,r=new gh(n?t.geometry:p8(e),t?.material??u);t?.kind||M.connect(r.material);let i=r.geometry.boundingBox;if(r.userData={parts:e,center:i.getCenter(new t9),template:t,attr:t?.attr??function(e){let t=-1,n;for(let{attr:r,box:{min:i,max:a}}of e){if(r===void 0)continue;let e=(a.x-i.x)*(a.y-i.y)*(a.z-i.z);e>t&&(t=e,n=r)}return n}(e)},r.receiveShadow=!!t,r.castShadow=i.getSize(new t9).lengthSq()>.064,!t&&i.min.y<.105&&i.max.y>.14){let e=new gh(r.geometry,p);e.renderOrder=-1,e.frustumCulled=!1,r.add(e)}let a=e.find(e=>e.faces[0].color===`#ff4229`);return a&&(r.userData.beacon=a.box.getCenter(new t9)),n||o.add(r),r}function fe(e){let t=e.geometry;return M.connect(e.material),t.boundingBox||t.computeBoundingBox(),e.userData.center=t.boundingBox.getCenter(new t9),e.castShadow=e.receiveShadow=!0,o.add(e),e}function pe({line:{a:e,b:t},plane:n,tangent:r}){let a=t.x-e.x,o=t.y-e.y,c=Math.hypot(a,o),u=[],d=new Map,f=new Map,p=new Y().multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),m=new Y,h=new t9,_=innerWidth*.5*a/(c*c),v=-innerHeight*.5*o/(c*c),y=((innerWidth*.5-e.x)*a+(innerHeight*.5-e.y)*o)/(c*c),b=!1,x;for(let e of ne){e.updateMatrixWorld();let t=n.clone().applyMatrix4(e.matrixWorld.clone().invert());if(!e.geometry.boundingBox.intersectsPlane(t)){u.push(e);continue}let{template:i,split:a,moisture:o=1}=e.userData;m.multiplyMatrices(p,e.matrixWorld);let s,c=1/0,S=1/0,C=new Map,w=new t9,T;function E(t,a){if(!t.length)return!1;let l=i?.kind;if(l&&a!==e.userData.parts[0])return!1;let u=1/0,d=-1/0,f,p,b,E;for(let e of t){h.copy(e).applyMatrix4(m);let t=y+h.x*_+h.y*v;t<u&&(u=t,f=e,b=h.z),t>d&&(d=t,p=e,E=h.z)}if(u>1||d<0)return!1;let D=a?.attr??e.userData.attr,O=wb(D,i?.objectId);D!==void 0&&!C.has(D)&&C.set(D,{attr:D,objectId:i?.objectId});let k=U.clamp(.5,u,d),A=Math.abs(k-.5),j=d>u?(k-u)/(d-u):0,M=b+(E-b)*j;if((A<c||A===c&&M<S)&&(c=A,S=M,T=O,w.lerpVectors(f,p,j)),l&&(O.hit===17||O.hit===18)){s=t;let i=t.reduce((e,t)=>e.add(t),new t9).multiplyScalar(1/t.length),a=new t9,c=new t9;for(let e=0;e<t.length;e++)a.add(c.crossVectors(t[e],t[(e+1)%t.length]));let u=Math.sqrt(a.length()/(2*Math.PI));g.spray(i.applyMatrix4(e.matrixWorld),l,n.normal,r,u,o)}return(x===void 0||Math.abs(k-.5)<Math.abs(x-.5))&&(x=k),!0}let D=a?a(t,E):l8(e.userData.parts,t,E);if(!D){u.push(e);continue}for(let[e,t]of C)f.set(e+`/`+(t.objectId||``),t);let O=T.hit,k=d.get(O);(!k||k.score>c||k.score===c&&k.depth>S)&&d.set(O,{point:w.clone().applyMatrix4(e.matrixWorld),score:c,depth:S,response:T}),b=!0;for(let[c,f]of D.entries()){let p=a?f:i?.kind?[f]:i?.clusters?.(f)??m8(f);for(let f of p){let p=a?fe(f):de(f,i);p.position.copy(e.position),p.quaternion.copy(e.quaternion),l.detach(p,e,n.normal,r,c===0?1:-1);let m=wb(p.userData.attr,i?.objectId);M.cut(e,p,w,m),m.section===72&&!d.has(72)&&d.set(72,{point:t.projectPoint(p.userData.center,new t9).applyMatrix4(e.matrixWorld),response:m}),s&&(p.userData.moisture=o*.55,g.drip(p,s,i.kind,o)),u.push(p)}}ue(e)}ne=function(e,t){let n=e.filter(e=>e.userData.body);if(n.length<=400)return e;let r=new Map(n.map(e=>[e,e.geometry.boundingBox.getSize(new G).lengthSq()]));n.sort((e,t)=>r.get(t)-r.get(e));let i=new Set(n.slice(400));return i.forEach(t),e.filter(e=>!i.has(e))}(u,ue),b&&d.size&&j.emit(d,r,n.normal);for(let e of f.values())i(`hit`,e);return re={a:e,b:t,hit:b,section:d.has(16),age:0,contact:x??.5},b}function me(e,t,n,r){let i=C.createRadialGradient(e,t,0,e,t,n);i.addColorStop(0,r+`ff`),i.addColorStop(.23,r+`77`),i.addColorStop(1,r+`00`),C.fillStyle=i,C.fillRect(e-n,t-n,n*2,n*2)}let he=new t9;return{draw:function(e,t,n=!0,p=e){if(ee&&P)return function(e,t){let{area:n,rotation:r}=ee,s=Math.min(n.height*.865,n.width*.867),c=N;c.position.set(0,2.41,8.67),c.lookAt(0,2.26,0),c.updateMatrixWorld(),P.place(c,0),P.root.position.set(0,0,0),i(`motion`,P.update(e,t,null,null,!1,!0),P.kit.code),P.root.rotation.y+=r;let l=P.preview(he);l&&(c.position.z=Math.max(c.position.z,l/Math.sin(U.degToRad(c.fov*.5))),c.lookAt(0,2.26,0),c.position.add(he));let u=n.left+n.width*.5+(l?0:s*.108*Math.cos(r-Math.PI)),d=n.top+n.height*.47;c.setViewOffset(s,s,s*.5-u,s*.5-d,innerWidth,innerHeight),c.updateMatrixWorld(),P.root.visible=!0;let f=o.children.filter(e=>e.visible&&e!==P.root&&!e.isLight);for(let e of f)e.visible=!1;C.clearRect(0,0,innerWidth,innerHeight),a.render(o,c);for(let e of f)e.visible=!0}(e,t);let h=F?null:c.advance(e,P?.plan),ce=h?.line||ie,le=oe||!!h;y=U.damp(y,+!!le,17,e),se=U.damp(se,le&&!v?1:0,17,e);let de=U.smoothstep(s.aspect,.56,1.53),fe=se*de,ge=U.smoothstep(s.aspect,.72,1.6),_e=Math.max(30,U.radToDeg(2*Math.atan(.237/s.aspect))),ve=17,ye=3.16,be=0;if(b)ye=U.lerp(1.58+.61*de,1.38,y*de),be=.46;else if(x){let e=2*Math.tan(U.degToRad(Math.max(30,_e)/2)),t=v?1:U.lerp(.68,1,ge),n=1.12*Math.max(S.y,S.x*t/s.aspect)/e+.39*S.z*ge;ve=Math.max(17,n),ye=S.y*.48}s.position.set(3.65*ge,3.71,ve),s.lookAt(be,ye,0),(oe||!h)&&(O=U.damp(O,w.x,24,e),k=U.damp(k,w.y,24,e));let xe=P?.place(s,O)||new t9(-2.16,3.23,3.85);if(T.copy(xe),P&&(T.x=P.root.position.x,T.z=P.root.position.z),function(e,t,n,r){p5.setFromAxisAngle(d5,n),e.position.sub(t).applyQuaternion(p5).add(t),e.quaternion.premultiply(p5),h5(e,t,r)}(s,T,O,k),s.fov=_e,P&&fe>0){let e=P.root;n7(D,e.position,e.scale.x,E),e.rotation.y=U.lerp(e.rotation.y,E.x+O,fe),r7(s,e.position,e.scale.x,E.x+O,E.y+k,fe)}if(s.updateProjectionMatrix(),F&&ne.length){let e=new ep;_&&e.expandByObject(m.frame);for(let t of ne)e.expandByObject(t);let t=e.getCenter(new t9),n=e.getSize(new t9),r=Math.max(n.y,n.x/s.aspect)*.56/Math.tan(U.degToRad(s.fov/2));s.clearViewOffset(),s.position.set(t.x,t.y,e.max.z+r),s.lookAt(t)}s.updateMatrixWorld();let Se=ce&&l5(s,ce,xe,innerWidth,innerHeight,D.z);Se&&(Se.aimRevision=ae),F||function(e,t){let n=oe||!!c.current;i(`slow`,n);let r=e*(n?.2:1);l.world.bodies.length>1&&(function(e,t,n){let r=0;for(let i=0;i<e.length;i++){let a=e[i],o=a.userData;o.body&&(o.age+=t)+1e-8>=30?n(a):e[r++]=a}e.length=r}(ne,t,ue),l.update(ne,r)),_&&g.update(r),j.update(r),M.update(r),re&&(re.age+=e)>.32&&(re=null)}(e,p),P&&(P.root.visible=n,i(`motion`,P.update(e,t,Se,h,le),P.kit.code)),P&&n&&te?A.advance(t,P.kit,h):A.clear(),h?.contact&&pe(Se)&&r();let I=u.uniforms.guide.value;Se&&(!h||h.phase<0)?I.set(...Se.plane.normal.toArray(),Se.plane.constant):I.set(0,0,0,100),f(Se,xe,s,innerHeight,t,h),d.update(ne,n?P?.root:null),a.render(o,s),function(e){let t=innerWidth,n=innerHeight;if(C.clearRect(0,0,t,n),C.save(),C.globalCompositeOperation=`lighter`,_)for(let e of m.lights){let[t,r]=n9(e,s);me(t,r,n*.038,`#ff8a19`),me(t,r,n*.012,`#ffdd82`)}for(let t of ne){let n=t.userData.beacon;if(!n)continue;let[r,i]=n9(n.clone().applyMatrix4(t.matrixWorld),s);C.globalAlpha=.38+.52*(.5+.5*Math.cos(e*4))**4,me(r,i,8,`#ff2b10`),me(r,i,2.1,`#ffc893`),C.globalAlpha=1}C.beginPath();for(let r=1;r<125;r++){let i=t*((r*.618+1-e*.024%1)%1),a=n*((r*.367+e*(1.14+r%7*.093))%1);C.moveTo(i,a),C.lineTo(i-1,a+12+r%11)}if(C.strokeStyle=`#acdfff27`,C.lineWidth=.75,C.stroke(),re&&!re.section){let{a:e,b:t,age:r,contact:i}=re,a=Math.hypot(t.x-e.x,t.y-e.y);C.translate(e.x+(t.x-e.x)*i,e.y+(t.y-e.y)*i),C.rotate(Math.atan2(t.y-e.y,t.x-e.x));let o=Math.min(n*.45,a*.68),s=o*Math.min(1,.2+r*19);C.globalAlpha=Math.max(0,1-r*5.1),function(e,t,n,r,i,a){C.save(),C.translate(e,t),C.rotate(Math.atan2(0,n-e));let o=C.createLinearGradient(0,-10,0,i);o.addColorStop(0,a+`00`),o.addColorStop(.5,a+`85`),o.addColorStop(1,a+`00`),C.fillStyle=o,C.fillRect(0,-10,Math.hypot(n-e,0),20),C.restore()}(-o*.55,0,s,0,10,te&&P?P.kit.color:`#91ceff`)}C.restore()}(t)},reset:function(e,t){let n=t?.create?.(),r=t?.material?.uniforms;r&&(r.guide=u.uniforms.guide,r.environment&&=u.uniforms.environment),g?.clear(),b=e===`vergil`,x=e===`tree`,n&&n[0].geometry.boundingBox.getSize(S),b?D.set(.46,1.38,0):x?D.set(.52,3.46,.54):e===`photo`?D.set(.5,2.8,0):e===`towers`?D.set(g8[0].x,3.15,g8[0].z):D.set(0,3.15,.54),_=e===`fruit`,m&&(m.frame.visible=_),i(`slow`,!1),ne.forEach(ue),P?.reset(),c.clear(),O=k=se=y=0,w.set(0,0),A.clear(),j.clear(),M.clear(),ne=n?n.map(fe):t?.parts?[de(t.parts,t)]:_?function(){m||(m=function(){let{parts:e,block:t,hull:n,link:r}=s8(.003),i=[],a=c7*4;t([s7,.63,.11],[a,1.18,2.54],1204306);for(let e=0;e<29;e++)t([s7+(e-14)*.18,.65,1.39],[.177,1.08,.078],e%3?1401428:1594437);for(let e of[.12,1.19])t([s7,e,.13],[5.49,.13,2.64],g7),t([s7,e+.04,1.458],[5.48,.026,.022],_7);for(let e of[-1,1]){let n=s7+e*a*.494;for(let e of[1.01,-1.3]){t([n,2.79,e],[.116,5.57,.116],m7);for(let r of[.17,1.2,4.93,5.09])t([n,r,e],[.15,.091,.15],_7)}t([n,.64,1.397],[.142,1.04,.147],m7);for(let e of[.26,1.04])t([n,e,1.48],[.065,.065,.024],_7)}for(let e=0;e<3;e++){let n=d7(e),i=f7(e);t([s7,n+.193,i-.61],[a,.2,1.37],g7,[.654,0,0]);for(let e=0;e<=4;e++)t([s7+(e-2)*c7,n+.39,i-.604],[.053,.27,1.46],m7,[.654,0,0]);t([s7,n+.84,i-1.14],[a,.29,.05],g7);for(let e=0;e<4;e++){let a=u7(e);for(let e of[-1,1])t([a+e*.609,n+.06,i+.035],[.078,.31,.068],h7),r([a+e*.609,n+.119,i+.066],[a+e*.609,n+.119,i+.084],.024,.024,6505786,1,6)}}t([s7,.746,1.447],[3.55,.65,.077],_7);let o=5.87/17,s;for(let e=0;e<17;e++){let r=s7+(e-8)*o,i=e%2?b7:y7;t([r,5.695,-.014],[.3462941176470588,.078,3.42],i,[.229,0,0],1,.035);let a=[[-.5,5.34],[.5,5.34]];for(let e=0;e<=12;e++){let t=Math.PI*e/12;a.push([.5*Math.cos(t),5.08-.154*Math.sin(t)])}n(a.flatMap(([e,t])=>[1.62,1.679].map(n=>[r+o*e,t,n])),i)}t([s7,5.16,1.26],[5.69,.141,.149],g7);for(let e=0;e<=14;e++){let n=s7+(e-7)*.375,a=4.965-.205*Math.sin(e%7*Math.PI/7),o=[n,a,1.25];if(s&&r(s,o,.018,.018,3744537,1,6),s=o,e%7==0)continue;r(o,[n,a-.071,1.25],.053,.053,5851949);let c=new G(n,a-.109,1.25);i.push(c),t(c.toArray(),[.096,.116,.096],v7,[],1,.65,10)}let c=i7({uniforms:{woodDetail:{value:tx(256,128,(e,t)=>{let n=e*2*Math.PI,r=t*2*Math.PI,i=Math.sin(r*16+.92*Math.sin(n)+.42*Math.cos(n*3)),a=Math.sin(r*43+.78*Math.cos(2*n));return[.24*i+.105*a,.65+.12*i+.08*a]},.35)}},vertexShader:`
      attribute vec4 pigment;
      varying vec4 paint;
      varying vec3 P,N,W,axis;
      void surface(mat4 objectTransform,vec4 worldPosition,vec3 worldNormal){
        P=position;
        paint=pigment;
        N=worldNormal;
        W=worldPosition.xyz;
        axis=mat3(objectTransform)*(abs(normal.x)<.9?vec3(1.,0.,0.):vec3(0.,0.,1.));
        gl_Position=projectionMatrix*modelViewMatrix*vec4(P,1.);
      }`,fragmentShader:`
      varying vec4 paint;
      varying vec3 P,N,W,axis;
      uniform sampler2D woodDetail;
      float noise(vec2 p){
        vec3 q=fract(p.xyx*vec3(.1031,.103,.0973));
        q+=dot(q,q.yzx+33.33);
        return fract((q.x+q.y)*q.z);
      }
      void main(){
        vec3 n=normalize(N);
        vec2 uv=vec2(dot(P.xz,vec2(1.,1.)),P.y)*vec2(.86,2.3);
        vec4 detail=texture2D(woodDetail,uv);
        if(paint.w<2.5)n=normalize(mat3(axis,cross(n,axis),n)*(detail.rgb*2.-1.));
        float light=max(0.,dot(n,normalize(vec3(-.55,.7,.6))))*(.16+.84*getShadowMask());
        float grain=noise(floor(P.xy*310.));
        vec3 c=paint.rgb*(.22+light*.86)*(.94+.095*grain);
        if(abs(paint.w-1.)<.25){
          c*=1.59-1.05*detail.a;
          float spec=max(0.,dot(n,normalize(normalize(cameraPosition-W)+vec3(-.5,.7,.6))));
          c+=vec3(.21,.18,.1)*pow(spec,19.)*(1.-detail.a);
        }else if(abs(paint.w-2.)<.25){
          c=vec3(.54,.27,.09)*(.43+light)*(.4+detail.a);
        }else if(abs(paint.w-3.)<.25){
          float folds=sin((P.x-.81)*18.197);
          c*=1.+.035*folds-.17*pow(abs(folds),9.);
          c+=vec3(.22,.11,.02)*exp(-9.*abs(P.y-5.));
        }else if(abs(paint.w-4.)<.25)c=vec3(1.,.92,.53);
        c*=.72+.28*smoothstep(.0,.55,P.y);
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }`}),l=new gh(p8(e),c);return l.receiveShadow=!0,l.add(function(){let e=document.createElement(`canvas`);e.width=1536,e.height=256;let t=e.getContext(`2d`);t.translate(768,128),t.fillStyle=`#093c35`,t.fillRect(-768,-128,1536,256),t.strokeStyle=`#f7c56b`,t.lineWidth=5,t.strokeRect(-751,-110,1502,220),t.fillStyle=`#fff6cf`,t.textBaseline=`middle`,t.textAlign=`center`,t.font=`1000 148px "Noto Sans CJK SC", sans-serif`,t.fillText(`鲜 果 市 集`,0,-4),t.font=`italic 900 57px sans-serif`,t.fillStyle=`#ffce69`;for(let e of[-1,1])t.fillText(e===-1?`FRESH`:`FRUIT`,537*e,6),t.fillRect(537*e-97,-56,194,4),t.fillRect(537*e-97,55,194,4);let n=new Sg(e);n.colorSpace=ll,n.anisotropy=4;let r=new gh(new t_(3.48,.58),new Tm({map:n}));return r.position.set(s7,.748,1.49),r}()),{frame:l,rails:l7.map((e,t)=>{let n=s8(.003);for(let e=0;e<4;e++){let r=u7(e),i=d7(t),a=f7(t);n.block([r,i+.054,a],[1.322,.21,.058],h7),n.block([r,i-.069,a],[1.322,.024,.06],m7)}return n.parts}),lights:i,material:c}}(),h=function(e){function t(e,t=!1){if(typeof document>`u`)return null;let n=new h1().load(`./fruit-`+e+`.png`);return n.flipY=!1,t&&(n.colorSpace=ll),n}let n=t(`skin`,!0),r=t(`normal-roughness`);return a7.map(t=>{let i=i7({uniforms:{guide:e,skinMap:{value:n},surfaceMap:{value:r},kind:{value:t.id},radii:{value:t.radius},taper:{value:t.taper},skin:{value:new X(t.skin.color)},flesh:{value:new X(t.flesh)}},vertexShader:`
        attribute vec4 pigment;
        uniform vec3 radii;
        uniform float taper;
        varying vec4 paint;
        varying vec3 P,W,N,L,Tangent;
        void surface(mat4 objectTransform,vec4 worldPosition,vec3 worldNormal){
          paint=pigment;
          P=position/radii;
          W=worldPosition.xyz;
          L=normal;
          N=worldNormal;
          Tangent=mat3(objectTransform)*vec3(-P.z,0.,P.x);
          gl_Position=projectionMatrix*viewMatrix*vec4(W,1.);
        }`,fragmentShader:o7});return Array.from({length:3},(e,n)=>{let r=function(e,t){let{id:n,radius:r}=e,{x:i,y:a}=r,{parts:o,hull:s,link:c}=s8(.003);o.push(function(e,t){let{id:n,radius:r,skin:i,taper:a}=e,o=r.x>.2?20:16,s=r.x>.2?12:10,c=[],l=i.normals,u=(e,t)=>Math.exp(-e*e/(t*t)),d=t*2.39,f=[];for(let e=0;e<=s;e++){let i=e*Math.PI/s,c=Math.cos(i),p=Math.sin(i),m=[],h=e===0||e===s?1:o;for(let e=0;e<h;e++){let s=e*Math.PI*2/o,f=Math.cos(5*s+d),h=p*(1+a*c),g=c,_=0;n===2?(h=p**.81*(1+.12*c)*(1+(.014+.028*c*c)*f),g=c*(1-.17*u(p,.24))+.028*f*p*c**4):n===8?(h*=1-.23*u(c-.59,.36),_=.104*c*c+.074*c,g=c*(1-.066*u(p,.24))):n===3?(g*=1+.102*u(p,.23),h*=.98-.16*c*c):n===10?(_=.215*c*c+.072*c,h*=1-.12*c**4):n===9?(h=p**.89*(1+.35*c)*(1+.04*Math.cos(6*s+d)),g=c-.135*u(1-c,.17)):n===11?h=p**.54*(1-.078*c):n===0||n===7?h=p**.91:(g=c*(1-.062*u(p,.23)),n===5&&(h*=1-.072*u(Math.sin(s*.5),.1))),h*=1+.022*Math.sin(3*s+d+c)+.017*Math.cos(s*2+i+d);let v=new G((h*Math.cos(s)+_)*r.x,g*r.y*(n===11?1:.95+.05*t),h*Math.sin(s)*r.z);l.set(v,new G),m.push(v)}f.push(m)}let p=(e,t,n)=>{if(e===t||t===n)return;let r=t.clone().sub(e).cross(n.clone().sub(e));for(let i of[e,t,n])l.get(i).add(r);c.push({points:[e,t,n],color:i})};for(let e=1;e<=s;e++){let t=f[e-1],n=f[e];for(let e=0;e<o;e++){let r=t[e%t.length],i=t[(e+1)%t.length],a=n[e%n.length],o=n[(e+1)%n.length];p(r,i,a),p(a,i,o)}}for(let e of f)for(let t of e)l.get(t).normalize();return o8(c,hb.fruit)}(e,t));let l=(e,t,n,r,i,a,o=0)=>{let c=(n,r,i=0)=>[(n+o)*Math.cos(e)-i*Math.sin(e),t+r,(n+o)*Math.sin(e)+i*Math.cos(e)];s([c(0,0),c(i*.46,n*.6,r),c(i*.44,n*.68,-r),c(i*.47,n*.71+.017),c(i*.76,n*.94,r*.44),c(i,n)],{color:a,finish:5})};if(n===11)for(let e=0;e<19;e++){let t=e/19;l(e*2.4,a*.73,.19+.37*t+.043*Math.sin(e*1.76),.048,.35-.27*t,[4088605,2441757,7637036,5338677][e%4])}else if(n===6)for(let e=0;e<13;e++){let t=e*2.4,n=e/13;l(t,a*(n*1.75-.93),.111,.045,i*(.53-.24*n),e<9?0xc33743:9148958,i*(.78-.62*(n-.5)**2))}else if(n===9)for(let e=0;e<8;e++)l(.785*e,a*.82,.002+.03*Math.cos(e*7),.038,i*.95,e%2?7968537:2646314);else if([1,2,3,4,5,8,10].includes(n)){let e=n===2||n===8?.063:.014,r=n===8?.02:0;c([r,a*.79,0],[r+.023,a+e,0],.015,.015,5779995,.74,6),(n===8||n===2||t===2)&&(l(.3,a+e*.38,.039,i*.29,i*1.12,4359961,r),t===2&&l(2.4,a+e*.12,-.021,i*.22,i*.85,4222235))}return o}(t,n);return{kind:t,parts:r,material:i,geometry:p8(r),attr:hb.fruit,objectId:t.id===0?`bh0064`:void 0}})})}(u.uniforms.guide),g=new w7(o),o.add(m.frame)),m.frame.visible=!0;let e=function(){let e=2603,t=()=>(e=Math.imul(1664525,e)+0x3c6ef35f>>>0)/4294967296-.5,n=[];return l7.forEach((e,r)=>e.forEach((e,i)=>{let a=a7[e].radius,o=Math.floor(1.29/(2*a.x)),s=a.y>.25?2:a.y<.16?4:3,c=(o===3?1.21:1.245)/o;for(let l=0;l<s;l++)for(let u=0;u<o;u++){let d=u7(i)+c*(u-(o-1)/2)+.071*t()+.032*(l%2?1:-1),f=d7(r)+a.y+.052+l*.6/(s-1)+t()*.103,p=f7(r)-.04-a.z-l*.77/(s-1)+t()*.092,m=e===11?.49:e===0||e===3||e===7?2.75:1.23;n.push({id:e,x:d,y:f,z:p,rotation:[.39+t()*m,t()*Math.PI*2,t()*m]}),u===o-1||l===s-1||o<3||t()<-.03||n.push({id:e,x:d+c*.5,y:f+.31,z:p+.046,rotation:[.58+t(),t()*Math.PI*2,t()*2.3]})}})),n}().map(({id:e,x:t,y:n,z:r,rotation:i},a)=>{let o=h[e][a%3],s=de(o.parts,o);return s.position.set(t,n,r),s.rotation.set(...i),s}),t=new Map;for(let n of e){let{template:e}=n.userData;t.has(e)||t.set(e,[]),t.get(e).push(n)}for(let[e,n]of t){if(!e.batch){let t=new mg(e.geometry,e.material,n.length);t.castShadow=t.receiveShadow=!0,e.batch={mesh:t},m.frame.add(t)}let{batch:t}=e;t.members=n,t.mesh.visible=!0,t.mesh.count=n.length;for(let[e,r]of n.entries())r.updateMatrixWorld(),t.mesh.setMatrixAt(e,r.matrix),Object.assign(r.userData,{batch:t,index:e});t.mesh.instanceMatrix.needsUpdate=!0}return e.concat(m.rails.map(e=>de(e,m)))}():g8.map(({north:e,x:t,z:n})=>{let r=de(function(e){let{parts:t,block:n,link:r}=s8(.003),i=b8(e),a=i+y8,o=v8;n([0,.022,0],[1.29,.044,1.29],E8,[],1,.08),n([0,.055,0],[1.24,.022,1.24],T8,[],1,.08),n([0,.077,0],[1.16,.022,1.16],0xbcb6a5,[],1,.08),n([0,.0965,0],[1.04,.017,1.04],T8,[],1,.08),n([0,y8+i/2,0],[o,i,o],S8[Number(e)],[],1,.011);for(let e of[-1,1]){n([0,.178,e*.4286907894736842],[.24,.012,.078],C8),n([e*.4286907894736842,.178,0],[.078,.012,.24],C8),n([0,a+.012,e*(o/2-.009)],[o,.025,.018],C8),n([e*(o/2-.009),a+.012,0],[.018,.025,.7553815789473685],w8);for(let t of[-1,1])n([e*(o/2-.007),y8+i/2,t*(o/2-.007)],[.017,i,.017],w8),n([e*.324,a+.034,t*.324],[.035,.068,.035],C8),n([e*.324,a+.071,t*.324],[.019,.012,.019],`#ff3e21`)}n([0,a+.004,0],[.7513815789473685,.008,.7513815789473685],E8);for(let e=0;e<5;e++)n([-.23+e*.112,a+.028,-.24],[.088,.049,.11],7372424),n([-.23+e*.112,a+.055,-.24],[.068,.005,.087],2437184);if(e){let e=a+x8;n([0,a+.05,0],[.28,.09,.26],C8),n([0,a+.113,0],[.16,.05,.16],E8);for(let e of[-1,1])for(let t of[-1,1])r([e*.114,a+.09,t*.104],[e*.018,a+.36,t*.018],.011,.011,C8);n([0,a+.37,0],[.052,.67,.052],0xa8b1b9,[],1.45,.06,10),n([0,a+.9,0],[.032,.43,.032],w8,[],1.25,.05,10),n([0,(a+1.105+e)/2,0],[.014,e-a-1.105,.014],C8,[],1.3,.05,8);for(let e of[.19,.38,.64,.7,.87,1.08,1.2]){let t=e>.71?.043:.076;n([0,a+e,0],[t,.015,t],e===.64?`#f64223`:E8,[],1,.06,8)}n([0,e,0],[.022,.024,.022],`#ff4229`)}else{n([0,a+.038,.045],[.58,.06,.5],6516089),n([0,a+.072,.045],[.604,.013,.522],w8);for(let e of[-1,1])n([0,a+.098,.045+e*.255],[.6,.04,.006],C8),n([e*.295,a+.098,.045],[.006,.04,.5],C8);n([-.04,a+.102,.056],[.18,.05,.149],ex)}return t}(e));return r.position.set(t,0,n),r.rotation.y=-.49,r}),re=ie=null,F=!1},ready:ce,preview(e){e&&!ee&&i(`slow`,!1),ee=e,A.clear()},power(e){te=e,A.clear()},toggleView:()=>v=!v,slash:(e,t)=>c.enqueue(e,t,ae),orbit:(e,t)=>w.set(e,t),aim(e,t=!0){ie=e,e&&t&&ae++},playing(e){oe=e},finish(){i(`slow`,!1),se=0,oe=!1,F=!0,re=ie=null,c.clear(),j.clear(),M.clear(),A.clear()},get count(){return l.count}}}(v9,y9,$(`#city`),function(){aS++,uS()},b9.play);(function(e,t){let n=y(`equipment`),r=y(`turntable`),a=y(`charged`),o=y(`sheath`),s=y(`bladeColor`),c=y(`ripper`),l=y(`standard`),u=Math.PI+.67,d,f=!1;function p(){n.open&&e.preview({area:r.getBoundingClientRect(),rotation:u})}e.ready.then(r=>{if(!r)return;let{library:d}=r,m=y(`character`),h=y(`weapon`),g=y(`importStatus`);a_(m,d.characters,r.character),a_(h,d.weapons,r.kit.code);let _=r.native;y(`ripperRow`).hidden=!_.ripper;let v={"000":`青色`,"001":`橙色`,"002":`红色`};function b(){if(y(`sheathRow`).hidden=!_.sheath,!_.sheath)return;let e=o.value;o.replaceChildren(..._.sheath.ids.map(e=>new Option(v[e],e))),_.sheath.ids.includes(e)&&(o.value=e)}b(),o.onchange=()=>{x(),u=1.1,p()},m.onchange=h.onchange=async function(){let e=m.value,t=h.value,i=r.kit.code!==t;n.setAttribute(`aria-busy`,`true`);for(let e of[m,h,y(`apply`)])e.disabled=!0;g.textContent=`正在载入原版模型与贴图…`;try{await r.equip(e,t),_=r.native,i&&(s.value=t===`pl3005`?`red`:`blue`),b(),x(),p()}catch(e){m.value=r.character,h.value=r.kit.code,g.textContent=`无法载入所选装备，已保留当前模型。`,console.error(e)}finally{n.removeAttribute(`aria-busy`),m.disabled=d.characters.length<2,h.disabled=d.weapons.length<2,y(`apply`).disabled=!1}};function x(){let t=a.checked;r.effects(t,f),r.kit.selectEdge(s.value===`red`),s.dataset.color=s.value,s.disabled=!t,n.toggleAttribute(`data-red`,f),l.setAttribute(`aria-pressed`,String(!f)),c.setAttribute(`aria-pressed`,String(f)),y(`equip`).title=wm[r.character]+` · `+wm[r.kit.code]+` (E)`,g.textContent=``,e.power(t),o.disabled=!t,_.sheath?.sample(t,o.value);let i={power:t};f&&(i.ripper=!0),r.character!==`pl1010`&&(i.character=r.character),r.kit.code!==`pl1012`&&(i.weapon=r.kit.code),s.value!==(r.kit.code===`pl3005`?`red`:`blue`)&&(i.edge=s.value),o.selectedIndex>0&&(i.sheath=o.value);try{localStorage.setItem(ed,JSON.stringify(i))}catch{}}let S=i();function C(e){f!==e&&(f=e,x(),t(`ripper`,f))}a.checked=S.power!==!1,(f=!!_.ripper&&S.ripper===!0)&&t(`ripper`,!0),s.value=[`red`,`blue`].includes(S.edge)?S.edge:r.kit.red?`red`:`blue`,_.sheath?.ids.includes(S.sheath)&&(o.value=S.sheath),l.onclick=()=>C(!1),c.onclick=()=>C(!0),s.onchange=a.onchange=x,x(),y(`equip`).disabled=!1}),r.onpointerdown=e=>{r.setPointerCapture(e.pointerId),d=[e.clientX,u]},r.onpointermove=e=>{d&&(u=d[1]+(e.clientX-d[0])*.012,p())},r.onlostpointercapture=()=>d=null,new ResizeObserver(p).observe(r),y(`equip`).onclick=()=>{document.body.classList.add(`showroom`),n.showModal(),p()},n.addEventListener(`close`,()=>{e.preview(null),document.body.classList.remove(`showroom`),y(`equip`).blur()}),y(`apply`).onclick=()=>n.close()})(x9,b9.play),$(`#capacity`).textContent=`/ 400`;var S9=1e4,C9=new URL(location.href),w9=C9.searchParams.get(`target`),T9=Object.assign({"./chairs.js":()=>_9(()=>import(`./chairs-wM_Wlp5d.js`).then(e=>e.t),__vite__mapDeps([0,1])),"./photo.js":()=>_9(()=>import(`./photo-vMLsdMT3.js`),__vite__mapDeps([2,0,1,3]))}),E9=new Map,eS=w9===`towers`?`towers`:`fruit`,tS=!1,nS=e=>String(e).padStart(2,`0`),rS=0,iS=!1,aS=0,oS=0,sS=()=>!tS&&!$(`dialog[open]`),{cancel:cS,update:lS}=function(e,t,{canPlay:n,cut:r,focus:i}){let a=new Set,o=function(){let e=0,t=0,n=0,r=0;return{move:function(i,a,o=!0){e+=i,t+=a;let s=Math.hypot(e,t);if(s<6)return null;let c=n*e+r*t,l=n*t-r*e,u=c<0&&Math.abs(l)<=6*Math.hypot(e-n,t-r);s>46&&(e*=46/s,t*=46/s);let d=u&&o?{x:-n,y:-r,slash:!0}:n===0&&r===0||Math.abs(l)>1e-8||c<0?{x:e,y:t,slash:!1}:null;return n=e,r=t,d},reset:function(){e=t=n=r=0}}}(),s=[`ShiftLeft`,`ShiftRight`,`KeyZ`],c=[`KeyW`,`KeyA`,`KeyS`,`KeyD`],l=!1,u=!1,d=null,f=0,p=0,m=function(e,t,n){let r=document.createElement(`div`);r.id=`pointerLockHint`,r.setAttribute(`role`,`status`),r.style.cssText=`position:absolute;bottom:calc(100% + 8px);left:50%;transform:translateX(-50%);background:#05162bee;border-left:2px solid var(--cyan);padding:6px 12px`,document.getElementById(`bladeHint`).append(r);let i=!1,a=!1,o=null,s,c=()=>document.pointerLockElement===e;function l(t=``){clearTimeout(s),r.hidden=!t,r.textContent=t,e.style.cursor=t?`crosshair`:``}function u(e){e!==o||c()||(o=null,t()&&l(`鼠标未锁定 · 按 Z 重试，或点击场地锁定并出刀`))}function d(){if(!t()||c()||a||o)return;if(!e.requestPointerLock)return l(`浏览器不支持锁定鼠标 · 请在场地内操作`);let n=o={};s=setTimeout(()=>{o===n&&t()&&l(`请允许浏览器锁定鼠标`)},500);try{let t=e.requestPointerLock();t?.catch&&(n.promise=!0,t.catch(()=>u(n)))}catch{u(n)}}function f(){o=null,i=!1,l(),c()&&!a&&(a=!0,document.exitPointerLock())}return document.addEventListener(`pointerlockerror`,()=>{o&&!o.promise&&u(o)}),document.addEventListener(`pointerlockchange`,()=>{if(c()){if(a)return;if(!t())return f();o=null,i=!0,l()}else a?(a=!1,t()&&d()):i&&n()}),{request:d,release:f}}(e,()=>l&&n()&&!document.hidden,y),h=(e,t)=>function(e,t,n,r){let i=e*.5,a=t*.5,o=Math.hypot(e,t)/Math.hypot(n,r);return{a:{x:i-n*o,y:a-r*o},b:{x:i+n*o,y:a+r*o}}}(innerWidth,innerHeight,e,t),g=function(e,t){let n=new Map,r=!1,i=!1;function a(){for(let e of n.values())e.dx=e.dy=0}return{begin:function(e,t,o){n.size&&(r=!0),i=!1,n.set(e,{x:t,y:o,dx:0,dy:0}),a()},move:function(o,s,c){let l=n.get(o);if(!l)return;let u=s-l.x,d=c-l.y;if(!u&&!d)return;if(l.x=s,l.y=c,!r){e(u,d)&&(i=!0);return}if(n.size!==2)return;l.dx+=u,l.dy+=d;let[f,p]=n.values();(f.dx||f.dy)&&(p.dx||p.dy)&&(f.dx*p.dx+f.dy*p.dy>0&&t((f.dx+p.dx)/2,(f.dy+p.dy)/2),a())},end:function(e,t=!1){if(!n.delete(e))return!1;let o=i&&!r&&!t;return i=!1,n.size||(r=!1),a(),o},clear:function(){n.clear(),r=i=!1},has:e=>n.has(e),ids:()=>n.keys()}}(S,(e,t)=>{let n=2/Math.min(innerWidth,innerHeight);C(e*n,-t*n)}),_=document.createElement(`button`);function v(e){u=e,_.setAttribute(`aria-pressed`,String(e)),_.setAttribute(`aria-label`,e?`退出斩切模式`:`进入斩切模式`),document.body.classList.toggle(`touchBlade`,e)}function y(){a.clear();for(let t of g.ids())e.hasPointerCapture(t)&&e.releasePointerCapture(t);g.clear(),u&&v(!1),l=!1,o.reset(),d=null,t.aim(null),document.body.classList.remove(`directed`),f=p=0,t.orbit(0,0),i(!1),m.release()}function b(e=!1){l||u||(e?v(!0):l=!0,d={horizontal:h(1,0),vertical:h(0,1),free:null},t.aim(d.vertical),i(!0,!0),e||m.request())}function x(e,n=!1){let i=d.free?`free`:e===0?`horizontal`:`vertical`,{a,b:s}=d[i];r(a,s)&&(d[i]={a:s,b:a},t.aim(d[i],!1),n||o.reset())}function S(e,n){if(!e&&!n)return!1;let r=o.move(e,n,!u);return r?(d.free=h(r.x,r.y),r.slash?x(0,!0):t.aim(d.free),document.body.classList.add(`directed`),!0):!1}function C(e,n){f=Math.max(-.64,Math.min(.78,f-e*.7)),p=Math.max(-.44,Math.min(.25,p+n*.35)),t.orbit(f,p)}return _.id=`touchBlade`,_.type=`button`,_.innerHTML=`<span aria-hidden="true"></span>`,document.body.append(_),v(!1),_.onclick=()=>{if(n()&&!l){if(u)return y();b(!0)}},window.addEventListener(`keydown`,e=>{!n()||e.ctrlKey||e.altKey||e.metaKey||e.repeat||(s.includes(e.code)?(a.add(e.code),l?m.request():b()):l&&c.includes(e.code)&&a.add(e.code))}),window.addEventListener(`keyup`,e=>{a.delete(e.code),l&&s.includes(e.code)&&!s.some(e=>a.has(e))&&y()}),window.addEventListener(`mousemove`,e=>{if(!l||!n()||!e.movementX&&!e.movementY)return;let t=e.getCoalescedEvents?.();for(let n of t?.length?t:[e])S(n.movementX,n.movementY)}),e.oncontextmenu=e=>e.preventDefault(),e.onmousedown=e=>{l&&n()&&(e.button===0||e.button===2)&&(e.preventDefault(),m.request(),x(e.button))},e.onpointerdown=t=>{u&&t.pointerType!==`mouse`&&n()&&t.button===0&&(t.preventDefault(),e.setPointerCapture(t.pointerId),o.reset(),g.begin(t.pointerId,t.clientX,t.clientY))},e.onpointermove=e=>{if(g.has(e.pointerId)){for(let t of e.getCoalescedEvents?.()??[])g.move(e.pointerId,t.clientX,t.clientY);g.move(e.pointerId,e.clientX,e.clientY)}},e.onpointerup=e=>{if(g.has(e.pointerId)){if(!n())return y();g.move(e.pointerId,e.clientX,e.clientY),g.end(e.pointerId)&&x(0)}},e.onlostpointercapture=e.onpointercancel=e=>{g.has(e.pointerId)&&(g.end(e.pointerId,!0),o.reset())},document.addEventListener(`focusin`,()=>{(l||u)&&!n()&&y()}),document.addEventListener(`visibilitychange`,()=>{document.hidden&&y()}),window.addEventListener(`pagehide`,y),window.addEventListener(`blur`,y),window.addEventListener(`resize`,y),{cancel:y,update:function(e){if(u&&!n())return y();if(!l)return;if(!n())return y();let t=a.has(`KeyD`)-a.has(`KeyA`),r=a.has(`KeyW`)-a.has(`KeyS`),i=e/Math.max(1,Math.hypot(t,r));C(t*i,r*i)}}}(v9,x9,{canPlay:sS,cut(e,t){if(!(oS&&performance.now()>=oS))return x9.slash(e,t)},focus(e,t=!1){e!==iS&&b9.play(e?`enter`:`exit`),iS=e,document.body.classList.toggle(`blade`,t)}});function uS(){f9($(`#hits`),nS(aS)),f9($(`#pieces`),String(x9.count))}function dS(e){let t=Math.ceil(e/10);f9($(`#sec`),nS(Math.floor(t/100))),f9($(`#ms`),`.`+nS(t%100)),$(`#clock b`).style.transform=`scaleX(`+e/S9+`)`,document.body.classList.toggle(`urgent`,e<5e3)}function fS(e=!1){cS(),aS=0,x9.reset(eS,E9.get(eS));let t=h8[eS];v9.setAttribute(`aria-label`,t+`斩切场地`),$(`#resetBtn`).title=`重置`+t+` (R)`,$(`#resetBtn`).setAttribute(`aria-label`,`重置`+t);for(let t of document.querySelectorAll(`[data-target]`))t.setAttribute(`aria-pressed`,t.dataset.target===eS),t.disabled=e;oS=e?performance.now()+S9:0,document.body.classList.toggle(`timed`,e),$(`#start span`).textContent=e?`退出挑战`:`开始挑战`,dS(S9),uS()}var pS=$(`#targets`),mS=$(`#notice`),hS;function gS(e,t=0){clearTimeout(hS),mS.textContent=e,t&&(hS=setTimeout(()=>{mS.textContent=``},t))}function _S(e){if(e===`photo`)return T9[`./photo.js`];if(e===`vergil`||e===`tree`)return T9[`./chairs.js`]}async function vS(e){if(!sS()||oS||e===eS&&e!==`photo`)return;let t=_S(e),n=E9.get(e),r=n;tS=!0,pS.setAttribute(`aria-busy`,`true`),$(`#start`).disabled=!0;try{if(t&&(!n||e===`photo`&&e===eS)){e!==`photo`&&gS(`正在载入`+h8[e]+`…`);let n=await t();if(!(r=e===`photo`?await n.editPhoto():await n.loadChair(e)))return;E9.set(e,r)}if(!r&&e!==`fruit`&&e!==`towers`)return;let i=eS;eS=e;try{fS()}catch(t){throw eS=i,n?E9.set(e,n):E9.delete(e),r!==n&&r?.dispose?.(),fS(),t}r!==n&&n?.dispose?.(),C9.searchParams.set(`target`,eS),history.replaceState(null,``,C9),gS(e===`photo`?`再次选择“照片”可更换模型`:``,2200)}catch(t){console.error(`无法切换斩切目标`,t),gS(h8[e]+`加载失败，当前场景已保留`,4500)}finally{tS=!1,pS.removeAttribute(`aria-busy`),$(`#start`).disabled=!1}}for(let e of pS.querySelectorAll(`[data-target]`)){let t=e.dataset.target;e.hidden=!_S(t)&&t!==`fruit`&&t!==`towers`,e.onclick=()=>vS(t)}function yS(e){let t=rS?Math.max(0,(e-rS)/1e3):0,n=Math.min(t,.08);if(rS=e,lS(n),document.body.classList.toggle(`focus`,iS),x9.playing(iS),oS&&(dS(Math.min(S9,Math.max(0,oS-e))),e>=oS&&function(e){oS=0,cS(),x9.finish(),x9.draw(0,e,!1);let t=function(e,t,n){let r=document.createElement(`canvas`),i=900/Math.max(t.width,t.height);r.width=Math.round(t.width*i),r.height=Math.round(t.height*i);let a=r.getContext(`2d`),o=r.width,s=r.height;if(a.fillStyle=`#060f19`,a.fillRect(0,0,o,s),e.naturalWidth){let t=Math.max(o/e.naturalWidth,s/e.naturalHeight),n=e.naturalWidth*t,r=e.naturalHeight*t;a.globalAlpha=.65,a.drawImage(e,(o-n)/2,(s-r)/2,n,r),a.globalAlpha=1}return a.drawImage(t,0,0,o,s),a.drawImage(n,0,0,o,s),r.toDataURL(`image/jpeg`,.84)}($(`#city`),v9,y9),n=h8[eS];$(`#result img`).src=$(`#result a`).href=t,$(`#summary`).textContent=n+`　`+aS+` 刀　`+x9.count+` 碎块`,$(`#record`).textContent=function(e){if(!e.hits)return`本局没有命中，未计入排行榜`;let t=[...i9(),e].sort((e,t)=>t.hits-e.hits||t.pieces-e.pieces).slice(0,10);if(!t.includes(e))return`本局未进入前 10 名，可下载作品`;try{return localStorage.setItem(r9,JSON.stringify(t)),`作品已保存 · 本机排名第 `+(t.indexOf(e)+1)+` 名`}catch{return`本机存储不可用，请下载作品`}}({hits:aS,pieces:x9.count,target:n,image:t,date:Date.now()}),$(`#result`).showModal()}(e/1e3)),!$(`#result`).open){let r=x9.count;x9.draw(n,e/1e3,!0,t),r!==x9.count&&uS()}requestAnimationFrame(yS)}$(`#start`).onclick=()=>{tS||fS(!oS)},$(`#resetBtn`).onclick=()=>{tS||fS()},$(`#home`).onclick=()=>$(`#result`).close(),$(`#again`).onclick=()=>{$(`#result`).close(),fS(!0)},$(`#result`).addEventListener(`close`,()=>{oS||fS()}),$(`#ranks`).onclick=$(`#viewRanks`).onclick=function(){let e=$(`#rows`);e.replaceChildren();let t=i9();t.length||(e.textContent=`还没有作品，完成一次计时挑战即可上榜。`),t.forEach((t,n)=>{let r=document.createElement(`button`),i=new Date(t.date);r.innerHTML=`<strong>`+nS(n+1)+`</strong><img alt=""><span></span><small></small><b>`+t.hits+` 刀</b><span>`+t.pieces+` 块</span>`,r.querySelector(`span`).textContent=Object.values(h8).includes(t.target)?t.target:`历史作品`,r.querySelector(`img`).src=t.image,r.querySelector(`small`).textContent=i.getMonth()+1+`/`+i.getDate(),r.onclick=()=>{$(`#art img`).src=$(`#art a`).href=t.image,$(`#art`).showModal()},e.append(r)}),$(`#ranking`).showModal()},$(`#help`).onclick=()=>$(`#info`).showModal(),$(`#sound`).onclick=()=>{let e=b9.toggle();$(`#sound`).setAttribute(`aria-pressed`,String(e)),$(`#sound`).title=e?`关闭音效 (M)`:`开启音效 (M)`},document.querySelectorAll(`.close`).forEach(e=>e.onclick=()=>e.closest(`dialog`).close()),$(`#full`).hidden=!document.fullscreenEnabled,$(`#full`).onclick=async()=>{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()},window.addEventListener(`keydown`,e=>{if(!(!sS()||e.ctrlKey||e.altKey||e.metaKey||e.repeat)){if(e.code===`KeyE`&&!oS&&!iS&&$(`#equip`).click(),e.code===`KeyV`){let e=x9.toggleView();$(`#viewHint`).textContent=e?`V 贴肩视角`:`V 全身视角`}if(e.code===`KeyM`&&$(`#sound`).click(),e.key===`Escape`&&iS)return cS();(e.key===`Escape`||e.key.toLowerCase()===`r`)&&fS()}}),fS(),_S(w9)&&vS(w9),requestAnimationFrame(yS);export{J as S,ll as _,ep as a,W as b,Sg as c,um as d,pm as f,a0 as g,p_ as h,nb as i,X as l,gh as m,tx as n,yp as o,U as p,hb as r,lm as s,_9 as t,rf as u,ff as v,G as x,d_ as y};