/* Midbar Dash (2.0), built by v2/games-src/midbar-dash/build.js (do not edit here). Includes three.js 0.160.0 (MIT, vendor/three-LICENSE.txt). */
(()=>{var Jc="160";var xp=0,qh=1,_p=2;var Io=1,Do=2,Ei=3,$i=0,Sn=1,At=2;var hi=0,Xi=1,Bt=2,Yh=3,Zh=4,vp=5,us=100,yp=101,Mp=102,$h=103,Jh=104,bp=200,Ep=201,Sp=202,wp=203,ac=204,oc=205,Tp=206,Ap=207,Rp=208,Cp=209,Pp=210,Lp=211,Ip=212,Dp=213,Up=214,Np=0,Op=1,Fp=2,ja=3,Bp=4,zp=5,Hp=6,kp=7,Uo=0,Gp=1,Vp=2,qi=0,Wp=1,Xp=2,qp=3,Yp=4,Zp=5,$p=6;var bd=300,js=301,Qs=302,lc=303,cc=304,No=306,Gn=1e3,ei=1001,hc=1002,yn=1003,Kh=1004;var El=1005;var Hn=1006,Jp=1007;var Fr=1008;var Yi=1009,Kp=1010,jp=1011,Kc=1012,Ed=1013,Vi=1014,Wi=1015,In=1016,Sd=1017,wd=1018,ps=1020,Qp=1021,ti=1023,em=1024,tm=1025,ms=1026,er=1027,nm=1028,Td=1029,im=1030,Ad=1031,Rd=1033,Sl=33776,wl=33777,Tl=33778,Al=33779,jh=35840,Qh=35841,eu=35842,tu=35843,Cd=36196,nu=37492,iu=37496,su=37808,ru=37809,au=37810,ou=37811,lu=37812,cu=37813,hu=37814,uu=37815,du=37816,fu=37817,pu=37818,mu=37819,gu=37820,xu=37821,Rl=36492,_u=36494,vu=36495,sm=36283,yu=36284,Mu=36285,bu=36286;var Qa=2300,eo=2301,Cl=2302,Eu=2400,Su=2401,wu=2402;var Pd=3e3,gs=3001,rm=3200,Oo=3201,Fo=0,am=1,kn="",Vt="srgb",Ai="srgb-linear",jc="display-p3",Bo="display-p3-linear",to="linear",bt="srgb",no="rec709",io="p3";var As=7680;var Tu=519,om=512,lm=513,cm=514,Ld=515,hm=516,um=517,dm=518,fm=519,uc=35044;var Au="300 es",dc=1035,Ti=2e3,so=2001,Ji=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Pl=Math.PI/180,fc=180/Math.PI;function Zi(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]+"-"+un[e&255]+un[e>>8&255]+"-"+un[e>>16&15|64]+un[e>>24&255]+"-"+un[t&63|128]+un[t>>8&255]+"-"+un[t>>16&255]+un[t>>24&255]+un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]).toLowerCase()}function en(n,e,t){return Math.max(e,Math.min(t,n))}function pm(n,e){return(n%e+e)%e}function Ll(n,e,t){return(1-t)*n+t*e}function Ru(n){return(n&n-1)===0&&n!==0}function pc(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function wi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function gt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ae=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(en(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},st=class n{constructor(e,t,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],x=i[8],g=s[0],m=s[3],p=s[6],v=s[1],y=s[4],A=s[7],I=s[2],P=s[5],L=s[8];return r[0]=a*g+o*v+l*I,r[3]=a*m+o*y+l*P,r[6]=a*p+o*A+l*L,r[1]=c*g+h*v+u*I,r[4]=c*m+h*y+u*P,r[7]=c*p+h*A+u*L,r[2]=d*g+f*v+x*I,r[5]=d*m+f*y+x*P,r[8]=d*p+f*A+x*L,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,x=t*u+i*d+s*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/x;return e[0]=u*g,e[1]=(s*c-h*i)*g,e[2]=(o*i-s*a)*g,e[3]=d*g,e[4]=(h*t-s*l)*g,e[5]=(s*r-o*t)*g,e[6]=f*g,e[7]=(i*l-c*t)*g,e[8]=(a*t-i*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Il.makeScale(e,t)),this}rotate(e){return this.premultiply(Il.makeRotation(-e)),this}translate(e,t){return this.premultiply(Il.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Il=new st;function Id(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ro(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function mm(){let n=ro("canvas");return n.style.display="block",n}var Cu={};function Dr(n){n in Cu||(Cu[n]=!0,console.warn(n))}var Pu=new st().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Lu=new st().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Sa={[Ai]:{transfer:to,primaries:no,toReference:n=>n,fromReference:n=>n},[Vt]:{transfer:bt,primaries:no,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[Bo]:{transfer:to,primaries:io,toReference:n=>n.applyMatrix3(Lu),fromReference:n=>n.applyMatrix3(Pu)},[jc]:{transfer:bt,primaries:io,toReference:n=>n.convertSRGBToLinear().applyMatrix3(Lu),fromReference:n=>n.applyMatrix3(Pu).convertLinearToSRGB()}},gm=new Set([Ai,Bo]),mt={enabled:!0,_workingColorSpace:Ai,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!gm.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;let i=Sa[e].toReference,s=Sa[t].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return Sa[n].primaries},getTransfer:function(n){return n===kn?to:Sa[n].transfer}};function Js(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Dl(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Rs,ao=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Rs===void 0&&(Rs=ro("canvas")),Rs.width=e.width,Rs.height=e.height;let i=Rs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Rs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ro("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Js(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Js(t[i]/255)*255):t[i]=Js(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},xm=0,oo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:xm++}),this.uuid=Zi(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ul(s[a].image)):r.push(Ul(s[a]))}else r=Ul(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Ul(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ao.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var _m=0,Vn=class n extends Ji{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ei,s=ei,r=Hn,a=Fr,o=ti,l=Yi,c=n.DEFAULT_ANISOTROPY,h=kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_m++}),this.uuid=Zi(),this.name="",this.source=new oo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Dr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===gs?Vt:kn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==bd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Gn:e.x=e.x-Math.floor(e.x);break;case ei:e.x=e.x<0?0:1;break;case hc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Gn:e.y=e.y-Math.floor(e.y);break;case ei:e.y=e.y<0?0:1;break;case hc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Dr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Vt?gs:Pd}set encoding(e){Dr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===gs?Vt:kn}};Vn.DEFAULT_IMAGE=null;Vn.DEFAULT_MAPPING=bd;Vn.DEFAULT_ANISOTROPY=1;var Tt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],x=l[9],g=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(x+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,A=(f+1)/2,I=(p+1)/2,P=(h+d)/4,L=(u+g)/4,F=(x+m)/4;return y>A&&y>I?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=P/i,r=L/i):A>I?A<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(A),i=P/s,r=F/s):I<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),i=L/r,s=F/r),this.set(i,s,r,t),this}let v=Math.sqrt((m-x)*(m-x)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-x)/v,this.y=(u-g)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+p-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},mc=class extends Ji{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Tt(0,0,e,t),this.scissorTest=!1,this.viewport=new Tt(0,0,e,t);let s={width:e,height:t,depth:1};i.encoding!==void 0&&(Dr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===gs?Vt:kn),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Hn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new Vn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,t,i=1){(this.width!==e||this.height!==t||this.depth!==i)&&(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new oo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},tn=class extends mc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},lo=class extends Vn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var gc=class extends Vn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ki=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],f=r[a+1],x=r[a+2],g=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=x,e[t+3]=g;return}if(u!==g||l!==d||c!==f||h!==x){let m=1-o,p=l*d+c*f+h*x+u*g,v=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let I=Math.sqrt(y),P=Math.atan2(I,p*v);m=Math.sin(m*P)/I,o=Math.sin(o*P)/I}let A=o*v;if(l=l*m+d*A,c=c*m+f*A,h=h*m+x*A,u=u*m+g*A,m===1-o){let I=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=I,c*=I,h*=I,u*=I}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],d=r[a+1],f=r[a+2],x=r[a+3];return e[t]=o*x+h*u+l*f-c*d,e[t+1]=l*x+h*d+c*u-o*f,e[t+2]=c*x+h*f+o*d-l*u,e[t+3]=h*x-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),d=l(i/2),f=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*x,this._y=c*f*u-d*h*x,this._z=c*h*x+d*f*u,this._w=c*h*u-d*f*x;break;case"YXZ":this._x=d*h*u+c*f*x,this._y=c*f*u-d*h*x,this._z=c*h*x-d*f*u,this._w=c*h*u+d*f*x;break;case"ZXY":this._x=d*h*u-c*f*x,this._y=c*f*u+d*h*x,this._z=c*h*x+d*f*u,this._w=c*h*u-d*f*x;break;case"ZYX":this._x=d*h*u-c*f*x,this._y=c*f*u+d*h*x,this._z=c*h*x-d*f*u,this._w=c*h*u+d*f*x;break;case"YZX":this._x=d*h*u+c*f*x,this._y=c*f*u+d*h*x,this._z=c*h*x-d*f*u,this._w=c*h*u-d*f*x;break;case"XZY":this._x=d*h*u-c*f*x,this._y=c*f*u-d*h*x,this._z=c*h*x+d*f*u,this._w=c*h*u+d*f*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(en(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*i+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(s),i*Math.sin(r),i*Math.cos(r),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Iu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Iu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),u=2*(r*i-a*t);return this.x=t+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Nl.copy(this).projectOnVector(e),this.sub(Nl)}reflect(e){return this.sub(Nl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(en(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(t),this.y=i*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Nl=new R,Iu=new Ki,Ri=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Kn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Kn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Kn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Kn):Kn.fromBufferAttribute(r,a),Kn.applyMatrix4(e.matrixWorld),this.expandByPoint(Kn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),wa.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),wa.copy(i.boundingBox)),wa.applyMatrix4(e.matrixWorld),this.union(wa)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Kn),Kn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Er),Ta.subVectors(this.max,Er),Cs.subVectors(e.a,Er),Ps.subVectors(e.b,Er),Ls.subVectors(e.c,Er),Bi.subVectors(Ps,Cs),zi.subVectors(Ls,Ps),as.subVectors(Cs,Ls);let t=[0,-Bi.z,Bi.y,0,-zi.z,zi.y,0,-as.z,as.y,Bi.z,0,-Bi.x,zi.z,0,-zi.x,as.z,0,-as.x,-Bi.y,Bi.x,0,-zi.y,zi.x,0,-as.y,as.x,0];return!Ol(t,Cs,Ps,Ls,Ta)||(t=[1,0,0,0,1,0,0,0,1],!Ol(t,Cs,Ps,Ls,Ta))?!1:(Aa.crossVectors(Bi,zi),t=[Aa.x,Aa.y,Aa.z],Ol(t,Cs,Ps,Ls,Ta))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Kn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Kn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(_i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},_i=[new R,new R,new R,new R,new R,new R,new R,new R],Kn=new R,wa=new Ri,Cs=new R,Ps=new R,Ls=new R,Bi=new R,zi=new R,as=new R,Er=new R,Ta=new R,Aa=new R,os=new R;function Ol(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){os.fromArray(n,r);let o=s.x*Math.abs(os.x)+s.y*Math.abs(os.y)+s.z*Math.abs(os.z),l=e.dot(os),c=t.dot(os),h=i.dot(os);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var vm=new Ri,Sr=new R,Fl=new R,xs=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):vm.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Sr.subVectors(e,this.center);let t=Sr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Sr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Fl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Sr.copy(e.center).add(Fl)),this.expandByPoint(Sr.copy(e.center).sub(Fl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},vi=new R,Bl=new R,Ra=new R,Hi=new R,zl=new R,Ca=new R,Hl=new R,xc=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,vi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=vi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(vi.copy(this.origin).addScaledVector(this.direction,t),vi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Bl.copy(e).add(t).multiplyScalar(.5),Ra.copy(t).sub(e).normalize(),Hi.copy(this.origin).sub(Bl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ra),o=Hi.dot(this.direction),l=-Hi.dot(Ra),c=Hi.lengthSq(),h=Math.abs(1-a*a),u,d,f,x;if(h>0)if(u=a*l-o,d=a*o-l,x=r*h,u>=0)if(d>=-x)if(d<=x){let g=1/h;u*=g,d*=g,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-x?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=x?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Bl).addScaledVector(Ra,d),f}intersectSphere(e,t){vi.subVectors(e.center,this.origin);let i=vi.dot(this.direction),s=vi.dot(vi)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,vi)!==null}intersectTriangle(e,t,i,s,r){zl.subVectors(t,e),Ca.subVectors(i,e),Hl.crossVectors(zl,Ca);let a=this.direction.dot(Hl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Hi.subVectors(this.origin,e);let l=o*this.direction.dot(Ca.crossVectors(Hi,Ca));if(l<0)return null;let c=o*this.direction.dot(zl.cross(Hi));if(c<0||l+c>a)return null;let h=-o*Hi.dot(Hl);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Rt=class n{constructor(e,t,i,s,r,a,o,l,c,h,u,d,f,x,g,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,u,d,f,x,g,m)}set(e,t,i,s,r,a,o,l,c,h,u,d,f,x,g,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=x,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Is.setFromMatrixColumn(e,0).length(),r=1/Is.setFromMatrixColumn(e,1).length(),a=1/Is.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,x=o*h,g=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+x*c,t[5]=d-g*c,t[9]=-o*l,t[2]=g-d*c,t[6]=x+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,x=c*h,g=c*u;t[0]=d+g*o,t[4]=x*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-x,t[6]=g+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,x=c*h,g=c*u;t[0]=d-g*o,t[4]=-a*u,t[8]=x+f*o,t[1]=f+x*o,t[5]=a*h,t[9]=g-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,x=o*h,g=o*u;t[0]=l*h,t[4]=x*c-f,t[8]=d*c+g,t[1]=l*u,t[5]=g*c+d,t[9]=f*c-x,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,x=o*l,g=o*c;t[0]=l*h,t[4]=g-d*u,t[8]=x*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+x,t[10]=d-g*u}else if(e.order==="XZY"){let d=a*l,f=a*c,x=o*l,g=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+g,t[5]=a*h,t[9]=f*u-x,t[2]=x*u-f,t[6]=o*h,t[10]=g*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ym,e,Mm)}lookAt(e,t,i){let s=this.elements;return Pn.subVectors(e,t),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),ki.crossVectors(i,Pn),ki.lengthSq()===0&&(Math.abs(i.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),ki.crossVectors(i,Pn)),ki.normalize(),Pa.crossVectors(Pn,ki),s[0]=ki.x,s[4]=Pa.x,s[8]=Pn.x,s[1]=ki.y,s[5]=Pa.y,s[9]=Pn.y,s[2]=ki.z,s[6]=Pa.z,s[10]=Pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],x=i[2],g=i[6],m=i[10],p=i[14],v=i[3],y=i[7],A=i[11],I=i[15],P=s[0],L=s[4],F=s[8],b=s[12],w=s[1],V=s[5],q=s[9],he=s[13],U=s[2],B=s[6],Y=s[10],ee=s[14],K=s[3],J=s[7],re=s[11],ce=s[15];return r[0]=a*P+o*w+l*U+c*K,r[4]=a*L+o*V+l*B+c*J,r[8]=a*F+o*q+l*Y+c*re,r[12]=a*b+o*he+l*ee+c*ce,r[1]=h*P+u*w+d*U+f*K,r[5]=h*L+u*V+d*B+f*J,r[9]=h*F+u*q+d*Y+f*re,r[13]=h*b+u*he+d*ee+f*ce,r[2]=x*P+g*w+m*U+p*K,r[6]=x*L+g*V+m*B+p*J,r[10]=x*F+g*q+m*Y+p*re,r[14]=x*b+g*he+m*ee+p*ce,r[3]=v*P+y*w+A*U+I*K,r[7]=v*L+y*V+A*B+I*J,r[11]=v*F+y*q+A*Y+I*re,r[15]=v*b+y*he+A*ee+I*ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],x=e[3],g=e[7],m=e[11],p=e[15];return x*(+r*l*u-s*c*u-r*o*d+i*c*d+s*o*f-i*l*f)+g*(+t*l*f-t*c*d+r*a*d-s*a*f+s*c*h-r*l*h)+m*(+t*c*u-t*o*f-r*a*u+i*a*f+r*o*h-i*c*h)+p*(-s*o*h-t*l*u+t*o*d+s*a*u-i*a*d+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],x=e[12],g=e[13],m=e[14],p=e[15],v=u*m*c-g*d*c+g*l*f-o*m*f-u*l*p+o*d*p,y=x*d*c-h*m*c-x*l*f+a*m*f+h*l*p-a*d*p,A=h*g*c-x*u*c+x*o*f-a*g*f-h*o*p+a*u*p,I=x*u*l-h*g*l-x*o*d+a*g*d+h*o*m-a*u*m,P=t*v+i*y+s*A+r*I;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/P;return e[0]=v*L,e[1]=(g*d*r-u*m*r-g*s*f+i*m*f+u*s*p-i*d*p)*L,e[2]=(o*m*r-g*l*r+g*s*c-i*m*c-o*s*p+i*l*p)*L,e[3]=(u*l*r-o*d*r-u*s*c+i*d*c+o*s*f-i*l*f)*L,e[4]=y*L,e[5]=(h*m*r-x*d*r+x*s*f-t*m*f-h*s*p+t*d*p)*L,e[6]=(x*l*r-a*m*r-x*s*c+t*m*c+a*s*p-t*l*p)*L,e[7]=(a*d*r-h*l*r+h*s*c-t*d*c-a*s*f+t*l*f)*L,e[8]=A*L,e[9]=(x*u*r-h*g*r-x*i*f+t*g*f+h*i*p-t*u*p)*L,e[10]=(a*g*r-x*o*r+x*i*c-t*g*c-a*i*p+t*o*p)*L,e[11]=(h*o*r-a*u*r-h*i*c+t*u*c+a*i*f-t*o*f)*L,e[12]=I*L,e[13]=(h*g*s-x*u*s+x*i*d-t*g*d-h*i*m+t*u*m)*L,e[14]=(x*o*s-a*g*s-x*i*l+t*g*l+a*i*m-t*o*m)*L,e[15]=(a*u*s-h*o*s+h*i*l-t*u*l-a*i*d+t*o*d)*L,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,x=r*u,g=a*h,m=a*u,p=o*u,v=l*c,y=l*h,A=l*u,I=i.x,P=i.y,L=i.z;return s[0]=(1-(g+p))*I,s[1]=(f+A)*I,s[2]=(x-y)*I,s[3]=0,s[4]=(f-A)*P,s[5]=(1-(d+p))*P,s[6]=(m+v)*P,s[7]=0,s[8]=(x+y)*L,s[9]=(m-v)*L,s[10]=(1-(d+g))*L,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Is.set(s[0],s[1],s[2]).length(),a=Is.set(s[4],s[5],s[6]).length(),o=Is.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],jn.copy(this);let c=1/r,h=1/a,u=1/o;return jn.elements[0]*=c,jn.elements[1]*=c,jn.elements[2]*=c,jn.elements[4]*=h,jn.elements[5]*=h,jn.elements[6]*=h,jn.elements[8]*=u,jn.elements[9]*=u,jn.elements[10]*=u,t.setFromRotationMatrix(jn),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=Ti){let l=this.elements,c=2*r/(t-e),h=2*r/(i-s),u=(t+e)/(t-e),d=(i+s)/(i-s),f,x;if(o===Ti)f=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===so)f=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Ti){let l=this.elements,c=1/(t-e),h=1/(i-s),u=1/(a-r),d=(t+e)*c,f=(i+s)*h,x,g;if(o===Ti)x=(a+r)*u,g=-2*u;else if(o===so)x=r*u,g=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=g,l[14]=-x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Is=new R,jn=new Rt,ym=new R(0,0,0),Mm=new R(1,1,1),ki=new R,Pa=new R,Pn=new R,Du=new Rt,Uu=new Ki,co=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(en(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-en(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(en(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-en(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(en(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-en(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Du.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Du,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Uu.setFromEuler(this),this.setFromQuaternion(Uu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};co.DEFAULT_ORDER="XYZ";var ho=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},bm=0,Nu=new R,Ds=new Ki,yi=new Rt,La=new R,wr=new R,Em=new R,Sm=new Ki,Ou=new R(1,0,0),Fu=new R(0,1,0),Bu=new R(0,0,1),wm={type:"added"},Tm={type:"removed"},Qt=class n extends Ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bm++}),this.uuid=Zi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new R,t=new co,i=new Ki,s=new R(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Rt},normalMatrix:{value:new st}}),this.matrix=new Rt,this.matrixWorld=new Rt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ho,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ds.setFromAxisAngle(e,t),this.quaternion.multiply(Ds),this}rotateOnWorldAxis(e,t){return Ds.setFromAxisAngle(e,t),this.quaternion.premultiply(Ds),this}rotateX(e){return this.rotateOnAxis(Ou,e)}rotateY(e){return this.rotateOnAxis(Fu,e)}rotateZ(e){return this.rotateOnAxis(Bu,e)}translateOnAxis(e,t){return Nu.copy(e).applyQuaternion(this.quaternion),this.position.add(Nu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ou,e)}translateY(e){return this.translateOnAxis(Fu,e)}translateZ(e){return this.translateOnAxis(Bu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(yi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?La.copy(e):La.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yi.lookAt(wr,La,this.up):yi.lookAt(La,wr,this.up),this.quaternion.setFromRotationMatrix(yi),s&&(yi.extractRotation(s.matrixWorld),Ds.setFromRotationMatrix(yi),this.quaternion.premultiply(Ds.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(wm)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Tm)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),yi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),yi.multiply(e.parent.matrixWorld)),e.applyMatrix4(yi),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,e,Em),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,Sm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++){let r=t[i];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),x=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),x.length>0&&(i.nodes=x)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Qt.DEFAULT_UP=new R(0,1,0);Qt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Qn=new R,Mi=new R,kl=new R,bi=new R,Us=new R,Ns=new R,zu=new R,Gl=new R,Vl=new R,Wl=new R,Ia=!1,fs=class n{constructor(e=new R,t=new R,i=new R){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Qn.subVectors(e,t),s.cross(Qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Qn.subVectors(s,t),Mi.subVectors(i,t),kl.subVectors(e,t);let a=Qn.dot(Qn),o=Qn.dot(Mi),l=Qn.dot(kl),c=Mi.dot(Mi),h=Mi.dot(kl),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,x=(a*h-o*l)*d;return r.set(1-f-x,x,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,bi)===null?!1:bi.x>=0&&bi.y>=0&&bi.x+bi.y<=1}static getUV(e,t,i,s,r,a,o,l){return Ia===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Ia=!0),this.getInterpolation(e,t,i,s,r,a,o,l)}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,bi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,bi.x),l.addScaledVector(a,bi.y),l.addScaledVector(o,bi.z),l)}static isFrontFacing(e,t,i,s){return Qn.subVectors(i,t),Mi.subVectors(e,t),Qn.cross(Mi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Qn.subVectors(this.c,this.b),Mi.subVectors(this.a,this.b),Qn.cross(Mi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,i,s,r){return Ia===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Ia=!0),n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Us.subVectors(s,i),Ns.subVectors(r,i),Gl.subVectors(e,i);let l=Us.dot(Gl),c=Ns.dot(Gl);if(l<=0&&c<=0)return t.copy(i);Vl.subVectors(e,s);let h=Us.dot(Vl),u=Ns.dot(Vl);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(i).addScaledVector(Us,a);Wl.subVectors(e,r);let f=Us.dot(Wl),x=Ns.dot(Wl);if(x>=0&&f<=x)return t.copy(r);let g=f*c-l*x;if(g<=0&&c>=0&&x<=0)return o=c/(c-x),t.copy(i).addScaledVector(Ns,o);let m=h*x-f*u;if(m<=0&&u-h>=0&&f-x>=0)return zu.subVectors(r,s),o=(u-h)/(u-h+(f-x)),t.copy(s).addScaledVector(zu,o);let p=1/(m+g+d);return a=g*p,o=d*p,t.copy(i).addScaledVector(Us,a).addScaledVector(Ns,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Dd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gi={h:0,s:0,l:0},Da={h:0,s:0,l:0};function Xl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var j=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=mt.workingColorSpace){return this.r=e,this.g=t,this.b=i,mt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=mt.workingColorSpace){if(e=pm(e,1),t=en(t,0,1),i=en(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Xl(a,r,e+1/3),this.g=Xl(a,r,e),this.b=Xl(a,r,e-1/3)}return mt.toWorkingColorSpace(this,s),this}setStyle(e,t=Vt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vt){let i=Dd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Js(e.r),this.g=Js(e.g),this.b=Js(e.b),this}copyLinearToSRGB(e){return this.r=Dl(e.r),this.g=Dl(e.g),this.b=Dl(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vt){return mt.fromWorkingColorSpace(dn.copy(this),e),Math.round(en(dn.r*255,0,255))*65536+Math.round(en(dn.g*255,0,255))*256+Math.round(en(dn.b*255,0,255))}getHexString(e=Vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.fromWorkingColorSpace(dn.copy(this),t);let i=dn.r,s=dn.g,r=dn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=mt.workingColorSpace){return mt.fromWorkingColorSpace(dn.copy(this),t),e.r=dn.r,e.g=dn.g,e.b=dn.b,e}getStyle(e=Vt){mt.fromWorkingColorSpace(dn.copy(this),e);let t=dn.r,i=dn.g,s=dn.b;return e!==Vt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Gi),this.setHSL(Gi.h+e,Gi.s+t,Gi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Gi),e.getHSL(Da);let i=Ll(Gi.h,Da.h,t),s=Ll(Gi.s,Da.s,t),r=Ll(Gi.l,Da.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},dn=new j;j.NAMES=Dd;var Am=0,ui=class extends Ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=Zi(),this.name="",this.type="Material",this.blending=Xi,this.side=$i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ac,this.blendDst=oc,this.blendEquation=us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new j(0,0,0),this.blendAlpha=0,this.depthFunc=ja,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Tu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=As,this.stencilZFail=As,this.stencilZPass=As,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Xi&&(i.blending=this.blending),this.side!==$i&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ac&&(i.blendSrc=this.blendSrc),this.blendDst!==oc&&(i.blendDst=this.blendDst),this.blendEquation!==us&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ja&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Tu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==As&&(i.stencilFail=this.stencilFail),this.stencilZFail!==As&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==As&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ft=class extends ui{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new j(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Uo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var kt=new R,Ua=new ae,Wt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=uc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Wi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ua.fromBufferAttribute(this,t),Ua.applyMatrix3(e),this.setXY(t,Ua.x,Ua.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix3(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=wi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=gt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=wi(t,this.array)),t}setX(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=wi(t,this.array)),t}setY(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=wi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=wi(t,this.array)),t}setW(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),i=gt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),i=gt(i,this.array),s=gt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),i=gt(i,this.array),s=gt(s,this.array),r=gt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==uc&&(e.usage=this.usage),e}};var uo=class extends Wt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var fo=class extends Wt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var tt=class extends Wt{constructor(e,t,i){super(new Float32Array(e),t,i)}};var Rm=0,zn=new Rt,ql=new Qt,Os=new R,Ln=new Ri,Tr=new Ri,jt=new R,Lt=class n extends Ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rm++}),this.uuid=Zi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Id(e)?fo:uo)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new st().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return zn.makeRotationFromQuaternion(e),this.applyMatrix4(zn),this}rotateX(e){return zn.makeRotationX(e),this.applyMatrix4(zn),this}rotateY(e){return zn.makeRotationY(e),this.applyMatrix4(zn),this}rotateZ(e){return zn.makeRotationZ(e),this.applyMatrix4(zn),this}translate(e,t,i){return zn.makeTranslation(e,t,i),this.applyMatrix4(zn),this}scale(e,t,i){return zn.makeScale(e,t,i),this.applyMatrix4(zn),this}lookAt(e){return ql.lookAt(e),ql.updateMatrix(),this.applyMatrix4(ql.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Os).negate(),this.translate(Os.x,Os.y,Os.z),this}setFromPoints(e){let t=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new tt(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ri);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Ln.setFromBufferAttribute(r),this.morphTargetsRelative?(jt.addVectors(this.boundingBox.min,Ln.min),this.boundingBox.expandByPoint(jt),jt.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(jt)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new R,1/0);return}if(e){let i=this.boundingSphere.center;if(Ln.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Tr.setFromBufferAttribute(o),this.morphTargetsRelative?(jt.addVectors(Ln.min,Tr.min),Ln.expandByPoint(jt),jt.addVectors(Ln.max,Tr.max),Ln.expandByPoint(jt)):(Ln.expandByPoint(Tr.min),Ln.expandByPoint(Tr.max))}Ln.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)jt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(jt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)jt.fromBufferAttribute(o,c),l&&(Os.fromBufferAttribute(e,c),jt.add(Os)),s=Math.max(s,i.distanceToSquared(jt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.array,s=t.position.array,r=t.normal.array,a=t.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Wt(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let w=0;w<o;w++)c[w]=new R,h[w]=new R;let u=new R,d=new R,f=new R,x=new ae,g=new ae,m=new ae,p=new R,v=new R;function y(w,V,q){u.fromArray(s,w*3),d.fromArray(s,V*3),f.fromArray(s,q*3),x.fromArray(a,w*2),g.fromArray(a,V*2),m.fromArray(a,q*2),d.sub(u),f.sub(u),g.sub(x),m.sub(x);let he=1/(g.x*m.y-m.x*g.y);isFinite(he)&&(p.copy(d).multiplyScalar(m.y).addScaledVector(f,-g.y).multiplyScalar(he),v.copy(f).multiplyScalar(g.x).addScaledVector(d,-m.x).multiplyScalar(he),c[w].add(p),c[V].add(p),c[q].add(p),h[w].add(v),h[V].add(v),h[q].add(v))}let A=this.groups;A.length===0&&(A=[{start:0,count:i.length}]);for(let w=0,V=A.length;w<V;++w){let q=A[w],he=q.start,U=q.count;for(let B=he,Y=he+U;B<Y;B+=3)y(i[B+0],i[B+1],i[B+2])}let I=new R,P=new R,L=new R,F=new R;function b(w){L.fromArray(r,w*3),F.copy(L);let V=c[w];I.copy(V),I.sub(L.multiplyScalar(L.dot(V))).normalize(),P.crossVectors(F,V);let he=P.dot(h[w])<0?-1:1;l[w*4]=I.x,l[w*4+1]=I.y,l[w*4+2]=I.z,l[w*4+3]=he}for(let w=0,V=A.length;w<V;++w){let q=A[w],he=q.start,U=q.count;for(let B=he,Y=he+U;B<Y;B+=3)b(i[B+0]),b(i[B+1]),b(i[B+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Wt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new R,r=new R,a=new R,o=new R,l=new R,c=new R,h=new R,u=new R;if(e)for(let d=0,f=e.count;d<f;d+=3){let x=e.getX(d+0),g=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,g),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,x),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)jt.fromBufferAttribute(e,t),jt.normalize(),e.setXYZ(t,jt.x,jt.y,jt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,x=0;for(let g=0,m=l.length;g<m;g++){o.isInterleavedBufferAttribute?f=l[g]*o.data.stride+o.offset:f=l[g]*h;for(let p=0;p<h;p++)d[x++]=c[f++]}return new Wt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hu=new Rt,ls=new xc,Na=new xs,ku=new R,Fs=new R,Bs=new R,zs=new R,Yl=new R,Oa=new R,Fa=new ae,Ba=new ae,za=new ae,Gu=new R,Vu=new R,Wu=new R,Ha=new R,ka=new R,ue=class extends Qt{constructor(e=new Lt,t=new ft){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Oa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Yl.fromBufferAttribute(u,e),a?Oa.addScaledVector(Yl,h):Oa.addScaledVector(Yl.sub(t),h))}t.add(Oa)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Na.copy(i.boundingSphere),Na.applyMatrix4(r),ls.copy(e.ray).recast(e.near),!(Na.containsPoint(ls.origin)===!1&&(ls.intersectSphere(Na,ku)===null||ls.origin.distanceToSquared(ku)>(e.far-e.near)**2))&&(Hu.copy(r).invert(),ls.copy(e.ray).applyMatrix4(Hu),!(i.boundingBox!==null&&ls.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ls)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,g=d.length;x<g;x++){let m=d[x],p=a[m.materialIndex],v=Math.max(m.start,f.start),y=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let A=v,I=y;A<I;A+=3){let P=o.getX(A),L=o.getX(A+1),F=o.getX(A+2);s=Ga(this,p,e,i,c,h,u,P,L,F),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,f.start),g=Math.min(o.count,f.start+f.count);for(let m=x,p=g;m<p;m+=3){let v=o.getX(m),y=o.getX(m+1),A=o.getX(m+2);s=Ga(this,a,e,i,c,h,u,v,y,A),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,g=d.length;x<g;x++){let m=d[x],p=a[m.materialIndex],v=Math.max(m.start,f.start),y=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let A=v,I=y;A<I;A+=3){let P=A,L=A+1,F=A+2;s=Ga(this,p,e,i,c,h,u,P,L,F),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let m=x,p=g;m<p;m+=3){let v=m,y=m+1,A=m+2;s=Ga(this,a,e,i,c,h,u,v,y,A),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Cm(n,e,t,i,s,r,a,o){let l;if(e.side===Sn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===$i,o),l===null)return null;ka.copy(o),ka.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(ka);return c<t.near||c>t.far?null:{distance:c,point:ka.clone(),object:n}}function Ga(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,Fs),n.getVertexPosition(l,Bs),n.getVertexPosition(c,zs);let h=Cm(n,e,t,i,Fs,Bs,zs,Ha);if(h){s&&(Fa.fromBufferAttribute(s,o),Ba.fromBufferAttribute(s,l),za.fromBufferAttribute(s,c),h.uv=fs.getInterpolation(Ha,Fs,Bs,zs,Fa,Ba,za,new ae)),r&&(Fa.fromBufferAttribute(r,o),Ba.fromBufferAttribute(r,l),za.fromBufferAttribute(r,c),h.uv1=fs.getInterpolation(Ha,Fs,Bs,zs,Fa,Ba,za,new ae),h.uv2=h.uv1),a&&(Gu.fromBufferAttribute(a,o),Vu.fromBufferAttribute(a,l),Wu.fromBufferAttribute(a,c),h.normal=fs.getInterpolation(Ha,Fs,Bs,zs,Gu,Vu,Wu,new R),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new R,materialIndex:0};fs.getNormal(Fs,Bs,zs,u.normal),h.face=u}return h}var Et=class n extends Lt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;x("z","y","x",-1,-1,i,t,e,a,r,0),x("z","y","x",1,-1,i,t,-e,a,r,1),x("x","z","y",1,1,e,i,t,s,a,2),x("x","z","y",1,-1,e,i,-t,s,a,3),x("x","y","z",1,-1,e,t,i,s,r,4),x("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new tt(c,3)),this.setAttribute("normal",new tt(h,3)),this.setAttribute("uv",new tt(u,2));function x(g,m,p,v,y,A,I,P,L,F,b){let w=A/L,V=I/F,q=A/2,he=I/2,U=P/2,B=L+1,Y=F+1,ee=0,K=0,J=new R;for(let re=0;re<Y;re++){let ce=re*V-he;for(let be=0;be<B;be++){let X=be*w-q;J[g]=X*v,J[m]=ce*y,J[p]=U,c.push(J.x,J.y,J.z),J[g]=0,J[m]=0,J[p]=P>0?1:-1,h.push(J.x,J.y,J.z),u.push(be/L),u.push(1-re/F),ee+=1}}for(let re=0;re<F;re++)for(let ce=0;ce<L;ce++){let be=d+ce+B*re,X=d+ce+B*(re+1),ne=d+(ce+1)+B*(re+1),xe=d+(ce+1)+B*re;l.push(be,X,xe),l.push(X,ne,xe),K+=6}o.addGroup(f,K,b),f+=K,d+=ee}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function tr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function vn(n){let e={};for(let t=0;t<n.length;t++){let i=tr(n[t]);for(let s in i)e[s]=i[s]}return e}function Pm(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Ud(n){return n.getRenderTarget()===null?n.outputColorSpace:mt.workingColorSpace}var or={clone:tr,merge:vn},Lm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Im=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xt=class extends ui{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Lm,this.fragmentShader=Im,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=tr(e.uniforms),this.uniformsGroups=Pm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},po=class extends Qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Rt,this.projectionMatrix=new Rt,this.projectionMatrixInverse=new Rt,this.coordinateSystem=Ti}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},fn=class extends po{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=fc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Pl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return fc*2*Math.atan(Math.tan(Pl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Pl*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Hs=-90,ks=1,_c=class extends Qt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new fn(Hs,ks,e,t);s.layers=this.layers,this.add(s);let r=new fn(Hs,ks,e,t);r.layers=this.layers,this.add(r);let a=new fn(Hs,ks,e,t);a.layers=this.layers,this.add(a);let o=new fn(Hs,ks,e,t);o.layers=this.layers,this.add(o);let l=new fn(Hs,ks,e,t);l.layers=this.layers,this.add(l);let c=new fn(Hs,ks,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Ti)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===so)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},mo=class extends Vn{constructor(e,t,i,s,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:js,super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},vc=class extends tn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];t.encoding!==void 0&&(Dr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===gs?Vt:kn),this.texture=new mo(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Hn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Et(5,5,5),r=new Xt({name:"CubemapFromEquirect",uniforms:tr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Sn,blending:hi});r.uniforms.tEquirect.value=t;let a=new ue(s,r),o=t.minFilter;return t.minFilter===Fr&&(t.minFilter=Hn),new _c(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Zl=new R,Dm=new R,Um=new st,Si=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Zl.subVectors(i,t).cross(Dm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Zl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Um.getNormalMatrix(e),s=this.coplanarPoint(Zl).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},cs=new xs,Va=new R,Br=class{constructor(e=new Si,t=new Si,i=new Si,s=new Si,r=new Si,a=new Si){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ti){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],x=s[9],g=s[10],m=s[11],p=s[12],v=s[13],y=s[14],A=s[15];if(i[0].setComponents(l-r,d-c,m-f,A-p).normalize(),i[1].setComponents(l+r,d+c,m+f,A+p).normalize(),i[2].setComponents(l+a,d+h,m+x,A+v).normalize(),i[3].setComponents(l-a,d-h,m-x,A-v).normalize(),i[4].setComponents(l-o,d-u,m-g,A-y).normalize(),t===Ti)i[5].setComponents(l+o,d+u,m+g,A+y).normalize();else if(t===so)i[5].setComponents(o,u,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),cs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),cs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(cs)}intersectsSprite(e){return cs.center.set(0,0,0),cs.radius=.7071067811865476,cs.applyMatrix4(e.matrixWorld),this.intersectsSphere(cs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Va.x=s.normal.x>0?e.max.x:e.min.x,Va.y=s.normal.y>0?e.max.y:e.min.y,Va.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Va)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Nd(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Nm(n,e){let t=e.isWebGL2,i=new WeakMap;function s(c,h){let u=c.array,d=c.usage,f=u.byteLength,x=n.createBuffer();n.bindBuffer(h,x),n.bufferData(h,u,d),c.onUploadCallback();let g;if(u instanceof Float32Array)g=n.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)g=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else g=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=n.SHORT;else if(u instanceof Uint32Array)g=n.UNSIGNED_INT;else if(u instanceof Int32Array)g=n.INT;else if(u instanceof Int8Array)g=n.BYTE;else if(u instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:x,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:f}}function r(c,h,u){let d=h.array,f=h._updateRange,x=h.updateRanges;if(n.bindBuffer(u,c),f.count===-1&&x.length===0&&n.bufferSubData(u,0,d),x.length!==0){for(let g=0,m=x.length;g<m;g++){let p=x[g];t?n.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count):n.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d.subarray(p.start,p.start+p.count))}h.clearUpdateRanges()}f.count!==-1&&(t?n.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d,f.offset,f.count):n.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d.subarray(f.offset,f.offset+f.count)),f.count=-1),h.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),i.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=i.get(c);h&&(n.deleteBuffer(h.buffer),i.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let d=i.get(c);(!d||d.version<c.version)&&i.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let u=i.get(c);if(u===void 0)i.set(c,s(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,c,h),u.version=c.version}}return{get:a,remove:o,update:l}}var Mt=class n extends Lt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,f=[],x=[],g=[],m=[];for(let p=0;p<h;p++){let v=p*d-a;for(let y=0;y<c;y++){let A=y*u-r;x.push(A,-v,0),g.push(0,0,1),m.push(y/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<o;v++){let y=v+c*p,A=v+c*(p+1),I=v+1+c*(p+1),P=v+1+c*p;f.push(y,A,P),f.push(A,I,P)}this.setIndex(f),this.setAttribute("position",new tt(x,3)),this.setAttribute("normal",new tt(g,3)),this.setAttribute("uv",new tt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Om=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Fm=`#ifdef USE_ALPHAHASH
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
#endif`,Bm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hm=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,km=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gm=`#ifdef USE_AOMAP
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
#endif`,Vm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wm=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,Xm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,qm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ym=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$m=`#ifdef USE_IRIDESCENCE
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
#endif`,Jm=`#ifdef USE_BUMPMAP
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
#endif`,Km=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,jm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,e0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,t0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,n0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,i0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,s0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,r0=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,a0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,o0=`vec3 transformedNormal = objectNormal;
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
#endif`,l0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,c0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,h0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,u0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,d0="gl_FragColor = linearToOutputTexel( gl_FragColor );",f0=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,p0=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,m0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,g0=`#ifdef USE_ENVMAP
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
#endif`,x0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_0=`#ifdef USE_ENVMAP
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
#endif`,v0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,y0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,M0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,b0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,E0=`#ifdef USE_GRADIENTMAP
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
}`,S0=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,w0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,T0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,A0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,R0=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,C0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,P0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,L0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,I0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,D0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,U0=`PhysicalMaterial material;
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
#endif`,N0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,O0=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,F0=`#if defined( RE_IndirectDiffuse )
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
#endif`,B0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,z0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,H0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,k0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,G0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,V0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,W0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,X0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,q0=`#if defined( USE_POINTS_UV )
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
#endif`,Y0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Z0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$0=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,J0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,K0=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,j0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,Q0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,eg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,tg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ng=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ig=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,sg=`#ifdef USE_NORMALMAP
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
#endif`,rg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ag=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,og=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,lg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,ug=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,fg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,mg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,_g=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,vg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,yg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Mg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bg=`#ifdef USE_SKINNING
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
#endif`,Eg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sg=`#ifdef USE_SKINNING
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
#endif`,wg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Tg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ag=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Rg=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Cg=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Pg=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ug=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ng=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Og=`uniform sampler2D t2D;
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
}`,Fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kg=`#include <common>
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
}`,Gg=`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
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
	#endif
}`,Vg=`#define DISTANCE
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
}`,Wg=`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yg=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Zg=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,$g=`#include <common>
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
}`,Jg=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Kg=`#define LAMBERT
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
}`,jg=`#define LAMBERT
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Qg=`#define MATCAP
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
}`,ex=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,tx=`#define NORMAL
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
}`,nx=`#define NORMAL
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,ix=`#define PHONG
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
}`,sx=`#define PHONG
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,rx=`#define STANDARD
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
}`,ax=`#define STANDARD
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,ox=`#define TOON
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
}`,lx=`#define TOON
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,cx=`uniform float size;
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
}`,hx=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,ux=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,dx=`uniform vec3 color;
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
}`,fx=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,px=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Ke={alphahash_fragment:Om,alphahash_pars_fragment:Fm,alphamap_fragment:Bm,alphamap_pars_fragment:zm,alphatest_fragment:Hm,alphatest_pars_fragment:km,aomap_fragment:Gm,aomap_pars_fragment:Vm,batching_pars_vertex:Wm,batching_vertex:Xm,begin_vertex:qm,beginnormal_vertex:Ym,bsdfs:Zm,iridescence_fragment:$m,bumpmap_pars_fragment:Jm,clipping_planes_fragment:Km,clipping_planes_pars_fragment:jm,clipping_planes_pars_vertex:Qm,clipping_planes_vertex:e0,color_fragment:t0,color_pars_fragment:n0,color_pars_vertex:i0,color_vertex:s0,common:r0,cube_uv_reflection_fragment:a0,defaultnormal_vertex:o0,displacementmap_pars_vertex:l0,displacementmap_vertex:c0,emissivemap_fragment:h0,emissivemap_pars_fragment:u0,colorspace_fragment:d0,colorspace_pars_fragment:f0,envmap_fragment:p0,envmap_common_pars_fragment:m0,envmap_pars_fragment:g0,envmap_pars_vertex:x0,envmap_physical_pars_fragment:C0,envmap_vertex:_0,fog_vertex:v0,fog_pars_vertex:y0,fog_fragment:M0,fog_pars_fragment:b0,gradientmap_pars_fragment:E0,lightmap_fragment:S0,lightmap_pars_fragment:w0,lights_lambert_fragment:T0,lights_lambert_pars_fragment:A0,lights_pars_begin:R0,lights_toon_fragment:P0,lights_toon_pars_fragment:L0,lights_phong_fragment:I0,lights_phong_pars_fragment:D0,lights_physical_fragment:U0,lights_physical_pars_fragment:N0,lights_fragment_begin:O0,lights_fragment_maps:F0,lights_fragment_end:B0,logdepthbuf_fragment:z0,logdepthbuf_pars_fragment:H0,logdepthbuf_pars_vertex:k0,logdepthbuf_vertex:G0,map_fragment:V0,map_pars_fragment:W0,map_particle_fragment:X0,map_particle_pars_fragment:q0,metalnessmap_fragment:Y0,metalnessmap_pars_fragment:Z0,morphcolor_vertex:$0,morphnormal_vertex:J0,morphtarget_pars_vertex:K0,morphtarget_vertex:j0,normal_fragment_begin:Q0,normal_fragment_maps:eg,normal_pars_fragment:tg,normal_pars_vertex:ng,normal_vertex:ig,normalmap_pars_fragment:sg,clearcoat_normal_fragment_begin:rg,clearcoat_normal_fragment_maps:ag,clearcoat_pars_fragment:og,iridescence_pars_fragment:lg,opaque_fragment:cg,packing:hg,premultiplied_alpha_fragment:ug,project_vertex:dg,dithering_fragment:fg,dithering_pars_fragment:pg,roughnessmap_fragment:mg,roughnessmap_pars_fragment:gg,shadowmap_pars_fragment:xg,shadowmap_pars_vertex:_g,shadowmap_vertex:vg,shadowmask_pars_fragment:yg,skinbase_vertex:Mg,skinning_pars_vertex:bg,skinning_vertex:Eg,skinnormal_vertex:Sg,specularmap_fragment:wg,specularmap_pars_fragment:Tg,tonemapping_fragment:Ag,tonemapping_pars_fragment:Rg,transmission_fragment:Cg,transmission_pars_fragment:Pg,uv_pars_fragment:Lg,uv_pars_vertex:Ig,uv_vertex:Dg,worldpos_vertex:Ug,background_vert:Ng,background_frag:Og,backgroundCube_vert:Fg,backgroundCube_frag:Bg,cube_vert:zg,cube_frag:Hg,depth_vert:kg,depth_frag:Gg,distanceRGBA_vert:Vg,distanceRGBA_frag:Wg,equirect_vert:Xg,equirect_frag:qg,linedashed_vert:Yg,linedashed_frag:Zg,meshbasic_vert:$g,meshbasic_frag:Jg,meshlambert_vert:Kg,meshlambert_frag:jg,meshmatcap_vert:Qg,meshmatcap_frag:ex,meshnormal_vert:tx,meshnormal_frag:nx,meshphong_vert:ix,meshphong_frag:sx,meshphysical_vert:rx,meshphysical_frag:ax,meshtoon_vert:ox,meshtoon_frag:lx,points_vert:cx,points_frag:hx,shadow_vert:ux,shadow_frag:dx,sprite_vert:fx,sprite_frag:px},fe={common:{diffuse:{value:new j(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new j(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new j(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new j(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},ci={basic:{uniforms:vn([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:vn([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new j(0)}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:vn([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new j(0)},specular:{value:new j(1118481)},shininess:{value:30}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:vn([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new j(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:vn([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new j(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:vn([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:vn([fe.points,fe.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:vn([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:vn([fe.common,fe.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:vn([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:vn([fe.sprite,fe.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distanceRGBA:{uniforms:vn([fe.common,fe.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distanceRGBA_vert,fragmentShader:Ke.distanceRGBA_frag},shadow:{uniforms:vn([fe.lights,fe.fog,{color:{value:new j(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};ci.physical={uniforms:vn([ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new j(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new j(0)},specularColor:{value:new j(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};var Wa={r:0,b:0,g:0};function mx(n,e,t,i,s,r,a){let o=new j(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function x(m,p){let v=!1,y=p.isScene===!0?p.background:null;y&&y.isTexture&&(y=(p.backgroundBlurriness>0?t:e).get(y)),y===null?g(o,l):y&&y.isColor&&(g(y,1),v=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||v)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),y&&(y.isCubeTexture||y.mapping===No)?(h===void 0&&(h=new ue(new Et(1,1,1),new Xt({name:"BackgroundCubeMaterial",uniforms:tr(ci.backgroundCube.uniforms),vertexShader:ci.backgroundCube.vertexShader,fragmentShader:ci.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,P,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,h.material.toneMapped=mt.getTransfer(y.colorSpace)!==bt,(u!==y||d!==y.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=y,d=y.version,f=n.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new ue(new Mt(2,2),new Xt({name:"BackgroundMaterial",uniforms:tr(ci.background.uniforms),vertexShader:ci.background.vertexShader,fragmentShader:ci.background.fragmentShader,side:$i,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,c.material.toneMapped=mt.getTransfer(y.colorSpace)!==bt,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,f=n.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function g(m,p){m.getRGB(Wa,Ud(n)),i.buffers.color.setClear(Wa.r,Wa.g,Wa.b,p,a)}return{getClearColor:function(){return o},setClearColor:function(m,p=1){o.set(m),l=p,g(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,g(o,l)},render:x}}function gx(n,e,t,i){let s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:e.get("OES_vertex_array_object"),a=i.isWebGL2||r!==null,o={},l=m(null),c=l,h=!1;function u(U,B,Y,ee,K){let J=!1;if(a){let re=g(ee,Y,B);c!==re&&(c=re,f(c.object)),J=p(U,ee,Y,K),J&&v(U,ee,Y,K)}else{let re=B.wireframe===!0;(c.geometry!==ee.id||c.program!==Y.id||c.wireframe!==re)&&(c.geometry=ee.id,c.program=Y.id,c.wireframe=re,J=!0)}K!==null&&t.update(K,n.ELEMENT_ARRAY_BUFFER),(J||h)&&(h=!1,F(U,B,Y,ee),K!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(K).buffer))}function d(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function f(U){return i.isWebGL2?n.bindVertexArray(U):r.bindVertexArrayOES(U)}function x(U){return i.isWebGL2?n.deleteVertexArray(U):r.deleteVertexArrayOES(U)}function g(U,B,Y){let ee=Y.wireframe===!0,K=o[U.id];K===void 0&&(K={},o[U.id]=K);let J=K[B.id];J===void 0&&(J={},K[B.id]=J);let re=J[ee];return re===void 0&&(re=m(d()),J[ee]=re),re}function m(U){let B=[],Y=[],ee=[];for(let K=0;K<s;K++)B[K]=0,Y[K]=0,ee[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:Y,attributeDivisors:ee,object:U,attributes:{},index:null}}function p(U,B,Y,ee){let K=c.attributes,J=B.attributes,re=0,ce=Y.getAttributes();for(let be in ce)if(ce[be].location>=0){let ne=K[be],xe=J[be];if(xe===void 0&&(be==="instanceMatrix"&&U.instanceMatrix&&(xe=U.instanceMatrix),be==="instanceColor"&&U.instanceColor&&(xe=U.instanceColor)),ne===void 0||ne.attribute!==xe||xe&&ne.data!==xe.data)return!0;re++}return c.attributesNum!==re||c.index!==ee}function v(U,B,Y,ee){let K={},J=B.attributes,re=0,ce=Y.getAttributes();for(let be in ce)if(ce[be].location>=0){let ne=J[be];ne===void 0&&(be==="instanceMatrix"&&U.instanceMatrix&&(ne=U.instanceMatrix),be==="instanceColor"&&U.instanceColor&&(ne=U.instanceColor));let xe={};xe.attribute=ne,ne&&ne.data&&(xe.data=ne.data),K[be]=xe,re++}c.attributes=K,c.attributesNum=re,c.index=ee}function y(){let U=c.newAttributes;for(let B=0,Y=U.length;B<Y;B++)U[B]=0}function A(U){I(U,0)}function I(U,B){let Y=c.newAttributes,ee=c.enabledAttributes,K=c.attributeDivisors;Y[U]=1,ee[U]===0&&(n.enableVertexAttribArray(U),ee[U]=1),K[U]!==B&&((i.isWebGL2?n:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](U,B),K[U]=B)}function P(){let U=c.newAttributes,B=c.enabledAttributes;for(let Y=0,ee=B.length;Y<ee;Y++)B[Y]!==U[Y]&&(n.disableVertexAttribArray(Y),B[Y]=0)}function L(U,B,Y,ee,K,J,re){re===!0?n.vertexAttribIPointer(U,B,Y,K,J):n.vertexAttribPointer(U,B,Y,ee,K,J)}function F(U,B,Y,ee){if(i.isWebGL2===!1&&(U.isInstancedMesh||ee.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;y();let K=ee.attributes,J=Y.getAttributes(),re=B.defaultAttributeValues;for(let ce in J){let be=J[ce];if(be.location>=0){let X=K[ce];if(X===void 0&&(ce==="instanceMatrix"&&U.instanceMatrix&&(X=U.instanceMatrix),ce==="instanceColor"&&U.instanceColor&&(X=U.instanceColor)),X!==void 0){let ne=X.normalized,xe=X.itemSize,Le=t.get(X);if(Le===void 0)continue;let Ce=Le.buffer,Ye=Le.type,$e=Le.bytesPerElement,ze=i.isWebGL2===!0&&(Ye===n.INT||Ye===n.UNSIGNED_INT||X.gpuType===Ed);if(X.isInterleavedBufferAttribute){let ct=X.data,z=ct.stride,mn=X.offset;if(ct.isInstancedInterleavedBuffer){for(let Ue=0;Ue<be.locationSize;Ue++)I(be.location+Ue,ct.meshPerAttribute);U.isInstancedMesh!==!0&&ee._maxInstanceCount===void 0&&(ee._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Ue=0;Ue<be.locationSize;Ue++)A(be.location+Ue);n.bindBuffer(n.ARRAY_BUFFER,Ce);for(let Ue=0;Ue<be.locationSize;Ue++)L(be.location+Ue,xe/be.locationSize,Ye,ne,z*$e,(mn+xe/be.locationSize*Ue)*$e,ze)}else{if(X.isInstancedBufferAttribute){for(let ct=0;ct<be.locationSize;ct++)I(be.location+ct,X.meshPerAttribute);U.isInstancedMesh!==!0&&ee._maxInstanceCount===void 0&&(ee._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let ct=0;ct<be.locationSize;ct++)A(be.location+ct);n.bindBuffer(n.ARRAY_BUFFER,Ce);for(let ct=0;ct<be.locationSize;ct++)L(be.location+ct,xe/be.locationSize,Ye,ne,xe*$e,xe/be.locationSize*ct*$e,ze)}}else if(re!==void 0){let ne=re[ce];if(ne!==void 0)switch(ne.length){case 2:n.vertexAttrib2fv(be.location,ne);break;case 3:n.vertexAttrib3fv(be.location,ne);break;case 4:n.vertexAttrib4fv(be.location,ne);break;default:n.vertexAttrib1fv(be.location,ne)}}}}P()}function b(){q();for(let U in o){let B=o[U];for(let Y in B){let ee=B[Y];for(let K in ee)x(ee[K].object),delete ee[K];delete B[Y]}delete o[U]}}function w(U){if(o[U.id]===void 0)return;let B=o[U.id];for(let Y in B){let ee=B[Y];for(let K in ee)x(ee[K].object),delete ee[K];delete B[Y]}delete o[U.id]}function V(U){for(let B in o){let Y=o[B];if(Y[U.id]===void 0)continue;let ee=Y[U.id];for(let K in ee)x(ee[K].object),delete ee[K];delete Y[U.id]}}function q(){he(),h=!0,c!==l&&(c=l,f(c.object))}function he(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:q,resetDefaultState:he,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfProgram:V,initAttributes:y,enableAttribute:A,disableUnusedAttributes:P}}function xx(n,e,t,i){let s=i.isWebGL2,r;function a(h){r=h}function o(h,u){n.drawArrays(r,h,u),t.update(u,r,1)}function l(h,u,d){if(d===0)return;let f,x;if(s)f=n,x="drawArraysInstanced";else if(f=e.get("ANGLE_instanced_arrays"),x="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[x](r,h,u,d),t.update(u,r,d)}function c(h,u,d){if(d===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let x=0;x<d;x++)this.render(h[x],u[x]);else{f.multiDrawArraysWEBGL(r,h,0,u,0,d);let x=0;for(let g=0;g<d;g++)x+=u[g];t.update(x,r,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=c}function _x(n,e,t){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let L=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(L){if(L==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext",o=t.precision!==void 0?t.precision:"highp",l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let c=a||e.has("WEBGL_draw_buffers"),h=t.logarithmicDepthBuffer===!0,u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),m=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),p=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),y=d>0,A=a||e.has("OES_texture_float"),I=y&&A,P=a?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:x,maxAttributes:g,maxVertexUniforms:m,maxVaryings:p,maxFragmentUniforms:v,vertexTextures:y,floatFragmentTextures:A,floatVertexTextures:I,maxSamples:P}}function vx(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Si,o=new st,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let x=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||x===null||x.length===0||r&&!m)r?h(null):c();else{let v=r?0:i,y=v*4,A=p.clippingState||null;l.value=A,A=h(x,d,y,f);for(let I=0;I!==y;++I)A[I]=t[I];p.clippingState=A,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,x){let g=u!==null?u.length:0,m=null;if(g!==0){if(m=l.value,x!==!0||m===null){let p=f+g*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,A=f;y!==g;++y,A+=4)a.copy(u[y]).applyMatrix4(v,o),a.normal.toArray(m,A),m[A+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function yx(n){let e=new WeakMap;function t(a,o){return o===lc?a.mapping=js:o===cc&&(a.mapping=Qs),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===lc||o===cc)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new vc(l.height/2);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var nr=class extends po{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Zs=4,Xu=[.125,.215,.35,.446,.526,.582],ds=20,$l=new nr,qu=new j,Jl=null,Kl=0,jl=0,hs=(1+Math.sqrt(5))/2,Gs=1/hs,Yu=[new R(1,1,1),new R(-1,1,1),new R(1,1,-1),new R(-1,1,-1),new R(0,hs,Gs),new R(0,hs,-Gs),new R(Gs,0,hs),new R(-Gs,0,hs),new R(hs,Gs,0),new R(-hs,Gs,0)],go=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){Jl=this._renderer.getRenderTarget(),Kl=this._renderer.getActiveCubeFace(),jl=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ju(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$u(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Jl,Kl,jl),e.scissorTest=!1,Xa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===js||e.mapping===Qs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Jl=this._renderer.getRenderTarget(),Kl=this._renderer.getActiveCubeFace(),jl=this._renderer.getActiveMipmapLevel();let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Hn,minFilter:Hn,generateMipmaps:!1,type:In,format:ti,colorSpace:Ai,depthBuffer:!1},s=Zu(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Zu(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Mx(r)),this._blurMaterial=bx(r,e,t)}return s}_compileMaterial(e){let t=new ue(this._lodPlanes[0],e);this._renderer.compile(t,$l)}_sceneToCubeUV(e,t,i,s){let o=new fn(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(qu),h.toneMapping=qi,h.autoClear=!1;let f=new ft({name:"PMREM.Background",side:Sn,depthWrite:!1,depthTest:!1}),x=new ue(new Et,f),g=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,g=!0):(f.color.copy(qu),g=!0);for(let p=0;p<6;p++){let v=p%3;v===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):v===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let y=this._cubeSize;Xa(s,v*y,p>2?y:0,y,y),h.setRenderTarget(s),g&&h.render(x,o),h.render(e,o)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===js||e.mapping===Qs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ju()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$u());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new ue(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Xa(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,$l)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Yu[(s-1)%Yu.length];this._blur(e,s-1,s,r,a)}t.autoClear=i}_blur(e,t,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ue(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[i]-1,x=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ds-1),g=r/x,m=isFinite(r)?1+Math.floor(h*g):ds;m>ds&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ds}`);let p=[],v=0;for(let L=0;L<ds;++L){let F=L/g,b=Math.exp(-F*F/2);p.push(b),L===0?v+=b:L<m&&(v+=2*b)}for(let L=0;L<p.length;L++)p[L]=p[L]/v;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:y}=this;d.dTheta.value=x,d.mipInt.value=y-i;let A=this._sizeLods[s],I=3*A*(s>y-Zs?s-y+Zs:0),P=4*(this._cubeSize-A);Xa(t,I,P,3*A,2*A),l.setRenderTarget(t),l.render(u,$l)}};function Mx(n){let e=[],t=[],i=[],s=n,r=n-Zs+1+Xu.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>n-Zs?l=Xu[a-n+Zs-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,x=6,g=3,m=2,p=1,v=new Float32Array(g*x*f),y=new Float32Array(m*x*f),A=new Float32Array(p*x*f);for(let P=0;P<f;P++){let L=P%3*2/3-1,F=P>2?0:-1,b=[L,F,0,L+2/3,F,0,L+2/3,F+1,0,L,F,0,L+2/3,F+1,0,L,F+1,0];v.set(b,g*x*P),y.set(d,m*x*P);let w=[P,P,P,P,P,P];A.set(w,p*x*P)}let I=new Lt;I.setAttribute("position",new Wt(v,g)),I.setAttribute("uv",new Wt(y,m)),I.setAttribute("faceIndex",new Wt(A,p)),e.push(I),s>Zs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Zu(n,e,t){let i=new tn(n,e,t);return i.texture.mapping=No,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Xa(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function bx(n,e,t){let i=new Float32Array(ds),s=new R(0,1,0);return new Xt({name:"SphericalGaussianBlur",defines:{n:ds,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Qc(),fragmentShader:`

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
		`,blending:hi,depthTest:!1,depthWrite:!1})}function $u(){return new Xt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Qc(),fragmentShader:`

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
		`,blending:hi,depthTest:!1,depthWrite:!1})}function Ju(){return new Xt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Qc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:hi,depthTest:!1,depthWrite:!1})}function Qc(){return`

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
	`}function Ex(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===lc||l===cc,h=l===js||l===Qs;if(c||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let u=e.get(o);return t===null&&(t=new go(n)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),e.set(o,u),u.texture}else{if(e.has(o))return e.get(o).texture;{let u=o.image;if(c&&u&&u.height>0||h&&u&&s(u)){t===null&&(t=new go(n));let d=c?t.fromEquirectangular(o):t.fromCubemap(o);return e.set(o,d),o.addEventListener("dispose",r),d.texture}else return null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function Sx(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(i){let s=t(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function wx(n,e,t,i){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let x in d.attributes)e.remove(d.attributes[x]);for(let x in d.morphAttributes){let g=d.morphAttributes[x];for(let m=0,p=g.length;m<p;m++)e.remove(g[m])}d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let x in d)e.update(d[x],n.ARRAY_BUFFER);let f=u.morphAttributes;for(let x in f){let g=f[x];for(let m=0,p=g.length;m<p;m++)e.update(g[m],n.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,x=u.attributes.position,g=0;if(f!==null){let v=f.array;g=f.version;for(let y=0,A=v.length;y<A;y+=3){let I=v[y+0],P=v[y+1],L=v[y+2];d.push(I,P,P,L,L,I)}}else if(x!==void 0){let v=x.array;g=x.version;for(let y=0,A=v.length/3-1;y<A;y+=3){let I=y+0,P=y+1,L=y+2;d.push(I,P,P,L,L,I)}}else return;let m=new(Id(d)?fo:uo)(d,1);m.version=g;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Tx(n,e,t,i){let s=i.isWebGL2,r;function a(f){r=f}let o,l;function c(f){o=f.type,l=f.bytesPerElement}function h(f,x){n.drawElements(r,x,o,f*l),t.update(x,r,1)}function u(f,x,g){if(g===0)return;let m,p;if(s)m=n,p="drawElementsInstanced";else if(m=e.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[p](r,x,o,f*l,g),t.update(x,r,g)}function d(f,x,g){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<g;p++)this.render(f[p]/l,x[p]);else{m.multiDrawElementsWEBGL(r,x,0,o,f,0,g);let p=0;for(let v=0;v<g;v++)p+=x[v];t.update(p,r,1)}}this.setMode=a,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=d}function Ax(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Rx(n,e){return n[0]-e[0]}function Cx(n,e){return Math.abs(e[1])-Math.abs(n[1])}function Px(n,e,t){let i={},s=new Float32Array(8),r=new WeakMap,a=new Tt,o=[];for(let c=0;c<8;c++)o[c]=[c,0];function l(c,h,u){let d=c.morphTargetInfluences;if(e.isWebGL2===!0){let f=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,x=f!==void 0?f.length:0,g=r.get(h);if(g===void 0||g.count!==x){let U=function(){q.dispose(),r.delete(h),h.removeEventListener("dispose",U)};g!==void 0&&g.texture.dispose();let v=h.morphAttributes.position!==void 0,y=h.morphAttributes.normal!==void 0,A=h.morphAttributes.color!==void 0,I=h.morphAttributes.position||[],P=h.morphAttributes.normal||[],L=h.morphAttributes.color||[],F=0;v===!0&&(F=1),y===!0&&(F=2),A===!0&&(F=3);let b=h.attributes.position.count*F,w=1;b>e.maxTextureSize&&(w=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let V=new Float32Array(b*w*4*x),q=new lo(V,b,w,x);q.type=Wi,q.needsUpdate=!0;let he=F*4;for(let B=0;B<x;B++){let Y=I[B],ee=P[B],K=L[B],J=b*w*4*B;for(let re=0;re<Y.count;re++){let ce=re*he;v===!0&&(a.fromBufferAttribute(Y,re),V[J+ce+0]=a.x,V[J+ce+1]=a.y,V[J+ce+2]=a.z,V[J+ce+3]=0),y===!0&&(a.fromBufferAttribute(ee,re),V[J+ce+4]=a.x,V[J+ce+5]=a.y,V[J+ce+6]=a.z,V[J+ce+7]=0),A===!0&&(a.fromBufferAttribute(K,re),V[J+ce+8]=a.x,V[J+ce+9]=a.y,V[J+ce+10]=a.z,V[J+ce+11]=K.itemSize===4?a.w:1)}}g={count:x,texture:q,size:new ae(b,w)},r.set(h,g),h.addEventListener("dispose",U)}let m=0;for(let v=0;v<d.length;v++)m+=d[v];let p=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(n,"morphTargetBaseInfluence",p),u.getUniforms().setValue(n,"morphTargetInfluences",d),u.getUniforms().setValue(n,"morphTargetsTexture",g.texture,t),u.getUniforms().setValue(n,"morphTargetsTextureSize",g.size)}else{let f=d===void 0?0:d.length,x=i[h.id];if(x===void 0||x.length!==f){x=[];for(let y=0;y<f;y++)x[y]=[y,0];i[h.id]=x}for(let y=0;y<f;y++){let A=x[y];A[0]=y,A[1]=d[y]}x.sort(Cx);for(let y=0;y<8;y++)y<f&&x[y][1]?(o[y][0]=x[y][0],o[y][1]=x[y][1]):(o[y][0]=Number.MAX_SAFE_INTEGER,o[y][1]=0);o.sort(Rx);let g=h.morphAttributes.position,m=h.morphAttributes.normal,p=0;for(let y=0;y<8;y++){let A=o[y],I=A[0],P=A[1];I!==Number.MAX_SAFE_INTEGER&&P?(g&&h.getAttribute("morphTarget"+y)!==g[I]&&h.setAttribute("morphTarget"+y,g[I]),m&&h.getAttribute("morphNormal"+y)!==m[I]&&h.setAttribute("morphNormal"+y,m[I]),s[y]=P,p+=P):(g&&h.hasAttribute("morphTarget"+y)===!0&&h.deleteAttribute("morphTarget"+y),m&&h.hasAttribute("morphNormal"+y)===!0&&h.deleteAttribute("morphNormal"+y),s[y]=0)}let v=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(n,"morphTargetBaseInfluence",v),u.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:l}}function Lx(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var xo=class extends Vn{constructor(e,t,i,s,r,a,o,l,c,h){if(h=h!==void 0?h:ms,h!==ms&&h!==er)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===ms&&(i=Vi),i===void 0&&h===er&&(i=ps),super(null,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:yn,this.minFilter=l!==void 0?l:yn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Od=new Vn,Fd=new xo(1,1);Fd.compareFunction=Ld;var Bd=new lo,zd=new gc,Hd=new mo,Ku=[],ju=[],Qu=new Float32Array(16),ed=new Float32Array(9),td=new Float32Array(4);function lr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Ku[s];if(r===void 0&&(r=new Float32Array(s),Ku[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function qt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Yt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function zo(n,e){let t=ju[e];t===void 0&&(t=new Int32Array(e),ju[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Ix(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Dx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2fv(this.addr,e),Yt(t,e)}}function Ux(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(qt(t,e))return;n.uniform3fv(this.addr,e),Yt(t,e)}}function Nx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4fv(this.addr,e),Yt(t,e)}}function Ox(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(qt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,i))return;td.set(i),n.uniformMatrix2fv(this.addr,!1,td),Yt(t,i)}}function Fx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(qt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,i))return;ed.set(i),n.uniformMatrix3fv(this.addr,!1,ed),Yt(t,i)}}function Bx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(qt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Yt(t,e)}else{if(qt(t,i))return;Qu.set(i),n.uniformMatrix4fv(this.addr,!1,Qu),Yt(t,i)}}function zx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Hx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2iv(this.addr,e),Yt(t,e)}}function kx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;n.uniform3iv(this.addr,e),Yt(t,e)}}function Gx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4iv(this.addr,e),Yt(t,e)}}function Vx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Wx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2uiv(this.addr,e),Yt(t,e)}}function Xx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;n.uniform3uiv(this.addr,e),Yt(t,e)}}function qx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4uiv(this.addr,e),Yt(t,e)}}function Yx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r=this.type===n.SAMPLER_2D_SHADOW?Fd:Od;t.setTexture2D(e||r,s)}function Zx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||zd,s)}function $x(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Hd,s)}function Jx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Bd,s)}function Kx(n){switch(n){case 5126:return Ix;case 35664:return Dx;case 35665:return Ux;case 35666:return Nx;case 35674:return Ox;case 35675:return Fx;case 35676:return Bx;case 5124:case 35670:return zx;case 35667:case 35671:return Hx;case 35668:case 35672:return kx;case 35669:case 35673:return Gx;case 5125:return Vx;case 36294:return Wx;case 36295:return Xx;case 36296:return qx;case 35678:case 36198:case 36298:case 36306:case 35682:return Yx;case 35679:case 36299:case 36307:return Zx;case 35680:case 36300:case 36308:case 36293:return $x;case 36289:case 36303:case 36311:case 36292:return Jx}}function jx(n,e){n.uniform1fv(this.addr,e)}function Qx(n,e){let t=lr(e,this.size,2);n.uniform2fv(this.addr,t)}function e_(n,e){let t=lr(e,this.size,3);n.uniform3fv(this.addr,t)}function t_(n,e){let t=lr(e,this.size,4);n.uniform4fv(this.addr,t)}function n_(n,e){let t=lr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function i_(n,e){let t=lr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function s_(n,e){let t=lr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function r_(n,e){n.uniform1iv(this.addr,e)}function a_(n,e){n.uniform2iv(this.addr,e)}function o_(n,e){n.uniform3iv(this.addr,e)}function l_(n,e){n.uniform4iv(this.addr,e)}function c_(n,e){n.uniform1uiv(this.addr,e)}function h_(n,e){n.uniform2uiv(this.addr,e)}function u_(n,e){n.uniform3uiv(this.addr,e)}function d_(n,e){n.uniform4uiv(this.addr,e)}function f_(n,e,t){let i=this.cache,s=e.length,r=zo(t,s);qt(i,r)||(n.uniform1iv(this.addr,r),Yt(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Od,r[a])}function p_(n,e,t){let i=this.cache,s=e.length,r=zo(t,s);qt(i,r)||(n.uniform1iv(this.addr,r),Yt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||zd,r[a])}function m_(n,e,t){let i=this.cache,s=e.length,r=zo(t,s);qt(i,r)||(n.uniform1iv(this.addr,r),Yt(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Hd,r[a])}function g_(n,e,t){let i=this.cache,s=e.length,r=zo(t,s);qt(i,r)||(n.uniform1iv(this.addr,r),Yt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Bd,r[a])}function x_(n){switch(n){case 5126:return jx;case 35664:return Qx;case 35665:return e_;case 35666:return t_;case 35674:return n_;case 35675:return i_;case 35676:return s_;case 5124:case 35670:return r_;case 35667:case 35671:return a_;case 35668:case 35672:return o_;case 35669:case 35673:return l_;case 5125:return c_;case 36294:return h_;case 36295:return u_;case 36296:return d_;case 35678:case 36198:case 36298:case 36306:case 35682:return f_;case 35679:case 36299:case 36307:return p_;case 35680:case 36300:case 36308:case 36293:return m_;case 36289:case 36303:case 36311:case 36292:return g_}}var yc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Kx(t.type)}},Mc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=x_(t.type)}},bc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Ql=/(\w+)(\])?(\[|\.)?/g;function nd(n,e){n.seq.push(e),n.map[e.id]=e}function __(n,e,t){let i=n.name,s=i.length;for(Ql.lastIndex=0;;){let r=Ql.exec(i),a=Ql.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){nd(t,c===void 0?new yc(o,n,e):new Mc(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new bc(o),nd(t,u)),t=u}}}var Ks=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);__(r,a,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function id(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var v_=37297,y_=0;function M_(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}function b_(n){let e=mt.getPrimaries(mt.workingColorSpace),t=mt.getPrimaries(n),i;switch(e===t?i="":e===io&&t===no?i="LinearDisplayP3ToLinearSRGB":e===no&&t===io&&(i="LinearSRGBToLinearDisplayP3"),n){case Ai:case Bo:return[i,"LinearTransferOETF"];case Vt:case jc:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function sd(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+M_(n.getShaderSource(e),a)}else return s}function E_(n,e){let t=b_(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function S_(n,e){let t;switch(e){case Wp:t="Linear";break;case Xp:t="Reinhard";break;case qp:t="OptimizedCineon";break;case Yp:t="ACESFilmic";break;case $p:t="AgX";break;case Zp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function w_(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter($s).join(`
`)}function T_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter($s).join(`
`)}function A_(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function R_(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function $s(n){return n!==""}function rd(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ad(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var C_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ec(n){return n.replace(C_,L_)}var P_=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function L_(n,e){let t=Ke[e];if(t===void 0){let i=P_.get(e);if(i!==void 0)t=Ke[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Ec(t)}var I_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function od(n){return n.replace(I_,D_)}function D_(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ld(n){let e="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function U_(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Io?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Do?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ei&&(e="SHADOWMAP_TYPE_VSM"),e}function N_(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case js:case Qs:e="ENVMAP_TYPE_CUBE";break;case No:e="ENVMAP_TYPE_CUBE_UV";break}return e}function O_(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Qs:e="ENVMAP_MODE_REFRACTION";break}return e}function F_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Uo:e="ENVMAP_BLENDING_MULTIPLY";break;case Gp:e="ENVMAP_BLENDING_MIX";break;case Vp:e="ENVMAP_BLENDING_ADD";break}return e}function B_(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function z_(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=U_(t),c=N_(t),h=O_(t),u=F_(t),d=B_(t),f=t.isWebGL2?"":w_(t),x=T_(t),g=A_(r),m=s.createProgram(),p,v,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter($s).join(`
`),p.length>0&&(p+=`
`),v=[f,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter($s).join(`
`),v.length>0&&(v+=`
`)):(p=[ld(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($s).join(`
`),v=[f,ld(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==qi?"#define TONE_MAPPING":"",t.toneMapping!==qi?Ke.tonemapping_pars_fragment:"",t.toneMapping!==qi?S_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,E_("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter($s).join(`
`)),a=Ec(a),a=rd(a,t),a=ad(a,t),o=Ec(o),o=rd(o,t),o=ad(o,t),a=od(a),o=od(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[x,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,v=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Au?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Au?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let A=y+p+a,I=y+v+o,P=id(s,s.VERTEX_SHADER,A),L=id(s,s.FRAGMENT_SHADER,I);s.attachShader(m,P),s.attachShader(m,L),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function F(q){if(n.debug.checkShaderErrors){let he=s.getProgramInfoLog(m).trim(),U=s.getShaderInfoLog(P).trim(),B=s.getShaderInfoLog(L).trim(),Y=!0,ee=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(Y=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,P,L);else{let K=sd(s,P,"vertex"),J=sd(s,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Program Info Log: `+he+`
`+K+`
`+J)}else he!==""?console.warn("THREE.WebGLProgram: Program Info Log:",he):(U===""||B==="")&&(ee=!1);ee&&(q.diagnostics={runnable:Y,programLog:he,vertexShader:{log:U,prefix:p},fragmentShader:{log:B,prefix:v}})}s.deleteShader(P),s.deleteShader(L),b=new Ks(s,m),w=R_(s,m)}let b;this.getUniforms=function(){return b===void 0&&F(this),b};let w;this.getAttributes=function(){return w===void 0&&F(this),w};let V=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return V===!1&&(V=s.getProgramParameter(m,v_)),V},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=y_++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=P,this.fragmentShader=L,this}var H_=0,Sc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new wc(e),t.set(e,i)),i}},wc=class{constructor(e){this.id=H_++,this.code=e,this.usedTimes=0}};function k_(n,e,t,i,s,r,a){let o=new ho,l=new Sc,c=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(b){return b===0?"uv":`uv${b}`}function m(b,w,V,q,he){let U=q.fog,B=he.geometry,Y=b.isMeshStandardMaterial?q.environment:null,ee=(b.isMeshStandardMaterial?t:e).get(b.envMap||Y),K=ee&&ee.mapping===No?ee.image.height:null,J=x[b.type];b.precision!==null&&(f=s.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));let re=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,ce=re!==void 0?re.length:0,be=0;B.morphAttributes.position!==void 0&&(be=1),B.morphAttributes.normal!==void 0&&(be=2),B.morphAttributes.color!==void 0&&(be=3);let X,ne,xe,Le;if(J){let gn=ci[J];X=gn.vertexShader,ne=gn.fragmentShader}else X=b.vertexShader,ne=b.fragmentShader,l.update(b),xe=l.getVertexShaderID(b),Le=l.getFragmentShaderID(b);let Ce=n.getRenderTarget(),Ye=he.isInstancedMesh===!0,$e=he.isBatchedMesh===!0,ze=!!b.map,ct=!!b.matcap,z=!!ee,mn=!!b.aoMap,Ue=!!b.lightMap,Xe=!!b.bumpMap,we=!!b.normalMap,Ct=!!b.displacementMap,je=!!b.emissiveMap,T=!!b.metalnessMap,E=!!b.roughnessMap,k=b.anisotropy>0,oe=b.clearcoat>0,se=b.iridescence>0,le=b.sheen>0,Te=b.transmission>0,ge=k&&!!b.anisotropyMap,Ee=oe&&!!b.clearcoatMap,Be=oe&&!!b.clearcoatNormalMap,Qe=oe&&!!b.clearcoatRoughnessMap,ie=se&&!!b.iridescenceMap,pt=se&&!!b.iridescenceThicknessMap,ot=le&&!!b.sheenColorMap,Ve=le&&!!b.sheenRoughnessMap,Ie=!!b.specularMap,Se=!!b.specularColorMap,Je=!!b.specularIntensityMap,dt=Te&&!!b.transmissionMap,It=Te&&!!b.thicknessMap,nt=!!b.gradientMap,de=!!b.alphaMap,D=b.alphaTest>0,pe=!!b.alphaHash,me=!!b.extensions,He=!!B.attributes.uv1,Ne=!!B.attributes.uv2,_t=!!B.attributes.uv3,vt=qi;return b.toneMapped&&(Ce===null||Ce.isXRRenderTarget===!0)&&(vt=n.toneMapping),{isWebGL2:h,shaderID:J,shaderType:b.type,shaderName:b.name,vertexShader:X,fragmentShader:ne,defines:b.defines,customVertexShaderID:xe,customFragmentShaderID:Le,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:$e,instancing:Ye,instancingColor:Ye&&he.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:Ce===null?n.outputColorSpace:Ce.isXRRenderTarget===!0?Ce.texture.colorSpace:Ai,map:ze,matcap:ct,envMap:z,envMapMode:z&&ee.mapping,envMapCubeUVHeight:K,aoMap:mn,lightMap:Ue,bumpMap:Xe,normalMap:we,displacementMap:d&&Ct,emissiveMap:je,normalMapObjectSpace:we&&b.normalMapType===am,normalMapTangentSpace:we&&b.normalMapType===Fo,metalnessMap:T,roughnessMap:E,anisotropy:k,anisotropyMap:ge,clearcoat:oe,clearcoatMap:Ee,clearcoatNormalMap:Be,clearcoatRoughnessMap:Qe,iridescence:se,iridescenceMap:ie,iridescenceThicknessMap:pt,sheen:le,sheenColorMap:ot,sheenRoughnessMap:Ve,specularMap:Ie,specularColorMap:Se,specularIntensityMap:Je,transmission:Te,transmissionMap:dt,thicknessMap:It,gradientMap:nt,opaque:b.transparent===!1&&b.blending===Xi,alphaMap:de,alphaTest:D,alphaHash:pe,combine:b.combine,mapUv:ze&&g(b.map.channel),aoMapUv:mn&&g(b.aoMap.channel),lightMapUv:Ue&&g(b.lightMap.channel),bumpMapUv:Xe&&g(b.bumpMap.channel),normalMapUv:we&&g(b.normalMap.channel),displacementMapUv:Ct&&g(b.displacementMap.channel),emissiveMapUv:je&&g(b.emissiveMap.channel),metalnessMapUv:T&&g(b.metalnessMap.channel),roughnessMapUv:E&&g(b.roughnessMap.channel),anisotropyMapUv:ge&&g(b.anisotropyMap.channel),clearcoatMapUv:Ee&&g(b.clearcoatMap.channel),clearcoatNormalMapUv:Be&&g(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Qe&&g(b.clearcoatRoughnessMap.channel),iridescenceMapUv:ie&&g(b.iridescenceMap.channel),iridescenceThicknessMapUv:pt&&g(b.iridescenceThicknessMap.channel),sheenColorMapUv:ot&&g(b.sheenColorMap.channel),sheenRoughnessMapUv:Ve&&g(b.sheenRoughnessMap.channel),specularMapUv:Ie&&g(b.specularMap.channel),specularColorMapUv:Se&&g(b.specularColorMap.channel),specularIntensityMapUv:Je&&g(b.specularIntensityMap.channel),transmissionMapUv:dt&&g(b.transmissionMap.channel),thicknessMapUv:It&&g(b.thicknessMap.channel),alphaMapUv:de&&g(b.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(we||k),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,vertexUv1s:He,vertexUv2s:Ne,vertexUv3s:_t,pointsUvs:he.isPoints===!0&&!!B.attributes.uv&&(ze||de),fog:!!U,useFog:b.fog===!0,fogExp2:U&&U.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:he.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:be,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&V.length>0,shadowMapType:n.shadowMap.type,toneMapping:vt,useLegacyLights:n._useLegacyLights,decodeVideoTexture:ze&&b.map.isVideoTexture===!0&&mt.getTransfer(b.map.colorSpace)===bt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===At,flipSided:b.side===Sn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionDerivatives:me&&b.extensions.derivatives===!0,extensionFragDepth:me&&b.extensions.fragDepth===!0,extensionDrawBuffers:me&&b.extensions.drawBuffers===!0,extensionShaderTextureLOD:me&&b.extensions.shaderTextureLOD===!0,extensionClipCullDistance:me&&b.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()}}function p(b){let w=[];if(b.shaderID?w.push(b.shaderID):(w.push(b.customVertexShaderID),w.push(b.customFragmentShaderID)),b.defines!==void 0)for(let V in b.defines)w.push(V),w.push(b.defines[V]);return b.isRawShaderMaterial===!1&&(v(w,b),y(w,b),w.push(n.outputColorSpace)),w.push(b.customProgramCacheKey),w.join()}function v(b,w){b.push(w.precision),b.push(w.outputColorSpace),b.push(w.envMapMode),b.push(w.envMapCubeUVHeight),b.push(w.mapUv),b.push(w.alphaMapUv),b.push(w.lightMapUv),b.push(w.aoMapUv),b.push(w.bumpMapUv),b.push(w.normalMapUv),b.push(w.displacementMapUv),b.push(w.emissiveMapUv),b.push(w.metalnessMapUv),b.push(w.roughnessMapUv),b.push(w.anisotropyMapUv),b.push(w.clearcoatMapUv),b.push(w.clearcoatNormalMapUv),b.push(w.clearcoatRoughnessMapUv),b.push(w.iridescenceMapUv),b.push(w.iridescenceThicknessMapUv),b.push(w.sheenColorMapUv),b.push(w.sheenRoughnessMapUv),b.push(w.specularMapUv),b.push(w.specularColorMapUv),b.push(w.specularIntensityMapUv),b.push(w.transmissionMapUv),b.push(w.thicknessMapUv),b.push(w.combine),b.push(w.fogExp2),b.push(w.sizeAttenuation),b.push(w.morphTargetsCount),b.push(w.morphAttributeCount),b.push(w.numDirLights),b.push(w.numPointLights),b.push(w.numSpotLights),b.push(w.numSpotLightMaps),b.push(w.numHemiLights),b.push(w.numRectAreaLights),b.push(w.numDirLightShadows),b.push(w.numPointLightShadows),b.push(w.numSpotLightShadows),b.push(w.numSpotLightShadowsWithMaps),b.push(w.numLightProbes),b.push(w.shadowMapType),b.push(w.toneMapping),b.push(w.numClippingPlanes),b.push(w.numClipIntersection),b.push(w.depthPacking)}function y(b,w){o.disableAll(),w.isWebGL2&&o.enable(0),w.supportsVertexTextures&&o.enable(1),w.instancing&&o.enable(2),w.instancingColor&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),b.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.skinning&&o.enable(4),w.morphTargets&&o.enable(5),w.morphNormals&&o.enable(6),w.morphColors&&o.enable(7),w.premultipliedAlpha&&o.enable(8),w.shadowMapEnabled&&o.enable(9),w.useLegacyLights&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),b.push(o.mask)}function A(b){let w=x[b.type],V;if(w){let q=ci[w];V=or.clone(q.uniforms)}else V=b.uniforms;return V}function I(b,w){let V;for(let q=0,he=c.length;q<he;q++){let U=c[q];if(U.cacheKey===w){V=U,++V.usedTimes;break}}return V===void 0&&(V=new z_(n,w,b,r),c.push(V)),V}function P(b){if(--b.usedTimes===0){let w=c.indexOf(b);c[w]=c[c.length-1],c.pop(),b.destroy()}}function L(b){l.remove(b)}function F(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:A,acquireProgram:I,releaseProgram:P,releaseShaderCache:L,programs:c,dispose:F}}function G_(){let n=new WeakMap;function e(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function t(r){n.delete(r)}function i(r,a,o){n.get(r)[a]=o}function s(){n=new WeakMap}return{get:e,remove:t,update:i,dispose:s}}function V_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function cd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function hd(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(u,d,f,x,g,m){let p=n[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:x,renderOrder:u.renderOrder,z:g,group:m},n[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=x,p.renderOrder=u.renderOrder,p.z=g,p.group=m),e++,p}function o(u,d,f,x,g,m){let p=a(u,d,f,x,g,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(u,d,f,x,g,m){let p=a(u,d,f,x,g,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,d){t.length>1&&t.sort(u||V_),i.length>1&&i.sort(d||cd),s.length>1&&s.sort(d||cd)}function h(){for(let u=e,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function W_(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new hd,n.set(i,[a])):s>=r.length?(a=new hd,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function X_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new R,color:new j};break;case"SpotLight":t={position:new R,direction:new R,color:new j,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new j,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new j,groundColor:new j};break;case"RectAreaLight":t={color:new j,position:new R,halfWidth:new R,halfHeight:new R};break}return n[e.id]=t,t}}}function q_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Y_=0;function Z_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function $_(n,e){let t=new X_,i=q_(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new R);let r=new R,a=new Rt,o=new Rt;function l(h,u){let d=0,f=0,x=0;for(let q=0;q<9;q++)s.probe[q].set(0,0,0);let g=0,m=0,p=0,v=0,y=0,A=0,I=0,P=0,L=0,F=0,b=0;h.sort(Z_);let w=u===!0?Math.PI:1;for(let q=0,he=h.length;q<he;q++){let U=h[q],B=U.color,Y=U.intensity,ee=U.distance,K=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)d+=B.r*Y*w,f+=B.g*Y*w,x+=B.b*Y*w;else if(U.isLightProbe){for(let J=0;J<9;J++)s.probe[J].addScaledVector(U.sh.coefficients[J],Y);b++}else if(U.isDirectionalLight){let J=t.get(U);if(J.color.copy(U.color).multiplyScalar(U.intensity*w),U.castShadow){let re=U.shadow,ce=i.get(U);ce.shadowBias=re.bias,ce.shadowNormalBias=re.normalBias,ce.shadowRadius=re.radius,ce.shadowMapSize=re.mapSize,s.directionalShadow[g]=ce,s.directionalShadowMap[g]=K,s.directionalShadowMatrix[g]=U.shadow.matrix,A++}s.directional[g]=J,g++}else if(U.isSpotLight){let J=t.get(U);J.position.setFromMatrixPosition(U.matrixWorld),J.color.copy(B).multiplyScalar(Y*w),J.distance=ee,J.coneCos=Math.cos(U.angle),J.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),J.decay=U.decay,s.spot[p]=J;let re=U.shadow;if(U.map&&(s.spotLightMap[L]=U.map,L++,re.updateMatrices(U),U.castShadow&&F++),s.spotLightMatrix[p]=re.matrix,U.castShadow){let ce=i.get(U);ce.shadowBias=re.bias,ce.shadowNormalBias=re.normalBias,ce.shadowRadius=re.radius,ce.shadowMapSize=re.mapSize,s.spotShadow[p]=ce,s.spotShadowMap[p]=K,P++}p++}else if(U.isRectAreaLight){let J=t.get(U);J.color.copy(B).multiplyScalar(Y),J.halfWidth.set(U.width*.5,0,0),J.halfHeight.set(0,U.height*.5,0),s.rectArea[v]=J,v++}else if(U.isPointLight){let J=t.get(U);if(J.color.copy(U.color).multiplyScalar(U.intensity*w),J.distance=U.distance,J.decay=U.decay,U.castShadow){let re=U.shadow,ce=i.get(U);ce.shadowBias=re.bias,ce.shadowNormalBias=re.normalBias,ce.shadowRadius=re.radius,ce.shadowMapSize=re.mapSize,ce.shadowCameraNear=re.camera.near,ce.shadowCameraFar=re.camera.far,s.pointShadow[m]=ce,s.pointShadowMap[m]=K,s.pointShadowMatrix[m]=U.shadow.matrix,I++}s.point[m]=J,m++}else if(U.isHemisphereLight){let J=t.get(U);J.skyColor.copy(U.color).multiplyScalar(Y*w),J.groundColor.copy(U.groundColor).multiplyScalar(Y*w),s.hemi[y]=J,y++}}v>0&&(e.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=fe.LTC_FLOAT_1,s.rectAreaLTC2=fe.LTC_FLOAT_2):(s.rectAreaLTC1=fe.LTC_HALF_1,s.rectAreaLTC2=fe.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=fe.LTC_FLOAT_1,s.rectAreaLTC2=fe.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=fe.LTC_HALF_1,s.rectAreaLTC2=fe.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=d,s.ambient[1]=f,s.ambient[2]=x;let V=s.hash;(V.directionalLength!==g||V.pointLength!==m||V.spotLength!==p||V.rectAreaLength!==v||V.hemiLength!==y||V.numDirectionalShadows!==A||V.numPointShadows!==I||V.numSpotShadows!==P||V.numSpotMaps!==L||V.numLightProbes!==b)&&(s.directional.length=g,s.spot.length=p,s.rectArea.length=v,s.point.length=m,s.hemi.length=y,s.directionalShadow.length=A,s.directionalShadowMap.length=A,s.pointShadow.length=I,s.pointShadowMap.length=I,s.spotShadow.length=P,s.spotShadowMap.length=P,s.directionalShadowMatrix.length=A,s.pointShadowMatrix.length=I,s.spotLightMatrix.length=P+L-F,s.spotLightMap.length=L,s.numSpotLightShadowsWithMaps=F,s.numLightProbes=b,V.directionalLength=g,V.pointLength=m,V.spotLength=p,V.rectAreaLength=v,V.hemiLength=y,V.numDirectionalShadows=A,V.numPointShadows=I,V.numSpotShadows=P,V.numSpotMaps=L,V.numLightProbes=b,s.version=Y_++)}function c(h,u){let d=0,f=0,x=0,g=0,m=0,p=u.matrixWorldInverse;for(let v=0,y=h.length;v<y;v++){let A=h[v];if(A.isDirectionalLight){let I=s.directional[d];I.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),I.direction.sub(r),I.direction.transformDirection(p),d++}else if(A.isSpotLight){let I=s.spot[x];I.position.setFromMatrixPosition(A.matrixWorld),I.position.applyMatrix4(p),I.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),I.direction.sub(r),I.direction.transformDirection(p),x++}else if(A.isRectAreaLight){let I=s.rectArea[g];I.position.setFromMatrixPosition(A.matrixWorld),I.position.applyMatrix4(p),o.identity(),a.copy(A.matrixWorld),a.premultiply(p),o.extractRotation(a),I.halfWidth.set(A.width*.5,0,0),I.halfHeight.set(0,A.height*.5,0),I.halfWidth.applyMatrix4(o),I.halfHeight.applyMatrix4(o),g++}else if(A.isPointLight){let I=s.point[f];I.position.setFromMatrixPosition(A.matrixWorld),I.position.applyMatrix4(p),f++}else if(A.isHemisphereLight){let I=s.hemi[m];I.direction.setFromMatrixPosition(A.matrixWorld),I.direction.transformDirection(p),m++}}}return{setup:l,setupView:c,state:s}}function ud(n,e){let t=new $_(n,e),i=[],s=[];function r(){i.length=0,s.length=0}function a(u){i.push(u)}function o(u){s.push(u)}function l(u){t.setup(i,u)}function c(u){t.setupView(i,u)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:t},setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function J_(n,e){let t=new WeakMap;function i(r,a=0){let o=t.get(r),l;return o===void 0?(l=new ud(n,e),t.set(r,[l])):a>=o.length?(l=new ud(n,e),o.push(l)):l=o[a],l}function s(){t=new WeakMap}return{get:i,dispose:s}}var ir=class extends ui{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Tc=class extends ui{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},K_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,j_=`uniform sampler2D shadow_pass;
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
}`;function Q_(n,e,t){let i=new Br,s=new ae,r=new ae,a=new Tt,o=new ir({depthPacking:Oo}),l=new Tc,c={},h=t.maxTextureSize,u={[$i]:Sn,[Sn]:$i,[At]:At},d=new Xt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:K_,fragmentShader:j_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let x=new Lt;x.setAttribute("position",new Wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new ue(x,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Io;let p=this.type;this.render=function(P,L,F){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||P.length===0)return;let b=n.getRenderTarget(),w=n.getActiveCubeFace(),V=n.getActiveMipmapLevel(),q=n.state;q.setBlending(hi),q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);let he=p!==Ei&&this.type===Ei,U=p===Ei&&this.type!==Ei;for(let B=0,Y=P.length;B<Y;B++){let ee=P[B],K=ee.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",ee,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);let J=K.getFrameExtents();if(s.multiply(J),r.copy(K.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/J.x),s.x=r.x*J.x,K.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/J.y),s.y=r.y*J.y,K.mapSize.y=r.y)),K.map===null||he===!0||U===!0){let ce=this.type!==Ei?{minFilter:yn,magFilter:yn}:{};K.map!==null&&K.map.dispose(),K.map=new tn(s.x,s.y,ce),K.map.texture.name=ee.name+".shadowMap",K.camera.updateProjectionMatrix()}n.setRenderTarget(K.map),n.clear();let re=K.getViewportCount();for(let ce=0;ce<re;ce++){let be=K.getViewport(ce);a.set(r.x*be.x,r.y*be.y,r.x*be.z,r.y*be.w),q.viewport(a),K.updateMatrices(ee,ce),i=K.getFrustum(),A(L,F,K.camera,ee,this.type)}K.isPointLightShadow!==!0&&this.type===Ei&&v(K,F),K.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(b,w,V)};function v(P,L){let F=e.update(g);d.defines.VSM_SAMPLES!==P.blurSamples&&(d.defines.VSM_SAMPLES=P.blurSamples,f.defines.VSM_SAMPLES=P.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new tn(s.x,s.y)),d.uniforms.shadow_pass.value=P.map.texture,d.uniforms.resolution.value=P.mapSize,d.uniforms.radius.value=P.radius,n.setRenderTarget(P.mapPass),n.clear(),n.renderBufferDirect(L,null,F,d,g,null),f.uniforms.shadow_pass.value=P.mapPass.texture,f.uniforms.resolution.value=P.mapSize,f.uniforms.radius.value=P.radius,n.setRenderTarget(P.map),n.clear(),n.renderBufferDirect(L,null,F,f,g,null)}function y(P,L,F,b){let w=null,V=F.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(V!==void 0)w=V;else if(w=F.isPointLight===!0?l:o,n.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){let q=w.uuid,he=L.uuid,U=c[q];U===void 0&&(U={},c[q]=U);let B=U[he];B===void 0&&(B=w.clone(),U[he]=B,L.addEventListener("dispose",I)),w=B}if(w.visible=L.visible,w.wireframe=L.wireframe,b===Ei?w.side=L.shadowSide!==null?L.shadowSide:L.side:w.side=L.shadowSide!==null?L.shadowSide:u[L.side],w.alphaMap=L.alphaMap,w.alphaTest=L.alphaTest,w.map=L.map,w.clipShadows=L.clipShadows,w.clippingPlanes=L.clippingPlanes,w.clipIntersection=L.clipIntersection,w.displacementMap=L.displacementMap,w.displacementScale=L.displacementScale,w.displacementBias=L.displacementBias,w.wireframeLinewidth=L.wireframeLinewidth,w.linewidth=L.linewidth,F.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let q=n.properties.get(w);q.light=F}return w}function A(P,L,F,b,w){if(P.visible===!1)return;if(P.layers.test(L.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&w===Ei)&&(!P.frustumCulled||i.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,P.matrixWorld);let he=e.update(P),U=P.material;if(Array.isArray(U)){let B=he.groups;for(let Y=0,ee=B.length;Y<ee;Y++){let K=B[Y],J=U[K.materialIndex];if(J&&J.visible){let re=y(P,J,b,w);P.onBeforeShadow(n,P,L,F,he,re,K),n.renderBufferDirect(F,null,he,re,P,K),P.onAfterShadow(n,P,L,F,he,re,K)}}}else if(U.visible){let B=y(P,U,b,w);P.onBeforeShadow(n,P,L,F,he,B,null),n.renderBufferDirect(F,null,he,B,P,null),P.onAfterShadow(n,P,L,F,he,B,null)}}let q=P.children;for(let he=0,U=q.length;he<U;he++)A(q[he],L,F,b,w)}function I(P){P.target.removeEventListener("dispose",I);for(let F in c){let b=c[F],w=P.target.uuid;w in b&&(b[w].dispose(),delete b[w])}}}function ev(n,e,t){let i=t.isWebGL2;function s(){let D=!1,pe=new Tt,me=null,He=new Tt(0,0,0,0);return{setMask:function(Ne){me!==Ne&&!D&&(n.colorMask(Ne,Ne,Ne,Ne),me=Ne)},setLocked:function(Ne){D=Ne},setClear:function(Ne,_t,vt,Jt,gn){gn===!0&&(Ne*=Jt,_t*=Jt,vt*=Jt),pe.set(Ne,_t,vt,Jt),He.equals(pe)===!1&&(n.clearColor(Ne,_t,vt,Jt),He.copy(pe))},reset:function(){D=!1,me=null,He.set(-1,0,0,0)}}}function r(){let D=!1,pe=null,me=null,He=null;return{setTest:function(Ne){Ne?$e(n.DEPTH_TEST):ze(n.DEPTH_TEST)},setMask:function(Ne){pe!==Ne&&!D&&(n.depthMask(Ne),pe=Ne)},setFunc:function(Ne){if(me!==Ne){switch(Ne){case Np:n.depthFunc(n.NEVER);break;case Op:n.depthFunc(n.ALWAYS);break;case Fp:n.depthFunc(n.LESS);break;case ja:n.depthFunc(n.LEQUAL);break;case Bp:n.depthFunc(n.EQUAL);break;case zp:n.depthFunc(n.GEQUAL);break;case Hp:n.depthFunc(n.GREATER);break;case kp:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}me=Ne}},setLocked:function(Ne){D=Ne},setClear:function(Ne){He!==Ne&&(n.clearDepth(Ne),He=Ne)},reset:function(){D=!1,pe=null,me=null,He=null}}}function a(){let D=!1,pe=null,me=null,He=null,Ne=null,_t=null,vt=null,Jt=null,gn=null;return{setTest:function(yt){D||(yt?$e(n.STENCIL_TEST):ze(n.STENCIL_TEST))},setMask:function(yt){pe!==yt&&!D&&(n.stencilMask(yt),pe=yt)},setFunc:function(yt,xn,li){(me!==yt||He!==xn||Ne!==li)&&(n.stencilFunc(yt,xn,li),me=yt,He=xn,Ne=li)},setOp:function(yt,xn,li){(_t!==yt||vt!==xn||Jt!==li)&&(n.stencilOp(yt,xn,li),_t=yt,vt=xn,Jt=li)},setLocked:function(yt){D=yt},setClear:function(yt){gn!==yt&&(n.clearStencil(yt),gn=yt)},reset:function(){D=!1,pe=null,me=null,He=null,Ne=null,_t=null,vt=null,Jt=null,gn=null}}}let o=new s,l=new r,c=new a,h=new WeakMap,u=new WeakMap,d={},f={},x=new WeakMap,g=[],m=null,p=!1,v=null,y=null,A=null,I=null,P=null,L=null,F=null,b=new j(0,0,0),w=0,V=!1,q=null,he=null,U=null,B=null,Y=null,ee=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,J=0,re=n.getParameter(n.VERSION);re.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(re)[1]),K=J>=1):re.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(re)[1]),K=J>=2);let ce=null,be={},X=n.getParameter(n.SCISSOR_BOX),ne=n.getParameter(n.VIEWPORT),xe=new Tt().fromArray(X),Le=new Tt().fromArray(ne);function Ce(D,pe,me,He){let Ne=new Uint8Array(4),_t=n.createTexture();n.bindTexture(D,_t),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let vt=0;vt<me;vt++)i&&(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)?n.texImage3D(pe,0,n.RGBA,1,1,He,0,n.RGBA,n.UNSIGNED_BYTE,Ne):n.texImage2D(pe+vt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ne);return _t}let Ye={};Ye[n.TEXTURE_2D]=Ce(n.TEXTURE_2D,n.TEXTURE_2D,1),Ye[n.TEXTURE_CUBE_MAP]=Ce(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(Ye[n.TEXTURE_2D_ARRAY]=Ce(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ye[n.TEXTURE_3D]=Ce(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),c.setClear(0),$e(n.DEPTH_TEST),l.setFunc(ja),je(!1),T(qh),$e(n.CULL_FACE),we(hi);function $e(D){d[D]!==!0&&(n.enable(D),d[D]=!0)}function ze(D){d[D]!==!1&&(n.disable(D),d[D]=!1)}function ct(D,pe){return f[D]!==pe?(n.bindFramebuffer(D,pe),f[D]=pe,i&&(D===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=pe),D===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=pe)),!0):!1}function z(D,pe){let me=g,He=!1;if(D)if(me=x.get(pe),me===void 0&&(me=[],x.set(pe,me)),D.isWebGLMultipleRenderTargets){let Ne=D.texture;if(me.length!==Ne.length||me[0]!==n.COLOR_ATTACHMENT0){for(let _t=0,vt=Ne.length;_t<vt;_t++)me[_t]=n.COLOR_ATTACHMENT0+_t;me.length=Ne.length,He=!0}}else me[0]!==n.COLOR_ATTACHMENT0&&(me[0]=n.COLOR_ATTACHMENT0,He=!0);else me[0]!==n.BACK&&(me[0]=n.BACK,He=!0);He&&(t.isWebGL2?n.drawBuffers(me):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(me))}function mn(D){return m!==D?(n.useProgram(D),m=D,!0):!1}let Ue={[us]:n.FUNC_ADD,[yp]:n.FUNC_SUBTRACT,[Mp]:n.FUNC_REVERSE_SUBTRACT};if(i)Ue[$h]=n.MIN,Ue[Jh]=n.MAX;else{let D=e.get("EXT_blend_minmax");D!==null&&(Ue[$h]=D.MIN_EXT,Ue[Jh]=D.MAX_EXT)}let Xe={[bp]:n.ZERO,[Ep]:n.ONE,[Sp]:n.SRC_COLOR,[ac]:n.SRC_ALPHA,[Pp]:n.SRC_ALPHA_SATURATE,[Rp]:n.DST_COLOR,[Tp]:n.DST_ALPHA,[wp]:n.ONE_MINUS_SRC_COLOR,[oc]:n.ONE_MINUS_SRC_ALPHA,[Cp]:n.ONE_MINUS_DST_COLOR,[Ap]:n.ONE_MINUS_DST_ALPHA,[Lp]:n.CONSTANT_COLOR,[Ip]:n.ONE_MINUS_CONSTANT_COLOR,[Dp]:n.CONSTANT_ALPHA,[Up]:n.ONE_MINUS_CONSTANT_ALPHA};function we(D,pe,me,He,Ne,_t,vt,Jt,gn,yt){if(D===hi){p===!0&&(ze(n.BLEND),p=!1);return}if(p===!1&&($e(n.BLEND),p=!0),D!==vp){if(D!==v||yt!==V){if((y!==us||P!==us)&&(n.blendEquation(n.FUNC_ADD),y=us,P=us),yt)switch(D){case Xi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Bt:n.blendFunc(n.ONE,n.ONE);break;case Yh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Zh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Xi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Bt:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Yh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Zh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}A=null,I=null,L=null,F=null,b.set(0,0,0),w=0,v=D,V=yt}return}Ne=Ne||pe,_t=_t||me,vt=vt||He,(pe!==y||Ne!==P)&&(n.blendEquationSeparate(Ue[pe],Ue[Ne]),y=pe,P=Ne),(me!==A||He!==I||_t!==L||vt!==F)&&(n.blendFuncSeparate(Xe[me],Xe[He],Xe[_t],Xe[vt]),A=me,I=He,L=_t,F=vt),(Jt.equals(b)===!1||gn!==w)&&(n.blendColor(Jt.r,Jt.g,Jt.b,gn),b.copy(Jt),w=gn),v=D,V=!1}function Ct(D,pe){D.side===At?ze(n.CULL_FACE):$e(n.CULL_FACE);let me=D.side===Sn;pe&&(me=!me),je(me),D.blending===Xi&&D.transparent===!1?we(hi):we(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),l.setFunc(D.depthFunc),l.setTest(D.depthTest),l.setMask(D.depthWrite),o.setMask(D.colorWrite);let He=D.stencilWrite;c.setTest(He),He&&(c.setMask(D.stencilWriteMask),c.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),c.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),k(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?$e(n.SAMPLE_ALPHA_TO_COVERAGE):ze(n.SAMPLE_ALPHA_TO_COVERAGE)}function je(D){q!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),q=D)}function T(D){D!==xp?($e(n.CULL_FACE),D!==he&&(D===qh?n.cullFace(n.BACK):D===_p?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ze(n.CULL_FACE),he=D}function E(D){D!==U&&(K&&n.lineWidth(D),U=D)}function k(D,pe,me){D?($e(n.POLYGON_OFFSET_FILL),(B!==pe||Y!==me)&&(n.polygonOffset(pe,me),B=pe,Y=me)):ze(n.POLYGON_OFFSET_FILL)}function oe(D){D?$e(n.SCISSOR_TEST):ze(n.SCISSOR_TEST)}function se(D){D===void 0&&(D=n.TEXTURE0+ee-1),ce!==D&&(n.activeTexture(D),ce=D)}function le(D,pe,me){me===void 0&&(ce===null?me=n.TEXTURE0+ee-1:me=ce);let He=be[me];He===void 0&&(He={type:void 0,texture:void 0},be[me]=He),(He.type!==D||He.texture!==pe)&&(ce!==me&&(n.activeTexture(me),ce=me),n.bindTexture(D,pe||Ye[D]),He.type=D,He.texture=pe)}function Te(){let D=be[ce];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function ge(){try{n.compressedTexImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ee(){try{n.compressedTexImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Be(){try{n.texSubImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Qe(){try{n.texSubImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ie(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function pt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ot(){try{n.texStorage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ve(){try{n.texStorage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ie(){try{n.texImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Se(){try{n.texImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Je(D){xe.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),xe.copy(D))}function dt(D){Le.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),Le.copy(D))}function It(D,pe){let me=u.get(pe);me===void 0&&(me=new WeakMap,u.set(pe,me));let He=me.get(D);He===void 0&&(He=n.getUniformBlockIndex(pe,D.name),me.set(D,He))}function nt(D,pe){let He=u.get(pe).get(D);h.get(pe)!==He&&(n.uniformBlockBinding(pe,He,D.__bindingPointIndex),h.set(pe,He))}function de(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},ce=null,be={},f={},x=new WeakMap,g=[],m=null,p=!1,v=null,y=null,A=null,I=null,P=null,L=null,F=null,b=new j(0,0,0),w=0,V=!1,q=null,he=null,U=null,B=null,Y=null,xe.set(0,0,n.canvas.width,n.canvas.height),Le.set(0,0,n.canvas.width,n.canvas.height),o.reset(),l.reset(),c.reset()}return{buffers:{color:o,depth:l,stencil:c},enable:$e,disable:ze,bindFramebuffer:ct,drawBuffers:z,useProgram:mn,setBlending:we,setMaterial:Ct,setFlipSided:je,setCullFace:T,setLineWidth:E,setPolygonOffset:k,setScissorTest:oe,activeTexture:se,bindTexture:le,unbindTexture:Te,compressedTexImage2D:ge,compressedTexImage3D:Ee,texImage2D:Ie,texImage3D:Se,updateUBOMapping:It,uniformBlockBinding:nt,texStorage2D:ot,texStorage3D:Ve,texSubImage2D:Be,texSubImage3D:Qe,compressedTexSubImage2D:ie,compressedTexSubImage3D:pt,scissor:Je,viewport:dt,reset:de}}function tv(n,e,t,i,s,r,a){let o=s.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(T,E){return f?new OffscreenCanvas(T,E):ro("canvas")}function g(T,E,k,oe){let se=1;if((T.width>oe||T.height>oe)&&(se=oe/Math.max(T.width,T.height)),se<1||E===!0)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap){let le=E?pc:Math.floor,Te=le(se*T.width),ge=le(se*T.height);u===void 0&&(u=x(Te,ge));let Ee=k?x(Te,ge):u;return Ee.width=Te,Ee.height=ge,Ee.getContext("2d").drawImage(T,0,0,Te,ge),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+T.width+"x"+T.height+") to ("+Te+"x"+ge+")."),Ee}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+T.width+"x"+T.height+")."),T;return T}function m(T){return Ru(T.width)&&Ru(T.height)}function p(T){return o?!1:T.wrapS!==ei||T.wrapT!==ei||T.minFilter!==yn&&T.minFilter!==Hn}function v(T,E){return T.generateMipmaps&&E&&T.minFilter!==yn&&T.minFilter!==Hn}function y(T){n.generateMipmap(T)}function A(T,E,k,oe,se=!1){if(o===!1)return E;if(T!==null){if(n[T]!==void 0)return n[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let le=E;if(E===n.RED&&(k===n.FLOAT&&(le=n.R32F),k===n.HALF_FLOAT&&(le=n.R16F),k===n.UNSIGNED_BYTE&&(le=n.R8)),E===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(le=n.R8UI),k===n.UNSIGNED_SHORT&&(le=n.R16UI),k===n.UNSIGNED_INT&&(le=n.R32UI),k===n.BYTE&&(le=n.R8I),k===n.SHORT&&(le=n.R16I),k===n.INT&&(le=n.R32I)),E===n.RG&&(k===n.FLOAT&&(le=n.RG32F),k===n.HALF_FLOAT&&(le=n.RG16F),k===n.UNSIGNED_BYTE&&(le=n.RG8)),E===n.RGBA){let Te=se?to:mt.getTransfer(oe);k===n.FLOAT&&(le=n.RGBA32F),k===n.HALF_FLOAT&&(le=n.RGBA16F),k===n.UNSIGNED_BYTE&&(le=Te===bt?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT_4_4_4_4&&(le=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(le=n.RGB5_A1)}return(le===n.R16F||le===n.R32F||le===n.RG16F||le===n.RG32F||le===n.RGBA16F||le===n.RGBA32F)&&e.get("EXT_color_buffer_float"),le}function I(T,E,k){return v(T,k)===!0||T.isFramebufferTexture&&T.minFilter!==yn&&T.minFilter!==Hn?Math.log2(Math.max(E.width,E.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?E.mipmaps.length:1}function P(T){return T===yn||T===Kh||T===El?n.NEAREST:n.LINEAR}function L(T){let E=T.target;E.removeEventListener("dispose",L),b(E),E.isVideoTexture&&h.delete(E)}function F(T){let E=T.target;E.removeEventListener("dispose",F),V(E)}function b(T){let E=i.get(T);if(E.__webglInit===void 0)return;let k=T.source,oe=d.get(k);if(oe){let se=oe[E.__cacheKey];se.usedTimes--,se.usedTimes===0&&w(T),Object.keys(oe).length===0&&d.delete(k)}i.remove(T)}function w(T){let E=i.get(T);n.deleteTexture(E.__webglTexture);let k=T.source,oe=d.get(k);delete oe[E.__cacheKey],a.memory.textures--}function V(T){let E=T.texture,k=i.get(T),oe=i.get(E);if(oe.__webglTexture!==void 0&&(n.deleteTexture(oe.__webglTexture),a.memory.textures--),T.depthTexture&&T.depthTexture.dispose(),T.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(k.__webglFramebuffer[se]))for(let le=0;le<k.__webglFramebuffer[se].length;le++)n.deleteFramebuffer(k.__webglFramebuffer[se][le]);else n.deleteFramebuffer(k.__webglFramebuffer[se]);k.__webglDepthbuffer&&n.deleteRenderbuffer(k.__webglDepthbuffer[se])}else{if(Array.isArray(k.__webglFramebuffer))for(let se=0;se<k.__webglFramebuffer.length;se++)n.deleteFramebuffer(k.__webglFramebuffer[se]);else n.deleteFramebuffer(k.__webglFramebuffer);if(k.__webglDepthbuffer&&n.deleteRenderbuffer(k.__webglDepthbuffer),k.__webglMultisampledFramebuffer&&n.deleteFramebuffer(k.__webglMultisampledFramebuffer),k.__webglColorRenderbuffer)for(let se=0;se<k.__webglColorRenderbuffer.length;se++)k.__webglColorRenderbuffer[se]&&n.deleteRenderbuffer(k.__webglColorRenderbuffer[se]);k.__webglDepthRenderbuffer&&n.deleteRenderbuffer(k.__webglDepthRenderbuffer)}if(T.isWebGLMultipleRenderTargets)for(let se=0,le=E.length;se<le;se++){let Te=i.get(E[se]);Te.__webglTexture&&(n.deleteTexture(Te.__webglTexture),a.memory.textures--),i.remove(E[se])}i.remove(E),i.remove(T)}let q=0;function he(){q=0}function U(){let T=q;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),q+=1,T}function B(T){let E=[];return E.push(T.wrapS),E.push(T.wrapT),E.push(T.wrapR||0),E.push(T.magFilter),E.push(T.minFilter),E.push(T.anisotropy),E.push(T.internalFormat),E.push(T.format),E.push(T.type),E.push(T.generateMipmaps),E.push(T.premultiplyAlpha),E.push(T.flipY),E.push(T.unpackAlignment),E.push(T.colorSpace),E.join()}function Y(T,E){let k=i.get(T);if(T.isVideoTexture&&Ct(T),T.isRenderTargetTexture===!1&&T.version>0&&k.__version!==T.version){let oe=T.image;if(oe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{xe(k,T,E);return}}t.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+E)}function ee(T,E){let k=i.get(T);if(T.version>0&&k.__version!==T.version){xe(k,T,E);return}t.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+E)}function K(T,E){let k=i.get(T);if(T.version>0&&k.__version!==T.version){xe(k,T,E);return}t.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+E)}function J(T,E){let k=i.get(T);if(T.version>0&&k.__version!==T.version){Le(k,T,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+E)}let re={[Gn]:n.REPEAT,[ei]:n.CLAMP_TO_EDGE,[hc]:n.MIRRORED_REPEAT},ce={[yn]:n.NEAREST,[Kh]:n.NEAREST_MIPMAP_NEAREST,[El]:n.NEAREST_MIPMAP_LINEAR,[Hn]:n.LINEAR,[Jp]:n.LINEAR_MIPMAP_NEAREST,[Fr]:n.LINEAR_MIPMAP_LINEAR},be={[om]:n.NEVER,[fm]:n.ALWAYS,[lm]:n.LESS,[Ld]:n.LEQUAL,[cm]:n.EQUAL,[dm]:n.GEQUAL,[hm]:n.GREATER,[um]:n.NOTEQUAL};function X(T,E,k){if(k?(n.texParameteri(T,n.TEXTURE_WRAP_S,re[E.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,re[E.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,re[E.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,ce[E.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,ce[E.minFilter])):(n.texParameteri(T,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(T,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(E.wrapS!==ei||E.wrapT!==ei)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(T,n.TEXTURE_MAG_FILTER,P(E.magFilter)),n.texParameteri(T,n.TEXTURE_MIN_FILTER,P(E.minFilter)),E.minFilter!==yn&&E.minFilter!==Hn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),E.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,be[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let oe=e.get("EXT_texture_filter_anisotropic");if(E.magFilter===yn||E.minFilter!==El&&E.minFilter!==Fr||E.type===Wi&&e.has("OES_texture_float_linear")===!1||o===!1&&E.type===In&&e.has("OES_texture_half_float_linear")===!1)return;(E.anisotropy>1||i.get(E).__currentAnisotropy)&&(n.texParameterf(T,oe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy)}}function ne(T,E){let k=!1;T.__webglInit===void 0&&(T.__webglInit=!0,E.addEventListener("dispose",L));let oe=E.source,se=d.get(oe);se===void 0&&(se={},d.set(oe,se));let le=B(E);if(le!==T.__cacheKey){se[le]===void 0&&(se[le]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,k=!0),se[le].usedTimes++;let Te=se[T.__cacheKey];Te!==void 0&&(se[T.__cacheKey].usedTimes--,Te.usedTimes===0&&w(E)),T.__cacheKey=le,T.__webglTexture=se[le].texture}return k}function xe(T,E,k){let oe=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(oe=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(oe=n.TEXTURE_3D);let se=ne(T,E),le=E.source;t.bindTexture(oe,T.__webglTexture,n.TEXTURE0+k);let Te=i.get(le);if(le.version!==Te.__version||se===!0){t.activeTexture(n.TEXTURE0+k);let ge=mt.getPrimaries(mt.workingColorSpace),Ee=E.colorSpace===kn?null:mt.getPrimaries(E.colorSpace),Be=E.colorSpace===kn||ge===Ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be);let Qe=p(E)&&m(E.image)===!1,ie=g(E.image,Qe,!1,s.maxTextureSize);ie=je(E,ie);let pt=m(ie)||o,ot=r.convert(E.format,E.colorSpace),Ve=r.convert(E.type),Ie=A(E.internalFormat,ot,Ve,E.colorSpace,E.isVideoTexture);X(oe,E,pt);let Se,Je=E.mipmaps,dt=o&&E.isVideoTexture!==!0&&Ie!==Cd,It=Te.__version===void 0||se===!0,nt=I(E,ie,pt);if(E.isDepthTexture)Ie=n.DEPTH_COMPONENT,o?E.type===Wi?Ie=n.DEPTH_COMPONENT32F:E.type===Vi?Ie=n.DEPTH_COMPONENT24:E.type===ps?Ie=n.DEPTH24_STENCIL8:Ie=n.DEPTH_COMPONENT16:E.type===Wi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),E.format===ms&&Ie===n.DEPTH_COMPONENT&&E.type!==Kc&&E.type!==Vi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),E.type=Vi,Ve=r.convert(E.type)),E.format===er&&Ie===n.DEPTH_COMPONENT&&(Ie=n.DEPTH_STENCIL,E.type!==ps&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),E.type=ps,Ve=r.convert(E.type))),It&&(dt?t.texStorage2D(n.TEXTURE_2D,1,Ie,ie.width,ie.height):t.texImage2D(n.TEXTURE_2D,0,Ie,ie.width,ie.height,0,ot,Ve,null));else if(E.isDataTexture)if(Je.length>0&&pt){dt&&It&&t.texStorage2D(n.TEXTURE_2D,nt,Ie,Je[0].width,Je[0].height);for(let de=0,D=Je.length;de<D;de++)Se=Je[de],dt?t.texSubImage2D(n.TEXTURE_2D,de,0,0,Se.width,Se.height,ot,Ve,Se.data):t.texImage2D(n.TEXTURE_2D,de,Ie,Se.width,Se.height,0,ot,Ve,Se.data);E.generateMipmaps=!1}else dt?(It&&t.texStorage2D(n.TEXTURE_2D,nt,Ie,ie.width,ie.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,ie.width,ie.height,ot,Ve,ie.data)):t.texImage2D(n.TEXTURE_2D,0,Ie,ie.width,ie.height,0,ot,Ve,ie.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){dt&&It&&t.texStorage3D(n.TEXTURE_2D_ARRAY,nt,Ie,Je[0].width,Je[0].height,ie.depth);for(let de=0,D=Je.length;de<D;de++)Se=Je[de],E.format!==ti?ot!==null?dt?t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,0,Se.width,Se.height,ie.depth,ot,Se.data,0,0):t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,de,Ie,Se.width,Se.height,ie.depth,0,Se.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):dt?t.texSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,0,Se.width,Se.height,ie.depth,ot,Ve,Se.data):t.texImage3D(n.TEXTURE_2D_ARRAY,de,Ie,Se.width,Se.height,ie.depth,0,ot,Ve,Se.data)}else{dt&&It&&t.texStorage2D(n.TEXTURE_2D,nt,Ie,Je[0].width,Je[0].height);for(let de=0,D=Je.length;de<D;de++)Se=Je[de],E.format!==ti?ot!==null?dt?t.compressedTexSubImage2D(n.TEXTURE_2D,de,0,0,Se.width,Se.height,ot,Se.data):t.compressedTexImage2D(n.TEXTURE_2D,de,Ie,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):dt?t.texSubImage2D(n.TEXTURE_2D,de,0,0,Se.width,Se.height,ot,Ve,Se.data):t.texImage2D(n.TEXTURE_2D,de,Ie,Se.width,Se.height,0,ot,Ve,Se.data)}else if(E.isDataArrayTexture)dt?(It&&t.texStorage3D(n.TEXTURE_2D_ARRAY,nt,Ie,ie.width,ie.height,ie.depth),t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,ot,Ve,ie.data)):t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ie,ie.width,ie.height,ie.depth,0,ot,Ve,ie.data);else if(E.isData3DTexture)dt?(It&&t.texStorage3D(n.TEXTURE_3D,nt,Ie,ie.width,ie.height,ie.depth),t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,ot,Ve,ie.data)):t.texImage3D(n.TEXTURE_3D,0,Ie,ie.width,ie.height,ie.depth,0,ot,Ve,ie.data);else if(E.isFramebufferTexture){if(It)if(dt)t.texStorage2D(n.TEXTURE_2D,nt,Ie,ie.width,ie.height);else{let de=ie.width,D=ie.height;for(let pe=0;pe<nt;pe++)t.texImage2D(n.TEXTURE_2D,pe,Ie,de,D,0,ot,Ve,null),de>>=1,D>>=1}}else if(Je.length>0&&pt){dt&&It&&t.texStorage2D(n.TEXTURE_2D,nt,Ie,Je[0].width,Je[0].height);for(let de=0,D=Je.length;de<D;de++)Se=Je[de],dt?t.texSubImage2D(n.TEXTURE_2D,de,0,0,ot,Ve,Se):t.texImage2D(n.TEXTURE_2D,de,Ie,ot,Ve,Se);E.generateMipmaps=!1}else dt?(It&&t.texStorage2D(n.TEXTURE_2D,nt,Ie,ie.width,ie.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,ot,Ve,ie)):t.texImage2D(n.TEXTURE_2D,0,Ie,ot,Ve,ie);v(E,pt)&&y(oe),Te.__version=le.version,E.onUpdate&&E.onUpdate(E)}T.__version=E.version}function Le(T,E,k){if(E.image.length!==6)return;let oe=ne(T,E),se=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+k);let le=i.get(se);if(se.version!==le.__version||oe===!0){t.activeTexture(n.TEXTURE0+k);let Te=mt.getPrimaries(mt.workingColorSpace),ge=E.colorSpace===kn?null:mt.getPrimaries(E.colorSpace),Ee=E.colorSpace===kn||Te===ge?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let Be=E.isCompressedTexture||E.image[0].isCompressedTexture,Qe=E.image[0]&&E.image[0].isDataTexture,ie=[];for(let de=0;de<6;de++)!Be&&!Qe?ie[de]=g(E.image[de],!1,!0,s.maxCubemapSize):ie[de]=Qe?E.image[de].image:E.image[de],ie[de]=je(E,ie[de]);let pt=ie[0],ot=m(pt)||o,Ve=r.convert(E.format,E.colorSpace),Ie=r.convert(E.type),Se=A(E.internalFormat,Ve,Ie,E.colorSpace),Je=o&&E.isVideoTexture!==!0,dt=le.__version===void 0||oe===!0,It=I(E,pt,ot);X(n.TEXTURE_CUBE_MAP,E,ot);let nt;if(Be){Je&&dt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,It,Se,pt.width,pt.height);for(let de=0;de<6;de++){nt=ie[de].mipmaps;for(let D=0;D<nt.length;D++){let pe=nt[D];E.format!==ti?Ve!==null?Je?t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,D,0,0,pe.width,pe.height,Ve,pe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,D,Se,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Je?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,D,0,0,pe.width,pe.height,Ve,Ie,pe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,D,Se,pe.width,pe.height,0,Ve,Ie,pe.data)}}}else{nt=E.mipmaps,Je&&dt&&(nt.length>0&&It++,t.texStorage2D(n.TEXTURE_CUBE_MAP,It,Se,ie[0].width,ie[0].height));for(let de=0;de<6;de++)if(Qe){Je?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,ie[de].width,ie[de].height,Ve,Ie,ie[de].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,Se,ie[de].width,ie[de].height,0,Ve,Ie,ie[de].data);for(let D=0;D<nt.length;D++){let me=nt[D].image[de].image;Je?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,D+1,0,0,me.width,me.height,Ve,Ie,me.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,D+1,Se,me.width,me.height,0,Ve,Ie,me.data)}}else{Je?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,Ve,Ie,ie[de]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,Se,Ve,Ie,ie[de]);for(let D=0;D<nt.length;D++){let pe=nt[D];Je?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,D+1,0,0,Ve,Ie,pe.image[de]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,D+1,Se,Ve,Ie,pe.image[de])}}}v(E,ot)&&y(n.TEXTURE_CUBE_MAP),le.__version=se.version,E.onUpdate&&E.onUpdate(E)}T.__version=E.version}function Ce(T,E,k,oe,se,le){let Te=r.convert(k.format,k.colorSpace),ge=r.convert(k.type),Ee=A(k.internalFormat,Te,ge,k.colorSpace);if(!i.get(E).__hasExternalTextures){let Qe=Math.max(1,E.width>>le),ie=Math.max(1,E.height>>le);se===n.TEXTURE_3D||se===n.TEXTURE_2D_ARRAY?t.texImage3D(se,le,Ee,Qe,ie,E.depth,0,Te,ge,null):t.texImage2D(se,le,Ee,Qe,ie,0,Te,ge,null)}t.bindFramebuffer(n.FRAMEBUFFER,T),we(E)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,oe,se,i.get(k).__webglTexture,0,Xe(E)):(se===n.TEXTURE_2D||se>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,oe,se,i.get(k).__webglTexture,le),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ye(T,E,k){if(n.bindRenderbuffer(n.RENDERBUFFER,T),E.depthBuffer&&!E.stencilBuffer){let oe=o===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(k||we(E)){let se=E.depthTexture;se&&se.isDepthTexture&&(se.type===Wi?oe=n.DEPTH_COMPONENT32F:se.type===Vi&&(oe=n.DEPTH_COMPONENT24));let le=Xe(E);we(E)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,le,oe,E.width,E.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,le,oe,E.width,E.height)}else n.renderbufferStorage(n.RENDERBUFFER,oe,E.width,E.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,T)}else if(E.depthBuffer&&E.stencilBuffer){let oe=Xe(E);k&&we(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,oe,n.DEPTH24_STENCIL8,E.width,E.height):we(E)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,oe,n.DEPTH24_STENCIL8,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,T)}else{let oe=E.isWebGLMultipleRenderTargets===!0?E.texture:[E.texture];for(let se=0;se<oe.length;se++){let le=oe[se],Te=r.convert(le.format,le.colorSpace),ge=r.convert(le.type),Ee=A(le.internalFormat,Te,ge,le.colorSpace),Be=Xe(E);k&&we(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Be,Ee,E.width,E.height):we(E)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Be,Ee,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Ee,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function $e(T,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,T),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(E.depthTexture).__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),Y(E.depthTexture,0);let oe=i.get(E.depthTexture).__webglTexture,se=Xe(E);if(E.depthTexture.format===ms)we(E)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,oe,0,se):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,oe,0);else if(E.depthTexture.format===er)we(E)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,oe,0,se):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,oe,0);else throw new Error("Unknown depthTexture format")}function ze(T){let E=i.get(T),k=T.isWebGLCubeRenderTarget===!0;if(T.depthTexture&&!E.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");$e(E.__webglFramebuffer,T)}else if(k){E.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[oe]),E.__webglDepthbuffer[oe]=n.createRenderbuffer(),Ye(E.__webglDepthbuffer[oe],T,!1)}else t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer=n.createRenderbuffer(),Ye(E.__webglDepthbuffer,T,!1);t.bindFramebuffer(n.FRAMEBUFFER,null)}function ct(T,E,k){let oe=i.get(T);E!==void 0&&Ce(oe.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&ze(T)}function z(T){let E=T.texture,k=i.get(T),oe=i.get(E);T.addEventListener("dispose",F),T.isWebGLMultipleRenderTargets!==!0&&(oe.__webglTexture===void 0&&(oe.__webglTexture=n.createTexture()),oe.__version=E.version,a.memory.textures++);let se=T.isWebGLCubeRenderTarget===!0,le=T.isWebGLMultipleRenderTargets===!0,Te=m(T)||o;if(se){k.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(o&&E.mipmaps&&E.mipmaps.length>0){k.__webglFramebuffer[ge]=[];for(let Ee=0;Ee<E.mipmaps.length;Ee++)k.__webglFramebuffer[ge][Ee]=n.createFramebuffer()}else k.__webglFramebuffer[ge]=n.createFramebuffer()}else{if(o&&E.mipmaps&&E.mipmaps.length>0){k.__webglFramebuffer=[];for(let ge=0;ge<E.mipmaps.length;ge++)k.__webglFramebuffer[ge]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(le)if(s.drawBuffers){let ge=T.texture;for(let Ee=0,Be=ge.length;Ee<Be;Ee++){let Qe=i.get(ge[Ee]);Qe.__webglTexture===void 0&&(Qe.__webglTexture=n.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&T.samples>0&&we(T)===!1){let ge=le?E:[E];k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let Ee=0;Ee<ge.length;Ee++){let Be=ge[Ee];k.__webglColorRenderbuffer[Ee]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[Ee]);let Qe=r.convert(Be.format,Be.colorSpace),ie=r.convert(Be.type),pt=A(Be.internalFormat,Qe,ie,Be.colorSpace,T.isXRRenderTarget===!0),ot=Xe(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,ot,pt,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.RENDERBUFFER,k.__webglColorRenderbuffer[Ee])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),Ye(k.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(se){t.bindTexture(n.TEXTURE_CUBE_MAP,oe.__webglTexture),X(n.TEXTURE_CUBE_MAP,E,Te);for(let ge=0;ge<6;ge++)if(o&&E.mipmaps&&E.mipmaps.length>0)for(let Ee=0;Ee<E.mipmaps.length;Ee++)Ce(k.__webglFramebuffer[ge][Ee],T,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ee);else Ce(k.__webglFramebuffer[ge],T,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);v(E,Te)&&y(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(le){let ge=T.texture;for(let Ee=0,Be=ge.length;Ee<Be;Ee++){let Qe=ge[Ee],ie=i.get(Qe);t.bindTexture(n.TEXTURE_2D,ie.__webglTexture),X(n.TEXTURE_2D,Qe,Te),Ce(k.__webglFramebuffer,T,Qe,n.COLOR_ATTACHMENT0+Ee,n.TEXTURE_2D,0),v(Qe,Te)&&y(n.TEXTURE_2D)}t.unbindTexture()}else{let ge=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(o?ge=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(ge,oe.__webglTexture),X(ge,E,Te),o&&E.mipmaps&&E.mipmaps.length>0)for(let Ee=0;Ee<E.mipmaps.length;Ee++)Ce(k.__webglFramebuffer[Ee],T,E,n.COLOR_ATTACHMENT0,ge,Ee);else Ce(k.__webglFramebuffer,T,E,n.COLOR_ATTACHMENT0,ge,0);v(E,Te)&&y(ge),t.unbindTexture()}T.depthBuffer&&ze(T)}function mn(T){let E=m(T)||o,k=T.isWebGLMultipleRenderTargets===!0?T.texture:[T.texture];for(let oe=0,se=k.length;oe<se;oe++){let le=k[oe];if(v(le,E)){let Te=T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,ge=i.get(le).__webglTexture;t.bindTexture(Te,ge),y(Te),t.unbindTexture()}}}function Ue(T){if(o&&T.samples>0&&we(T)===!1){let E=T.isWebGLMultipleRenderTargets?T.texture:[T.texture],k=T.width,oe=T.height,se=n.COLOR_BUFFER_BIT,le=[],Te=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=i.get(T),Ee=T.isWebGLMultipleRenderTargets===!0;if(Ee)for(let Be=0;Be<E.length;Be++)t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let Be=0;Be<E.length;Be++){le.push(n.COLOR_ATTACHMENT0+Be),T.depthBuffer&&le.push(Te);let Qe=ge.__ignoreDepthValues!==void 0?ge.__ignoreDepthValues:!1;if(Qe===!1&&(T.depthBuffer&&(se|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&(se|=n.STENCIL_BUFFER_BIT)),Ee&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ge.__webglColorRenderbuffer[Be]),Qe===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[Te]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[Te])),Ee){let ie=i.get(E[Be]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ie,0)}n.blitFramebuffer(0,0,k,oe,0,0,k,oe,se,n.NEAREST),c&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,le)}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Ee)for(let Be=0;Be<E.length;Be++){t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.RENDERBUFFER,ge.__webglColorRenderbuffer[Be]);let Qe=i.get(E[Be]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.TEXTURE_2D,Qe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}}function Xe(T){return Math.min(s.maxSamples,T.samples)}function we(T){let E=i.get(T);return o&&T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Ct(T){let E=a.render.frame;h.get(T)!==E&&(h.set(T,E),T.update())}function je(T,E){let k=T.colorSpace,oe=T.format,se=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||T.format===dc||k!==Ai&&k!==kn&&(mt.getTransfer(k)===bt?o===!1?e.has("EXT_sRGB")===!0&&oe===ti?(T.format=dc,T.minFilter=Hn,T.generateMipmaps=!1):E=ao.sRGBToLinear(E):(oe!==ti||se!==Yi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),E}this.allocateTextureUnit=U,this.resetTextureUnits=he,this.setTexture2D=Y,this.setTexture2DArray=ee,this.setTexture3D=K,this.setTextureCube=J,this.rebindTextures=ct,this.setupRenderTarget=z,this.updateRenderTargetMipmap=mn,this.updateMultisampleRenderTarget=Ue,this.setupDepthRenderbuffer=ze,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=we}function nv(n,e,t){let i=t.isWebGL2;function s(r,a=kn){let o,l=mt.getTransfer(a);if(r===Yi)return n.UNSIGNED_BYTE;if(r===Sd)return n.UNSIGNED_SHORT_4_4_4_4;if(r===wd)return n.UNSIGNED_SHORT_5_5_5_1;if(r===Kp)return n.BYTE;if(r===jp)return n.SHORT;if(r===Kc)return n.UNSIGNED_SHORT;if(r===Ed)return n.INT;if(r===Vi)return n.UNSIGNED_INT;if(r===Wi)return n.FLOAT;if(r===In)return i?n.HALF_FLOAT:(o=e.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===Qp)return n.ALPHA;if(r===ti)return n.RGBA;if(r===em)return n.LUMINANCE;if(r===tm)return n.LUMINANCE_ALPHA;if(r===ms)return n.DEPTH_COMPONENT;if(r===er)return n.DEPTH_STENCIL;if(r===dc)return o=e.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===nm)return n.RED;if(r===Td)return n.RED_INTEGER;if(r===im)return n.RG;if(r===Ad)return n.RG_INTEGER;if(r===Rd)return n.RGBA_INTEGER;if(r===Sl||r===wl||r===Tl||r===Al)if(l===bt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===Sl)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===wl)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Tl)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Al)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===Sl)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===wl)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Tl)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Al)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===jh||r===Qh||r===eu||r===tu)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===jh)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Qh)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===eu)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===tu)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Cd)return o=e.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===nu||r===iu)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(r===nu)return l===bt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===iu)return l===bt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===su||r===ru||r===au||r===ou||r===lu||r===cu||r===hu||r===uu||r===du||r===fu||r===pu||r===mu||r===gu||r===xu)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(r===su)return l===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===ru)return l===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===au)return l===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===ou)return l===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===lu)return l===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===cu)return l===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===hu)return l===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===uu)return l===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===du)return l===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===fu)return l===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===pu)return l===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===mu)return l===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===gu)return l===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===xu)return l===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Rl||r===_u||r===vu)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(r===Rl)return l===bt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===_u)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===vu)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===sm||r===yu||r===Mu||r===bu)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(r===Rl)return o.COMPRESSED_RED_RGTC1_EXT;if(r===yu)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Mu)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===bu)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ps?i?n.UNSIGNED_INT_24_8:(o=e.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}var Ac=class extends fn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Ft=class extends Qt{constructor(){super(),this.isGroup=!0,this.type="Group"}},iv={type:"move"},Ur=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,i),p=this._getHandJoint(c,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,x=.005;c.inputState.pinching&&d>f+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(iv)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ft;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Rc=class extends Ji{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,x=null,g=t.getContextAttributes(),m=null,p=null,v=[],y=[],A=new ae,I=null,P=new fn;P.layers.enable(1),P.viewport=new Tt;let L=new fn;L.layers.enable(2),L.viewport=new Tt;let F=[P,L],b=new Ac;b.layers.enable(1),b.layers.enable(2);let w=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let ne=v[X];return ne===void 0&&(ne=new Ur,v[X]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(X){let ne=v[X];return ne===void 0&&(ne=new Ur,v[X]=ne),ne.getGripSpace()},this.getHand=function(X){let ne=v[X];return ne===void 0&&(ne=new Ur,v[X]=ne),ne.getHandSpace()};function q(X){let ne=y.indexOf(X.inputSource);if(ne===-1)return;let xe=v[ne];xe!==void 0&&(xe.update(X.inputSource,X.frame,c||a),xe.dispatchEvent({type:X.type,data:X.inputSource}))}function he(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",he),s.removeEventListener("inputsourceschange",U);for(let X=0;X<v.length;X++){let ne=y[X];ne!==null&&(y[X]=null,v[X].disconnect(ne))}w=null,V=null,e.setRenderTarget(m),f=null,d=null,u=null,s=null,p=null,be.stop(),i.isPresenting=!1,e.setPixelRatio(I),e.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",he),s.addEventListener("inputsourceschange",U),g.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(A),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let ne={antialias:s.renderState.layers===void 0?g.antialias:!0,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ne),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),p=new tn(f.framebufferWidth,f.framebufferHeight,{format:ti,type:Yi,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let ne=null,xe=null,Le=null;g.depth&&(Le=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=g.stencil?er:ms,xe=g.stencil?ps:Vi);let Ce={colorFormat:t.RGBA8,depthFormat:Le,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(Ce),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),p=new tn(d.textureWidth,d.textureHeight,{format:ti,type:Yi,depthTexture:new xo(d.textureWidth,d.textureHeight,xe,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0});let Ye=e.properties.get(p);Ye.__ignoreDepthValues=d.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),be.setContext(s),be.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function U(X){for(let ne=0;ne<X.removed.length;ne++){let xe=X.removed[ne],Le=y.indexOf(xe);Le>=0&&(y[Le]=null,v[Le].disconnect(xe))}for(let ne=0;ne<X.added.length;ne++){let xe=X.added[ne],Le=y.indexOf(xe);if(Le===-1){for(let Ye=0;Ye<v.length;Ye++)if(Ye>=y.length){y.push(xe),Le=Ye;break}else if(y[Ye]===null){y[Ye]=xe,Le=Ye;break}if(Le===-1)break}let Ce=v[Le];Ce&&Ce.connect(xe)}}let B=new R,Y=new R;function ee(X,ne,xe){B.setFromMatrixPosition(ne.matrixWorld),Y.setFromMatrixPosition(xe.matrixWorld);let Le=B.distanceTo(Y),Ce=ne.projectionMatrix.elements,Ye=xe.projectionMatrix.elements,$e=Ce[14]/(Ce[10]-1),ze=Ce[14]/(Ce[10]+1),ct=(Ce[9]+1)/Ce[5],z=(Ce[9]-1)/Ce[5],mn=(Ce[8]-1)/Ce[0],Ue=(Ye[8]+1)/Ye[0],Xe=$e*mn,we=$e*Ue,Ct=Le/(-mn+Ue),je=Ct*-mn;ne.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(je),X.translateZ(Ct),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert();let T=$e+Ct,E=ze+Ct,k=Xe-je,oe=we+(Le-je),se=ct*ze/E*T,le=z*ze/E*T;X.projectionMatrix.makePerspective(k,oe,se,le,T,E),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}function K(X,ne){ne===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(ne.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;b.near=L.near=P.near=X.near,b.far=L.far=P.far=X.far,(w!==b.near||V!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),w=b.near,V=b.far);let ne=X.parent,xe=b.cameras;K(b,ne);for(let Le=0;Le<xe.length;Le++)K(xe[Le],ne);xe.length===2?ee(b,P,L):b.projectionMatrix.copy(P.projectionMatrix),J(X,b,ne)};function J(X,ne,xe){xe===null?X.matrix.copy(ne.matrixWorld):(X.matrix.copy(xe.matrixWorld),X.matrix.invert(),X.matrix.multiply(ne.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(ne.projectionMatrix),X.projectionMatrixInverse.copy(ne.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=fc*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)};let re=null;function ce(X,ne){if(h=ne.getViewerPose(c||a),x=ne,h!==null){let xe=h.views;f!==null&&(e.setRenderTargetFramebuffer(p,f.framebuffer),e.setRenderTarget(p));let Le=!1;xe.length!==b.cameras.length&&(b.cameras.length=0,Le=!0);for(let Ce=0;Ce<xe.length;Ce++){let Ye=xe[Ce],$e=null;if(f!==null)$e=f.getViewport(Ye);else{let ct=u.getViewSubImage(d,Ye);$e=ct.viewport,Ce===0&&(e.setRenderTargetTextures(p,ct.colorTexture,d.ignoreDepthValues?void 0:ct.depthStencilTexture),e.setRenderTarget(p))}let ze=F[Ce];ze===void 0&&(ze=new fn,ze.layers.enable(Ce),ze.viewport=new Tt,F[Ce]=ze),ze.matrix.fromArray(Ye.transform.matrix),ze.matrix.decompose(ze.position,ze.quaternion,ze.scale),ze.projectionMatrix.fromArray(Ye.projectionMatrix),ze.projectionMatrixInverse.copy(ze.projectionMatrix).invert(),ze.viewport.set($e.x,$e.y,$e.width,$e.height),Ce===0&&(b.matrix.copy(ze.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),Le===!0&&b.cameras.push(ze)}}for(let xe=0;xe<v.length;xe++){let Le=y[xe],Ce=v[xe];Le!==null&&Ce!==void 0&&Ce.update(Le,ne,c||a)}re&&re(X,ne),ne.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ne}),x=null}let be=new Nd;be.setAnimationLoop(ce),this.setAnimationLoop=function(X){re=X},this.dispose=function(){}}};function sv(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Ud(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,y,A){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,A)):p.isMeshMatcapMaterial?(r(m,p),x(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),g(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,v,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Sn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Sn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=e.get(p).envMap;if(v&&(m.envMap.value=v,m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap){m.lightMap.value=p.lightMap;let y=n._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=p.lightMapIntensity*y,t(p.lightMap,m.lightMapTransform)}p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=y*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),e.get(p).envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Sn&&m.clearcoatNormalScale.value.negate())),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){let v=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function rv(n,e,t,i){let s={},r={},a=[],o=t.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(v,y){let A=y.program;i.uniformBlockBinding(v,A)}function c(v,y){let A=s[v.id];A===void 0&&(x(v),A=h(v),s[v.id]=A,v.addEventListener("dispose",m));let I=y.program;i.updateUBOMapping(v,I);let P=e.render.frame;r[v.id]!==P&&(d(v),r[v.id]=P)}function h(v){let y=u();v.__bindingPointIndex=y;let A=n.createBuffer(),I=v.__size,P=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,A),n.bufferData(n.UNIFORM_BUFFER,I,P),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,A),A}function u(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let y=s[v.id],A=v.uniforms,I=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let P=0,L=A.length;P<L;P++){let F=Array.isArray(A[P])?A[P]:[A[P]];for(let b=0,w=F.length;b<w;b++){let V=F[b];if(f(V,P,b,I)===!0){let q=V.__offset,he=Array.isArray(V.value)?V.value:[V.value],U=0;for(let B=0;B<he.length;B++){let Y=he[B],ee=g(Y);typeof Y=="number"||typeof Y=="boolean"?(V.__data[0]=Y,n.bufferSubData(n.UNIFORM_BUFFER,q+U,V.__data)):Y.isMatrix3?(V.__data[0]=Y.elements[0],V.__data[1]=Y.elements[1],V.__data[2]=Y.elements[2],V.__data[3]=0,V.__data[4]=Y.elements[3],V.__data[5]=Y.elements[4],V.__data[6]=Y.elements[5],V.__data[7]=0,V.__data[8]=Y.elements[6],V.__data[9]=Y.elements[7],V.__data[10]=Y.elements[8],V.__data[11]=0):(Y.toArray(V.__data,U),U+=ee.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,q,V.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(v,y,A,I){let P=v.value,L=y+"_"+A;if(I[L]===void 0)return typeof P=="number"||typeof P=="boolean"?I[L]=P:I[L]=P.clone(),!0;{let F=I[L];if(typeof P=="number"||typeof P=="boolean"){if(F!==P)return I[L]=P,!0}else if(F.equals(P)===!1)return F.copy(P),!0}return!1}function x(v){let y=v.uniforms,A=0,I=16;for(let L=0,F=y.length;L<F;L++){let b=Array.isArray(y[L])?y[L]:[y[L]];for(let w=0,V=b.length;w<V;w++){let q=b[w],he=Array.isArray(q.value)?q.value:[q.value];for(let U=0,B=he.length;U<B;U++){let Y=he[U],ee=g(Y),K=A%I;K!==0&&I-K<ee.boundary&&(A+=I-K),q.__data=new Float32Array(ee.storage/Float32Array.BYTES_PER_ELEMENT),q.__offset=A,A+=ee.storage}}}let P=A%I;return P>0&&(A+=I-P),v.__size=A,v.__cache={},this}function g(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function m(v){let y=v.target;y.removeEventListener("dispose",m);let A=a.indexOf(y.__bindingPointIndex);a.splice(A,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let v in s)n.deleteBuffer(s[v]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var zr=class{constructor(e={}){let{canvas:t=mm(),context:i=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let d;i!==null?d=i.getContextAttributes().alpha:d=a;let f=new Uint32Array(4),x=new Int32Array(4),g=null,m=null,p=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Vt,this._useLegacyLights=!1,this.toneMapping=qi,this.toneMappingExposure=1;let y=this,A=!1,I=0,P=0,L=null,F=-1,b=null,w=new Tt,V=new Tt,q=null,he=new j(0),U=0,B=t.width,Y=t.height,ee=1,K=null,J=null,re=new Tt(0,0,B,Y),ce=new Tt(0,0,B,Y),be=!1,X=new Br,ne=!1,xe=!1,Le=null,Ce=new Rt,Ye=new ae,$e=new R,ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function ct(){return L===null?ee:1}let z=i;function mn(S,N){for(let G=0;G<S.length;G++){let W=S[G],H=t.getContext(W,N);if(H!==null)return H}return null}try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Jc}`),t.addEventListener("webglcontextlost",de,!1),t.addEventListener("webglcontextrestored",D,!1),t.addEventListener("webglcontextcreationerror",pe,!1),z===null){let N=["webgl2","webgl","experimental-webgl"];if(y.isWebGL1Renderer===!0&&N.shift(),z=mn(N,S),z===null)throw mn(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&z instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),z.getShaderPrecisionFormat===void 0&&(z.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Ue,Xe,we,Ct,je,T,E,k,oe,se,le,Te,ge,Ee,Be,Qe,ie,pt,ot,Ve,Ie,Se,Je,dt;function It(){Ue=new Sx(z),Xe=new _x(z,Ue,e),Ue.init(Xe),Se=new nv(z,Ue,Xe),we=new ev(z,Ue,Xe),Ct=new Ax(z),je=new G_,T=new tv(z,Ue,we,je,Xe,Se,Ct),E=new yx(y),k=new Ex(y),oe=new Nm(z,Xe),Je=new gx(z,Ue,oe,Xe),se=new wx(z,oe,Ct,Je),le=new Lx(z,se,oe,Ct),ot=new Px(z,Xe,T),Qe=new vx(je),Te=new k_(y,E,k,Ue,Xe,Je,Qe),ge=new sv(y,je),Ee=new W_,Be=new J_(Ue,Xe),pt=new mx(y,E,k,we,le,d,l),ie=new Q_(y,le,Xe),dt=new rv(z,Ct,Xe,we),Ve=new xx(z,Ue,Ct,Xe),Ie=new Tx(z,Ue,Ct,Xe),Ct.programs=Te.programs,y.capabilities=Xe,y.extensions=Ue,y.properties=je,y.renderLists=Ee,y.shadowMap=ie,y.state=we,y.info=Ct}It();let nt=new Rc(y,z);this.xr=nt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let S=Ue.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Ue.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return ee},this.setPixelRatio=function(S){S!==void 0&&(ee=S,this.setSize(B,Y,!1))},this.getSize=function(S){return S.set(B,Y)},this.setSize=function(S,N,G=!0){if(nt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=S,Y=N,t.width=Math.floor(S*ee),t.height=Math.floor(N*ee),G===!0&&(t.style.width=S+"px",t.style.height=N+"px"),this.setViewport(0,0,S,N)},this.getDrawingBufferSize=function(S){return S.set(B*ee,Y*ee).floor()},this.setDrawingBufferSize=function(S,N,G){B=S,Y=N,ee=G,t.width=Math.floor(S*G),t.height=Math.floor(N*G),this.setViewport(0,0,S,N)},this.getCurrentViewport=function(S){return S.copy(w)},this.getViewport=function(S){return S.copy(re)},this.setViewport=function(S,N,G,W){S.isVector4?re.set(S.x,S.y,S.z,S.w):re.set(S,N,G,W),we.viewport(w.copy(re).multiplyScalar(ee).floor())},this.getScissor=function(S){return S.copy(ce)},this.setScissor=function(S,N,G,W){S.isVector4?ce.set(S.x,S.y,S.z,S.w):ce.set(S,N,G,W),we.scissor(V.copy(ce).multiplyScalar(ee).floor())},this.getScissorTest=function(){return be},this.setScissorTest=function(S){we.setScissorTest(be=S)},this.setOpaqueSort=function(S){K=S},this.setTransparentSort=function(S){J=S},this.getClearColor=function(S){return S.copy(pt.getClearColor())},this.setClearColor=function(){pt.setClearColor.apply(pt,arguments)},this.getClearAlpha=function(){return pt.getClearAlpha()},this.setClearAlpha=function(){pt.setClearAlpha.apply(pt,arguments)},this.clear=function(S=!0,N=!0,G=!0){let W=0;if(S){let H=!1;if(L!==null){let ve=L.texture.format;H=ve===Rd||ve===Ad||ve===Td}if(H){let ve=L.texture.type,Ae=ve===Yi||ve===Vi||ve===Kc||ve===ps||ve===Sd||ve===wd,Oe=pt.getClearColor(),Ge=pt.getClearAlpha(),et=Oe.r,qe=Oe.g,Ze=Oe.b;Ae?(f[0]=et,f[1]=qe,f[2]=Ze,f[3]=Ge,z.clearBufferuiv(z.COLOR,0,f)):(x[0]=et,x[1]=qe,x[2]=Ze,x[3]=Ge,z.clearBufferiv(z.COLOR,0,x))}else W|=z.COLOR_BUFFER_BIT}N&&(W|=z.DEPTH_BUFFER_BIT),G&&(W|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",D,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),Ee.dispose(),Be.dispose(),je.dispose(),E.dispose(),k.dispose(),le.dispose(),Je.dispose(),dt.dispose(),Te.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",gn),nt.removeEventListener("sessionend",yt),Le&&(Le.dispose(),Le=null),xn.stop()};function de(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function D(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let S=Ct.autoReset,N=ie.enabled,G=ie.autoUpdate,W=ie.needsUpdate,H=ie.type;It(),Ct.autoReset=S,ie.enabled=N,ie.autoUpdate=G,ie.needsUpdate=W,ie.type=H}function pe(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function me(S){let N=S.target;N.removeEventListener("dispose",me),He(N)}function He(S){Ne(S),je.remove(S)}function Ne(S){let N=je.get(S).programs;N!==void 0&&(N.forEach(function(G){Te.releaseProgram(G)}),S.isShaderMaterial&&Te.releaseShaderCache(S))}this.renderBufferDirect=function(S,N,G,W,H,ve){N===null&&(N=ze);let Ae=H.isMesh&&H.matrixWorld.determinant()<0,Oe=fp(S,N,G,W,H);we.setMaterial(W,Ae);let Ge=G.index,et=1;if(W.wireframe===!0){if(Ge=se.getWireframeAttribute(G),Ge===void 0)return;et=2}let qe=G.drawRange,Ze=G.attributes.position,Ot=qe.start*et,Cn=(qe.start+qe.count)*et;ve!==null&&(Ot=Math.max(Ot,ve.start*et),Cn=Math.min(Cn,(ve.start+ve.count)*et)),Ge!==null?(Ot=Math.max(Ot,0),Cn=Math.min(Cn,Ge.count)):Ze!=null&&(Ot=Math.max(Ot,0),Cn=Math.min(Cn,Ze.count));let Kt=Cn-Ot;if(Kt<0||Kt===1/0)return;Je.setup(H,W,Oe,G,Ge);let xi,Pt=Ve;if(Ge!==null&&(xi=oe.get(Ge),Pt=Ie,Pt.setIndex(xi)),H.isMesh)W.wireframe===!0?(we.setLineWidth(W.wireframeLinewidth*ct()),Pt.setMode(z.LINES)):Pt.setMode(z.TRIANGLES);else if(H.isLine){let it=W.linewidth;it===void 0&&(it=1),we.setLineWidth(it*ct()),H.isLineSegments?Pt.setMode(z.LINES):H.isLineLoop?Pt.setMode(z.LINE_LOOP):Pt.setMode(z.LINE_STRIP)}else H.isPoints?Pt.setMode(z.POINTS):H.isSprite&&Pt.setMode(z.TRIANGLES);if(H.isBatchedMesh)Pt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else if(H.isInstancedMesh)Pt.renderInstances(Ot,Kt,H.count);else if(G.isInstancedBufferGeometry){let it=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,vl=Math.min(G.instanceCount,it);Pt.renderInstances(Ot,Kt,vl)}else Pt.render(Ot,Kt)};function _t(S,N,G){S.transparent===!0&&S.side===At&&S.forceSinglePass===!1?(S.side=Sn,S.needsUpdate=!0,Ea(S,N,G),S.side=$i,S.needsUpdate=!0,Ea(S,N,G),S.side=At):Ea(S,N,G)}this.compile=function(S,N,G=null){G===null&&(G=S),m=Be.get(G),m.init(),v.push(m),G.traverseVisible(function(H){H.isLight&&H.layers.test(N.layers)&&(m.pushLight(H),H.castShadow&&m.pushShadow(H))}),S!==G&&S.traverseVisible(function(H){H.isLight&&H.layers.test(N.layers)&&(m.pushLight(H),H.castShadow&&m.pushShadow(H))}),m.setupLights(y._useLegacyLights);let W=new Set;return S.traverse(function(H){let ve=H.material;if(ve)if(Array.isArray(ve))for(let Ae=0;Ae<ve.length;Ae++){let Oe=ve[Ae];_t(Oe,G,H),W.add(Oe)}else _t(ve,G,H),W.add(ve)}),v.pop(),m=null,W},this.compileAsync=function(S,N,G=null){let W=this.compile(S,N,G);return new Promise(H=>{function ve(){if(W.forEach(function(Ae){je.get(Ae).currentProgram.isReady()&&W.delete(Ae)}),W.size===0){H(S);return}setTimeout(ve,10)}Ue.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let vt=null;function Jt(S){vt&&vt(S)}function gn(){xn.stop()}function yt(){xn.start()}let xn=new Nd;xn.setAnimationLoop(Jt),typeof self<"u"&&xn.setContext(self),this.setAnimationLoop=function(S){vt=S,nt.setAnimationLoop(S),S===null?xn.stop():xn.start()},nt.addEventListener("sessionstart",gn),nt.addEventListener("sessionend",yt),this.render=function(S,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(N),N=nt.getCamera()),S.isScene===!0&&S.onBeforeRender(y,S,N,L),m=Be.get(S,v.length),m.init(),v.push(m),Ce.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),X.setFromProjectionMatrix(Ce),xe=this.localClippingEnabled,ne=Qe.init(this.clippingPlanes,xe),g=Ee.get(S,p.length),g.init(),p.push(g),li(S,N,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(K,J),this.info.render.frame++,ne===!0&&Qe.beginShadows();let G=m.state.shadowsArray;if(ie.render(G,S,N),ne===!0&&Qe.endShadows(),this.info.autoReset===!0&&this.info.reset(),pt.render(g,S),m.setupLights(y._useLegacyLights),N.isArrayCamera){let W=N.cameras;for(let H=0,ve=W.length;H<ve;H++){let Ae=W[H];Hh(g,S,Ae,Ae.viewport)}}else Hh(g,S,N);L!==null&&(T.updateMultisampleRenderTarget(L),T.updateRenderTargetMipmap(L)),S.isScene===!0&&S.onAfterRender(y,S,N),Je.resetDefaultState(),F=-1,b=null,v.pop(),v.length>0?m=v[v.length-1]:m=null,p.pop(),p.length>0?g=p[p.length-1]:g=null};function li(S,N,G,W){if(S.visible===!1)return;if(S.layers.test(N.layers)){if(S.isGroup)G=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(N);else if(S.isLight)m.pushLight(S),S.castShadow&&m.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||X.intersectsSprite(S)){W&&$e.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Ce);let Ae=le.update(S),Oe=S.material;Oe.visible&&g.push(S,Ae,Oe,G,$e.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||X.intersectsObject(S))){let Ae=le.update(S),Oe=S.material;if(W&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),$e.copy(S.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),$e.copy(Ae.boundingSphere.center)),$e.applyMatrix4(S.matrixWorld).applyMatrix4(Ce)),Array.isArray(Oe)){let Ge=Ae.groups;for(let et=0,qe=Ge.length;et<qe;et++){let Ze=Ge[et],Ot=Oe[Ze.materialIndex];Ot&&Ot.visible&&g.push(S,Ae,Ot,G,$e.z,Ze)}}else Oe.visible&&g.push(S,Ae,Oe,G,$e.z,null)}}let ve=S.children;for(let Ae=0,Oe=ve.length;Ae<Oe;Ae++)li(ve[Ae],N,G,W)}function Hh(S,N,G,W){let H=S.opaque,ve=S.transmissive,Ae=S.transparent;m.setupLightsView(G),ne===!0&&Qe.setGlobalState(y.clippingPlanes,G),ve.length>0&&dp(H,ve,N,G),W&&we.viewport(w.copy(W)),H.length>0&&ba(H,N,G),ve.length>0&&ba(ve,N,G),Ae.length>0&&ba(Ae,N,G),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function dp(S,N,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;let ve=Xe.isWebGL2;Le===null&&(Le=new tn(1,1,{generateMipmaps:!0,type:Ue.has("EXT_color_buffer_half_float")?In:Yi,minFilter:Fr,samples:ve?4:0})),y.getDrawingBufferSize(Ye),ve?Le.setSize(Ye.x,Ye.y):Le.setSize(pc(Ye.x),pc(Ye.y));let Ae=y.getRenderTarget();y.setRenderTarget(Le),y.getClearColor(he),U=y.getClearAlpha(),U<1&&y.setClearColor(16777215,.5),y.clear();let Oe=y.toneMapping;y.toneMapping=qi,ba(S,G,W),T.updateMultisampleRenderTarget(Le),T.updateRenderTargetMipmap(Le);let Ge=!1;for(let et=0,qe=N.length;et<qe;et++){let Ze=N[et],Ot=Ze.object,Cn=Ze.geometry,Kt=Ze.material,xi=Ze.group;if(Kt.side===At&&Ot.layers.test(W.layers)){let Pt=Kt.side;Kt.side=Sn,Kt.needsUpdate=!0,kh(Ot,G,W,Cn,Kt,xi),Kt.side=Pt,Kt.needsUpdate=!0,Ge=!0}}Ge===!0&&(T.updateMultisampleRenderTarget(Le),T.updateRenderTargetMipmap(Le)),y.setRenderTarget(Ae),y.setClearColor(he,U),y.toneMapping=Oe}function ba(S,N,G){let W=N.isScene===!0?N.overrideMaterial:null;for(let H=0,ve=S.length;H<ve;H++){let Ae=S[H],Oe=Ae.object,Ge=Ae.geometry,et=W===null?Ae.material:W,qe=Ae.group;Oe.layers.test(G.layers)&&kh(Oe,N,G,Ge,et,qe)}}function kh(S,N,G,W,H,ve){S.onBeforeRender(y,N,G,W,H,ve),S.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),H.onBeforeRender(y,N,G,W,S,ve),H.transparent===!0&&H.side===At&&H.forceSinglePass===!1?(H.side=Sn,H.needsUpdate=!0,y.renderBufferDirect(G,N,W,H,S,ve),H.side=$i,H.needsUpdate=!0,y.renderBufferDirect(G,N,W,H,S,ve),H.side=At):y.renderBufferDirect(G,N,W,H,S,ve),S.onAfterRender(y,N,G,W,H,ve)}function Ea(S,N,G){N.isScene!==!0&&(N=ze);let W=je.get(S),H=m.state.lights,ve=m.state.shadowsArray,Ae=H.state.version,Oe=Te.getParameters(S,H.state,ve,N,G),Ge=Te.getProgramCacheKey(Oe),et=W.programs;W.environment=S.isMeshStandardMaterial?N.environment:null,W.fog=N.fog,W.envMap=(S.isMeshStandardMaterial?k:E).get(S.envMap||W.environment),et===void 0&&(S.addEventListener("dispose",me),et=new Map,W.programs=et);let qe=et.get(Ge);if(qe!==void 0){if(W.currentProgram===qe&&W.lightsStateVersion===Ae)return Vh(S,Oe),qe}else Oe.uniforms=Te.getUniforms(S),S.onBuild(G,Oe,y),S.onBeforeCompile(Oe,y),qe=Te.acquireProgram(Oe,Ge),et.set(Ge,qe),W.uniforms=Oe.uniforms;let Ze=W.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ze.clippingPlanes=Qe.uniform),Vh(S,Oe),W.needsLights=mp(S),W.lightsStateVersion=Ae,W.needsLights&&(Ze.ambientLightColor.value=H.state.ambient,Ze.lightProbe.value=H.state.probe,Ze.directionalLights.value=H.state.directional,Ze.directionalLightShadows.value=H.state.directionalShadow,Ze.spotLights.value=H.state.spot,Ze.spotLightShadows.value=H.state.spotShadow,Ze.rectAreaLights.value=H.state.rectArea,Ze.ltc_1.value=H.state.rectAreaLTC1,Ze.ltc_2.value=H.state.rectAreaLTC2,Ze.pointLights.value=H.state.point,Ze.pointLightShadows.value=H.state.pointShadow,Ze.hemisphereLights.value=H.state.hemi,Ze.directionalShadowMap.value=H.state.directionalShadowMap,Ze.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ze.spotShadowMap.value=H.state.spotShadowMap,Ze.spotLightMatrix.value=H.state.spotLightMatrix,Ze.spotLightMap.value=H.state.spotLightMap,Ze.pointShadowMap.value=H.state.pointShadowMap,Ze.pointShadowMatrix.value=H.state.pointShadowMatrix),W.currentProgram=qe,W.uniformsList=null,qe}function Gh(S){if(S.uniformsList===null){let N=S.currentProgram.getUniforms();S.uniformsList=Ks.seqWithValue(N.seq,S.uniforms)}return S.uniformsList}function Vh(S,N){let G=je.get(S);G.outputColorSpace=N.outputColorSpace,G.batching=N.batching,G.instancing=N.instancing,G.instancingColor=N.instancingColor,G.skinning=N.skinning,G.morphTargets=N.morphTargets,G.morphNormals=N.morphNormals,G.morphColors=N.morphColors,G.morphTargetsCount=N.morphTargetsCount,G.numClippingPlanes=N.numClippingPlanes,G.numIntersection=N.numClipIntersection,G.vertexAlphas=N.vertexAlphas,G.vertexTangents=N.vertexTangents,G.toneMapping=N.toneMapping}function fp(S,N,G,W,H){N.isScene!==!0&&(N=ze),T.resetTextureUnits();let ve=N.fog,Ae=W.isMeshStandardMaterial?N.environment:null,Oe=L===null?y.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Ai,Ge=(W.isMeshStandardMaterial?k:E).get(W.envMap||Ae),et=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,qe=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ze=!!G.morphAttributes.position,Ot=!!G.morphAttributes.normal,Cn=!!G.morphAttributes.color,Kt=qi;W.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Kt=y.toneMapping);let xi=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Pt=xi!==void 0?xi.length:0,it=je.get(W),vl=m.state.lights;if(ne===!0&&(xe===!0||S!==b)){let Bn=S===b&&W.id===F;Qe.setState(W,S,Bn)}let Dt=!1;W.version===it.__version?(it.needsLights&&it.lightsStateVersion!==vl.state.version||it.outputColorSpace!==Oe||H.isBatchedMesh&&it.batching===!1||!H.isBatchedMesh&&it.batching===!0||H.isInstancedMesh&&it.instancing===!1||!H.isInstancedMesh&&it.instancing===!0||H.isSkinnedMesh&&it.skinning===!1||!H.isSkinnedMesh&&it.skinning===!0||H.isInstancedMesh&&it.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&it.instancingColor===!1&&H.instanceColor!==null||it.envMap!==Ge||W.fog===!0&&it.fog!==ve||it.numClippingPlanes!==void 0&&(it.numClippingPlanes!==Qe.numPlanes||it.numIntersection!==Qe.numIntersection)||it.vertexAlphas!==et||it.vertexTangents!==qe||it.morphTargets!==Ze||it.morphNormals!==Ot||it.morphColors!==Cn||it.toneMapping!==Kt||Xe.isWebGL2===!0&&it.morphTargetsCount!==Pt)&&(Dt=!0):(Dt=!0,it.__version=W.version);let ss=it.currentProgram;Dt===!0&&(ss=Ea(W,N,H));let Wh=!1,br=!1,yl=!1,hn=ss.getUniforms(),rs=it.uniforms;if(we.useProgram(ss.program)&&(Wh=!0,br=!0,yl=!0),W.id!==F&&(F=W.id,br=!0),Wh||b!==S){hn.setValue(z,"projectionMatrix",S.projectionMatrix),hn.setValue(z,"viewMatrix",S.matrixWorldInverse);let Bn=hn.map.cameraPosition;Bn!==void 0&&Bn.setValue(z,$e.setFromMatrixPosition(S.matrixWorld)),Xe.logarithmicDepthBuffer&&hn.setValue(z,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&hn.setValue(z,"isOrthographic",S.isOrthographicCamera===!0),b!==S&&(b=S,br=!0,yl=!0)}if(H.isSkinnedMesh){hn.setOptional(z,H,"bindMatrix"),hn.setOptional(z,H,"bindMatrixInverse");let Bn=H.skeleton;Bn&&(Xe.floatVertexTextures?(Bn.boneTexture===null&&Bn.computeBoneTexture(),hn.setValue(z,"boneTexture",Bn.boneTexture,T)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}H.isBatchedMesh&&(hn.setOptional(z,H,"batchingTexture"),hn.setValue(z,"batchingTexture",H._matricesTexture,T));let Ml=G.morphAttributes;if((Ml.position!==void 0||Ml.normal!==void 0||Ml.color!==void 0&&Xe.isWebGL2===!0)&&ot.update(H,G,ss),(br||it.receiveShadow!==H.receiveShadow)&&(it.receiveShadow=H.receiveShadow,hn.setValue(z,"receiveShadow",H.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(rs.envMap.value=Ge,rs.flipEnvMap.value=Ge.isCubeTexture&&Ge.isRenderTargetTexture===!1?-1:1),br&&(hn.setValue(z,"toneMappingExposure",y.toneMappingExposure),it.needsLights&&pp(rs,yl),ve&&W.fog===!0&&ge.refreshFogUniforms(rs,ve),ge.refreshMaterialUniforms(rs,W,ee,Y,Le),Ks.upload(z,Gh(it),rs,T)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Ks.upload(z,Gh(it),rs,T),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&hn.setValue(z,"center",H.center),hn.setValue(z,"modelViewMatrix",H.modelViewMatrix),hn.setValue(z,"normalMatrix",H.normalMatrix),hn.setValue(z,"modelMatrix",H.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let Bn=W.uniformsGroups;for(let bl=0,gp=Bn.length;bl<gp;bl++)if(Xe.isWebGL2){let Xh=Bn[bl];dt.update(Xh,ss),dt.bind(Xh,ss)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return ss}function pp(S,N){S.ambientLightColor.needsUpdate=N,S.lightProbe.needsUpdate=N,S.directionalLights.needsUpdate=N,S.directionalLightShadows.needsUpdate=N,S.pointLights.needsUpdate=N,S.pointLightShadows.needsUpdate=N,S.spotLights.needsUpdate=N,S.spotLightShadows.needsUpdate=N,S.rectAreaLights.needsUpdate=N,S.hemisphereLights.needsUpdate=N}function mp(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(S,N,G){je.get(S.texture).__webglTexture=N,je.get(S.depthTexture).__webglTexture=G;let W=je.get(S);W.__hasExternalTextures=!0,W.__hasExternalTextures&&(W.__autoAllocateDepthBuffer=G===void 0,W.__autoAllocateDepthBuffer||Ue.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(S,N){let G=je.get(S);G.__webglFramebuffer=N,G.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(S,N=0,G=0){L=S,I=N,P=G;let W=!0,H=null,ve=!1,Ae=!1;if(S){let Ge=je.get(S);Ge.__useDefaultFramebuffer!==void 0?(we.bindFramebuffer(z.FRAMEBUFFER,null),W=!1):Ge.__webglFramebuffer===void 0?T.setupRenderTarget(S):Ge.__hasExternalTextures&&T.rebindTextures(S,je.get(S.texture).__webglTexture,je.get(S.depthTexture).__webglTexture);let et=S.texture;(et.isData3DTexture||et.isDataArrayTexture||et.isCompressedArrayTexture)&&(Ae=!0);let qe=je.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(qe[N])?H=qe[N][G]:H=qe[N],ve=!0):Xe.isWebGL2&&S.samples>0&&T.useMultisampledRTT(S)===!1?H=je.get(S).__webglMultisampledFramebuffer:Array.isArray(qe)?H=qe[G]:H=qe,w.copy(S.viewport),V.copy(S.scissor),q=S.scissorTest}else w.copy(re).multiplyScalar(ee).floor(),V.copy(ce).multiplyScalar(ee).floor(),q=be;if(we.bindFramebuffer(z.FRAMEBUFFER,H)&&Xe.drawBuffers&&W&&we.drawBuffers(S,H),we.viewport(w),we.scissor(V),we.setScissorTest(q),ve){let Ge=je.get(S.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+N,Ge.__webglTexture,G)}else if(Ae){let Ge=je.get(S.texture),et=N||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ge.__webglTexture,G||0,et)}F=-1},this.readRenderTargetPixels=function(S,N,G,W,H,ve,Ae){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=je.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ae!==void 0&&(Oe=Oe[Ae]),Oe){we.bindFramebuffer(z.FRAMEBUFFER,Oe);try{let Ge=S.texture,et=Ge.format,qe=Ge.type;if(et!==ti&&Se.convert(et)!==z.getParameter(z.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Ze=qe===In&&(Ue.has("EXT_color_buffer_half_float")||Xe.isWebGL2&&Ue.has("EXT_color_buffer_float"));if(qe!==Yi&&Se.convert(qe)!==z.getParameter(z.IMPLEMENTATION_COLOR_READ_TYPE)&&!(qe===Wi&&(Xe.isWebGL2||Ue.has("OES_texture_float")||Ue.has("WEBGL_color_buffer_float")))&&!Ze){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=S.width-W&&G>=0&&G<=S.height-H&&z.readPixels(N,G,W,H,Se.convert(et),Se.convert(qe),ve)}finally{let Ge=L!==null?je.get(L).__webglFramebuffer:null;we.bindFramebuffer(z.FRAMEBUFFER,Ge)}}},this.copyFramebufferToTexture=function(S,N,G=0){let W=Math.pow(2,-G),H=Math.floor(N.image.width*W),ve=Math.floor(N.image.height*W);T.setTexture2D(N,0),z.copyTexSubImage2D(z.TEXTURE_2D,G,0,0,S.x,S.y,H,ve),we.unbindTexture()},this.copyTextureToTexture=function(S,N,G,W=0){let H=N.image.width,ve=N.image.height,Ae=Se.convert(G.format),Oe=Se.convert(G.type);T.setTexture2D(G,0),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,G.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,G.unpackAlignment),N.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,W,S.x,S.y,H,ve,Ae,Oe,N.image.data):N.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,W,S.x,S.y,N.mipmaps[0].width,N.mipmaps[0].height,Ae,N.mipmaps[0].data):z.texSubImage2D(z.TEXTURE_2D,W,S.x,S.y,Ae,Oe,N.image),W===0&&G.generateMipmaps&&z.generateMipmap(z.TEXTURE_2D),we.unbindTexture()},this.copyTextureToTexture3D=function(S,N,G,W,H=0){if(y.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let ve=S.max.x-S.min.x+1,Ae=S.max.y-S.min.y+1,Oe=S.max.z-S.min.z+1,Ge=Se.convert(W.format),et=Se.convert(W.type),qe;if(W.isData3DTexture)T.setTexture3D(W,0),qe=z.TEXTURE_3D;else if(W.isDataArrayTexture||W.isCompressedArrayTexture)T.setTexture2DArray(W,0),qe=z.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,W.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,W.unpackAlignment);let Ze=z.getParameter(z.UNPACK_ROW_LENGTH),Ot=z.getParameter(z.UNPACK_IMAGE_HEIGHT),Cn=z.getParameter(z.UNPACK_SKIP_PIXELS),Kt=z.getParameter(z.UNPACK_SKIP_ROWS),xi=z.getParameter(z.UNPACK_SKIP_IMAGES),Pt=G.isCompressedTexture?G.mipmaps[H]:G.image;z.pixelStorei(z.UNPACK_ROW_LENGTH,Pt.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Pt.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,S.min.x),z.pixelStorei(z.UNPACK_SKIP_ROWS,S.min.y),z.pixelStorei(z.UNPACK_SKIP_IMAGES,S.min.z),G.isDataTexture||G.isData3DTexture?z.texSubImage3D(qe,H,N.x,N.y,N.z,ve,Ae,Oe,Ge,et,Pt.data):G.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),z.compressedTexSubImage3D(qe,H,N.x,N.y,N.z,ve,Ae,Oe,Ge,Pt.data)):z.texSubImage3D(qe,H,N.x,N.y,N.z,ve,Ae,Oe,Ge,et,Pt),z.pixelStorei(z.UNPACK_ROW_LENGTH,Ze),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ot),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Cn),z.pixelStorei(z.UNPACK_SKIP_ROWS,Kt),z.pixelStorei(z.UNPACK_SKIP_IMAGES,xi),H===0&&W.generateMipmaps&&z.generateMipmap(qe),we.unbindTexture()},this.initTexture=function(S){S.isCubeTexture?T.setTextureCube(S,0):S.isData3DTexture?T.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?T.setTexture2DArray(S,0):T.setTexture2D(S,0),we.unbindTexture()},this.resetState=function(){I=0,P=0,L=null,we.reset(),Je.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===jc?"display-p3":"srgb",t.unpackColorSpace=mt.workingColorSpace===Bo?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Vt?gs:Pd}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===gs?Vt:Ai}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},Cc=class extends zr{};Cc.prototype.isWebGL1Renderer=!0;var _o=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new j(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},vo=class extends Qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},yo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=uc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Zi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},_n=new R,Hr=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)_n.fromBufferAttribute(this,t),_n.applyMatrix4(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)_n.fromBufferAttribute(this,t),_n.applyNormalMatrix(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)_n.fromBufferAttribute(this,t),_n.transformDirection(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}setX(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=wi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=wi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=wi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=wi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),i=gt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),i=gt(i,this.array),s=gt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),i=gt(i,this.array),s=gt(s,this.array),r=gt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Wt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ut=class extends ui{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new j(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Vs,Ar=new R,Ws=new R,Xs=new R,qs=new ae,Rr=new ae,kd=new Rt,qa=new R,Cr=new R,Ya=new R,dd=new ae,ec=new ae,fd=new ae,zt=class extends Qt{constructor(e=new Ut){if(super(),this.isSprite=!0,this.type="Sprite",Vs===void 0){Vs=new Lt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new yo(t,5);Vs.setIndex([0,1,2,0,2,3]),Vs.setAttribute("position",new Hr(i,3,0,!1)),Vs.setAttribute("uv",new Hr(i,2,3,!1))}this.geometry=Vs,this.material=e,this.center=new ae(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ws.setFromMatrixScale(this.matrixWorld),kd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Xs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ws.multiplyScalar(-Xs.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;Za(qa.set(-.5,-.5,0),Xs,a,Ws,s,r),Za(Cr.set(.5,-.5,0),Xs,a,Ws,s,r),Za(Ya.set(.5,.5,0),Xs,a,Ws,s,r),dd.set(0,0),ec.set(1,0),fd.set(1,1);let o=e.ray.intersectTriangle(qa,Cr,Ya,!1,Ar);if(o===null&&(Za(Cr.set(-.5,.5,0),Xs,a,Ws,s,r),ec.set(0,1),o=e.ray.intersectTriangle(qa,Ya,Cr,!1,Ar),o===null))return;let l=e.ray.origin.distanceTo(Ar);l<e.near||l>e.far||t.push({distance:l,point:Ar.clone(),uv:fs.getInterpolation(Ar,qa,Cr,Ya,dd,ec,fd,new ae),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Za(n,e,t,i,s,r){qs.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Rr.x=r*qs.x-s*qs.y,Rr.y=s*qs.x+r*qs.y):Rr.copy(qs),n.copy(e),n.x+=Rr.x,n.y+=Rr.y,n.applyMatrix4(kd)}var kr=class extends Wt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ys=new Rt,pd=new Rt,$a=[],md=new Ri,av=new Rt,Pr=new ue,Lr=new xs,_s=class extends ue{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new kr(new Float32Array(i*16),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,av)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ri),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ys),md.copy(e.boundingBox).applyMatrix4(Ys),this.boundingBox.union(md)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new xs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ys),Lr.copy(e.boundingSphere).applyMatrix4(Ys),this.boundingSphere.union(Lr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Pr.geometry=this.geometry,Pr.material=this.material,Pr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Lr.copy(this.boundingSphere),Lr.applyMatrix4(i),e.ray.intersectsSphere(Lr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ys),pd.multiplyMatrices(i,Ys),Pr.matrixWorld=pd,Pr.raycast(e,$a);for(let a=0,o=$a.length;a<o;a++){let l=$a[a];l.instanceId=r,l.object=this,t.push(l)}$a.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new kr(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Mo=class extends Vn{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Wn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ae:new R);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new R,s=[],r=[],a=[],o=new R,l=new Rt;for(let f=0;f<=e;f++){let x=f/e;s[f]=this.getTangentAt(x,new R)}r[0]=new R,a[0]=new R;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(en(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,x))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(en(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let x=1;x<=e;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],f*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Gr=class extends Wn{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t){let i=t||new ae,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Pc=class extends Gr{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function eh(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var Ja=new R,tc=new eh,nc=new eh,ic=new eh,Lc=class extends Wn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new R){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Ja.subVectors(s[0],s[1]).add(s[0]),c=Ja);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Ja.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ja),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);g<1e-4&&(g=1),x<1e-4&&(x=g),m<1e-4&&(m=g),tc.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,x,g,m),nc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,x,g,m),ic.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,x,g,m)}else this.curveType==="catmullrom"&&(tc.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),nc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),ic.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(tc.calc(l),nc.calc(l),ic.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new R().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function gd(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function ov(n,e){let t=1-n;return t*t*e}function lv(n,e){return 2*(1-n)*n*e}function cv(n,e){return n*n*e}function Nr(n,e,t,i){return ov(n,e)+lv(n,t)+cv(n,i)}function hv(n,e){let t=1-n;return t*t*t*e}function uv(n,e){let t=1-n;return 3*t*t*n*e}function dv(n,e){return 3*(1-n)*n*n*e}function fv(n,e){return n*n*n*e}function Or(n,e,t,i,s){return hv(n,e)+uv(n,t)+dv(n,i)+fv(n,s)}var bo=class extends Wn{constructor(e=new ae,t=new ae,i=new ae,s=new ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ae){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Or(e,s.x,r.x,a.x,o.x),Or(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ic=class extends Wn{constructor(e=new R,t=new R,i=new R,s=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new R){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Or(e,s.x,r.x,a.x,o.x),Or(e,s.y,r.y,a.y,o.y),Or(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Eo=class extends Wn{constructor(e=new ae,t=new ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ae){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Dc=class extends Wn{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new R){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},So=class extends Wn{constructor(e=new ae,t=new ae,i=new ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ae){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Nr(e,s.x,r.x,a.x),Nr(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Uc=class extends Wn{constructor(e=new R,t=new R,i=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new R){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Nr(e,s.x,r.x,a.x),Nr(e,s.y,r.y,a.y),Nr(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wo=class extends Wn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ae){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(gd(o,l.x,c.x,h.x,u.x),gd(o,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new ae().fromArray(s))}return this}},xd=Object.freeze({__proto__:null,ArcCurve:Pc,CatmullRomCurve3:Lc,CubicBezierCurve:bo,CubicBezierCurve3:Ic,EllipseCurve:Gr,LineCurve:Eo,LineCurve3:Dc,QuadraticBezierCurve:So,QuadraticBezierCurve3:Uc,SplineCurve:wo}),Nc=class extends Wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new xd[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new xd[s.type]().fromJSON(s))}return this}},Oc=class extends Nc{constructor(e){super(),this.type="Path",this.currentPoint=new ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Eo(this.currentPoint.clone(),new ae(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new So(this.currentPoint.clone(),new ae(e,t),new ae(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new bo(this.currentPoint.clone(),new ae(e,t),new ae(i,s),new ae(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new wo(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new Gr(e,t,i,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Vr=class n extends Lt{constructor(e=[new ae(0,-.5),new ae(.5,0),new ae(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=en(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,u=new R,d=new ae,f=new R,x=new R,g=new R,m=0,p=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(g.x,g.y,g.z);break;default:m=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,f.x=p*1,f.y=-m,f.z=p*0,x.copy(f),f.x+=g.x,f.y+=g.y,f.z+=g.z,f.normalize(),l.push(f.x,f.y,f.z),g.copy(x)}for(let v=0;v<=t;v++){let y=i+v*h*s,A=Math.sin(y),I=Math.cos(y);for(let P=0;P<=e.length-1;P++){u.x=e[P].x*A,u.y=e[P].y,u.z=e[P].x*I,a.push(u.x,u.y,u.z),d.x=v/t,d.y=P/(e.length-1),o.push(d.x,d.y);let L=l[3*P+0]*A,F=l[3*P+1],b=l[3*P+0]*I;c.push(L,F,b)}}for(let v=0;v<t;v++)for(let y=0;y<e.length-1;y++){let A=y+v*e.length,I=A,P=A+e.length,L=A+e.length+1,F=A+1;r.push(I,P,F),r.push(L,F,P)}this.setIndex(r),this.setAttribute("position",new tt(a,3)),this.setAttribute("uv",new tt(o,2)),this.setAttribute("normal",new tt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},sr=class n extends Vr{constructor(e=1,t=1,i=4,s=8){let r=new Oc;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:s}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}},rr=class n extends Lt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new R,h=new ae;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=i+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new tt(a,3)),this.setAttribute("normal",new tt(o,3)),this.setAttribute("uv",new tt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},wn=class n extends Lt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],x=0,g=[],m=i/2,p=0;v(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new tt(u,3)),this.setAttribute("normal",new tt(d,3)),this.setAttribute("uv",new tt(f,2));function v(){let A=new R,I=new R,P=0,L=(t-e)/i;for(let F=0;F<=r;F++){let b=[],w=F/r,V=w*(t-e)+e;for(let q=0;q<=s;q++){let he=q/s,U=he*l+o,B=Math.sin(U),Y=Math.cos(U);I.x=V*B,I.y=-w*i+m,I.z=V*Y,u.push(I.x,I.y,I.z),A.set(B,L,Y).normalize(),d.push(A.x,A.y,A.z),f.push(he,1-w),b.push(x++)}g.push(b)}for(let F=0;F<s;F++)for(let b=0;b<r;b++){let w=g[b][F],V=g[b+1][F],q=g[b+1][F+1],he=g[b][F+1];h.push(w,V,he),h.push(V,q,he),P+=6}c.addGroup(p,P,0),p+=P}function y(A){let I=x,P=new ae,L=new R,F=0,b=A===!0?e:t,w=A===!0?1:-1;for(let q=1;q<=s;q++)u.push(0,m*w,0),d.push(0,w,0),f.push(.5,.5),x++;let V=x;for(let q=0;q<=s;q++){let U=q/s*l+o,B=Math.cos(U),Y=Math.sin(U);L.x=b*Y,L.y=m*w,L.z=b*B,u.push(L.x,L.y,L.z),d.push(0,w,0),P.x=B*.5+.5,P.y=Y*.5*w+.5,f.push(P.x,P.y),x++}for(let q=0;q<s;q++){let he=I+q,U=V+q;A===!0?h.push(U,U+1,he):h.push(U+1,U,he),F+=3}c.addGroup(p,F,A===!0?1:2),p+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Wr=class n extends wn{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Fc=class n extends Lt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new tt(r,3)),this.setAttribute("normal",new tt(r.slice(),3)),this.setAttribute("uv",new tt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let y=new R,A=new R,I=new R;for(let P=0;P<t.length;P+=3)f(t[P+0],y),f(t[P+1],A),f(t[P+2],I),l(y,A,I,v)}function l(v,y,A,I){let P=I+1,L=[];for(let F=0;F<=P;F++){L[F]=[];let b=v.clone().lerp(A,F/P),w=y.clone().lerp(A,F/P),V=P-F;for(let q=0;q<=V;q++)q===0&&F===P?L[F][q]=b:L[F][q]=b.clone().lerp(w,q/V)}for(let F=0;F<P;F++)for(let b=0;b<2*(P-F)-1;b++){let w=Math.floor(b/2);b%2===0?(d(L[F][w+1]),d(L[F+1][w]),d(L[F][w])):(d(L[F][w+1]),d(L[F+1][w+1]),d(L[F+1][w]))}}function c(v){let y=new R;for(let A=0;A<r.length;A+=3)y.x=r[A+0],y.y=r[A+1],y.z=r[A+2],y.normalize().multiplyScalar(v),r[A+0]=y.x,r[A+1]=y.y,r[A+2]=y.z}function h(){let v=new R;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];let A=m(v)/2/Math.PI+.5,I=p(v)/Math.PI+.5;a.push(A,1-I)}x(),u()}function u(){for(let v=0;v<a.length;v+=6){let y=a[v+0],A=a[v+2],I=a[v+4],P=Math.max(y,A,I),L=Math.min(y,A,I);P>.9&&L<.1&&(y<.2&&(a[v+0]+=1),A<.2&&(a[v+2]+=1),I<.2&&(a[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,y){let A=v*3;y.x=e[A+0],y.y=e[A+1],y.z=e[A+2]}function x(){let v=new R,y=new R,A=new R,I=new R,P=new ae,L=new ae,F=new ae;for(let b=0,w=0;b<r.length;b+=9,w+=6){v.set(r[b+0],r[b+1],r[b+2]),y.set(r[b+3],r[b+4],r[b+5]),A.set(r[b+6],r[b+7],r[b+8]),P.set(a[w+0],a[w+1]),L.set(a[w+2],a[w+3]),F.set(a[w+4],a[w+5]),I.copy(v).add(y).add(A).divideScalar(3);let V=m(I);g(P,w+0,v,V),g(L,w+2,y,V),g(F,w+4,A,V)}}function g(v,y,A,I){I<0&&v.x===1&&(a[y]=v.x-1),A.x===0&&A.z===0&&(a[y]=I/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var ji=class n extends Fc{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Xr=class n extends Lt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new R,d=new R,f=[],x=[],g=[],m=[];for(let p=0;p<=i;p++){let v=[],y=p/i,A=0;p===0&&a===0?A=.5/t:p===i&&l===Math.PI&&(A=-.5/t);for(let I=0;I<=t;I++){let P=I/t;u.x=-e*Math.cos(s+P*r)*Math.sin(a+y*o),u.y=e*Math.cos(a+y*o),u.z=e*Math.sin(s+P*r)*Math.sin(a+y*o),x.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),m.push(P+A,1-y),v.push(c++)}h.push(v)}for(let p=0;p<i;p++)for(let v=0;v<t;v++){let y=h[p][v+1],A=h[p][v],I=h[p+1][v],P=h[p+1][v+1];(p!==0||a>0)&&f.push(y,A,P),(p!==i-1||l<Math.PI)&&f.push(A,I,P)}this.setIndex(f),this.setAttribute("position",new tt(x,3)),this.setAttribute("normal",new tt(g,3)),this.setAttribute("uv",new tt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var To=class n extends Lt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new R,u=new R,d=new R;for(let f=0;f<=i;f++)for(let x=0;x<=s;x++){let g=x/s*r,m=f/i*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(g),u.y=(e+t*Math.cos(m))*Math.sin(g),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(x/s),c.push(f/i)}for(let f=1;f<=i;f++)for(let x=1;x<=s;x++){let g=(s+1)*f+x-1,m=(s+1)*(f-1)+x-1,p=(s+1)*(f-1)+x,v=(s+1)*f+x;a.push(g,m,v),a.push(m,p,v)}this.setIndex(a),this.setAttribute("position",new tt(o,3)),this.setAttribute("normal",new tt(l,3)),this.setAttribute("uv",new tt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var xt=class extends ui{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new j(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new j(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fo,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ao=class extends ui{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new j(16777215),this.specular=new j(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new j(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fo,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Uo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var qr=class extends ui{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new j(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new j(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fo,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Uo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Ka(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function pv(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var ar=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Bc=class extends ar{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Eu,endingEnd:Eu}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Su:r=e,o=2*t-i;break;case wu:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Su:a=e,l=2*i-t;break;case wu:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,x=(i-t)/(s-t),g=x*x,m=g*x,p=-d*m+2*d*g-d*x,v=(1+d)*m+(-1.5-2*d)*g+(-.5+d)*x+1,y=(-1-f)*m+(1.5+f)*g+.5*x,A=f*m-f*g;for(let I=0;I!==o;++I)r[I]=p*a[h+I]+v*a[c+I]+y*a[l+I]+A*a[u+I];return r}},zc=class extends ar{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Hc=class extends ar{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ni=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ka(t,this.TimeBufferType),this.values=Ka(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ka(e.times,Array),values:Ka(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Hc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new zc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Bc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Qa:t=this.InterpolantFactoryMethodDiscrete;break;case eo:t=this.InterpolantFactoryMethodLinear;break;case Cl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qa;case this.InterpolantFactoryMethodLinear:return eo;case this.InterpolantFactoryMethodSmooth:return Cl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&pv(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Cl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*i,d=u-i,f=u+i;for(let x=0;x!==i;++x){let g=t[u+x];if(g!==t[d+x]||g!==t[f+x]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};ni.prototype.TimeBufferType=Float32Array;ni.prototype.ValueBufferType=Float32Array;ni.prototype.DefaultInterpolation=eo;var vs=class extends ni{};vs.prototype.ValueTypeName="bool";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=Qa;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;var kc=class extends ni{};kc.prototype.ValueTypeName="color";var Gc=class extends ni{};Gc.prototype.ValueTypeName="number";var Vc=class extends ar{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Ki.slerpFlat(r,0,a,c-o,a,c,l);return r}},Yr=class extends ni{InterpolantFactoryMethodLinear(e){return new Vc(this.times,this.values,this.getValueSize(),e)}};Yr.prototype.ValueTypeName="quaternion";Yr.prototype.DefaultInterpolation=eo;Yr.prototype.InterpolantFactoryMethodSmooth=void 0;var ys=class extends ni{};ys.prototype.ValueTypeName="string";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=Qa;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;var Wc=class extends ni{};Wc.prototype.ValueTypeName="vector";var Xc=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],x=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return x}return null}}},mv=new Xc,qc=class{constructor(e){this.manager=e!==void 0?e:mv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};qc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zr=class extends Qt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new j(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},Ro=class extends Zr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new j(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},sc=new Rt,_d=new R,vd=new R,Co=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.map=null,this.mapPass=null,this.matrix=new Rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Br,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new Tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;_d.setFromMatrixPosition(e.matrixWorld),t.position.copy(_d),vd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(vd),t.updateMatrixWorld(),sc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(sc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var yd=new Rt,Ir=new R,rc=new R,Yc=class extends Co{constructor(){super(new fn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ae(4,2),this._viewportCount=6,this._viewports=[new Tt(2,1,1,1),new Tt(0,1,1,1),new Tt(3,1,1,1),new Tt(1,1,1,1),new Tt(3,0,1,1),new Tt(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Ir.setFromMatrixPosition(e.matrixWorld),i.position.copy(Ir),rc.copy(i.position),rc.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(rc),i.updateMatrixWorld(),s.makeTranslation(-Ir.x,-Ir.y,-Ir.z),yd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yd)}},$r=class extends Zr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Yc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Zc=class extends Co{constructor(){super(new nr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Po=class extends Zr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.target=new Qt,this.shadow=new Zc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Lo=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Md(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Md();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Md(){return(typeof performance>"u"?Date:performance).now()}var th="\\[\\]\\.:\\/",gv=new RegExp("["+th+"]","g"),nh="[^"+th+"]",xv="[^"+th.replace("\\.","")+"]",_v=/((?:WC+[\/:])*)/.source.replace("WC",nh),vv=/(WCOD+)?/.source.replace("WCOD",xv),yv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nh),Mv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nh),bv=new RegExp("^"+_v+vv+yv+Mv+"$"),Ev=["material","materials","bones","map"],$c=class{constructor(e,t,i){let s=i||wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},wt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(gv,"")}static parseTrackName(e){let t=bv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Ev.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wt.Composite=$c;wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wt.prototype.GetterByBindingType=[wt.prototype._getValue_direct,wt.prototype._getValue_array,wt.prototype._getValue_arrayElement,wt.prototype._getValue_toArray];wt.prototype.SetterByBindingTypeAndVersioning=[[wt.prototype._setValue_direct,wt.prototype._setValue_direct_setNeedsUpdate,wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_array,wt.prototype._setValue_array_setNeedsUpdate,wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_arrayElement,wt.prototype._setValue_arrayElement_setNeedsUpdate,wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_fromArray,wt.prototype._setValue_fromArray_setNeedsUpdate,wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ky=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Jc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Jc);var Ho={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var ii=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Sv=new nr(-1,1,1,-1,0,1),sh=class extends Lt{constructor(){super(),this.setAttribute("position",new tt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new tt([0,2,0,0,2,0],2))}},wv=new sh,cr=class{constructor(e){this._mesh=new ue(wv,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Sv)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var hr=class extends ii{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Xt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=or.clone(e.uniforms),this.material=new Xt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new cr(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Jr=class extends ii{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},ko=class extends ii{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Go=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new ae);this._width=i.width,this._height=i.height,t=new tn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:In}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new hr(Ho),this.copyPass.material.blending=hi,this.clock=new Lo}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Jr!==void 0&&(a instanceof Jr?i=!0:a instanceof ko&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ae);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Vo=class extends ii{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new j}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor)),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var Gd={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new j(0)},defaultOpacity:{value:0}},vertexShader:`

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

			vec3 luma = vec3( 0.299, 0.587, 0.114 );

			float v = dot( texel.xyz, luma );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var ur=class n extends ii{constructor(e,t,i,s){super(),this.strength=t!==void 0?t:1,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new ae(e.x,e.y):new ae(256,256),this.clearColor=new j(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new tn(r,a,{type:In}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new tn(r,a,{type:In});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new tn(r,a,{type:In});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}let o=Gd;this.highPassUniforms=or.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Xt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new ae(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=Ho;this.copyUniforms=or.clone(h.uniforms),this.blendMaterial=new Xt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Bt,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new j,this.oldClearAlpha=1,this.basic=new ft,this.fsQuad=new cr(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ae(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let t=[];for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new Xt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new ae(.5,.5)},direction:{value:new ae(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new Xt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};ur.BlurDirectionX=new ae(1,0);ur.BlurDirectionY=new ae(0,1);var qo={},Vd={},Xo={},ah=null,Wo=null;function Wd(n,e){ah=n,Wo=e}function oh(n){let e=Wo&&Wo.art&&Wo.art[n];if(!e)return[];if(e===1)return[n];let t=[];for(let i=1;i<=e;i++)t.push(n+"-"+i);return t}function lh(n){let e=[];n.forEach(t=>oh(t).forEach(i=>{qo[i]===void 0&&!Vd[i]&&(Vd[i]=1,e.push(i))}));for(let t=0;t<e.length;t+=80)ah&&ah({t:"pics",names:e.slice(t,t+80)})}function Xd(n,e){let t=i=>{qo[n]=i;let s=Xo[n];delete Xo[n],(s||[]).forEach(r=>{try{r()}catch{}})};if(!e)return t(null);try{let i=URL.createObjectURL(new Blob([e],{type:"image/webp"})),s=new Image;s.onload=()=>t(s),s.onerror=()=>t(null),s.src=i}catch{t(null)}}function ch(n){let e=oh(n);if(!e.length)return null;let t=e.map(i=>qo[i]);return t.every(Boolean)?t:null}function Kr(n,e){return lh(n),new Promise(t=>{let i=0,s=!1,r=()=>{s||(s=!0,t())};n.forEach(a=>oh(a).forEach(o=>{qo[o]===void 0&&(i++,(Xo[o]=Xo[o]||[]).push(()=>{--i<=0&&r()}))})),i||r(),setTimeout(r,e)})}var rh={};function Tn(n){if(rh[n])return rh[n];let e=ch(n);if(!e)return null;let t=e.reduce((a,o)=>a+o.naturalWidth,0),i=document.createElement("canvas");i.width=t,i.height=e[0].naturalHeight;let s=i.getContext("2d"),r=0;return e.forEach(a=>{s.drawImage(a,r,0),r+=a.naturalWidth}),rh[n]=i}function dr(n,e,t=4){let i=Tn(n);if(!i)return null;let s=document.createElement("canvas");return s.width=e[2]+t*2,s.height=e[3]+t,s.getContext("2d").drawImage(i,e[0],e[1],e[2],e[3],t,t,e[2],e[3]),s}function Ms(n,e){let t=e?dr(n,e,0):Tn(n);try{return t?t.toDataURL("image/png"):""}catch{return""}}var Mn=2.8,$t=[-Mn,0,Mn],bs=(n,e,t)=>Math.max(e,Math.min(t,n)),ye=(n,e,t)=>n+(e-n)*t,ke=(n,e,t)=>{let i=bs((t-n)/(e-n),0,1);return i*i*(3-2*i)},Jo=12345,Z=()=>(Jo=Jo*16807%2147483647)/2147483647,sn=(n,e)=>{let t=document.createElement("canvas");return t.width=n,t.height=e,t};function rt(n,e=!0){let t=new Mo(n);return e&&(t.colorSpace=Vt),t.anisotropy=4,t}var ta={W1:{name:"oasis",sky:"dash-w1-sky",far:"dash-w1-far",dunes:"dash-w1-dunes",mid:"dash-w1-mid",midArc:[.05,.85],props:"oasis",path:"dash-path",ground:"sand",fog:16039288,fogN:45,fogF:260,bg:7315424,sun:16765594,sunI:2.6,hemi:[11061503,14719573,1.25],sunAz:-.62,sunEl:.3,sand:[236,168,98],prop:16773856,wall:16770760,water:"pool",tint:[1.03,1,.95]},W2:{name:"canyon",sky:"dash-w2-sky",far:"dash-w2-far",dunes:"dash-w2-dunes",mid:"dash-w2-mid",props:"canyon",path:"dash-path",ground:"canyon",fog:15902836,fogN:40,fogF:230,bg:15769696,sun:16763024,sunI:2.7,hemi:[16765088,12606e3,1.15],sunAz:-.3,sunEl:.42,sand:[226,140,86],prop:16771288,wall:16763048,tint:[1.05,.98,.92]},W3:{name:"bridge",sky:"dash-w3-sky",far:"dash-w3-far",mid:"dash-w3-mid",props:"bridge",path:"dash-bridge-path",ground:"gorge",fog:13623528,fogN:30,fogF:220,bg:9225456,sun:16773328,sunI:2.4,hemi:[12574975,10127978,1.35],sunAz:-.5,sunEl:.5,sand:[206,176,136],prop:16054512,wall:15787736,bridge:1,tint:[.98,1,1.03]},W4:{name:"dunes",sky:"dash-w4-sky",far:"dash-w4-far",mid:"dash-w4-mid",props:"dunes",path:"dash-path",ground:"tall",fog:15771752,fogN:50,fogF:280,bg:6982352,sun:16756848,sunI:2.9,hemi:[10137840,14712896,1.05],sunAz:-.75,sunEl:.16,sand:[238,160,88],prop:16770248,wall:16767152,tint:[1.07,.98,.9]},W5:{name:"springs",sky:"dash-w5-sky",far:"dash-w5-far",mid:"dash-w5-mid",props:"springs",path:"dash-path",ground:"springs",fog:14084304,fogN:40,fogF:240,bg:8042736,sun:16769712,sunI:2.5,hemi:[12115199,8953952,1.3],sunAz:-.45,sunEl:.38,sand:[222,182,120],prop:16318448,wall:16051416,water:"springs",tint:[.99,1.02,1]},W6:{name:"camp",sky:"dash-w6-sky",far:"dash-w6-far",mid:"dash-w6-mid",props:"camp",path:"dash-path",ground:"sand",fog:9069704,fogN:35,fogF:210,bg:4206698,sun:16752752,sunI:1.8,hemi:[9076944,7360624,1],sunAz:-.1,sunEl:.08,sand:[196,146,128],prop:14205128,wall:15255744,lanterns:1,tint:[.98,.95,1.06]}},St={q:2,scale:1,t:0},Dn,Re,ht,Ci,na,pi,Gt,pr,Di,Ko,_e=ta.W1,Tv="W1",$={},Av={uniforms:{tDiffuse:{value:null},uRes:{value:new ae(1,1)},uTime:{value:0},uStorm:{value:0},uSun:{value:new R(.3,.6,1)},uFocus:{value:.42},uExposure:{value:1},uGold:{value:0},uDark:{value:0},uNight:{value:0},uLamp:{value:new ae(.5,.35)},uDof:{value:1},uTint:{value:new R(1.03,1,.95)},uRay:{value:.45}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
    uniform sampler2D tDiffuse; uniform vec2 uRes, uLamp; uniform float uTime, uStorm, uFocus, uExposure, uGold, uDark, uDof, uRay, uNight; uniform vec3 uSun, uTint; varying vec2 vUv;
    float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
    float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y); }
    float fbm(vec2 p){ float v = 0.0, a = 0.5; for (int i = 0; i < 4; i++){ v += a*noise(p); p = p*2.03 + 7.1; a *= 0.5; } return v; }
    vec3 aces(vec3 x){ return clamp((x*(2.51*x+0.03))/(x*(2.43*x+0.59)+0.14), 0.0, 1.0); }
    vec3 toSRGB(vec3 c){ return mix(c*12.92, 1.055*pow(c, vec3(1.0/2.4)) - 0.055, step(0.0031308, c)); }
    void main(){
      vec2 uv = vUv; vec3 col = texture2D(tDiffuse, uv).rgb;
      float d = uv.y - uFocus; float blur = (smoothstep(0.17, 0.52, d) * 3.2 + smoothstep(0.30, 0.48, -d) * 1.6) * uDof;
      if (blur > 0.05) { vec2 px = blur / uRes; vec3 acc = col; float w = 1.0;
        for (int i = 0; i < 8; i++) { float a = float(i) * 0.785398 + 0.39; vec2 o = vec2(cos(a), sin(a)) * px * (1.0 + mod(float(i),2.0)*0.9); acc += texture2D(tDiffuse, uv + o).rgb; w += 1.0; }
        col = acc / w; }
      if (uSun.z > 0.0) { vec2 sv = (uv - uSun.xy) * vec2(uRes.x/uRes.y, 1.0); float r = length(sv), ang = atan(sv.y, sv.x);
        float rays = fbm(vec2(ang * 5.0, uTime * 0.05)) * fbm(vec2(ang * 11.0 + 3.0, uTime * 0.03));
        col += vec3(1.0, 0.72, 0.38) * rays * exp(-r * 1.6) * smoothstep(0.0, 0.05, r) * uRay * uSun.z; col += vec3(1.0, 0.8, 0.5) * exp(-r * 7.0) * 0.2 * uSun.z; }
      col *= uExposure; col += vec3(1.0, 0.78, 0.35) * uGold;
      col = aces(col * 1.05); float l = dot(col, vec3(0.299, 0.587, 0.114)); col = mix(vec3(l), col, 1.12); col *= uTint;
      if (uStorm > 0.01) { vec2 sp = uv * vec2(uRes.x/uRes.y, 1.0);
        float n = fbm(sp * 3.0 + vec2(uTime * 0.9, uTime * 0.35)) * 0.65 + fbm(sp * 7.0 - vec2(uTime * 1.7, -uTime * 0.6)) * 0.35;
        float edge = max(1.0 - uv.y * 2.4, pow(abs(uv.x - 0.5) * 2.0, 2.2) * 0.9 - uv.y * 0.15);
        float body = edge * (0.3 + uStorm * 1.2) + (n - 0.5) * 0.8;
        float m = smoothstep(0.42, 0.56, body) * 0.75 + smoothstep(0.56, 0.9, body) * 0.25;
        float rim = smoothstep(0.38, 0.5, body) * (1.0 - smoothstep(0.5, 0.64, body));
        vec3 sand = mix(vec3(0.30, 0.16, 0.07), vec3(0.80, 0.52, 0.27), smoothstep(0.25, 0.8, n)); sand += vec3(0.55, 0.35, 0.15) * rim;
        float grains = step(0.992, hash(floor(sp * vec2(90.0, 300.0) + vec2(uTime * 160.0, uTime * 25.0)))) * smoothstep(0.1, 0.6, m);
        sand *= 0.75 + fbm(sp * 1.6 + vec2(uTime * 0.5, -uTime * 0.2)) * 0.5;
        col = mix(col, sand, m * 0.96) + vec3(0.5, 0.35, 0.18) * grains; }
      if (uNight > 0.001) { vec2 lp = (uv - uLamp) * vec2(uRes.x / uRes.y, 1.0); float pool = 1.0 - smoothstep(0.12, 0.8, length(lp));
        col *= mix(1.0, 0.3 + 0.7 * pool, uNight); col += vec3(0.015, 0.02, 0.05) * uNight * (1.0 - pool); }
      vec2 q = uv - 0.5; col *= 1.0 - dot(q, q) * 0.55; col = mix(col, vec3(0.03, 0.02, 0.02), uDark);
      col = toSRGB(col); col += (hash(uv * uRes + uTime) - 0.5) / 255.0; gl_FragColor = vec4(col, 1.0);
    }`},qd;function Qd(n){Dn=new zr({antialias:!1,powerPreference:"high-performance"}),St.scale=Math.min(window.devicePixelRatio||1,1.25),Dn.setPixelRatio(St.scale),Dn.setSize(innerWidth,innerHeight),Dn.shadowMap.enabled=!0,Dn.shadowMap.type=Do,n.appendChild(Dn.domElement),Re=new vo,Re.background=new j(7315424),Re.fog=new _o(16039288,45,260),ht=new fn(52,innerWidth/innerHeight,.1,900),Gt=new Po(16765594,2.6),Gt.castShadow=!0,Gt.shadow.mapSize.set(2048,2048),Object.assign(Gt.shadow.camera,{left:-26,right:26,top:40,bottom:-40,near:1,far:160}),Gt.shadow.bias=-6e-4,Gt.shadow.normalBias=.02,Re.add(Gt,Gt.target),pr=new Ro(11061503,14719573,1.25),Re.add(pr),Di=new $r(16762976,0,18,1.6),Re.add(Di),Ko=new $r(16758112,0,15,1.4),Re.add(Ko),qd=new tn(innerWidth*St.scale,innerHeight*St.scale,{type:In,samples:4}),Ci=new Go(Dn,qd),Ci.setPixelRatio(St.scale),Ci.addPass(new Vo(Re,ht)),na=new ur(new ae(innerWidth/2,innerHeight/2),.55,.55,.92),Ci.addPass(na),pi=new hr(Av),Ci.addPass(pi),Dv()}function la(){Dn.setPixelRatio(St.scale),Dn.setSize(innerWidth,innerHeight),Ci.setPixelRatio(St.scale),Ci.setSize(innerWidth,innerHeight),ht.aspect=innerWidth/innerHeight,ht.updateProjectionMatrix(),pi.uniforms.uRes.value.set(innerWidth*St.scale,innerHeight*St.scale)}function tl(n){St.q=n,pi.uniforms.uDof.value=n>=2?1:0,na.enabled=n>=1;let e=n>=2?2048:1024;Gt.shadow.mapSize.x!==e&&(Gt.shadow.mapSize.set(e,e),Gt.shadow.map&&(Gt.shadow.map.dispose(),Gt.shadow.map=null)),Dn.shadowMap.type=n>=1?Do:Io}function jr(n,e=128){let t=sn(e,e),i=t.getContext("2d"),s=i.createRadialGradient(e/2,e/2,0,e/2,e/2,e/2);return n.forEach(r=>s.addColorStop(r[0],r[1])),i.fillStyle=s,i.fillRect(0,0,e,e),t}function Rv(n){let t=sn(256,256),i=t.getContext("2d"),s=i.createImageData(256,256);for(let r=0;r<256;r++)for(let a=0;a<256;a++){let o=Math.sin((a*.9+r*.35+Math.sin(r*.11)*6)*(Math.PI*2/256)*9)*.5+.5,l=Math.abs(Math.sin(a*12.9898+r*78.233)*43758.5453%1),c=.9+o*.08+l*.05,h=(r*256+a)*4;s.data[h]=n[0]*c,s.data[h+1]=n[1]*c,s.data[h+2]=n[2]*c,s.data[h+3]=255}return i.putImageData(s,0,0),t}function Yd(n){let t=sn(512,512),i=t.getContext("2d");Jo=777,i.fillStyle=n?"#5a5a5a":"#c99560",i.fillRect(0,0,512,512);let s=[0,92,190,268,370,452,512];for(let r=0;r<s.length-1;r++){let a=-Z()*120,o=s[r],l=s[r+1]-s[r];for(;a<512;){let c=110+Z()*140,h=n?140+Z()*50:0,u=i.createLinearGradient(a,o,a+c*.4,o+l);if(n)i.fillStyle=`rgb(${h},${h},${h})`;else{let f=26+Z()*10,x=42+Z()*14,g=56+Z()*12;u.addColorStop(0,`hsl(${f},${x}%,${g+8}%)`),u.addColorStop(1,`hsl(${f},${x}%,${g-6}%)`),i.fillStyle=u}let d=10;i.beginPath(),i.moveTo(a+4+d,o+4),i.arcTo(a+c-4,o+4,a+c-4,o+l-4,d),i.arcTo(a+c-4,o+l-4,a+4,o+l-4,d),i.arcTo(a+4,o+l-4,a+4,o+4,d),i.arcTo(a+4,o+4,a+c-4,o+4,d),i.fill();for(let f=0;f<26;f++)i.fillStyle=n?`rgba(${Z()<.5?70:200},${Z()<.5?70:200},128,.22)`:`rgba(${Z()<.5?"110,60,25":"255,232,190"},.16)`,i.beginPath(),i.ellipse(a+10+Z()*(c-20),o+8+Z()*(l-16),2+Z()*9,1+Z()*3,Z()*3,0,7),i.fill();if(!n&&Z()<.3){i.strokeStyle="rgba(90,50,20,.25)",i.lineWidth=1.5,i.beginPath();let f=a+20+Z()*(c-40);i.moveTo(f,o+6),i.lineTo(f+(Z()-.5)*30,o+l*.6),i.stroke()}a+=c}}return t}function Cv(){let n=sn(256,64),e=n.getContext("2d");e.fillStyle="#8a5a2c",e.fillRect(0,0,256,64);for(let t=0;t<40;t++){e.strokeStyle=`rgba(${Z()<.5?"60,30,10":"190,130,70"},.35)`,e.lineWidth=1+Z()*2,e.beginPath();let i=Z()*64;e.moveTo(0,i),e.bezierCurveTo(80,i+(Z()-.5)*10,170,i+(Z()-.5)*10,256,i),e.stroke()}return e.fillStyle="rgba(40,20,5,.5)",[30,226].forEach(t=>{e.beginPath(),e.arc(t,32,4,0,7),e.fill()}),n}function Pv(){let n=sn(256,256),e=n.getContext("2d");e.fillStyle="#4fb4d8",e.fillRect(0,0,256,256);for(let t=0;t<90;t++){e.strokeStyle=`rgba(255,255,255,${.12+Z()*.3})`,e.lineWidth=1+Z()*2,e.beginPath();let i=Z()*256,s=Z()*256;e.ellipse(i,s,8+Z()*26,2+Z()*4,0,0,Math.PI),e.stroke()}return n}function Lv(){let n=sn(128,512),e=n.getContext("2d");e.fillStyle="rgba(170,220,245,.55)",e.fillRect(0,0,128,512);for(let i=0;i<140;i++){let s=Z()*128,r=1+Z()*4,a=Z()*512,o=40+Z()*200,l=e.createLinearGradient(0,a,0,a+o);l.addColorStop(0,"rgba(255,255,255,0)"),l.addColorStop(.5,`rgba(255,255,255,${.35+Z()*.6})`),l.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=l,e.fillRect(s,a,r,o),e.fillRect(s,a-512,r,o)}let t=e.createLinearGradient(0,0,128,0);return t.addColorStop(0,"rgba(0,0,0,1)"),t.addColorStop(.14,"rgba(0,0,0,0)"),t.addColorStop(.86,"rgba(0,0,0,0)"),t.addColorStop(1,"rgba(0,0,0,1)"),e.globalCompositeOperation="destination-out",e.fillStyle=t,e.fillRect(0,0,128,512),n}function Iv(){let n=sn(256,256),e=n.getContext("2d");e.fillStyle="#e8e0d8",e.fillRect(0,0,256,256);for(let t=0;t<70;t++){e.strokeStyle=`rgba(${Z()<.5?"90,60,40":"255,250,240"},${.12+Z()*.2})`,e.lineWidth=1+Z()*3,e.beginPath();let i=Z()*256;e.moveTo(0,i),e.bezierCurveTo(85,i+(Z()-.5)*14,170,i+(Z()-.5)*14,256,i+(Z()-.5)*6),e.stroke()}for(let t=0;t<500;t++)e.fillStyle=`rgba(${Z()<.5?"70,45,30":"255,245,230"},${.1+Z()*.2})`,e.fillRect(Z()*256,Z()*256,1+Z()*3,1+Z()*2);return n}function Dv(){$.spark=rt((()=>{let a=jr([[0,"#fff"],[.25,"rgba(255,210,120,.9)"],[1,"rgba(0,0,0,0)"]],64),o=a.getContext("2d");return o.globalCompositeOperation="lighter",o.fillStyle="rgba(255,230,160,.8)",o.fillRect(30,4,4,56),o.fillRect(4,30,56,4),a})()),$.glow=rt(jr([[0,"rgba(255,255,255,1)"],[.3,"rgba(255,220,150,.55)"],[1,"rgba(255,180,80,0)"]])),$.ring=rt((()=>{let a=sn(128,128),o=a.getContext("2d");return o.strokeStyle="rgba(255,240,200,.9)",o.lineWidth=6,o.shadowColor="#ffd27a",o.shadowBlur=12,o.beginPath(),o.arc(64,64,50,0,7),o.stroke(),a})()),$.ball=rt((()=>{let a=sn(128,128),o=a.getContext("2d"),l=o.createRadialGradient(52,46,4,64,64,60);return l.addColorStop(0,"#fffdf0"),l.addColorStop(.25,"#ffe58a"),l.addColorStop(.7,"#f0a020"),l.addColorStop(.95,"#b8640a"),l.addColorStop(1,"rgba(160,80,0,0)"),o.fillStyle=l,o.beginPath(),o.arc(64,64,60,0,7),o.fill(),o.fillStyle="rgba(255,255,255,.85)",o.beginPath(),o.ellipse(48,40,16,10,-.6,0,7),o.fill(),a})()),$.puff=rt(jr([[0,"rgba(225,180,120,.9)"],[.5,"rgba(210,160,100,.45)"],[1,"rgba(200,150,90,0)"]])),$.mist=rt(jr([[0,"rgba(255,255,255,.75)"],[.5,"rgba(240,248,255,.35)"],[1,"rgba(240,248,255,0)"]])),$.blob=rt(jr([[0,"rgba(0,0,0,.55)"],[.6,"rgba(0,0,0,.25)"],[1,"rgba(0,0,0,0)"]]),!1),$.shaft=rt((()=>{let a=sn(64,256),o=a.getContext("2d"),l=o.createLinearGradient(0,256,0,0);l.addColorStop(0,"rgba(255,255,255,1)"),l.addColorStop(1,"rgba(255,255,255,0)"),o.fillStyle=l,o.fillRect(0,0,64,256);let c=o.createLinearGradient(0,0,64,0);return c.addColorStop(0,"rgba(0,0,0,1)"),c.addColorStop(.3,"rgba(0,0,0,0)"),c.addColorStop(.7,"rgba(0,0,0,0)"),c.addColorStop(1,"rgba(0,0,0,1)"),o.globalCompositeOperation="destination-out",o.fillStyle=c,o.fillRect(0,0,64,256),a})());let n=rt(Yd(!1)),e=rt(Yd(!0),!1);n.wrapS=n.wrapT=e.wrapS=e.wrapT=Gn,$.wallMat=new xt({map:n,bumpMap:e,bumpScale:3,roughness:.9,color:16770760}),$.gildMat=new xt({map:n,bumpMap:e,bumpScale:2,roughness:.45,metalness:.55,color:16765040,emissive:3809280});let t=rt(Cv());t.wrapS=t.wrapT=Gn,$.woodTex=t,$.woodMat=new xt({map:t,color:12618330,roughness:.8}),$.darkWood=new xt({color:5911574,roughness:.85}),$.goldMat=new xt({color:16760896,roughness:.3,metalness:.8,emissive:4204544});let i=rt(Pv());i.wrapS=i.wrapT=Gn,i.repeat.set(6,6),$.ripple=i,$.waterMat=new Ao({map:i,color:10478847,specular:16777215,shininess:90,transparent:!0,opacity:.88,emissive:670288}),$.rope=new xt({color:11569232,roughness:1});let s=rt(Lv());s.wrapS=s.wrapT=Gn,$.fallTex=s,$.fallMat=new ft({map:s,transparent:!0,depthWrite:!1,color:new j(1.2,1.3,1.4),side:At});let r=rt(Iv());r.wrapS=r.wrapT=Gn,$.rockTex=r,$.cliffMat=new xt({vertexColors:!0,map:r,roughness:.95,flatShading:!0,side:At}),$.planeGeo=new Mt(1,1).translate(0,.5,0)}function Es(n,e,t,i={}){let s=new ft({map:n,transparent:!0,alphaTest:.3,color:i.color||16773856,fog:i.fog!==!1,side:At}),r=new ue($.planeGeo,s);return r.scale.set(e*t,e,1),r.castShadow=i.shadow!==!1,r.customDepthMaterial=new ir({depthPacking:Oo,map:n,alphaTest:.5}),Re.add(r),r}var ca=(n,e=1)=>{n.rotation.y=Math.atan2(ht.position.x-n.position.x,ht.position.z-n.position.z)*e},Qr=[];function fi(n,e,t={}){let i=Qr.find(s=>!s.alive&&s.add===!!t.add);if(!i){if(Qr.length>(St.q>=1?240:120))return null;let s=new Ut({map:n,transparent:!0,depthWrite:!1,blending:t.add?Bt:Xi,fog:!t.add});i={s:new zt(s),add:!!t.add},Re.add(i.s),Qr.push(i)}return i.alive=!0,i.s.visible=!0,i.s.material.map=n,i.s.position.copy(e),i.v=t.v?t.v.clone():new R,i.g=t.g??0,i.life=i.max=t.life||1,i.s0=t.s0??.5,i.s1=t.s1??1.5,i.a=t.a??1,i.s.material.color.copy(t.color||new j(1,1,1)),i.s.material.rotation=t.rot??Z()*6.28,i.spin=t.spin??0,i.drag=t.drag??.98,i}function es(n,e=1){fi($.glow,n,{add:1,life:.55,s0:1*e,s1:4.2*e,color:new j(1.5,1.15,.7)}),fi($.ring,n,{add:1,life:.7,s0:.6*e,s1:6*e,color:new j(1.2,1.1,.9)});let t=Math.round((St.q>=1?26:12)*e);for(let i=0;i<t;i++){let s=Z()*6.28,r=Z()*2-.6,a=3+Z()*6;fi($.spark,n,{add:1,life:.7+Z()*.8,s0:.25+Z()*.3,s1:.1,v:new R(Math.cos(s)*a,r*a+2,Math.sin(s)*a*.6+2),g:-6,color:new j(2.6,2,1.1),drag:.96})}}function an(n,e=10,t=1,i){for(let s=0;s<e;s++){let r=Z()*6.28,a=(1+Z()*3)*t;fi($.puff,n.clone().add(new R((Z()-.5)*.6,Z()*.3,(Z()-.5)*.6)),{life:.7+Z()*.6,s0:.4*t,s1:(1.3+Z()*1.4)*t,a:.6,v:new R(Math.cos(r)*a,.8+Z()*1.5,Math.sin(r)*a*.5),g:-.6,color:i||new j(1,.9,.78),drag:.93})}}function ef(n){for(let e of Qr){if(!e.alive)continue;if(e.life-=n,e.life<=0){e.alive=!1,e.s.visible=!1;continue}let t=1-e.life/e.max;e.v.multiplyScalar(Math.pow(e.drag,n*60)),e.v.y+=e.g*n,e.s.position.addScaledVector(e.v,n);let i=ye(e.s0,e.s1,1-Math.pow(1-t,2));e.s.scale.set(i,i,1),e.s.material.opacity=e.a*(t<.15?t/.15:1-(t-.15)/.85)*ke(1.5,4.5,e.s.position.distanceTo(ht.position)),e.s.material.rotation+=e.spin*n}}function tf(){Qr.forEach(n=>{n.alive=!1,n.s.visible=!1})}var Nt={slide:null,leaps:[]},Zd=(n,e)=>n<=0?0:n<e?n*n/(2*e):n-e/2;function rn(n){let e=Nt.slide;if(!e)return 0;let t=e.zs-n;return-e.k*(Zd(t,10)-Zd(t-(e.zs-e.ze),10))}function mr(n,e=0){for(let t of Nt.leaps)if(n<t.edge+e&&n>t.back-e)return t;return null}function Pi(n,e){let t=nf(n,e),i=mr(e,4);if(i){let s=Math.abs(n),r=ke(i.edge+.6,i.edge-.6,e)*ke(i.back-.6,i.back+.6,e),a=ke(i.edge+4,i.edge,e)*ke(i.back-4,i.back,e),o=ye(-9.6,9+1.4*Math.sin(e*.7+n*.3)+.8*Math.sin(e*1.9-n),ke(9.2,11.5,s));t=s<9.2?ye(t,o,r):ye(t,Math.max(t,o),a)}return t+rn(e)}function nf(n,e){let t=Math.abs(n),i=Math.sign(n)||1,s=_e.ground;if(s==="gorge")return-34+ke(23.5,28,t)*(44+2*Math.sin(e*.05+i)+1.5*Math.sin(e*.11-n*.07))+.6*Math.sin(e*.07+n*.1);if(s==="canyon"){let c=15+6*Math.sin(e*.045+i*1.3)+3*Math.sin(e*.13+i),h=ke(7.8,11.5,t+.9*Math.sin(e*.21+i*2))*c,u=h-.55*Math.sin(h*2.6);return Math.max(0,u)+ke(4.6,6.5,t)*.3+ke(30,60,t)*14}let r=ke(5,11,t)*(1.1+.8*Math.sin(e*.065+i*1.7+n*.09)+.5*Math.sin(e*.16-n*.21+1.3))*(.7+t*.05),a=ke(14,46,t)*(5+3.5*Math.sin(e*.025+n*.04+i)+1.5*Math.sin(e*.06-n*.08)),o=ke(4.4,6,t)*.06*Math.sin(n*2.3+e*.9);if(s==="tall"&&(r*=1.7,a=ke(12,40,t)*(11+7*Math.sin(e*.02+n*.035+i)+3*Math.sin(e*.05-n*.07))),s==="springs"){let c=ke(6.5,8,t)*.9+ke(12,13.5,t)*1.6+ke(19,20.5,t)*2.2+ke(28,40,t)*6,h=(e%30+30)%30,u=(i>0?h<13:h>15&&h<28)?ke(3.5,1.2,Math.hypot((t-9.5)/2.4,(i>0?h-6.5:h-21.5)/4.6)*3):0;return c+.15*Math.sin(e*.3+n)*ke(7,9,t)-u*1.4+o}let l=Math.max(0,r)+a+o;if(_e.water==="pool"){let c=(e%90+90)%90;i<0&&c<30&&(l-=ke(1,0,Math.hypot((t-13)/5.5,(c-15)/11))*2.6)}return l}function Uv(n,e,t,i){let s=_e.ground,r=Math.abs(n);if(s==="canyon"){let l=ke(.4,3,e),c=.5+.5*Math.sin(e*1.7);t[0]=ye(1,.95+c*.08,l),t[1]=ye(.97,.55+c*.12,l),t[2]=ye(.93,.42+c*.08,l);return}if(s==="gorge"){let l=.5+.5*Math.sin(e*.9),c=ke(6,9,e);t[0]=ye(.95+l*.08,.86,c),t[1]=ye(.6+l*.08,.84,c),t[2]=ye(.45+l*.06,.55,c),e<-30&&(t[0]=.62,t[1]=.72,t[2]=.62);return}if(e>2.5&&r>9&&r<16&&mr(i,4)){let l=.5+.5*Math.sin(e*1.3);t[0]=.86+l*.08,t[1]=.74+l*.06,t[2]=.6;return}if(s==="springs"){let l=ke(.6,1.2,e)*(.5+.5*Math.sin(n*.7+e*3));t[0]=ye(1,.7,l),t[1]=ye(.97,1.08,l),t[2]=ye(.93,.62,l),e<.1&&(t[0]*=.8,t[1]*=.85);return}let a=bs(e*.06,0,.25),o=ke(4,7,r);t[0]=1+a*.2,t[1]=.97+a*.1-o*.03,t[2]=.93-o*.05}var ia=40,Nv=7,hh=(()=>{let n=[];for(let e=-44;e<=44;e++){let t=e/44;n.push(Math.sign(t)*Math.pow(Math.abs(t),1.55)*95)}return n})(),jo=32,gr=[],fr;function Ov(){let n=new Lt,e=hh.length,t=e*(jo+1);["position","normal","color"].forEach(r=>n.setAttribute(r,new Wt(new Float32Array(t*3),3))),n.setAttribute("uv",new Wt(new Float32Array(t*2),2));let i=[];for(let r=0;r<jo;r++)for(let a=0;a<e-1;a++){let o=r*e+a,l=o+1,c=o+e,h=c+1;i.push(o,l,c,l,h,c)}n.setIndex(i);let s=new ue(n,fr);return s.receiveShadow=!0,s.frustumCulled=!1,Re.add(s),s}var Yo=[0,0,0];function dh(n,e){n.z0=e;let t=n.geometry,i=t.attributes.position.array,s=t.attributes.normal.array,r=t.attributes.uv.array,a=t.attributes.color.array,o=hh.length,l=.25,c=new R;for(let h=0;h<=jo;h++)for(let u=0;u<o;u++){let d=h*o+u,f=hh[u],x=e-h/jo*ia,g=Pi(f,x);i[d*3]=f,i[d*3+1]=g,i[d*3+2]=x,c.set(Pi(f-l,x)-Pi(f+l,x),2*l,Pi(f,x-l)-Pi(f,x+l)).normalize(),s[d*3]=c.x,s[d*3+1]=c.y,s[d*3+2]=c.z,r[d*2]=f/7,r[d*2+1]=x/7,Uv(f,g-rn(x),Yo,x),a[d*3]=Yo[0],a[d*3+1]=Yo[1],a[d*3+2]=Yo[2]}["position","normal","uv","color"].forEach(h=>{t.attributes[h].needsUpdate=!0}),t.computeBoundingSphere()}var sa=[],$d={vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform sampler2D map; uniform vec3 haze, tint; uniform float amount, bottom; varying vec2 vUv;
    void main(){ vec4 c = texture2D(map, vUv); if (c.a < 0.02) discard; float h = amount + (1.0 - smoothstep(0.0, bottom, vUv.y)) * (1.0 - amount); gl_FragColor = vec4(mix(c.rgb * tint, haze, clamp(h, 0.0, 1.0)), c.a); }`};function Zo(n,e,t,i,s,r,a,o={}){let c=[],h=[],u=[];for(let g=0;g<=48;g++){let m=g/48,p=ye(t,i,m),v=Math.sin(p)*e,y=-Math.cos(p)*e;if(c.push(v,s,y,v,s+r,y),h.push(m*a,0,m*a,1),g<48){let A=g*2;u.push(A,A+2,A+1,A+1,A+2,A+3)}}let d=new Lt;d.setAttribute("position",new tt(c,3)),d.setAttribute("uv",new tt(h,2)),d.setIndex(u),n.wrapS=Gn;let f=o.plain?new ft({map:n,fog:!1,side:At,depthWrite:!1}):new Xt({uniforms:{map:{value:n},haze:{value:new j(_e.fog)},tint:{value:new j(o.tint||16777215)},amount:{value:o.haze||0},bottom:{value:o.bottom||.2}},vertexShader:$d.vertexShader,fragmentShader:$d.fragmentShader,transparent:!0,depthWrite:!1,side:At}),x=new ue(d,f);return x.frustumCulled=!1,x.renderOrder=o.order||-10,Re.add(x),sa.push(x),x}function Fv(){let n=sn(512,512),e=n.getContext("2d"),t=e.createLinearGradient(0,0,0,512),i=new j(_e.bg),s=new j(_e.fog);return t.addColorStop(0,"#"+i.getHexString()),t.addColorStop(.75,"#"+i.clone().lerp(s,.7).getHexString()),t.addColorStop(1,"#"+s.getHexString()),e.fillStyle=t,e.fillRect(0,0,512,512),n}var Bv={dunes:"oasis",springs:"bridge"},Ii=[],ha=[],Zt=new Qt;function zv(n){let e=_e.props,t=(n.props[Bv[e]||e]||[]).slice();if(e==="springs"&&t.push(...n.props.oasis.slice(0,2)),e==="dunes")for(let s=t.length-1;s>=0;s--)(s===2||s===6)&&t.splice(s,1);let i=[];return t.forEach((s,r)=>{let a=dr(s.pic,s.box);if(!a)return;let o=rt(a),l=s.h*2.24,c=new ft({map:o,transparent:!0,alphaTest:.35,color:_e.prop,side:At}),h=new _s($.planeGeo,c,90);h.castShadow=!0,h.frustumCulled=!1,h.count=0,h.customDepthMaterial=new ir({depthPacking:Oo,map:o,alphaTest:.5}),Re.add(h),i.push({mesh:h,tex:o,aspect:a.width/a.height,h:[l*.8,l*1.25],w:s.wt||(s.far?2.5:1.5),side:s.far?[7,32]:[5.4,22],rock:!!s.rock,sway:!!s.sway,pic:s.pic,box:s.box})}),i}function Hv(){let n=Ii.reduce((t,i)=>t+i.w,0),e=Z()*n;for(let t of Ii)if((e-=t.w)<=0)return t;return Ii[0]}function nl(n,e){mr(e,5)&&(e=mr(e,5).back-6);let t=Hv();if(!t)return;let i=Z()<.5?-1:1,s=ye(t.side[0],t.side[1],Math.pow(Z(),1.4));_e.ground==="gorge"&&(s=5.6+Z()*1.2),_e.ground==="canyon"&&(s=Math.min(s,7.4)),n.k=t,n.x=i*s,n.z=e,n.h=ye(t.h[0],t.h[1],Z()),n.flip=Z()<.5?-1:1,n.y=_e.ground==="gorge"?0:Pi(n.x,e)-.08*n.h,n.ph=Z()*6,_e.ground==="springs"&&n.y<.02&&n.k.h[1]>4&&nl(n,e-3)}var Un=[],di=null,Qi=null,Qo=[],ra=[],Li=null,aa=[],el=[],nn=null,oa=[],sf=96,uh=.72;function kv(){pn.on=!1,pn.z=1e9,Nt.slide=null,Nt.leaps.length=0,oa.forEach(n=>Re.remove(n)),oa=[],[...gr,...sa,...Un,...Ii.map(n=>n.mesh),...ra,...Qo,...aa,...el].forEach(n=>{Re.remove(n),n.geometry&&n.geometry!==$.planeGeo&&n.geometry.dispose()}),Ii.forEach(n=>n.tex.dispose()),gr.length=sa.length=0,Un=[],Ii=[],ha=[],di=Qi=Li=null,Qo=[],ra=[],aa=[],el=[],nn&&(Re.remove(nn),nn=null)}function rf(n,e){kv(),Tv=n,_e=ta[n]||ta.W1,Jo=4242+n.charCodeAt(1)*31,Re.background=new j(_e.bg),Re.fog.color.set(_e.fog),Re.fog.near=_e.fogN,Re.fog.far=_e.fogF,Gt.color.set(_e.sun),Gt.intensity=_e.sunI,pr.color.set(_e.hemi[0]),pr.groundColor.set(_e.hemi[1]),pr.intensity=_e.hemi[2],$.wallMat.color.set(_e.wall),pi.uniforms.uTint.value.set(..._e.tint),pi.uniforms.uRay.value=n==="W6"?.25:.45,$.sunDir=new R(_e.sunAz,_e.sunEl,-1).normalize(),$.lightDir=new R(-.85,Math.max(.3,_e.sunEl+.18),.18).normalize();let t=rt(Rv(_e.sand));t.wrapS=t.wrapT=Gn,fr&&(fr.map&&fr.map.dispose(),fr.dispose()),fr=new qr({map:t,vertexColors:!0});for(let u=0;u<Nv;u++){let d=Ov();dh(d,20-u*ia),gr.push(d)}let i=u=>{let d=u&&Tn(u);return d?rt(d):null},s=Math.atan2($.sunDir.x,-$.sunDir.z),r=2.9;Zo(i(_e.sky)||rt(Fv()),560,s-.47*r,s+.53*r,-36,560*r/2,1,{plain:!0,order:-20});let a=i(_e.far);a&&Zo(a,470,-1.9,1.9,_e.ground==="gorge"?-40:-24,150,2,{haze:.42,bottom:.45,tint:16769232,order:-19});let o=i(_e.dunes);o&&Zo(o,380,-1.9,1.9,-22,95,3,{haze:.18,bottom:.3,order:-18});let l=_e.ground==="gorge"?null:i(_e.mid);if(l){let u=_e.midArc||[-1.9,1.9];Zo(l,300,u[0],u[1],_e.ground==="gorge"?-44:_e.ground==="canyon"?-6:-12,60,_e.midArc?1:2,{haze:.28,bottom:.32,order:-17})}let c=new zt(new Ut({map:$.glow,color:new j(2.6,1.9,1.1).multiplyScalar(n==="W6"?.6:1),blending:Bt,depthWrite:!1,fog:!1,transparent:!0}));c.renderOrder=-15,Re.add(c),Un.push(c),$.sunGlow=c;let h=Tn(_e.path);if(_e.ground!=="gorge"){let u;if(h)u=rt(h);else{let p=sn(256,256),v=p.getContext("2d");v.fillStyle="#e9a85e",v.fillRect(0,0,256,256),v.fillStyle="rgba(140,80,30,.35)";for(let y=0;y<60;y++)v.beginPath(),v.ellipse(y%2?85:171,y*4.3,5,3,0,0,7),v.fill();u=rt(p)}u.wrapT=Gn;let d=sn(256,4),f=d.getContext("2d"),x=f.createLinearGradient(0,0,256,0);x.addColorStop(0,"#000"),x.addColorStop(.08,"#fff"),x.addColorStop(.92,"#fff"),x.addColorStop(1,"#000"),f.fillStyle=x,f.fillRect(0,0,256,4);let g=Mn*2/.67,m=320;nn=new ue(new Mt(g,m,1,320).rotateX(-Math.PI/2),new qr({map:u,alphaMap:rt(d,!1),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,color:n==="W6"?14203064:16773344})),u.repeat.set(1,m/g),nn.receiveShadow=!0,nn.renderOrder=-1,nn.position.y=.01,nn.tileLen=g,Re.add(nn)}Ii=zv(e);for(let u=0;u<80;u++){let d={};nl(d,12-u*3-Z()*3),ha.push(d)}if(_e.bridge){di=new _s(new Et(10.4,.16,uh*.86),$.woodMat,sf),di.castShadow=di.receiveShadow=!0,di.frustumCulled=!1,Re.add(di),Un.push(di),Qi=new _s(new wn(.13,.16,1.7,7).translate(0,.6,0),$.darkWood,48),Qi.castShadow=!0,Qi.frustumCulled=!1,Re.add(Qi),Un.push(Qi),[-1,1].forEach(d=>[1.15,.55].forEach(f=>{let x=new ue(new wn(.045,.045,260,5).rotateX(Math.PI/2),$.rope);x.s=d,x.y0=f,Re.add(x),Qo.push(x)}));let u=new ue(new Mt(90,600).rotateX(-Math.PI/2),$.waterMat.clone());u.material.color.set(8378111),u.material.opacity=1,u.position.y=-32.5,u.follow=1,Re.add(u),ra.push(u);for(let d=0;d<14;d++){let f=new zt(new Ut({map:$.mist,transparent:!0,depthWrite:!1,opacity:.55,fog:!1}));f.scale.set(30,12,1),f.ox=(Z()-.5)*22,f.oz=-Z()*160,f.oy=-14-Z()*16,Re.add(f),el.push(f)}Wv()}if(_e.water&&[-1,1].forEach(u=>{if(_e.water==="pool"&&u>0)return;let d=new ue(new Mt(40,400).rotateX(-Math.PI/2),$.waterMat);d.springs=_e.water==="springs",d.position.set(u*25.4,_e.water==="pool"?-.25:-.05,0),d.follow=1,d.receiveShadow=!0,Re.add(d),ra.push(d)}),_e.lanterns){Li=new _s(new wn(.045,.06,2,6).translate(0,1,0),$.woodMat,24),Li.castShadow=!0,Li.frustumCulled=!1,Re.add(Li),Un.push(Li);for(let u=0;u<24;u++){let d=new zt(new Ut({map:$.glow,color:new j(2.4,1.5,.6),blending:Bt,depthWrite:!1,transparent:!0,fog:!1}));d.scale.set(2.2,2.2,1),Re.add(d),aa.push(d);let f=new ue(new Et(.22,.3,.22),new ft({color:new j(2.2,1.5,.7)}));d.box=f,Re.add(f),Un.push(f)}}}var ea=240;function af(n,e,t){let i=n>0?1.7:.4,s=o=>Math.sin(t*6.2832*o/ea+i*o),r=Math.floor((e+37)/5.6),a=(e+37)/5.6-r;return 15.2+1.3*s(3)+.7*s(7)+.35*s(17)+r*.9+ke(.8,.95,a)*1.1+.25*a+.35*Math.sin(t*.9+r*2.1)*(1-a)+.12*Math.sin(t*3.1+e*1.7)}var Jd=[[.78,.36,.22],[.94,.62,.4],[.68,.3,.2],[.97,.74,.52],[.82,.42,.26],[.9,.55,.34],[.64,.28,.2],[.95,.68,.46]];function Gv(n){let i=[],s=[],r=[],a=[];for(let l=0;l<=120;l++){let c=-l*ea/120;for(let h=0;h<=54;h++){let u=-37+h*.9074074074074074,d=Math.floor((u+37)/5.6),f=(u+37)/5.6-d,x=af(n,u,c);h===54&&(x+=20),i.push(n*x,u,c),r.push(c/9,u/9);let g=Jd[d%Jd.length],m=f>.84,p=m&&Math.sin(c*.21+d*1.7)>.35,v=.92+.08*Math.sin(c*2.3+u*5.1);p?s.push(.62*v,.74*v,.4*v):s.push(g[0]*v*(m?1.06:1),g[1]*v*(m?1.06:1),g[2]*v*(m?.9:1))}}for(let l=0;l<120;l++)for(let c=0;c<54;c++){let h=l*55+c,u=h+1,d=h+54+1,f=d+1;a.push(h,u,d,u,f,d)}let o=new Lt;return o.setAttribute("position",new tt(i,3)),o.setAttribute("color",new tt(s,3)),o.setAttribute("uv",new tt(r,2)),o.setIndex(a),o.computeVertexNormals(),o}function Vv(n,e,t){let i=[],s=[],r=[];for(let l=0;l<=30;l++){let c=11-l*1.4666666666666666;if([-1,1].forEach(h=>{let u=e+h*t/2;i.push(n*(af(n,c,u)-.45),c,u),s.push((h+1)/2,c/14)}),l<30){let h=l*2;r.push(h,h+2,h+1,h+1,h+2,h+3)}}let o=new Lt;return o.setAttribute("position",new tt(i,3)),o.setAttribute("uv",new tt(s,2)),o.setIndex(r),o}function Wv(){[-1,1].forEach(n=>{let e=Gv(n),t=(n>0?[-55,-170]:[-110,-215]).map(i=>Vv(n,i,3.4+Z()*2));for(let i=0;i<3;i++){let s=new ue(e,$.cliffMat);s.receiveShadow=!0,s.frustumCulled=!1,Re.add(s),oa.push(s),t.forEach((r,a)=>{let o=new ue(r,$.fallMat);o.renderOrder=1,s.add(o);let l=n>0?[-55,-170][a]:[-110,-215][a];[0,1].forEach(c=>{let h=new zt(new Ut({map:$.mist,transparent:!0,depthWrite:!1,opacity:.8}));h.scale.set(10,6,1),h.position.set(n*14.5,-31+c*3,l+(c-.5)*2),s.add(h)})})}})}var Xv=new j(1314864),qv=new j(460824),_M=new j,Kd=0;function of(n,e,t,i){n<.001&&Kd<.001||(Kd=n,Gt.intensity=_e.sunI*(1-.9*n),pr.intensity=_e.hemi[2]*(1-.82*n),Re.fog.color.set(_e.fog).lerp(Xv,n),Re.fog.far=ye(_e.fogF,70,n),Re.fog.near=ye(_e.fogN,6,n),Re.background.set(_e.bg).lerp(qv,n),sa.forEach(s=>{s.material.uniforms?(s.material.uniforms.tint.value.setScalar(1-.85*n),s.material.uniforms.haze.value.copy(Re.fog.color)):s.material.color.setScalar(1-.8*n)}),$.sunGlow&&($.sunGlow.material.opacity=1-n),aa.forEach(s=>{s.material.opacity=1-.85*n}),Ko.intensity=14*n,Ko.position.set(e+.4,t+2.2,i-.8),pi.uniforms.uNight.value=n*.92)}var Yv=0;function lf(n,e){Zt.scale.set(1,1,1);let t=0;if(gr.forEach(s=>{if(!t&&s.z0-ia>n+25){let r=Math.min(...gr.map(a=>a.z0));dh(s,r-ia),t=1}}),Yv=t,ha.forEach(s=>{s.z>n+14&&nl(s,n-200-Z()*30)}),nn){nn.position.z=Math.floor(n/nn.tileLen)*nn.tileLen-120;let s=!!(Nt.slide||Nt.leaps.length);if(s||nn.bent){let r=nn.geometry.attributes.position,a=nn.position.z;for(let o=0;o<r.count;o++)r.setY(o,s?Zv(r.getZ(o)+a):0);r.needsUpdate=!0,nn.bent=s}}if(oa.length){let s=Math.ceil((n+40)/ea)*ea;oa.forEach((r,a)=>{r.position.z=s-a%3*ea})}$.fallTex.offset.y=e*1.6;let i=Nt.leaps.some(s=>s.back>n-260&&s.edge<n+40);if(ra.forEach(s=>{s.follow&&(s.position.z=n-100),s.springs&&(s.visible=!i)}),$.ripple.offset.set(e*.02,-e*.05),di){let s=Math.floor(n/uh)+14;for(let a=0;a<sf;a++){let o=(s-a)*uh,l=jd(o);Zt.position.set(Math.sin(o*3.1)*l*.08,$o(o,e)-.08-l,o),Zt.rotation.set(l*.05*Math.sin(o*1.7),0,Math.sin(o*.7)*.012+Math.sin(e*1.3+o*.05)*.015+l*.04*Math.sin(o*2.3)),Zt.scale.set(1,1,1),Zt.updateMatrix(),di.setMatrixAt(a,Zt.matrix)}di.instanceMatrix.needsUpdate=!0;let r=Math.floor(n/6)+2;for(let a=0;a<24;a++){let o=(r-a)*6;[-1,1].forEach((l,c)=>{let h=jd(o);Zt.position.set(l*5.1,$o(o,e)-h,o),Zt.rotation.set(0,0,l*h*.03),Zt.updateMatrix(),Qi.setMatrixAt(a*2+c,Zt.matrix)})}Qi.instanceMatrix.needsUpdate=!0,Qo.forEach(a=>a.position.set(a.s*5.1,$o(n,e)+a.y0,Math.min(n+30,pn.z)-130)),el.forEach(a=>{a.position.set(a.ox+Math.sin(e*.1+a.oz)*4,a.oy,n+((a.oz-n*.02)%160+160)%160-150)})}if(Li){let s=Math.floor(n/11)+1;for(let r=0;r<12;r++){let a=(s-r)*11-3;[-1,1].forEach((o,l)=>{let c=o*4.9;Zt.position.set(c,Pi(c,a),a),Zt.rotation.set(0,0,0),Zt.updateMatrix(),Li.setMatrixAt(r*2+l,Zt.matrix);let h=aa[r*2+l];h.position.set(c,Pi(c,a)+1.9,a);let u=1.3+.15*Math.sin(e*7+r*3+l);h.scale.set(u,u,1),h.box.position.copy(h.position)})}Li.instanceMatrix.needsUpdate=!0}}var pn={on:!1,z:1e9},jd=n=>n>pn.z?Math.pow((n-pn.z)*1.3,1.6):0;function $o(n,e){return _e.bridge?Math.sin(e*1.6+n*.09)*.07:0}function at(n,e,t){if(_e.bridge)return $o(e,t);let i=mr(e);return i&&Math.abs(n)<4.3&&e>i.front&&e<i.edge?-9.6+rn(e):(Math.abs(n)<4.3?0:Math.max(0,nf(n,e)))+rn(e)}function Zv(n){let e=mr(n);return(e&&n>e.back-.2?-40:0)+rn(n)}function ua(n,e){gr.forEach(t=>{t.z0>=e-2&&t.z0-ia<=n+2&&dh(t,t.z0)}),ha.forEach(t=>{t.k&&t.z<=n+4&&t.z>=e-4&&nl(t,t.z)})}function cf(n){let e=ht.position.x,t=ht.position.z;Ii.forEach(s=>{s.n=0}),ha.forEach(s=>{let r=s.k;if(!r||r.n>=90)return;let a=Math.atan2(e-s.x,t-s.z);Zt.position.set(s.x,s.y,s.z),Zt.rotation.set(0,a,r.sway?Math.sin(n*1.1+s.ph)*.025:0),Zt.scale.set(s.h*r.aspect*s.flip,s.h,1),Zt.updateMatrix(),r.mesh.setMatrixAt(r.n++,Zt.matrix)}),Ii.forEach(s=>{s.mesh.count=s.n,s.mesh.instanceMatrix.needsUpdate=!0});let i=rn(ht.position.z-260);if(sa.forEach(s=>{s.position.set(ht.position.x*.97,i,ht.position.z)}),$.sunGlow){let s=ht.position.clone().addScaledVector($.sunDir,520);$.sunGlow.position.copy(s),$.sunGlow.scale.set(150,150,1)}}function il(n,e,t,i){let s=(o,l,c,h,u,d)=>{let f=dr(o,l);if(!f)return;let x=Es(rt(f),u,f.width/f.height,{color:_e.prop});x.position.set(c,Pi(c,h)-.1,h),d&&(x.scale.x*=-1),x.camp=1,Un.push(x)};if(t){let o=e.props.oasis;if(s(o[2].pic,o[2].box,-3.2,n-17,2.6),t.forEach(l=>{let c=e.props[l.set][l.i];s(c.pic,c.box,l.x,n+l.dz,l.h,l.flip)}),i){let l=e.props[i.set][i.i];s(l.pic,l.box,i.x,n+i.dz,i.h,i.flip);let c=Un[Un.length-1];c&&c.camp&&(c.material.transparent=!0,c.material.opacity=.45,c.material.color=new j(1.6,1.3,.8),c.castShadow=!1);let h=new zt(new Ut({map:$.glow,color:new j(2,1.4,.5),blending:Bt,depthWrite:!1,transparent:!0,fog:!1}));h.position.set(i.x,at(i.x,n+i.dz,0)+.3,n+i.dz),h.scale.set(2.6,1.2,1),Re.add(h),Un.push(h)}for(let l=0;l<8;l++){let c=n+10-l*4;[-4.6,4.6].forEach(h=>{let u=new zt(new Ut({map:$.glow,color:new j(2.2,1.5,.7),blending:Bt,depthWrite:!1,transparent:!0,fog:!1}));u.position.set(h,at(h,c,0)+1.6,c),u.scale.set(2,2,1),Re.add(u),Un.push(u)})}return}let r=e.props.oasis;s(r[2].pic,r[2].box,-7.5,n-6,3.4),s(r[2].pic,r[2].box,8,n-9,3,1),s(r[2].pic,r[2].box,-11,n-16,3.2,1),s(r[0].pic,r[0].box,-5.6,n-2,7.5),s(r[0].pic,r[0].box,6,n-4,7,1),s(r[1].pic,r[1].box,-9,n-11,4.2);let a=e.props.camp;s(a[3].pic,a[3].box,-3.6,n-8,1.4),s(a[0].pic,a[0].box,4.2,n-7,1.8),s(a[1].pic,a[1].box,3.8,n-10,1);for(let o=0;o<8;o++){let l=n+10-o*4;[-4.6,4.6].forEach(c=>{let h=new zt(new Ut({map:$.glow,color:new j(2.2,1.5,.7),blending:Bt,depthWrite:!1,transparent:!0,fog:!1}));h.position.set(c,at(c,l,0)+1.6,l),h.scale.set(2,2,1),Re.add(h),Un.push(h)})}}function hf(){return ht.position.clone().addScaledVector($.sunDir,520).project(ht)}function sl(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new Lt,c=0;for(let h=0;h<n.length;++h){let u=n[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(t){let h=0,u=[];for(let d=0;d<n.length;++d){let f=n[d].index;for(let x=0;x<f.count;++x)u.push(f.getX(x)+h);h+=n[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=uf(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let g=0;g<a[h].length;++g)f.push(a[h][g][d]);let x=uf(f);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(x)}}return l}function uf(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.array.length}let a=new e(r),o=0;for(let c=0;c<n.length;++c)a.set(n[c].array,o),o+=n[c].array.length;let l=new Wt(a,t,i);return s!==void 0&&(l.gpuType=s),l}var Q={ctx:null,master:null,fx:null,music:null,muted:!1,on:!1,timer:null,step:0,next:0,wid:"W1",calm:!1,gold:!1,BUF:{},init(){if(!this.ctx)try{let n=window.AudioContext||window.webkitAudioContext;this.ctx=new n,this.master=this.ctx.createGain(),this.master.connect(this.ctx.destination),this.music=this.ctx.createGain(),this.music.gain.value=.055,this.music.connect(this.master),this.fx=this.ctx.createGain(),this.fx.gain.value=.55,this.fx.connect(this.master),this.mute(this.muted)}catch{this.ctx=null}},resume(){try{this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume()}catch{}},mute(n){this.muted=n,this.master&&(this.master.gain.value=n?0:1)},tone(n,e,t,i,s,r){if(!this.ctx)return;let a=this.ctx,o=a.currentTime+(e||0),l=a.createOscillator(),c=a.createGain();l.type=s||"sine",l.frequency.setValueAtTime(n,o),c.gain.setValueAtTime(0,o),c.gain.linearRampToValueAtTime(i,o+.012),c.gain.exponentialRampToValueAtTime(5e-4,o+t),l.connect(c),c.connect(r||this.fx),l.start(o),l.stop(o+t+.05)},nz(n){let e=this.ctx;this.nb=this.nb||{};let t=Math.round(n*10);if(this.nb[t])return this.nb[t];let i=Math.max(1,Math.floor(e.sampleRate*n)),s=e.createBuffer(1,i,e.sampleRate),r=s.getChannelData(0);for(let a=0;a<i;a++)r[a]=Math.random()*2-1;return this.nb[t]=s},noise(n,e,t,i,s,r,a){if(!this.ctx)return;let o=this.ctx,l=o.currentTime+(r||0),c=o.createBufferSource(),h=o.createBiquadFilter(),u=o.createGain();c.buffer=this.nz(n),h.type=e,h.frequency.setValueAtTime(t,l),h.frequency.exponentialRampToValueAtTime(i,l+n),u.gain.setValueAtTime(1e-4,l),u.gain.exponentialRampToValueAtTime(s,l+Math.min(.04,n*.2)),u.gain.exponentialRampToValueAtTime(5e-4,l+n),c.connect(h),h.connect(u),u.connect(a||this.fx),c.start(l),c.stop(l+n+.05)},hit(n){let e=Math.pow(2,Math.min(n||0,8)/24);this.tone(110,0,.18,.22),[880,1320,1760,2637].forEach((t,i)=>this.tone(t*e,i*.05,.35+i*.08,.18-i*.035)),this.noise(.5,"highpass",6e3,9e3,.05,.04)},chime(){this.tone(880,0,.25,.2),this.tone(1320,.07,.35,.16),this.tone(1760,.14,.4,.1)},orb(n){let e=880*Math.pow(2,Math.min(n,9)*2/12);this.tone(e,0,.12,.08),this.tone(e*1.5,.04,.16,.05)},footstep(n){this.noise(.06,"bandpass",900+n%2*260,480,.045)},plank(n){this.tone(160+n%2*25,0,.08,.06,"triangle"),this.noise(.05,"bandpass",700,400,.04)},hoof(n){this.tone(95+n%2*15,0,.09,.12),this.noise(.05,"bandpass",1600,900,.04)},whoosh(){this.noise(.2,"bandpass",1800,700,.1)},jump(){this.tone(392,0,.16,.09,"triangle"),this.tone(587,.05,.16,.06,"triangle")},land(){this.noise(.12,"lowpass",900,200,.12)},creak(){if(!this.ctx)return;let n=this.ctx,e=n.currentTime,t=n.createOscillator(),i=n.createBiquadFilter(),s=n.createGain();t.type="sawtooth",t.frequency.setValueAtTime(140,e),t.frequency.linearRampToValueAtTime(260,e+.25),t.frequency.linearRampToValueAtTime(190,e+.5),i.type="bandpass",i.frequency.value=900,i.Q.value=6,s.gain.setValueAtTime(0,e),s.gain.linearRampToValueAtTime(.05,e+.05),s.gain.exponentialRampToValueAtTime(5e-4,e+.55),t.connect(i),i.connect(s),s.connect(this.fx),t.start(e),t.stop(e+.6)},thud(){if(this.noise(.35,"lowpass",500,120,.4),!this.ctx)return;let n=this.ctx,e=n.currentTime,t=n.createOscillator(),i=n.createGain();t.frequency.setValueAtTime(120,e),t.frequency.exponentialRampToValueAtTime(40,e+.3),i.gain.setValueAtTime(.4,e),i.gain.exponentialRampToValueAtTime(.001,e+.35),t.connect(i),i.connect(this.fx),t.start(e),t.stop(e+.4)},sand(){this.noise(.7,"bandpass",2400,500,.12)},slam(){this.noise(.2,"lowpass",700,150,.3),this.tone(80,0,.2,.2)},rumble(){this.noise(1.1,"lowpass",300,80,.25)},chest(){this.creak(),[1047,1568,2093].forEach((n,e)=>this.tone(n,.25+e*.07,.4,.11))},fanfare(){[0,4,7,12,7,12,16,19].forEach((n,e)=>this.tone(392*Math.pow(2,n/12),e*.11,.7,.12,"triangle"))},goldRush(){[523,659,784,1047,1319].forEach((n,e)=>this.tone(n,e*.08,.4,.12,"triangle")),this.noise(1.2,"highpass",4e3,12e3,.05,.1),this.tone(65,0,.6,.22)},click(){this.tone(1200,0,.04,.05,"triangle")},wind(n){if(!this.ctx)return;let e=this.ctx;if(!this.wn){let i=e.createBufferSource(),s=e.createBiquadFilter(),r=e.createGain();i.buffer=this.nz(2),i.loop=!0,s.type="bandpass",s.frequency.value=500,s.Q.value=.7,r.gain.value=0,i.connect(s),s.connect(r),r.connect(this.fx),i.start(),this.wn={f:s,g:r}}let t=e.currentTime;this.wn.g.gain.setTargetAtTime(.01+.14*n*n,t,.3),this.wn.f.frequency.setTargetAtTime(380+900*n+120*Math.sin(t*.7),t,.3)},windOff(){this.wn&&this.ctx&&this.wn.g.gain.setTargetAtTime(0,this.ctx.currentTime,.2)},LOOPS:{rumble:["lowpass",150,1.2],hiss:["bandpass",2800,.7],roar:["bandpass",650,.45]},loop(n,e){if(!this.ctx&&(!e||(this.init(),!this.ctx)))return;let t=this.ctx;this.lp=this.lp||{};let i=this.lp[n];if(!i){if(!e)return;let s=t.createBufferSource(),r=t.createBiquadFilter(),a=t.createGain(),o=this.LOOPS[n];s.buffer=this.nz(2),s.loop=!0,r.type=o[0],r.frequency.value=o[1],r.Q.value=o[2],a.gain.value=0,s.connect(r),r.connect(a),a.connect(this.fx),s.start(),i=this.lp[n]={g:a}}i.g.gain.setTargetAtTime(e||0,t.currentTime,.25)},loopsOff(){Object.keys(this.lp||{}).forEach(n=>this.loop(n,0))},crash(){this.noise(1.6,"lowpass",900,60,.6),this.tone(55,0,.9,.4),this.tone(38,.05,1.2,.35),this.noise(.5,"bandpass",2200,600,.2,.08)},splash(){this.noise(.6,"highpass",1800,5e3,.3),this.noise(.9,"bandpass",900,300,.2,.05),[0,1,2,3].forEach(n=>this.tone(500+n*170+Math.random()*80,.15+n*.07,.12,.05,"sine"))},leap(){this.noise(.5,"bandpass",600,2400,.12),this.tone(330,0,.3,.07,"triangle"),this.tone(494,.08,.4,.06,"triangle")},blaze(){this.noise(.9,"highpass",3e3,9e3,.08),[523,784,1047,1568,2093].forEach((n,e)=>this.tone(n,e*.05,.6,.1)),this.tone(98,0,.6,.2)},gateOpen(){if(!this.ctx)return;let n=this.ctx,e=n.currentTime,t=n.createOscillator(),i=n.createBiquadFilter(),s=n.createGain();t.type="sawtooth",t.frequency.setValueAtTime(60,e),t.frequency.linearRampToValueAtTime(95,e+.9),t.frequency.linearRampToValueAtTime(70,e+1.4),i.type="bandpass",i.frequency.value=420,i.Q.value=5,s.gain.setValueAtTime(0,e),s.gain.linearRampToValueAtTime(.09,e+.2),s.gain.exponentialRampToValueAtTime(5e-4,e+1.5),t.connect(i),i.connect(s),s.connect(this.fx),t.start(e),t.stop(e+1.6),this.tone(49,0,1.4,.3),this.noise(1.4,"lowpass",400,80,.2),this.goldRush()},cheer(){for(let n=0;n<14;n++)this.noise(.04,"bandpass",1500+Math.random()*900,1200,.1,n*.09+Math.random()*.04);[0,.3].forEach(n=>{[392,494,587].forEach((e,t)=>{if(!this.ctx)return;let i=this.ctx,s=i.currentTime+n+t*.02,r=i.createOscillator(),a=i.createGain();r.type="triangle",r.frequency.setValueAtTime(e,s),r.frequency.linearRampToValueAtTime(e*1.5,s+.35),a.gain.setValueAtTime(0,s),a.gain.linearRampToValueAtTime(.035,s+.05),a.gain.exponentialRampToValueAtTime(5e-4,s+.5),r.connect(a),a.connect(this.fx),r.start(s),r.stop(s+.55)})})},fill(n){for(let e=0;e<9;e++)this.tone(260+n*60+e*45+Math.random()*30,e*.09,.08,.05,"sine");this.noise(.9,"bandpass",900,1400,.06)},lantern(){[784,988,1175,1568].forEach((n,e)=>this.tone(n,e*.09,.8,.1)),this.noise(.8,"highpass",5e3,1e4,.04,.1)},cricket(){for(let n=0;n<3;n++)this.tone(4200+Math.random()*300,n*.06,.04,.012,"sine")},clip(n){let e=this.BUF[n];if(!e||!this.ctx||this.muted)return!1;try{let t=this.ctx.createBufferSource();return t.buffer=e,t.connect(this.master),t.start(),!0}catch{return!1}},decode(n,e){if(this.init(),!!this.ctx)try{let t=this.ctx.decodeAudioData(e,i=>{this.BUF[n]=i},()=>{});t&&t.catch&&t.catch(()=>{})}catch{}},TUNES:{W1:{base:130.8,beat:.42,sc:[0,2,4,7,9,12,9,7],ch:[0,0,5,7]},W2:{base:146.8,beat:.38,sc:[0,3,5,7,10,12,10,7],ch:[0,0,5,3]},W3:{base:123.5,beat:.4,sc:[0,2,5,7,9,12,9,5],ch:[0,5,7,5]},W4:{base:138.6,beat:.4,sc:[0,2,3,7,8,12,8,7],ch:[0,0,8,7]},W5:{base:155.6,beat:.44,sc:[0,2,4,7,11,12,11,7],ch:[0,5,0,7]},W6:{base:116.5,beat:.48,sc:[0,2,4,7,9,12,14,12],ch:[0,9,5,7]}},play(n,e){this.init(),this.wid=n||"W1",this.calm=!!e,!(!this.ctx||this.on)&&(this.on=!0,this.step=0,this.next=this.ctx.currentTime+.1,this.timer=setInterval(()=>this.sched(),120))},stop(){this.on=!1,this.timer&&(clearInterval(this.timer),this.timer=null)},sched(){let n=this.ctx;if(!n)return;let e=this.TUNES[this.wid]||this.TUNES.W1,t=this.calm,i=this.gold,s=(t?.62:e.beat)*(i?.86:1),r=i?2:0,a=this.music;for(;this.next<n.currentTime+.3;){let o=this.step%32,l=e.ch[Math.floor(o/8)%4]+r,c=this.next-n.currentTime,h=Math.pow(2,l/12);o%8===0&&[0,4,7].forEach(u=>this.tone(e.base*Math.pow(2,(l+u)/12),c,s*7.5,.15,"sine",a)),!t&&o%2===0&&this.tone(e.base/2*h*(o%4===2?1.5:1),c,s*1.6,.24,"triangle",a),!t&&o%4===0&&this.tone(70,c,.16,.45,"sine",a),!t&&o%2===1&&this.noise(.05,"highpass",7e3,9e3,i?.15:.08,c,a),(!t||o%2===0)&&this.tone(e.base*2*Math.pow(2,(e.sc[(o*3+l)%e.sc.length]+l)/12),c,s*1.6,.2,"triangle",a),!t&&o%8===6&&this.tone(e.base*4*Math.pow(2,(e.sc[(o+2)%e.sc.length]+l)/12),c,s*2.2,.07,"sine",a),this.next+=s,this.step++}}};var Fe={objs:[],boulder:null,gap:0,fin:null,lamp:null,herd:[],hawk:null},bn=n=>(Re.add(n),Fe.objs.push(n),n),fa=()=>$.rockM||($.rockM=new xt({color:12089934,roughness:.95,flatShading:!0}));function xr(n,e,t=.22){let i=new ji(n,e),s=i.attributes.position;for(let r=0;r<s.count;r++){let a=s.getX(r),o=s.getY(r),l=s.getZ(r),c=1+t*(Math.sin(a*2.1+o*1.3)*Math.sin(l*1.7-a)+.4*Math.sin(o*4.1+l*3.3));s.setXYZ(r,a*c,o*c,l*c)}return i.computeVertexNormals(),i}function da(n,e){let t=new zt(new Ut({map:$.glow,color:n,blending:Bt,depthWrite:!1,transparent:!0,fog:!1}));return t.scale.set(e,e,1),t}function ph(){Fe.objs.forEach(e=>{Re.remove(e),e.traverse(t=>{t.geometry&&t.geometry!==$.planeGeo&&t.geometry.dispose()})}),Fe.objs=[],Fe.boulder=null,Fe.fin=null,Fe.herd=[],Fe.hawk=null;let n=Nt.slide||Nt.leaps.length;if(Nt.slide=null,Nt.leaps.length=0,n&&ua(1e9,-1e9),Object.assign(M,{cut:null,look:0,nightWant:0,night:0,carry:null,fade:0,sliding:!1,fin:null,finPose:"",friendsClose:0,leapCam:0}),Q.loop("rumble",0),Q.loop("hiss",0),Q.loop("roar",0),M.friends.forEach(e=>{e.m.visible=!0}),!Fe.lamp){Fe.lamp=new Ft;let e=new ue(new Et(.18,.24,.18),new ft({color:new j(2.4,1.6,.7)})),t=new ue(new Wr(.15,.12,6),$.darkWood);t.position.y=.18,Fe.lamp.add(e,t,da(new j(2.4,1.5,.6),1.6)),Re.add(Fe.lamp)}Fe.lamp.visible=!1}function ff(){let n=new ue(xr(2.3,3),new xt({color:12607550,roughness:.95,flatShading:!0}));n.castShadow=!0,bn(n),Fe.boulder=n,Fe.gap=19,M.look=M.reduce?0:2.4,Q.loop("rumble",.35),n.position.set(0,2.2+rn(_.z),_.z+Fe.gap)}function pf(n){Fe.boulder&&n&&(Fe.gap=Math.min(21,Fe.gap+4.5),M.boost=Math.min(.5,M.boost+.07))}function mf(n){let e=_.z-36,t=-7.9,i=at(t,e,M.t),s=new Ft;s.position.set(t,i,e),bn(s);let r=new ue(new rr(2.6,20,0,Math.PI).scale(1,1.25,1).rotateY(Math.PI/2),new ft({color:1707014}));r.position.x=.15,s.add(r);for(let a=0;a<=8;a++){let o=a/8*Math.PI,l=new ue(xr(.75+Z()*.3,1),fa());l.position.set(.3,Math.sin(o)*3.3,Math.cos(o)*2.8),l.castShadow=!0,s.add(l)}M.cut={k:"cave",zc:e,ph:0,t:0,done:n}}function $v(n){let e=M.cut,t=Fe.boulder;if(e.ph===0){let i=ke(e.zc+16,e.zc+2,_.z);_.x=ye(_.x,-6.6,i*(1-Math.exp(-n*6))),_.speed=ye(_.speed,12,1-Math.exp(-n*2)),_.z-=_.speed*n,_.z<=e.zc&&(_.z=e.zc,_.speed=0,e.ph=1,e.t=0,Q.whoosh())}else if(e.ph===1)if(e.t+=n,t){if(t.position.z-=26*n,t.position.x=ye(t.position.x,0,n*3),t.rotation.x-=26*n/2.3,t.position.y=2.2+rn(t.position.z),Math.abs(t.position.z-_.z)<3&&Xn(.3),t.position.z<e.zc-16){let i=t.position.clone();t.visible=!1,Fe.boulder=null,Xn(.9),Q.crash(),Q.loop("rumble",0);for(let s=0;s<4;s++)an(i.clone().add(new R((Z()-.5)*3,-1,(Z()-.5)*3)),16,2.2,new j(1,.7,.55));for(let s=0;s<10;s++){let r=new ue(xr(.4+Z()*.6,0),fa());r.position.set(i.x+(Z()-.5)*5,at(i.x,i.z,M.t)+.3,i.z+(Z()-.5)*4),r.castShadow=!0,bn(r),r.position.x=Math.max(-7,Math.min(7,r.position.x)),Math.abs(r.position.x)<4.3&&(r.position.x=(r.position.x<0?-1:1)*(4.6+Z()))}e.ph=2,e.t=0,e.done&&e.done()}}else e.ph=2,e.t=0;else e.ph===2&&(e.t+=n,e.t>.8&&(_.x=ye(_.x,$t[_.lane],1-Math.exp(-n*5)),_.speed=ye(_.speed,M.base,1-Math.exp(-n*1.5)),_.z-=_.speed*n,Math.abs(_.x-$t[_.lane])<.25&&(M.cut=null)));_.y=at(_.x,_.z,M.t),_.lean=0}function gf(){Nt.slide={zs:_.z-12,ze:_.z-612,k:.3},ua(_.z,_.z-420),M.boost=.25,M.sliding=!0,Q.loop("hiss",.13)}function xf(){Nt.slide&&(Nt.slide.ze=Math.min(Nt.slide.zs-20,_.z-26),ua(_.z-10,_.z-420),M.boost=0,M.sliding=!1,Q.loop("hiss",0))}var pa=()=>!!(M.sliding&&Nt.slide&&_.z<Nt.slide.zs&&_.z>Nt.slide.ze);function _f(n,e,t){let i=new ue(new wn(.07,.09,4.4,6).translate(0,2.2,0),$.darkWood);i.position.x=-1,i.castShadow=!0,e.slot.add(i);let s=new ue(new wn(.05,.05,2,5).rotateZ(Math.PI/2),$.darkWood);s.position.set(0,4.3,0),e.slot.add(s);let r=rt(al(t,!1,!1)),a=new xt({map:r,roughness:.8,side:At,transparent:!0,alphaTest:.3}),o=new ue(new Mt(1.75,2.62).translate(0,-1.31,0),a);o.position.set(0,4.25,.05),o.castShadow=!0,e.slot.add(o),e.door=o,e.faceMat=a,e.disp.push(r,o.geometry,i.geometry,s.geometry)}function vf(n){[-1.5,-.5,.5,1.5].forEach(e=>{let t=new ue(xr(1,1,.3),fa());t.scale.set(.55,.95,8),t.position.set(e*Mn,.1,-7.5),t.castShadow=!0,n.grp.add(t),n.disp.push(t.geometry)})}var df=18;function yf(n,e,t,i){let s=new ue(new Et(2.4,11,4.6),$.wallMat);s.position.set(0,-5.5,-1.55),s.castShadow=s.receiveShadow=!0,e.slot.add(s),[-1,1].forEach(l=>{let c=new ue(new wn(.09,.11,4.9,6).translate(0,2.45,0),$.darkWood);c.position.set(l*1.05,0,-2.8),c.castShadow=!0,e.slot.add(c),e.disp.push(c.geometry)});let r=rt(al(t,!1,!1)),a=new xt({map:r,roughness:.8,transparent:!0,alphaTest:.3}),o=new ue(new Mt(1.95,2.92),a);o.position.set(0,3.45,-2.75),o.castShadow=!0,e.slot.add(o),e.door=o,e.faceMat=a,e.disp.push(r,o.geometry,s.geometry)}function Mf(n){let e={edge:n.z+ut/2+df,front:n.z+ut/2,back:n.z-3.85},t=rn(n.z),i=n.grp;Nt.leaps.push(e),n.leap=e,ua(e.edge+6,e.back-6);let s=new ue(new Mt(22,df+9).rotateX(-Math.PI/2),$.waterMat);s.position.set(0,-8.3,(e.edge+e.back)/2-n.z),i.add(s);let r=new ue(new Et(9,10.5,1.2),$.wallMat);r.position.set(0,-5.05,e.edge-n.z-.6),r.receiveShadow=!0,i.add(r);let a=n.z%2<1?-1:1,o=new ue(new Mt(6,19).rotateY(-a*Math.PI/2),$.fallMat);o.position.set(a*9.3,1.2,(e.edge+e.front)/2-n.z),o.renderOrder=1,i.add(o);for(let l=0;l<3;l++){let c=new zt(new Ut({map:$.mist,transparent:!0,depthWrite:!1,opacity:.85}));c.scale.set(9,5,1),c.position.set(a*(7.5-l),-7.4+l,o.position.z+(l-1)*2.5),i.add(c)}n.disp.push(s.geometry,r.geometry,o.geometry),i.position.y=t}var bf=n=>-8.3+rn(n);function Ef(){M.nightWant=1}function Sf(){M.nightWant=0}function wf(n,e){let t=Tn(n);if(!t)return null;let i=rt(t);i.repeat.set(1/6,1);let s=new ue($.planeGeo,new ft({map:i,transparent:!0,alphaTest:.3,side:At,color:_e.prop||16777215}));return s.scale.set(e*(t.width/6)/t.height,e,1),bn(s),s}function Tf(){let n=_.z-44,e=3,t=!1;for(let i=0;i<e;i++){let s=3-i*.25,r=wf("dash-gazelle-run",s);if(!r)break;t=!0,Fe.herd.push({m:r,x:-21-i*2.6-Z()*1.2,z:n-i*3+Z(),f:Z()*6,ph:Z()*6.28,h:s})}return t}function Af(n){let e=wf("dash-hawk-fly",2.6);if(!e)return!1;let t=$t[n];return Fe.hawk={m:e,x:t,t:0,f:0,sx:_.x*.4,trail:!1},e.position.set(_.x,_.y+6.5,_.z+5),Q.whoosh&&Q.whoosh(),!0}function Rf(){return{herd:Fe.herd.map(n=>[n.m.position.x,n.m.position.y,n.m.position.z,n.m.visible]),hawk:Fe.hawk&&Fe.hawk.m.position.toArray()}}function Jv(n){Fe.herd=Fe.herd.filter(a=>{a.x+=n*9,a.f+=n*13;let o=at(0,a.z,0),l=at(a.x,a.z,0);return a.m.visible=l-o<4,a.m.position.set(a.x,l+a.h*.5+Math.abs(Math.sin(a.ph+a.x*.55))*.45,a.z),a.m.material.map.offset.x=Math.floor(a.f)%6/6,Z()<n*6&&an(new R(a.x-.4,l+.15,a.z),2,.9),Math.abs(a.x)<12&&Z()<n*5&&Q.hoof(Math.floor(a.f)),a.x>18?(a.m.visible=!1,!1):!0});let e=Fe.hawk;if(!e)return;e.t+=n,e.f+=n*10,e.m.material.map.offset.x=Math.floor(e.f)%6/6;let t=rn(_.z),i,s,r;if(e.t<1.6){let a=ke(0,1.6,e.t);i=ye(e.sx,e.x,a),s=t+ye(6.5,3.4,a),r=_.z-ye(-5,13,a)}else if(e.t<4.2)i=e.x,s=t+3.2+Math.sin(e.t*3)*.25,r=_.z-13,e.trail||(e.trail=!0,Uf(e.x,_.z-26,6,2.6));else{let a=ke(4.2,6,e.t);if(i=e.x,s=t+ye(3.2,14,a),r=_.z-ye(13,40,a),e.t>6){e.m.visible=!1,Fe.hawk=null;return}}e.m.position.set(i,s,r)}function Cf(n){let e=Fe.boulder;if(e&&!(M.cut&&M.cut.k==="cave")&&(Fe.gap=Math.max(7,Fe.gap-n*(_.fall>0?2.6:.8)),e.position.set(ye(e.position.x,_.x*.5,n*2),2.2+rn(_.z+Fe.gap),_.z+Fe.gap),e.rotation.x-=Math.max(4,_.speed)*n/2.3,Z()<n*9&&an(new R(e.position.x+(Z()-.5)*3,e.position.y-1.9,e.position.z+1),2,1.6,new j(1,.72,.55)),Q.loop("rumble",.18+.35*ke(20,7,Fe.gap)),Fe.gap<9.5&&Z()<n*4&&Xn(.15)),M.look>0&&(M.look-=n),M.fade>0&&(M.fade=Math.max(0,M.fade-n*2.2)),pa()&&_.fall<=0&&!_.air&&Z()<n*40&&an(new R(_.x+(Z()-.5)*.5,_.y+.1,_.z+.4),1,.8),Nt.leaps.length){let t=1e9;Nt.leaps.forEach(i=>{t=Math.min(t,Math.abs(_.z-(i.edge+i.front)/2))}),Q.loop("roar",.22*ke(60,10,t))}M.night=ye(M.night||0,M.nightWant||0,1-Math.exp(-n*1.6)),Fe.fin&&ey(n),(Fe.herd.length||Fe.hawk)&&Jv(n)}function Pf(n){return M.cut&&M.cut.k==="cave"?($v(n),!0):Fe.fin&&Fe.fin.ph!=="done"?(jv(n),!0):!1}function Lf(){let n=M.carry==="lantern"||(M.night||0)>.05;Fe.lamp.visible=n&&!M.ride,n&&Fe.lamp.position.set(_.x+.42,_.y+.95+Math.sin(M.t*9)*.03,_.z-.15)}function Kv(n,e){let t=Tn("dash-great-gate-"+n),i=new Ft;i.position.set(0,rn(e),e),bn(i);let s={1:[894,516,259,436,.95],2:[870,394,324,582,1],3:[864,466,316,334,.55]}[n]||[894,516,259,436,.95],r=3.5,a=r*2048/s[2],o=a/2,l=a/2048,c=(g,m)=>{let p=s[2]/2,v=p*s[4];g.beginPath(),g.moveTo(s[0]-m,s[1]+s[3]+2),g.lineTo(s[0]-m,s[1]+v),g.ellipse(s[0]+p,s[1]+v,p+m,v+m,0,Math.PI,0),g.lineTo(s[0]+s[2]+m,s[1]+s[3]+2),g.closePath()},h=(s[1]+s[3])*l;if(t){let g=document.createElement("canvas");g.width=2048,g.height=1024;let m=g.getContext("2d");m.drawImage(t,0,0),m.globalCompositeOperation="destination-out",c(m,-2),m.fill();let p=rt(g),v=new ue(new Mt(a,o),new xt({map:p,transparent:!0,alphaTest:.4,roughness:.9}));v.position.set(0,o/2-(o-h),.4),v.castShadow=!0,i.add(v),[0,1].forEach(y=>{let A=document.createElement("canvas");A.width=Math.ceil(s[2]/2),A.height=s[3];let I=A.getContext("2d");I.save(),I.translate(-s[0]-y*s[2]/2,-s[1]),c(I,0),I.clip(),I.drawImage(t,0,0),I.restore();let P=rt(A),L=r/2,F=s[3]*l,b=new ue(new Mt(L,F).translate(y?-L/2:L/2,F/2,0),new xt({map:P,transparent:!0,alphaTest:.4,side:At,roughness:.8})),w=new Ft;w.position.set(y?r/2:-r/2,0,.42),w.add(b),i.add(w),i["leaf"+y]=w})}else{let g=new ue(new Et(16,7,1.2),$.wallMat);g.position.y=3.5,i.add(g)}let u=_e.bridge?7:60,d=Math.min(o*.55,7);[-1,1].forEach(g=>{let m=a*.42,p=new ue(new Et(u-m,d,1.4),$.wallMat);p.position.set(g*(m+(u-m)/2),d/2-(_e.bridge?1:0),-.4),p.castShadow=!0,i.add(p)});let f=new ue(new Mt(r+.4,s[3]*l+.5),new ft({color:new j(2.2,1.7,1),fog:!1}));f.position.set(0,s[3]*l/2,-.6),i.add(f);let x=da(new j(2.2,1.6,.8),1);return x.position.set(0,2.5,-1.5),i.add(x),i.sunb=x,i}function If(n,e,t){let i=_.z-44,s={kind:n,o:e,done:t,z:i,t:0,ph:"run",stopZ:i+6,parts:[]};if(Fe.fin=s,M.fin=s,_.lane=1,M.orbs.forEach(r=>{r.got=!0,r.s.visible=!1}),M.rocks.forEach(r=>{r.hit=!0,r.grp.visible=!1}),M.chests.forEach(r=>{r.done=!0,r.g.visible=!1}),n==="gate"){if(s.g=Kv(e.great||1,i),s.stopZ=i+7.5,e.friend){let r=fh(e.friend,e.D);r&&(r.visible=!1,bn(r),s.friend=r)}}else if(n==="lantern"){let r=new ue(xr(.85,2),fa());r.scale.set(1.2,.8,1),r.position.set(-2,at(-2,i,0)+.35,i),r.castShadow=!0,bn(r);let a=new Ft,o=new ue(new Et(.34,.46,.34),new ft({color:new j(2.6,1.7,.7)})),l=new ue(new Wr(.28,.22,6),$.goldMat);l.position.y=.34;let c=new ue(new To(.12,.025,6,12),$.goldMat);c.position.y=.5,a.add(o,l,c),a.glow=da(new j(2.6,1.7,.6),3),a.add(a.glow),a.position.set(-2,r.position.y+.95,i),bn(a),s.lan=a,s.stopZ=i+1.2}else if(n==="water"){let r=new ue(new rr(4.2,28).rotateX(-Math.PI/2),$.waterMat);r.position.set(-7.2,at(-7,i,0)+.08,i-1),bn(r);let a=new ue(xr(1.6,2),fa());a.position.set(-9.2,at(-9,i,0)+1.2,i-3.2),a.scale.set(1,1.6,1),a.castShadow=!0,bn(a);let o=new ue(new Mt(.9,2.6),$.fallMat);o.position.set(-8,at(-8,i,0)+1.4,i-2.4),o.rotation.y=.6,bn(o);let l=[[0,0],[.32,0],[.48,.25],[.52,.6],[.4,.95],[.22,1.08],[.24,1.25],[.3,1.3]].map(u=>new ae(u[0],u[1])),c=new Vr(l,16),h=new xt({color:14721136,roughness:.8,emissive:3807752,side:At});s.jars=[0,1,2].map(u=>{let d=new ue(c,h),f=-1.7-u*.95;d.position.set(f,at(f,i,0),i-.4-u*.5),d.castShadow=!0,bn(d);let x=new ue(new rr(.2,14).rotateX(-Math.PI/2),new ft({color:new j(.7,1.4,1.9)}));return x.add(da(new j(.4,.9,1.4),.9)),x.position.set(0,.1,0),x.visible=!1,d.add(x),{j:d,wv:x,lvl:0}}),s.spring=new R(-8,at(-8,i,0)+2.4,i-2.4),s.stopZ=i+1.4}else if(n==="camp"){il(i-6,e.D),M.friends.forEach(l=>{l.m.visible=!1});let r=[],a=da(new j(1.6,1.2,.7),9);a.position.set(0,at(0,i,0)+2,i-2.5),bn(a);let o=Tn("dash-zeidy");if(o){let l=rt(o);l.repeat.set(.25,1),l.offset.x=.75;let c=new ue($.planeGeo,new ft({map:l,transparent:!0,alphaTest:.35,side:At}));c.scale.set(2.3,2.3,1),c.position.set(0,at(0,i-2,0)-.05,i-2),bn(c),r.push({m:c,ph:0,h:2.3})}(e.crowd||[]).forEach((l,c)=>{let h=fh(l,e.D);if(!h)return;bn(h);let u=(c%2?1:-1)*(1.7+Math.floor(c/2)*1.5);h.position.set(u,at(u,i-1.4,0),i-1.4-Math.floor(c/2)*.6),r.push({m:h,ph:c*1.3+.7,h:h.scale.y})}),s.crowd=r,s.stopZ=i+2.4}}function jv(n){let e=Fe.fin;if(_.x=ye(_.x,0,1-Math.exp(-n*6)),_.lean=0,e.ph==="run"){let t=_.z-e.stopZ;_.speed=ye(_.speed,Math.max(2.5,Math.min(M.base,t*1.4)),1-Math.exp(-n*3)),_.z-=_.speed*n,_.dist+=_.speed*n,_.z<=e.stopZ&&(_.z=e.stopZ,_.speed=0,e.ph="act",e.t=0,Qv(e))}else _.speed=0;_.y=at(_.x,_.z,M.t)}function Qv(n){n.kind==="gate"&&(Q.gateOpen(),M.gold=.6),n.kind==="camp"&&(Q.cheer(),Q.fanfare(),n.o.say("allHome")),n.kind==="lantern"&&Q.chime()}function ey(n){let e=Fe.fin;e.t+=n;let t=e.t;if(e.g&&e.g.sunb){let i=e.ph==="act"||e.ph==="done"?ke(0,1.2,t):0;e.g.sunb.scale.setScalar(2+i*22),e.g.sunb.material.rotation+=n*.3}if(e.ph!=="run")if(e.kind==="gate"){let i=ke(0,1.3,t)*1.9;if(e.g.leaf0&&(e.g.leaf0.rotation.y=-i,e.g.leaf1.rotation.y=i),t<1.4&&(Di.position.set(0,at(0,e.z,0)+2.2,e.z+2),Di.intensity=25*ke(0,1,t)),e.friend){let s=e.friend,r=ke(.9,2.5,t);s.visible=t>.8;let a=ye(e.z-.8,_.z-1.7,r),o=ye(0,1.25,r);s.position.set(o,at(o,a,M.t)+(r<1&&!M.reduce?Math.abs(Math.sin(t*11))*.25:0),a),t>2.6&&(s.position.y=at(o,a,M.t)+(M.reduce?0:Math.abs(Math.sin(t*7))*.18)),ca(s)}t>.9&&!e.said&&(e.said=1,e.o.say("gateOpen")),t>2.6&&!e.met&&(e.met=1,M.finPose="cheer",es(new R(_.x+.6,_.y+1.4,_.z-.8),1.5),Q.cheer(),Q.fanfare(),M.gold=.4,e.o.say("friend")),t>5.4&&e.ph==="act"&&(e.ph="done",M.finPose="",e.friend&&(e.friend.visible=!1),e.o.join(),M.friendsClose=1,rl(e))}else if(e.kind==="lantern"){let i=e.lan,s=ke(.7,1.9,t);if(i.glow.scale.setScalar(3+Math.sin(t*8)*.3+ke(0,.7,t)*2),t<1.95){let r=new R(-2,at(-2,e.z,0)+1.3,e.z),a=new R(_.x+.42,_.y+.95,_.z-.15);i.position.lerpVectors(r,a,s),i.position.y+=Math.sin(s*Math.PI)*1.4,s>0&&Z()<n*30&&fi($.spark,i.position,{add:1,life:.6,s0:.3,s1:.05,color:new j(2.4,1.8,.9)})}else e.got||(e.got=1,i.visible=!1,M.carry="lantern",es(new R(_.x+.4,_.y+1.1,_.z-.2),1.3),Q.lantern(),M.finPose="cheer",M.gold=.4,e.o.say("lanternGot"));t>4.4&&e.ph==="act"&&(e.ph="done",M.finPose="",rl(e))}else e.kind==="water"?(e.jars.forEach((i,s)=>{let r=.4+s*1.1;if(t>r&&t<r+.95){if(Z()<n*45){let a=i.j.position.clone().add(new R(0,1.3,0)),o=a.clone().sub(e.spring).multiplyScalar(1/.55);o.y+=.55*9/2,fi($.glow,e.spring.clone().add(new R(0,0,(Z()-.5)*.2)),{add:1,life:.55,s0:.35,s1:.25,v:o,g:-9,color:new j(.5,1,1.6),drag:1})}i.wv.visible=!0,i.lvl=ke(r+.15,r+.95,t),i.wv.position.y=.2+i.lvl*1.05,i.wv.scale.setScalar(1+Math.sin(i.lvl*Math.PI)*1.3),i.snd||(i.snd=1,Q.fill(s))}t>r+.95&&!i.full&&(i.full=1,es(i.j.position.clone().add(new R(0,1.4,0)),.6),Q.chime())}),t>3.9&&!e.got&&(e.got=1,M.finPose="cheer",M.gold=.4,Q.fanfare(),e.o.say("jarsFull")),t>6&&e.ph==="act"&&(e.ph="done",M.finPose="",rl(e))):e.kind==="camp"&&(e.crowd.forEach(i=>{i.m.position.y=at(i.m.position.x,i.m.position.z,M.t)+(M.reduce?0:Math.abs(Math.sin(t*6+i.ph))*.3),ca(i.m)}),!M.reduce&&Z()<n*3&&es(new R((Z()-.5)*6,_.y+2.5+Z()*2,e.z-1-Z()*3),.5),t>1.6&&!e.c2&&(e.c2=1,Q.cheer()),t>5&&e.ph==="act"&&(e.ph="done",rl(e)))}function rl(n){let e=n.done;n.done=null,M.fin=null,n.kind!=="camp"&&(Fe.fin=null),e&&e()}function Df(n,e,t){let i=Fe.fin;return!i||i.ph==="run"?!1:i.kind==="gate"&&i.t<2.4?(n.set(1.6,t+2.4,_.z+6.2),e.set(0,t+2.6,i.z),!0):i.kind==="camp"?(n.set(_.x+1.6,t+2.5,_.z+5.2),e.set(0,t+1.5,_.z-4),!0):i.kind==="gate"?(n.set(_.x+.7,t+1.9,_.z-7.2),e.set(_.x+.6,t+1.3,_.z-.8),!0):i.kind==="water"?(n.set(_.x+3,t+3.6,_.z-4.4),e.set(_.x-1.8,t+.7,_.z-.8),!0):(n.set(_.x+3.6,t+2.3,_.z-4.8),e.set(_.x-1.2,t+1.2,_.z-.4),!0)}var Nn=2.15,On=3.2,si=4.7,ut=1.5,xh=1.75,Nf="'MD3Heb','Frank Ruhl Libre','Noto Serif Hebrew',serif",ty="'Trebuchet MS','Segoe UI',system-ui,Arial,sans-serif",_={x:0,z:0,y:0,vy:0,lane:1,speed:0,lean:0,fall:0,fallWall:null,knock:0,land:0,takeoff:0,air:!1,lock:-1,stumble:0,dist:0,step:0},M={on:!1,walls:[],orbs:[],rocks:[],chests:[],storm:0,gold:0,shake:0,swoop:0,slowT:0,timeScale:1,ride:!1,streak:0,base:13.5,boost:0,paused:!1,wait:!1,go:!1,focus:!1,reduce:!1,camp:null,ended:!1,endT:0,t:0,camRoll:0,dip:0,mode:"title",friends:[],hooks:{},dark:0,gustT:0},Fn={left:0,right:0,jump:0};function Zn(n){n<0?Fn.left=1:n>0?Fn.right=1:Fn.jump=1}var En=null,ll=null,An=null,Yn=null,mi=null,De={};function _r(n,e){let t=Tn(n);if(!t)return null;let i=rt(t);return i.repeat.set(1/e,1),{t:i,n:e,fw:t.width/e,fh:t.height}}function cl(n,e){let t=e.sheets[n]||e.sheets.ari;De={run:_r("dash-run-"+n,10),moves:_r("dash-moves-"+n,6),ride:_r("dash-ride-"+n,2),camel:_r("dash-camel-run",6),runH:t.run,movesH:t.moves,rideH:(e.ride||{})[n],camelH:(e.ride||{}).camel},En||(En=Es($.glow,1,1,{color:16777215,fog:!1}),En.material.alphaTest=.4,ll=new ue(new Mt(1,1).rotateX(-Math.PI/2),new ft({map:$.blob,transparent:!0,depthWrite:!1,color:2757637,opacity:.8})),Re.add(ll),Yn=Es($.glow,1,1,{color:16774890}),mi=Es($.glow,1,1,{color:16777215,fog:!1}),Yn.visible=mi.visible=!1),De.camel&&(Yn.material.map=De.camel.t,Yn.customDepthMaterial.map=De.camel.t,Yn.material.needsUpdate=Yn.customDepthMaterial.needsUpdate=!0),De.ride&&(mi.material.map=De.ride.t,mi.customDepthMaterial.map=De.ride.t,mi.material.needsUpdate=mi.customDepthMaterial.needsUpdate=!0),En.visible=!!De.run,De.run?An&&(An.visible=!1):(An||(An=ny()),An.visible=!0)}function ny(){let n=new Ft,e=new xt({color:15778970,roughness:.7}),t=new xt({color:16777215,roughness:.8}),i=new xt({color:2829114,roughness:.8}),s=new ue(new sr(.28,.5,4,8),t);s.position.y=1.05;let r=new ue(new Xr(.24,14,10),e);r.position.y=1.6;let a=new ue(new Xr(.17,12,6,0,Math.PI*2,0,1),i);a.position.y=1.7;let o=[-1,1].map(c=>{let h=new ue(new sr(.1,.55,3,6).translate(0,-.32,0),i);return h.position.set(c*.13,.75,0),n.add(h),h}),l=[-1,1].map(c=>{let h=new ue(new sr(.07,.45,3,6).translate(0,-.25,0),t);return h.position.set(c*.36,1.3,0),n.add(h),h});return n.add(s,r,a),n.traverse(c=>{c.isMesh&&(c.castShadow=!0)}),n.legs=o,n.arms=l,Re.add(n),n}function xa(n){M.friends.forEach(e=>Re.remove(e.m)),M.friends=[],n.forEach((e,t)=>{let i=_r("dash-run-"+e,10);if(!i)return;let s=Es(i.t,1,1,{color:16777215});M.friends.push({id:e,m:s,s:i,side:t%2?1:-1,row:Math.floor(t/2),ph:.31*(t+1)})})}function fh(n,e){let t=_r("dash-moves-"+n,6),i=e.sheets[n]&&e.sheets[n].moves;if(!t||!i)return null;t.t.offset.x=5/6;let s=xh*i[1]/i[2];return Es(t.t,s,i[0]/i[1],{color:16777215})}function iy(n,e,t,i,s){let r=n.attributes.position,a=n.attributes.normal,o=n.attributes.uv;for(let l=0;l<r.count;l++){let c=r.getX(l)+e,h=r.getY(l)+t,u=r.getZ(l)+i,d=Math.abs(a.getX(l)),f=Math.abs(a.getY(l));o.setXY(l,(d>.5?u:c)/s,(f>.5?u:h)/s)}}function ts(n,e,t,i,s,r,a){let o=new Et(e,t,i);iy(o,s,r,a,4.2),o.translate(s,r,a),n.push(o)}function Of(n,e,t,i,s=110,r=120){let a=Tn("dash-plaques"),o=[[14,74,654,365],[696,75,657,362],[1380,76,654,361]][i];if(!a){let d=n.createLinearGradient(0,0,0,t);d.addColorStop(0,i===1?"#ffe08a":"#e8c79a"),d.addColorStop(1,i===1?"#d99a22":"#b98a58"),n.fillStyle=d,n.beginPath(),n.roundRect(6,6,e-12,t-12,40),n.fill(),n.lineWidth=10,n.strokeStyle=i===1?"#8a5a10":"#7a5230",n.stroke();return}let l=[o[0],o[0]+s,o[0]+o[2]-s,o[0]+o[2]],c=[o[1],o[1]+s,o[1]+o[3]-s,o[1]+o[3]],h=[0,r,e-r,e],u=[0,r,t-r,t];for(let d=0;d<3;d++)for(let f=0;f<3;f++)n.drawImage(a,l[d],c[f],l[d+1]-l[d],c[f+1]-c[f],h[d],u[f],h[d+1]-h[d],u[f+1]-u[f])}function ga(n,e,t,i,s,r,a,o){if(n.textAlign="center",n.textBaseline="middle",a){n.direction="rtl";let h=r*.9;n.font=`700 ${h}px ${Nf}`;let u=n.measureText(e).width;u>s&&(h*=s/u,n.font=`700 ${h}px ${Nf}`),n.fillStyle="rgba(255,240,205,.9)",n.fillText(e,t+h*.02,i+h*.03+h*.05),n.fillStyle=o||"#3d2208",n.fillText(e,t,i+h*.05),n.direction="ltr";return}let l=Math.min(r*.62,150),c;for(;;){n.font=`900 ${l}px ${ty}`,c=[];let h="";String(e).split(/\s+/).forEach(d=>{let f=h?h+" "+d:d;n.measureText(f).width>s&&h?(c.push(h),h=d):h=f}),h&&c.push(h);let u=Math.max(...c.map(d=>n.measureText(d).width));if(c.length*l*1.1<=r&&u<=s&&c.length<=3||l<18)break;l*=.9}c.forEach((h,u)=>{let d=i+(u-(c.length-1)/2)*l*1.1;n.fillStyle="rgba(255,245,210,.85)",n.fillText(h,t+3,d+4),n.fillStyle=o||"#3a1f06",n.fillText(h,t,d)})}function al(n,e,t){let r=sn(384,576),a=r.getContext("2d");Of(a,384,576,e?1:t?2:0,110,96);let o=a.createRadialGradient(384/2,576*.48,20,384/2,576*.48,220);return o.addColorStop(0,"rgba(255,240,205,.5)"),o.addColorStop(1,"rgba(255,240,205,0)"),a.fillStyle=o,a.fillRect(0,0,384,576),n.he?ga(a,n.he,384/2,576*.47,384*.76,576*.46,!0,e?"#5b2c00":"#3d2208"):ga(a,n.label||"",384/2,576*.5,384*.76,576*.62,!1,e?"#5b2c00":"#3a1f06"),r}function _h(n,e){let s=sn(1024,400),r=s.getContext("2d");return Of(r,1024,400,1,110,120),n.he?ga(r,n.he,1024/2,400/2,1024*.8,400*.62,!0,"#3a1f06"):ga(r,n.text||"",1024/2,400/2+4,1024*.82,400*.6,!1,"#3a1f06"),s}var ma=null;function sy(n){if(!ma){let i=Tn("dash-door-rooms");ma=i?rt(i):!1}if(!ma)return null;let e=ma.clone();e.needsUpdate=!0;let t=(n?0:2)+(Z()<.5?1:0);return e.repeat.set(.25,575/768),e.offset.set(t*.25,97/768),e}var ry={1:{span:.52,base:.87,plate:.35,pw:.3},2:{span:.66,base:.9,plate:.16,pw:.45},3:{span:.47,base:.8,plate:.35,pw:.4}};function Ff(n){let e=n.choices.length,t=e===2?[0,2]:[0,1,2],i=_e.bridge?6.4:60,s=_e.bridge?-36:-7,r=n.style||"door",a=new Ft;if(a.position.z=n.z,a.position.y=rn(n.z),Re.add(a),r!=="door")return oy(n,a,t,r);let o=[],l=t.map(x=>[$t[x]-Nn/2,$t[x]+Nn/2]),c=[-i];l.forEach(x=>c.push(x[0],x[1])),c.push(i);for(let x=0;x<c.length;x+=2){let g=c[x],m=c[x+1];ts(o,m-g,si-s,ut,(g+m)/2,(si+s)/2,0)}t.forEach(x=>{let g=$t[x];ts(o,Nn,si-On,ut,g,(si+On)/2,0),ts(o,Nn+.9,.32,ut+.4,g,On+.16,0),[-1,1].forEach(m=>ts(o,.42,On+.1,ut+.3,g+m*(Nn/2+.2),(On+.1)/2,0))});for(let x=-i+1.2;x<=i-1.2;x+=1.7)ts(o,.95,.75,ut+.08,x,si+.37,0);ts(o,i*2+.4,.22,ut+.25,0,si-.1,0),(n.boss||_e.bridge)&&[-1,1].forEach(x=>{let g=_e.bridge?x*5.6:x*6.6;ts(o,2.2,si+3.2-s,ut+1,g,(si+3.2+s)/2,0);for(let m=-1;m<=1;m++)ts(o,.6,.7,ut+1.1,g+m*.8,si+3.55,0)});let h=n.gold?$.gildMat:$.wallMat,u=new ue(sl(o),h);u.castShadow=u.receiveShadow=!0,a.add(u),o.forEach(x=>x.dispose());let d={spec:n,z:n.z,grp:a,doors:[],lanes:t,cleared:!1,passX:null,tried:0,shown:!1,disp:[u.geometry]},f=n.great&&Tn("dash-great-gate-"+n.great);if(f){let x=ry[n.great],g=(2*Mn+Nn*1.1)/x.span,m=g/2,p=rt(f),v=new ue(new Mt(g,m),new xt({map:p,transparent:!0,alphaTest:.4,roughness:.9}));v.position.set(0,(x.base+.06)*m-m/2,ut/2+.16),v.castShadow=!0,a.add(v),d.disp.push(v.geometry,p);let y=rt(_h(n.prompt)),A=new ue(new Mt(g*x.pw,g*x.pw*.39),new ft({map:y,transparent:!0,alphaTest:.2}));A.position.set(0,v.position.y+m/2-x.plate*m,ut/2+.2),a.add(A),d.sign=A,d.disp.push(y,A.geometry),u.visible=!0}else{let x=rt(_h(n.prompt)),g=new ue(new Mt(5.4,2.1),new ft({map:x,transparent:!0,alphaTest:.2,color:15128252}));g.position.set(0,si+1.9,ut/2+.1),a.add(g);let m=new ue(new Et(5.8,2.6,.3),h);m.position.set(0,si+1.75,ut/2-.1),m.castShadow=!0,a.add(m),d.sign=g,d.disp.push(x,g.geometry,m.geometry)}if(n.boss){let x=new zt(new Ut({map:$.glow,color:new j(2.2,1.6,.8),blending:Bt,depthWrite:!1,transparent:!0,fog:!1}));x.scale.set(26,26,1),x.position.set(0,6,-3),a.add(x),d.sunb=x}return n.choices.forEach((x,g)=>{let m=t[g],p=new Ft;p.position.x=$t[m],a.add(p);let v=new Ft;v.position.set(-Nn/2,0,ut/2-.12),p.add(v);let y=rt(al(x,n.gold,n.glow&&x.right)),A=new xt({map:y,roughness:.75,emissive:new j(n.glow&&x.right?6701072:0)}),I=new ue(new Et(Nn,On,.16),[$.darkWood,$.darkWood,$.darkWood,$.darkWood,A,$.darkWood]);I.position.set(Nn/2,On/2,0),I.castShadow=!0,v.add(I);let P=sy(x.right),L=new ue(new Mt(Nn,On),x.right?new ft(P?{map:P,fog:!1,transparent:!0,color:new j(1.5,1.3,1.05)}:{color:new j(1.35,.98,.52),fog:!1,transparent:!0,blending:Bt,depthWrite:!1}):new ft(P?{map:P,fog:!1,color:new j(.55,.5,.45)}:{color:new j(.02,.015,.01),fog:!1}));L.position.set(0,On/2,-ut/2+.2),p.add(L);let F={c:x,slot:p,hinge:v,door:I,faceMat:A,lane:m,home:m,right:!!x.right,open:0,target:0,shut:!1,inside:L,disp:[y,I.geometry,L.geometry,P]};if(x.right){let b=new ue(new Mt(Nn*1.25,7).rotateX(-Math.PI/2).translate(0,.04,3.5),new ft({map:$.shaft,color:new j(1.3,.95,.5),transparent:!0,opacity:0,blending:Bt,depthWrite:!1}));b.position.set(0,0,ut/2),p.add(b);let w=new ue(new Mt(Nn*1.1,On*1.4).translate(0,On*.7,0),new ft({map:$.shaft,color:new j(1,.75,.4),transparent:!0,opacity:n.glow?.35:0,blending:Bt,depthWrite:!1,side:At}));w.position.set(0,0,ut/2+.6),p.add(w),F.shaft=b,F.beam=w,F.disp.push(b.geometry,w.geometry)}if(n.night){A.emissiveMap=y,A.emissive.setRGB(.62,.52,.38);let b=new zt(new Ut({map:$.glow,color:new j(1.1,.75,.35),blending:Bt,depthWrite:!1,transparent:!0,fog:!1}));b.scale.set(2.2,2.2,1),b.position.set(0,On+.75,ut/2+.5),p.add(b),F.nglow=b}d.doors.push(F)}),M.walls.push(d),d}var ay=()=>new Set(Object.values($).filter(n=>n&&n.isMaterial));function vh(n){Re.remove(n.grp),n.grp.traverse(e=>{e.material&&(Array.isArray(e.material)?e.material:[e.material]).forEach(t=>{ay().has(t)||t.dispose()})}),n.disp.concat(...n.doors.map(e=>e.disp)).forEach(e=>{e&&e.dispose&&e.dispose()})}function oy(n,e,t,i){let s={spec:n,z:n.z,grp:e,doors:[],lanes:t,cleared:!1,passX:null,tried:0,shown:!1,disp:[],style:i},r=rt(_h(n.prompt)),a=new ue(new Mt(4.6,1.8),new ft({map:r,transparent:!0,alphaTest:.2,color:15128252})),o=i==="ledges"?6.6:6,l=i==="ledges"?-3.2:0;return a.position.set(0,o,l),e.add(a),s.sign=a,s.disp.push(r,a.geometry),[-1,1].forEach(c=>{let h=new ue(new wn(.1,.13,o+.9,6).translate(0,(o+.9)/2-(i==="ledges"?10:.3),0),$.darkWood);h.position.set(c*2.45,0,l-.1),h.castShadow=!0,e.add(h),s.disp.push(h.geometry)}),n.choices.forEach((c,h)=>{let u=t[h],d=new Ft;d.position.x=$t[u],e.add(d);let f=new Ft;d.add(f);let x={c,slot:d,hinge:f,door:null,faceMat:null,lane:u,home:u,right:!!c.right,open:0,target:0,shut:!1,inside:null,disp:[],flag:i==="flags"};i==="flags"?_f(s,x,c):yf(s,x,c,h),s.doors.push(x)}),i==="flags"?vf(s):Mf(s),M.walls.push(s),s}function ly(n,e){return n.doors.find(t=>t.lane===e)||null}function cy(n){let e=n.doors.find(r=>r.right),t=n.doors.filter(r=>r!==e),i=t[Math.floor(Z()*t.length)];if(!e||!i)return;let s=e.lane;e.lane=i.lane,i.lane=s,n.shuffled=1,Q.whoosh()}function yh(n,e,t){let i=new zt(new Ut({map:$.ball,color:new j(1.25,1.15,1),transparent:!0,depthWrite:!1,fog:!1}));i.scale.set(.8,.8,1),i.position.set(n,e,t),i.renderOrder=2,Re.add(i);let s=new zt(new Ut({map:$.glow,color:new j(1.1,.8,.35),blending:Bt,depthWrite:!1,transparent:!0,fog:!1}));s.scale.set(1.9,1.9,1),s.renderOrder=1,i.add(s),M.orbs.push({s:i,x:n,y:e,z:t,got:!1,ph:Z()*6})}function Uf(n,e,t=7,i=3){for(let s=0;s<t;s++)yh(n,1.25,e-s*i)}function Bf(n,e=9){let t=Z()*6.28,i=Z()<.5?-1:1;for(let s=0;s<e;s++)yh(i*Math.sin(t+s*.55)*Mn*1.05,1.25,n-s*2.4)}function hy(){let n=new ji(.8,1),e=n.attributes.position;for(let t=0;t<e.count;t++){let i=.8+Z()*.35;e.setXYZ(t,e.getX(t)*i*1.2,Math.max(-.3,e.getY(t)*i*.8),e.getZ(t)*i)}return n.computeVertexNormals(),n.translate(0,.35,0),n}function Mh(n,e){let t=_e.name,i=new Ft,s=0;if(t==="bridge"){let a=new ue(new Et(1.4,.9,1),$.woodMat);a.position.y=.45,a.rotation.y=.3,a.castShadow=!0,i.add(a);let o=new ue(new Et(1.6,.12,.3),$.darkWood);o.position.set(0,.95,0),o.rotation.z=.25,i.add(o)}else if(t==="dunes"){let a=new ue(new ji(.75,1),new xt({color:10121280,wireframe:!0}));a.position.y=.75,i.add(a);let o=new ue(new ji(.55,0),new xt({color:8017200,wireframe:!0}));a.add(o),s=1}else{let a=t==="canyon"?12605498:t==="springs"?9083498:t==="camp"?10517098:14196848,o=new ue(hy(),new xt({color:a,roughness:.95,flatShading:!0}));o.castShadow=!0,i.add(o)}let r=$t[e];i.position.set(r,at(r,n,M.t),n),Re.add(i),M.rocks.push({grp:i,lane:e,x:r,z:n,hit:!1,roll:s,vx:s?(e===2?-1:e===0?1:Z()<.5?-1:1)*1.6:0});for(let a=-2;a<=2;a++)yh(r,1.3+(1-a*a/5)*1.7,n+a*2.2)}var uy=(()=>{let n=[],e=new Et(1.3,.75,.9);e.translate(0,.38,0),n.push(e);let t=new wn(.45,.45,1.3,12,1,!1,0,Math.PI).rotateZ(Math.PI/2).rotateX(-Math.PI/2);return t.translate(0,.75,0),n.push(t),sl(n.map(i=>i.toNonIndexed()))})(),dy=(()=>{let n=[-.45,.45].map(i=>{let s=new Et(.14,.82,.96);return s.translate(i,.42,0),s.toNonIndexed()}),e=new Et(1.36,.1,.96);e.translate(0,.76,0),n.push(e.toNonIndexed());let t=new Et(.22,.26,.06);return t.translate(0,.62,.46),n.push(t.toNonIndexed()),sl(n)})();function zf(n,e){e.forEach((t,i)=>{let s=new Ft,r=new ue(uy,$.woodMat),a=new ue(dy,$.goldMat);r.castShadow=!0,s.add(r,a);let o=sn(256,160),l=o.getContext("2d");l.fillStyle="rgba(255,248,225,.92)",l.beginPath(),l.roundRect(8,8,240,144,36),l.fill(),ga(l,t.he,128,84,210,120,!0,"#3d2208");let c=rt(o),h=new zt(new Ut({map:c,transparent:!0,fog:!1}));h.scale.set(1.6,1,1),h.position.y=2.1,s.add(h);let u=new zt(new Ut({map:$.glow,color:new j(1.6,1.2,.5),blending:Bt,depthWrite:!1,transparent:!0}));u.scale.set(3,3,1),u.position.y=.6,s.add(u);let d=$t[i];s.position.set(d,at(d,n,M.t),n),Re.add(s),M.chests.push({g:s,lane:i,z:n,c:t,lt:c,done:!1})})}function vr(n){n.forEach(e=>{let t=e.s||e.grp||e.g;t&&Re.remove(t),e.lt&&e.lt.dispose()}),n.length=0}function Hf(n){M.walls.forEach(vh),M.walls=[],vr(M.orbs),vr(M.rocks),vr(M.chests),tf(),Object.assign(_,{x:0,z:0,y:0,vy:0,lane:1,speed:0,lean:0,fall:0,fallWall:null,knock:0,land:0,takeoff:0,air:!1,lock:-1,stumble:0,dist:0}),Object.assign(M,{on:!0,storm:0,gold:0,shake:0,swoop:0,slowT:0,timeScale:1,ride:!1,streak:0,boost:0,paused:!1,wait:!1,go:!1,camp:null,ended:!1,endT:0,t:0,dip:0,mode:"run",dark:0},n||{}),Ui.set(0,3.5,7.6),ma=null,ph()}function kf(){ph(),M.walls.forEach(vh),M.walls=[],vr(M.orbs),vr(M.rocks),vr(M.chests),M.on=!1,M.mode="title",_.x=0,_.z=0,_.lane=1,_.speed=0,_.y=0,M.ride=!1,M.storm=0,M.ended=!1,Ui.set(1.6,2.6,6.5)}function bh(n,e,t,i){M.camp={z:n},il(n,e,t||[],i||null)}var fy=[[-3.5,4.8,4,5.5,0,-11],[0,12,12,-1,-3.5,1]],mh=n=>n<-Mn/2?0:n>Mn/2?2:1;function Ni(){return M.walls.find(n=>!n.cleared&&n.z<_.z+1)}function Gf(n){M.t+=n;let e=M.hooks;if(M.on&&!M.paused&&Pf(n))Fn.left=Fn.right=Fn.jump=0;else if(M.on&&!M.paused){_.fall<=0&&_.lock<0&&(Fn.left&&_.lane>0&&(_.lane--,Q.whoosh()),Fn.right&&_.lane<2&&(_.lane++,Q.whoosh())),Fn.jump&&M.wait?(M.wait=!1,M.go=!0,e.go&&e.go()):Fn.jump&&!_.air&&_.fall<=0&&!M.ride&&!(Ni()&&Ni().style==="ledges"&&_.z<Ni().leap.edge+6)&&(_.vy=9.2,_.air=!0,_.takeoff=.1,Q.jump(),an(new R(_.x,.1,_.z),5,.6));let t=Ni(),i=t?t.z+ut/2:-1e9,s=t?_.z-i:1e9;M.focus&&t&&!t.cleared&&s<12&&s>4&&!M.go&&!t.goDone?M.wait||(M.wait=!0,e.wait&&e.wait()):M.wait&&(!t||s<=4)&&(M.wait=!1),t&&M.go&&s<=4&&(t.goDone=1,M.go=!1);let r=_.fall>0&&!_.fallKind||M.ended||M.wait?0:(M.focus?6.2:M.base+Math.min(3.5,M.streak*.45))*(M.ride?1.25:1)*(1+M.boost);_.speed=ye(_.speed,r,1-Math.exp(-n*(_.speed<r?1.2:6))),_.knock>0&&(_.z+=_.knock*n,_.knock=Math.max(0,_.knock-n*14)),_.fallKind&&(_.speed=0),_.z-=_.speed*n,_.dist+=_.speed*n;let a=$t[_.lane],o=a-_.x;_.x+=o*(1-Math.exp(-n*11)),_.lean=bs(o/Mn,-1,1);let l=at(_.x,_.z,M.t);if(_.fallKind==="sand")_.z-=_.sv*n,_.sv=Math.max(0,_.sv-n*10),_.sink=Math.min(.6,(_.sink||0)+n*.9),_.y=l-_.sink,Z()<n*25&&an(new R(_.x,_.y+.3,_.z),2,.9);else if(_.fallKind==="splash"){let c=bf(_.z);if(_.z-=_.sv*n,_.sv=Math.max(0,_.sv-n*3),_.wet)_.y=c-.55+Math.sin(M.t*5)*.09,_.z+=n*.8;else if(_.vy-=18*n,_.y+=_.vy*n,_.y<=c){_.y=c,_.wet=!0,_.sv=0,Q.splash();let h=new R(_.x,c+.2,_.z);an(h,22,1.6,new j(.85,.97,1.1)),fi($.ring,h,{add:1,life:.9,s0:.5,s1:5,color:new j(.8,1,1.2)})}}else _.air?(_.y+=_.vy*n,_.vy-=(_.g||24)*n,_.y<=l&&(_.y=l,_.air=!1,_.g=0,_.land=.12,Q.land(),an(new R(_.x,_.y+.1,_.z),6,.7))):_.y=l;{let c=Ni();if(c&&c.style==="ledges"&&!_.air&&_.fall<=0&&!_.fallKind&&_.z<c.leap.edge+.3&&_.z>c.leap.front)if(_.y<l+.5&&_.z<c.leap.edge-1)_.z=c.leap.edge+6,_.y=at(_.x,_.z,M.t),M.fade=1;else{let h=(_.z-(c.leap.front-2))/Math.max(8,_.speed);_.air=!0,_.g=14,_.vy=_.g*h/2,_.takeoff=.15,Q.leap(),M.reduce||(M.slowT=.85,M.leapCam=1),an(new R(_.x,_.y+.1,_.z),6,.8)}}if(_.land=Math.max(0,_.land-n),_.takeoff=Math.max(0,_.takeoff-n),_.stumble=Math.max(0,_.stumble-n),!_.air&&_.speed>2&&_.fall<=0&&!pa()){let c=Math.floor(_.dist/1.1);c!==_.step&&(_.step=c,M.ride?c%2&&Q.hoof(c):_e.bridge?Q.plank(c):Q.footstep(c))}if(_.fall>0&&(_.fall-=n,_.fall<=0)){let c=_.fallWall;c&&c.tried&&(c.tried.target=0,c.tried.shut=!0,_.fallKind||Q.slam()),_.fallKind&&c&&(_.z=_.fallKind==="splash"?c.leap.edge+7:c.z+ut/2+5,_.y=at(_.x,_.z,M.t),_.air=!1,_.vy=0,_.g=0,_.sink=0,_.wet=!1,_.sv=0,M.fade=1),_.fallKind=null,_.lock=-1,_.fallWall=null,e.up&&e.up(c)}if(t){if(!t.shown&&s<56&&(t.shown=!0,e.near&&e.near(t)),t.spec.shuffle&&!t.shuffled&&s<26&&s>10&&cy(t),t.magnet&&s<9&&_.fall<=0){let u=t.doors.find(d=>d.right);u&&_.lane!==u.lane&&(_.lane=u.lane,t.helped=!0)}let c=t.style==="ledges"?.7:Math.max(3.2,_.speed*.42),h=t.grp.position.y;if(_.lock<0&&s<c&&_.fall<=0){let u=mh(_.x),d=ly(t,u);_.lock=u,_.lane=u,d&&d.right?(d.target=1.75,t.cleared=!0,t.passX=t.style?null:$t[u],Q.creak(),Di.position.set($t[u],h+2,t.z+ut/2+1.2),Di.intensity=t.spec.night?40:14,es(new R($t[u],h+(t.style==="ledges"?3.4:t.style==="flags"?3.2:1.6),t.z+ut/2+.3),t.spec.night?1.8:M.streak>=4?1.25:1),t.spec.night&&(d.blaze=1,Q.blaze()),t.style==="flags"&&(d.wave=1,Q.chime()),e.right&&e.right(t,d)):t.style==="ledges"?(_.fallKind="splash",_.fall=2.6,_.fallWall=t,_.sv=_.speed*.45,_.vy=Math.min(_.vy,1.5),_.wet=!1,Q.creak(),d&&!d.shut?(t.tried=d,d.sink=1,e.wrong&&e.wrong(t,d)):e.bump&&e.bump(t,d)):!d||d.shut?(py(t,d),e.bump&&e.bump(t,d)):t.style==="flags"?(_.fallKind="sand",_.fall=1.7,_.fallWall=t,t.tried=d,_.sv=_.speed*.8,_.sink=0,Q.sand(),d.droop=1,e.wrong&&e.wrong(t,d)):(d.target=1.1,Q.creak(),_.wrongPending={w:t,d},_.wrongT=.2,e.wrong&&e.wrong(t,d))}!t.cleared&&_.z<i+.55&&!_.fallKind&&(_.z=i+.55)}if(_.lock>=0){let c=M.walls.find(h=>Math.abs(h.z-_.z)<14);(!c||_.z<c.z-ut)&&(_.lock=-1)}if(_.wrongPending&&(_.wrongT-=n,_.wrongT<=0)){let{w:c,d:h}=_.wrongPending;_.wrongPending=null,c.tried=h,_.fall=1.5,_.fallWall=c,_.knock=12,_.speed=0,_.hitGround=!1,Xn(.6),Q.thud(),Q.sand(),an(new R($t[h.lane],.5,c.z+ut/2+.6),18,1.2)}for(let c of M.orbs)c.got||(M.ride&&Math.abs(c.z-_.z)<14&&c.z<_.z&&(c.x+=(_.x-c.x)*Math.min(1,n*3),c.s.position.x=c.x),Math.abs(c.z-_.z)<.9&&Math.abs(c.x-_.x)<1&&Math.abs(c.y-(_.y+1.1))<(M.ride?2.2:1.1)&&(c.got=!0,c.s.visible=!1,M.orbRun=(M.orbRun||0)+1,Q.orb(M.orbRun),fi($.glow,c.s.position,{add:1,life:.3,s0:.5,s1:1.5,color:new j(1.1,.85,.5)}),e.orb&&e.orb()));for(let c of M.rocks)c.roll&&(c.x+=c.vx*n,Math.abs(c.x)>Mn*1.2&&(c.vx=-c.vx),c.grp.position.x=c.x,c.grp.children[0].rotation.z-=c.vx*n*1.4,c.lane=mh(c.x)),!c.hit&&Math.abs(c.z-_.z)<.6&&Math.abs(c.x-_.x)<1&&(c.hit=!0,M.ride?(c.grp.visible=!1,an(new R(c.x,.5,c.z),14,1.2),Q.thud(),e.rock&&e.rock("smash")):_.y-at(_.x,_.z,M.t)<.55?(_.stumble=.5,_.speed*=.45,Xn(.35),an(new R(_.x,.3,_.z),10),Q.thud(),e.rock&&e.rock("hit")):e.rock&&e.rock("jump"));for(let c of M.chests)c.done||Math.abs(c.z-_.z)<.7&&mh(_.x)===c.lane&&(M.chests.forEach(h=>{Math.abs(h.z-c.z)<1&&(h.done=!0)}),c.g.visible=!1,c.c.right?(es(new R(c.g.position.x,1,c.z),1.3),Q.chest()):(an(new R(c.g.position.x,.5,c.z),10),Q.sand()),e.chest&&e.chest(c.c));M.camp&&_.z<M.camp.z-6&&!M.ended&&e.camp&&e.camp()}else M.mode==="end"&&(M.endT+=n,_.speed=ye(_.speed,0,1-Math.exp(-n*2.5)),_.z-=_.speed*n,_.x+=(0-_.x)*(1-Math.exp(-n*3)));Fn.left=Fn.right=Fn.jump=0,M.gold=Math.max(0,M.gold-n*1.2),M.shake=Math.max(0,M.shake-n),Di.intensity*=Math.exp(-n*1.2),my(n),ef(n),Cf(n);for(let t=M.walls.length-1;t>=0;t--)M.walls[t].z>_.z+30&&(vh(M.walls[t]),M.walls.splice(t,1));for(let t of[M.orbs,M.rocks,M.chests])for(let i=t.length-1;i>=0;i--){let s=t[i];if(s.z>_.z+12){let r=s.s||s.grp||s.g;Re.remove(r),s.lt&&s.lt.dispose(),t.splice(i,1)}}lf(_.z,M.t)}function Xn(n){M.reduce||(M.shake=Math.max(M.shake,n))}function py(n,e){_.fall=.7,_.fallWall=null,_.knock=8,Xn(.45),Q.thud(),an(new R(_.x,.4,n.z+ut/2+.6),12),e&&(e.thud=.4)}function my(n){M.walls.forEach(e=>{e.doors.forEach(t=>{if(e.style){let s=$t[t.lane];t.slot.position.x=s,t.sink&&(t.slot.position.y=ye(t.slot.position.y,-10.5,1-Math.exp(-n*2.2))),t.droop&&t.door&&(t.door.rotation.x=ye(t.door.rotation.x,.9,n*4)),t.wave&&t.door&&(t.wave+=n,t.door.rotation.y=Math.sin(t.wave*9)*.35*Math.max(0,1.5-t.wave),t.faceMat.emissive.setRGB(.5*Math.max(0,1-t.wave),.35*Math.max(0,1-t.wave),.1*Math.max(0,1-t.wave))),t.shut&&!t.dim&&(t.dim=!0,t.faceMat.color.set(8021590));return}t.open+=(t.target-t.open)*(1-Math.exp(-n*(t.target<t.open?7:3.6))),t.hinge.rotation.y=t.open,t.nglow&&(t.blaze?(t.blaze+=n,t.faceMat.emissive.setRGB(1.4,1,.5),t.nglow.material.color.setRGB(3,2,.9),t.nglow.position.y=On/2,t.nglow.scale.setScalar(4+Math.min(1,t.blaze*3)*5)):t.nglow.material.opacity=(t.shut?.3:1)*(.75+.1*Math.sin(M.t*3))*(.3+.7*(M.night||0)));let i=$t[t.lane];if(t.slot.position.x+=(i-t.slot.position.x)*(1-Math.exp(-n*6)),t.thud>0&&(t.thud-=n,t.hinge.position.x=-Nn/2+Math.sin(M.t*70)*.05*t.thud),t.shut&&!t.dim&&(t.dim=!0,t.faceMat.color.set(8021590)),t.right&&_.z<e.z+ut/2+3&&e.cleared&&(t.inside.material.transparent=!0,t.inside.material.opacity=Math.max(0,t.inside.material.opacity-n*3)),t.right&&t.shaft){let s=bs(t.open/1.6,0,1);t.shaft.material.opacity=s*.6,t.beam.material.opacity=Math.max(e.spec.glow&&!e.cleared?.3+.15*Math.sin(M.t*6):0,s*.55*(.85+.15*Math.sin(M.t*9)))}}),e.sunb&&(e.sunb.material.rotation+=n*.3)})}var Ui=new R(1.6,2.6,6.5),qn=new R,ol=new R;function gh(n,e){n.t.offset.x=e/n.n}function Vf(n,e){let t=M.t,i=M.reduce;if(De.run){let g=De.run,m=0,p=De.runH,v=0,y=1,A=1,I=0;if(M.mode==="end"&&M.endT>.5&&De.moves)g=De.moves,p=De.movesH,m=5,y=1+Math.abs(Math.sin(M.endT*6))*.03;else if(M.finPose==="cheer"&&De.moves)g=De.moves,p=De.movesH,m=5,I=i?0:Math.abs(Math.sin(t*7))*.16;else if(_.fallKind==="sand"&&De.moves)g=De.moves,p=De.movesH,m=4,y=.92,v=.12*Math.sin(t*6);else if(_.fallKind==="splash"&&De.moves&&!_.wet)g=De.moves,p=De.movesH,m=3,v=.5;else if(_.fallKind==="splash")m=Math.floor(t*6)%10,v=.1*Math.sin(t*3);else if(_.fall>0&&_.fallWall&&De.moves){let L=1.5-_.fall;g=De.moves,p=De.movesH,m=L<.42?3:4,v=L<.42?ke(0,.42,L)*1.3:L<1.05?1.3:1.3*(1-ke(1.05,1.4,L)),I=L<.42?Math.sin(Math.PI*L/.42)*.75:0,L>=.42&&!_.hitGround&&(_.hitGround=!0,Xn(.35),an(new R(_.x-.6,.15,_.z),14,1),Q.thud())}else _.fall>0&&De.moves?(g=De.moves,p=De.movesH,m=4,v=.35*Math.sin(Math.PI*bs(_.fall/.7,0,1)),y=.95):_.air&&De.moves?(g=De.moves,p=De.movesH,m=_.takeoff>0?2:3):pa()&&De.moves?(g=De.moves,p=De.movesH,m=Math.abs(_.lean)>.28?_.lean<0?0:1:4,y=.97,v=-_.lean*.15):_.land>0&&De.moves?(g=De.moves,p=De.movesH,m=4,y=.94,A=1.04):Math.abs(_.lean)>.28&&De.moves?(g=De.moves,p=De.movesH,m=_.lean<0?0:1,v=i?0:-_.lean*.14):M.mode==="title"&&De.moves?(g=De.moves,p=De.movesH,m=5,y=1+(M.reduce?0:Math.abs(Math.sin(t*3))*.02)):_.speed<.5?m=(M.fin,0):(m=Math.floor(_.dist/.55)%10,_.stumble>0&&(v=Math.sin(_.stumble*20)*.15));En.material.map!==g.t&&(En.material.map=g.t,En.customDepthMaterial.map=g.t,En.material.needsUpdate=En.customDepthMaterial.needsUpdate=!0),gh(g,m);let P=xh*p[1]/p[2];En.scale.set(P*p[0]/p[1]*A,P*y,1),En.position.set(_.x,_.y+I+(M.on&&!_.air&&_.fall<=0&&!i?Math.abs(Math.sin(t*15))*.04:0),_.z),En.rotation.set(0,0,0),En.rotation.y=Math.atan2(ht.position.x-_.x,ht.position.z-_.z)*(M.finPose?1:.6),En.rotateZ(v),En.visible=!M.ride}else if(An){An.position.set(_.x,_.y,_.z),An.rotation.y=Math.PI;let g=_.speed>.5?Math.sin(_.dist*2.8):0;An.legs[0].rotation.x=g*.8,An.legs[1].rotation.x=-g*.8,An.arms[0].rotation.x=-g*.7,An.arms[1].rotation.x=g*.7,An.rotation.z=_.fall>0&&_.fallWall?1.2*Math.sin(Math.PI*bs((1.5-_.fall)/1.5,0,1)):0,An.visible=!M.ride}let s=M.ride&&De.camel&&De.ride;if(Yn.visible=mi.visible=!!s,s){let g=De.camelH,m=2.7,p=Math.floor(_.dist/.9)%6;gh(De.camel,p),Yn.scale.set(m*g[1]/g[2]*g[0]/g[1],m*g[1]/g[2],1),Yn.position.set(_.x,_.y+(i?0:Math.abs(Math.sin(t*9))*.06),_.z),Yn.rotation.set(0,Math.atan2(ht.position.x-_.x,ht.position.z-_.z)*.6,0);let v=De.rideH,y=1.55;gh(De.ride,M.streak%4===0&&M.rideCheer>0?1:0),mi.scale.set(y*v[0]/v[2],y*v[1]/v[2],1),mi.position.set(_.x,Yn.position.y+m*.6,_.z+.05),mi.rotation.copy(Yn.rotation)}M.rideCheer>0&&(M.rideCheer-=n),ll.position.set(_.x,at(_.x,_.z,t)+.03,_.z);let r=Math.max(.3,1-(_.y-at(_.x,_.z,t))*.25)*(s?1.6:1);ll.scale.set(1.1*r,1,.6*r*(s?1.5:1)),M.friends.forEach(g=>{let m=_.z-2.2-g.row*2.4,p=g.side*(M.friendsClose?1.3+g.row*.4:4.5),v=xh*1.03,y=Math.floor(_.dist/.55+g.ph*10)%10;g.m.material.map.offset.x=(M.mode==="title"?0:y)/10,g.m.scale.set(v*g.s.fw/g.s.fh,v,1),g.m.position.set(p,at(p,m,t),m),ca(g.m,.6)}),M.orbs.forEach(g=>{g.got||(g.s.position.y=g.y+at(g.x,g.z,t)+Math.sin(t*3+g.ph)*.12)}),M.chests.forEach(g=>{g.g.children[3].material.opacity=.5+.3*Math.sin(t*5),g.g.position.y=at(g.g.position.x,g.z,t)}),M.rocks.forEach(g=>{g.grp.position.y=at(g.x,g.z,t)});let a=M.on&&M.streak>=3&&!i?1:0;M.swoop=ye(M.swoop,a,1-Math.exp(-e*1.6));let o=ht.aspect<.9,l;if(M.mode==="end"){let g=ke(0,3,M.endT);if(M.camp){let m=M.camp.z,p=_.y,v=M.endCam||fy[o?1:0];l=ol.set(ye(_.x,v[0],g),p+ye(3.4,v[1],g),ye(_.z+7.5,m+v[2],g)),qn.set(ye(_.x,v[3],g),p+ye(1.3,v[4],g),ye(_.z-10,m+v[5],g))}else l=ol.set(_.x+ye(0,2.2,g),ye(3.4,1.9,g)+_.y,_.z+ye(7.5,5.4,g)),qn.set(_.x-g*.4,ye(1.3,1.6,g)+_.y,_.z-10)}else if(M.mode==="title"){let g=i?.4:.4+Math.sin(t*.15)*.35;l=ol.set(_.x+Math.sin(g)*4.6,1.15+(o?.5:0),_.z+Math.cos(g)*4.6),qn.set(_.x-.3,o?-1.3:-.55,_.z-2)}else{let g=rn(_.z),m=Math.max(-6,_.y-g),p=pa()?1:0;if(M.leapCam=ye(M.leapCam||0,_.air&&M.leapCam>.05&&!i?1:0,1-Math.exp(-e*(_.air?3:1.5))),l=ol.set(_.x*.82+_.lean*-.25+M.leapCam*4.2,ye(3.5,1.85,M.swoop)+(s?1.3:0)+(_.y-at(_.x,_.z,t))*.25*(1-M.leapCam)+g+m*.6+(o?.9:0)+p*1.6+M.leapCam*.4,_.z+ye(7.6,5.6,M.swoop)+(s?1.5:0)+(o?-2.1:0)+(pn.on?2.4:0)+p*1.4-M.leapCam*3.5),pn.on&&(l.y+=.8),qn.set(_.x*.9-M.leapCam*.6,ye(1.25,1.55,M.swoop)+g+m*.8+(s?1:0)+(o?-.7:0)-p*2.2,_.z-(o?7:10)),M.look>0&&!i){let v=ke(0,.5,M.look);l.set(ye(l.x,_.x+3.4,v),ye(l.y,g+7.5,v),ye(l.z,_.z+33,v)),qn.set(ye(qn.x,_.x,v),ye(qn.y,g+1.2,v),ye(qn.z,_.z-3,v))}_.fallKind==="splash"&&(l.set(_.x*.6,g+5.2,_.z+7.5),qn.set(_.x,Math.max(_.y,g-9)+.8,_.z-3)),M.cut&&M.cut.k==="cave"&&(l.set(_.x+4.2,g+2.8,_.z+7),qn.set(_.x+2.5,g+1.6,_.z-6)),Df(l,qn,g)&&i&&Ui.copy(l)}let c=0,h=_.x;M.walls.forEach(g=>{if(g.passX!=null){let m=1-ke(2.2,6,Math.abs(l.z-g.z));m>c&&(c=m,h=g.passX)}}),c>0&&(l.y=ye(l.y,2.25+_.y,c),l.x=ye(l.x,h,c)),Ui.lerp(l,1-Math.exp(-e*(M.mode==="end"?2:M.mode==="title"?1.5:7))),c>.5&&(Ui.x=ye(Ui.x,h,c),Ui.y=Math.min(Ui.y,ye(3.4,2.5,c)+_.y)),M.dip=c,ht.position.copy(Ui),M.shake>0&&!i&&ht.position.add(new R(Z()-.5,Z()-.5,0).multiplyScalar(M.shake*.5)),ht.lookAt(qn),M.camRoll=ye(M.camRoll,i?0:-_.lean*.06,1-Math.exp(-e*6)),ht.rotateZ(M.camRoll);let u=Math.max(52,2*Math.atan(.62/ht.aspect)*180/Math.PI),d=Math.min(100,u+M.swoop*8+(M.slowT>0?-6:0)+Math.min(5,(_.speed-13)*.6));if(ht.fov=ye(ht.fov,d,1-Math.exp(-e*3)),ht.updateProjectionMatrix(),cf(t),Lf(),of(M.night||0,_.x,_.y,_.z),M.night>.001){let g=new R(_.x,_.y+1,_.z).project(ht);pi.uniforms.uLamp.value.set(g.x*.5+.5,g.y*.5+.5)}Gt.target.position.set(_.x,_.y,_.z-18),Gt.position.copy(Gt.target.position).addScaledVector($.lightDir,80);let f=hf(),x=pi.uniforms;x.uSun.value.set(f.x*.5+.5,f.y*.5+.5,f.z<1?1-M.dip*.9:0),x.uTime.value=t,x.uStorm.value=M.mode==="run"?ke(.1,.9,M.storm)*(o?.45:.75):0,x.uGold.value=M.gold*.3,x.uDark.value=Math.max(M.dark,(M.fade||0)*.95),x.uFocus.value=o?.36:.4,na.strength=.55+M.gold*.8+(M.mode==="end"?.3:0)}var Pe=window.MD_DATA,lt=window.MD_LEARN,Me=window.TLK;CanvasRenderingContext2D.prototype.roundRect||(CanvasRenderingContext2D.prototype.roundRect=function(n,e,t,i,s){this.moveTo(n+s,e),this.arcTo(n+t,e,n+t,e+i,s),this.arcTo(n+t,e+i,n,e+i,s),this.arcTo(n,e+i,n,e,s),this.arcTo(n,e,n+t,e,s),this.closePath()});var te={title:"Run through the midbar. Read the sign. Pick the right door!",titleCalm:"Calm run is on. Press Play when you are ready.",place:"Let\u2019s find your starting spot! Run through the right doors.",placed:"Great! Here is where you start.",meet:"Meet a new sound before you run.",say:"Say it with me!",again:"Let\u2019s look again.",reteach:"Let\u2019s meet this one again, nice and calm.",hear:"Listen. Run through the door you hear.",hearW:"Read the sign. Run through the door that says it.",look:"Careful! Look-alikes. Find the one on the sign.",name:"Read the sign. Run to its name or sound.",build:"Build it piece by piece. One door at a time.",rule:"Read the sign. Run to the group it belongs in.",mean:"Read the sign. Run to what it means.",order:"Run through the pieces in siddur order.",blocked:"Bonk! Not this door.",pickOne:"Pick a door! Run left or right.",findRight:"Find the right door to get through!",gotThrough:"That\u2019s it! Now you know it.",storm1:"A sandstorm is behind you! Right doors push it back!",stormHit:"The storm caught you! Shake it off!",stormBlew:"The storm blew away {n} light!",escape:"The storm is surging! Read fast and RUN!",collapse:"The bridge is falling! Read fast and RUN!",saved:"You crossed! The bridge held!",escaped:"You outran the storm! +3 light",escapeTry:"Phew! Keep running!",chase:"A boulder! Read fast and reach the cave!",chaseDone:"Into the cave! The boulder crashed past!",slide:"Dune slide! Read the flag. Pick the right slope!",slideDone:"What a slide! You reached the bottom!",sandSlow:"Soft sand! Climb back up.",leap:"Waterfall leap! Land on the ledge that matches the sign!",leapDone:"You crossed the falls!",splash:"Splash! Swim out and climb back.",night:"Night falls! Read by your lantern light.",nightDone:"You made it through the dark!",gateOpen:"The Great Gate opens!",lanternGot:"You found Zeidy\u2019s lantern!",jarsFull:"The water jars are full!",allHome:"Everyone is home! Zeidy is so proud.",herd:"Look! Gazelles!",hawk:"Follow the hawk to the light!",ride:"Camel ride! Four right in a row!",rideMiss:"The camel stops to rest. Read on!",chestRead:"Grab the chest that says",chestRight:"The right chest! +5 light",chestWrong:"Empty! Look again next time.",quick:"Quick read! +1",gold:"Gold Rush!",boss:"The Great Gate!",warm:"Warm-up!",run:"Here we go!",missionNew:"Free {n} new sounds and reach the next camp!",missionGo:"Run to the next camp! Stay ahead of the storm!",missionBoss:"The Great Gate! Free {f}!",freedFriend:"You freed {f}! He joins your caravan.",foundThing:"You found {t}!",worldDone:"World complete! The Great Gate is open.",lantern:"Zeidy\u2019s lantern",water:"water for the camp",home:"everyone home",fix:"Fix-It Tent",fixGo:"The Fix-It Tent. We practice the tricky ones, nice and slow.",fixDone:"You fixed",fixMore:"Some still need practice. Come back soon!",fixAsk:"That was a hard one. The Fix-It Tent can help!",daily:"Daily Gate",dailyGo:"The Daily Gate! Every sound you know, mixed.",focusGo:"Pick a door, then press Go.",end:"Great run! You reached the camp.",worlds:"Pick a world. Each one is a new place.",levels:"Pick a level. Stars show what you know.",soon:"Coming soon",campTitle:"My Camp",campCan:"You have enough light! Build the next piece.",campMore:"Read on! {n} more light builds the next piece.",campAll:"Your camp is complete! Your friends love it.",campBuilt:"Built! It will stand in your camp.",campEnd:"You can build",locked:"Opens at two stars",freedSound:"You freed",record:"New record!",notYet:"Meet them all for your first star."},ws=Me.WORDS||{},dl=["yehuda","ari","mendel","tzvi"],fl={yehuda:"Yehuda",ari:"Ari",mendel:"Mendel",tzvi:"Tzvi"},Ph=window.parent&&window.parent!==window;function ai(n){n.dash=1;try{Ph?window.parent.postMessage(n,"*"):window.MD3_FAKE&&window.MD3_FAKE(n)}catch{}}var O={p:lt.fresh(),test:!0,sound:!0,reduce:!1,focus:!1,staffFocus:!1,mastered:[],grade:"",inited:!1,stand:!0,screen:"boot",rn:"ari",world:""};window.addEventListener("message",n=>{if(Ph?n.source!==window.parent:n.source!==window)return;let e=n.data;if(!(!e||e.dash!==1))if(e.t==="init"&&!O.inited)O.inited=!0,O.stand=!1,O.p=lt.load(e.p),O.test=!!e.test,O.sound=e.sound!==!1,O.reduce=!!e.reduce,O.staffFocus=!!e.focus,O.focus=O.staffFocus||!!O.p.fm,O.mastered=Array.isArray(e.mastered)?e.mastered.filter(t=>/^LK\.KRI\./.test(t)):[],O.grade=e.grade,Kf();else if(e.t==="pic"&&typeof e.name=="string")Xd(e.name,e.buf);else if(e.t==="clip"&&typeof e.name=="string")e.buf&&Q.decode(e.name,e.buf);else if(e.t==="spoke"&&ns.wait[e.id]){let t=ns.wait[e.id];delete ns.wait[e.id],t()}else e.t==="sound"&&(O.sound=!!e.on,Q.mute(!O.sound),$f())});Wd(ai,Pe);ai({t:"hello"});setTimeout(()=>{O.inited||(O.inited=!0,O.stand=!0,Kf())},Ph||window.MD3_FAKE?2500:60);function Oi(){if(O.stand)return;let n=lt.pack(O.p);JSON.stringify(n).length>lt.MAX_SAVE&&(delete n.r,n.bs={},n.sw=""),ai({t:"save",p:n})}function Wf(n,e){let t=Pe.items[e.id];ai({t:"ev",skill:"KRI.DASH."+n.world+"."+e.id,item:n.kind+":"+(t.he||t.name),ok:!!e.ok,first:!!e.first})}var ns={q:[],busy:!1,wait:{},id:0,add(n){!O.sound||O.stand||(this.q.length>2&&this.q.shift(),this.q.push(n),this.go())},go(){if(this.busy)return;let n=this.q.shift();if(!n)return;this.busy=!0;let e=++this.id,t=!1,i=()=>{t||(t=!0,this.busy=!1,this.go())};this.wait[e]=i,setTimeout(i,Math.min(9e3,1800+n.length*80)),ai({t:"say",id:e,text:n})},clear(){this.q=[]}},Ht=n=>ns.add(n),Rn=document.getElementById("ui"),Lh=document.getElementById("stage"),We=n=>String(n??"").replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),Ih=(n,e)=>'<span class="he'+(e?" "+e:"")+'" dir="rtl">'+We(n)+"</span>";function $n(n,e){O.screen=e,Rn.innerHTML=n;let t=Rn.querySelector(".tlk-main");if(t&&O.acted&&!O.touch)try{t.focus({preventScroll:!0})}catch{}}var Dh=n=>n>=3?"\u2B50\u2B50\u2B50":n===2?"\u2B50\u2B50":n===1?"\u2B50":"\u2606",va=n=>{let e=Pe.level(n);return e?e.world:"W1"},ya=n=>Pe.worlds.filter(e=>e.id===n)[0],gi=n=>O.test||!!Pe.clipsReady[va(n)];function oi(n){return'<div id="tools">'+Me.tool(O.sound?"\u{1F50A}":"\u{1F507}",O.sound?"Sound off":"Sound on",'data-m3="snd"')+"</div>"}function $f(){let n=document.getElementById("tools");n&&(n.outerHTML=oi())}function Uh(){let n=O.p.r0||O.rn||"ari";return dl.filter(e=>e!==n)}var Nh=n=>(O.p.wc||"").indexOf(n)>=0;function is(){return Uh().filter((n,e)=>Nh("W"+(e+1)))}function Mr(n){let e=+String(n).slice(1)-1,t=Uh();return e<3?{who:t[e],name:fl[t[e]]}:n==="W4"?{thing:te.lantern}:n==="W5"?{thing:te.water}:{thing:te.home}}var Eh={};function Oh(n){if(Eh[n])return Eh[n];let e=Pe.sheets[n],t=e&&dr("dash-moves-"+n,[5*e.moves[0],0,e.moves[0],e.moves[1]],0);if(!t)return"";try{return Eh[n]=t.toDataURL("image/png")}catch{return""}}var Fh=()=>Math.max(0,(O.p.lt||0)-(O.p.ls||0)),_a=[{id:"a",name:"A cooking fire",cost:10,set:"camp",i:3,x:.4,dz:-9,h:.6},{id:"b",name:"Water jars",cost:20,set:"camp",i:0,x:-2.6,dz:-7,h:.9},{id:"c",name:"A basket of dates",cost:30,set:"camp",i:1,x:2.6,dz:-6.5,h:.45},{id:"d",name:"Rolled rugs",cost:45,set:"camp",i:2,x:-1.8,dz:-11.5,h:.55},{id:"e",name:"A crate of fruit",cost:60,set:"camp",i:4,x:2.2,dz:-11.5,h:.55},{id:"f",name:"Zeidy's stool",cost:80,set:"camp",i:5,x:3.4,dz:-8.6,h:.5},{id:"g",name:"A big tent",cost:110,set:"oasis",i:2,x:7.5,dz:-9,h:3.2,flip:1},{id:"h",name:"A date palm",cost:150,set:"oasis",i:0,x:-5.8,dz:-2,h:7.5},{id:"i",name:"Green bushes",cost:190,set:"oasis",i:5,x:-4.2,dz:-14,h:.6},{id:"j",name:"A second palm",cost:240,set:"oasis",i:0,x:6.2,dz:-4,h:7,flip:1},{id:"k",name:"A tent for your friends",cost:300,set:"oasis",i:2,x:-11,dz:-16,h:3.2,flip:1},{id:"l",name:"A little palm",cost:370,set:"oasis",i:1,x:-9,dz:-11,h:4.2}],Bh=n=>(O.p.cb||"").indexOf(n.id)>=0;function pl(){return _a.filter(Bh)}function Ts(){return _a.find(n=>!Bh(n))||null}function gy(n){let e=Pe.props[n.set][n.i];return Ms(e.pic,e.box)}function Ah(n){let e=Ts(),t=Fh(),i=pl().length,s=_a.map(a=>{let o=Bh(a),l=e&&a.id===e.id,c=gy(a);return'<div class="tlk tlk-tile m3-campt'+(o?" m3-has":l?"":" m3-lost")+(n===a.id?" m3-new":"")+'">'+(c?'<img alt="" src="'+c+'">':"")+"<b>"+We(a.name)+"</b>"+(o?Me.pill("now","\u2713 Built"):Me.pill(l?"rank":"lock","\u2728 "+a.cost))+"</div>"}).join(""),r=e?t>=e.cost?te.campCan:te.campMore.replace("{n}",e.cost-t):te.campAll;$n('<div class="m3-scr m3-top">'+Me.back('data-m3="back"',"tl",Me.young(O.grade))+'<div class="m3-card m3-wide"><h2 class="m3-h">\u26FA '+We(te.campTitle)+'</h2><p class="m3-line">'+We(r)+'</p><div class="m3-row">'+Me.pill("rank","\u2728 "+t+" light to spend")+Me.pill("prog",i+" of "+_a.length+" built")+'</div><div class="m3-camp">'+s+'</div><div class="m3-row">'+(e&&t>=e.cost?Me.main("Build: "+e.name,'data-m3="build"'):Me.main("Play",'data-m3="play"'))+"</div></div>"+oi()+"</div>","camp"),Ht(n?te.campBuilt:r)}function xy(){let n=Ts();if(!n||Fh()<n.cost)return Ah();O.p.ls=(O.p.ls||0)+n.cost,O.p.cb=(O.p.cb||"")+n.id,Oi(),Q.fanfare(),Jn.push({k:"build",id:n.id}),Ah(n.id)}function _y(n){return["dash-gazelle-run","dash-hawk-fly","dash-plaques","dash-door-rooms","dash-camel-run","dash-ride-"+n,"dash-zeidy","dash-stars"].concat(dl.map(e=>"dash-run-"+e),dl.map(e=>"dash-moves-"+e))}function Jf(n){let e=ta[n],t={dunes:["oasis"],springs:["bridge","oasis"],camp:["camp","oasis"]}[e.props]||[e.props],i=[e.sky,e.far,e.mid,e.dunes,e.path,"dash-open-"+n.toLowerCase()];return t.forEach(s=>(Pe.props[s]||[]).forEach(r=>i.push(r.pic))),Pe.props.oasis.slice(0,3).forEach(s=>i.push(s.pic)),Pe.props.camp.slice(0,2).forEach(s=>i.push(s.pic)),+n.slice(1)<=3&&i.push("dash-great-gate-"+n.slice(1)),i.filter((s,r,a)=>s&&a.indexOf(s)===r&&Pe.art[s])}async function Kf(){O.reduce&&document.body.classList.add("m3-calm");try{Qd(Lh)}catch{Rn.innerHTML='<div class="m3-scr"><div class="m3-card"><p class="m3-line">This computer cannot show the 3D game.</p>'+Me.main(ws.close||"Close",'data-m3="close"')+"</div></div>",ai({t:"fail",why:"webgl"});return}Q.mute(!O.sound),O.rn=O.p.rn||"ari",M.reduce=O.reduce;let n=lt.current(O.p),e=va(n),t=document.fonts&&document.fonts.load?Promise.all([document.fonts.load("700 64px MD3Heb","\u05D1\u05B8\u05BC"),document.fonts.ready]).catch(()=>{}):Promise.resolve();await Promise.all([t,O.stand?null:Kr(_y(O.rn).concat(Jf(e)),6e3)]),await jf(e),cl(O.rn,Pe),xa(is()),la(),document.body.classList.add("ready"),requestAnimationFrame(ul),Fi(),ai({t:"ready",w:e,lv:n,stars:lt.stars(O.p,n),soon:!gi(n)})}async function jf(n){O.world!==n&&(O.stand||await Kr(Jf(n),6e3),rf(n,Pe),O.world=n)}function Fi(){op(),kf();let n=lt.current(O.p),e=gi(n),t=Pe.level(n),i=ya(t.world),s=O.p.r0?Uh().filter(l=>is().indexOf(l)<0):[],r=dl.map(l=>{let c=l===O.rn,h=s.indexOf(l)>=0,u=Oh(l);return h?'<button type="button" class="tlk tlk-tile m3-lost" disabled aria-disabled="true">'+(u?'<img alt="" src="'+u+'">':"")+"<b>"+fl[l]+"</b>"+Me.pill("lock","\u{1F512} Lost")+"</button>":'<button type="button" class="tlk tlk-tile'+(c?" m3-pick":"")+'" data-m3="rn" data-id="'+l+'" aria-pressed="'+c+'">'+(u?'<img alt="" src="'+u+'">':"")+"<b>"+fl[l]+"</b>"+(c?Me.pill("now","Your runner"):"")+"</button>"}).join(""),a=lt.fixInfo(O.p),o=lt.dayInfo(O.p,Date.now());$n('<div class="m3-scr m3-title"><h1 class="m3-logo" data-t="Midbar Dash">Midbar Dash</h1><div class="m3-card"><p class="m3-line">'+We(O.focus?te.titleCalm:te.title)+'</p><div class="m3-runners">'+r+'</div><div class="m3-row">'+Me.pill("subj",i.name+" \xB7 "+t.title)+Me.pill("rank",Dh(lt.stars(O.p,n)))+Me.pill("rank","\u2728 "+(O.p.lt||0)+" light")+(O.focus?Me.pill("now","Calm run is on"):"")+(e?"":Me.pill("lock",te.soon))+'</div><div class="m3-row">'+(e?Me.main("Play",'data-m3="play"'):"")+Me.quiet("\u{1F30D} Worlds",'data-m3="worlds"')+Me.quiet("\u26FA My Camp \xB7 "+pl().length+"/"+_a.length,'data-m3="camp"')+(a.n&&e?Me.quiet("\u{1F6E0}\uFE0F "+te.fix+" \xB7 "+a.n,'data-m3="fix"'):"")+(o.ready&&e?Me.quiet((o.done?"\u2713 ":"\u{1F525} ")+te.daily+(o.streak?" \xB7 "+o.streak+(o.streak===1?" day":" days"):""),'data-m3="daily"'):"")+(O.staffFocus?"":Me.quiet(O.focus?"Regular run":"Calm run",'data-m3="calm"'))+"</div></div>"+oi()+"</div>","title"),Ht(O.focus?te.titleCalm:te.title)}var vy={W4:"\u{1F3EE}",W5:"\u{1F3FA}",W6:"\u26FA"};function ml(n){let e=Mr(n),t=Nh(n);return e.who?{text:t?e.name+" is free!":"Free "+e.name+"!",pic:Oh(e.who),done:t}:{text:({W4:["Find Zeidy\u2019s lantern!","You found the lantern!"],W5:["Bring water to the camp!","The camp has water!"],W6:["Bring everyone home!","Everyone is home!"]}[n]||["",""])[t?1:0],icon:vy[n]||"",done:t}}var Rh=n=>String(n.goal||"").split(new RegExp("(?<=[.!?])\\s"))[0];function zh(n){if(!n&&!O.stand){let i=Pe.worlds.map(s=>"dash-open-"+s.id.toLowerCase()).filter(s=>Pe.art[s]);i.every(s=>ch(s))||Kr(i,8e3).then(()=>{O.screen==="worlds"&&zh(!0)})}let e=Pe.worlds.find(i=>lt.open(O.p,i.levels[0].id)&&gi(i.levels[0].id)&&!Nh(i.id)),t=Pe.worlds.map(i=>{let s=i.levels,r=s.filter(d=>lt.done(O.p,d.id)).length,a=lt.open(O.p,s[0].id),o=gi(s[0].id),l=Ms("dash-open-"+i.id.toLowerCase(),[0,0,1920,1080]),c=ml(i.id),h=e&&e.id===i.id,u=c.pic?'<img class="m3-wbadge" src="'+c.pic+'" alt="">':c.icon?'<span class="m3-wbadge m3-wicon" aria-hidden="true">'+c.icon+"</span>":"";return'<button type="button" class="tlk tlk-tile m3-wt'+(h?" m3-now":"")+(c.done?" m3-wdone":"")+'"'+(a&&o?' data-m3="world" data-id="'+i.id+'"':' disabled aria-disabled="true"')+'><i class="m3-wpic"'+(l?' style="background-image:url('+l+')"':"")+">"+u+"</i><b>"+We(i.name)+'</b><span class="m3-mis">'+(c.done?"\u2714\uFE0F ":"\u{1F3AF} ")+We(c.text)+'</span><span class="m3-goal">'+We(Rh(i))+'</span><span class="m3-row">'+(o?a?c.done?Me.pill("rank","\u{1F3C6} Complete"):Me.pill(h?"now":"prog",(h?"\u25B6 ":"")+r+" of "+s.length+" done"):Me.pill("lock","\u{1F512} Locked"):Me.pill("lock",te.soon))+"</span></button>"}).join("");!n&&e&&Ht("Your mission: "+ml(e.id).text.replace("!","")+". "+Rh(e)),$n('<div class="m3-scr m3-top">'+Me.back('data-m3="back"',"tl",Me.young(O.grade))+'<div class="m3-card m3-wide"><p class="m3-line">'+We(te.worlds)+'</p><div class="m3-row">'+Me.pill("rank","\u2728 "+(O.p.lt||0)+" light")+'</div><div class="m3-grid">'+t+"</div></div>"+oi()+"</div>","worlds")}function Qf(n){let e=ya(n),t=e.levels.map(i=>{let s=lt.open(O.p,i.id)&&gi(i.id),r=lt.stars(O.p,i.id);return'<button type="button" class="tlk tlk-tile"'+(s?' data-m3="lv" data-id="'+i.id+'"':' disabled aria-disabled="true"')+"><b>"+We(i.title)+'</b><span class="m3-row">'+(s?Me.pill("rank",Dh(r)):Me.pill("lock",te.locked))+(i.boss?Me.pill("now","\u{1F3F0} Great Gate"):"")+"</span></button>"}).join("");$n('<div class="m3-scr m3-top">'+Me.back('data-m3="worlds"',"tl",Me.young(O.grade))+'<div class="m3-card m3-wide"><p class="m3-line"><b>'+We(e.name)+'</b></p><p class="m3-mis m3-line">'+(ml(n).done?"\u2714\uFE0F ":"\u{1F3AF} ")+We(ml(n).text)+' <span class="m3-goal">'+We(Rh(e))+'</span></p><p class="m3-line">'+We(te.levels)+'</p><div class="m3-grid">'+t+"</div></div>"+oi()+"</div>","levels")}function yy(n,e){let t=Ms("dash-zeidy",[512,0,512,512]),i=Mr(n.id),s=n.story.map(a=>String(a).replace("{f}",i.name||"")),r=Ms("dash-open-"+n.id.toLowerCase(),[0,0,1920,1080]);$n('<div class="m3-scr m3-veil"'+(r?' style="background-image:linear-gradient(rgba(40,16,0,.15),rgba(40,16,0,.45)),url('+r+')"':"")+'><div class="m3-card">'+(t?'<img class="m3-zeidy" src="'+t+'" alt="Zeidy Shlomo waves">':"")+Me.pill("subj",n.name)+s.map(a=>'<p class="m3-line">'+We(a)+"</p>").join("")+'<div class="m3-row">'+Me.main("Let\u2019s go!",'data-m3="story"')+"</div></div>"+oi()+"</div>","story"),O.storyGo=e,s.forEach(Ht)}function ep(n,e,t){if(!n.length)return e();let i=0,s=0;M.paused=!0;let r=()=>{let a=Pe.items[n[i]],o=a.kind==="syl"||a.kind==="word"?a.sound:a.kind==="rule"?"\u201C"+a.name+"\u201D":a.name,l=a.kind==="nek"&&a.vclip||a.clip,c=a.kind==="order"?'<ol class="m3-order he" dir="rtl">'+a.tiles.map(h=>"<li>"+We(h)+"</li>").join("")+"</ol>":'<p class="m3-big he'+(a.he.length>8?" m3-long":"")+'" dir="rtl">'+We(a.he)+"</p>";$n('<div class="m3-scr m3-veil"><div class="m3-card m3-tablet">'+Me.pill("now",t||(n.length>1?"New "+(i+1)+" of "+n.length:"New"))+c+'<p class="m3-name">'+We(o)+"</p>"+(s===0?'<p class="m3-line">'+We(a.hook)+"</p>":'<p class="m3-say">'+We(te.say)+'</p><p class="m3-line">'+We(a.hook)+"</p>")+'<div class="m3-steps"><span class="on"></span><span class="'+(s?"on":"")+'"></span></div><div class="m3-row">'+(l&&Q.BUF[l]?Me.tool("\u25B6","Hear it",'data-m3="hearit" data-clip="'+l+'"'):"")+Me.main(ws.next||"Next",'data-m3="next"')+"</div></div>"+oi()+"</div>","meet"),s===0&&i===0&&!t&&Ht(te.meet),s===1&&Ht(te.say),l&&Q.clip(l)};O.meetNext=()=>{if(s++,s>1&&(lt.meet(O.p,n[i],Date.now()),Oi(),s=0,i++,i>=n.length))return O.meetNext=null,M.paused=!1,e();r()},r()}var C=null;function tp(n){let e=n.prompt&&n.prompt.clip;return e&&Q.BUF[e]&&!Q.muted?"":n.prompt&&n.prompt.text||""}function Ch(n){let e=n.prompt||{};return e.he?{he:e.he}:e.always?{text:e.text}:{text:tp(n)||"\u{1F50A}"}}async function gl(n){if(!gi(n))return Fi();op();let e=ya(va(n));if(e&&e.story&&(O.p.sw||"").indexOf(e.id)<0)return yy(e,()=>{O.p.sw=(O.p.sw||"")+e.id,Oi(),gl(n)});O.p.cur=n,O.p.r0||(O.p.r0=O.rn||"ari");let t=new lt.Run(O.p,n,Date.now(),{focus:O.focus});await xl({run:t,lid:n})}async function np(){let n=lt.current(O.p);if(!gi(n))return Fi();Ht(te.fixGo);let e=new lt.Run(O.p,n,Date.now(),{focus:O.focus,fix:!0});if(!e.plan.queue.length)return Fi();await xl({run:e,lid:n,fix:!0})}async function ip(){let n=lt.current(O.p);if(!gi(n))return Fi();Ht(te.dailyGo);let e=new lt.Run(O.p,n,Date.now(),{focus:O.focus,daily:!0});await xl({run:e,lid:n,daily:!0})}async function sp(){let n=new lt.Place(O.p,O.mastered,{});await xl({place:n,lid:"W1.1"})}async function xl(n){let e=n.lid,t=va(e),i=Pe.level(e);$n('<div class="m3-scr"><div class="m3-card"><p class="m3-line">Getting the path ready\u2026</p></div></div>',"loading");let s=n.place?[]:is();O.stand||await Kr(["dash-ride-"+O.rn].concat(s.map(l=>"dash-run-"+l)),4e3),await jf(t),cl(O.rn,Pe),xa(s);let r=O.focus&&!n.place,a=!r&&!n.place&&!n.fix;C={o:n,src:n.place||n.run,lid:e,wid:t,n:0,total:n.run?n.run.plan.queue.length:14,pts:0,combo:0,best:0,phase:"",learned:[],missed:[],seals:0,okN:0,esc:null,escDone:!1,chestDue:!1,ended:!1,place:!!n.place,fix:!!n.fix,daily:!!n.daily,focus:r,stormOn:a,boss:!!(i&&i.boss),seenKind:{},cur:null,lastLane:-1,quick:0},Hf({focus:r,reduce:O.reduce,hooks:Ay,base:n.fix?9:13.5}),M.paused=!0,M.storm=a?.12:0,Q.play(t,r),Q.gold=!1;let o=()=>{M.paused=!1,$n(up(),"run"),cn();let l=Ty();l&&(Ma(l),Ht(l)),yr(52)};n.run&&n.run.plan.meet.length?(C.learned=n.fix?[]:n.run.plan.meet.slice(),ep(n.run.plan.meet,o)):o()}var My={W1:"storm",W2:"chase",W3:"collapse",W4:"slide",W5:"leap",W6:"night"},by={chase:4},Xf={slide:"flags",leap:"ledges"},rp={leap:46,slide:40},ap={storm:["\u{1F32A}\uFE0F","escape","escaped"],collapse:["\u{1F309}","collapse","saved"],chase:["\u{1FAA8}","chase","chaseDone"],slide:["\u{1F3DC}\uFE0F","slide","slideDone"],leap:["\u{1F4A6}","leap","leapDone"],night:["\u{1F3EE}","night","nightDone"]};function Ey(){if(ln.moment)return ln.moment;let n=ya(C.wid),e=n?n.levels.findIndex(i=>i.id===C.lid):0,t=My[C.wid]||"storm";return t==="collapse"&&!_e.bridge||t!=="storm"&&e%3===2?"storm":t}function Sy(n){let e=Ey(),t=ap[e];return C.esc={kind:e,done:0,ok:0,need:by[e]||3,br:e==="collapse"},C.pend=n,Jn.push({k:"moment",kind:e,ev:"start"}),(e==="storm"||e==="collapse"||e==="chase")&&(M.boost=.22,Xn(.4),Q.rumble()),e==="collapse"?(pn.on=!0,pn.z=_.z+6):e==="storm"?M.storm=Math.max(M.storm,.62):e==="chase"?ff():e==="slide"?gf():e==="night"?Ef():e==="leap"&&(M.boost=0),Ma(t[0]+" "+te[t[1]],1),Ht(te[t[1]]),cn(),yr(e==="leap"?52:60)}function wy(n){let e=ap[n.kind],t=n.ok>=n.need-1,i=()=>{Jn.push({k:"moment",kind:n.kind,ev:"end",ok:n.ok}),C&&(t?(C.pts+=3,cn(),Ma(e[0]+" "+te[e[2]],1),Q.fanfare()):on("\u{1F4A8} "+te.escapeTry))};M.boost=0,pn.on=!1,n.kind==="storm"&&t&&(M.storm=.05),n.kind==="slide"&&xf(),n.kind==="night"&&Sf(),n.kind==="chase"?mf(i):i()}function Ty(){let n=C.o;if(n.place||n.daily||n.fix)return"";let e=Pe.level(C.lid),t=Mr(C.wid),i=n.run?n.run.plan.meet.length:0;return e&&e.boss&&!C.focus?t.who?te.missionBoss.replace("{f}",t.name):"The Great Gate! Find "+t.thing+"!":i?te.missionNew.replace("{n}",i):te.missionGo}function op(){C&&(C.ended=!0),C=null,Q.stop(),Q.windOff(),Q.loopsOff(),M.on=!1}function yr(n){if(!C||C.ended)return;let e=C.pend||C.src.next(Date.now());if(C.pend=null,!e)return cp();if(e.reteach)return M.paused=!0,Ht(te.reteach),ep([e.reteach],()=>{$n(up(),"run"),cn(),M.paused=!1,yr(40)},"Again");let t=e.gate,i=t.phase==="warm"?te.warm:t.phase==="gold"?te.gold:t.phase==="boss"?te.boss:t.phase==="daily"?te.daily:t.phase==="fix"?te.fix:C.place?"":"Run";if(i!==C.phase&&(C.phase=i,cn(),i===te.gold||i===te.boss)){let f=Mr(C.wid);return Ma(i===te.boss?f.who?"Free "+f.name+"!":te.boss:i,1),Q.goldRush(),Q.gold=!0,M.gold=.6,C.pend=e,yr(70)}if(!C.escDone&&!C.esc&&(C.stormOn&&i==="Run"&&C.total>=8&&C.n>=Math.floor(C.total*.45)&&!C.daily||ln.moment&&C.n>=1&&!C.place))return Sy(e);C.n===1&&C.stormOn&&!O.p.st1&&(O.p.st1=1,ri(te.storm1),Ht(te.storm1)),C.cur=t;let s=t.parts||[{choices:t.choices}],r=_.z-(n||(C.esc?rp[C.esc.kind]||34:62)),a=t.phase==="gold"||t.phase==="boss",o=t.phase==="boss",l=o&&+C.wid.slice(1)<=3?+C.wid.slice(1):0,c=!C.esc&&!C.place&&!C.focus&&!C.fix&&!t.glow&&t.step>=3&&!t.parts&&t.choices.length===3&&Z()<.4;t.walls=s.map((f,x)=>{let g=Ff({z:r-x*(C.esc&&C.esc.kind==="leap"?34:26),choices:f.choices.map(m=>({id:m.id,he:m.he,label:m.label,right:m.right})),prompt:x===0?Ch(t):{text:"Piece "+(x+1)},glow:t.glow,gold:a,boss:o,great:x===0&&!(C.esc&&Xf[C.esc.kind])?l:0,shuffle:c,style:C.esc?Xf[C.esc.kind]:void 0,night:!!(C.esc&&C.esc.kind==="night")});return g.G=t,g.part=x,g.magnet=!!t.magnet,g}),t.parts&&t.walls.forEach((f,x)=>{x&&(f.spec.prompt=Ch(t))}),!C.focus&&!C.fix&&!C.place&&C.n>=1&&_.lane===C.lastLane&&r+24<_.z-8&&Mh(r+24,_.lane),C.lastLane=_.lane,t.built="";let h=Pe.items[t.item]&&Pe.items[t.item].kind==="order"?"order":t.kind,u=!C.seenKind[h];C.seenKind[h]=1;let d=(h==="hear"||h==="look")&&tp(t)?te.hearW:te[h];ri(d),(u||C.focus)&&Ht(d),t.prompt&&t.prompt.clip&&Q.clip(t.prompt.clip),cn()}var Jn=[],Ay={near(n){n.part===0&&Ly(n.G)},wait(){let n=document.createElement("div");n.id="go",n.innerHTML=Me.main("Go",'data-m3="go"'),document.getElementById("go")||Rn.appendChild(n),ri(te.focusGo)},go(){let n=document.getElementById("go");n&&n.remove()},right(n,e){let t=n.G;if(C){if(t.built=(t.built||"")+(t.parts?(t.built&&Pe.items[t.item].kind==="order"?" ":"")+String(e.c.he||"").replace("\u25CC",""):""),t.parts&&Ny(t.built),t.parts&&n.part<t.walls.length-1){Q.chime();return}if(t.answered){Jn.push({k:"through",item:t.item}),Q.chime(),on("\u2714\uFE0F "+te.gotThrough),C.lastMiss=!0,ri(""),_l(),lp(!0,!0);return}qf(t,!0,n.helped,e.c.id,n)}},wrong(n,e){let t=n.G;C&&(C.combo=0,M.ride&&(M.ride=!1,on("\u{1F42A} "+te.rideMiss)),C.stormOn&&(M.storm=Math.min(.97,M.storm+.3)),t.answered?(on("\u{1F616} "+te.blocked),C.stormOn&&(M.storm=Math.min(.97,M.storm+.08))):qf(t,!1,!1,e.c.id,n),n.style==="ledges"?on("\u{1F4A6} "+te.splash):n.style==="flags"&&on("\u{1F3DC}\uFE0F "+te.sandSlow),ri(te.findRight),cn())},bump(n,e){if(n.style==="ledges"){on("\u{1F4A6} "+te.splash);return}e?on("\u{1F616} "+te.blocked):(ri(te.pickOne),on(te.pickOne),Ht(te.pickOne))},up(n){n&&n.tried&&Jn.push({k:"shut",item:n.G&&n.G.item,shut:!!n.tried.shut,cleared:n.cleared})},orb(){C&&(C.pts++,cn())},rock(n){C&&(n==="jump"||n==="smash"?(C.pts+=n==="smash"?1:2,cn()):C.stormOn&&(M.storm=Math.min(.97,M.storm+.1)))},chest(n){C&&(n.right?(C.pts+=5,on("\u{1F381} "+te.chestRight)):on("\u{1F381} "+te.chestWrong),ri(""),cn())},camp(){C&&!C.ended&&M.camp&&!M.ended&&(M.ended=!0,hp())}};function qf(n,e,t,i,s){n.answered=!0,Jn.push({k:"answer",item:n.item,ok:e,helped:!!t,n:C.n});let r=C.src.answer(n,e,Date.now(),!!t&&!C.place,i);if(r&&r.ev&&!C.place?Wf(n,r.ev):C.place&&!t&&Wf(n,{id:n.item,ok:e,first:e}),C.n++,e&&C.okN++,n.phase==="boss"&&e&&C.seals++,e){C.combo++,C.best=Math.max(C.best,C.combo),M.streak=C.combo,C.pts+=1+(M.ride?1:0),Q.hit(C.combo),M.gold=Math.max(M.gold,.12),C.stormOn&&(M.storm=Math.max(0,M.storm-.24-Math.min(.1,C.combo*.01))),s&&s.quick&&!t&&!C.place&&(C.pts++,on("\u26A1 "+te.quick));let a=Pe.items[n.item];!C.place&&a.kind!=="order"&&Uy(a.he),a.clip&&n.kind!=="hear"&&Q.clip(a.clip),!C.place&&n.isNew&&(Iy(te.freedSound,a.kind==="order"?"":a.he),C.learned.indexOf(n.item)<0&&C.learned.push(n.item)),!M.ride&&!C.focus&&!C.fix&&!C.place&&C.combo>=4&&C.combo%4===0&&(M.ride=!0,M.rideCheer=1.2,on("\u{1F42A} "+te.ride),Q.fanfare(),C.stormOn&&(M.storm=Math.max(0,M.storm-.2))),!C.focus&&!C.fix&&!C.place&&C.combo>=3&&!C.esc&&Z()<.35&&(C.chestDue=!0),Dy(C.combo)}else M.streak=0,C.combo=0,C.missed.indexOf(n.item)<0&&C.missed.length<4&&C.missed.push(n.item),r&&r.card&&!C.place&&setTimeout(()=>{C&&!C.ended&&Oy(r.card,n,(n.choices||[]).find(a=>a.id===i))},1150);Oi(),cn(),e&&(ri(""),_l(),lp(e,!1))}function lp(n,e){if(!C)return;let t=C.esc?rp[C.esc.kind]||34:62;if(C.esc&&!e?(C.esc.done++,n&&C.esc.ok++):C.esc&&e&&C.esc.done++,C.esc&&C.esc.kind==="chase"&&pf(!0),C.esc&&C.esc.done>=C.esc.need){let s=C.esc;C.esc=null,C.escDone=!0,wy(s),t=s.kind==="chase"?84:70}C.chestDue&&!C.esc?(C.chestDue=!1,Ry(_.z-30)&&(t=82)):!C.focus&&!C.place&&!C.esc&&!(C.n===1&&!C.herd&&!C.fix&&!C.daily)&&Z()<.7&&Bf(_.z-16);let i=!C.focus&&!C.place&&!C.fix&&!C.esc&&!C.daily;if(i&&C.n===1&&!C.herd&&(C.herd=Tf()))setTimeout(()=>{C&&!C.ended&&(on("\u{1F98C} "+te.herd),Ht(te.herd))},2300),Jn.push({k:"herd"});else if(i&&C.n===2&&!C.hawk){let s=(_.lane+1+Math.floor(Z()*2))%3;if(C.hawk=Af(s)){setTimeout(()=>{C&&!C.ended&&on("\u{1F985} "+te.hawk)},1100),Ht(te.hawk),Jn.push({k:"hawk",lane:s}),cn(),yr(t+18);return}}!C.focus&&!C.place&&!C.fix&&!C.esc&&!O.reduce&&Z()<.55&&t<80&&Mh(_.z-36,Math.floor(Z()*3)),cn(),yr(t)}function Ry(n){let e=Pe.level(C.lid),t=(e?e.items:[]).concat(Pe.order).filter((a,o,l)=>l.indexOf(a)===o&&lt.met(O.p,a)&&lt.reachable(C.lid,a)&&["letter","syl","word"].indexOf(Pe.items[a].kind)>=0);if(!t.length)return!1;let i=t[Math.floor(Z()*Math.min(t.length,12))],s=lt.gate(O.p,C.lid,i,3,{kind:"hear"});if(!s.choices||s.choices.length<3||!lt.fair(s))return!1;zf(n,lt.shuffle(s.choices,Math.random).map(a=>({he:Pe.items[a.id].he,right:!!a.right})));let r=s.prompt&&s.prompt.text||Pe.items[i].name;return ri("\u{1F381} "+te.chestRead+" "+r+"!"),s.prompt&&s.prompt.clip&&Q.clip(s.prompt.clip),!0}function Cy(){if(M.ride){M.ride=!1,M.storm=.35,on("\u{1F42A} The camel outran the storm!"),cn();return}let n=Math.min(C.pts,5);C.pts-=n,M.storm=.3,C.combo=0,M.streak=0,_.stumble=1.1,_.speed*=.3,Xn(.4),Q.rumble(),Q.whoosh(),on("\u{1F32A}\uFE0F "+(n?te.stormBlew.replace("{n}",n):te.stormHit)),cn()}var Py={W1:"gate",W2:"gate",W3:"gate",W4:"lantern",W5:"water",W6:"camp"};function cp(){if(!C||C.arriving)return;C.arriving=!0,_l(),ri("");let n=Pe.level(C.lid),e=n&&n.boss&&!C.focus&&C.seals>=1,t=(e||ln.finale)&&!C.place&&!C.fix&&!C.daily?Py[C.wid]:"";if(!t)return bh(_.z-46,Pe,pl(),Ts());ln.finale=!1,M.walls.forEach(r=>{r.cleared||(r.cleared=!0,r.grp.visible=!1)});let i=Mr(C.wid),s=C;Jn.push({k:"finale",kind:t,ev:"start"}),Q.windOff(),M.storm=0,If(t,{great:+C.wid.slice(1),friend:i.who,D:Pe,crowd:is(),reduce:O.reduce,say:r=>{let a=r==="friend"?te.freedFriend.replace("{f}",i.name||""):te[r];a&&(Ma(a,1),Ht(a))},join:()=>{i.who&&xa(is().filter(r=>r!==i.who).concat(i.who))}},()=>{Jn.push({k:"finale",kind:t,ev:"end"}),C===s&&(t==="camp"?(M.ended=!0,hp()):bh(_.z-40,Pe,pl(),Ts()))})}function hp(){let n=C;if(!n)return;if(M.mode="end",M.on=!1,M.endT=0,M.gold=.9,Q.fanfare(),Q.windOff(),_l(),ri(""),n.place){n.src.finish(),Oi();let v=lt.current(O.p);setTimeout(()=>{$n('<div class="m3-scr"><div class="m3-card"><p class="m3-line">'+We(te.placed)+'</p><div class="m3-row">'+Me.pill("subj",ya(va(v)).name+" \xB7 "+Pe.level(v).title)+'</div><div class="m3-row">'+(gi(v)?Me.main(ws.start||"Start",'data-m3="play"'):"")+Me.quiet("\u{1F30D} Worlds",'data-m3="worlds"')+"</div></div>"+oi()+"</div>","placed"),Ht(te.placed)},1500),C=null;return}let e=n.src.finish(Date.now()),t=O.p.lt||0;O.p.lt=Math.min(99999,t+n.pts),O.p.bs=O.p.bs||{};let i=!e.daily&&!e.fix&&n.best>=3&&n.best>(O.p.bs[n.lid]|0);i&&(O.p.bs[n.lid]=n.best);let s=Pe.level(n.lid),r=O.p.wc||"",a=!!(s&&s.boss&&(n.focus?e.stars>=2:n.seals>=1));a&&r.indexOf(s.world)<0&&(O.p.wc=r+s.world);let o=Pe.trails.filter(v=>v.at>t&&v.at<=O.p.lt).pop();o&&(O.p.tr=o.id),Oi(),ai({t:"done",lv:n.lid,stars:e.stars,w:n.wid}),C=null;let l=e.stars||0,c=v=>Pe.items[v].kind==="order"?Pe.items[v].tiles[0]+" \u2026":Pe.items[v].he,h=n.learned.filter((v,y,A)=>A.indexOf(v)===y&&A.findIndex(I=>c(I)===c(v))===y).slice(0,6),u=Mr(s.world),d=a?Pe.worlds[Pe.worlds.map(v=>v.id).indexOf(s.world)+1]:null;a&&u.who&&xa(is());let f=Ms("dash-stars",[0,0,512,512]),x=f&&Ms("dash-stars",[512,0,512,512]),g=l?'<div class="m3-stars" aria-label="'+l+' stars">'+[0,1,2].map(v=>'<i class="'+(v<l?"":"off")+'" style="animation-delay:'+(.3+v*.4)+"s"+(f?";background-image:url("+(v<l?f:x)+")":"")+'">'+(f?"":"\u2B50")+"</i>").join("")+"</div>":"",m=Pe.level(n.lid).items,p=m.filter(v=>lt.met(O.p,v)).length;setTimeout(()=>{$n('<div class="m3-scr m3-end"><div class="m3-card"><h2 class="m3-h">'+We(e.daily?te.daily+" done!":e.fix?te.fix:te.end)+"</h2>"+g+(e.fix?'<p class="m3-line">\u{1F6E0}\uFE0F '+(e.fixed.length?We(te.fixDone)+" "+e.fixed.map(v=>Ih(Pe.items[v].kind==="order"?Pe.items[v].tiles[0]:Pe.items[v].he)).join(" ")+"!":We(te.fixMore))+"</p>":"")+(!l&&!e.fix&&!e.daily?'<p class="m3-line">'+We(p<m.length?"You met "+p+" of "+m.length+" here! "+te.notYet:"All "+m.length+" met! Come back tomorrow to make them strong.")+"</p>":"")+'<div class="m3-row">'+(l?Me.pill("rank",Dh(l)):"")+Me.pill("subj",e.daily?te.daily:Pe.level(n.lid).title)+Me.pill("rank","\u2728 +"+n.pts+" light")+Me.pill("prog","\u2728 "+O.p.lt+" in all")+(i?Me.pill("now",te.record):"")+(n.best>=2?Me.pill("subj","Best streak "+n.best):"")+"</div>"+(a?'<p class="m3-line m3-unlock">\u{1F3C6} '+We(te.worldDone)+'</p><p class="m3-line m3-unlock">'+(u.who?'<img class="m3-friend" alt="" src="'+Oh(u.who)+'">':"")+We(u.who?te.freedFriend.replace("{f}",u.name):te.foundThing.replace("{t}",u.thing))+"</p>"+(d?'<p class="m3-line">Next: '+We(d.name)+"</p>":""):"")+(Ts()&&Fh()>=Ts().cost?'<p class="m3-line m3-unlock">\u26FA '+We(te.campEnd)+": "+We(Ts().name)+"!</p>":"")+(is().length&&!a?'<p class="m3-line">Your caravan: '+is().map(v=>We(fl[v])).join(", ")+"</p>":"")+(h.length?'<p class="m3-line">Today you freed:</p><div class="m3-row">'+h.map(v=>Me.pill("now",Pe.items[v].kind==="order"?Pe.items[v].tiles[0]+" \u2026":Pe.items[v].he)).join("")+"</div>":"")+(!e.fix&&n.n>=6&&n.okN<.6*n.n&&lt.fixInfo(O.p).n?'<p class="m3-line">'+We(te.fixAsk)+"</p>":"")+'<div class="m3-row">'+Me.main(ws.next||"Next",'data-m3="play"')+Me.quiet("Play again",'data-m3="again" data-id="'+n.lid+'"')+Me.quiet("\u26FA My Camp",'data-m3="camp"')+(!e.fix&&n.n>=6&&n.okN<.6*n.n&&lt.fixInfo(O.p).n?Me.quiet("\u{1F6E0}\uFE0F "+te.fix,'data-m3="fix"'):"")+Me.quiet("\u{1F30D} Worlds",'data-m3="worlds"')+Me.quiet(ws.close||"Close",'data-m3="close"')+"</div></div>"+oi()+"</div>","end"),Rn.querySelectorAll(".m3-row .tlk-pill").forEach(v=>{/[֐-׿]/.test(v.textContent)&&(v.classList.add("he"),v.dir="rtl")}),Ht(te.end);for(let v=0;v<l;v++)setTimeout(()=>{O.screen==="end"&&Q.hit(v*3)},380+v*420)},3200)}function up(){return'<div id="hud"></div><div id="find" hidden></div><div id="tip" hidden></div><div id="praise"></div>'+oi(!0)}function cn(){let n=document.getElementById("hud");if(!n||!C)return;let e=Pe.level(C.lid),t=Math.round(M.storm*5),i=C.combo%4;n.innerHTML='<div class="m3-hl">'+Me.pill("subj",C.place?"Finding your spot":C.daily?"\u{1F525} "+te.daily:C.fix?"\u{1F6E0}\uFE0F "+te.fix:e.title)+(C.phase&&C.phase!=="Run"&&!C.daily?Me.pill("now",C.phase):"")+(C.phase===te.boss?Me.pill("prog","Seals "+C.seals+" of 7"):"")+(M.ride?Me.pill("now","\u{1F42A} Riding!"):!C.focus&&!C.fix&&!C.place?'<span class="tlk-pill tlk-prog" aria-label="Camel: '+i+' of 4">\u{1F42A} '+"\u25CF".repeat(i)+'<span style="opacity:.35">'+"\u25CF".repeat(4-i)+"</span></span>":"")+'</div><div class="m3-hr">'+(C.stormOn&&C.n>0?'<span class="tlk-pill tlk-prog" aria-label="The storm: '+t+' of 5">\u{1F32A}\uFE0F '+"\u25CF".repeat(t)+'<span style="opacity:.35">'+"\u25CF".repeat(5-t)+"</span></span>":"")+(C.place?"":C.n>=C.total?Me.pill("now","Bonus gate "+(C.n-C.total+1)):Me.pill("prog",C.n+1+" of "+Math.max(1,C.total)))+'<span id="m3-light" class="tlk-pill tlk-rank">\u2728 '+C.pts+"</span></div>"}function Ly(n){let e=document.getElementById("find");if(!e)return;let t=Ch(n);e.innerHTML="<small>"+We(n.kind==="mean"?"What does it mean?":n.kind==="rule"?"Which group?":n.kind==="name"?"What does it say?":n.kind==="build"?"Build it":"Find the door")+"</small>"+(t.he?'<b class="he" dir="rtl">'+We(t.he)+"</b>":"<b>"+We(t.text)+"</b>"),e.hidden=!1}function _l(){let n=document.getElementById("find");n&&(n.hidden=!0)}function ri(n){let e=document.getElementById("tip");if(e){if(!n){e.hidden=!0;return}e.textContent=n,e.hidden=!1}}function on(n){let e=document.createElement("div");e.className="m3-pop",e.textContent=n,e.style.marginBottom=Rn.querySelectorAll(".m3-pop").length*48+"px",Rn.appendChild(e),setTimeout(()=>e.remove(),1500)}function Iy(n,e){let t=document.createElement("div");t.className="m3-pop",t.innerHTML=We(n)+(e?" "+Ih(e):"")+"!",t.style.marginBottom=Rn.querySelectorAll(".m3-pop").length*48+"px",Rn.appendChild(t),setTimeout(()=>t.remove(),1700)}function Dy(n){let e=document.getElementById("praise");e&&(e.textContent=["","Yes!","Great!","On fire!","Amazing!","Unstoppable!"][Math.min(n,5)],e.classList.remove("pop"),e.offsetWidth,e.classList.add("pop"))}function Ma(n,e){let t=document.createElement("div");t.className="m3-banner"+(e?" big":""),t.textContent=n,Rn.appendChild(t),setTimeout(()=>t.remove(),2600)}function Uy(n){let e=document.createElement("div");e.className="m3-fly he",e.dir="rtl",e.textContent=n,e.style.left="50%",e.style.top="45%",Rn.appendChild(e);let t=document.getElementById("m3-light"),i=t&&t.getBoundingClientRect();requestAnimationFrame(()=>{e.style.transform=i?"translate("+(i.left+i.width/2-innerWidth/2)+"px,"+(i.top-innerHeight*.45)+"px) scale(.4)":"",e.style.opacity="0.2"}),setTimeout(()=>e.remove(),800)}function Ny(n){let e=document.getElementById("built");e||(e=document.createElement("div"),e.id="built",e.className="he",e.dir="rtl",Rn.appendChild(e)),e.textContent=n,setTimeout(()=>{C&&C.cur&&C.cur.answered&&e.remove()},1800)}function Oy(n,e,t){Jn.push({k:"howto",item:n.item});let i=document.getElementById("howto");i&&i.remove(),M.paused=!0;let s=document.createElement("div");s.id="howto",s.className="m3-card m3-tablet",s.setAttribute("role","dialog");let r=String(n.he||"").replace(/[֑-ׇ]/g,""),a=String(n.he||"").indexOf(" \xB7 ")>0?n.he.split(" \xB7 "):null,o=r.replace(/[^א-ת]/g,"").length>9;s.innerHTML=Me.pill("now","How to do it")+(a?'<ol class="m3-order he" dir="rtl">'+a.map(c=>"<li>"+We(c)+"</li>").join("")+"</ol>":o?'<p class="m3-hhe he" dir="rtl">'+We(n.he)+"</p>":'<canvas width="'+(r.length>3?384:220)+'" height="200"></canvas>')+(t&&(t.he||t.label)?'<p class="m3-line m3-picked">You ran to '+(t.he?Ih(t.he):We(t.label))+".</p>":"")+"<small>"+We(te.again)+'</small><p class="m3-line"><b>'+We(n.line)+"</b></p>"+Me.main(ws.tryAgain||"Try again",'data-m3="howto"'),Rn.appendChild(s);let l=s.querySelector("canvas");l&&Fy(l,n),n.clip?Q.clip(n.clip):Ht(n.line);try{s.querySelector(".tlk-main").focus({preventScroll:!0})}catch{}}function Fy(n,e){let t=n.getContext("2d"),i=n.width,s=n.height,r=Math.round(s*.62);t.textAlign="center",t.direction="rtl",t.font="700 "+r+"px MD3Heb, serif";let a=t.measureText(e.he).width;a>i*.92&&(r=Math.max(12,Math.floor(r*i*.92/a)),t.font="700 "+r+"px MD3Heb, serif");let o=t.measureText(e.he),l=i/2-o.actualBoundingBoxLeft,c=i/2+o.actualBoundingBoxRight,h=s*.72,u=h-o.actualBoundingBoxAscent,d=h+o.actualBoundingBoxDescent;if(e.spot){let f=c-e.spot[0]*(c-l),x=u+e.spot[1]*(d-u),g=t.createRadialGradient(f,x,2,f,x,i*.2);g.addColorStop(0,"rgba(255,200,50,.95)"),g.addColorStop(1,"rgba(255,200,50,0)"),t.fillStyle=g,t.fillRect(0,0,i,s)}t.fillStyle="#3B1F0A",t.fillText(e.he,i/2,h)}document.addEventListener("pointerdown",()=>{O.acted=!0},!0);document.addEventListener("keydown",()=>{O.acted=!0},!0);Rn.addEventListener("click",n=>{let e=n.target.closest&&n.target.closest("[data-m3]");if(!e||e.disabled)return;Q.init(),Q.resume(),Q.click();let t=e.getAttribute("data-m3");if(t==="snd"){O.sound=!O.sound,Q.mute(!O.sound),$f(),ai({t:"sound",on:O.sound});return}if(t==="rn")return O.rn=e.getAttribute("data-id"),O.p.rn=O.rn,O.p.r0||(O.p.r0=O.rn),Oi(),lh(["dash-ride-"+O.rn]),cl(O.rn,Pe),Fi();if(t==="play")return ns.clear(),O.p.pl||O.stand?gl(lt.current(O.p)):By();if(t==="place")return sp();if(t==="worlds")return zh();if(t==="camp")return Ah();if(t==="build")return xy();if(t==="world")return Qf(e.getAttribute("data-id"));if(t==="lv"||t==="again"){let i=e.getAttribute("data-id");return!lt.open(O.p,i)||!gi(i)?void 0:(O.p.cur=i,Oi(),ns.clear(),gl(i))}if(t==="back")return Fi();if(t==="calm")return O.focus=!O.focus,O.p.fm=O.focus?1:0,Oi(),Fi();if(t==="fix")return ns.clear(),np();if(t==="daily")return ns.clear(),ip();if(t==="story"){let i=O.storyGo;O.storyGo=null,i&&i();return}if(t==="next"){O.meetNext&&O.meetNext();return}if(t==="hearit"){Q.clip(e.getAttribute("data-clip"));return}if(t==="howto"){let i=document.getElementById("howto");i&&i.remove(),M.paused=!1;return}if(t==="go"){Zn(0);return}if(t==="close")return ai({t:"close"})});function By(){$n('<div class="m3-scr"><div class="m3-card"><p class="m3-line">'+We(te.place)+'</p><div class="m3-row">'+Me.main(ws.start||"Start",'data-m3="place"')+"</div></div>"+oi()+"</div>","placeintro"),Ht(te.place)}document.addEventListener("keydown",n=>{Q.init(),Q.resume();let e=n.key;if(e==="Escape"){n.preventDefault(),ai({t:"close"});return}O.screen!=="run"||M.paused||(e==="ArrowLeft"||e==="a"||e==="A"?(n.preventDefault(),Zn(-1)):e==="ArrowRight"||e==="d"||e==="D"?(n.preventDefault(),Zn(1)):(e==="ArrowUp"||e==="w"||e==="W"||e===" ")&&(n.preventDefault(),Zn(0)))});var Ss=null;Lh.addEventListener("pointerdown",n=>{Q.init(),Q.resume(),O.touch=n.pointerType==="touch",Ss={x:n.clientX,y:n.clientY,t:Date.now()}});Lh.addEventListener("pointerup",n=>{if(!Ss||O.screen!=="run"||M.paused){Ss=null;return}let e=n.clientX-Ss.x,t=n.clientY-Ss.y,i=Date.now()-Ss.t;if(Ss=null,Math.abs(e)>40&&Math.abs(e)>Math.abs(t))return Zn(e>0?1:-1);if(t<-40)return Zn(0);if(i<500&&Math.abs(e)<15&&Math.abs(t)<15){let s=n.clientX<innerWidth/3?-1:n.clientX>innerWidth*2/3?1:0;Zn(s)}});var Yf=performance.now(),hl=0,Sh=0,wh=0,Th=0,ln={fixed:!1,steps:1,auto:null,autoPlan:"",moment:"",finale:!1};function ul(n){requestAnimationFrame(ul);let e=Math.min(.05,(n-Yf)/1e3);Yf=n,ln.fixed&&(e=1/60),hl+=(n-(ul.p||n))/1e3,ul.p=n,Sh++,hl>1&&(St.fps=Sh/hl,hl=0,Sh=0,ln.fixed||(St.fps<45?++wh>1&&(wh=0,St.scale>.8?(St.scale=Math.max(.75,St.scale-.15),la()):St.q>0&&tl(St.q-1)):wh=0,St.fps>58&&St.q<2?++Th>6&&(Th=0,tl(St.q+1)):Th=0)),M.slowT>0?(M.slowT-=e,M.timeScale=Zf(M.timeScale,.3,1-Math.exp(-e*10))):M.timeScale=Zf(M.timeScale,1,1-Math.exp(-e*4));let t=e*M.timeScale,i=ln.steps;for(let s=0;s<i;s++)Hy(),Gf(t),zy(t);Vf(t*i,e*i),Ci.render(e)}var Zf=(n,e,t)=>n+(e-n)*t;function zy(n){if(!C||C.ended||M.paused||M.mode!=="run"){M.mode!=="run"&&Q.windOff();return}if(M.night>.5&&Math.random()<n*.8&&Q.cricket(),C.stormOn&&C.n>0&&C.phase!==te.gold&&C.phase!==te.boss&&!M.ended&&!C.arriving&&!(C.esc&&C.esc.kind!=="storm")){M.storm=Math.min(1,M.storm+n*(C.esc?.05:.035)),M.storm>=1&&Cy();let t=Math.round(M.storm*5);t!==C.sk&&(C.sk=t,cn())}if(Q.wind(C.stormOn?M.storm:.1),pn.on){let t=_.z+(_.fall>0?6:2.6);pn.z=t>pn.z?t:Math.max(t,pn.z-n*18),Math.random()<n*2.5&&(Q.creak(),Math.random()<.4&&Q.thud()),!O.reduce&&Math.random()<n*3&&Xn(.12)}let e=Ni();if(e&&e.G&&!e.quick&&!C.focus){let t=_.z-(e.z+ut/2),i=e.doors.find(s=>s.right);t>28&&t<34&&i&&_.lane===i.lane&&e.part===0&&!e.spec.shuffle&&(e.quick=1)}C.combo&&C.combo%5===0&&C.slowAt!==C.combo&&!O.reduce&&!C.focus&&(C.slowAt=C.combo,M.slowT=.9)}function Hy(){if(!ln.auto||!M.on||M.paused||_.fall>0){if(ln.auto&&M.paused){let i=document.getElementById("howto");i&&(i.remove(),M.paused=!1)}return}let n=Ni(),e=null;if(n&&n.z>_.z-40){let i=n.G,s=i?C&&C.n:0,r=ln.autoPlan[s]||"R",a=n.doors.find(o=>o.right);if(r==="W"&&!i.answered){let o=n.doors.find(l=>!l.right);e=o?o.lane:a.lane}else e=a?a.lane:1;M.wait&&Zn(0)}else{let i=M.chests.find(s=>!s.done&&s.z<_.z&&s.z>_.z-30&&s.c.right);if(i)e=i.lane;else{let s=M.orbs.find(r=>!r.got&&r.z<_.z-3&&r.z>_.z-26);s&&(e=s.x<-Mn/2?0:s.x>Mn/2?2:1)}}let t=M.rocks.find(i=>!i.hit&&i.z<_.z-1&&i.z>_.z-6&&Math.abs(i.x-_.x)<1.2);t&&!_.air&&t.z>_.z-4.4&&Zn(0),e!=null&&_.lock<0&&(e<_.lane?Zn(-1):e>_.lane&&Zn(1))}addEventListener("resize",()=>{Dn&&la()});window.MD3={S:O,R:M,P:_,T:te,V:St,events:()=>Rf(),get RC(){return C},D:Pe,LE:lt,title:Fi,worlds:zh,levels:Qf,startLevel:gl,startFix:np,startDaily:ip,startPlace:sp,meetNext:()=>O.meetNext&&O.meetNext(),auto(n,e){ln.auto=n,ln.autoPlan=e||""},fixed(n,e){ln.fixed=!!n,ln.steps=e||1},quality:n=>tl(n),ride(){M.ride=!0,C&&(C.combo=4,cn())},storm(n){M.storm=n},escape(){C&&(C.n=Math.max(C.n,Math.floor(C.total*.45)),C.total=Math.max(C.total,8))},moment(n){ln.moment=n||""},finale(){ln.finale=!0,C&&!C.arriving&&(C.src.next=()=>null,cp())},wall:()=>Ni(),log:Jn,lowres(n){St.scale=n?.3:Math.min(window.devicePixelRatio||1,1.25),la()},screen:()=>O.screen,info:()=>JSON.stringify(Dn.info.render)};})();
