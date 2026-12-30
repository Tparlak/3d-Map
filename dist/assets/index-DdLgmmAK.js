(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ea="174",ts={ROTATE:0,DOLLY:1,PAN:2},ji={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},qh=0,Qa=1,Yh=2,kc=1,Gc=2,Rn=3,ti=0,ke=1,tn=2,Fn=0,es=1,Os=2,tl=3,el=4,Zh=5,di=100,jh=101,$h=102,Kh=103,Jh=104,Qh=200,tu=201,eu=202,nu=203,Do=204,Io=205,iu=206,su=207,ru=208,ou=209,au=210,lu=211,cu=212,hu=213,uu=214,Uo=0,No=1,zo=2,ss=3,Fo=4,Oo=5,Bo=6,ko=7,Hc=0,fu=1,du=2,Jn=0,Vc=1,Wc=2,Xc=3,Ta=4,qc=5,Yc=6,Zc=7,jc=300,rs=301,os=302,Go=303,Ho=304,Gr=306,yi=1e3,gi=1001,Vo=1002,je=1003,pu=1004,Ks=1005,pn=1006,qr=1007,_i=1008,Gn=1009,$c=1010,Kc=1011,Bs=1012,Aa=1013,Mi=1014,mn=1015,On=1016,Ca=1017,Ra=1018,as=1020,Jc=35902,Qc=1021,th=1022,hn=1023,eh=1024,nh=1025,ns=1026,ls=1027,Pa=1028,La=1029,ih=1030,Da=1031,Ia=1033,Er=33776,Tr=33777,Ar=33778,Cr=33779,Wo=35840,Xo=35841,qo=35842,Yo=35843,Zo=36196,jo=37492,$o=37496,Ko=37808,Jo=37809,Qo=37810,ta=37811,ea=37812,na=37813,ia=37814,sa=37815,ra=37816,oa=37817,aa=37818,la=37819,ca=37820,ha=37821,Rr=36492,ua=36494,fa=36495,sh=36283,da=36284,pa=36285,ma=36286,mu=3200,gu=3201,rh=0,_u=1,Ln="",Se="srgb",cs="srgb-linear",Nr="linear",ae="srgb",Li=7680,nl=519,xu=512,vu=513,yu=514,oh=515,Mu=516,Su=517,bu=518,wu=519,il=35044,sl="300 es",In=2e3,zr=2001;class Ti{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Le=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let rl=1234567;const Is=Math.PI/180,hs=180/Math.PI;function Ai(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Le[i&255]+Le[i>>8&255]+Le[i>>16&255]+Le[i>>24&255]+"-"+Le[t&255]+Le[t>>8&255]+"-"+Le[t>>16&15|64]+Le[t>>24&255]+"-"+Le[e&63|128]+Le[e>>8&255]+"-"+Le[e>>16&255]+Le[e>>24&255]+Le[n&255]+Le[n>>8&255]+Le[n>>16&255]+Le[n>>24&255]).toLowerCase()}function $t(i,t,e){return Math.max(t,Math.min(e,i))}function Ua(i,t){return(i%t+t)%t}function Eu(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Tu(i,t,e){return i!==t?(e-i)/(t-i):0}function Us(i,t,e){return(1-e)*i+e*t}function Au(i,t,e,n){return Us(i,t,1-Math.exp(-e*n))}function Cu(i,t=1){return t-Math.abs(Ua(i,t*2)-t)}function Ru(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Pu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Lu(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Du(i,t){return i+Math.random()*(t-i)}function Iu(i){return i*(.5-Math.random())}function Uu(i){i!==void 0&&(rl=i);let t=rl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Nu(i){return i*Is}function zu(i){return i*hs}function Fu(i){return(i&i-1)===0&&i!==0}function Ou(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Bu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ku(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*u,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Zi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Oe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const _n={DEG2RAD:Is,RAD2DEG:hs,generateUUID:Ai,clamp:$t,euclideanModulo:Ua,mapLinear:Eu,inverseLerp:Tu,lerp:Us,damp:Au,pingpong:Cu,smoothstep:Ru,smootherstep:Pu,randInt:Lu,randFloat:Du,randFloatSpread:Iu,seededRandom:Uu,degToRad:Nu,radToDeg:zu,isPowerOfTwo:Fu,ceilPowerOfTwo:Ou,floorPowerOfTwo:Bu,setQuaternionFromProperEuler:ku,normalize:Oe,denormalize:Zi};class St{constructor(t=0,e=0){St.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class jt{constructor(t,e,n,s,r,o,a,l,c){jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],x=s[0],m=s[3],p=s[6],S=s[1],v=s[4],y=s[7],L=s[2],_=s[5],C=s[8];return r[0]=o*x+a*S+l*L,r[3]=o*m+a*v+l*_,r[6]=o*p+a*y+l*C,r[1]=c*x+h*S+u*L,r[4]=c*m+h*v+u*_,r[7]=c*p+h*y+u*C,r[2]=d*x+f*S+g*L,r[5]=d*m+f*v+g*_,r[8]=d*p+f*y+g*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=u*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Yr.makeScale(t,e)),this}rotate(t){return this.premultiply(Yr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Yr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Yr=new jt;function ah(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Fr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Gu(){const i=Fr("canvas");return i.style.display="block",i}const ol={};function hi(i){i in ol||(ol[i]=!0,console.warn(i))}function Hu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Vu(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Wu(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const al=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ll=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xu(){const i={enabled:!0,workingColorSpace:cs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ae&&(s.r=Bn(s.r),s.g=Bn(s.g),s.b=Bn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ae&&(s.r=is(s.r),s.g=is(s.g),s.b=is(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ln?Nr:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[cs]:{primaries:t,whitePoint:n,transfer:Nr,toXYZ:al,fromXYZ:ll,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Se},outputColorSpaceConfig:{drawingBufferColorSpace:Se}},[Se]:{primaries:t,whitePoint:n,transfer:ae,toXYZ:al,fromXYZ:ll,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Se}}}),i}const ie=Xu();function Bn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function is(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Di;class qu{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Di===void 0&&(Di=Fr("canvas")),Di.width=t.width,Di.height=t.height;const n=Di.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Di}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Fr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Bn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Bn(e[n]/255)*255):e[n]=Bn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Yu=0;class Na{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Yu++}),this.uuid=Ai(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Zr(s[o].image)):r.push(Zr(s[o]))}else r=Zr(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Zr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?qu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Zu=0;class Ne extends Ti{constructor(t=Ne.DEFAULT_IMAGE,e=Ne.DEFAULT_MAPPING,n=gi,s=gi,r=pn,o=_i,a=hn,l=Gn,c=Ne.DEFAULT_ANISOTROPY,h=Ln){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zu++}),this.uuid=Ai(),this.name="",this.source=new Na(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new St(0,0),this.repeat=new St(1,1),this.center=new St(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==jc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case yi:t.x=t.x-Math.floor(t.x);break;case gi:t.x=t.x<0?0:1;break;case Vo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case yi:t.y=t.y-Math.floor(t.y);break;case gi:t.y=t.y<0?0:1;break;case Vo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ne.DEFAULT_IMAGE=null;Ne.DEFAULT_MAPPING=jc;Ne.DEFAULT_ANISOTROPY=1;class _e{constructor(t=0,e=0,n=0,s=1){_e.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const v=(c+1)/2,y=(f+1)/2,L=(p+1)/2,_=(h+d)/4,C=(u+x)/4,D=(g+m)/4;return v>y&&v>L?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=_/n,r=C/n):y>L?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=_/s,r=D/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=C/r,s=D/r),this.set(n,s,r,e),this}let S=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(u-x)/S,this.z=(d-h)/S,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this.w=$t(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this.w=$t(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ju extends Ti{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Ne(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Na(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class fn extends ju{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class lh extends Ne{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=je,this.minFilter=je,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class $u extends Ne{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=je,this.minFilter=je,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ei{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3];const d=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==d||c!==f||h!==g){let m=1-a;const p=l*d+c*f+h*g+u*x,S=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){const L=Math.sqrt(v),_=Math.atan2(L,p*S);m=Math.sin(m*_)/L,a=Math.sin(a*_)/L}const y=a*S;if(l=l*m+d*y,c=c*m+f*y,h=h*m+g*y,u=u*m+x*y,m===1-a){const L=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=L,c*=L,h*=L,u*=L}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-a*f,t[e+2]=c*g+h*f+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs($t(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class H{constructor(t=0,e=0,n=0){H.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(cl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(cl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return jr.copy(this).projectOnVector(t),this.sub(jr)}reflect(t){return this.sub(jr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const jr=new H,cl=new ei;class Ci{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(rn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(rn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=rn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,rn):rn.fromBufferAttribute(r,o),rn.applyMatrix4(t.matrixWorld),this.expandByPoint(rn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Js.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Js.copy(n.boundingBox)),Js.applyMatrix4(t.matrixWorld),this.union(Js)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,rn),rn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(vs),Qs.subVectors(this.max,vs),Ii.subVectors(t.a,vs),Ui.subVectors(t.b,vs),Ni.subVectors(t.c,vs),Vn.subVectors(Ui,Ii),Wn.subVectors(Ni,Ui),ii.subVectors(Ii,Ni);let e=[0,-Vn.z,Vn.y,0,-Wn.z,Wn.y,0,-ii.z,ii.y,Vn.z,0,-Vn.x,Wn.z,0,-Wn.x,ii.z,0,-ii.x,-Vn.y,Vn.x,0,-Wn.y,Wn.x,0,-ii.y,ii.x,0];return!$r(e,Ii,Ui,Ni,Qs)||(e=[1,0,0,0,1,0,0,0,1],!$r(e,Ii,Ui,Ni,Qs))?!1:(tr.crossVectors(Vn,Wn),e=[tr.x,tr.y,tr.z],$r(e,Ii,Ui,Ni,Qs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,rn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(rn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(bn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const bn=[new H,new H,new H,new H,new H,new H,new H,new H],rn=new H,Js=new Ci,Ii=new H,Ui=new H,Ni=new H,Vn=new H,Wn=new H,ii=new H,vs=new H,Qs=new H,tr=new H,si=new H;function $r(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){si.fromArray(i,r);const a=s.x*Math.abs(si.x)+s.y*Math.abs(si.y)+s.z*Math.abs(si.z),l=t.dot(si),c=e.dot(si),h=n.dot(si);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Ku=new Ci,ys=new H,Kr=new H;class Ws{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Ku.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ys.subVectors(t,this.center);const e=ys.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ys,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Kr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ys.copy(t.center).add(Kr)),this.expandByPoint(ys.copy(t.center).sub(Kr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const wn=new H,Jr=new H,er=new H,Xn=new H,Qr=new H,nr=new H,to=new H;class ch{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,wn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=wn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(wn.copy(this.origin).addScaledVector(this.direction,e),wn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Jr.copy(t).add(e).multiplyScalar(.5),er.copy(e).sub(t).normalize(),Xn.copy(this.origin).sub(Jr);const r=t.distanceTo(e)*.5,o=-this.direction.dot(er),a=Xn.dot(this.direction),l=-Xn.dot(er),c=Xn.lengthSq(),h=Math.abs(1-o*o);let u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){const x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Jr).addScaledVector(er,d),f}intersectSphere(t,e){wn.subVectors(t.center,this.origin);const n=wn.dot(this.direction),s=wn.dot(wn)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,wn)!==null}intersectTriangle(t,e,n,s,r){Qr.subVectors(e,t),nr.subVectors(n,t),to.crossVectors(Qr,nr);let o=this.direction.dot(to),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Xn.subVectors(this.origin,t);const l=a*this.direction.dot(nr.crossVectors(Xn,nr));if(l<0)return null;const c=a*this.direction.dot(Qr.cross(Xn));if(c<0||l+c>o)return null;const h=-a*Xn.dot(to);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ee{constructor(t,e,n,s,r,o,a,l,c,h,u,d,f,g,x,m){ee.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,d,f,g,x,m)}set(t,e,n,s,r,o,a,l,c,h,u,d,f,g,x,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ee().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/zi.setFromMatrixColumn(t,0).length(),r=1/zi.setFromMatrixColumn(t,1).length(),o=1/zi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=o*h,f=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d+x*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d-x*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const d=o*h,f=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const d=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-x*u}else if(t.order==="XZY"){const d=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ju,t,Qu)}lookAt(t,e,n){const s=this.elements;return qe.subVectors(t,e),qe.lengthSq()===0&&(qe.z=1),qe.normalize(),qn.crossVectors(n,qe),qn.lengthSq()===0&&(Math.abs(n.z)===1?qe.x+=1e-4:qe.z+=1e-4,qe.normalize(),qn.crossVectors(n,qe)),qn.normalize(),ir.crossVectors(qe,qn),s[0]=qn.x,s[4]=ir.x,s[8]=qe.x,s[1]=qn.y,s[5]=ir.y,s[9]=qe.y,s[2]=qn.z,s[6]=ir.z,s[10]=qe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],S=n[3],v=n[7],y=n[11],L=n[15],_=s[0],C=s[4],D=s[8],E=s[12],w=s[1],I=s[5],j=s[9],B=s[13],z=s[2],F=s[6],U=s[10],K=s[14],k=s[3],$=s[7],tt=s[11],rt=s[15];return r[0]=o*_+a*w+l*z+c*k,r[4]=o*C+a*I+l*F+c*$,r[8]=o*D+a*j+l*U+c*tt,r[12]=o*E+a*B+l*K+c*rt,r[1]=h*_+u*w+d*z+f*k,r[5]=h*C+u*I+d*F+f*$,r[9]=h*D+u*j+d*U+f*tt,r[13]=h*E+u*B+d*K+f*rt,r[2]=g*_+x*w+m*z+p*k,r[6]=g*C+x*I+m*F+p*$,r[10]=g*D+x*j+m*U+p*tt,r[14]=g*E+x*B+m*K+p*rt,r[3]=S*_+v*w+y*z+L*k,r[7]=S*C+v*I+y*F+L*$,r[11]=S*D+v*j+y*U+L*tt,r[15]=S*E+v*B+y*K+L*rt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*a*d+n*c*d+s*a*f-n*l*f)+x*(+e*l*f-e*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+m*(+e*c*u-e*a*f-r*o*u+n*o*f+r*a*h-n*c*h)+p*(-s*a*h-e*l*u+e*a*d+s*o*u-n*o*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],x=t[13],m=t[14],p=t[15],S=u*m*c-x*d*c+x*l*f-a*m*f-u*l*p+a*d*p,v=g*d*c-h*m*c-g*l*f+o*m*f+h*l*p-o*d*p,y=h*x*c-g*u*c+g*a*f-o*x*f-h*a*p+o*u*p,L=g*u*l-h*x*l-g*a*d+o*x*d+h*a*m-o*u*m,_=e*S+n*v+s*y+r*L;if(_===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/_;return t[0]=S*C,t[1]=(x*d*r-u*m*r-x*s*f+n*m*f+u*s*p-n*d*p)*C,t[2]=(a*m*r-x*l*r+x*s*c-n*m*c-a*s*p+n*l*p)*C,t[3]=(u*l*r-a*d*r-u*s*c+n*d*c+a*s*f-n*l*f)*C,t[4]=v*C,t[5]=(h*m*r-g*d*r+g*s*f-e*m*f-h*s*p+e*d*p)*C,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*p-e*l*p)*C,t[7]=(o*d*r-h*l*r+h*s*c-e*d*c-o*s*f+e*l*f)*C,t[8]=y*C,t[9]=(g*u*r-h*x*r-g*n*f+e*x*f+h*n*p-e*u*p)*C,t[10]=(o*x*r-g*a*r+g*n*c-e*x*c-o*n*p+e*a*p)*C,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*f-e*a*f)*C,t[12]=L*C,t[13]=(h*x*s-g*u*s+g*n*d-e*x*d-h*n*m+e*u*m)*C,t[14]=(g*a*s-o*x*s-g*n*l+e*x*l+o*n*m-e*a*m)*C,t[15]=(o*u*s-h*a*s+h*n*l-e*u*l-o*n*d+e*a*d)*C,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,g=r*u,x=o*h,m=o*u,p=a*u,S=l*c,v=l*h,y=l*u,L=n.x,_=n.y,C=n.z;return s[0]=(1-(x+p))*L,s[1]=(f+y)*L,s[2]=(g-v)*L,s[3]=0,s[4]=(f-y)*_,s[5]=(1-(d+p))*_,s[6]=(m+S)*_,s[7]=0,s[8]=(g+v)*C,s[9]=(m-S)*C,s[10]=(1-(d+x))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=zi.set(s[0],s[1],s[2]).length();const o=zi.set(s[4],s[5],s[6]).length(),a=zi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],on.copy(this);const c=1/r,h=1/o,u=1/a;return on.elements[0]*=c,on.elements[1]*=c,on.elements[2]*=c,on.elements[4]*=h,on.elements[5]*=h,on.elements[6]*=h,on.elements[8]*=u,on.elements[9]*=u,on.elements[10]*=u,e.setFromRotationMatrix(on),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=In){const l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s);let f,g;if(a===In)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===zr)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=In){const l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(o-r),d=(e+t)*c,f=(n+s)*h;let g,x;if(a===In)g=(o+r)*u,x=-2*u;else if(a===zr)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const zi=new H,on=new ee,Ju=new H(0,0,0),Qu=new H(1,1,1),qn=new H,ir=new H,qe=new H,hl=new ee,ul=new ei;class yn{constructor(t=0,e=0,n=0,s=yn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin($t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin($t(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$t(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin($t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-$t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return hl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(hl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ul.setFromEuler(this),this.setFromQuaternion(ul,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}yn.DEFAULT_ORDER="XYZ";class hh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let tf=0;const fl=new H,Fi=new ei,En=new ee,sr=new H,Ms=new H,ef=new H,nf=new ei,dl=new H(1,0,0),pl=new H(0,1,0),ml=new H(0,0,1),gl={type:"added"},sf={type:"removed"},Oi={type:"childadded",child:null},eo={type:"childremoved",child:null};class be extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tf++}),this.uuid=Ai(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=be.DEFAULT_UP.clone();const t=new H,e=new yn,n=new ei,s=new H(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ee},normalMatrix:{value:new jt}}),this.matrix=new ee,this.matrixWorld=new ee,this.matrixAutoUpdate=be.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new hh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Fi.setFromAxisAngle(t,e),this.quaternion.multiply(Fi),this}rotateOnWorldAxis(t,e){return Fi.setFromAxisAngle(t,e),this.quaternion.premultiply(Fi),this}rotateX(t){return this.rotateOnAxis(dl,t)}rotateY(t){return this.rotateOnAxis(pl,t)}rotateZ(t){return this.rotateOnAxis(ml,t)}translateOnAxis(t,e){return fl.copy(t).applyQuaternion(this.quaternion),this.position.add(fl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(dl,t)}translateY(t){return this.translateOnAxis(pl,t)}translateZ(t){return this.translateOnAxis(ml,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(En.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?sr.copy(t):sr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ms.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?En.lookAt(Ms,sr,this.up):En.lookAt(sr,Ms,this.up),this.quaternion.setFromRotationMatrix(En),s&&(En.extractRotation(s.matrixWorld),Fi.setFromRotationMatrix(En),this.quaternion.premultiply(Fi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(gl),Oi.child=t,this.dispatchEvent(Oi),Oi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(sf),eo.child=t,this.dispatchEvent(eo),eo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),En.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),En.multiply(t.parent.matrixWorld)),t.applyMatrix4(En),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(gl),Oi.child=t,this.dispatchEvent(Oi),Oi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ms,t,ef),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ms,nf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}be.DEFAULT_UP=new H(0,1,0);be.DEFAULT_MATRIX_AUTO_UPDATE=!0;be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const an=new H,Tn=new H,no=new H,An=new H,Bi=new H,ki=new H,_l=new H,io=new H,so=new H,ro=new H,oo=new _e,ao=new _e,lo=new _e;class cn{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),an.subVectors(t,e),s.cross(an);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){an.subVectors(s,e),Tn.subVectors(n,e),no.subVectors(t,e);const o=an.dot(an),a=an.dot(Tn),l=an.dot(no),c=Tn.dot(Tn),h=Tn.dot(no),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,An)===null?!1:An.x>=0&&An.y>=0&&An.x+An.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,An)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,An.x),l.addScaledVector(o,An.y),l.addScaledVector(a,An.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return oo.setScalar(0),ao.setScalar(0),lo.setScalar(0),oo.fromBufferAttribute(t,e),ao.fromBufferAttribute(t,n),lo.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(oo,r.x),o.addScaledVector(ao,r.y),o.addScaledVector(lo,r.z),o}static isFrontFacing(t,e,n,s){return an.subVectors(n,e),Tn.subVectors(t,e),an.cross(Tn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return an.subVectors(this.c,this.b),Tn.subVectors(this.a,this.b),an.cross(Tn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return cn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return cn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return cn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return cn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return cn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Bi.subVectors(s,n),ki.subVectors(r,n),io.subVectors(t,n);const l=Bi.dot(io),c=ki.dot(io);if(l<=0&&c<=0)return e.copy(n);so.subVectors(t,s);const h=Bi.dot(so),u=ki.dot(so);if(h>=0&&u<=h)return e.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Bi,o);ro.subVectors(t,r);const f=Bi.dot(ro),g=ki.dot(ro);if(g>=0&&f<=g)return e.copy(r);const x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(ki,a);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return _l.subVectors(r,s),a=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(_l,a);const p=1/(m+x+d);return o=x*p,a=d*p,e.copy(n).addScaledVector(Bi,o).addScaledVector(ki,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const uh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yn={h:0,s:0,l:0},rr={h:0,s:0,l:0};function co(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Ht{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Se){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,ie.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ie.workingColorSpace){if(t=Ua(t,1),e=$t(e,0,1),n=$t(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=co(o,r,t+1/3),this.g=co(o,r,t),this.b=co(o,r,t-1/3)}return ie.toWorkingColorSpace(this,s),this}setStyle(t,e=Se){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Se){const n=uh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Bn(t.r),this.g=Bn(t.g),this.b=Bn(t.b),this}copyLinearToSRGB(t){return this.r=is(t.r),this.g=is(t.g),this.b=is(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Se){return ie.fromWorkingColorSpace(De.copy(this),t),Math.round($t(De.r*255,0,255))*65536+Math.round($t(De.g*255,0,255))*256+Math.round($t(De.b*255,0,255))}getHexString(t=Se){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.fromWorkingColorSpace(De.copy(this),e);const n=De.r,s=De.g,r=De.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ie.workingColorSpace){return ie.fromWorkingColorSpace(De.copy(this),e),t.r=De.r,t.g=De.g,t.b=De.b,t}getStyle(t=Se){ie.fromWorkingColorSpace(De.copy(this),t);const e=De.r,n=De.g,s=De.b;return t!==Se?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Yn),this.setHSL(Yn.h+t,Yn.s+e,Yn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Yn),t.getHSL(rr);const n=Us(Yn.h,rr.h,e),s=Us(Yn.s,rr.s,e),r=Us(Yn.l,rr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const De=new Ht;Ht.NAMES=uh;let rf=0;class Xs extends Ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rf++}),this.uuid=Ai(),this.name="",this.type="Material",this.blending=es,this.side=ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Do,this.blendDst=Io,this.blendEquation=di,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ht(0,0,0),this.blendAlpha=0,this.depthFunc=ss,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Li,this.stencilZFail=Li,this.stencilZPass=Li,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==es&&(n.blending=this.blending),this.side!==ti&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Do&&(n.blendSrc=this.blendSrc),this.blendDst!==Io&&(n.blendDst=this.blendDst),this.blendEquation!==di&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ss&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==nl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Li&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Li&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Li&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Si extends Xs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=Hc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ve=new H,or=new St;let of=0;class Ve{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:of++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=il,this.updateRanges=[],this.gpuType=mn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)or.fromBufferAttribute(this,e),or.applyMatrix3(t),this.setXY(e,or.x,or.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.applyMatrix3(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.applyMatrix4(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.applyNormalMatrix(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.transformDirection(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Zi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Oe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Zi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Zi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Zi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Zi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array),s=Oe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array),s=Oe(s,this.array),r=Oe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==il&&(t.usage=this.usage),t}}class fh extends Ve{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class dh extends Ve{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Jt extends Ve{constructor(t,e,n){super(new Float32Array(t),e,n)}}let af=0;const Qe=new ee,ho=new be,Gi=new H,Ye=new Ci,Ss=new Ci,Ce=new H;class Ae extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:af++}),this.uuid=Ai(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ah(t)?dh:fh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Qe.makeRotationFromQuaternion(t),this.applyMatrix4(Qe),this}rotateX(t){return Qe.makeRotationX(t),this.applyMatrix4(Qe),this}rotateY(t){return Qe.makeRotationY(t),this.applyMatrix4(Qe),this}rotateZ(t){return Qe.makeRotationZ(t),this.applyMatrix4(Qe),this}translate(t,e,n){return Qe.makeTranslation(t,e,n),this.applyMatrix4(Qe),this}scale(t,e,n){return Qe.makeScale(t,e,n),this.applyMatrix4(Qe),this}lookAt(t){return ho.lookAt(t),ho.updateMatrix(),this.applyMatrix4(ho.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gi).negate(),this.translate(Gi.x,Gi.y,Gi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Jt(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ci);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Ye.setFromBufferAttribute(r),this.morphTargetsRelative?(Ce.addVectors(this.boundingBox.min,Ye.min),this.boundingBox.expandByPoint(Ce),Ce.addVectors(this.boundingBox.max,Ye.max),this.boundingBox.expandByPoint(Ce)):(this.boundingBox.expandByPoint(Ye.min),this.boundingBox.expandByPoint(Ye.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ws);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){const n=this.boundingSphere.center;if(Ye.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Ss.setFromBufferAttribute(a),this.morphTargetsRelative?(Ce.addVectors(Ye.min,Ss.min),Ye.expandByPoint(Ce),Ce.addVectors(Ye.max,Ss.max),Ye.expandByPoint(Ce)):(Ye.expandByPoint(Ss.min),Ye.expandByPoint(Ss.max))}Ye.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ce.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ce));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ce.fromBufferAttribute(a,c),l&&(Gi.fromBufferAttribute(t,c),Ce.add(Gi)),s=Math.max(s,n.distanceToSquared(Ce))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ve(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let D=0;D<n.count;D++)a[D]=new H,l[D]=new H;const c=new H,h=new H,u=new H,d=new St,f=new St,g=new St,x=new H,m=new H;function p(D,E,w){c.fromBufferAttribute(n,D),h.fromBufferAttribute(n,E),u.fromBufferAttribute(n,w),d.fromBufferAttribute(r,D),f.fromBufferAttribute(r,E),g.fromBufferAttribute(r,w),h.sub(c),u.sub(c),f.sub(d),g.sub(d);const I=1/(f.x*g.y-g.x*f.y);isFinite(I)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(I),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(I),a[D].add(x),a[E].add(x),a[w].add(x),l[D].add(m),l[E].add(m),l[w].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let D=0,E=S.length;D<E;++D){const w=S[D],I=w.start,j=w.count;for(let B=I,z=I+j;B<z;B+=3)p(t.getX(B+0),t.getX(B+1),t.getX(B+2))}const v=new H,y=new H,L=new H,_=new H;function C(D){L.fromBufferAttribute(s,D),_.copy(L);const E=a[D];v.copy(E),v.sub(L.multiplyScalar(L.dot(E))).normalize(),y.crossVectors(_,E);const I=y.dot(l[D])<0?-1:1;o.setXYZW(D,v.x,v.y,v.z,I)}for(let D=0,E=S.length;D<E;++D){const w=S[D],I=w.start,j=w.count;for(let B=I,z=I+j;B<z;B+=3)C(t.getX(B+0)),C(t.getX(B+1)),C(t.getX(B+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ve(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new H,r=new H,o=new H,a=new H,l=new H,c=new H,h=new H,u=new H;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ce.fromBufferAttribute(t,e),Ce.normalize(),t.setXYZ(e,Ce.x,Ce.y,Ce.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let f=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new Ve(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ae,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const xl=new ee,ri=new ch,ar=new Ws,vl=new H,lr=new H,cr=new H,hr=new H,uo=new H,ur=new H,yl=new H,fr=new H;class qt extends be{constructor(t=new Ae,e=new Si){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){ur.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(uo.fromBufferAttribute(u,t),o?ur.addScaledVector(uo,h):ur.addScaledVector(uo.sub(e),h))}e.add(ur)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ar.copy(n.boundingSphere),ar.applyMatrix4(r),ri.copy(t.ray).recast(t.near),!(ar.containsPoint(ri.origin)===!1&&(ri.intersectSphere(ar,vl)===null||ri.origin.distanceToSquared(vl)>(t.far-t.near)**2))&&(xl.copy(r).invert(),ri.copy(t.ray).applyMatrix4(xl),!(n.boundingBox!==null&&ri.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ri)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){const m=d[g],p=o[m.materialIndex],S=Math.max(m.start,f.start),v=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=S,L=v;y<L;y+=3){const _=a.getX(y),C=a.getX(y+1),D=a.getX(y+2);s=dr(this,p,t,n,c,h,u,_,C,D),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){const S=a.getX(m),v=a.getX(m+1),y=a.getX(m+2);s=dr(this,o,t,n,c,h,u,S,v,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){const m=d[g],p=o[m.materialIndex],S=Math.max(m.start,f.start),v=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=S,L=v;y<L;y+=3){const _=y,C=y+1,D=y+2;s=dr(this,p,t,n,c,h,u,_,C,D),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){const S=m,v=m+1,y=m+2;s=dr(this,o,t,n,c,h,u,S,v,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function lf(i,t,e,n,s,r,o,a){let l;if(t.side===ke?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===ti,a),l===null)return null;fr.copy(a),fr.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(fr);return c<e.near||c>e.far?null:{distance:c,point:fr.clone(),object:i}}function dr(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,lr),i.getVertexPosition(l,cr),i.getVertexPosition(c,hr);const h=lf(i,t,e,n,lr,cr,hr,yl);if(h){const u=new H;cn.getBarycoord(yl,lr,cr,hr,u),s&&(h.uv=cn.getInterpolatedAttribute(s,a,l,c,u,new St)),r&&(h.uv1=cn.getInterpolatedAttribute(r,a,l,c,u,new St)),o&&(h.normal=cn.getInterpolatedAttribute(o,a,l,c,u,new H),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new H,materialIndex:0};cn.getNormal(lr,cr,hr,d.normal),h.face=d,h.barycoord=u}return h}class fe extends Ae{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Jt(c,3)),this.setAttribute("normal",new Jt(h,3)),this.setAttribute("uv",new Jt(u,2));function g(x,m,p,S,v,y,L,_,C,D,E){const w=y/C,I=L/D,j=y/2,B=L/2,z=_/2,F=C+1,U=D+1;let K=0,k=0;const $=new H;for(let tt=0;tt<U;tt++){const rt=tt*I-B;for(let xt=0;xt<F;xt++){const ot=xt*w-j;$[x]=ot*S,$[m]=rt*v,$[p]=z,c.push($.x,$.y,$.z),$[x]=0,$[m]=0,$[p]=_>0?1:-1,h.push($.x,$.y,$.z),u.push(xt/C),u.push(1-tt/D),K+=1}}for(let tt=0;tt<D;tt++)for(let rt=0;rt<C;rt++){const xt=d+rt+F*tt,ot=d+rt+F*(tt+1),Z=d+(rt+1)+F*(tt+1),Y=d+(rt+1)+F*tt;l.push(xt,ot,Y),l.push(ot,Z,Y),k+=6}a.addGroup(f,k,E),f+=k,d+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fe(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function us(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Be(i){const t={};for(let e=0;e<i.length;e++){const n=us(i[e]);for(const s in n)t[s]=n[s]}return t}function cf(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ph(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}const ks={clone:us,merge:Be};var hf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,uf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ue extends Xs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hf,this.fragmentShader=uf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=us(t.uniforms),this.uniformsGroups=cf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class mh extends be{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ee,this.projectionMatrix=new ee,this.projectionMatrixInverse=new ee,this.coordinateSystem=In}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Zn=new H,Ml=new St,Sl=new St;class Ze extends mh{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=hs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Is*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return hs*2*Math.atan(Math.tan(Is*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Zn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Zn.x,Zn.y).multiplyScalar(-t/Zn.z),Zn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zn.x,Zn.y).multiplyScalar(-t/Zn.z)}getViewSize(t,e){return this.getViewBounds(t,Ml,Sl),e.subVectors(Sl,Ml)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Is*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Hi=-90,Vi=1;class ff extends be{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Ze(Hi,Vi,t,e);s.layers=this.layers,this.add(s);const r=new Ze(Hi,Vi,t,e);r.layers=this.layers,this.add(r);const o=new Ze(Hi,Vi,t,e);o.layers=this.layers,this.add(o);const a=new Ze(Hi,Vi,t,e);a.layers=this.layers,this.add(a);const l=new Ze(Hi,Vi,t,e);l.layers=this.layers,this.add(l);const c=new Ze(Hi,Vi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===In)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===zr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class gh extends Ne{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:rs,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class df extends fn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new gh(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:pn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new fe(5,5,5),r=new Ue({name:"CubemapFromEquirect",uniforms:us(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ke,blending:Fn});r.uniforms.tEquirect.value=e;const o=new qt(s,r),a=e.minFilter;return e.minFilter===_i&&(e.minFilter=pn),new ff(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class un extends be{constructor(){super(),this.isGroup=!0,this.type="Group"}}const pf={type:"move"};class fo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new un,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new un,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new un,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const x of t.hand.values()){const m=e.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(pf)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new un;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class za{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ht(t),this.density=e}clone(){return new za(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class _h extends be{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yn,this.environmentIntensity=1,this.environmentRotation=new yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class mf extends Ne{constructor(t=null,e=1,n=1,s,r,o,a,l,c=je,h=je,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class bl extends Ve{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Wi=new ee,wl=new ee,pr=[],El=new Ci,gf=new ee,bs=new qt,ws=new Ws;class _f extends qt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new bl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,gf)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ci),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Wi),El.copy(t.boundingBox).applyMatrix4(Wi),this.boundingBox.union(El)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ws),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Wi),ws.copy(t.boundingSphere).applyMatrix4(Wi),this.boundingSphere.union(ws)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(bs.geometry=this.geometry,bs.material=this.material,bs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ws.copy(this.boundingSphere),ws.applyMatrix4(n),t.ray.intersectsSphere(ws)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Wi),wl.multiplyMatrices(n,Wi),bs.matrixWorld=wl,bs.raycast(t,pr);for(let o=0,a=pr.length;o<a;o++){const l=pr[o];l.instanceId=r,l.object=this,e.push(l)}pr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new bl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new mf(new Float32Array(s*this.count),s,this.count,Pa,mn));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const po=new H,xf=new H,vf=new jt;class Kn{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=po.subVectors(n,e).cross(xf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(po),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||vf.getNormalMatrix(t),s=this.coplanarPoint(po).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const oi=new Ws,mr=new H;class Fa{constructor(t=new Kn,e=new Kn,n=new Kn,s=new Kn,r=new Kn,o=new Kn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=In){const n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],x=s[10],m=s[11],p=s[12],S=s[13],v=s[14],y=s[15];if(n[0].setComponents(l-r,d-c,m-f,y-p).normalize(),n[1].setComponents(l+r,d+c,m+f,y+p).normalize(),n[2].setComponents(l+o,d+h,m+g,y+S).normalize(),n[3].setComponents(l-o,d-h,m-g,y-S).normalize(),n[4].setComponents(l-a,d-u,m-x,y-v).normalize(),e===In)n[5].setComponents(l+a,d+u,m+x,y+v).normalize();else if(e===zr)n[5].setComponents(a,u,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),oi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),oi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(oi)}intersectsSprite(t){return oi.center.set(0,0,0),oi.radius=.7071067811865476,oi.applyMatrix4(t.matrixWorld),this.intersectsSphere(oi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(mr.x=s.normal.x>0?t.max.x:t.min.x,mr.y=s.normal.y>0?t.max.y:t.min.y,mr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(mr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ri extends Ne{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class xh extends Ne{constructor(t,e,n,s,r,o,a,l,c,h=ns){if(h!==ns&&h!==ls)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ns&&(n=Mi),n===void 0&&h===ls&&(n=as),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:je,this.minFilter=l!==void 0?l:je,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Na(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Mn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);const h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new St:new H);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new H,s=[],r=[],o=[],a=new H,l=new ee;for(let f=0;f<=t;f++){const g=f/t;s[f]=this.getTangentAt(g,new H)}r[0]=new H,o[0]=new H;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos($t(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos($t(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Oa extends Mn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new St){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class yf extends Oa{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Ba(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const gr=new H,mo=new Ba,go=new Ba,_o=new Ba;class vh extends Mn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new H){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(gr.subVectors(s[0],s[1]).add(s[0]),c=gr);const u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(gr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=gr),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),mo.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,x,m),go.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,x,m),_o.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(mo.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),go.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),_o.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(mo.calc(l),go.calc(l),_o.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new H().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Tl(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Mf(i,t){const e=1-i;return e*e*t}function Sf(i,t){return 2*(1-i)*i*t}function bf(i,t){return i*i*t}function Ns(i,t,e,n){return Mf(i,t)+Sf(i,e)+bf(i,n)}function wf(i,t){const e=1-i;return e*e*e*t}function Ef(i,t){const e=1-i;return 3*e*e*i*t}function Tf(i,t){return 3*(1-i)*i*i*t}function Af(i,t){return i*i*i*t}function zs(i,t,e,n,s){return wf(i,t)+Ef(i,e)+Tf(i,n)+Af(i,s)}class yh extends Mn{constructor(t=new St,e=new St,n=new St,s=new St){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new St){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(zs(t,s.x,r.x,o.x,a.x),zs(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Cf extends Mn{constructor(t=new H,e=new H,n=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new H){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(zs(t,s.x,r.x,o.x,a.x),zs(t,s.y,r.y,o.y,a.y),zs(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Mh extends Mn{constructor(t=new St,e=new St){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new St){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new St){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Rf extends Mn{constructor(t=new H,e=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new H){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new H){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Sh extends Mn{constructor(t=new St,e=new St,n=new St){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new St){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ns(t,s.x,r.x,o.x),Ns(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class bh extends Mn{constructor(t=new H,e=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new H){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ns(t,s.x,r.x,o.x),Ns(t,s.y,r.y,o.y),Ns(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class wh extends Mn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new St){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Tl(a,l.x,c.x,h.x,u.x),Tl(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new St().fromArray(s))}return this}}var Or=Object.freeze({__proto__:null,ArcCurve:yf,CatmullRomCurve3:vh,CubicBezierCurve:yh,CubicBezierCurve3:Cf,EllipseCurve:Oa,LineCurve:Mh,LineCurve3:Rf,QuadraticBezierCurve:Sh,QuadraticBezierCurve3:bh,SplineCurve:wh});class Pf extends Mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Or[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Or[s.type]().fromJSON(s))}return this}}class ga extends Pf{constructor(t){super(),this.type="Path",this.currentPoint=new St,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Mh(this.currentPoint.clone(),new St(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new Sh(this.currentPoint.clone(),new St(t,e),new St(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new yh(this.currentPoint.clone(),new St(t,e),new St(n,s),new St(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new wh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){const c=new Oa(t,e,n,s,r,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class ce extends Ae{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],f=[];let g=0;const x=[],m=n/2;let p=0;S(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Jt(u,3)),this.setAttribute("normal",new Jt(d,3)),this.setAttribute("uv",new Jt(f,2));function S(){const y=new H,L=new H;let _=0;const C=(e-t)/n;for(let D=0;D<=r;D++){const E=[],w=D/r,I=w*(e-t)+t;for(let j=0;j<=s;j++){const B=j/s,z=B*l+a,F=Math.sin(z),U=Math.cos(z);L.x=I*F,L.y=-w*n+m,L.z=I*U,u.push(L.x,L.y,L.z),y.set(F,C,U).normalize(),d.push(y.x,y.y,y.z),f.push(B,1-w),E.push(g++)}x.push(E)}for(let D=0;D<s;D++)for(let E=0;E<r;E++){const w=x[E][D],I=x[E+1][D],j=x[E+1][D+1],B=x[E][D+1];(t>0||E!==0)&&(h.push(w,I,B),_+=3),(e>0||E!==r-1)&&(h.push(I,j,B),_+=3)}c.addGroup(p,_,0),p+=_}function v(y){const L=g,_=new St,C=new H;let D=0;const E=y===!0?t:e,w=y===!0?1:-1;for(let j=1;j<=s;j++)u.push(0,m*w,0),d.push(0,w,0),f.push(.5,.5),g++;const I=g;for(let j=0;j<=s;j++){const z=j/s*l+a,F=Math.cos(z),U=Math.sin(z);C.x=E*U,C.y=m*w,C.z=E*F,u.push(C.x,C.y,C.z),d.push(0,w,0),_.x=F*.5+.5,_.y=U*.5*w+.5,f.push(_.x,_.y),g++}for(let j=0;j<s;j++){const B=L+j,z=I+j;y===!0?h.push(z,z+1,B):h.push(z+1,z,B),D+=3}c.addGroup(p,D,y===!0?1:2),p+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ce(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class xn extends ce{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new xn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ka extends Ae{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Jt(r,3)),this.setAttribute("normal",new Jt(r.slice(),3)),this.setAttribute("uv",new Jt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){const v=new H,y=new H,L=new H;for(let _=0;_<e.length;_+=3)f(e[_+0],v),f(e[_+1],y),f(e[_+2],L),l(v,y,L,S)}function l(S,v,y,L){const _=L+1,C=[];for(let D=0;D<=_;D++){C[D]=[];const E=S.clone().lerp(y,D/_),w=v.clone().lerp(y,D/_),I=_-D;for(let j=0;j<=I;j++)j===0&&D===_?C[D][j]=E:C[D][j]=E.clone().lerp(w,j/I)}for(let D=0;D<_;D++)for(let E=0;E<2*(_-D)-1;E++){const w=Math.floor(E/2);E%2===0?(d(C[D][w+1]),d(C[D+1][w]),d(C[D][w])):(d(C[D][w+1]),d(C[D+1][w+1]),d(C[D+1][w]))}}function c(S){const v=new H;for(let y=0;y<r.length;y+=3)v.x=r[y+0],v.y=r[y+1],v.z=r[y+2],v.normalize().multiplyScalar(S),r[y+0]=v.x,r[y+1]=v.y,r[y+2]=v.z}function h(){const S=new H;for(let v=0;v<r.length;v+=3){S.x=r[v+0],S.y=r[v+1],S.z=r[v+2];const y=m(S)/2/Math.PI+.5,L=p(S)/Math.PI+.5;o.push(y,1-L)}g(),u()}function u(){for(let S=0;S<o.length;S+=6){const v=o[S+0],y=o[S+2],L=o[S+4],_=Math.max(v,y,L),C=Math.min(v,y,L);_>.9&&C<.1&&(v<.2&&(o[S+0]+=1),y<.2&&(o[S+2]+=1),L<.2&&(o[S+4]+=1))}}function d(S){r.push(S.x,S.y,S.z)}function f(S,v){const y=S*3;v.x=t[y+0],v.y=t[y+1],v.z=t[y+2]}function g(){const S=new H,v=new H,y=new H,L=new H,_=new St,C=new St,D=new St;for(let E=0,w=0;E<r.length;E+=9,w+=6){S.set(r[E+0],r[E+1],r[E+2]),v.set(r[E+3],r[E+4],r[E+5]),y.set(r[E+6],r[E+7],r[E+8]),_.set(o[w+0],o[w+1]),C.set(o[w+2],o[w+3]),D.set(o[w+4],o[w+5]),L.copy(S).add(v).add(y).divideScalar(3);const I=m(L);x(_,w+0,S,I),x(C,w+2,v,I),x(D,w+4,y,I)}}function x(S,v,y,L){L<0&&S.x===1&&(o[v]=S.x-1),y.x===0&&y.z===0&&(o[v]=L/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ka(t.vertices,t.indices,t.radius,t.details)}}class Un extends ka{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Un(t.radius,t.detail)}}class Qn extends ga{constructor(t){super(t),this.uuid=Ai(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new ga().fromJSON(s))}return this}}class Lf{static triangulate(t,e,n=2){const s=e&&e.length,r=s?e[0]*n:t.length;let o=Eh(t,0,r,n,!0);const a=[];if(!o||o.next===o.prev)return a;let l,c,h,u,d,f,g;if(s&&(o=zf(t,e,o,n)),t.length>80*n){l=h=t[0],c=u=t[1];for(let x=n;x<r;x+=n)d=t[x],f=t[x+1],d<l&&(l=d),f<c&&(c=f),d>h&&(h=d),f>u&&(u=f);g=Math.max(h-l,u-c),g=g!==0?32767/g:0}return Gs(o,a,n,l,c,g,0),a}}function Eh(i,t,e,n,s){let r,o;if(s===Yf(i,t,e,n)>0)for(r=t;r<e;r+=n)o=Al(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=Al(r,i[r],i[r+1],o);return o&&Hr(o,o.next)&&(Vs(o),o=o.next),o}function bi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Hr(e,e.next)||me(e.prev,e,e.next)===0)){if(Vs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Gs(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Gf(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?If(i,n,s,r):Df(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),Vs(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Uf(bi(i),t,e),Gs(i,t,e,n,s,r,2)):o===2&&Nf(i,t,e,n,s,r):Gs(bi(i),t,e,n,s,r,1);break}}}function Df(i){const t=i.prev,e=i,n=i.next;if(me(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,d=s>r?s>o?s:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c;let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&$i(s,a,r,l,o,c,g.x,g.y)&&me(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function If(i,t,e,n){const s=i.prev,r=i,o=i.next;if(me(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=a<l?a<c?a:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,x=a>l?a>c?a:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,p=_a(f,g,t,e,n),S=_a(x,m,t,e,n);let v=i.prevZ,y=i.nextZ;for(;v&&v.z>=p&&y&&y.z<=S;){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&$i(a,h,l,u,c,d,v.x,v.y)&&me(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&$i(a,h,l,u,c,d,y.x,y.y)&&me(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=p;){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&$i(a,h,l,u,c,d,v.x,v.y)&&me(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=S;){if(y.x>=f&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&$i(a,h,l,u,c,d,y.x,y.y)&&me(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Uf(i,t,e){let n=i;do{const s=n.prev,r=n.next.next;!Hr(s,r)&&Th(s,n,n.next,r)&&Hs(s,r)&&Hs(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Vs(n),Vs(n.next),n=i=r),n=n.next}while(n!==i);return bi(n)}function Nf(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Wf(o,a)){let l=Ah(o,a);o=bi(o,o.next),l=bi(l,l.next),Gs(o,t,e,n,s,r,0),Gs(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function zf(i,t,e,n){const s=[];let r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Eh(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(Vf(c));for(s.sort(Ff),r=0;r<s.length;r++)e=Of(s[r],e);return e}function Ff(i,t){return i.x-t.x}function Of(i,t){const e=Bf(i,t);if(!e)return t;const n=Ah(e,i);return bi(n,n.next),bi(e,e.next)}function Bf(i,t){let e=t,n=-1/0,s;const r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,l=s.x,c=s.y;let h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&$i(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),Hs(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&kf(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function kf(i,t){return me(i.prev,i,t.prev)<0&&me(t.next,i,i.next)<0}function Gf(i,t,e,n){let s=i;do s.z===0&&(s.z=_a(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Hf(s)}function Hf(i){let t,e,n,s,r,o,a,l,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function _a(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Vf(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function $i(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Wf(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Xf(i,t)&&(Hs(i,t)&&Hs(t,i)&&qf(i,t)&&(me(i.prev,i,t.prev)||me(i,t.prev,t))||Hr(i,t)&&me(i.prev,i,i.next)>0&&me(t.prev,t,t.next)>0)}function me(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Hr(i,t){return i.x===t.x&&i.y===t.y}function Th(i,t,e,n){const s=xr(me(i,t,e)),r=xr(me(i,t,n)),o=xr(me(e,n,i)),a=xr(me(e,n,t));return!!(s!==r&&o!==a||s===0&&_r(i,e,t)||r===0&&_r(i,n,t)||o===0&&_r(e,i,n)||a===0&&_r(e,t,n))}function _r(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function xr(i){return i>0?1:i<0?-1:0}function Xf(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Th(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Hs(i,t){return me(i.prev,i,i.next)<0?me(i,t,i.next)>=0&&me(i,i.prev,t)>=0:me(i,t,i.prev)<0||me(i,i.next,t)<0}function qf(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Ah(i,t){const e=new xa(i.i,i.x,i.y),n=new xa(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Al(i,t,e,n){const s=new xa(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Vs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function xa(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Yf(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class kn{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return kn.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Cl(t),Rl(n,t);let o=t.length;e.forEach(Cl);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Rl(n,e[l]);const a=Lf.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function Cl(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Rl(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class fs extends Ae{constructor(t=new Qn([new St(.5,.5),new St(-.5,.5),new St(-.5,-.5),new St(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new Jt(s,3)),this.setAttribute("uv",new Jt(r,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,S=e.UVGenerator!==void 0?e.UVGenerator:Zf;let v,y=!1,L,_,C,D;p&&(v=p.getSpacedPoints(h),y=!0,d=!1,L=p.computeFrenetFrames(h,!1),_=new H,C=new H,D=new H),d||(m=0,f=0,g=0,x=0);const E=a.extractPoints(c);let w=E.shape;const I=E.holes;if(!kn.isClockWise(w)){w=w.reverse();for(let mt=0,J=I.length;mt<J;mt++){const R=I[mt];kn.isClockWise(R)&&(I[mt]=R.reverse())}}const B=kn.triangulateShape(w,I),z=w;for(let mt=0,J=I.length;mt<J;mt++){const R=I[mt];w=w.concat(R)}function F(mt,J,R){return J||console.error("THREE.ExtrudeGeometry: vec does not exist"),mt.clone().addScaledVector(J,R)}const U=w.length,K=B.length;function k(mt,J,R){let q,T,nt;const it=mt.x-J.x,X=mt.y-J.y,A=R.x-mt.x,b=R.y-mt.y,M=it*it+X*X,N=it*b-X*A;if(Math.abs(N)>Number.EPSILON){const G=Math.sqrt(M),V=Math.sqrt(A*A+b*b),O=J.x-X/G,at=J.y+it/G,ft=R.x-b/V,ht=R.y+A/V,yt=((ft-O)*b-(ht-at)*A)/(it*b-X*A);q=O+it*yt-mt.x,T=at+X*yt-mt.y;const lt=q*q+T*T;if(lt<=2)return new St(q,T);nt=Math.sqrt(lt/2)}else{let G=!1;it>Number.EPSILON?A>Number.EPSILON&&(G=!0):it<-Number.EPSILON?A<-Number.EPSILON&&(G=!0):Math.sign(X)===Math.sign(b)&&(G=!0),G?(q=-X,T=it,nt=Math.sqrt(M)):(q=it,T=X,nt=Math.sqrt(M/2))}return new St(q/nt,T/nt)}const $=[];for(let mt=0,J=z.length,R=J-1,q=mt+1;mt<J;mt++,R++,q++)R===J&&(R=0),q===J&&(q=0),$[mt]=k(z[mt],z[R],z[q]);const tt=[];let rt,xt=$.concat();for(let mt=0,J=I.length;mt<J;mt++){const R=I[mt];rt=[];for(let q=0,T=R.length,nt=T-1,it=q+1;q<T;q++,nt++,it++)nt===T&&(nt=0),it===T&&(it=0),rt[q]=k(R[q],R[nt],R[it]);tt.push(rt),xt=xt.concat(rt)}for(let mt=0;mt<m;mt++){const J=mt/m,R=f*Math.cos(J*Math.PI/2),q=g*Math.sin(J*Math.PI/2)+x;for(let T=0,nt=z.length;T<nt;T++){const it=F(z[T],$[T],q);st(it.x,it.y,-R)}for(let T=0,nt=I.length;T<nt;T++){const it=I[T];rt=tt[T];for(let X=0,A=it.length;X<A;X++){const b=F(it[X],rt[X],q);st(b.x,b.y,-R)}}}const ot=g+x;for(let mt=0;mt<U;mt++){const J=d?F(w[mt],xt[mt],ot):w[mt];y?(C.copy(L.normals[0]).multiplyScalar(J.x),_.copy(L.binormals[0]).multiplyScalar(J.y),D.copy(v[0]).add(C).add(_),st(D.x,D.y,D.z)):st(J.x,J.y,0)}for(let mt=1;mt<=h;mt++)for(let J=0;J<U;J++){const R=d?F(w[J],xt[J],ot):w[J];y?(C.copy(L.normals[mt]).multiplyScalar(R.x),_.copy(L.binormals[mt]).multiplyScalar(R.y),D.copy(v[mt]).add(C).add(_),st(D.x,D.y,D.z)):st(R.x,R.y,u/h*mt)}for(let mt=m-1;mt>=0;mt--){const J=mt/m,R=f*Math.cos(J*Math.PI/2),q=g*Math.sin(J*Math.PI/2)+x;for(let T=0,nt=z.length;T<nt;T++){const it=F(z[T],$[T],q);st(it.x,it.y,u+R)}for(let T=0,nt=I.length;T<nt;T++){const it=I[T];rt=tt[T];for(let X=0,A=it.length;X<A;X++){const b=F(it[X],rt[X],q);y?st(b.x,b.y+v[h-1].y,v[h-1].x+R):st(b.x,b.y,u+R)}}}Z(),Y();function Z(){const mt=s.length/3;if(d){let J=0,R=U*J;for(let q=0;q<K;q++){const T=B[q];At(T[2]+R,T[1]+R,T[0]+R)}J=h+m*2,R=U*J;for(let q=0;q<K;q++){const T=B[q];At(T[0]+R,T[1]+R,T[2]+R)}}else{for(let J=0;J<K;J++){const R=B[J];At(R[2],R[1],R[0])}for(let J=0;J<K;J++){const R=B[J];At(R[0]+U*h,R[1]+U*h,R[2]+U*h)}}n.addGroup(mt,s.length/3-mt,0)}function Y(){const mt=s.length/3;let J=0;ct(z,J),J+=z.length;for(let R=0,q=I.length;R<q;R++){const T=I[R];ct(T,J),J+=T.length}n.addGroup(mt,s.length/3-mt,1)}function ct(mt,J){let R=mt.length;for(;--R>=0;){const q=R;let T=R-1;T<0&&(T=mt.length-1);for(let nt=0,it=h+m*2;nt<it;nt++){const X=U*nt,A=U*(nt+1),b=J+q+X,M=J+T+X,N=J+T+A,G=J+q+A;wt(b,M,N,G)}}}function st(mt,J,R){l.push(mt),l.push(J),l.push(R)}function At(mt,J,R){gt(mt),gt(J),gt(R);const q=s.length/3,T=S.generateTopUV(n,s,q-3,q-2,q-1);Pt(T[0]),Pt(T[1]),Pt(T[2])}function wt(mt,J,R,q){gt(mt),gt(J),gt(q),gt(J),gt(R),gt(q);const T=s.length/3,nt=S.generateSideWallUV(n,s,T-6,T-3,T-2,T-1);Pt(nt[0]),Pt(nt[1]),Pt(nt[3]),Pt(nt[1]),Pt(nt[2]),Pt(nt[3])}function gt(mt){s.push(l[mt*3+0]),s.push(l[mt*3+1]),s.push(l[mt*3+2])}function Pt(mt){r.push(mt.x),r.push(mt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return jf(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Or[s.type]().fromJSON(s)),new fs(n,t.options)}}const Zf={generateTopUV:function(i,t,e,n,s){const r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new St(r,o),new St(a,l),new St(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],g=t[s*3+2],x=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new St(o,1-l),new St(c,1-u),new St(d,1-g),new St(x,1-p)]:[new St(a,1-l),new St(h,1-u),new St(f,1-g),new St(m,1-p)]}};function jf(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class vn extends Ae{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){const S=p*d-o;for(let v=0;v<c;v++){const y=v*u-r;g.push(y,-S,0),x.push(0,0,1),m.push(v/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<a;S++){const v=S+c*p,y=S+c*(p+1),L=S+1+c*(p+1),_=S+1+c*p;f.push(v,y,_),f.push(y,L,_)}this.setIndex(f),this.setAttribute("position",new Jt(g,3)),this.setAttribute("normal",new Jt(x,3)),this.setAttribute("uv",new Jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vn(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ga extends Ae{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],l=[],c=[],h=[];let u=t;const d=(e-t)/s,f=new H,g=new St;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){const p=r+m/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let x=0;x<s;x++){const m=x*(n+1);for(let p=0;p<n;p++){const S=p+m,v=S,y=S+n+1,L=S+n+2,_=S+1;a.push(v,y,_),a.push(y,L,_)}}this.setIndex(a),this.setAttribute("position",new Jt(l,3)),this.setAttribute("normal",new Jt(c,3)),this.setAttribute("uv",new Jt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ga(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Vr extends Ae{constructor(t=new Qn([new St(0,.5),new St(-.5,-.5),new St(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],r=[],o=[];let a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Jt(s,3)),this.setAttribute("normal",new Jt(r,3)),this.setAttribute("uv",new Jt(o,2));function c(h){const u=s.length/3,d=h.extractPoints(e);let f=d.shape;const g=d.holes;kn.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){const S=g[m];kn.isClockWise(S)===!0&&(g[m]=S.reverse())}const x=kn.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){const S=g[m];f=f.concat(S)}for(let m=0,p=f.length;m<p;m++){const S=f[m];s.push(S.x,S.y,0),r.push(0,0,1),o.push(S.x,S.y)}for(let m=0,p=x.length;m<p;m++){const S=x[m],v=S[0]+u,y=S[1]+u,L=S[2]+u;n.push(v,y,L),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return $f(e,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const o=e[t.shapes[s]];n.push(o)}return new Vr(n,t.curveSegments)}}function $f(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class Nn extends Ae{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new H,d=new H,f=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){const S=[],v=p/n;let y=0;p===0&&o===0?y=.5/e:p===n&&l===Math.PI&&(y=-.5/e);for(let L=0;L<=e;L++){const _=L/e;u.x=-t*Math.cos(s+_*r)*Math.sin(o+v*a),u.y=t*Math.cos(o+v*a),u.z=t*Math.sin(s+_*r)*Math.sin(o+v*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(_+y,1-v),S.push(c++)}h.push(S)}for(let p=0;p<n;p++)for(let S=0;S<e;S++){const v=h[p][S+1],y=h[p][S],L=h[p+1][S],_=h[p+1][S+1];(p!==0||o>0)&&f.push(v,y,_),(p!==n-1||l<Math.PI)&&f.push(y,L,_)}this.setIndex(f),this.setAttribute("position",new Jt(g,3)),this.setAttribute("normal",new Jt(x,3)),this.setAttribute("uv",new Jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Nn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class wi extends Ae{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],l=[],c=[],h=new H,u=new H,d=new H;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){const x=g/s*r,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){const x=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,S=(s+1)*f+g;o.push(x,m,S),o.push(m,p,S)}this.setIndex(o),this.setAttribute("position",new Jt(a,3)),this.setAttribute("normal",new Jt(l,3)),this.setAttribute("uv",new Jt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wi(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Ha extends Ae{constructor(t=new bh(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new H,l=new H,c=new St;let h=new H;const u=[],d=[],f=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Jt(u,3)),this.setAttribute("normal",new Jt(d,3)),this.setAttribute("uv",new Jt(f,2));function x(){for(let v=0;v<e;v++)m(v);m(r===!1?e:0),S(),p()}function m(v){h=t.getPointAt(v/e,h);const y=o.normals[v],L=o.binormals[v];for(let _=0;_<=s;_++){const C=_/s*Math.PI*2,D=Math.sin(C),E=-Math.cos(C);l.x=E*y.x+D*L.x,l.y=E*y.y+D*L.y,l.z=E*y.z+D*L.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let v=1;v<=e;v++)for(let y=1;y<=s;y++){const L=(s+1)*(v-1)+(y-1),_=(s+1)*v+(y-1),C=(s+1)*v+y,D=(s+1)*(v-1)+y;g.push(L,_,D),g.push(_,C,D)}}function S(){for(let v=0;v<=e;v++)for(let y=0;y<=s;y++)c.x=v/e,c.y=y/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Ha(new Or[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Kf extends Ue{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Gt extends Xs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rh,this.normalScale=new St(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Pl extends Gt{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new St(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return $t(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ht(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ht(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ht(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Jf extends Xs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=mu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Qf extends Xs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Va extends be{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ht(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class td extends Va{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(be.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ht(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const xo=new ee,Ll=new H,Dl=new H;class Ch{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new St(512,512),this.map=null,this.mapPass=null,this.matrix=new ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fa,this._frameExtents=new St(1,1),this._viewportCount=1,this._viewports=[new _e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Ll.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ll),Dl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Dl),e.updateMatrixWorld(),xo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(xo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class ed extends Ch{constructor(){super(new Ze(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=hs*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class nd extends Va{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(be.DEFAULT_UP),this.updateMatrix(),this.target=new be,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new ed}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Wa extends mh{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class id extends Ch{constructor(){super(new Wa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Il extends Va{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(be.DEFAULT_UP),this.updateMatrix(),this.target=new be,this.shadow=new id}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class sd extends Ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}class rd{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Ul(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Ul();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Ul(){return performance.now()}class Nl{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=$t(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos($t(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class od extends Ti{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function zl(i,t,e,n){const s=ad(n);switch(e){case Qc:return i*t;case eh:return i*t;case nh:return i*t*2;case Pa:return i*t/s.components*s.byteLength;case La:return i*t/s.components*s.byteLength;case ih:return i*t*2/s.components*s.byteLength;case Da:return i*t*2/s.components*s.byteLength;case th:return i*t*3/s.components*s.byteLength;case hn:return i*t*4/s.components*s.byteLength;case Ia:return i*t*4/s.components*s.byteLength;case Er:case Tr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ar:case Cr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Xo:case Yo:return Math.max(i,16)*Math.max(t,8)/4;case Wo:case qo:return Math.max(i,8)*Math.max(t,8)/2;case Zo:case jo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case $o:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ko:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Jo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Qo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ta:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ea:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case na:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ia:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case sa:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ra:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case oa:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case aa:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case la:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ca:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ha:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Rr:case ua:case fa:return Math.ceil(i/4)*Math.ceil(t/4)*16;case sh:case da:return Math.ceil(i/4)*Math.ceil(t/4)*8;case pa:case ma:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ad(i){switch(i){case Gn:case $c:return{byteLength:1,components:1};case Bs:case Kc:case On:return{byteLength:2,components:1};case Ca:case Ra:return{byteLength:2,components:4};case Mi:case Aa:case mn:return{byteLength:4,components:1};case Jc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ea}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ea);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Rh(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function ld(i){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const x=u[f];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var cd=`#ifdef USE_ALPHAHASH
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
#endif`,$d=`#ifdef USE_GRADIENTMAP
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
}`,Kd=`#ifdef USE_LIGHTMAP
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
#endif`,$p=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Kp=`#ifdef USE_SKINNING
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
}`,Kt={alphahash_fragment:cd,alphahash_pars_fragment:hd,alphamap_fragment:ud,alphamap_pars_fragment:fd,alphatest_fragment:dd,alphatest_pars_fragment:pd,aomap_fragment:md,aomap_pars_fragment:gd,batching_pars_vertex:_d,batching_vertex:xd,begin_vertex:vd,beginnormal_vertex:yd,bsdfs:Md,iridescence_fragment:Sd,bumpmap_pars_fragment:bd,clipping_planes_fragment:wd,clipping_planes_pars_fragment:Ed,clipping_planes_pars_vertex:Td,clipping_planes_vertex:Ad,color_fragment:Cd,color_pars_fragment:Rd,color_pars_vertex:Pd,color_vertex:Ld,common:Dd,cube_uv_reflection_fragment:Id,defaultnormal_vertex:Ud,displacementmap_pars_vertex:Nd,displacementmap_vertex:zd,emissivemap_fragment:Fd,emissivemap_pars_fragment:Od,colorspace_fragment:Bd,colorspace_pars_fragment:kd,envmap_fragment:Gd,envmap_common_pars_fragment:Hd,envmap_pars_fragment:Vd,envmap_pars_vertex:Wd,envmap_physical_pars_fragment:ep,envmap_vertex:Xd,fog_vertex:qd,fog_pars_vertex:Yd,fog_fragment:Zd,fog_pars_fragment:jd,gradientmap_pars_fragment:$d,lightmap_pars_fragment:Kd,lights_lambert_fragment:Jd,lights_lambert_pars_fragment:Qd,lights_pars_begin:tp,lights_toon_fragment:np,lights_toon_pars_fragment:ip,lights_phong_fragment:sp,lights_phong_pars_fragment:rp,lights_physical_fragment:op,lights_physical_pars_fragment:ap,lights_fragment_begin:lp,lights_fragment_maps:cp,lights_fragment_end:hp,logdepthbuf_fragment:up,logdepthbuf_pars_fragment:fp,logdepthbuf_pars_vertex:dp,logdepthbuf_vertex:pp,map_fragment:mp,map_pars_fragment:gp,map_particle_fragment:_p,map_particle_pars_fragment:xp,metalnessmap_fragment:vp,metalnessmap_pars_fragment:yp,morphinstance_vertex:Mp,morphcolor_vertex:Sp,morphnormal_vertex:bp,morphtarget_pars_vertex:wp,morphtarget_vertex:Ep,normal_fragment_begin:Tp,normal_fragment_maps:Ap,normal_pars_fragment:Cp,normal_pars_vertex:Rp,normal_vertex:Pp,normalmap_pars_fragment:Lp,clearcoat_normal_fragment_begin:Dp,clearcoat_normal_fragment_maps:Ip,clearcoat_pars_fragment:Up,iridescence_pars_fragment:Np,opaque_fragment:zp,packing:Fp,premultiplied_alpha_fragment:Op,project_vertex:Bp,dithering_fragment:kp,dithering_pars_fragment:Gp,roughnessmap_fragment:Hp,roughnessmap_pars_fragment:Vp,shadowmap_pars_fragment:Wp,shadowmap_pars_vertex:Xp,shadowmap_vertex:qp,shadowmask_pars_fragment:Yp,skinbase_vertex:Zp,skinning_pars_vertex:jp,skinning_vertex:$p,skinnormal_vertex:Kp,specularmap_fragment:Jp,specularmap_pars_fragment:Qp,tonemapping_fragment:tm,tonemapping_pars_fragment:em,transmission_fragment:nm,transmission_pars_fragment:im,uv_pars_fragment:sm,uv_pars_vertex:rm,uv_vertex:om,worldpos_vertex:am,background_vert:lm,background_frag:cm,backgroundCube_vert:hm,backgroundCube_frag:um,cube_vert:fm,cube_frag:dm,depth_vert:pm,depth_frag:mm,distanceRGBA_vert:gm,distanceRGBA_frag:_m,equirect_vert:xm,equirect_frag:vm,linedashed_vert:ym,linedashed_frag:Mm,meshbasic_vert:Sm,meshbasic_frag:bm,meshlambert_vert:wm,meshlambert_frag:Em,meshmatcap_vert:Tm,meshmatcap_frag:Am,meshnormal_vert:Cm,meshnormal_frag:Rm,meshphong_vert:Pm,meshphong_frag:Lm,meshphysical_vert:Dm,meshphysical_frag:Im,meshtoon_vert:Um,meshtoon_frag:Nm,points_vert:zm,points_frag:Fm,shadow_vert:Om,shadow_frag:Bm,sprite_vert:km,sprite_frag:Gm},Ut={common:{diffuse:{value:new Ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new St(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new Ht(16777215)},opacity:{value:1},center:{value:new St(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},dn={basic:{uniforms:Be([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:Be([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Ht(0)}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:Be([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Ht(0)},specular:{value:new Ht(1118481)},shininess:{value:30}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:Be([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new Ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:Be([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new Ht(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:Be([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:Be([Ut.points,Ut.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:Be([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:Be([Ut.common,Ut.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:Be([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:Be([Ut.sprite,Ut.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distanceRGBA:{uniforms:Be([Ut.common,Ut.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distanceRGBA_vert,fragmentShader:Kt.distanceRGBA_frag},shadow:{uniforms:Be([Ut.lights,Ut.fog,{color:{value:new Ht(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};dn.physical={uniforms:Be([dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new St(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new Ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new St},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new Ht(0)},specularColor:{value:new Ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new St},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};const vr={r:0,b:0,g:0},ai=new yn,Hm=new ee;function Vm(i,t,e,n,s,r,o){const a=new Ht(0);let l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?e:t).get(y)),y}function x(v){let y=!1;const L=g(v);L===null?p(a,l):L&&L.isColor&&(p(L,1),y=!0);const _=i.xr.getEnvironmentBlendMode();_==="additive"?n.buffers.color.setClear(0,0,0,1,o):_==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,y){const L=g(y);L&&(L.isCubeTexture||L.mapping===Gr)?(h===void 0&&(h=new qt(new fe(1,1,1),new Ue({name:"BackgroundCubeMaterial",uniforms:us(dn.backgroundCube.uniforms),vertexShader:dn.backgroundCube.vertexShader,fragmentShader:dn.backgroundCube.fragmentShader,side:ke,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(_,C,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ai.copy(y.backgroundRotation),ai.x*=-1,ai.y*=-1,ai.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(ai.y*=-1,ai.z*=-1),h.material.uniforms.envMap.value=L,h.material.uniforms.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Hm.makeRotationFromEuler(ai)),h.material.toneMapped=ie.getTransfer(L.colorSpace)!==ae,(u!==L||d!==L.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=L,d=L.version,f=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):L&&L.isTexture&&(c===void 0&&(c=new qt(new vn(2,2),new Ue({name:"BackgroundMaterial",uniforms:us(dn.background.uniforms),vertexShader:dn.background.vertexShader,fragmentShader:dn.background.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=L,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=ie.getTransfer(L.colorSpace)!==ae,L.matrixAutoUpdate===!0&&L.updateMatrix(),c.material.uniforms.uvTransform.value.copy(L.matrix),(u!==L||d!==L.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=L,d=L.version,f=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function p(v,y){v.getRGB(vr,ph(i)),n.buffers.color.setClear(vr.r,vr.g,vr.b,y,o)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),l=y,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,p(a,l)},render:x,addToRenderList:m,dispose:S}}function Wm(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,o=!1;function a(w,I,j,B,z){let F=!1;const U=u(B,j,I);r!==U&&(r=U,c(r.object)),F=f(w,B,j,z),F&&g(w,B,j,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,y(w,I,j,B),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return i.createVertexArray()}function c(w){return i.bindVertexArray(w)}function h(w){return i.deleteVertexArray(w)}function u(w,I,j){const B=j.wireframe===!0;let z=n[w.id];z===void 0&&(z={},n[w.id]=z);let F=z[I.id];F===void 0&&(F={},z[I.id]=F);let U=F[B];return U===void 0&&(U=d(l()),F[B]=U),U}function d(w){const I=[],j=[],B=[];for(let z=0;z<e;z++)I[z]=0,j[z]=0,B[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:j,attributeDivisors:B,object:w,attributes:{},index:null}}function f(w,I,j,B){const z=r.attributes,F=I.attributes;let U=0;const K=j.getAttributes();for(const k in K)if(K[k].location>=0){const tt=z[k];let rt=F[k];if(rt===void 0&&(k==="instanceMatrix"&&w.instanceMatrix&&(rt=w.instanceMatrix),k==="instanceColor"&&w.instanceColor&&(rt=w.instanceColor)),tt===void 0||tt.attribute!==rt||rt&&tt.data!==rt.data)return!0;U++}return r.attributesNum!==U||r.index!==B}function g(w,I,j,B){const z={},F=I.attributes;let U=0;const K=j.getAttributes();for(const k in K)if(K[k].location>=0){let tt=F[k];tt===void 0&&(k==="instanceMatrix"&&w.instanceMatrix&&(tt=w.instanceMatrix),k==="instanceColor"&&w.instanceColor&&(tt=w.instanceColor));const rt={};rt.attribute=tt,tt&&tt.data&&(rt.data=tt.data),z[k]=rt,U++}r.attributes=z,r.attributesNum=U,r.index=B}function x(){const w=r.newAttributes;for(let I=0,j=w.length;I<j;I++)w[I]=0}function m(w){p(w,0)}function p(w,I){const j=r.newAttributes,B=r.enabledAttributes,z=r.attributeDivisors;j[w]=1,B[w]===0&&(i.enableVertexAttribArray(w),B[w]=1),z[w]!==I&&(i.vertexAttribDivisor(w,I),z[w]=I)}function S(){const w=r.newAttributes,I=r.enabledAttributes;for(let j=0,B=I.length;j<B;j++)I[j]!==w[j]&&(i.disableVertexAttribArray(j),I[j]=0)}function v(w,I,j,B,z,F,U){U===!0?i.vertexAttribIPointer(w,I,j,z,F):i.vertexAttribPointer(w,I,j,B,z,F)}function y(w,I,j,B){x();const z=B.attributes,F=j.getAttributes(),U=I.defaultAttributeValues;for(const K in F){const k=F[K];if(k.location>=0){let $=z[K];if($===void 0&&(K==="instanceMatrix"&&w.instanceMatrix&&($=w.instanceMatrix),K==="instanceColor"&&w.instanceColor&&($=w.instanceColor)),$!==void 0){const tt=$.normalized,rt=$.itemSize,xt=t.get($);if(xt===void 0)continue;const ot=xt.buffer,Z=xt.type,Y=xt.bytesPerElement,ct=Z===i.INT||Z===i.UNSIGNED_INT||$.gpuType===Aa;if($.isInterleavedBufferAttribute){const st=$.data,At=st.stride,wt=$.offset;if(st.isInstancedInterleavedBuffer){for(let gt=0;gt<k.locationSize;gt++)p(k.location+gt,st.meshPerAttribute);w.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let gt=0;gt<k.locationSize;gt++)m(k.location+gt);i.bindBuffer(i.ARRAY_BUFFER,ot);for(let gt=0;gt<k.locationSize;gt++)v(k.location+gt,rt/k.locationSize,Z,tt,At*Y,(wt+rt/k.locationSize*gt)*Y,ct)}else{if($.isInstancedBufferAttribute){for(let st=0;st<k.locationSize;st++)p(k.location+st,$.meshPerAttribute);w.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let st=0;st<k.locationSize;st++)m(k.location+st);i.bindBuffer(i.ARRAY_BUFFER,ot);for(let st=0;st<k.locationSize;st++)v(k.location+st,rt/k.locationSize,Z,tt,rt*Y,rt/k.locationSize*st*Y,ct)}}else if(U!==void 0){const tt=U[K];if(tt!==void 0)switch(tt.length){case 2:i.vertexAttrib2fv(k.location,tt);break;case 3:i.vertexAttrib3fv(k.location,tt);break;case 4:i.vertexAttrib4fv(k.location,tt);break;default:i.vertexAttrib1fv(k.location,tt)}}}}S()}function L(){D();for(const w in n){const I=n[w];for(const j in I){const B=I[j];for(const z in B)h(B[z].object),delete B[z];delete I[j]}delete n[w]}}function _(w){if(n[w.id]===void 0)return;const I=n[w.id];for(const j in I){const B=I[j];for(const z in B)h(B[z].object),delete B[z];delete I[j]}delete n[w.id]}function C(w){for(const I in n){const j=n[I];if(j[w.id]===void 0)continue;const B=j[w.id];for(const z in B)h(B[z].object),delete B[z];delete j[w.id]}}function D(){E(),o=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:E,dispose:L,releaseStatesOfGeometry:_,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:m,disableUnusedAttributes:S}}function Xm(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function qm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==hn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const D=C===On&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Gn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==mn&&!D)}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,_=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:L,maxSamples:_}}function Ym(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new Kn,a=new jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{const S=r?0:n,v=S*4;let y=p.clippingState||null;l.value=y,y=h(g,d,v,f);for(let L=0;L!==v;++L)y[L]=e[L];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){const x=u!==null?u.length:0;let m=null;if(x!==0){if(m=l.value,g!==!0||m===null){const p=f+x*4,S=d.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,y=f;v!==x;++v,y+=4)o.copy(u[v]).applyMatrix4(S,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function Zm(i){let t=new WeakMap;function e(o,a){return a===Go?o.mapping=rs:a===Ho&&(o.mapping=os),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Go||a===Ho)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new df(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Ki=4,Fl=[.125,.215,.35,.446,.526,.582],pi=20,vo=new Wa,Ol=new Ht;let yo=null,Mo=0,So=0,bo=!1;const ui=(1+Math.sqrt(5))/2,Xi=1/ui,Bl=[new H(-ui,Xi,0),new H(ui,Xi,0),new H(-Xi,0,ui),new H(Xi,0,ui),new H(0,ui,-Xi),new H(0,ui,Xi),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],jm=new H;class va{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=jm}=r;yo=this._renderer.getRenderTarget(),Mo=this._renderer.getActiveCubeFace(),So=this._renderer.getActiveMipmapLevel(),bo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(yo,Mo,So),this._renderer.xr.enabled=bo,t.scissorTest=!1,yr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===rs||t.mapping===os?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),yo=this._renderer.getRenderTarget(),Mo=this._renderer.getActiveCubeFace(),So=this._renderer.getActiveMipmapLevel(),bo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:pn,minFilter:pn,generateMipmaps:!1,type:On,format:hn,colorSpace:cs,depthBuffer:!1},s=kl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=kl(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=$m(r)),this._blurMaterial=Km(r,t,e)}return s}_compileMaterial(t){const e=new qt(this._lodPlanes[0],t);this._renderer.compile(e,vo)}_sceneToCubeUV(t,e,n,s,r){const l=new Ze(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Ol),u.toneMapping=Jn,u.autoClear=!1;const g=new Si({name:"PMREM.Background",side:ke,depthWrite:!1,depthTest:!1}),x=new qt(new fe,g);let m=!1;const p=t.background;p?p.isColor&&(g.color.copy(p),t.background=null,m=!0):(g.color.copy(Ol),m=!0);for(let S=0;S<6;S++){const v=S%3;v===0?(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[S],r.y,r.z)):v===1?(l.up.set(0,0,c[S]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[S],r.z)):(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[S]));const y=this._cubeSize;yr(s,v*y,S>2?y:0,y,y),u.setRenderTarget(s),m&&u.render(x,l),u.render(t,l)}x.geometry.dispose(),x.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===rs||t.mapping===os;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Gl());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new qt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;yr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,vo)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Bl[(s-r-1)%Bl.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new qt(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*pi-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):pi;m>pi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${pi}`);const p=[];let S=0;for(let C=0;C<pi;++C){const D=C/x,E=Math.exp(-D*D/2);p.push(E),C===0?S+=E:C<m&&(S+=2*E)}for(let C=0;C<p.length;C++)p[C]=p[C]/S;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:v}=this;d.dTheta.value=g,d.mipInt.value=v-n;const y=this._sizeLods[s],L=3*y*(s>v-Ki?s-v+Ki:0),_=4*(this._cubeSize-y);yr(e,L,_,3*y,2*y),l.setRenderTarget(e),l.render(u,vo)}}function $m(i){const t=[],e=[],n=[];let s=i;const r=i-Ki+1+Fl.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Ki?l=Fl[o-i+Ki-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,m=2,p=1,S=new Float32Array(x*g*f),v=new Float32Array(m*g*f),y=new Float32Array(p*g*f);for(let _=0;_<f;_++){const C=_%3*2/3-1,D=_>2?0:-1,E=[C,D,0,C+2/3,D,0,C+2/3,D+1,0,C,D,0,C+2/3,D+1,0,C,D+1,0];S.set(E,x*g*_),v.set(d,m*g*_);const w=[_,_,_,_,_,_];y.set(w,p*g*_)}const L=new Ae;L.setAttribute("position",new Ve(S,x)),L.setAttribute("uv",new Ve(v,m)),L.setAttribute("faceIndex",new Ve(y,p)),t.push(L),s>Ki&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function kl(i,t,e){const n=new fn(i,t,e);return n.texture.mapping=Gr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function yr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Km(i,t,e){const n=new Float32Array(pi),s=new H(0,1,0);return new Ue({name:"SphericalGaussianBlur",defines:{n:pi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Xa(),fragmentShader:`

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
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function Gl(){return new Ue({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xa(),fragmentShader:`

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
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function Hl(){return new Ue({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function Xa(){return`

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
	`}function Jm(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Go||l===Ho,h=l===rs||l===os;if(c||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new va(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new va(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Qm(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&hi("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function t0(i,t,e,n){const s={},r=new WeakMap;function o(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const f in d)t.update(d[f],i.ARRAY_BUFFER)}function c(u){const d=[],f=u.index,g=u.attributes.position;let x=0;if(f!==null){const S=f.array;x=f.version;for(let v=0,y=S.length;v<y;v+=3){const L=S[v+0],_=S[v+1],C=S[v+2];d.push(L,_,_,C,C,L)}}else if(g!==void 0){const S=g.array;x=g.version;for(let v=0,y=S.length/3-1;v<y;v+=3){const L=v+0,_=v+1,C=v+2;d.push(L,_,_,C,C,L)}}else return;const m=new(ah(d)?dh:fh)(d,1);m.version=x;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function e0(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function c(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*o,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,x){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,g);let p=0;for(let S=0;S<g;S++)p+=f[S]*x[S];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function n0(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function i0(i,t,e){const n=new WeakMap,s=new _e;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let w=function(){D.dispose(),n.delete(a),a.removeEventListener("dispose",w)};var f=w;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],S=a.morphAttributes.normal||[],v=a.morphAttributes.color||[];let y=0;g===!0&&(y=1),x===!0&&(y=2),m===!0&&(y=3);let L=a.attributes.position.count*y,_=1;L>t.maxTextureSize&&(_=Math.ceil(L/t.maxTextureSize),L=t.maxTextureSize);const C=new Float32Array(L*_*4*u),D=new lh(C,L,_,u);D.type=mn,D.needsUpdate=!0;const E=y*4;for(let I=0;I<u;I++){const j=p[I],B=S[I],z=v[I],F=L*_*4*I;for(let U=0;U<j.count;U++){const K=U*E;g===!0&&(s.fromBufferAttribute(j,U),C[F+K+0]=s.x,C[F+K+1]=s.y,C[F+K+2]=s.z,C[F+K+3]=0),x===!0&&(s.fromBufferAttribute(B,U),C[F+K+4]=s.x,C[F+K+5]=s.y,C[F+K+6]=s.z,C[F+K+7]=0),m===!0&&(s.fromBufferAttribute(z,U),C[F+K+8]=s.x,C[F+K+9]=s.y,C[F+K+10]=s.z,C[F+K+11]=z.itemSize===4?s.w:1)}}d={count:u,texture:D,size:new St(L,_)},n.set(a,d),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const x=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function s0(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const Ph=new Ne,Vl=new xh(1,1),Lh=new lh,Dh=new $u,Ih=new gh,Wl=[],Xl=[],ql=new Float32Array(16),Yl=new Float32Array(9),Zl=new Float32Array(4);function ps(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Wl[s];if(r===void 0&&(r=new Float32Array(s),Wl[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ee(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Te(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Wr(i,t){let e=Xl[t];e===void 0&&(e=new Int32Array(t),Xl[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function r0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function o0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;i.uniform2fv(this.addr,t),Te(e,t)}}function a0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ee(e,t))return;i.uniform3fv(this.addr,t),Te(e,t)}}function l0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;i.uniform4fv(this.addr,t),Te(e,t)}}function c0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Te(e,t)}else{if(Ee(e,n))return;Zl.set(n),i.uniformMatrix2fv(this.addr,!1,Zl),Te(e,n)}}function h0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Te(e,t)}else{if(Ee(e,n))return;Yl.set(n),i.uniformMatrix3fv(this.addr,!1,Yl),Te(e,n)}}function u0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Te(e,t)}else{if(Ee(e,n))return;ql.set(n),i.uniformMatrix4fv(this.addr,!1,ql),Te(e,n)}}function f0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function d0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;i.uniform2iv(this.addr,t),Te(e,t)}}function p0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ee(e,t))return;i.uniform3iv(this.addr,t),Te(e,t)}}function m0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;i.uniform4iv(this.addr,t),Te(e,t)}}function g0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function _0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;i.uniform2uiv(this.addr,t),Te(e,t)}}function x0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ee(e,t))return;i.uniform3uiv(this.addr,t),Te(e,t)}}function v0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;i.uniform4uiv(this.addr,t),Te(e,t)}}function y0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Vl.compareFunction=oh,r=Vl):r=Ph,e.setTexture2D(t||r,s)}function M0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Dh,s)}function S0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Ih,s)}function b0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Lh,s)}function w0(i){switch(i){case 5126:return r0;case 35664:return o0;case 35665:return a0;case 35666:return l0;case 35674:return c0;case 35675:return h0;case 35676:return u0;case 5124:case 35670:return f0;case 35667:case 35671:return d0;case 35668:case 35672:return p0;case 35669:case 35673:return m0;case 5125:return g0;case 36294:return _0;case 36295:return x0;case 36296:return v0;case 35678:case 36198:case 36298:case 36306:case 35682:return y0;case 35679:case 36299:case 36307:return M0;case 35680:case 36300:case 36308:case 36293:return S0;case 36289:case 36303:case 36311:case 36292:return b0}}function E0(i,t){i.uniform1fv(this.addr,t)}function T0(i,t){const e=ps(t,this.size,2);i.uniform2fv(this.addr,e)}function A0(i,t){const e=ps(t,this.size,3);i.uniform3fv(this.addr,e)}function C0(i,t){const e=ps(t,this.size,4);i.uniform4fv(this.addr,e)}function R0(i,t){const e=ps(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function P0(i,t){const e=ps(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function L0(i,t){const e=ps(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function D0(i,t){i.uniform1iv(this.addr,t)}function I0(i,t){i.uniform2iv(this.addr,t)}function U0(i,t){i.uniform3iv(this.addr,t)}function N0(i,t){i.uniform4iv(this.addr,t)}function z0(i,t){i.uniform1uiv(this.addr,t)}function F0(i,t){i.uniform2uiv(this.addr,t)}function O0(i,t){i.uniform3uiv(this.addr,t)}function B0(i,t){i.uniform4uiv(this.addr,t)}function k0(i,t,e){const n=this.cache,s=t.length,r=Wr(e,s);Ee(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Ph,r[o])}function G0(i,t,e){const n=this.cache,s=t.length,r=Wr(e,s);Ee(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Dh,r[o])}function H0(i,t,e){const n=this.cache,s=t.length,r=Wr(e,s);Ee(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Ih,r[o])}function V0(i,t,e){const n=this.cache,s=t.length,r=Wr(e,s);Ee(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Lh,r[o])}function W0(i){switch(i){case 5126:return E0;case 35664:return T0;case 35665:return A0;case 35666:return C0;case 35674:return R0;case 35675:return P0;case 35676:return L0;case 5124:case 35670:return D0;case 35667:case 35671:return I0;case 35668:case 35672:return U0;case 35669:case 35673:return N0;case 5125:return z0;case 36294:return F0;case 36295:return O0;case 36296:return B0;case 35678:case 36198:case 36298:case 36306:case 35682:return k0;case 35679:case 36299:case 36307:return G0;case 35680:case 36300:case 36308:case 36293:return H0;case 36289:case 36303:case 36311:case 36292:return V0}}class X0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=w0(e.type)}}class q0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=W0(e.type)}}class Y0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const wo=/(\w+)(\])?(\[|\.)?/g;function jl(i,t){i.seq.push(t),i.map[t.id]=t}function Z0(i,t,e){const n=i.name,s=n.length;for(wo.lastIndex=0;;){const r=wo.exec(n),o=wo.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){jl(e,c===void 0?new X0(a,i,t):new q0(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Y0(a),jl(e,u)),e=u}}}class Pr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Z0(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function $l(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const j0=37297;let $0=0;function K0(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Kl=new jt;function J0(i){ie._getMatrix(Kl,ie.workingColorSpace,i);const t=`mat3( ${Kl.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(i)){case Nr:return[t,"LinearTransferOETF"];case ae:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Jl(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+K0(i.getShaderSource(t),o)}else return s}function Q0(i,t){const e=J0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function tg(i,t){let e;switch(t){case Vc:e="Linear";break;case Wc:e="Reinhard";break;case Xc:e="Cineon";break;case Ta:e="ACESFilmic";break;case Yc:e="AgX";break;case Zc:e="Neutral";break;case qc:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Mr=new H;function eg(){ie.getLuminanceCoefficients(Mr);const i=Mr.x.toFixed(4),t=Mr.y.toFixed(4),e=Mr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ng(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ds).join(`
`)}function ig(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function sg(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ds(i){return i!==""}function Ql(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function tc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const rg=/^[ \t]*#include +<([\w\d./]+)>/gm;function ya(i){return i.replace(rg,ag)}const og=new Map;function ag(i,t){let e=Kt[t];if(e===void 0){const n=og.get(t);if(n!==void 0)e=Kt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ya(e)}const lg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ec(i){return i.replace(lg,cg)}function cg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function nc(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function hg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===kc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Gc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Rn&&(t="SHADOWMAP_TYPE_VSM"),t}function ug(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case rs:case os:t="ENVMAP_TYPE_CUBE";break;case Gr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function fg(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case os:t="ENVMAP_MODE_REFRACTION";break}return t}function dg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Hc:t="ENVMAP_BLENDING_MULTIPLY";break;case fu:t="ENVMAP_BLENDING_MIX";break;case du:t="ENVMAP_BLENDING_ADD";break}return t}function pg(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function mg(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=hg(e),c=ug(e),h=fg(e),u=dg(e),d=pg(e),f=ng(e),g=ig(r),x=s.createProgram();let m,p,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ds).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ds).join(`
`),p.length>0&&(p+=`
`)):(m=[nc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ds).join(`
`),p=[nc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Jn?"#define TONE_MAPPING":"",e.toneMapping!==Jn?Kt.tonemapping_pars_fragment:"",e.toneMapping!==Jn?tg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,Q0("linearToOutputTexel",e.outputColorSpace),eg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ds).join(`
`)),o=ya(o),o=Ql(o,e),o=tc(o,e),a=ya(a),a=Ql(a,e),a=tc(a,e),o=ec(o),a=ec(a),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===sl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===sl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const v=S+m+o,y=S+p+a,L=$l(s,s.VERTEX_SHADER,v),_=$l(s,s.FRAGMENT_SHADER,y);s.attachShader(x,L),s.attachShader(x,_),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function C(I){if(i.debug.checkShaderErrors){const j=s.getProgramInfoLog(x).trim(),B=s.getShaderInfoLog(L).trim(),z=s.getShaderInfoLog(_).trim();let F=!0,U=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,L,_);else{const K=Jl(s,L,"vertex"),k=Jl(s,_,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+j+`
`+K+`
`+k)}else j!==""?console.warn("THREE.WebGLProgram: Program Info Log:",j):(B===""||z==="")&&(U=!1);U&&(I.diagnostics={runnable:F,programLog:j,vertexShader:{log:B,prefix:m},fragmentShader:{log:z,prefix:p}})}s.deleteShader(L),s.deleteShader(_),D=new Pr(s,x),E=sg(s,x)}let D;this.getUniforms=function(){return D===void 0&&C(this),D};let E;this.getAttributes=function(){return E===void 0&&C(this),E};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(x,j0)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=$0++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=L,this.fragmentShader=_,this}let gg=0;class _g{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new xg(t),e.set(t,n)),n}}class xg{constructor(t){this.id=gg++,this.code=t,this.usedTimes=0}}function vg(i,t,e,n,s,r,o){const a=new hh,l=new _g,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(E){return c.add(E),E===0?"uv":`uv${E}`}function m(E,w,I,j,B){const z=j.fog,F=B.geometry,U=E.isMeshStandardMaterial?j.environment:null,K=(E.isMeshStandardMaterial?e:t).get(E.envMap||U),k=K&&K.mapping===Gr?K.image.height:null,$=g[E.type];E.precision!==null&&(f=s.getMaxPrecision(E.precision),f!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",f,"instead."));const tt=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,rt=tt!==void 0?tt.length:0;let xt=0;F.morphAttributes.position!==void 0&&(xt=1),F.morphAttributes.normal!==void 0&&(xt=2),F.morphAttributes.color!==void 0&&(xt=3);let ot,Z,Y,ct;if($){const Qt=dn[$];ot=Qt.vertexShader,Z=Qt.fragmentShader}else ot=E.vertexShader,Z=E.fragmentShader,l.update(E),Y=l.getVertexShaderID(E),ct=l.getFragmentShaderID(E);const st=i.getRenderTarget(),At=i.state.buffers.depth.getReversed(),wt=B.isInstancedMesh===!0,gt=B.isBatchedMesh===!0,Pt=!!E.map,mt=!!E.matcap,J=!!K,R=!!E.aoMap,q=!!E.lightMap,T=!!E.bumpMap,nt=!!E.normalMap,it=!!E.displacementMap,X=!!E.emissiveMap,A=!!E.metalnessMap,b=!!E.roughnessMap,M=E.anisotropy>0,N=E.clearcoat>0,G=E.dispersion>0,V=E.iridescence>0,O=E.sheen>0,at=E.transmission>0,ft=M&&!!E.anisotropyMap,ht=N&&!!E.clearcoatMap,yt=N&&!!E.clearcoatNormalMap,lt=N&&!!E.clearcoatRoughnessMap,bt=V&&!!E.iridescenceMap,Et=V&&!!E.iridescenceThicknessMap,Mt=O&&!!E.sheenColorMap,vt=O&&!!E.sheenRoughnessMap,It=!!E.specularMap,Bt=!!E.specularColorMap,kt=!!E.specularIntensityMap,W=at&&!!E.transmissionMap,Tt=at&&!!E.thicknessMap,dt=!!E.gradientMap,_t=!!E.alphaMap,Dt=E.alphaTest>0,Lt=!!E.alphaHash,Ft=!!E.extensions;let te=Jn;E.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(te=i.toneMapping);const pe={shaderID:$,shaderType:E.type,shaderName:E.name,vertexShader:ot,fragmentShader:Z,defines:E.defines,customVertexShaderID:Y,customFragmentShaderID:ct,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:f,batching:gt,batchingColor:gt&&B._colorsTexture!==null,instancing:wt,instancingColor:wt&&B.instanceColor!==null,instancingMorph:wt&&B.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:st===null?i.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:cs,alphaToCoverage:!!E.alphaToCoverage,map:Pt,matcap:mt,envMap:J,envMapMode:J&&K.mapping,envMapCubeUVHeight:k,aoMap:R,lightMap:q,bumpMap:T,normalMap:nt,displacementMap:d&&it,emissiveMap:X,normalMapObjectSpace:nt&&E.normalMapType===_u,normalMapTangentSpace:nt&&E.normalMapType===rh,metalnessMap:A,roughnessMap:b,anisotropy:M,anisotropyMap:ft,clearcoat:N,clearcoatMap:ht,clearcoatNormalMap:yt,clearcoatRoughnessMap:lt,dispersion:G,iridescence:V,iridescenceMap:bt,iridescenceThicknessMap:Et,sheen:O,sheenColorMap:Mt,sheenRoughnessMap:vt,specularMap:It,specularColorMap:Bt,specularIntensityMap:kt,transmission:at,transmissionMap:W,thicknessMap:Tt,gradientMap:dt,opaque:E.transparent===!1&&E.blending===es&&E.alphaToCoverage===!1,alphaMap:_t,alphaTest:Dt,alphaHash:Lt,combine:E.combine,mapUv:Pt&&x(E.map.channel),aoMapUv:R&&x(E.aoMap.channel),lightMapUv:q&&x(E.lightMap.channel),bumpMapUv:T&&x(E.bumpMap.channel),normalMapUv:nt&&x(E.normalMap.channel),displacementMapUv:it&&x(E.displacementMap.channel),emissiveMapUv:X&&x(E.emissiveMap.channel),metalnessMapUv:A&&x(E.metalnessMap.channel),roughnessMapUv:b&&x(E.roughnessMap.channel),anisotropyMapUv:ft&&x(E.anisotropyMap.channel),clearcoatMapUv:ht&&x(E.clearcoatMap.channel),clearcoatNormalMapUv:yt&&x(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:lt&&x(E.clearcoatRoughnessMap.channel),iridescenceMapUv:bt&&x(E.iridescenceMap.channel),iridescenceThicknessMapUv:Et&&x(E.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&x(E.sheenColorMap.channel),sheenRoughnessMapUv:vt&&x(E.sheenRoughnessMap.channel),specularMapUv:It&&x(E.specularMap.channel),specularColorMapUv:Bt&&x(E.specularColorMap.channel),specularIntensityMapUv:kt&&x(E.specularIntensityMap.channel),transmissionMapUv:W&&x(E.transmissionMap.channel),thicknessMapUv:Tt&&x(E.thicknessMap.channel),alphaMapUv:_t&&x(E.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(nt||M),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!F.attributes.uv&&(Pt||_t),fog:!!z,useFog:E.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:At,skinning:B.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:xt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:te,decodeVideoTexture:Pt&&E.map.isVideoTexture===!0&&ie.getTransfer(E.map.colorSpace)===ae,decodeVideoTextureEmissive:X&&E.emissiveMap.isVideoTexture===!0&&ie.getTransfer(E.emissiveMap.colorSpace)===ae,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===tn,flipSided:E.side===ke,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Ft&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ft&&E.extensions.multiDraw===!0||gt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return pe.vertexUv1s=c.has(1),pe.vertexUv2s=c.has(2),pe.vertexUv3s=c.has(3),c.clear(),pe}function p(E){const w=[];if(E.shaderID?w.push(E.shaderID):(w.push(E.customVertexShaderID),w.push(E.customFragmentShaderID)),E.defines!==void 0)for(const I in E.defines)w.push(I),w.push(E.defines[I]);return E.isRawShaderMaterial===!1&&(S(w,E),v(w,E),w.push(i.outputColorSpace)),w.push(E.customProgramCacheKey),w.join()}function S(E,w){E.push(w.precision),E.push(w.outputColorSpace),E.push(w.envMapMode),E.push(w.envMapCubeUVHeight),E.push(w.mapUv),E.push(w.alphaMapUv),E.push(w.lightMapUv),E.push(w.aoMapUv),E.push(w.bumpMapUv),E.push(w.normalMapUv),E.push(w.displacementMapUv),E.push(w.emissiveMapUv),E.push(w.metalnessMapUv),E.push(w.roughnessMapUv),E.push(w.anisotropyMapUv),E.push(w.clearcoatMapUv),E.push(w.clearcoatNormalMapUv),E.push(w.clearcoatRoughnessMapUv),E.push(w.iridescenceMapUv),E.push(w.iridescenceThicknessMapUv),E.push(w.sheenColorMapUv),E.push(w.sheenRoughnessMapUv),E.push(w.specularMapUv),E.push(w.specularColorMapUv),E.push(w.specularIntensityMapUv),E.push(w.transmissionMapUv),E.push(w.thicknessMapUv),E.push(w.combine),E.push(w.fogExp2),E.push(w.sizeAttenuation),E.push(w.morphTargetsCount),E.push(w.morphAttributeCount),E.push(w.numDirLights),E.push(w.numPointLights),E.push(w.numSpotLights),E.push(w.numSpotLightMaps),E.push(w.numHemiLights),E.push(w.numRectAreaLights),E.push(w.numDirLightShadows),E.push(w.numPointLightShadows),E.push(w.numSpotLightShadows),E.push(w.numSpotLightShadowsWithMaps),E.push(w.numLightProbes),E.push(w.shadowMapType),E.push(w.toneMapping),E.push(w.numClippingPlanes),E.push(w.numClipIntersection),E.push(w.depthPacking)}function v(E,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),E.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reverseDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),E.push(a.mask)}function y(E){const w=g[E.type];let I;if(w){const j=dn[w];I=ks.clone(j.uniforms)}else I=E.uniforms;return I}function L(E,w){let I;for(let j=0,B=h.length;j<B;j++){const z=h[j];if(z.cacheKey===w){I=z,++I.usedTimes;break}}return I===void 0&&(I=new mg(i,w,E,r),h.push(I)),I}function _(E){if(--E.usedTimes===0){const w=h.indexOf(E);h[w]=h[h.length-1],h.pop(),E.destroy()}}function C(E){l.remove(E)}function D(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:L,releaseProgram:_,releaseShaderCache:C,programs:h,dispose:D}}function yg(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Mg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function ic(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function sc(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,d,f,g,x,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function a(u,d,f,g,x,m){const p=o(u,d,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,g,x,m){const p=o(u,d,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||Mg),n.length>1&&n.sort(d||ic),s.length>1&&s.sort(d||ic)}function h(){for(let u=t,d=i.length;u<d;u++){const f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Sg(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new sc,i.set(n,[o])):s>=r.length?(o=new sc,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function bg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new H,color:new Ht};break;case"SpotLight":e={position:new H,direction:new H,color:new Ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new Ht,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new Ht,groundColor:new Ht};break;case"RectAreaLight":e={color:new Ht,position:new H,halfWidth:new H,halfHeight:new H};break}return i[t.id]=e,e}}}function wg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Eg=0;function Tg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Ag(i){const t=new bg,e=wg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new H);const s=new H,r=new ee,o=new ee;function a(c){let h=0,u=0,d=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,S=0,v=0,y=0,L=0,_=0,C=0;c.sort(Tg);for(let E=0,w=c.length;E<w;E++){const I=c[E],j=I.color,B=I.intensity,z=I.distance,F=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=j.r*B,u+=j.g*B,d+=j.b*B;else if(I.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(I.sh.coefficients[U],B);C++}else if(I.isDirectionalLight){const U=t.get(I);if(U.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const K=I.shadow,k=e.get(I);k.shadowIntensity=K.intensity,k.shadowBias=K.bias,k.shadowNormalBias=K.normalBias,k.shadowRadius=K.radius,k.shadowMapSize=K.mapSize,n.directionalShadow[f]=k,n.directionalShadowMap[f]=F,n.directionalShadowMatrix[f]=I.shadow.matrix,S++}n.directional[f]=U,f++}else if(I.isSpotLight){const U=t.get(I);U.position.setFromMatrixPosition(I.matrixWorld),U.color.copy(j).multiplyScalar(B),U.distance=z,U.coneCos=Math.cos(I.angle),U.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),U.decay=I.decay,n.spot[x]=U;const K=I.shadow;if(I.map&&(n.spotLightMap[L]=I.map,L++,K.updateMatrices(I),I.castShadow&&_++),n.spotLightMatrix[x]=K.matrix,I.castShadow){const k=e.get(I);k.shadowIntensity=K.intensity,k.shadowBias=K.bias,k.shadowNormalBias=K.normalBias,k.shadowRadius=K.radius,k.shadowMapSize=K.mapSize,n.spotShadow[x]=k,n.spotShadowMap[x]=F,y++}x++}else if(I.isRectAreaLight){const U=t.get(I);U.color.copy(j).multiplyScalar(B),U.halfWidth.set(I.width*.5,0,0),U.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=U,m++}else if(I.isPointLight){const U=t.get(I);if(U.color.copy(I.color).multiplyScalar(I.intensity),U.distance=I.distance,U.decay=I.decay,I.castShadow){const K=I.shadow,k=e.get(I);k.shadowIntensity=K.intensity,k.shadowBias=K.bias,k.shadowNormalBias=K.normalBias,k.shadowRadius=K.radius,k.shadowMapSize=K.mapSize,k.shadowCameraNear=K.camera.near,k.shadowCameraFar=K.camera.far,n.pointShadow[g]=k,n.pointShadowMap[g]=F,n.pointShadowMatrix[g]=I.shadow.matrix,v++}n.point[g]=U,g++}else if(I.isHemisphereLight){const U=t.get(I);U.skyColor.copy(I.color).multiplyScalar(B),U.groundColor.copy(I.groundColor).multiplyScalar(B),n.hemi[p]=U,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ut.LTC_FLOAT_1,n.rectAreaLTC2=Ut.LTC_FLOAT_2):(n.rectAreaLTC1=Ut.LTC_HALF_1,n.rectAreaLTC2=Ut.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const D=n.hash;(D.directionalLength!==f||D.pointLength!==g||D.spotLength!==x||D.rectAreaLength!==m||D.hemiLength!==p||D.numDirectionalShadows!==S||D.numPointShadows!==v||D.numSpotShadows!==y||D.numSpotMaps!==L||D.numLightProbes!==C)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=y+L-_,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=_,n.numLightProbes=C,D.directionalLength=f,D.pointLength=g,D.spotLength=x,D.rectAreaLength=m,D.hemiLength=p,D.numDirectionalShadows=S,D.numPointShadows=v,D.numSpotShadows=y,D.numSpotMaps=L,D.numLightProbes=C,n.version=Eg++)}function l(c,h){let u=0,d=0,f=0,g=0,x=0;const m=h.matrixWorldInverse;for(let p=0,S=c.length;p<S;p++){const v=c[p];if(v.isDirectionalLight){const y=n.directional[u];y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(v.isSpotLight){const y=n.spot[f];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),f++}else if(v.isRectAreaLight){const y=n.rectArea[g];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){const y=n.point[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){const y=n.hemi[x];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function rc(i){const t=new Ag(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Cg(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new rc(i),t.set(s,[a])):r>=o.length?(a=new rc(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const Rg=`void main() {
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
}`;function Lg(i,t,e){let n=new Fa;const s=new St,r=new St,o=new _e,a=new Jf({depthPacking:gu}),l=new Qf,c={},h=e.maxTextureSize,u={[ti]:ke,[ke]:ti,[tn]:tn},d=new Ue({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new St},radius:{value:4}},vertexShader:Rg,fragmentShader:Pg}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Ae;g.setAttribute("position",new Ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new qt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kc;let p=this.type;this.render=function(_,C,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||_.length===0)return;const E=i.getRenderTarget(),w=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),j=i.state;j.setBlending(Fn),j.buffers.color.setClear(1,1,1,1),j.buffers.depth.setTest(!0),j.setScissorTest(!1);const B=p!==Rn&&this.type===Rn,z=p===Rn&&this.type!==Rn;for(let F=0,U=_.length;F<U;F++){const K=_[F],k=K.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);const $=k.getFrameExtents();if(s.multiply($),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/$.x),s.x=r.x*$.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/$.y),s.y=r.y*$.y,k.mapSize.y=r.y)),k.map===null||B===!0||z===!0){const rt=this.type!==Rn?{minFilter:je,magFilter:je}:{};k.map!==null&&k.map.dispose(),k.map=new fn(s.x,s.y,rt),k.map.texture.name=K.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();const tt=k.getViewportCount();for(let rt=0;rt<tt;rt++){const xt=k.getViewport(rt);o.set(r.x*xt.x,r.y*xt.y,r.x*xt.z,r.y*xt.w),j.viewport(o),k.updateMatrices(K,rt),n=k.getFrustum(),y(C,D,k.camera,K,this.type)}k.isPointLightShadow!==!0&&this.type===Rn&&S(k,D),k.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(E,w,I)};function S(_,C){const D=t.update(x);d.defines.VSM_SAMPLES!==_.blurSamples&&(d.defines.VSM_SAMPLES=_.blurSamples,f.defines.VSM_SAMPLES=_.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),_.mapPass===null&&(_.mapPass=new fn(s.x,s.y)),d.uniforms.shadow_pass.value=_.map.texture,d.uniforms.resolution.value=_.mapSize,d.uniforms.radius.value=_.radius,i.setRenderTarget(_.mapPass),i.clear(),i.renderBufferDirect(C,null,D,d,x,null),f.uniforms.shadow_pass.value=_.mapPass.texture,f.uniforms.resolution.value=_.mapSize,f.uniforms.radius.value=_.radius,i.setRenderTarget(_.map),i.clear(),i.renderBufferDirect(C,null,D,f,x,null)}function v(_,C,D,E){let w=null;const I=D.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(I!==void 0)w=I;else if(w=D.isPointLight===!0?l:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const j=w.uuid,B=C.uuid;let z=c[j];z===void 0&&(z={},c[j]=z);let F=z[B];F===void 0&&(F=w.clone(),z[B]=F,C.addEventListener("dispose",L)),w=F}if(w.visible=C.visible,w.wireframe=C.wireframe,E===Rn?w.side=C.shadowSide!==null?C.shadowSide:C.side:w.side=C.shadowSide!==null?C.shadowSide:u[C.side],w.alphaMap=C.alphaMap,w.alphaTest=C.alphaTest,w.map=C.map,w.clipShadows=C.clipShadows,w.clippingPlanes=C.clippingPlanes,w.clipIntersection=C.clipIntersection,w.displacementMap=C.displacementMap,w.displacementScale=C.displacementScale,w.displacementBias=C.displacementBias,w.wireframeLinewidth=C.wireframeLinewidth,w.linewidth=C.linewidth,D.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const j=i.properties.get(w);j.light=D}return w}function y(_,C,D,E,w){if(_.visible===!1)return;if(_.layers.test(C.layers)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&w===Rn)&&(!_.frustumCulled||n.intersectsObject(_))){_.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,_.matrixWorld);const B=t.update(_),z=_.material;if(Array.isArray(z)){const F=B.groups;for(let U=0,K=F.length;U<K;U++){const k=F[U],$=z[k.materialIndex];if($&&$.visible){const tt=v(_,$,E,w);_.onBeforeShadow(i,_,C,D,B,tt,k),i.renderBufferDirect(D,null,B,tt,_,k),_.onAfterShadow(i,_,C,D,B,tt,k)}}}else if(z.visible){const F=v(_,z,E,w);_.onBeforeShadow(i,_,C,D,B,F,null),i.renderBufferDirect(D,null,B,F,_,null),_.onAfterShadow(i,_,C,D,B,F,null)}}const j=_.children;for(let B=0,z=j.length;B<z;B++)y(j[B],C,D,E,w)}function L(_){_.target.removeEventListener("dispose",L);for(const D in c){const E=c[D],w=_.target.uuid;w in E&&(E[w].dispose(),delete E[w])}}}const Dg={[Uo]:No,[zo]:Bo,[Fo]:ko,[ss]:Oo,[No]:Uo,[Bo]:zo,[ko]:Fo,[Oo]:ss};function Ig(i,t){function e(){let W=!1;const Tt=new _e;let dt=null;const _t=new _e(0,0,0,0);return{setMask:function(Dt){dt!==Dt&&!W&&(i.colorMask(Dt,Dt,Dt,Dt),dt=Dt)},setLocked:function(Dt){W=Dt},setClear:function(Dt,Lt,Ft,te,pe){pe===!0&&(Dt*=te,Lt*=te,Ft*=te),Tt.set(Dt,Lt,Ft,te),_t.equals(Tt)===!1&&(i.clearColor(Dt,Lt,Ft,te),_t.copy(Tt))},reset:function(){W=!1,dt=null,_t.set(-1,0,0,0)}}}function n(){let W=!1,Tt=!1,dt=null,_t=null,Dt=null;return{setReversed:function(Lt){if(Tt!==Lt){const Ft=t.get("EXT_clip_control");Tt?Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.ZERO_TO_ONE_EXT):Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.NEGATIVE_ONE_TO_ONE_EXT);const te=Dt;Dt=null,this.setClear(te)}Tt=Lt},getReversed:function(){return Tt},setTest:function(Lt){Lt?st(i.DEPTH_TEST):At(i.DEPTH_TEST)},setMask:function(Lt){dt!==Lt&&!W&&(i.depthMask(Lt),dt=Lt)},setFunc:function(Lt){if(Tt&&(Lt=Dg[Lt]),_t!==Lt){switch(Lt){case Uo:i.depthFunc(i.NEVER);break;case No:i.depthFunc(i.ALWAYS);break;case zo:i.depthFunc(i.LESS);break;case ss:i.depthFunc(i.LEQUAL);break;case Fo:i.depthFunc(i.EQUAL);break;case Oo:i.depthFunc(i.GEQUAL);break;case Bo:i.depthFunc(i.GREATER);break;case ko:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_t=Lt}},setLocked:function(Lt){W=Lt},setClear:function(Lt){Dt!==Lt&&(Tt&&(Lt=1-Lt),i.clearDepth(Lt),Dt=Lt)},reset:function(){W=!1,dt=null,_t=null,Dt=null,Tt=!1}}}function s(){let W=!1,Tt=null,dt=null,_t=null,Dt=null,Lt=null,Ft=null,te=null,pe=null;return{setTest:function(Qt){W||(Qt?st(i.STENCIL_TEST):At(i.STENCIL_TEST))},setMask:function(Qt){Tt!==Qt&&!W&&(i.stencilMask(Qt),Tt=Qt)},setFunc:function(Qt,Re,$e){(dt!==Qt||_t!==Re||Dt!==$e)&&(i.stencilFunc(Qt,Re,$e),dt=Qt,_t=Re,Dt=$e)},setOp:function(Qt,Re,$e){(Lt!==Qt||Ft!==Re||te!==$e)&&(i.stencilOp(Qt,Re,$e),Lt=Qt,Ft=Re,te=$e)},setLocked:function(Qt){W=Qt},setClear:function(Qt){pe!==Qt&&(i.clearStencil(Qt),pe=Qt)},reset:function(){W=!1,Tt=null,dt=null,_t=null,Dt=null,Lt=null,Ft=null,te=null,pe=null}}}const r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,S=null,v=null,y=null,L=null,_=null,C=new Ht(0,0,0),D=0,E=!1,w=null,I=null,j=null,B=null,z=null;const F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,K=0;const k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(k)[1]),U=K>=1):k.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),U=K>=2);let $=null,tt={};const rt=i.getParameter(i.SCISSOR_BOX),xt=i.getParameter(i.VIEWPORT),ot=new _e().fromArray(rt),Z=new _e().fromArray(xt);function Y(W,Tt,dt,_t){const Dt=new Uint8Array(4),Lt=i.createTexture();i.bindTexture(W,Lt),i.texParameteri(W,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(W,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ft=0;Ft<dt;Ft++)W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY?i.texImage3D(Tt,0,i.RGBA,1,1,_t,0,i.RGBA,i.UNSIGNED_BYTE,Dt):i.texImage2D(Tt+Ft,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Dt);return Lt}const ct={};ct[i.TEXTURE_2D]=Y(i.TEXTURE_2D,i.TEXTURE_2D,1),ct[i.TEXTURE_CUBE_MAP]=Y(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ct[i.TEXTURE_2D_ARRAY]=Y(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ct[i.TEXTURE_3D]=Y(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),st(i.DEPTH_TEST),o.setFunc(ss),T(!1),nt(Qa),st(i.CULL_FACE),R(Fn);function st(W){h[W]!==!0&&(i.enable(W),h[W]=!0)}function At(W){h[W]!==!1&&(i.disable(W),h[W]=!1)}function wt(W,Tt){return u[W]!==Tt?(i.bindFramebuffer(W,Tt),u[W]=Tt,W===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Tt),W===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Tt),!0):!1}function gt(W,Tt){let dt=f,_t=!1;if(W){dt=d.get(Tt),dt===void 0&&(dt=[],d.set(Tt,dt));const Dt=W.textures;if(dt.length!==Dt.length||dt[0]!==i.COLOR_ATTACHMENT0){for(let Lt=0,Ft=Dt.length;Lt<Ft;Lt++)dt[Lt]=i.COLOR_ATTACHMENT0+Lt;dt.length=Dt.length,_t=!0}}else dt[0]!==i.BACK&&(dt[0]=i.BACK,_t=!0);_t&&i.drawBuffers(dt)}function Pt(W){return g!==W?(i.useProgram(W),g=W,!0):!1}const mt={[di]:i.FUNC_ADD,[jh]:i.FUNC_SUBTRACT,[$h]:i.FUNC_REVERSE_SUBTRACT};mt[Kh]=i.MIN,mt[Jh]=i.MAX;const J={[Qh]:i.ZERO,[tu]:i.ONE,[eu]:i.SRC_COLOR,[Do]:i.SRC_ALPHA,[au]:i.SRC_ALPHA_SATURATE,[ru]:i.DST_COLOR,[iu]:i.DST_ALPHA,[nu]:i.ONE_MINUS_SRC_COLOR,[Io]:i.ONE_MINUS_SRC_ALPHA,[ou]:i.ONE_MINUS_DST_COLOR,[su]:i.ONE_MINUS_DST_ALPHA,[lu]:i.CONSTANT_COLOR,[cu]:i.ONE_MINUS_CONSTANT_COLOR,[hu]:i.CONSTANT_ALPHA,[uu]:i.ONE_MINUS_CONSTANT_ALPHA};function R(W,Tt,dt,_t,Dt,Lt,Ft,te,pe,Qt){if(W===Fn){x===!0&&(At(i.BLEND),x=!1);return}if(x===!1&&(st(i.BLEND),x=!0),W!==Zh){if(W!==m||Qt!==E){if((p!==di||y!==di)&&(i.blendEquation(i.FUNC_ADD),p=di,y=di),Qt)switch(W){case es:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Os:i.blendFunc(i.ONE,i.ONE);break;case tl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case el:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case es:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Os:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case tl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case el:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}S=null,v=null,L=null,_=null,C.set(0,0,0),D=0,m=W,E=Qt}return}Dt=Dt||Tt,Lt=Lt||dt,Ft=Ft||_t,(Tt!==p||Dt!==y)&&(i.blendEquationSeparate(mt[Tt],mt[Dt]),p=Tt,y=Dt),(dt!==S||_t!==v||Lt!==L||Ft!==_)&&(i.blendFuncSeparate(J[dt],J[_t],J[Lt],J[Ft]),S=dt,v=_t,L=Lt,_=Ft),(te.equals(C)===!1||pe!==D)&&(i.blendColor(te.r,te.g,te.b,pe),C.copy(te),D=pe),m=W,E=!1}function q(W,Tt){W.side===tn?At(i.CULL_FACE):st(i.CULL_FACE);let dt=W.side===ke;Tt&&(dt=!dt),T(dt),W.blending===es&&W.transparent===!1?R(Fn):R(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),o.setFunc(W.depthFunc),o.setTest(W.depthTest),o.setMask(W.depthWrite),r.setMask(W.colorWrite);const _t=W.stencilWrite;a.setTest(_t),_t&&(a.setMask(W.stencilWriteMask),a.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),a.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),X(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?st(i.SAMPLE_ALPHA_TO_COVERAGE):At(i.SAMPLE_ALPHA_TO_COVERAGE)}function T(W){w!==W&&(W?i.frontFace(i.CW):i.frontFace(i.CCW),w=W)}function nt(W){W!==qh?(st(i.CULL_FACE),W!==I&&(W===Qa?i.cullFace(i.BACK):W===Yh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):At(i.CULL_FACE),I=W}function it(W){W!==j&&(U&&i.lineWidth(W),j=W)}function X(W,Tt,dt){W?(st(i.POLYGON_OFFSET_FILL),(B!==Tt||z!==dt)&&(i.polygonOffset(Tt,dt),B=Tt,z=dt)):At(i.POLYGON_OFFSET_FILL)}function A(W){W?st(i.SCISSOR_TEST):At(i.SCISSOR_TEST)}function b(W){W===void 0&&(W=i.TEXTURE0+F-1),$!==W&&(i.activeTexture(W),$=W)}function M(W,Tt,dt){dt===void 0&&($===null?dt=i.TEXTURE0+F-1:dt=$);let _t=tt[dt];_t===void 0&&(_t={type:void 0,texture:void 0},tt[dt]=_t),(_t.type!==W||_t.texture!==Tt)&&($!==dt&&(i.activeTexture(dt),$=dt),i.bindTexture(W,Tt||ct[W]),_t.type=W,_t.texture=Tt)}function N(){const W=tt[$];W!==void 0&&W.type!==void 0&&(i.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function G(){try{i.compressedTexImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function V(){try{i.compressedTexImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function O(){try{i.texSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function at(){try{i.texSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ft(){try{i.compressedTexSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ht(){try{i.compressedTexSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function yt(){try{i.texStorage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function lt(){try{i.texStorage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function bt(){try{i.texImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Et(){try{i.texImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Mt(W){ot.equals(W)===!1&&(i.scissor(W.x,W.y,W.z,W.w),ot.copy(W))}function vt(W){Z.equals(W)===!1&&(i.viewport(W.x,W.y,W.z,W.w),Z.copy(W))}function It(W,Tt){let dt=c.get(Tt);dt===void 0&&(dt=new WeakMap,c.set(Tt,dt));let _t=dt.get(W);_t===void 0&&(_t=i.getUniformBlockIndex(Tt,W.name),dt.set(W,_t))}function Bt(W,Tt){const _t=c.get(Tt).get(W);l.get(Tt)!==_t&&(i.uniformBlockBinding(Tt,_t,W.__bindingPointIndex),l.set(Tt,_t))}function kt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},$=null,tt={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,S=null,v=null,y=null,L=null,_=null,C=new Ht(0,0,0),D=0,E=!1,w=null,I=null,j=null,B=null,z=null,ot.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:st,disable:At,bindFramebuffer:wt,drawBuffers:gt,useProgram:Pt,setBlending:R,setMaterial:q,setFlipSided:T,setCullFace:nt,setLineWidth:it,setPolygonOffset:X,setScissorTest:A,activeTexture:b,bindTexture:M,unbindTexture:N,compressedTexImage2D:G,compressedTexImage3D:V,texImage2D:bt,texImage3D:Et,updateUBOMapping:It,uniformBlockBinding:Bt,texStorage2D:yt,texStorage3D:lt,texSubImage2D:O,texSubImage3D:at,compressedTexSubImage2D:ft,compressedTexSubImage3D:ht,scissor:Mt,viewport:vt,reset:kt}}function Ug(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new St,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(b,M){return f?new OffscreenCanvas(b,M):Fr("canvas")}function x(b,M,N){let G=1;const V=A(b);if((V.width>N||V.height>N)&&(G=N/Math.max(V.width,V.height)),G<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){const O=Math.floor(G*V.width),at=Math.floor(G*V.height);u===void 0&&(u=g(O,at));const ft=M?g(O,at):u;return ft.width=O,ft.height=at,ft.getContext("2d").drawImage(b,0,0,O,at),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+V.width+"x"+V.height+") to ("+O+"x"+at+")."),ft}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+V.width+"x"+V.height+")."),b;return b}function m(b){return b.generateMipmaps}function p(b){i.generateMipmap(b)}function S(b){return b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?i.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(b,M,N,G,V=!1){if(b!==null){if(i[b]!==void 0)return i[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let O=M;if(M===i.RED&&(N===i.FLOAT&&(O=i.R32F),N===i.HALF_FLOAT&&(O=i.R16F),N===i.UNSIGNED_BYTE&&(O=i.R8)),M===i.RED_INTEGER&&(N===i.UNSIGNED_BYTE&&(O=i.R8UI),N===i.UNSIGNED_SHORT&&(O=i.R16UI),N===i.UNSIGNED_INT&&(O=i.R32UI),N===i.BYTE&&(O=i.R8I),N===i.SHORT&&(O=i.R16I),N===i.INT&&(O=i.R32I)),M===i.RG&&(N===i.FLOAT&&(O=i.RG32F),N===i.HALF_FLOAT&&(O=i.RG16F),N===i.UNSIGNED_BYTE&&(O=i.RG8)),M===i.RG_INTEGER&&(N===i.UNSIGNED_BYTE&&(O=i.RG8UI),N===i.UNSIGNED_SHORT&&(O=i.RG16UI),N===i.UNSIGNED_INT&&(O=i.RG32UI),N===i.BYTE&&(O=i.RG8I),N===i.SHORT&&(O=i.RG16I),N===i.INT&&(O=i.RG32I)),M===i.RGB_INTEGER&&(N===i.UNSIGNED_BYTE&&(O=i.RGB8UI),N===i.UNSIGNED_SHORT&&(O=i.RGB16UI),N===i.UNSIGNED_INT&&(O=i.RGB32UI),N===i.BYTE&&(O=i.RGB8I),N===i.SHORT&&(O=i.RGB16I),N===i.INT&&(O=i.RGB32I)),M===i.RGBA_INTEGER&&(N===i.UNSIGNED_BYTE&&(O=i.RGBA8UI),N===i.UNSIGNED_SHORT&&(O=i.RGBA16UI),N===i.UNSIGNED_INT&&(O=i.RGBA32UI),N===i.BYTE&&(O=i.RGBA8I),N===i.SHORT&&(O=i.RGBA16I),N===i.INT&&(O=i.RGBA32I)),M===i.RGB&&N===i.UNSIGNED_INT_5_9_9_9_REV&&(O=i.RGB9_E5),M===i.RGBA){const at=V?Nr:ie.getTransfer(G);N===i.FLOAT&&(O=i.RGBA32F),N===i.HALF_FLOAT&&(O=i.RGBA16F),N===i.UNSIGNED_BYTE&&(O=at===ae?i.SRGB8_ALPHA8:i.RGBA8),N===i.UNSIGNED_SHORT_4_4_4_4&&(O=i.RGBA4),N===i.UNSIGNED_SHORT_5_5_5_1&&(O=i.RGB5_A1)}return(O===i.R16F||O===i.R32F||O===i.RG16F||O===i.RG32F||O===i.RGBA16F||O===i.RGBA32F)&&t.get("EXT_color_buffer_float"),O}function y(b,M){let N;return b?M===null||M===Mi||M===as?N=i.DEPTH24_STENCIL8:M===mn?N=i.DEPTH32F_STENCIL8:M===Bs&&(N=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Mi||M===as?N=i.DEPTH_COMPONENT24:M===mn?N=i.DEPTH_COMPONENT32F:M===Bs&&(N=i.DEPTH_COMPONENT16),N}function L(b,M){return m(b)===!0||b.isFramebufferTexture&&b.minFilter!==je&&b.minFilter!==pn?Math.log2(Math.max(M.width,M.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?M.mipmaps.length:1}function _(b){const M=b.target;M.removeEventListener("dispose",_),D(M),M.isVideoTexture&&h.delete(M)}function C(b){const M=b.target;M.removeEventListener("dispose",C),w(M)}function D(b){const M=n.get(b);if(M.__webglInit===void 0)return;const N=b.source,G=d.get(N);if(G){const V=G[M.__cacheKey];V.usedTimes--,V.usedTimes===0&&E(b),Object.keys(G).length===0&&d.delete(N)}n.remove(b)}function E(b){const M=n.get(b);i.deleteTexture(M.__webglTexture);const N=b.source,G=d.get(N);delete G[M.__cacheKey],o.memory.textures--}function w(b){const M=n.get(b);if(b.depthTexture&&(b.depthTexture.dispose(),n.remove(b.depthTexture)),b.isWebGLCubeRenderTarget)for(let G=0;G<6;G++){if(Array.isArray(M.__webglFramebuffer[G]))for(let V=0;V<M.__webglFramebuffer[G].length;V++)i.deleteFramebuffer(M.__webglFramebuffer[G][V]);else i.deleteFramebuffer(M.__webglFramebuffer[G]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[G])}else{if(Array.isArray(M.__webglFramebuffer))for(let G=0;G<M.__webglFramebuffer.length;G++)i.deleteFramebuffer(M.__webglFramebuffer[G]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let G=0;G<M.__webglColorRenderbuffer.length;G++)M.__webglColorRenderbuffer[G]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[G]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const N=b.textures;for(let G=0,V=N.length;G<V;G++){const O=n.get(N[G]);O.__webglTexture&&(i.deleteTexture(O.__webglTexture),o.memory.textures--),n.remove(N[G])}n.remove(b)}let I=0;function j(){I=0}function B(){const b=I;return b>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+s.maxTextures),I+=1,b}function z(b){const M=[];return M.push(b.wrapS),M.push(b.wrapT),M.push(b.wrapR||0),M.push(b.magFilter),M.push(b.minFilter),M.push(b.anisotropy),M.push(b.internalFormat),M.push(b.format),M.push(b.type),M.push(b.generateMipmaps),M.push(b.premultiplyAlpha),M.push(b.flipY),M.push(b.unpackAlignment),M.push(b.colorSpace),M.join()}function F(b,M){const N=n.get(b);if(b.isVideoTexture&&it(b),b.isRenderTargetTexture===!1&&b.version>0&&N.__version!==b.version){const G=b.image;if(G===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(G.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(N,b,M);return}}e.bindTexture(i.TEXTURE_2D,N.__webglTexture,i.TEXTURE0+M)}function U(b,M){const N=n.get(b);if(b.version>0&&N.__version!==b.version){Z(N,b,M);return}e.bindTexture(i.TEXTURE_2D_ARRAY,N.__webglTexture,i.TEXTURE0+M)}function K(b,M){const N=n.get(b);if(b.version>0&&N.__version!==b.version){Z(N,b,M);return}e.bindTexture(i.TEXTURE_3D,N.__webglTexture,i.TEXTURE0+M)}function k(b,M){const N=n.get(b);if(b.version>0&&N.__version!==b.version){Y(N,b,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+M)}const $={[yi]:i.REPEAT,[gi]:i.CLAMP_TO_EDGE,[Vo]:i.MIRRORED_REPEAT},tt={[je]:i.NEAREST,[pu]:i.NEAREST_MIPMAP_NEAREST,[Ks]:i.NEAREST_MIPMAP_LINEAR,[pn]:i.LINEAR,[qr]:i.LINEAR_MIPMAP_NEAREST,[_i]:i.LINEAR_MIPMAP_LINEAR},rt={[xu]:i.NEVER,[wu]:i.ALWAYS,[vu]:i.LESS,[oh]:i.LEQUAL,[yu]:i.EQUAL,[bu]:i.GEQUAL,[Mu]:i.GREATER,[Su]:i.NOTEQUAL};function xt(b,M){if(M.type===mn&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===pn||M.magFilter===qr||M.magFilter===Ks||M.magFilter===_i||M.minFilter===pn||M.minFilter===qr||M.minFilter===Ks||M.minFilter===_i)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(b,i.TEXTURE_WRAP_S,$[M.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,$[M.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,$[M.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,tt[M.magFilter]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,tt[M.minFilter]),M.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,rt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===je||M.minFilter!==Ks&&M.minFilter!==_i||M.type===mn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const N=t.get("EXT_texture_filter_anisotropic");i.texParameterf(b,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function ot(b,M){let N=!1;b.__webglInit===void 0&&(b.__webglInit=!0,M.addEventListener("dispose",_));const G=M.source;let V=d.get(G);V===void 0&&(V={},d.set(G,V));const O=z(M);if(O!==b.__cacheKey){V[O]===void 0&&(V[O]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,N=!0),V[O].usedTimes++;const at=V[b.__cacheKey];at!==void 0&&(V[b.__cacheKey].usedTimes--,at.usedTimes===0&&E(M)),b.__cacheKey=O,b.__webglTexture=V[O].texture}return N}function Z(b,M,N){let G=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(G=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(G=i.TEXTURE_3D);const V=ot(b,M),O=M.source;e.bindTexture(G,b.__webglTexture,i.TEXTURE0+N);const at=n.get(O);if(O.version!==at.__version||V===!0){e.activeTexture(i.TEXTURE0+N);const ft=ie.getPrimaries(ie.workingColorSpace),ht=M.colorSpace===Ln?null:ie.getPrimaries(M.colorSpace),yt=M.colorSpace===Ln||ft===ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);let lt=x(M.image,!1,s.maxTextureSize);lt=X(M,lt);const bt=r.convert(M.format,M.colorSpace),Et=r.convert(M.type);let Mt=v(M.internalFormat,bt,Et,M.colorSpace,M.isVideoTexture);xt(G,M);let vt;const It=M.mipmaps,Bt=M.isVideoTexture!==!0,kt=at.__version===void 0||V===!0,W=O.dataReady,Tt=L(M,lt);if(M.isDepthTexture)Mt=y(M.format===ls,M.type),kt&&(Bt?e.texStorage2D(i.TEXTURE_2D,1,Mt,lt.width,lt.height):e.texImage2D(i.TEXTURE_2D,0,Mt,lt.width,lt.height,0,bt,Et,null));else if(M.isDataTexture)if(It.length>0){Bt&&kt&&e.texStorage2D(i.TEXTURE_2D,Tt,Mt,It[0].width,It[0].height);for(let dt=0,_t=It.length;dt<_t;dt++)vt=It[dt],Bt?W&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,vt.width,vt.height,bt,Et,vt.data):e.texImage2D(i.TEXTURE_2D,dt,Mt,vt.width,vt.height,0,bt,Et,vt.data);M.generateMipmaps=!1}else Bt?(kt&&e.texStorage2D(i.TEXTURE_2D,Tt,Mt,lt.width,lt.height),W&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,lt.width,lt.height,bt,Et,lt.data)):e.texImage2D(i.TEXTURE_2D,0,Mt,lt.width,lt.height,0,bt,Et,lt.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Bt&&kt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Tt,Mt,It[0].width,It[0].height,lt.depth);for(let dt=0,_t=It.length;dt<_t;dt++)if(vt=It[dt],M.format!==hn)if(bt!==null)if(Bt){if(W)if(M.layerUpdates.size>0){const Dt=zl(vt.width,vt.height,M.format,M.type);for(const Lt of M.layerUpdates){const Ft=vt.data.subarray(Lt*Dt/vt.data.BYTES_PER_ELEMENT,(Lt+1)*Dt/vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,Lt,vt.width,vt.height,1,bt,Ft)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,vt.width,vt.height,lt.depth,bt,vt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,dt,Mt,vt.width,vt.height,lt.depth,0,vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Bt?W&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,vt.width,vt.height,lt.depth,bt,Et,vt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,dt,Mt,vt.width,vt.height,lt.depth,0,bt,Et,vt.data)}else{Bt&&kt&&e.texStorage2D(i.TEXTURE_2D,Tt,Mt,It[0].width,It[0].height);for(let dt=0,_t=It.length;dt<_t;dt++)vt=It[dt],M.format!==hn?bt!==null?Bt?W&&e.compressedTexSubImage2D(i.TEXTURE_2D,dt,0,0,vt.width,vt.height,bt,vt.data):e.compressedTexImage2D(i.TEXTURE_2D,dt,Mt,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Bt?W&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,vt.width,vt.height,bt,Et,vt.data):e.texImage2D(i.TEXTURE_2D,dt,Mt,vt.width,vt.height,0,bt,Et,vt.data)}else if(M.isDataArrayTexture)if(Bt){if(kt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Tt,Mt,lt.width,lt.height,lt.depth),W)if(M.layerUpdates.size>0){const dt=zl(lt.width,lt.height,M.format,M.type);for(const _t of M.layerUpdates){const Dt=lt.data.subarray(_t*dt/lt.data.BYTES_PER_ELEMENT,(_t+1)*dt/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,_t,lt.width,lt.height,1,bt,Et,Dt)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,bt,Et,lt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Mt,lt.width,lt.height,lt.depth,0,bt,Et,lt.data);else if(M.isData3DTexture)Bt?(kt&&e.texStorage3D(i.TEXTURE_3D,Tt,Mt,lt.width,lt.height,lt.depth),W&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,bt,Et,lt.data)):e.texImage3D(i.TEXTURE_3D,0,Mt,lt.width,lt.height,lt.depth,0,bt,Et,lt.data);else if(M.isFramebufferTexture){if(kt)if(Bt)e.texStorage2D(i.TEXTURE_2D,Tt,Mt,lt.width,lt.height);else{let dt=lt.width,_t=lt.height;for(let Dt=0;Dt<Tt;Dt++)e.texImage2D(i.TEXTURE_2D,Dt,Mt,dt,_t,0,bt,Et,null),dt>>=1,_t>>=1}}else if(It.length>0){if(Bt&&kt){const dt=A(It[0]);e.texStorage2D(i.TEXTURE_2D,Tt,Mt,dt.width,dt.height)}for(let dt=0,_t=It.length;dt<_t;dt++)vt=It[dt],Bt?W&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,bt,Et,vt):e.texImage2D(i.TEXTURE_2D,dt,Mt,bt,Et,vt);M.generateMipmaps=!1}else if(Bt){if(kt){const dt=A(lt);e.texStorage2D(i.TEXTURE_2D,Tt,Mt,dt.width,dt.height)}W&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,bt,Et,lt)}else e.texImage2D(i.TEXTURE_2D,0,Mt,bt,Et,lt);m(M)&&p(G),at.__version=O.version,M.onUpdate&&M.onUpdate(M)}b.__version=M.version}function Y(b,M,N){if(M.image.length!==6)return;const G=ot(b,M),V=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+N);const O=n.get(V);if(V.version!==O.__version||G===!0){e.activeTexture(i.TEXTURE0+N);const at=ie.getPrimaries(ie.workingColorSpace),ft=M.colorSpace===Ln?null:ie.getPrimaries(M.colorSpace),ht=M.colorSpace===Ln||at===ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);const yt=M.isCompressedTexture||M.image[0].isCompressedTexture,lt=M.image[0]&&M.image[0].isDataTexture,bt=[];for(let _t=0;_t<6;_t++)!yt&&!lt?bt[_t]=x(M.image[_t],!0,s.maxCubemapSize):bt[_t]=lt?M.image[_t].image:M.image[_t],bt[_t]=X(M,bt[_t]);const Et=bt[0],Mt=r.convert(M.format,M.colorSpace),vt=r.convert(M.type),It=v(M.internalFormat,Mt,vt,M.colorSpace),Bt=M.isVideoTexture!==!0,kt=O.__version===void 0||G===!0,W=V.dataReady;let Tt=L(M,Et);xt(i.TEXTURE_CUBE_MAP,M);let dt;if(yt){Bt&&kt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Tt,It,Et.width,Et.height);for(let _t=0;_t<6;_t++){dt=bt[_t].mipmaps;for(let Dt=0;Dt<dt.length;Dt++){const Lt=dt[Dt];M.format!==hn?Mt!==null?Bt?W&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Dt,0,0,Lt.width,Lt.height,Mt,Lt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Dt,It,Lt.width,Lt.height,0,Lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Bt?W&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Dt,0,0,Lt.width,Lt.height,Mt,vt,Lt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Dt,It,Lt.width,Lt.height,0,Mt,vt,Lt.data)}}}else{if(dt=M.mipmaps,Bt&&kt){dt.length>0&&Tt++;const _t=A(bt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Tt,It,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(lt){Bt?W&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,bt[_t].width,bt[_t].height,Mt,vt,bt[_t].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,It,bt[_t].width,bt[_t].height,0,Mt,vt,bt[_t].data);for(let Dt=0;Dt<dt.length;Dt++){const Ft=dt[Dt].image[_t].image;Bt?W&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Dt+1,0,0,Ft.width,Ft.height,Mt,vt,Ft.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Dt+1,It,Ft.width,Ft.height,0,Mt,vt,Ft.data)}}else{Bt?W&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,Mt,vt,bt[_t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,It,Mt,vt,bt[_t]);for(let Dt=0;Dt<dt.length;Dt++){const Lt=dt[Dt];Bt?W&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Dt+1,0,0,Mt,vt,Lt.image[_t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Dt+1,It,Mt,vt,Lt.image[_t])}}}m(M)&&p(i.TEXTURE_CUBE_MAP),O.__version=V.version,M.onUpdate&&M.onUpdate(M)}b.__version=M.version}function ct(b,M,N,G,V,O){const at=r.convert(N.format,N.colorSpace),ft=r.convert(N.type),ht=v(N.internalFormat,at,ft,N.colorSpace),yt=n.get(M),lt=n.get(N);if(lt.__renderTarget=M,!yt.__hasExternalTextures){const bt=Math.max(1,M.width>>O),Et=Math.max(1,M.height>>O);V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?e.texImage3D(V,O,ht,bt,Et,M.depth,0,at,ft,null):e.texImage2D(V,O,ht,bt,Et,0,at,ft,null)}e.bindFramebuffer(i.FRAMEBUFFER,b),nt(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,G,V,lt.__webglTexture,0,T(M)):(V===i.TEXTURE_2D||V>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&V<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,G,V,lt.__webglTexture,O),e.bindFramebuffer(i.FRAMEBUFFER,null)}function st(b,M,N){if(i.bindRenderbuffer(i.RENDERBUFFER,b),M.depthBuffer){const G=M.depthTexture,V=G&&G.isDepthTexture?G.type:null,O=y(M.stencilBuffer,V),at=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=T(M);nt(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft,O,M.width,M.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,ft,O,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,O,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,b)}else{const G=M.textures;for(let V=0;V<G.length;V++){const O=G[V],at=r.convert(O.format,O.colorSpace),ft=r.convert(O.type),ht=v(O.internalFormat,at,ft,O.colorSpace),yt=T(M);N&&nt(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,yt,ht,M.width,M.height):nt(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yt,ht,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ht,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function At(b,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,b),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const G=n.get(M.depthTexture);G.__renderTarget=M,(!G.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),F(M.depthTexture,0);const V=G.__webglTexture,O=T(M);if(M.depthTexture.format===ns)nt(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,V,0,O):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,V,0);else if(M.depthTexture.format===ls)nt(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,V,0,O):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,V,0);else throw new Error("Unknown depthTexture format")}function wt(b){const M=n.get(b),N=b.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==b.depthTexture){const G=b.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),G){const V=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,G.removeEventListener("dispose",V)};G.addEventListener("dispose",V),M.__depthDisposeCallback=V}M.__boundDepthTexture=G}if(b.depthTexture&&!M.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");At(M.__webglFramebuffer,b)}else if(N){M.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[G]),M.__webglDepthbuffer[G]===void 0)M.__webglDepthbuffer[G]=i.createRenderbuffer(),st(M.__webglDepthbuffer[G],b,!1);else{const V=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,O=M.__webglDepthbuffer[G];i.bindRenderbuffer(i.RENDERBUFFER,O),i.framebufferRenderbuffer(i.FRAMEBUFFER,V,i.RENDERBUFFER,O)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),st(M.__webglDepthbuffer,b,!1);else{const G=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,V=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,V),i.framebufferRenderbuffer(i.FRAMEBUFFER,G,i.RENDERBUFFER,V)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function gt(b,M,N){const G=n.get(b);M!==void 0&&ct(G.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),N!==void 0&&wt(b)}function Pt(b){const M=b.texture,N=n.get(b),G=n.get(M);b.addEventListener("dispose",C);const V=b.textures,O=b.isWebGLCubeRenderTarget===!0,at=V.length>1;if(at||(G.__webglTexture===void 0&&(G.__webglTexture=i.createTexture()),G.__version=M.version,o.memory.textures++),O){N.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(M.mipmaps&&M.mipmaps.length>0){N.__webglFramebuffer[ft]=[];for(let ht=0;ht<M.mipmaps.length;ht++)N.__webglFramebuffer[ft][ht]=i.createFramebuffer()}else N.__webglFramebuffer[ft]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){N.__webglFramebuffer=[];for(let ft=0;ft<M.mipmaps.length;ft++)N.__webglFramebuffer[ft]=i.createFramebuffer()}else N.__webglFramebuffer=i.createFramebuffer();if(at)for(let ft=0,ht=V.length;ft<ht;ft++){const yt=n.get(V[ft]);yt.__webglTexture===void 0&&(yt.__webglTexture=i.createTexture(),o.memory.textures++)}if(b.samples>0&&nt(b)===!1){N.__webglMultisampledFramebuffer=i.createFramebuffer(),N.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let ft=0;ft<V.length;ft++){const ht=V[ft];N.__webglColorRenderbuffer[ft]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,N.__webglColorRenderbuffer[ft]);const yt=r.convert(ht.format,ht.colorSpace),lt=r.convert(ht.type),bt=v(ht.internalFormat,yt,lt,ht.colorSpace,b.isXRRenderTarget===!0),Et=T(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,Et,bt,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,N.__webglColorRenderbuffer[ft])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(N.__webglDepthRenderbuffer=i.createRenderbuffer(),st(N.__webglDepthRenderbuffer,b,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(O){e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture),xt(i.TEXTURE_CUBE_MAP,M);for(let ft=0;ft<6;ft++)if(M.mipmaps&&M.mipmaps.length>0)for(let ht=0;ht<M.mipmaps.length;ht++)ct(N.__webglFramebuffer[ft][ht],b,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,ht);else ct(N.__webglFramebuffer[ft],b,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);m(M)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(at){for(let ft=0,ht=V.length;ft<ht;ft++){const yt=V[ft],lt=n.get(yt);e.bindTexture(i.TEXTURE_2D,lt.__webglTexture),xt(i.TEXTURE_2D,yt),ct(N.__webglFramebuffer,b,yt,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,0),m(yt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let ft=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(ft=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ft,G.__webglTexture),xt(ft,M),M.mipmaps&&M.mipmaps.length>0)for(let ht=0;ht<M.mipmaps.length;ht++)ct(N.__webglFramebuffer[ht],b,M,i.COLOR_ATTACHMENT0,ft,ht);else ct(N.__webglFramebuffer,b,M,i.COLOR_ATTACHMENT0,ft,0);m(M)&&p(ft),e.unbindTexture()}b.depthBuffer&&wt(b)}function mt(b){const M=b.textures;for(let N=0,G=M.length;N<G;N++){const V=M[N];if(m(V)){const O=S(b),at=n.get(V).__webglTexture;e.bindTexture(O,at),p(O),e.unbindTexture()}}}const J=[],R=[];function q(b){if(b.samples>0){if(nt(b)===!1){const M=b.textures,N=b.width,G=b.height;let V=i.COLOR_BUFFER_BIT;const O=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=n.get(b),ft=M.length>1;if(ft)for(let ht=0;ht<M.length;ht++)e.bindFramebuffer(i.FRAMEBUFFER,at.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,at.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,at.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,at.__webglFramebuffer);for(let ht=0;ht<M.length;ht++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(V|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(V|=i.STENCIL_BUFFER_BIT)),ft){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,at.__webglColorRenderbuffer[ht]);const yt=n.get(M[ht]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,yt,0)}i.blitFramebuffer(0,0,N,G,0,0,N,G,V,i.NEAREST),l===!0&&(J.length=0,R.length=0,J.push(i.COLOR_ATTACHMENT0+ht),b.depthBuffer&&b.resolveDepthBuffer===!1&&(J.push(O),R.push(O),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,R)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,J))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ft)for(let ht=0;ht<M.length;ht++){e.bindFramebuffer(i.FRAMEBUFFER,at.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,at.__webglColorRenderbuffer[ht]);const yt=n.get(M[ht]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,at.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,yt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,at.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&l){const M=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function T(b){return Math.min(s.maxSamples,b.samples)}function nt(b){const M=n.get(b);return b.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function it(b){const M=o.render.frame;h.get(b)!==M&&(h.set(b,M),b.update())}function X(b,M){const N=b.colorSpace,G=b.format,V=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||N!==cs&&N!==Ln&&(ie.getTransfer(N)===ae?(G!==hn||V!==Gn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),M}function A(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(c.width=b.naturalWidth||b.width,c.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(c.width=b.displayWidth,c.height=b.displayHeight):(c.width=b.width,c.height=b.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=j,this.setTexture2D=F,this.setTexture2DArray=U,this.setTexture3D=K,this.setTextureCube=k,this.rebindTextures=gt,this.setupRenderTarget=Pt,this.updateRenderTargetMipmap=mt,this.updateMultisampleRenderTarget=q,this.setupDepthRenderbuffer=wt,this.setupFrameBufferTexture=ct,this.useMultisampledRTT=nt}function Ng(i,t){function e(n,s=Ln){let r;const o=ie.getTransfer(s);if(n===Gn)return i.UNSIGNED_BYTE;if(n===Ca)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ra)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Jc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===$c)return i.BYTE;if(n===Kc)return i.SHORT;if(n===Bs)return i.UNSIGNED_SHORT;if(n===Aa)return i.INT;if(n===Mi)return i.UNSIGNED_INT;if(n===mn)return i.FLOAT;if(n===On)return i.HALF_FLOAT;if(n===Qc)return i.ALPHA;if(n===th)return i.RGB;if(n===hn)return i.RGBA;if(n===eh)return i.LUMINANCE;if(n===nh)return i.LUMINANCE_ALPHA;if(n===ns)return i.DEPTH_COMPONENT;if(n===ls)return i.DEPTH_STENCIL;if(n===Pa)return i.RED;if(n===La)return i.RED_INTEGER;if(n===ih)return i.RG;if(n===Da)return i.RG_INTEGER;if(n===Ia)return i.RGBA_INTEGER;if(n===Er||n===Tr||n===Ar||n===Cr)if(o===ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Er)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Er)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ar)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Cr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Wo||n===Xo||n===qo||n===Yo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Wo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Xo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===qo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Yo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Zo||n===jo||n===$o)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Zo||n===jo)return o===ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===$o)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ko||n===Jo||n===Qo||n===ta||n===ea||n===na||n===ia||n===sa||n===ra||n===oa||n===aa||n===la||n===ca||n===ha)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ko)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Jo)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Qo)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ta)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ea)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===na)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ia)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===sa)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ra)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===oa)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===aa)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===la)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ca)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ha)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Rr||n===ua||n===fa)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Rr)return o===ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ua)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===fa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===sh||n===da||n===pa||n===ma)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Rr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===da)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===pa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ma)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===as?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const zg=`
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

}`;class Og{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Ne,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ue({vertexShader:zg,fragmentShader:Fg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new qt(new vn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Bg extends Ti{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null;const x=new Og,m=e.getContextAttributes();let p=null,S=null;const v=[],y=[],L=new St;let _=null;const C=new Ze;C.viewport=new _e;const D=new Ze;D.viewport=new _e;const E=[C,D],w=new sd;let I=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let Y=v[Z];return Y===void 0&&(Y=new fo,v[Z]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(Z){let Y=v[Z];return Y===void 0&&(Y=new fo,v[Z]=Y),Y.getGripSpace()},this.getHand=function(Z){let Y=v[Z];return Y===void 0&&(Y=new fo,v[Z]=Y),Y.getHandSpace()};function B(Z){const Y=y.indexOf(Z.inputSource);if(Y===-1)return;const ct=v[Y];ct!==void 0&&(ct.update(Z.inputSource,Z.frame,c||o),ct.dispatchEvent({type:Z.type,data:Z.inputSource}))}function z(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",F);for(let Z=0;Z<v.length;Z++){const Y=y[Z];Y!==null&&(y[Z]=null,v[Z].disconnect(Y))}I=null,j=null,x.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,S=null,ot.stop(),n.isPresenting=!1,t.setPixelRatio(_),t.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",z),s.addEventListener("inputsourceschange",F),m.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(L),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let ct=null,st=null,At=null;m.depth&&(At=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ct=m.stencil?ls:ns,st=m.stencil?as:Mi);const wt={colorFormat:e.RGBA8,depthFormat:At,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(wt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),S=new fn(d.textureWidth,d.textureHeight,{format:hn,type:Gn,depthTexture:new xh(d.textureWidth,d.textureHeight,st,void 0,void 0,void 0,void 0,void 0,void 0,ct),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const ct={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,ct),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new fn(f.framebufferWidth,f.framebufferHeight,{format:hn,type:Gn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ot.setContext(s),ot.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function F(Z){for(let Y=0;Y<Z.removed.length;Y++){const ct=Z.removed[Y],st=y.indexOf(ct);st>=0&&(y[st]=null,v[st].disconnect(ct))}for(let Y=0;Y<Z.added.length;Y++){const ct=Z.added[Y];let st=y.indexOf(ct);if(st===-1){for(let wt=0;wt<v.length;wt++)if(wt>=y.length){y.push(ct),st=wt;break}else if(y[wt]===null){y[wt]=ct,st=wt;break}if(st===-1)break}const At=v[st];At&&At.connect(ct)}}const U=new H,K=new H;function k(Z,Y,ct){U.setFromMatrixPosition(Y.matrixWorld),K.setFromMatrixPosition(ct.matrixWorld);const st=U.distanceTo(K),At=Y.projectionMatrix.elements,wt=ct.projectionMatrix.elements,gt=At[14]/(At[10]-1),Pt=At[14]/(At[10]+1),mt=(At[9]+1)/At[5],J=(At[9]-1)/At[5],R=(At[8]-1)/At[0],q=(wt[8]+1)/wt[0],T=gt*R,nt=gt*q,it=st/(-R+q),X=it*-R;if(Y.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(X),Z.translateZ(it),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),At[10]===-1)Z.projectionMatrix.copy(Y.projectionMatrix),Z.projectionMatrixInverse.copy(Y.projectionMatrixInverse);else{const A=gt+it,b=Pt+it,M=T-X,N=nt+(st-X),G=mt*Pt/b*A,V=J*Pt/b*A;Z.projectionMatrix.makePerspective(M,N,G,V,A,b),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function $(Z,Y){Y===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(Y.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let Y=Z.near,ct=Z.far;x.texture!==null&&(x.depthNear>0&&(Y=x.depthNear),x.depthFar>0&&(ct=x.depthFar)),w.near=D.near=C.near=Y,w.far=D.far=C.far=ct,(I!==w.near||j!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),I=w.near,j=w.far),C.layers.mask=Z.layers.mask|2,D.layers.mask=Z.layers.mask|4,w.layers.mask=C.layers.mask|D.layers.mask;const st=Z.parent,At=w.cameras;$(w,st);for(let wt=0;wt<At.length;wt++)$(At[wt],st);At.length===2?k(w,C,D):w.projectionMatrix.copy(C.projectionMatrix),tt(Z,w,st)};function tt(Z,Y,ct){ct===null?Z.matrix.copy(Y.matrixWorld):(Z.matrix.copy(ct.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(Y.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(Y.projectionMatrix),Z.projectionMatrixInverse.copy(Y.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=hs*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(w)};let rt=null;function xt(Z,Y){if(h=Y.getViewerPose(c||o),g=Y,h!==null){const ct=h.views;f!==null&&(t.setRenderTargetFramebuffer(S,f.framebuffer),t.setRenderTarget(S));let st=!1;ct.length!==w.cameras.length&&(w.cameras.length=0,st=!0);for(let gt=0;gt<ct.length;gt++){const Pt=ct[gt];let mt=null;if(f!==null)mt=f.getViewport(Pt);else{const R=u.getViewSubImage(d,Pt);mt=R.viewport,gt===0&&(t.setRenderTargetTextures(S,R.colorTexture,d.ignoreDepthValues?void 0:R.depthStencilTexture),t.setRenderTarget(S))}let J=E[gt];J===void 0&&(J=new Ze,J.layers.enable(gt),J.viewport=new _e,E[gt]=J),J.matrix.fromArray(Pt.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(Pt.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(mt.x,mt.y,mt.width,mt.height),gt===0&&(w.matrix.copy(J.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),st===!0&&w.cameras.push(J)}const At=s.enabledFeatures;if(At&&At.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&u){const gt=u.getDepthInformation(ct[0]);gt&&gt.isValid&&gt.texture&&x.init(t,gt,s.renderState)}}for(let ct=0;ct<v.length;ct++){const st=y[ct],At=v[ct];st!==null&&At!==void 0&&At.update(st,Y,c||o)}rt&&rt(Z,Y),Y.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Y}),g=null}const ot=new Rh;ot.setAnimationLoop(xt),this.setAnimationLoop=function(Z){rt=Z},this.dispose=function(){}}}const li=new yn,kg=new ee;function Gg(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,ph(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,S,v,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,S,v):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===ke&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===ke&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const S=t.get(p),v=S.envMap,y=S.envMapRotation;v&&(m.envMap.value=v,li.copy(y),li.x*=-1,li.y*=-1,li.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(li.y*=-1,li.z*=-1),m.envMapRotation.value.setFromMatrix4(kg.makeRotationFromEuler(li)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,S,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=v*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,S){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ke&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){const S=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Hg(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,v){const y=v.program;n.uniformBlockBinding(S,y)}function c(S,v){let y=s[S.id];y===void 0&&(g(S),y=h(S),s[S.id]=y,S.addEventListener("dispose",m));const L=v.program;n.updateUBOMapping(S,L);const _=t.render.frame;r[S.id]!==_&&(d(S),r[S.id]=_)}function h(S){const v=u();S.__bindingPointIndex=v;const y=i.createBuffer(),L=S.__size,_=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,L,_),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,y),y}function u(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){const v=s[S.id],y=S.uniforms,L=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let _=0,C=y.length;_<C;_++){const D=Array.isArray(y[_])?y[_]:[y[_]];for(let E=0,w=D.length;E<w;E++){const I=D[E];if(f(I,_,E,L)===!0){const j=I.__offset,B=Array.isArray(I.value)?I.value:[I.value];let z=0;for(let F=0;F<B.length;F++){const U=B[F],K=x(U);typeof U=="number"||typeof U=="boolean"?(I.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,j+z,I.__data)):U.isMatrix3?(I.__data[0]=U.elements[0],I.__data[1]=U.elements[1],I.__data[2]=U.elements[2],I.__data[3]=0,I.__data[4]=U.elements[3],I.__data[5]=U.elements[4],I.__data[6]=U.elements[5],I.__data[7]=0,I.__data[8]=U.elements[6],I.__data[9]=U.elements[7],I.__data[10]=U.elements[8],I.__data[11]=0):(U.toArray(I.__data,z),z+=K.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,j,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(S,v,y,L){const _=S.value,C=v+"_"+y;if(L[C]===void 0)return typeof _=="number"||typeof _=="boolean"?L[C]=_:L[C]=_.clone(),!0;{const D=L[C];if(typeof _=="number"||typeof _=="boolean"){if(D!==_)return L[C]=_,!0}else if(D.equals(_)===!1)return D.copy(_),!0}return!1}function g(S){const v=S.uniforms;let y=0;const L=16;for(let C=0,D=v.length;C<D;C++){const E=Array.isArray(v[C])?v[C]:[v[C]];for(let w=0,I=E.length;w<I;w++){const j=E[w],B=Array.isArray(j.value)?j.value:[j.value];for(let z=0,F=B.length;z<F;z++){const U=B[z],K=x(U),k=y%L,$=k%K.boundary,tt=k+$;y+=$,tt!==0&&L-tt<K.storage&&(y+=L-tt),j.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),j.__offset=y,y+=K.storage}}}const _=y%L;return _>0&&(y+=L-_),S.__size=y,S.__cache={},this}function x(S){const v={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(v.boundary=4,v.storage=4):S.isVector2?(v.boundary=8,v.storage=8):S.isVector3||S.isColor?(v.boundary=16,v.storage=12):S.isVector4?(v.boundary=16,v.storage=16):S.isMatrix3?(v.boundary=48,v.storage=48):S.isMatrix4?(v.boundary=64,v.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),v}function m(S){const v=S.target;v.removeEventListener("dispose",m);const y=o.indexOf(v.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(const S in s)i.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}class Vg{constructor(t={}){const{canvas:e=Gu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),x=new Int32Array(4);let m=null,p=null;const S=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Se,this.toneMapping=Jn,this.toneMappingExposure=1;const y=this;let L=!1,_=0,C=0,D=null,E=-1,w=null;const I=new _e,j=new _e;let B=null;const z=new Ht(0);let F=0,U=e.width,K=e.height,k=1,$=null,tt=null;const rt=new _e(0,0,U,K),xt=new _e(0,0,U,K);let ot=!1;const Z=new Fa;let Y=!1,ct=!1;this.transmissionResolutionScale=1;const st=new ee,At=new ee,wt=new H,gt=new _e,Pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let mt=!1;function J(){return D===null?k:1}let R=n;function q(P,Q){return e.getContext(P,Q)}try{const P={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ea}`),e.addEventListener("webglcontextlost",_t,!1),e.addEventListener("webglcontextrestored",Dt,!1),e.addEventListener("webglcontextcreationerror",Lt,!1),R===null){const Q="webgl2";if(R=q(Q,P),R===null)throw q(Q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let T,nt,it,X,A,b,M,N,G,V,O,at,ft,ht,yt,lt,bt,Et,Mt,vt,It,Bt,kt,W;function Tt(){T=new Qm(R),T.init(),Bt=new Ng(R,T),nt=new qm(R,T,t,Bt),it=new Ig(R,T),nt.reverseDepthBuffer&&d&&it.buffers.depth.setReversed(!0),X=new n0(R),A=new yg,b=new Ug(R,T,it,A,nt,Bt,X),M=new Zm(y),N=new Jm(y),G=new ld(R),kt=new Wm(R,G),V=new t0(R,G,X,kt),O=new s0(R,V,G,X),Mt=new i0(R,nt,b),lt=new Ym(A),at=new vg(y,M,N,T,nt,kt,lt),ft=new Gg(y,A),ht=new Sg,yt=new Cg(T),Et=new Vm(y,M,N,it,O,f,l),bt=new Lg(y,O,nt),W=new Hg(R,X,nt,it),vt=new Xm(R,T,X),It=new e0(R,T,X),X.programs=at.programs,y.capabilities=nt,y.extensions=T,y.properties=A,y.renderLists=ht,y.shadowMap=bt,y.state=it,y.info=X}Tt();const dt=new Bg(y,R);this.xr=dt,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){const P=T.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=T.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(P){P!==void 0&&(k=P,this.setSize(U,K,!1))},this.getSize=function(P){return P.set(U,K)},this.setSize=function(P,Q,ut=!0){if(dt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=P,K=Q,e.width=Math.floor(P*k),e.height=Math.floor(Q*k),ut===!0&&(e.style.width=P+"px",e.style.height=Q+"px"),this.setViewport(0,0,P,Q)},this.getDrawingBufferSize=function(P){return P.set(U*k,K*k).floor()},this.setDrawingBufferSize=function(P,Q,ut){U=P,K=Q,k=ut,e.width=Math.floor(P*ut),e.height=Math.floor(Q*ut),this.setViewport(0,0,P,Q)},this.getCurrentViewport=function(P){return P.copy(I)},this.getViewport=function(P){return P.copy(rt)},this.setViewport=function(P,Q,ut,pt){P.isVector4?rt.set(P.x,P.y,P.z,P.w):rt.set(P,Q,ut,pt),it.viewport(I.copy(rt).multiplyScalar(k).round())},this.getScissor=function(P){return P.copy(xt)},this.setScissor=function(P,Q,ut,pt){P.isVector4?xt.set(P.x,P.y,P.z,P.w):xt.set(P,Q,ut,pt),it.scissor(j.copy(xt).multiplyScalar(k).round())},this.getScissorTest=function(){return ot},this.setScissorTest=function(P){it.setScissorTest(ot=P)},this.setOpaqueSort=function(P){$=P},this.setTransparentSort=function(P){tt=P},this.getClearColor=function(P){return P.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor(...arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha(...arguments)},this.clear=function(P=!0,Q=!0,ut=!0){let pt=0;if(P){let et=!1;if(D!==null){const Rt=D.texture.format;et=Rt===Ia||Rt===Da||Rt===La}if(et){const Rt=D.texture.type,Nt=Rt===Gn||Rt===Mi||Rt===Bs||Rt===as||Rt===Ca||Rt===Ra,zt=Et.getClearColor(),Ot=Et.getClearAlpha(),Yt=zt.r,Zt=zt.g,Vt=zt.b;Nt?(g[0]=Yt,g[1]=Zt,g[2]=Vt,g[3]=Ot,R.clearBufferuiv(R.COLOR,0,g)):(x[0]=Yt,x[1]=Zt,x[2]=Vt,x[3]=Ot,R.clearBufferiv(R.COLOR,0,x))}else pt|=R.COLOR_BUFFER_BIT}Q&&(pt|=R.DEPTH_BUFFER_BIT),ut&&(pt|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(pt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",_t,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",Lt,!1),Et.dispose(),ht.dispose(),yt.dispose(),A.dispose(),M.dispose(),N.dispose(),O.dispose(),kt.dispose(),W.dispose(),at.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",gs),dt.removeEventListener("sessionend",Ys),Sn.stop()};function _t(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function Dt(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;const P=X.autoReset,Q=bt.enabled,ut=bt.autoUpdate,pt=bt.needsUpdate,et=bt.type;Tt(),X.autoReset=P,bt.enabled=Q,bt.autoUpdate=ut,bt.needsUpdate=pt,bt.type=et}function Lt(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Ft(P){const Q=P.target;Q.removeEventListener("dispose",Ft),te(Q)}function te(P){pe(P),A.remove(P)}function pe(P){const Q=A.get(P).programs;Q!==void 0&&(Q.forEach(function(ut){at.releaseProgram(ut)}),P.isShaderMaterial&&at.releaseShaderCache(P))}this.renderBufferDirect=function(P,Q,ut,pt,et,Rt){Q===null&&(Q=Pt);const Nt=et.isMesh&&et.matrixWorld.determinant()<0,zt=kh(P,Q,ut,pt,et);it.setMaterial(pt,Nt);let Ot=ut.index,Yt=1;if(pt.wireframe===!0){if(Ot=V.getWireframeAttribute(ut),Ot===void 0)return;Yt=2}const Zt=ut.drawRange,Vt=ut.attributes.position;let ne=Zt.start*Yt,re=(Zt.start+Zt.count)*Yt;Rt!==null&&(ne=Math.max(ne,Rt.start*Yt),re=Math.min(re,(Rt.start+Rt.count)*Yt)),Ot!==null?(ne=Math.max(ne,0),re=Math.min(re,Ot.count)):Vt!=null&&(ne=Math.max(ne,0),re=Math.min(re,Vt.count));const xe=re-ne;if(xe<0||xe===1/0)return;kt.setup(et,pt,zt,ut,Ot);let ge,se=vt;if(Ot!==null&&(ge=G.get(Ot),se=It,se.setIndex(ge)),et.isMesh)pt.wireframe===!0?(it.setLineWidth(pt.wireframeLinewidth*J()),se.setMode(R.LINES)):se.setMode(R.TRIANGLES);else if(et.isLine){let Xt=pt.linewidth;Xt===void 0&&(Xt=1),it.setLineWidth(Xt*J()),et.isLineSegments?se.setMode(R.LINES):et.isLineLoop?se.setMode(R.LINE_LOOP):se.setMode(R.LINE_STRIP)}else et.isPoints?se.setMode(R.POINTS):et.isSprite&&se.setMode(R.TRIANGLES);if(et.isBatchedMesh)if(et._multiDrawInstances!==null)hi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),se.renderMultiDrawInstances(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount,et._multiDrawInstances);else if(T.get("WEBGL_multi_draw"))se.renderMultiDraw(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount);else{const Xt=et._multiDrawStarts,Pe=et._multiDrawCounts,oe=et._multiDrawCount,sn=Ot?G.get(Ot).bytesPerElement:1,Pi=A.get(pt).currentProgram.getUniforms();for(let Xe=0;Xe<oe;Xe++)Pi.setValue(R,"_gl_DrawID",Xe),se.render(Xt[Xe]/sn,Pe[Xe])}else if(et.isInstancedMesh)se.renderInstances(ne,xe,et.count);else if(ut.isInstancedBufferGeometry){const Xt=ut._maxInstanceCount!==void 0?ut._maxInstanceCount:1/0,Pe=Math.min(ut.instanceCount,Xt);se.renderInstances(ne,xe,Pe)}else se.render(ne,xe)};function Qt(P,Q,ut){P.transparent===!0&&P.side===tn&&P.forceSinglePass===!1?(P.side=ke,P.needsUpdate=!0,$s(P,Q,ut),P.side=ti,P.needsUpdate=!0,$s(P,Q,ut),P.side=tn):$s(P,Q,ut)}this.compile=function(P,Q,ut=null){ut===null&&(ut=P),p=yt.get(ut),p.init(Q),v.push(p),ut.traverseVisible(function(et){et.isLight&&et.layers.test(Q.layers)&&(p.pushLight(et),et.castShadow&&p.pushShadow(et))}),P!==ut&&P.traverseVisible(function(et){et.isLight&&et.layers.test(Q.layers)&&(p.pushLight(et),et.castShadow&&p.pushShadow(et))}),p.setupLights();const pt=new Set;return P.traverse(function(et){if(!(et.isMesh||et.isPoints||et.isLine||et.isSprite))return;const Rt=et.material;if(Rt)if(Array.isArray(Rt))for(let Nt=0;Nt<Rt.length;Nt++){const zt=Rt[Nt];Qt(zt,ut,et),pt.add(zt)}else Qt(Rt,ut,et),pt.add(Rt)}),p=v.pop(),pt},this.compileAsync=function(P,Q,ut=null){const pt=this.compile(P,Q,ut);return new Promise(et=>{function Rt(){if(pt.forEach(function(Nt){A.get(Nt).currentProgram.isReady()&&pt.delete(Nt)}),pt.size===0){et(P);return}setTimeout(Rt,10)}T.get("KHR_parallel_shader_compile")!==null?Rt():setTimeout(Rt,10)})};let Re=null;function $e(P){Re&&Re(P)}function gs(){Sn.stop()}function Ys(){Sn.start()}const Sn=new Rh;Sn.setAnimationLoop($e),typeof self<"u"&&Sn.setContext(self),this.setAnimationLoop=function(P){Re=P,dt.setAnimationLoop(P),P===null?Sn.stop():Sn.start()},dt.addEventListener("sessionstart",gs),dt.addEventListener("sessionend",Ys),this.render=function(P,Q){if(Q!==void 0&&Q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(Q),Q=dt.getCamera()),P.isScene===!0&&P.onBeforeRender(y,P,Q,D),p=yt.get(P,v.length),p.init(Q),v.push(p),At.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),Z.setFromProjectionMatrix(At),ct=this.localClippingEnabled,Y=lt.init(this.clippingPlanes,ct),m=ht.get(P,S.length),m.init(),S.push(m),dt.enabled===!0&&dt.isPresenting===!0){const Rt=y.xr.getDepthSensingMesh();Rt!==null&&_s(Rt,Q,-1/0,y.sortObjects)}_s(P,Q,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort($,tt),mt=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,mt&&Et.addToRenderList(m,P),this.info.render.frame++,Y===!0&&lt.beginShadows();const ut=p.state.shadowsArray;bt.render(ut,P,Q),Y===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset();const pt=m.opaque,et=m.transmissive;if(p.setupLights(),Q.isArrayCamera){const Rt=Q.cameras;if(et.length>0)for(let Nt=0,zt=Rt.length;Nt<zt;Nt++){const Ot=Rt[Nt];ja(pt,et,P,Ot)}mt&&Et.render(P);for(let Nt=0,zt=Rt.length;Nt<zt;Nt++){const Ot=Rt[Nt];Zs(m,P,Ot,Ot.viewport)}}else et.length>0&&ja(pt,et,P,Q),mt&&Et.render(P),Zs(m,P,Q);D!==null&&C===0&&(b.updateMultisampleRenderTarget(D),b.updateRenderTargetMipmap(D)),P.isScene===!0&&P.onAfterRender(y,P,Q),kt.resetDefaultState(),E=-1,w=null,v.pop(),v.length>0?(p=v[v.length-1],Y===!0&&lt.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function _s(P,Q,ut,pt){if(P.visible===!1)return;if(P.layers.test(Q.layers)){if(P.isGroup)ut=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(Q);else if(P.isLight)p.pushLight(P),P.castShadow&&p.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||Z.intersectsSprite(P)){pt&&gt.setFromMatrixPosition(P.matrixWorld).applyMatrix4(At);const Nt=O.update(P),zt=P.material;zt.visible&&m.push(P,Nt,zt,ut,gt.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||Z.intersectsObject(P))){const Nt=O.update(P),zt=P.material;if(pt&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),gt.copy(P.boundingSphere.center)):(Nt.boundingSphere===null&&Nt.computeBoundingSphere(),gt.copy(Nt.boundingSphere.center)),gt.applyMatrix4(P.matrixWorld).applyMatrix4(At)),Array.isArray(zt)){const Ot=Nt.groups;for(let Yt=0,Zt=Ot.length;Yt<Zt;Yt++){const Vt=Ot[Yt],ne=zt[Vt.materialIndex];ne&&ne.visible&&m.push(P,Nt,ne,ut,gt.z,Vt)}}else zt.visible&&m.push(P,Nt,zt,ut,gt.z,null)}}const Rt=P.children;for(let Nt=0,zt=Rt.length;Nt<zt;Nt++)_s(Rt[Nt],Q,ut,pt)}function Zs(P,Q,ut,pt){const et=P.opaque,Rt=P.transmissive,Nt=P.transparent;p.setupLightsView(ut),Y===!0&&lt.setGlobalState(y.clippingPlanes,ut),pt&&it.viewport(I.copy(pt)),et.length>0&&js(et,Q,ut),Rt.length>0&&js(Rt,Q,ut),Nt.length>0&&js(Nt,Q,ut),it.buffers.depth.setTest(!0),it.buffers.depth.setMask(!0),it.buffers.color.setMask(!0),it.setPolygonOffset(!1)}function ja(P,Q,ut,pt){if((ut.isScene===!0?ut.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[pt.id]===void 0&&(p.state.transmissionRenderTarget[pt.id]=new fn(1,1,{generateMipmaps:!0,type:T.has("EXT_color_buffer_half_float")||T.has("EXT_color_buffer_float")?On:Gn,minFilter:_i,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ie.workingColorSpace}));const Rt=p.state.transmissionRenderTarget[pt.id],Nt=pt.viewport||I;Rt.setSize(Nt.z*y.transmissionResolutionScale,Nt.w*y.transmissionResolutionScale);const zt=y.getRenderTarget();y.setRenderTarget(Rt),y.getClearColor(z),F=y.getClearAlpha(),F<1&&y.setClearColor(16777215,.5),y.clear(),mt&&Et.render(ut);const Ot=y.toneMapping;y.toneMapping=Jn;const Yt=pt.viewport;if(pt.viewport!==void 0&&(pt.viewport=void 0),p.setupLightsView(pt),Y===!0&&lt.setGlobalState(y.clippingPlanes,pt),js(P,ut,pt),b.updateMultisampleRenderTarget(Rt),b.updateRenderTargetMipmap(Rt),T.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let Vt=0,ne=Q.length;Vt<ne;Vt++){const re=Q[Vt],xe=re.object,ge=re.geometry,se=re.material,Xt=re.group;if(se.side===tn&&xe.layers.test(pt.layers)){const Pe=se.side;se.side=ke,se.needsUpdate=!0,$a(xe,ut,pt,ge,se,Xt),se.side=Pe,se.needsUpdate=!0,Zt=!0}}Zt===!0&&(b.updateMultisampleRenderTarget(Rt),b.updateRenderTargetMipmap(Rt))}y.setRenderTarget(zt),y.setClearColor(z,F),Yt!==void 0&&(pt.viewport=Yt),y.toneMapping=Ot}function js(P,Q,ut){const pt=Q.isScene===!0?Q.overrideMaterial:null;for(let et=0,Rt=P.length;et<Rt;et++){const Nt=P[et],zt=Nt.object,Ot=Nt.geometry,Yt=pt===null?Nt.material:pt,Zt=Nt.group;zt.layers.test(ut.layers)&&$a(zt,Q,ut,Ot,Yt,Zt)}}function $a(P,Q,ut,pt,et,Rt){P.onBeforeRender(y,Q,ut,pt,et,Rt),P.modelViewMatrix.multiplyMatrices(ut.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),et.onBeforeRender(y,Q,ut,pt,P,Rt),et.transparent===!0&&et.side===tn&&et.forceSinglePass===!1?(et.side=ke,et.needsUpdate=!0,y.renderBufferDirect(ut,Q,pt,et,P,Rt),et.side=ti,et.needsUpdate=!0,y.renderBufferDirect(ut,Q,pt,et,P,Rt),et.side=tn):y.renderBufferDirect(ut,Q,pt,et,P,Rt),P.onAfterRender(y,Q,ut,pt,et,Rt)}function $s(P,Q,ut){Q.isScene!==!0&&(Q=Pt);const pt=A.get(P),et=p.state.lights,Rt=p.state.shadowsArray,Nt=et.state.version,zt=at.getParameters(P,et.state,Rt,Q,ut),Ot=at.getProgramCacheKey(zt);let Yt=pt.programs;pt.environment=P.isMeshStandardMaterial?Q.environment:null,pt.fog=Q.fog,pt.envMap=(P.isMeshStandardMaterial?N:M).get(P.envMap||pt.environment),pt.envMapRotation=pt.environment!==null&&P.envMap===null?Q.environmentRotation:P.envMapRotation,Yt===void 0&&(P.addEventListener("dispose",Ft),Yt=new Map,pt.programs=Yt);let Zt=Yt.get(Ot);if(Zt!==void 0){if(pt.currentProgram===Zt&&pt.lightsStateVersion===Nt)return Ja(P,zt),Zt}else zt.uniforms=at.getUniforms(P),P.onBeforeCompile(zt,y),Zt=at.acquireProgram(zt,Ot),Yt.set(Ot,Zt),pt.uniforms=zt.uniforms;const Vt=pt.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Vt.clippingPlanes=lt.uniform),Ja(P,zt),pt.needsLights=Hh(P),pt.lightsStateVersion=Nt,pt.needsLights&&(Vt.ambientLightColor.value=et.state.ambient,Vt.lightProbe.value=et.state.probe,Vt.directionalLights.value=et.state.directional,Vt.directionalLightShadows.value=et.state.directionalShadow,Vt.spotLights.value=et.state.spot,Vt.spotLightShadows.value=et.state.spotShadow,Vt.rectAreaLights.value=et.state.rectArea,Vt.ltc_1.value=et.state.rectAreaLTC1,Vt.ltc_2.value=et.state.rectAreaLTC2,Vt.pointLights.value=et.state.point,Vt.pointLightShadows.value=et.state.pointShadow,Vt.hemisphereLights.value=et.state.hemi,Vt.directionalShadowMap.value=et.state.directionalShadowMap,Vt.directionalShadowMatrix.value=et.state.directionalShadowMatrix,Vt.spotShadowMap.value=et.state.spotShadowMap,Vt.spotLightMatrix.value=et.state.spotLightMatrix,Vt.spotLightMap.value=et.state.spotLightMap,Vt.pointShadowMap.value=et.state.pointShadowMap,Vt.pointShadowMatrix.value=et.state.pointShadowMatrix),pt.currentProgram=Zt,pt.uniformsList=null,Zt}function Ka(P){if(P.uniformsList===null){const Q=P.currentProgram.getUniforms();P.uniformsList=Pr.seqWithValue(Q.seq,P.uniforms)}return P.uniformsList}function Ja(P,Q){const ut=A.get(P);ut.outputColorSpace=Q.outputColorSpace,ut.batching=Q.batching,ut.batchingColor=Q.batchingColor,ut.instancing=Q.instancing,ut.instancingColor=Q.instancingColor,ut.instancingMorph=Q.instancingMorph,ut.skinning=Q.skinning,ut.morphTargets=Q.morphTargets,ut.morphNormals=Q.morphNormals,ut.morphColors=Q.morphColors,ut.morphTargetsCount=Q.morphTargetsCount,ut.numClippingPlanes=Q.numClippingPlanes,ut.numIntersection=Q.numClipIntersection,ut.vertexAlphas=Q.vertexAlphas,ut.vertexTangents=Q.vertexTangents,ut.toneMapping=Q.toneMapping}function kh(P,Q,ut,pt,et){Q.isScene!==!0&&(Q=Pt),b.resetTextureUnits();const Rt=Q.fog,Nt=pt.isMeshStandardMaterial?Q.environment:null,zt=D===null?y.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:cs,Ot=(pt.isMeshStandardMaterial?N:M).get(pt.envMap||Nt),Yt=pt.vertexColors===!0&&!!ut.attributes.color&&ut.attributes.color.itemSize===4,Zt=!!ut.attributes.tangent&&(!!pt.normalMap||pt.anisotropy>0),Vt=!!ut.morphAttributes.position,ne=!!ut.morphAttributes.normal,re=!!ut.morphAttributes.color;let xe=Jn;pt.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(xe=y.toneMapping);const ge=ut.morphAttributes.position||ut.morphAttributes.normal||ut.morphAttributes.color,se=ge!==void 0?ge.length:0,Xt=A.get(pt),Pe=p.state.lights;if(Y===!0&&(ct===!0||P!==w)){const Fe=P===w&&pt.id===E;lt.setState(pt,P,Fe)}let oe=!1;pt.version===Xt.__version?(Xt.needsLights&&Xt.lightsStateVersion!==Pe.state.version||Xt.outputColorSpace!==zt||et.isBatchedMesh&&Xt.batching===!1||!et.isBatchedMesh&&Xt.batching===!0||et.isBatchedMesh&&Xt.batchingColor===!0&&et.colorTexture===null||et.isBatchedMesh&&Xt.batchingColor===!1&&et.colorTexture!==null||et.isInstancedMesh&&Xt.instancing===!1||!et.isInstancedMesh&&Xt.instancing===!0||et.isSkinnedMesh&&Xt.skinning===!1||!et.isSkinnedMesh&&Xt.skinning===!0||et.isInstancedMesh&&Xt.instancingColor===!0&&et.instanceColor===null||et.isInstancedMesh&&Xt.instancingColor===!1&&et.instanceColor!==null||et.isInstancedMesh&&Xt.instancingMorph===!0&&et.morphTexture===null||et.isInstancedMesh&&Xt.instancingMorph===!1&&et.morphTexture!==null||Xt.envMap!==Ot||pt.fog===!0&&Xt.fog!==Rt||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==lt.numPlanes||Xt.numIntersection!==lt.numIntersection)||Xt.vertexAlphas!==Yt||Xt.vertexTangents!==Zt||Xt.morphTargets!==Vt||Xt.morphNormals!==ne||Xt.morphColors!==re||Xt.toneMapping!==xe||Xt.morphTargetsCount!==se)&&(oe=!0):(oe=!0,Xt.__version=pt.version);let sn=Xt.currentProgram;oe===!0&&(sn=$s(pt,Q,et));let Pi=!1,Xe=!1,xs=!1;const de=sn.getUniforms(),Ke=Xt.uniforms;if(it.useProgram(sn.program)&&(Pi=!0,Xe=!0,xs=!0),pt.id!==E&&(E=pt.id,Xe=!0),Pi||w!==P){it.buffers.depth.getReversed()?(st.copy(P.projectionMatrix),Vu(st),Wu(st),de.setValue(R,"projectionMatrix",st)):de.setValue(R,"projectionMatrix",P.projectionMatrix),de.setValue(R,"viewMatrix",P.matrixWorldInverse);const Ge=de.map.cameraPosition;Ge!==void 0&&Ge.setValue(R,wt.setFromMatrixPosition(P.matrixWorld)),nt.logarithmicDepthBuffer&&de.setValue(R,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(pt.isMeshPhongMaterial||pt.isMeshToonMaterial||pt.isMeshLambertMaterial||pt.isMeshBasicMaterial||pt.isMeshStandardMaterial||pt.isShaderMaterial)&&de.setValue(R,"isOrthographic",P.isOrthographicCamera===!0),w!==P&&(w=P,Xe=!0,xs=!0)}if(et.isSkinnedMesh){de.setOptional(R,et,"bindMatrix"),de.setOptional(R,et,"bindMatrixInverse");const Fe=et.skeleton;Fe&&(Fe.boneTexture===null&&Fe.computeBoneTexture(),de.setValue(R,"boneTexture",Fe.boneTexture,b))}et.isBatchedMesh&&(de.setOptional(R,et,"batchingTexture"),de.setValue(R,"batchingTexture",et._matricesTexture,b),de.setOptional(R,et,"batchingIdTexture"),de.setValue(R,"batchingIdTexture",et._indirectTexture,b),de.setOptional(R,et,"batchingColorTexture"),et._colorsTexture!==null&&de.setValue(R,"batchingColorTexture",et._colorsTexture,b));const Je=ut.morphAttributes;if((Je.position!==void 0||Je.normal!==void 0||Je.color!==void 0)&&Mt.update(et,ut,sn),(Xe||Xt.receiveShadow!==et.receiveShadow)&&(Xt.receiveShadow=et.receiveShadow,de.setValue(R,"receiveShadow",et.receiveShadow)),pt.isMeshGouraudMaterial&&pt.envMap!==null&&(Ke.envMap.value=Ot,Ke.flipEnvMap.value=Ot.isCubeTexture&&Ot.isRenderTargetTexture===!1?-1:1),pt.isMeshStandardMaterial&&pt.envMap===null&&Q.environment!==null&&(Ke.envMapIntensity.value=Q.environmentIntensity),Xe&&(de.setValue(R,"toneMappingExposure",y.toneMappingExposure),Xt.needsLights&&Gh(Ke,xs),Rt&&pt.fog===!0&&ft.refreshFogUniforms(Ke,Rt),ft.refreshMaterialUniforms(Ke,pt,k,K,p.state.transmissionRenderTarget[P.id]),Pr.upload(R,Ka(Xt),Ke,b)),pt.isShaderMaterial&&pt.uniformsNeedUpdate===!0&&(Pr.upload(R,Ka(Xt),Ke,b),pt.uniformsNeedUpdate=!1),pt.isSpriteMaterial&&de.setValue(R,"center",et.center),de.setValue(R,"modelViewMatrix",et.modelViewMatrix),de.setValue(R,"normalMatrix",et.normalMatrix),de.setValue(R,"modelMatrix",et.matrixWorld),pt.isShaderMaterial||pt.isRawShaderMaterial){const Fe=pt.uniformsGroups;for(let Ge=0,Xr=Fe.length;Ge<Xr;Ge++){const ni=Fe[Ge];W.update(ni,sn),W.bind(ni,sn)}}return sn}function Gh(P,Q){P.ambientLightColor.needsUpdate=Q,P.lightProbe.needsUpdate=Q,P.directionalLights.needsUpdate=Q,P.directionalLightShadows.needsUpdate=Q,P.pointLights.needsUpdate=Q,P.pointLightShadows.needsUpdate=Q,P.spotLights.needsUpdate=Q,P.spotLightShadows.needsUpdate=Q,P.rectAreaLights.needsUpdate=Q,P.hemisphereLights.needsUpdate=Q}function Hh(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return _},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(P,Q,ut){A.get(P.texture).__webglTexture=Q,A.get(P.depthTexture).__webglTexture=ut;const pt=A.get(P);pt.__hasExternalTextures=!0,pt.__autoAllocateDepthBuffer=ut===void 0,pt.__autoAllocateDepthBuffer||T.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),pt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,Q){const ut=A.get(P);ut.__webglFramebuffer=Q,ut.__useDefaultFramebuffer=Q===void 0};const Vh=R.createFramebuffer();this.setRenderTarget=function(P,Q=0,ut=0){D=P,_=Q,C=ut;let pt=!0,et=null,Rt=!1,Nt=!1;if(P){const Ot=A.get(P);if(Ot.__useDefaultFramebuffer!==void 0)it.bindFramebuffer(R.FRAMEBUFFER,null),pt=!1;else if(Ot.__webglFramebuffer===void 0)b.setupRenderTarget(P);else if(Ot.__hasExternalTextures)b.rebindTextures(P,A.get(P.texture).__webglTexture,A.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const Vt=P.depthTexture;if(Ot.__boundDepthTexture!==Vt){if(Vt!==null&&A.has(Vt)&&(P.width!==Vt.image.width||P.height!==Vt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");b.setupDepthRenderbuffer(P)}}const Yt=P.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(Nt=!0);const Zt=A.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Zt[Q])?et=Zt[Q][ut]:et=Zt[Q],Rt=!0):P.samples>0&&b.useMultisampledRTT(P)===!1?et=A.get(P).__webglMultisampledFramebuffer:Array.isArray(Zt)?et=Zt[ut]:et=Zt,I.copy(P.viewport),j.copy(P.scissor),B=P.scissorTest}else I.copy(rt).multiplyScalar(k).floor(),j.copy(xt).multiplyScalar(k).floor(),B=ot;if(ut!==0&&(et=Vh),it.bindFramebuffer(R.FRAMEBUFFER,et)&&pt&&it.drawBuffers(P,et),it.viewport(I),it.scissor(j),it.setScissorTest(B),Rt){const Ot=A.get(P.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ot.__webglTexture,ut)}else if(Nt){const Ot=A.get(P.texture),Yt=Q;R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,Ot.__webglTexture,ut,Yt)}else if(P!==null&&ut!==0){const Ot=A.get(P.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Ot.__webglTexture,ut)}E=-1},this.readRenderTargetPixels=function(P,Q,ut,pt,et,Rt,Nt){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=A.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Nt!==void 0&&(zt=zt[Nt]),zt){it.bindFramebuffer(R.FRAMEBUFFER,zt);try{const Ot=P.texture,Yt=Ot.format,Zt=Ot.type;if(!nt.textureFormatReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!nt.textureTypeReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=P.width-pt&&ut>=0&&ut<=P.height-et&&R.readPixels(Q,ut,pt,et,Bt.convert(Yt),Bt.convert(Zt),Rt)}finally{const Ot=D!==null?A.get(D).__webglFramebuffer:null;it.bindFramebuffer(R.FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(P,Q,ut,pt,et,Rt,Nt){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=A.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Nt!==void 0&&(zt=zt[Nt]),zt){const Ot=P.texture,Yt=Ot.format,Zt=Ot.type;if(!nt.textureFormatReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!nt.textureTypeReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Q>=0&&Q<=P.width-pt&&ut>=0&&ut<=P.height-et){it.bindFramebuffer(R.FRAMEBUFFER,zt);const Vt=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,Vt),R.bufferData(R.PIXEL_PACK_BUFFER,Rt.byteLength,R.STREAM_READ),R.readPixels(Q,ut,pt,et,Bt.convert(Yt),Bt.convert(Zt),0);const ne=D!==null?A.get(D).__webglFramebuffer:null;it.bindFramebuffer(R.FRAMEBUFFER,ne);const re=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Hu(R,re,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,Vt),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,Rt),R.deleteBuffer(Vt),R.deleteSync(re),Rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,Q=null,ut=0){P.isTexture!==!0&&(hi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Q=arguments[0]||null,P=arguments[1]);const pt=Math.pow(2,-ut),et=Math.floor(P.image.width*pt),Rt=Math.floor(P.image.height*pt),Nt=Q!==null?Q.x:0,zt=Q!==null?Q.y:0;b.setTexture2D(P,0),R.copyTexSubImage2D(R.TEXTURE_2D,ut,0,0,Nt,zt,et,Rt),it.unbindTexture()};const Wh=R.createFramebuffer(),Xh=R.createFramebuffer();this.copyTextureToTexture=function(P,Q,ut=null,pt=null,et=0,Rt=null){P.isTexture!==!0&&(hi("WebGLRenderer: copyTextureToTexture function signature has changed."),pt=arguments[0]||null,P=arguments[1],Q=arguments[2],Rt=arguments[3]||0,ut=null),Rt===null&&(et!==0?(hi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Rt=et,et=0):Rt=0);let Nt,zt,Ot,Yt,Zt,Vt,ne,re,xe;const ge=P.isCompressedTexture?P.mipmaps[Rt]:P.image;if(ut!==null)Nt=ut.max.x-ut.min.x,zt=ut.max.y-ut.min.y,Ot=ut.isBox3?ut.max.z-ut.min.z:1,Yt=ut.min.x,Zt=ut.min.y,Vt=ut.isBox3?ut.min.z:0;else{const Je=Math.pow(2,-et);Nt=Math.floor(ge.width*Je),zt=Math.floor(ge.height*Je),P.isDataArrayTexture?Ot=ge.depth:P.isData3DTexture?Ot=Math.floor(ge.depth*Je):Ot=1,Yt=0,Zt=0,Vt=0}pt!==null?(ne=pt.x,re=pt.y,xe=pt.z):(ne=0,re=0,xe=0);const se=Bt.convert(Q.format),Xt=Bt.convert(Q.type);let Pe;Q.isData3DTexture?(b.setTexture3D(Q,0),Pe=R.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(b.setTexture2DArray(Q,0),Pe=R.TEXTURE_2D_ARRAY):(b.setTexture2D(Q,0),Pe=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,Q.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,Q.unpackAlignment);const oe=R.getParameter(R.UNPACK_ROW_LENGTH),sn=R.getParameter(R.UNPACK_IMAGE_HEIGHT),Pi=R.getParameter(R.UNPACK_SKIP_PIXELS),Xe=R.getParameter(R.UNPACK_SKIP_ROWS),xs=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,ge.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,ge.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Yt),R.pixelStorei(R.UNPACK_SKIP_ROWS,Zt),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Vt);const de=P.isDataArrayTexture||P.isData3DTexture,Ke=Q.isDataArrayTexture||Q.isData3DTexture;if(P.isDepthTexture){const Je=A.get(P),Fe=A.get(Q),Ge=A.get(Je.__renderTarget),Xr=A.get(Fe.__renderTarget);it.bindFramebuffer(R.READ_FRAMEBUFFER,Ge.__webglFramebuffer),it.bindFramebuffer(R.DRAW_FRAMEBUFFER,Xr.__webglFramebuffer);for(let ni=0;ni<Ot;ni++)de&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,A.get(P).__webglTexture,et,Vt+ni),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,A.get(Q).__webglTexture,Rt,xe+ni)),R.blitFramebuffer(Yt,Zt,Nt,zt,ne,re,Nt,zt,R.DEPTH_BUFFER_BIT,R.NEAREST);it.bindFramebuffer(R.READ_FRAMEBUFFER,null),it.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(et!==0||P.isRenderTargetTexture||A.has(P)){const Je=A.get(P),Fe=A.get(Q);it.bindFramebuffer(R.READ_FRAMEBUFFER,Wh),it.bindFramebuffer(R.DRAW_FRAMEBUFFER,Xh);for(let Ge=0;Ge<Ot;Ge++)de?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Je.__webglTexture,et,Vt+Ge):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Je.__webglTexture,et),Ke?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Fe.__webglTexture,Rt,xe+Ge):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Fe.__webglTexture,Rt),et!==0?R.blitFramebuffer(Yt,Zt,Nt,zt,ne,re,Nt,zt,R.COLOR_BUFFER_BIT,R.NEAREST):Ke?R.copyTexSubImage3D(Pe,Rt,ne,re,xe+Ge,Yt,Zt,Nt,zt):R.copyTexSubImage2D(Pe,Rt,ne,re,Yt,Zt,Nt,zt);it.bindFramebuffer(R.READ_FRAMEBUFFER,null),it.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else Ke?P.isDataTexture||P.isData3DTexture?R.texSubImage3D(Pe,Rt,ne,re,xe,Nt,zt,Ot,se,Xt,ge.data):Q.isCompressedArrayTexture?R.compressedTexSubImage3D(Pe,Rt,ne,re,xe,Nt,zt,Ot,se,ge.data):R.texSubImage3D(Pe,Rt,ne,re,xe,Nt,zt,Ot,se,Xt,ge):P.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,Rt,ne,re,Nt,zt,se,Xt,ge.data):P.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,Rt,ne,re,ge.width,ge.height,se,ge.data):R.texSubImage2D(R.TEXTURE_2D,Rt,ne,re,Nt,zt,se,Xt,ge);R.pixelStorei(R.UNPACK_ROW_LENGTH,oe),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,sn),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Pi),R.pixelStorei(R.UNPACK_SKIP_ROWS,Xe),R.pixelStorei(R.UNPACK_SKIP_IMAGES,xs),Rt===0&&Q.generateMipmaps&&R.generateMipmap(Pe),it.unbindTexture()},this.copyTextureToTexture3D=function(P,Q,ut=null,pt=null,et=0){return P.isTexture!==!0&&(hi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ut=arguments[0]||null,pt=arguments[1]||null,P=arguments[2],Q=arguments[3],et=arguments[4]||0),hi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,Q,ut,pt,et)},this.initRenderTarget=function(P){A.get(P).__webglFramebuffer===void 0&&b.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?b.setTextureCube(P,0):P.isData3DTexture?b.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?b.setTexture2DArray(P,0):b.setTexture2D(P,0),it.unbindTexture()},this.resetState=function(){_=0,C=0,D=null,it.reset(),kt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return In}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}}const mi={originLat:40.7756993,originLon:29.7462822,osmUrl:"./data/haci-osman.osm",boundaryUrl:"./data/boundary.json"},Wt={ground:-.08,landuseBase:0,landuseAccent:.04,water:.06,roadFootway:.11,roadService:.13,roadLocal:.15,roadMajor:.17,roadMarkingOffset:.014,crosswalkOffset:.018,sidewalk:.28,curbBottom:.08,buildingBase:.12,boundaryLine:.34},Br={motorway:{width:14,layer:Wt.roadMajor,sidewalk:!1,lanes:4,drivable:!0,curb:!1,color:"#2b2d34",priority:10},motorway_link:{width:7.5,layer:Wt.roadMajor,sidewalk:!1,lanes:2,drivable:!0,curb:!1,color:"#2d2f36",priority:9},trunk:{width:13,layer:Wt.roadMajor,sidewalk:!0,lanes:4,drivable:!0,curb:!0,color:"#2d2f36",priority:9},trunk_link:{width:7,layer:Wt.roadMajor,sidewalk:!1,lanes:2,drivable:!0,curb:!1,color:"#2f3138",priority:8},primary:{width:12,layer:Wt.roadMajor,sidewalk:!0,lanes:3,drivable:!0,curb:!0,color:"#30323a",priority:8},primary_link:{width:6.5,layer:Wt.roadMajor,sidewalk:!0,lanes:2,drivable:!0,curb:!0,color:"#32343c",priority:7},secondary:{width:10.5,layer:Wt.roadMajor,sidewalk:!0,lanes:2,drivable:!0,curb:!0,color:"#32353d",priority:7},secondary_link:{width:6,layer:Wt.roadMajor,sidewalk:!0,lanes:1,drivable:!0,curb:!0,color:"#34363e",priority:6},tertiary:{width:9,layer:Wt.roadLocal,sidewalk:!0,lanes:2,drivable:!0,curb:!0,color:"#353740",priority:6},tertiary_link:{width:5.5,layer:Wt.roadLocal,sidewalk:!0,lanes:1,drivable:!0,curb:!0,color:"#363942",priority:5},residential:{width:7.4,layer:Wt.roadLocal,sidewalk:!0,lanes:2,drivable:!0,curb:!0,color:"#3a3d46",priority:4},unclassified:{width:7,layer:Wt.roadLocal,sidewalk:!0,lanes:2,drivable:!0,curb:!0,color:"#3a3d46",priority:4},living_street:{width:6.2,layer:Wt.roadService,sidewalk:!0,lanes:1,drivable:!0,curb:!0,color:"#454348",priority:3},service:{width:4.8,layer:Wt.roadService,sidewalk:!1,lanes:1,drivable:!0,curb:!1,color:"#42444d",priority:2},track:{width:4,layer:Wt.roadService,sidewalk:!1,lanes:1,drivable:!0,curb:!1,color:"#5b5247",priority:1},pedestrian:{width:5.2,layer:Wt.roadFootway,sidewalk:!1,lanes:0,drivable:!1,curb:!1,color:"#9c9286",priority:2},footway:{width:2.2,layer:Wt.roadFootway,sidewalk:!1,lanes:0,drivable:!1,curb:!1,color:"#a89f93",priority:1},path:{width:1.8,layer:Wt.roadFootway,sidewalk:!1,lanes:0,drivable:!1,curb:!1,color:"#9a8c7a",priority:1},cycleway:{width:2.4,layer:Wt.roadFootway,sidewalk:!1,lanes:0,drivable:!1,curb:!1,color:"#4b5a68",priority:1},steps:{width:2.2,layer:Wt.roadFootway,sidewalk:!1,lanes:0,drivable:!1,curb:!1,color:"#aba297",priority:1}},Fs={fog:14256735,sun:16765582,hemiSky:9403560,hemiGround:5059622,lampGlow:16762477},Wg=Math.PI/180;class Uh{constructor(t=mi.originLat,e=mi.originLon){this.originLat=t,this.originLon=e;const n=t*Wg;this.metersPerDegLat=111132.92-559.82*Math.cos(2*n)+1.175*Math.cos(4*n)-.0023*Math.cos(6*n),this.metersPerDegLon=111412.84*Math.cos(n)-93.5*Math.cos(3*n)+.118*Math.cos(5*n)}latLonToLocal(t,e){const n=(e-this.originLon)*this.metersPerDegLon,s=-(t-this.originLat)*this.metersPerDegLat;return{x:n,z:s}}localToLatLon(t,e){const n=this.originLon+t/this.metersPerDegLon;return{lat:this.originLat-e/this.metersPerDegLat,lon:n}}}function Ei(i){let t=0;const e=i.length;for(let n=0;n<e;n++){const s=i[n],r=i[(n+1)%e];t+=s.x*r.z-r.x*s.z}return Math.abs(t)*.5}function Ma(i){let t=0;const e=i.length;for(let n=0;n<e;n++){const s=i[n],r=i[(n+1)%e];t+=s.x*r.z-r.x*s.z}return t*.5}function xi(i){let t=0,e=0;const n=i.length;if(n===0)return{x:0,z:0};for(let s=0;s<n;s++)t+=i[s].x,e+=i[s].z;return{x:t/n,z:e/n}}function Hn(i,t,e){let n=!1;for(let s=0,r=e.length-1;s<e.length;r=s++){const o=e[s].x,a=e[s].z,l=e[r].x,c=e[r].z;a>t!=c>t&&i<(l-o)*(t-a)/(c-a+1e-12)+o&&(n=!n)}return n}function ze(i){let t=2166136261;const e=String(i);for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0}function We(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}const oc=1e-8,Xg=.5,qg=8.5,ac={river:10,canal:6,stream:3.2,ditch:1.8,drain:2},Yg=new Set(["school","parking","marketplace","hospital","university","college","kindergarten","place_of_worship","community_centre","townhall","courthouse","police","theatre","fuel"]),Nh=new Set(["water","tree","tree_row","coastline","bay","peninsula","cliff","peak","ridge"]);function Eo(i){const t=i.getElementsByTagName("tag");if(t.length===0)return null;const e={};for(let n=0;n<t.length;n++){const s=t[n].getAttribute("k"),r=t[n].getAttribute("v");s!==null&&r!==null&&(e[s]=r)}return e}function lc(i,t=1,e=40){if(!i)return null;const n=String(i).trim().toLowerCase().replace(",",".").replace(/\s*m$/,""),s=parseFloat(n);return!Number.isFinite(s)||s<=0?null:Math.min(e,Math.max(t,s))}function Zg(i){if(!i)return null;const t=parseInt(String(i).trim(),10);return!Number.isFinite(t)||t<1||t>8?null:t}function zh(i,t=!1){const e=[];for(let n=0;n<i.length;n++){const s=i[n];if(e.length===0)e.push(s);else{const r=e[e.length-1],o=s.x-r.x,a=s.z-r.z;o*o+a*a>oc&&e.push(s)}}if(t&&e.length>1){const n=e[0],s=e[e.length-1],r=n.x-s.x,o=n.z-s.z;r*r+o*o<=oc&&e.pop()}return e}function Pn(i,t,e=!1){const n=[];for(let s=0;s<i.length;s++){const r=t.get(i[s]);r&&n.push({x:r.x,z:r.z})}return zh(n,e)}function Ji(i){return!i||i.length<3?!1:Ei(i)>=Xg}function cc(i,t,e){const n=[],s=[];for(let l=0;l<i.length;l++){const c=t.get(i[l]);if(!c||c.nodeIds.length<2)continue;const h=c.nodeIds;if(h.length>=4&&h[0]===h[h.length-1]){const u=Pn(h,e,!0);Ji(u)&&n.push(u)}else s.push(h.slice())}if(s.length===0)return n;const r=new Uint8Array(s.length),o=new Map,a=(l,c,h)=>{let u=o.get(l);u||(u=[],o.set(l,u)),u.push({chainIdx:c,isStart:h})};for(let l=0;l<s.length;l++){const c=s[l];a(c[0],l,!0),a(c[c.length-1],l,!1)}for(let l=0;l<s.length;l++){if(r[l])continue;r[l]=1;const c=s[l].slice();let h=!0;for(;h&&c[0]!==c[c.length-1];){h=!1;const u=c[c.length-1],d=o.get(u);if(d)for(let f=0;f<d.length;f++){const{chainIdx:g,isStart:x}=d[f];if(r[g])continue;r[g]=1;const m=s[g];if(x)for(let p=1;p<m.length;p++)c.push(m[p]);else for(let p=m.length-2;p>=0;p--)c.push(m[p]);h=!0;break}if(!h){const f=c[0],g=o.get(f);if(g)for(let x=0;x<g.length;x++){const{chainIdx:m,isStart:p}=g[x];if(r[m])continue;r[m]=1;const S=s[m],v=p?S.slice(1).reverse():S.slice(0,S.length-1);c.unshift(...v),h=!0;break}}}if(c.length>=4&&c[0]===c[c.length-1]){const u=Pn(c,e,!0);Ji(u)&&n.push(u)}}return n}function jg(i,t,e){const n=[],s=[];for(let l=0;l<i.members.length;l++){const c=i.members[l];c.type==="way"&&(c.role==="inner"?s.push(c.ref):(c.role==="outer"||c.role==="")&&n.push(c.ref))}const r=cc(n,t,e);if(r.length===0)return{polygons:[],outerRefs:n,innerRefs:s};const o=s.length>0?cc(s,t,e):[],a=r.map(l=>({outer:l,holes:[],area:Ei(l)}));for(let l=0;l<o.length;l++){const c=o[l],h=c[0],u=xi(c);let d=-1,f=1/0;for(let g=0;g<a.length;g++){const x=a[g];x.area<=Ei(c)||(Hn(h.x,h.z,x.outer)||Hn(u.x,u.z,x.outer))&&x.area<f&&(f=x.area,d=g)}d>=0&&a[d].holes.push(c)}return{polygons:a.map(l=>({outer:l.outer,holes:l.holes})),outerRefs:n,innerRefs:s}}function Sa(i){return i?!!(i.building==="mosque"||i.amenity==="place_of_worship"&&(i.religion==="muslim"||!i.religion)||i.name&&/\bcami/i.test(i.name)):!1}function hc(i){if(!i)return null;if(i.highway==="pedestrian"&&i.area==="yes"||i.place==="square")return"plaza";const t=i.amenity;if(t){if(t==="parking")return"parking";if(t==="marketplace")return"plaza";if(t==="school"||t==="university"||t==="college"||t==="kindergarten")return"school";if(t==="hospital")return"hospital";if(t==="fuel")return"parking";if(t==="place_of_worship"||t==="community_centre"||t==="townhall"||t==="courthouse"||t==="police"||t==="theatre")return"plaza"}const e=i.leisure;if(e){if(e==="swimming_pool")return null;if(e==="park")return"park";if(e==="garden")return"garden";if(e==="playground")return"playground";if(e==="pitch")return"pitch";if(e==="track")return"track";if(e==="marina")return"marina";if(e==="sports_centre"||e==="sports_hall"||e==="fitness_centre")return"sports_centre";if(e==="dog_park"||e==="common"||e==="nature_reserve")return"park"}const n=i.landuse;if(n)return n==="reservoir"||n==="basin"?null:n==="forest"?"forest":n==="grass"||n==="village_green"||n==="recreation_ground"?"grass":n==="meadow"||n==="allotments"?"meadow":n==="orchard"||n==="vineyard"?"orchard":n==="farmland"||n==="farmyard"?"farmland":n==="cemetery"?"cemetery":n==="residential"?"residential":n==="commercial"?"commercial":n==="industrial"?"industrial":n==="retail"?"retail":n==="construction"?"construction":n==="brownfield"||n==="quarry"?"brownfield":n==="garages"?"garages":n;const s=i.natural;return s&&!Nh.has(s)?s==="wood"?"wood":s==="scrub"?"scrub":s==="heath"?"heath":s==="grassland"?"grass":s==="sand"||s==="beach"?"sand":s==="bare_rock"?"bare_rock":s==="wetland"?"meadow":s:null}function uc(i){return!i||i.building&&i.building!=="no"||i.place==="sea"||i.place==="ocean"||i.natural==="bay"||i.natural==="peninsula"||i.natural==="coastline"?!1:!!(i.highway==="pedestrian"&&i.area==="yes"||i.place==="square"||i.landuse&&i.landuse!=="reservoir"&&i.landuse!=="basin"||i.leisure&&i.leisure!=="swimming_pool"||i.natural&&!Nh.has(i.natural)||i.amenity&&Yg.has(i.amenity))}function fc(i){return i?!!(i.natural==="water"||i.water||i.landuse==="reservoir"||i.landuse==="basin"||i.leisure==="swimming_pool"&&i.location!=="roof"):!1}function Es(i){return i?Sa(i)?"mosque":i.amenity==="school"||i.amenity==="university"||i.amenity==="college"||i.amenity==="kindergarten"?"school":i.leisure==="park"||i.leisure==="garden"||i.leisure==="playground"?"park":i.leisure==="sports_centre"||i.leisure==="sports_hall"?"sports":i.amenity==="hospital"||i.amenity==="clinic"||i.amenity==="pharmacy"?"health":i.amenity?i.amenity:i.shop?"shop":i.tourism?"tourism":i.historic?"historic":null:null}function $g(i,t,e){let n=0,s=0;for(let r=0;r<t.length-1;r++){const o=t[r],a=t[r+1],l=a.x-o.x,c=a.z-o.z,h=Math.hypot(l,c);if(h<.1)continue;let u=s;for(;u<=h;){const d=u/h;e.push({id:`row_${i}_${n++}`,x:o.x+l*d,z:o.z+c*d,tags:{natural:"tree_row"},fromRow:!0}),u+=qg}s=u-h}n===0&&t.length>0&&e.push({id:`row_${i}_0`,x:t[0].x,z:t[0].z,tags:{natural:"tree_row"},fromRow:!0})}function Kg(i,t){const n=new DOMParser().parseFromString(i,"text/xml"),s=n.getElementsByTagName("parsererror")[0];if(s)throw new Error(`OSM XML parse error: ${s.textContent||"invalid XML"}`);let r=null;const o=n.getElementsByTagName("bounds")[0];if(o){const z=parseFloat(o.getAttribute("minlat")),F=parseFloat(o.getAttribute("minlon")),U=parseFloat(o.getAttribute("maxlat")),K=parseFloat(o.getAttribute("maxlon"));if(Number.isFinite(z)&&Number.isFinite(F)&&Number.isFinite(U)&&Number.isFinite(K)){const k=t.latLonToLocal(z,F),$=t.latLonToLocal(U,K);r={minLat:z,minLon:F,maxLat:U,maxLon:K,minX:Math.min(k.x,$.x),maxX:Math.max(k.x,$.x),minZ:Math.min(k.z,$.z),maxZ:Math.max(k.z,$.z)}}}const a=new Map,l=[],c=[],h=[],u=[],d=new Set,f=n.getElementsByTagName("node");for(let z=0;z<f.length;z++){const F=f[z],U=F.getAttribute("id"),K=parseFloat(F.getAttribute("lat")),k=parseFloat(F.getAttribute("lon"));if(!U||!Number.isFinite(K)||!Number.isFinite(k))continue;const{x:$,z:tt}=t.latLonToLocal(K,k),rt=Eo(F);if(a.set(U,{id:U,lat:K,lon:k,x:$,z:tt,tags:rt}),!!rt&&(rt.natural==="tree"&&l.push({id:U,x:$,z:tt,tags:rt,fromRow:!1}),rt.highway==="street_lamp"&&c.push({id:U,x:$,z:tt,tags:rt}),rt.amenity==="bench"&&h.push({id:U,x:$,z:tt,tags:rt}),rt.name)){const xt=Es(rt);if(xt){const ot=`node/${U}`;d.add(ot),u.push({id:ot,x:$,z:tt,name:rt.name,category:xt,type:rt.amenity||rt.shop||rt.leisure||rt.tourism||rt.historic||xt,tags:rt})}}}const g=new Map,x=n.getElementsByTagName("way");for(let z=0;z<x.length;z++){const F=x[z],U=F.getAttribute("id");if(!U)continue;const K=F.getElementsByTagName("nd"),k=new Array(K.length);for(let rt=0;rt<K.length;rt++)k[rt]=K[rt].getAttribute("ref");const $=Eo(F),tt=k.length>=4&&k[0]===k[k.length-1];g.set(U,{id:U,nodeIds:k,tags:$,isClosed:tt})}const m=[],p=n.getElementsByTagName("relation");for(let z=0;z<p.length;z++){const F=p[z],U=F.getAttribute("id");if(!U)continue;const K=Eo(F),k=F.getElementsByTagName("member"),$=new Array(k.length);for(let tt=0;tt<k.length;tt++){const rt=k[tt];$[tt]={type:rt.getAttribute("type")||"",ref:rt.getAttribute("ref")||"",role:rt.getAttribute("role")||""}}m.push({id:U,members:$,tags:K})}const S=[],v=[],y=[],L=[],_=new Set,C=new Set,D=new Set;let E=0;for(let z=0;z<m.length;z++){const F=m[z],U=F.tags;if(!U||U.type!=="multipolygon"||U.place==="sea"||U.place==="ocean"||U.natural==="bay"||U.natural==="peninsula"||U.natural==="coastline")continue;const K=U.building&&U.building!=="no"||!!U["building:part"],k=fc(U),$=uc(U);if(!K&&!k&&!$)continue;const{polygons:tt,outerRefs:rt}=jg(F,g,a);if(tt.length!==0){if(E++,K){const xt=Sa(U);for(let ot=0;ot<rt.length;ot++)_.add(rt[ot]);for(let ot=0;ot<tt.length;ot++){const Z=tt[ot];S.push({id:tt.length>1?`rel_${F.id}_${ot}`:`rel_${F.id}`,outer:Z.outer,holes:Z.holes,tags:U,isMosque:xt,isRelation:!0})}if(U.name){const ot=Es(U),Z=`rel/${F.id}`;if(ot&&!d.has(Z)){const Y=xi(tt[0].outer);d.add(Z),u.push({id:Z,x:Y.x,z:Y.z,name:U.name,category:ot,type:U.building||U.amenity||ot,tags:U})}}}else if(k){const xt=U.leisure==="swimming_pool";for(let ot=0;ot<rt.length;ot++)D.add(rt[ot]);for(let ot=0;ot<tt.length;ot++){const Z=tt[ot];L.push({id:tt.length>1?`rel_${F.id}_${ot}`:`rel_${F.id}`,outer:Z.outer,holes:Z.holes,isLine:!1,isPool:xt,kind:xt?"swimming_pool":U.water||U.landuse||"water",name:U.name||"",tags:U})}}else if($){const xt=hc(U);if(xt){for(let ot=0;ot<rt.length;ot++)C.add(rt[ot]);for(let ot=0;ot<tt.length;ot++){const Z=tt[ot];y.push({id:tt.length>1?`rel_${F.id}_${ot}`:`rel_${F.id}`,outer:Z.outer,holes:Z.holes,kind:xt,name:U.name||"",tags:U,isRelation:!0})}if(U.name){const ot=Es(U),Z=`rel/${F.id}`;if(ot&&!d.has(Z)){const Y=xi(tt[0].outer);d.add(Z),u.push({id:Z,x:Y.x,z:Y.z,name:U.name,category:ot,type:xt,tags:U})}}}}}}let w=0;for(const z of g.values()){const F=z.tags;if(!F)continue;if(F.natural==="tree_row"){const k=Pn(z.nodeIds,a,!1);k.length>=2&&(w++,$g(z.id,k,l))}const U=F.building&&F.building!=="no",K=!!F["building:part"];if((U||K)&&z.isClosed&&!_.has(z.id)){const k=Pn(z.nodeIds,a,!0);if(Ji(k)){const $=Sa(F);if(S.push({id:`way_${z.id}`,outer:k,holes:[],tags:F,isMosque:$,isRelation:!1}),F.name){const tt=Es(F),rt=`way/${z.id}`;if(tt&&!d.has(rt)){const xt=xi(k);d.add(rt),u.push({id:rt,x:xt.x,z:xt.z,name:F.name,category:tt,type:F.building||F.amenity||tt,tags:F})}}}}if(F.highway&&Object.prototype.hasOwnProperty.call(Br,F.highway))if(F.area==="yes"&&z.isClosed){if(!C.has(z.id)){const k=Pn(z.nodeIds,a,!0);Ji(k)&&y.push({id:`way_${z.id}`,outer:k,holes:[],kind:"plaza",name:F.name||"",tags:F,isRelation:!1})}}else{const k=Br[F.highway],$=Pn(z.nodeIds,a,!1);if($.length>=2){const tt=lc(F.width,2,24),rt=Zg(F.lanes);let xt=k.width;tt!==null?xt=tt:rt!==null&&(xt=Math.min(24,Math.max(2,rt*3.4)));const ot=rt!==null?rt:k.lanes,Z=F.oneway==="-1",Y=F.oneway==="yes"||F.oneway==="1"||F.oneway==="true"||Z;Z&&$.reverse(),v.push({id:`way_${z.id}`,points:$,type:F.highway,name:F.name||"",width:xt,layer:k.layer,lanes:ot,drivable:k.drivable,curb:k.curb,sidewalk:k.sidewalk,oneway:Y,surface:F.surface||"",priority:k.priority,color:k.color,tags:F})}}if(fc(F)&&z.isClosed&&!D.has(z.id)){const k=Pn(z.nodeIds,a,!0);if(Ji(k)){const $=F.leisure==="swimming_pool";L.push({id:`way_${z.id}`,outer:k,holes:[],isLine:!1,isPool:$,kind:$?"swimming_pool":F.water||F.landuse||"water",name:F.name||"",tags:F})}}if(F.waterway&&Object.prototype.hasOwnProperty.call(ac,F.waterway)){const k=Pn(z.nodeIds,a,!1);if(k.length>=2){const $=lc(F.width,1,40);L.push({id:`way_${z.id}`,points:k,width:$!==null?$:ac[F.waterway],isLine:!0,isPool:!1,kind:F.waterway,name:F.name||"",tags:F})}}if(uc(F)&&z.isClosed&&!C.has(z.id)){if(F.highway==="pedestrian"&&F.area==="yes")continue;const k=hc(F);if(!k)continue;const $=Pn(z.nodeIds,a,!0);if(Ji($)&&(y.push({id:`way_${z.id}`,outer:$,holes:[],kind:k,name:F.name||"",tags:F,isRelation:!1}),F.name)){const tt=Es(F),rt=`way/${z.id}`;if(tt&&!d.has(rt)){const xt=xi($);d.add(rt),u.push({id:rt,x:xt.x,z:xt.z,name:F.name,category:tt,type:k,tags:F})}}}}let I=0;for(let z=0;z<S.length;z++)S[z].isMosque&&I++;let j=0;for(let z=0;z<v.length;z++)v[z].drivable&&j++;const B={nodes:a.size,ways:g.size,relations:m.length,multipolygons:E,buildings:S.length,mosques:I,roads:v.length,drivableRoads:j,areas:y.length,waters:L.length,trees:l.length,treeRows:w,lamps:c.length,benches:h.length,amenities:u.length};return{bounds:r,buildings:S,roads:v,areas:y,waters:L,trees:l,lamps:c,benches:h,amenities:u,boundaryRings:[],stats:B}}async function Jg(i,t){const e=await fetch(i);if(!e.ok)throw new Error(`Failed to fetch boundary (${e.status}): ${i}`);const n=await e.json(),s=[];if(Array.isArray(n.outerRings))for(let a=0;a<n.outerRings.length;a++){const l=n.outerRings[a];if(!Array.isArray(l))continue;const c=[];for(let u=0;u<l.length;u++){const d=l[u];let f,g;if(Array.isArray(d))f=Number(d[0]),g=Number(d[1]);else if(d&&typeof d=="object")f=Number(d.lat),g=Number(d.lon);else continue;!Number.isFinite(f)||!Number.isFinite(g)||c.push(t.latLonToLocal(f,g))}const h=zh(c,!0);h.length>=3&&s.push(h)}let r={x:0,z:0,lat:t.originLat,lon:t.originLon};if(n.center&&Number.isFinite(Number(n.center.lat))&&Number.isFinite(Number(n.center.lon))){const a=Number(n.center.lat),l=Number(n.center.lon),c=t.latLonToLocal(a,l);r={x:c.x,z:c.z,lat:a,lon:l}}let o=null;if(n.bbox){const a=Number(n.bbox.south),l=Number(n.bbox.north),c=Number(n.bbox.west),h=Number(n.bbox.east);if([a,l,c,h].every(Number.isFinite)){const u=t.latLonToLocal(a,c),d=t.latLonToLocal(l,h);o={south:a,north:l,west:c,east:h,minX:Math.min(u.x,d.x),maxX:Math.max(u.x,d.x),minZ:Math.min(u.z,d.z),maxZ:Math.max(u.z,d.z)}}}return{outerRings:s,center:r,name:n.name||"",bbox:o}}function vi(i){const t=i.replace("#",""),e=parseInt(t,16);return{r:e>>16&255,g:e>>8&255,b:e&255}}function Ct(i,t,e,n=1){const s=Math.max(0,Math.min(255,Math.round(i))),r=Math.max(0,Math.min(255,Math.round(t))),o=Math.max(0,Math.min(255,Math.round(e)));return n>=1?`rgb(${s},${r},${o})`:`rgba(${s},${r},${o},${n})`}function en(i){return Math.max(0,Math.min(255,Math.round(i)))}function he(i,t){const e=document.createElement("canvas");e.width=i,e.height=t;const n=e.getContext("2d");return{canvas:e,ctx:n}}function ue(i,{srgb:t=!0,anisotropy:e=8}={}){const n=new Ri(i);return n.wrapS=yi,n.wrapT=yi,n.anisotropy=e,n.colorSpace=t?Se:Ln,n.needsUpdate=!0,n}function qs(i,t,e,n,s,r=10,o=!0){i.fillStyle=Ct(n.r,n.g,n.b),i.fillRect(0,0,t,e);const a=48;for(let h=0;h<a;h++){const u=s()*t,d=s()*e,f=28+s()*88,g=(s()-.5)*r*1.4,x=i.createRadialGradient(u,d,2,u,d,f);x.addColorStop(0,Ct(n.r+g,n.g+g,n.b+g,.24)),x.addColorStop(1,Ct(n.r+g,n.g+g,n.b+g,0)),i.fillStyle=x,i.fillRect(u-f,d-f,f*2,f*2)}const l=i.getImageData(0,0,t,e),c=l.data;for(let h=0;h<c.length;h+=4){const u=(s()-.5)*r*1.25;c[h]=en(c[h]+u),c[h+1]=en(c[h+1]+u*.96),c[h+2]=en(c[h+2]+u*.9)}if(i.putImageData(l,0,0),o)for(let h=0;h<36;h++){const u=s()*t,d=s()*e*.5,f=60+s()*e*.6,g=2+s()*7,x=s()>.25?-18:10,m=i.createLinearGradient(0,d,0,d+f);m.addColorStop(0,Ct(n.r+x,n.g+x,n.b+x,.1)),m.addColorStop(1,Ct(n.r+x,n.g+x,n.b+x,0)),i.fillStyle=m,i.fillRect(u,d,g,f)}}function Qg(i,t){const s=i.bays||3,r=12,o=12.8,a=512/4,l=512/s,c=We(ze(`facade_${i.name}`)),h=vi(i.baseColor),u=vi(i.trimColor),d=vi(i.frameColor),f=he(512,512),g=he(512,512),x=he(512,512);qs(f.ctx,512,512,h,c,11,!0),g.ctx.fillStyle=Ct(218,218,218),g.ctx.fillRect(0,0,512,512);for(let C=0;C<1600;C++){const D=c()*512,E=c()*512,w=204+c()*34;g.ctx.fillStyle=Ct(w,w,w,.55),g.ctx.fillRect(D,E,2+c()*5,2+c()*5)}x.ctx.fillStyle="#000000",x.ctx.fillRect(0,0,512,512);const m=9;f.ctx.fillStyle=Ct(h.r-10,h.g-10,h.b-10,.35),f.ctx.fillRect(0,0,m,512),f.ctx.fillRect(512-m,0,m,512),f.ctx.fillStyle=Ct(h.r+14,h.g+12,h.b+10,.32),f.ctx.fillRect(m,0,2,512),f.ctx.fillRect(512-m-2,0,2,512);const p=[[255,206,134],[255,224,174],[255,190,110],[252,234,198]];for(let C=0;C<4;C++){const D=C*a,E=(c()-.5)*6;f.ctx.fillStyle=Ct(h.r+E,h.g+E,h.b+E,.16),f.ctx.fillRect(0,D,512,a);const w=8;f.ctx.fillStyle=Ct(u.r+10,u.g+8,u.b+6),f.ctx.fillRect(0,D,512,w-2),f.ctx.fillStyle=Ct(u.r-36,u.g-36,u.b-34,.72),f.ctx.fillRect(0,D+w-2,512,3),f.ctx.fillStyle="rgba(28, 18, 14, 0.14)",f.ctx.fillRect(0,D+w+1,512,6),g.ctx.fillStyle=Ct(194,194,194),g.ctx.fillRect(0,D,512,w),i.spandrel&&(f.ctx.fillStyle=Ct(u.r-8,u.g-10,u.b-10,.48),f.ctx.fillRect(0,D+a-22,512,18));for(let I=0;I<s;I++){const j=I*l,B=s===4?l*.52:l*.5,z=a*.58,F=j+(l-B)*.5,U=D+a*.21,K=f.ctx.createLinearGradient(0,U+z+6,0,U+z+34);K.addColorStop(0,"rgba(35, 25, 20, 0.2)"),K.addColorStop(1,"rgba(35, 25, 20, 0)"),f.ctx.fillStyle=K,f.ctx.fillRect(F-2,U+z+6,B+4,28),i.windowSurround&&(f.ctx.fillStyle=Ct(u.r+12,u.g+10,u.b+8,.85),f.ctx.fillRect(F-6,U-6,B+12,z+10)),f.ctx.fillStyle=Ct(36,32,34,.82),f.ctx.fillRect(F-2,U-2,B+4,z+4),f.ctx.fillStyle="rgba(10, 8, 12, 0.45)",f.ctx.fillRect(F,U,B,6);const k=5;f.ctx.fillStyle=Ct(d.r,d.g,d.b),f.ctx.fillRect(F,U,B,z),g.ctx.fillStyle=Ct(135,135,135),g.ctx.fillRect(F,U,B,z);const $=F+k,tt=U+k,rt=B-k*2,xt=z-k*2,ot=c(),Z=ot<.36,Y=Z&&ot>=.22,ct=p[Math.floor(c()*p.length)],st=f.ctx.createLinearGradient($,tt,$,tt+xt);if(Z){const J=Y?.62:.92;st.addColorStop(0,Ct(ct[0]*.55*J,ct[1]*.48*J,ct[2]*.38*J)),st.addColorStop(.55,Ct(ct[0]*.85*J,ct[1]*.72*J,ct[2]*.52*J)),st.addColorStop(1,Ct(ct[0]*J,ct[1]*.86*J,ct[2]*.62*J))}else{const J=.8+c()*.35;st.addColorStop(0,Ct(34*J,44*J,68*J)),st.addColorStop(.55,Ct(66*J,64*J,82*J)),st.addColorStop(1,Ct(152*J,108*J,84*J))}f.ctx.fillStyle=st,f.ctx.fillRect($,tt,rt,xt);const At=Math.round(38+c()*18);g.ctx.fillStyle=Ct(At,At,At),g.ctx.fillRect($,tt,rt,xt);const wt=c()<.35;if(wt){const J=c()<.5?"both":"left",R=J==="both"?rt*.28:rt*.42,q=Z?.38:.22,T=Z?[252,232,198]:[206,200,194];for(let nt=0;nt<R;nt+=4){const it=(nt%8===0?1:.65)*q;f.ctx.fillStyle=Ct(T[0],T[1],T[2],it),f.ctx.fillRect($+nt,tt,3,xt),J==="both"&&f.ctx.fillRect($+rt-nt-3,tt,3,xt)}}Z||(f.ctx.save(),f.ctx.beginPath(),f.ctx.rect($,tt,rt,xt),f.ctx.clip(),f.ctx.fillStyle="rgba(255, 204, 152, 0.14)",f.ctx.beginPath(),f.ctx.moveTo($+rt*.12,tt),f.ctx.lineTo($+rt*.44,tt),f.ctx.lineTo($-rt*.1,tt+xt),f.ctx.lineTo($-rt*.35,tt+xt),f.ctx.closePath(),f.ctx.fill(),f.ctx.restore());let gt=0;const Pt=c()<.26;if(Pt&&(gt=.2+c()*.55),Z){const J=Y?.5:.85+c()*.15,R=tt+xt*gt,q=xt*(1-gt),T=x.ctx.createLinearGradient($,R,$,R+q);T.addColorStop(0,Ct(ct[0]*.72*J,ct[1]*.62*J,ct[2]*.42*J)),T.addColorStop(1,Ct(ct[0]*J,ct[1]*.86*J,ct[2]*.58*J)),x.ctx.fillStyle=T,x.ctx.fillRect($,R,rt,q),wt&&(x.ctx.fillStyle="rgba(0,0,0,0.28)",x.ctx.fillRect($,R,rt*.24,q),x.ctx.fillRect($+rt*.76,R,rt*.24,q))}if(Pt){const J=xt*gt,R=i.panjurColor?vi(i.panjurColor):{r:194,g:186,b:172};f.ctx.fillStyle=Ct(R.r,R.g,R.b),f.ctx.fillRect($,tt,rt,J);for(let q=tt+3;q<tt+J;q+=4)f.ctx.fillStyle="rgba(30, 26, 22, 0.28)",f.ctx.fillRect($,q,rt,1.5);f.ctx.fillStyle=Ct(R.r-36,R.g-34,R.b-30),f.ctx.fillRect($,tt+J-3,rt,3),g.ctx.fillStyle=Ct(178,178,178),g.ctx.fillRect($,tt,rt,J)}const mt=Math.round($+rt*.5-2);if(f.ctx.fillStyle=Ct(d.r,d.g,d.b),f.ctx.fillRect(mt,tt,4,xt),g.ctx.fillStyle=Ct(140,140,140),g.ctx.fillRect(mt,tt,4,xt),x.ctx.fillStyle="#000000",x.ctx.fillRect(mt,tt,4,xt),c()<.72){const J=Math.round(tt+xt*.34);f.ctx.fillStyle=Ct(d.r,d.g,d.b),f.ctx.fillRect($,J,rt,3),g.ctx.fillStyle=Ct(140,140,140),g.ctx.fillRect($,J,rt,3),x.ctx.fillStyle="#000000",x.ctx.fillRect($,J,rt,3)}if(f.ctx.fillStyle=Ct(u.r+18,u.g+16,u.b+14),f.ctx.fillRect(F-5,U+z+1,B+10,6),f.ctx.fillStyle="rgba(20, 14, 12, 0.32)",f.ctx.fillRect(F-5,U+z+7,B+10,3),g.ctx.fillStyle=Ct(198,198,198),g.ctx.fillRect(F-5,U+z+1,B+10,6),c()<.24){const J=U+z-18;f.ctx.fillStyle="rgba(42, 44, 50, 0.85)",f.ctx.fillRect(F+2,J,B-4,2),f.ctx.fillRect(F+2,J+12,B-4,2);for(let R=F+8;R<F+B-6;R+=9)f.ctx.fillRect(R,J,1.5,16);x.ctx.fillStyle="rgba(0,0,0,0.65)",x.ctx.fillRect(F+2,J,B-4,2)}}}const S=ue(f.canvas,{srgb:!0,anisotropy:t}),v=ue(g.canvas,{srgb:!1,anisotropy:t}),y=ue(x.canvas,{srgb:!0,anisotropy:t}),L=new Gt({name:`facade_${i.name}`,map:S,roughnessMap:v,emissive:new Ht(16764808),emissiveMap:y,emissiveIntensity:1.15,roughness:1,metalness:.04}),_=t_(i,h,u,t);return{name:i.name,baseColor:i.baseColor,material:L,groundMaterial:_.material,tileWidth:r,tileHeight:o,hasStorefront:i.hasStorefront,textures:[S,v,y,..._.textures],materials:[L,_.material]}}function t_(i,t,e,n){const o=We(ze(`ground_${i.name}`)),a=he(512,256),l=he(512,256);qs(a.ctx,512,256,t,o,12,!0),l.ctx.fillStyle=Ct(222,222,222),l.ctx.fillRect(0,0,512,256);const c=74,h=256-c,u={r:t.r*.68,g:t.g*.66,b:t.b*.64};a.ctx.fillStyle=Ct(u.r,u.g,u.b),a.ctx.fillRect(0,h,512,c),a.ctx.strokeStyle="rgba(28, 22, 18, 0.25)",a.ctx.lineWidth=1.5;for(let y=h;y<=256;y+=24)a.ctx.beginPath(),a.ctx.moveTo(0,y),a.ctx.lineTo(512,y),a.ctx.stroke();for(let y=0;y<4;y++){const L=y%2*32;for(let _=L;_<512;_+=64)a.ctx.beginPath(),a.ctx.moveTo(_,h+y*24),a.ctx.lineTo(_,h+(y+1)*24),a.ctx.stroke()}const d=a.ctx.createLinearGradient(0,220,0,256);d.addColorStop(0,"rgba(30, 22, 16, 0)"),d.addColorStop(1,"rgba(28, 20, 14, 0.34)"),a.ctx.fillStyle=d,a.ctx.fillRect(0,220,512,36),a.ctx.fillStyle=Ct(e.r+6,e.g+5,e.b+4),a.ctx.fillRect(0,0,512,12),a.ctx.fillStyle="rgba(25, 18, 14, 0.24)",a.ctx.fillRect(0,12,512,5);const f=216,g=80,x=148,m=256-x;a.ctx.fillStyle=Ct(e.r-18,e.g-18,e.b-16),a.ctx.fillRect(f-10,m-10,g+20,x+10),a.ctx.fillStyle=Ct(52,42,38),a.ctx.fillRect(f,m,g,x),a.ctx.fillStyle=Ct(92,108,128,.65),a.ctx.fillRect(f+10,m+14,g-20,74),l.ctx.fillStyle=Ct(72,72,72),l.ctx.fillRect(f+10,m+14,g-20,74);for(const y of[68,384])a.ctx.fillStyle=Ct(44,42,44),a.ctx.fillRect(y,56,62,54),a.ctx.fillStyle=Ct(54,62,78),a.ctx.fillRect(y+5,61,52,44),l.ctx.fillStyle=Ct(56,56,56),l.ctx.fillRect(y+5,61,52,44),a.ctx.fillStyle=Ct(e.r+10,e.g+8,e.b+6),a.ctx.fillRect(y-4,110,70,6);const p=ue(a.canvas,{srgb:!0,anisotropy:n}),S=ue(l.canvas,{srgb:!1,anisotropy:n});return{material:new Gt({name:`facade_ground_${i.name}`,map:p,roughnessMap:S,roughness:1,metalness:.04}),textures:[p,S]}}function e_(i,t){const o=We(ze(`storefront_${i.name}`)),a=he(512,256),l=he(512,256),c=he(512,256),h=vi(i.wallColor),u=vi(i.awningColor),d=vi(i.signColor);qs(a.ctx,512,256,h,o,9,!1),l.ctx.fillStyle=Ct(216,216,216),l.ctx.fillRect(0,0,512,256),c.ctx.fillStyle="#000000",c.ctx.fillRect(0,0,512,256),a.ctx.fillStyle=Ct(78,74,72),a.ctx.fillRect(0,234,512,22);const f=a.ctx.createLinearGradient(0,228,0,256);f.addColorStop(0,"rgba(0,0,0,0)"),f.addColorStop(1,"rgba(0,0,0,0.28)"),a.ctx.fillStyle=f,a.ctx.fillRect(0,228,512,28),[{x:18,w:226},{x:268,w:226}].forEach((v,y)=>{const L=i.closedBay===y,_=14,C=44;a.ctx.fillStyle=Ct(d.r,d.g,d.b),a.ctx.fillRect(v.x,_,v.w,C),a.ctx.strokeStyle="rgba(255,245,220,0.35)",a.ctx.lineWidth=2,a.ctx.strokeRect(v.x+2,_+2,v.w-4,C-4),l.ctx.fillStyle=Ct(120,120,120),l.ctx.fillRect(v.x,_,v.w,C),a.ctx.fillStyle=Ct(242,232,210,.72),a.ctx.fillRect(v.x+18,_+14,v.w*.42,8),a.ctx.fillStyle=Ct(242,232,210,.4),a.ctx.fillRect(v.x+18,_+27,v.w*.28,5),a.ctx.fillStyle=Ct(u.r+45,u.g+40,u.b+30,.85),a.ctx.fillRect(v.x+v.w-38,_+12,20,20),L||(c.ctx.fillStyle=Ct(d.r*.55+90,d.g*.5+70,d.b*.35+40),c.ctx.fillRect(v.x+16,_+12,v.w*.46,22));const D=88,E=234-D;if(L){a.ctx.fillStyle=Ct(132,134,138),a.ctx.fillRect(v.x,D,v.w,E);for(let B=D;B<D+E;B+=6)a.ctx.fillStyle=B%12===0?"rgba(30,30,36,0.32)":"rgba(220,224,230,0.22)",a.ctx.fillRect(v.x,B,v.w,2);a.ctx.fillStyle="#383a40",a.ctx.fillRect(v.x+v.w*.5-10,D+E-20,20,10),l.ctx.fillStyle=Ct(148,148,148),l.ctx.fillRect(v.x,D,v.w,E)}else{const B=a.ctx.createLinearGradient(v.x,D,v.x,D+E);B.addColorStop(0,Ct(196,152,98)),B.addColorStop(.55,Ct(236,192,128)),B.addColorStop(1,Ct(148,108,72)),a.ctx.fillStyle=B,a.ctx.fillRect(v.x,D,v.w,E),a.ctx.fillStyle="rgba(72, 46, 30, 0.38)",a.ctx.fillRect(v.x+12,D+E-42,v.w-24,42);for(let U=v.x+18;U<v.x+v.w-26;U+=44)a.ctx.fillStyle="rgba(84, 58, 38, 0.3)",a.ctx.fillRect(U,D+24,24,E-68);l.ctx.fillStyle=Ct(42,42,42),l.ctx.fillRect(v.x,D,v.w,E);const z=c.ctx.createLinearGradient(v.x,D,v.x,D+E);z.addColorStop(0,Ct(225,174,104)),z.addColorStop(.6,Ct(255,206,134)),z.addColorStop(1,Ct(178,130,74)),c.ctx.fillStyle=z,c.ctx.fillRect(v.x+4,D+4,v.w-8,E-8),a.ctx.strokeStyle=Ct(48,46,46),a.ctx.lineWidth=6,a.ctx.strokeRect(v.x+3,D+3,v.w-6,E-6);const F=v.x+Math.round(v.w*.68);a.ctx.fillStyle=Ct(48,46,46),a.ctx.fillRect(F,D,6,E),c.ctx.fillStyle="#000000",c.ctx.fillRect(F-1,D,8,E)}const w=58,I=34;if(i.striped)for(let z=0;z<v.w+8;z+=16){const F=Math.floor(z/16)%2===1;a.ctx.fillStyle=F?Ct(236,224,202):Ct(u.r,u.g,u.b),a.ctx.fillRect(v.x-4+z,w,Math.min(16,v.w+8-z),I)}else a.ctx.fillStyle=Ct(u.r,u.g,u.b),a.ctx.fillRect(v.x-4,w,v.w+8,I),a.ctx.fillStyle=Ct(236,224,200,.85),a.ctx.fillRect(v.x-4,w+I-7,v.w+8,3);const j=a.ctx.createLinearGradient(0,w+I,0,w+I+18);j.addColorStop(0,"rgba(18, 12, 10, 0.5)"),j.addColorStop(1,"rgba(18, 12, 10, 0)"),a.ctx.fillStyle=j,a.ctx.fillRect(v.x-2,w+I,v.w+4,18),l.ctx.fillStyle=Ct(204,204,204),l.ctx.fillRect(v.x-4,w,v.w+8,I),c.ctx.fillStyle="#000000",c.ctx.fillRect(v.x-4,w,v.w+8,I)});const x=ue(a.canvas,{srgb:!0,anisotropy:t}),m=ue(l.canvas,{srgb:!1,anisotropy:t}),p=ue(c.canvas,{srgb:!0,anisotropy:t}),S=new Gt({name:`storefront_${i.name}`,map:x,roughnessMap:m,emissive:new Ht(16764808),emissiveMap:p,emissiveIntensity:1.15,roughness:1,metalness:.06});return{name:i.name,awningColor:i.awningColor,material:S,tileWidth:12,tileHeight:3.6,textures:[x,m,p],materials:[S]}}function n_(i){const e=We(ze("turkish_kiremit_roof")),n=he(512,512),s=he(512,512);n.ctx.fillStyle="#6c301e",n.ctx.fillRect(0,0,512,512),s.ctx.fillStyle=Ct(218,218,218),s.ctx.fillRect(0,0,512,512);const r=16,o=12,a=512/r,l=512/o;for(let c=0;c<o;c++){const h=c*l;for(let u=0;u<r;u++){const d=u*a,f=e(),g=168+(f-.5)*44,x=78+(f-.5)*28,m=48+(f-.5)*20,p=n.ctx.createLinearGradient(d,h,d+a,h);p.addColorStop(0,Ct(g-28,x-18,m-14)),p.addColorStop(.32,Ct(g+18,x+10,m+6)),p.addColorStop(.68,Ct(g+6,x+2,m)),p.addColorStop(1,Ct(g-36,x-22,m-16)),n.ctx.fillStyle=p,n.ctx.fillRect(d,h,a,l),n.ctx.fillStyle="rgba(32, 12, 8, 0.42)",n.ctx.fillRect(d,h+l-5,a,5),n.ctx.fillStyle="rgba(255, 198, 150, 0.14)",n.ctx.fillRect(d+2,h+1,a-4,4);const S=en(192+(e()-.5)*40);s.ctx.fillStyle=Ct(S,S,S),s.ctx.fillRect(d,h,a,l)}}for(let c=0;c<1100;c++){const h=e()*512,u=e()*512,d=e()<.7?"rgba(56, 30, 18, 0.18)":"rgba(130, 118, 86, 0.14)";n.ctx.fillStyle=d,n.ctx.fillRect(h,u,2+e()*4,2+e()*4)}return{map:ue(n.canvas,{srgb:!0,anisotropy:i}),roughnessMap:ue(s.canvas,{srgb:!1,anisotropy:i})}}function i_(i){const e=We(ze("roof_flat_concrete")),n=he(256,256),s=he(256,256);qs(n.ctx,256,256,{r:128,g:124,b:118},e,18,!1),s.ctx.fillStyle=Ct(230,230,230),s.ctx.fillRect(0,0,256,256),n.ctx.strokeStyle="rgba(62, 58, 54, 0.42)",n.ctx.lineWidth=2;for(let r=0;r<256;r+=64)n.ctx.beginPath(),n.ctx.moveTo(r,0),n.ctx.lineTo(r,256),n.ctx.stroke();for(let r=0;r<256;r+=64)n.ctx.beginPath(),n.ctx.moveTo(0,r),n.ctx.lineTo(256,r),n.ctx.stroke();for(let r=0;r<1600;r++){const o=e()*256,a=e()*256,l=96+e()*68;n.ctx.fillStyle=Ct(l,l-2,l-5,.36),n.ctx.fillRect(o,a,2,2)}for(let r=0;r<12;r++){const o=e()*256,a=e()*256,l=12+e()*28,c=n.ctx.createRadialGradient(o,a,2,o,a,l);c.addColorStop(0,"rgba(72, 68, 64, 0.25)"),c.addColorStop(1,"rgba(72, 68, 64, 0)"),n.ctx.fillStyle=c,n.ctx.fillRect(o-l,a-l,l*2,l*2),s.ctx.fillStyle="rgba(180,180,180,0.45)",s.ctx.beginPath(),s.ctx.arc(o,a,l*.7,0,Math.PI*2),s.ctx.fill()}return{map:ue(n.canvas,{srgb:!0,anisotropy:i}),roughnessMap:ue(s.canvas,{srgb:!1,anisotropy:i})}}function s_(i){const e=We(ze("asphalt_grain")),n=he(512,512),s=he(512,512);n.ctx.fillStyle="#2f3137",n.ctx.fillRect(0,0,512,512),s.ctx.fillStyle=Ct(220,220,220),s.ctx.fillRect(0,0,512,512);const r=n.ctx.getImageData(0,0,512,512),o=s.ctx.getImageData(0,0,512,512);for(let a=0;a<r.data.length;a+=4){const l=(e()-.5)*26,c=e()<.025?28:0;r.data[a]=en(47+l+c),r.data[a+1]=en(49+l+c),r.data[a+2]=en(55+l+c);const h=en(206+(e()-.5)*38-c*1.4);o.data[a]=h,o.data[a+1]=h,o.data[a+2]=h}n.ctx.putImageData(r,0,0),s.ctx.putImageData(o,0,0);for(let a=0;a<20;a++){const l=e()*512,c=e()*512,h=24+e()*64,u=n.ctx.createRadialGradient(l,c,2,l,c,h);u.addColorStop(0,"rgba(30, 32, 36, 0.22)"),u.addColorStop(1,"rgba(30, 32, 36, 0)"),n.ctx.fillStyle=u,n.ctx.fillRect(l-h,c-h,h*2,h*2)}return{map:ue(n.canvas,{srgb:!0,anisotropy:i}),roughnessMap:ue(s.canvas,{srgb:!1,anisotropy:i})}}function r_(i){const e=We(ze("sidewalk_pavers")),n=he(256,256),s=he(256,256);n.ctx.fillStyle="#9f968a",n.ctx.fillRect(0,0,256,256),s.ctx.fillStyle=Ct(216,216,216),s.ctx.fillRect(0,0,256,256);const r=8,o=256/r;for(let a=0;a<r;a++)for(let l=0;l<r;l++){const c=(e()-.5)*20;n.ctx.fillStyle=Ct(160+c,151+c*.95,139+c*.9),n.ctx.fillRect(l*o+1,a*o+1,o-2,o-2);const h=en(206+(e()-.5)*28);s.ctx.fillStyle=Ct(h,h,h),s.ctx.fillRect(l*o+1,a*o+1,o-2,o-2)}n.ctx.strokeStyle="rgba(72, 66, 58, 0.42)",n.ctx.lineWidth=1.5;for(let a=0;a<=r;a++){const l=a*o;n.ctx.beginPath(),n.ctx.moveTo(l,0),n.ctx.lineTo(l,256),n.ctx.stroke(),n.ctx.beginPath(),n.ctx.moveTo(0,l),n.ctx.lineTo(256,l),n.ctx.stroke()}return{map:ue(n.canvas,{srgb:!0,anisotropy:i}),roughnessMap:ue(s.canvas,{srgb:!1,anisotropy:i})}}function o_(i){const e=We(ze("grass_warm_turkish")),n=he(256,256),s=he(256,256);n.ctx.fillStyle="#5f6f42",n.ctx.fillRect(0,0,256,256),s.ctx.fillStyle=Ct(232,232,232),s.ctx.fillRect(0,0,256,256);for(let r=0;r<42;r++){const o=e()*256,a=e()*256,l=16+e()*44,h=e()<.35?"rgba(132, 122, 68, 0.24)":"rgba(74, 96, 48, 0.24)",u=n.ctx.createRadialGradient(o,a,2,o,a,l);u.addColorStop(0,h),u.addColorStop(1,"rgba(95,111,66,0)"),n.ctx.fillStyle=u,n.ctx.fillRect(o-l,a-l,l*2,l*2)}for(let r=0;r<3200;r++){const o=e()*256,a=e()*256,l=(e()-.5)*34;n.ctx.fillStyle=Ct(92+l,110+l*1.1,62+l*.6,.55),n.ctx.fillRect(o,a,2,3)}return{map:ue(n.canvas,{srgb:!0,anisotropy:i}),roughnessMap:ue(s.canvas,{srgb:!1,anisotropy:i})}}function a_(i){const e=We(ze("plaza_stone_pavers")),n=he(256,256),s=he(256,256);n.ctx.fillStyle="#c4b199",n.ctx.fillRect(0,0,256,256),s.ctx.fillStyle=Ct(205,205,205),s.ctx.fillRect(0,0,256,256);const r=8,o=4,a=256/r,l=256/o;for(let c=0;c<r;c++){const h=c%2*(l*.5);for(let u=-1;u<=o;u++){const d=(e()-.5)*20;n.ctx.fillStyle=Ct(196+d,178+d*.9,154+d*.85),n.ctx.fillRect(u*l+h+1.5,c*a+1.5,l-3,a-3)}}return{map:ue(n.canvas,{srgb:!0,anisotropy:i}),roughnessMap:ue(s.canvas,{srgb:!1,anisotropy:i})}}function l_(i){const e=We(ze("parking_tarmac")),n=he(256,256),s=he(256,256);n.ctx.fillStyle="#3c3e45",n.ctx.fillRect(0,0,256,256),s.ctx.fillStyle=Ct(220,220,220),s.ctx.fillRect(0,0,256,256);const r=n.ctx.getImageData(0,0,256,256);for(let o=0;o<r.data.length;o+=4){const a=(e()-.5)*18;r.data[o]=en(60+a),r.data[o+1]=en(62+a),r.data[o+2]=en(69+a)}n.ctx.putImageData(r,0,0),n.ctx.strokeStyle="rgba(220, 214, 198, 0.22)",n.ctx.lineWidth=3;for(let o=0;o<=256;o+=64)n.ctx.beginPath(),n.ctx.moveTo(o,0),n.ctx.lineTo(o,256),n.ctx.stroke();n.ctx.strokeStyle="rgba(28, 30, 34, 0.35)",n.ctx.lineWidth=1.5;for(let o=0;o<=256;o+=64)n.ctx.beginPath(),n.ctx.moveTo(0,o),n.ctx.lineTo(256,o),n.ctx.stroke();return{map:ue(n.canvas,{srgb:!0,anisotropy:i}),roughnessMap:ue(s.canvas,{srgb:!1,anisotropy:i})}}function c_(i){const e=We(ze("mosque_limestone_ashlar")),n=he(512,512),s=he(512,512);qs(n.ctx,512,512,{r:226,g:214,b:192},e,10,!1),s.ctx.fillStyle=Ct(208,208,208),s.ctx.fillRect(0,0,512,512);const r=12,o=6,a=512/r,l=512/o;for(let c=0;c<r;c++){const h=c%2*(l*.5);for(let u=-1;u<=o;u++){const d=(e()-.5)*18,f=c%4===0,g=f?210:228,x=f?193:215,m=f?168:192;n.ctx.fillStyle=Ct(g+d,x+d*.96,m+d*.9,.92),n.ctx.fillRect(u*l+h+1.5,c*a+1.5,l-3,a-3)}n.ctx.strokeStyle="rgba(130, 114, 92, 0.32)",n.ctx.lineWidth=1.5,n.ctx.beginPath(),n.ctx.moveTo(0,c*a),n.ctx.lineTo(512,c*a),n.ctx.stroke()}return{map:ue(n.canvas,{srgb:!0,anisotropy:i}),roughnessMap:ue(s.canvas,{srgb:!1,anisotropy:i})}}function h_(i){const e=We(ze("mosque_lead_kursun")),n=he(256,256),s=he(256,256);n.ctx.fillStyle="#6c7985",n.ctx.fillRect(0,0,256,256),s.ctx.fillStyle=Ct(118,118,118),s.ctx.fillRect(0,0,256,256);for(let a=0;a<36;a++){const l=e()*256,c=e()*256,h=16+e()*44,u=(e()-.5)*26,d=n.ctx.createRadialGradient(l,c,2,l,c,h);d.addColorStop(0,Ct(108+u,121+u,134+u,.25)),d.addColorStop(1,Ct(108+u,121+u,134+u,0)),n.ctx.fillStyle=d,n.ctx.fillRect(l-h,c-h,h*2,h*2)}const r=16,o=256/r;for(let a=0;a<r;a++){const l=a*o;n.ctx.fillStyle="rgba(42, 48, 56, 0.45)",n.ctx.fillRect(l,0,2,256),n.ctx.fillStyle="rgba(182, 196, 210, 0.28)",n.ctx.fillRect(l+2,0,1.5,256),s.ctx.fillStyle=Ct(96,96,96),s.ctx.fillRect(l+1,0,3,256)}return{map:ue(n.canvas,{srgb:!0,anisotropy:i}),roughnessMap:ue(s.canvas,{srgb:!1,anisotropy:i})}}function u_(i=8){const t=Math.max(1,Math.min(8,i||8)),e=[],n=[],s=S=>(e.push(S.map,S.roughnessMap),S),o=[{name:"warm-cream-plaster",baseColor:"#e6dac6",trimColor:"#d7c8b0",frameColor:"#eae6de",panjurColor:"#c9bea9",bays:3,windowSurround:!0,spandrel:!1,hasStorefront:!0},{name:"beige-stucco",baseColor:"#d7c5ab",trimColor:"#c7b396",frameColor:"#5c4d42",panjurColor:"#b9a68b",bays:4,windowSurround:!1,spandrel:!0,hasStorefront:!0},{name:"terracotta-salmon",baseColor:"#c98970",trimColor:"#e3cbbd",frameColor:"#f0e7dc",panjurColor:"#d5b9a6",bays:3,windowSurround:!0,spandrel:!1,hasStorefront:!0},{name:"light-warm-gray",baseColor:"#cbc8c2",trimColor:"#b4b0aa",frameColor:"#3f434a",panjurColor:"#a6a4a0",bays:4,windowSurround:!1,spandrel:!0,hasStorefront:!0},{name:"soft-ochre",baseColor:"#d9b880",trimColor:"#e8d7b8",frameColor:"#66503c",panjurColor:"#ccb287",bays:3,windowSurround:!0,spandrel:!1,hasStorefront:!0},{name:"pale-sandstone",baseColor:"#dfd1b7",trimColor:"#cbba9c",frameColor:"#e6e0d6",panjurColor:"#c2b49d",bays:3,windowSurround:!1,spandrel:!0,hasStorefront:!0},{name:"muted-brick-warm",baseColor:"#b97c65",trimColor:"#d8c5b6",frameColor:"#ede6de",panjurColor:"#bf9b86",bays:4,windowSurround:!0,spandrel:!1,hasStorefront:!0},{name:"dusty-ivory-rose",baseColor:"#dec9c2",trimColor:"#e9dfd9",frameColor:"#5c5250",panjurColor:"#c9b4ad",bays:3,windowSurround:!0,spandrel:!0,hasStorefront:!0}].map(S=>{const v=Qg(S,t);return e.push(...v.textures),n.push(...v.materials),{name:v.name,baseColor:v.baseColor,material:v.material,groundMaterial:v.groundMaterial,tileWidth:v.tileWidth,tileHeight:v.tileHeight,hasStorefront:v.hasStorefront}}),l=[{name:"burgundy-tente",wallColor:"#ddd1be",awningColor:"#7c2832",signColor:"#4c1b22",striped:!1,closedBay:-1},{name:"forest-green-tente",wallColor:"#d5cbb9",awningColor:"#24513a",signColor:"#1b3829",striped:!1,closedBay:1},{name:"navy-tente",wallColor:"#d8d4cc",awningColor:"#233857",signColor:"#18263b",striped:!0,closedBay:-1},{name:"ochre-striped-tente",wallColor:"#e2d4be",awningColor:"#b8732a",signColor:"#5a3920",striped:!0,closedBay:0}].map(S=>{const v=e_(S,t);return e.push(...v.textures),n.push(...v.materials),{name:v.name,awningColor:v.awningColor,material:v.material,tileWidth:v.tileWidth,tileHeight:v.tileHeight}}),c=s(n_(t)),h=s(i_(t)),u=s(s_(t)),d=s(r_(t)),f=s(o_(t)),g=s(a_(t)),x=s(l_(t)),m=s(c_(t)),p=s(h_(t));return{facadeStyles:o,storefrontStyles:l,roofTile:c,roofFlat:h,asphalt:u,sidewalk:d,grass:f,plaza:g,parking:x,mosqueStone:m,mosqueLead:p,dispose(){for(const S of e)S.dispose();for(const S of n)S.dispose()}}}function qa(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Ae;let c=0;for(let h=0;h<i.length;++h){const u=i[h];let d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0;const u=[];for(let d=0;d<i.length;++d){const f=i[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(const h in r){const u=dc(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][d]);const g=dc(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function dc(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){const h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new Ve(o,e,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<e;g++){const x=h.getComponent(d,g);a.setComponent(d+u,g,x)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}const ba=40,f_=4.5,pc=3,d_=3.5,p_={trunk:2.8,primary:2.8,primary_link:2,secondary:2.4,secondary_link:2,tertiary:2,tertiary_link:1.6,residential:1.6,unclassified:1.6,living_street:1.3},mc={residential:{color:7037786,yOffset:0,roughness:.96},farmland:{color:7105353,yOffset:.004,roughness:.96},industrial:{color:6315357,yOffset:.006,roughness:.94},commercial:{color:7366753,yOffset:.008,roughness:.92},retail:{color:7694944,yOffset:.008,roughness:.92},cemetery:{color:5529931,yOffset:.01,roughness:.95},brownfield:{color:7167568,yOffset:.012,roughness:.97},construction:{color:8416342,yOffset:.012,roughness:.97},garages:{color:6644318,yOffset:.012,roughness:.93},sand:{color:10192487,yOffset:.014,roughness:.96},bare_rock:{color:7564390,yOffset:.014,roughness:.95}},gc={forest:{color:3887667,y:.028,tex:"grass",uvScale:24,roughness:.96},wood:{color:4282422,y:.029,tex:"grass",uvScale:24,roughness:.96},scrub:{color:5203005,y:.032,tex:"grass",uvScale:20,roughness:.96},heath:{color:6056004,y:.032,tex:"grass",uvScale:20,roughness:.96},meadow:{color:5795137,y:.033,tex:"grass",uvScale:22,roughness:.95},orchard:{color:5137466,y:.033,tex:"grass",uvScale:20,roughness:.95},park:{color:5140544,y:.038,tex:"grass",uvScale:16,roughness:.94},garden:{color:5272386,y:.039,tex:"grass",uvScale:14,roughness:.94},grass:{color:5534274,y:.037,tex:"grass",uvScale:16,roughness:.95},school:{color:9142900,y:.042,tex:"plaza",uvScale:10,roughness:.9},hospital:{color:9406331,y:.042,tex:"plaza",uvScale:10,roughness:.9},civic:{color:9537659,y:.042,tex:"plaza",uvScale:10,roughness:.9},sports_centre:{color:8223346,y:.043,tex:"plaza",uvScale:10,roughness:.9},playground:{color:9726543,y:.046,tex:null,uvScale:8,roughness:.92},pitch:{color:3960635,y:.048,tex:"grass",uvScale:12,roughness:.9},track:{color:9195329,y:.048,tex:null,uvScale:8,roughness:.92},marina:{color:7761510,y:.048,tex:"plaza",uvScale:10,roughness:.9},parking:{color:5263962,y:.05,tex:"parking",uvScale:8,roughness:.88},plaza:{color:10260608,y:.052,tex:"plaza",uvScale:8,roughness:.88}},_c=new Set(["motorway","motorway_link","trunk","trunk_link","primary","primary_link","secondary","secondary_link","tertiary","tertiary_link","residential","unclassified","living_street","service"]),m_=new Set(["motorway","motorway_link","trunk","trunk_link","primary"]),xc=new Set(["primary","primary_link","secondary","secondary_link","tertiary","tertiary_link","residential","unclassified","living_street"]),g_=new Set(["motorway","motorway_link","trunk","trunk_link"]);function Ts(i){if(!i)return null;const t=i.isTexture?i:i.map||null;return t?(t.wrapS=yi,t.wrapT=yi,t):null}class Cn{constructor(){this.positions=[],this.normals=[],this.uvs=[]}get hasData(){return this.positions.length>0}pushVertex(t,e,n,s,r,o,a,l){this.positions.push(t,e,n),this.normals.push(s,r,o),this.uvs.push(a,l)}addQuadUp(t,e,n,s,r,o,a,l,c,h,u,d,f){const g=n-t,x=s-e,m=r-t,p=o-e;x*m-g*p>=0?(this.pushVertex(t,c,e,0,1,0,h,u),this.pushVertex(n,c,s,0,1,0,d,u),this.pushVertex(r,c,o,0,1,0,d,f),this.pushVertex(t,c,e,0,1,0,h,u),this.pushVertex(r,c,o,0,1,0,d,f),this.pushVertex(a,c,l,0,1,0,h,f)):(this.pushVertex(t,c,e,0,1,0,h,u),this.pushVertex(r,c,o,0,1,0,d,f),this.pushVertex(n,c,s,0,1,0,d,u),this.pushVertex(t,c,e,0,1,0,h,u),this.pushVertex(a,c,l,0,1,0,h,f),this.pushVertex(r,c,o,0,1,0,d,f))}addQuadUpWorldUV(t,e,n,s,r,o,a,l,c,h){const u=1/h,d=n-t,f=s-e,g=r-t,x=o-e;f*g-d*x>=0?(this.pushVertex(t,c,e,0,1,0,t*u,-e*u),this.pushVertex(n,c,s,0,1,0,n*u,-s*u),this.pushVertex(r,c,o,0,1,0,r*u,-o*u),this.pushVertex(t,c,e,0,1,0,t*u,-e*u),this.pushVertex(r,c,o,0,1,0,r*u,-o*u),this.pushVertex(a,c,l,0,1,0,a*u,-l*u)):(this.pushVertex(t,c,e,0,1,0,t*u,-e*u),this.pushVertex(r,c,o,0,1,0,r*u,-o*u),this.pushVertex(n,c,s,0,1,0,n*u,-s*u),this.pushVertex(t,c,e,0,1,0,t*u,-e*u),this.pushVertex(a,c,l,0,1,0,a*u,-l*u),this.pushVertex(r,c,o,0,1,0,r*u,-o*u))}addDiscUp(t,e,n,s,r,o){const a=1/o,l=Math.PI*2/r;for(let c=0;c<r;c++){const h=c*l,u=(c+1)*l,d=t+Math.cos(h)*n,f=e-Math.sin(h)*n,g=t+Math.cos(u)*n,x=e-Math.sin(u)*n;this.pushVertex(t,s,e,0,1,0,t*a,-e*a),this.pushVertex(d,s,f,0,1,0,d*a,-f*a),this.pushVertex(g,s,x,0,1,0,g*a,-x*a)}}addVerticalQuad(t,e,n,s,r,o,a,l,c){let h=t,u=e,d=n,f=s;const g=d-h,x=f-u,m=Math.hypot(g,x);if(m<1e-4)return;-x*a+g*l<0&&(h=n,u=s,d=t,f=e);const S=Math.hypot(a,l)||1,v=a/S,y=l/S,L=m/c,_=Math.abs(o-r)/c;this.pushVertex(h,r,u,v,0,y,0,0),this.pushVertex(d,r,f,v,0,y,L,0),this.pushVertex(d,o,f,v,0,y,L,_),this.pushVertex(h,r,u,v,0,y,0,0),this.pushVertex(d,o,f,v,0,y,L,_),this.pushVertex(h,o,u,v,0,y,0,_)}toBufferGeometry(){const t=new Ae;return t.setAttribute("position",new Jt(this.positions,3)),t.setAttribute("normal",new Jt(this.normals,3)),t.setAttribute("uv",new Jt(this.uvs,2)),t}}function To(i,t,e,n=12){if(!i||i.length<3)return null;const s=Ma(i)<0?i:i.slice().reverse(),r=new Qn;r.moveTo(s[0].x,-s[0].z);for(let d=1;d<s.length;d++)r.lineTo(s[d].x,-s[d].z);if(r.closePath(),Array.isArray(t))for(let d=0;d<t.length;d++){const f=t[d];if(!f||f.length<3)continue;const g=Ma(f)>0?f:f.slice().reverse(),x=new ga;x.moveTo(g[0].x,-g[0].z);for(let m=1;m<g.length;m++)x.lineTo(g[m].x,-g[m].z);x.closePath(),r.holes.push(x)}let o;try{o=new Vr(r,1)}catch{return null}o.rotateX(-Math.PI/2),o.translate(0,e,0);const a=o.index?o.toNonIndexed():o;o.index&&o.dispose();const l=a.getAttribute("position");if(!l||l.count<3)return a.dispose(),null;const c=new Float32Array(l.count*3),h=new Float32Array(l.count*2),u=1/n;for(let d=0;d<l.count;d++)c[d*3]=0,c[d*3+1]=1,c[d*3+2]=0,h[d*2]=l.getX(d)*u,h[d*2+1]=-l.getZ(d)*u;a.setAttribute("normal",new Ve(c,3)),a.setAttribute("uv",new Ve(h,2));for(const d of Object.keys(a.attributes))d!=="position"&&d!=="normal"&&d!=="uv"&&a.deleteAttribute(d);return a}function Sr(i){if(!i||i.length===0)return null;if(i.length===1)return i[0];const t=qa(i,!1);for(let e=0;e<i.length;e++)i[e].dispose();return t}function Lr(i,t,e){const n=e.b.x-e.a.x,s=e.b.z-e.a.z,r=i-e.a.x,o=t-e.a.z,a=e.len*e.len;let l=0;a>1e-8&&(l=(r*n+o*s)/a,l<0?l=0:l>1&&(l=1));const c=e.a.x+l*n,h=e.a.z+l*s,u=i-c,d=t-h;return{distSq:u*u+d*d,cx:c,cz:h,t:l}}class vc{constructor(t,e=ba){this.cellSize=e,this.invCell=1/e,this.cells=new Map,this.segments=t;for(let n=0;n<t.length;n++){const s=t[n],r=s.width*.5+2,o=Math.floor((Math.min(s.a.x,s.b.x)-r)*this.invCell),a=Math.floor((Math.max(s.a.x,s.b.x)+r)*this.invCell),l=Math.floor((Math.min(s.a.z,s.b.z)-r)*this.invCell),c=Math.floor((Math.max(s.a.z,s.b.z)+r)*this.invCell);for(let h=o;h<=a;h++)for(let u=l;u<=c;u++){const d=`${h},${u}`;let f=this.cells.get(d);f||(f=[],this.cells.set(d,f)),f.push(n)}}}queryPoint(t,e){const n=Math.floor(t*this.invCell),s=Math.floor(e*this.invCell);return this.cells.get(`${n},${s}`)||null}queryRadius(t,e,n){const s=Math.floor((t-n)*this.invCell),r=Math.floor((t+n)*this.invCell),o=Math.floor((e-n)*this.invCell),a=Math.floor((e+n)*this.invCell),l=new Set,c=[];for(let h=s;h<=r;h++)for(let u=o;u<=a;u++){const d=this.cells.get(`${h},${u}`);if(d)for(let f=0;f<d.length;f++){const g=d[f];l.has(g)||(l.add(g),c.push(g))}}return c}isInsideOtherDrivableRoad(t,e,n,s,r=.35){const o=this.queryRadius(t,e,16);for(let a=0;a<o.length;a++){const l=this.segments[o[a]];if(!l.drivable||l.roadId===n&&Math.abs(l.segIndex-s)<=1)continue;const{distSq:c}=Lr(t,e,l),h=l.width*.5+r;if(c<h*h)return!0}return!1}}function yc(i,t=7500){let e=1/0,n=-1/0,s=1/0,r=-1/0;for(let o=0;o<i.length;o++){const a=i[o];a.x<e&&(e=a.x),a.x>n&&(n=a.x),a.z<s&&(s=a.z),a.z>r&&(r=a.z)}return n-e>t||r-s>t}function __({osmData:i,boundaryRings:t,textures:e={},scene:n}={}){const s=new un;s.name="MapLayers";const r=Ts(e.grass||null),o=Ts(e.plaza||null),a=Ts(e.asphalt||null),l=Ts(e.sidewalk||null),c=Ts(e.parking||null),h=i?.areas||[],u=i?.waters||[],d=i?.roads||[],f=t||i?.boundaryRings||[],g=new vn(9e3,9e3,1,1);g.rotateX(-Math.PI/2);const x=new Gt({color:5721154,roughness:.97,metalness:0}),m=new qt(g,x);m.position.y=Wt.ground,m.receiveShadow=!0,m.name="GroundPlane",s.add(m);const p=new Ga(1650,4450,64,1);p.rotateX(-Math.PI/2);const S=new Gt({color:4931382,roughness:.98,metalness:0,transparent:!0,opacity:.65,depthWrite:!1}),v=new qt(p,S);v.position.y=Wt.ground+.004,v.receiveShadow=!0,v.name="HorizonRing",s.add(v);const y=[],L=new Map,_=new Map;for(let X=0;X<h.length;X++){const A=h[X];if(!A.outer||A.outer.length<3||yc(A.outer))continue;y.push({id:A.id,outer:A.outer,holes:A.holes||[],kind:A.kind,name:A.name||""});const b=Ei(A.outer);if(Object.prototype.hasOwnProperty.call(gc,A.kind)){let M=_.get(A.kind);M||(M=[],_.set(A.kind,M)),M.push({area:A,polyArea:b})}else{const M=Object.prototype.hasOwnProperty.call(mc,A.kind)?A.kind:"residential";let N=L.get(M);N||(N=[],L.set(M,N)),N.push({area:A,polyArea:b})}}for(const[X,A]of L.entries()){const b=mc[X];A.sort((O,at)=>at.polyArea-O.polyArea);const M=[];for(let O=0;O<A.length;O++){const at=Math.min(.002,O/Math.max(1,A.length)*.002),ft=To(A[O].area.outer,A[O].area.holes,Wt.landuseBase+b.yOffset+at,18);ft&&M.push(ft)}const N=Sr(M);if(!N)continue;const G=new Gt({color:b.color,roughness:b.roughness,metalness:0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),V=new qt(N,G);V.receiveShadow=!0,V.name=`LanduseBase_${X}`,s.add(V)}for(const[X,A]of _.entries()){const b=gc[X];A.sort((at,ft)=>ft.polyArea-at.polyArea);const M=[];for(let at=0;at<A.length;at++){const ft=Math.min(.0018,at/Math.max(1,A.length)*.0018),ht=To(A[at].area.outer,A[at].area.holes,b.y+ft,b.uvScale);ht&&M.push(ht)}const N=Sr(M);if(!N)continue;let G=null;b.tex==="grass"?G=r:b.tex==="plaza"?G=o:b.tex==="asphalt"?G=a:b.tex==="parking"&&(G=c||a);const V=new Gt({color:b.color,map:G||null,roughness:b.roughness,metalness:0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),O=new qt(N,V);O.receiveShadow=!0,O.name=`LanduseAccent_${X}`,s.add(O)}const C=[],D=[],E=new Cn;for(let X=0;X<u.length;X++){const A=u[X];if(A.isLine){const b=A.points;if(!b||b.length<2)continue;const M=(A.width||3)*.5,N=Wt.water+.001;for(let V=0;V<b.length-1;V++){const O=b[V],at=b[V+1],ft=at.x-O.x,ht=at.z-O.z,yt=Math.hypot(ft,ht);if(yt<.05)continue;const lt=ft/yt,Et=-(ht/yt)*M,Mt=lt*M;E.addQuadUpWorldUV(O.x-Et,O.z-Mt,O.x+Et,O.z+Mt,at.x+Et,at.z+Mt,at.x-Et,at.z-Mt,N,8),E.addDiscUp(O.x,O.z,M,N,8,8)}const G=b[b.length-1];E.addDiscUp(G.x,G.z,M,N,8,8)}else if(A.outer&&A.outer.length>=3&&!yc(A.outer)){const b=A.isPool?Wt.water+.008:Wt.water,M=To(A.outer,A.holes||[],b,10);M&&(A.isPool?D.push(M):C.push(M))}}E.hasData&&C.push(E.toBufferGeometry());const w=[],I=Sr(C);if(I){const X=new Gt({color:3100006,roughness:.14,metalness:.38,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),A=new qt(I,X);A.receiveShadow=!0,A.name="WaterSurfaces",s.add(A),w.push(A)}const j=Sr(D);if(j){const X=new Gt({color:2787496,roughness:.1,metalness:.25,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),A=new qt(j,X);A.receiveShadow=!0,A.name="SwimmingPools",s.add(A),w.push(A)}const B=[],z=[],F=[],U=new Map,K=d.slice().sort((X,A)=>X.priority-A.priority),k=X=>{const A=_c.has(X.type),b=X.type==="pedestrian"||X.type==="footway"||X.type==="steps",M=A?"asphalt":b?"stone":"plain",N=`${M}:${X.color}`;let G=U.get(N);return G||(G={matKind:M,color:X.color,acc:new Cn},U.set(N,G)),G.acc},$=new Map,tt=(X,A,b,M)=>{if(!xc.has(b.type))return;const N=Math.round(X/3),G=Math.round(A/3),V=`${N},${G}`;let O=$.get(V);O||(O={x:0,z:0,count:0,legs:[],roadIds:new Set},$.set(V,O)),O.x+=X,O.z+=A,O.count++,O.roadIds.add(b.roadId),O.legs.push({dirX:M?b.dirX:-b.dirX,dirZ:M?b.dirZ:-b.dirZ,seg:b})};for(let X=0;X<K.length;X++){const A=K[X],b=A.points;if(!b||b.length<2)continue;const M=ze(A.id)%64*12e-5,N=A.layer+A.priority*.001+M,G=A.width*.5,V=A.width>=6.5?12:A.width>=4?10:8,O=_c.has(A.type)?4.5:3.5,at=k(A);A.drivable&&F.push({id:A.id,name:A.name,type:A.type,width:A.width,lanes:A.lanes,oneway:A.oneway,layer:N,points:b});let ft=0,ht=0;for(let yt=0;yt<b.length-1;yt++){const lt=b[yt],bt=b[yt+1],Et=bt.x-lt.x,Mt=bt.z-lt.z,vt=Math.hypot(Et,Mt);if(vt<.05)continue;const It=Et/vt,Bt=Mt/vt,kt=-Bt*G,W=It*G,Tt=-G/O,dt=G/O,_t=ft/O,Dt=(ft+vt)/O;at.addQuadUp(lt.x-kt,lt.z-W,lt.x+kt,lt.z+W,bt.x+kt,bt.z+W,bt.x-kt,bt.z-W,N,Tt,_t,dt,Dt),at.addDiscUp(lt.x,lt.z,G,N,V,O);const Lt={a:{x:lt.x,z:lt.z},b:{x:bt.x,z:bt.z},dirX:It,dirZ:Bt,len:vt,width:A.width,layer:N,name:A.name,type:A.type,drivable:A.drivable,curb:A.curb,sidewalk:A.sidewalk,priority:A.priority,lanes:A.lanes,oneway:A.oneway,roadId:A.id,segIndex:ht};B.push(Lt),A.drivable&&(z.push(Lt),tt(lt.x,lt.z,Lt,!0),tt(bt.x,bt.z,Lt,!1)),ft+=vt,ht++}if(ht>0){const yt=b[b.length-1];at.addDiscUp(yt.x,yt.z,G,N,V,O)}}for(const[X,A]of U.entries()){if(!A.acc.hasData)continue;const b=A.acc.toBufferGeometry();let M=null,N=.9;A.matKind==="asphalt"?(M=a,N=.85):A.matKind==="stone"&&(M=o,N=.92);const G=new Gt({color:new Ht(A.color),map:M||null,roughness:N,metalness:.04,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),V=new qt(b,G);V.receiveShadow=!0,V.name=`Roads_${X}`,s.add(V)}const rt=new vc(z,ba),xt=new vc(B,ba),ot=new Cn,Z=new Cn,Y=[],ct=Wt.sidewalk,st=Wt.curbBottom,At=ct-st;for(let X=0;X<z.length;X++){const A=z[X];if(!A.sidewalk)continue;const b=p_[A.type]||1.6,M=A.width*.5,N=-A.dirZ,G=A.dirX,V=Math.max(1,Math.ceil(A.len/f_)),O=A.len/V;for(let at=-1;at<=1;at+=2){const ft=M*at,ht=(M+b)*at,yt=-N*at,lt=-G*at,bt=N*at,Et=G*at;for(let Mt=0;Mt<V;Mt++){const vt=Mt*O,It=(Mt+1)*O,Bt=(vt+It)*.5,kt=[vt+O*.15,Bt,It-O*.15];let W=!1;for(let Qt=0;Qt<kt.length;Qt++){const Re=kt[Qt],$e=A.a.x+A.dirX*Re,gs=A.a.z+A.dirZ*Re,Ys=$e+N*(ft+.15*at),Sn=gs+G*(ft+.15*at);if(rt.isInsideOtherDrivableRoad(Ys,Sn,A.roadId,A.segIndex,.35)){W=!0;break}const _s=$e+N*((M+b*.55)*at),Zs=gs+G*((M+b*.55)*at);if(rt.isInsideOtherDrivableRoad(_s,Zs,A.roadId,A.segIndex,.3)){W=!0;break}}if(W)continue;const Tt=A.a.x+A.dirX*vt+N*ft,dt=A.a.z+A.dirZ*vt+G*ft,_t=A.a.x+A.dirX*It+N*ft,Dt=A.a.z+A.dirZ*It+G*ft,Lt=A.a.x+A.dirX*vt+N*ht,Ft=A.a.z+A.dirZ*vt+G*ht,te=A.a.x+A.dirX*It+N*ht,pe=A.a.z+A.dirZ*It+G*ht;at>0?ot.addQuadUpWorldUV(Tt,dt,Lt,Ft,te,pe,_t,Dt,ct,3):ot.addQuadUpWorldUV(Lt,Ft,Tt,dt,_t,Dt,te,pe,ct,3),Z.addVerticalQuad(Tt,dt,_t,Dt,st,ct,yt,lt,2),Z.addVerticalQuad(Lt,Ft,te,pe,st,ct,bt,Et,2),Y.push({a:{x:Tt,z:dt},b:{x:_t,z:Dt},nx:yt,nz:lt,y:ct,height:At,roadType:A.type})}}}if(ot.hasData){const X=new Gt({color:10787726,map:l||o||null,roughness:.9,metalness:0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),A=new qt(ot.toBufferGeometry(),X);A.receiveShadow=!0,A.name="Sidewalks",s.add(A)}if(Z.hasData){const X=new Gt({color:8748145,roughness:.92,metalness:.02}),A=new qt(Z.toBufferGeometry(),X);A.receiveShadow=!0,A.name="Curbs",s.add(A)}const wt=new Cn,gt=new Cn,Pt=(X,A,b,M,N,G)=>{const V=M*.5,O=-A.dirZ,at=A.dirX,ft=G?pc+d_:4.5,ht=G?pc:4.5;for(let yt=.6;yt+.8<A.len;yt+=ft){const lt=Math.min(yt+ht,A.len-.6);if(lt-yt<.7)continue;const bt=(yt+lt)*.5,Et=A.a.x+A.dirX*bt+O*b,Mt=A.a.z+A.dirZ*bt+at*b;if(rt.isInsideOtherDrivableRoad(Et,Mt,A.roadId,A.segIndex,.9))continue;const vt=A.a.x+A.dirX*yt+O*b,It=A.a.z+A.dirZ*yt+at*b,Bt=A.a.x+A.dirX*lt+O*b,kt=A.a.z+A.dirZ*lt+at*b;X.addQuadUp(vt-O*V,It-at*V,vt+O*V,It+at*V,Bt+O*V,kt+at*V,Bt-O*V,kt-at*V,N,0,0,1,1)}};for(let X=0;X<z.length;X++){const A=z[X],b=A.layer+Wt.roadMarkingOffset,M=A.width*.5;if(A.lanes>=2&&A.width>=6.8)if((A.type==="trunk"||A.type==="primary")&&A.lanes>=3&&!A.oneway){Pt(gt,A,-.14,.12,b,!1),Pt(gt,A,.14,.12,b,!1);const N=A.width/A.lanes;for(let G=1;G<A.lanes;G++){const V=-M+G*N;Math.abs(V)<.8||Pt(wt,A,V,.12,b,!0)}}else if(A.oneway&&A.lanes>=2){const N=A.width/A.lanes;for(let G=1;G<A.lanes;G++){const V=-M+G*N;Pt(wt,A,V,.13,b,!0)}}else Pt(wt,A,0,.15,b,!0);if(m_.has(A.type)&&A.width>=6.4){const N=M-.36;Pt(wt,A,-N,.14,b,!1),Pt(wt,A,N,.14,b,!1)}}const mt=[],J=[],R=new Cn;for(const X of $.values()){if(X.roadIds.size<2)continue;const A=X.x/X.count,b=X.z/X.count;let M=!1;for(let V=0;V<J.length;V++){const O=J[V];if(Math.hypot(A-O.x,b-O.z)<14){M=!0;break}}if(M)continue;J.push({x:A,z:b});const N=[];let G=3.5;for(let V=0;V<X.legs.length;V++){const O=X.legs[V];G=Math.max(G,O.seg.width*.5);const at=Math.atan2(O.dirZ,O.dirX);let ft=!1;for(let ht=0;ht<N.length;ht++){let yt=Math.abs(at-N[ht].angle);if(yt>Math.PI&&(yt=Math.PI*2-yt),yt<.6){ft=!0;break}}ft||N.push({angle:at,...O})}if(!(N.length<2))for(let V=0;V<N.length&&V<4;V++){const O=N[V],at=O.seg;if(at.width<6.4||!xc.has(at.type))continue;const ft=Math.min(9,G+2),ht=2.6;if(at.len<ft+ht+1.5)continue;const yt=A+O.dirX*ft,lt=b+O.dirZ*ft,bt=at.layer+Wt.crosswalkOffset,Et=at.width*.5,Mt=-O.dirZ,vt=O.dirX,It=Et-.65,Bt=.42,kt=.42,W=Bt+kt,Tt=Math.floor((It*2+kt)/W);if(Tt<3)continue;const _t=-(Tt*Bt+(Tt-1)*kt)*.5;for(let Dt=0;Dt<Tt;Dt++){const Lt=_t+Dt*W,Ft=Lt+Bt,te=yt-O.dirX*(ht*.5),pe=lt-O.dirZ*(ht*.5),Qt=yt+O.dirX*(ht*.5),Re=lt+O.dirZ*(ht*.5);R.addQuadUp(te+Mt*Lt,pe+vt*Lt,te+Mt*Ft,pe+vt*Ft,Qt+Mt*Ft,Re+vt*Ft,Qt+Mt*Lt,Re+vt*Lt,bt,0,0,1,1)}mt.push({x:yt,z:lt,dirX:O.dirX,dirZ:O.dirZ,width:at.width,roadName:at.name})}}if(wt.hasData){const X=new Gt({color:15590351,roughness:.8,metalness:0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),A=new qt(wt.toBufferGeometry(),X);A.receiveShadow=!0,A.name="LaneMarkingsWhite",s.add(A)}if(gt.hasData){const X=new Gt({color:15119698,roughness:.78,metalness:0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),A=new qt(gt.toBufferGeometry(),X);A.receiveShadow=!0,A.name="LaneMarkingsYellow",s.add(A)}if(R.hasData){const X=new Gt({color:15787730,roughness:.82,metalness:0,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),A=new qt(R.toBufferGeometry(),X);A.receiveShadow=!0,A.name="Crosswalks",s.add(A)}if(Array.isArray(f)&&f.length>0){const X=new Cn,A=new Cn,b=.9,M=2.6,N=Wt.boundaryLine,G=Wt.boundaryLine-.008;for(let V=0;V<f.length;V++){const O=f[V];if(!(!O||O.length<3))for(let at=0;at<O.length;at++){const ft=O[at],ht=O[(at+1)%O.length],yt=ht.x-ft.x,lt=ht.z-ft.z,bt=Math.hypot(yt,lt);if(bt<.1)continue;const Et=yt/bt,vt=-(lt/bt),It=Et;X.addQuadUp(ft.x-vt*b,ft.z-It*b,ft.x+vt*b,ft.z+It*b,ht.x+vt*b,ht.z+It*b,ht.x-vt*b,ht.z-It*b,N,0,0,1,1),X.addDiscUp(ft.x,ft.z,b,N,6,2),A.addQuadUp(ft.x-vt*M,ft.z-It*M,ft.x+vt*M,ft.z+It*M,ht.x+vt*M,ht.z+It*M,ht.x-vt*M,ht.z-It*M,G,0,0,1,1),A.addDiscUp(ft.x,ft.z,M,G,6,4)}}if(A.hasData){const V=new Si({color:16755021,transparent:!0,opacity:.18,depthWrite:!1}),O=new qt(A.toBufferGeometry(),V);O.name="BoundaryHalo",s.add(O)}if(X.hasData){const V=new Si({color:16763764,transparent:!0,opacity:.72,depthWrite:!1}),O=new qt(X.toBufferGeometry(),V);O.name="BoundaryLine",s.add(O)}}function q(X,A,b=120){let M=null,N=b*b;const G=[40,80,b];for(let V=0;V<G.length;V++){const O=Math.min(G[V],b),at=xt.queryRadius(X,A,O);for(let ft=0;ft<at.length;ft++){const ht=B[at[ft]],yt=Lr(X,A,ht);if(yt.distSq<N){N=yt.distSq;const lt=Math.sqrt(yt.distSq);M={segment:ht,dist:lt,distFromEdge:Math.max(0,lt-ht.width*.5),closestPoint:{x:yt.cx,z:yt.cz},t:yt.t,roadY:ht.layer}}}if(M&&M.dist<=O)break}return M}function T(X,A){const b=q(X,A,80);if(!b)return"";if(b.segment.name)return b.segment.name;const M=rt.queryRadius(X,A,35);let N="",G=1225;for(let V=0;V<M.length;V++){const O=z[M[V]];if(!O.name)continue;const{distSq:at}=Lr(X,A,O);at<G&&(G=at,N=O.name)}return N}function nt(X,A){const b=xt.queryRadius(X,A,18);let M=-1/0;for(let N=0;N<b.length;N++){const G=B[b[N]],V=G.width*.5+.05,{distSq:O}=Lr(X,A,G);O<=V*V&&G.layer>M&&(M=G.layer)}return M>-1/0?M:Wt.ground}function it(){let X=null,A=-1/0;for(let b=0;b<z.length;b++){const M=z[b];if(g_.has(M.type)||M.len<12)continue;const N=(M.a.x+M.b.x)*.5,G=(M.a.z+M.b.z)*.5,V=Math.hypot(N,G);if(V>550)continue;let O=0;M.name&&(O+=25),/bağdat/i.test(M.name)&&(O+=60),M.width>=7&&(O+=25),M.type==="secondary"?O+=30:M.type==="tertiary"?O+=24:M.type==="primary"?O+=18:M.type==="residential"&&(O+=12),O+=Math.min(25,M.len*.6),O-=V*.14,O>A&&(A=O,X=M)}if(!X&&z.length>0){let b=1/0;for(let M=0;M<z.length;M++){const N=z[M],G=Math.hypot((N.a.x+N.b.x)*.5,(N.a.z+N.b.z)*.5);G<b&&(b=G,X=N)}}return X?{x:(X.a.x+X.b.x)*.5,z:(X.a.z+X.b.z)*.5,heading:Math.atan2(X.dirX,-X.dirZ),roadName:X.name||"",roadWidth:X.width,roadY:X.layer}:{x:0,z:0,heading:0,roadName:"",roadWidth:8,roadY:Wt.roadLocal}}return n&&n.add(s),{group:s,roadSegments:B,drivableRoads:F,crosswalkPositions:mt,curbEdges:Y,areaPolygons:y,waterMeshes:w,getNearestRoad:q,getNearestRoadName:T,getRoadHeightAt:nt,findSpawnPoint:it}}const Mc=2.8,Sc=90,bc=3.6,wc=3.2;function Ec(i){if(i==null)return null;const e=String(i).trim().replace(",",".").match(/^-?\d+(\.\d+)?/);if(!e)return null;const n=parseFloat(e[0]);return Number.isFinite(n)&&n>0?n:null}function Tc(i){if(!Array.isArray(i)||i.length<3)return[];const t=[];for(let e=0;e<i.length;e++){const n=i[e];if(!n||!Number.isFinite(n.x)||!Number.isFinite(n.z))continue;const s=t[t.length-1];s&&Math.hypot(n.x-s.x,n.z-s.z)<.08||t.push({x:n.x,z:n.z})}for(;t.length>=2;){const e=t[0],n=t[t.length-1];if(Math.hypot(e.x-n.x,e.z-n.z)<.08)t.pop();else break}return t.length>=3?t:[]}function Ac(i,t){const e=Ma(i);return Math.abs(e)<.5?[]:!t&&e>0?[...i].reverse():t&&e<0?[...i].reverse():i}function x_(i){let t=1/0,e=-1/0,n=1/0,s=-1/0;for(let r=0;r<i.length;r++){const o=i[r];o.x<t&&(t=o.x),o.x>e&&(e=o.x),o.z<n&&(n=o.z),o.z>s&&(s=o.z)}return{minX:t,maxX:e,minZ:n,maxZ:s,width:e-t,depth:s-n}}function v_(i,t,e,n,s,r){const o=s-e,a=r-n,l=o*o+a*a;if(l<1e-8)return(i-e)**2+(t-n)**2;const c=Math.max(0,Math.min(1,((i-e)*o+(t-n)*a)/l)),h=e+c*o,u=n+c*a;return(i-h)**2+(t-u)**2}function Dr(i,t,e,n,s=0){if(!Hn(i,t,e))return!1;for(let r=0;r<n.length;r++)if(Hn(i,t,n[r]))return!1;if(s>0){const r=s*s,o=[e,...n];for(let a=0;a<o.length;a++){const l=o[a];for(let c=0;c<l.length;c++){const h=l[c],u=l[(c+1)%l.length];if(v_(i,t,h.x,h.z,u.x,u.z)<r)return!1}}}return!0}function y_(i){let t=1/0,e=null;const n=i.length;for(let s=0;s<n;s++){const r=i[s],o=i[(s+1)%n],a=o.x-r.x,l=o.z-r.z,c=Math.hypot(a,l);if(c<.4)continue;const h=a/c,u=l/c,d=-u,f=h;let g=1/0,x=-1/0,m=1/0,p=-1/0;for(let L=0;L<n;L++){const _=i[L],C=_.x*h+_.z*u,D=_.x*d+_.z*f;C<g&&(g=C),C>x&&(x=C),D<m&&(m=D),D>p&&(p=D)}const S=x-g,v=p-m,y=S*v;y<t&&(t=y,e={ux:h,uz:u,vx:d,vz:f,minU:g,maxU:x,minV:m,maxV:p,w:S,d:v,area:y})}if(!e)return null;if(e.d>e.w){const s=e.ux,r=e.uz,o=e.minU,a=e.maxU,l=e.w;e.ux=e.vx,e.uz=e.vz,e.vx=-s,e.vz=-r,e.minU=e.minV,e.maxU=e.maxV,e.minV=-a,e.maxV=-o,e.w=e.d,e.d=l}return e}function Cc(i,t,e){for(let n=0;n<i.length;n++){const s=i[n],r=i[(n+1)%i.length],o=r.x-s.x;if((r.z-s.z)*(t-s.x)-o*(e-s.z)<=.05)return!1}return!0}function M_(i){const t=i.length;for(let e=0;e<t;e++){const n=i[e],s=i[(e+1)%t],r=i[(e+2)%t],o=s.x-n.x,a=s.z-n.z,l=r.x-s.x,c=r.z-s.z;if(a*l-o*c<-.15)return!1}return!0}function S_(i,t,e){const n=i.tags||{},s=String(n.building||"yes").toLowerCase(),r=Ec(n.height);if(r!==null)return _n.clamp(r,Mc,Sc);const o=Ec(n["building:levels"]);if(o!==null){const a=o*3.2+.8+.4;return _n.clamp(a,Mc,Sc)}if(i.isMosque||s==="mosque")return 8.5+e()*3.2;if(s==="apartments"||s==="residential")return t>180?(3+Math.floor(e()*4))*3.15+.8+e()*.6:(2+Math.floor(e()*3))*3.1+.7+e()*.6;if(s==="house"||s==="detached"||s==="semidetached_house")return 5.2+e()*4.5;if(s==="commercial"||s==="retail"||s==="office"){const a=2+Math.floor(e()*4);return Math.min(17,a*3.2+.8+e()*.6)}return s==="school"||s==="university"||s==="college"||s==="hospital"||s==="public"||s==="civic"?8+(2+Math.floor(e()*3)-2)*2.8+e()*.8:s==="industrial"||s==="warehouse"||s==="factory"?5.2+e()*4.8:s==="garage"||s==="garages"||s==="shed"||s==="roof"||s==="hut"||s==="kiosk"||s==="service"?2.8+e()*1.4:t<60?3.5+e()*3.5:t<=150?6.5+e()*6.5:e()<.16?18.2+e()*2.2:10+e()*8.5}class b_{constructor(){this.pos=[],this.norm=[],this.uv=[]}addTri(t,e,n,s,r,o,a,l,c,h,u,d,f,g,x,m,p,S){this.pos.push(t,e,n,s,r,o,a,l,c),this.norm.push(h,u,d,h,u,d,h,u,d),this.uv.push(f,g,x,m,p,S)}addAutoNormalTri(t,e,n,s,r,o,a,l,c,h,u,d,f,g,x){const m=s-t,p=r-e,S=o-n,v=a-t,y=l-e,L=c-n;let _=p*L-S*y,C=S*v-m*L,D=m*y-p*v;const E=Math.hypot(_,C,D);E<1e-8||(_/=E,C/=E,D/=E,this.addTri(t,e,n,s,r,o,a,l,c,_,C,D,h,u,d,f,g,x))}addQuadWall(t,e,n,s,r,o,a,l,c,h){const u=n-t,d=s-e,f=Math.hypot(u,d);if(f<1e-4||o<=r+1e-4)return;const g=-d/f,x=u/f;this.addTri(t,r,e,n,r,s,n,o,s,g,0,x,a,c,l,c,l,h),this.addTri(t,r,e,n,o,s,t,o,e,g,0,x,a,c,l,h,a,h)}addOrientedBox(t,e,n,s,r,o,a,l,c=.25){const h=s*.5,u=r*.5,d=o*.5,f=-l,g=a,x=(j,B,z)=>[t+a*j+f*z,e+B,n+l*j+g*z],m=x(-h,-u,-d),p=x(h,-u,-d),S=x(h,-u,d),v=x(-h,-u,d),y=x(-h,u,-d),L=x(h,u,-d),_=x(h,u,d),C=x(-h,u,d),D=s*c,E=r*c,w=o*c,I=(j,B,z,F,U,K,k,$,tt)=>{this.addTri(j[0],j[1],j[2],B[0],B[1],B[2],z[0],z[1],z[2],U,K,k,0,0,$,0,$,tt),this.addTri(j[0],j[1],j[2],z[0],z[1],z[2],F[0],F[1],F[2],U,K,k,0,0,$,tt,0,tt)};I(v,S,_,C,f,0,g,D,E),I(p,m,y,L,-f,0,-g,D,E),I(S,p,L,_,a,0,l,w,E),I(m,v,C,y,-a,0,-l,w,E),I(C,_,L,y,0,1,0,D,w),I(m,p,S,v,0,-1,0,D,w)}get isEmpty(){return this.pos.length===0}toBufferGeometry(){const t=new Ae;return t.setAttribute("position",new Jt(this.pos,3)),t.setAttribute("normal",new Jt(this.norm,3)),t.setAttribute("uv",new Jt(this.uv,2)),t}}function w_(i){const t=i.index?i.toNonIndexed():i.clone();if(t.attributes.normal||t.computeVertexNormals(),!t.attributes.uv){const e=t.attributes.position.count;t.setAttribute("uv",new Jt(new Float32Array(e*2),2))}for(const e of Object.keys(t.attributes))e!=="position"&&e!=="normal"&&e!=="uv"&&t.deleteAttribute(e);return t}class Ie{constructor(t,{castShadow:e=!0,receiveShadow:n=!0}={}){this.material=t,this.castShadow=e,this.receiveShadow=n,this.builder=new b_,this.extraGeoms=[]}addGeometry(t){this.extraGeoms.push(w_(t)),t.dispose()}buildMesh(t){const e=[];this.builder.isEmpty||e.push(this.builder.toBufferGeometry());for(let r=0;r<this.extraGeoms.length;r++)e.push(this.extraGeoms[r]);if(e.length===0)return null;let n;if(e.length===1)n=e[0];else{n=qa(e,!1);for(const r of e)r.dispose();if(!n)return null}const s=new qt(n,this.material);return s.name=t,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s}}function Rc(i,t,e,n,s){const r=i.length,o=[];for(let l=0;l<r;l++){const c=i[(l-1+r)%r],h=i[l],u=i[(l+1)%r],d=h.x-c.x,f=h.z-c.z,g=Math.hypot(d,f),x=u.x-h.x,m=u.z-h.z,p=Math.hypot(x,m);if(g<1e-4||p<1e-4){o.push({x:h.x,z:h.z});continue}const S=f/g,v=-d/g,y=m/p,L=-x/p;let _=S+y,C=v+L;const D=Math.hypot(_,C);if(D<.001)o.push({x:h.x+S*n,z:h.z+v*n});else{_/=D,C/=D;const E=Math.max(.45,_*S+C*v),w=Math.min(n*1.8,n/E);o.push({x:h.x+_*w,z:h.z+C*w})}}const a=t+e;for(let l=0;l<r;l++){const c=(l+1)%r,h=i[l],u=i[c],d=o[l],f=o[c],x=Math.hypot(u.x-h.x,u.z-h.z)*.25;s.addQuadWall(h.x,h.z,u.x,u.z,t,a,0,x,0,e*.3),s.addQuadWall(f.x,f.z,d.x,d.z,t-.02,a,0,x,0,e*.3),s.addTri(h.x,a,h.z,u.x,a,u.z,f.x,a,f.z,0,1,0,0,0,x,0,x,.1),s.addTri(h.x,a,h.z,f.x,a,f.z,d.x,a,d.z,0,1,0,0,0,x,.1,0,.1)}}function Pc(i,t,e,n,s=6){try{const r=i.map(c=>new St(c.x,-c.z)),o=t.map(c=>c.map(h=>new St(h.x,-h.z))),a=[...r];for(const c of o)for(const h of c)a.push(h);const l=kn.triangulateShape(r,o);if(!l||l.length===0)return!1;for(let c=0;c<l.length;c++){const[h,u,d]=l[c],f=a[h],g=a[u],x=a[d];let m=f.x,p=-f.y,S=g.x,v=-g.y,y=x.x,L=-x.y;if((v-p)*(y-m)-(S-m)*(L-p)<0){const _=S,C=v;S=y,v=L,y=_,L=C}n.addTri(m,e,p,S,e,v,y,e,L,0,1,0,m/s,p/s,S/s,v/s,y/s,L/s)}return!0}catch{return!1}}function E_(i,t,e,n,s,r,o=4.2){const{ux:l,uz:c,vx:h,vz:u}=i,d=i.minU-.3,f=i.maxU+.3,g=i.minV-.3,x=i.maxV+.3,m=f-d,p=x-g,S=(g+x)*.5,v=(B,z,F)=>[l*B+h*z,F,c*B+u*z],y=v(d,g,t),L=v(d,x,t),_=v(f,x,t),C=v(f,g,t),D=n?0:Math.min(p*.48,m*.36),E=v(d+D,S,t+e),w=v(f-D,S,t+e),I=B=>{const z=B[0]*l+B[2]*c,F=B[0]*h+B[2]*u;return[z/o,F/o]},j=(B,z,F)=>{const U=I(B),K=I(z),k=I(F);s.addAutoNormalTri(B[0],B[1],B[2],z[0],z[1],z[2],F[0],F[1],F[2],U[0],U[1],K[0],K[1],k[0],k[1])};if(j(L,_,w),j(L,w,E),j(C,y,E),j(C,E,w),n){const B=(z,F,U)=>{r.addAutoNormalTri(z[0],z[1],z[2],F[0],F[1],F[2],U[0],U[1],U[2],0,0,p*.12,0,p*.06,e*.12)};B(y,L,E),B(_,C,w)}else j(y,L,E),j(_,C,w);s.addTri(y[0],t,y[2],C[0],t,C[2],_[0],t,_[2],0,-1,0,0,0,1,0,1,1),s.addTri(y[0],t,y[2],_[0],t,_[2],L[0],t,L[2],0,-1,0,0,0,1,1,0,1)}function Lc(i,t,e,n,s,r,o=4.2){const a=[t,n+s,e],l=i.length;for(let c=0;c<l;c++){const h=i[c],u=i[(c+1)%l],d=Math.hypot(u.x-h.x,u.z-h.z);if(d<.05)continue;const f=(h.x+u.x)*.5,g=(h.z+u.z)*.5,x=Math.hypot(t-f,e-g,s);r.addAutoNormalTri(h.x,n,h.z,u.x,n,u.z,a[0],a[1],a[2],0,0,d/o,0,d*.5/o,x/o)}}function T_(i,t,e,n,s,r,o){const a=t.x-i.x,l=t.z-i.z,c=Math.hypot(a,l);if(c<n+1.4)return!1;const h=a/c,u=l/c,d=-u,f=h,g=(i.x+t.x)*.5+d*(s*.5),x=(i.z+t.z)*.5+f*(s*.5);r.addOrientedBox(g,e+.09,x,n,.18,s,h,u,.3);const m=.92,p=e+.18+m*.5,S=g+d*(s*.5-.05),v=x+f*(s*.5-.05);o.addOrientedBox(S,p,v,n,m,.07,h,u,.5);for(const y of[-1,1]){const L=g+h*(y*(n*.5-.04)),_=x+u*(y*(n*.5-.04));o.addOrientedBox(L,p,_,.07,m,s,h,u,.5)}return!0}function A_(i,t,e,n,s,r,o){const a=Math.cos(n),l=Math.sin(n),c=-l,h=a;o.addOrientedBox(i,t+.34,e,1.55,.08,1.25,a,l,1),o.addOrientedBox(i-c*.54,t+.2,e-h*.54,1.5,.4,.08,a,l,1),o.addOrientedBox(i+c*.54,t+.56,e+h*.54,1.5,1.12,.08,a,l,1);const u=i-c*.08,d=e-h*.08,f=new fe(1.75,.06,1.45),g=new ee,x=new ee().makeRotationY(-n),m=new ee().makeRotationX(-.52);g.multiply(new ee().makeTranslation(u,t+.68,d)),g.multiply(x),g.multiply(m),f.applyMatrix4(g),s.addGeometry(f);const p=new ce(.24,.24,1.65,8),S=new ee;S.multiply(new ee().makeTranslation(i+c*.56,t+1.22,e+h*.56)),S.multiply(x),S.multiply(new ee().makeRotationZ(Math.PI/2)),p.applyMatrix4(S),r.addGeometry(p)}function C_({outer:i,holes:t,cx:e,cz:n,hallTopY:s,area:r,obb:o,rand:a,stoneBucket:l,leadBucket:c,goldBucket:h,glowBucket:u}){const d=o?Math.min(o.w,o.d):Math.sqrt(r),f=_n.clamp(d*.34,3.2,8.2),g=_n.clamp(f*.38,1.6,3.2),x=new ce(f*1.03,f*1.08,g,12);x.translate(e,s+g*.5-.1,n),l.addGeometry(x);const m=new ce(f*1.055,f*1.055,g*.28,12,1,!0);m.translate(e,s+g*.52,n),u.addGeometry(m);const p=new Nn(f,18,10,0,Math.PI*2,0,Math.PI*.54);p.translate(e,s+g-.15,n),c.addGeometry(p);const S=s+g+f*.96,v=new xn(.11,2.2,6);v.translate(e,S+1.05,n),h.addGeometry(v);const y=new Nn(.24,8,6);y.translate(e,S+.55,n),h.addGeometry(y);const L=new wi(.26,.045,6,12,Math.PI*1.35);if(L.rotateZ(Math.PI*.82),L.translate(e,S+2.2,n),h.addGeometry(L),o&&o.w>f*2.9){const F=f*.42,U=f*.95+F*.55;for(const K of[-1,1]){const k=e+o.ux*K*U,$=n+o.uz*K*U;if(Dr(k,$,i,t,F*.4)){const tt=new Nn(F,12,8,0,Math.PI*2,0,Math.PI*.52);tt.translate(k,s+.1,$),c.addGeometry(tt)}}}const _=r>240?2:1,C=_n.clamp(s+20+f*1.3,28,42),D=o?o.ux:1,E=o?o.uz:0,w=o?o.vx:0,I=o?o.vz:1,j=o?o.w*.5:Math.sqrt(r)*.5,B=o?o.d*.5:Math.sqrt(r)*.5,z=_===2?[{x:e+D*(j+1.1)+w*(B+.6),z:n+E*(j+1.1)+I*(B+.6)},{x:e+D*(j+1.1)-w*(B+.6),z:n+E*(j+1.1)-I*(B+.6)}]:[{x:e+D*(j+1.2)+w*(B+.4),z:n+E*(j+1.2)+I*(B+.4)}];for(let F=0;F<z.length;F++){const U=z[F].x,K=z[F].z,k=Wt.buildingBase,$=Math.min(8.5,s*.85),tt=2.1,rt=C-$-tt-6.8,xt=6.2,ot=new fe(2.6,$,2.6);ot.translate(U,k+$*.5,K),l.addGeometry(ot);const Z=new ce(1.02,1.55,tt,8);Z.translate(U,k+$+tt*.5,K),l.addGeometry(Z);const Y=k+$+tt,ct=new ce(.76,.96,rt,12);ct.translate(U,Y+rt*.5,K),l.addGeometry(ct);const st=Y+rt*.84,At=new ce(1.38,.92,.9,12);At.translate(U,st,K),l.addGeometry(At);const wt=new ce(1.36,1.36,.72,12,1,!0);wt.translate(U,st+.78,K),l.addGeometry(wt);const gt=new wi(1.39,.08,6,16);gt.rotateX(Math.PI/2),gt.translate(U,st+.36,K),u.addGeometry(gt);const Pt=Y+rt,mt=new xn(.84,xt,12);mt.translate(U,Pt+xt*.5,K),c.addGeometry(mt);const J=Pt+xt,R=new xn(.08,1.7,6);R.translate(U,J+.8,K),h.addGeometry(R);const q=new Nn(.16,6,6);q.translate(U,J+.45,K),h.addGeometry(q)}}function R_({osmData:i,textures:t,scene:e}){const n=new un;n.name="buildings";const s=Array.isArray(i?.buildings)?i.buildings:[],r=new Gt({name:"roof_kiremit",map:t.roofTile.map,roughnessMap:t.roofTile.roughnessMap,roughness:1,metalness:.03}),o=new Gt({name:"roof_flat_concrete",map:t.roofFlat.map,roughnessMap:t.roofFlat.roughnessMap,roughness:1,metalness:.02}),a=new Gt({name:"building_concrete_trim",color:13682358,roughness:.86,metalness:.02}),l=new Gt({name:"building_balcony_rail",color:3883340,roughness:.35,metalness:.45}),c=new Gt({name:"rooftop_elevator_box",color:12761256,roughness:.88,metalness:.03}),h=new Gt({name:"rooftop_ac_unit",color:13947597,roughness:.65,metalness:.25}),u=new Gt({name:"rooftop_solar_panel",color:1780810,roughness:.2,metalness:.65}),d=new Gt({name:"rooftop_solar_tank",color:15592162,roughness:.36,metalness:.35}),f=new Gt({name:"rooftop_solar_frame",color:4540752,roughness:.55,metalness:.65}),g=new Gt({name:"mosque_stone",map:t.mosqueStone.map,roughnessMap:t.mosqueStone.roughnessMap,roughness:1,metalness:.02}),x=new Gt({name:"mosque_lead",map:t.mosqueLead.map,roughnessMap:t.mosqueLead.roughnessMap,roughness:.68,metalness:.42}),m=new Gt({name:"mosque_gold",color:14264398,roughness:.28,metalness:.85}),p=new Gt({name:"mosque_glow",color:16766351,emissive:new Ht(16763248),emissiveIntensity:1.45,roughness:.35,metalness:0}),S=t.facadeStyles.map(xt=>new Ie(xt.material)),v=t.facadeStyles.map(xt=>new Ie(xt.groundMaterial)),y=t.storefrontStyles.map(xt=>new Ie(xt.material)),L=new Ie(r),_=new Ie(o),C=new Ie(a),D=new Ie(l,{castShadow:!0,receiveShadow:!0}),E=new Ie(c,{castShadow:!0,receiveShadow:!0}),w=new Ie(h,{castShadow:!1,receiveShadow:!0}),I=new Ie(u,{castShadow:!1,receiveShadow:!0}),j=new Ie(d,{castShadow:!1,receiveShadow:!0}),B=new Ie(f,{castShadow:!1,receiveShadow:!0}),z=new Ie(g),F=new Ie(x),U=new Ie(m),K=new Ie(p,{castShadow:!1,receiveShadow:!1}),k=[],$=[],tt={total:s.length,extruded:0,mosques:0,pitchedRoofs:0,flatRoofs:0,balconies:0,rooftopProps:0,drawCalls:0};for(let xt=0;xt<s.length;xt++){const ot=s[xt],Z=Tc(ot.outer);if(Z.length<3)continue;const Y=Ac(Z,!1);if(Y.length<3)continue;const ct=Ei(Y);if(!Number.isFinite(ct)||ct<4)continue;const st=[];if(Array.isArray(ot.holes))for(let ht=0;ht<ot.holes.length;ht++){const yt=Tc(ot.holes[ht]);if(yt.length<3)continue;const lt=Ac(yt,!0);lt.length>=3&&Ei(lt)>=2&&st.push(lt)}const At=ot.tags||{},wt=String(At.building||"yes").toLowerCase(),gt=!!(ot.isMosque||wt==="mosque"),Pt=We(ze(`bld_${ot.id??xt}`)),mt=S_(ot,ct,Pt),J=x_(Y),R=xi(Y),q=Wt.buildingBase,T=q+mt,nt=y_(Y),it=Math.floor(Pt()*t.facadeStyles.length),X=t.facadeStyles[it],A=wt==="commercial"||wt==="retail"||wt==="office",b=wt==="apartments"||wt==="residential"||wt==="yes"&&ct>=110,M=wt==="garage"||wt==="garages"||wt==="shed"||wt==="roof"||wt==="hut"||wt==="kiosk"||wt==="warehouse"||wt==="industrial"||wt==="factory",N=!gt&&!M&&mt>=6.8&&(A||b&&Pt()<.55),G=Math.floor(Pt()*t.storefrontStyles.length),V=t.storefrontStyles[G],O=!gt&&!N&&mt>=6.8,at=[Y,...st];for(let ht=0;ht<at.length;ht++){const yt=at[ht],lt=ht>0;for(let bt=0;bt<yt.length;bt++){const Et=yt[bt],Mt=yt[(bt+1)%yt.length],vt=Math.hypot(Mt.x-Et.x,Mt.z-Et.z);if(!(vt<.05)){if(gt){z.builder.addQuadWall(Et.x,Et.z,Mt.x,Mt.z,q,T,0,vt/8,0,mt/8);continue}if(N&&!lt){const It=q+bc;y[G].builder.addQuadWall(Et.x,Et.z,Mt.x,Mt.z,q,It,0,vt/V.tileWidth,0,1),S[it].builder.addQuadWall(Et.x,Et.z,Mt.x,Mt.z,It,T,0,vt/X.tileWidth,0,(T-It)/X.tileHeight)}else if(O&&!lt){const It=q+wc;v[it].builder.addQuadWall(Et.x,Et.z,Mt.x,Mt.z,q,It,0,vt/X.tileWidth,0,1),S[it].builder.addQuadWall(Et.x,Et.z,Mt.x,Mt.z,It,T,0,vt/X.tileWidth,0,(T-It)/X.tileHeight)}else S[it].builder.addQuadWall(Et.x,Et.z,Mt.x,Mt.z,q,T,0,vt/X.tileWidth,0,mt/X.tileHeight);if(!gt&&!lt&&!M&&mt>=9&&vt>=6.2&&Pt()<.42){const It=Math.min(3.4,vt*.44),Bt=.92,kt=N?q+bc:q+wc,W=3.2;for(let Tt=kt+.15;Tt+2.4<T;Tt+=W)T_(Et,Mt,Tt,It,Bt,C.builder,D.builder)&&tt.balconies++}}}}let ft="flat";if(gt)Pc(Y,st,T,z.builder,6),Rc(Y,T,.72,.34,z.builder),C_({outer:Y,holes:st,cx:R.x,cz:R.z,hallTopY:T,area:ct,obb:nt,rand:Pt,stoneBucket:z,leadBucket:F,goldBucket:U,glowBucket:K}),tt.mosques++,tt.flatRoofs++;else{const ht=String(At["roof:shape"]||"").toLowerCase();let yt;ht==="flat"?yt=!1:ht==="gabled"||ht==="hipped"||ht==="pyramidal"?yt=!0:M&&ct>220?yt=Pt()<.3:yt=Pt()<.5;const lt=nt&&nt.area>1?ct/nt.area:0,bt=st.length===0&&nt&&lt>=.88&&Y.length<=6&&Math.min(nt.w,nt.d)>=3.2,Et=st.length===0&&ct>=16&&ct<=900&&lt>=.72&&(M_(Y)||Cc(Y,R.x,R.z));if(yt&&bt){const Mt=Math.min(nt.w,nt.d),vt=_n.clamp(Mt*.24,1.5,3.2),It=ht==="gabled"||ht!=="hipped"&&ht!=="pyramidal"&&Pt()<.35;E_(nt,T,vt,It,L.builder,C.builder),ft=It?"gabled":"hipped",tt.pitchedRoofs++}else if(yt&&Et){const Mt=Math.sqrt(ct),vt=_n.clamp(Mt*.2,1.5,3.1);Lc(Y,R.x,R.z,T,vt,L.builder),ft="pyramidal",tt.pitchedRoofs++}else{Pc(Y,st,T,_.builder,6)||Cc(Y,R.x,R.z)&&Lc(Y,R.x,R.z,T,.02,_.builder,6);const vt=mt>=6?.55:.38;if(Rc(Y,T,vt,.26,C.builder),ft="flat",tt.flatRoofs++,!M&&ct>=55){if(mt>=12&&Dr(R.x,R.z,Y,st,2.2)){const kt=2.6+Pt()*1.1,W=2.6+Pt()*1.1,Tt=2.4+Pt()*.8,dt=nt?nt.ux:1,_t=nt?nt.uz:0;E.builder.addOrientedBox(R.x,T+Tt*.5,R.z,kt,Tt,W,dt,_t,.25),tt.rooftopProps++}const It=ct>220?2:Pt()<.65?1:0;for(let kt=0;kt<It;kt++){const W=J.minX+J.width*(.25+Pt()*.5),Tt=J.minZ+J.depth*(.25+Pt()*.5);if(Dr(W,Tt,Y,st,1.8)){const dt=(Pt()-.5)*.35;A_(W,T,Tt,dt,I,j,B.builder),tt.rooftopProps++}}const Bt=ct>180?2:1;for(let kt=0;kt<Bt;kt++){const W=J.minX+J.width*(.2+Pt()*.6),Tt=J.minZ+J.depth*(.2+Pt()*.6);if(Dr(W,Tt,Y,st,1.2)){const dt=nt?nt.ux:1,_t=nt?nt.uz:0;w.builder.addOrientedBox(W,T+.38,Tt,.9+Pt()*.5,.72,.65+Pt()*.35,dt,_t,.5),tt.rooftopProps++}}}}}k.push({id:ot.id,cx:R.x,cz:R.z,minX:J.minX,maxX:J.maxX,minZ:J.minZ,maxZ:J.maxZ,outer:Y,holes:st,height:mt,isMosque:gt}),$.push({id:ot.id,name:At.name||At["name:tr"]||null,type:wt,height:mt,roofType:ft,area:ct,isMosque:gt,cx:R.x,cz:R.z}),tt.extruded++}const rt=[...S.map((xt,ot)=>({bucket:xt,name:`buildings_facade_${ot}`})),...v.map((xt,ot)=>({bucket:xt,name:`buildings_ground_${ot}`})),...y.map((xt,ot)=>({bucket:xt,name:`buildings_storefront_${ot}`})),{bucket:L,name:"buildings_roof_tile"},{bucket:_,name:"buildings_roof_flat"},{bucket:C,name:"buildings_concrete_trim"},{bucket:D,name:"buildings_balcony_rails"},{bucket:E,name:"buildings_rooftop_boxes"},{bucket:w,name:"buildings_ac_units"},{bucket:I,name:"buildings_solar_panels"},{bucket:j,name:"buildings_solar_tanks"},{bucket:B,name:"buildings_solar_frames"},{bucket:z,name:"mosques_stone"},{bucket:F,name:"mosques_lead"},{bucket:U,name:"mosques_gold"},{bucket:K,name:"mosques_glow"}];for(const xt of rt){const ot=xt.bucket.buildMesh(xt.name);ot&&(n.add(ot),tt.drawCalls++)}return e&&e.add(n),{group:n,colliders:k,stats:tt,buildingsMeta:$}}const ye={lamps:950,broadleafTrees:1750,cypressTrees:420,bushes:850,parkedCars:320,benches:240,bins:280,signs:150},As=2100,P_=[5071160,3953711,6451780,7107637,8221490,3493165,5728052],L_=[2374439,2835757,3296304,1978913,3822126],D_=[4215856,5334072,6383927,3426342,5921077,4742198],I_=[14342612,14342612,11909567,11909567,5923179,2764341,7152170,2044240,7756866,3361856,12102035,4874362,9119016];class fi{constructor(t=16){this.cellSize=t,this.inv=1/t,this.cells=new Map}_key(t,e){return`${t},${e}`}add(t,e,n=null){const s=Math.floor(t*this.inv),r=Math.floor(e*this.inv),o=this._key(s,r);let a=this.cells.get(o);a||(a=[],this.cells.set(o,a)),a.push(n?{x:t,z:e,data:n}:{x:t,z:e})}hasNearby(t,e,n){const s=Math.ceil(n*this.inv),r=Math.floor(t*this.inv),o=Math.floor(e*this.inv),a=n*n;for(let l=r-s;l<=r+s;l++)for(let c=o-s;c<=o+s;c++){const h=this.cells.get(this._key(l,c));if(h)for(let u=0;u<h.length;u++){const d=h[u],f=d.x-t,g=d.z-e;if(f*f+g*g<a)return!0}}return!1}}function Fh(i,t,e,n,s,r){const o=s-e,a=r-n,l=o*o+a*a;if(l<1e-8){const g=i-e,x=t-n;return g*g+x*x}let c=((i-e)*o+(t-n)*a)/l;c<0?c=0:c>1&&(c=1);const h=e+c*o,u=n+c*a,d=i-h,f=t-u;return d*d+f*f}function zn(i){return i?typeof i.x=="number"&&typeof i.z=="number"?{x:i.x,z:i.z}:i.pos&&typeof i.pos.x=="number"&&typeof i.pos.z=="number"?{x:i.pos.x,z:i.pos.z}:Array.isArray(i)&&i.length>=2?{x:i[0],z:i[1]}:null:null}function kr(i){if(!Array.isArray(i)||i.length<3)return null;const t=[];for(let s=0;s<i.length;s++){const r=zn(i[s]);r&&t.push(r)}if(t.length<3)return null;const e=t[0],n=t[t.length-1];return Math.hypot(e.x-n.x,e.z-n.z)<.05&&t.pop(),t.length>=3?t:null}function wa(i){let t=1/0,e=-1/0,n=1/0,s=-1/0;for(let r=0;r<i.length;r++){const o=i[r];o.x<t&&(t=o.x),o.x>e&&(e=o.x),o.z<n&&(n=o.z),o.z>s&&(s=o.z)}return{minX:t,maxX:e,minZ:n,maxZ:s}}class U_{constructor(t,e=24){if(this.cellSize=e,this.inv=1/e,this.cells=new Map,this.items=[],!!Array.isArray(t))for(let n=0;n<t.length;n++){const s=this._normalize(t[n]);if(!s)continue;const r=this.items.length;this.items.push(s);const o=Math.floor(s.minX*this.inv),a=Math.floor(s.maxX*this.inv),l=Math.floor(s.minZ*this.inv),c=Math.floor(s.maxZ*this.inv);for(let h=o;h<=a;h++)for(let u=l;u<=c;u++){const d=`${h},${u}`;let f=this.cells.get(d);f||(f=[],this.cells.set(d,f)),f.push(r)}}}_normalize(t){if(!t)return null;if(Array.isArray(t)){const l=kr(t);return l?{poly:l,...wa(l)}:null}const e=kr(t.outer||t.polygon||t.poly||t.points||t.footprint),n=t.bbox||(t.min&&t.max?{minX:t.min.x,maxX:t.max.x,minZ:t.min.z,maxZ:t.max.z}:null);let s=t.minX??n?.minX,r=t.maxX??n?.maxX,o=t.minZ??n?.minZ,a=t.maxZ??n?.maxZ;if((s===void 0||r===void 0||o===void 0||a===void 0)&&e){const l=wa(e);s=l.minX,r=l.maxX,o=l.minZ,a=l.maxZ}return s===void 0||r===void 0||o===void 0||a===void 0?null:{poly:e,minX:s,maxX:r,minZ:o,maxZ:a}}containsPoint(t,e,n=0){const s=Math.max(0,n),r=s*s,o=Math.floor((t-s)*this.inv),a=Math.floor((t+s)*this.inv),l=Math.floor((e-s)*this.inv),c=Math.floor((e+s)*this.inv);for(let h=o;h<=a;h++)for(let u=l;u<=c;u++){const d=this.cells.get(`${h},${u}`);if(d)for(let f=0;f<d.length;f++){const g=this.items[d[f]];if(!(t<g.minX-s||t>g.maxX+s||e<g.minZ-s||e>g.maxZ+s)){if(!g.poly||Hn(t,e,g.poly))return!0;if(s>0){const x=g.poly;for(let m=0,p=x.length-1;m<x.length;p=m++)if(Fh(t,e,x[p].x,x[p].z,x[m].x,x[m].z)<r)return!0}}}}return!1}}function N_(i,t){const e=[],n=(s,r,o,a,l={})=>{const c=o-s,h=a-r,u=Math.hypot(c,h);if(u<.8)return;const d=l.type||l.highway||l.tags?.highway||"residential",f=Br[d]||Br.residential,g=l.width??(l.halfWidth?l.halfWidth*2:f.width),x=l.halfWidth??g*.5,m=l.drivable??f.drivable,p=l.sidewalk??f.sidewalk,S=l.layer??f.layer,v=l.priority??f.priority,y=c/u,L=h/u,_=-L,C=y;e.push({x1:s,z1:r,x2:o,z2:a,dx:c,dz:h,len:u,tx:y,tz:L,nx:_,nz:C,type:d,width:g,halfWidth:x,drivable:m,sidewalk:p,layer:S,priority:v,minX:Math.min(s,o)-x,maxX:Math.max(s,o)+x,minZ:Math.min(r,a)-x,maxZ:Math.max(r,a)+x})};if(Array.isArray(i?.roadSegments)&&i.roadSegments.length>0)for(let s=0;s<i.roadSegments.length;s++){const r=i.roadSegments[s];if(!r)continue;let o,a,l,c;if(typeof r.x1=="number"&&typeof r.x2=="number")o=r.x1,a=r.z1,l=r.x2,c=r.z2;else{const h=zn(r.a||r.start||r.p1),u=zn(r.b||r.end||r.p2);if(!h||!u)continue;o=h.x,a=h.z,l=u.x,c=u.z}n(o,a,l,c,r)}else if(Array.isArray(t?.roads))for(let s=0;s<t.roads.length;s++){const r=t.roads[s],o=r?.points;if(!(!Array.isArray(o)||o.length<2))for(let a=0;a<o.length-1;a++){const l=zn(o[a]),c=zn(o[a+1]);!l||!c||n(l.x,l.z,c.x,c.z,r)}}return e}class z_{constructor(t,e=28){this.segments=t,this.cellSize=e,this.inv=1/e,this.cells=new Map,this.intersections=new fi(18),this.majorIntersections=[];for(let o=0;o<t.length;o++){const a=t[o],l=Math.floor(a.minX*this.inv),c=Math.floor(a.maxX*this.inv),h=Math.floor(a.minZ*this.inv),u=Math.floor(a.maxZ*this.inv);for(let d=l;d<=c;d++)for(let f=h;f<=u;f++){const g=`${d},${f}`;let x=this.cells.get(g);x||(x=[],this.cells.set(g,x)),x.push(o)}}const n=new Map,s=(o,a)=>`${Math.round(o*.5)},${Math.round(a*.5)}`,r=(o,a,l,c,h)=>{const u=s(o,a);let d=n.get(u);d||(d={x:o,z:a,segs:[],maxPriority:0},n.set(u,d)),d.segs.push({idx:l,tx:c,tz:h});const f=t[l].priority;f>d.maxPriority&&(d.maxPriority=f)};for(let o=0;o<t.length;o++){const a=t[o];a.drivable&&(r(a.x1,a.z1,o,a.tx,a.tz),r(a.x2,a.z2,o,-a.tx,-a.tz))}n.forEach(o=>{o.segs.length>=3&&(this.intersections.add(o.x,o.z),o.maxPriority>=4&&this.majorIntersections.push(o))})}isOnRoad(t,e,n=0,s=-1,r=!1){const o=Math.max(0,n),a=Math.floor((t-o-10)*this.inv),l=Math.floor((t+o+10)*this.inv),c=Math.floor((e-o-10)*this.inv),h=Math.floor((e+o+10)*this.inv);for(let u=a;u<=l;u++)for(let d=c;d<=h;d++){const f=this.cells.get(`${u},${d}`);if(f)for(let g=0;g<f.length;g++){const x=f[g];if(x===s)continue;const m=this.segments[x];if(r&&!m.drivable||t<m.minX-o||t>m.maxX+o||e<m.minZ-o||e>m.maxZ+o)continue;const p=m.halfWidth+o;if(Fh(t,e,m.x1,m.z1,m.x2,m.z2)<p*p)return!0}}return!1}isNearIntersection(t,e,n){return this.intersections.hasNearby(t,e,n)}}function nn(i){const t=[];let e=!0;for(let s=0;s<i.length;s++){const r=i[s];if(!r)continue;const o=r.index?r.toNonIndexed():r.clone();o.attributes.normal||o.computeVertexNormals(),o.attributes.uv||(e=!1),t.push(o),r!==o&&r.dispose()}for(let s=0;s<t.length;s++){const r=t[s],o=Object.keys(r.attributes);for(let a=0;a<o.length;a++){const l=o[a];l==="position"||l==="normal"||l==="uv"&&e||r.deleteAttribute(l)}}const n=t.length>0?qa(t,!1):null;for(let s=0;s<t.length;s++)t[s].dispose();return n}function gn(i,t,e=1){const n=i.attributes.position;for(let s=0;s<n.count;s++){const r=n.getX(s),o=n.getY(s),a=n.getZ(s),l=ze(`${e}:${Math.round(r*50)},${Math.round(o*50)},${Math.round(a*50)}`),c=(l&255)/255*2-1,h=(l>>>8&255)/255*2-1,u=(l>>>16&255)/255*2-1;n.setXYZ(s,r+c*t,o+h*t*.75,a+u*t)}return n.needsUpdate=!0,i.computeVertexNormals(),i}function Me(i,t,e,n,s={}){const r=e.length;if(r===0||!i)return null;const o=new _f(i,t,r);s.name&&(o.name=s.name),o.castShadow=!!s.castShadow,o.receiveShadow=s.receiveShadow!==!1,o.frustumCulled=!0,s.renderOrder!==void 0&&(o.renderOrder=s.renderOrder);const a=new ee,l=new H,c=new ei,h=new H,u=new H(0,1,0),d=new Ht;for(let f=0;f<r;f++){const g=e[f];l.set(g.x,g.y,g.z),c.setFromAxisAngle(u,g.rotY||0),h.set(g.sx??1,g.sy??1,g.sz??1),a.compose(l,c,h),o.setMatrixAt(f,a),n&&f<n.length&&(d.setHex(n[f]),o.setColorAt(f,d))}return o.instanceMatrix.needsUpdate=!0,o.instanceColor&&(o.instanceColor.needsUpdate=!0),o.computeBoundingSphere?.(),o}function F_(){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d"),n=128*.5,s=e.createRadialGradient(n,n,0,n,n,n);s.addColorStop(0,"rgba(255, 224, 150, 0.92)"),s.addColorStop(.24,"rgba(255, 192, 102, 0.56)"),s.addColorStop(.55,"rgba(255, 155, 68, 0.18)"),s.addColorStop(.88,"rgba(255, 130, 48, 0.03)"),s.addColorStop(1,"rgba(255, 120, 40, 0.0)"),e.fillStyle=s,e.fillRect(0,0,128,128);const r=new Ri(t);return r.colorSpace=Se,r.needsUpdate=!0,r}function O_(){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d"),n=128*.46,s=128*.5,r=128*.5,o=(l,c,h=null,u=0)=>{e.beginPath();for(let d=0;d<8;d++){const f=d*Math.PI/4+Math.PI/8,g=s+Math.cos(f)*l,x=r+Math.sin(f)*l;d===0?e.moveTo(g,x):e.lineTo(g,x)}e.closePath(),e.fillStyle=c,e.fill(),h&&(e.strokeStyle=h,e.lineWidth=u,e.stroke())};e.clearRect(0,0,128,128),o(n,"#c91f26","#ffffff",5.5),o(n-7,"#c91f26"),e.fillStyle="#ffffff",e.font="bold 38px sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText("DUR",s,r+2);const a=new Ri(t);return a.colorSpace=Se,a.needsUpdate=!0,a}function B_(){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d");e.clearRect(0,0,128,128),e.beginPath(),e.moveTo(14,20),e.lineTo(114,20),e.lineTo(64,110),e.closePath(),e.lineJoin="round",e.fillStyle="#f5f4f0",e.fill(),e.strokeStyle="#d1262c",e.lineWidth=14,e.stroke();const n=new Ri(t);return n.colorSpace=Se,n.needsUpdate=!0,n}function k_(i="50"){const e=document.createElement("canvas");e.width=128,e.height=128;const n=e.getContext("2d"),s=128*.5,r=128*.5;n.clearRect(0,0,128,128),n.beginPath(),n.arc(s,r,128*.44,0,Math.PI*2),n.fillStyle="#f6f5f2",n.fill(),n.lineWidth=14,n.strokeStyle="#cf242b",n.stroke(),n.fillStyle="#181b20",n.font="bold 54px sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText(i,s,r+3);const o=new Ri(e);return o.colorSpace=Se,o.needsUpdate=!0,o}function G_(){const i=new ce(.155,.19,.42,7);i.translate(0,.14,0);const t=new ce(.062,.11,6.05,7);t.translate(0,3.02,0);const e=new vh([new H(0,5.88,0),new H(0,6.22,.36),new H(0,6.5,.92),new H(0,6.56,1.48)]),n=new Ha(e,7,.048,6,!1),s=new fe(.3,.11,.62);s.translate(0,6.56,1.56);const r=new fe(.34,.05,.44);r.translate(0,6.62,1.46);const o=nn([i,t,n,s,r]),a=new Nn(.14,8,6);a.scale(.85,.36,1.65),a.translate(0,6.49,1.6);const l=new vn(7.2,7.2);return l.rotateX(-Math.PI/2),l.translate(0,.03,1.55),{poleGeo:o,bulbGeo:a,haloGeo:l}}function H_(){const i=new ce(.14,.27,2.75,6);i.translate(0,1.25,0);const t=new ce(.06,.12,1.35,5);t.rotateZ(.48),t.translate(-.28,2.65,.1);const e=new ce(.055,.11,1.25,5);e.rotateZ(-.42),e.rotateX(.28),e.translate(.24,2.72,-.14);const n=nn([i,t,e]),s=new Un(1.75,1);s.scale(1.08,.8,1.02),s.translate(0,4.1,0),gn(s,.18,11);const r=new Un(1.25,1);r.scale(1.05,.78,.96),r.translate(-1.05,3.65,.52),gn(r,.15,23);const o=new Un(1.18,1);o.scale(1.02,.76,1.06),o.translate(.95,3.55,-.45),gn(o,.15,37);const a=new Un(1.05,0);a.scale(1.1,.72,1.05),a.translate(.18,4.95,.28),gn(a,.14,53);const l=nn([s,r,o,a]);return{trunkGeo:n,canopyGeo:l}}function V_(){const i=new ce(.11,.17,1.65,5);i.translate(0,.75,0);const t=new xn(.92,3.6,7);t.scale(1,1,.96),t.translate(0,3.05,0),gn(t,.08,61);const e=new xn(.84,4.4,7);e.translate(.03,4.85,-.02),gn(e,.07,73);const n=new xn(.56,3.2,6);n.translate(-.02,6.75,.02),gn(n,.05,89);const s=nn([t,e,n]);return{trunkGeo:i,canopyGeo:s}}function W_(){const i=new Un(.58,0);i.scale(1.18,.72,1.04),i.translate(0,.34,0),gn(i,.08,101);const t=new Un(.42,0);t.scale(1.1,.68,1.08),t.translate(.38,.25,.18),gn(t,.06,109);const e=new Un(.38,0);return e.scale(1.06,.66,.98),e.translate(-.34,.24,-.14),gn(e,.06,113),nn([i,t,e])}function X_(){const i=new Qn;i.moveTo(-2.08,.28),i.lineTo(2.04,.28),i.quadraticCurveTo(2.16,.36,2.15,.56),i.lineTo(2.08,.76),i.quadraticCurveTo(1.88,.87,1.24,.92),i.lineTo(.84,.95),i.lineTo(-1.98,.95),i.quadraticCurveTo(-2.14,.84,-2.14,.58),i.lineTo(-2.08,.28);const t=new fs(i,{depth:1.66,bevelEnabled:!0,bevelSegments:2,steps:1,bevelSize:.07,bevelThickness:.06});t.translate(0,0,-.83),t.rotateY(-Math.PI/2);const e=new fe(1.42,.09,1.72);e.translate(0,1.4,-.22);const n=nn([t,e]),s=new Qn;s.moveTo(-1.46,.91),s.lineTo(1.12,.91),s.lineTo(.56,1.38),s.lineTo(-1.02,1.38),s.closePath();const r=new fs(s,{depth:1.44,bevelEnabled:!0,bevelSegments:1,steps:1,bevelSize:.03,bevelThickness:.03});r.translate(0,0,-.72),r.rotateY(-Math.PI/2);const a=[[-.82,.31,1.32],[.82,.31,1.32],[-.82,.31,-1.28],[.82,.31,-1.28]].map(([x,m,p])=>{const S=new ce(.31,.31,.24,10);return S.rotateZ(Math.PI/2),S.translate(x,m,p),S}),l=nn(a),c=new fe(.42,.1,.07);c.translate(-.56,.78,-2.18);const h=new fe(.42,.1,.07);h.translate(.56,.78,-2.18);const u=nn([c,h]),d=new fe(.36,.09,.07);d.translate(-.58,.68,2.2);const f=new fe(.36,.09,.07);f.translate(.58,.68,2.2);const g=nn([d,f]);return{bodyGeo:n,cabinGeo:r,wheelsGeo:l,taillightsGeo:u,headlightsGeo:g}}function q_(){const i=new fe(1.75,.045,.15);i.translate(0,.46,.14);const t=new fe(1.75,.045,.15);t.translate(0,.46,-.05);const e=new fe(1.75,.045,.15);e.translate(0,.46,-.22);const n=new fe(1.75,.14,.045);n.rotateX(-.22),n.translate(0,.7,-.28);const s=new fe(1.75,.14,.045);s.rotateX(-.22),s.translate(0,.87,-.32);const r=nn([i,t,e,n,s]),o=[];for(const l of[-.74,.74]){const c=new fe(.06,.46,.06);c.translate(l,.22,.16);const h=new fe(.06,.9,.06);h.rotateX(-.14),h.translate(l,.43,-.24);const u=new fe(.06,.055,.48);u.translate(l,.42,-.02),o.push(c,h,u)}const a=nn(o);return{woodGeo:r,frameGeo:a}}function Y_(){const i=new ce(.24,.2,.82,8);i.translate(0,.4,0);const t=new ce(.265,.26,.08,8);t.translate(0,.82,0);const e=new ce(.18,.25,.08,8);return e.translate(0,.9,0),nn([i,t,e])}function Z_(){const i=new ce(.032,.038,2.6,6);i.translate(0,1.24,0);const t=new vn(.68,.68);return t.translate(0,2.48,.05),{poleGeo:i,plateGeo:t}}function j_(i){const t=[i?.landuses,i?.landuse,i?.areas,i?.parks,i?.greens],e=[],n=new Set;for(let s=0;s<t.length;s++){const r=t[s];if(Array.isArray(r))for(let o=0;o<r.length;o++){const a=r[o];if(!a||n.has(a))continue;n.add(a);const l=kr(a.points||a.polygon||a.poly);if(!l)continue;const c=Ei(l);if(c<25)continue;const h=a.tags||{},u=String(a.type||a.kind||a.category||h.landuse||h.leisure||h.natural||h.amenity||"").toLowerCase(),d=new Set(["park","grass","forest","wood","meadow","cemetery","playground","school","garden","orchard","scrub","heath","grassland","greenfield","recreation_ground","place_of_worship"]),f=d.has(u)?u:d.has(h.landuse)?h.landuse:d.has(h.leisure)?h.leisure:d.has(h.natural)?h.natural:d.has(h.amenity)?h.amenity:null;if(!f)continue;const g=Array.isArray(a.holes)?a.holes.map(kr).filter(Boolean):[];e.push({poly:l,holes:g,area:c,bbox:wa(l),kind:f})}}return e}function Ao(i,t,e){if(!Hn(i,t,e.poly))return!1;for(let n=0;n<e.holes.length;n++)if(Hn(i,t,e.holes[n]))return!1;return!0}function $_({osmData:i={},mapData:t={},buildingColliders:e=[],spawnPos:n=null,scene:s=null}={}){const r=We(ze("haci-osman-street-props-v1")),o=new un;o.name="StreetPropsGroup";const a=new U_(e),l=N_(t,i),c=new z_(l),h=n?.x??0,u=n?.z??0,d=!!(n&&typeof n.x=="number"&&typeof n.z=="number"),f=(q,T)=>d?Math.hypot(q-h,T-u):1/0,g=new fi(18),x=new fi(12),m=new fi(14),p=new fi(12),S=new fi(10),v=new fi(16),y=[],L=[],_=[],C=[],D=[],E=[],w=[],I=[],j=[],B=[],z=[],F=[],U=[],K=[],k=[],$=()=>L.length+C.length,tt=q=>q[Math.floor(r()*q.length)];for(let q=0;q<l.length&&y.length<ye.lamps;q++){const T=l[q];if(!T.drivable||!T.sidewalk||T.len<18)continue;const nt=T.priority>=7?34:31,it=Math.floor((T.len-10)/nt)+1,X=T.halfWidth+.55;for(let A=0;A<it&&y.length<ye.lamps;A++){const b=it===1?T.len*.5:6+A/(it-1)*(T.len-12),M=(A+q)%2===0?1:-1,N=T.x1+T.tx*b+T.nx*X*M,G=T.z1+T.tz*b+T.nz*X*M;if(g.hasNearby(N,G,14)||a.containsPoint(N,G,.7)||c.isOnRoad(N,G,.15,q,!0))continue;const V=-T.nx*M,O=-T.nz*M,at=Math.atan2(V,O);y.push({x:N,y:Wt.sidewalk,z:G,rotY:at,sx:1,sy:1,sz:1}),g.add(N,G)}}if(Array.isArray(i?.lamps))for(let q=0;q<i.lamps.length&&y.length<ye.lamps;q++){const T=zn(i.lamps[q]);T&&(g.hasNearby(T.x,T.z,8)||a.containsPoint(T.x,T.z,.6)||c.isOnRoad(T.x,T.z,.1,-1,!0)||(y.push({x:T.x,y:Wt.sidewalk,z:T.z,rotY:r()*Math.PI*2,sx:1,sy:1,sz:1}),g.add(T.x,T.z)))}const rt=(q,T,nt=!1,it=.75,X=1.55,A=Wt.landuseAccent,b=4.2,M=1)=>{if($()>=As||f(q,T)<10||x.hasNearby(q,T,b)||a.containsPoint(q,T,1.3)||c.isOnRoad(q,T,M))return!1;if(nt&&C.length<ye.cypressTrees){const V=.78+r()*.58;return C.push({x:q,y:A,z:T,rotY:r()*Math.PI*2,sx:V*(.9+r()*.2),sy:V*(.9+r()*.3),sz:V*(.9+r()*.2)}),D.push(tt(L_)),x.add(q,T),!0}if(L.length>=ye.broadleafTrees)return!1;const G=it+r()*(X-it);return L.push({x:q,y:A,z:T,rotY:r()*Math.PI*2,sx:G*(.88+r()*.24),sy:G*(.85+r()*.32),sz:G*(.88+r()*.24)}),_.push(tt(P_)),x.add(q,T),!0},xt=(q,T,nt=Wt.landuseAccent)=>{if(E.length>=ye.bushes||f(q,T)<8||a.containsPoint(q,T,.8)||c.isOnRoad(q,T,.6))return!1;const it=.75+r()*.85;return E.push({x:q,y:nt,z:T,rotY:r()*Math.PI*2,sx:it*(.9+r()*.25),sy:it*(.75+r()*.35),sz:it*(.9+r()*.25)}),w.push(tt(D_)),!0};if(Array.isArray(i?.trees))for(let q=0;q<i.trees.length;q++){const T=i.trees[q],nt=zn(T);if(!nt)continue;const it=String(T?.tags?.species||T?.tags?.taxon||T?.tags?.leaf_type||"").toLowerCase(),X=it.includes("cupressus")||it.includes("cypress")||it.includes("servi")||r()<.12;rt(nt.x,nt.z,X,.85,1.48,Wt.landuseBase,3,.5)}for(let q=0;q<l.length&&$()<As;q++){const T=l[q];if(!T.drivable||!T.sidewalk||T.len<22||!(T.type==="trunk"||T.type==="primary"||T.type==="secondary"||T.type==="tertiary"||T.type==="residential"&&T.width>=7))continue;const it=T.priority>=7?24:29,X=T.halfWidth+1.18,A=Math.floor((T.len-12)/it)+1;for(let b=0;b<A&&$()<As;b++){const M=A===1?T.len*.5:8+b/(A-1)*(T.len-16);for(const N of[1,-1]){if(T.type==="residential"&&r()>.55)continue;const G=T.x1+T.tx*M+T.nx*X*N,V=T.z1+T.tz*M+T.nz*X*N;if(g.hasNearby(G,V,4.8)||c.isNearIntersection(G,V,11))continue;const O=T.priority>=7&&r()<.1;rt(G,V,O,.78,1.24,Wt.sidewalk,8.5,.65)}}}const ot=j_(i),Z={park:0,garden:1,cemetery:2,place_of_worship:3,playground:4,school:5,orchard:6,forest:7,wood:8,grass:9,meadow:10,scrub:11,heath:12,grassland:13};ot.sort((q,T)=>(Z[q.kind]??20)-(Z[T.kind]??20));for(let q=0;q<ot.length;q++){const T=ot[q];let nt=.0045,it=90,X=.1,A=Math.min(28,Math.floor(T.area*.0032)),b=6.2;T.kind==="forest"||T.kind==="wood"?(nt=.0068,it=120,X=.08,b=5.4,A=Math.min(32,Math.floor(T.area*.0035))):T.kind==="park"||T.kind==="garden"?(nt=.0055,it=60,X=.22,b=6.5,A=Math.min(26,Math.floor(T.area*.0045))):T.kind==="cemetery"||T.kind==="place_of_worship"?(nt=.0055,it=45,X=.65,b=5.2,A=Math.min(14,Math.floor(T.area*.002))):T.kind==="orchard"?(nt=.0065,it=55,X=.02,b=5.6):T.kind==="school"||T.kind==="playground"?(nt=.0028,it=20,X=.18,b=8,A=Math.min(12,Math.floor(T.area*.0022))):(T.kind==="scrub"||T.kind==="heath")&&(nt=.0022,it=40,X=.06,b=7.8,A=Math.min(30,Math.floor(T.area*.0055)));const M=Math.min(it,Math.max(1,Math.floor(T.area*nt))),{minX:N,maxX:G,minZ:V,maxZ:O}=T.bbox,at=G-N,ft=O-V;if($()<As){let ht=0;const yt=M*7;for(let lt=0;lt<yt&&ht<M&&$()<As;lt++){const bt=N+r()*at,Et=V+r()*ft;if(!Ao(bt,Et,T))continue;const Mt=r()<X;rt(bt,Et,Mt,.78,1.55,Wt.landuseAccent,b,1.4)&&ht++}}if(E.length<ye.bushes&&A>0){let ht=0;const yt=A*6;for(let lt=0;lt<yt&&ht<A&&E.length<ye.bushes;lt++){const bt=N+r()*at,Et=V+r()*ft;Ao(bt,Et,T)&&xt(bt,Et,Wt.landuseAccent)&&ht++}}if((T.kind==="park"||T.kind==="garden"||T.kind==="playground")&&B.length<ye.benches&&T.area>160){const ht=Math.min(6,Math.max(1,Math.floor(T.area/650))),yt=xi(T.poly);let lt=0;for(let bt=0;bt<ht*8&&lt<ht&&B.length<ye.benches;bt++){const Et=N+r()*at,Mt=V+r()*ft;if(!Ao(Et,Mt,T)||f(Et,Mt)<8||p.hasNearby(Et,Mt,9)||a.containsPoint(Et,Mt,1.4)||c.isOnRoad(Et,Mt,1.2))continue;const vt=Math.atan2(yt.x-Et,yt.z-Mt)+(r()-.5)*.5;if(B.push({x:Et,y:Wt.landuseAccent,z:Mt,rotY:vt,sx:1,sy:1,sz:1}),p.add(Et,Mt),lt++,z.length<ye.bins&&r()<.6){const It=Math.cos(vt),Bt=-Math.sin(vt),kt=Et+It*1.45,W=Mt+Bt*1.45;!S.hasNearby(kt,W,6)&&!a.containsPoint(kt,W,.8)&&!c.isOnRoad(kt,W,.5)&&(z.push({x:kt,y:Wt.landuseAccent,z:W,rotY:0,sx:1,sy:1,sz:1}),S.add(kt,W))}}}}const Y=new Set(["residential","unclassified","tertiary","secondary"]),ct=[];for(let q=0;q<l.length;q++){const T=l[q];T.drivable&&Y.has(T.type)&&T.len>=32&&ct.push(q)}for(let q=ct.length-1;q>0;q--){const T=Math.floor(r()*(q+1)),nt=ct[q];ct[q]=ct[T],ct[T]=nt}for(let q=0;q<ct.length&&I.length<ye.parkedCars;q++){const T=ct[q],nt=l[T],it=nt.width<8.4,X=Math.max(1.2,nt.halfWidth-1.12),A=it?[r()<.5?1:-1]:[1,-1];for(let b=0;b<A.length&&I.length<ye.parkedCars;b++){const M=A[b];let N=14+r()*8;const G=nt.len-14;for(;N<G&&I.length<ye.parkedCars;){if(r()<.36){N+=6.5+r()*9;continue}const V=nt.x1+nt.tx*N+nt.nx*X*M,O=nt.z1+nt.tz*N+nt.nz*X*M,at=it?9.5:7;if(f(V,O)>=20&&!c.isNearIntersection(V,O,20)&&!m.hasNearby(V,O,at)&&!a.containsPoint(V,O,1.35)&&!c.isOnRoad(V,O,.3,T,!0)){const ft=M>=0?1:-1,ht=Math.atan2(nt.tx*ft,nt.tz*ft);I.push({x:V,y:nt.layer,z:O,rotY:ht,sx:1,sy:1,sz:1}),j.push(tt(I_)),m.add(V,O)}N+=6.2+r()*4.8}}}if(Array.isArray(i?.benches))for(let q=0;q<i.benches.length&&B.length<ye.benches;q++){const T=zn(i.benches[q]);!T||f(T.x,T.z)<8||p.hasNearby(T.x,T.z,3)||a.containsPoint(T.x,T.z,.9)||c.isOnRoad(T.x,T.z,.5)||(B.push({x:T.x,y:Wt.landuseAccent,z:T.z,rotY:r()*Math.PI*2,sx:1,sy:1,sz:1}),p.add(T.x,T.z))}for(let q=0;q<l.length&&B.length<ye.benches;q++){const T=l[q];if(!T.drivable||!T.sidewalk||T.priority<7||T.len<42||r()>.35)continue;const nt=T.len*(.35+r()*.3),it=r()<.5?1:-1,X=T.halfWidth+1.5,A=T.x1+T.tx*nt+T.nx*X*it,b=T.z1+T.tz*nt+T.nz*X*it;if(f(A,b)<10||p.hasNearby(A,b,28)||g.hasNearby(A,b,2.6)||x.hasNearby(A,b,2.4)||a.containsPoint(A,b,1.2)||c.isOnRoad(A,b,.6,q))continue;const M=Math.atan2(-T.nx*it,-T.nz*it);if(B.push({x:A,y:Wt.sidewalk,z:b,rotY:M,sx:1,sy:1,sz:1}),p.add(A,b),z.length<ye.bins){const N=A+T.tx*1.6,G=b+T.tz*1.6;!S.hasNearby(N,G,8)&&!a.containsPoint(N,G,.8)&&!c.isOnRoad(N,G,.4,q)&&(z.push({x:N,y:Wt.sidewalk,z:G,rotY:0,sx:1,sy:1,sz:1}),S.add(N,G))}}const st=[];Array.isArray(i?.busStops)&&st.push(...i.busStops),Array.isArray(i?.crossings)&&st.push(...i.crossings);for(let q=0;q<st.length&&z.length<ye.bins;q++){const T=zn(st[q]);if(!T)continue;const nt=r()*Math.PI*2,it=T.x+Math.cos(nt)*3.8,X=T.z+Math.sin(nt)*3.8;S.hasNearby(it,X,8)||a.containsPoint(it,X,.8)||c.isOnRoad(it,X,.3,-1,!0)||(z.push({x:it,y:Wt.sidewalk,z:X,rotY:0,sx:1,sy:1,sz:1}),S.add(it,X))}const At=c.majorIntersections;for(let q=0;q<At.length&&F.length<ye.signs;q++){const T=At[q],nt=Math.min(2,T.segs.length);for(let it=0;it<nt&&F.length<ye.signs;it++){const X=T.segs[it],A=l[X.idx];if(!A||!A.sidewalk||A.len<16)continue;const b=T.x+X.tx*8.5,M=T.z+X.tz*8.5,N=X.tz,G=-X.tx,V=A.halfWidth+.52,O=b+N*V,at=M+G*V;if(f(O,at)<8||v.hasNearby(O,at,9)||a.containsPoint(O,at,.6)||c.isOnRoad(O,at,.25,X.idx,!0))continue;const ft=Math.atan2(X.tx,X.tz),ht={x:O,y:Wt.sidewalk,z:at,rotY:ft,sx:1,sy:1,sz:1};F.push(ht),v.add(O,at);const yt=r();A.priority>=7&&yt<.45?k.push(ht):yt<.52?U.push(ht):K.push(ht)}}const wt=q=>q?(o.add(q),!0):!1;let gt=0;if(y.length>0){const{poleGeo:q,bulbGeo:T,haloGeo:nt}=G_(),it=new Gt({color:2501171,roughness:.5,metalness:.72}),X=new Gt({color:16770224,emissive:new Ht(Fs.lampGlow),emissiveIntensity:2.3,roughness:.2,toneMapped:!1}),A=F_(),b=new Si({map:A,color:16762995,transparent:!0,opacity:.3,blending:Os,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});wt(Me(q,it,y,null,{name:"LampPoles",castShadow:!1,receiveShadow:!0}))&&gt++,wt(Me(T,X,y,null,{name:"LampBulbs",castShadow:!1,receiveShadow:!1}))&&gt++,wt(Me(nt,b,y,null,{name:"LampHalos",castShadow:!1,receiveShadow:!1,renderOrder:2}))&&gt++}const Pt=new Gt({color:5850679,roughness:.92,metalness:0});if(L.length>0){const{trunkGeo:q,canopyGeo:T}=H_(),nt=new Gt({color:16777215,roughness:.86,metalness:.02});wt(Me(q,Pt,L,null,{name:"BroadleafTrunks",castShadow:!1,receiveShadow:!0}))&&gt++,wt(Me(T,nt,L,_,{name:"BroadleafCanopies",castShadow:!0,receiveShadow:!0}))&&gt++}if(C.length>0){const{trunkGeo:q,canopyGeo:T}=V_(),nt=new Gt({color:16777215,roughness:.88,metalness:.02});wt(Me(q,Pt,C,null,{name:"CypressTrunks",castShadow:!1,receiveShadow:!0}))&&gt++,wt(Me(T,nt,C,D,{name:"CypressCanopies",castShadow:!0,receiveShadow:!0}))&&gt++}if(E.length>0){const q=W_(),T=new Gt({color:16777215,roughness:.9,metalness:0});wt(Me(q,T,E,w,{name:"Bushes",castShadow:!1,receiveShadow:!0}))&&gt++}if(I.length>0){const{bodyGeo:q,cabinGeo:T,wheelsGeo:nt,taillightsGeo:it,headlightsGeo:X}=X_(),A=new Gt({color:16777215,roughness:.3,metalness:.62,envMapIntensity:1.15}),b=new Gt({color:1779254,roughness:.12,metalness:.85,envMapIntensity:1.4}),M=new Gt({color:1908516,roughness:.88,metalness:.14}),N=new Gt({color:12067362,emissive:9378330,emissiveIntensity:.75,roughness:.25}),G=new Gt({color:15328472,emissive:3879716,emissiveIntensity:.35,roughness:.18,metalness:.7});wt(Me(q,A,I,j,{name:"ParkedCarBodies",castShadow:!0,receiveShadow:!0}))&&gt++,wt(Me(T,b,I,null,{name:"ParkedCarGlass",castShadow:!1,receiveShadow:!0}))&&gt++,wt(Me(nt,M,I,null,{name:"ParkedCarWheels",castShadow:!1,receiveShadow:!0}))&&gt++,wt(Me(it,N,I,null,{name:"ParkedCarTaillights",castShadow:!1,receiveShadow:!1}))&&gt++,wt(Me(X,G,I,null,{name:"ParkedCarHeadlights",castShadow:!1,receiveShadow:!1}))&&gt++}if(B.length>0){const{woodGeo:q,frameGeo:T}=q_(),nt=new Gt({color:8147767,roughness:.86,metalness:.02}),it=new Gt({color:2369584,roughness:.55,metalness:.7});wt(Me(q,nt,B,null,{name:"BenchWood",castShadow:!1,receiveShadow:!0}))&&gt++,wt(Me(T,it,B,null,{name:"BenchFrames",castShadow:!1,receiveShadow:!0}))&&gt++}if(z.length>0){const q=Y_(),T=new Gt({color:2899766,roughness:.65,metalness:.35});wt(Me(q,T,z,null,{name:"TrashBins",castShadow:!1,receiveShadow:!0}))&&gt++}if(F.length>0){const{poleGeo:q,plateGeo:T}=Z_(),nt=new Gt({color:9344415,roughness:.42,metalness:.75});wt(Me(q,nt,F,null,{name:"SignPoles",castShadow:!1,receiveShadow:!0}))&&gt++;const it=X=>new Gt({map:X,transparent:!0,alphaTest:.35,side:tn,roughness:.4,metalness:.15});U.length>0&&wt(Me(T,it(O_()),U,null,{name:"SignPlatesStop",castShadow:!1,receiveShadow:!0}))&&gt++,K.length>0&&wt(Me(T,it(B_()),K,null,{name:"SignPlatesYield",castShadow:!1,receiveShadow:!0}))&&gt++,k.length>0&&wt(Me(T,it(k_("50")),k,null,{name:"SignPlatesSpeed50",castShadow:!1,receiveShadow:!0}))&&gt++}s&&s.add(o);const mt=[],J=(q,T,nt,it,X)=>{const A=Math.cos(nt||0),b=Math.sin(nt||0),M=[[-it,-X],[it,-X],[it,X],[-it,X]];let N=1/0,G=-1/0,V=1/0,O=-1/0;return{outer:M.map(([ft,ht])=>{const yt=q+ft*A+ht*b,lt=T-ft*b+ht*A;return yt<N&&(N=yt),yt>G&&(G=yt),lt<V&&(V=lt),lt>O&&(O=lt),{x:yt,z:lt}}),holes:[],minX:N,maxX:G,minZ:V,maxZ:O}};for(let q=0;q<I.length;q++){const T=I[q],nt=.92*(T.sx??1),it=2.15*(T.sz??1),X=J(T.x,T.z,T.rotY||0,nt,it);mt.push({id:`parked_${q}`,...X})}for(let q=0;q<L.length;q++){const T=L[q],nt=.34*(T.sx??1),it=J(T.x,T.z,0,nt,nt);mt.push({id:`tree_b_${q}`,...it})}for(let q=0;q<C.length;q++){const T=C[q],nt=.3*(T.sx??1),it=J(T.x,T.z,0,nt,nt);mt.push({id:`tree_c_${q}`,...it})}const R={lamps:y.length,trees:$(),bushes:E.length,parkedCars:I.length,benches:B.length,bins:z.length,signs:F.length,drawCalls:gt,colliders:mt.length};return{group:o,stats:R,colliders:mt}}const Oh={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class ms{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const K_=new Wa(-1,1,1,-1,0,1);class J_ extends Ae{constructor(){super(),this.setAttribute("position",new Jt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Jt([0,2,0,0,2,0],2))}}const Q_=new J_;class Ya{constructor(t){this._mesh=new qt(Q_,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,K_)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class tx extends ms{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Ue?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=ks.clone(t.uniforms),this.material=new Ue({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Ya(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Dc extends ms{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class ex extends ms{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class nx{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new St);this._width=n.width,this._height=n.height,e=new fn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:On}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new tx(Oh),this.copyPass.material.blending=Fn,this.clock=new rd}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Dc!==void 0&&(o instanceof Dc?n=!0:o instanceof ex&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new St);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class ix extends ms{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ht}render(t,e,n){const s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}}const sx={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ht(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class ds extends ms{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new St(t.x,t.y):new St(256,256),this.clearColor=new Ht(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new fn(r,o,{type:On}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const d=new fn(r,o,{type:On});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const f=new fn(r,o,{type:On});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}const a=sx;this.highPassUniforms=ks.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ue({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new St(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=Oh;this.copyUniforms=ks.clone(h.uniforms),this.blendMaterial=new Ue({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Os,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Ht,this.oldClearAlpha=1,this.basic=new Si,this.fsQuad=new Ya(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new St(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=ds.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=ds.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeparableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Ue({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new St(.5,.5)},direction:{value:new St(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new Ue({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}ds.BlurDirectionX=new St(1,0);ds.BlurDirectionY=new St(0,1);const rx={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class ox extends ms{constructor(){super();const t=rx;this.uniforms=ks.clone(t.uniforms),this.material=new Kf({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Ya(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ie.getTransfer(this._outputColorSpace)===ae&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Vc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Wc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Xc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ta?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Yc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Zc?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===qc&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const ax=245,lx=9.5,Cs=130,Co=2048,Ic=280,cx=`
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
`;function Uc(i,t=!0){return new Ue({vertexShader:cx,fragmentShader:hx,side:ke,depthWrite:!1,fog:!1,uniforms:{uSunDir:{value:i.clone().normalize()},uTime:{value:0},uHorizonColor:{value:new Ht("#ffae66")},uCoralColor:{value:new Ht("#ea775b")},uMauveColor:{value:new Ht("#7d4e6f")},uZenithColor:{value:new Ht("#182246")},uGroundBounceColor:{value:new Ht("#3b2824")},uSunColor:{value:new Ht(Fs.sun)},uEnableClouds:{value:t?1:0}}})}function ux(i){const t=i.clone().normalize(),e=Math.abs(t.y)>.95?new H(0,0,1):new H(0,1,0),n=new H().crossVectors(e,t).normalize(),s=new H().crossVectors(t,n).normalize();return{forward:t,right:n,up:s}}function fx(i,t,e){i.toneMapping=Ta,i.toneMappingExposure=1.08,i.shadowMap.enabled=!0,i.shadowMap.type=Gc,i.outputColorSpace=Se;const n=_n.degToRad(ax),s=_n.degToRad(lx),r=new H(Math.sin(n)*Math.cos(s),Math.sin(s),-Math.cos(n)*Math.cos(s)).normalize(),o=ux(r),a=Cs*2/Co;t.fog=new za(Fs.fog,62e-5),t.background=new Ht("#2a243e");const l=new Nn(4800,48,32),c=Uc(r,!0),h=new qt(l,c);h.name="SunsetSkyDome",h.frustumCulled=!1,h.renderOrder=-1e3,t.add(h);const u=new va(i);u.compileEquirectangularShader();const d=new _h,f=new Nn(100,32,20),g=Uc(r,!1),x=new qt(f,g);d.add(x);const m=u.fromScene(d,.04);t.environment=m.texture,f.dispose(),g.dispose(),u.dispose();const p=new Il(16758892,3.1);p.name="SunsetKeyLight",p.castShadow=!0,p.shadow.mapSize.set(Co,Co),p.shadow.camera.left=-Cs,p.shadow.camera.right=Cs,p.shadow.camera.top=Cs,p.shadow.camera.bottom=-Cs,p.shadow.camera.near=10,p.shadow.camera.far=620,p.shadow.bias=-4e-4,p.shadow.normalBias=.04,p.position.copy(r).multiplyScalar(Ic),p.target.position.set(0,0,0),t.add(p),t.add(p.target);const S=new Il(7241141,.45);S.name="TwilightFillLight",S.castShadow=!1,S.position.set(-r.x,.45,-r.z).normalize().multiplyScalar(220),t.add(S);const v=new td(Fs.hemiSky,Fs.hemiGround,.95);v.name="SunsetHemiLight",t.add(v);const y=i.getSize(new St),L=Math.max(1,y.x||window.innerWidth),_=Math.max(1,y.y||window.innerHeight),C=new nx(i);C.setPixelRatio(i.getPixelRatio()),C.setSize(L,_);const D=new ix(t,e);C.addPass(D);const E=new ds(new St(L,_),.3,.42,.85);C.addPass(E);const w=new ox;C.addPass(w);const I=new H,j=new H;function B(U,K=0){if(e&&h.position.copy(e.position),c.uniforms.uTime.value=K,U){I.set(U.x||0,U.y||0,U.z||0);const k=Math.round(I.dot(o.right)/a)*a,$=Math.round(I.dot(o.up)/a)*a,tt=I.dot(o.forward);j.set(0,0,0).addScaledVector(o.right,k).addScaledVector(o.up,$).addScaledVector(o.forward,tt),p.target.position.copy(j),p.position.copy(j).addScaledVector(r,Ic),p.target.updateMatrixWorld()}}function z(U,K){const k=Math.max(1,U),$=Math.max(1,K);C.setPixelRatio(i.getPixelRatio()),C.setSize(k,$),E.resolution.set(k,$)}function F(){t.remove(h),t.remove(p),t.remove(p.target),t.remove(S),t.remove(v),t.environment===m.texture&&(t.environment=null),l.dispose(),c.dispose(),m.dispose(),E.dispose?.(),w.dispose?.(),C.dispose?.()}return{composer:C,sunLight:p,hemiLight:v,skyMesh:h,sunDirection:r,update:B,resize:z,dispose:F}}const Nc={type:"change"},Za={type:"start"},Bh={type:"end"},br=new ch,zc=new Kn,dx=Math.cos(70*_n.DEG2RAD),we=new H,He=2*Math.PI,le={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ro=1e-6;class px extends od{constructor(t,e=null){super(t,e),this.state=le.NONE,this.enabled=!0,this.target=new H,this.cursor=new H,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ts.ROTATE,MIDDLE:ts.DOLLY,RIGHT:ts.PAN},this.touches={ONE:ji.ROTATE,TWO:ji.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new H,this._lastQuaternion=new ei,this._lastTargetPosition=new H,this._quat=new ei().setFromUnitVectors(t.up,new H(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Nl,this._sphericalDelta=new Nl,this._scale=1,this._panOffset=new H,this._rotateStart=new St,this._rotateEnd=new St,this._rotateDelta=new St,this._panStart=new St,this._panEnd=new St,this._panDelta=new St,this._dollyStart=new St,this._dollyEnd=new St,this._dollyDelta=new St,this._dollyDirection=new H,this._mouse=new St,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=gx.bind(this),this._onPointerDown=mx.bind(this),this._onPointerUp=_x.bind(this),this._onContextMenu=wx.bind(this),this._onMouseWheel=yx.bind(this),this._onKeyDown=Mx.bind(this),this._onTouchStart=Sx.bind(this),this._onTouchMove=bx.bind(this),this._onMouseDown=xx.bind(this),this._onMouseMove=vx.bind(this),this._interceptControlDown=Ex.bind(this),this._interceptControlUp=Tx.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Nc),this.update(),this.state=le.NONE}update(t=null){const e=this.object.position;we.copy(e).sub(this.target),we.applyQuaternion(this._quat),this._spherical.setFromVector3(we),this.autoRotate&&this.state===le.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=He:n>Math.PI&&(n-=He),s<-Math.PI?s+=He:s>Math.PI&&(s-=He),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(we.setFromSpherical(this._spherical),we.applyQuaternion(this._quatInverse),e.copy(this.target).add(we),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=we.length();o=this._clampDistance(a*this._scale);const l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const a=new H(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new H(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=we.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(br.origin.copy(this.object.position),br.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(br.direction))<dx?this.object.lookAt(this.target):(zc.setFromNormalAndCoplanarPoint(this.object.up,this.target),br.intersectPlane(zc,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Ro||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ro||this._lastTargetPosition.distanceToSquared(this.target)>Ro?(this.dispatchEvent(Nc),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?He/60*this.autoRotateSpeed*t:He/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){we.setFromMatrixColumn(e,0),we.multiplyScalar(-t),this._panOffset.add(we)}_panUp(t,e){this.screenSpacePanning===!0?we.setFromMatrixColumn(e,1):(we.setFromMatrixColumn(e,0),we.crossVectors(this.object.up,we)),we.multiplyScalar(t),this._panOffset.add(we)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;we.copy(s).sub(this.target);let r=we.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(He*this._rotateDelta.x/e.clientHeight),this._rotateUp(He*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(He*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-He*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(He*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-He*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(He*this._rotateDelta.x/e.clientHeight),this._rotateUp(He*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new St,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function mx(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function gx(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function _x(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Bh),this.state=le.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function xx(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case ts.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=le.DOLLY;break;case ts.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=le.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=le.ROTATE}break;case ts.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=le.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=le.PAN}break;default:this.state=le.NONE}this.state!==le.NONE&&this.dispatchEvent(Za)}function vx(i){switch(this.state){case le.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case le.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case le.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function yx(i){this.enabled===!1||this.enableZoom===!1||this.state!==le.NONE||(i.preventDefault(),this.dispatchEvent(Za),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Bh))}function Mx(i){this.enabled!==!1&&this._handleKeyDown(i)}function Sx(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case ji.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=le.TOUCH_ROTATE;break;case ji.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=le.TOUCH_PAN;break;default:this.state=le.NONE}break;case 2:switch(this.touches.TWO){case ji.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=le.TOUCH_DOLLY_PAN;break;case ji.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=le.TOUCH_DOLLY_ROTATE;break;default:this.state=le.NONE}break;default:this.state=le.NONE}this.state!==le.NONE&&this.dispatchEvent(Za)}function bx(i){switch(this._trackPointer(i),this.state){case le.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case le.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case le.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case le.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=le.NONE}}function wx(i){this.enabled!==!1&&i.preventDefault()}function Ex(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Tx(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const qi=["Takip Kamerası","Tampon Kamerası","Kuşbakışı Takip","Serbest Kamera"],Ax=4.45,jn=1.86,ln=.33,Yi=.24,Po=-1.36,Lo=1.34,Rs=.83,Ps=30,Cx=11.8,Rx=7.4,Fc=20.5,Px=24.5,Lx=.58,Dx=.011,Oc=.52,Ix=.19,Ux=3.2,Nx=5.4,Qi=40,Dn=1.04,Bc=[-1.26,0,1.26];function zx(){const i=document.createElement("canvas");i.width=512,i.height=112;const t=i.getContext("2d");t.fillStyle="#e9ecf0",t.fillRect(0,0,512,112);const e=t.createLinearGradient(0,0,0,112);e.addColorStop(0,"#f4f6f8"),e.addColorStop(.5,"#ebedf0"),e.addColorStop(1,"#d9dde3"),t.fillStyle=e,t.fillRect(4,4,504,104),t.strokeStyle="#1f2329",t.lineWidth=6,t.strokeRect(3,3,506,106),t.fillStyle="#0f3f96",t.fillRect(6,6,54,100),t.fillStyle="#ffffff",t.font='700 28px "Plus Jakarta Sans", Arial, sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText("TR",33,74),t.fillStyle="#16191e",t.font='800 68px "JetBrains Mono", "Arial Narrow", Arial, sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText("41 KRF 34",284,59),t.fillStyle="#b4bcc6",t.beginPath(),t.arc(76,20,4,0,Math.PI*2),t.arc(492,20,4,0,Math.PI*2),t.fill();const n=new Ri(i);return n.colorSpace=Se,n.anisotropy=4,n}function Fx(){const i=document.createElement("canvas");i.width=64,i.height=256;const t=i.getContext("2d"),e=t.createLinearGradient(0,0,0,256);e.addColorStop(0,"rgba(255, 240, 202, 0.52)"),e.addColorStop(.28,"rgba(255, 232, 186, 0.24)"),e.addColorStop(.68,"rgba(255, 224, 168, 0.06)"),e.addColorStop(1,"rgba(255, 220, 160, 0.0)"),t.fillStyle=e,t.fillRect(0,0,64,256);const n=new Ri(i);return n.colorSpace=Se,n}function Ox(i){if(!i)return null;if(Array.isArray(i)&&i.length>=3)return{outer:i,holes:[]};const t=i.outer||i.polygon||i.points||i.ring;if(!Array.isArray(t)||t.length<3)return null;const e=Array.isArray(i.holes)?i.holes:[];return{outer:t,holes:e,raw:i}}function Bx(i){const t=new Map,e=[];let n=1/0,s=-1/0,r=1/0,o=-1/0;const a=Array.isArray(i)?i:[];for(let l=0;l<a.length;l++){const c=Ox(a[l]);if(!c)continue;const{outer:h,holes:u}=c;let d=1/0,f=-1/0,g=1/0,x=-1/0;for(let L=0;L<h.length;L++){const _=h[L];!_||!Number.isFinite(_.x)||!Number.isFinite(_.z)||(_.x<d&&(d=_.x),_.x>f&&(f=_.x),_.z<g&&(g=_.z),_.z>x&&(x=_.z))}if(!Number.isFinite(d))continue;d<n&&(n=d),f>s&&(s=f),g<r&&(r=g),x>o&&(o=x);const m={id:e.length,outer:h,holes:u,minX:d,maxX:f,minZ:g,maxZ:x};e.push(m);const p=Math.floor((d-Dn)/Qi),S=Math.floor((f+Dn)/Qi),v=Math.floor((g-Dn)/Qi),y=Math.floor((x+Dn)/Qi);for(let L=p;L<=S;L++)for(let _=v;_<=y;_++){const C=`${L},${_}`;let D=t.get(C);D||(D=[],t.set(C,D)),D.push(m)}}return{grid:t,items:e,bounds:Number.isFinite(n)?{minX:n,maxX:s,minZ:r,maxZ:o}:{minX:-1500,maxX:1500,minZ:-1500,maxZ:1500}}}function kx(i,t,e,n,s,r){const o=s-e,a=r-n,l=o*o+a*a;if(l<1e-8)return{x:e,z:n,distSq:(i-e)**2+(t-n)**2};let c=((i-e)*o+(t-n)*a)/l;c<0?c=0:c>1&&(c=1);const h=e+o*c,u=n+a*c,d=i-h,f=t-u;return{x:h,z:u,distSq:d*d+f*f}}function Gx(i,t,e,n){const s=n.length;if(s<3)return null;let r=1/0,o=0,a=0;for(let g=0;g<s;g++){const x=n[g],m=n[(g+1)%s],p=kx(i,t,x.x,x.z,m.x,m.z);p.distSq<r&&(r=p.distSq,o=p.x,a=p.z)}const l=Hn(i,t,n),c=e*e;if(!l&&r>=c)return null;const h=Math.sqrt(r);let u=0,d=-1;h>1e-5&&(l?(u=(o-i)/h,d=(a-t)/h):(u=(i-o)/h,d=(t-a)/h));const f=l?h+e:e-h;return{nx:u,nz:d,penetration:f,inside:l}}function Ls(i){if(!i)return null;const t=i.x??i.closestPoint?.x??i.point?.x??i.position?.x,e=i.z??i.closestPoint?.z??i.point?.z??i.position?.z;if(!Number.isFinite(t)||!Number.isFinite(e))return null;let n=i.heading;if(!Number.isFinite(n)){const o=i.tangent?.x??i.dir?.x??i.direction?.x??i.segment?.dirX,a=i.tangent?.z??i.dir?.z??i.direction?.z??i.segment?.dirZ;Number.isFinite(o)&&Number.isFinite(a)&&(Math.abs(o)>1e-4||Math.abs(a)>1e-4)?n=Math.atan2(o,-a):n=0}const s=i.name||i.roadName||i.streetName||i.segment?.name||i.road?.name||"",r=Number.isFinite(i.height)?i.height:Number.isFinite(i.roadY)?i.roadY:Number.isFinite(i.segment?.layer)?i.segment.layer:void 0;return{x:t,z:e,heading:n,name:s,height:r}}function Hx(i){const t=Math.abs(i)*3.6;return i<-.6?"R":t<2.2?"N":t<22?"1":t<42?"2":t<64?"3":t<86?"4":"5"}function Vx(i,t,e){const n=new un,s=new un;n.add(s);const r=new ce(ln,ln,Yi,24);r.rotateZ(Math.PI/2);const o=new qt(r,i.tire);o.castShadow=!0,o.receiveShadow=!0,s.add(o),t.geometries.push(r);const a=new wi(ln-.045,.048,8,24);a.rotateY(Math.PI/2);for(const v of[-1,1]){const y=new qt(a,i.tire);y.position.x=v*(Yi*.5-.025),s.add(y)}t.geometries.push(a);const l=ln*.67,c=new ce(l,l,Yi+.012,20);c.rotateZ(Math.PI/2);const h=new qt(c,i.darkAlloy);s.add(h),t.geometries.push(c);const u=new wi(l,.019,8,24);u.rotateY(Math.PI/2);for(const v of[-1,1]){const y=new qt(u,i.alloy);y.position.x=v*(Yi*.5+.004),s.add(y)}t.geometries.push(u);const d=new ce(l*.78,l*.78,.04,16);d.rotateZ(Math.PI/2);const f=new qt(d,i.brakeDisc);f.position.x=0,s.add(f),t.geometries.push(d);const g=new fe(.026,l*.88,.042),x=new ce(.056,.062,Yi+.032,12);x.rotateZ(Math.PI/2);const m=new qt(x,i.alloy);s.add(m),t.geometries.push(g,x);for(const v of[-1,1])for(let y=0;y<5;y++){const L=y/5*Math.PI*2,_=new qt(g,i.alloy);_.position.set(v*(Yi*.5-.004),Math.cos(L)*(l*.45),Math.sin(L)*(l*.45)),_.rotation.x=L,s.add(_)}const p=new fe(.09,.14,.08),S=new qt(p,i.caliper);return S.position.set(0,.05,e?.14:-.14),n.add(S),t.geometries.push(p),{steerPivot:n,spinGroup:s}}function Wx(i){const t=new un;t.name="haci-osman-sedan";const e=new un;e.name="sedan-body",t.add(e);const n=zx(),s=Fx();i.textures.push(n,s);const r={paint:new Pl({color:10235693,metalness:.65,roughness:.24,clearcoat:.72,clearcoatRoughness:.14,envMapIntensity:1.25}),darkTrim:new Gt({color:1579551,metalness:.28,roughness:.68}),grille:new Gt({color:1118742,metalness:.42,roughness:.55}),chrome:new Gt({color:14278116,metalness:.92,roughness:.18}),glass:new Pl({color:988703,metalness:.85,roughness:.08,clearcoat:1,clearcoatRoughness:.05,transparent:!0,opacity:.88,envMapIntensity:1.5}),interior:new Gt({color:1841178,metalness:.1,roughness:.9}),tire:new Gt({color:1513499,metalness:.05,roughness:.92}),alloy:new Gt({color:13620702,metalness:.88,roughness:.22}),darkAlloy:new Gt({color:2237998,metalness:.7,roughness:.35}),brakeDisc:new Gt({color:7304574,metalness:.8,roughness:.38}),caliper:new Gt({color:11675685,metalness:.5,roughness:.35}),headlight:new Gt({color:16775398,emissive:16773580,emissiveIntensity:2.8,roughness:.12,metalness:.1}),drl:new Gt({color:16777215,emissive:16774360,emissiveIntensity:2.1,roughness:.15}),taillight:new Gt({color:8130580,emissive:16720418,emissiveIntensity:.7,roughness:.16,metalness:.2}),reverseLight:new Gt({color:14277856,emissive:16777215,emissiveIntensity:0,roughness:.18}),plate:new Gt({map:n,roughness:.42,metalness:.12}),beamCone:new Si({map:s,color:16773065,transparent:!0,opacity:.12,blending:Os,depthWrite:!1,side:tn})};i.materials.push(...Object.values(r));const o=(U,K,k,$,tt,rt,xt,ot=0,Z=0,Y=0,ct=!0)=>{const st=new fe(U,K,k),At=new qt(st,$);return At.position.set(tt,rt,xt),(ot||Z||Y)&&At.rotation.set(ot,Z,Y),At.castShadow=ct,At.receiveShadow=!0,e.add(At),i.geometries.push(st),At},a=new Qn;a.moveTo(-2.14,.28),a.lineTo(-2.2,.55),a.lineTo(-2.11,.91),a.quadraticCurveTo(-1.74,.99,-1.25,.98),a.lineTo(.86,.97),a.quadraticCurveTo(1.56,.9,2.02,.76),a.lineTo(2.2,.56),a.lineTo(2.16,.28),a.closePath();const l=jn*.5-.08,c=new fs(a,{depth:l*2,bevelEnabled:!0,bevelThickness:.08,bevelSize:.048,bevelSegments:4,curveSegments:14});c.translate(0,0,-l),c.rotateY(Math.PI/2);const h=new qt(c,r.paint);h.castShadow=!0,h.receiveShadow=!0,e.add(h),i.geometries.push(c),o(1.18,.045,1.15,r.paint,0,.91,-1.42,.12),o(jn-.22,.1,Ax-.42,r.darkTrim,0,.24,0,0,0,0,!1);for(const U of[-1,1]){o(.08,.09,2.1,r.darkTrim,U*(jn*.5-.02),.27,0),o(.025,.022,1.98,r.chrome,U*(jn*.5+.004),.35,0,0,0,0,!1),o(.032,.04,2.25,r.paint,U*(jn*.5-.005),.8,.05);for(const K of[Po,Lo]){const k=new ce(ln+.075,ln+.075,.3,18,1,!1,0,Math.PI);k.rotateZ(Math.PI/2);const $=new qt(k,r.grille);$.position.set(U*(Rs-.06),ln+.01,K),e.add($),i.geometries.push(k);const tt=new wi(ln+.075,.032,8,18,Math.PI);tt.rotateY(Math.PI/2);const rt=new qt(tt,r.paint);rt.position.set(U*(jn*.5-.012),ln+.01,K),e.add(rt),i.geometries.push(tt)}}const u=new Qn;u.moveTo(-1.38,.94),u.lineTo(-.8,1.38),u.quadraticCurveTo(-.38,1.43,.24,1.42),u.lineTo(.84,.95),u.closePath();const d=.66,f=new fs(u,{depth:d*2,bevelEnabled:!0,bevelThickness:.07,bevelSize:.04,bevelSegments:3,curveSegments:12});f.translate(0,0,-d),f.rotateY(Math.PI/2);const g=new qt(f,r.paint);g.castShadow=!0,g.receiveShadow=!0,e.add(g),i.geometries.push(f),o(1.24,.34,1.32,r.interior,0,1.12,.22,0,0,0,!1);const x=r.glass.clone();x.side=tn,i.materials.push(x);const m=new vn(1.3,.72),p=new qt(m,x);p.position.set(0,1.19,-.58),p.rotation.x=.91,e.add(p),i.geometries.push(m);const S=new vn(1.26,.68),v=new qt(S,x);v.position.set(0,1.17,1.12),v.rotation.x=-.92,e.add(v),i.geometries.push(S);const y=new Qn;y.moveTo(-1.14,.99),y.lineTo(-.74,1.33),y.lineTo(.2,1.32),y.lineTo(.7,.99),y.closePath();const L=new Vr(y);L.rotateY(Math.PI/2),i.geometries.push(L);for(const U of[-1,1]){const K=new qt(L,x);K.position.x=U*.742,e.add(K),o(.032,.36,.08,r.darkTrim,U*.745,1.15,.16,0,0,U*.08,!1),o(.024,.02,1.82,r.chrome,U*.752,.985,.22,0,0,0,!1);const k=U*.89;o(.11,.04,.055,r.darkTrim,U*.83,.96,-.58,0,0,0,!1),o(.18,.095,.115,r.paint,k+U*.05,.99,-.56),o(.03,.075,.085,r.chrome,k+U*.05,.99,-.505,0,0,0,!1),o(.035,.03,.16,r.chrome,U*(jn*.5+.008),.83,-.18,0,0,0,!1),o(.035,.03,.16,r.chrome,U*(jn*.5+.008),.84,.68,0,0,0,!1)}const _=new xn(.042,.14,4);_.scale(.55,1,2),_.rotateX(-.28);const C=new qt(_,r.darkTrim);C.position.set(0,1.49,.68),e.add(C),i.geometries.push(_),o(1.36,.04,.16,r.darkTrim,0,1.03,2.04,-.18),o(.96,.22,.08,r.grille,0,.56,-2.24,.08,0,0,!1),o(.92,.03,.09,r.chrome,0,.6,-2.255,0,0,0,!1);const D=new ce(.046,.046,.025,16);D.rotateX(Math.PI/2);const E=new qt(D,r.chrome);E.position.set(0,.6,-2.295),e.add(E),i.geometries.push(D),o(1.7,.07,.18,r.darkTrim,0,.26,-2.2),o(1.06,.09,.08,r.grille,0,.34,-2.225,0,0,0,!1);for(const U of[-1,1])o(.26,.12,.09,r.grille,U*.68,.37,-2.19,0,U*-.14,0,!1);o(1.62,.13,.16,r.darkTrim,0,.31,2.21);for(const U of[-1,1]){const K=new ce(.044,.048,.12,14);K.rotateX(Math.PI/2);const k=new qt(K,r.chrome);k.position.set(U*.56,.28,2.27),e.add(k),i.geometries.push(K)}const w=new vn(.52,.114),I=new qt(w,r.plate);I.position.set(0,.42,-2.288),I.rotation.y=Math.PI,e.add(I);const j=new qt(w,r.plate);j.position.set(0,.59,2.275),e.add(j),i.geometries.push(w);for(const U of[-1,1])o(.32,.1,.12,r.headlight,U*.65,.64,-2.205,.06,U*-.18,0,!1),o(.34,.022,.125,r.drl,U*.64,.585,-2.215,.06,U*-.18,0,!1);o(1.56,.055,.08,r.taillight,0,.8,2.225,0,0,0,!1);for(const U of[-1,1])o(.34,.105,.1,r.taillight,U*.65,.8,2.205,0,U*.16,0,!1),o(.14,.032,.085,r.reverseLight,U*.56,.725,2.215,0,0,0,!1);const B=[];for(const U of[-1,1]){const K=new nd(16773328,42,58,Math.PI/4.8,.68,1.45);K.position.set(U*.62,.66,-2.28),K.castShadow=!1;const k=new be;k.position.set(U*.45,-.35,-18),e.add(K),e.add(k),K.target=k,B.push({spot:K,target:k});const $=12.5,tt=new xn(2.35,$,18,1,!0);tt.translate(0,-$*.5,0),tt.rotateX(Math.PI/2);const rt=new qt(tt,r.beamCone);rt.position.set(U*.62,.62,-2.28),rt.rotation.x=-.09,rt.rotation.y=U*-.04,rt.renderOrder=4,e.add(rt),i.geometries.push(tt)}const F=[{x:-Rs,z:Po,front:!0},{x:Rs,z:Po,front:!0},{x:-Rs,z:Lo,front:!1},{x:Rs,z:Lo,front:!1}].map(({x:U,z:K,front:k})=>{const $=Vx(r,i,k);return $.steerPivot.position.set(U,ln,K),t.add($.steerPivot),{...$,front:k}});return{carRoot:t,bodyGroup:e,wheels:F,headlights:B,taillightMat:r.taillight,reverseLightMat:r.reverseLight}}function Xx({scene:i,camera:t,domElement:e,mapData:n,buildingColliders:s=[],spawnPos:r=null}){const o={geometries:[],materials:[],textures:[]},{carRoot:a,bodyGroup:l,wheels:c,taillightMat:h,reverseLightMat:u}=Wx(o);i.add(a);const d=Bx(s),f=n?.bounds||d.bounds,g=240,x={minX:(f?.minX??-1500)-g,maxX:(f?.maxX??1500)+g,minZ:(f?.minZ??-1500)-g,maxZ:(f?.maxZ??1500)+g},m=Ls(r||n?.getNearestRoad?.(0,0)),p=m?.x??0,S=m?.z??0,v=m?.heading??0,y=(Y,ct)=>{const st=n?.getRoadHeightAt?.(Y,ct);return Number.isFinite(st)?st:Wt.roadLocal},L=m?.height??y(p,S),_={x:p,y:L,z:S,heading:v,vx:0,vz:0,speed:0,speedKmh:0,steerAngle:0,wheelSpin:0,gear:"N",braking:!1,handbraking:!1,reversing:!1,colliding:!1,streetName:m?.name||"",cameraMode:0,pitch:0,roll:0,bodyBounce:0,accelSmoothed:0,latAccelSmoothed:0,vibPhase:0},C=e?new px(t,e):null;C&&(C.enabled=!1,C.enableDamping=!0,C.dampingFactor=.08,C.maxPolarAngle=Math.PI*.485,C.minDistance=6,C.maxDistance=420);const D=new H(p-Math.sin(v)*9,L+4.2,S+Math.cos(v)*9),E=new H(p,L+1.2,S);t.position.copy(D),t.lookAt(E);const w=new H,I=new H;let j=0;const B=new Set;function z(){a.position.set(_.x,_.y,_.z),a.rotation.y=-_.heading,l.rotation.x=_.pitch,l.rotation.z=_.roll,l.position.y=_.bodyBounce;for(let Y=0;Y<c.length;Y++){const ct=c[Y];ct.front&&(ct.steerPivot.rotation.y=-_.steerAngle),ct.spinGroup.rotation.x=_.wheelSpin}}function F(){const Y=Math.sin(_.heading),ct=-Math.cos(_.heading);let st=!1;for(let At=0;At<2;At++){B.clear();let wt=0,gt=0,Pt=0,mt=0,J=0;for(let R=0;R<Bc.length;R++){B.clear();const q=Bc[R],T=_.x+Y*q,nt=_.z+ct*q,it=Math.floor(T/Qi),X=Math.floor(nt/Qi);for(let A=-1;A<=1;A++)for(let b=-1;b<=1;b++){const M=d.grid.get(`${it+A},${X+b}`);if(M)for(let N=0;N<M.length;N++){const G=M[N];if(B.has(G.id)||(B.add(G.id),T+Dn<G.minX||T-Dn>G.maxX||nt+Dn<G.minZ||nt-Dn>G.maxZ))continue;const V=Gx(T,nt,Dn,G.outer);if(V){if(V.inside&&G.holes.length>0){let O=!1;for(let at=0;at<G.holes.length;at++)if(Hn(T,nt,G.holes[at])){O=!0;break}if(O)continue}V.penetration>Pt&&(Pt=V.penetration,mt=V.nx,J=V.nz),wt+=V.nx*V.penetration,gt+=V.nz*V.penetration,st=!0}}}}if(Pt>0){const R=Math.hypot(wt,gt),q=R>1e-5?wt/R:mt,T=R>1e-5?gt/R:J,nt=Math.min(Pt+.015,2.5);_.x+=q*nt,_.z+=T*nt;const it=_.vx*q+_.vz*T;it<0&&(_.vx-=it*q,_.vz-=it*T,_.vx*=.92,_.vz*=.92,At===0&&Math.abs(it)>2&&(_.bodyBounce+=Math.min(.05,Math.abs(it)*.004)))}else break}_.x<x.minX?(_.x=x.minX,_.vx<0&&(_.vx*=-.15)):_.x>x.maxX&&(_.x=x.maxX,_.vx>0&&(_.vx*=-.15)),_.z<x.minZ?(_.z=x.minZ,_.vz<0&&(_.vz*=-.15)):_.z>x.maxZ&&(_.z=x.maxZ,_.vz>0&&(_.vz*=-.15)),_.colliding=st}function U(Y){const ct=_.cameraMode,st=Math.sin(_.heading),At=-Math.cos(_.heading),wt=Math.abs(_.speed),gt=Math.min(1,wt/Ps);if(ct===3&&j!==3?C&&(C.enabled=!0,C.target.set(_.x,_.y+1.5,_.z),C.update()):ct!==3&&j===3&&(C&&(C.enabled=!1),D.copy(t.position),E.set(_.x,_.y+1.2,_.z)),j=ct,ct===3){C&&C.update();return}let Pt=54;if(ct===0){const mt=7.8+gt*2.2,J=3.15+gt*.45;w.set(_.x-st*mt,_.y+J,_.z-At*mt),I.set(_.x+st*(4.6+gt*3.5),_.y+1.15,_.z+At*(4.6+gt*3.5)),Pt=53+gt*11;const R=1-Math.exp(-6.2*Y),q=1-Math.exp(-10.5*Y);D.lerp(w,R),E.lerp(I,q),t.position.copy(D),t.lookAt(E)}else if(ct===1)w.set(_.x+st*1.18,_.y+1.06+_.bodyBounce*.4,_.z+At*1.18),I.set(_.x+st*22,_.y+.92,_.z+At*22),Pt=60+gt*10,D.copy(w),E.copy(I),t.position.copy(D),t.lookAt(E);else if(ct===2){w.set(_.x+st*2,_.y+52,_.z+At*2+18),I.set(_.x+st*5,_.y+.5,_.z+At*5),Pt=50+gt*4;const mt=1-Math.exp(-4.5*Y),J=1-Math.exp(-6.5*Y);D.lerp(w,mt),E.lerp(I,J),t.position.copy(D),t.lookAt(E)}Math.abs(t.fov-Pt)>.05&&(t.fov+=(Pt-t.fov)*(1-Math.exp(-5*Y)),t.updateProjectionMatrix())}let K=0;function k(Y,ct={}){const st=Math.min(Math.max(Y||.016,.001),.05),At=ct.forward?1:0,wt=ct.backward?1:0,gt=(ct.right?1:0)-(ct.left?1:0),Pt=!!ct.handbrake,mt=Math.sin(_.heading),J=-Math.cos(_.heading),R=Math.cos(_.heading),q=Math.sin(_.heading);let T=_.vx*mt+_.vz*J,nt=_.vx*R+_.vz*q;const it=T;let X=!1,A=!1;if(Pt)if(X=!0,Math.abs(T)>.15){const Ft=Px*st;T=Math.abs(T)<=Ft?0:T-Math.sign(T)*Ft}else T=0;else if(At&&!wt)if(T<-.5)X=!0,T+=Fc*st;else{const Ft=Math.max(0,T/Ps),te=1-.55*Ft*Ft;T+=Cx*te*st}else if(wt&&!At)T>.5?(X=!0,T-=Fc*st,T<0&&(T=0)):(A=!0,T-=Rx*st);else{const Ft=(Lx+Dx*Math.abs(T))*st;Math.abs(T)<=Ft?T=0:T-=Math.sign(T)*Ft}T>Ps&&(T=Ps),T<-10&&(T=-10),!Pt&&(At||wt)&&(T*=1-Math.min(.06,.008*Math.abs(T)*st));const b=Math.min(1,Math.abs(T)/Ps),M=Oc+(Ix-Oc)*Math.sqrt(b),N=gt*M,G=gt!==0?Ux:Nx;_.steerAngle+=(N-_.steerAngle)*(1-Math.exp(-G*st));const V=Math.min(1,Math.abs(T)/2.2),O=T>=-.05?1:-1,at=Pt&&Math.abs(T)>3?1.38:1,ft=_.steerAngle*(2.65-.55*b)*V*at*O;_.heading+=ft*st,_.heading>Math.PI?_.heading-=Math.PI*2:_.heading<-Math.PI&&(_.heading+=Math.PI*2),nt*=Math.exp(-(Pt?2.1:8.5)*st);const yt=Math.sin(_.heading),lt=-Math.cos(_.heading),bt=Math.cos(_.heading),Et=Math.sin(_.heading);_.vx=yt*T+bt*nt,_.vz=lt*T+Et*nt,_.x+=_.vx*st,_.z+=_.vz*st,F();const Mt=_.vx*yt+_.vz*lt;_.speed=Mt,_.speedKmh=Math.round(Math.abs(Mt)*3.6),_.braking=X||wt&&T>.2,_.handbraking=Pt,_.reversing=A||Mt<-.35,_.gear=Hx(Mt);const vt=y(_.x,_.z);_.y+=(vt-_.y)*(1-Math.exp(-12*st)),_.wheelSpin-=Mt/ln*st;const It=(Mt-it)/st,Bt=Math.max(-22,Math.min(16,It));_.accelSmoothed+=(Bt-_.accelSmoothed)*(1-Math.exp(-7.5*st));const kt=ft*Mt,W=Math.max(-18,Math.min(18,kt));_.latAccelSmoothed+=(W-_.latAccelSmoothed)*(1-Math.exp(-8.5*st));const Tt=_.accelSmoothed*.0028,dt=_.latAccelSmoothed*.0044;_.pitch+=(Tt-_.pitch)*(1-Math.exp(-9*st)),_.roll+=(dt-_.roll)*(1-Math.exp(-9*st)),_.vibPhase+=st*(10+Math.abs(Mt)*1.15);const _t=Math.abs(Mt)>.35?.006+b*.005:.0018,Dt=Math.sin(_.vibPhase)*_t;_.bodyBounce+=(Dt-_.bodyBounce)*(1-Math.exp(-18*st));const Lt=_.braking||_.handbraking||_.reversing?3.6:.7;if(h.emissiveIntensity+=(Lt-h.emissiveIntensity)*(1-Math.exp(-18*st)),u.emissiveIntensity=_.reversing?2.2:0,K+=st,K>=.18&&(n?.getNearestRoadName||n?.getNearestRoad)){K=0;const Ft=n?.getNearestRoad?Ls(n.getNearestRoad(_.x,_.z)):null,te=!Ft?.name&&n?.getNearestRoadName?n.getNearestRoadName(_.x,_.z):"";(Ft||te)&&(_.streetName=Ft?.name||te||"")}z(),U(st)}function $(Y){const ct=(Y%qi.length+qi.length)%qi.length;return _.cameraMode=ct,qi[ct]}function tt(){return $(_.cameraMode+1)}function rt(){return qi[_.cameraMode]||qi[0]}function xt(){const Y=Ls(n?.getNearestRoad?.(_.x,_.z))||Ls(r)||{x:0,z:0,heading:0,name:""};if(_.x=Y.x,_.z=Y.z,_.heading=Y.heading,_.y=Y.height??y(Y.x,Y.z),_.vx=0,_.vz=0,_.speed=0,_.speedKmh=0,_.steerAngle=0,_.gear="N",_.pitch=0,_.roll=0,_.bodyBounce=0,_.accelSmoothed=0,_.latAccelSmoothed=0,_.braking=!1,_.handbraking=!1,_.reversing=!1,_.colliding=!1,Y.name&&(_.streetName=Y.name),z(),_.cameraMode===3&&C)C.target.set(_.x,_.y+1.5,_.z),C.update();else{const ct=Math.sin(_.heading),st=-Math.cos(_.heading);D.set(_.x-ct*8.2,_.y+3.2,_.z-st*8.2),E.set(_.x+ct*4.5,_.y+1.15,_.z+st*4.5),t.position.copy(D),t.lookAt(E)}return Y}function ot(){return{x:_.x,y:_.y,z:_.z,heading:_.heading,speed:_.speed,speedKmh:_.speedKmh,gear:_.gear,braking:_.braking||_.handbraking,handbraking:_.handbraking,reversing:_.reversing,steerAngle:_.steerAngle,streetName:_.streetName,cameraMode:_.cameraMode,isMoving:Math.abs(_.speed)>.25,colliding:_.colliding}}function Z(){C&&C.dispose(),i.remove(a);for(const Y of o.geometries)Y.dispose();for(const Y of o.materials)Y.dispose();for(const Y of o.textures)Y.dispose()}return z(),{mesh:a,state:_,update:k,cycleCameraMode:tt,setCameraMode:$,resetToNearestRoad:xt,getCameraModeLabel:rt,getState:ot,dispose:Z}}const qx="Hacı Osman Mahallesi",Yx=108;function Ir(i,t){return i?Number.isFinite(i.x)&&Number.isFinite(i.z)?{x:i.x,z:i.z}:Number.isFinite(i.lat)&&Number.isFinite(i.lon)?t.latLonToLocal(i.lat,i.lon):Array.isArray(i)&&i.length>=2&&Number.isFinite(i[0])&&Number.isFinite(i[1])?t.latLonToLocal(i[0],i[1]):null:null}function Ur(i){return i?Array.isArray(i)?i:i.outer||i.points||i.polygon||i.nodes||i.coords||[]:[]}function Zx(i){const t=i.highway||i.type||i.tags?.highway||"";return t==="motorway"||t==="motorway_link"?10:t==="trunk"||t==="trunk_link"?9:t==="primary"||t==="primary_link"?8:t==="secondary"||t==="secondary_link"?7:t==="tertiary"||t==="tertiary_link"?6:t==="residential"||t==="unclassified"?4:t==="living_street"||t==="service"||t==="track"?3:1}function jx(i){const t=i.kind||i.type||i.tags?.leisure||i.tags?.landuse||i.tags?.natural||"";return/park|garden|grass|forest|wood|meadow|pitch|playground|recreation|green|orchard/.test(t)}function $x(i){const t=i.kind||i.type||i.tags?.natural||i.tags?.waterway||i.tags?.landuse||"";return/water|river|stream|reservoir|basin|lake|pond/.test(t)}function Kx(i,t){if(!i)return[];const e=Array.isArray(i)?i:i.outerRings||i.rings||[],n=[];for(const s of e){const r=Ur(s).map(o=>Ir(o,t)).filter(Boolean);r.length>=3&&n.push(r)}return n}function Jx(i,t,e,n){let s=1/0,r=-1/0,o=1/0,a=-1/0;const l=u=>{!u||!Number.isFinite(u.x)||!Number.isFinite(u.z)||(u.x<s&&(s=u.x),u.x>r&&(r=u.x),u.z<o&&(o=u.z),u.z>a&&(a=u.z))},c=i?.bounds;if(c){if(Number.isFinite(c.minX)&&Number.isFinite(c.maxX)&&Number.isFinite(c.minZ)&&Number.isFinite(c.maxZ))s=c.minX,r=c.maxX,o=c.minZ,a=c.maxZ;else if(Number.isFinite(c.minLat??c.south)&&Number.isFinite(c.maxLat??c.north)&&Number.isFinite(c.minLon??c.west)&&Number.isFinite(c.maxLon??c.east)){const u=c.minLat??c.south,d=c.maxLat??c.north,f=c.minLon??c.west,g=c.maxLon??c.east;l(n.latLonToLocal(u,f)),l(n.latLonToLocal(d,g))}}if(!Number.isFinite(s)&&t.length>0)for(const u of t)for(const d of u)l(d);if(!Number.isFinite(s)&&e?.bounds&&(s=e.bounds.minX??-1200,r=e.bounds.maxX??1200,o=e.bounds.minZ??-900,a=e.bounds.maxZ??900),!Number.isFinite(s))return{minX:-1200,maxX:1200,minZ:-900,maxZ:900};const h=180;return s=Math.max(-1800,s-h),r=Math.min(1800,r+h),o=Math.max(-1300,o-h),a=Math.min(1300,a+h),{minX:s,maxX:r,minZ:o,maxZ:a}}function wr(i,t,e,n){if(!(t.length<2)){i.beginPath(),i.moveTo(e(t[0].x),n(t[0].z));for(let s=1;s<t.length;s++)i.lineTo(e(t[s].x),n(t[s].z));i.closePath()}}function Qx({mapData:i,osmData:t,boundaryRings:e}={}){const n=new Uh,s={loadingScreen:document.getElementById("loading-screen"),loadingBarFill:document.getElementById("loading-bar-fill"),loadingStatus:document.getElementById("loading-status"),hud:document.getElementById("hud"),streetName:document.getElementById("hud-street-name"),meta:document.getElementById("hud-meta"),cameraMode:document.getElementById("hud-camera-mode"),minimapWrap:document.getElementById("minimap-wrap"),minimapCanvas:document.getElementById("minimap-canvas"),speed:document.getElementById("hud-speed"),gear:document.getElementById("hud-gear"),brake:document.getElementById("hud-brake"),speedBar:document.getElementById("hud-speed-bar"),toast:document.getElementById("hud-toast")},r=t?.roads||t?.highways||i?.roads||[],o=t?.buildings||i?.buildings||[],a=[...t?.areas||[],...t?.landuses||[],...t?.parks||[],...t?.water||[],...t?.waters||[],...i?.areas||[]],l=[];for(const ot of r){const Z=Ur(ot).map(Y=>Ir(Y,n)).filter(Boolean);Z.length>=2&&l.push({pts:Z,priority:Zx(ot),raw:ot})}l.sort((ot,Z)=>ot.priority-Z.priority);const c=[];for(const ot of o){const Z=Ur(ot).map(Y=>Ir(Y,n)).filter(Boolean);Z.length>=3&&c.push({pts:Z})}const h=[];for(const ot of a){const Z=Ur(ot).map(Y=>Ir(Y,n)).filter(Boolean);Z.length>=3&&h.push({pts:Z,water:$x(ot),park:jx(ot)})}const u=Kx(e||t?.boundaryRings,n),d=Jx(t,u,i,n),f=Math.max(100,d.maxX-d.minX),g=Math.max(100,d.maxZ-d.minZ),m=Math.min(1.6,1536/Math.max(f,g)),p=document.createElement("canvas");p.width=Math.max(512,Math.round(f*m)),p.height=Math.max(512,Math.round(g*m));const S=p.getContext("2d"),v=ot=>(ot-d.minX)*m,y=ot=>(ot-d.minZ)*m;if(S.fillStyle="#18151a",S.fillRect(0,0,p.width,p.height),u.length>0){S.save();for(const ot of u)wr(S,ot,v,y),S.fillStyle="rgba(244, 162, 97, 0.045)",S.fill();S.restore()}for(const ot of h)wr(S,ot.pts,v,y),ot.water?(S.fillStyle="rgba(72, 108, 138, 0.42)",S.fill()):ot.park?(S.fillStyle="rgba(92, 114, 72, 0.34)",S.fill()):(S.fillStyle="rgba(255, 240, 224, 0.03)",S.fill());S.fillStyle="rgba(218, 198, 180, 0.14)",S.strokeStyle="rgba(255, 240, 224, 0.08)",S.lineWidth=Math.max(.5,m*.55);for(const ot of c)wr(S,ot.pts,v,y),S.fill(),S.stroke();S.lineCap="round",S.lineJoin="round";for(const ot of l){const Z=ot.pts;S.beginPath(),S.moveTo(v(Z[0].x),y(Z[0].z));for(let Y=1;Y<Z.length;Y++)S.lineTo(v(Z[Y].x),y(Z[Y].z));if(ot.priority>=6){const Y=Math.max(2.6,(ot.priority>=8?8.2:6.2)*m*.72);S.strokeStyle="rgba(244, 162, 97, 0.76)",S.lineWidth=Y}else if(ot.priority>=3){const Y=Math.max(1.4,3.8*m*.72);S.strokeStyle="rgba(220, 212, 206, 0.36)",S.lineWidth=Y}else S.strokeStyle="rgba(186, 178, 172, 0.14)",S.lineWidth=Math.max(.75,1.4*m*.65);S.stroke()}if(u.length>0){S.save(),S.strokeStyle="rgba(244, 162, 97, 0.75)",S.lineWidth=Math.max(1.8,2.2*m),S.setLineDash([Math.max(5,7*m),Math.max(3,4.5*m)]);for(const ot of u)wr(S,ot,v,y),S.stroke();S.restore()}const L=s.minimapCanvas,_=L?L.getContext("2d"):null,C=200;if(L&&_){const ot=Math.min(window.devicePixelRatio||1,2);L.width=C*ot,L.height=C*ot,_.setTransform(ot,0,0,ot,0,0)}let D=-1,E="",w=null,I=null,j="",B=-1,z=null,F=!0;function U(ot){if(!_||!F)return;const Z=C,Y=Z*.5,ct=215,st=Y/ct;_.clearRect(0,0,Z,Z),_.save(),_.beginPath(),_.arc(Y,Y,Y-1,0,Math.PI*2),_.clip(),_.fillStyle="#18151a",_.fillRect(0,0,Z,Z);const At=v(ot.x),wt=y(ot.z),gt=ct*m;_.drawImage(p,At-gt,wt-gt,gt*2,gt*2,0,0,Z,Z);const Pt=_.createRadialGradient(Y,Y,Y*.58,Y,Y,Y);Pt.addColorStop(0,"rgba(18, 15, 18, 0)"),Pt.addColorStop(1,"rgba(18, 15, 18, 0.52)"),_.fillStyle=Pt,_.fillRect(0,0,Z,Z),_.strokeStyle="rgba(255, 240, 224, 0.08)",_.lineWidth=1,_.beginPath(),_.arc(Y,Y,Math.round(100*st),0,Math.PI*2),_.stroke(),_.save(),_.translate(Y,Y),_.rotate(ot.heading||0);const mt=46,J=_.createLinearGradient(0,-4,0,-mt);J.addColorStop(0,"rgba(255, 232, 180, 0.34)"),J.addColorStop(1,"rgba(255, 220, 150, 0.0)"),_.fillStyle=J,_.beginPath(),_.moveTo(0,-4),_.lineTo(-19,-mt),_.arc(0,0,mt,-Math.PI*.5-.39,-Math.PI*.5+.39),_.closePath(),_.fill(),_.shadowColor="rgba(0, 0, 0, 0.55)",_.shadowBlur=4,_.beginPath(),_.moveTo(0,-9),_.lineTo(6.8,7.2),_.lineTo(0,4.2),_.lineTo(-6.8,7.2),_.closePath();const R=_.createLinearGradient(0,-9,0,7);R.addColorStop(0,"#f4a261"),R.addColorStop(1,"#c83e37"),_.fillStyle=R,_.fill(),_.lineWidth=1.2,_.strokeStyle="rgba(255, 248, 238, 0.88)",_.stroke(),_.restore(),_.restore()}function K(ot,Z){if(!ot)return;const Y=Number.isFinite(ot.speedKmh)?Math.round(ot.speedKmh):Math.round(Math.abs(ot.speed||0)*3.6);s.speed&&Y!==D&&(D=Y,s.speed.textContent=String(Y));const ct=ot.gear||"N";s.gear&&ct!==E&&(E=ct,s.gear.textContent=ct);const st=!!(ot.braking||ot.handbraking);s.brake&&st!==w&&(w=st,s.brake.classList.toggle("active",st));const At=Math.min(100,Math.round(Y/Yx*100));s.speedBar&&At!==B&&(B=At,s.speedBar.style.width=`${At}%`);const wt=(ot.streetName||"").trim(),gt=wt.length>0?wt:qx;s.streetName&&gt!==I&&(I=gt,s.streetName.textContent=gt),s.cameraMode&&Z&&Z!==j&&(j=Z,s.cameraMode.textContent=Z),U(ot)}function k(){return F=!F,s.minimapWrap&&s.minimapWrap.classList.toggle("is-hidden",!F),F}function $(ot){s.toast&&(s.toast.textContent=ot,s.toast.classList.add("visible"),z&&clearTimeout(z),z=setTimeout(()=>{s.toast?.classList.remove("visible")},2200))}function tt(ot,Z){if(s.loadingBarFill){const Y=Math.max(0,Math.min(100,ot));s.loadingBarFill.style.width=`${Y}%`}s.loadingStatus&&Z&&(s.loadingStatus.textContent=Z)}function rt(){s.loadingScreen&&(s.loadingScreen.classList.add("is-hidden"),setTimeout(()=>{s.loadingScreen&&(s.loadingScreen.style.display="none")},650))}function xt(){s.hud&&(s.hud.classList.remove("hud-hidden"),s.hud.setAttribute("aria-hidden","false"))}return{update:K,toggleMinimap:k,showToast:$,setLoadingProgress:tt,hideLoading:rt,showHud:xt}}const ci=()=>new Promise(i=>requestAnimationFrame(()=>i()));function $n(i,t){const e=document.getElementById("loading-bar-fill"),n=document.getElementById("loading-status");e&&(e.style.width=`${Math.max(0,Math.min(100,i))}%`),n&&t&&(n.textContent=t)}async function tv(){const i=document.getElementById("scene-canvas");if(!i)throw new Error("Sahne canvas elemanı bulunamadı.");const t=new Vg({canvas:i,antialias:!0,powerPreference:"high-performance"});t.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),t.setSize(window.innerWidth,window.innerHeight);const e=new _h,n=new Ze(58,window.innerWidth/window.innerHeight,.25,6500);n.position.set(0,14,24),$n(8,"Gün batımı atmosferi hazırlanıyor…");const s=fx(t,e,n);await ci(),$n(18,"OpenStreetMap verileri indiriliyor…");const r=new Uh(mi.originLat,mi.originLon),[o,a]=await Promise.all([fetch(mi.osmUrl),Jg(mi.boundaryUrl,r).catch(E=>(console.warn("Mahalle sınırı yüklenemedi:",E),null))]);if(!o.ok)throw new Error(`OSM dosyası yüklenemedi (${o.status}): ${mi.osmUrl}`);const l=await o.text();$n(38,"Harita geometrileri ayrıştırılıyor…"),await ci();const c=Kg(l,r),h=a?.outerRings||c.boundaryRings||[];$n(52,"Prosedürel bina ve yol dokuları üretiliyor…"),await ci();const u=u_();$n(64,"Yollar, kaldırımlar ve arazi katmanları çiziliyor…"),await ci();const d=__({osmData:c,boundaryRings:h,textures:u,scene:e});$n(76,"Binalar, cepheler ve çatılar yükseltiliyor…"),await ci();const f=R_({osmData:c,textures:u,scene:e}),g=d.findSpawnPoint();$n(86,"Sokak lambaları, ağaçlar ve park halindeki araçlar ekleniyor…"),await ci();const x=$_({osmData:c,mapData:d,buildingColliders:f.colliders,spawnPos:g,scene:e});$n(94,"Araç ve sürüş fiziği hazırlanıyor…"),await ci();const m=Xx({scene:e,camera:n,domElement:i,mapData:d,buildingColliders:[...f.colliders,...x.colliders||[]],spawnPos:g}),p=Qx({mapData:d,osmData:c,boundaryRings:h}),S=document.getElementById("hud-meta");if(S){const E=f.stats?.extruded??c.buildings.length,w=c.roads.length;S.textContent=`${E} bina · ${w} yol · Gün Batımı`}const v={forward:!1,backward:!1,left:!1,right:!1,handbrake:!1};function y(E,w){const I=E.code;switch((I==="ArrowUp"||I==="ArrowDown"||I==="ArrowLeft"||I==="ArrowRight"||I==="Space")&&E.preventDefault(),I){case"KeyW":case"ArrowUp":v.forward=w;break;case"KeyS":case"ArrowDown":v.backward=w;break;case"KeyA":case"ArrowLeft":v.left=w;break;case"KeyD":case"ArrowRight":v.right=w;break;case"Space":v.handbrake=w;break;case"KeyC":w&&!E.repeat&&(m.cycleCameraMode(),p.showToast(`Kamera: ${m.getCameraModeLabel()}`));break;case"KeyR":w&&!E.repeat&&(m.resetToNearestRoad(),p.showToast("Araç en yakın yola sıfırlandı"));break;case"KeyM":w&&!E.repeat&&p.toggleMinimap();break}}window.addEventListener("keydown",E=>y(E,!0)),window.addEventListener("keyup",E=>y(E,!1)),window.addEventListener("blur",()=>{v.forward=!1,v.backward=!1,v.left=!1,v.right=!1,v.handbrake=!1}),window.addEventListener("resize",()=>{const E=window.innerWidth,w=window.innerHeight;n.aspect=E/w,n.updateProjectionMatrix(),t.setSize(E,w),s.resize(E,w)});const L={osm:c.stats,buildings:f.stats,props:x.stats,spawnPos:g};window.__CITY_APP__={scene:e,camera:n,renderer:t,atmosphere:s,mapData:d,osmData:c,buildingData:f,propsData:x,car:m,hud:p,stats:L,setCameraMode:E=>{m.setCameraMode(E),p.showToast(`Kamera: ${m.getCameraModeLabel()}`)},resetCar:()=>m.resetToNearestRoad(),setKeys:E=>Object.assign(v,E)},console.info("Hacı Osman Mahallesi 3D yüklendi:",L),m.update(.016,v),s.update(m.getState().position,0),s.composer.render(),p.setLoadingProgress(100,"Hazır!"),await new Promise(E=>setTimeout(E,250)),p.hideLoading(),p.showHud();let _=performance.now(),C=0;function D(E){requestAnimationFrame(D);const w=Math.min((E-_)/1e3,.05);_=E,C+=w,m.update(w,v);const I=m.getState();s.update(I.position,C),s.composer.render(),p.update(I,m.getCameraModeLabel())}requestAnimationFrame(D)}tv().catch(i=>{console.error("Uygulama başlatma hatası:",i);const t=document.getElementById("loading-status"),e=document.querySelector(".loading-title");e&&(e.textContent="Yükleme Hatası"),t&&(t.textContent=i?.message||String(i))});
