(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const wa="174",ts={ROTATE:0,DOLLY:1,PAN:2},ji={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},qh=0,Qa=1,Yh=2,kc=1,Gc=2,Rn=3,ti=0,Be=1,Qe=2,Fn=0,es=1,Us=2,tl=3,el=4,Zh=5,di=100,jh=101,Kh=102,$h=103,Jh=104,Qh=200,tu=201,eu=202,nu=203,Lo=204,Do=205,iu=206,su=207,ru=208,ou=209,au=210,lu=211,cu=212,hu=213,uu=214,Io=0,Uo=1,No=2,ss=3,zo=4,Fo=5,Oo=6,Bo=7,Hc=0,fu=1,du=2,Jn=0,Vc=1,Wc=2,Xc=3,Ea=4,qc=5,Yc=6,Zc=7,jc=300,rs=301,os=302,ko=303,Go=304,Or=306,yi=1e3,gi=1001,Ho=1002,je=1003,pu=1004,Ys=1005,pn=1006,Wr=1007,_i=1008,Gn=1009,Kc=1010,$c=1011,Ns=1012,Ta=1013,Mi=1014,mn=1015,On=1016,Aa=1017,Ca=1018,as=1020,Jc=35902,Qc=1021,th=1022,hn=1023,eh=1024,nh=1025,ns=1026,ls=1027,Ra=1028,Pa=1029,ih=1030,La=1031,Da=1033,Mr=33776,Sr=33777,br=33778,wr=33779,Vo=35840,Wo=35841,Xo=35842,qo=35843,Yo=36196,Zo=37492,jo=37496,Ko=37808,$o=37809,Jo=37810,Qo=37811,ta=37812,ea=37813,na=37814,ia=37815,sa=37816,ra=37817,oa=37818,aa=37819,la=37820,ca=37821,Er=36492,ha=36494,ua=36495,sh=36283,fa=36284,da=36285,pa=36286,mu=3200,gu=3201,rh=0,_u=1,Ln="",Se="srgb",cs="srgb-linear",Lr="linear",ae="srgb",Li=7680,nl=519,xu=512,vu=513,yu=514,oh=515,Mu=516,Su=517,bu=518,wu=519,il=35044,sl="300 es",In=2e3,Dr=2001;class Ti{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Pe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let rl=1234567;const Ps=Math.PI/180,hs=180/Math.PI;function Ai(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pe[i&255]+Pe[i>>8&255]+Pe[i>>16&255]+Pe[i>>24&255]+"-"+Pe[t&255]+Pe[t>>8&255]+"-"+Pe[t>>16&15|64]+Pe[t>>24&255]+"-"+Pe[e&63|128]+Pe[e>>8&255]+"-"+Pe[e>>16&255]+Pe[e>>24&255]+Pe[n&255]+Pe[n>>8&255]+Pe[n>>16&255]+Pe[n>>24&255]).toLowerCase()}function Kt(i,t,e){return Math.max(t,Math.min(e,i))}function Ia(i,t){return(i%t+t)%t}function Eu(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Tu(i,t,e){return i!==t?(e-i)/(t-i):0}function Ls(i,t,e){return(1-e)*i+e*t}function Au(i,t,e,n){return Ls(i,t,1-Math.exp(-e*n))}function Cu(i,t=1){return t-Math.abs(Ia(i,t*2)-t)}function Ru(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Pu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Lu(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Du(i,t){return i+Math.random()*(t-i)}function Iu(i){return i*(.5-Math.random())}function Uu(i){i!==void 0&&(rl=i);let t=rl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Nu(i){return i*Ps}function zu(i){return i*hs}function Fu(i){return(i&i-1)===0&&i!==0}function Ou(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Bu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ku(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),m=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*m,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*m,a*c);break;case"ZYZ":i.set(l*m,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Zi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Fe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const _n={DEG2RAD:Ps,RAD2DEG:hs,generateUUID:Ai,clamp:Kt,euclideanModulo:Ia,mapLinear:Eu,inverseLerp:Tu,lerp:Ls,damp:Au,pingpong:Cu,smoothstep:Ru,smootherstep:Pu,randInt:Lu,randFloat:Du,randFloatSpread:Iu,seededRandom:Uu,degToRad:Nu,radToDeg:zu,isPowerOfTwo:Fu,ceilPowerOfTwo:Ou,floorPowerOfTwo:Bu,setQuaternionFromProperEuler:ku,normalize:Fe,denormalize:Zi};class vt{constructor(t=0,e=0){vt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class jt{constructor(t,e,n,s,r,o,a,l,c){jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],x=s[0],g=s[3],p=s[6],b=s[1],y=s[4],M=s[7],P=s[2],_=s[5],C=s[8];return r[0]=o*x+a*b+l*P,r[3]=o*g+a*y+l*_,r[6]=o*p+a*M+l*C,r[1]=c*x+h*b+u*P,r[4]=c*g+h*y+u*_,r[7]=c*p+h*M+u*C,r[2]=f*x+d*b+m*P,r[5]=f*g+d*y+m*_,r[8]=f*p+d*M+m*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,m=e*u+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/m;return t[0]=u*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=f*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Xr.makeScale(t,e)),this}rotate(t){return this.premultiply(Xr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Xr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Xr=new jt;function ah(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ir(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Gu(){const i=Ir("canvas");return i.style.display="block",i}const ol={};function hi(i){i in ol||(ol[i]=!0,console.warn(i))}function Hu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Vu(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Wu(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const al=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ll=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xu(){const i={enabled:!0,workingColorSpace:cs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ae&&(s.r=Bn(s.r),s.g=Bn(s.g),s.b=Bn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ae&&(s.r=is(s.r),s.g=is(s.g),s.b=is(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ln?Lr:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[cs]:{primaries:t,whitePoint:n,transfer:Lr,toXYZ:al,fromXYZ:ll,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Se},outputColorSpaceConfig:{drawingBufferColorSpace:Se}},[Se]:{primaries:t,whitePoint:n,transfer:ae,toXYZ:al,fromXYZ:ll,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Se}}}),i}const ne=Xu();function Bn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function is(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Di;class qu{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Di===void 0&&(Di=Ir("canvas")),Di.width=t.width,Di.height=t.height;const n=Di.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Di}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ir("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Bn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Bn(e[n]/255)*255):e[n]=Bn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Yu=0;class Ua{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Yu++}),this.uuid=Ai(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(qr(s[o].image)):r.push(qr(s[o]))}else r=qr(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function qr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?qu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Zu=0;class Ue extends Ti{constructor(t=Ue.DEFAULT_IMAGE,e=Ue.DEFAULT_MAPPING,n=gi,s=gi,r=pn,o=_i,a=hn,l=Gn,c=Ue.DEFAULT_ANISOTROPY,h=Ln){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zu++}),this.uuid=Ai(),this.name="",this.source=new Ua(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new vt(0,0),this.repeat=new vt(1,1),this.center=new vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==jc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case yi:t.x=t.x-Math.floor(t.x);break;case gi:t.x=t.x<0?0:1;break;case Ho:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case yi:t.y=t.y-Math.floor(t.y);break;case gi:t.y=t.y<0?0:1;break;case Ho:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ue.DEFAULT_IMAGE=null;Ue.DEFAULT_MAPPING=jc;Ue.DEFAULT_ANISOTROPY=1;class _e{constructor(t=0,e=0,n=0,s=1){_e.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,M=(d+1)/2,P=(p+1)/2,_=(h+f)/4,C=(u+x)/4,L=(m+g)/4;return y>M&&y>P?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=_/n,r=C/n):M>P?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=_/s,r=L/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=C/r,s=L/r),this.set(n,s,r,e),this}let b=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(g-m)/b,this.y=(u-x)/b,this.z=(f-h)/b,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this.w=Kt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this.w=Kt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ju extends Ti{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Ue(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ua(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class fn extends ju{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class lh extends Ue{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=je,this.minFilter=je,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ku extends Ue{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=je,this.minFilter=je,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ei{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3];const f=r[o+0],d=r[o+1],m=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=m,t[e+3]=x;return}if(u!==x||l!==f||c!==d||h!==m){let g=1-a;const p=l*f+c*d+h*m+u*x,b=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const P=Math.sqrt(y),_=Math.atan2(P,p*b);g=Math.sin(g*_)/P,a=Math.sin(a*_)/P}const M=a*b;if(l=l*g+f*M,c=c*g+d*M,h=h*g+m*M,u=u*g+x*M,g===1-a){const P=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=P,c*=P,h*=P,u*=P}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return t[e]=a*m+h*u+l*d-c*f,t[e+1]=l*m+h*f+c*u-a*d,t[e+2]=c*m+h*d+a*f-l*u,t[e+3]=h*m-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Kt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class H{constructor(t=0,e=0,n=0){H.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(cl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(cl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Yr.copy(this).projectOnVector(t),this.sub(Yr)}reflect(t){return this.sub(Yr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Yr=new H,cl=new ei;class Ci{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(rn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(rn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=rn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,rn):rn.fromBufferAttribute(r,o),rn.applyMatrix4(t.matrixWorld),this.expandByPoint(rn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Zs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Zs.copy(n.boundingBox)),Zs.applyMatrix4(t.matrixWorld),this.union(Zs)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,rn),rn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(_s),js.subVectors(this.max,_s),Ii.subVectors(t.a,_s),Ui.subVectors(t.b,_s),Ni.subVectors(t.c,_s),Vn.subVectors(Ui,Ii),Wn.subVectors(Ni,Ui),ii.subVectors(Ii,Ni);let e=[0,-Vn.z,Vn.y,0,-Wn.z,Wn.y,0,-ii.z,ii.y,Vn.z,0,-Vn.x,Wn.z,0,-Wn.x,ii.z,0,-ii.x,-Vn.y,Vn.x,0,-Wn.y,Wn.x,0,-ii.y,ii.x,0];return!Zr(e,Ii,Ui,Ni,js)||(e=[1,0,0,0,1,0,0,0,1],!Zr(e,Ii,Ui,Ni,js))?!1:(Ks.crossVectors(Vn,Wn),e=[Ks.x,Ks.y,Ks.z],Zr(e,Ii,Ui,Ni,js))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,rn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(rn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(bn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const bn=[new H,new H,new H,new H,new H,new H,new H,new H],rn=new H,Zs=new Ci,Ii=new H,Ui=new H,Ni=new H,Vn=new H,Wn=new H,ii=new H,_s=new H,js=new H,Ks=new H,si=new H;function Zr(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){si.fromArray(i,r);const a=s.x*Math.abs(si.x)+s.y*Math.abs(si.y)+s.z*Math.abs(si.z),l=t.dot(si),c=e.dot(si),h=n.dot(si);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const $u=new Ci,xs=new H,jr=new H;class ks{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):$u.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;xs.subVectors(t,this.center);const e=xs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(xs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(jr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(xs.copy(t.center).add(jr)),this.expandByPoint(xs.copy(t.center).sub(jr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const wn=new H,Kr=new H,$s=new H,Xn=new H,$r=new H,Js=new H,Jr=new H;class ch{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,wn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=wn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(wn.copy(this.origin).addScaledVector(this.direction,e),wn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Kr.copy(t).add(e).multiplyScalar(.5),$s.copy(e).sub(t).normalize(),Xn.copy(this.origin).sub(Kr);const r=t.distanceTo(e)*.5,o=-this.direction.dot($s),a=Xn.dot(this.direction),l=-Xn.dot($s),c=Xn.lengthSq(),h=Math.abs(1-o*o);let u,f,d,m;if(h>0)if(u=o*l-a,f=o*a-l,m=r*h,u>=0)if(f>=-m)if(f<=m){const x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Kr).addScaledVector($s,f),d}intersectSphere(t,e){wn.subVectors(t.center,this.origin);const n=wn.dot(this.direction),s=wn.dot(wn)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,wn)!==null}intersectTriangle(t,e,n,s,r){$r.subVectors(e,t),Js.subVectors(n,t),Jr.crossVectors($r,Js);let o=this.direction.dot(Jr),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Xn.subVectors(this.origin,t);const l=a*this.direction.dot(Js.crossVectors(Xn,Js));if(l<0)return null;const c=a*this.direction.dot($r.cross(Xn));if(c<0||l+c>o)return null;const h=-a*Xn.dot(Jr);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class te{constructor(t,e,n,s,r,o,a,l,c,h,u,f,d,m,x,g){te.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,f,d,m,x,g)}set(t,e,n,s,r,o,a,l,c,h,u,f,d,m,x,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new te().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/zi.setFromMatrixColumn(t,0).length(),r=1/zi.setFromMatrixColumn(t,1).length(),o=1/zi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=o*h,d=o*u,m=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+m*c,e[5]=f-x*c,e[9]=-a*l,e[2]=x-f*c,e[6]=m+d*c,e[10]=o*l}else if(t.order==="YXZ"){const f=l*h,d=l*u,m=c*h,x=c*u;e[0]=f+x*a,e[4]=m*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-m,e[6]=x+f*a,e[10]=o*l}else if(t.order==="ZXY"){const f=l*h,d=l*u,m=c*h,x=c*u;e[0]=f-x*a,e[4]=-o*u,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const f=o*h,d=o*u,m=a*h,x=a*u;e[0]=l*h,e[4]=m*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const f=o*l,d=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=x-f*u,e[8]=m*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+m,e[10]=f-x*u}else if(t.order==="XZY"){const f=o*l,d=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ju,t,Qu)}lookAt(t,e,n){const s=this.elements;return qe.subVectors(t,e),qe.lengthSq()===0&&(qe.z=1),qe.normalize(),qn.crossVectors(n,qe),qn.lengthSq()===0&&(Math.abs(n.z)===1?qe.x+=1e-4:qe.z+=1e-4,qe.normalize(),qn.crossVectors(n,qe)),qn.normalize(),Qs.crossVectors(qe,qn),s[0]=qn.x,s[4]=Qs.x,s[8]=qe.x,s[1]=qn.y,s[5]=Qs.y,s[9]=qe.y,s[2]=qn.z,s[6]=Qs.z,s[10]=qe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],x=n[6],g=n[10],p=n[14],b=n[3],y=n[7],M=n[11],P=n[15],_=s[0],C=s[4],L=s[8],E=s[12],w=s[1],D=s[5],W=s[9],G=s[13],F=s[2],N=s[6],I=s[10],J=s[14],k=s[3],$=s[7],et=s[11],st=s[15];return r[0]=o*_+a*w+l*F+c*k,r[4]=o*C+a*D+l*N+c*$,r[8]=o*L+a*W+l*I+c*et,r[12]=o*E+a*G+l*J+c*st,r[1]=h*_+u*w+f*F+d*k,r[5]=h*C+u*D+f*N+d*$,r[9]=h*L+u*W+f*I+d*et,r[13]=h*E+u*G+f*J+d*st,r[2]=m*_+x*w+g*F+p*k,r[6]=m*C+x*D+g*N+p*$,r[10]=m*L+x*W+g*I+p*et,r[14]=m*E+x*G+g*J+p*st,r[3]=b*_+y*w+M*F+P*k,r[7]=b*C+y*D+M*N+P*$,r[11]=b*L+y*W+M*I+P*et,r[15]=b*E+y*G+M*J+P*st,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+r*l*u-s*c*u-r*a*f+n*c*f+s*a*d-n*l*d)+x*(+e*l*d-e*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+g*(+e*c*u-e*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+p*(-s*a*h-e*l*u+e*a*f+s*o*u-n*o*f+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],x=t[13],g=t[14],p=t[15],b=u*g*c-x*f*c+x*l*d-a*g*d-u*l*p+a*f*p,y=m*f*c-h*g*c-m*l*d+o*g*d+h*l*p-o*f*p,M=h*x*c-m*u*c+m*a*d-o*x*d-h*a*p+o*u*p,P=m*u*l-h*x*l-m*a*f+o*x*f+h*a*g-o*u*g,_=e*b+n*y+s*M+r*P;if(_===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/_;return t[0]=b*C,t[1]=(x*f*r-u*g*r-x*s*d+n*g*d+u*s*p-n*f*p)*C,t[2]=(a*g*r-x*l*r+x*s*c-n*g*c-a*s*p+n*l*p)*C,t[3]=(u*l*r-a*f*r-u*s*c+n*f*c+a*s*d-n*l*d)*C,t[4]=y*C,t[5]=(h*g*r-m*f*r+m*s*d-e*g*d-h*s*p+e*f*p)*C,t[6]=(m*l*r-o*g*r-m*s*c+e*g*c+o*s*p-e*l*p)*C,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*d+e*l*d)*C,t[8]=M*C,t[9]=(m*u*r-h*x*r-m*n*d+e*x*d+h*n*p-e*u*p)*C,t[10]=(o*x*r-m*a*r+m*n*c-e*x*c-o*n*p+e*a*p)*C,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*d-e*a*d)*C,t[12]=P*C,t[13]=(h*x*s-m*u*s+m*n*f-e*x*f-h*n*g+e*u*g)*C,t[14]=(m*a*s-o*x*s-m*n*l+e*x*l+o*n*g-e*a*g)*C,t[15]=(o*u*s-h*a*s+h*n*l-e*u*l-o*n*f+e*a*f)*C,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,m=r*u,x=o*h,g=o*u,p=a*u,b=l*c,y=l*h,M=l*u,P=n.x,_=n.y,C=n.z;return s[0]=(1-(x+p))*P,s[1]=(d+M)*P,s[2]=(m-y)*P,s[3]=0,s[4]=(d-M)*_,s[5]=(1-(f+p))*_,s[6]=(g+b)*_,s[7]=0,s[8]=(m+y)*C,s[9]=(g-b)*C,s[10]=(1-(f+x))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=zi.set(s[0],s[1],s[2]).length();const o=zi.set(s[4],s[5],s[6]).length(),a=zi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],on.copy(this);const c=1/r,h=1/o,u=1/a;return on.elements[0]*=c,on.elements[1]*=c,on.elements[2]*=c,on.elements[4]*=h,on.elements[5]*=h,on.elements[6]*=h,on.elements[8]*=u,on.elements[9]*=u,on.elements[10]*=u,e.setFromRotationMatrix(on),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=In){const l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s);let d,m;if(a===In)d=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Dr)d=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=In){const l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(o-r),f=(e+t)*c,d=(n+s)*h;let m,x;if(a===In)m=(o+r)*u,x=-2*u;else if(a===Dr)m=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const zi=new H,on=new te,Ju=new H(0,0,0),Qu=new H(1,1,1),qn=new H,Qs=new H,qe=new H,hl=new te,ul=new ei;class yn{constructor(t=0,e=0,n=0,s=yn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Kt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Kt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return hl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(hl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ul.setFromEuler(this),this.setFromQuaternion(ul,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}yn.DEFAULT_ORDER="XYZ";class hh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let tf=0;const fl=new H,Fi=new ei,En=new te,tr=new H,vs=new H,ef=new H,nf=new ei,dl=new H(1,0,0),pl=new H(0,1,0),ml=new H(0,0,1),gl={type:"added"},sf={type:"removed"},Oi={type:"childadded",child:null},Qr={type:"childremoved",child:null};class be extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tf++}),this.uuid=Ai(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=be.DEFAULT_UP.clone();const t=new H,e=new yn,n=new ei,s=new H(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new te},normalMatrix:{value:new jt}}),this.matrix=new te,this.matrixWorld=new te,this.matrixAutoUpdate=be.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new hh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Fi.setFromAxisAngle(t,e),this.quaternion.multiply(Fi),this}rotateOnWorldAxis(t,e){return Fi.setFromAxisAngle(t,e),this.quaternion.premultiply(Fi),this}rotateX(t){return this.rotateOnAxis(dl,t)}rotateY(t){return this.rotateOnAxis(pl,t)}rotateZ(t){return this.rotateOnAxis(ml,t)}translateOnAxis(t,e){return fl.copy(t).applyQuaternion(this.quaternion),this.position.add(fl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(dl,t)}translateY(t){return this.translateOnAxis(pl,t)}translateZ(t){return this.translateOnAxis(ml,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(En.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?tr.copy(t):tr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),vs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?En.lookAt(vs,tr,this.up):En.lookAt(tr,vs,this.up),this.quaternion.setFromRotationMatrix(En),s&&(En.extractRotation(s.matrixWorld),Fi.setFromRotationMatrix(En),this.quaternion.premultiply(Fi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(gl),Oi.child=t,this.dispatchEvent(Oi),Oi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(sf),Qr.child=t,this.dispatchEvent(Qr),Qr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),En.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),En.multiply(t.parent.matrixWorld)),t.applyMatrix4(En),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(gl),Oi.child=t,this.dispatchEvent(Oi),Oi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vs,t,ef),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vs,nf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}be.DEFAULT_UP=new H(0,1,0);be.DEFAULT_MATRIX_AUTO_UPDATE=!0;be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const an=new H,Tn=new H,to=new H,An=new H,Bi=new H,ki=new H,_l=new H,eo=new H,no=new H,io=new H,so=new _e,ro=new _e,oo=new _e;class cn{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),an.subVectors(t,e),s.cross(an);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){an.subVectors(s,e),Tn.subVectors(n,e),to.subVectors(t,e);const o=an.dot(an),a=an.dot(Tn),l=an.dot(to),c=Tn.dot(Tn),h=Tn.dot(to),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(c*l-a*h)*f,m=(o*h-a*l)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,An)===null?!1:An.x>=0&&An.y>=0&&An.x+An.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,An)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,An.x),l.addScaledVector(o,An.y),l.addScaledVector(a,An.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return so.setScalar(0),ro.setScalar(0),oo.setScalar(0),so.fromBufferAttribute(t,e),ro.fromBufferAttribute(t,n),oo.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(so,r.x),o.addScaledVector(ro,r.y),o.addScaledVector(oo,r.z),o}static isFrontFacing(t,e,n,s){return an.subVectors(n,e),Tn.subVectors(t,e),an.cross(Tn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return an.subVectors(this.c,this.b),Tn.subVectors(this.a,this.b),an.cross(Tn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return cn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return cn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return cn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return cn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return cn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Bi.subVectors(s,n),ki.subVectors(r,n),eo.subVectors(t,n);const l=Bi.dot(eo),c=ki.dot(eo);if(l<=0&&c<=0)return e.copy(n);no.subVectors(t,s);const h=Bi.dot(no),u=ki.dot(no);if(h>=0&&u<=h)return e.copy(s);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Bi,o);io.subVectors(t,r);const d=Bi.dot(io),m=ki.dot(io);if(m>=0&&d<=m)return e.copy(r);const x=d*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(ki,a);const g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return _l.subVectors(r,s),a=(u-h)/(u-h+(d-m)),e.copy(s).addScaledVector(_l,a);const p=1/(g+x+f);return o=x*p,a=f*p,e.copy(n).addScaledVector(Bi,o).addScaledVector(ki,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const uh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yn={h:0,s:0,l:0},er={h:0,s:0,l:0};function ao(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Gt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Se){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,ne.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ne.workingColorSpace){if(t=Ia(t,1),e=Kt(e,0,1),n=Kt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ao(o,r,t+1/3),this.g=ao(o,r,t),this.b=ao(o,r,t-1/3)}return ne.toWorkingColorSpace(this,s),this}setStyle(t,e=Se){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Se){const n=uh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Bn(t.r),this.g=Bn(t.g),this.b=Bn(t.b),this}copyLinearToSRGB(t){return this.r=is(t.r),this.g=is(t.g),this.b=is(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Se){return ne.fromWorkingColorSpace(Le.copy(this),t),Math.round(Kt(Le.r*255,0,255))*65536+Math.round(Kt(Le.g*255,0,255))*256+Math.round(Kt(Le.b*255,0,255))}getHexString(t=Se){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.fromWorkingColorSpace(Le.copy(this),e);const n=Le.r,s=Le.g,r=Le.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ne.workingColorSpace){return ne.fromWorkingColorSpace(Le.copy(this),e),t.r=Le.r,t.g=Le.g,t.b=Le.b,t}getStyle(t=Se){ne.fromWorkingColorSpace(Le.copy(this),t);const e=Le.r,n=Le.g,s=Le.b;return t!==Se?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Yn),this.setHSL(Yn.h+t,Yn.s+e,Yn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Yn),t.getHSL(er);const n=Ls(Yn.h,er.h,e),s=Ls(Yn.s,er.s,e),r=Ls(Yn.l,er.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Le=new Gt;Gt.NAMES=uh;let rf=0;class Gs extends Ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rf++}),this.uuid=Ai(),this.name="",this.type="Material",this.blending=es,this.side=ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Lo,this.blendDst=Do,this.blendEquation=di,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=ss,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Li,this.stencilZFail=Li,this.stencilZPass=Li,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==es&&(n.blending=this.blending),this.side!==ti&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Lo&&(n.blendSrc=this.blendSrc),this.blendDst!==Do&&(n.blendDst=this.blendDst),this.blendEquation!==di&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ss&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==nl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Li&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Li&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Li&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Si extends Gs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=Hc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ve=new H,nr=new vt;let of=0;class Ve{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:of++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=il,this.updateRanges=[],this.gpuType=mn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)nr.fromBufferAttribute(this,e),nr.applyMatrix3(t),this.setXY(e,nr.x,nr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.applyMatrix3(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.applyMatrix4(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.applyNormalMatrix(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.transformDirection(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Zi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Fe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Zi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Zi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Zi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Zi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array),s=Fe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array),s=Fe(s,this.array),r=Fe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==il&&(t.usage=this.usage),t}}class fh extends Ve{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class dh extends Ve{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Jt extends Ve{constructor(t,e,n){super(new Float32Array(t),e,n)}}let af=0;const Je=new te,lo=new be,Gi=new H,Ye=new Ci,ys=new Ci,Ce=new H;class Ae extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:af++}),this.uuid=Ai(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ah(t)?dh:fh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Je.makeRotationFromQuaternion(t),this.applyMatrix4(Je),this}rotateX(t){return Je.makeRotationX(t),this.applyMatrix4(Je),this}rotateY(t){return Je.makeRotationY(t),this.applyMatrix4(Je),this}rotateZ(t){return Je.makeRotationZ(t),this.applyMatrix4(Je),this}translate(t,e,n){return Je.makeTranslation(t,e,n),this.applyMatrix4(Je),this}scale(t,e,n){return Je.makeScale(t,e,n),this.applyMatrix4(Je),this}lookAt(t){return lo.lookAt(t),lo.updateMatrix(),this.applyMatrix4(lo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gi).negate(),this.translate(Gi.x,Gi.y,Gi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Jt(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ci);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Ye.setFromBufferAttribute(r),this.morphTargetsRelative?(Ce.addVectors(this.boundingBox.min,Ye.min),this.boundingBox.expandByPoint(Ce),Ce.addVectors(this.boundingBox.max,Ye.max),this.boundingBox.expandByPoint(Ce)):(this.boundingBox.expandByPoint(Ye.min),this.boundingBox.expandByPoint(Ye.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ks);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){const n=this.boundingSphere.center;if(Ye.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];ys.setFromBufferAttribute(a),this.morphTargetsRelative?(Ce.addVectors(Ye.min,ys.min),Ye.expandByPoint(Ce),Ce.addVectors(Ye.max,ys.max),Ye.expandByPoint(Ce)):(Ye.expandByPoint(ys.min),Ye.expandByPoint(ys.max))}Ye.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ce.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ce));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ce.fromBufferAttribute(a,c),l&&(Gi.fromBufferAttribute(t,c),Ce.add(Gi)),s=Math.max(s,n.distanceToSquared(Ce))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ve(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let L=0;L<n.count;L++)a[L]=new H,l[L]=new H;const c=new H,h=new H,u=new H,f=new vt,d=new vt,m=new vt,x=new H,g=new H;function p(L,E,w){c.fromBufferAttribute(n,L),h.fromBufferAttribute(n,E),u.fromBufferAttribute(n,w),f.fromBufferAttribute(r,L),d.fromBufferAttribute(r,E),m.fromBufferAttribute(r,w),h.sub(c),u.sub(c),d.sub(f),m.sub(f);const D=1/(d.x*m.y-m.x*d.y);isFinite(D)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(D),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(D),a[L].add(x),a[E].add(x),a[w].add(x),l[L].add(g),l[E].add(g),l[w].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let L=0,E=b.length;L<E;++L){const w=b[L],D=w.start,W=w.count;for(let G=D,F=D+W;G<F;G+=3)p(t.getX(G+0),t.getX(G+1),t.getX(G+2))}const y=new H,M=new H,P=new H,_=new H;function C(L){P.fromBufferAttribute(s,L),_.copy(P);const E=a[L];y.copy(E),y.sub(P.multiplyScalar(P.dot(E))).normalize(),M.crossVectors(_,E);const D=M.dot(l[L])<0?-1:1;o.setXYZW(L,y.x,y.y,y.z,D)}for(let L=0,E=b.length;L<E;++L){const w=b[L],D=w.start,W=w.count;for(let G=D,F=D+W;G<F;G+=3)C(t.getX(G+0)),C(t.getX(G+1)),C(t.getX(G+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ve(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new H,r=new H,o=new H,a=new H,l=new H,c=new H,h=new H,u=new H;if(t)for(let f=0,d=t.count;f<d;f+=3){const m=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ce.fromBufferAttribute(t,e),Ce.normalize(),t.setXYZ(e,Ce.x,Ce.y,Ce.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h);let d=0,m=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let p=0;p<h;p++)f[m++]=c[d++]}return new Ve(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ae,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const xl=new te,ri=new ch,ir=new ks,vl=new H,sr=new H,rr=new H,or=new H,co=new H,ar=new H,yl=new H,lr=new H;class Xt extends be{constructor(t=new Ae,e=new Si){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){ar.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(co.fromBufferAttribute(u,t),o?ar.addScaledVector(co,h):ar.addScaledVector(co.sub(e),h))}e.add(ar)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ir.copy(n.boundingSphere),ir.applyMatrix4(r),ri.copy(t.ray).recast(t.near),!(ir.containsPoint(ri.origin)===!1&&(ri.intersectSphere(ir,vl)===null||ri.origin.distanceToSquared(vl)>(t.far-t.near)**2))&&(xl.copy(r).invert(),ri.copy(t.ray).applyMatrix4(xl),!(n.boundingBox!==null&&ri.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ri)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){const g=f[m],p=o[g.materialIndex],b=Math.max(g.start,d.start),y=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let M=b,P=y;M<P;M+=3){const _=a.getX(M),C=a.getX(M+1),L=a.getX(M+2);s=cr(this,p,t,n,c,h,u,_,C,L),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){const b=a.getX(g),y=a.getX(g+1),M=a.getX(g+2);s=cr(this,o,t,n,c,h,u,b,y,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){const g=f[m],p=o[g.materialIndex],b=Math.max(g.start,d.start),y=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let M=b,P=y;M<P;M+=3){const _=M,C=M+1,L=M+2;s=cr(this,p,t,n,c,h,u,_,C,L),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){const b=g,y=g+1,M=g+2;s=cr(this,o,t,n,c,h,u,b,y,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function lf(i,t,e,n,s,r,o,a){let l;if(t.side===Be?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===ti,a),l===null)return null;lr.copy(a),lr.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(lr);return c<e.near||c>e.far?null:{distance:c,point:lr.clone(),object:i}}function cr(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,sr),i.getVertexPosition(l,rr),i.getVertexPosition(c,or);const h=lf(i,t,e,n,sr,rr,or,yl);if(h){const u=new H;cn.getBarycoord(yl,sr,rr,or,u),s&&(h.uv=cn.getInterpolatedAttribute(s,a,l,c,u,new vt)),r&&(h.uv1=cn.getInterpolatedAttribute(r,a,l,c,u,new vt)),o&&(h.normal=cn.getInterpolatedAttribute(o,a,l,c,u,new H),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new H,materialIndex:0};cn.getNormal(sr,rr,or,f.normal),h.face=f,h.barycoord=u}return h}class fe extends Ae{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let f=0,d=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Jt(c,3)),this.setAttribute("normal",new Jt(h,3)),this.setAttribute("uv",new Jt(u,2));function m(x,g,p,b,y,M,P,_,C,L,E){const w=M/C,D=P/L,W=M/2,G=P/2,F=_/2,N=C+1,I=L+1;let J=0,k=0;const $=new H;for(let et=0;et<I;et++){const st=et*D-G;for(let xt=0;xt<N;xt++){const rt=xt*w-W;$[x]=rt*b,$[g]=st*y,$[p]=F,c.push($.x,$.y,$.z),$[x]=0,$[g]=0,$[p]=_>0?1:-1,h.push($.x,$.y,$.z),u.push(xt/C),u.push(1-et/L),J+=1}}for(let et=0;et<L;et++)for(let st=0;st<C;st++){const xt=f+st+N*et,rt=f+st+N*(et+1),j=f+(st+1)+N*(et+1),q=f+(st+1)+N*et;l.push(xt,rt,q),l.push(rt,j,q),k+=6}a.addGroup(d,k,E),d+=k,f+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fe(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function us(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Oe(i){const t={};for(let e=0;e<i.length;e++){const n=us(i[e]);for(const s in n)t[s]=n[s]}return t}function cf(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ph(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}const zs={clone:us,merge:Oe};var hf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,uf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ie extends Gs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hf,this.fragmentShader=uf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=us(t.uniforms),this.uniformsGroups=cf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class mh extends be{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new te,this.projectionMatrix=new te,this.projectionMatrixInverse=new te,this.coordinateSystem=In}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Zn=new H,Ml=new vt,Sl=new vt;class Ze extends mh{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=hs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ps*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return hs*2*Math.atan(Math.tan(Ps*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Zn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Zn.x,Zn.y).multiplyScalar(-t/Zn.z),Zn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zn.x,Zn.y).multiplyScalar(-t/Zn.z)}getViewSize(t,e){return this.getViewBounds(t,Ml,Sl),e.subVectors(Sl,Ml)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ps*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Hi=-90,Vi=1;class ff extends be{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Ze(Hi,Vi,t,e);s.layers=this.layers,this.add(s);const r=new Ze(Hi,Vi,t,e);r.layers=this.layers,this.add(r);const o=new Ze(Hi,Vi,t,e);o.layers=this.layers,this.add(o);const a=new Ze(Hi,Vi,t,e);a.layers=this.layers,this.add(a);const l=new Ze(Hi,Vi,t,e);l.layers=this.layers,this.add(l);const c=new Ze(Hi,Vi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===In)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Dr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class gh extends Ue{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:rs,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class df extends fn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new gh(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:pn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new fe(5,5,5),r=new Ie({name:"CubemapFromEquirect",uniforms:us(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Be,blending:Fn});r.uniforms.tEquirect.value=e;const o=new Xt(s,r),a=e.minFilter;return e.minFilter===_i&&(e.minFilter=pn),new ff(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class un extends be{constructor(){super(),this.isGroup=!0,this.type="Group"}}const pf={type:"move"};class ho{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new un,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new un,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new un,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const x of t.hand.values()){const g=e.getJointPose(x,n),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(pf)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new un;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Na{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Gt(t),this.density=e}clone(){return new Na(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class _h extends be{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yn,this.environmentIntensity=1,this.environmentRotation=new yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class mf extends Ue{constructor(t=null,e=1,n=1,s,r,o,a,l,c=je,h=je,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class bl extends Ve{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Wi=new te,wl=new te,hr=[],El=new Ci,gf=new te,Ms=new Xt,Ss=new ks;class _f extends Xt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new bl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,gf)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ci),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Wi),El.copy(t.boundingBox).applyMatrix4(Wi),this.boundingBox.union(El)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ks),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Wi),Ss.copy(t.boundingSphere).applyMatrix4(Wi),this.boundingSphere.union(Ss)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Ms.geometry=this.geometry,Ms.material=this.material,Ms.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ss.copy(this.boundingSphere),Ss.applyMatrix4(n),t.ray.intersectsSphere(Ss)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Wi),wl.multiplyMatrices(n,Wi),Ms.matrixWorld=wl,Ms.raycast(t,hr);for(let o=0,a=hr.length;o<a;o++){const l=hr[o];l.instanceId=r,l.object=this,e.push(l)}hr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new bl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new mf(new Float32Array(s*this.count),s,this.count,Ra,mn));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const uo=new H,xf=new H,vf=new jt;class $n{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=uo.subVectors(n,e).cross(xf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(uo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||vf.getNormalMatrix(t),s=this.coplanarPoint(uo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const oi=new ks,ur=new H;class za{constructor(t=new $n,e=new $n,n=new $n,s=new $n,r=new $n,o=new $n){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=In){const n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],d=s[8],m=s[9],x=s[10],g=s[11],p=s[12],b=s[13],y=s[14],M=s[15];if(n[0].setComponents(l-r,f-c,g-d,M-p).normalize(),n[1].setComponents(l+r,f+c,g+d,M+p).normalize(),n[2].setComponents(l+o,f+h,g+m,M+b).normalize(),n[3].setComponents(l-o,f-h,g-m,M-b).normalize(),n[4].setComponents(l-a,f-u,g-x,M-y).normalize(),e===In)n[5].setComponents(l+a,f+u,g+x,M+y).normalize();else if(e===Dr)n[5].setComponents(a,u,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),oi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),oi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(oi)}intersectsSprite(t){return oi.center.set(0,0,0),oi.radius=.7071067811865476,oi.applyMatrix4(t.matrixWorld),this.intersectsSphere(oi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(ur.x=s.normal.x>0?t.max.x:t.min.x,ur.y=s.normal.y>0?t.max.y:t.min.y,ur.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ur)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ri extends Ue{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class xh extends Ue{constructor(t,e,n,s,r,o,a,l,c,h=ns){if(h!==ns&&h!==ls)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ns&&(n=Mi),n===void 0&&h===ls&&(n=as),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:je,this.minFilter=l!==void 0?l:je,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ua(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Mn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);const h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new vt:new H);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new H,s=[],r=[],o=[],a=new H,l=new te;for(let d=0;d<=t;d++){const m=d/t;s[d]=this.getTangentAt(m,new H)}r[0]=new H,o[0]=new H;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(Kt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Kt(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Fa extends Mn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new vt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class yf extends Fa{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Oa(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const fr=new H,fo=new Oa,po=new Oa,mo=new Oa;class vh extends Mn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new H){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(fr.subVectors(s[0],s[1]).add(s[0]),c=fr);const u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(fr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=fr),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),fo.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,m,x,g),po.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,m,x,g),mo.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(fo.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),po.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),mo.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(fo.calc(l),po.calc(l),mo.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new H().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Tl(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Mf(i,t){const e=1-i;return e*e*t}function Sf(i,t){return 2*(1-i)*i*t}function bf(i,t){return i*i*t}function Ds(i,t,e,n){return Mf(i,t)+Sf(i,e)+bf(i,n)}function wf(i,t){const e=1-i;return e*e*e*t}function Ef(i,t){const e=1-i;return 3*e*e*i*t}function Tf(i,t){return 3*(1-i)*i*i*t}function Af(i,t){return i*i*i*t}function Is(i,t,e,n,s){return wf(i,t)+Ef(i,e)+Tf(i,n)+Af(i,s)}class yh extends Mn{constructor(t=new vt,e=new vt,n=new vt,s=new vt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new vt){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Is(t,s.x,r.x,o.x,a.x),Is(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Cf extends Mn{constructor(t=new H,e=new H,n=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new H){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Is(t,s.x,r.x,o.x,a.x),Is(t,s.y,r.y,o.y,a.y),Is(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Mh extends Mn{constructor(t=new vt,e=new vt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new vt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new vt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Rf extends Mn{constructor(t=new H,e=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new H){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new H){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Sh extends Mn{constructor(t=new vt,e=new vt,n=new vt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new vt){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ds(t,s.x,r.x,o.x),Ds(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class bh extends Mn{constructor(t=new H,e=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new H){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ds(t,s.x,r.x,o.x),Ds(t,s.y,r.y,o.y),Ds(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class wh extends Mn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new vt){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Tl(a,l.x,c.x,h.x,u.x),Tl(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new vt().fromArray(s))}return this}}var Ur=Object.freeze({__proto__:null,ArcCurve:yf,CatmullRomCurve3:vh,CubicBezierCurve:yh,CubicBezierCurve3:Cf,EllipseCurve:Fa,LineCurve:Mh,LineCurve3:Rf,QuadraticBezierCurve:Sh,QuadraticBezierCurve3:bh,SplineCurve:wh});class Pf extends Mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ur[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Ur[s.type]().fromJSON(s))}return this}}class ma extends Pf{constructor(t){super(),this.type="Path",this.currentPoint=new vt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Mh(this.currentPoint.clone(),new vt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new Sh(this.currentPoint.clone(),new vt(t,e),new vt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new yh(this.currentPoint.clone(),new vt(t,e),new vt(n,s),new vt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new wh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){const c=new Fa(t,e,n,s,r,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class ce extends Ae{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],d=[];let m=0;const x=[],g=n/2;let p=0;b(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Jt(u,3)),this.setAttribute("normal",new Jt(f,3)),this.setAttribute("uv",new Jt(d,2));function b(){const M=new H,P=new H;let _=0;const C=(e-t)/n;for(let L=0;L<=r;L++){const E=[],w=L/r,D=w*(e-t)+t;for(let W=0;W<=s;W++){const G=W/s,F=G*l+a,N=Math.sin(F),I=Math.cos(F);P.x=D*N,P.y=-w*n+g,P.z=D*I,u.push(P.x,P.y,P.z),M.set(N,C,I).normalize(),f.push(M.x,M.y,M.z),d.push(G,1-w),E.push(m++)}x.push(E)}for(let L=0;L<s;L++)for(let E=0;E<r;E++){const w=x[E][L],D=x[E+1][L],W=x[E+1][L+1],G=x[E][L+1];(t>0||E!==0)&&(h.push(w,D,G),_+=3),(e>0||E!==r-1)&&(h.push(D,W,G),_+=3)}c.addGroup(p,_,0),p+=_}function y(M){const P=m,_=new vt,C=new H;let L=0;const E=M===!0?t:e,w=M===!0?1:-1;for(let W=1;W<=s;W++)u.push(0,g*w,0),f.push(0,w,0),d.push(.5,.5),m++;const D=m;for(let W=0;W<=s;W++){const F=W/s*l+a,N=Math.cos(F),I=Math.sin(F);C.x=E*I,C.y=g*w,C.z=E*N,u.push(C.x,C.y,C.z),f.push(0,w,0),_.x=N*.5+.5,_.y=I*.5*w+.5,d.push(_.x,_.y),m++}for(let W=0;W<s;W++){const G=P+W,F=D+W;M===!0?h.push(F,F+1,G):h.push(F+1,F,G),L+=3}c.addGroup(p,L,M===!0?1:2),p+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ce(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class xn extends ce{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new xn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ba extends Ae{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Jt(r,3)),this.setAttribute("normal",new Jt(r.slice(),3)),this.setAttribute("uv",new Jt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){const y=new H,M=new H,P=new H;for(let _=0;_<e.length;_+=3)d(e[_+0],y),d(e[_+1],M),d(e[_+2],P),l(y,M,P,b)}function l(b,y,M,P){const _=P+1,C=[];for(let L=0;L<=_;L++){C[L]=[];const E=b.clone().lerp(M,L/_),w=y.clone().lerp(M,L/_),D=_-L;for(let W=0;W<=D;W++)W===0&&L===_?C[L][W]=E:C[L][W]=E.clone().lerp(w,W/D)}for(let L=0;L<_;L++)for(let E=0;E<2*(_-L)-1;E++){const w=Math.floor(E/2);E%2===0?(f(C[L][w+1]),f(C[L+1][w]),f(C[L][w])):(f(C[L][w+1]),f(C[L+1][w+1]),f(C[L+1][w]))}}function c(b){const y=new H;for(let M=0;M<r.length;M+=3)y.x=r[M+0],y.y=r[M+1],y.z=r[M+2],y.normalize().multiplyScalar(b),r[M+0]=y.x,r[M+1]=y.y,r[M+2]=y.z}function h(){const b=new H;for(let y=0;y<r.length;y+=3){b.x=r[y+0],b.y=r[y+1],b.z=r[y+2];const M=g(b)/2/Math.PI+.5,P=p(b)/Math.PI+.5;o.push(M,1-P)}m(),u()}function u(){for(let b=0;b<o.length;b+=6){const y=o[b+0],M=o[b+2],P=o[b+4],_=Math.max(y,M,P),C=Math.min(y,M,P);_>.9&&C<.1&&(y<.2&&(o[b+0]+=1),M<.2&&(o[b+2]+=1),P<.2&&(o[b+4]+=1))}}function f(b){r.push(b.x,b.y,b.z)}function d(b,y){const M=b*3;y.x=t[M+0],y.y=t[M+1],y.z=t[M+2]}function m(){const b=new H,y=new H,M=new H,P=new H,_=new vt,C=new vt,L=new vt;for(let E=0,w=0;E<r.length;E+=9,w+=6){b.set(r[E+0],r[E+1],r[E+2]),y.set(r[E+3],r[E+4],r[E+5]),M.set(r[E+6],r[E+7],r[E+8]),_.set(o[w+0],o[w+1]),C.set(o[w+2],o[w+3]),L.set(o[w+4],o[w+5]),P.copy(b).add(y).add(M).divideScalar(3);const D=g(P);x(_,w+0,b,D),x(C,w+2,y,D),x(L,w+4,M,D)}}function x(b,y,M,P){P<0&&b.x===1&&(o[y]=b.x-1),M.x===0&&M.z===0&&(o[y]=P/2/Math.PI+.5)}function g(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ba(t.vertices,t.indices,t.radius,t.details)}}class Un extends Ba{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Un(t.radius,t.detail)}}class Qn extends ma{constructor(t){super(t),this.uuid=Ai(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new ma().fromJSON(s))}return this}}class Lf{static triangulate(t,e,n=2){const s=e&&e.length,r=s?e[0]*n:t.length;let o=Eh(t,0,r,n,!0);const a=[];if(!o||o.next===o.prev)return a;let l,c,h,u,f,d,m;if(s&&(o=zf(t,e,o,n)),t.length>80*n){l=h=t[0],c=u=t[1];for(let x=n;x<r;x+=n)f=t[x],d=t[x+1],f<l&&(l=f),d<c&&(c=d),f>h&&(h=f),d>u&&(u=d);m=Math.max(h-l,u-c),m=m!==0?32767/m:0}return Fs(o,a,n,l,c,m,0),a}}function Eh(i,t,e,n,s){let r,o;if(s===Yf(i,t,e,n)>0)for(r=t;r<e;r+=n)o=Al(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=Al(r,i[r],i[r+1],o);return o&&Br(o,o.next)&&(Bs(o),o=o.next),o}function bi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Br(e,e.next)||pe(e.prev,e,e.next)===0)){if(Bs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Fs(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Gf(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?If(i,n,s,r):Df(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),Bs(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Uf(bi(i),t,e),Fs(i,t,e,n,s,r,2)):o===2&&Nf(i,t,e,n,s,r):Fs(bi(i),t,e,n,s,r,1);break}}}function Df(i){const t=i.prev,e=i,n=i.next;if(pe(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,f=s>r?s>o?s:o:r>o?r:o,d=a>l?a>c?a:c:l>c?l:c;let m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&Ki(s,a,r,l,o,c,m.x,m.y)&&pe(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function If(i,t,e,n){const s=i.prev,r=i,o=i.next;if(pe(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=a<l?a<c?a:c:l<c?l:c,m=h<u?h<f?h:f:u<f?u:f,x=a>l?a>c?a:c:l>c?l:c,g=h>u?h>f?h:f:u>f?u:f,p=ga(d,m,t,e,n),b=ga(x,g,t,e,n);let y=i.prevZ,M=i.nextZ;for(;y&&y.z>=p&&M&&M.z<=b;){if(y.x>=d&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&Ki(a,h,l,u,c,f,y.x,y.y)&&pe(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=d&&M.x<=x&&M.y>=m&&M.y<=g&&M!==s&&M!==o&&Ki(a,h,l,u,c,f,M.x,M.y)&&pe(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=p;){if(y.x>=d&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&Ki(a,h,l,u,c,f,y.x,y.y)&&pe(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=b;){if(M.x>=d&&M.x<=x&&M.y>=m&&M.y<=g&&M!==s&&M!==o&&Ki(a,h,l,u,c,f,M.x,M.y)&&pe(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Uf(i,t,e){let n=i;do{const s=n.prev,r=n.next.next;!Br(s,r)&&Th(s,n,n.next,r)&&Os(s,r)&&Os(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Bs(n),Bs(n.next),n=i=r),n=n.next}while(n!==i);return bi(n)}function Nf(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Wf(o,a)){let l=Ah(o,a);o=bi(o,o.next),l=bi(l,l.next),Fs(o,t,e,n,s,r,0),Fs(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function zf(i,t,e,n){const s=[];let r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Eh(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(Vf(c));for(s.sort(Ff),r=0;r<s.length;r++)e=Of(s[r],e);return e}function Ff(i,t){return i.x-t.x}function Of(i,t){const e=Bf(i,t);if(!e)return t;const n=Ah(e,i);return bi(n,n.next),bi(e,e.next)}function Bf(i,t){let e=t,n=-1/0,s;const r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,l=s.x,c=s.y;let h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Ki(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),Os(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&kf(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function kf(i,t){return pe(i.prev,i,t.prev)<0&&pe(t.next,i,i.next)<0}function Gf(i,t,e,n){let s=i;do s.z===0&&(s.z=ga(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Hf(s)}function Hf(i){let t,e,n,s,r,o,a,l,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function ga(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Vf(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ki(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Wf(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Xf(i,t)&&(Os(i,t)&&Os(t,i)&&qf(i,t)&&(pe(i.prev,i,t.prev)||pe(i,t.prev,t))||Br(i,t)&&pe(i.prev,i,i.next)>0&&pe(t.prev,t,t.next)>0)}function pe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Br(i,t){return i.x===t.x&&i.y===t.y}function Th(i,t,e,n){const s=pr(pe(i,t,e)),r=pr(pe(i,t,n)),o=pr(pe(e,n,i)),a=pr(pe(e,n,t));return!!(s!==r&&o!==a||s===0&&dr(i,e,t)||r===0&&dr(i,n,t)||o===0&&dr(e,i,n)||a===0&&dr(e,t,n))}function dr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function pr(i){return i>0?1:i<0?-1:0}function Xf(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Th(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Os(i,t){return pe(i.prev,i,i.next)<0?pe(i,t,i.next)>=0&&pe(i,i.prev,t)>=0:pe(i,t,i.prev)<0||pe(i,i.next,t)<0}function qf(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Ah(i,t){const e=new _a(i.i,i.x,i.y),n=new _a(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Al(i,t,e,n){const s=new _a(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Bs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function _a(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Yf(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class kn{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return kn.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Cl(t),Rl(n,t);let o=t.length;e.forEach(Cl);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Rl(n,e[l]);const a=Lf.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function Cl(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Rl(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class fs extends Ae{constructor(t=new Qn([new vt(.5,.5),new vt(-.5,.5),new vt(-.5,-.5),new vt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new Jt(s,3)),this.setAttribute("uv",new Jt(r,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:Zf;let y,M=!1,P,_,C,L;p&&(y=p.getSpacedPoints(h),M=!0,f=!1,P=p.computeFrenetFrames(h,!1),_=new H,C=new H,L=new H),f||(g=0,d=0,m=0,x=0);const E=a.extractPoints(c);let w=E.shape;const D=E.holes;if(!kn.isClockWise(w)){w=w.reverse();for(let dt=0,U=D.length;dt<U;dt++){const v=D[dt];kn.isClockWise(v)&&(D[dt]=v.reverse())}}const G=kn.triangulateShape(w,D),F=w;for(let dt=0,U=D.length;dt<U;dt++){const v=D[dt];w=w.concat(v)}function N(dt,U,v){return U||console.error("THREE.ExtrudeGeometry: vec does not exist"),dt.clone().addScaledVector(U,v)}const I=w.length,J=G.length;function k(dt,U,v){let ot,V,B;const A=dt.x-U.x,Y=dt.y-U.y,K=v.x-dt.x,T=v.y-dt.y,S=A*A+Y*Y,z=A*T-Y*K;if(Math.abs(z)>Number.EPSILON){const O=Math.sqrt(S),Z=Math.sqrt(K*K+T*T),Q=U.x-Y/O,pt=U.y+A/O,ft=v.x-T/Z,gt=v.y+K/Z,Pt=((ft-Q)*T-(gt-pt)*K)/(A*T-Y*K);ot=Q+A*Pt-dt.x,V=pt+Y*Pt-dt.y;const ut=ot*ot+V*V;if(ut<=2)return new vt(ot,V);B=Math.sqrt(ut/2)}else{let O=!1;A>Number.EPSILON?K>Number.EPSILON&&(O=!0):A<-Number.EPSILON?K<-Number.EPSILON&&(O=!0):Math.sign(Y)===Math.sign(T)&&(O=!0),O?(ot=-Y,V=A,B=Math.sqrt(S)):(ot=A,V=Y,B=Math.sqrt(S/2))}return new vt(ot/B,V/B)}const $=[];for(let dt=0,U=F.length,v=U-1,ot=dt+1;dt<U;dt++,v++,ot++)v===U&&(v=0),ot===U&&(ot=0),$[dt]=k(F[dt],F[v],F[ot]);const et=[];let st,xt=$.concat();for(let dt=0,U=D.length;dt<U;dt++){const v=D[dt];st=[];for(let ot=0,V=v.length,B=V-1,A=ot+1;ot<V;ot++,B++,A++)B===V&&(B=0),A===V&&(A=0),st[ot]=k(v[ot],v[B],v[A]);et.push(st),xt=xt.concat(st)}for(let dt=0;dt<g;dt++){const U=dt/g,v=d*Math.cos(U*Math.PI/2),ot=m*Math.sin(U*Math.PI/2)+x;for(let V=0,B=F.length;V<B;V++){const A=N(F[V],$[V],ot);it(A.x,A.y,-v)}for(let V=0,B=D.length;V<B;V++){const A=D[V];st=et[V];for(let Y=0,K=A.length;Y<K;Y++){const T=N(A[Y],st[Y],ot);it(T.x,T.y,-v)}}}const rt=m+x;for(let dt=0;dt<I;dt++){const U=f?N(w[dt],xt[dt],rt):w[dt];M?(C.copy(P.normals[0]).multiplyScalar(U.x),_.copy(P.binormals[0]).multiplyScalar(U.y),L.copy(y[0]).add(C).add(_),it(L.x,L.y,L.z)):it(U.x,U.y,0)}for(let dt=1;dt<=h;dt++)for(let U=0;U<I;U++){const v=f?N(w[U],xt[U],rt):w[U];M?(C.copy(P.normals[dt]).multiplyScalar(v.x),_.copy(P.binormals[dt]).multiplyScalar(v.y),L.copy(y[dt]).add(C).add(_),it(L.x,L.y,L.z)):it(v.x,v.y,u/h*dt)}for(let dt=g-1;dt>=0;dt--){const U=dt/g,v=d*Math.cos(U*Math.PI/2),ot=m*Math.sin(U*Math.PI/2)+x;for(let V=0,B=F.length;V<B;V++){const A=N(F[V],$[V],ot);it(A.x,A.y,u+v)}for(let V=0,B=D.length;V<B;V++){const A=D[V];st=et[V];for(let Y=0,K=A.length;Y<K;Y++){const T=N(A[Y],st[Y],ot);M?it(T.x,T.y+y[h-1].y,y[h-1].x+v):it(T.x,T.y,u+v)}}}j(),q();function j(){const dt=s.length/3;if(f){let U=0,v=I*U;for(let ot=0;ot<J;ot++){const V=G[ot];wt(V[2]+v,V[1]+v,V[0]+v)}U=h+g*2,v=I*U;for(let ot=0;ot<J;ot++){const V=G[ot];wt(V[0]+v,V[1]+v,V[2]+v)}}else{for(let U=0;U<J;U++){const v=G[U];wt(v[2],v[1],v[0])}for(let U=0;U<J;U++){const v=G[U];wt(v[0]+I*h,v[1]+I*h,v[2]+I*h)}}n.addGroup(dt,s.length/3-dt,0)}function q(){const dt=s.length/3;let U=0;ct(F,U),U+=F.length;for(let v=0,ot=D.length;v<ot;v++){const V=D[v];ct(V,U),U+=V.length}n.addGroup(dt,s.length/3-dt,1)}function ct(dt,U){let v=dt.length;for(;--v>=0;){const ot=v;let V=v-1;V<0&&(V=dt.length-1);for(let B=0,A=h+g*2;B<A;B++){const Y=I*B,K=I*(B+1),T=U+ot+Y,S=U+V+Y,z=U+V+K,O=U+ot+K;Mt(T,S,z,O)}}}function it(dt,U,v){l.push(dt),l.push(U),l.push(v)}function wt(dt,U,v){_t(dt),_t(U),_t(v);const ot=s.length/3,V=b.generateTopUV(n,s,ot-3,ot-2,ot-1);Rt(V[0]),Rt(V[1]),Rt(V[2])}function Mt(dt,U,v,ot){_t(dt),_t(U),_t(ot),_t(U),_t(v),_t(ot);const V=s.length/3,B=b.generateSideWallUV(n,s,V-6,V-3,V-2,V-1);Rt(B[0]),Rt(B[1]),Rt(B[3]),Rt(B[1]),Rt(B[2]),Rt(B[3])}function _t(dt){s.push(l[dt*3+0]),s.push(l[dt*3+1]),s.push(l[dt*3+2])}function Rt(dt){r.push(dt.x),r.push(dt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return jf(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ur[s.type]().fromJSON(s)),new fs(n,t.options)}}const Zf={generateTopUV:function(i,t,e,n,s){const r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new vt(r,o),new vt(a,l),new vt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],m=t[s*3+2],x=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new vt(o,1-l),new vt(c,1-u),new vt(f,1-m),new vt(x,1-p)]:[new vt(a,1-l),new vt(h,1-u),new vt(d,1-m),new vt(g,1-p)]}};function jf(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class vn extends Ae{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,d=[],m=[],x=[],g=[];for(let p=0;p<h;p++){const b=p*f-o;for(let y=0;y<c;y++){const M=y*u-r;m.push(M,-b,0),x.push(0,0,1),g.push(y/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<a;b++){const y=b+c*p,M=b+c*(p+1),P=b+1+c*(p+1),_=b+1+c*p;d.push(y,M,_),d.push(M,P,_)}this.setIndex(d),this.setAttribute("position",new Jt(m,3)),this.setAttribute("normal",new Jt(x,3)),this.setAttribute("uv",new Jt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vn(t.width,t.height,t.widthSegments,t.heightSegments)}}class ka extends Ae{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],l=[],c=[],h=[];let u=t;const f=(e-t)/s,d=new H,m=new vt;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){const p=r+g/n*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/e+1)/2,m.y=(d.y/e+1)/2,h.push(m.x,m.y)}u+=f}for(let x=0;x<s;x++){const g=x*(n+1);for(let p=0;p<n;p++){const b=p+g,y=b,M=b+n+1,P=b+n+2,_=b+1;a.push(y,M,_),a.push(M,P,_)}}this.setIndex(a),this.setAttribute("position",new Jt(l,3)),this.setAttribute("normal",new Jt(c,3)),this.setAttribute("uv",new Jt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ka(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class kr extends Ae{constructor(t=new Qn([new vt(0,.5),new vt(-.5,-.5),new vt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],r=[],o=[];let a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Jt(s,3)),this.setAttribute("normal",new Jt(r,3)),this.setAttribute("uv",new Jt(o,2));function c(h){const u=s.length/3,f=h.extractPoints(e);let d=f.shape;const m=f.holes;kn.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,p=m.length;g<p;g++){const b=m[g];kn.isClockWise(b)===!0&&(m[g]=b.reverse())}const x=kn.triangulateShape(d,m);for(let g=0,p=m.length;g<p;g++){const b=m[g];d=d.concat(b)}for(let g=0,p=d.length;g<p;g++){const b=d[g];s.push(b.x,b.y,0),r.push(0,0,1),o.push(b.x,b.y)}for(let g=0,p=x.length;g<p;g++){const b=x[g],y=b[0]+u,M=b[1]+u,P=b[2]+u;n.push(y,M,P),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Kf(e,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const o=e[t.shapes[s]];n.push(o)}return new kr(n,t.curveSegments)}}function Kf(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class Nn extends Ae{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new H,f=new H,d=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){const b=[],y=p/n;let M=0;p===0&&o===0?M=.5/e:p===n&&l===Math.PI&&(M=-.5/e);for(let P=0;P<=e;P++){const _=P/e;u.x=-t*Math.cos(s+_*r)*Math.sin(o+y*a),u.y=t*Math.cos(o+y*a),u.z=t*Math.sin(s+_*r)*Math.sin(o+y*a),m.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(_+M,1-y),b.push(c++)}h.push(b)}for(let p=0;p<n;p++)for(let b=0;b<e;b++){const y=h[p][b+1],M=h[p][b],P=h[p+1][b],_=h[p+1][b+1];(p!==0||o>0)&&d.push(y,M,_),(p!==n-1||l<Math.PI)&&d.push(M,P,_)}this.setIndex(d),this.setAttribute("position",new Jt(m,3)),this.setAttribute("normal",new Jt(x,3)),this.setAttribute("uv",new Jt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Nn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class wi extends Ae{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],l=[],c=[],h=new H,u=new H,f=new H;for(let d=0;d<=n;d++)for(let m=0;m<=s;m++){const x=m/s*r,g=d/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(x),u.y=(t+e*Math.cos(g))*Math.sin(x),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(m/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=s;m++){const x=(s+1)*d+m-1,g=(s+1)*(d-1)+m-1,p=(s+1)*(d-1)+m,b=(s+1)*d+m;o.push(x,g,b),o.push(g,p,b)}this.setIndex(o),this.setAttribute("position",new Jt(a,3)),this.setAttribute("normal",new Jt(l,3)),this.setAttribute("uv",new Jt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wi(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Ga extends Ae{constructor(t=new bh(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new H,l=new H,c=new vt;let h=new H;const u=[],f=[],d=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new Jt(u,3)),this.setAttribute("normal",new Jt(f,3)),this.setAttribute("uv",new Jt(d,2));function x(){for(let y=0;y<e;y++)g(y);g(r===!1?e:0),b(),p()}function g(y){h=t.getPointAt(y/e,h);const M=o.normals[y],P=o.binormals[y];for(let _=0;_<=s;_++){const C=_/s*Math.PI*2,L=Math.sin(C),E=-Math.cos(C);l.x=E*M.x+L*P.x,l.y=E*M.y+L*P.y,l.z=E*M.z+L*P.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=e;y++)for(let M=1;M<=s;M++){const P=(s+1)*(y-1)+(M-1),_=(s+1)*y+(M-1),C=(s+1)*y+M,L=(s+1)*(y-1)+M;m.push(P,_,L),m.push(_,C,L)}}function b(){for(let y=0;y<=e;y++)for(let M=0;M<=s;M++)c.x=y/e,c.y=M/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Ga(new Ur[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class $f extends Ie{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class kt extends Gs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rh,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Pl extends kt{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new vt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Kt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Gt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Gt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Gt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Jf extends Gs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=mu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Qf extends Gs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Ha extends be{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Gt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class td extends Ha{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(be.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Gt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const go=new te,Ll=new H,Dl=new H;class Ch{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new vt(512,512),this.map=null,this.mapPass=null,this.matrix=new te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new za,this._frameExtents=new vt(1,1),this._viewportCount=1,this._viewports=[new _e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Ll.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ll),Dl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Dl),e.updateMatrixWorld(),go.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(go),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(go)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class ed extends Ch{constructor(){super(new Ze(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=hs*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class nd extends Ha{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(be.DEFAULT_UP),this.updateMatrix(),this.target=new be,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new ed}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Va extends mh{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class id extends Ch{constructor(){super(new Va(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Il extends Ha{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(be.DEFAULT_UP),this.updateMatrix(),this.target=new be,this.shadow=new id}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class sd extends Ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}class rd{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Ul(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Ul();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Ul(){return performance.now()}class Nl{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Kt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Kt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class od extends Ti{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function zl(i,t,e,n){const s=ad(n);switch(e){case Qc:return i*t;case eh:return i*t;case nh:return i*t*2;case Ra:return i*t/s.components*s.byteLength;case Pa:return i*t/s.components*s.byteLength;case ih:return i*t*2/s.components*s.byteLength;case La:return i*t*2/s.components*s.byteLength;case th:return i*t*3/s.components*s.byteLength;case hn:return i*t*4/s.components*s.byteLength;case Da:return i*t*4/s.components*s.byteLength;case Mr:case Sr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case br:case wr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Wo:case qo:return Math.max(i,16)*Math.max(t,8)/4;case Vo:case Xo:return Math.max(i,8)*Math.max(t,8)/2;case Yo:case Zo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case jo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ko:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case $o:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Jo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Qo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ta:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ea:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case na:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ia:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case sa:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ra:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case oa:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case aa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case la:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ca:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Er:case ha:case ua:return Math.ceil(i/4)*Math.ceil(t/4)*16;case sh:case fa:return Math.ceil(i/4)*Math.ceil(t/4)*8;case da:case pa:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ad(i){switch(i){case Gn:case Kc:return{byteLength:1,components:1};case Ns:case $c:case On:return{byteLength:2,components:1};case Aa:case Ca:return{byteLength:2,components:4};case Mi:case Ta:case mn:return{byteLength:4,components:1};case Jc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:wa}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=wa);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Rh(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function ld(i){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){const m=u[f],x=u[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){const x=u[d];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var cd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hd=`#ifdef USE_ALPHAHASH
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
#endif`,ud=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,pd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,md=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,gd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_d=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,xd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,yd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Md=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Sd=`#ifdef USE_IRIDESCENCE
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
#endif`,bd=`#ifdef USE_BUMPMAP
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
#endif`,wd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ed=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Td=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ad=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Rd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Pd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ld=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Dd=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Id=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Ud=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Nd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Od=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bd="gl_FragColor = linearToOutputTexel( gl_FragColor );",kd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Hd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Vd=`#ifdef USE_ENVMAP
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
#endif`,Wd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,qd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Yd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Kd=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,$d=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Qd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif`,ep=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,np=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,op=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,ap=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lp=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,cp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,hp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,up=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,mp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_p=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xp=`#if defined( USE_POINTS_UV )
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
#endif`,vp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,yp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Mp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Sp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,bp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wp=`#ifdef USE_MORPHTARGETS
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
#endif`,Ep=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Ap=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Cp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Lp=`#ifdef USE_NORMALMAP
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
#endif`,Dp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ip=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Up=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Np=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Op=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,kp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Vp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Wp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Xp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,qp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Yp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Zp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jp=`#ifdef USE_SKINNING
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
#endif`,Kp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$p=`#ifdef USE_SKINNING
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
#endif`,Jp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Qp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,em=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,nm=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,im=`#ifdef USE_TRANSMISSION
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
#endif`,sm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,am=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const lm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cm=`uniform sampler2D t2D;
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
}`,hm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,um=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pm=`#include <common>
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
}`,mm=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,gm=`#define DISTANCE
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
}`,_m=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ym=`uniform float scale;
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
}`,Mm=`uniform vec3 diffuse;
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
}`,Sm=`#include <common>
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
}`,bm=`uniform vec3 diffuse;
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
}`,wm=`#define LAMBERT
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
}`,Em=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Tm=`#define MATCAP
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
}`,Am=`#define MATCAP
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
}`,Cm=`#define NORMAL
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
}`,Rm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Pm=`#define PHONG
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
}`,Lm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Dm=`#define STANDARD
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
}`,Im=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Um=`#define TOON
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
}`,Nm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,zm=`uniform float size;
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
}`,Fm=`uniform vec3 diffuse;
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
}`,Om=`#include <common>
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
}`,Bm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,km=`uniform float rotation;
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
}`,Gm=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:cd,alphahash_pars_fragment:hd,alphamap_fragment:ud,alphamap_pars_fragment:fd,alphatest_fragment:dd,alphatest_pars_fragment:pd,aomap_fragment:md,aomap_pars_fragment:gd,batching_pars_vertex:_d,batching_vertex:xd,begin_vertex:vd,beginnormal_vertex:yd,bsdfs:Md,iridescence_fragment:Sd,bumpmap_pars_fragment:bd,clipping_planes_fragment:wd,clipping_planes_pars_fragment:Ed,clipping_planes_pars_vertex:Td,clipping_planes_vertex:Ad,color_fragment:Cd,color_pars_fragment:Rd,color_pars_vertex:Pd,color_vertex:Ld,common:Dd,cube_uv_reflection_fragment:Id,defaultnormal_vertex:Ud,displacementmap_pars_vertex:Nd,displacementmap_vertex:zd,emissivemap_fragment:Fd,emissivemap_pars_fragment:Od,colorspace_fragment:Bd,colorspace_pars_fragment:kd,envmap_fragment:Gd,envmap_common_pars_fragment:Hd,envmap_pars_fragment:Vd,envmap_pars_vertex:Wd,envmap_physical_pars_fragment:ep,envmap_vertex:Xd,fog_vertex:qd,fog_pars_vertex:Yd,fog_fragment:Zd,fog_pars_fragment:jd,gradientmap_pars_fragment:Kd,lightmap_pars_fragment:$d,lights_lambert_fragment:Jd,lights_lambert_pars_fragment:Qd,lights_pars_begin:tp,lights_toon_fragment:np,lights_toon_pars_fragment:ip,lights_phong_fragment:sp,lights_phong_pars_fragment:rp,lights_physical_fragment:op,lights_physical_pars_fragment:ap,lights_fragment_begin:lp,lights_fragment_maps:cp,lights_fragment_end:hp,logdepthbuf_fragment:up,logdepthbuf_pars_fragment:fp,logdepthbuf_pars_vertex:dp,logdepthbuf_vertex:pp,map_fragment:mp,map_pars_fragment:gp,map_particle_fragment:_p,map_particle_pars_fragment:xp,metalnessmap_fragment:vp,metalnessmap_pars_fragment:yp,morphinstance_vertex:Mp,morphcolor_vertex:Sp,morphnormal_vertex:bp,morphtarget_pars_vertex:wp,morphtarget_vertex:Ep,normal_fragment_begin:Tp,normal_fragment_maps:Ap,normal_pars_fragment:Cp,normal_pars_vertex:Rp,normal_vertex:Pp,normalmap_pars_fragment:Lp,clearcoat_normal_fragment_begin:Dp,clearcoat_normal_fragment_maps:Ip,clearcoat_pars_fragment:Up,iridescence_pars_fragment:Np,opaque_fragment:zp,packing:Fp,premultiplied_alpha_fragment:Op,project_vertex:Bp,dithering_fragment:kp,dithering_pars_fragment:Gp,roughnessmap_fragment:Hp,roughnessmap_pars_fragment:Vp,shadowmap_pars_fragment:Wp,shadowmap_pars_vertex:Xp,shadowmap_vertex:qp,shadowmask_pars_fragment:Yp,skinbase_vertex:Zp,skinning_pars_vertex:jp,skinning_vertex:Kp,skinnormal_vertex:$p,specularmap_fragment:Jp,specularmap_pars_fragment:Qp,tonemapping_fragment:tm,tonemapping_pars_fragment:em,transmission_fragment:nm,transmission_pars_fragment:im,uv_pars_fragment:sm,uv_pars_vertex:rm,uv_vertex:om,worldpos_vertex:am,background_vert:lm,background_frag:cm,backgroundCube_vert:hm,backgroundCube_frag:um,cube_vert:fm,cube_frag:dm,depth_vert:pm,depth_frag:mm,distanceRGBA_vert:gm,distanceRGBA_frag:_m,equirect_vert:xm,equirect_frag:vm,linedashed_vert:ym,linedashed_frag:Mm,meshbasic_vert:Sm,meshbasic_frag:bm,meshlambert_vert:wm,meshlambert_frag:Em,meshmatcap_vert:Tm,meshmatcap_frag:Am,meshnormal_vert:Cm,meshnormal_frag:Rm,meshphong_vert:Pm,meshphong_frag:Lm,meshphysical_vert:Dm,meshphysical_frag:Im,meshtoon_vert:Um,meshtoon_frag:Nm,points_vert:zm,points_frag:Fm,shadow_vert:Om,shadow_frag:Bm,sprite_vert:km,sprite_frag:Gm},It={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},dn={basic:{uniforms:Oe([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:Oe([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Gt(0)}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:Oe([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:Oe([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:Oe([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new Gt(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:Oe([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:Oe([It.points,It.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:Oe([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:Oe([It.common,It.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:Oe([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:Oe([It.sprite,It.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distanceRGBA:{uniforms:Oe([It.common,It.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distanceRGBA_vert,fragmentShader:$t.distanceRGBA_frag},shadow:{uniforms:Oe([It.lights,It.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};dn.physical={uniforms:Oe([dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};const mr={r:0,b:0,g:0},ai=new yn,Hm=new te;function Vm(i,t,e,n,s,r,o){const a=new Gt(0);let l=r===!0?0:1,c,h,u=null,f=0,d=null;function m(y){let M=y.isScene===!0?y.background:null;return M&&M.isTexture&&(M=(y.backgroundBlurriness>0?e:t).get(M)),M}function x(y){let M=!1;const P=m(y);P===null?p(a,l):P&&P.isColor&&(p(P,1),M=!0);const _=i.xr.getEnvironmentBlendMode();_==="additive"?n.buffers.color.setClear(0,0,0,1,o):_==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(y,M){const P=m(M);P&&(P.isCubeTexture||P.mapping===Or)?(h===void 0&&(h=new Xt(new fe(1,1,1),new Ie({name:"BackgroundCubeMaterial",uniforms:us(dn.backgroundCube.uniforms),vertexShader:dn.backgroundCube.vertexShader,fragmentShader:dn.backgroundCube.fragmentShader,side:Be,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(_,C,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ai.copy(M.backgroundRotation),ai.x*=-1,ai.y*=-1,ai.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(ai.y*=-1,ai.z*=-1),h.material.uniforms.envMap.value=P,h.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Hm.makeRotationFromEuler(ai)),h.material.toneMapped=ne.getTransfer(P.colorSpace)!==ae,(u!==P||f!==P.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=P,f=P.version,d=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):P&&P.isTexture&&(c===void 0&&(c=new Xt(new vn(2,2),new Ie({name:"BackgroundMaterial",uniforms:us(dn.background.uniforms),vertexShader:dn.background.vertexShader,fragmentShader:dn.background.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=P,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=ne.getTransfer(P.colorSpace)!==ae,P.matrixAutoUpdate===!0&&P.updateMatrix(),c.material.uniforms.uvTransform.value.copy(P.matrix),(u!==P||f!==P.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=P,f=P.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,M){y.getRGB(mr,ph(i)),n.buffers.color.setClear(mr.r,mr.g,mr.b,M,o)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,M=1){a.set(y),l=M,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:x,addToRenderList:g,dispose:b}}function Wm(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,o=!1;function a(w,D,W,G,F){let N=!1;const I=u(G,W,D);r!==I&&(r=I,c(r.object)),N=d(w,G,W,F),N&&m(w,G,W,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,M(w,D,W,G),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return i.createVertexArray()}function c(w){return i.bindVertexArray(w)}function h(w){return i.deleteVertexArray(w)}function u(w,D,W){const G=W.wireframe===!0;let F=n[w.id];F===void 0&&(F={},n[w.id]=F);let N=F[D.id];N===void 0&&(N={},F[D.id]=N);let I=N[G];return I===void 0&&(I=f(l()),N[G]=I),I}function f(w){const D=[],W=[],G=[];for(let F=0;F<e;F++)D[F]=0,W[F]=0,G[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:W,attributeDivisors:G,object:w,attributes:{},index:null}}function d(w,D,W,G){const F=r.attributes,N=D.attributes;let I=0;const J=W.getAttributes();for(const k in J)if(J[k].location>=0){const et=F[k];let st=N[k];if(st===void 0&&(k==="instanceMatrix"&&w.instanceMatrix&&(st=w.instanceMatrix),k==="instanceColor"&&w.instanceColor&&(st=w.instanceColor)),et===void 0||et.attribute!==st||st&&et.data!==st.data)return!0;I++}return r.attributesNum!==I||r.index!==G}function m(w,D,W,G){const F={},N=D.attributes;let I=0;const J=W.getAttributes();for(const k in J)if(J[k].location>=0){let et=N[k];et===void 0&&(k==="instanceMatrix"&&w.instanceMatrix&&(et=w.instanceMatrix),k==="instanceColor"&&w.instanceColor&&(et=w.instanceColor));const st={};st.attribute=et,et&&et.data&&(st.data=et.data),F[k]=st,I++}r.attributes=F,r.attributesNum=I,r.index=G}function x(){const w=r.newAttributes;for(let D=0,W=w.length;D<W;D++)w[D]=0}function g(w){p(w,0)}function p(w,D){const W=r.newAttributes,G=r.enabledAttributes,F=r.attributeDivisors;W[w]=1,G[w]===0&&(i.enableVertexAttribArray(w),G[w]=1),F[w]!==D&&(i.vertexAttribDivisor(w,D),F[w]=D)}function b(){const w=r.newAttributes,D=r.enabledAttributes;for(let W=0,G=D.length;W<G;W++)D[W]!==w[W]&&(i.disableVertexAttribArray(W),D[W]=0)}function y(w,D,W,G,F,N,I){I===!0?i.vertexAttribIPointer(w,D,W,F,N):i.vertexAttribPointer(w,D,W,G,F,N)}function M(w,D,W,G){x();const F=G.attributes,N=W.getAttributes(),I=D.defaultAttributeValues;for(const J in N){const k=N[J];if(k.location>=0){let $=F[J];if($===void 0&&(J==="instanceMatrix"&&w.instanceMatrix&&($=w.instanceMatrix),J==="instanceColor"&&w.instanceColor&&($=w.instanceColor)),$!==void 0){const et=$.normalized,st=$.itemSize,xt=t.get($);if(xt===void 0)continue;const rt=xt.buffer,j=xt.type,q=xt.bytesPerElement,ct=j===i.INT||j===i.UNSIGNED_INT||$.gpuType===Ta;if($.isInterleavedBufferAttribute){const it=$.data,wt=it.stride,Mt=$.offset;if(it.isInstancedInterleavedBuffer){for(let _t=0;_t<k.locationSize;_t++)p(k.location+_t,it.meshPerAttribute);w.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let _t=0;_t<k.locationSize;_t++)g(k.location+_t);i.bindBuffer(i.ARRAY_BUFFER,rt);for(let _t=0;_t<k.locationSize;_t++)y(k.location+_t,st/k.locationSize,j,et,wt*q,(Mt+st/k.locationSize*_t)*q,ct)}else{if($.isInstancedBufferAttribute){for(let it=0;it<k.locationSize;it++)p(k.location+it,$.meshPerAttribute);w.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let it=0;it<k.locationSize;it++)g(k.location+it);i.bindBuffer(i.ARRAY_BUFFER,rt);for(let it=0;it<k.locationSize;it++)y(k.location+it,st/k.locationSize,j,et,st*q,st/k.locationSize*it*q,ct)}}else if(I!==void 0){const et=I[J];if(et!==void 0)switch(et.length){case 2:i.vertexAttrib2fv(k.location,et);break;case 3:i.vertexAttrib3fv(k.location,et);break;case 4:i.vertexAttrib4fv(k.location,et);break;default:i.vertexAttrib1fv(k.location,et)}}}}b()}function P(){L();for(const w in n){const D=n[w];for(const W in D){const G=D[W];for(const F in G)h(G[F].object),delete G[F];delete D[W]}delete n[w]}}function _(w){if(n[w.id]===void 0)return;const D=n[w.id];for(const W in D){const G=D[W];for(const F in G)h(G[F].object),delete G[F];delete D[W]}delete n[w.id]}function C(w){for(const D in n){const W=n[D];if(W[w.id]===void 0)continue;const G=W[w.id];for(const F in G)h(G[F].object),delete G[F];delete W[w.id]}}function L(){E(),o=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:E,dispose:P,releaseStatesOfGeometry:_,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:g,disableUnusedAttributes:b}}function Xm(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)o(c[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*f[x];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function qm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==hn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const L=C===On&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Gn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==mn&&!L)}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=m>0,_=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:b,maxVaryings:y,maxFragmentUniforms:M,vertexTextures:P,maxSamples:_}}function Ym(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new $n,a=new jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{const b=r?0:n,y=b*4;let M=p.clippingState||null;l.value=M,M=h(m,f,y,d);for(let P=0;P!==y;++P)M[P]=e[P];p.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,m){const x=u!==null?u.length:0;let g=null;if(x!==0){if(g=l.value,m!==!0||g===null){const p=d+x*4,b=f.matrixWorldInverse;a.getNormalMatrix(b),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,M=d;y!==x;++y,M+=4)o.copy(u[y]).applyMatrix4(b,a),o.normal.toArray(g,M),g[M+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function Zm(i){let t=new WeakMap;function e(o,a){return a===ko?o.mapping=rs:a===Go&&(o.mapping=os),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===ko||a===Go)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new df(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const $i=4,Fl=[.125,.215,.35,.446,.526,.582],pi=20,_o=new Va,Ol=new Gt;let xo=null,vo=0,yo=0,Mo=!1;const ui=(1+Math.sqrt(5))/2,Xi=1/ui,Bl=[new H(-ui,Xi,0),new H(ui,Xi,0),new H(-Xi,0,ui),new H(Xi,0,ui),new H(0,ui,-Xi),new H(0,ui,Xi),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],jm=new H;class xa{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=jm}=r;xo=this._renderer.getRenderTarget(),vo=this._renderer.getActiveCubeFace(),yo=this._renderer.getActiveMipmapLevel(),Mo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(xo,vo,yo),this._renderer.xr.enabled=Mo,t.scissorTest=!1,gr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===rs||t.mapping===os?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),xo=this._renderer.getRenderTarget(),vo=this._renderer.getActiveCubeFace(),yo=this._renderer.getActiveMipmapLevel(),Mo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:pn,minFilter:pn,generateMipmaps:!1,type:On,format:hn,colorSpace:cs,depthBuffer:!1},s=kl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=kl(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Km(r)),this._blurMaterial=$m(r,t,e)}return s}_compileMaterial(t){const e=new Xt(this._lodPlanes[0],t);this._renderer.compile(e,_o)}_sceneToCubeUV(t,e,n,s,r){const l=new Ze(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Ol),u.toneMapping=Jn,u.autoClear=!1;const m=new Si({name:"PMREM.Background",side:Be,depthWrite:!1,depthTest:!1}),x=new Xt(new fe,m);let g=!1;const p=t.background;p?p.isColor&&(m.color.copy(p),t.background=null,g=!0):(m.color.copy(Ol),g=!0);for(let b=0;b<6;b++){const y=b%3;y===0?(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[b],r.y,r.z)):y===1?(l.up.set(0,0,c[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[b],r.z)):(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[b]));const M=this._cubeSize;gr(s,y*M,b>2?M:0,M,M),u.setRenderTarget(s),g&&u.render(x,l),u.render(t,l)}x.geometry.dispose(),x.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===rs||t.mapping===os;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Gl());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Xt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;gr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,_o)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Bl[(s-r-1)%Bl.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Xt(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*pi-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):pi;g>pi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${pi}`);const p=[];let b=0;for(let C=0;C<pi;++C){const L=C/x,E=Math.exp(-L*L/2);p.push(E),C===0?b+=E:C<g&&(b+=2*E)}for(let C=0;C<p.length;C++)p[C]=p[C]/b;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:y}=this;f.dTheta.value=m,f.mipInt.value=y-n;const M=this._sizeLods[s],P=3*M*(s>y-$i?s-y+$i:0),_=4*(this._cubeSize-M);gr(e,P,_,3*M,2*M),l.setRenderTarget(e),l.render(u,_o)}}function Km(i){const t=[],e=[],n=[];let s=i;const r=i-$i+1+Fl.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>i-$i?l=Fl[o-i+$i-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,x=3,g=2,p=1,b=new Float32Array(x*m*d),y=new Float32Array(g*m*d),M=new Float32Array(p*m*d);for(let _=0;_<d;_++){const C=_%3*2/3-1,L=_>2?0:-1,E=[C,L,0,C+2/3,L,0,C+2/3,L+1,0,C,L,0,C+2/3,L+1,0,C,L+1,0];b.set(E,x*m*_),y.set(f,g*m*_);const w=[_,_,_,_,_,_];M.set(w,p*m*_)}const P=new Ae;P.setAttribute("position",new Ve(b,x)),P.setAttribute("uv",new Ve(y,g)),P.setAttribute("faceIndex",new Ve(M,p)),t.push(P),s>$i&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function kl(i,t,e){const n=new fn(i,t,e);return n.texture.mapping=Or,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function gr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function $m(i,t,e){const n=new Float32Array(pi),s=new H(0,1,0);return new Ie({name:"SphericalGaussianBlur",defines:{n:pi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Wa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function Gl(){return new Ie({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Wa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function Hl(){return new Ie({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Wa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function Wa(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Jm(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===ko||l===Go,h=l===rs||l===os;if(c||h){let u=t.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new xa(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new xa(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Qm(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&hi("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function t0(i,t,e,n){const s={},r=new WeakMap;function o(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const m in f.attributes)t.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete s[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(u){const f=u.attributes;for(const d in f)t.update(f[d],i.ARRAY_BUFFER)}function c(u){const f=[],d=u.index,m=u.attributes.position;let x=0;if(d!==null){const b=d.array;x=d.version;for(let y=0,M=b.length;y<M;y+=3){const P=b[y+0],_=b[y+1],C=b[y+2];f.push(P,_,_,C,C,P)}}else if(m!==void 0){const b=m.array;x=m.version;for(let y=0,M=b.length/3-1;y<M;y+=3){const P=y+0,_=y+1,C=y+2;f.push(P,_,_,C,C,P)}}else return;const g=new(ah(f)?dh:fh)(f,1);g.version=x;const p=r.get(u);p&&t.remove(p),r.set(u,g)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function e0(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function c(f,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,f*o,m),e.update(d,n,m))}function h(f,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];e.update(g,n,1)}function u(f,d,m,x){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,m);let p=0;for(let b=0;b<m;b++)p+=d[b]*x[b];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function n0(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function i0(i,t,e){const n=new WeakMap,s=new _e;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let w=function(){L.dispose(),n.delete(a),a.removeEventListener("dispose",w)};var d=w;f!==void 0&&f.texture.dispose();const m=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],b=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let M=0;m===!0&&(M=1),x===!0&&(M=2),g===!0&&(M=3);let P=a.attributes.position.count*M,_=1;P>t.maxTextureSize&&(_=Math.ceil(P/t.maxTextureSize),P=t.maxTextureSize);const C=new Float32Array(P*_*4*u),L=new lh(C,P,_,u);L.type=mn,L.needsUpdate=!0;const E=M*4;for(let D=0;D<u;D++){const W=p[D],G=b[D],F=y[D],N=P*_*4*D;for(let I=0;I<W.count;I++){const J=I*E;m===!0&&(s.fromBufferAttribute(W,I),C[N+J+0]=s.x,C[N+J+1]=s.y,C[N+J+2]=s.z,C[N+J+3]=0),x===!0&&(s.fromBufferAttribute(G,I),C[N+J+4]=s.x,C[N+J+5]=s.y,C[N+J+6]=s.z,C[N+J+7]=0),g===!0&&(s.fromBufferAttribute(F,I),C[N+J+8]=s.x,C[N+J+9]=s.y,C[N+J+10]=s.z,C[N+J+11]=F.itemSize===4?s.w:1)}}f={count:u,texture:L,size:new vt(P,_)},n.set(a,f),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let m=0;for(let g=0;g<c.length;g++)m+=c[g];const x=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function s0(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const Ph=new Ue,Vl=new xh(1,1),Lh=new lh,Dh=new Ku,Ih=new gh,Wl=[],Xl=[],ql=new Float32Array(16),Yl=new Float32Array(9),Zl=new Float32Array(4);function ps(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Wl[s];if(r===void 0&&(r=new Float32Array(s),Wl[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ee(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Te(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Gr(i,t){let e=Xl[t];e===void 0&&(e=new Int32Array(t),Xl[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function r0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function o0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;i.uniform2fv(this.addr,t),Te(e,t)}}function a0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ee(e,t))return;i.uniform3fv(this.addr,t),Te(e,t)}}function l0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;i.uniform4fv(this.addr,t),Te(e,t)}}function c0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Te(e,t)}else{if(Ee(e,n))return;Zl.set(n),i.uniformMatrix2fv(this.addr,!1,Zl),Te(e,n)}}function h0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Te(e,t)}else{if(Ee(e,n))return;Yl.set(n),i.uniformMatrix3fv(this.addr,!1,Yl),Te(e,n)}}function u0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Te(e,t)}else{if(Ee(e,n))return;ql.set(n),i.uniformMatrix4fv(this.addr,!1,ql),Te(e,n)}}function f0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function d0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;i.uniform2iv(this.addr,t),Te(e,t)}}function p0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ee(e,t))return;i.uniform3iv(this.addr,t),Te(e,t)}}function m0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;i.uniform4iv(this.addr,t),Te(e,t)}}function g0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function _0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;i.uniform2uiv(this.addr,t),Te(e,t)}}function x0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ee(e,t))return;i.uniform3uiv(this.addr,t),Te(e,t)}}function v0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;i.uniform4uiv(this.addr,t),Te(e,t)}}function y0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Vl.compareFunction=oh,r=Vl):r=Ph,e.setTexture2D(t||r,s)}function M0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Dh,s)}function S0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Ih,s)}function b0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Lh,s)}function w0(i){switch(i){case 5126:return r0;case 35664:return o0;case 35665:return a0;case 35666:return l0;case 35674:return c0;case 35675:return h0;case 35676:return u0;case 5124:case 35670:return f0;case 35667:case 35671:return d0;case 35668:case 35672:return p0;case 35669:case 35673:return m0;case 5125:return g0;case 36294:return _0;case 36295:return x0;case 36296:return v0;case 35678:case 36198:case 36298:case 36306:case 35682:return y0;case 35679:case 36299:case 36307:return M0;case 35680:case 36300:case 36308:case 36293:return S0;case 36289:case 36303:case 36311:case 36292:return b0}}function E0(i,t){i.uniform1fv(this.addr,t)}function T0(i,t){const e=ps(t,this.size,2);i.uniform2fv(this.addr,e)}function A0(i,t){const e=ps(t,this.size,3);i.uniform3fv(this.addr,e)}function C0(i,t){const e=ps(t,this.size,4);i.uniform4fv(this.addr,e)}function R0(i,t){const e=ps(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function P0(i,t){const e=ps(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function L0(i,t){const e=ps(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function D0(i,t){i.uniform1iv(this.addr,t)}function I0(i,t){i.uniform2iv(this.addr,t)}function U0(i,t){i.uniform3iv(this.addr,t)}function N0(i,t){i.uniform4iv(this.addr,t)}function z0(i,t){i.uniform1uiv(this.addr,t)}function F0(i,t){i.uniform2uiv(this.addr,t)}function O0(i,t){i.uniform3uiv(this.addr,t)}function B0(i,t){i.uniform4uiv(this.addr,t)}function k0(i,t,e){const n=this.cache,s=t.length,r=Gr(e,s);Ee(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Ph,r[o])}function G0(i,t,e){const n=this.cache,s=t.length,r=Gr(e,s);Ee(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Dh,r[o])}function H0(i,t,e){const n=this.cache,s=t.length,r=Gr(e,s);Ee(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Ih,r[o])}function V0(i,t,e){const n=this.cache,s=t.length,r=Gr(e,s);Ee(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Lh,r[o])}function W0(i){switch(i){case 5126:return E0;case 35664:return T0;case 35665:return A0;case 35666:return C0;case 35674:return R0;case 35675:return P0;case 35676:return L0;case 5124:case 35670:return D0;case 35667:case 35671:return I0;case 35668:case 35672:return U0;case 35669:case 35673:return N0;case 5125:return z0;case 36294:return F0;case 36295:return O0;case 36296:return B0;case 35678:case 36198:case 36298:case 36306:case 35682:return k0;case 35679:case 36299:case 36307:return G0;case 35680:case 36300:case 36308:case 36293:return H0;case 36289:case 36303:case 36311:case 36292:return V0}}class X0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=w0(e.type)}}class q0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=W0(e.type)}}class Y0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const So=/(\w+)(\])?(\[|\.)?/g;function jl(i,t){i.seq.push(t),i.map[t.id]=t}function Z0(i,t,e){const n=i.name,s=n.length;for(So.lastIndex=0;;){const r=So.exec(n),o=So.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){jl(e,c===void 0?new X0(a,i,t):new q0(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Y0(a),jl(e,u)),e=u}}}class Tr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Z0(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function Kl(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const j0=37297;let K0=0;function $0(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const $l=new jt;function J0(i){ne._getMatrix($l,ne.workingColorSpace,i);const t=`mat3( ${$l.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(i)){case Lr:return[t,"LinearTransferOETF"];case ae:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Jl(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+$0(i.getShaderSource(t),o)}else return s}function Q0(i,t){const e=J0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function tg(i,t){let e;switch(t){case Vc:e="Linear";break;case Wc:e="Reinhard";break;case Xc:e="Cineon";break;case Ea:e="ACESFilmic";break;case Yc:e="AgX";break;case Zc:e="Neutral";break;case qc:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const _r=new H;function eg(){ne.getLuminanceCoefficients(_r);const i=_r.x.toFixed(4),t=_r.y.toFixed(4),e=_r.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ng(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rs).join(`
`)}function ig(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function sg(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Rs(i){return i!==""}function Ql(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function tc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const rg=/^[ \t]*#include +<([\w\d./]+)>/gm;function va(i){return i.replace(rg,ag)}const og=new Map;function ag(i,t){let e=$t[t];if(e===void 0){const n=og.get(t);if(n!==void 0)e=$t[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return va(e)}const lg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ec(i){return i.replace(lg,cg)}function cg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function nc(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function hg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===kc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Gc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Rn&&(t="SHADOWMAP_TYPE_VSM"),t}function ug(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case rs:case os:t="ENVMAP_TYPE_CUBE";break;case Or:t="ENVMAP_TYPE_CUBE_UV";break}return t}function fg(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case os:t="ENVMAP_MODE_REFRACTION";break}return t}function dg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Hc:t="ENVMAP_BLENDING_MULTIPLY";break;case fu:t="ENVMAP_BLENDING_MIX";break;case du:t="ENVMAP_BLENDING_ADD";break}return t}function pg(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function mg(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=hg(e),c=ug(e),h=fg(e),u=dg(e),f=pg(e),d=ng(e),m=ig(r),x=s.createProgram();let g,p,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Rs).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Rs).join(`
`),p.length>0&&(p+=`
`)):(g=[nc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rs).join(`
`),p=[nc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Jn?"#define TONE_MAPPING":"",e.toneMapping!==Jn?$t.tonemapping_pars_fragment:"",e.toneMapping!==Jn?tg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,Q0("linearToOutputTexel",e.outputColorSpace),eg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Rs).join(`
`)),o=va(o),o=Ql(o,e),o=tc(o,e),a=va(a),a=Ql(a,e),a=tc(a,e),o=ec(o),a=ec(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===sl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===sl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=b+g+o,M=b+p+a,P=Kl(s,s.VERTEX_SHADER,y),_=Kl(s,s.FRAGMENT_SHADER,M);s.attachShader(x,P),s.attachShader(x,_),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function C(D){if(i.debug.checkShaderErrors){const W=s.getProgramInfoLog(x).trim(),G=s.getShaderInfoLog(P).trim(),F=s.getShaderInfoLog(_).trim();let N=!0,I=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,P,_);else{const J=Jl(s,P,"vertex"),k=Jl(s,_,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+W+`
`+J+`
`+k)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(G===""||F==="")&&(I=!1);I&&(D.diagnostics={runnable:N,programLog:W,vertexShader:{log:G,prefix:g},fragmentShader:{log:F,prefix:p}})}s.deleteShader(P),s.deleteShader(_),L=new Tr(s,x),E=sg(s,x)}let L;this.getUniforms=function(){return L===void 0&&C(this),L};let E;this.getAttributes=function(){return E===void 0&&C(this),E};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(x,j0)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=K0++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=P,this.fragmentShader=_,this}let gg=0;class _g{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new xg(t),e.set(t,n)),n}}class xg{constructor(t){this.id=gg++,this.code=t,this.usedTimes=0}}function vg(i,t,e,n,s,r,o){const a=new hh,l=new _g,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(E){return c.add(E),E===0?"uv":`uv${E}`}function g(E,w,D,W,G){const F=W.fog,N=G.geometry,I=E.isMeshStandardMaterial?W.environment:null,J=(E.isMeshStandardMaterial?e:t).get(E.envMap||I),k=J&&J.mapping===Or?J.image.height:null,$=m[E.type];E.precision!==null&&(d=s.getMaxPrecision(E.precision),d!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",d,"instead."));const et=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,st=et!==void 0?et.length:0;let xt=0;N.morphAttributes.position!==void 0&&(xt=1),N.morphAttributes.normal!==void 0&&(xt=2),N.morphAttributes.color!==void 0&&(xt=3);let rt,j,q,ct;if($){const ie=dn[$];rt=ie.vertexShader,j=ie.fragmentShader}else rt=E.vertexShader,j=E.fragmentShader,l.update(E),q=l.getVertexShaderID(E),ct=l.getFragmentShaderID(E);const it=i.getRenderTarget(),wt=i.state.buffers.depth.getReversed(),Mt=G.isInstancedMesh===!0,_t=G.isBatchedMesh===!0,Rt=!!E.map,dt=!!E.matcap,U=!!J,v=!!E.aoMap,ot=!!E.lightMap,V=!!E.bumpMap,B=!!E.normalMap,A=!!E.displacementMap,Y=!!E.emissiveMap,K=!!E.metalnessMap,T=!!E.roughnessMap,S=E.anisotropy>0,z=E.clearcoat>0,O=E.dispersion>0,Z=E.iridescence>0,Q=E.sheen>0,pt=E.transmission>0,ft=S&&!!E.anisotropyMap,gt=z&&!!E.clearcoatMap,Pt=z&&!!E.clearcoatNormalMap,ut=z&&!!E.clearcoatRoughnessMap,yt=Z&&!!E.iridescenceMap,St=Z&&!!E.iridescenceThicknessMap,bt=Q&&!!E.sheenColorMap,Tt=Q&&!!E.sheenRoughnessMap,Ut=!!E.specularMap,Ft=!!E.specularColorMap,qt=!!E.specularIntensityMap,X=pt&&!!E.transmissionMap,Et=pt&&!!E.thicknessMap,at=!!E.gradientMap,mt=!!E.alphaMap,Lt=E.alphaTest>0,Dt=!!E.alphaHash,Bt=!!E.extensions;let Qt=Jn;E.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(Qt=i.toneMapping);const me={shaderID:$,shaderType:E.type,shaderName:E.name,vertexShader:rt,fragmentShader:j,defines:E.defines,customVertexShaderID:q,customFragmentShaderID:ct,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:d,batching:_t,batchingColor:_t&&G._colorsTexture!==null,instancing:Mt,instancingColor:Mt&&G.instanceColor!==null,instancingMorph:Mt&&G.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:it===null?i.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:cs,alphaToCoverage:!!E.alphaToCoverage,map:Rt,matcap:dt,envMap:U,envMapMode:U&&J.mapping,envMapCubeUVHeight:k,aoMap:v,lightMap:ot,bumpMap:V,normalMap:B,displacementMap:f&&A,emissiveMap:Y,normalMapObjectSpace:B&&E.normalMapType===_u,normalMapTangentSpace:B&&E.normalMapType===rh,metalnessMap:K,roughnessMap:T,anisotropy:S,anisotropyMap:ft,clearcoat:z,clearcoatMap:gt,clearcoatNormalMap:Pt,clearcoatRoughnessMap:ut,dispersion:O,iridescence:Z,iridescenceMap:yt,iridescenceThicknessMap:St,sheen:Q,sheenColorMap:bt,sheenRoughnessMap:Tt,specularMap:Ut,specularColorMap:Ft,specularIntensityMap:qt,transmission:pt,transmissionMap:X,thicknessMap:Et,gradientMap:at,opaque:E.transparent===!1&&E.blending===es&&E.alphaToCoverage===!1,alphaMap:mt,alphaTest:Lt,alphaHash:Dt,combine:E.combine,mapUv:Rt&&x(E.map.channel),aoMapUv:v&&x(E.aoMap.channel),lightMapUv:ot&&x(E.lightMap.channel),bumpMapUv:V&&x(E.bumpMap.channel),normalMapUv:B&&x(E.normalMap.channel),displacementMapUv:A&&x(E.displacementMap.channel),emissiveMapUv:Y&&x(E.emissiveMap.channel),metalnessMapUv:K&&x(E.metalnessMap.channel),roughnessMapUv:T&&x(E.roughnessMap.channel),anisotropyMapUv:ft&&x(E.anisotropyMap.channel),clearcoatMapUv:gt&&x(E.clearcoatMap.channel),clearcoatNormalMapUv:Pt&&x(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ut&&x(E.clearcoatRoughnessMap.channel),iridescenceMapUv:yt&&x(E.iridescenceMap.channel),iridescenceThicknessMapUv:St&&x(E.iridescenceThicknessMap.channel),sheenColorMapUv:bt&&x(E.sheenColorMap.channel),sheenRoughnessMapUv:Tt&&x(E.sheenRoughnessMap.channel),specularMapUv:Ut&&x(E.specularMap.channel),specularColorMapUv:Ft&&x(E.specularColorMap.channel),specularIntensityMapUv:qt&&x(E.specularIntensityMap.channel),transmissionMapUv:X&&x(E.transmissionMap.channel),thicknessMapUv:Et&&x(E.thicknessMap.channel),alphaMapUv:mt&&x(E.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(B||S),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!N.attributes.uv&&(Rt||mt),fog:!!F,useFog:E.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:wt,skinning:G.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:xt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:Qt,decodeVideoTexture:Rt&&E.map.isVideoTexture===!0&&ne.getTransfer(E.map.colorSpace)===ae,decodeVideoTextureEmissive:Y&&E.emissiveMap.isVideoTexture===!0&&ne.getTransfer(E.emissiveMap.colorSpace)===ae,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Qe,flipSided:E.side===Be,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Bt&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&E.extensions.multiDraw===!0||_t)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return me.vertexUv1s=c.has(1),me.vertexUv2s=c.has(2),me.vertexUv3s=c.has(3),c.clear(),me}function p(E){const w=[];if(E.shaderID?w.push(E.shaderID):(w.push(E.customVertexShaderID),w.push(E.customFragmentShaderID)),E.defines!==void 0)for(const D in E.defines)w.push(D),w.push(E.defines[D]);return E.isRawShaderMaterial===!1&&(b(w,E),y(w,E),w.push(i.outputColorSpace)),w.push(E.customProgramCacheKey),w.join()}function b(E,w){E.push(w.precision),E.push(w.outputColorSpace),E.push(w.envMapMode),E.push(w.envMapCubeUVHeight),E.push(w.mapUv),E.push(w.alphaMapUv),E.push(w.lightMapUv),E.push(w.aoMapUv),E.push(w.bumpMapUv),E.push(w.normalMapUv),E.push(w.displacementMapUv),E.push(w.emissiveMapUv),E.push(w.metalnessMapUv),E.push(w.roughnessMapUv),E.push(w.anisotropyMapUv),E.push(w.clearcoatMapUv),E.push(w.clearcoatNormalMapUv),E.push(w.clearcoatRoughnessMapUv),E.push(w.iridescenceMapUv),E.push(w.iridescenceThicknessMapUv),E.push(w.sheenColorMapUv),E.push(w.sheenRoughnessMapUv),E.push(w.specularMapUv),E.push(w.specularColorMapUv),E.push(w.specularIntensityMapUv),E.push(w.transmissionMapUv),E.push(w.thicknessMapUv),E.push(w.combine),E.push(w.fogExp2),E.push(w.sizeAttenuation),E.push(w.morphTargetsCount),E.push(w.morphAttributeCount),E.push(w.numDirLights),E.push(w.numPointLights),E.push(w.numSpotLights),E.push(w.numSpotLightMaps),E.push(w.numHemiLights),E.push(w.numRectAreaLights),E.push(w.numDirLightShadows),E.push(w.numPointLightShadows),E.push(w.numSpotLightShadows),E.push(w.numSpotLightShadowsWithMaps),E.push(w.numLightProbes),E.push(w.shadowMapType),E.push(w.toneMapping),E.push(w.numClippingPlanes),E.push(w.numClipIntersection),E.push(w.depthPacking)}function y(E,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),E.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reverseDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),E.push(a.mask)}function M(E){const w=m[E.type];let D;if(w){const W=dn[w];D=zs.clone(W.uniforms)}else D=E.uniforms;return D}function P(E,w){let D;for(let W=0,G=h.length;W<G;W++){const F=h[W];if(F.cacheKey===w){D=F,++D.usedTimes;break}}return D===void 0&&(D=new mg(i,w,E,r),h.push(D)),D}function _(E){if(--E.usedTimes===0){const w=h.indexOf(E);h[w]=h[h.length-1],h.pop(),E.destroy()}}function C(E){l.remove(E)}function L(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:M,acquireProgram:P,releaseProgram:_,releaseShaderCache:C,programs:h,dispose:L}}function yg(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Mg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function ic(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function sc(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,d,m,x,g){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},i[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),t++,p}function a(u,f,d,m,x,g){const p=o(u,f,d,m,x,g);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(u,f,d,m,x,g){const p=o(u,f,d,m,x,g);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||Mg),n.length>1&&n.sort(f||ic),s.length>1&&s.sort(f||ic)}function h(){for(let u=t,f=i.length;u<f;u++){const d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Sg(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new sc,i.set(n,[o])):s>=r.length?(o=new sc,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function bg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new H,color:new Gt};break;case"SpotLight":e={position:new H,direction:new H,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":e={color:new Gt,position:new H,halfWidth:new H,halfHeight:new H};break}return i[t.id]=e,e}}}function wg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Eg=0;function Tg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Ag(i){const t=new bg,e=wg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new H);const s=new H,r=new te,o=new te;function a(c){let h=0,u=0,f=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let d=0,m=0,x=0,g=0,p=0,b=0,y=0,M=0,P=0,_=0,C=0;c.sort(Tg);for(let E=0,w=c.length;E<w;E++){const D=c[E],W=D.color,G=D.intensity,F=D.distance,N=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=W.r*G,u+=W.g*G,f+=W.b*G;else if(D.isLightProbe){for(let I=0;I<9;I++)n.probe[I].addScaledVector(D.sh.coefficients[I],G);C++}else if(D.isDirectionalLight){const I=t.get(D);if(I.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const J=D.shadow,k=e.get(D);k.shadowIntensity=J.intensity,k.shadowBias=J.bias,k.shadowNormalBias=J.normalBias,k.shadowRadius=J.radius,k.shadowMapSize=J.mapSize,n.directionalShadow[d]=k,n.directionalShadowMap[d]=N,n.directionalShadowMatrix[d]=D.shadow.matrix,b++}n.directional[d]=I,d++}else if(D.isSpotLight){const I=t.get(D);I.position.setFromMatrixPosition(D.matrixWorld),I.color.copy(W).multiplyScalar(G),I.distance=F,I.coneCos=Math.cos(D.angle),I.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),I.decay=D.decay,n.spot[x]=I;const J=D.shadow;if(D.map&&(n.spotLightMap[P]=D.map,P++,J.updateMatrices(D),D.castShadow&&_++),n.spotLightMatrix[x]=J.matrix,D.castShadow){const k=e.get(D);k.shadowIntensity=J.intensity,k.shadowBias=J.bias,k.shadowNormalBias=J.normalBias,k.shadowRadius=J.radius,k.shadowMapSize=J.mapSize,n.spotShadow[x]=k,n.spotShadowMap[x]=N,M++}x++}else if(D.isRectAreaLight){const I=t.get(D);I.color.copy(W).multiplyScalar(G),I.halfWidth.set(D.width*.5,0,0),I.halfHeight.set(0,D.height*.5,0),n.rectArea[g]=I,g++}else if(D.isPointLight){const I=t.get(D);if(I.color.copy(D.color).multiplyScalar(D.intensity),I.distance=D.distance,I.decay=D.decay,D.castShadow){const J=D.shadow,k=e.get(D);k.shadowIntensity=J.intensity,k.shadowBias=J.bias,k.shadowNormalBias=J.normalBias,k.shadowRadius=J.radius,k.shadowMapSize=J.mapSize,k.shadowCameraNear=J.camera.near,k.shadowCameraFar=J.camera.far,n.pointShadow[m]=k,n.pointShadowMap[m]=N,n.pointShadowMatrix[m]=D.shadow.matrix,y++}n.point[m]=I,m++}else if(D.isHemisphereLight){const I=t.get(D);I.skyColor.copy(D.color).multiplyScalar(G),I.groundColor.copy(D.groundColor).multiplyScalar(G),n.hemi[p]=I,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=It.LTC_FLOAT_1,n.rectAreaLTC2=It.LTC_FLOAT_2):(n.rectAreaLTC1=It.LTC_HALF_1,n.rectAreaLTC2=It.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const L=n.hash;(L.directionalLength!==d||L.pointLength!==m||L.spotLength!==x||L.rectAreaLength!==g||L.hemiLength!==p||L.numDirectionalShadows!==b||L.numPointShadows!==y||L.numSpotShadows!==M||L.numSpotMaps!==P||L.numLightProbes!==C)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=M+P-_,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=_,n.numLightProbes=C,L.directionalLength=d,L.pointLength=m,L.spotLength=x,L.rectAreaLength=g,L.hemiLength=p,L.numDirectionalShadows=b,L.numPointShadows=y,L.numSpotShadows=M,L.numSpotMaps=P,L.numLightProbes=C,n.version=Eg++)}function l(c,h){let u=0,f=0,d=0,m=0,x=0;const g=h.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){const y=c[p];if(y.isDirectionalLight){const M=n.directional[u];M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),u++}else if(y.isSpotLight){const M=n.spot[d];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),d++}else if(y.isRectAreaLight){const M=n.rectArea[m];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),m++}else if(y.isPointLight){const M=n.point[f];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){const M=n.hemi[x];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:n}}function rc(i){const t=new Ag(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Cg(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new rc(i),t.set(s,[a])):r>=o.length?(a=new rc(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const Rg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Pg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Lg(i,t,e){let n=new za;const s=new vt,r=new vt,o=new _e,a=new Jf({depthPacking:gu}),l=new Qf,c={},h=e.maxTextureSize,u={[ti]:Be,[Be]:ti,[Qe]:Qe},f=new Ie({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new vt},radius:{value:4}},vertexShader:Rg,fragmentShader:Pg}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const m=new Ae;m.setAttribute("position",new Ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Xt(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kc;let p=this.type;this.render=function(_,C,L){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||_.length===0)return;const E=i.getRenderTarget(),w=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),W=i.state;W.setBlending(Fn),W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);const G=p!==Rn&&this.type===Rn,F=p===Rn&&this.type!==Rn;for(let N=0,I=_.length;N<I;N++){const J=_[N],k=J.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);const $=k.getFrameExtents();if(s.multiply($),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/$.x),s.x=r.x*$.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/$.y),s.y=r.y*$.y,k.mapSize.y=r.y)),k.map===null||G===!0||F===!0){const st=this.type!==Rn?{minFilter:je,magFilter:je}:{};k.map!==null&&k.map.dispose(),k.map=new fn(s.x,s.y,st),k.map.texture.name=J.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();const et=k.getViewportCount();for(let st=0;st<et;st++){const xt=k.getViewport(st);o.set(r.x*xt.x,r.y*xt.y,r.x*xt.z,r.y*xt.w),W.viewport(o),k.updateMatrices(J,st),n=k.getFrustum(),M(C,L,k.camera,J,this.type)}k.isPointLightShadow!==!0&&this.type===Rn&&b(k,L),k.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(E,w,D)};function b(_,C){const L=t.update(x);f.defines.VSM_SAMPLES!==_.blurSamples&&(f.defines.VSM_SAMPLES=_.blurSamples,d.defines.VSM_SAMPLES=_.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),_.mapPass===null&&(_.mapPass=new fn(s.x,s.y)),f.uniforms.shadow_pass.value=_.map.texture,f.uniforms.resolution.value=_.mapSize,f.uniforms.radius.value=_.radius,i.setRenderTarget(_.mapPass),i.clear(),i.renderBufferDirect(C,null,L,f,x,null),d.uniforms.shadow_pass.value=_.mapPass.texture,d.uniforms.resolution.value=_.mapSize,d.uniforms.radius.value=_.radius,i.setRenderTarget(_.map),i.clear(),i.renderBufferDirect(C,null,L,d,x,null)}function y(_,C,L,E){let w=null;const D=L.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(D!==void 0)w=D;else if(w=L.isPointLight===!0?l:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const W=w.uuid,G=C.uuid;let F=c[W];F===void 0&&(F={},c[W]=F);let N=F[G];N===void 0&&(N=w.clone(),F[G]=N,C.addEventListener("dispose",P)),w=N}if(w.visible=C.visible,w.wireframe=C.wireframe,E===Rn?w.side=C.shadowSide!==null?C.shadowSide:C.side:w.side=C.shadowSide!==null?C.shadowSide:u[C.side],w.alphaMap=C.alphaMap,w.alphaTest=C.alphaTest,w.map=C.map,w.clipShadows=C.clipShadows,w.clippingPlanes=C.clippingPlanes,w.clipIntersection=C.clipIntersection,w.displacementMap=C.displacementMap,w.displacementScale=C.displacementScale,w.displacementBias=C.displacementBias,w.wireframeLinewidth=C.wireframeLinewidth,w.linewidth=C.linewidth,L.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const W=i.properties.get(w);W.light=L}return w}function M(_,C,L,E,w){if(_.visible===!1)return;if(_.layers.test(C.layers)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&w===Rn)&&(!_.frustumCulled||n.intersectsObject(_))){_.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,_.matrixWorld);const G=t.update(_),F=_.material;if(Array.isArray(F)){const N=G.groups;for(let I=0,J=N.length;I<J;I++){const k=N[I],$=F[k.materialIndex];if($&&$.visible){const et=y(_,$,E,w);_.onBeforeShadow(i,_,C,L,G,et,k),i.renderBufferDirect(L,null,G,et,_,k),_.onAfterShadow(i,_,C,L,G,et,k)}}}else if(F.visible){const N=y(_,F,E,w);_.onBeforeShadow(i,_,C,L,G,N,null),i.renderBufferDirect(L,null,G,N,_,null),_.onAfterShadow(i,_,C,L,G,N,null)}}const W=_.children;for(let G=0,F=W.length;G<F;G++)M(W[G],C,L,E,w)}function P(_){_.target.removeEventListener("dispose",P);for(const L in c){const E=c[L],w=_.target.uuid;w in E&&(E[w].dispose(),delete E[w])}}}const Dg={[Io]:Uo,[No]:Oo,[zo]:Bo,[ss]:Fo,[Uo]:Io,[Oo]:No,[Bo]:zo,[Fo]:ss};function Ig(i,t){function e(){let X=!1;const Et=new _e;let at=null;const mt=new _e(0,0,0,0);return{setMask:function(Lt){at!==Lt&&!X&&(i.colorMask(Lt,Lt,Lt,Lt),at=Lt)},setLocked:function(Lt){X=Lt},setClear:function(Lt,Dt,Bt,Qt,me){me===!0&&(Lt*=Qt,Dt*=Qt,Bt*=Qt),Et.set(Lt,Dt,Bt,Qt),mt.equals(Et)===!1&&(i.clearColor(Lt,Dt,Bt,Qt),mt.copy(Et))},reset:function(){X=!1,at=null,mt.set(-1,0,0,0)}}}function n(){let X=!1,Et=!1,at=null,mt=null,Lt=null;return{setReversed:function(Dt){if(Et!==Dt){const Bt=t.get("EXT_clip_control");Et?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT);const Qt=Lt;Lt=null,this.setClear(Qt)}Et=Dt},getReversed:function(){return Et},setTest:function(Dt){Dt?it(i.DEPTH_TEST):wt(i.DEPTH_TEST)},setMask:function(Dt){at!==Dt&&!X&&(i.depthMask(Dt),at=Dt)},setFunc:function(Dt){if(Et&&(Dt=Dg[Dt]),mt!==Dt){switch(Dt){case Io:i.depthFunc(i.NEVER);break;case Uo:i.depthFunc(i.ALWAYS);break;case No:i.depthFunc(i.LESS);break;case ss:i.depthFunc(i.LEQUAL);break;case zo:i.depthFunc(i.EQUAL);break;case Fo:i.depthFunc(i.GEQUAL);break;case Oo:i.depthFunc(i.GREATER);break;case Bo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}mt=Dt}},setLocked:function(Dt){X=Dt},setClear:function(Dt){Lt!==Dt&&(Et&&(Dt=1-Dt),i.clearDepth(Dt),Lt=Dt)},reset:function(){X=!1,at=null,mt=null,Lt=null,Et=!1}}}function s(){let X=!1,Et=null,at=null,mt=null,Lt=null,Dt=null,Bt=null,Qt=null,me=null;return{setTest:function(ie){X||(ie?it(i.STENCIL_TEST):wt(i.STENCIL_TEST))},setMask:function(ie){Et!==ie&&!X&&(i.stencilMask(ie),Et=ie)},setFunc:function(ie,ke,nn){(at!==ie||mt!==ke||Lt!==nn)&&(i.stencilFunc(ie,ke,nn),at=ie,mt=ke,Lt=nn)},setOp:function(ie,ke,nn){(Dt!==ie||Bt!==ke||Qt!==nn)&&(i.stencilOp(ie,ke,nn),Dt=ie,Bt=ke,Qt=nn)},setLocked:function(ie){X=ie},setClear:function(ie){me!==ie&&(i.clearStencil(ie),me=ie)},reset:function(){X=!1,Et=null,at=null,mt=null,Lt=null,Dt=null,Bt=null,Qt=null,me=null}}}const r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,b=null,y=null,M=null,P=null,_=null,C=new Gt(0,0,0),L=0,E=!1,w=null,D=null,W=null,G=null,F=null;const N=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let I=!1,J=0;const k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(k)[1]),I=J>=1):k.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),I=J>=2);let $=null,et={};const st=i.getParameter(i.SCISSOR_BOX),xt=i.getParameter(i.VIEWPORT),rt=new _e().fromArray(st),j=new _e().fromArray(xt);function q(X,Et,at,mt){const Lt=new Uint8Array(4),Dt=i.createTexture();i.bindTexture(X,Dt),i.texParameteri(X,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(X,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Bt=0;Bt<at;Bt++)X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?i.texImage3D(Et,0,i.RGBA,1,1,mt,0,i.RGBA,i.UNSIGNED_BYTE,Lt):i.texImage2D(Et+Bt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Lt);return Dt}const ct={};ct[i.TEXTURE_2D]=q(i.TEXTURE_2D,i.TEXTURE_2D,1),ct[i.TEXTURE_CUBE_MAP]=q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ct[i.TEXTURE_2D_ARRAY]=q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ct[i.TEXTURE_3D]=q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),it(i.DEPTH_TEST),o.setFunc(ss),V(!1),B(Qa),it(i.CULL_FACE),v(Fn);function it(X){h[X]!==!0&&(i.enable(X),h[X]=!0)}function wt(X){h[X]!==!1&&(i.disable(X),h[X]=!1)}function Mt(X,Et){return u[X]!==Et?(i.bindFramebuffer(X,Et),u[X]=Et,X===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Et),X===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Et),!0):!1}function _t(X,Et){let at=d,mt=!1;if(X){at=f.get(Et),at===void 0&&(at=[],f.set(Et,at));const Lt=X.textures;if(at.length!==Lt.length||at[0]!==i.COLOR_ATTACHMENT0){for(let Dt=0,Bt=Lt.length;Dt<Bt;Dt++)at[Dt]=i.COLOR_ATTACHMENT0+Dt;at.length=Lt.length,mt=!0}}else at[0]!==i.BACK&&(at[0]=i.BACK,mt=!0);mt&&i.drawBuffers(at)}function Rt(X){return m!==X?(i.useProgram(X),m=X,!0):!1}const dt={[di]:i.FUNC_ADD,[jh]:i.FUNC_SUBTRACT,[Kh]:i.FUNC_REVERSE_SUBTRACT};dt[$h]=i.MIN,dt[Jh]=i.MAX;const U={[Qh]:i.ZERO,[tu]:i.ONE,[eu]:i.SRC_COLOR,[Lo]:i.SRC_ALPHA,[au]:i.SRC_ALPHA_SATURATE,[ru]:i.DST_COLOR,[iu]:i.DST_ALPHA,[nu]:i.ONE_MINUS_SRC_COLOR,[Do]:i.ONE_MINUS_SRC_ALPHA,[ou]:i.ONE_MINUS_DST_COLOR,[su]:i.ONE_MINUS_DST_ALPHA,[lu]:i.CONSTANT_COLOR,[cu]:i.ONE_MINUS_CONSTANT_COLOR,[hu]:i.CONSTANT_ALPHA,[uu]:i.ONE_MINUS_CONSTANT_ALPHA};function v(X,Et,at,mt,Lt,Dt,Bt,Qt,me,ie){if(X===Fn){x===!0&&(wt(i.BLEND),x=!1);return}if(x===!1&&(it(i.BLEND),x=!0),X!==Zh){if(X!==g||ie!==E){if((p!==di||M!==di)&&(i.blendEquation(i.FUNC_ADD),p=di,M=di),ie)switch(X){case es:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Us:i.blendFunc(i.ONE,i.ONE);break;case tl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case el:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case es:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Us:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case tl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case el:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}b=null,y=null,P=null,_=null,C.set(0,0,0),L=0,g=X,E=ie}return}Lt=Lt||Et,Dt=Dt||at,Bt=Bt||mt,(Et!==p||Lt!==M)&&(i.blendEquationSeparate(dt[Et],dt[Lt]),p=Et,M=Lt),(at!==b||mt!==y||Dt!==P||Bt!==_)&&(i.blendFuncSeparate(U[at],U[mt],U[Dt],U[Bt]),b=at,y=mt,P=Dt,_=Bt),(Qt.equals(C)===!1||me!==L)&&(i.blendColor(Qt.r,Qt.g,Qt.b,me),C.copy(Qt),L=me),g=X,E=!1}function ot(X,Et){X.side===Qe?wt(i.CULL_FACE):it(i.CULL_FACE);let at=X.side===Be;Et&&(at=!at),V(at),X.blending===es&&X.transparent===!1?v(Fn):v(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),o.setFunc(X.depthFunc),o.setTest(X.depthTest),o.setMask(X.depthWrite),r.setMask(X.colorWrite);const mt=X.stencilWrite;a.setTest(mt),mt&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),Y(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?it(i.SAMPLE_ALPHA_TO_COVERAGE):wt(i.SAMPLE_ALPHA_TO_COVERAGE)}function V(X){w!==X&&(X?i.frontFace(i.CW):i.frontFace(i.CCW),w=X)}function B(X){X!==qh?(it(i.CULL_FACE),X!==D&&(X===Qa?i.cullFace(i.BACK):X===Yh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):wt(i.CULL_FACE),D=X}function A(X){X!==W&&(I&&i.lineWidth(X),W=X)}function Y(X,Et,at){X?(it(i.POLYGON_OFFSET_FILL),(G!==Et||F!==at)&&(i.polygonOffset(Et,at),G=Et,F=at)):wt(i.POLYGON_OFFSET_FILL)}function K(X){X?it(i.SCISSOR_TEST):wt(i.SCISSOR_TEST)}function T(X){X===void 0&&(X=i.TEXTURE0+N-1),$!==X&&(i.activeTexture(X),$=X)}function S(X,Et,at){at===void 0&&($===null?at=i.TEXTURE0+N-1:at=$);let mt=et[at];mt===void 0&&(mt={type:void 0,texture:void 0},et[at]=mt),(mt.type!==X||mt.texture!==Et)&&($!==at&&(i.activeTexture(at),$=at),i.bindTexture(X,Et||ct[X]),mt.type=X,mt.texture=Et)}function z(){const X=et[$];X!==void 0&&X.type!==void 0&&(i.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function O(){try{i.compressedTexImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Z(){try{i.compressedTexImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Q(){try{i.texSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function pt(){try{i.texSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ft(){try{i.compressedTexSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function gt(){try{i.compressedTexSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Pt(){try{i.texStorage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ut(){try{i.texStorage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function yt(){try{i.texImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function St(){try{i.texImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function bt(X){rt.equals(X)===!1&&(i.scissor(X.x,X.y,X.z,X.w),rt.copy(X))}function Tt(X){j.equals(X)===!1&&(i.viewport(X.x,X.y,X.z,X.w),j.copy(X))}function Ut(X,Et){let at=c.get(Et);at===void 0&&(at=new WeakMap,c.set(Et,at));let mt=at.get(X);mt===void 0&&(mt=i.getUniformBlockIndex(Et,X.name),at.set(X,mt))}function Ft(X,Et){const mt=c.get(Et).get(X);l.get(Et)!==mt&&(i.uniformBlockBinding(Et,mt,X.__bindingPointIndex),l.set(Et,mt))}function qt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},$=null,et={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,b=null,y=null,M=null,P=null,_=null,C=new Gt(0,0,0),L=0,E=!1,w=null,D=null,W=null,G=null,F=null,rt.set(0,0,i.canvas.width,i.canvas.height),j.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:it,disable:wt,bindFramebuffer:Mt,drawBuffers:_t,useProgram:Rt,setBlending:v,setMaterial:ot,setFlipSided:V,setCullFace:B,setLineWidth:A,setPolygonOffset:Y,setScissorTest:K,activeTexture:T,bindTexture:S,unbindTexture:z,compressedTexImage2D:O,compressedTexImage3D:Z,texImage2D:yt,texImage3D:St,updateUBOMapping:Ut,uniformBlockBinding:Ft,texStorage2D:Pt,texStorage3D:ut,texSubImage2D:Q,texSubImage3D:pt,compressedTexSubImage2D:ft,compressedTexSubImage3D:gt,scissor:bt,viewport:Tt,reset:qt}}function Ug(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new vt,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(T,S){return d?new OffscreenCanvas(T,S):Ir("canvas")}function x(T,S,z){let O=1;const Z=K(T);if((Z.width>z||Z.height>z)&&(O=z/Math.max(Z.width,Z.height)),O<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const Q=Math.floor(O*Z.width),pt=Math.floor(O*Z.height);u===void 0&&(u=m(Q,pt));const ft=S?m(Q,pt):u;return ft.width=Q,ft.height=pt,ft.getContext("2d").drawImage(T,0,0,Q,pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+Q+"x"+pt+")."),ft}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),T;return T}function g(T){return T.generateMipmaps}function p(T){i.generateMipmap(T)}function b(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(T,S,z,O,Z=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let Q=S;if(S===i.RED&&(z===i.FLOAT&&(Q=i.R32F),z===i.HALF_FLOAT&&(Q=i.R16F),z===i.UNSIGNED_BYTE&&(Q=i.R8)),S===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(Q=i.R8UI),z===i.UNSIGNED_SHORT&&(Q=i.R16UI),z===i.UNSIGNED_INT&&(Q=i.R32UI),z===i.BYTE&&(Q=i.R8I),z===i.SHORT&&(Q=i.R16I),z===i.INT&&(Q=i.R32I)),S===i.RG&&(z===i.FLOAT&&(Q=i.RG32F),z===i.HALF_FLOAT&&(Q=i.RG16F),z===i.UNSIGNED_BYTE&&(Q=i.RG8)),S===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(Q=i.RG8UI),z===i.UNSIGNED_SHORT&&(Q=i.RG16UI),z===i.UNSIGNED_INT&&(Q=i.RG32UI),z===i.BYTE&&(Q=i.RG8I),z===i.SHORT&&(Q=i.RG16I),z===i.INT&&(Q=i.RG32I)),S===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),z===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),z===i.UNSIGNED_INT&&(Q=i.RGB32UI),z===i.BYTE&&(Q=i.RGB8I),z===i.SHORT&&(Q=i.RGB16I),z===i.INT&&(Q=i.RGB32I)),S===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),z===i.UNSIGNED_INT&&(Q=i.RGBA32UI),z===i.BYTE&&(Q=i.RGBA8I),z===i.SHORT&&(Q=i.RGBA16I),z===i.INT&&(Q=i.RGBA32I)),S===i.RGB&&z===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),S===i.RGBA){const pt=Z?Lr:ne.getTransfer(O);z===i.FLOAT&&(Q=i.RGBA32F),z===i.HALF_FLOAT&&(Q=i.RGBA16F),z===i.UNSIGNED_BYTE&&(Q=pt===ae?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function M(T,S){let z;return T?S===null||S===Mi||S===as?z=i.DEPTH24_STENCIL8:S===mn?z=i.DEPTH32F_STENCIL8:S===Ns&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Mi||S===as?z=i.DEPTH_COMPONENT24:S===mn?z=i.DEPTH_COMPONENT32F:S===Ns&&(z=i.DEPTH_COMPONENT16),z}function P(T,S){return g(T)===!0||T.isFramebufferTexture&&T.minFilter!==je&&T.minFilter!==pn?Math.log2(Math.max(S.width,S.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?S.mipmaps.length:1}function _(T){const S=T.target;S.removeEventListener("dispose",_),L(S),S.isVideoTexture&&h.delete(S)}function C(T){const S=T.target;S.removeEventListener("dispose",C),w(S)}function L(T){const S=n.get(T);if(S.__webglInit===void 0)return;const z=T.source,O=f.get(z);if(O){const Z=O[S.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&E(T),Object.keys(O).length===0&&f.delete(z)}n.remove(T)}function E(T){const S=n.get(T);i.deleteTexture(S.__webglTexture);const z=T.source,O=f.get(z);delete O[S.__cacheKey],o.memory.textures--}function w(T){const S=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let O=0;O<6;O++){if(Array.isArray(S.__webglFramebuffer[O]))for(let Z=0;Z<S.__webglFramebuffer[O].length;Z++)i.deleteFramebuffer(S.__webglFramebuffer[O][Z]);else i.deleteFramebuffer(S.__webglFramebuffer[O]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[O])}else{if(Array.isArray(S.__webglFramebuffer))for(let O=0;O<S.__webglFramebuffer.length;O++)i.deleteFramebuffer(S.__webglFramebuffer[O]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let O=0;O<S.__webglColorRenderbuffer.length;O++)S.__webglColorRenderbuffer[O]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[O]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const z=T.textures;for(let O=0,Z=z.length;O<Z;O++){const Q=n.get(z[O]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),o.memory.textures--),n.remove(z[O])}n.remove(T)}let D=0;function W(){D=0}function G(){const T=D;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),D+=1,T}function F(T){const S=[];return S.push(T.wrapS),S.push(T.wrapT),S.push(T.wrapR||0),S.push(T.magFilter),S.push(T.minFilter),S.push(T.anisotropy),S.push(T.internalFormat),S.push(T.format),S.push(T.type),S.push(T.generateMipmaps),S.push(T.premultiplyAlpha),S.push(T.flipY),S.push(T.unpackAlignment),S.push(T.colorSpace),S.join()}function N(T,S){const z=n.get(T);if(T.isVideoTexture&&A(T),T.isRenderTargetTexture===!1&&T.version>0&&z.__version!==T.version){const O=T.image;if(O===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(O.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(z,T,S);return}}e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+S)}function I(T,S){const z=n.get(T);if(T.version>0&&z.__version!==T.version){j(z,T,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+S)}function J(T,S){const z=n.get(T);if(T.version>0&&z.__version!==T.version){j(z,T,S);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+S)}function k(T,S){const z=n.get(T);if(T.version>0&&z.__version!==T.version){q(z,T,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+S)}const $={[yi]:i.REPEAT,[gi]:i.CLAMP_TO_EDGE,[Ho]:i.MIRRORED_REPEAT},et={[je]:i.NEAREST,[pu]:i.NEAREST_MIPMAP_NEAREST,[Ys]:i.NEAREST_MIPMAP_LINEAR,[pn]:i.LINEAR,[Wr]:i.LINEAR_MIPMAP_NEAREST,[_i]:i.LINEAR_MIPMAP_LINEAR},st={[xu]:i.NEVER,[wu]:i.ALWAYS,[vu]:i.LESS,[oh]:i.LEQUAL,[yu]:i.EQUAL,[bu]:i.GEQUAL,[Mu]:i.GREATER,[Su]:i.NOTEQUAL};function xt(T,S){if(S.type===mn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===pn||S.magFilter===Wr||S.magFilter===Ys||S.magFilter===_i||S.minFilter===pn||S.minFilter===Wr||S.minFilter===Ys||S.minFilter===_i)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,$[S.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,$[S.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,$[S.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,et[S.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,et[S.minFilter]),S.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,st[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===je||S.minFilter!==Ys&&S.minFilter!==_i||S.type===mn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function rt(T,S){let z=!1;T.__webglInit===void 0&&(T.__webglInit=!0,S.addEventListener("dispose",_));const O=S.source;let Z=f.get(O);Z===void 0&&(Z={},f.set(O,Z));const Q=F(S);if(Q!==T.__cacheKey){Z[Q]===void 0&&(Z[Q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,z=!0),Z[Q].usedTimes++;const pt=Z[T.__cacheKey];pt!==void 0&&(Z[T.__cacheKey].usedTimes--,pt.usedTimes===0&&E(S)),T.__cacheKey=Q,T.__webglTexture=Z[Q].texture}return z}function j(T,S,z){let O=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(O=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(O=i.TEXTURE_3D);const Z=rt(T,S),Q=S.source;e.bindTexture(O,T.__webglTexture,i.TEXTURE0+z);const pt=n.get(Q);if(Q.version!==pt.__version||Z===!0){e.activeTexture(i.TEXTURE0+z);const ft=ne.getPrimaries(ne.workingColorSpace),gt=S.colorSpace===Ln?null:ne.getPrimaries(S.colorSpace),Pt=S.colorSpace===Ln||ft===gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);let ut=x(S.image,!1,s.maxTextureSize);ut=Y(S,ut);const yt=r.convert(S.format,S.colorSpace),St=r.convert(S.type);let bt=y(S.internalFormat,yt,St,S.colorSpace,S.isVideoTexture);xt(O,S);let Tt;const Ut=S.mipmaps,Ft=S.isVideoTexture!==!0,qt=pt.__version===void 0||Z===!0,X=Q.dataReady,Et=P(S,ut);if(S.isDepthTexture)bt=M(S.format===ls,S.type),qt&&(Ft?e.texStorage2D(i.TEXTURE_2D,1,bt,ut.width,ut.height):e.texImage2D(i.TEXTURE_2D,0,bt,ut.width,ut.height,0,yt,St,null));else if(S.isDataTexture)if(Ut.length>0){Ft&&qt&&e.texStorage2D(i.TEXTURE_2D,Et,bt,Ut[0].width,Ut[0].height);for(let at=0,mt=Ut.length;at<mt;at++)Tt=Ut[at],Ft?X&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,Tt.width,Tt.height,yt,St,Tt.data):e.texImage2D(i.TEXTURE_2D,at,bt,Tt.width,Tt.height,0,yt,St,Tt.data);S.generateMipmaps=!1}else Ft?(qt&&e.texStorage2D(i.TEXTURE_2D,Et,bt,ut.width,ut.height),X&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ut.width,ut.height,yt,St,ut.data)):e.texImage2D(i.TEXTURE_2D,0,bt,ut.width,ut.height,0,yt,St,ut.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Ft&&qt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Et,bt,Ut[0].width,Ut[0].height,ut.depth);for(let at=0,mt=Ut.length;at<mt;at++)if(Tt=Ut[at],S.format!==hn)if(yt!==null)if(Ft){if(X)if(S.layerUpdates.size>0){const Lt=zl(Tt.width,Tt.height,S.format,S.type);for(const Dt of S.layerUpdates){const Bt=Tt.data.subarray(Dt*Lt/Tt.data.BYTES_PER_ELEMENT,(Dt+1)*Lt/Tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,Dt,Tt.width,Tt.height,1,yt,Bt)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,Tt.width,Tt.height,ut.depth,yt,Tt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,at,bt,Tt.width,Tt.height,ut.depth,0,Tt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ft?X&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,Tt.width,Tt.height,ut.depth,yt,St,Tt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,at,bt,Tt.width,Tt.height,ut.depth,0,yt,St,Tt.data)}else{Ft&&qt&&e.texStorage2D(i.TEXTURE_2D,Et,bt,Ut[0].width,Ut[0].height);for(let at=0,mt=Ut.length;at<mt;at++)Tt=Ut[at],S.format!==hn?yt!==null?Ft?X&&e.compressedTexSubImage2D(i.TEXTURE_2D,at,0,0,Tt.width,Tt.height,yt,Tt.data):e.compressedTexImage2D(i.TEXTURE_2D,at,bt,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ft?X&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,Tt.width,Tt.height,yt,St,Tt.data):e.texImage2D(i.TEXTURE_2D,at,bt,Tt.width,Tt.height,0,yt,St,Tt.data)}else if(S.isDataArrayTexture)if(Ft){if(qt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Et,bt,ut.width,ut.height,ut.depth),X)if(S.layerUpdates.size>0){const at=zl(ut.width,ut.height,S.format,S.type);for(const mt of S.layerUpdates){const Lt=ut.data.subarray(mt*at/ut.data.BYTES_PER_ELEMENT,(mt+1)*at/ut.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,mt,ut.width,ut.height,1,yt,St,Lt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,yt,St,ut.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,bt,ut.width,ut.height,ut.depth,0,yt,St,ut.data);else if(S.isData3DTexture)Ft?(qt&&e.texStorage3D(i.TEXTURE_3D,Et,bt,ut.width,ut.height,ut.depth),X&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,yt,St,ut.data)):e.texImage3D(i.TEXTURE_3D,0,bt,ut.width,ut.height,ut.depth,0,yt,St,ut.data);else if(S.isFramebufferTexture){if(qt)if(Ft)e.texStorage2D(i.TEXTURE_2D,Et,bt,ut.width,ut.height);else{let at=ut.width,mt=ut.height;for(let Lt=0;Lt<Et;Lt++)e.texImage2D(i.TEXTURE_2D,Lt,bt,at,mt,0,yt,St,null),at>>=1,mt>>=1}}else if(Ut.length>0){if(Ft&&qt){const at=K(Ut[0]);e.texStorage2D(i.TEXTURE_2D,Et,bt,at.width,at.height)}for(let at=0,mt=Ut.length;at<mt;at++)Tt=Ut[at],Ft?X&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,yt,St,Tt):e.texImage2D(i.TEXTURE_2D,at,bt,yt,St,Tt);S.generateMipmaps=!1}else if(Ft){if(qt){const at=K(ut);e.texStorage2D(i.TEXTURE_2D,Et,bt,at.width,at.height)}X&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,yt,St,ut)}else e.texImage2D(i.TEXTURE_2D,0,bt,yt,St,ut);g(S)&&p(O),pt.__version=Q.version,S.onUpdate&&S.onUpdate(S)}T.__version=S.version}function q(T,S,z){if(S.image.length!==6)return;const O=rt(T,S),Z=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+z);const Q=n.get(Z);if(Z.version!==Q.__version||O===!0){e.activeTexture(i.TEXTURE0+z);const pt=ne.getPrimaries(ne.workingColorSpace),ft=S.colorSpace===Ln?null:ne.getPrimaries(S.colorSpace),gt=S.colorSpace===Ln||pt===ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);const Pt=S.isCompressedTexture||S.image[0].isCompressedTexture,ut=S.image[0]&&S.image[0].isDataTexture,yt=[];for(let mt=0;mt<6;mt++)!Pt&&!ut?yt[mt]=x(S.image[mt],!0,s.maxCubemapSize):yt[mt]=ut?S.image[mt].image:S.image[mt],yt[mt]=Y(S,yt[mt]);const St=yt[0],bt=r.convert(S.format,S.colorSpace),Tt=r.convert(S.type),Ut=y(S.internalFormat,bt,Tt,S.colorSpace),Ft=S.isVideoTexture!==!0,qt=Q.__version===void 0||O===!0,X=Z.dataReady;let Et=P(S,St);xt(i.TEXTURE_CUBE_MAP,S);let at;if(Pt){Ft&&qt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Et,Ut,St.width,St.height);for(let mt=0;mt<6;mt++){at=yt[mt].mipmaps;for(let Lt=0;Lt<at.length;Lt++){const Dt=at[Lt];S.format!==hn?bt!==null?Ft?X&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Lt,0,0,Dt.width,Dt.height,bt,Dt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Lt,Ut,Dt.width,Dt.height,0,Dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ft?X&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Lt,0,0,Dt.width,Dt.height,bt,Tt,Dt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Lt,Ut,Dt.width,Dt.height,0,bt,Tt,Dt.data)}}}else{if(at=S.mipmaps,Ft&&qt){at.length>0&&Et++;const mt=K(yt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Et,Ut,mt.width,mt.height)}for(let mt=0;mt<6;mt++)if(ut){Ft?X&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,yt[mt].width,yt[mt].height,bt,Tt,yt[mt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,Ut,yt[mt].width,yt[mt].height,0,bt,Tt,yt[mt].data);for(let Lt=0;Lt<at.length;Lt++){const Bt=at[Lt].image[mt].image;Ft?X&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Lt+1,0,0,Bt.width,Bt.height,bt,Tt,Bt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Lt+1,Ut,Bt.width,Bt.height,0,bt,Tt,Bt.data)}}else{Ft?X&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,bt,Tt,yt[mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,Ut,bt,Tt,yt[mt]);for(let Lt=0;Lt<at.length;Lt++){const Dt=at[Lt];Ft?X&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Lt+1,0,0,bt,Tt,Dt.image[mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Lt+1,Ut,bt,Tt,Dt.image[mt])}}}g(S)&&p(i.TEXTURE_CUBE_MAP),Q.__version=Z.version,S.onUpdate&&S.onUpdate(S)}T.__version=S.version}function ct(T,S,z,O,Z,Q){const pt=r.convert(z.format,z.colorSpace),ft=r.convert(z.type),gt=y(z.internalFormat,pt,ft,z.colorSpace),Pt=n.get(S),ut=n.get(z);if(ut.__renderTarget=S,!Pt.__hasExternalTextures){const yt=Math.max(1,S.width>>Q),St=Math.max(1,S.height>>Q);Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?e.texImage3D(Z,Q,gt,yt,St,S.depth,0,pt,ft,null):e.texImage2D(Z,Q,gt,yt,St,0,pt,ft,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),B(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,O,Z,ut.__webglTexture,0,V(S)):(Z===i.TEXTURE_2D||Z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,O,Z,ut.__webglTexture,Q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function it(T,S,z){if(i.bindRenderbuffer(i.RENDERBUFFER,T),S.depthBuffer){const O=S.depthTexture,Z=O&&O.isDepthTexture?O.type:null,Q=M(S.stencilBuffer,Z),pt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=V(S);B(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft,Q,S.width,S.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,ft,Q,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Q,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,T)}else{const O=S.textures;for(let Z=0;Z<O.length;Z++){const Q=O[Z],pt=r.convert(Q.format,Q.colorSpace),ft=r.convert(Q.type),gt=y(Q.internalFormat,pt,ft,Q.colorSpace),Pt=V(S);z&&B(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt,gt,S.width,S.height):B(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pt,gt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,gt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function wt(T,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const O=n.get(S.depthTexture);O.__renderTarget=S,(!O.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),N(S.depthTexture,0);const Z=O.__webglTexture,Q=V(S);if(S.depthTexture.format===ns)B(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Z,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Z,0);else if(S.depthTexture.format===ls)B(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Z,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function Mt(T){const S=n.get(T),z=T.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==T.depthTexture){const O=T.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),O){const Z=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,O.removeEventListener("dispose",Z)};O.addEventListener("dispose",Z),S.__depthDisposeCallback=Z}S.__boundDepthTexture=O}if(T.depthTexture&&!S.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");wt(S.__webglFramebuffer,T)}else if(z){S.__webglDepthbuffer=[];for(let O=0;O<6;O++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[O]),S.__webglDepthbuffer[O]===void 0)S.__webglDepthbuffer[O]=i.createRenderbuffer(),it(S.__webglDepthbuffer[O],T,!1);else{const Z=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=S.__webglDepthbuffer[O];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,Q)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),it(S.__webglDepthbuffer,T,!1);else{const O=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,O,i.RENDERBUFFER,Z)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function _t(T,S,z){const O=n.get(T);S!==void 0&&ct(O.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&Mt(T)}function Rt(T){const S=T.texture,z=n.get(T),O=n.get(S);T.addEventListener("dispose",C);const Z=T.textures,Q=T.isWebGLCubeRenderTarget===!0,pt=Z.length>1;if(pt||(O.__webglTexture===void 0&&(O.__webglTexture=i.createTexture()),O.__version=S.version,o.memory.textures++),Q){z.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(S.mipmaps&&S.mipmaps.length>0){z.__webglFramebuffer[ft]=[];for(let gt=0;gt<S.mipmaps.length;gt++)z.__webglFramebuffer[ft][gt]=i.createFramebuffer()}else z.__webglFramebuffer[ft]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){z.__webglFramebuffer=[];for(let ft=0;ft<S.mipmaps.length;ft++)z.__webglFramebuffer[ft]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(pt)for(let ft=0,gt=Z.length;ft<gt;ft++){const Pt=n.get(Z[ft]);Pt.__webglTexture===void 0&&(Pt.__webglTexture=i.createTexture(),o.memory.textures++)}if(T.samples>0&&B(T)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let ft=0;ft<Z.length;ft++){const gt=Z[ft];z.__webglColorRenderbuffer[ft]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[ft]);const Pt=r.convert(gt.format,gt.colorSpace),ut=r.convert(gt.type),yt=y(gt.internalFormat,Pt,ut,gt.colorSpace,T.isXRRenderTarget===!0),St=V(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,St,yt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,z.__webglColorRenderbuffer[ft])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),it(z.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture),xt(i.TEXTURE_CUBE_MAP,S);for(let ft=0;ft<6;ft++)if(S.mipmaps&&S.mipmaps.length>0)for(let gt=0;gt<S.mipmaps.length;gt++)ct(z.__webglFramebuffer[ft][gt],T,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,gt);else ct(z.__webglFramebuffer[ft],T,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);g(S)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(pt){for(let ft=0,gt=Z.length;ft<gt;ft++){const Pt=Z[ft],ut=n.get(Pt);e.bindTexture(i.TEXTURE_2D,ut.__webglTexture),xt(i.TEXTURE_2D,Pt),ct(z.__webglFramebuffer,T,Pt,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,0),g(Pt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let ft=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ft=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ft,O.__webglTexture),xt(ft,S),S.mipmaps&&S.mipmaps.length>0)for(let gt=0;gt<S.mipmaps.length;gt++)ct(z.__webglFramebuffer[gt],T,S,i.COLOR_ATTACHMENT0,ft,gt);else ct(z.__webglFramebuffer,T,S,i.COLOR_ATTACHMENT0,ft,0);g(S)&&p(ft),e.unbindTexture()}T.depthBuffer&&Mt(T)}function dt(T){const S=T.textures;for(let z=0,O=S.length;z<O;z++){const Z=S[z];if(g(Z)){const Q=b(T),pt=n.get(Z).__webglTexture;e.bindTexture(Q,pt),p(Q),e.unbindTexture()}}}const U=[],v=[];function ot(T){if(T.samples>0){if(B(T)===!1){const S=T.textures,z=T.width,O=T.height;let Z=i.COLOR_BUFFER_BIT;const Q=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=n.get(T),ft=S.length>1;if(ft)for(let gt=0;gt<S.length;gt++)e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,pt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglFramebuffer);for(let gt=0;gt<S.length;gt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(Z|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(Z|=i.STENCIL_BUFFER_BIT)),ft){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,pt.__webglColorRenderbuffer[gt]);const Pt=n.get(S[gt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Pt,0)}i.blitFramebuffer(0,0,z,O,0,0,z,O,Z,i.NEAREST),l===!0&&(U.length=0,v.length=0,U.push(i.COLOR_ATTACHMENT0+gt),T.depthBuffer&&T.resolveDepthBuffer===!1&&(U.push(Q),v.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,v)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,U))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ft)for(let gt=0;gt<S.length;gt++){e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,pt.__webglColorRenderbuffer[gt]);const Pt=n.get(S[gt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,Pt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){const S=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function V(T){return Math.min(s.maxSamples,T.samples)}function B(T){const S=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function A(T){const S=o.render.frame;h.get(T)!==S&&(h.set(T,S),T.update())}function Y(T,S){const z=T.colorSpace,O=T.format,Z=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||z!==cs&&z!==Ln&&(ne.getTransfer(z)===ae?(O!==hn||Z!==Gn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),S}function K(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=G,this.resetTextureUnits=W,this.setTexture2D=N,this.setTexture2DArray=I,this.setTexture3D=J,this.setTextureCube=k,this.rebindTextures=_t,this.setupRenderTarget=Rt,this.updateRenderTargetMipmap=dt,this.updateMultisampleRenderTarget=ot,this.setupDepthRenderbuffer=Mt,this.setupFrameBufferTexture=ct,this.useMultisampledRTT=B}function Ng(i,t){function e(n,s=Ln){let r;const o=ne.getTransfer(s);if(n===Gn)return i.UNSIGNED_BYTE;if(n===Aa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ca)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Jc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Kc)return i.BYTE;if(n===$c)return i.SHORT;if(n===Ns)return i.UNSIGNED_SHORT;if(n===Ta)return i.INT;if(n===Mi)return i.UNSIGNED_INT;if(n===mn)return i.FLOAT;if(n===On)return i.HALF_FLOAT;if(n===Qc)return i.ALPHA;if(n===th)return i.RGB;if(n===hn)return i.RGBA;if(n===eh)return i.LUMINANCE;if(n===nh)return i.LUMINANCE_ALPHA;if(n===ns)return i.DEPTH_COMPONENT;if(n===ls)return i.DEPTH_STENCIL;if(n===Ra)return i.RED;if(n===Pa)return i.RED_INTEGER;if(n===ih)return i.RG;if(n===La)return i.RG_INTEGER;if(n===Da)return i.RGBA_INTEGER;if(n===Mr||n===Sr||n===br||n===wr)if(o===ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Mr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Mr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Sr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===br)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===wr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Vo||n===Wo||n===Xo||n===qo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Vo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Wo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Xo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===qo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Yo||n===Zo||n===jo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Yo||n===Zo)return o===ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===jo)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ko||n===$o||n===Jo||n===Qo||n===ta||n===ea||n===na||n===ia||n===sa||n===ra||n===oa||n===aa||n===la||n===ca)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ko)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===$o)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Jo)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Qo)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ta)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ea)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===na)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ia)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===sa)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ra)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===oa)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===aa)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===la)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ca)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Er||n===ha||n===ua)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Er)return o===ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ha)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ua)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===sh||n===fa||n===da||n===pa)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Er)return r.COMPRESSED_RED_RGTC1_EXT;if(n===fa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===da)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===pa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===as?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const zg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Fg=`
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

}`;class Og{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Ue,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ie({vertexShader:zg,fragmentShader:Fg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Xt(new vn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Bg extends Ti{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null;const x=new Og,g=e.getContextAttributes();let p=null,b=null;const y=[],M=[],P=new vt;let _=null;const C=new Ze;C.viewport=new _e;const L=new Ze;L.viewport=new _e;const E=[C,L],w=new sd;let D=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let q=y[j];return q===void 0&&(q=new ho,y[j]=q),q.getTargetRaySpace()},this.getControllerGrip=function(j){let q=y[j];return q===void 0&&(q=new ho,y[j]=q),q.getGripSpace()},this.getHand=function(j){let q=y[j];return q===void 0&&(q=new ho,y[j]=q),q.getHandSpace()};function G(j){const q=M.indexOf(j.inputSource);if(q===-1)return;const ct=y[q];ct!==void 0&&(ct.update(j.inputSource,j.frame,c||o),ct.dispatchEvent({type:j.type,data:j.inputSource}))}function F(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",N);for(let j=0;j<y.length;j++){const q=M[j];q!==null&&(M[j]=null,y[j].disconnect(q))}D=null,W=null,x.reset(),t.setRenderTarget(p),d=null,f=null,u=null,s=null,b=null,rt.stop(),n.isPresenting=!1,t.setPixelRatio(_),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",F),s.addEventListener("inputsourceschange",N),g.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(P),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let ct=null,it=null,wt=null;g.depth&&(wt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ct=g.stencil?ls:ns,it=g.stencil?as:Mi);const Mt={colorFormat:e.RGBA8,depthFormat:wt,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(Mt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),b=new fn(f.textureWidth,f.textureHeight,{format:hn,type:Gn,depthTexture:new xh(f.textureWidth,f.textureHeight,it,void 0,void 0,void 0,void 0,void 0,void 0,ct),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const ct={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ct),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new fn(d.framebufferWidth,d.framebufferHeight,{format:hn,type:Gn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),rt.setContext(s),rt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function N(j){for(let q=0;q<j.removed.length;q++){const ct=j.removed[q],it=M.indexOf(ct);it>=0&&(M[it]=null,y[it].disconnect(ct))}for(let q=0;q<j.added.length;q++){const ct=j.added[q];let it=M.indexOf(ct);if(it===-1){for(let Mt=0;Mt<y.length;Mt++)if(Mt>=M.length){M.push(ct),it=Mt;break}else if(M[Mt]===null){M[Mt]=ct,it=Mt;break}if(it===-1)break}const wt=y[it];wt&&wt.connect(ct)}}const I=new H,J=new H;function k(j,q,ct){I.setFromMatrixPosition(q.matrixWorld),J.setFromMatrixPosition(ct.matrixWorld);const it=I.distanceTo(J),wt=q.projectionMatrix.elements,Mt=ct.projectionMatrix.elements,_t=wt[14]/(wt[10]-1),Rt=wt[14]/(wt[10]+1),dt=(wt[9]+1)/wt[5],U=(wt[9]-1)/wt[5],v=(wt[8]-1)/wt[0],ot=(Mt[8]+1)/Mt[0],V=_t*v,B=_t*ot,A=it/(-v+ot),Y=A*-v;if(q.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Y),j.translateZ(A),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),wt[10]===-1)j.projectionMatrix.copy(q.projectionMatrix),j.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{const K=_t+A,T=Rt+A,S=V-Y,z=B+(it-Y),O=dt*Rt/T*K,Z=U*Rt/T*K;j.projectionMatrix.makePerspective(S,z,O,Z,K,T),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function $(j,q){q===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(q.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let q=j.near,ct=j.far;x.texture!==null&&(x.depthNear>0&&(q=x.depthNear),x.depthFar>0&&(ct=x.depthFar)),w.near=L.near=C.near=q,w.far=L.far=C.far=ct,(D!==w.near||W!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),D=w.near,W=w.far),C.layers.mask=j.layers.mask|2,L.layers.mask=j.layers.mask|4,w.layers.mask=C.layers.mask|L.layers.mask;const it=j.parent,wt=w.cameras;$(w,it);for(let Mt=0;Mt<wt.length;Mt++)$(wt[Mt],it);wt.length===2?k(w,C,L):w.projectionMatrix.copy(C.projectionMatrix),et(j,w,it)};function et(j,q,ct){ct===null?j.matrix.copy(q.matrixWorld):(j.matrix.copy(ct.matrixWorld),j.matrix.invert(),j.matrix.multiply(q.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(q.projectionMatrix),j.projectionMatrixInverse.copy(q.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=hs*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(j){l=j,f!==null&&(f.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(w)};let st=null;function xt(j,q){if(h=q.getViewerPose(c||o),m=q,h!==null){const ct=h.views;d!==null&&(t.setRenderTargetFramebuffer(b,d.framebuffer),t.setRenderTarget(b));let it=!1;ct.length!==w.cameras.length&&(w.cameras.length=0,it=!0);for(let _t=0;_t<ct.length;_t++){const Rt=ct[_t];let dt=null;if(d!==null)dt=d.getViewport(Rt);else{const v=u.getViewSubImage(f,Rt);dt=v.viewport,_t===0&&(t.setRenderTargetTextures(b,v.colorTexture,f.ignoreDepthValues?void 0:v.depthStencilTexture),t.setRenderTarget(b))}let U=E[_t];U===void 0&&(U=new Ze,U.layers.enable(_t),U.viewport=new _e,E[_t]=U),U.matrix.fromArray(Rt.transform.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale),U.projectionMatrix.fromArray(Rt.projectionMatrix),U.projectionMatrixInverse.copy(U.projectionMatrix).invert(),U.viewport.set(dt.x,dt.y,dt.width,dt.height),_t===0&&(w.matrix.copy(U.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),it===!0&&w.cameras.push(U)}const wt=s.enabledFeatures;if(wt&&wt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&u){const _t=u.getDepthInformation(ct[0]);_t&&_t.isValid&&_t.texture&&x.init(t,_t,s.renderState)}}for(let ct=0;ct<y.length;ct++){const it=M[ct],wt=y[ct];it!==null&&wt!==void 0&&wt.update(it,q,c||o)}st&&st(j,q),q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:q}),m=null}const rt=new Rh;rt.setAnimationLoop(xt),this.setAnimationLoop=function(j){st=j},this.dispose=function(){}}}const li=new yn,kg=new te;function Gg(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,ph(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,b,y,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,M)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,b,y):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Be&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Be&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const b=t.get(p),y=b.envMap,M=b.envMapRotation;y&&(g.envMap.value=y,li.copy(M),li.x*=-1,li.y*=-1,li.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(li.y*=-1,li.z*=-1),g.envMapRotation.value.setFromMatrix4(kg.makeRotationFromEuler(li)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,b,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*b,g.scale.value=y*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,b){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Be&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){const b=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Hg(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,y){const M=y.program;n.uniformBlockBinding(b,M)}function c(b,y){let M=s[b.id];M===void 0&&(m(b),M=h(b),s[b.id]=M,b.addEventListener("dispose",g));const P=y.program;n.updateUBOMapping(b,P);const _=t.render.frame;r[b.id]!==_&&(f(b),r[b.id]=_)}function h(b){const y=u();b.__bindingPointIndex=y;const M=i.createBuffer(),P=b.__size,_=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,P,_),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,M),M}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){const y=s[b.id],M=b.uniforms,P=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let _=0,C=M.length;_<C;_++){const L=Array.isArray(M[_])?M[_]:[M[_]];for(let E=0,w=L.length;E<w;E++){const D=L[E];if(d(D,_,E,P)===!0){const W=D.__offset,G=Array.isArray(D.value)?D.value:[D.value];let F=0;for(let N=0;N<G.length;N++){const I=G[N],J=x(I);typeof I=="number"||typeof I=="boolean"?(D.__data[0]=I,i.bufferSubData(i.UNIFORM_BUFFER,W+F,D.__data)):I.isMatrix3?(D.__data[0]=I.elements[0],D.__data[1]=I.elements[1],D.__data[2]=I.elements[2],D.__data[3]=0,D.__data[4]=I.elements[3],D.__data[5]=I.elements[4],D.__data[6]=I.elements[5],D.__data[7]=0,D.__data[8]=I.elements[6],D.__data[9]=I.elements[7],D.__data[10]=I.elements[8],D.__data[11]=0):(I.toArray(D.__data,F),F+=J.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,W,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(b,y,M,P){const _=b.value,C=y+"_"+M;if(P[C]===void 0)return typeof _=="number"||typeof _=="boolean"?P[C]=_:P[C]=_.clone(),!0;{const L=P[C];if(typeof _=="number"||typeof _=="boolean"){if(L!==_)return P[C]=_,!0}else if(L.equals(_)===!1)return L.copy(_),!0}return!1}function m(b){const y=b.uniforms;let M=0;const P=16;for(let C=0,L=y.length;C<L;C++){const E=Array.isArray(y[C])?y[C]:[y[C]];for(let w=0,D=E.length;w<D;w++){const W=E[w],G=Array.isArray(W.value)?W.value:[W.value];for(let F=0,N=G.length;F<N;F++){const I=G[F],J=x(I),k=M%P,$=k%J.boundary,et=k+$;M+=$,et!==0&&P-et<J.storage&&(M+=P-et),W.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=M,M+=J.storage}}}const _=M%P;return _>0&&(M+=P-_),b.__size=M,b.__cache={},this}function x(b){const y={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(y.boundary=4,y.storage=4):b.isVector2?(y.boundary=8,y.storage=8):b.isVector3||b.isColor?(y.boundary=16,y.storage=12):b.isVector4?(y.boundary=16,y.storage=16):b.isMatrix3?(y.boundary=48,y.storage=48):b.isMatrix4?(y.boundary=64,y.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),y}function g(b){const y=b.target;y.removeEventListener("dispose",g);const M=o.indexOf(y.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(const b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}class Vg{constructor(t={}){const{canvas:e=Gu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const m=new Uint32Array(4),x=new Int32Array(4);let g=null,p=null;const b=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Se,this.toneMapping=Jn,this.toneMappingExposure=1;const M=this;let P=!1,_=0,C=0,L=null,E=-1,w=null;const D=new _e,W=new _e;let G=null;const F=new Gt(0);let N=0,I=e.width,J=e.height,k=1,$=null,et=null;const st=new _e(0,0,I,J),xt=new _e(0,0,I,J);let rt=!1;const j=new za;let q=!1,ct=!1;this.transmissionResolutionScale=1;const it=new te,wt=new te,Mt=new H,_t=new _e,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let dt=!1;function U(){return L===null?k:1}let v=n;function ot(R,tt){return e.getContext(R,tt)}try{const R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${wa}`),e.addEventListener("webglcontextlost",mt,!1),e.addEventListener("webglcontextrestored",Lt,!1),e.addEventListener("webglcontextcreationerror",Dt,!1),v===null){const tt="webgl2";if(v=ot(tt,R),v===null)throw ot(tt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let V,B,A,Y,K,T,S,z,O,Z,Q,pt,ft,gt,Pt,ut,yt,St,bt,Tt,Ut,Ft,qt,X;function Et(){V=new Qm(v),V.init(),Ft=new Ng(v,V),B=new qm(v,V,t,Ft),A=new Ig(v,V),B.reverseDepthBuffer&&f&&A.buffers.depth.setReversed(!0),Y=new n0(v),K=new yg,T=new Ug(v,V,A,K,B,Ft,Y),S=new Zm(M),z=new Jm(M),O=new ld(v),qt=new Wm(v,O),Z=new t0(v,O,Y,qt),Q=new s0(v,Z,O,Y),bt=new i0(v,B,T),ut=new Ym(K),pt=new vg(M,S,z,V,B,qt,ut),ft=new Gg(M,K),gt=new Sg,Pt=new Cg(V),St=new Vm(M,S,z,A,Q,d,l),yt=new Lg(M,Q,B),X=new Hg(v,Y,B,A),Tt=new Xm(v,V,Y),Ut=new e0(v,V,Y),Y.programs=pt.programs,M.capabilities=B,M.extensions=V,M.properties=K,M.renderLists=gt,M.shadowMap=yt,M.state=A,M.info=Y}Et();const at=new Bg(M,v);this.xr=at,this.getContext=function(){return v},this.getContextAttributes=function(){return v.getContextAttributes()},this.forceContextLoss=function(){const R=V.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=V.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(R){R!==void 0&&(k=R,this.setSize(I,J,!1))},this.getSize=function(R){return R.set(I,J)},this.setSize=function(R,tt,lt=!0){if(at.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}I=R,J=tt,e.width=Math.floor(R*k),e.height=Math.floor(tt*k),lt===!0&&(e.style.width=R+"px",e.style.height=tt+"px"),this.setViewport(0,0,R,tt)},this.getDrawingBufferSize=function(R){return R.set(I*k,J*k).floor()},this.setDrawingBufferSize=function(R,tt,lt){I=R,J=tt,k=lt,e.width=Math.floor(R*lt),e.height=Math.floor(tt*lt),this.setViewport(0,0,R,tt)},this.getCurrentViewport=function(R){return R.copy(D)},this.getViewport=function(R){return R.copy(st)},this.setViewport=function(R,tt,lt,ht){R.isVector4?st.set(R.x,R.y,R.z,R.w):st.set(R,tt,lt,ht),A.viewport(D.copy(st).multiplyScalar(k).round())},this.getScissor=function(R){return R.copy(xt)},this.setScissor=function(R,tt,lt,ht){R.isVector4?xt.set(R.x,R.y,R.z,R.w):xt.set(R,tt,lt,ht),A.scissor(W.copy(xt).multiplyScalar(k).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(R){A.setScissorTest(rt=R)},this.setOpaqueSort=function(R){$=R},this.setTransparentSort=function(R){et=R},this.getClearColor=function(R){return R.copy(St.getClearColor())},this.setClearColor=function(){St.setClearColor(...arguments)},this.getClearAlpha=function(){return St.getClearAlpha()},this.setClearAlpha=function(){St.setClearAlpha(...arguments)},this.clear=function(R=!0,tt=!0,lt=!0){let ht=0;if(R){let nt=!1;if(L!==null){const Ct=L.texture.format;nt=Ct===Da||Ct===La||Ct===Pa}if(nt){const Ct=L.texture.type,Nt=Ct===Gn||Ct===Mi||Ct===Ns||Ct===as||Ct===Aa||Ct===Ca,zt=St.getClearColor(),Ot=St.getClearAlpha(),Yt=zt.r,Zt=zt.g,Ht=zt.b;Nt?(m[0]=Yt,m[1]=Zt,m[2]=Ht,m[3]=Ot,v.clearBufferuiv(v.COLOR,0,m)):(x[0]=Yt,x[1]=Zt,x[2]=Ht,x[3]=Ot,v.clearBufferiv(v.COLOR,0,x))}else ht|=v.COLOR_BUFFER_BIT}tt&&(ht|=v.DEPTH_BUFFER_BIT),lt&&(ht|=v.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),v.clear(ht)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",mt,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),St.dispose(),gt.dispose(),Pt.dispose(),K.dispose(),S.dispose(),z.dispose(),Q.dispose(),qt.dispose(),X.dispose(),pt.dispose(),at.dispose(),at.removeEventListener("sessionstart",Vs),at.removeEventListener("sessionend",Ws),Sn.stop()};function mt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function Lt(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const R=Y.autoReset,tt=yt.enabled,lt=yt.autoUpdate,ht=yt.needsUpdate,nt=yt.type;Et(),Y.autoReset=R,yt.enabled=tt,yt.autoUpdate=lt,yt.needsUpdate=ht,yt.type=nt}function Dt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Bt(R){const tt=R.target;tt.removeEventListener("dispose",Bt),Qt(tt)}function Qt(R){me(R),K.remove(R)}function me(R){const tt=K.get(R).programs;tt!==void 0&&(tt.forEach(function(lt){pt.releaseProgram(lt)}),R.isShaderMaterial&&pt.releaseShaderCache(R))}this.renderBufferDirect=function(R,tt,lt,ht,nt,Ct){tt===null&&(tt=Rt);const Nt=nt.isMesh&&nt.matrixWorld.determinant()<0,zt=kh(R,tt,lt,ht,nt);A.setMaterial(ht,Nt);let Ot=lt.index,Yt=1;if(ht.wireframe===!0){if(Ot=Z.getWireframeAttribute(lt),Ot===void 0)return;Yt=2}const Zt=lt.drawRange,Ht=lt.attributes.position;let ee=Zt.start*Yt,re=(Zt.start+Zt.count)*Yt;Ct!==null&&(ee=Math.max(ee,Ct.start*Yt),re=Math.min(re,(Ct.start+Ct.count)*Yt)),Ot!==null?(ee=Math.max(ee,0),re=Math.min(re,Ot.count)):Ht!=null&&(ee=Math.max(ee,0),re=Math.min(re,Ht.count));const xe=re-ee;if(xe<0||xe===1/0)return;qt.setup(nt,ht,zt,lt,Ot);let ge,se=Tt;if(Ot!==null&&(ge=O.get(Ot),se=Ut,se.setIndex(ge)),nt.isMesh)ht.wireframe===!0?(A.setLineWidth(ht.wireframeLinewidth*U()),se.setMode(v.LINES)):se.setMode(v.TRIANGLES);else if(nt.isLine){let Wt=ht.linewidth;Wt===void 0&&(Wt=1),A.setLineWidth(Wt*U()),nt.isLineSegments?se.setMode(v.LINES):nt.isLineLoop?se.setMode(v.LINE_LOOP):se.setMode(v.LINE_STRIP)}else nt.isPoints?se.setMode(v.POINTS):nt.isSprite&&se.setMode(v.TRIANGLES);if(nt.isBatchedMesh)if(nt._multiDrawInstances!==null)hi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),se.renderMultiDrawInstances(nt._multiDrawStarts,nt._multiDrawCounts,nt._multiDrawCount,nt._multiDrawInstances);else if(V.get("WEBGL_multi_draw"))se.renderMultiDraw(nt._multiDrawStarts,nt._multiDrawCounts,nt._multiDrawCount);else{const Wt=nt._multiDrawStarts,Re=nt._multiDrawCounts,oe=nt._multiDrawCount,sn=Ot?O.get(Ot).bytesPerElement:1,Pi=K.get(ht).currentProgram.getUniforms();for(let Xe=0;Xe<oe;Xe++)Pi.setValue(v,"_gl_DrawID",Xe),se.render(Wt[Xe]/sn,Re[Xe])}else if(nt.isInstancedMesh)se.renderInstances(ee,xe,nt.count);else if(lt.isInstancedBufferGeometry){const Wt=lt._maxInstanceCount!==void 0?lt._maxInstanceCount:1/0,Re=Math.min(lt.instanceCount,Wt);se.renderInstances(ee,xe,Re)}else se.render(ee,xe)};function ie(R,tt,lt){R.transparent===!0&&R.side===Qe&&R.forceSinglePass===!1?(R.side=Be,R.needsUpdate=!0,qs(R,tt,lt),R.side=ti,R.needsUpdate=!0,qs(R,tt,lt),R.side=Qe):qs(R,tt,lt)}this.compile=function(R,tt,lt=null){lt===null&&(lt=R),p=Pt.get(lt),p.init(tt),y.push(p),lt.traverseVisible(function(nt){nt.isLight&&nt.layers.test(tt.layers)&&(p.pushLight(nt),nt.castShadow&&p.pushShadow(nt))}),R!==lt&&R.traverseVisible(function(nt){nt.isLight&&nt.layers.test(tt.layers)&&(p.pushLight(nt),nt.castShadow&&p.pushShadow(nt))}),p.setupLights();const ht=new Set;return R.traverse(function(nt){if(!(nt.isMesh||nt.isPoints||nt.isLine||nt.isSprite))return;const Ct=nt.material;if(Ct)if(Array.isArray(Ct))for(let Nt=0;Nt<Ct.length;Nt++){const zt=Ct[Nt];ie(zt,lt,nt),ht.add(zt)}else ie(Ct,lt,nt),ht.add(Ct)}),p=y.pop(),ht},this.compileAsync=function(R,tt,lt=null){const ht=this.compile(R,tt,lt);return new Promise(nt=>{function Ct(){if(ht.forEach(function(Nt){K.get(Nt).currentProgram.isReady()&&ht.delete(Nt)}),ht.size===0){nt(R);return}setTimeout(Ct,10)}V.get("KHR_parallel_shader_compile")!==null?Ct():setTimeout(Ct,10)})};let ke=null;function nn(R){ke&&ke(R)}function Vs(){Sn.stop()}function Ws(){Sn.start()}const Sn=new Rh;Sn.setAnimationLoop(nn),typeof self<"u"&&Sn.setContext(self),this.setAnimationLoop=function(R){ke=R,at.setAnimationLoop(R),R===null?Sn.stop():Sn.start()},at.addEventListener("sessionstart",Vs),at.addEventListener("sessionend",Ws),this.render=function(R,tt){if(tt!==void 0&&tt.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),tt.parent===null&&tt.matrixWorldAutoUpdate===!0&&tt.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(at.cameraAutoUpdate===!0&&at.updateCamera(tt),tt=at.getCamera()),R.isScene===!0&&R.onBeforeRender(M,R,tt,L),p=Pt.get(R,y.length),p.init(tt),y.push(p),wt.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),j.setFromProjectionMatrix(wt),ct=this.localClippingEnabled,q=ut.init(this.clippingPlanes,ct),g=gt.get(R,b.length),g.init(),b.push(g),at.enabled===!0&&at.isPresenting===!0){const Ct=M.xr.getDepthSensingMesh();Ct!==null&&Hr(Ct,tt,-1/0,M.sortObjects)}Hr(R,tt,0,M.sortObjects),g.finish(),M.sortObjects===!0&&g.sort($,et),dt=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,dt&&St.addToRenderList(g,R),this.info.render.frame++,q===!0&&ut.beginShadows();const lt=p.state.shadowsArray;yt.render(lt,R,tt),q===!0&&ut.endShadows(),this.info.autoReset===!0&&this.info.reset();const ht=g.opaque,nt=g.transmissive;if(p.setupLights(),tt.isArrayCamera){const Ct=tt.cameras;if(nt.length>0)for(let Nt=0,zt=Ct.length;Nt<zt;Nt++){const Ot=Ct[Nt];ja(ht,nt,R,Ot)}dt&&St.render(R);for(let Nt=0,zt=Ct.length;Nt<zt;Nt++){const Ot=Ct[Nt];Za(g,R,Ot,Ot.viewport)}}else nt.length>0&&ja(ht,nt,R,tt),dt&&St.render(R),Za(g,R,tt);L!==null&&C===0&&(T.updateMultisampleRenderTarget(L),T.updateRenderTargetMipmap(L)),R.isScene===!0&&R.onAfterRender(M,R,tt),qt.resetDefaultState(),E=-1,w=null,y.pop(),y.length>0?(p=y[y.length-1],q===!0&&ut.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?g=b[b.length-1]:g=null};function Hr(R,tt,lt,ht){if(R.visible===!1)return;if(R.layers.test(tt.layers)){if(R.isGroup)lt=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(tt);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||j.intersectsSprite(R)){ht&&_t.setFromMatrixPosition(R.matrixWorld).applyMatrix4(wt);const Nt=Q.update(R),zt=R.material;zt.visible&&g.push(R,Nt,zt,lt,_t.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||j.intersectsObject(R))){const Nt=Q.update(R),zt=R.material;if(ht&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),_t.copy(R.boundingSphere.center)):(Nt.boundingSphere===null&&Nt.computeBoundingSphere(),_t.copy(Nt.boundingSphere.center)),_t.applyMatrix4(R.matrixWorld).applyMatrix4(wt)),Array.isArray(zt)){const Ot=Nt.groups;for(let Yt=0,Zt=Ot.length;Yt<Zt;Yt++){const Ht=Ot[Yt],ee=zt[Ht.materialIndex];ee&&ee.visible&&g.push(R,Nt,ee,lt,_t.z,Ht)}}else zt.visible&&g.push(R,Nt,zt,lt,_t.z,null)}}const Ct=R.children;for(let Nt=0,zt=Ct.length;Nt<zt;Nt++)Hr(Ct[Nt],tt,lt,ht)}function Za(R,tt,lt,ht){const nt=R.opaque,Ct=R.transmissive,Nt=R.transparent;p.setupLightsView(lt),q===!0&&ut.setGlobalState(M.clippingPlanes,lt),ht&&A.viewport(D.copy(ht)),nt.length>0&&Xs(nt,tt,lt),Ct.length>0&&Xs(Ct,tt,lt),Nt.length>0&&Xs(Nt,tt,lt),A.buffers.depth.setTest(!0),A.buffers.depth.setMask(!0),A.buffers.color.setMask(!0),A.setPolygonOffset(!1)}function ja(R,tt,lt,ht){if((lt.isScene===!0?lt.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ht.id]===void 0&&(p.state.transmissionRenderTarget[ht.id]=new fn(1,1,{generateMipmaps:!0,type:V.has("EXT_color_buffer_half_float")||V.has("EXT_color_buffer_float")?On:Gn,minFilter:_i,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ne.workingColorSpace}));const Ct=p.state.transmissionRenderTarget[ht.id],Nt=ht.viewport||D;Ct.setSize(Nt.z*M.transmissionResolutionScale,Nt.w*M.transmissionResolutionScale);const zt=M.getRenderTarget();M.setRenderTarget(Ct),M.getClearColor(F),N=M.getClearAlpha(),N<1&&M.setClearColor(16777215,.5),M.clear(),dt&&St.render(lt);const Ot=M.toneMapping;M.toneMapping=Jn;const Yt=ht.viewport;if(ht.viewport!==void 0&&(ht.viewport=void 0),p.setupLightsView(ht),q===!0&&ut.setGlobalState(M.clippingPlanes,ht),Xs(R,lt,ht),T.updateMultisampleRenderTarget(Ct),T.updateRenderTargetMipmap(Ct),V.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let Ht=0,ee=tt.length;Ht<ee;Ht++){const re=tt[Ht],xe=re.object,ge=re.geometry,se=re.material,Wt=re.group;if(se.side===Qe&&xe.layers.test(ht.layers)){const Re=se.side;se.side=Be,se.needsUpdate=!0,Ka(xe,lt,ht,ge,se,Wt),se.side=Re,se.needsUpdate=!0,Zt=!0}}Zt===!0&&(T.updateMultisampleRenderTarget(Ct),T.updateRenderTargetMipmap(Ct))}M.setRenderTarget(zt),M.setClearColor(F,N),Yt!==void 0&&(ht.viewport=Yt),M.toneMapping=Ot}function Xs(R,tt,lt){const ht=tt.isScene===!0?tt.overrideMaterial:null;for(let nt=0,Ct=R.length;nt<Ct;nt++){const Nt=R[nt],zt=Nt.object,Ot=Nt.geometry,Yt=ht===null?Nt.material:ht,Zt=Nt.group;zt.layers.test(lt.layers)&&Ka(zt,tt,lt,Ot,Yt,Zt)}}function Ka(R,tt,lt,ht,nt,Ct){R.onBeforeRender(M,tt,lt,ht,nt,Ct),R.modelViewMatrix.multiplyMatrices(lt.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),nt.onBeforeRender(M,tt,lt,ht,R,Ct),nt.transparent===!0&&nt.side===Qe&&nt.forceSinglePass===!1?(nt.side=Be,nt.needsUpdate=!0,M.renderBufferDirect(lt,tt,ht,nt,R,Ct),nt.side=ti,nt.needsUpdate=!0,M.renderBufferDirect(lt,tt,ht,nt,R,Ct),nt.side=Qe):M.renderBufferDirect(lt,tt,ht,nt,R,Ct),R.onAfterRender(M,tt,lt,ht,nt,Ct)}function qs(R,tt,lt){tt.isScene!==!0&&(tt=Rt);const ht=K.get(R),nt=p.state.lights,Ct=p.state.shadowsArray,Nt=nt.state.version,zt=pt.getParameters(R,nt.state,Ct,tt,lt),Ot=pt.getProgramCacheKey(zt);let Yt=ht.programs;ht.environment=R.isMeshStandardMaterial?tt.environment:null,ht.fog=tt.fog,ht.envMap=(R.isMeshStandardMaterial?z:S).get(R.envMap||ht.environment),ht.envMapRotation=ht.environment!==null&&R.envMap===null?tt.environmentRotation:R.envMapRotation,Yt===void 0&&(R.addEventListener("dispose",Bt),Yt=new Map,ht.programs=Yt);let Zt=Yt.get(Ot);if(Zt!==void 0){if(ht.currentProgram===Zt&&ht.lightsStateVersion===Nt)return Ja(R,zt),Zt}else zt.uniforms=pt.getUniforms(R),R.onBeforeCompile(zt,M),Zt=pt.acquireProgram(zt,Ot),Yt.set(Ot,Zt),ht.uniforms=zt.uniforms;const Ht=ht.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ht.clippingPlanes=ut.uniform),Ja(R,zt),ht.needsLights=Hh(R),ht.lightsStateVersion=Nt,ht.needsLights&&(Ht.ambientLightColor.value=nt.state.ambient,Ht.lightProbe.value=nt.state.probe,Ht.directionalLights.value=nt.state.directional,Ht.directionalLightShadows.value=nt.state.directionalShadow,Ht.spotLights.value=nt.state.spot,Ht.spotLightShadows.value=nt.state.spotShadow,Ht.rectAreaLights.value=nt.state.rectArea,Ht.ltc_1.value=nt.state.rectAreaLTC1,Ht.ltc_2.value=nt.state.rectAreaLTC2,Ht.pointLights.value=nt.state.point,Ht.pointLightShadows.value=nt.state.pointShadow,Ht.hemisphereLights.value=nt.state.hemi,Ht.directionalShadowMap.value=nt.state.directionalShadowMap,Ht.directionalShadowMatrix.value=nt.state.directionalShadowMatrix,Ht.spotShadowMap.value=nt.state.spotShadowMap,Ht.spotLightMatrix.value=nt.state.spotLightMatrix,Ht.spotLightMap.value=nt.state.spotLightMap,Ht.pointShadowMap.value=nt.state.pointShadowMap,Ht.pointShadowMatrix.value=nt.state.pointShadowMatrix),ht.currentProgram=Zt,ht.uniformsList=null,Zt}function $a(R){if(R.uniformsList===null){const tt=R.currentProgram.getUniforms();R.uniformsList=Tr.seqWithValue(tt.seq,R.uniforms)}return R.uniformsList}function Ja(R,tt){const lt=K.get(R);lt.outputColorSpace=tt.outputColorSpace,lt.batching=tt.batching,lt.batchingColor=tt.batchingColor,lt.instancing=tt.instancing,lt.instancingColor=tt.instancingColor,lt.instancingMorph=tt.instancingMorph,lt.skinning=tt.skinning,lt.morphTargets=tt.morphTargets,lt.morphNormals=tt.morphNormals,lt.morphColors=tt.morphColors,lt.morphTargetsCount=tt.morphTargetsCount,lt.numClippingPlanes=tt.numClippingPlanes,lt.numIntersection=tt.numClipIntersection,lt.vertexAlphas=tt.vertexAlphas,lt.vertexTangents=tt.vertexTangents,lt.toneMapping=tt.toneMapping}function kh(R,tt,lt,ht,nt){tt.isScene!==!0&&(tt=Rt),T.resetTextureUnits();const Ct=tt.fog,Nt=ht.isMeshStandardMaterial?tt.environment:null,zt=L===null?M.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:cs,Ot=(ht.isMeshStandardMaterial?z:S).get(ht.envMap||Nt),Yt=ht.vertexColors===!0&&!!lt.attributes.color&&lt.attributes.color.itemSize===4,Zt=!!lt.attributes.tangent&&(!!ht.normalMap||ht.anisotropy>0),Ht=!!lt.morphAttributes.position,ee=!!lt.morphAttributes.normal,re=!!lt.morphAttributes.color;let xe=Jn;ht.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(xe=M.toneMapping);const ge=lt.morphAttributes.position||lt.morphAttributes.normal||lt.morphAttributes.color,se=ge!==void 0?ge.length:0,Wt=K.get(ht),Re=p.state.lights;if(q===!0&&(ct===!0||R!==w)){const ze=R===w&&ht.id===E;ut.setState(ht,R,ze)}let oe=!1;ht.version===Wt.__version?(Wt.needsLights&&Wt.lightsStateVersion!==Re.state.version||Wt.outputColorSpace!==zt||nt.isBatchedMesh&&Wt.batching===!1||!nt.isBatchedMesh&&Wt.batching===!0||nt.isBatchedMesh&&Wt.batchingColor===!0&&nt.colorTexture===null||nt.isBatchedMesh&&Wt.batchingColor===!1&&nt.colorTexture!==null||nt.isInstancedMesh&&Wt.instancing===!1||!nt.isInstancedMesh&&Wt.instancing===!0||nt.isSkinnedMesh&&Wt.skinning===!1||!nt.isSkinnedMesh&&Wt.skinning===!0||nt.isInstancedMesh&&Wt.instancingColor===!0&&nt.instanceColor===null||nt.isInstancedMesh&&Wt.instancingColor===!1&&nt.instanceColor!==null||nt.isInstancedMesh&&Wt.instancingMorph===!0&&nt.morphTexture===null||nt.isInstancedMesh&&Wt.instancingMorph===!1&&nt.morphTexture!==null||Wt.envMap!==Ot||ht.fog===!0&&Wt.fog!==Ct||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==ut.numPlanes||Wt.numIntersection!==ut.numIntersection)||Wt.vertexAlphas!==Yt||Wt.vertexTangents!==Zt||Wt.morphTargets!==Ht||Wt.morphNormals!==ee||Wt.morphColors!==re||Wt.toneMapping!==xe||Wt.morphTargetsCount!==se)&&(oe=!0):(oe=!0,Wt.__version=ht.version);let sn=Wt.currentProgram;oe===!0&&(sn=qs(ht,tt,nt));let Pi=!1,Xe=!1,gs=!1;const de=sn.getUniforms(),Ke=Wt.uniforms;if(A.useProgram(sn.program)&&(Pi=!0,Xe=!0,gs=!0),ht.id!==E&&(E=ht.id,Xe=!0),Pi||w!==R){A.buffers.depth.getReversed()?(it.copy(R.projectionMatrix),Vu(it),Wu(it),de.setValue(v,"projectionMatrix",it)):de.setValue(v,"projectionMatrix",R.projectionMatrix),de.setValue(v,"viewMatrix",R.matrixWorldInverse);const Ge=de.map.cameraPosition;Ge!==void 0&&Ge.setValue(v,Mt.setFromMatrixPosition(R.matrixWorld)),B.logarithmicDepthBuffer&&de.setValue(v,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ht.isMeshPhongMaterial||ht.isMeshToonMaterial||ht.isMeshLambertMaterial||ht.isMeshBasicMaterial||ht.isMeshStandardMaterial||ht.isShaderMaterial)&&de.setValue(v,"isOrthographic",R.isOrthographicCamera===!0),w!==R&&(w=R,Xe=!0,gs=!0)}if(nt.isSkinnedMesh){de.setOptional(v,nt,"bindMatrix"),de.setOptional(v,nt,"bindMatrixInverse");const ze=nt.skeleton;ze&&(ze.boneTexture===null&&ze.computeBoneTexture(),de.setValue(v,"boneTexture",ze.boneTexture,T))}nt.isBatchedMesh&&(de.setOptional(v,nt,"batchingTexture"),de.setValue(v,"batchingTexture",nt._matricesTexture,T),de.setOptional(v,nt,"batchingIdTexture"),de.setValue(v,"batchingIdTexture",nt._indirectTexture,T),de.setOptional(v,nt,"batchingColorTexture"),nt._colorsTexture!==null&&de.setValue(v,"batchingColorTexture",nt._colorsTexture,T));const $e=lt.morphAttributes;if(($e.position!==void 0||$e.normal!==void 0||$e.color!==void 0)&&bt.update(nt,lt,sn),(Xe||Wt.receiveShadow!==nt.receiveShadow)&&(Wt.receiveShadow=nt.receiveShadow,de.setValue(v,"receiveShadow",nt.receiveShadow)),ht.isMeshGouraudMaterial&&ht.envMap!==null&&(Ke.envMap.value=Ot,Ke.flipEnvMap.value=Ot.isCubeTexture&&Ot.isRenderTargetTexture===!1?-1:1),ht.isMeshStandardMaterial&&ht.envMap===null&&tt.environment!==null&&(Ke.envMapIntensity.value=tt.environmentIntensity),Xe&&(de.setValue(v,"toneMappingExposure",M.toneMappingExposure),Wt.needsLights&&Gh(Ke,gs),Ct&&ht.fog===!0&&ft.refreshFogUniforms(Ke,Ct),ft.refreshMaterialUniforms(Ke,ht,k,J,p.state.transmissionRenderTarget[R.id]),Tr.upload(v,$a(Wt),Ke,T)),ht.isShaderMaterial&&ht.uniformsNeedUpdate===!0&&(Tr.upload(v,$a(Wt),Ke,T),ht.uniformsNeedUpdate=!1),ht.isSpriteMaterial&&de.setValue(v,"center",nt.center),de.setValue(v,"modelViewMatrix",nt.modelViewMatrix),de.setValue(v,"normalMatrix",nt.normalMatrix),de.setValue(v,"modelMatrix",nt.matrixWorld),ht.isShaderMaterial||ht.isRawShaderMaterial){const ze=ht.uniformsGroups;for(let Ge=0,Vr=ze.length;Ge<Vr;Ge++){const ni=ze[Ge];X.update(ni,sn),X.bind(ni,sn)}}return sn}function Gh(R,tt){R.ambientLightColor.needsUpdate=tt,R.lightProbe.needsUpdate=tt,R.directionalLights.needsUpdate=tt,R.directionalLightShadows.needsUpdate=tt,R.pointLights.needsUpdate=tt,R.pointLightShadows.needsUpdate=tt,R.spotLights.needsUpdate=tt,R.spotLightShadows.needsUpdate=tt,R.rectAreaLights.needsUpdate=tt,R.hemisphereLights.needsUpdate=tt}function Hh(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return _},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(R,tt,lt){K.get(R.texture).__webglTexture=tt,K.get(R.depthTexture).__webglTexture=lt;const ht=K.get(R);ht.__hasExternalTextures=!0,ht.__autoAllocateDepthBuffer=lt===void 0,ht.__autoAllocateDepthBuffer||V.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ht.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,tt){const lt=K.get(R);lt.__webglFramebuffer=tt,lt.__useDefaultFramebuffer=tt===void 0};const Vh=v.createFramebuffer();this.setRenderTarget=function(R,tt=0,lt=0){L=R,_=tt,C=lt;let ht=!0,nt=null,Ct=!1,Nt=!1;if(R){const Ot=K.get(R);if(Ot.__useDefaultFramebuffer!==void 0)A.bindFramebuffer(v.FRAMEBUFFER,null),ht=!1;else if(Ot.__webglFramebuffer===void 0)T.setupRenderTarget(R);else if(Ot.__hasExternalTextures)T.rebindTextures(R,K.get(R.texture).__webglTexture,K.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Ht=R.depthTexture;if(Ot.__boundDepthTexture!==Ht){if(Ht!==null&&K.has(Ht)&&(R.width!==Ht.image.width||R.height!==Ht.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(R)}}const Yt=R.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(Nt=!0);const Zt=K.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Zt[tt])?nt=Zt[tt][lt]:nt=Zt[tt],Ct=!0):R.samples>0&&T.useMultisampledRTT(R)===!1?nt=K.get(R).__webglMultisampledFramebuffer:Array.isArray(Zt)?nt=Zt[lt]:nt=Zt,D.copy(R.viewport),W.copy(R.scissor),G=R.scissorTest}else D.copy(st).multiplyScalar(k).floor(),W.copy(xt).multiplyScalar(k).floor(),G=rt;if(lt!==0&&(nt=Vh),A.bindFramebuffer(v.FRAMEBUFFER,nt)&&ht&&A.drawBuffers(R,nt),A.viewport(D),A.scissor(W),A.setScissorTest(G),Ct){const Ot=K.get(R.texture);v.framebufferTexture2D(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ot.__webglTexture,lt)}else if(Nt){const Ot=K.get(R.texture),Yt=tt;v.framebufferTextureLayer(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0,Ot.__webglTexture,lt,Yt)}else if(R!==null&&lt!==0){const Ot=K.get(R.texture);v.framebufferTexture2D(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_2D,Ot.__webglTexture,lt)}E=-1},this.readRenderTargetPixels=function(R,tt,lt,ht,nt,Ct,Nt){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=K.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Nt!==void 0&&(zt=zt[Nt]),zt){A.bindFramebuffer(v.FRAMEBUFFER,zt);try{const Ot=R.texture,Yt=Ot.format,Zt=Ot.type;if(!B.textureFormatReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!B.textureTypeReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}tt>=0&&tt<=R.width-ht&&lt>=0&&lt<=R.height-nt&&v.readPixels(tt,lt,ht,nt,Ft.convert(Yt),Ft.convert(Zt),Ct)}finally{const Ot=L!==null?K.get(L).__webglFramebuffer:null;A.bindFramebuffer(v.FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(R,tt,lt,ht,nt,Ct,Nt){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=K.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Nt!==void 0&&(zt=zt[Nt]),zt){const Ot=R.texture,Yt=Ot.format,Zt=Ot.type;if(!B.textureFormatReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!B.textureTypeReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(tt>=0&&tt<=R.width-ht&&lt>=0&&lt<=R.height-nt){A.bindFramebuffer(v.FRAMEBUFFER,zt);const Ht=v.createBuffer();v.bindBuffer(v.PIXEL_PACK_BUFFER,Ht),v.bufferData(v.PIXEL_PACK_BUFFER,Ct.byteLength,v.STREAM_READ),v.readPixels(tt,lt,ht,nt,Ft.convert(Yt),Ft.convert(Zt),0);const ee=L!==null?K.get(L).__webglFramebuffer:null;A.bindFramebuffer(v.FRAMEBUFFER,ee);const re=v.fenceSync(v.SYNC_GPU_COMMANDS_COMPLETE,0);return v.flush(),await Hu(v,re,4),v.bindBuffer(v.PIXEL_PACK_BUFFER,Ht),v.getBufferSubData(v.PIXEL_PACK_BUFFER,0,Ct),v.deleteBuffer(Ht),v.deleteSync(re),Ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,tt=null,lt=0){R.isTexture!==!0&&(hi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),tt=arguments[0]||null,R=arguments[1]);const ht=Math.pow(2,-lt),nt=Math.floor(R.image.width*ht),Ct=Math.floor(R.image.height*ht),Nt=tt!==null?tt.x:0,zt=tt!==null?tt.y:0;T.setTexture2D(R,0),v.copyTexSubImage2D(v.TEXTURE_2D,lt,0,0,Nt,zt,nt,Ct),A.unbindTexture()};const Wh=v.createFramebuffer(),Xh=v.createFramebuffer();this.copyTextureToTexture=function(R,tt,lt=null,ht=null,nt=0,Ct=null){R.isTexture!==!0&&(hi("WebGLRenderer: copyTextureToTexture function signature has changed."),ht=arguments[0]||null,R=arguments[1],tt=arguments[2],Ct=arguments[3]||0,lt=null),Ct===null&&(nt!==0?(hi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ct=nt,nt=0):Ct=0);let Nt,zt,Ot,Yt,Zt,Ht,ee,re,xe;const ge=R.isCompressedTexture?R.mipmaps[Ct]:R.image;if(lt!==null)Nt=lt.max.x-lt.min.x,zt=lt.max.y-lt.min.y,Ot=lt.isBox3?lt.max.z-lt.min.z:1,Yt=lt.min.x,Zt=lt.min.y,Ht=lt.isBox3?lt.min.z:0;else{const $e=Math.pow(2,-nt);Nt=Math.floor(ge.width*$e),zt=Math.floor(ge.height*$e),R.isDataArrayTexture?Ot=ge.depth:R.isData3DTexture?Ot=Math.floor(ge.depth*$e):Ot=1,Yt=0,Zt=0,Ht=0}ht!==null?(ee=ht.x,re=ht.y,xe=ht.z):(ee=0,re=0,xe=0);const se=Ft.convert(tt.format),Wt=Ft.convert(tt.type);let Re;tt.isData3DTexture?(T.setTexture3D(tt,0),Re=v.TEXTURE_3D):tt.isDataArrayTexture||tt.isCompressedArrayTexture?(T.setTexture2DArray(tt,0),Re=v.TEXTURE_2D_ARRAY):(T.setTexture2D(tt,0),Re=v.TEXTURE_2D),v.pixelStorei(v.UNPACK_FLIP_Y_WEBGL,tt.flipY),v.pixelStorei(v.UNPACK_PREMULTIPLY_ALPHA_WEBGL,tt.premultiplyAlpha),v.pixelStorei(v.UNPACK_ALIGNMENT,tt.unpackAlignment);const oe=v.getParameter(v.UNPACK_ROW_LENGTH),sn=v.getParameter(v.UNPACK_IMAGE_HEIGHT),Pi=v.getParameter(v.UNPACK_SKIP_PIXELS),Xe=v.getParameter(v.UNPACK_SKIP_ROWS),gs=v.getParameter(v.UNPACK_SKIP_IMAGES);v.pixelStorei(v.UNPACK_ROW_LENGTH,ge.width),v.pixelStorei(v.UNPACK_IMAGE_HEIGHT,ge.height),v.pixelStorei(v.UNPACK_SKIP_PIXELS,Yt),v.pixelStorei(v.UNPACK_SKIP_ROWS,Zt),v.pixelStorei(v.UNPACK_SKIP_IMAGES,Ht);const de=R.isDataArrayTexture||R.isData3DTexture,Ke=tt.isDataArrayTexture||tt.isData3DTexture;if(R.isDepthTexture){const $e=K.get(R),ze=K.get(tt),Ge=K.get($e.__renderTarget),Vr=K.get(ze.__renderTarget);A.bindFramebuffer(v.READ_FRAMEBUFFER,Ge.__webglFramebuffer),A.bindFramebuffer(v.DRAW_FRAMEBUFFER,Vr.__webglFramebuffer);for(let ni=0;ni<Ot;ni++)de&&(v.framebufferTextureLayer(v.READ_FRAMEBUFFER,v.COLOR_ATTACHMENT0,K.get(R).__webglTexture,nt,Ht+ni),v.framebufferTextureLayer(v.DRAW_FRAMEBUFFER,v.COLOR_ATTACHMENT0,K.get(tt).__webglTexture,Ct,xe+ni)),v.blitFramebuffer(Yt,Zt,Nt,zt,ee,re,Nt,zt,v.DEPTH_BUFFER_BIT,v.NEAREST);A.bindFramebuffer(v.READ_FRAMEBUFFER,null),A.bindFramebuffer(v.DRAW_FRAMEBUFFER,null)}else if(nt!==0||R.isRenderTargetTexture||K.has(R)){const $e=K.get(R),ze=K.get(tt);A.bindFramebuffer(v.READ_FRAMEBUFFER,Wh),A.bindFramebuffer(v.DRAW_FRAMEBUFFER,Xh);for(let Ge=0;Ge<Ot;Ge++)de?v.framebufferTextureLayer(v.READ_FRAMEBUFFER,v.COLOR_ATTACHMENT0,$e.__webglTexture,nt,Ht+Ge):v.framebufferTexture2D(v.READ_FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_2D,$e.__webglTexture,nt),Ke?v.framebufferTextureLayer(v.DRAW_FRAMEBUFFER,v.COLOR_ATTACHMENT0,ze.__webglTexture,Ct,xe+Ge):v.framebufferTexture2D(v.DRAW_FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_2D,ze.__webglTexture,Ct),nt!==0?v.blitFramebuffer(Yt,Zt,Nt,zt,ee,re,Nt,zt,v.COLOR_BUFFER_BIT,v.NEAREST):Ke?v.copyTexSubImage3D(Re,Ct,ee,re,xe+Ge,Yt,Zt,Nt,zt):v.copyTexSubImage2D(Re,Ct,ee,re,Yt,Zt,Nt,zt);A.bindFramebuffer(v.READ_FRAMEBUFFER,null),A.bindFramebuffer(v.DRAW_FRAMEBUFFER,null)}else Ke?R.isDataTexture||R.isData3DTexture?v.texSubImage3D(Re,Ct,ee,re,xe,Nt,zt,Ot,se,Wt,ge.data):tt.isCompressedArrayTexture?v.compressedTexSubImage3D(Re,Ct,ee,re,xe,Nt,zt,Ot,se,ge.data):v.texSubImage3D(Re,Ct,ee,re,xe,Nt,zt,Ot,se,Wt,ge):R.isDataTexture?v.texSubImage2D(v.TEXTURE_2D,Ct,ee,re,Nt,zt,se,Wt,ge.data):R.isCompressedTexture?v.compressedTexSubImage2D(v.TEXTURE_2D,Ct,ee,re,ge.width,ge.height,se,ge.data):v.texSubImage2D(v.TEXTURE_2D,Ct,ee,re,Nt,zt,se,Wt,ge);v.pixelStorei(v.UNPACK_ROW_LENGTH,oe),v.pixelStorei(v.UNPACK_IMAGE_HEIGHT,sn),v.pixelStorei(v.UNPACK_SKIP_PIXELS,Pi),v.pixelStorei(v.UNPACK_SKIP_ROWS,Xe),v.pixelStorei(v.UNPACK_SKIP_IMAGES,gs),Ct===0&&tt.generateMipmaps&&v.generateMipmap(Re),A.unbindTexture()},this.copyTextureToTexture3D=function(R,tt,lt=null,ht=null,nt=0){return R.isTexture!==!0&&(hi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),lt=arguments[0]||null,ht=arguments[1]||null,R=arguments[2],tt=arguments[3],nt=arguments[4]||0),hi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,tt,lt,ht,nt)},this.initRenderTarget=function(R){K.get(R).__webglFramebuffer===void 0&&T.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?T.setTextureCube(R,0):R.isData3DTexture?T.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?T.setTexture2DArray(R,0):T.setTexture2D(R,0),A.unbindTexture()},this.resetState=function(){_=0,C=0,L=null,A.reset(),qt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return In}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}}const mi={originLat:40.7756993,originLon:29.7462822,osmUrl:"/data/haci-osman.osm",boundaryUrl:"/data/boundary.json"},Vt={ground:-.08,landuseBase:0,landuseAccent:.04,water:.06,roadFootway:.11,roadService:.13,roadLocal:.15,roadMajor:.17,roadMarkingOffset:.014,crosswalkOffset:.018,sidewalk:.28,curbBottom:.08,buildingBase:.12,boundaryLine:.34},Nr={motorway:{width:14,layer:Vt.roadMajor,sidewalk:!1,lanes:4,drivable:!0,curb:!1,color:"#2b2d34",priority:10},motorway_link:{width:7.5,layer:Vt.roadMajor,sidewalk:!1,lanes:2,drivable:!0,curb:!1,color:"#2d2f36",priority:9},trunk:{width:13,layer:Vt.roadMajor,sidewalk:!0,lanes:4,drivable:!0,curb:!0,color:"#2d2f36",priority:9},trunk_link:{width:7,layer:Vt.roadMajor,sidewalk:!1,lanes:2,drivable:!0,curb:!1,color:"#2f3138",priority:8},primary:{width:12,layer:Vt.roadMajor,sidewalk:!0,lanes:3,drivable:!0,curb:!0,color:"#30323a",priority:8},primary_link:{width:6.5,layer:Vt.roadMajor,sidewalk:!0,lanes:2,drivable:!0,curb:!0,color:"#32343c",priority:7},secondary:{width:10.5,layer:Vt.roadMajor,sidewalk:!0,lanes:2,drivable:!0,curb:!0,color:"#32353d",priority:7},secondary_link:{width:6,layer:Vt.roadMajor,sidewalk:!0,lanes:1,drivable:!0,curb:!0,color:"#34363e",priority:6},tertiary:{width:9,layer:Vt.roadLocal,sidewalk:!0,lanes:2,drivable:!0,curb:!0,color:"#353740",priority:6},tertiary_link:{width:5.5,layer:Vt.roadLocal,sidewalk:!0,lanes:1,drivable:!0,curb:!0,color:"#363942",priority:5},residential:{width:7.4,layer:Vt.roadLocal,sidewalk:!0,lanes:2,drivable:!0,curb:!0,color:"#3a3d46",priority:4},unclassified:{width:7,layer:Vt.roadLocal,sidewalk:!0,lanes:2,drivable:!0,curb:!0,color:"#3a3d46",priority:4},living_street:{width:6.2,layer:Vt.roadService,sidewalk:!0,lanes:1,drivable:!0,curb:!0,color:"#454348",priority:3},service:{width:4.8,layer:Vt.roadService,sidewalk:!1,lanes:1,drivable:!0,curb:!1,color:"#42444d",priority:2},track:{width:4,layer:Vt.roadService,sidewalk:!1,lanes:1,drivable:!0,curb:!1,color:"#5b5247",priority:1},pedestrian:{width:5.2,layer:Vt.roadFootway,sidewalk:!1,lanes:0,drivable:!1,curb:!1,color:"#9c9286",priority:2},footway:{width:2.2,layer:Vt.roadFootway,sidewalk:!1,lanes:0,drivable:!1,curb:!1,color:"#a89f93",priority:1},path:{width:1.8,layer:Vt.roadFootway,sidewalk:!1,lanes:0,drivable:!1,curb:!1,color:"#9a8c7a",priority:1},cycleway:{width:2.4,layer:Vt.roadFootway,sidewalk:!1,lanes:0,drivable:!1,curb:!1,color:"#4b5a68",priority:1},steps:{width:2.2,layer:Vt.roadFootway,sidewalk:!1,lanes:0,drivable:!1,curb:!1,color:"#aba297",priority:1}},zr={sun:16765582,hemiSky:9403560,hemiGround:5059622,lampGlow:16762477},Wg=Math.PI/180;class Uh{constructor(t=mi.originLat,e=mi.originLon){this.originLat=t,this.originLon=e;const n=t*Wg;this.metersPerDegLat=111132.92-559.82*Math.cos(2*n)+1.175*Math.cos(4*n)-.0023*Math.cos(6*n),this.metersPerDegLon=111412.84*Math.cos(n)-93.5*Math.cos(3*n)+.118*Math.cos(5*n)}latLonToLocal(t,e){const n=(e-this.originLon)*this.metersPerDegLon,s=-(t-this.originLat)*this.metersPerDegLat;return{x:n,z:s}}localToLatLon(t,e){const n=this.originLon+t/this.metersPerDegLon;return{lat:this.originLat-e/this.metersPerDegLat,lon:n}}}function Ei(i){let t=0;const e=i.length;for(let n=0;n<e;n++){const s=i[n],r=i[(n+1)%e];t+=s.x*r.z-r.x*s.z}return Math.abs(t)*.5}function ya(i){let t=0;const e=i.length;for(let n=0;n<e;n++){const s=i[n],r=i[(n+1)%e];t+=s.x*r.z-r.x*s.z}return t*.5}function xi(i){let t=0,e=0;const n=i.length;if(n===0)return{x:0,z:0};for(let s=0;s<n;s++)t+=i[s].x,e+=i[s].z;return{x:t/n,z:e/n}}function Hn(i,t,e){let n=!1;for(let s=0,r=e.length-1;s<e.length;r=s++){const o=e[s].x,a=e[s].z,l=e[r].x,c=e[r].z;a>t!=c>t&&i<(l-o)*(t-a)/(c-a+1e-12)+o&&(n=!n)}return n}function Ne(i){let t=2166136261;const e=String(i);for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0}function We(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}const oc=1e-8,Xg=.5,qg=8.5,ac={river:10,canal:6,stream:3.2,ditch:1.8,drain:2},Yg=new Set(["school","parking","marketplace","hospital","university","college","kindergarten","place_of_worship","community_centre","townhall","courthouse","police","theatre","fuel"]),Nh=new Set(["water","tree","tree_row","coastline","bay","peninsula","cliff","peak","ridge"]);function bo(i){const t=i.getElementsByTagName("tag");if(t.length===0)return null;const e={};for(let n=0;n<t.length;n++){const s=t[n].getAttribute("k"),r=t[n].getAttribute("v");s!==null&&r!==null&&(e[s]=r)}return e}function lc(i,t=1,e=40){if(!i)return null;const n=String(i).trim().toLowerCase().replace(",",".").replace(/\s*m$/,""),s=parseFloat(n);return!Number.isFinite(s)||s<=0?null:Math.min(e,Math.max(t,s))}function Zg(i){if(!i)return null;const t=parseInt(String(i).trim(),10);return!Number.isFinite(t)||t<1||t>8?null:t}function zh(i,t=!1){const e=[];for(let n=0;n<i.length;n++){const s=i[n];if(e.length===0)e.push(s);else{const r=e[e.length-1],o=s.x-r.x,a=s.z-r.z;o*o+a*a>oc&&e.push(s)}}if(t&&e.length>1){const n=e[0],s=e[e.length-1],r=n.x-s.x,o=n.z-s.z;r*r+o*o<=oc&&e.pop()}return e}function Pn(i,t,e=!1){const n=[];for(let s=0;s<i.length;s++){const r=t.get(i[s]);r&&n.push({x:r.x,z:r.z})}return zh(n,e)}function Ji(i){return!i||i.length<3?!1:Ei(i)>=Xg}function cc(i,t,e){const n=[],s=[];for(let l=0;l<i.length;l++){const c=t.get(i[l]);if(!c||c.nodeIds.length<2)continue;const h=c.nodeIds;if(h.length>=4&&h[0]===h[h.length-1]){const u=Pn(h,e,!0);Ji(u)&&n.push(u)}else s.push(h.slice())}if(s.length===0)return n;const r=new Uint8Array(s.length),o=new Map,a=(l,c,h)=>{let u=o.get(l);u||(u=[],o.set(l,u)),u.push({chainIdx:c,isStart:h})};for(let l=0;l<s.length;l++){const c=s[l];a(c[0],l,!0),a(c[c.length-1],l,!1)}for(let l=0;l<s.length;l++){if(r[l])continue;r[l]=1;const c=s[l].slice();let h=!0;for(;h&&c[0]!==c[c.length-1];){h=!1;const u=c[c.length-1],f=o.get(u);if(f)for(let d=0;d<f.length;d++){const{chainIdx:m,isStart:x}=f[d];if(r[m])continue;r[m]=1;const g=s[m];if(x)for(let p=1;p<g.length;p++)c.push(g[p]);else for(let p=g.length-2;p>=0;p--)c.push(g[p]);h=!0;break}if(!h){const d=c[0],m=o.get(d);if(m)for(let x=0;x<m.length;x++){const{chainIdx:g,isStart:p}=m[x];if(r[g])continue;r[g]=1;const b=s[g],y=p?b.slice(1).reverse():b.slice(0,b.length-1);c.unshift(...y),h=!0;break}}}if(c.length>=4&&c[0]===c[c.length-1]){const u=Pn(c,e,!0);Ji(u)&&n.push(u)}}return n}function jg(i,t,e){const n=[],s=[];for(let l=0;l<i.members.length;l++){const c=i.members[l];c.type==="way"&&(c.role==="inner"?s.push(c.ref):(c.role==="outer"||c.role==="")&&n.push(c.ref))}const r=cc(n,t,e);if(r.length===0)return{polygons:[],outerRefs:n,innerRefs:s};const o=s.length>0?cc(s,t,e):[],a=r.map(l=>({outer:l,holes:[],area:Ei(l)}));for(let l=0;l<o.length;l++){const c=o[l],h=c[0],u=xi(c);let f=-1,d=1/0;for(let m=0;m<a.length;m++){const x=a[m];x.area<=Ei(c)||(Hn(h.x,h.z,x.outer)||Hn(u.x,u.z,x.outer))&&x.area<d&&(d=x.area,f=m)}f>=0&&a[f].holes.push(c)}return{polygons:a.map(l=>({outer:l.outer,holes:l.holes})),outerRefs:n,innerRefs:s}}function Ma(i){return i?!!(i.building==="mosque"||i.amenity==="place_of_worship"&&(i.religion==="muslim"||!i.religion)||i.name&&/\bcami/i.test(i.name)):!1}function hc(i){if(!i)return null;if(i.highway==="pedestrian"&&i.area==="yes"||i.place==="square")return"plaza";const t=i.amenity;if(t){if(t==="parking")return"parking";if(t==="marketplace")return"plaza";if(t==="school"||t==="university"||t==="college"||t==="kindergarten")return"school";if(t==="hospital")return"hospital";if(t==="fuel")return"parking";if(t==="place_of_worship"||t==="community_centre"||t==="townhall"||t==="courthouse"||t==="police"||t==="theatre")return"plaza"}const e=i.leisure;if(e){if(e==="swimming_pool")return null;if(e==="park")return"park";if(e==="garden")return"garden";if(e==="playground")return"playground";if(e==="pitch")return"pitch";if(e==="track")return"track";if(e==="marina")return"marina";if(e==="sports_centre"||e==="sports_hall"||e==="fitness_centre")return"sports_centre";if(e==="dog_park"||e==="common"||e==="nature_reserve")return"park"}const n=i.landuse;if(n)return n==="reservoir"||n==="basin"?null:n==="forest"?"forest":n==="grass"||n==="village_green"||n==="recreation_ground"?"grass":n==="meadow"||n==="allotments"?"meadow":n==="orchard"||n==="vineyard"?"orchard":n==="farmland"||n==="farmyard"?"farmland":n==="cemetery"?"cemetery":n==="residential"?"residential":n==="commercial"?"commercial":n==="industrial"?"industrial":n==="retail"?"retail":n==="construction"?"construction":n==="brownfield"||n==="quarry"?"brownfield":n==="garages"?"garages":n;const s=i.natural;return s&&!Nh.has(s)?s==="wood"?"wood":s==="scrub"?"scrub":s==="heath"?"heath":s==="grassland"?"grass":s==="sand"||s==="beach"?"sand":s==="bare_rock"?"bare_rock":s==="wetland"?"meadow":s:null}function uc(i){return!i||i.building&&i.building!=="no"||i.place==="sea"||i.place==="ocean"||i.natural==="bay"||i.natural==="peninsula"||i.natural==="coastline"?!1:!!(i.highway==="pedestrian"&&i.area==="yes"||i.place==="square"||i.landuse&&i.landuse!=="reservoir"&&i.landuse!=="basin"||i.leisure&&i.leisure!=="swimming_pool"||i.natural&&!Nh.has(i.natural)||i.amenity&&Yg.has(i.amenity))}function fc(i){return i?!!(i.natural==="water"||i.water||i.landuse==="reservoir"||i.landuse==="basin"||i.leisure==="swimming_pool"&&i.location!=="roof"):!1}function bs(i){return i?Ma(i)?"mosque":i.amenity==="school"||i.amenity==="university"||i.amenity==="college"||i.amenity==="kindergarten"?"school":i.leisure==="park"||i.leisure==="garden"||i.leisure==="playground"?"park":i.leisure==="sports_centre"||i.leisure==="sports_hall"?"sports":i.amenity==="hospital"||i.amenity==="clinic"||i.amenity==="pharmacy"?"health":i.amenity?i.amenity:i.shop?"shop":i.tourism?"tourism":i.historic?"historic":null:null}function Kg(i,t,e){let n=0,s=0;for(let r=0;r<t.length-1;r++){const o=t[r],a=t[r+1],l=a.x-o.x,c=a.z-o.z,h=Math.hypot(l,c);if(h<.1)continue;let u=s;for(;u<=h;){const f=u/h;e.push({id:`row_${i}_${n++}`,x:o.x+l*f,z:o.z+c*f,tags:{natural:"tree_row"},fromRow:!0}),u+=qg}s=u-h}n===0&&t.length>0&&e.push({id:`row_${i}_0`,x:t[0].x,z:t[0].z,tags:{natural:"tree_row"},fromRow:!0})}function $g(i,t){const n=new DOMParser().parseFromString(i,"text/xml"),s=n.getElementsByTagName("parsererror")[0];if(s)throw new Error(`OSM XML parse error: ${s.textContent||"invalid XML"}`);let r=null;const o=n.getElementsByTagName("bounds")[0];if(o){const F=parseFloat(o.getAttribute("minlat")),N=parseFloat(o.getAttribute("minlon")),I=parseFloat(o.getAttribute("maxlat")),J=parseFloat(o.getAttribute("maxlon"));if(Number.isFinite(F)&&Number.isFinite(N)&&Number.isFinite(I)&&Number.isFinite(J)){const k=t.latLonToLocal(F,N),$=t.latLonToLocal(I,J);r={minLat:F,minLon:N,maxLat:I,maxLon:J,minX:Math.min(k.x,$.x),maxX:Math.max(k.x,$.x),minZ:Math.min(k.z,$.z),maxZ:Math.max(k.z,$.z)}}}const a=new Map,l=[],c=[],h=[],u=[],f=new Set,d=n.getElementsByTagName("node");for(let F=0;F<d.length;F++){const N=d[F],I=N.getAttribute("id"),J=parseFloat(N.getAttribute("lat")),k=parseFloat(N.getAttribute("lon"));if(!I||!Number.isFinite(J)||!Number.isFinite(k))continue;const{x:$,z:et}=t.latLonToLocal(J,k),st=bo(N);if(a.set(I,{id:I,lat:J,lon:k,x:$,z:et,tags:st}),!!st&&(st.natural==="tree"&&l.push({id:I,x:$,z:et,tags:st,fromRow:!1}),st.highway==="street_lamp"&&c.push({id:I,x:$,z:et,tags:st}),st.amenity==="bench"&&h.push({id:I,x:$,z:et,tags:st}),st.name)){const xt=bs(st);if(xt){const rt=`node/${I}`;f.add(rt),u.push({id:rt,x:$,z:et,name:st.name,category:xt,type:st.amenity||st.shop||st.leisure||st.tourism||st.historic||xt,tags:st})}}}const m=new Map,x=n.getElementsByTagName("way");for(let F=0;F<x.length;F++){const N=x[F],I=N.getAttribute("id");if(!I)continue;const J=N.getElementsByTagName("nd"),k=new Array(J.length);for(let st=0;st<J.length;st++)k[st]=J[st].getAttribute("ref");const $=bo(N),et=k.length>=4&&k[0]===k[k.length-1];m.set(I,{id:I,nodeIds:k,tags:$,isClosed:et})}const g=[],p=n.getElementsByTagName("relation");for(let F=0;F<p.length;F++){const N=p[F],I=N.getAttribute("id");if(!I)continue;const J=bo(N),k=N.getElementsByTagName("member"),$=new Array(k.length);for(let et=0;et<k.length;et++){const st=k[et];$[et]={type:st.getAttribute("type")||"",ref:st.getAttribute("ref")||"",role:st.getAttribute("role")||""}}g.push({id:I,members:$,tags:J})}const b=[],y=[],M=[],P=[],_=new Set,C=new Set,L=new Set;let E=0;for(let F=0;F<g.length;F++){const N=g[F],I=N.tags;if(!I||I.type!=="multipolygon"||I.place==="sea"||I.place==="ocean"||I.natural==="bay"||I.natural==="peninsula"||I.natural==="coastline")continue;const J=I.building&&I.building!=="no"||!!I["building:part"],k=fc(I),$=uc(I);if(!J&&!k&&!$)continue;const{polygons:et,outerRefs:st}=jg(N,m,a);if(et.length!==0){if(E++,J){const xt=Ma(I);for(let rt=0;rt<st.length;rt++)_.add(st[rt]);for(let rt=0;rt<et.length;rt++){const j=et[rt];b.push({id:et.length>1?`rel_${N.id}_${rt}`:`rel_${N.id}`,outer:j.outer,holes:j.holes,tags:I,isMosque:xt,isRelation:!0})}if(I.name){const rt=bs(I),j=`rel/${N.id}`;if(rt&&!f.has(j)){const q=xi(et[0].outer);f.add(j),u.push({id:j,x:q.x,z:q.z,name:I.name,category:rt,type:I.building||I.amenity||rt,tags:I})}}}else if(k){const xt=I.leisure==="swimming_pool";for(let rt=0;rt<st.length;rt++)L.add(st[rt]);for(let rt=0;rt<et.length;rt++){const j=et[rt];P.push({id:et.length>1?`rel_${N.id}_${rt}`:`rel_${N.id}`,outer:j.outer,holes:j.holes,isLine:!1,isPool:xt,kind:xt?"swimming_pool":I.water||I.landuse||"water",name:I.name||"",tags:I})}}else if($){const xt=hc(I);if(xt){for(let rt=0;rt<st.length;rt++)C.add(st[rt]);for(let rt=0;rt<et.length;rt++){const j=et[rt];M.push({id:et.length>1?`rel_${N.id}_${rt}`:`rel_${N.id}`,outer:j.outer,holes:j.holes,kind:xt,name:I.name||"",tags:I,isRelation:!0})}if(I.name){const rt=bs(I),j=`rel/${N.id}`;if(rt&&!f.has(j)){const q=xi(et[0].outer);f.add(j),u.push({id:j,x:q.x,z:q.z,name:I.name,category:rt,type:xt,tags:I})}}}}}}let w=0;for(const F of m.values()){const N=F.tags;if(!N)continue;if(N.natural==="tree_row"){const k=Pn(F.nodeIds,a,!1);k.length>=2&&(w++,Kg(F.id,k,l))}const I=N.building&&N.building!=="no",J=!!N["building:part"];if((I||J)&&F.isClosed&&!_.has(F.id)){const k=Pn(F.nodeIds,a,!0);if(Ji(k)){const $=Ma(N);if(b.push({id:`way_${F.id}`,outer:k,holes:[],tags:N,isMosque:$,isRelation:!1}),N.name){const et=bs(N),st=`way/${F.id}`;if(et&&!f.has(st)){const xt=xi(k);f.add(st),u.push({id:st,x:xt.x,z:xt.z,name:N.name,category:et,type:N.building||N.amenity||et,tags:N})}}}}if(N.highway&&Object.prototype.hasOwnProperty.call(Nr,N.highway))if(N.area==="yes"&&F.isClosed){if(!C.has(F.id)){const k=Pn(F.nodeIds,a,!0);Ji(k)&&M.push({id:`way_${F.id}`,outer:k,holes:[],kind:"plaza",name:N.name||"",tags:N,isRelation:!1})}}else{const k=Nr[N.highway],$=Pn(F.nodeIds,a,!1);if($.length>=2){const et=lc(N.width,2,24),st=Zg(N.lanes);let xt=k.width;et!==null?xt=et:st!==null&&(xt=Math.min(24,Math.max(2,st*3.4)));const rt=st!==null?st:k.lanes,j=N.oneway==="-1",q=N.oneway==="yes"||N.oneway==="1"||N.oneway==="true"||j;j&&$.reverse(),y.push({id:`way_${F.id}`,points:$,type:N.highway,name:N.name||"",width:xt,layer:k.layer,lanes:rt,drivable:k.drivable,curb:k.curb,sidewalk:k.sidewalk,oneway:q,surface:N.surface||"",priority:k.priority,color:k.color,tags:N})}}if(fc(N)&&F.isClosed&&!L.has(F.id)){const k=Pn(F.nodeIds,a,!0);if(Ji(k)){const $=N.leisure==="swimming_pool";P.push({id:`way_${F.id}`,outer:k,holes:[],isLine:!1,isPool:$,kind:$?"swimming_pool":N.water||N.landuse||"water",name:N.name||"",tags:N})}}if(N.waterway&&Object.prototype.hasOwnProperty.call(ac,N.waterway)){const k=Pn(F.nodeIds,a,!1);if(k.length>=2){const $=lc(N.width,1,40);P.push({id:`way_${F.id}`,points:k,width:$!==null?$:ac[N.waterway],isLine:!0,isPool:!1,kind:N.waterway,name:N.name||"",tags:N})}}if(uc(N)&&F.isClosed&&!C.has(F.id)){if(N.highway==="pedestrian"&&N.area==="yes")continue;const k=hc(N);if(!k)continue;const $=Pn(F.nodeIds,a,!0);if(Ji($)&&(M.push({id:`way_${F.id}`,outer:$,holes:[],kind:k,name:N.name||"",tags:N,isRelation:!1}),N.name)){const et=bs(N),st=`way/${F.id}`;if(et&&!f.has(st)){const xt=xi($);f.add(st),u.push({id:st,x:xt.x,z:xt.z,name:N.name,category:et,type:k,tags:N})}}}}let D=0;for(let F=0;F<b.length;F++)b[F].isMosque&&D++;let W=0;for(let F=0;F<y.length;F++)y[F].drivable&&W++;const G={nodes:a.size,ways:m.size,relations:g.length,multipolygons:E,buildings:b.length,mosques:D,roads:y.length,drivableRoads:W,areas:M.length,waters:P.length,trees:l.length,treeRows:w,lamps:c.length,benches:h.length,amenities:u.length};return{bounds:r,buildings:b,roads:y,areas:M,waters:P,trees:l,lamps:c,benches:h,amenities:u,boundaryRings:[],stats:G}}async function Jg(i,t){const e=await fetch(i);if(!e.ok)throw new Error(`Failed to fetch boundary (${e.status}): ${i}`);const n=await e.json(),s=[];if(Array.isArray(n.outerRings))for(let a=0;a<n.outerRings.length;a++){const l=n.outerRings[a];if(!Array.isArray(l))continue;const c=[];for(let u=0;u<l.length;u++){const f=l[u];let d,m;if(Array.isArray(f))d=Number(f[0]),m=Number(f[1]);else if(f&&typeof f=="object")d=Number(f.lat),m=Number(f.lon);else continue;!Number.isFinite(d)||!Number.isFinite(m)||c.push(t.latLonToLocal(d,m))}const h=zh(c,!0);h.length>=3&&s.push(h)}let r={x:0,z:0,lat:t.originLat,lon:t.originLon};if(n.center&&Number.isFinite(Number(n.center.lat))&&Number.isFinite(Number(n.center.lon))){const a=Number(n.center.lat),l=Number(n.center.lon),c=t.latLonToLocal(a,l);r={x:c.x,z:c.z,lat:a,lon:l}}let o=null;if(n.bbox){const a=Number(n.bbox.south),l=Number(n.bbox.north),c=Number(n.bbox.west),h=Number(n.bbox.east);if([a,l,c,h].every(Number.isFinite)){const u=t.latLonToLocal(a,c),f=t.latLonToLocal(l,h);o={south:a,north:l,west:c,east:h,minX:Math.min(u.x,f.x),maxX:Math.max(u.x,f.x),minZ:Math.min(u.z,f.z),maxZ:Math.max(u.z,f.z)}}}return{outerRings:s,center:r,name:n.name||"",bbox:o}}function vi(i){const t=i.replace("#",""),e=parseInt(t,16);return{r:e>>16&255,g:e>>8&255,b:e&255}}function At(i,t,e,n=1){const s=Math.max(0,Math.min(255,Math.round(i))),r=Math.max(0,Math.min(255,Math.round(t))),o=Math.max(0,Math.min(255,Math.round(e)));return n>=1?`rgb(${s},${r},${o})`:`rgba(${s},${r},${o},${n})`}function tn(i){return Math.max(0,Math.min(255,Math.round(i)))}function he(i,t){const e=document.createElement("canvas");e.width=i,e.height=t;const n=e.getContext("2d");return{canvas:e,ctx:n}}function ue(i,{srgb:t=!0,anisotropy:e=8}={}){const n=new Ri(i);return n.wrapS=yi,n.wrapT=yi,n.anisotropy=e,n.colorSpace=t?Se:Ln,n.needsUpdate=!0,n}function Hs(i,t,e,n,s,r=10,o=!0){i.fillStyle=At(n.r,n.g,n.b),i.fillRect(0,0,t,e);const a=48;for(let h=0;h<a;h++){const u=s()*t,f=s()*e,d=28+s()*88,m=(s()-.5)*r*1.4,x=i.createRadialGradient(u,f,2,u,f,d);x.addColorStop(0,At(n.r+m,n.g+m,n.b+m,.24)),x.addColorStop(1,At(n.r+m,n.g+m,n.b+m,0)),i.fillStyle=x,i.fillRect(u-d,f-d,d*2,d*2)}const l=i.getImageData(0,0,t,e),c=l.data;for(let h=0;h<c.length;h+=4){const u=(s()-.5)*r*1.25;c[h]=tn(c[h]+u),c[h+1]=tn(c[h+1]+u*.96),c[h+2]=tn(c[h+2]+u*.9)}if(i.putImageData(l,0,0),o)for(let h=0;h<36;h++){const u=s()*t,f=s()*e*.5,d=60+s()*e*.6,m=2+s()*7,x=s()>.25?-18:10,g=i.createLinearGradient(0,f,0,f+d);g.addColorStop(0,At(n.r+x,n.g+x,n.b+x,.1)),g.addColorStop(1,At(n.r+x,n.g+x,n.b+x,0)),i.fillStyle=g,i.fillRect(u,f,m,d)}}function Qg(i,t){const s=i.bays||3,r=12,o=12.8,a=512/4,l=512/s,c=We(Ne(`facade_${i.name}`)),h=vi(i.baseColor),u=vi(i.trimColor),f=vi(i.frameColor),d=he(512,512),m=he(512,512),x=he(512,512);Hs(d.ctx,512,512,h,c,11,!0),m.ctx.fillStyle=At(218,218,218),m.ctx.fillRect(0,0,512,512);for(let C=0;C<1600;C++){const L=c()*512,E=c()*512,w=204+c()*34;m.ctx.fillStyle=At(w,w,w,.55),m.ctx.fillRect(L,E,2+c()*5,2+c()*5)}x.ctx.fillStyle="#000000",x.ctx.fillRect(0,0,512,512);const g=9;d.ctx.fillStyle=At(h.r-10,h.g-10,h.b-10,.35),d.ctx.fillRect(0,0,g,512),d.ctx.fillRect(512-g,0,g,512),d.ctx.fillStyle=At(h.r+14,h.g+12,h.b+10,.32),d.ctx.fillRect(g,0,2,512),d.ctx.fillRect(512-g-2,0,2,512);const p=[[255,206,134],[255,224,174],[255,190,110],[252,234,198]];for(let C=0;C<4;C++){const L=C*a,E=(c()-.5)*6;d.ctx.fillStyle=At(h.r+E,h.g+E,h.b+E,.16),d.ctx.fillRect(0,L,512,a);const w=8;d.ctx.fillStyle=At(u.r+10,u.g+8,u.b+6),d.ctx.fillRect(0,L,512,w-2),d.ctx.fillStyle=At(u.r-36,u.g-36,u.b-34,.72),d.ctx.fillRect(0,L+w-2,512,3),d.ctx.fillStyle="rgba(28, 18, 14, 0.14)",d.ctx.fillRect(0,L+w+1,512,6),m.ctx.fillStyle=At(194,194,194),m.ctx.fillRect(0,L,512,w),i.spandrel&&(d.ctx.fillStyle=At(u.r-8,u.g-10,u.b-10,.48),d.ctx.fillRect(0,L+a-22,512,18));for(let D=0;D<s;D++){const W=D*l,G=s===4?l*.52:l*.5,F=a*.58,N=W+(l-G)*.5,I=L+a*.21,J=d.ctx.createLinearGradient(0,I+F+6,0,I+F+34);J.addColorStop(0,"rgba(35, 25, 20, 0.2)"),J.addColorStop(1,"rgba(35, 25, 20, 0)"),d.ctx.fillStyle=J,d.ctx.fillRect(N-2,I+F+6,G+4,28),i.windowSurround&&(d.ctx.fillStyle=At(u.r+12,u.g+10,u.b+8,.85),d.ctx.fillRect(N-6,I-6,G+12,F+10)),d.ctx.fillStyle=At(36,32,34,.82),d.ctx.fillRect(N-2,I-2,G+4,F+4),d.ctx.fillStyle="rgba(10, 8, 12, 0.45)",d.ctx.fillRect(N,I,G,6);const k=5;d.ctx.fillStyle=At(f.r,f.g,f.b),d.ctx.fillRect(N,I,G,F),m.ctx.fillStyle=At(135,135,135),m.ctx.fillRect(N,I,G,F);const $=N+k,et=I+k,st=G-k*2,xt=F-k*2,rt=c(),j=rt<.36,q=j&&rt>=.22,ct=p[Math.floor(c()*p.length)],it=d.ctx.createLinearGradient($,et,$,et+xt);if(j){const U=q?.62:.92;it.addColorStop(0,At(ct[0]*.55*U,ct[1]*.48*U,ct[2]*.38*U)),it.addColorStop(.55,At(ct[0]*.85*U,ct[1]*.72*U,ct[2]*.52*U)),it.addColorStop(1,At(ct[0]*U,ct[1]*.86*U,ct[2]*.62*U))}else{const U=.8+c()*.35;it.addColorStop(0,At(34*U,44*U,68*U)),it.addColorStop(.55,At(66*U,64*U,82*U)),it.addColorStop(1,At(152*U,108*U,84*U))}d.ctx.fillStyle=it,d.ctx.fillRect($,et,st,xt);const wt=Math.round(38+c()*18);m.ctx.fillStyle=At(wt,wt,wt),m.ctx.fillRect($,et,st,xt);const Mt=c()<.35;if(Mt){const U=c()<.5?"both":"left",v=U==="both"?st*.28:st*.42,ot=j?.38:.22,V=j?[252,232,198]:[206,200,194];for(let B=0;B<v;B+=4){const A=(B%8===0?1:.65)*ot;d.ctx.fillStyle=At(V[0],V[1],V[2],A),d.ctx.fillRect($+B,et,3,xt),U==="both"&&d.ctx.fillRect($+st-B-3,et,3,xt)}}j||(d.ctx.save(),d.ctx.beginPath(),d.ctx.rect($,et,st,xt),d.ctx.clip(),d.ctx.fillStyle="rgba(255, 204, 152, 0.14)",d.ctx.beginPath(),d.ctx.moveTo($+st*.12,et),d.ctx.lineTo($+st*.44,et),d.ctx.lineTo($-st*.1,et+xt),d.ctx.lineTo($-st*.35,et+xt),d.ctx.closePath(),d.ctx.fill(),d.ctx.restore());let _t=0;const Rt=c()<.26;if(Rt&&(_t=.2+c()*.55),j){const U=q?.5:.85+c()*.15,v=et+xt*_t,ot=xt*(1-_t),V=x.ctx.createLinearGradient($,v,$,v+ot);V.addColorStop(0,At(ct[0]*.72*U,ct[1]*.62*U,ct[2]*.42*U)),V.addColorStop(1,At(ct[0]*U,ct[1]*.86*U,ct[2]*.58*U)),x.ctx.fillStyle=V,x.ctx.fillRect($,v,st,ot),Mt&&(x.ctx.fillStyle="rgba(0,0,0,0.28)",x.ctx.fillRect($,v,st*.24,ot),x.ctx.fillRect($+st*.76,v,st*.24,ot))}if(Rt){const U=xt*_t,v=i.panjurColor?vi(i.panjurColor):{r:194,g:186,b:172};d.ctx.fillStyle=At(v.r,v.g,v.b),d.ctx.fillRect($,et,st,U);for(let ot=et+3;ot<et+U;ot+=4)d.ctx.fillStyle="rgba(30, 26, 22, 0.28)",d.ctx.fillRect($,ot,st,1.5);d.ctx.fillStyle=At(v.r-36,v.g-34,v.b-30),d.ctx.fillRect($,et+U-3,st,3),m.ctx.fillStyle=At(178,178,178),m.ctx.fillRect($,et,st,U)}const dt=Math.round($+st*.5-2);if(d.ctx.fillStyle=At(f.r,f.g,f.b),d.ctx.fillRect(dt,et,4,xt),m.ctx.fillStyle=At(140,140,140),m.ctx.fillRect(dt,et,4,xt),x.ctx.fillStyle="#000000",x.ctx.fillRect(dt,et,4,xt),c()<.72){const U=Math.round(et+xt*.34);d.ctx.fillStyle=At(f.r,f.g,f.b),d.ctx.fillRect($,U,st,3),m.ctx.fillStyle=At(140,140,140),m.ctx.fillRect($,U,st,3),x.ctx.fillStyle="#000000",x.ctx.fillRect($,U,st,3)}if(d.ctx.fillStyle=At(u.r+18,u.g+16,u.b+14),d.ctx.fillRect(N-5,I+F+1,G+10,6),d.ctx.fillStyle="rgba(20, 14, 12, 0.32)",d.ctx.fillRect(N-5,I+F+7,G+10,3),m.ctx.fillStyle=At(198,198,198),m.ctx.fillRect(N-5,I+F+1,G+10,6),c()<.24){const U=I+F-18;d.ctx.fillStyle="rgba(42, 44, 50, 0.85)",d.ctx.fillRect(N+2,U,G-4,2),d.ctx.fillRect(N+2,U+12,G-4,2);for(let v=N+8;v<N+G-6;v+=9)d.ctx.fillRect(v,U,1.5,16);x.ctx.fillStyle="rgba(0,0,0,0.65)",x.ctx.fillRect(N+2,U,G-4,2)}}}const b=ue(d.canvas,{srgb:!0,anisotropy:t}),y=ue(m.canvas,{srgb:!1,anisotropy:t}),M=ue(x.canvas,{srgb:!0,anisotropy:t}),P=new kt({name:`facade_${i.name}`,map:b,roughnessMap:y,emissive:new Gt(16764808),emissiveMap:M,emissiveIntensity:1.15,roughness:1,metalness:.04}),_=t_(i,h,u,t);return{name:i.name,baseColor:i.baseColor,material:P,groundMaterial:_.material,tileWidth:r,tileHeight:o,hasStorefront:i.hasStorefront,textures:[b,y,M,..._.textures],materials:[P,_.material]}}function t_(i,t,e,n){const o=We(Ne(`ground_${i.name}`)),a=he(512,256),l=he(512,256);Hs(a.ctx,512,256,t,o,12,!0),l.ctx.fillStyle=At(222,222,222),l.ctx.fillRect(0,0,512,256);const c=74,h=256-c,u={r:t.r*.68,g:t.g*.66,b:t.b*.64};a.ctx.fillStyle=At(u.r,u.g,u.b),a.ctx.fillRect(0,h,512,c),a.ctx.strokeStyle="rgba(28, 22, 18, 0.25)",a.ctx.lineWidth=1.5;for(let M=h;M<=256;M+=24)a.ctx.beginPath(),a.ctx.moveTo(0,M),a.ctx.lineTo(512,M),a.ctx.stroke();for(let M=0;M<4;M++){const P=M%2*32;for(let _=P;_<512;_+=64)a.ctx.beginPath(),a.ctx.moveTo(_,h+M*24),a.ctx.lineTo(_,h+(M+1)*24),a.ctx.stroke()}const f=a.ctx.createLinearGradient(0,220,0,256);f.addColorStop(0,"rgba(30, 22, 16, 0)"),f.addColorStop(1,"rgba(28, 20, 14, 0.34)"),a.ctx.fillStyle=f,a.ctx.fillRect(0,220,512,36),a.ctx.fillStyle=At(e.r+6,e.g+5,e.b+4),a.ctx.fillRect(0,0,512,12),a.ctx.fillStyle="rgba(25, 18, 14, 0.24)",a.ctx.fillRect(0,12,512,5);const d=216,m=80,x=148,g=256-x;a.ctx.fillStyle=At(e.r-18,e.g-18,e.b-16),a.ctx.fillRect(d-10,g-10,m+20,x+10),a.ctx.fillStyle=At(52,42,38),a.ctx.fillRect(d,g,m,x),a.ctx.fillStyle=At(92,108,128,.65),a.ctx.fillRect(d+10,g+14,m-20,74),l.ctx.fillStyle=At(72,72,72),l.ctx.fillRect(d+10,g+14,m-20,74);for(const M of[68,384])a.ctx.fillStyle=At(44,42,44),a.ctx.fillRect(M,56,62,54),a.ctx.fillStyle=At(54,62,78),a.ctx.fillRect(M+5,61,52,44),l.ctx.fillStyle=At(56,56,56),l.ctx.fillRect(M+5,61,52,44),a.ctx.fillStyle=At(e.r+10,e.g+8,e.b+6),a.ctx.fillRect(M-4,110,70,6);const p=ue(a.canvas,{srgb:!0,anisotropy:n}),b=ue(l.canvas,{srgb:!1,anisotropy:n});return{material:new kt({name:`facade_ground_${i.name}`,map:p,roughnessMap:b,roughness:1,metalness:.04}),textures:[p,b]}}function e_(i,t){const o=We(Ne(`storefront_${i.name}`)),a=he(512,256),l=he(512,256),c=he(512,256),h=vi(i.wallColor),u=vi(i.awningColor),f=vi(i.signColor);Hs(a.ctx,512,256,h,o,9,!1),l.ctx.fillStyle=At(216,216,216),l.ctx.fillRect(0,0,512,256),c.ctx.fillStyle="#000000",c.ctx.fillRect(0,0,512,256),a.ctx.fillStyle=At(78,74,72),a.ctx.fillRect(0,234,512,22);const d=a.ctx.createLinearGradient(0,228,0,256);d.addColorStop(0,"rgba(0,0,0,0)"),d.addColorStop(1,"rgba(0,0,0,0.28)"),a.ctx.fillStyle=d,a.ctx.fillRect(0,228,512,28),[{x:18,w:226},{x:268,w:226}].forEach((y,M)=>{const P=i.closedBay===M,_=14,C=44;a.ctx.fillStyle=At(f.r,f.g,f.b),a.ctx.fillRect(y.x,_,y.w,C),a.ctx.strokeStyle="rgba(255,245,220,0.35)",a.ctx.lineWidth=2,a.ctx.strokeRect(y.x+2,_+2,y.w-4,C-4),l.ctx.fillStyle=At(120,120,120),l.ctx.fillRect(y.x,_,y.w,C),a.ctx.fillStyle=At(242,232,210,.72),a.ctx.fillRect(y.x+18,_+14,y.w*.42,8),a.ctx.fillStyle=At(242,232,210,.4),a.ctx.fillRect(y.x+18,_+27,y.w*.28,5),a.ctx.fillStyle=At(u.r+45,u.g+40,u.b+30,.85),a.ctx.fillRect(y.x+y.w-38,_+12,20,20),P||(c.ctx.fillStyle=At(f.r*.55+90,f.g*.5+70,f.b*.35+40),c.ctx.fillRect(y.x+16,_+12,y.w*.46,22));const L=88,E=234-L;if(P){a.ctx.fillStyle=At(132,134,138),a.ctx.fillRect(y.x,L,y.w,E);for(let G=L;G<L+E;G+=6)a.ctx.fillStyle=G%12===0?"rgba(30,30,36,0.32)":"rgba(220,224,230,0.22)",a.ctx.fillRect(y.x,G,y.w,2);a.ctx.fillStyle="#383a40",a.ctx.fillRect(y.x+y.w*.5-10,L+E-20,20,10),l.ctx.fillStyle=At(148,148,148),l.ctx.fillRect(y.x,L,y.w,E)}else{const G=a.ctx.createLinearGradient(y.x,L,y.x,L+E);G.addColorStop(0,At(196,152,98)),G.addColorStop(.55,At(236,192,128)),G.addColorStop(1,At(148,108,72)),a.ctx.fillStyle=G,a.ctx.fillRect(y.x,L,y.w,E),a.ctx.fillStyle="rgba(72, 46, 30, 0.38)",a.ctx.fillRect(y.x+12,L+E-42,y.w-24,42);for(let I=y.x+18;I<y.x+y.w-26;I+=44)a.ctx.fillStyle="rgba(84, 58, 38, 0.3)",a.ctx.fillRect(I,L+24,24,E-68);l.ctx.fillStyle=At(42,42,42),l.ctx.fillRect(y.x,L,y.w,E);const F=c.ctx.createLinearGradient(y.x,L,y.x,L+E);F.addColorStop(0,At(225,174,104)),F.addColorStop(.6,At(255,206,134)),F.addColorStop(1,At(178,130,74)),c.ctx.fillStyle=F,c.ctx.fillRect(y.x+4,L+4,y.w-8,E-8),a.ctx.strokeStyle=At(48,46,46),a.ctx.lineWidth=6,a.ctx.strokeRect(y.x+3,L+3,y.w-6,E-6);const N=y.x+Math.round(y.w*.68);a.ctx.fillStyle=At(48,46,46),a.ctx.fillRect(N,L,6,E),c.ctx.fillStyle="#000000",c.ctx.fillRect(N-1,L,8,E)}const w=58,D=34;if(i.striped)for(let F=0;F<y.w+8;F+=16){const N=Math.floor(F/16)%2===1;a.ctx.fillStyle=N?At(236,224,202):At(u.r,u.g,u.b),a.ctx.fillRect(y.x-4+F,w,Math.min(16,y.w+8-F),D)}else a.ctx.fillStyle=At(u.r,u.g,u.b),a.ctx.fillRect(y.x-4,w,y.w+8,D),a.ctx.fillStyle=At(236,224,200,.85),a.ctx.fillRect(y.x-4,w+D-7,y.w+8,3);const W=a.ctx.createLinearGradient(0,w+D,0,w+D+18);W.addColorStop(0,"rgba(18, 12, 10, 0.5)"),W.addColorStop(1,"rgba(18, 12, 10, 0)"),a.ctx.fillStyle=W,a.ctx.fillRect(y.x-2,w+D,y.w+4,18),l.ctx.fillStyle=At(204,204,204),l.ctx.fillRect(y.x-4,w,y.w+8,D),c.ctx.fillStyle="#000000",c.ctx.fillRect(y.x-4,w,y.w+8,D)});const x=ue(a.canvas,{srgb:!0,anisotropy:t}),g=ue(l.canvas,{srgb:!1,anisotropy:t}),p=ue(c.canvas,{srgb:!0,anisotropy:t}),b=new kt({name:`storefront_${i.name}`,map:x,roughnessMap:g,emissive:new Gt(16764808),emissiveMap:p,emissiveIntensity:1.15,roughness:1,metalness:.06});return{name:i.name,awningColor:i.awningColor,material:b,tileWidth:12,tileHeight:3.6,textures:[x,g,p],materials:[b]}}function n_(i){const e=We(Ne("turkish_kiremit_roof")),n=he(512,512),s=he(512,512);n.ctx.fillStyle="#6c301e",n.ctx.fillRect(0,0,512,512),s.ctx.fillStyle=At(218,218,218),s.ctx.fillRect(0,0,512,512);const r=16,o=12,a=512/r,l=512/o;for(let c=0;c<o;c++){const h=c*l;for(let u=0;u<r;u++){const f=u*a,d=e(),m=168+(d-.5)*44,x=78+(d-.5)*28,g=48+(d-.5)*20,p=n.ctx.createLinearGradient(f,h,f+a,h);p.addColorStop(0,At(m-28,x-18,g-14)),p.addColorStop(.32,At(m+18,x+10,g+6)),p.addColorStop(.68,At(m+6,x+2,g)),p.addColorStop(1,At(m-36,x-22,g-16)),n.ctx.fillStyle=p,n.ctx.fillRect(f,h,a,l),n.ctx.fillStyle="rgba(32, 12, 8, 0.42)",n.ctx.fillRect(f,h+l-5,a,5),n.ctx.fillStyle="rgba(255, 198, 150, 0.14)",n.ctx.fillRect(f+2,h+1,a-4,4);const b=tn(192+(e()-.5)*40);s.ctx.fillStyle=At(b,b,b),s.ctx.fillRect(f,h,a,l)}}for(let c=0;c<1100;c++){const h=e()*512,u=e()*512,f=e()<.7?"rgba(56, 30, 18, 0.18)":"rgba(130, 118, 86, 0.14)";n.ctx.fillStyle=f,n.ctx.fillRect(h,u,2+e()*4,2+e()*4)}return{map:ue(n.canvas,{srgb:!0,anisotropy:i}),roughnessMap:ue(s.canvas,{srgb:!1,anisotropy:i})}}function i_(i){const e=We(Ne("roof_flat_concrete")),n=he(256,256),s=he(256,256);Hs(n.ctx,256,256,{r:128,g:124,b:118},e,18,!1),s.ctx.fillStyle=At(230,230,230),s.ctx.fillRect(0,0,256,256),n.ctx.strokeStyle="rgba(62, 58, 54, 0.42)",n.ctx.lineWidth=2;for(let r=0;r<256;r+=64)n.ctx.beginPath(),n.ctx.moveTo(r,0),n.ctx.lineTo(r,256),n.ctx.stroke();for(let r=0;r<256;r+=64)n.ctx.beginPath(),n.ctx.moveTo(0,r),n.ctx.lineTo(256,r),n.ctx.stroke();for(let r=0;r<1600;r++){const o=e()*256,a=e()*256,l=96+e()*68;n.ctx.fillStyle=At(l,l-2,l-5,.36),n.ctx.fillRect(o,a,2,2)}for(let r=0;r<12;r++){const o=e()*256,a=e()*256,l=12+e()*28,c=n.ctx.createRadialGradient(o,a,2,o,a,l);c.addColorStop(0,"rgba(72, 68, 64, 0.25)"),c.addColorStop(1,"rgba(72, 68, 64, 0)"),n.ctx.fillStyle=c,n.ctx.fillRect(o-l,a-l,l*2,l*2),s.ctx.fillStyle="rgba(180,180,180,0.45)",s.ctx.beginPath(),s.ctx.arc(o,a,l*.7,0,Math.PI*2),s.ctx.fill()}return{map:ue(n.canvas,{srgb:!0,anisotropy:i}),roughnessMap:ue(s.canvas,{srgb:!1,anisotropy:i})}}function s_(i){const e=We(Ne("asphalt_grain")),n=he(512,512),s=he(512,512);n.ctx.fillStyle="#2f3137",n.ctx.fillRect(0,0,512,512),s.ctx.fillStyle=At(220,220,220),s.ctx.fillRect(0,0,512,512);const r=n.ctx.getImageData(0,0,512,512),o=s.ctx.getImageData(0,0,512,512);for(let a=0;a<r.data.length;a+=4){const l=(e()-.5)*26,c=e()<.025?28:0;r.data[a]=tn(47+l+c),r.data[a+1]=tn(49+l+c),r.data[a+2]=tn(55+l+c);const h=tn(206+(e()-.5)*38-c*1.4);o.data[a]=h,o.data[a+1]=h,o.data[a+2]=h}n.ctx.putImageData(r,0,0),s.ctx.putImageData(o,0,0);for(let a=0;a<20;a++){const l=e()*512,c=e()*512,h=24+e()*64,u=n.ctx.createRadialGradient(l,c,2,l,c,h);u.addColorStop(0,"rgba(30, 32, 36, 0.22)"),u.addColorStop(1,"rgba(30, 32, 36, 0)"),n.ctx.fillStyle=u,n.ctx.fillRect(l-h,c-h,h*2,h*2)}return{map:ue(n.canvas,{srgb:!0,anisotropy:i}),roughnessMap:ue(s.canvas,{srgb:!1,anisotropy:i})}}function r_(i){const e=We(Ne("sidewalk_pavers")),n=he(256,256),s=he(256,256);n.ctx.fillStyle="#9f968a",n.ctx.fillRect(0,0,256,256),s.ctx.fillStyle=At(216,216,216),s.ctx.fillRect(0,0,256,256);const r=8,o=256/r;for(let a=0;a<r;a++)for(let l=0;l<r;l++){const c=(e()-.5)*20;n.ctx.fillStyle=At(160+c,151+c*.95,139+c*.9),n.ctx.fillRect(l*o+1,a*o+1,o-2,o-2);const h=tn(206+(e()-.5)*28);s.ctx.fillStyle=At(h,h,h),s.ctx.fillRect(l*o+1,a*o+1,o-2,o-2)}n.ctx.strokeStyle="rgba(72, 66, 58, 0.42)",n.ctx.lineWidth=1.5;for(let a=0;a<=r;a++){const l=a*o;n.ctx.beginPath(),n.ctx.moveTo(l,0),n.ctx.lineTo(l,256),n.ctx.stroke(),n.ctx.beginPath(),n.ctx.moveTo(0,l),n.ctx.lineTo(256,l),n.ctx.stroke()}return{map:ue(n.canvas,{srgb:!0,anisotropy:i}),roughnessMap:ue(s.canvas,{srgb:!1,anisotropy:i})}}function o_(i){const e=We(Ne("grass_warm_turkish")),n=he(256,256),s=he(256,256);n.ctx.fillStyle="#5f6f42",n.ctx.fillRect(0,0,256,256),s.ctx.fillStyle=At(232,232,232),s.ctx.fillRect(0,0,256,256);for(let r=0;r<42;r++){const o=e()*256,a=e()*256,l=16+e()*44,h=e()<.35?"rgba(132, 122, 68, 0.24)":"rgba(74, 96, 48, 0.24)",u=n.ctx.createRadialGradient(o,a,2,o,a,l);u.addColorStop(0,h),u.addColorStop(1,"rgba(95,111,66,0)"),n.ctx.fillStyle=u,n.ctx.fillRect(o-l,a-l,l*2,l*2)}for(let r=0;r<3200;r++){const o=e()*256,a=e()*256,l=(e()-.5)*34;n.ctx.fillStyle=At(92+l,110+l*1.1,62+l*.6,.55),n.ctx.fillRect(o,a,2,3)}return{map:ue(n.canvas,{srgb:!0,anisotropy:i}),roughnessMap:ue(s.canvas,{srgb:!1,anisotropy:i})}}function a_(i){const e=We(Ne("plaza_stone_pavers")),n=he(256,256),s=he(256,256);n.ctx.fillStyle="#c4b199",n.ctx.fillRect(0,0,256,256),s.ctx.fillStyle=At(205,205,205),s.ctx.fillRect(0,0,256,256);const r=8,o=4,a=256/r,l=256/o;for(let c=0;c<r;c++){const h=c%2*(l*.5);for(let u=-1;u<=o;u++){const f=(e()-.5)*20;n.ctx.fillStyle=At(196+f,178+f*.9,154+f*.85),n.ctx.fillRect(u*l+h+1.5,c*a+1.5,l-3,a-3)}}return{map:ue(n.canvas,{srgb:!0,anisotropy:i}),roughnessMap:ue(s.canvas,{srgb:!1,anisotropy:i})}}function l_(i){const e=We(Ne("parking_tarmac")),n=he(256,256),s=he(256,256);n.ctx.fillStyle="#3c3e45",n.ctx.fillRect(0,0,256,256),s.ctx.fillStyle=At(220,220,220),s.ctx.fillRect(0,0,256,256);const r=n.ctx.getImageData(0,0,256,256);for(let o=0;o<r.data.length;o+=4){const a=(e()-.5)*18;r.data[o]=tn(60+a),r.data[o+1]=tn(62+a),r.data[o+2]=tn(69+a)}n.ctx.putImageData(r,0,0),n.ctx.strokeStyle="rgba(220, 214, 198, 0.22)",n.ctx.lineWidth=3;for(let o=0;o<=256;o+=64)n.ctx.beginPath(),n.ctx.moveTo(o,0),n.ctx.lineTo(o,256),n.ctx.stroke();n.ctx.strokeStyle="rgba(28, 30, 34, 0.35)",n.ctx.lineWidth=1.5;for(let o=0;o<=256;o+=64)n.ctx.beginPath(),n.ctx.moveTo(0,o),n.ctx.lineTo(256,o),n.ctx.stroke();return{map:ue(n.canvas,{srgb:!0,anisotropy:i}),roughnessMap:ue(s.canvas,{srgb:!1,anisotropy:i})}}function c_(i){const e=We(Ne("mosque_limestone_ashlar")),n=he(512,512),s=he(512,512);Hs(n.ctx,512,512,{r:226,g:214,b:192},e,10,!1),s.ctx.fillStyle=At(208,208,208),s.ctx.fillRect(0,0,512,512);const r=12,o=6,a=512/r,l=512/o;for(let c=0;c<r;c++){const h=c%2*(l*.5);for(let u=-1;u<=o;u++){const f=(e()-.5)*18,d=c%4===0,m=d?210:228,x=d?193:215,g=d?168:192;n.ctx.fillStyle=At(m+f,x+f*.96,g+f*.9,.92),n.ctx.fillRect(u*l+h+1.5,c*a+1.5,l-3,a-3)}n.ctx.strokeStyle="rgba(130, 114, 92, 0.32)",n.ctx.lineWidth=1.5,n.ctx.beginPath(),n.ctx.moveTo(0,c*a),n.ctx.lineTo(512,c*a),n.ctx.stroke()}return{map:ue(n.canvas,{srgb:!0,anisotropy:i}),roughnessMap:ue(s.canvas,{srgb:!1,anisotropy:i})}}function h_(i){const e=We(Ne("mosque_lead_kursun")),n=he(256,256),s=he(256,256);n.ctx.fillStyle="#6c7985",n.ctx.fillRect(0,0,256,256),s.ctx.fillStyle=At(118,118,118),s.ctx.fillRect(0,0,256,256);for(let a=0;a<36;a++){const l=e()*256,c=e()*256,h=16+e()*44,u=(e()-.5)*26,f=n.ctx.createRadialGradient(l,c,2,l,c,h);f.addColorStop(0,At(108+u,121+u,134+u,.25)),f.addColorStop(1,At(108+u,121+u,134+u,0)),n.ctx.fillStyle=f,n.ctx.fillRect(l-h,c-h,h*2,h*2)}const r=16,o=256/r;for(let a=0;a<r;a++){const l=a*o;n.ctx.fillStyle="rgba(42, 48, 56, 0.45)",n.ctx.fillRect(l,0,2,256),n.ctx.fillStyle="rgba(182, 196, 210, 0.28)",n.ctx.fillRect(l+2,0,1.5,256),s.ctx.fillStyle=At(96,96,96),s.ctx.fillRect(l+1,0,3,256)}return{map:ue(n.canvas,{srgb:!0,anisotropy:i}),roughnessMap:ue(s.canvas,{srgb:!1,anisotropy:i})}}function u_(i=8){const t=Math.max(1,Math.min(8,i||8)),e=[],n=[],s=b=>(e.push(b.map,b.roughnessMap),b),o=[{name:"warm-cream-plaster",baseColor:"#e6dac6",trimColor:"#d7c8b0",frameColor:"#eae6de",panjurColor:"#c9bea9",bays:3,windowSurround:!0,spandrel:!1,hasStorefront:!0},{name:"beige-stucco",baseColor:"#d7c5ab",trimColor:"#c7b396",frameColor:"#5c4d42",panjurColor:"#b9a68b",bays:4,windowSurround:!1,spandrel:!0,hasStorefront:!0},{name:"terracotta-salmon",baseColor:"#c98970",trimColor:"#e3cbbd",frameColor:"#f0e7dc",panjurColor:"#d5b9a6",bays:3,windowSurround:!0,spandrel:!1,hasStorefront:!0},{name:"light-warm-gray",baseColor:"#cbc8c2",trimColor:"#b4b0aa",frameColor:"#3f434a",panjurColor:"#a6a4a0",bays:4,windowSurround:!1,spandrel:!0,hasStorefront:!0},{name:"soft-ochre",baseColor:"#d9b880",trimColor:"#e8d7b8",frameColor:"#66503c",panjurColor:"#ccb287",bays:3,windowSurround:!0,spandrel:!1,hasStorefront:!0},{name:"pale-sandstone",baseColor:"#dfd1b7",trimColor:"#cbba9c",frameColor:"#e6e0d6",panjurColor:"#c2b49d",bays:3,windowSurround:!1,spandrel:!0,hasStorefront:!0},{name:"muted-brick-warm",baseColor:"#b97c65",trimColor:"#d8c5b6",frameColor:"#ede6de",panjurColor:"#bf9b86",bays:4,windowSurround:!0,spandrel:!1,hasStorefront:!0},{name:"dusty-ivory-rose",baseColor:"#dec9c2",trimColor:"#e9dfd9",frameColor:"#5c5250",panjurColor:"#c9b4ad",bays:3,windowSurround:!0,spandrel:!0,hasStorefront:!0}].map(b=>{const y=Qg(b,t);return e.push(...y.textures),n.push(...y.materials),{name:y.name,baseColor:y.baseColor,material:y.material,groundMaterial:y.groundMaterial,tileWidth:y.tileWidth,tileHeight:y.tileHeight,hasStorefront:y.hasStorefront}}),l=[{name:"burgundy-tente",wallColor:"#ddd1be",awningColor:"#7c2832",signColor:"#4c1b22",striped:!1,closedBay:-1},{name:"forest-green-tente",wallColor:"#d5cbb9",awningColor:"#24513a",signColor:"#1b3829",striped:!1,closedBay:1},{name:"navy-tente",wallColor:"#d8d4cc",awningColor:"#233857",signColor:"#18263b",striped:!0,closedBay:-1},{name:"ochre-striped-tente",wallColor:"#e2d4be",awningColor:"#b8732a",signColor:"#5a3920",striped:!0,closedBay:0}].map(b=>{const y=e_(b,t);return e.push(...y.textures),n.push(...y.materials),{name:y.name,awningColor:y.awningColor,material:y.material,tileWidth:y.tileWidth,tileHeight:y.tileHeight}}),c=s(n_(t)),h=s(i_(t)),u=s(s_(t)),f=s(r_(t)),d=s(o_(t)),m=s(a_(t)),x=s(l_(t)),g=s(c_(t)),p=s(h_(t));return{facadeStyles:o,storefrontStyles:l,roofTile:c,roofFlat:h,asphalt:u,sidewalk:f,grass:d,plaza:m,parking:x,mosqueStone:g,mosqueLead:p,dispose(){for(const b of e)b.dispose();for(const b of n)b.dispose()}}}function Xa(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Ae;let c=0;for(let h=0;h<i.length;++h){const u=i[h];let f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0;const u=[];for(let f=0;f<i.length;++f){const d=i[f].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(const h in r){const u=dc(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);const m=dc(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function dc(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){const h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new Ve(o,e,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let f=0,d=h.count;f<d;f++)for(let m=0;m<e;m++){const x=h.getComponent(f,m);a.setComponent(f+u,m,x)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}const Sa=40,f_=4.5,pc=3,d_=3.5,p_={trunk:2.8,primary:2.8,primary_link:2,secondary:2.4,secondary_link:2,tertiary:2,tertiary_link:1.6,residential:1.6,unclassified:1.6,living_street:1.3},mc={residential:{color:7037786,yOffset:0,roughness:.96},farmland:{color:7105353,yOffset:.004,roughness:.96},industrial:{color:6315357,yOffset:.006,roughness:.94},commercial:{color:7366753,yOffset:.008,roughness:.92},retail:{color:7694944,yOffset:.008,roughness:.92},cemetery:{color:5529931,yOffset:.01,roughness:.95},brownfield:{color:7167568,yOffset:.012,roughness:.97},construction:{color:8416342,yOffset:.012,roughness:.97},garages:{color:6644318,yOffset:.012,roughness:.93},sand:{color:10192487,yOffset:.014,roughness:.96},bare_rock:{color:7564390,yOffset:.014,roughness:.95}},gc={forest:{color:3887667,y:.028,tex:"grass",uvScale:24,roughness:.96},wood:{color:4282422,y:.029,tex:"grass",uvScale:24,roughness:.96},scrub:{color:5203005,y:.032,tex:"grass",uvScale:20,roughness:.96},heath:{color:6056004,y:.032,tex:"grass",uvScale:20,roughness:.96},meadow:{color:5795137,y:.033,tex:"grass",uvScale:22,roughness:.95},orchard:{color:5137466,y:.033,tex:"grass",uvScale:20,roughness:.95},park:{color:5140544,y:.038,tex:"grass",uvScale:16,roughness:.94},garden:{color:5272386,y:.039,tex:"grass",uvScale:14,roughness:.94},grass:{color:5534274,y:.037,tex:"grass",uvScale:16,roughness:.95},school:{color:9142900,y:.042,tex:"plaza",uvScale:10,roughness:.9},hospital:{color:9406331,y:.042,tex:"plaza",uvScale:10,roughness:.9},civic:{color:9537659,y:.042,tex:"plaza",uvScale:10,roughness:.9},sports_centre:{color:8223346,y:.043,tex:"plaza",uvScale:10,roughness:.9},playground:{color:9726543,y:.046,tex:null,uvScale:8,roughness:.92},pitch:{color:3960635,y:.048,tex:"grass",uvScale:12,roughness:.9},track:{color:9195329,y:.048,tex:null,uvScale:8,roughness:.92},marina:{color:7761510,y:.048,tex:"plaza",uvScale:10,roughness:.9},parking:{color:5263962,y:.05,tex:"asphalt",uvScale:8,roughness:.88},plaza:{color:10260608,y:.052,tex:"plaza",uvScale:8,roughness:.88}},_c=new Set(["motorway","motorway_link","trunk","trunk_link","primary","primary_link","secondary","secondary_link","tertiary","tertiary_link","residential","unclassified","living_street","service"]),m_=new Set(["motorway","motorway_link","trunk","trunk_link","primary"]),xc=new Set(["primary","primary_link","secondary","secondary_link","tertiary","tertiary_link","residential","unclassified","living_street"]),g_=new Set(["motorway","motorway_link","trunk","trunk_link"]);function wo(i){if(!i)return null;const t=i.isTexture?i:i.map||null;return t?(t.wrapS=yi,t.wrapT=yi,t):null}class Cn{constructor(){this.positions=[],this.normals=[],this.uvs=[]}get hasData(){return this.positions.length>0}pushVertex(t,e,n,s,r,o,a,l){this.positions.push(t,e,n),this.normals.push(s,r,o),this.uvs.push(a,l)}addQuadUp(t,e,n,s,r,o,a,l,c,h,u,f,d){const m=n-t,x=s-e,g=r-t,p=o-e;x*g-m*p>=0?(this.pushVertex(t,c,e,0,1,0,h,u),this.pushVertex(n,c,s,0,1,0,f,u),this.pushVertex(r,c,o,0,1,0,f,d),this.pushVertex(t,c,e,0,1,0,h,u),this.pushVertex(r,c,o,0,1,0,f,d),this.pushVertex(a,c,l,0,1,0,h,d)):(this.pushVertex(t,c,e,0,1,0,h,u),this.pushVertex(r,c,o,0,1,0,f,d),this.pushVertex(n,c,s,0,1,0,f,u),this.pushVertex(t,c,e,0,1,0,h,u),this.pushVertex(a,c,l,0,1,0,h,d),this.pushVertex(r,c,o,0,1,0,f,d))}addQuadUpWorldUV(t,e,n,s,r,o,a,l,c,h){const u=1/h,f=n-t,d=s-e,m=r-t,x=o-e;d*m-f*x>=0?(this.pushVertex(t,c,e,0,1,0,t*u,-e*u),this.pushVertex(n,c,s,0,1,0,n*u,-s*u),this.pushVertex(r,c,o,0,1,0,r*u,-o*u),this.pushVertex(t,c,e,0,1,0,t*u,-e*u),this.pushVertex(r,c,o,0,1,0,r*u,-o*u),this.pushVertex(a,c,l,0,1,0,a*u,-l*u)):(this.pushVertex(t,c,e,0,1,0,t*u,-e*u),this.pushVertex(r,c,o,0,1,0,r*u,-o*u),this.pushVertex(n,c,s,0,1,0,n*u,-s*u),this.pushVertex(t,c,e,0,1,0,t*u,-e*u),this.pushVertex(a,c,l,0,1,0,a*u,-l*u),this.pushVertex(r,c,o,0,1,0,r*u,-o*u))}addDiscUp(t,e,n,s,r,o){const a=1/o,l=Math.PI*2/r;for(let c=0;c<r;c++){const h=c*l,u=(c+1)*l,f=t+Math.cos(h)*n,d=e-Math.sin(h)*n,m=t+Math.cos(u)*n,x=e-Math.sin(u)*n;this.pushVertex(t,s,e,0,1,0,t*a,-e*a),this.pushVertex(f,s,d,0,1,0,f*a,-d*a),this.pushVertex(m,s,x,0,1,0,m*a,-x*a)}}addVerticalQuad(t,e,n,s,r,o,a,l,c){let h=t,u=e,f=n,d=s;const m=f-h,x=d-u,g=Math.hypot(m,x);if(g<1e-4)return;-x*a+m*l<0&&(h=n,u=s,f=t,d=e);const b=Math.hypot(a,l)||1,y=a/b,M=l/b,P=g/c,_=Math.abs(o-r)/c;this.pushVertex(h,r,u,y,0,M,0,0),this.pushVertex(f,r,d,y,0,M,P,0),this.pushVertex(f,o,d,y,0,M,P,_),this.pushVertex(h,r,u,y,0,M,0,0),this.pushVertex(f,o,d,y,0,M,P,_),this.pushVertex(h,o,u,y,0,M,0,_)}toBufferGeometry(){const t=new Ae;return t.setAttribute("position",new Jt(this.positions,3)),t.setAttribute("normal",new Jt(this.normals,3)),t.setAttribute("uv",new Jt(this.uvs,2)),t}}function Eo(i,t,e,n=12){if(!i||i.length<3)return null;const s=ya(i)<0?i:i.slice().reverse(),r=new Qn;r.moveTo(s[0].x,-s[0].z);for(let f=1;f<s.length;f++)r.lineTo(s[f].x,-s[f].z);if(r.closePath(),Array.isArray(t))for(let f=0;f<t.length;f++){const d=t[f];if(!d||d.length<3)continue;const m=ya(d)>0?d:d.slice().reverse(),x=new ma;x.moveTo(m[0].x,-m[0].z);for(let g=1;g<m.length;g++)x.lineTo(m[g].x,-m[g].z);x.closePath(),r.holes.push(x)}let o;try{o=new kr(r,1)}catch{return null}o.rotateX(-Math.PI/2),o.translate(0,e,0);const a=o.index?o.toNonIndexed():o;o.index&&o.dispose();const l=a.getAttribute("position");if(!l||l.count<3)return a.dispose(),null;const c=new Float32Array(l.count*3),h=new Float32Array(l.count*2),u=1/n;for(let f=0;f<l.count;f++)c[f*3]=0,c[f*3+1]=1,c[f*3+2]=0,h[f*2]=l.getX(f)*u,h[f*2+1]=-l.getZ(f)*u;a.setAttribute("normal",new Ve(c,3)),a.setAttribute("uv",new Ve(h,2));for(const f of Object.keys(a.attributes))f!=="position"&&f!=="normal"&&f!=="uv"&&a.deleteAttribute(f);return a}function xr(i){if(!i||i.length===0)return null;if(i.length===1)return i[0];const t=Xa(i,!1);for(let e=0;e<i.length;e++)i[e].dispose();return t}function Ar(i,t,e){const n=e.b.x-e.a.x,s=e.b.z-e.a.z,r=i-e.a.x,o=t-e.a.z,a=e.len*e.len;let l=0;a>1e-8&&(l=(r*n+o*s)/a,l<0?l=0:l>1&&(l=1));const c=e.a.x+l*n,h=e.a.z+l*s,u=i-c,f=t-h;return{distSq:u*u+f*f,cx:c,cz:h,t:l}}class vc{constructor(t,e=Sa){this.cellSize=e,this.invCell=1/e,this.cells=new Map,this.segments=t;for(let n=0;n<t.length;n++){const s=t[n],r=s.width*.5+2,o=Math.floor((Math.min(s.a.x,s.b.x)-r)*this.invCell),a=Math.floor((Math.max(s.a.x,s.b.x)+r)*this.invCell),l=Math.floor((Math.min(s.a.z,s.b.z)-r)*this.invCell),c=Math.floor((Math.max(s.a.z,s.b.z)+r)*this.invCell);for(let h=o;h<=a;h++)for(let u=l;u<=c;u++){const f=`${h},${u}`;let d=this.cells.get(f);d||(d=[],this.cells.set(f,d)),d.push(n)}}}queryPoint(t,e){const n=Math.floor(t*this.invCell),s=Math.floor(e*this.invCell);return this.cells.get(`${n},${s}`)||null}queryRadius(t,e,n){const s=Math.floor((t-n)*this.invCell),r=Math.floor((t+n)*this.invCell),o=Math.floor((e-n)*this.invCell),a=Math.floor((e+n)*this.invCell),l=new Set,c=[];for(let h=s;h<=r;h++)for(let u=o;u<=a;u++){const f=this.cells.get(`${h},${u}`);if(f)for(let d=0;d<f.length;d++){const m=f[d];l.has(m)||(l.add(m),c.push(m))}}return c}isInsideOtherDrivableRoad(t,e,n,s,r=.35){const o=this.queryRadius(t,e,16);for(let a=0;a<o.length;a++){const l=this.segments[o[a]];if(!l.drivable||l.roadId===n&&Math.abs(l.segIndex-s)<=1)continue;const{distSq:c}=Ar(t,e,l),h=l.width*.5+r;if(c<h*h)return!0}return!1}}function yc(i,t=7500){let e=1/0,n=-1/0,s=1/0,r=-1/0;for(let o=0;o<i.length;o++){const a=i[o];a.x<e&&(e=a.x),a.x>n&&(n=a.x),a.z<s&&(s=a.z),a.z>r&&(r=a.z)}return n-e>t||r-s>t}function __({osmData:i,boundaryRings:t,textures:e={},scene:n}={}){const s=new un;s.name="MapLayers";const r=wo(e.grass||null),o=wo(e.plaza||null),a=wo(e.asphalt||null),l=i?.areas||[],c=i?.waters||[],h=i?.roads||[],u=t||i?.boundaryRings||[],f=new vn(9e3,9e3,1,1);f.rotateX(-Math.PI/2);const d=new kt({color:5721154,roughness:.97,metalness:0}),m=new Xt(f,d);m.position.y=Vt.ground,m.receiveShadow=!0,m.name="GroundPlane",s.add(m);const x=new ka(1650,4450,64,1);x.rotateX(-Math.PI/2);const g=new kt({color:4931382,roughness:.98,metalness:0,transparent:!0,opacity:.65,depthWrite:!1}),p=new Xt(x,g);p.position.y=Vt.ground+.004,p.receiveShadow=!0,p.name="HorizonRing",s.add(p);const b=[],y=new Map,M=new Map;for(let B=0;B<l.length;B++){const A=l[B];if(!A.outer||A.outer.length<3||yc(A.outer))continue;b.push({id:A.id,outer:A.outer,holes:A.holes||[],kind:A.kind,name:A.name||""});const Y=Ei(A.outer);if(Object.prototype.hasOwnProperty.call(gc,A.kind)){let K=M.get(A.kind);K||(K=[],M.set(A.kind,K)),K.push({area:A,polyArea:Y})}else{const K=Object.prototype.hasOwnProperty.call(mc,A.kind)?A.kind:"residential";let T=y.get(K);T||(T=[],y.set(K,T)),T.push({area:A,polyArea:Y})}}for(const[B,A]of y.entries()){const Y=mc[B];A.sort((O,Z)=>Z.polyArea-O.polyArea);const K=[];for(let O=0;O<A.length;O++){const Z=Math.min(.002,O/Math.max(1,A.length)*.002),Q=Eo(A[O].area.outer,A[O].area.holes,Vt.landuseBase+Y.yOffset+Z,18);Q&&K.push(Q)}const T=xr(K);if(!T)continue;const S=new kt({color:Y.color,roughness:Y.roughness,metalness:0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),z=new Xt(T,S);z.receiveShadow=!0,z.name=`LanduseBase_${B}`,s.add(z)}for(const[B,A]of M.entries()){const Y=gc[B];A.sort((Z,Q)=>Q.polyArea-Z.polyArea);const K=[];for(let Z=0;Z<A.length;Z++){const Q=Math.min(.0018,Z/Math.max(1,A.length)*.0018),pt=Eo(A[Z].area.outer,A[Z].area.holes,Y.y+Q,Y.uvScale);pt&&K.push(pt)}const T=xr(K);if(!T)continue;let S=null;Y.tex==="grass"?S=r:Y.tex==="plaza"?S=o:Y.tex==="asphalt"&&(S=a);const z=new kt({color:Y.color,map:S||null,roughness:Y.roughness,metalness:0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),O=new Xt(T,z);O.receiveShadow=!0,O.name=`LanduseAccent_${B}`,s.add(O)}const P=[],_=[],C=new Cn;for(let B=0;B<c.length;B++){const A=c[B];if(A.isLine){const Y=A.points;if(!Y||Y.length<2)continue;const K=(A.width||3)*.5,T=Vt.water+.001;for(let z=0;z<Y.length-1;z++){const O=Y[z],Z=Y[z+1],Q=Z.x-O.x,pt=Z.z-O.z,ft=Math.hypot(Q,pt);if(ft<.05)continue;const gt=Q/ft,ut=-(pt/ft)*K,yt=gt*K;C.addQuadUpWorldUV(O.x-ut,O.z-yt,O.x+ut,O.z+yt,Z.x+ut,Z.z+yt,Z.x-ut,Z.z-yt,T,8),C.addDiscUp(O.x,O.z,K,T,8,8)}const S=Y[Y.length-1];C.addDiscUp(S.x,S.z,K,T,8,8)}else if(A.outer&&A.outer.length>=3&&!yc(A.outer)){const Y=A.isPool?Vt.water+.008:Vt.water,K=Eo(A.outer,A.holes||[],Y,10);K&&(A.isPool?_.push(K):P.push(K))}}C.hasData&&P.push(C.toBufferGeometry());const L=[],E=xr(P);if(E){const B=new kt({color:3100006,roughness:.14,metalness:.38,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),A=new Xt(E,B);A.receiveShadow=!0,A.name="WaterSurfaces",s.add(A),L.push(A)}const w=xr(_);if(w){const B=new kt({color:2787496,roughness:.1,metalness:.25,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),A=new Xt(w,B);A.receiveShadow=!0,A.name="SwimmingPools",s.add(A),L.push(A)}const D=[],W=[],G=[],F=new Map,N=h.slice().sort((B,A)=>B.priority-A.priority),I=B=>{const A=_c.has(B.type),Y=B.type==="pedestrian"||B.type==="footway"||B.type==="steps",K=A?"asphalt":Y?"stone":"plain",T=`${K}:${B.color}`;let S=F.get(T);return S||(S={matKind:K,color:B.color,acc:new Cn},F.set(T,S)),S.acc},J=new Map,k=(B,A,Y,K)=>{if(!xc.has(Y.type))return;const T=Math.round(B/3),S=Math.round(A/3),z=`${T},${S}`;let O=J.get(z);O||(O={x:0,z:0,count:0,legs:[],roadIds:new Set},J.set(z,O)),O.x+=B,O.z+=A,O.count++,O.roadIds.add(Y.roadId),O.legs.push({dirX:K?Y.dirX:-Y.dirX,dirZ:K?Y.dirZ:-Y.dirZ,seg:Y})};for(let B=0;B<N.length;B++){const A=N[B],Y=A.points;if(!Y||Y.length<2)continue;const K=Ne(A.id)%15*4e-5,T=A.layer+A.priority*.001+K,S=A.width*.5,z=A.width>=6.5?12:A.width>=4?10:8,O=_c.has(A.type)?4.5:3.5,Z=I(A);A.drivable&&G.push({id:A.id,name:A.name,type:A.type,width:A.width,lanes:A.lanes,oneway:A.oneway,layer:T,points:Y});let Q=0,pt=0;for(let ft=0;ft<Y.length-1;ft++){const gt=Y[ft],Pt=Y[ft+1],ut=Pt.x-gt.x,yt=Pt.z-gt.z,St=Math.hypot(ut,yt);if(St<.05)continue;const bt=ut/St,Tt=yt/St,Ut=-Tt*S,Ft=bt*S,qt=-S/O,X=S/O,Et=Q/O,at=(Q+St)/O;Z.addQuadUp(gt.x-Ut,gt.z-Ft,gt.x+Ut,gt.z+Ft,Pt.x+Ut,Pt.z+Ft,Pt.x-Ut,Pt.z-Ft,T,qt,Et,X,at),Z.addDiscUp(gt.x,gt.z,S,T,z,O);const mt={a:{x:gt.x,z:gt.z},b:{x:Pt.x,z:Pt.z},dirX:bt,dirZ:Tt,len:St,width:A.width,layer:T,name:A.name,type:A.type,drivable:A.drivable,curb:A.curb,sidewalk:A.sidewalk,priority:A.priority,lanes:A.lanes,oneway:A.oneway,roadId:A.id,segIndex:pt};D.push(mt),A.drivable&&(W.push(mt),k(gt.x,gt.z,mt,!0),k(Pt.x,Pt.z,mt,!1)),Q+=St,pt++}if(pt>0){const ft=Y[Y.length-1];Z.addDiscUp(ft.x,ft.z,S,T,z,O)}}for(const[B,A]of F.entries()){if(!A.acc.hasData)continue;const Y=A.acc.toBufferGeometry();let K=null,T=.9;A.matKind==="asphalt"?(K=a,T=.85):A.matKind==="stone"&&(K=o,T=.92);const S=new kt({color:new Gt(A.color),map:K||null,roughness:T,metalness:.04,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),z=new Xt(Y,S);z.receiveShadow=!0,z.name=`Roads_${B}`,s.add(z)}const $=new vc(W,Sa),et=new vc(D,Sa),st=new Cn,xt=new Cn,rt=[],j=Vt.sidewalk,q=Vt.curbBottom,ct=j-q;for(let B=0;B<W.length;B++){const A=W[B];if(!A.sidewalk)continue;const Y=p_[A.type]||1.6,K=A.width*.5,T=-A.dirZ,S=A.dirX,z=Math.max(1,Math.ceil(A.len/f_)),O=A.len/z;for(let Z=-1;Z<=1;Z+=2){const Q=K*Z,pt=(K+Y)*Z,ft=-T*Z,gt=-S*Z,Pt=T*Z,ut=S*Z;for(let yt=0;yt<z;yt++){const St=yt*O,bt=(yt+1)*O,Tt=(St+bt)*.5,Ut=[St+O*.15,Tt,bt-O*.15];let Ft=!1;for(let Qt=0;Qt<Ut.length;Qt++){const me=Ut[Qt],ie=A.a.x+A.dirX*me,ke=A.a.z+A.dirZ*me,nn=ie+T*(Q+.15*Z),Vs=ke+S*(Q+.15*Z);if($.isInsideOtherDrivableRoad(nn,Vs,A.roadId,A.segIndex,.35)){Ft=!0;break}const Ws=ie+T*((K+Y*.55)*Z),Sn=ke+S*((K+Y*.55)*Z);if($.isInsideOtherDrivableRoad(Ws,Sn,A.roadId,A.segIndex,.3)){Ft=!0;break}}if(Ft)continue;const qt=A.a.x+A.dirX*St+T*Q,X=A.a.z+A.dirZ*St+S*Q,Et=A.a.x+A.dirX*bt+T*Q,at=A.a.z+A.dirZ*bt+S*Q,mt=A.a.x+A.dirX*St+T*pt,Lt=A.a.z+A.dirZ*St+S*pt,Dt=A.a.x+A.dirX*bt+T*pt,Bt=A.a.z+A.dirZ*bt+S*pt;Z>0?st.addQuadUpWorldUV(qt,X,mt,Lt,Dt,Bt,Et,at,j,3):st.addQuadUpWorldUV(mt,Lt,qt,X,Et,at,Dt,Bt,j,3),xt.addVerticalQuad(qt,X,Et,at,q,j,ft,gt,2),xt.addVerticalQuad(mt,Lt,Dt,Bt,q,j,Pt,ut,2),rt.push({a:{x:qt,z:X},b:{x:Et,z:at},nx:ft,nz:gt,y:j,height:ct,roadType:A.type})}}}if(st.hasData){const B=new kt({color:10787726,map:o||null,roughness:.9,metalness:0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),A=new Xt(st.toBufferGeometry(),B);A.receiveShadow=!0,A.name="Sidewalks",s.add(A)}if(xt.hasData){const B=new kt({color:8748145,roughness:.92,metalness:.02}),A=new Xt(xt.toBufferGeometry(),B);A.receiveShadow=!0,A.name="Curbs",s.add(A)}const it=new Cn,wt=new Cn,Mt=(B,A,Y,K,T,S)=>{const z=K*.5,O=-A.dirZ,Z=A.dirX,Q=S?pc+d_:4.5,pt=S?pc:4.5;for(let ft=.6;ft+.8<A.len;ft+=Q){const gt=Math.min(ft+pt,A.len-.6);if(gt-ft<.7)continue;const Pt=(ft+gt)*.5,ut=A.a.x+A.dirX*Pt+O*Y,yt=A.a.z+A.dirZ*Pt+Z*Y;if($.isInsideOtherDrivableRoad(ut,yt,A.roadId,A.segIndex,.9))continue;const St=A.a.x+A.dirX*ft+O*Y,bt=A.a.z+A.dirZ*ft+Z*Y,Tt=A.a.x+A.dirX*gt+O*Y,Ut=A.a.z+A.dirZ*gt+Z*Y;B.addQuadUp(St-O*z,bt-Z*z,St+O*z,bt+Z*z,Tt+O*z,Ut+Z*z,Tt-O*z,Ut-Z*z,T,0,0,1,1)}};for(let B=0;B<W.length;B++){const A=W[B],Y=A.layer+Vt.roadMarkingOffset,K=A.width*.5;if(A.lanes>=2&&A.width>=6.8)if((A.type==="trunk"||A.type==="primary")&&A.lanes>=3&&!A.oneway){Mt(wt,A,-.14,.12,Y,!1),Mt(wt,A,.14,.12,Y,!1);const T=A.width/A.lanes;for(let S=1;S<A.lanes;S++){const z=-K+S*T;Math.abs(z)<.8||Mt(it,A,z,.12,Y,!0)}}else if(A.oneway&&A.lanes>=2){const T=A.width/A.lanes;for(let S=1;S<A.lanes;S++){const z=-K+S*T;Mt(it,A,z,.13,Y,!0)}}else Mt(it,A,0,.15,Y,!0);if(m_.has(A.type)&&A.width>=6.4){const T=K-.36;Mt(it,A,-T,.14,Y,!1),Mt(it,A,T,.14,Y,!1)}}const _t=[],Rt=[],dt=new Cn;for(const B of J.values()){if(B.roadIds.size<2)continue;const A=B.x/B.count,Y=B.z/B.count;let K=!1;for(let z=0;z<Rt.length;z++){const O=Rt[z];if(Math.hypot(A-O.x,Y-O.z)<14){K=!0;break}}if(K)continue;Rt.push({x:A,z:Y});const T=[];let S=3.5;for(let z=0;z<B.legs.length;z++){const O=B.legs[z];S=Math.max(S,O.seg.width*.5);const Z=Math.atan2(O.dirZ,O.dirX);let Q=!1;for(let pt=0;pt<T.length;pt++){let ft=Math.abs(Z-T[pt].angle);if(ft>Math.PI&&(ft=Math.PI*2-ft),ft<.6){Q=!0;break}}Q||T.push({angle:Z,...O})}if(!(T.length<2))for(let z=0;z<T.length&&z<4;z++){const O=T[z],Z=O.seg;if(Z.width<6.4||!xc.has(Z.type))continue;const Q=Math.min(9,S+2),pt=2.6;if(Z.len<Q+pt+1.5)continue;const ft=A+O.dirX*Q,gt=Y+O.dirZ*Q,Pt=Z.layer+Vt.crosswalkOffset,ut=Z.width*.5,yt=-O.dirZ,St=O.dirX,bt=ut-.65,Tt=.42,Ut=.42,Ft=Tt+Ut,qt=Math.floor((bt*2+Ut)/Ft);if(qt<3)continue;const Et=-(qt*Tt+(qt-1)*Ut)*.5;for(let at=0;at<qt;at++){const mt=Et+at*Ft,Lt=mt+Tt,Dt=ft-O.dirX*(pt*.5),Bt=gt-O.dirZ*(pt*.5),Qt=ft+O.dirX*(pt*.5),me=gt+O.dirZ*(pt*.5);dt.addQuadUp(Dt+yt*mt,Bt+St*mt,Dt+yt*Lt,Bt+St*Lt,Qt+yt*Lt,me+St*Lt,Qt+yt*mt,me+St*mt,Pt,0,0,1,1)}_t.push({x:ft,z:gt,dirX:O.dirX,dirZ:O.dirZ,width:Z.width,roadName:Z.name})}}if(it.hasData){const B=new kt({color:15590351,roughness:.8,metalness:0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),A=new Xt(it.toBufferGeometry(),B);A.receiveShadow=!0,A.name="LaneMarkingsWhite",s.add(A)}if(wt.hasData){const B=new kt({color:15119698,roughness:.78,metalness:0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),A=new Xt(wt.toBufferGeometry(),B);A.receiveShadow=!0,A.name="LaneMarkingsYellow",s.add(A)}if(dt.hasData){const B=new kt({color:15787730,roughness:.82,metalness:0,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),A=new Xt(dt.toBufferGeometry(),B);A.receiveShadow=!0,A.name="Crosswalks",s.add(A)}if(Array.isArray(u)&&u.length>0){const B=new Cn,A=new Cn,Y=.9,K=2.6,T=Vt.boundaryLine,S=Vt.boundaryLine-.008;for(let z=0;z<u.length;z++){const O=u[z];if(!(!O||O.length<3))for(let Z=0;Z<O.length;Z++){const Q=O[Z],pt=O[(Z+1)%O.length],ft=pt.x-Q.x,gt=pt.z-Q.z,Pt=Math.hypot(ft,gt);if(Pt<.1)continue;const ut=ft/Pt,St=-(gt/Pt),bt=ut;B.addQuadUp(Q.x-St*Y,Q.z-bt*Y,Q.x+St*Y,Q.z+bt*Y,pt.x+St*Y,pt.z+bt*Y,pt.x-St*Y,pt.z-bt*Y,T,0,0,1,1),B.addDiscUp(Q.x,Q.z,Y,T,6,2),A.addQuadUp(Q.x-St*K,Q.z-bt*K,Q.x+St*K,Q.z+bt*K,pt.x+St*K,pt.z+bt*K,pt.x-St*K,pt.z-bt*K,S,0,0,1,1),A.addDiscUp(Q.x,Q.z,K,S,6,4)}}if(A.hasData){const z=new Si({color:16755021,transparent:!0,opacity:.18,depthWrite:!1}),O=new Xt(A.toBufferGeometry(),z);O.name="BoundaryHalo",s.add(O)}if(B.hasData){const z=new Si({color:16763764,transparent:!0,opacity:.72,depthWrite:!1}),O=new Xt(B.toBufferGeometry(),z);O.name="BoundaryLine",s.add(O)}}function U(B,A,Y=120){let K=null,T=Y*Y;const S=[40,80,Y];for(let z=0;z<S.length;z++){const O=Math.min(S[z],Y),Z=et.queryRadius(B,A,O);for(let Q=0;Q<Z.length;Q++){const pt=D[Z[Q]],ft=Ar(B,A,pt);if(ft.distSq<T){T=ft.distSq;const gt=Math.sqrt(ft.distSq);K={segment:pt,dist:gt,distFromEdge:Math.max(0,gt-pt.width*.5),closestPoint:{x:ft.cx,z:ft.cz},t:ft.t,roadY:pt.layer}}}if(K&&K.dist<=O)break}return K}function v(B,A){const Y=U(B,A,80);if(!Y)return"";if(Y.segment.name)return Y.segment.name;const K=$.queryRadius(B,A,35);let T="",S=1225;for(let z=0;z<K.length;z++){const O=W[K[z]];if(!O.name)continue;const{distSq:Z}=Ar(B,A,O);Z<S&&(S=Z,T=O.name)}return T}function ot(B,A){const Y=et.queryRadius(B,A,18);let K=-1/0;for(let T=0;T<Y.length;T++){const S=D[Y[T]],z=S.width*.5+.05,{distSq:O}=Ar(B,A,S);O<=z*z&&S.layer>K&&(K=S.layer)}return K>-1/0?K:Vt.ground}function V(){let B=null,A=-1/0;for(let Y=0;Y<W.length;Y++){const K=W[Y];if(g_.has(K.type)||K.len<12)continue;const T=(K.a.x+K.b.x)*.5,S=(K.a.z+K.b.z)*.5,z=Math.hypot(T,S);if(z>550)continue;let O=0;K.name&&(O+=25),/bağdat/i.test(K.name)&&(O+=60),K.width>=7&&(O+=25),K.type==="secondary"?O+=30:K.type==="tertiary"?O+=24:K.type==="primary"?O+=18:K.type==="residential"&&(O+=12),O+=Math.min(25,K.len*.6),O-=z*.14,O>A&&(A=O,B=K)}if(!B&&W.length>0){let Y=1/0;for(let K=0;K<W.length;K++){const T=W[K],S=Math.hypot((T.a.x+T.b.x)*.5,(T.a.z+T.b.z)*.5);S<Y&&(Y=S,B=T)}}return B?{x:(B.a.x+B.b.x)*.5,z:(B.a.z+B.b.z)*.5,heading:Math.atan2(B.dirX,-B.dirZ),roadName:B.name||"",roadWidth:B.width,roadY:B.layer}:{x:0,z:0,heading:0,roadName:"",roadWidth:8,roadY:Vt.roadLocal}}return n&&n.add(s),{group:s,roadSegments:D,drivableRoads:G,crosswalkPositions:_t,curbEdges:rt,areaPolygons:b,waterMeshes:L,getNearestRoad:U,getNearestRoadName:v,getRoadHeightAt:ot,findSpawnPoint:V}}const Mc=2.8,Sc=90,bc=3.6,wc=3.2;function Ec(i){if(i==null)return null;const e=String(i).trim().replace(",",".").match(/^-?\d+(\.\d+)?/);if(!e)return null;const n=parseFloat(e[0]);return Number.isFinite(n)&&n>0?n:null}function Tc(i){if(!Array.isArray(i)||i.length<3)return[];const t=[];for(let e=0;e<i.length;e++){const n=i[e];if(!n||!Number.isFinite(n.x)||!Number.isFinite(n.z))continue;const s=t[t.length-1];s&&Math.hypot(n.x-s.x,n.z-s.z)<.08||t.push({x:n.x,z:n.z})}for(;t.length>=2;){const e=t[0],n=t[t.length-1];if(Math.hypot(e.x-n.x,e.z-n.z)<.08)t.pop();else break}return t.length>=3?t:[]}function Ac(i,t){const e=ya(i);return Math.abs(e)<.5?[]:!t&&e>0?[...i].reverse():t&&e<0?[...i].reverse():i}function x_(i){let t=1/0,e=-1/0,n=1/0,s=-1/0;for(let r=0;r<i.length;r++){const o=i[r];o.x<t&&(t=o.x),o.x>e&&(e=o.x),o.z<n&&(n=o.z),o.z>s&&(s=o.z)}return{minX:t,maxX:e,minZ:n,maxZ:s,width:e-t,depth:s-n}}function v_(i,t,e,n,s,r){const o=s-e,a=r-n,l=o*o+a*a;if(l<1e-8)return(i-e)**2+(t-n)**2;const c=Math.max(0,Math.min(1,((i-e)*o+(t-n)*a)/l)),h=e+c*o,u=n+c*a;return(i-h)**2+(t-u)**2}function Cr(i,t,e,n,s=0){if(!Hn(i,t,e))return!1;for(let r=0;r<n.length;r++)if(Hn(i,t,n[r]))return!1;if(s>0){const r=s*s,o=[e,...n];for(let a=0;a<o.length;a++){const l=o[a];for(let c=0;c<l.length;c++){const h=l[c],u=l[(c+1)%l.length];if(v_(i,t,h.x,h.z,u.x,u.z)<r)return!1}}}return!0}function y_(i){let t=1/0,e=null;const n=i.length;for(let s=0;s<n;s++){const r=i[s],o=i[(s+1)%n],a=o.x-r.x,l=o.z-r.z,c=Math.hypot(a,l);if(c<.4)continue;const h=a/c,u=l/c,f=-u,d=h;let m=1/0,x=-1/0,g=1/0,p=-1/0;for(let P=0;P<n;P++){const _=i[P],C=_.x*h+_.z*u,L=_.x*f+_.z*d;C<m&&(m=C),C>x&&(x=C),L<g&&(g=L),L>p&&(p=L)}const b=x-m,y=p-g,M=b*y;M<t&&(t=M,e={ux:h,uz:u,vx:f,vz:d,minU:m,maxU:x,minV:g,maxV:p,w:b,d:y,area:M})}if(!e)return null;if(e.d>e.w){const s=e.ux,r=e.uz,o=e.minU,a=e.maxU,l=e.w;e.ux=e.vx,e.uz=e.vz,e.vx=-s,e.vz=-r,e.minU=e.minV,e.maxU=e.maxV,e.minV=-a,e.maxV=-o,e.w=e.d,e.d=l}return e}function Cc(i,t,e){for(let n=0;n<i.length;n++){const s=i[n],r=i[(n+1)%i.length],o=r.x-s.x;if((r.z-s.z)*(t-s.x)-o*(e-s.z)<=.05)return!1}return!0}function M_(i){const t=i.length;for(let e=0;e<t;e++){const n=i[e],s=i[(e+1)%t],r=i[(e+2)%t],o=s.x-n.x,a=s.z-n.z,l=r.x-s.x,c=r.z-s.z;if(a*l-o*c<-.15)return!1}return!0}function S_(i,t,e){const n=i.tags||{},s=String(n.building||"yes").toLowerCase(),r=Ec(n.height);if(r!==null)return _n.clamp(r,Mc,Sc);const o=Ec(n["building:levels"]);if(o!==null){const a=o*3.2+.8+.4;return _n.clamp(a,Mc,Sc)}if(i.isMosque||s==="mosque")return 8.5+e()*3.2;if(s==="apartments"||s==="residential")return t>180?(3+Math.floor(e()*4))*3.15+.8+e()*.6:(2+Math.floor(e()*3))*3.1+.7+e()*.6;if(s==="house"||s==="detached"||s==="semidetached_house")return 5.2+e()*4.5;if(s==="commercial"||s==="retail"||s==="office"){const a=2+Math.floor(e()*4);return Math.min(17,a*3.2+.8+e()*.6)}return s==="school"||s==="university"||s==="college"||s==="hospital"||s==="public"||s==="civic"?8+(2+Math.floor(e()*3)-2)*2.8+e()*.8:s==="industrial"||s==="warehouse"||s==="factory"?5.2+e()*4.8:s==="garage"||s==="garages"||s==="shed"||s==="roof"||s==="hut"||s==="kiosk"||s==="service"?2.8+e()*1.4:t<60?3.5+e()*3.5:t<=150?6.5+e()*6.5:e()<.16?18.2+e()*2.2:10+e()*8.5}class b_{constructor(){this.pos=[],this.norm=[],this.uv=[]}addTri(t,e,n,s,r,o,a,l,c,h,u,f,d,m,x,g,p,b){this.pos.push(t,e,n,s,r,o,a,l,c),this.norm.push(h,u,f,h,u,f,h,u,f),this.uv.push(d,m,x,g,p,b)}addAutoNormalTri(t,e,n,s,r,o,a,l,c,h,u,f,d,m,x){const g=s-t,p=r-e,b=o-n,y=a-t,M=l-e,P=c-n;let _=p*P-b*M,C=b*y-g*P,L=g*M-p*y;const E=Math.hypot(_,C,L);E<1e-8||(_/=E,C/=E,L/=E,this.addTri(t,e,n,s,r,o,a,l,c,_,C,L,h,u,f,d,m,x))}addQuadWall(t,e,n,s,r,o,a,l,c,h){const u=n-t,f=s-e,d=Math.hypot(u,f);if(d<1e-4||o<=r+1e-4)return;const m=-f/d,x=u/d;this.addTri(t,r,e,n,r,s,n,o,s,m,0,x,a,c,l,c,l,h),this.addTri(t,r,e,n,o,s,t,o,e,m,0,x,a,c,l,h,a,h)}addOrientedBox(t,e,n,s,r,o,a,l,c=.25){const h=s*.5,u=r*.5,f=o*.5,d=-l,m=a,x=(W,G,F)=>[t+a*W+d*F,e+G,n+l*W+m*F],g=x(-h,-u,-f),p=x(h,-u,-f),b=x(h,-u,f),y=x(-h,-u,f),M=x(-h,u,-f),P=x(h,u,-f),_=x(h,u,f),C=x(-h,u,f),L=s*c,E=r*c,w=o*c,D=(W,G,F,N,I,J,k,$,et)=>{this.addTri(W[0],W[1],W[2],G[0],G[1],G[2],F[0],F[1],F[2],I,J,k,0,0,$,0,$,et),this.addTri(W[0],W[1],W[2],F[0],F[1],F[2],N[0],N[1],N[2],I,J,k,0,0,$,et,0,et)};D(y,b,_,C,d,0,m,L,E),D(p,g,M,P,-d,0,-m,L,E),D(b,p,P,_,a,0,l,w,E),D(g,y,C,M,-a,0,-l,w,E),D(C,_,P,M,0,1,0,L,w),D(g,p,b,y,0,-1,0,L,w)}get isEmpty(){return this.pos.length===0}toBufferGeometry(){const t=new Ae;return t.setAttribute("position",new Jt(this.pos,3)),t.setAttribute("normal",new Jt(this.norm,3)),t.setAttribute("uv",new Jt(this.uv,2)),t}}function w_(i){const t=i.index?i.toNonIndexed():i.clone();if(t.attributes.normal||t.computeVertexNormals(),!t.attributes.uv){const e=t.attributes.position.count;t.setAttribute("uv",new Jt(new Float32Array(e*2),2))}for(const e of Object.keys(t.attributes))e!=="position"&&e!=="normal"&&e!=="uv"&&t.deleteAttribute(e);return t}class De{constructor(t,{castShadow:e=!0,receiveShadow:n=!0}={}){this.material=t,this.castShadow=e,this.receiveShadow=n,this.builder=new b_,this.extraGeoms=[]}addGeometry(t){this.extraGeoms.push(w_(t)),t.dispose()}buildMesh(t){const e=[];this.builder.isEmpty||e.push(this.builder.toBufferGeometry());for(let r=0;r<this.extraGeoms.length;r++)e.push(this.extraGeoms[r]);if(e.length===0)return null;let n;if(e.length===1)n=e[0];else{n=Xa(e,!1);for(const r of e)r.dispose();if(!n)return null}const s=new Xt(n,this.material);return s.name=t,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s}}function Rc(i,t,e,n,s){const r=i.length,o=[];for(let l=0;l<r;l++){const c=i[(l-1+r)%r],h=i[l],u=i[(l+1)%r],f=h.x-c.x,d=h.z-c.z,m=Math.hypot(f,d),x=u.x-h.x,g=u.z-h.z,p=Math.hypot(x,g);if(m<1e-4||p<1e-4){o.push({x:h.x,z:h.z});continue}const b=d/m,y=-f/m,M=g/p,P=-x/p;let _=b+M,C=y+P;const L=Math.hypot(_,C);if(L<.001)o.push({x:h.x+b*n,z:h.z+y*n});else{_/=L,C/=L;const E=Math.max(.45,_*b+C*y),w=Math.min(n*1.8,n/E);o.push({x:h.x+_*w,z:h.z+C*w})}}const a=t+e;for(let l=0;l<r;l++){const c=(l+1)%r,h=i[l],u=i[c],f=o[l],d=o[c],x=Math.hypot(u.x-h.x,u.z-h.z)*.25;s.addQuadWall(h.x,h.z,u.x,u.z,t-.05,a,0,x,0,e*.3),s.addQuadWall(d.x,d.z,f.x,f.z,t-.02,a,0,x,0,e*.3),s.addTri(h.x,a,h.z,u.x,a,u.z,d.x,a,d.z,0,1,0,0,0,x,0,x,.1),s.addTri(h.x,a,h.z,d.x,a,d.z,f.x,a,f.z,0,1,0,0,0,x,.1,0,.1)}}function Pc(i,t,e,n,s=6){try{const r=i.map(c=>new vt(c.x,-c.z)),o=t.map(c=>c.map(h=>new vt(h.x,-h.z))),a=[...r];for(const c of o)for(const h of c)a.push(h);const l=kn.triangulateShape(r,o);if(!l||l.length===0)return!1;for(let c=0;c<l.length;c++){const[h,u,f]=l[c],d=a[h],m=a[u],x=a[f];let g=d.x,p=-d.y,b=m.x,y=-m.y,M=x.x,P=-x.y;if((y-p)*(M-g)-(b-g)*(P-p)<0){const _=b,C=y;b=M,y=P,M=_,P=C}n.addTri(g,e,p,b,e,y,M,e,P,0,1,0,g/s,p/s,b/s,y/s,M/s,P/s)}return!0}catch{return!1}}function E_(i,t,e,n,s,r,o=4.2){const{ux:l,uz:c,vx:h,vz:u}=i,f=i.minU-.3,d=i.maxU+.3,m=i.minV-.3,x=i.maxV+.3,g=d-f,p=x-m,b=(m+x)*.5,y=(G,F,N)=>[l*G+h*F,N,c*G+u*F],M=y(f,m,t),P=y(f,x,t),_=y(d,x,t),C=y(d,m,t),L=n?0:Math.min(p*.48,g*.36),E=y(f+L,b,t+e),w=y(d-L,b,t+e),D=G=>{const F=G[0]*l+G[2]*c,N=G[0]*h+G[2]*u;return[F/o,N/o]},W=(G,F,N)=>{const I=D(G),J=D(F),k=D(N);s.addAutoNormalTri(G[0],G[1],G[2],F[0],F[1],F[2],N[0],N[1],N[2],I[0],I[1],J[0],J[1],k[0],k[1])};if(W(P,_,w),W(P,w,E),W(C,M,E),W(C,E,w),n){const G=(F,N,I)=>{r.addAutoNormalTri(F[0],F[1],F[2],N[0],N[1],N[2],I[0],I[1],I[2],0,0,p*.12,0,p*.06,e*.12)};G(M,P,E),G(_,C,w)}else W(M,P,E),W(_,C,w);s.addTri(M[0],t,M[2],C[0],t,C[2],_[0],t,_[2],0,-1,0,0,0,1,0,1,1),s.addTri(M[0],t,M[2],_[0],t,_[2],P[0],t,P[2],0,-1,0,0,0,1,1,0,1)}function Lc(i,t,e,n,s,r,o=4.2){const a=[t,n+s,e],l=i.length;for(let c=0;c<l;c++){const h=i[c],u=i[(c+1)%l],f=Math.hypot(u.x-h.x,u.z-h.z);if(f<.05)continue;const d=(h.x+u.x)*.5,m=(h.z+u.z)*.5,x=Math.hypot(t-d,e-m,s);r.addAutoNormalTri(h.x,n,h.z,u.x,n,u.z,a[0],a[1],a[2],0,0,f/o,0,f*.5/o,x/o)}}function T_(i,t,e,n,s,r,o){const a=t.x-i.x,l=t.z-i.z,c=Math.hypot(a,l);if(c<n+1.4)return!1;const h=a/c,u=l/c,f=-u,d=h,m=(i.x+t.x)*.5+f*(s*.5),x=(i.z+t.z)*.5+d*(s*.5);r.addOrientedBox(m,e+.09,x,n,.18,s,h,u,.3);const g=.92,p=e+.18+g*.5,b=m+f*(s*.5-.05),y=x+d*(s*.5-.05);o.addOrientedBox(b,p,y,n,g,.07,h,u,.5);for(const M of[-1,1]){const P=m+h*(M*(n*.5-.04)),_=x+u*(M*(n*.5-.04));o.addOrientedBox(P,p,_,.07,g,s,h,u,.5)}return!0}function A_(i,t,e,n,s,r,o){const a=Math.cos(n),l=Math.sin(n),c=-l,h=a;o.addOrientedBox(i,t+.34,e,1.55,.08,1.25,a,l,1),o.addOrientedBox(i-c*.54,t+.2,e-h*.54,1.5,.4,.08,a,l,1),o.addOrientedBox(i+c*.54,t+.56,e+h*.54,1.5,1.12,.08,a,l,1);const u=i-c*.08,f=e-h*.08,d=new fe(1.75,.06,1.45),m=new te,x=new te().makeRotationY(-n),g=new te().makeRotationX(-.52);m.multiply(new te().makeTranslation(u,t+.68,f)),m.multiply(x),m.multiply(g),d.applyMatrix4(m),s.addGeometry(d);const p=new ce(.24,.24,1.65,8),b=new te;b.multiply(new te().makeTranslation(i+c*.56,t+1.22,e+h*.56)),b.multiply(x),b.multiply(new te().makeRotationZ(Math.PI/2)),p.applyMatrix4(b),r.addGeometry(p)}function C_({outer:i,holes:t,cx:e,cz:n,hallTopY:s,area:r,obb:o,rand:a,stoneBucket:l,leadBucket:c,goldBucket:h,glowBucket:u}){const f=o?Math.min(o.w,o.d):Math.sqrt(r),d=_n.clamp(f*.34,3.2,8.2),m=_n.clamp(d*.38,1.6,3.2),x=new ce(d*1.03,d*1.08,m,12);x.translate(e,s+m*.5-.1,n),l.addGeometry(x);const g=new ce(d*1.055,d*1.055,m*.28,12,1,!0);g.translate(e,s+m*.52,n),u.addGeometry(g);const p=new Nn(d,18,10,0,Math.PI*2,0,Math.PI*.54);p.translate(e,s+m-.15,n),c.addGeometry(p);const b=s+m+d*.96,y=new xn(.11,2.2,6);y.translate(e,b+1.05,n),h.addGeometry(y);const M=new Nn(.24,8,6);M.translate(e,b+.55,n),h.addGeometry(M);const P=new wi(.26,.045,6,12,Math.PI*1.35);if(P.rotateZ(Math.PI*.82),P.translate(e,b+2.2,n),h.addGeometry(P),o&&o.w>d*2.9){const N=d*.42,I=d*.95+N*.55;for(const J of[-1,1]){const k=e+o.ux*J*I,$=n+o.uz*J*I;if(Cr(k,$,i,t,N*.4)){const et=new Nn(N,12,8,0,Math.PI*2,0,Math.PI*.52);et.translate(k,s+.1,$),c.addGeometry(et)}}}const _=r>240?2:1,C=_n.clamp(s+20+d*1.3,28,42),L=o?o.ux:1,E=o?o.uz:0,w=o?o.vx:0,D=o?o.vz:1,W=o?o.w*.5:Math.sqrt(r)*.5,G=o?o.d*.5:Math.sqrt(r)*.5,F=_===2?[{x:e+L*(W+1.1)+w*(G+.6),z:n+E*(W+1.1)+D*(G+.6)},{x:e+L*(W+1.1)-w*(G+.6),z:n+E*(W+1.1)-D*(G+.6)}]:[{x:e+L*(W+1.2)+w*(G+.4),z:n+E*(W+1.2)+D*(G+.4)}];for(let N=0;N<F.length;N++){const I=F[N].x,J=F[N].z,k=Vt.buildingBase,$=Math.min(8.5,s*.85),et=2.1,st=C-$-et-6.8,xt=6.2,rt=new fe(2.6,$,2.6);rt.translate(I,k+$*.5,J),l.addGeometry(rt);const j=new ce(1.02,1.55,et,8);j.translate(I,k+$+et*.5,J),l.addGeometry(j);const q=k+$+et,ct=new ce(.76,.96,st,12);ct.translate(I,q+st*.5,J),l.addGeometry(ct);const it=q+st*.84,wt=new ce(1.38,.92,.9,12);wt.translate(I,it,J),l.addGeometry(wt);const Mt=new ce(1.36,1.36,.72,12,1,!0);Mt.translate(I,it+.78,J),l.addGeometry(Mt);const _t=new wi(1.39,.08,6,16);_t.rotateX(Math.PI/2),_t.translate(I,it+.36,J),u.addGeometry(_t);const Rt=q+st,dt=new xn(.84,xt,12);dt.translate(I,Rt+xt*.5,J),c.addGeometry(dt);const U=Rt+xt,v=new xn(.08,1.7,6);v.translate(I,U+.8,J),h.addGeometry(v);const ot=new Nn(.16,6,6);ot.translate(I,U+.45,J),h.addGeometry(ot)}}function R_({osmData:i,textures:t,scene:e}){const n=new un;n.name="buildings";const s=Array.isArray(i?.buildings)?i.buildings:[],r=new kt({name:"roof_kiremit",map:t.roofTile.map,roughnessMap:t.roofTile.roughnessMap,roughness:1,metalness:.03}),o=new kt({name:"roof_flat_concrete",map:t.roofFlat.map,roughnessMap:t.roofFlat.roughnessMap,roughness:1,metalness:.02}),a=new kt({name:"building_concrete_trim",color:13682358,roughness:.86,metalness:.02}),l=new kt({name:"building_balcony_rail",color:3883340,roughness:.35,metalness:.45}),c=new kt({name:"rooftop_elevator_box",color:12761256,roughness:.88,metalness:.03}),h=new kt({name:"rooftop_ac_unit",color:13947597,roughness:.65,metalness:.25}),u=new kt({name:"rooftop_solar_panel",color:1780810,roughness:.2,metalness:.65}),f=new kt({name:"rooftop_solar_tank",color:15592162,roughness:.36,metalness:.35}),d=new kt({name:"rooftop_solar_frame",color:4540752,roughness:.55,metalness:.65}),m=new kt({name:"mosque_stone",map:t.mosqueStone.map,roughnessMap:t.mosqueStone.roughnessMap,roughness:1,metalness:.02}),x=new kt({name:"mosque_lead",map:t.mosqueLead.map,roughnessMap:t.mosqueLead.roughnessMap,roughness:.68,metalness:.42}),g=new kt({name:"mosque_gold",color:14264398,roughness:.28,metalness:.85}),p=new kt({name:"mosque_glow",color:16766351,emissive:new Gt(16763248),emissiveIntensity:1.45,roughness:.35,metalness:0}),b=t.facadeStyles.map(xt=>new De(xt.material)),y=t.facadeStyles.map(xt=>new De(xt.groundMaterial)),M=t.storefrontStyles.map(xt=>new De(xt.material)),P=new De(r),_=new De(o),C=new De(a),L=new De(l,{castShadow:!0,receiveShadow:!0}),E=new De(c,{castShadow:!0,receiveShadow:!0}),w=new De(h,{castShadow:!1,receiveShadow:!0}),D=new De(u,{castShadow:!1,receiveShadow:!0}),W=new De(f,{castShadow:!1,receiveShadow:!0}),G=new De(d,{castShadow:!1,receiveShadow:!0}),F=new De(m),N=new De(x),I=new De(g),J=new De(p,{castShadow:!1,receiveShadow:!1}),k=[],$=[],et={total:s.length,extruded:0,mosques:0,pitchedRoofs:0,flatRoofs:0,balconies:0,rooftopProps:0,drawCalls:0};for(let xt=0;xt<s.length;xt++){const rt=s[xt],j=Tc(rt.outer);if(j.length<3)continue;const q=Ac(j,!1);if(q.length<3)continue;const ct=Ei(q);if(!Number.isFinite(ct)||ct<4)continue;const it=[];if(Array.isArray(rt.holes))for(let gt=0;gt<rt.holes.length;gt++){const Pt=Tc(rt.holes[gt]);if(Pt.length<3)continue;const ut=Ac(Pt,!0);ut.length>=3&&Ei(ut)>=2&&it.push(ut)}const wt=rt.tags||{},Mt=String(wt.building||"yes").toLowerCase(),_t=!!(rt.isMosque||Mt==="mosque"),Rt=We(Ne(`bld_${rt.id??xt}`)),dt=S_(rt,ct,Rt),U=x_(q),v=xi(q),ot=Vt.buildingBase,V=ot+dt,B=y_(q),A=Math.floor(Rt()*t.facadeStyles.length),Y=t.facadeStyles[A],K=Mt==="commercial"||Mt==="retail"||Mt==="office",T=Mt==="apartments"||Mt==="residential"||Mt==="yes"&&ct>=110,S=Mt==="garage"||Mt==="garages"||Mt==="shed"||Mt==="roof"||Mt==="hut"||Mt==="kiosk"||Mt==="warehouse"||Mt==="industrial"||Mt==="factory",z=!_t&&!S&&dt>=6.8&&(K||T&&Rt()<.55),O=Math.floor(Rt()*t.storefrontStyles.length),Z=t.storefrontStyles[O],Q=!_t&&!z&&dt>=6.8,pt=[q,...it];for(let gt=0;gt<pt.length;gt++){const Pt=pt[gt],ut=gt>0;for(let yt=0;yt<Pt.length;yt++){const St=Pt[yt],bt=Pt[(yt+1)%Pt.length],Tt=Math.hypot(bt.x-St.x,bt.z-St.z);if(!(Tt<.05)){if(_t){F.builder.addQuadWall(St.x,St.z,bt.x,bt.z,ot,V,0,Tt/8,0,dt/8);continue}if(z&&!ut){const Ut=ot+bc;M[O].builder.addQuadWall(St.x,St.z,bt.x,bt.z,ot,Ut,0,Tt/Z.tileWidth,0,1),b[A].builder.addQuadWall(St.x,St.z,bt.x,bt.z,Ut,V,0,Tt/Y.tileWidth,0,(V-Ut)/Y.tileHeight)}else if(Q&&!ut){const Ut=ot+wc;y[A].builder.addQuadWall(St.x,St.z,bt.x,bt.z,ot,Ut,0,Tt/Y.tileWidth,0,1),b[A].builder.addQuadWall(St.x,St.z,bt.x,bt.z,Ut,V,0,Tt/Y.tileWidth,0,(V-Ut)/Y.tileHeight)}else b[A].builder.addQuadWall(St.x,St.z,bt.x,bt.z,ot,V,0,Tt/Y.tileWidth,0,dt/Y.tileHeight);if(!_t&&!ut&&!S&&dt>=9&&Tt>=6.2&&Rt()<.42){const Ut=Math.min(3.4,Tt*.44),Ft=.92,qt=z?ot+bc:ot+wc,X=3.2;for(let Et=qt+.15;Et+2.4<V;Et+=X)T_(St,bt,Et,Ut,Ft,C.builder,L.builder)&&et.balconies++}}}}let ft="flat";if(_t)Pc(q,it,V,F.builder,6),Rc(q,V,.72,.34,F.builder),C_({outer:q,holes:it,cx:v.x,cz:v.z,hallTopY:V,area:ct,obb:B,rand:Rt,stoneBucket:F,leadBucket:N,goldBucket:I,glowBucket:J}),et.mosques++,et.flatRoofs++;else{const gt=String(wt["roof:shape"]||"").toLowerCase();let Pt;gt==="flat"?Pt=!1:gt==="gabled"||gt==="hipped"||gt==="pyramidal"?Pt=!0:S&&ct>220?Pt=Rt()<.3:Pt=Rt()<.5;const ut=B&&B.area>1?ct/B.area:0,yt=it.length===0&&B&&ut>=.88&&q.length<=6&&Math.min(B.w,B.d)>=3.2,St=it.length===0&&ct>=16&&ct<=900&&ut>=.72&&(M_(q)||Cc(q,v.x,v.z));if(Pt&&yt){const bt=Math.min(B.w,B.d),Tt=_n.clamp(bt*.24,1.5,3.2),Ut=gt==="gabled"||gt!=="hipped"&&gt!=="pyramidal"&&Rt()<.35;E_(B,V,Tt,Ut,P.builder,C.builder),ft=Ut?"gabled":"hipped",et.pitchedRoofs++}else if(Pt&&St){const bt=Math.sqrt(ct),Tt=_n.clamp(bt*.2,1.5,3.1);Lc(q,v.x,v.z,V,Tt,P.builder),ft="pyramidal",et.pitchedRoofs++}else{Pc(q,it,V,_.builder,6)||Cc(q,v.x,v.z)&&Lc(q,v.x,v.z,V,.02,_.builder,6);const Tt=dt>=6?.55:.38;if(Rc(q,V,Tt,.26,C.builder),ft="flat",et.flatRoofs++,!S&&ct>=55){if(dt>=12&&Cr(v.x,v.z,q,it,2.2)){const qt=2.6+Rt()*1.1,X=2.6+Rt()*1.1,Et=2.4+Rt()*.8,at=B?B.ux:1,mt=B?B.uz:0;E.builder.addOrientedBox(v.x,V+Et*.5,v.z,qt,Et,X,at,mt,.25),et.rooftopProps++}const Ut=ct>220?2:Rt()<.65?1:0;for(let qt=0;qt<Ut;qt++){const X=U.minX+U.width*(.25+Rt()*.5),Et=U.minZ+U.depth*(.25+Rt()*.5);if(Cr(X,Et,q,it,1.8)){const at=(Rt()-.5)*.35;A_(X,V,Et,at,D,W,G.builder),et.rooftopProps++}}const Ft=ct>180?2:1;for(let qt=0;qt<Ft;qt++){const X=U.minX+U.width*(.2+Rt()*.6),Et=U.minZ+U.depth*(.2+Rt()*.6);if(Cr(X,Et,q,it,1.2)){const at=B?B.ux:1,mt=B?B.uz:0;w.builder.addOrientedBox(X,V+.38,Et,.9+Rt()*.5,.72,.65+Rt()*.35,at,mt,.5),et.rooftopProps++}}}}}k.push({id:rt.id,cx:v.x,cz:v.z,minX:U.minX,maxX:U.maxX,minZ:U.minZ,maxZ:U.maxZ,outer:q,holes:it,height:dt,isMosque:_t}),$.push({id:rt.id,name:wt.name||wt["name:tr"]||null,type:Mt,height:dt,roofType:ft,area:ct,isMosque:_t,cx:v.x,cz:v.z}),et.extruded++}const st=[...b.map((xt,rt)=>({bucket:xt,name:`buildings_facade_${rt}`})),...y.map((xt,rt)=>({bucket:xt,name:`buildings_ground_${rt}`})),...M.map((xt,rt)=>({bucket:xt,name:`buildings_storefront_${rt}`})),{bucket:P,name:"buildings_roof_tile"},{bucket:_,name:"buildings_roof_flat"},{bucket:C,name:"buildings_concrete_trim"},{bucket:L,name:"buildings_balcony_rails"},{bucket:E,name:"buildings_rooftop_boxes"},{bucket:w,name:"buildings_ac_units"},{bucket:D,name:"buildings_solar_panels"},{bucket:W,name:"buildings_solar_tanks"},{bucket:G,name:"buildings_solar_frames"},{bucket:F,name:"mosques_stone"},{bucket:N,name:"mosques_lead"},{bucket:I,name:"mosques_gold"},{bucket:J,name:"mosques_glow"}];for(const xt of st){const rt=xt.bucket.buildMesh(xt.name);rt&&(n.add(rt),et.drawCalls++)}return e&&e.add(n),{group:n,colliders:k,stats:et,buildingsMeta:$}}const ye={lamps:950,broadleafTrees:1750,cypressTrees:420,bushes:850,parkedCars:320,benches:240,bins:280,signs:150},ws=2100,P_=[5071160,3953711,6451780,7107637,8221490,3493165,5728052],L_=[2374439,2835757,3296304,1978913,3822126],D_=[4215856,5334072,6383927,3426342,5921077,4742198],I_=[14342612,14342612,11909567,11909567,5923179,2764341,7152170,2044240,7756866,3361856,12102035,4874362,9119016];class fi{constructor(t=16){this.cellSize=t,this.inv=1/t,this.cells=new Map}_key(t,e){return`${t},${e}`}add(t,e,n=null){const s=Math.floor(t*this.inv),r=Math.floor(e*this.inv),o=this._key(s,r);let a=this.cells.get(o);a||(a=[],this.cells.set(o,a)),a.push(n?{x:t,z:e,data:n}:{x:t,z:e})}hasNearby(t,e,n){const s=Math.ceil(n*this.inv),r=Math.floor(t*this.inv),o=Math.floor(e*this.inv),a=n*n;for(let l=r-s;l<=r+s;l++)for(let c=o-s;c<=o+s;c++){const h=this.cells.get(this._key(l,c));if(h)for(let u=0;u<h.length;u++){const f=h[u],d=f.x-t,m=f.z-e;if(d*d+m*m<a)return!0}}return!1}}function Fh(i,t,e,n,s,r){const o=s-e,a=r-n,l=o*o+a*a;if(l<1e-8){const m=i-e,x=t-n;return m*m+x*x}let c=((i-e)*o+(t-n)*a)/l;c<0?c=0:c>1&&(c=1);const h=e+c*o,u=n+c*a,f=i-h,d=t-u;return f*f+d*d}function zn(i){return i?typeof i.x=="number"&&typeof i.z=="number"?{x:i.x,z:i.z}:i.pos&&typeof i.pos.x=="number"&&typeof i.pos.z=="number"?{x:i.pos.x,z:i.pos.z}:Array.isArray(i)&&i.length>=2?{x:i[0],z:i[1]}:null:null}function Fr(i){if(!Array.isArray(i)||i.length<3)return null;const t=[];for(let s=0;s<i.length;s++){const r=zn(i[s]);r&&t.push(r)}if(t.length<3)return null;const e=t[0],n=t[t.length-1];return Math.hypot(e.x-n.x,e.z-n.z)<.05&&t.pop(),t.length>=3?t:null}function ba(i){let t=1/0,e=-1/0,n=1/0,s=-1/0;for(let r=0;r<i.length;r++){const o=i[r];o.x<t&&(t=o.x),o.x>e&&(e=o.x),o.z<n&&(n=o.z),o.z>s&&(s=o.z)}return{minX:t,maxX:e,minZ:n,maxZ:s}}class U_{constructor(t,e=24){if(this.cellSize=e,this.inv=1/e,this.cells=new Map,this.items=[],!!Array.isArray(t))for(let n=0;n<t.length;n++){const s=this._normalize(t[n]);if(!s)continue;const r=this.items.length;this.items.push(s);const o=Math.floor(s.minX*this.inv),a=Math.floor(s.maxX*this.inv),l=Math.floor(s.minZ*this.inv),c=Math.floor(s.maxZ*this.inv);for(let h=o;h<=a;h++)for(let u=l;u<=c;u++){const f=`${h},${u}`;let d=this.cells.get(f);d||(d=[],this.cells.set(f,d)),d.push(r)}}}_normalize(t){if(!t)return null;if(Array.isArray(t)){const l=Fr(t);return l?{poly:l,...ba(l)}:null}const e=Fr(t.outer||t.polygon||t.poly||t.points||t.footprint),n=t.bbox||(t.min&&t.max?{minX:t.min.x,maxX:t.max.x,minZ:t.min.z,maxZ:t.max.z}:null);let s=t.minX??n?.minX,r=t.maxX??n?.maxX,o=t.minZ??n?.minZ,a=t.maxZ??n?.maxZ;if((s===void 0||r===void 0||o===void 0||a===void 0)&&e){const l=ba(e);s=l.minX,r=l.maxX,o=l.minZ,a=l.maxZ}return s===void 0||r===void 0||o===void 0||a===void 0?null:{poly:e,minX:s,maxX:r,minZ:o,maxZ:a}}containsPoint(t,e,n=0){const s=Math.max(0,n),r=s*s,o=Math.floor((t-s)*this.inv),a=Math.floor((t+s)*this.inv),l=Math.floor((e-s)*this.inv),c=Math.floor((e+s)*this.inv);for(let h=o;h<=a;h++)for(let u=l;u<=c;u++){const f=this.cells.get(`${h},${u}`);if(f)for(let d=0;d<f.length;d++){const m=this.items[f[d]];if(!(t<m.minX-s||t>m.maxX+s||e<m.minZ-s||e>m.maxZ+s)){if(!m.poly||Hn(t,e,m.poly))return!0;if(s>0){const x=m.poly;for(let g=0,p=x.length-1;g<x.length;p=g++)if(Fh(t,e,x[p].x,x[p].z,x[g].x,x[g].z)<r)return!0}}}}return!1}}function N_(i,t){const e=[],n=(s,r,o,a,l={})=>{const c=o-s,h=a-r,u=Math.hypot(c,h);if(u<.8)return;const f=l.type||l.highway||l.tags?.highway||"residential",d=Nr[f]||Nr.residential,m=l.width??(l.halfWidth?l.halfWidth*2:d.width),x=l.halfWidth??m*.5,g=l.drivable??d.drivable,p=l.sidewalk??d.sidewalk,b=l.layer??d.layer,y=l.priority??d.priority,M=c/u,P=h/u,_=-P,C=M;e.push({x1:s,z1:r,x2:o,z2:a,dx:c,dz:h,len:u,tx:M,tz:P,nx:_,nz:C,type:f,width:m,halfWidth:x,drivable:g,sidewalk:p,layer:b,priority:y,minX:Math.min(s,o)-x,maxX:Math.max(s,o)+x,minZ:Math.min(r,a)-x,maxZ:Math.max(r,a)+x})};if(Array.isArray(i?.roadSegments)&&i.roadSegments.length>0)for(let s=0;s<i.roadSegments.length;s++){const r=i.roadSegments[s];if(!r)continue;let o,a,l,c;if(typeof r.x1=="number"&&typeof r.x2=="number")o=r.x1,a=r.z1,l=r.x2,c=r.z2;else{const h=zn(r.a||r.start||r.p1),u=zn(r.b||r.end||r.p2);if(!h||!u)continue;o=h.x,a=h.z,l=u.x,c=u.z}n(o,a,l,c,r)}else if(Array.isArray(t?.roads))for(let s=0;s<t.roads.length;s++){const r=t.roads[s],o=r?.points;if(!(!Array.isArray(o)||o.length<2))for(let a=0;a<o.length-1;a++){const l=zn(o[a]),c=zn(o[a+1]);!l||!c||n(l.x,l.z,c.x,c.z,r)}}return e}class z_{constructor(t,e=28){this.segments=t,this.cellSize=e,this.inv=1/e,this.cells=new Map,this.intersections=new fi(18),this.majorIntersections=[];for(let o=0;o<t.length;o++){const a=t[o],l=Math.floor(a.minX*this.inv),c=Math.floor(a.maxX*this.inv),h=Math.floor(a.minZ*this.inv),u=Math.floor(a.maxZ*this.inv);for(let f=l;f<=c;f++)for(let d=h;d<=u;d++){const m=`${f},${d}`;let x=this.cells.get(m);x||(x=[],this.cells.set(m,x)),x.push(o)}}const n=new Map,s=(o,a)=>`${Math.round(o*.5)},${Math.round(a*.5)}`,r=(o,a,l,c,h)=>{const u=s(o,a);let f=n.get(u);f||(f={x:o,z:a,segs:[],maxPriority:0},n.set(u,f)),f.segs.push({idx:l,tx:c,tz:h});const d=t[l].priority;d>f.maxPriority&&(f.maxPriority=d)};for(let o=0;o<t.length;o++){const a=t[o];a.drivable&&(r(a.x1,a.z1,o,a.tx,a.tz),r(a.x2,a.z2,o,-a.tx,-a.tz))}n.forEach(o=>{o.segs.length>=3&&(this.intersections.add(o.x,o.z),o.maxPriority>=4&&this.majorIntersections.push(o))})}isOnRoad(t,e,n=0,s=-1,r=!1){const o=Math.max(0,n),a=Math.floor((t-o-10)*this.inv),l=Math.floor((t+o+10)*this.inv),c=Math.floor((e-o-10)*this.inv),h=Math.floor((e+o+10)*this.inv);for(let u=a;u<=l;u++)for(let f=c;f<=h;f++){const d=this.cells.get(`${u},${f}`);if(d)for(let m=0;m<d.length;m++){const x=d[m];if(x===s)continue;const g=this.segments[x];if(r&&!g.drivable||t<g.minX-o||t>g.maxX+o||e<g.minZ-o||e>g.maxZ+o)continue;const p=g.halfWidth+o;if(Fh(t,e,g.x1,g.z1,g.x2,g.z2)<p*p)return!0}}return!1}isNearIntersection(t,e,n){return this.intersections.hasNearby(t,e,n)}}function en(i){const t=[];let e=!0;for(let s=0;s<i.length;s++){const r=i[s];if(!r)continue;const o=r.index?r.toNonIndexed():r.clone();o.attributes.normal||o.computeVertexNormals(),o.attributes.uv||(e=!1),t.push(o),r!==o&&r.dispose()}for(let s=0;s<t.length;s++){const r=t[s],o=Object.keys(r.attributes);for(let a=0;a<o.length;a++){const l=o[a];l==="position"||l==="normal"||l==="uv"&&e||r.deleteAttribute(l)}}const n=t.length>0?Xa(t,!1):null;for(let s=0;s<t.length;s++)t[s].dispose();return n}function gn(i,t,e=1){const n=i.attributes.position;for(let s=0;s<n.count;s++){const r=n.getX(s),o=n.getY(s),a=n.getZ(s),l=Ne(`${e}:${Math.round(r*50)},${Math.round(o*50)},${Math.round(a*50)}`),c=(l&255)/255*2-1,h=(l>>>8&255)/255*2-1,u=(l>>>16&255)/255*2-1;n.setXYZ(s,r+c*t,o+h*t*.75,a+u*t)}return n.needsUpdate=!0,i.computeVertexNormals(),i}function Me(i,t,e,n,s={}){const r=e.length;if(r===0||!i)return null;const o=new _f(i,t,r);s.name&&(o.name=s.name),o.castShadow=!!s.castShadow,o.receiveShadow=s.receiveShadow!==!1,o.frustumCulled=!1,s.renderOrder!==void 0&&(o.renderOrder=s.renderOrder);const a=new te,l=new H,c=new ei,h=new H,u=new H(0,1,0),f=new Gt;for(let d=0;d<r;d++){const m=e[d];l.set(m.x,m.y,m.z),c.setFromAxisAngle(u,m.rotY||0),h.set(m.sx??1,m.sy??1,m.sz??1),a.compose(l,c,h),o.setMatrixAt(d,a),n&&d<n.length&&(f.setHex(n[d]),o.setColorAt(d,f))}return o.instanceMatrix.needsUpdate=!0,o.instanceColor&&(o.instanceColor.needsUpdate=!0),o.computeBoundingSphere?.(),o}function F_(){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d"),n=128*.5,s=e.createRadialGradient(n,n,0,n,n,n);s.addColorStop(0,"rgba(255, 224, 150, 0.92)"),s.addColorStop(.24,"rgba(255, 192, 102, 0.56)"),s.addColorStop(.55,"rgba(255, 155, 68, 0.18)"),s.addColorStop(.88,"rgba(255, 130, 48, 0.03)"),s.addColorStop(1,"rgba(255, 120, 40, 0.0)"),e.fillStyle=s,e.fillRect(0,0,128,128);const r=new Ri(t);return r.colorSpace=Se,r.needsUpdate=!0,r}function O_(){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d"),n=128*.46,s=128*.5,r=128*.5,o=(l,c,h=null,u=0)=>{e.beginPath();for(let f=0;f<8;f++){const d=f*Math.PI/4+Math.PI/8,m=s+Math.cos(d)*l,x=r+Math.sin(d)*l;f===0?e.moveTo(m,x):e.lineTo(m,x)}e.closePath(),e.fillStyle=c,e.fill(),h&&(e.strokeStyle=h,e.lineWidth=u,e.stroke())};e.clearRect(0,0,128,128),o(n,"#c91f26","#ffffff",5.5),o(n-7,"#c91f26"),e.fillStyle="#ffffff",e.font="bold 38px sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText("DUR",s,r+2);const a=new Ri(t);return a.colorSpace=Se,a.needsUpdate=!0,a}function B_(){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d");e.clearRect(0,0,128,128),e.beginPath(),e.moveTo(14,20),e.lineTo(114,20),e.lineTo(64,110),e.closePath(),e.lineJoin="round",e.fillStyle="#f5f4f0",e.fill(),e.strokeStyle="#d1262c",e.lineWidth=14,e.stroke();const n=new Ri(t);return n.colorSpace=Se,n.needsUpdate=!0,n}function k_(i="50"){const e=document.createElement("canvas");e.width=128,e.height=128;const n=e.getContext("2d"),s=128*.5,r=128*.5;n.clearRect(0,0,128,128),n.beginPath(),n.arc(s,r,128*.44,0,Math.PI*2),n.fillStyle="#f6f5f2",n.fill(),n.lineWidth=14,n.strokeStyle="#cf242b",n.stroke(),n.fillStyle="#181b20",n.font="bold 54px sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText(i,s,r+3);const o=new Ri(e);return o.colorSpace=Se,o.needsUpdate=!0,o}function G_(){const i=new ce(.155,.19,.42,7);i.translate(0,.14,0);const t=new ce(.062,.11,6.05,7);t.translate(0,3.02,0);const e=new vh([new H(0,5.88,0),new H(0,6.22,.36),new H(0,6.5,.92),new H(0,6.56,1.48)]),n=new Ga(e,7,.048,6,!1),s=new fe(.3,.11,.62);s.translate(0,6.56,1.56);const r=new fe(.34,.05,.44);r.translate(0,6.62,1.46);const o=en([i,t,n,s,r]),a=new Nn(.14,8,6);a.scale(.85,.36,1.65),a.translate(0,6.49,1.6);const l=new vn(7.2,7.2);return l.rotateX(-Math.PI/2),l.translate(0,.03,1.55),{poleGeo:o,bulbGeo:a,haloGeo:l}}function H_(){const i=new ce(.14,.27,2.75,6);i.translate(0,1.25,0);const t=new ce(.06,.12,1.35,5);t.rotateZ(.48),t.translate(-.28,2.65,.1);const e=new ce(.055,.11,1.25,5);e.rotateZ(-.42),e.rotateX(.28),e.translate(.24,2.72,-.14);const n=en([i,t,e]),s=new Un(1.75,1);s.scale(1.08,.8,1.02),s.translate(0,4.1,0),gn(s,.18,11);const r=new Un(1.25,1);r.scale(1.05,.78,.96),r.translate(-1.05,3.65,.52),gn(r,.15,23);const o=new Un(1.18,1);o.scale(1.02,.76,1.06),o.translate(.95,3.55,-.45),gn(o,.15,37);const a=new Un(1.05,0);a.scale(1.1,.72,1.05),a.translate(.18,4.95,.28),gn(a,.14,53);const l=en([s,r,o,a]);return{trunkGeo:n,canopyGeo:l}}function V_(){const i=new ce(.11,.17,1.65,5);i.translate(0,.75,0);const t=new xn(.92,3.6,7);t.scale(1,1,.96),t.translate(0,3.05,0),gn(t,.08,61);const e=new xn(.84,4.4,7);e.translate(.03,4.85,-.02),gn(e,.07,73);const n=new xn(.56,3.2,6);n.translate(-.02,6.75,.02),gn(n,.05,89);const s=en([t,e,n]);return{trunkGeo:i,canopyGeo:s}}function W_(){const i=new Un(.58,0);i.scale(1.18,.72,1.04),i.translate(0,.34,0),gn(i,.08,101);const t=new Un(.42,0);t.scale(1.1,.68,1.08),t.translate(.38,.25,.18),gn(t,.06,109);const e=new Un(.38,0);return e.scale(1.06,.66,.98),e.translate(-.34,.24,-.14),gn(e,.06,113),en([i,t,e])}function X_(){const i=new Qn;i.moveTo(-2.08,.28),i.lineTo(2.04,.28),i.quadraticCurveTo(2.16,.36,2.15,.56),i.lineTo(2.08,.76),i.quadraticCurveTo(1.88,.87,1.24,.92),i.lineTo(.84,.95),i.lineTo(-1.98,.95),i.quadraticCurveTo(-2.14,.84,-2.14,.58),i.lineTo(-2.08,.28);const t=new fs(i,{depth:1.66,bevelEnabled:!0,bevelSegments:2,steps:1,bevelSize:.07,bevelThickness:.06});t.translate(0,0,-.83),t.rotateY(-Math.PI/2);const e=new fe(1.42,.09,1.72);e.translate(0,1.4,-.22);const n=en([t,e]),s=new Qn;s.moveTo(-1.46,.91),s.lineTo(1.12,.91),s.lineTo(.56,1.38),s.lineTo(-1.02,1.38),s.closePath();const r=new fs(s,{depth:1.44,bevelEnabled:!0,bevelSegments:1,steps:1,bevelSize:.03,bevelThickness:.03});r.translate(0,0,-.72),r.rotateY(-Math.PI/2);const a=[[-.82,.31,1.32],[.82,.31,1.32],[-.82,.31,-1.28],[.82,.31,-1.28]].map(([x,g,p])=>{const b=new ce(.31,.31,.24,10);return b.rotateZ(Math.PI/2),b.translate(x,g,p),b}),l=en(a),c=new fe(.42,.1,.07);c.translate(-.56,.78,-2.18);const h=new fe(.42,.1,.07);h.translate(.56,.78,-2.18);const u=en([c,h]),f=new fe(.36,.09,.07);f.translate(-.58,.68,2.2);const d=new fe(.36,.09,.07);d.translate(.58,.68,2.2);const m=en([f,d]);return{bodyGeo:n,cabinGeo:r,wheelsGeo:l,taillightsGeo:u,headlightsGeo:m}}function q_(){const i=new fe(1.75,.045,.15);i.translate(0,.46,.14);const t=new fe(1.75,.045,.15);t.translate(0,.46,-.05);const e=new fe(1.75,.045,.15);e.translate(0,.46,-.22);const n=new fe(1.75,.14,.045);n.rotateX(-.22),n.translate(0,.7,-.28);const s=new fe(1.75,.14,.045);s.rotateX(-.22),s.translate(0,.87,-.32);const r=en([i,t,e,n,s]),o=[];for(const l of[-.74,.74]){const c=new fe(.06,.46,.06);c.translate(l,.22,.16);const h=new fe(.06,.9,.06);h.rotateX(-.14),h.translate(l,.43,-.24);const u=new fe(.06,.055,.48);u.translate(l,.42,-.02),o.push(c,h,u)}const a=en(o);return{woodGeo:r,frameGeo:a}}function Y_(){const i=new ce(.24,.2,.82,8);i.translate(0,.4,0);const t=new ce(.265,.26,.08,8);t.translate(0,.82,0);const e=new ce(.18,.25,.08,8);return e.translate(0,.9,0),en([i,t,e])}function Z_(){const i=new ce(.032,.038,2.6,6);i.translate(0,1.24,0);const t=new vn(.68,.68);return t.translate(0,2.48,.05),{poleGeo:i,plateGeo:t}}function j_(i){const t=[i?.landuses,i?.landuse,i?.areas,i?.parks,i?.greens],e=[],n=new Set;for(let s=0;s<t.length;s++){const r=t[s];if(Array.isArray(r))for(let o=0;o<r.length;o++){const a=r[o];if(!a||n.has(a))continue;n.add(a);const l=Fr(a.points||a.polygon||a.poly);if(!l)continue;const c=Ei(l);if(c<25)continue;const h=a.tags||{},u=String(a.type||a.kind||a.category||h.landuse||h.leisure||h.natural||h.amenity||"").toLowerCase(),f=new Set(["park","grass","forest","wood","meadow","cemetery","playground","school","garden","orchard","scrub","heath","grassland","greenfield","recreation_ground","place_of_worship"]),d=f.has(u)?u:f.has(h.landuse)?h.landuse:f.has(h.leisure)?h.leisure:f.has(h.natural)?h.natural:f.has(h.amenity)?h.amenity:null;if(!d)continue;const m=Array.isArray(a.holes)?a.holes.map(Fr).filter(Boolean):[];e.push({poly:l,holes:m,area:c,bbox:ba(l),kind:d})}}return e}function To(i,t,e){if(!Hn(i,t,e.poly))return!1;for(let n=0;n<e.holes.length;n++)if(Hn(i,t,e.holes[n]))return!1;return!0}function K_({osmData:i={},mapData:t={},buildingColliders:e=[],spawnPos:n=null,scene:s=null}={}){const r=We(Ne("haci-osman-street-props-v1")),o=new un;o.name="StreetPropsGroup";const a=new U_(e),l=N_(t,i),c=new z_(l),h=n?.x??0,u=n?.z??0,f=!!(n&&typeof n.x=="number"&&typeof n.z=="number"),d=(U,v)=>f?Math.hypot(U-h,v-u):1/0,m=new fi(18),x=new fi(12),g=new fi(14),p=new fi(12),b=new fi(10),y=new fi(16),M=[],P=[],_=[],C=[],L=[],E=[],w=[],D=[],W=[],G=[],F=[],N=[],I=[],J=[],k=[],$=()=>P.length+C.length,et=U=>U[Math.floor(r()*U.length)];for(let U=0;U<l.length&&M.length<ye.lamps;U++){const v=l[U];if(!v.drivable||!v.sidewalk||v.len<18)continue;const ot=v.priority>=7?34:31,V=Math.floor((v.len-10)/ot)+1,B=v.halfWidth+.55;for(let A=0;A<V&&M.length<ye.lamps;A++){const Y=V===1?v.len*.5:6+A/(V-1)*(v.len-12),K=(A+U)%2===0?1:-1,T=v.x1+v.tx*Y+v.nx*B*K,S=v.z1+v.tz*Y+v.nz*B*K;if(m.hasNearby(T,S,14)||a.containsPoint(T,S,.7)||c.isOnRoad(T,S,.15,U,!0))continue;const z=-v.nx*K,O=-v.nz*K,Z=Math.atan2(z,O);M.push({x:T,y:Vt.sidewalk,z:S,rotY:Z,sx:1,sy:1,sz:1}),m.add(T,S)}}if(Array.isArray(i?.lamps))for(let U=0;U<i.lamps.length&&M.length<ye.lamps;U++){const v=zn(i.lamps[U]);v&&(m.hasNearby(v.x,v.z,8)||a.containsPoint(v.x,v.z,.6)||c.isOnRoad(v.x,v.z,.1,-1,!0)||(M.push({x:v.x,y:Vt.sidewalk,z:v.z,rotY:r()*Math.PI*2,sx:1,sy:1,sz:1}),m.add(v.x,v.z)))}const st=(U,v,ot=!1,V=.75,B=1.55,A=Vt.landuseAccent,Y=4.2,K=1)=>{if($()>=ws||d(U,v)<10||x.hasNearby(U,v,Y)||a.containsPoint(U,v,1.3)||c.isOnRoad(U,v,K))return!1;if(ot&&C.length<ye.cypressTrees){const z=.78+r()*.58;return C.push({x:U,y:A,z:v,rotY:r()*Math.PI*2,sx:z*(.9+r()*.2),sy:z*(.9+r()*.3),sz:z*(.9+r()*.2)}),L.push(et(L_)),x.add(U,v),!0}if(P.length>=ye.broadleafTrees)return!1;const S=V+r()*(B-V);return P.push({x:U,y:A,z:v,rotY:r()*Math.PI*2,sx:S*(.88+r()*.24),sy:S*(.85+r()*.32),sz:S*(.88+r()*.24)}),_.push(et(P_)),x.add(U,v),!0},xt=(U,v,ot=Vt.landuseAccent)=>{if(E.length>=ye.bushes||d(U,v)<8||a.containsPoint(U,v,.8)||c.isOnRoad(U,v,.6))return!1;const V=.75+r()*.85;return E.push({x:U,y:ot,z:v,rotY:r()*Math.PI*2,sx:V*(.9+r()*.25),sy:V*(.75+r()*.35),sz:V*(.9+r()*.25)}),w.push(et(D_)),!0};if(Array.isArray(i?.trees))for(let U=0;U<i.trees.length;U++){const v=i.trees[U],ot=zn(v);if(!ot)continue;const V=String(v?.tags?.species||v?.tags?.taxon||v?.tags?.leaf_type||"").toLowerCase(),B=V.includes("cupressus")||V.includes("cypress")||V.includes("servi")||r()<.12;st(ot.x,ot.z,B,.85,1.48,Vt.landuseBase,3,.5)}for(let U=0;U<l.length&&$()<ws;U++){const v=l[U];if(!v.drivable||!v.sidewalk||v.len<22||!(v.type==="trunk"||v.type==="primary"||v.type==="secondary"||v.type==="tertiary"||v.type==="residential"&&v.width>=7))continue;const V=v.priority>=7?24:29,B=v.halfWidth+1.18,A=Math.floor((v.len-12)/V)+1;for(let Y=0;Y<A&&$()<ws;Y++){const K=A===1?v.len*.5:8+Y/(A-1)*(v.len-16);for(const T of[1,-1]){if(v.type==="residential"&&r()>.55)continue;const S=v.x1+v.tx*K+v.nx*B*T,z=v.z1+v.tz*K+v.nz*B*T;if(m.hasNearby(S,z,4.8)||c.isNearIntersection(S,z,11))continue;const O=v.priority>=7&&r()<.1;st(S,z,O,.78,1.24,Vt.sidewalk,8.5,.65)}}}const rt=j_(i),j={park:0,garden:1,cemetery:2,place_of_worship:3,playground:4,school:5,orchard:6,forest:7,wood:8,grass:9,meadow:10,scrub:11,heath:12,grassland:13};rt.sort((U,v)=>(j[U.kind]??20)-(j[v.kind]??20));for(let U=0;U<rt.length;U++){const v=rt[U];let ot=.0045,V=90,B=.1,A=Math.min(28,Math.floor(v.area*.0032)),Y=6.2;v.kind==="forest"||v.kind==="wood"?(ot=.0068,V=120,B=.08,Y=5.4,A=Math.min(32,Math.floor(v.area*.0035))):v.kind==="park"||v.kind==="garden"?(ot=.0055,V=60,B=.22,Y=6.5,A=Math.min(26,Math.floor(v.area*.0045))):v.kind==="cemetery"||v.kind==="place_of_worship"?(ot=.0055,V=45,B=.65,Y=5.2,A=Math.min(14,Math.floor(v.area*.002))):v.kind==="orchard"?(ot=.0065,V=55,B=.02,Y=5.6):v.kind==="school"||v.kind==="playground"?(ot=.0028,V=20,B=.18,Y=8,A=Math.min(12,Math.floor(v.area*.0022))):(v.kind==="scrub"||v.kind==="heath")&&(ot=.0022,V=40,B=.06,Y=7.8,A=Math.min(30,Math.floor(v.area*.0055)));const K=Math.min(V,Math.max(1,Math.floor(v.area*ot))),{minX:T,maxX:S,minZ:z,maxZ:O}=v.bbox,Z=S-T,Q=O-z;if($()<ws){let pt=0;const ft=K*7;for(let gt=0;gt<ft&&pt<K&&$()<ws;gt++){const Pt=T+r()*Z,ut=z+r()*Q;if(!To(Pt,ut,v))continue;const yt=r()<B;st(Pt,ut,yt,.78,1.55,Vt.landuseAccent,Y,1.4)&&pt++}}if(E.length<ye.bushes&&A>0){let pt=0;const ft=A*6;for(let gt=0;gt<ft&&pt<A&&E.length<ye.bushes;gt++){const Pt=T+r()*Z,ut=z+r()*Q;To(Pt,ut,v)&&xt(Pt,ut,Vt.landuseAccent)&&pt++}}if((v.kind==="park"||v.kind==="garden"||v.kind==="playground")&&G.length<ye.benches&&v.area>160){const pt=Math.min(6,Math.max(1,Math.floor(v.area/650))),ft=xi(v.poly);let gt=0;for(let Pt=0;Pt<pt*8&&gt<pt&&G.length<ye.benches;Pt++){const ut=T+r()*Z,yt=z+r()*Q;if(!To(ut,yt,v)||d(ut,yt)<8||p.hasNearby(ut,yt,9)||a.containsPoint(ut,yt,1.4)||c.isOnRoad(ut,yt,1.2))continue;const St=Math.atan2(ft.x-ut,ft.z-yt)+(r()-.5)*.5;if(G.push({x:ut,y:Vt.landuseAccent,z:yt,rotY:St,sx:1,sy:1,sz:1}),p.add(ut,yt),gt++,F.length<ye.bins&&r()<.6){const bt=Math.cos(St),Tt=-Math.sin(St),Ut=ut+bt*1.45,Ft=yt+Tt*1.45;!b.hasNearby(Ut,Ft,6)&&!a.containsPoint(Ut,Ft,.8)&&!c.isOnRoad(Ut,Ft,.5)&&(F.push({x:Ut,y:Vt.landuseAccent,z:Ft,rotY:0,sx:1,sy:1,sz:1}),b.add(Ut,Ft))}}}}const q=new Set(["residential","unclassified","tertiary","secondary"]),ct=[];for(let U=0;U<l.length;U++){const v=l[U];v.drivable&&q.has(v.type)&&v.len>=32&&ct.push(U)}for(let U=ct.length-1;U>0;U--){const v=Math.floor(r()*(U+1)),ot=ct[U];ct[U]=ct[v],ct[v]=ot}for(let U=0;U<ct.length&&D.length<ye.parkedCars;U++){const v=ct[U],ot=l[v],V=ot.width<8.4,B=Math.max(1.2,ot.halfWidth-1.12),A=V?[r()<.5?1:-1]:[1,-1];for(let Y=0;Y<A.length&&D.length<ye.parkedCars;Y++){const K=A[Y];let T=14+r()*8;const S=ot.len-14;for(;T<S&&D.length<ye.parkedCars;){if(r()<.36){T+=6.5+r()*9;continue}const z=ot.x1+ot.tx*T+ot.nx*B*K,O=ot.z1+ot.tz*T+ot.nz*B*K,Z=V?9.5:7;if(d(z,O)>=20&&!c.isNearIntersection(z,O,20)&&!g.hasNearby(z,O,Z)&&!a.containsPoint(z,O,1.35)&&!c.isOnRoad(z,O,.3,v,!0)){const Q=K>=0?1:-1,pt=Math.atan2(ot.tx*Q,ot.tz*Q);D.push({x:z,y:ot.layer,z:O,rotY:pt,sx:1,sy:1,sz:1}),W.push(et(I_)),g.add(z,O)}T+=6.2+r()*4.8}}}if(Array.isArray(i?.benches))for(let U=0;U<i.benches.length&&G.length<ye.benches;U++){const v=zn(i.benches[U]);!v||d(v.x,v.z)<8||p.hasNearby(v.x,v.z,3)||a.containsPoint(v.x,v.z,.9)||c.isOnRoad(v.x,v.z,.5)||(G.push({x:v.x,y:Vt.landuseAccent,z:v.z,rotY:r()*Math.PI*2,sx:1,sy:1,sz:1}),p.add(v.x,v.z))}for(let U=0;U<l.length&&G.length<ye.benches;U++){const v=l[U];if(!v.drivable||!v.sidewalk||v.priority<7||v.len<42||r()>.35)continue;const ot=v.len*(.35+r()*.3),V=r()<.5?1:-1,B=v.halfWidth+1.5,A=v.x1+v.tx*ot+v.nx*B*V,Y=v.z1+v.tz*ot+v.nz*B*V;if(d(A,Y)<10||p.hasNearby(A,Y,28)||m.hasNearby(A,Y,2.6)||x.hasNearby(A,Y,2.4)||a.containsPoint(A,Y,1.2)||c.isOnRoad(A,Y,.6,U))continue;const K=Math.atan2(-v.nx*V,-v.nz*V);if(G.push({x:A,y:Vt.sidewalk,z:Y,rotY:K,sx:1,sy:1,sz:1}),p.add(A,Y),F.length<ye.bins){const T=A+v.tx*1.6,S=Y+v.tz*1.6;!b.hasNearby(T,S,8)&&!a.containsPoint(T,S,.8)&&!c.isOnRoad(T,S,.4,U)&&(F.push({x:T,y:Vt.sidewalk,z:S,rotY:0,sx:1,sy:1,sz:1}),b.add(T,S))}}const it=[];Array.isArray(i?.busStops)&&it.push(...i.busStops),Array.isArray(i?.crossings)&&it.push(...i.crossings);for(let U=0;U<it.length&&F.length<ye.bins;U++){const v=zn(it[U]);if(!v)continue;const ot=r()*Math.PI*2,V=v.x+Math.cos(ot)*3.8,B=v.z+Math.sin(ot)*3.8;b.hasNearby(V,B,8)||a.containsPoint(V,B,.8)||c.isOnRoad(V,B,.3,-1,!0)||(F.push({x:V,y:Vt.sidewalk,z:B,rotY:0,sx:1,sy:1,sz:1}),b.add(V,B))}const wt=c.majorIntersections;for(let U=0;U<wt.length&&N.length<ye.signs;U++){const v=wt[U],ot=Math.min(2,v.segs.length);for(let V=0;V<ot&&N.length<ye.signs;V++){const B=v.segs[V],A=l[B.idx];if(!A||!A.sidewalk||A.len<16)continue;const Y=v.x+B.tx*8.5,K=v.z+B.tz*8.5,T=B.tz,S=-B.tx,z=A.halfWidth+.52,O=Y+T*z,Z=K+S*z;if(d(O,Z)<8||y.hasNearby(O,Z,9)||a.containsPoint(O,Z,.6)||c.isOnRoad(O,Z,.25,B.idx,!0))continue;const Q=Math.atan2(B.tx,B.tz),pt={x:O,y:Vt.sidewalk,z:Z,rotY:Q,sx:1,sy:1,sz:1};N.push(pt),y.add(O,Z);const ft=r();A.priority>=7&&ft<.45?k.push(pt):ft<.52?I.push(pt):J.push(pt)}}const Mt=U=>U?(o.add(U),!0):!1;let _t=0;if(M.length>0){const{poleGeo:U,bulbGeo:v,haloGeo:ot}=G_(),V=new kt({color:2501171,roughness:.5,metalness:.72}),B=new kt({color:16770224,emissive:new Gt(zr.lampGlow),emissiveIntensity:2.3,roughness:.2,toneMapped:!1}),A=F_(),Y=new Si({map:A,color:16762995,transparent:!0,opacity:.3,blending:Us,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});Mt(Me(U,V,M,null,{name:"LampPoles",castShadow:!1,receiveShadow:!0}))&&_t++,Mt(Me(v,B,M,null,{name:"LampBulbs",castShadow:!1,receiveShadow:!1}))&&_t++,Mt(Me(ot,Y,M,null,{name:"LampHalos",castShadow:!1,receiveShadow:!1,renderOrder:2}))&&_t++}const Rt=new kt({color:5850679,roughness:.92,metalness:0});if(P.length>0){const{trunkGeo:U,canopyGeo:v}=H_(),ot=new kt({color:16777215,roughness:.86,metalness:.02});Mt(Me(U,Rt,P,null,{name:"BroadleafTrunks",castShadow:!0,receiveShadow:!0}))&&_t++,Mt(Me(v,ot,P,_,{name:"BroadleafCanopies",castShadow:!0,receiveShadow:!0}))&&_t++}if(C.length>0){const{trunkGeo:U,canopyGeo:v}=V_(),ot=new kt({color:16777215,roughness:.88,metalness:.02});Mt(Me(U,Rt,C,null,{name:"CypressTrunks",castShadow:!0,receiveShadow:!0}))&&_t++,Mt(Me(v,ot,C,L,{name:"CypressCanopies",castShadow:!0,receiveShadow:!0}))&&_t++}if(E.length>0){const U=W_(),v=new kt({color:16777215,roughness:.9,metalness:0});Mt(Me(U,v,E,w,{name:"Bushes",castShadow:!1,receiveShadow:!0}))&&_t++}if(D.length>0){const{bodyGeo:U,cabinGeo:v,wheelsGeo:ot,taillightsGeo:V,headlightsGeo:B}=X_(),A=new kt({color:16777215,roughness:.3,metalness:.62,envMapIntensity:1.15}),Y=new kt({color:1779254,roughness:.12,metalness:.85,envMapIntensity:1.4}),K=new kt({color:1908516,roughness:.88,metalness:.14}),T=new kt({color:12067362,emissive:9378330,emissiveIntensity:.75,roughness:.25}),S=new kt({color:15328472,emissive:3879716,emissiveIntensity:.35,roughness:.18,metalness:.7});Mt(Me(U,A,D,W,{name:"ParkedCarBodies",castShadow:!0,receiveShadow:!0}))&&_t++,Mt(Me(v,Y,D,null,{name:"ParkedCarGlass",castShadow:!1,receiveShadow:!0}))&&_t++,Mt(Me(ot,K,D,null,{name:"ParkedCarWheels",castShadow:!1,receiveShadow:!0}))&&_t++,Mt(Me(V,T,D,null,{name:"ParkedCarTaillights",castShadow:!1,receiveShadow:!1}))&&_t++,Mt(Me(B,S,D,null,{name:"ParkedCarHeadlights",castShadow:!1,receiveShadow:!1}))&&_t++}if(G.length>0){const{woodGeo:U,frameGeo:v}=q_(),ot=new kt({color:8147767,roughness:.86,metalness:.02}),V=new kt({color:2369584,roughness:.55,metalness:.7});Mt(Me(U,ot,G,null,{name:"BenchWood",castShadow:!1,receiveShadow:!0}))&&_t++,Mt(Me(v,V,G,null,{name:"BenchFrames",castShadow:!1,receiveShadow:!0}))&&_t++}if(F.length>0){const U=Y_(),v=new kt({color:2899766,roughness:.65,metalness:.35});Mt(Me(U,v,F,null,{name:"TrashBins",castShadow:!1,receiveShadow:!0}))&&_t++}if(N.length>0){const{poleGeo:U,plateGeo:v}=Z_(),ot=new kt({color:9344415,roughness:.42,metalness:.75});Mt(Me(U,ot,N,null,{name:"SignPoles",castShadow:!1,receiveShadow:!0}))&&_t++;const V=B=>new kt({map:B,transparent:!0,alphaTest:.35,side:Qe,roughness:.4,metalness:.15});I.length>0&&Mt(Me(v,V(O_()),I,null,{name:"SignPlatesStop",castShadow:!1,receiveShadow:!0}))&&_t++,J.length>0&&Mt(Me(v,V(B_()),J,null,{name:"SignPlatesYield",castShadow:!1,receiveShadow:!0}))&&_t++,k.length>0&&Mt(Me(v,V(k_("50")),k,null,{name:"SignPlatesSpeed50",castShadow:!1,receiveShadow:!0}))&&_t++}s&&s.add(o);const dt={lamps:M.length,trees:$(),bushes:E.length,parkedCars:D.length,benches:G.length,bins:F.length,signs:N.length,drawCalls:_t};return{group:o,stats:dt}}const Oh={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class ms{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const $_=new Va(-1,1,1,-1,0,1);class J_ extends Ae{constructor(){super(),this.setAttribute("position",new Jt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Jt([0,2,0,0,2,0],2))}}const Q_=new J_;class qa{constructor(t){this._mesh=new Xt(Q_,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,$_)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class tx extends ms{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Ie?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=zs.clone(t.uniforms),this.material=new Ie({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new qa(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Dc extends ms{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class ex extends ms{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class nx{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new vt);this._width=n.width,this._height=n.height,e=new fn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:On}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new tx(Oh),this.copyPass.material.blending=Fn,this.clock=new rd}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Dc!==void 0&&(o instanceof Dc?n=!0:o instanceof ex&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new vt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class ix extends ms{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Gt}render(t,e,n){const s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}}const sx={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Gt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class ds extends ms{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new vt(t.x,t.y):new vt(256,256),this.clearColor=new Gt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new fn(r,o,{type:On}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const f=new fn(r,o,{type:On});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const d=new fn(r,o,{type:On});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}const a=sx;this.highPassUniforms=zs.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ie({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new vt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=Oh;this.copyUniforms=zs.clone(h.uniforms),this.blendMaterial=new Ie({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Us,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Gt,this.oldClearAlpha=1,this.basic=new Si,this.fsQuad=new qa(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new vt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=ds.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=ds.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeparableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Ie({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new vt(.5,.5)},direction:{value:new vt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new Ie({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}ds.BlurDirectionX=new vt(1,0);ds.BlurDirectionY=new vt(0,1);const rx={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class ox extends ms{constructor(){super();const t=rx;this.uniforms=zs.clone(t.uniforms),this.material=new $f({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new qa(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ne.getTransfer(this._outputColorSpace)===ae&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Vc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Wc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Xc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ea?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Yc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Zc?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===qc&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const ax=245,lx=9.5,Es=130,Ao=2048,Ic=280,cx=`
  varying vec3 vWorldDir;
  void main() {
    vWorldDir = position;
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPosition;
  }
`,hx=`
  precision highp float;

  varying vec3 vWorldDir;

  uniform vec3 uSunDir;
  uniform float uTime;
  uniform vec3 uHorizonColor;
  uniform vec3 uCoralColor;
  uniform vec3 uMauveColor;
  uniform vec3 uZenithColor;
  uniform vec3 uGroundBounceColor;
  uniform vec3 uSunColor;
  uniform float uEnableClouds;

  // Lightweight value noise + fBM for wispy twilight clouds
  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float noise2(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float amp = 0.5;
    mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
    for (int i = 0; i < 4; i++) {
      v += amp * noise2(p);
      p = rot * p * 2.04 + vec2(13.7, 9.2);
      amp *= 0.5;
    }
    return v;
  }

  void main() {
    vec3 dir = normalize(vWorldDir);
    float y = dir.y;
    float elev = clamp(y, 0.0, 1.0);

    // Multi-stop sunset vertical gradient
    vec3 sky = mix(uHorizonColor, uCoralColor, smoothstep(0.0, 0.14, elev));
    sky = mix(sky, uMauveColor, smoothstep(0.11, 0.36, elev));
    sky = mix(sky, uZenithColor, smoothstep(0.28, 0.72, elev));

    // Subtle below-horizon warm-to-deep transition for PMREM & far edges
    float below = smoothstep(0.0, -0.25, y);
    sky = mix(sky, uGroundBounceColor, below);

    // Broad warm glow along the horizon toward the sun azimuth
    vec2 horizDir = normalize(dir.xz + vec2(1e-5));
    vec2 horizSun = normalize(uSunDir.xz + vec2(1e-5));
    float azGlow = pow(max(dot(horizDir, horizSun), 0.0), 3.2);
    float bandMask = exp(-abs(y) * 5.8);
    sky += uHorizonColor * azGlow * bandMask * 0.42;

    // Mie-like scattering halo around the sun
    float sunDot = dot(dir, normalize(uSunDir));
    float wideScatter = pow(max(sunDot, 0.0), 7.5);
    float innerHalo = pow(max(sunDot, 0.0), 72.0);
    float coreGlow = pow(max(sunDot, 0.0), 420.0);

    float aboveMask = smoothstep(-0.04, 0.03, y);
    sky += vec3(1.0, 0.54, 0.24) * wideScatter * 0.36 * aboveMask;
    sky += uSunColor * innerHalo * 0.85 * aboveMask;
    sky += vec3(1.0, 0.91, 0.72) * coreGlow * 1.15 * aboveMask;

    // Subtle wispy high-altitude twilight clouds
    if (uEnableClouds > 0.5 && y > 0.015) {
      vec2 cloudUv = dir.xz / (y + 0.19);
      float drift = uTime * 0.0085;
      vec2 uv1 = cloudUv * 1.15 + vec2(drift, drift * 0.35);
      vec2 uv2 = cloudUv * 2.35 + vec2(-drift * 0.6, drift * 0.45);

      float c1 = fbm(uv1);
      float c2 = fbm(uv2);
      float wisps = smoothstep(0.47, 0.80, c1 * 0.72 + c2 * 0.36);

      // Fade clouds gently near horizon and straight overhead
      float cloudMask = smoothstep(0.02, 0.16, y) * (1.0 - smoothstep(0.68, 0.98, y));
      float density = wisps * cloudMask * 0.58;

      // Lit warm gold/coral near the sun, dusty violet-slate opposite the sun
      float sunBias = pow(max(sunDot, 0.0), 2.4);
      float edgeLit = smoothstep(0.45, 0.70, c1) * (1.0 - smoothstep(0.68, 0.95, c1));
      vec3 cloudShadow = vec3(0.24, 0.17, 0.30);
      vec3 cloudWarm = mix(vec3(0.92, 0.43, 0.32), vec3(1.28, 0.76, 0.42), sunBias);
      vec3 cloudColor = mix(cloudShadow, cloudWarm, clamp(sunBias * 0.85 + edgeLit * 0.38, 0.0, 1.0));
      cloudColor += uSunColor * pow(max(sunDot, 0.0), 10.0) * edgeLit * 0.55;

      sky = mix(sky, cloudColor, density);
    }

    // Crisp bright sun disc (> 1.0 HDR so UnrealBloomPass adds a soft cinematic halo)
    float sunDisc = smoothstep(0.99915, 0.99958, sunDot) * aboveMask;
    sky += vec3(3.4, 2.65, 1.75) * sunDisc;

    // Tiny dither to eliminate 8-bit gradient banding
    float dither = (hash21(gl_FragCoord.xy) - 0.5) * 0.004;
    sky = max(sky + dither, vec3(0.0));

    gl_FragColor = vec4(sky, 1.0);
  }
`;function Uc(i,t=!0){return new Ie({vertexShader:cx,fragmentShader:hx,side:Be,depthWrite:!1,fog:!1,uniforms:{uSunDir:{value:i.clone().normalize()},uTime:{value:0},uHorizonColor:{value:new Gt("#ffae66")},uCoralColor:{value:new Gt("#ea775b")},uMauveColor:{value:new Gt("#7d4e6f")},uZenithColor:{value:new Gt("#182246")},uGroundBounceColor:{value:new Gt("#3b2824")},uSunColor:{value:new Gt(zr.sun)},uEnableClouds:{value:t?1:0}}})}function ux(i){const t=i.clone().normalize(),e=Math.abs(t.y)>.95?new H(0,0,1):new H(0,1,0),n=new H().crossVectors(e,t).normalize(),s=new H().crossVectors(t,n).normalize();return{forward:t,right:n,up:s}}function fx(i,t,e){i.toneMapping=Ea,i.toneMappingExposure=1.08,i.shadowMap.enabled=!0,i.shadowMap.type=Gc,i.outputColorSpace=Se;const n=_n.degToRad(ax),s=_n.degToRad(lx),r=new H(Math.sin(n)*Math.cos(s),Math.sin(s),-Math.cos(n)*Math.cos(s)).normalize(),o=ux(r),a=Es*2/Ao;t.fog=new Na(14058844,62e-5),t.background=new Gt("#2a243e");const l=new Nn(4800,48,32),c=Uc(r,!0),h=new Xt(l,c);h.name="SunsetSkyDome",h.frustumCulled=!1,h.renderOrder=-1e3,t.add(h);const u=new xa(i);u.compileEquirectangularShader();const f=new _h,d=new Nn(100,32,20),m=Uc(r,!1),x=new Xt(d,m);f.add(x);const g=u.fromScene(f,.04);t.environment=g.texture,d.dispose(),m.dispose(),u.dispose();const p=new Il(16758892,3.1);p.name="SunsetKeyLight",p.castShadow=!0,p.shadow.mapSize.set(Ao,Ao),p.shadow.camera.left=-Es,p.shadow.camera.right=Es,p.shadow.camera.top=Es,p.shadow.camera.bottom=-Es,p.shadow.camera.near=10,p.shadow.camera.far=620,p.shadow.bias=-4e-4,p.shadow.normalBias=.04,p.position.copy(r).multiplyScalar(Ic),p.target.position.set(0,0,0),t.add(p),t.add(p.target);const b=new Il(7241141,.45);b.name="TwilightFillLight",b.castShadow=!1,b.position.set(-r.x,.45,-r.z).normalize().multiplyScalar(220),t.add(b);const y=new td(zr.hemiSky,zr.hemiGround,.95);y.name="SunsetHemiLight",t.add(y);const M=i.getSize(new vt),P=Math.max(1,M.x||window.innerWidth),_=Math.max(1,M.y||window.innerHeight),C=new nx(i);C.setPixelRatio(i.getPixelRatio()),C.setSize(P,_);const L=new ix(t,e);C.addPass(L);const E=new ds(new vt(P,_),.3,.42,.85);C.addPass(E);const w=new ox;C.addPass(w);const D=new H,W=new H;function G(I,J=0){if(e&&h.position.copy(e.position),c.uniforms.uTime.value=J,I){D.set(I.x||0,I.y||0,I.z||0);const k=Math.round(D.dot(o.right)/a)*a,$=Math.round(D.dot(o.up)/a)*a,et=D.dot(o.forward);W.set(0,0,0).addScaledVector(o.right,k).addScaledVector(o.up,$).addScaledVector(o.forward,et),p.target.position.copy(W),p.position.copy(W).addScaledVector(r,Ic),p.target.updateMatrixWorld()}}function F(I,J){const k=Math.max(1,I),$=Math.max(1,J);C.setPixelRatio(i.getPixelRatio()),C.setSize(k,$),E.resolution.set(k,$)}function N(){t.remove(h),t.remove(p),t.remove(p.target),t.remove(b),t.remove(y),t.environment===g.texture&&(t.environment=null),l.dispose(),c.dispose(),g.dispose(),E.dispose?.(),w.dispose?.(),C.dispose?.()}return{composer:C,sunLight:p,hemiLight:y,skyMesh:h,sunDirection:r,update:G,resize:F,dispose:N}}const Nc={type:"change"},Ya={type:"start"},Bh={type:"end"},vr=new ch,zc=new $n,dx=Math.cos(70*_n.DEG2RAD),we=new H,He=2*Math.PI,le={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Co=1e-6;class px extends od{constructor(t,e=null){super(t,e),this.state=le.NONE,this.enabled=!0,this.target=new H,this.cursor=new H,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ts.ROTATE,MIDDLE:ts.DOLLY,RIGHT:ts.PAN},this.touches={ONE:ji.ROTATE,TWO:ji.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new H,this._lastQuaternion=new ei,this._lastTargetPosition=new H,this._quat=new ei().setFromUnitVectors(t.up,new H(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Nl,this._sphericalDelta=new Nl,this._scale=1,this._panOffset=new H,this._rotateStart=new vt,this._rotateEnd=new vt,this._rotateDelta=new vt,this._panStart=new vt,this._panEnd=new vt,this._panDelta=new vt,this._dollyStart=new vt,this._dollyEnd=new vt,this._dollyDelta=new vt,this._dollyDirection=new H,this._mouse=new vt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=gx.bind(this),this._onPointerDown=mx.bind(this),this._onPointerUp=_x.bind(this),this._onContextMenu=wx.bind(this),this._onMouseWheel=yx.bind(this),this._onKeyDown=Mx.bind(this),this._onTouchStart=Sx.bind(this),this._onTouchMove=bx.bind(this),this._onMouseDown=xx.bind(this),this._onMouseMove=vx.bind(this),this._interceptControlDown=Ex.bind(this),this._interceptControlUp=Tx.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Nc),this.update(),this.state=le.NONE}update(t=null){const e=this.object.position;we.copy(e).sub(this.target),we.applyQuaternion(this._quat),this._spherical.setFromVector3(we),this.autoRotate&&this.state===le.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=He:n>Math.PI&&(n-=He),s<-Math.PI?s+=He:s>Math.PI&&(s-=He),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(we.setFromSpherical(this._spherical),we.applyQuaternion(this._quatInverse),e.copy(this.target).add(we),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=we.length();o=this._clampDistance(a*this._scale);const l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const a=new H(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new H(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=we.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(vr.origin.copy(this.object.position),vr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(vr.direction))<dx?this.object.lookAt(this.target):(zc.setFromNormalAndCoplanarPoint(this.object.up,this.target),vr.intersectPlane(zc,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Co||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Co||this._lastTargetPosition.distanceToSquared(this.target)>Co?(this.dispatchEvent(Nc),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?He/60*this.autoRotateSpeed*t:He/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){we.setFromMatrixColumn(e,0),we.multiplyScalar(-t),this._panOffset.add(we)}_panUp(t,e){this.screenSpacePanning===!0?we.setFromMatrixColumn(e,1):(we.setFromMatrixColumn(e,0),we.crossVectors(this.object.up,we)),we.multiplyScalar(t),this._panOffset.add(we)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;we.copy(s).sub(this.target);let r=we.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(He*this._rotateDelta.x/e.clientHeight),this._rotateUp(He*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(He*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-He*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(He*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-He*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(He*this._rotateDelta.x/e.clientHeight),this._rotateUp(He*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new vt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function mx(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function gx(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function _x(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Bh),this.state=le.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function xx(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case ts.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=le.DOLLY;break;case ts.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=le.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=le.ROTATE}break;case ts.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=le.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=le.PAN}break;default:this.state=le.NONE}this.state!==le.NONE&&this.dispatchEvent(Ya)}function vx(i){switch(this.state){case le.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case le.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case le.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function yx(i){this.enabled===!1||this.enableZoom===!1||this.state!==le.NONE||(i.preventDefault(),this.dispatchEvent(Ya),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Bh))}function Mx(i){this.enabled!==!1&&this._handleKeyDown(i)}function Sx(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case ji.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=le.TOUCH_ROTATE;break;case ji.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=le.TOUCH_PAN;break;default:this.state=le.NONE}break;case 2:switch(this.touches.TWO){case ji.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=le.TOUCH_DOLLY_PAN;break;case ji.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=le.TOUCH_DOLLY_ROTATE;break;default:this.state=le.NONE}break;default:this.state=le.NONE}this.state!==le.NONE&&this.dispatchEvent(Ya)}function bx(i){switch(this._trackPointer(i),this.state){case le.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case le.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case le.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case le.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=le.NONE}}function wx(i){this.enabled!==!1&&i.preventDefault()}function Ex(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Tx(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const qi=["Takip Kamerası","Tampon Kamerası","Kuşbakışı Takip","Serbest Kamera"],Ax=4.45,jn=1.86,ln=.33,Yi=.24,Ro=-1.36,Po=1.34,Ts=.83,As=30,Cx=11.8,Rx=7.4,Fc=20.5,Px=24.5,Lx=.58,Dx=.011,Oc=.52,Ix=.19,Ux=3.2,Nx=5.4,Qi=40,Dn=1.04,Bc=[-1.26,0,1.26];function zx(){const i=document.createElement("canvas");i.width=512,i.height=112;const t=i.getContext("2d");t.fillStyle="#e9ecf0",t.fillRect(0,0,512,112);const e=t.createLinearGradient(0,0,0,112);e.addColorStop(0,"#f4f6f8"),e.addColorStop(.5,"#ebedf0"),e.addColorStop(1,"#d9dde3"),t.fillStyle=e,t.fillRect(4,4,504,104),t.strokeStyle="#1f2329",t.lineWidth=6,t.strokeRect(3,3,506,106),t.fillStyle="#0f3f96",t.fillRect(6,6,54,100),t.fillStyle="#ffffff",t.font='700 28px "Plus Jakarta Sans", Arial, sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText("TR",33,74),t.fillStyle="#16191e",t.font='800 68px "JetBrains Mono", "Arial Narrow", Arial, sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText("41 KRF 34",284,59),t.fillStyle="#b4bcc6",t.beginPath(),t.arc(76,20,4,0,Math.PI*2),t.arc(492,20,4,0,Math.PI*2),t.fill();const n=new Ri(i);return n.colorSpace=Se,n.anisotropy=4,n}function Fx(){const i=document.createElement("canvas");i.width=64,i.height=256;const t=i.getContext("2d"),e=t.createLinearGradient(0,0,0,256);e.addColorStop(0,"rgba(255, 240, 202, 0.52)"),e.addColorStop(.28,"rgba(255, 232, 186, 0.24)"),e.addColorStop(.68,"rgba(255, 224, 168, 0.06)"),e.addColorStop(1,"rgba(255, 220, 160, 0.0)"),t.fillStyle=e,t.fillRect(0,0,64,256);const n=new Ri(i);return n.colorSpace=Se,n}function Ox(i){if(!i)return null;if(Array.isArray(i)&&i.length>=3)return{outer:i,holes:[]};const t=i.outer||i.polygon||i.points||i.ring;if(!Array.isArray(t)||t.length<3)return null;const e=Array.isArray(i.holes)?i.holes:[];return{outer:t,holes:e,raw:i}}function Bx(i){const t=new Map,e=[];let n=1/0,s=-1/0,r=1/0,o=-1/0;const a=Array.isArray(i)?i:[];for(let l=0;l<a.length;l++){const c=Ox(a[l]);if(!c)continue;const{outer:h,holes:u}=c;let f=1/0,d=-1/0,m=1/0,x=-1/0;for(let P=0;P<h.length;P++){const _=h[P];!_||!Number.isFinite(_.x)||!Number.isFinite(_.z)||(_.x<f&&(f=_.x),_.x>d&&(d=_.x),_.z<m&&(m=_.z),_.z>x&&(x=_.z))}if(!Number.isFinite(f))continue;f<n&&(n=f),d>s&&(s=d),m<r&&(r=m),x>o&&(o=x);const g={id:e.length,outer:h,holes:u,minX:f,maxX:d,minZ:m,maxZ:x};e.push(g);const p=Math.floor((f-Dn)/Qi),b=Math.floor((d+Dn)/Qi),y=Math.floor((m-Dn)/Qi),M=Math.floor((x+Dn)/Qi);for(let P=p;P<=b;P++)for(let _=y;_<=M;_++){const C=`${P},${_}`;let L=t.get(C);L||(L=[],t.set(C,L)),L.push(g)}}return{grid:t,items:e,bounds:Number.isFinite(n)?{minX:n,maxX:s,minZ:r,maxZ:o}:{minX:-1500,maxX:1500,minZ:-1500,maxZ:1500}}}function kx(i,t,e,n,s,r){const o=s-e,a=r-n,l=o*o+a*a;if(l<1e-8)return{x:e,z:n,distSq:(i-e)**2+(t-n)**2};let c=((i-e)*o+(t-n)*a)/l;c<0?c=0:c>1&&(c=1);const h=e+o*c,u=n+a*c,f=i-h,d=t-u;return{x:h,z:u,distSq:f*f+d*d}}function Gx(i,t,e,n){const s=n.length;if(s<3)return null;let r=1/0,o=0,a=0;for(let m=0;m<s;m++){const x=n[m],g=n[(m+1)%s],p=kx(i,t,x.x,x.z,g.x,g.z);p.distSq<r&&(r=p.distSq,o=p.x,a=p.z)}const l=Hn(i,t,n),c=e*e;if(!l&&r>=c)return null;const h=Math.sqrt(r);let u=0,f=-1;h>1e-5&&(l?(u=(o-i)/h,f=(a-t)/h):(u=(i-o)/h,f=(t-a)/h));const d=l?h+e:e-h;return{nx:u,nz:f,penetration:d,inside:l}}function Cs(i){if(!i)return null;const t=i.x??i.closestPoint?.x??i.point?.x??i.position?.x,e=i.z??i.closestPoint?.z??i.point?.z??i.position?.z;if(!Number.isFinite(t)||!Number.isFinite(e))return null;let n=i.heading;if(!Number.isFinite(n)){const o=i.tangent?.x??i.dir?.x??i.direction?.x??i.segment?.dirX,a=i.tangent?.z??i.dir?.z??i.direction?.z??i.segment?.dirZ;Number.isFinite(o)&&Number.isFinite(a)&&(Math.abs(o)>1e-4||Math.abs(a)>1e-4)?n=Math.atan2(o,-a):n=0}const s=i.name||i.roadName||i.streetName||i.segment?.name||i.road?.name||"",r=Number.isFinite(i.height)?i.height:Number.isFinite(i.roadY)?i.roadY:Number.isFinite(i.segment?.layer)?i.segment.layer:void 0;return{x:t,z:e,heading:n,name:s,height:r}}function Hx(i){const t=Math.abs(i)*3.6;return i<-.6?"R":t<2.2?"N":t<22?"1":t<42?"2":t<64?"3":t<86?"4":"5"}function Vx(i,t,e){const n=new un,s=new un;n.add(s);const r=new ce(ln,ln,Yi,24);r.rotateZ(Math.PI/2);const o=new Xt(r,i.tire);o.castShadow=!0,o.receiveShadow=!0,s.add(o),t.geometries.push(r);const a=new wi(ln-.045,.048,8,24);a.rotateY(Math.PI/2);for(const y of[-1,1]){const M=new Xt(a,i.tire);M.position.x=y*(Yi*.5-.025),s.add(M)}t.geometries.push(a);const l=ln*.67,c=new ce(l,l,Yi+.012,20);c.rotateZ(Math.PI/2);const h=new Xt(c,i.darkAlloy);s.add(h),t.geometries.push(c);const u=new wi(l,.019,8,24);u.rotateY(Math.PI/2);for(const y of[-1,1]){const M=new Xt(u,i.alloy);M.position.x=y*(Yi*.5+.004),s.add(M)}t.geometries.push(u);const f=new ce(l*.78,l*.78,.04,16);f.rotateZ(Math.PI/2);const d=new Xt(f,i.brakeDisc);d.position.x=0,s.add(d),t.geometries.push(f);const m=new fe(.026,l*.88,.042),x=new ce(.056,.062,Yi+.032,12);x.rotateZ(Math.PI/2);const g=new Xt(x,i.alloy);s.add(g),t.geometries.push(m,x);for(const y of[-1,1])for(let M=0;M<5;M++){const P=M/5*Math.PI*2,_=new Xt(m,i.alloy);_.position.set(y*(Yi*.5-.004),Math.cos(P)*(l*.45),Math.sin(P)*(l*.45)),_.rotation.x=P,s.add(_)}const p=new fe(.09,.14,.08),b=new Xt(p,i.caliper);return b.position.set(0,.05,e?.14:-.14),n.add(b),t.geometries.push(p),{steerPivot:n,spinGroup:s}}function Wx(i){const t=new un;t.name="haci-osman-sedan";const e=new un;e.name="sedan-body",t.add(e);const n=zx(),s=Fx();i.textures.push(n,s);const r={paint:new Pl({color:10235693,metalness:.65,roughness:.24,clearcoat:.72,clearcoatRoughness:.14,envMapIntensity:1.25}),darkTrim:new kt({color:1579551,metalness:.28,roughness:.68}),grille:new kt({color:1118742,metalness:.42,roughness:.55}),chrome:new kt({color:14278116,metalness:.92,roughness:.18}),glass:new Pl({color:988703,metalness:.85,roughness:.08,clearcoat:1,clearcoatRoughness:.05,transparent:!0,opacity:.88,envMapIntensity:1.5}),interior:new kt({color:1841178,metalness:.1,roughness:.9}),tire:new kt({color:1513499,metalness:.05,roughness:.92}),alloy:new kt({color:13620702,metalness:.88,roughness:.22}),darkAlloy:new kt({color:2237998,metalness:.7,roughness:.35}),brakeDisc:new kt({color:7304574,metalness:.8,roughness:.38}),caliper:new kt({color:11675685,metalness:.5,roughness:.35}),headlight:new kt({color:16775398,emissive:16773580,emissiveIntensity:2.8,roughness:.12,metalness:.1}),drl:new kt({color:16777215,emissive:16774360,emissiveIntensity:2.1,roughness:.15}),taillight:new kt({color:8130580,emissive:16720418,emissiveIntensity:.7,roughness:.16,metalness:.2}),reverseLight:new kt({color:14277856,emissive:16777215,emissiveIntensity:0,roughness:.18}),plate:new kt({map:n,roughness:.42,metalness:.12}),beamCone:new Si({map:s,color:16773065,transparent:!0,opacity:.12,blending:Us,depthWrite:!1,side:Qe})};i.materials.push(...Object.values(r));const o=(I,J,k,$,et,st,xt,rt=0,j=0,q=0,ct=!0)=>{const it=new fe(I,J,k),wt=new Xt(it,$);return wt.position.set(et,st,xt),(rt||j||q)&&wt.rotation.set(rt,j,q),wt.castShadow=ct,wt.receiveShadow=!0,e.add(wt),i.geometries.push(it),wt},a=new Qn;a.moveTo(-2.14,.28),a.lineTo(-2.2,.55),a.lineTo(-2.11,.91),a.quadraticCurveTo(-1.74,.99,-1.25,.98),a.lineTo(.86,.97),a.quadraticCurveTo(1.56,.9,2.02,.76),a.lineTo(2.2,.56),a.lineTo(2.16,.28),a.closePath();const l=jn*.5-.08,c=new fs(a,{depth:l*2,bevelEnabled:!0,bevelThickness:.08,bevelSize:.048,bevelSegments:4,curveSegments:14});c.translate(0,0,-l),c.rotateY(Math.PI/2);const h=new Xt(c,r.paint);h.castShadow=!0,h.receiveShadow=!0,e.add(h),i.geometries.push(c),o(1.18,.045,1.15,r.paint,0,.91,-1.42,.12),o(jn-.22,.1,Ax-.42,r.darkTrim,0,.24,0,0,0,0,!1);for(const I of[-1,1]){o(.08,.09,2.1,r.darkTrim,I*(jn*.5-.02),.27,0),o(.025,.022,1.98,r.chrome,I*(jn*.5+.004),.35,0,0,0,0,!1),o(.032,.04,2.25,r.paint,I*(jn*.5-.005),.8,.05);for(const J of[Ro,Po]){const k=new ce(ln+.075,ln+.075,.3,18,1,!1,0,Math.PI);k.rotateZ(Math.PI/2);const $=new Xt(k,r.grille);$.position.set(I*(Ts-.06),ln+.01,J),e.add($),i.geometries.push(k);const et=new wi(ln+.075,.032,8,18,Math.PI);et.rotateY(Math.PI/2);const st=new Xt(et,r.paint);st.position.set(I*(jn*.5-.012),ln+.01,J),e.add(st),i.geometries.push(et)}}const u=new Qn;u.moveTo(-1.38,.94),u.lineTo(-.8,1.38),u.quadraticCurveTo(-.38,1.43,.24,1.42),u.lineTo(.84,.95),u.closePath();const f=.66,d=new fs(u,{depth:f*2,bevelEnabled:!0,bevelThickness:.07,bevelSize:.04,bevelSegments:3,curveSegments:12});d.translate(0,0,-f),d.rotateY(Math.PI/2);const m=new Xt(d,r.paint);m.castShadow=!0,m.receiveShadow=!0,e.add(m),i.geometries.push(d),o(1.24,.34,1.32,r.interior,0,1.12,.22,0,0,0,!1);const x=r.glass.clone();x.side=Qe,i.materials.push(x);const g=new vn(1.3,.72),p=new Xt(g,x);p.position.set(0,1.19,-.58),p.rotation.x=.91,e.add(p),i.geometries.push(g);const b=new vn(1.26,.68),y=new Xt(b,x);y.position.set(0,1.17,1.12),y.rotation.x=-.92,e.add(y),i.geometries.push(b);const M=new Qn;M.moveTo(-1.14,.99),M.lineTo(-.74,1.33),M.lineTo(.2,1.32),M.lineTo(.7,.99),M.closePath();const P=new kr(M);P.rotateY(Math.PI/2),i.geometries.push(P);for(const I of[-1,1]){const J=new Xt(P,x);J.position.x=I*.742,e.add(J),o(.032,.36,.08,r.darkTrim,I*.745,1.15,.16,0,0,I*.08,!1),o(.024,.02,1.82,r.chrome,I*.752,.985,.22,0,0,0,!1);const k=I*.89;o(.11,.04,.055,r.darkTrim,I*.83,.96,-.58,0,0,0,!1),o(.18,.095,.115,r.paint,k+I*.05,.99,-.56),o(.03,.075,.085,r.chrome,k+I*.05,.99,-.505,0,0,0,!1),o(.035,.03,.16,r.chrome,I*(jn*.5+.008),.83,-.18,0,0,0,!1),o(.035,.03,.16,r.chrome,I*(jn*.5+.008),.84,.68,0,0,0,!1)}const _=new xn(.042,.14,4);_.scale(.55,1,2),_.rotateX(-.28);const C=new Xt(_,r.darkTrim);C.position.set(0,1.49,.68),e.add(C),i.geometries.push(_),o(1.36,.04,.16,r.darkTrim,0,1.03,2.04,-.18),o(.96,.22,.08,r.grille,0,.56,-2.24,.08,0,0,!1),o(.92,.03,.09,r.chrome,0,.6,-2.255,0,0,0,!1);const L=new ce(.046,.046,.025,16);L.rotateX(Math.PI/2);const E=new Xt(L,r.chrome);E.position.set(0,.6,-2.295),e.add(E),i.geometries.push(L),o(1.7,.07,.18,r.darkTrim,0,.26,-2.2),o(1.06,.09,.08,r.grille,0,.34,-2.225,0,0,0,!1);for(const I of[-1,1])o(.26,.12,.09,r.grille,I*.68,.37,-2.19,0,I*-.14,0,!1);o(1.62,.13,.16,r.darkTrim,0,.31,2.21);for(const I of[-1,1]){const J=new ce(.044,.048,.12,14);J.rotateX(Math.PI/2);const k=new Xt(J,r.chrome);k.position.set(I*.56,.28,2.27),e.add(k),i.geometries.push(J)}const w=new vn(.52,.114),D=new Xt(w,r.plate);D.position.set(0,.42,-2.288),D.rotation.y=Math.PI,e.add(D);const W=new Xt(w,r.plate);W.position.set(0,.59,2.275),e.add(W),i.geometries.push(w);for(const I of[-1,1])o(.32,.1,.12,r.headlight,I*.65,.64,-2.205,.06,I*-.18,0,!1),o(.34,.022,.125,r.drl,I*.64,.585,-2.215,.06,I*-.18,0,!1);o(1.56,.055,.08,r.taillight,0,.8,2.225,0,0,0,!1);for(const I of[-1,1])o(.34,.105,.1,r.taillight,I*.65,.8,2.205,0,I*.16,0,!1),o(.14,.032,.085,r.reverseLight,I*.56,.725,2.215,0,0,0,!1);const G=[];for(const I of[-1,1]){const J=new nd(16773328,42,58,Math.PI/4.8,.68,1.45);J.position.set(I*.62,.66,-2.28),J.castShadow=!1;const k=new be;k.position.set(I*.45,-.35,-18),e.add(J),e.add(k),J.target=k,G.push({spot:J,target:k});const $=12.5,et=new xn(2.35,$,18,1,!0);et.translate(0,-$*.5,0),et.rotateX(Math.PI/2);const st=new Xt(et,r.beamCone);st.position.set(I*.62,.62,-2.28),st.rotation.x=-.09,st.rotation.y=I*-.04,st.renderOrder=4,e.add(st),i.geometries.push(et)}const N=[{x:-Ts,z:Ro,front:!0},{x:Ts,z:Ro,front:!0},{x:-Ts,z:Po,front:!1},{x:Ts,z:Po,front:!1}].map(({x:I,z:J,front:k})=>{const $=Vx(r,i,k);return $.steerPivot.position.set(I,ln,J),t.add($.steerPivot),{...$,front:k}});return{carRoot:t,bodyGroup:e,wheels:N,headlights:G,taillightMat:r.taillight,reverseLightMat:r.reverseLight}}function Xx({scene:i,camera:t,domElement:e,mapData:n,buildingColliders:s=[],spawnPos:r=null}){const o={geometries:[],materials:[],textures:[]},{carRoot:a,bodyGroup:l,wheels:c,taillightMat:h,reverseLightMat:u}=Wx(o);i.add(a);const f=Bx(s),d=n?.bounds||f.bounds,m=240,x={minX:(d?.minX??-1500)-m,maxX:(d?.maxX??1500)+m,minZ:(d?.minZ??-1500)-m,maxZ:(d?.maxZ??1500)+m},g=Cs(r||n?.getNearestRoad?.(0,0)),p=g?.x??0,b=g?.z??0,y=g?.heading??0,M=(q,ct)=>{const it=n?.getRoadHeightAt?.(q,ct);return Number.isFinite(it)?it:Vt.roadLocal},P=g?.height??M(p,b),_={x:p,y:P,z:b,heading:y,vx:0,vz:0,speed:0,speedKmh:0,steerAngle:0,wheelSpin:0,gear:"N",braking:!1,handbraking:!1,reversing:!1,colliding:!1,streetName:g?.name||"",cameraMode:0,pitch:0,roll:0,bodyBounce:0,accelSmoothed:0,latAccelSmoothed:0,vibPhase:0},C=e?new px(t,e):null;C&&(C.enabled=!1,C.enableDamping=!0,C.dampingFactor=.08,C.maxPolarAngle=Math.PI*.485,C.minDistance=6,C.maxDistance=420);const L=new H(p-Math.sin(y)*9,P+4.2,b+Math.cos(y)*9),E=new H(p,P+1.2,b);t.position.copy(L),t.lookAt(E);const w=new H,D=new H;let W=0;const G=new Set;function F(){a.position.set(_.x,_.y,_.z),a.rotation.y=-_.heading,l.rotation.x=_.pitch,l.rotation.z=_.roll,l.position.y=_.bodyBounce;for(let q=0;q<c.length;q++){const ct=c[q];ct.front&&(ct.steerPivot.rotation.y=-_.steerAngle),ct.spinGroup.rotation.x=_.wheelSpin}}function N(){const q=Math.sin(_.heading),ct=-Math.cos(_.heading);let it=!1;for(let wt=0;wt<2;wt++){G.clear();let Mt=0,_t=0,Rt=0,dt=0,U=0;for(let v=0;v<Bc.length;v++){G.clear();const ot=Bc[v],V=_.x+q*ot,B=_.z+ct*ot,A=Math.floor(V/Qi),Y=Math.floor(B/Qi);for(let K=-1;K<=1;K++)for(let T=-1;T<=1;T++){const S=f.grid.get(`${A+K},${Y+T}`);if(S)for(let z=0;z<S.length;z++){const O=S[z];if(G.has(O.id)||(G.add(O.id),V+Dn<O.minX||V-Dn>O.maxX||B+Dn<O.minZ||B-Dn>O.maxZ))continue;const Z=Gx(V,B,Dn,O.outer);if(Z){if(Z.inside&&O.holes.length>0){let Q=!1;for(let pt=0;pt<O.holes.length;pt++)if(Hn(V,B,O.holes[pt])){Q=!0;break}if(Q)continue}Z.penetration>Rt&&(Rt=Z.penetration,dt=Z.nx,U=Z.nz),Mt+=Z.nx*Z.penetration,_t+=Z.nz*Z.penetration,it=!0}}}}if(Rt>0){const v=Math.hypot(Mt,_t),ot=v>1e-5?Mt/v:dt,V=v>1e-5?_t/v:U,B=Math.min(Rt+.015,2.5);_.x+=ot*B,_.z+=V*B;const A=_.vx*ot+_.vz*V;A<0&&(_.vx-=A*ot,_.vz-=A*V,_.vx*=.92,_.vz*=.92,wt===0&&Math.abs(A)>2&&(_.bodyBounce+=Math.min(.05,Math.abs(A)*.004)))}else break}_.x<x.minX?(_.x=x.minX,_.vx<0&&(_.vx*=-.15)):_.x>x.maxX&&(_.x=x.maxX,_.vx>0&&(_.vx*=-.15)),_.z<x.minZ?(_.z=x.minZ,_.vz<0&&(_.vz*=-.15)):_.z>x.maxZ&&(_.z=x.maxZ,_.vz>0&&(_.vz*=-.15)),_.colliding=it}function I(q){const ct=_.cameraMode,it=Math.sin(_.heading),wt=-Math.cos(_.heading),Mt=Math.abs(_.speed),_t=Math.min(1,Mt/As);if(ct===3&&W!==3?C&&(C.enabled=!0,C.target.set(_.x,_.y+1.5,_.z),C.update()):ct!==3&&W===3&&(C&&(C.enabled=!1),L.copy(t.position),E.set(_.x,_.y+1.2,_.z)),W=ct,ct===3){C&&C.update();return}let Rt=54;if(ct===0){const dt=7.8+_t*2.2,U=3.15+_t*.45;w.set(_.x-it*dt,_.y+U,_.z-wt*dt),D.set(_.x+it*(4.6+_t*3.5),_.y+1.15,_.z+wt*(4.6+_t*3.5)),Rt=53+_t*11;const v=1-Math.exp(-6.2*q),ot=1-Math.exp(-10.5*q);L.lerp(w,v),E.lerp(D,ot),t.position.copy(L),t.lookAt(E)}else if(ct===1)w.set(_.x+it*1.18,_.y+1.06+_.bodyBounce*.4,_.z+wt*1.18),D.set(_.x+it*22,_.y+.92,_.z+wt*22),Rt=60+_t*10,L.copy(w),E.copy(D),t.position.copy(L),t.lookAt(E);else if(ct===2){w.set(_.x+it*2,_.y+52,_.z+wt*2+18),D.set(_.x+it*5,_.y+.5,_.z+wt*5),Rt=50+_t*4;const dt=1-Math.exp(-4.5*q),U=1-Math.exp(-6.5*q);L.lerp(w,dt),E.lerp(D,U),t.position.copy(L),t.lookAt(E)}Math.abs(t.fov-Rt)>.05&&(t.fov+=(Rt-t.fov)*(1-Math.exp(-5*q)),t.updateProjectionMatrix())}let J=0;function k(q,ct={}){const it=Math.min(Math.max(q||.016,.001),.05),wt=ct.forward?1:0,Mt=ct.backward?1:0,_t=(ct.right?1:0)-(ct.left?1:0),Rt=!!ct.handbrake,dt=Math.sin(_.heading),U=-Math.cos(_.heading),v=Math.cos(_.heading),ot=Math.sin(_.heading);let V=_.vx*dt+_.vz*U,B=_.vx*v+_.vz*ot;const A=V;let Y=!1,K=!1;if(Rt)if(Y=!0,Math.abs(V)>.15){const Bt=Px*it;V=Math.abs(V)<=Bt?0:V-Math.sign(V)*Bt}else V=0;else if(wt&&!Mt)if(V<-.5)Y=!0,V+=Fc*it;else{const Bt=Math.max(0,V/As),Qt=1-.55*Bt*Bt;V+=Cx*Qt*it}else if(Mt&&!wt)V>.5?(Y=!0,V-=Fc*it,V<0&&(V=0)):(K=!0,V-=Rx*it);else{const Bt=(Lx+Dx*Math.abs(V))*it;Math.abs(V)<=Bt?V=0:V-=Math.sign(V)*Bt}V>As&&(V=As),V<-10&&(V=-10),!Rt&&(wt||Mt)&&(V*=1-Math.min(.06,.008*Math.abs(V)*it));const T=Math.min(1,Math.abs(V)/As),S=Oc+(Ix-Oc)*Math.sqrt(T),z=_t*S,O=_t!==0?Ux:Nx;_.steerAngle+=(z-_.steerAngle)*(1-Math.exp(-O*it));const Z=Math.min(1,Math.abs(V)/2.2),Q=V>=-.05?1:-1,pt=Rt&&Math.abs(V)>3?1.38:1,ft=_.steerAngle*(2.65-.55*T)*Z*pt*Q;_.heading+=ft*it,_.heading>Math.PI?_.heading-=Math.PI*2:_.heading<-Math.PI&&(_.heading+=Math.PI*2),B*=Math.exp(-(Rt?2.1:8.5)*it);const Pt=Math.sin(_.heading),ut=-Math.cos(_.heading),yt=Math.cos(_.heading),St=Math.sin(_.heading);_.vx=Pt*V+yt*B,_.vz=ut*V+St*B,_.x+=_.vx*it,_.z+=_.vz*it,N();const bt=_.vx*Pt+_.vz*ut;_.speed=bt,_.speedKmh=Math.round(Math.abs(bt)*3.6),_.braking=Y||Mt&&V>.2,_.handbraking=Rt,_.reversing=K||bt<-.35,_.gear=Hx(bt);const Tt=M(_.x,_.z);_.y+=(Tt-_.y)*(1-Math.exp(-12*it)),_.wheelSpin-=bt/ln*it;const Ut=(bt-A)/it,Ft=Math.max(-22,Math.min(16,Ut));_.accelSmoothed+=(Ft-_.accelSmoothed)*(1-Math.exp(-7.5*it));const qt=ft*bt,X=Math.max(-18,Math.min(18,qt));_.latAccelSmoothed+=(X-_.latAccelSmoothed)*(1-Math.exp(-8.5*it));const Et=_.accelSmoothed*.0028,at=_.latAccelSmoothed*.0044;_.pitch+=(Et-_.pitch)*(1-Math.exp(-9*it)),_.roll+=(at-_.roll)*(1-Math.exp(-9*it)),_.vibPhase+=it*(10+Math.abs(bt)*1.15);const mt=Math.abs(bt)>.35?.006+T*.005:.0018,Lt=Math.sin(_.vibPhase)*mt;_.bodyBounce+=(Lt-_.bodyBounce)*(1-Math.exp(-18*it));const Dt=_.braking||_.handbraking||_.reversing?3.6:.7;if(h.emissiveIntensity+=(Dt-h.emissiveIntensity)*(1-Math.exp(-18*it)),u.emissiveIntensity=_.reversing?2.2:0,J+=it,J>=.18&&(n?.getNearestRoadName||n?.getNearestRoad)){J=0;const Bt=n?.getNearestRoad?Cs(n.getNearestRoad(_.x,_.z)):null,Qt=!Bt?.name&&n?.getNearestRoadName?n.getNearestRoadName(_.x,_.z):"";(Bt||Qt)&&(_.streetName=Bt?.name||Qt||"")}F(),I(it)}function $(q){const ct=(q%qi.length+qi.length)%qi.length;return _.cameraMode=ct,qi[ct]}function et(){return $(_.cameraMode+1)}function st(){return qi[_.cameraMode]||qi[0]}function xt(){const q=Cs(n?.getNearestRoad?.(_.x,_.z))||Cs(r)||{x:0,z:0,heading:0,name:""};if(_.x=q.x,_.z=q.z,_.heading=q.heading,_.y=q.height??M(q.x,q.z),_.vx=0,_.vz=0,_.speed=0,_.speedKmh=0,_.steerAngle=0,_.gear="N",_.pitch=0,_.roll=0,_.bodyBounce=0,_.accelSmoothed=0,_.latAccelSmoothed=0,_.braking=!1,_.handbraking=!1,_.reversing=!1,_.colliding=!1,q.name&&(_.streetName=q.name),F(),_.cameraMode===3&&C)C.target.set(_.x,_.y+1.5,_.z),C.update();else{const ct=Math.sin(_.heading),it=-Math.cos(_.heading);L.set(_.x-ct*8.2,_.y+3.2,_.z-it*8.2),E.set(_.x+ct*4.5,_.y+1.15,_.z+it*4.5),t.position.copy(L),t.lookAt(E)}return q}function rt(){return{x:_.x,y:_.y,z:_.z,heading:_.heading,speed:_.speed,speedKmh:_.speedKmh,gear:_.gear,braking:_.braking||_.handbraking,handbraking:_.handbraking,reversing:_.reversing,steerAngle:_.steerAngle,streetName:_.streetName,cameraMode:_.cameraMode,isMoving:Math.abs(_.speed)>.25,colliding:_.colliding}}function j(){C&&C.dispose(),i.remove(a);for(const q of o.geometries)q.dispose();for(const q of o.materials)q.dispose();for(const q of o.textures)q.dispose()}return F(),{mesh:a,state:_,update:k,cycleCameraMode:et,setCameraMode:$,resetToNearestRoad:xt,getCameraModeLabel:st,getState:rt,dispose:j}}const qx="Hacı Osman Mahallesi",Yx=108;function Rr(i,t){return i?Number.isFinite(i.x)&&Number.isFinite(i.z)?{x:i.x,z:i.z}:Number.isFinite(i.lat)&&Number.isFinite(i.lon)?t.latLonToLocal(i.lat,i.lon):Array.isArray(i)&&i.length>=2&&Number.isFinite(i[0])&&Number.isFinite(i[1])?t.latLonToLocal(i[0],i[1]):null:null}function Pr(i){return i?Array.isArray(i)?i:i.outer||i.points||i.polygon||i.nodes||i.coords||[]:[]}function Zx(i){const t=i.highway||i.type||i.tags?.highway||"";return t==="motorway"||t==="motorway_link"?10:t==="trunk"||t==="trunk_link"?9:t==="primary"||t==="primary_link"?8:t==="secondary"||t==="secondary_link"?7:t==="tertiary"||t==="tertiary_link"?6:t==="residential"||t==="unclassified"?4:t==="living_street"||t==="service"||t==="track"?3:1}function jx(i){const t=i.kind||i.type||i.tags?.leisure||i.tags?.landuse||i.tags?.natural||"";return/park|garden|grass|forest|wood|meadow|pitch|playground|recreation|green|orchard/.test(t)}function Kx(i){const t=i.kind||i.type||i.tags?.natural||i.tags?.waterway||i.tags?.landuse||"";return/water|river|stream|reservoir|basin|lake|pond/.test(t)}function $x(i,t){if(!i)return[];const e=Array.isArray(i)?i:i.outerRings||i.rings||[],n=[];for(const s of e){const r=Pr(s).map(o=>Rr(o,t)).filter(Boolean);r.length>=3&&n.push(r)}return n}function Jx(i,t,e,n){let s=1/0,r=-1/0,o=1/0,a=-1/0;const l=u=>{!u||!Number.isFinite(u.x)||!Number.isFinite(u.z)||(u.x<s&&(s=u.x),u.x>r&&(r=u.x),u.z<o&&(o=u.z),u.z>a&&(a=u.z))},c=i?.bounds;if(c){if(Number.isFinite(c.minX)&&Number.isFinite(c.maxX)&&Number.isFinite(c.minZ)&&Number.isFinite(c.maxZ))s=c.minX,r=c.maxX,o=c.minZ,a=c.maxZ;else if(Number.isFinite(c.minLat??c.south)&&Number.isFinite(c.maxLat??c.north)&&Number.isFinite(c.minLon??c.west)&&Number.isFinite(c.maxLon??c.east)){const u=c.minLat??c.south,f=c.maxLat??c.north,d=c.minLon??c.west,m=c.maxLon??c.east;l(n.latLonToLocal(u,d)),l(n.latLonToLocal(f,m))}}if(!Number.isFinite(s)&&t.length>0)for(const u of t)for(const f of u)l(f);if(!Number.isFinite(s)&&e?.bounds&&(s=e.bounds.minX??-1200,r=e.bounds.maxX??1200,o=e.bounds.minZ??-900,a=e.bounds.maxZ??900),!Number.isFinite(s))return{minX:-1200,maxX:1200,minZ:-900,maxZ:900};const h=180;return s=Math.max(-1800,s-h),r=Math.min(1800,r+h),o=Math.max(-1300,o-h),a=Math.min(1300,a+h),{minX:s,maxX:r,minZ:o,maxZ:a}}function yr(i,t,e,n){if(!(t.length<2)){i.beginPath(),i.moveTo(e(t[0].x),n(t[0].z));for(let s=1;s<t.length;s++)i.lineTo(e(t[s].x),n(t[s].z));i.closePath()}}function Qx({mapData:i,osmData:t,boundaryRings:e}={}){const n=new Uh,s={loadingScreen:document.getElementById("loading-screen"),loadingBarFill:document.getElementById("loading-bar-fill"),loadingStatus:document.getElementById("loading-status"),hud:document.getElementById("hud"),streetName:document.getElementById("hud-street-name"),meta:document.getElementById("hud-meta"),cameraMode:document.getElementById("hud-camera-mode"),minimapWrap:document.getElementById("minimap-wrap"),minimapCanvas:document.getElementById("minimap-canvas"),speed:document.getElementById("hud-speed"),gear:document.getElementById("hud-gear"),brake:document.getElementById("hud-brake"),speedBar:document.getElementById("hud-speed-bar"),toast:document.getElementById("hud-toast")},r=t?.roads||t?.highways||i?.roads||[],o=t?.buildings||i?.buildings||[],a=[...t?.areas||[],...t?.landuses||[],...t?.parks||[],...t?.water||[],...t?.waters||[],...i?.areas||[]],l=[];for(const rt of r){const j=Pr(rt).map(q=>Rr(q,n)).filter(Boolean);j.length>=2&&l.push({pts:j,priority:Zx(rt),raw:rt})}l.sort((rt,j)=>rt.priority-j.priority);const c=[];for(const rt of o){const j=Pr(rt).map(q=>Rr(q,n)).filter(Boolean);j.length>=3&&c.push({pts:j})}const h=[];for(const rt of a){const j=Pr(rt).map(q=>Rr(q,n)).filter(Boolean);j.length>=3&&h.push({pts:j,water:Kx(rt),park:jx(rt)})}const u=$x(e||t?.boundaryRings,n),f=Jx(t,u,i,n),d=Math.max(100,f.maxX-f.minX),m=Math.max(100,f.maxZ-f.minZ),g=Math.min(1.6,1536/Math.max(d,m)),p=document.createElement("canvas");p.width=Math.max(512,Math.round(d*g)),p.height=Math.max(512,Math.round(m*g));const b=p.getContext("2d"),y=rt=>(rt-f.minX)*g,M=rt=>(rt-f.minZ)*g;if(b.fillStyle="#18151a",b.fillRect(0,0,p.width,p.height),u.length>0){b.save();for(const rt of u)yr(b,rt,y,M),b.fillStyle="rgba(244, 162, 97, 0.045)",b.fill();b.restore()}for(const rt of h)yr(b,rt.pts,y,M),rt.water?(b.fillStyle="rgba(72, 108, 138, 0.42)",b.fill()):rt.park?(b.fillStyle="rgba(92, 114, 72, 0.34)",b.fill()):(b.fillStyle="rgba(255, 240, 224, 0.03)",b.fill());b.fillStyle="rgba(218, 198, 180, 0.14)",b.strokeStyle="rgba(255, 240, 224, 0.08)",b.lineWidth=Math.max(.5,g*.55);for(const rt of c)yr(b,rt.pts,y,M),b.fill(),b.stroke();b.lineCap="round",b.lineJoin="round";for(const rt of l){const j=rt.pts;b.beginPath(),b.moveTo(y(j[0].x),M(j[0].z));for(let q=1;q<j.length;q++)b.lineTo(y(j[q].x),M(j[q].z));if(rt.priority>=6){const q=Math.max(2.6,(rt.priority>=8?8.2:6.2)*g*.72);b.strokeStyle="rgba(244, 162, 97, 0.76)",b.lineWidth=q}else if(rt.priority>=3){const q=Math.max(1.4,3.8*g*.72);b.strokeStyle="rgba(220, 212, 206, 0.36)",b.lineWidth=q}else b.strokeStyle="rgba(186, 178, 172, 0.14)",b.lineWidth=Math.max(.75,1.4*g*.65);b.stroke()}if(u.length>0){b.save(),b.strokeStyle="rgba(244, 162, 97, 0.75)",b.lineWidth=Math.max(1.8,2.2*g),b.setLineDash([Math.max(5,7*g),Math.max(3,4.5*g)]);for(const rt of u)yr(b,rt,y,M),b.stroke();b.restore()}const P=s.minimapCanvas,_=P?P.getContext("2d"):null,C=200;if(P&&_){const rt=Math.min(window.devicePixelRatio||1,2);P.width=C*rt,P.height=C*rt,_.setTransform(rt,0,0,rt,0,0)}let L=-1,E="",w=null,D=null,W="",G=-1,F=null,N=!0;function I(rt){if(!_||!N)return;const j=C,q=j*.5,ct=215,it=q/ct;_.clearRect(0,0,j,j),_.save(),_.beginPath(),_.arc(q,q,q-1,0,Math.PI*2),_.clip(),_.fillStyle="#18151a",_.fillRect(0,0,j,j);const wt=y(rt.x),Mt=M(rt.z),_t=ct*g;_.drawImage(p,wt-_t,Mt-_t,_t*2,_t*2,0,0,j,j);const Rt=_.createRadialGradient(q,q,q*.58,q,q,q);Rt.addColorStop(0,"rgba(18, 15, 18, 0)"),Rt.addColorStop(1,"rgba(18, 15, 18, 0.52)"),_.fillStyle=Rt,_.fillRect(0,0,j,j),_.strokeStyle="rgba(255, 240, 224, 0.08)",_.lineWidth=1,_.beginPath(),_.arc(q,q,Math.round(100*it),0,Math.PI*2),_.stroke(),_.save(),_.translate(q,q),_.rotate(rt.heading||0);const dt=46,U=_.createLinearGradient(0,-4,0,-dt);U.addColorStop(0,"rgba(255, 232, 180, 0.34)"),U.addColorStop(1,"rgba(255, 220, 150, 0.0)"),_.fillStyle=U,_.beginPath(),_.moveTo(0,-4),_.lineTo(-19,-dt),_.arc(0,0,dt,-Math.PI*.5-.39,-Math.PI*.5+.39),_.closePath(),_.fill(),_.shadowColor="rgba(0, 0, 0, 0.55)",_.shadowBlur=4,_.beginPath(),_.moveTo(0,-9),_.lineTo(6.8,7.2),_.lineTo(0,4.2),_.lineTo(-6.8,7.2),_.closePath();const v=_.createLinearGradient(0,-9,0,7);v.addColorStop(0,"#f4a261"),v.addColorStop(1,"#c83e37"),_.fillStyle=v,_.fill(),_.lineWidth=1.2,_.strokeStyle="rgba(255, 248, 238, 0.88)",_.stroke(),_.restore(),_.restore()}function J(rt,j){if(!rt)return;const q=Number.isFinite(rt.speedKmh)?Math.round(rt.speedKmh):Math.round(Math.abs(rt.speed||0)*3.6);s.speed&&q!==L&&(L=q,s.speed.textContent=String(q));const ct=rt.gear||"N";s.gear&&ct!==E&&(E=ct,s.gear.textContent=ct);const it=!!(rt.braking||rt.handbraking);s.brake&&it!==w&&(w=it,s.brake.classList.toggle("active",it));const wt=Math.min(100,Math.round(q/Yx*100));s.speedBar&&wt!==G&&(G=wt,s.speedBar.style.width=`${wt}%`);const Mt=(rt.streetName||"").trim(),_t=Mt.length>0?Mt:qx;s.streetName&&_t!==D&&(D=_t,s.streetName.textContent=_t),s.cameraMode&&j&&j!==W&&(W=j,s.cameraMode.textContent=j),I(rt)}function k(){return N=!N,s.minimapWrap&&s.minimapWrap.classList.toggle("is-hidden",!N),N}function $(rt){s.toast&&(s.toast.textContent=rt,s.toast.classList.add("visible"),F&&clearTimeout(F),F=setTimeout(()=>{s.toast?.classList.remove("visible")},2200))}function et(rt,j){if(s.loadingBarFill){const q=Math.max(0,Math.min(100,rt));s.loadingBarFill.style.width=`${q}%`}s.loadingStatus&&j&&(s.loadingStatus.textContent=j)}function st(){s.loadingScreen&&(s.loadingScreen.classList.add("is-hidden"),setTimeout(()=>{s.loadingScreen&&(s.loadingScreen.style.display="none")},650))}function xt(){s.hud&&(s.hud.classList.remove("hud-hidden"),s.hud.setAttribute("aria-hidden","false"))}return{update:J,toggleMinimap:k,showToast:$,setLoadingProgress:et,hideLoading:st,showHud:xt}}const ci=()=>new Promise(i=>requestAnimationFrame(()=>i()));function Kn(i,t){const e=document.getElementById("loading-bar-fill"),n=document.getElementById("loading-status");e&&(e.style.width=`${Math.max(0,Math.min(100,i))}%`),n&&t&&(n.textContent=t)}async function tv(){const i=document.getElementById("scene-canvas");if(!i)throw new Error("Sahne canvas elemanı bulunamadı.");const t=new Vg({canvas:i,antialias:!0,powerPreference:"high-performance"});t.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),t.setSize(window.innerWidth,window.innerHeight);const e=new _h,n=new Ze(58,window.innerWidth/window.innerHeight,.25,6500);n.position.set(0,14,24),Kn(8,"Gün batımı atmosferi hazırlanıyor…");const s=fx(t,e,n);await ci(),Kn(18,"OpenStreetMap verileri indiriliyor…");const r=new Uh(mi.originLat,mi.originLon),[o,a]=await Promise.all([fetch(mi.osmUrl),Jg(mi.boundaryUrl,r).catch(E=>(console.warn("Mahalle sınırı yüklenemedi:",E),null))]);if(!o.ok)throw new Error(`OSM dosyası yüklenemedi (${o.status}): ${mi.osmUrl}`);const l=await o.text();Kn(38,"Harita geometrileri ayrıştırılıyor…"),await ci();const c=$g(l,r),h=a?.outerRings||c.boundaryRings||[];Kn(52,"Prosedürel bina ve yol dokuları üretiliyor…"),await ci();const u=u_();Kn(64,"Yollar, kaldırımlar ve arazi katmanları çiziliyor…"),await ci();const f=__({osmData:c,boundaryRings:h,textures:u,scene:e});Kn(76,"Binalar, cepheler ve çatılar yükseltiliyor…"),await ci();const d=R_({osmData:c,textures:u,scene:e}),m=f.findSpawnPoint();Kn(86,"Sokak lambaları, ağaçlar ve park halindeki araçlar ekleniyor…"),await ci();const x=K_({osmData:c,mapData:f,buildingColliders:d.colliders,spawnPos:m,scene:e});Kn(94,"Araç ve sürüş fiziği hazırlanıyor…"),await ci();const g=Xx({scene:e,camera:n,domElement:i,mapData:f,buildingColliders:d.colliders,spawnPos:m}),p=Qx({mapData:f,osmData:c,boundaryRings:h}),b=document.getElementById("hud-meta");if(b){const E=d.stats?.extruded??c.buildings.length,w=c.roads.length;b.textContent=`${E} bina · ${w} yol · Gün Batımı`}const y={forward:!1,backward:!1,left:!1,right:!1,handbrake:!1};function M(E,w){const D=E.code;switch((D==="ArrowUp"||D==="ArrowDown"||D==="ArrowLeft"||D==="ArrowRight"||D==="Space")&&E.preventDefault(),D){case"KeyW":case"ArrowUp":y.forward=w;break;case"KeyS":case"ArrowDown":y.backward=w;break;case"KeyA":case"ArrowLeft":y.left=w;break;case"KeyD":case"ArrowRight":y.right=w;break;case"Space":y.handbrake=w;break;case"KeyC":w&&!E.repeat&&(g.cycleCameraMode(),p.showToast(`Kamera: ${g.getCameraModeLabel()}`));break;case"KeyR":w&&!E.repeat&&(g.resetToNearestRoad(),p.showToast("Araç en yakın yola sıfırlandı"));break;case"KeyM":w&&!E.repeat&&p.toggleMinimap();break}}window.addEventListener("keydown",E=>M(E,!0)),window.addEventListener("keyup",E=>M(E,!1)),window.addEventListener("blur",()=>{y.forward=!1,y.backward=!1,y.left=!1,y.right=!1,y.handbrake=!1}),window.addEventListener("resize",()=>{const E=window.innerWidth,w=window.innerHeight;n.aspect=E/w,n.updateProjectionMatrix(),t.setSize(E,w),s.resize(E,w)});const P={osm:c.stats,buildings:d.stats,props:x.stats,spawnPos:m};window.__CITY_APP__={scene:e,camera:n,renderer:t,atmosphere:s,mapData:f,osmData:c,buildingData:d,propsData:x,car:g,hud:p,stats:P,setCameraMode:E=>{g.setCameraMode(E),p.showToast(`Kamera: ${g.getCameraModeLabel()}`)},resetCar:()=>g.resetToNearestRoad(),setKeys:E=>Object.assign(y,E)},console.info("Hacı Osman Mahallesi 3D yüklendi:",P),g.update(.016,y),s.update(g.getState().position,0),s.composer.render(),p.setLoadingProgress(100,"Hazır!"),await new Promise(E=>setTimeout(E,250)),p.hideLoading(),p.showHud();let _=performance.now(),C=0;function L(E){requestAnimationFrame(L);const w=Math.min((E-_)/1e3,.05);_=E,C+=w,g.update(w,y);const D=g.getState();s.update(D.position,C),s.composer.render(),p.update(D,g.getCameraModeLabel())}requestAnimationFrame(L)}tv().catch(i=>{console.error("Uygulama başlatma hatası:",i);const t=document.getElementById("loading-status"),e=document.querySelector(".loading-title");e&&(e.textContent="Yükleme Hatası"),t&&(t.textContent=i?.message||String(i))});
