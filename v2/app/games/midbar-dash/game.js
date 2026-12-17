/* Midbar Dash (2.0), built by v2/games-src/midbar-dash/build.js (do not edit here). Includes three.js 0.160.0 (MIT, vendor/three-LICENSE.txt). */
(()=>{var sh="160";var zp=0,au=1,Bp=2;var ko=1,Ho=2,Ai=3,Qi=0,Ln=1,Rt=2;var di=0,$i=1,Ht=2,ou=3,lu=4,kp=5,gs=100,Hp=101,Gp=102,cu=103,hu=104,Vp=200,Wp=201,Xp=202,qp=203,pc=204,mc=205,Yp=206,Zp=207,$p=208,Jp=209,Kp=210,jp=211,Qp=212,em=213,tm=214,nm=0,im=1,sm=2,ao=3,rm=4,am=5,om=6,lm=7,Go=0,cm=1,hm=2,Ji=0,um=1,fm=2,dm=3,pm=4,mm=5,gm=6;var Ff=300,ir=301,sr=302,gc=303,xc=304,Vo=306,In=1e3,ii=1001,_c=1002,wn=1003,uu=1004;var Ll=1005;var Vn=1006,xm=1007;var Vr=1008;var Ki=1009,_m=1010,vm=1011,rh=1012,zf=1013,Yi=1014,Zi=1015,zn=1016,Bf=1017,kf=1018,vs=1020,ym=1021,si=1023,Mm=1024,bm=1025,ys=1026,rr=1027,Em=1028,Hf=1029,Sm=1030,Gf=1031,Vf=1033,Il=33776,Dl=33777,Ul=33778,Nl=33779,fu=35840,du=35841,pu=35842,mu=35843,Wf=36196,gu=37492,xu=37496,_u=37808,vu=37809,yu=37810,Mu=37811,bu=37812,Eu=37813,Su=37814,wu=37815,Tu=37816,Au=37817,Ru=37818,Cu=37819,Pu=37820,Lu=37821,Ol=36492,Iu=36494,Du=36495,wm=36283,Uu=36284,Nu=36285,Ou=36286;var oo=2300,lo=2301,Fl=2302,Fu=2400,zu=2401,Bu=2402;var Xf=3e3,Ms=3001,Tm=3200,Wo=3201,Xo=0,Am=1,Wn="",Xt="srgb",Li="srgb-linear",ah="display-p3",qo="display-p3-linear",co="linear",bt="srgb",ho="rec709",uo="p3";var Is=7680;var ku=519,Rm=512,Cm=513,Pm=514,qf=515,Lm=516,Im=517,Dm=518,Um=519,vc=35044;var Hu="300 es",yc=1035,Pi=2e3,fo=2001,es=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var zl=Math.PI/180,Mc=180/Math.PI;function ji(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]+"-"+mn[e&255]+mn[e>>8&255]+"-"+mn[e>>16&15|64]+mn[e>>24&255]+"-"+mn[t&63|128]+mn[t>>8&255]+"-"+mn[t>>16&255]+mn[t>>24&255]+mn[i&255]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]).toLowerCase()}function rn(n,e,t){return Math.max(e,Math.min(t,n))}function Nm(n,e){return(n%e+e)%e}function Bl(n,e,t){return(1-t)*n+t*e}function Gu(n){return(n&n-1)===0&&n!==0}function bc(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Ci(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function gt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ae=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(rn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},at=class n{constructor(e,t,i,s,r,a,o,l,h){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,h)}set(e,t,i,s,r,a,o,l,h){let c=this.elements;return c[0]=e,c[1]=s,c[2]=o,c[3]=t,c[4]=r,c[5]=l,c[6]=i,c[7]=a,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],h=i[1],c=i[4],u=i[7],f=i[2],d=i[5],g=i[8],v=s[0],p=s[3],m=s[6],M=s[1],_=s[4],w=s[7],I=s[2],P=s[5],L=s[8];return r[0]=a*v+o*M+l*I,r[3]=a*p+o*_+l*P,r[6]=a*m+o*w+l*L,r[1]=h*v+c*M+u*I,r[4]=h*p+c*_+u*P,r[7]=h*m+c*w+u*L,r[2]=f*v+d*M+g*I,r[5]=f*p+d*_+g*P,r[8]=f*m+d*w+g*L,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],c=e[8];return t*a*c-t*o*h-i*r*c+i*o*l+s*r*h-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],c=e[8],u=c*a-o*h,f=o*l-c*r,d=h*r-a*l,g=t*u+i*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=u*v,e[1]=(s*h-c*i)*v,e[2]=(o*i-s*a)*v,e[3]=f*v,e[4]=(c*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=d*v,e[7]=(i*l-h*t)*v,e[8]=(a*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),h=Math.sin(r);return this.set(i*l,i*h,-i*(l*a+h*o)+a+e,-s*h,s*l,-s*(-h*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(kl.makeScale(e,t)),this}rotate(e){return this.premultiply(kl.makeRotation(-e)),this}translate(e,t){return this.premultiply(kl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},kl=new at;function Yf(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function po(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Om(){let n=po("canvas");return n.style.display="block",n}var Vu={};function Br(n){n in Vu||(Vu[n]=!0,console.warn(n))}var Wu=new at().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Xu=new at().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Ia={[Li]:{transfer:co,primaries:ho,toReference:n=>n,fromReference:n=>n},[Xt]:{transfer:bt,primaries:ho,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[qo]:{transfer:co,primaries:uo,toReference:n=>n.applyMatrix3(Xu),fromReference:n=>n.applyMatrix3(Wu)},[ah]:{transfer:bt,primaries:uo,toReference:n=>n.convertSRGBToLinear().applyMatrix3(Xu),fromReference:n=>n.applyMatrix3(Wu).convertLinearToSRGB()}},Fm=new Set([Li,qo]),mt={enabled:!0,_workingColorSpace:Li,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!Fm.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;let i=Ia[e].toReference,s=Ia[t].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return Ia[n].primaries},getTransfer:function(n){return n===Wn?co:Ia[n].transfer}};function tr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Hl(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ds,mo=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ds===void 0&&(Ds=po("canvas")),Ds.width=e.width,Ds.height=e.height;let i=Ds.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Ds}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=po("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=tr(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(tr(t[i]/255)*255):t[i]=tr(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},zm=0,go=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:zm++}),this.uuid=ji(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Gl(s[a].image)):r.push(Gl(s[a]))}else r=Gl(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Gl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?mo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Bm=0,Xn=class n extends es{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ii,s=ii,r=Vn,a=Vr,o=si,l=Ki,h=n.DEFAULT_ANISOTROPY,c=Wn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bm++}),this.uuid=ji(),this.name="",this.source=new go(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof c=="string"?this.colorSpace=c:(Br("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=c===Ms?Xt:Wn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ff)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case In:e.x=e.x-Math.floor(e.x);break;case ii:e.x=e.x<0?0:1;break;case _c:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case In:e.y=e.y-Math.floor(e.y);break;case ii:e.y=e.y<0?0:1;break;case _c:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Br("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Xt?Ms:Xf}set encoding(e){Br("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Ms?Xt:Wn}};Xn.DEFAULT_IMAGE=null;Xn.DEFAULT_MAPPING=Ff;Xn.DEFAULT_ANISOTROPY=1;var At=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,h=l[0],c=l[4],u=l[8],f=l[1],d=l[5],g=l[9],v=l[2],p=l[6],m=l[10];if(Math.abs(c-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(c+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+p)<.1&&Math.abs(h+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(h+1)/2,w=(d+1)/2,I=(m+1)/2,P=(c+f)/4,L=(u+v)/4,F=(g+p)/4;return _>w&&_>I?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=P/i,r=L/i):w>I?w<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),i=P/s,r=F/s):I<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),i=L/r,s=F/r),this.set(i,s,r,t),this}let M=Math.sqrt((p-g)*(p-g)+(u-v)*(u-v)+(f-c)*(f-c));return Math.abs(M)<.001&&(M=1),this.x=(p-g)/M,this.y=(u-v)/M,this.z=(f-c)/M,this.w=Math.acos((h+d+m-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ec=class extends es{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t);let s={width:e,height:t,depth:1};i.encoding!==void 0&&(Br("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===Ms?Xt:Wn),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new Xn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,t,i=1){(this.width!==e||this.height!==t||this.depth!==i)&&(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new go(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},an=class extends Ec{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},xo=class extends Xn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=wn,this.minFilter=wn,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Sc=class extends Xn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=wn,this.minFilter=wn,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ts=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],h=i[s+1],c=i[s+2],u=i[s+3],f=r[a+0],d=r[a+1],g=r[a+2],v=r[a+3];if(o===0){e[t+0]=l,e[t+1]=h,e[t+2]=c,e[t+3]=u;return}if(o===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=v;return}if(u!==v||l!==f||h!==d||c!==g){let p=1-o,m=l*f+h*d+c*g+u*v,M=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){let I=Math.sqrt(_),P=Math.atan2(I,m*M);p=Math.sin(p*P)/I,o=Math.sin(o*P)/I}let w=o*M;if(l=l*p+f*w,h=h*p+d*w,c=c*p+g*w,u=u*p+v*w,p===1-o){let I=1/Math.sqrt(l*l+h*h+c*c+u*u);l*=I,h*=I,c*=I,u*=I}}e[t]=l,e[t+1]=h,e[t+2]=c,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],h=i[s+2],c=i[s+3],u=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return e[t]=o*g+c*u+l*d-h*f,e[t+1]=l*g+c*f+h*u-o*d,e[t+2]=h*g+c*d+o*f-l*u,e[t+3]=c*g-o*u-l*f-h*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,h=o(i/2),c=o(s/2),u=o(r/2),f=l(i/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*c*u+h*d*g,this._y=h*d*u-f*c*g,this._z=h*c*g+f*d*u,this._w=h*c*u-f*d*g;break;case"YXZ":this._x=f*c*u+h*d*g,this._y=h*d*u-f*c*g,this._z=h*c*g-f*d*u,this._w=h*c*u+f*d*g;break;case"ZXY":this._x=f*c*u-h*d*g,this._y=h*d*u+f*c*g,this._z=h*c*g+f*d*u,this._w=h*c*u-f*d*g;break;case"ZYX":this._x=f*c*u-h*d*g,this._y=h*d*u+f*c*g,this._z=h*c*g-f*d*u,this._w=h*c*u+f*d*g;break;case"YZX":this._x=f*c*u+h*d*g,this._y=h*d*u+f*c*g,this._z=h*c*g-f*d*u,this._w=h*c*u-f*d*g;break;case"XZY":this._x=f*c*u-h*d*g,this._y=h*d*u-f*c*g,this._z=h*c*g+f*d*u,this._w=h*c*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],h=t[2],c=t[6],u=t[10],f=i+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(c-l)*d,this._y=(r-h)*d,this._z=(a-s)*d}else if(i>o&&i>u){let d=2*Math.sqrt(1+i-o-u);this._w=(c-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+h)/d}else if(o>u){let d=2*Math.sqrt(1+o-i-u);this._w=(r-h)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+c)/d}else{let d=2*Math.sqrt(1+u-i-o);this._w=(a-s)/d,this._x=(r+h)/d,this._y=(l+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rn(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,h=t._z,c=t._w;return this._x=i*c+a*o+s*h-r*l,this._y=s*c+a*l+r*o-i*h,this._z=r*c+a*h+i*l-s*o,this._w=a*c-i*o-s*l-r*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-t;return this._w=d*a+t*this._w,this._x=d*i+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let h=Math.sqrt(l),c=Math.atan2(h,o),u=Math.sin((1-t)*c)/h,f=Math.sin(t*c)/h;return this._w=a*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(s),i*Math.sin(r),i*Math.cos(r),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(qu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(qu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,h=2*(a*s-o*i),c=2*(o*t-r*s),u=2*(r*i-a*t);return this.x=t+l*h+a*u-o*c,this.y=i+l*c+o*h-r*u,this.z=s+l*u+r*c-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Vl.copy(this).projectOnVector(e),this.sub(Vl)}reflect(e){return this.sub(Vl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(rn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(t),this.y=i*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Vl=new C,qu=new ts,Ii=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ei.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ei.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ei.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ei):ei.fromBufferAttribute(r,a),ei.applyMatrix4(e.matrixWorld),this.expandByPoint(ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Da.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Da.copy(i.boundingBox)),Da.applyMatrix4(e.matrixWorld),this.union(Da)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,ei),ei.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Cr),Ua.subVectors(this.max,Cr),Us.subVectors(e.a,Cr),Ns.subVectors(e.b,Cr),Os.subVectors(e.c,Cr),Gi.subVectors(Ns,Us),Vi.subVectors(Os,Ns),us.subVectors(Us,Os);let t=[0,-Gi.z,Gi.y,0,-Vi.z,Vi.y,0,-us.z,us.y,Gi.z,0,-Gi.x,Vi.z,0,-Vi.x,us.z,0,-us.x,-Gi.y,Gi.x,0,-Vi.y,Vi.x,0,-us.y,us.x,0];return!Wl(t,Us,Ns,Os,Ua)||(t=[1,0,0,0,1,0,0,0,1],!Wl(t,Us,Ns,Os,Ua))?!1:(Na.crossVectors(Gi,Vi),t=[Na.x,Na.y,Na.z],Wl(t,Us,Ns,Os,Ua))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(bi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},bi=[new C,new C,new C,new C,new C,new C,new C,new C],ei=new C,Da=new Ii,Us=new C,Ns=new C,Os=new C,Gi=new C,Vi=new C,us=new C,Cr=new C,Ua=new C,Na=new C,fs=new C;function Wl(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){fs.fromArray(n,r);let o=s.x*Math.abs(fs.x)+s.y*Math.abs(fs.y)+s.z*Math.abs(fs.z),l=e.dot(fs),h=t.dot(fs),c=i.dot(fs);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}var km=new Ii,Pr=new C,Xl=new C,bs=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):km.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Pr.subVectors(e,this.center);let t=Pr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Pr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Xl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Pr.copy(e.center).add(Xl)),this.expandByPoint(Pr.copy(e.center).sub(Xl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ei=new C,ql=new C,Oa=new C,Wi=new C,Yl=new C,Fa=new C,Zl=new C,wc=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ei)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ei.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ei.copy(this.origin).addScaledVector(this.direction,t),Ei.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){ql.copy(e).add(t).multiplyScalar(.5),Oa.copy(t).sub(e).normalize(),Wi.copy(this.origin).sub(ql);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Oa),o=Wi.dot(this.direction),l=-Wi.dot(Oa),h=Wi.lengthSq(),c=Math.abs(1-a*a),u,f,d,g;if(c>0)if(u=a*l-o,f=a*o-l,g=r*c,u>=0)if(f>=-g)if(f<=g){let v=1/c;u*=v,f*=v,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+h}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+h;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+h;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+h):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+h):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+h);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ql).addScaledVector(Oa,f),d}intersectSphere(e,t){Ei.subVectors(e.center,this.origin);let i=Ei.dot(this.direction),s=Ei.dot(Ei)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,h=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,f=this.origin;return h>=0?(i=(e.min.x-f.x)*h,s=(e.max.x-f.x)*h):(i=(e.max.x-f.x)*h,s=(e.min.x-f.x)*h),c>=0?(r=(e.min.y-f.y)*c,a=(e.max.y-f.y)*c):(r=(e.max.y-f.y)*c,a=(e.min.y-f.y)*c),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ei)!==null}intersectTriangle(e,t,i,s,r){Yl.subVectors(t,e),Fa.subVectors(i,e),Zl.crossVectors(Yl,Fa);let a=this.direction.dot(Zl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Wi.subVectors(this.origin,e);let l=o*this.direction.dot(Fa.crossVectors(Wi,Fa));if(l<0)return null;let h=o*this.direction.dot(Yl.cross(Wi));if(h<0||l+h>a)return null;let c=-o*Wi.dot(Zl);return c<0?null:this.at(c/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ct=class n{constructor(e,t,i,s,r,a,o,l,h,c,u,f,d,g,v,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,h,c,u,f,d,g,v,p)}set(e,t,i,s,r,a,o,l,h,c,u,f,d,g,v,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=h,m[6]=c,m[10]=u,m[14]=f,m[3]=d,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Fs.setFromMatrixColumn(e,0).length(),r=1/Fs.setFromMatrixColumn(e,1).length(),a=1/Fs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),h=Math.sin(s),c=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*c,d=a*u,g=o*c,v=o*u;t[0]=l*c,t[4]=-l*u,t[8]=h,t[1]=d+g*h,t[5]=f-v*h,t[9]=-o*l,t[2]=v-f*h,t[6]=g+d*h,t[10]=a*l}else if(e.order==="YXZ"){let f=l*c,d=l*u,g=h*c,v=h*u;t[0]=f+v*o,t[4]=g*o-d,t[8]=a*h,t[1]=a*u,t[5]=a*c,t[9]=-o,t[2]=d*o-g,t[6]=v+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*c,d=l*u,g=h*c,v=h*u;t[0]=f-v*o,t[4]=-a*u,t[8]=g+d*o,t[1]=d+g*o,t[5]=a*c,t[9]=v-f*o,t[2]=-a*h,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*c,d=a*u,g=o*c,v=o*u;t[0]=l*c,t[4]=g*h-d,t[8]=f*h+v,t[1]=l*u,t[5]=v*h+f,t[9]=d*h-g,t[2]=-h,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,d=a*h,g=o*l,v=o*h;t[0]=l*c,t[4]=v-f*u,t[8]=g*u+d,t[1]=u,t[5]=a*c,t[9]=-o*c,t[2]=-h*c,t[6]=d*u+g,t[10]=f-v*u}else if(e.order==="XZY"){let f=a*l,d=a*h,g=o*l,v=o*h;t[0]=l*c,t[4]=-u,t[8]=h*c,t[1]=f*u+v,t[5]=a*c,t[9]=d*u-g,t[2]=g*u-d,t[6]=o*c,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Hm,e,Gm)}lookAt(e,t,i){let s=this.elements;return On.subVectors(e,t),On.lengthSq()===0&&(On.z=1),On.normalize(),Xi.crossVectors(i,On),Xi.lengthSq()===0&&(Math.abs(i.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),Xi.crossVectors(i,On)),Xi.normalize(),za.crossVectors(On,Xi),s[0]=Xi.x,s[4]=za.x,s[8]=On.x,s[1]=Xi.y,s[5]=za.y,s[9]=On.y,s[2]=Xi.z,s[6]=za.z,s[10]=On.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],h=i[12],c=i[1],u=i[5],f=i[9],d=i[13],g=i[2],v=i[6],p=i[10],m=i[14],M=i[3],_=i[7],w=i[11],I=i[15],P=s[0],L=s[4],F=s[8],b=s[12],T=s[1],V=s[5],Y=s[9],he=s[13],U=s[2],z=s[6],Z=s[10],te=s[14],j=s[3],J=s[7],re=s[11],ce=s[15];return r[0]=a*P+o*T+l*U+h*j,r[4]=a*L+o*V+l*z+h*J,r[8]=a*F+o*Y+l*Z+h*re,r[12]=a*b+o*he+l*te+h*ce,r[1]=c*P+u*T+f*U+d*j,r[5]=c*L+u*V+f*z+d*J,r[9]=c*F+u*Y+f*Z+d*re,r[13]=c*b+u*he+f*te+d*ce,r[2]=g*P+v*T+p*U+m*j,r[6]=g*L+v*V+p*z+m*J,r[10]=g*F+v*Y+p*Z+m*re,r[14]=g*b+v*he+p*te+m*ce,r[3]=M*P+_*T+w*U+I*j,r[7]=M*L+_*V+w*z+I*J,r[11]=M*F+_*Y+w*Z+I*re,r[15]=M*b+_*he+w*te+I*ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],h=e[13],c=e[2],u=e[6],f=e[10],d=e[14],g=e[3],v=e[7],p=e[11],m=e[15];return g*(+r*l*u-s*h*u-r*o*f+i*h*f+s*o*d-i*l*d)+v*(+t*l*d-t*h*f+r*a*f-s*a*d+s*h*c-r*l*c)+p*(+t*h*u-t*o*d-r*a*u+i*a*d+r*o*c-i*h*c)+m*(-s*o*c-t*l*u+t*o*f+s*a*u-i*a*f+i*l*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],c=e[8],u=e[9],f=e[10],d=e[11],g=e[12],v=e[13],p=e[14],m=e[15],M=u*p*h-v*f*h+v*l*d-o*p*d-u*l*m+o*f*m,_=g*f*h-c*p*h-g*l*d+a*p*d+c*l*m-a*f*m,w=c*v*h-g*u*h+g*o*d-a*v*d-c*o*m+a*u*m,I=g*u*l-c*v*l-g*o*f+a*v*f+c*o*p-a*u*p,P=t*M+i*_+s*w+r*I;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/P;return e[0]=M*L,e[1]=(v*f*r-u*p*r-v*s*d+i*p*d+u*s*m-i*f*m)*L,e[2]=(o*p*r-v*l*r+v*s*h-i*p*h-o*s*m+i*l*m)*L,e[3]=(u*l*r-o*f*r-u*s*h+i*f*h+o*s*d-i*l*d)*L,e[4]=_*L,e[5]=(c*p*r-g*f*r+g*s*d-t*p*d-c*s*m+t*f*m)*L,e[6]=(g*l*r-a*p*r-g*s*h+t*p*h+a*s*m-t*l*m)*L,e[7]=(a*f*r-c*l*r+c*s*h-t*f*h-a*s*d+t*l*d)*L,e[8]=w*L,e[9]=(g*u*r-c*v*r-g*i*d+t*v*d+c*i*m-t*u*m)*L,e[10]=(a*v*r-g*o*r+g*i*h-t*v*h-a*i*m+t*o*m)*L,e[11]=(c*o*r-a*u*r-c*i*h+t*u*h+a*i*d-t*o*d)*L,e[12]=I*L,e[13]=(c*v*s-g*u*s+g*i*f-t*v*f-c*i*p+t*u*p)*L,e[14]=(g*o*s-a*v*s-g*i*l+t*v*l+a*i*p-t*o*p)*L,e[15]=(a*u*s-c*o*s+c*i*l-t*u*l-a*i*f+t*o*f)*L,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,h=r*a,c=r*o;return this.set(h*a+i,h*o-s*l,h*l+s*o,0,h*o+s*l,c*o+i,c*l-s*a,0,h*l-s*o,c*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,h=r+r,c=a+a,u=o+o,f=r*h,d=r*c,g=r*u,v=a*c,p=a*u,m=o*u,M=l*h,_=l*c,w=l*u,I=i.x,P=i.y,L=i.z;return s[0]=(1-(v+m))*I,s[1]=(d+w)*I,s[2]=(g-_)*I,s[3]=0,s[4]=(d-w)*P,s[5]=(1-(f+m))*P,s[6]=(p+M)*P,s[7]=0,s[8]=(g+_)*L,s[9]=(p-M)*L,s[10]=(1-(f+v))*L,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Fs.set(s[0],s[1],s[2]).length(),a=Fs.set(s[4],s[5],s[6]).length(),o=Fs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ti.copy(this);let h=1/r,c=1/a,u=1/o;return ti.elements[0]*=h,ti.elements[1]*=h,ti.elements[2]*=h,ti.elements[4]*=c,ti.elements[5]*=c,ti.elements[6]*=c,ti.elements[8]*=u,ti.elements[9]*=u,ti.elements[10]*=u,t.setFromRotationMatrix(ti),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=Pi){let l=this.elements,h=2*r/(t-e),c=2*r/(i-s),u=(t+e)/(t-e),f=(i+s)/(i-s),d,g;if(o===Pi)d=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===fo)d=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=c,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Pi){let l=this.elements,h=1/(t-e),c=1/(i-s),u=1/(a-r),f=(t+e)*h,d=(i+s)*c,g,v;if(o===Pi)g=(a+r)*u,v=-2*u;else if(o===fo)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Fs=new C,ti=new Ct,Hm=new C(0,0,0),Gm=new C(1,1,1),Xi=new C,za=new C,On=new C,Yu=new Ct,Zu=new ts,_o=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],h=s[5],c=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(rn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,h),this._z=0);break;case"YXZ":this._x=Math.asin(-rn(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(rn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-rn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(rn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-rn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Yu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Yu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Zu.setFromEuler(this),this.setFromQuaternion(Zu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_o.DEFAULT_ORDER="XYZ";var vo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Vm=0,$u=new C,zs=new ts,Si=new Ct,Ba=new C,Lr=new C,Wm=new C,Xm=new ts,Ju=new C(1,0,0),Ku=new C(0,1,0),ju=new C(0,0,1),qm={type:"added"},Ym={type:"removed"},en=class n extends es{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vm++}),this.uuid=ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new C,t=new _o,i=new ts,s=new C(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ct},normalMatrix:{value:new at}}),this.matrix=new Ct,this.matrixWorld=new Ct,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return zs.setFromAxisAngle(e,t),this.quaternion.multiply(zs),this}rotateOnWorldAxis(e,t){return zs.setFromAxisAngle(e,t),this.quaternion.premultiply(zs),this}rotateX(e){return this.rotateOnAxis(Ju,e)}rotateY(e){return this.rotateOnAxis(Ku,e)}rotateZ(e){return this.rotateOnAxis(ju,e)}translateOnAxis(e,t){return $u.copy(e).applyQuaternion(this.quaternion),this.position.add($u.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ju,e)}translateY(e){return this.translateOnAxis(Ku,e)}translateZ(e){return this.translateOnAxis(ju,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ba.copy(e):Ba.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(Lr,Ba,this.up):Si.lookAt(Ba,Lr,this.up),this.quaternion.setFromRotationMatrix(Si),s&&(Si.extractRotation(s.matrixWorld),zs.setFromRotationMatrix(Si),this.quaternion.premultiply(zs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(qm)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ym)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Si.multiply(e.parent.matrixWorld)),e.applyMatrix4(Si),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lr,e,Wm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lr,Xm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++){let r=t[i];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let u=l[h];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),h=a(e.textures),c=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),c.length>0&&(i.images=c),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let h in o){let c=o[h];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};en.DEFAULT_UP=new C(0,1,0);en.DEFAULT_MATRIX_AUTO_UPDATE=!0;en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ni=new C,wi=new C,$l=new C,Ti=new C,Bs=new C,ks=new C,Qu=new C,Jl=new C,Kl=new C,jl=new C,ka=!1,_s=class n{constructor(e=new C,t=new C,i=new C){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ni.subVectors(e,t),s.cross(ni);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){ni.subVectors(s,t),wi.subVectors(i,t),$l.subVectors(e,t);let a=ni.dot(ni),o=ni.dot(wi),l=ni.dot($l),h=wi.dot(wi),c=wi.dot($l),u=a*h-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(h*l-o*c)*f,g=(a*c-o*l)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ti)===null?!1:Ti.x>=0&&Ti.y>=0&&Ti.x+Ti.y<=1}static getUV(e,t,i,s,r,a,o,l){return ka===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),ka=!0),this.getInterpolation(e,t,i,s,r,a,o,l)}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Ti)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ti.x),l.addScaledVector(a,Ti.y),l.addScaledVector(o,Ti.z),l)}static isFrontFacing(e,t,i,s){return ni.subVectors(i,t),wi.subVectors(e,t),ni.cross(wi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ni.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),ni.cross(wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,i,s,r){return ka===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),ka=!0),n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Bs.subVectors(s,i),ks.subVectors(r,i),Jl.subVectors(e,i);let l=Bs.dot(Jl),h=ks.dot(Jl);if(l<=0&&h<=0)return t.copy(i);Kl.subVectors(e,s);let c=Bs.dot(Kl),u=ks.dot(Kl);if(c>=0&&u<=c)return t.copy(s);let f=l*u-c*h;if(f<=0&&l>=0&&c<=0)return a=l/(l-c),t.copy(i).addScaledVector(Bs,a);jl.subVectors(e,r);let d=Bs.dot(jl),g=ks.dot(jl);if(g>=0&&d<=g)return t.copy(r);let v=d*h-l*g;if(v<=0&&h>=0&&g<=0)return o=h/(h-g),t.copy(i).addScaledVector(ks,o);let p=c*g-d*u;if(p<=0&&u-c>=0&&d-g>=0)return Qu.subVectors(r,s),o=(u-c)/(u-c+(d-g)),t.copy(s).addScaledVector(Qu,o);let m=1/(p+v+f);return a=v*m,o=f*m,t.copy(i).addScaledVector(Bs,a).addScaledVector(ks,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Zf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qi={h:0,s:0,l:0},Ha={h:0,s:0,l:0};function Ql(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Q=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=mt.workingColorSpace){return this.r=e,this.g=t,this.b=i,mt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=mt.workingColorSpace){if(e=Nm(e,1),t=rn(t,0,1),i=rn(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Ql(a,r,e+1/3),this.g=Ql(a,r,e),this.b=Ql(a,r,e-1/3)}return mt.toWorkingColorSpace(this,s),this}setStyle(e,t=Xt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Xt){let i=Zf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=tr(e.r),this.g=tr(e.g),this.b=tr(e.b),this}copyLinearToSRGB(e){return this.r=Hl(e.r),this.g=Hl(e.g),this.b=Hl(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Xt){return mt.fromWorkingColorSpace(gn.copy(this),e),Math.round(rn(gn.r*255,0,255))*65536+Math.round(rn(gn.g*255,0,255))*256+Math.round(rn(gn.b*255,0,255))}getHexString(e=Xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.fromWorkingColorSpace(gn.copy(this),t);let i=gn.r,s=gn.g,r=gn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,h,c=(o+a)/2;if(o===a)l=0,h=0;else{let u=a-o;switch(h=c<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=h,e.l=c,e}getRGB(e,t=mt.workingColorSpace){return mt.fromWorkingColorSpace(gn.copy(this),t),e.r=gn.r,e.g=gn.g,e.b=gn.b,e}getStyle(e=Xt){mt.fromWorkingColorSpace(gn.copy(this),e);let t=gn.r,i=gn.g,s=gn.b;return e!==Xt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(qi),this.setHSL(qi.h+e,qi.s+t,qi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(qi),e.getHSL(Ha);let i=Bl(qi.h,Ha.h,t),s=Bl(qi.s,Ha.s,t),r=Bl(qi.l,Ha.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gn=new Q;Q.NAMES=Zf;var Zm=0,pi=class extends es{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zm++}),this.uuid=ji(),this.name="",this.type="Material",this.blending=$i,this.side=Qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pc,this.blendDst=mc,this.blendEquation=gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Q(0,0,0),this.blendAlpha=0,this.depthFunc=ao,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ku,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Is,this.stencilZFail=Is,this.stencilZPass=Is,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==$i&&(i.blending=this.blending),this.side!==Qi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==pc&&(i.blendSrc=this.blendSrc),this.blendDst!==mc&&(i.blendDst=this.blendDst),this.blendEquation!==gs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ao&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ku&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Is&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Is&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Is&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},dt=class extends pi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Q(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Go,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Vt=new C,Ga=new ae,qt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=vc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Zi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ga.fromBufferAttribute(this,t),Ga.applyMatrix3(e),this.setXY(t,Ga.x,Ga.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix3(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix4(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyNormalMatrix(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.transformDirection(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Ci(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=gt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ci(t,this.array)),t}setX(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ci(t,this.array)),t}setY(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ci(t,this.array)),t}setZ(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ci(t,this.array)),t}setW(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),i=gt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),i=gt(i,this.array),s=gt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),i=gt(i,this.array),s=gt(s,this.array),r=gt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==vc&&(e.usage=this.usage),e}};var yo=class extends qt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Mo=class extends qt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var it=class extends qt{constructor(e,t,i){super(new Float32Array(e),t,i)}};var $m=0,Gn=new Ct,ec=new en,Hs=new C,Fn=new Ii,Ir=new Ii,Qt=new C,Dt=class n extends es{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$m++}),this.uuid=ji(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Yf(e)?Mo:yo)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new at().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Gn.makeRotationFromQuaternion(e),this.applyMatrix4(Gn),this}rotateX(e){return Gn.makeRotationX(e),this.applyMatrix4(Gn),this}rotateY(e){return Gn.makeRotationY(e),this.applyMatrix4(Gn),this}rotateZ(e){return Gn.makeRotationZ(e),this.applyMatrix4(Gn),this}translate(e,t,i){return Gn.makeTranslation(e,t,i),this.applyMatrix4(Gn),this}scale(e,t,i){return Gn.makeScale(e,t,i),this.applyMatrix4(Gn),this}lookAt(e){return ec.lookAt(e),ec.updateMatrix(),this.applyMatrix4(ec.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hs).negate(),this.translate(Hs.x,Hs.y,Hs.z),this}setFromPoints(e){let t=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new it(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ii);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Fn.setFromBufferAttribute(r),this.morphTargetsRelative?(Qt.addVectors(this.boundingBox.min,Fn.min),this.boundingBox.expandByPoint(Qt),Qt.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(Qt)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new C,1/0);return}if(e){let i=this.boundingSphere.center;if(Fn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ir.setFromBufferAttribute(o),this.morphTargetsRelative?(Qt.addVectors(Fn.min,Ir.min),Fn.expandByPoint(Qt),Qt.addVectors(Fn.max,Ir.max),Fn.expandByPoint(Qt)):(Fn.expandByPoint(Ir.min),Fn.expandByPoint(Ir.max))}Fn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Qt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Qt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)Qt.fromBufferAttribute(o,h),l&&(Hs.fromBufferAttribute(e,h),Qt.add(Hs)),s=Math.max(s,i.distanceToSquared(Qt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.array,s=t.position.array,r=t.normal.array,a=t.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new qt(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,h=[],c=[];for(let T=0;T<o;T++)h[T]=new C,c[T]=new C;let u=new C,f=new C,d=new C,g=new ae,v=new ae,p=new ae,m=new C,M=new C;function _(T,V,Y){u.fromArray(s,T*3),f.fromArray(s,V*3),d.fromArray(s,Y*3),g.fromArray(a,T*2),v.fromArray(a,V*2),p.fromArray(a,Y*2),f.sub(u),d.sub(u),v.sub(g),p.sub(g);let he=1/(v.x*p.y-p.x*v.y);isFinite(he)&&(m.copy(f).multiplyScalar(p.y).addScaledVector(d,-v.y).multiplyScalar(he),M.copy(d).multiplyScalar(v.x).addScaledVector(f,-p.x).multiplyScalar(he),h[T].add(m),h[V].add(m),h[Y].add(m),c[T].add(M),c[V].add(M),c[Y].add(M))}let w=this.groups;w.length===0&&(w=[{start:0,count:i.length}]);for(let T=0,V=w.length;T<V;++T){let Y=w[T],he=Y.start,U=Y.count;for(let z=he,Z=he+U;z<Z;z+=3)_(i[z+0],i[z+1],i[z+2])}let I=new C,P=new C,L=new C,F=new C;function b(T){L.fromArray(r,T*3),F.copy(L);let V=h[T];I.copy(V),I.sub(L.multiplyScalar(L.dot(V))).normalize(),P.crossVectors(F,V);let he=P.dot(c[T])<0?-1:1;l[T*4]=I.x,l[T*4+1]=I.y,l[T*4+2]=I.z,l[T*4+3]=he}for(let T=0,V=w.length;T<V;++T){let Y=w[T],he=Y.start,U=Y.count;for(let z=he,Z=he+U;z<Z;z+=3)b(i[z+0]),b(i[z+1]),b(i[z+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new qt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new C,r=new C,a=new C,o=new C,l=new C,h=new C,c=new C,u=new C;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),v=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,p),c.subVectors(a,r),u.subVectors(s,r),c.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),h.fromBufferAttribute(i,p),o.add(c),l.add(c),h.add(c),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(p,h.x,h.y,h.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),c.subVectors(a,r),u.subVectors(s,r),c.cross(u),i.setXYZ(f+0,c.x,c.y,c.z),i.setXYZ(f+1,c.x,c.y,c.z),i.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Qt.fromBufferAttribute(e,t),Qt.normalize(),e.setXYZ(t,Qt.x,Qt.y,Qt.z)}toNonIndexed(){function e(o,l){let h=o.array,c=o.itemSize,u=o.normalized,f=new h.constructor(l.length*c),d=0,g=0;for(let v=0,p=l.length;v<p;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*c;for(let m=0;m<c;m++)f[g++]=h[d++]}return new qt(f,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],h=e(l,i);t.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let l=[],h=r[o];for(let c=0,u=h.length;c<u;c++){let f=h[c],d=e(f,i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let h=i[l];e.data.attributes[l]=h.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let u=0,f=h.length;u<f;u++){let d=h[u];c.push(d.toJSON(e.data))}c.length>0&&(s[l]=c,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let h in s){let c=s[h];this.setAttribute(h,c.clone(t))}let r=e.morphAttributes;for(let h in r){let c=[],u=r[h];for(let f=0,d=u.length;f<d;f++)c.push(u[f].clone(t));this.morphAttributes[h]=c}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let h=0,c=a.length;h<c;h++){let u=a[h];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ef=new Ct,ds=new wc,Va=new bs,tf=new C,Gs=new C,Vs=new C,Ws=new C,tc=new C,Wa=new C,Xa=new ae,qa=new ae,Ya=new ae,nf=new C,sf=new C,rf=new C,Za=new C,$a=new C,ue=class extends en{constructor(e=new Dt,t=new dt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Wa.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let c=o[l],u=r[l];c!==0&&(tc.fromBufferAttribute(u,e),a?Wa.addScaledVector(tc,c):Wa.addScaledVector(tc.sub(t),c))}t.add(Wa)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Va.copy(i.boundingSphere),Va.applyMatrix4(r),ds.copy(e.ray).recast(e.near),!(Va.containsPoint(ds.origin)===!1&&(ds.intersectSphere(Va,tf)===null||ds.origin.distanceToSquared(tf)>(e.far-e.near)**2))&&(ef.copy(r).invert(),ds.copy(e.ray).applyMatrix4(ef),!(i.boundingBox!==null&&ds.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ds)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let p=f[g],m=a[p.materialIndex],M=Math.max(p.start,d.start),_=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let w=M,I=_;w<I;w+=3){let P=o.getX(w),L=o.getX(w+1),F=o.getX(w+2);s=Ja(this,m,e,i,h,c,u,P,L,F),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let p=g,m=v;p<m;p+=3){let M=o.getX(p),_=o.getX(p+1),w=o.getX(p+2);s=Ja(this,a,e,i,h,c,u,M,_,w),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let p=f[g],m=a[p.materialIndex],M=Math.max(p.start,d.start),_=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let w=M,I=_;w<I;w+=3){let P=w,L=w+1,F=w+2;s=Ja(this,m,e,i,h,c,u,P,L,F),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let p=g,m=v;p<m;p+=3){let M=p,_=p+1,w=p+2;s=Ja(this,a,e,i,h,c,u,M,_,w),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Jm(n,e,t,i,s,r,a,o){let l;if(e.side===Ln?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Qi,o),l===null)return null;$a.copy(o),$a.applyMatrix4(n.matrixWorld);let h=t.ray.origin.distanceTo($a);return h<t.near||h>t.far?null:{distance:h,point:$a.clone(),object:n}}function Ja(n,e,t,i,s,r,a,o,l,h){n.getVertexPosition(o,Gs),n.getVertexPosition(l,Vs),n.getVertexPosition(h,Ws);let c=Jm(n,e,t,i,Gs,Vs,Ws,Za);if(c){s&&(Xa.fromBufferAttribute(s,o),qa.fromBufferAttribute(s,l),Ya.fromBufferAttribute(s,h),c.uv=_s.getInterpolation(Za,Gs,Vs,Ws,Xa,qa,Ya,new ae)),r&&(Xa.fromBufferAttribute(r,o),qa.fromBufferAttribute(r,l),Ya.fromBufferAttribute(r,h),c.uv1=_s.getInterpolation(Za,Gs,Vs,Ws,Xa,qa,Ya,new ae),c.uv2=c.uv1),a&&(nf.fromBufferAttribute(a,o),sf.fromBufferAttribute(a,l),rf.fromBufferAttribute(a,h),c.normal=_s.getInterpolation(Za,Gs,Vs,Ws,nf,sf,rf,new C),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let u={a:o,b:l,c:h,normal:new C,materialIndex:0};_s.getNormal(Gs,Vs,Ws,u.normal),c.face=u}return c}var Et=class n extends Dt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],h=[],c=[],u=[],f=0,d=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new it(h,3)),this.setAttribute("normal",new it(c,3)),this.setAttribute("uv",new it(u,2));function g(v,p,m,M,_,w,I,P,L,F,b){let T=w/L,V=I/F,Y=w/2,he=I/2,U=P/2,z=L+1,Z=F+1,te=0,j=0,J=new C;for(let re=0;re<Z;re++){let ce=re*V-he;for(let Me=0;Me<z;Me++){let q=Me*T-Y;J[v]=q*M,J[p]=ce*_,J[m]=U,h.push(J.x,J.y,J.z),J[v]=0,J[p]=0,J[m]=P>0?1:-1,c.push(J.x,J.y,J.z),u.push(Me/L),u.push(1-re/F),te+=1}}for(let re=0;re<F;re++)for(let ce=0;ce<L;ce++){let Me=f+ce+z*re,q=f+ce+z*(re+1),ne=f+(ce+1)+z*(re+1),ve=f+(ce+1)+z*re;l.push(Me,q,ve),l.push(q,ne,ve),j+=6}o.addGroup(d,j,b),d+=j,f+=te}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ar(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Sn(n){let e={};for(let t=0;t<n.length;t++){let i=ar(n[t]);for(let s in i)e[s]=i[s]}return e}function Km(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function $f(n){return n.getRenderTarget()===null?n.outputColorSpace:mt.workingColorSpace}var fr={clone:ar,merge:Sn},jm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Yt=class extends pi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jm,this.fragmentShader=Qm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ar(e.uniforms),this.uniformsGroups=Km(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},bo=class extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ct,this.projectionMatrix=new Ct,this.projectionMatrixInverse=new Ct,this.coordinateSystem=Pi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},xn=class extends bo{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Mc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(zl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Mc*2*Math.atan(Math.tan(zl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(zl*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/h,s*=a.width/l,i*=a.height/h}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Xs=-90,qs=1,Tc=class extends en{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new xn(Xs,qs,e,t);s.layers=this.layers,this.add(s);let r=new xn(Xs,qs,e,t);r.layers=this.layers,this.add(r);let a=new xn(Xs,qs,e,t);a.layers=this.layers,this.add(a);let o=new xn(Xs,qs,e,t);o.layers=this.layers,this.add(o);let l=new xn(Xs,qs,e,t);l.layers=this.layers,this.add(l);let h=new xn(Xs,qs,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let h of t)this.remove(h);if(e===Pi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===fo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,h,c]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,h),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,s),e.render(t,c),e.setRenderTarget(u,f,d),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Eo=class extends Xn{constructor(e,t,i,s,r,a,o,l,h,c){e=e!==void 0?e:[],t=t!==void 0?t:ir,super(e,t,i,s,r,a,o,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ac=class extends an{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];t.encoding!==void 0&&(Br("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===Ms?Xt:Wn),this.texture=new Eo(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Vn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Et(5,5,5),r=new Yt({name:"CubemapFromEquirect",uniforms:ar(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ln,blending:di});r.uniforms.tEquirect.value=t;let a=new ue(s,r),o=t.minFilter;return t.minFilter===Vr&&(t.minFilter=Vn),new Tc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},nc=new C,e0=new C,t0=new at,Ri=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=nc.subVectors(i,t).cross(e0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(nc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||t0.getNormalMatrix(e),s=this.coplanarPoint(nc).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ps=new bs,Ka=new C,Wr=class{constructor(e=new Ri,t=new Ri,i=new Ri,s=new Ri,r=new Ri,a=new Ri){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Pi){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],h=s[4],c=s[5],u=s[6],f=s[7],d=s[8],g=s[9],v=s[10],p=s[11],m=s[12],M=s[13],_=s[14],w=s[15];if(i[0].setComponents(l-r,f-h,p-d,w-m).normalize(),i[1].setComponents(l+r,f+h,p+d,w+m).normalize(),i[2].setComponents(l+a,f+c,p+g,w+M).normalize(),i[3].setComponents(l-a,f-c,p-g,w-M).normalize(),i[4].setComponents(l-o,f-u,p-v,w-_).normalize(),t===Pi)i[5].setComponents(l+o,f+u,p+v,w+_).normalize();else if(t===fo)i[5].setComponents(o,u,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ps.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ps.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ps)}intersectsSprite(e){return ps.center.set(0,0,0),ps.radius=.7071067811865476,ps.applyMatrix4(e.matrixWorld),this.intersectsSphere(ps)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Ka.x=s.normal.x>0?e.max.x:e.min.x,Ka.y=s.normal.y>0?e.max.y:e.min.y,Ka.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ka)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Jf(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function n0(n,e){let t=e.isWebGL2,i=new WeakMap;function s(h,c){let u=h.array,f=h.usage,d=u.byteLength,g=n.createBuffer();n.bindBuffer(c,g),n.bufferData(c,u,f),h.onUploadCallback();let v;if(u instanceof Float32Array)v=n.FLOAT;else if(u instanceof Uint16Array)if(h.isFloat16BufferAttribute)if(t)v=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else v=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)v=n.SHORT;else if(u instanceof Uint32Array)v=n.UNSIGNED_INT;else if(u instanceof Int32Array)v=n.INT;else if(u instanceof Int8Array)v=n.BYTE;else if(u instanceof Uint8Array)v=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)v=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:v,bytesPerElement:u.BYTES_PER_ELEMENT,version:h.version,size:d}}function r(h,c,u){let f=c.array,d=c._updateRange,g=c.updateRanges;if(n.bindBuffer(u,h),d.count===-1&&g.length===0&&n.bufferSubData(u,0,f),g.length!==0){for(let v=0,p=g.length;v<p;v++){let m=g[v];t?n.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count):n.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f.subarray(m.start,m.start+m.count))}c.clearUpdateRanges()}d.count!==-1&&(t?n.bufferSubData(u,d.offset*f.BYTES_PER_ELEMENT,f,d.offset,d.count):n.bufferSubData(u,d.offset*f.BYTES_PER_ELEMENT,f.subarray(d.offset,d.offset+d.count)),d.count=-1),c.onUploadCallback()}function a(h){return h.isInterleavedBufferAttribute&&(h=h.data),i.get(h)}function o(h){h.isInterleavedBufferAttribute&&(h=h.data);let c=i.get(h);c&&(n.deleteBuffer(c.buffer),i.delete(h))}function l(h,c){if(h.isGLBufferAttribute){let f=i.get(h);(!f||f.version<h.version)&&i.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}h.isInterleavedBufferAttribute&&(h=h.data);let u=i.get(h);if(u===void 0)i.set(h,s(h,c));else if(u.version<h.version){if(u.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,h,c),u.version=h.version}}return{get:a,remove:o,update:l}}var xt=class n extends Dt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),h=o+1,c=l+1,u=e/o,f=t/l,d=[],g=[],v=[],p=[];for(let m=0;m<c;m++){let M=m*f-a;for(let _=0;_<h;_++){let w=_*u-r;g.push(w,-M,0),v.push(0,0,1),p.push(_/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<o;M++){let _=M+h*m,w=M+h*(m+1),I=M+1+h*(m+1),P=M+1+h*m;d.push(_,w,P),d.push(w,I,P)}this.setIndex(d),this.setAttribute("position",new it(g,3)),this.setAttribute("normal",new it(v,3)),this.setAttribute("uv",new it(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},i0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,s0=`#ifdef USE_ALPHAHASH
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
#endif`,r0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,a0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,o0=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,l0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,c0=`#ifdef USE_AOMAP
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
#endif`,h0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,u0=`#ifdef USE_BATCHING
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
#endif`,f0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,d0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,p0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,m0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,g0=`#ifdef USE_IRIDESCENCE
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
#endif`,x0=`#ifdef USE_BUMPMAP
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
#endif`,_0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,v0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,y0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,M0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,b0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,E0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,S0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,w0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,T0=`#define PI 3.141592653589793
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
} // validated`,A0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,R0=`vec3 transformedNormal = objectNormal;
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
#endif`,C0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,P0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,L0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,I0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,D0="gl_FragColor = linearToOutputTexel( gl_FragColor );",U0=`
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
}`,N0=`#ifdef USE_ENVMAP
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
#endif`,O0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,F0=`#ifdef USE_ENVMAP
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
#endif`,z0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,B0=`#ifdef USE_ENVMAP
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
#endif`,k0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,H0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,G0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,V0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,W0=`#ifdef USE_GRADIENTMAP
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
}`,X0=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,q0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Y0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Z0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$0=`uniform bool receiveShadow;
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
#endif`,J0=`#ifdef USE_ENVMAP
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
#endif`,K0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,j0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Q0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tg=`PhysicalMaterial material;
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
#endif`,ng=`struct PhysicalMaterial {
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
}`,ig=`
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
#endif`,sg=`#if defined( RE_IndirectDiffuse )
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
#endif`,rg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ag=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,og=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lg=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,cg=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,hg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ug=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,dg=`#if defined( USE_POINTS_UV )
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
#endif`,pg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gg=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,xg=`#ifdef USE_MORPHNORMALS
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
#endif`,_g=`#ifdef USE_MORPHTARGETS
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
#endif`,vg=`#ifdef USE_MORPHTARGETS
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
#endif`,yg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Mg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,bg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Eg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,wg=`#ifdef USE_NORMALMAP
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
#endif`,Tg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ag=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Pg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ig=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ug=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ng=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Og=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Hg=`float getShadowMask() {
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
}`,Gg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vg=`#ifdef USE_SKINNING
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
#endif`,Wg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xg=`#ifdef USE_SKINNING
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
#endif`,qg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Yg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$g=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jg=`#ifdef USE_TRANSMISSION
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
#endif`,Kg=`#ifdef USE_TRANSMISSION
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
#endif`,jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ex=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,nx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ix=`uniform sampler2D t2D;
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
}`,sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ax=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ox=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lx=`#include <common>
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
}`,cx=`#if DEPTH_PACKING == 3200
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
}`,hx=`#define DISTANCE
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
}`,ux=`#define DISTANCE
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
}`,fx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,px=`uniform float scale;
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
}`,mx=`uniform vec3 diffuse;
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
}`,gx=`#include <common>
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
}`,xx=`uniform vec3 diffuse;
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
}`,_x=`#define LAMBERT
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
}`,vx=`#define LAMBERT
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
}`,yx=`#define MATCAP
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
}`,Mx=`#define MATCAP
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
}`,bx=`#define NORMAL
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
}`,Ex=`#define NORMAL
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
}`,Sx=`#define PHONG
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
}`,wx=`#define PHONG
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
}`,Tx=`#define STANDARD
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
}`,Ax=`#define STANDARD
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
}`,Rx=`#define TOON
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
}`,Cx=`#define TOON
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
}`,Px=`uniform float size;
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
}`,Lx=`uniform vec3 diffuse;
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
}`,Ix=`#include <common>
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
}`,Dx=`uniform vec3 color;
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
}`,Ux=`uniform float rotation;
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
}`,Nx=`uniform vec3 diffuse;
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
}`,Qe={alphahash_fragment:i0,alphahash_pars_fragment:s0,alphamap_fragment:r0,alphamap_pars_fragment:a0,alphatest_fragment:o0,alphatest_pars_fragment:l0,aomap_fragment:c0,aomap_pars_fragment:h0,batching_pars_vertex:u0,batching_vertex:f0,begin_vertex:d0,beginnormal_vertex:p0,bsdfs:m0,iridescence_fragment:g0,bumpmap_pars_fragment:x0,clipping_planes_fragment:_0,clipping_planes_pars_fragment:v0,clipping_planes_pars_vertex:y0,clipping_planes_vertex:M0,color_fragment:b0,color_pars_fragment:E0,color_pars_vertex:S0,color_vertex:w0,common:T0,cube_uv_reflection_fragment:A0,defaultnormal_vertex:R0,displacementmap_pars_vertex:C0,displacementmap_vertex:P0,emissivemap_fragment:L0,emissivemap_pars_fragment:I0,colorspace_fragment:D0,colorspace_pars_fragment:U0,envmap_fragment:N0,envmap_common_pars_fragment:O0,envmap_pars_fragment:F0,envmap_pars_vertex:z0,envmap_physical_pars_fragment:J0,envmap_vertex:B0,fog_vertex:k0,fog_pars_vertex:H0,fog_fragment:G0,fog_pars_fragment:V0,gradientmap_pars_fragment:W0,lightmap_fragment:X0,lightmap_pars_fragment:q0,lights_lambert_fragment:Y0,lights_lambert_pars_fragment:Z0,lights_pars_begin:$0,lights_toon_fragment:K0,lights_toon_pars_fragment:j0,lights_phong_fragment:Q0,lights_phong_pars_fragment:eg,lights_physical_fragment:tg,lights_physical_pars_fragment:ng,lights_fragment_begin:ig,lights_fragment_maps:sg,lights_fragment_end:rg,logdepthbuf_fragment:ag,logdepthbuf_pars_fragment:og,logdepthbuf_pars_vertex:lg,logdepthbuf_vertex:cg,map_fragment:hg,map_pars_fragment:ug,map_particle_fragment:fg,map_particle_pars_fragment:dg,metalnessmap_fragment:pg,metalnessmap_pars_fragment:mg,morphcolor_vertex:gg,morphnormal_vertex:xg,morphtarget_pars_vertex:_g,morphtarget_vertex:vg,normal_fragment_begin:yg,normal_fragment_maps:Mg,normal_pars_fragment:bg,normal_pars_vertex:Eg,normal_vertex:Sg,normalmap_pars_fragment:wg,clearcoat_normal_fragment_begin:Tg,clearcoat_normal_fragment_maps:Ag,clearcoat_pars_fragment:Rg,iridescence_pars_fragment:Cg,opaque_fragment:Pg,packing:Lg,premultiplied_alpha_fragment:Ig,project_vertex:Dg,dithering_fragment:Ug,dithering_pars_fragment:Ng,roughnessmap_fragment:Og,roughnessmap_pars_fragment:Fg,shadowmap_pars_fragment:zg,shadowmap_pars_vertex:Bg,shadowmap_vertex:kg,shadowmask_pars_fragment:Hg,skinbase_vertex:Gg,skinning_pars_vertex:Vg,skinning_vertex:Wg,skinnormal_vertex:Xg,specularmap_fragment:qg,specularmap_pars_fragment:Yg,tonemapping_fragment:Zg,tonemapping_pars_fragment:$g,transmission_fragment:Jg,transmission_pars_fragment:Kg,uv_pars_fragment:jg,uv_pars_vertex:Qg,uv_vertex:ex,worldpos_vertex:tx,background_vert:nx,background_frag:ix,backgroundCube_vert:sx,backgroundCube_frag:rx,cube_vert:ax,cube_frag:ox,depth_vert:lx,depth_frag:cx,distanceRGBA_vert:hx,distanceRGBA_frag:ux,equirect_vert:fx,equirect_frag:dx,linedashed_vert:px,linedashed_frag:mx,meshbasic_vert:gx,meshbasic_frag:xx,meshlambert_vert:_x,meshlambert_frag:vx,meshmatcap_vert:yx,meshmatcap_frag:Mx,meshnormal_vert:bx,meshnormal_frag:Ex,meshphong_vert:Sx,meshphong_frag:wx,meshphysical_vert:Tx,meshphysical_frag:Ax,meshtoon_vert:Rx,meshtoon_frag:Cx,points_vert:Px,points_frag:Lx,shadow_vert:Ix,shadow_frag:Dx,sprite_vert:Ux,sprite_frag:Nx},de={common:{diffuse:{value:new Q(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Q(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Q(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new Q(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},fi={basic:{uniforms:Sn([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:Sn([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Q(0)}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:Sn([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Q(0)},specular:{value:new Q(1118481)},shininess:{value:30}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:Sn([de.common,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.roughnessmap,de.metalnessmap,de.fog,de.lights,{emissive:{value:new Q(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:Sn([de.common,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.gradientmap,de.fog,de.lights,{emissive:{value:new Q(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:Sn([de.common,de.bumpmap,de.normalmap,de.displacementmap,de.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:Sn([de.points,de.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:Sn([de.common,de.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:Sn([de.common,de.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:Sn([de.common,de.bumpmap,de.normalmap,de.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:Sn([de.sprite,de.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distanceRGBA:{uniforms:Sn([de.common,de.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distanceRGBA_vert,fragmentShader:Qe.distanceRGBA_frag},shadow:{uniforms:Sn([de.lights,de.fog,{color:{value:new Q(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};fi.physical={uniforms:Sn([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new Q(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new Q(0)},specularColor:{value:new Q(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};var ja={r:0,b:0,g:0};function Ox(n,e,t,i,s,r,a){let o=new Q(0),l=r===!0?0:1,h,c,u=null,f=0,d=null;function g(p,m){let M=!1,_=m.isScene===!0?m.background:null;_&&_.isTexture&&(_=(m.backgroundBlurriness>0?t:e).get(_)),_===null?v(o,l):_&&_.isColor&&(v(_,1),M=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||M)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),_&&(_.isCubeTexture||_.mapping===Vo)?(c===void 0&&(c=new ue(new Et(1,1,1),new Yt({name:"BackgroundCubeMaterial",uniforms:ar(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(I,P,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=mt.getTransfer(_.colorSpace)!==bt,(u!==_||f!==_.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=_,f=_.version,d=n.toneMapping),c.layers.enableAll(),p.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(h===void 0&&(h=new ue(new xt(2,2),new Yt({name:"BackgroundMaterial",uniforms:ar(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:Qi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=_,h.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,h.material.toneMapped=mt.getTransfer(_.colorSpace)!==bt,_.matrixAutoUpdate===!0&&_.updateMatrix(),h.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=_,f=_.version,d=n.toneMapping),h.layers.enableAll(),p.unshift(h,h.geometry,h.material,0,0,null))}function v(p,m){p.getRGB(ja,$f(n)),i.buffers.color.setClear(ja.r,ja.g,ja.b,m,a)}return{getClearColor:function(){return o},setClearColor:function(p,m=1){o.set(p),l=m,v(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(p){l=p,v(o,l)},render:g}}function Fx(n,e,t,i){let s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:e.get("OES_vertex_array_object"),a=i.isWebGL2||r!==null,o={},l=p(null),h=l,c=!1;function u(U,z,Z,te,j){let J=!1;if(a){let re=v(te,Z,z);h!==re&&(h=re,d(h.object)),J=m(U,te,Z,j),J&&M(U,te,Z,j)}else{let re=z.wireframe===!0;(h.geometry!==te.id||h.program!==Z.id||h.wireframe!==re)&&(h.geometry=te.id,h.program=Z.id,h.wireframe=re,J=!0)}j!==null&&t.update(j,n.ELEMENT_ARRAY_BUFFER),(J||c)&&(c=!1,F(U,z,Z,te),j!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(j).buffer))}function f(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function d(U){return i.isWebGL2?n.bindVertexArray(U):r.bindVertexArrayOES(U)}function g(U){return i.isWebGL2?n.deleteVertexArray(U):r.deleteVertexArrayOES(U)}function v(U,z,Z){let te=Z.wireframe===!0,j=o[U.id];j===void 0&&(j={},o[U.id]=j);let J=j[z.id];J===void 0&&(J={},j[z.id]=J);let re=J[te];return re===void 0&&(re=p(f()),J[te]=re),re}function p(U){let z=[],Z=[],te=[];for(let j=0;j<s;j++)z[j]=0,Z[j]=0,te[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:Z,attributeDivisors:te,object:U,attributes:{},index:null}}function m(U,z,Z,te){let j=h.attributes,J=z.attributes,re=0,ce=Z.getAttributes();for(let Me in ce)if(ce[Me].location>=0){let ne=j[Me],ve=J[Me];if(ve===void 0&&(Me==="instanceMatrix"&&U.instanceMatrix&&(ve=U.instanceMatrix),Me==="instanceColor"&&U.instanceColor&&(ve=U.instanceColor)),ne===void 0||ne.attribute!==ve||ve&&ne.data!==ve.data)return!0;re++}return h.attributesNum!==re||h.index!==te}function M(U,z,Z,te){let j={},J=z.attributes,re=0,ce=Z.getAttributes();for(let Me in ce)if(ce[Me].location>=0){let ne=J[Me];ne===void 0&&(Me==="instanceMatrix"&&U.instanceMatrix&&(ne=U.instanceMatrix),Me==="instanceColor"&&U.instanceColor&&(ne=U.instanceColor));let ve={};ve.attribute=ne,ne&&ne.data&&(ve.data=ne.data),j[Me]=ve,re++}h.attributes=j,h.attributesNum=re,h.index=te}function _(){let U=h.newAttributes;for(let z=0,Z=U.length;z<Z;z++)U[z]=0}function w(U){I(U,0)}function I(U,z){let Z=h.newAttributes,te=h.enabledAttributes,j=h.attributeDivisors;Z[U]=1,te[U]===0&&(n.enableVertexAttribArray(U),te[U]=1),j[U]!==z&&((i.isWebGL2?n:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](U,z),j[U]=z)}function P(){let U=h.newAttributes,z=h.enabledAttributes;for(let Z=0,te=z.length;Z<te;Z++)z[Z]!==U[Z]&&(n.disableVertexAttribArray(Z),z[Z]=0)}function L(U,z,Z,te,j,J,re){re===!0?n.vertexAttribIPointer(U,z,Z,j,J):n.vertexAttribPointer(U,z,Z,te,j,J)}function F(U,z,Z,te){if(i.isWebGL2===!1&&(U.isInstancedMesh||te.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;_();let j=te.attributes,J=Z.getAttributes(),re=z.defaultAttributeValues;for(let ce in J){let Me=J[ce];if(Me.location>=0){let q=j[ce];if(q===void 0&&(ce==="instanceMatrix"&&U.instanceMatrix&&(q=U.instanceMatrix),ce==="instanceColor"&&U.instanceColor&&(q=U.instanceColor)),q!==void 0){let ne=q.normalized,ve=q.itemSize,Le=t.get(q);if(Le===void 0)continue;let Pe=Le.buffer,$e=Le.type,Ke=Le.bytesPerElement,ke=i.isWebGL2===!0&&($e===n.INT||$e===n.UNSIGNED_INT||q.gpuType===zf);if(q.isInterleavedBufferAttribute){let ht=q.data,B=ht.stride,yn=q.offset;if(ht.isInstancedInterleavedBuffer){for(let Ne=0;Ne<Me.locationSize;Ne++)I(Me.location+Ne,ht.meshPerAttribute);U.isInstancedMesh!==!0&&te._maxInstanceCount===void 0&&(te._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Ne=0;Ne<Me.locationSize;Ne++)w(Me.location+Ne);n.bindBuffer(n.ARRAY_BUFFER,Pe);for(let Ne=0;Ne<Me.locationSize;Ne++)L(Me.location+Ne,ve/Me.locationSize,$e,ne,B*Ke,(yn+ve/Me.locationSize*Ne)*Ke,ke)}else{if(q.isInstancedBufferAttribute){for(let ht=0;ht<Me.locationSize;ht++)I(Me.location+ht,q.meshPerAttribute);U.isInstancedMesh!==!0&&te._maxInstanceCount===void 0&&(te._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ht=0;ht<Me.locationSize;ht++)w(Me.location+ht);n.bindBuffer(n.ARRAY_BUFFER,Pe);for(let ht=0;ht<Me.locationSize;ht++)L(Me.location+ht,ve/Me.locationSize,$e,ne,ve*Ke,ve/Me.locationSize*ht*Ke,ke)}}else if(re!==void 0){let ne=re[ce];if(ne!==void 0)switch(ne.length){case 2:n.vertexAttrib2fv(Me.location,ne);break;case 3:n.vertexAttrib3fv(Me.location,ne);break;case 4:n.vertexAttrib4fv(Me.location,ne);break;default:n.vertexAttrib1fv(Me.location,ne)}}}}P()}function b(){Y();for(let U in o){let z=o[U];for(let Z in z){let te=z[Z];for(let j in te)g(te[j].object),delete te[j];delete z[Z]}delete o[U]}}function T(U){if(o[U.id]===void 0)return;let z=o[U.id];for(let Z in z){let te=z[Z];for(let j in te)g(te[j].object),delete te[j];delete z[Z]}delete o[U.id]}function V(U){for(let z in o){let Z=o[z];if(Z[U.id]===void 0)continue;let te=Z[U.id];for(let j in te)g(te[j].object),delete te[j];delete Z[U.id]}}function Y(){he(),c=!0,h!==l&&(h=l,d(h.object))}function he(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:Y,resetDefaultState:he,dispose:b,releaseStatesOfGeometry:T,releaseStatesOfProgram:V,initAttributes:_,enableAttribute:w,disableUnusedAttributes:P}}function zx(n,e,t,i){let s=i.isWebGL2,r;function a(c){r=c}function o(c,u){n.drawArrays(r,c,u),t.update(u,r,1)}function l(c,u,f){if(f===0)return;let d,g;if(s)d=n,g="drawArraysInstanced";else if(d=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",d===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}d[g](r,c,u,f),t.update(u,r,f)}function h(c,u,f){if(f===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<f;g++)this.render(c[g],u[g]);else{d.multiDrawArraysWEBGL(r,c,0,u,0,f);let g=0;for(let v=0;v<f;v++)g+=u[v];t.update(g,r,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=h}function Bx(n,e,t){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let L=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(L){if(L==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext",o=t.precision!==void 0?t.precision:"highp",l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let h=a||e.has("WEBGL_draw_buffers"),c=t.logarithmicDepthBuffer===!0,u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),v=n.getParameter(n.MAX_VERTEX_ATTRIBS),p=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),m=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),_=f>0,w=a||e.has("OES_texture_float"),I=_&&w,P=a?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:h,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:c,maxTextures:u,maxVertexTextures:f,maxTextureSize:d,maxCubemapSize:g,maxAttributes:v,maxVertexUniforms:p,maxVaryings:m,maxFragmentUniforms:M,vertexTextures:_,floatFragmentTextures:w,floatVertexTextures:I,maxSamples:P}}function kx(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Ri,o=new at,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=c(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,m=n.get(u);if(!s||g===null||g.length===0||r&&!p)r?c(null):h();else{let M=r?0:i,_=M*4,w=m.clippingState||null;l.value=w,w=c(g,f,_,d);for(let I=0;I!==_;++I)w[I]=t[I];m.clippingState=w,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function h(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(u,f,d,g){let v=u!==null?u.length:0,p=null;if(v!==0){if(p=l.value,g!==!0||p===null){let m=d+v*4,M=f.matrixWorldInverse;o.getNormalMatrix(M),(p===null||p.length<m)&&(p=new Float32Array(m));for(let _=0,w=d;_!==v;++_,w+=4)a.copy(u[_]).applyMatrix4(M,o),a.normal.toArray(p,w),p[w+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}function Hx(n){let e=new WeakMap;function t(a,o){return o===gc?a.mapping=ir:o===xc&&(a.mapping=sr),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===gc||o===xc)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let h=new Ac(l.height/2);return h.fromEquirectangularTexture(n,a),e.set(a,h),a.addEventListener("dispose",s),t(h.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var or=class extends bo{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Qs=4,af=[.125,.215,.35,.446,.526,.582],xs=20,ic=new or,of=new Q,sc=null,rc=0,ac=0,ms=(1+Math.sqrt(5))/2,Ys=1/ms,lf=[new C(1,1,1),new C(-1,1,1),new C(1,1,-1),new C(-1,1,-1),new C(0,ms,Ys),new C(0,ms,-Ys),new C(Ys,0,ms),new C(-Ys,0,ms),new C(ms,Ys,0),new C(-ms,Ys,0)],So=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){sc=this._renderer.getRenderTarget(),rc=this._renderer.getActiveCubeFace(),ac=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(sc,rc,ac),e.scissorTest=!1,Qa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ir||e.mapping===sr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),sc=this._renderer.getRenderTarget(),rc=this._renderer.getActiveCubeFace(),ac=this._renderer.getActiveMipmapLevel();let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Vn,minFilter:Vn,generateMipmaps:!1,type:zn,format:si,colorSpace:Li,depthBuffer:!1},s=cf(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=cf(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Gx(r)),this._blurMaterial=Vx(r,e,t)}return s}_compileMaterial(e){let t=new ue(this._lodPlanes[0],e);this._renderer.compile(t,ic)}_sceneToCubeUV(e,t,i,s){let o=new xn(90,1,t,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],c=this._renderer,u=c.autoClear,f=c.toneMapping;c.getClearColor(of),c.toneMapping=Ji,c.autoClear=!1;let d=new dt({name:"PMREM.Background",side:Ln,depthWrite:!1,depthTest:!1}),g=new ue(new Et,d),v=!1,p=e.background;p?p.isColor&&(d.color.copy(p),e.background=null,v=!0):(d.color.copy(of),v=!0);for(let m=0;m<6;m++){let M=m%3;M===0?(o.up.set(0,l[m],0),o.lookAt(h[m],0,0)):M===1?(o.up.set(0,0,l[m]),o.lookAt(0,h[m],0)):(o.up.set(0,l[m],0),o.lookAt(0,0,h[m]));let _=this._cubeSize;Qa(s,M*_,m>2?_:0,_,_),c.setRenderTarget(s),v&&c.render(g,o),c.render(e,o)}g.geometry.dispose(),g.material.dispose(),c.toneMapping=f,c.autoClear=u,e.background=p}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===ir||e.mapping===sr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=uf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hf());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new ue(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Qa(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,ic)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=lf[(s-1)%lf.length];this._blur(e,s-1,s,r,a)}t.autoClear=i}_blur(e,t,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){let l=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,u=new ue(this._lodPlanes[s],h),f=h.uniforms,d=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*xs-1),v=r/g,p=isFinite(r)?1+Math.floor(c*v):xs;p>xs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${xs}`);let m=[],M=0;for(let L=0;L<xs;++L){let F=L/v,b=Math.exp(-F*F/2);m.push(b),L===0?M+=b:L<p&&(M+=2*b)}for(let L=0;L<m.length;L++)m[L]=m[L]/M;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:_}=this;f.dTheta.value=g,f.mipInt.value=_-i;let w=this._sizeLods[s],I=3*w*(s>_-Qs?s-_+Qs:0),P=4*(this._cubeSize-w);Qa(t,I,P,3*w,2*w),l.setRenderTarget(t),l.render(u,ic)}};function Gx(n){let e=[],t=[],i=[],s=n,r=n-Qs+1+af.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>n-Qs?l=af[a-n+Qs-1]:a===0&&(l=0),i.push(l);let h=1/(o-2),c=-h,u=1+h,f=[c,c,u,c,u,u,c,c,u,u,c,u],d=6,g=6,v=3,p=2,m=1,M=new Float32Array(v*g*d),_=new Float32Array(p*g*d),w=new Float32Array(m*g*d);for(let P=0;P<d;P++){let L=P%3*2/3-1,F=P>2?0:-1,b=[L,F,0,L+2/3,F,0,L+2/3,F+1,0,L,F,0,L+2/3,F+1,0,L,F+1,0];M.set(b,v*g*P),_.set(f,p*g*P);let T=[P,P,P,P,P,P];w.set(T,m*g*P)}let I=new Dt;I.setAttribute("position",new qt(M,v)),I.setAttribute("uv",new qt(_,p)),I.setAttribute("faceIndex",new qt(w,m)),e.push(I),s>Qs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function cf(n,e,t){let i=new an(n,e,t);return i.texture.mapping=Vo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Qa(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Vx(n,e,t){let i=new Float32Array(xs),s=new C(0,1,0);return new Yt({name:"SphericalGaussianBlur",defines:{n:xs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:oh(),fragmentShader:`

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
		`,blending:di,depthTest:!1,depthWrite:!1})}function hf(){return new Yt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:oh(),fragmentShader:`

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
		`,blending:di,depthTest:!1,depthWrite:!1})}function uf(){return new Yt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:oh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:di,depthTest:!1,depthWrite:!1})}function oh(){return`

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
	`}function Wx(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let l=o.mapping,h=l===gc||l===xc,c=l===ir||l===sr;if(h||c)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let u=e.get(o);return t===null&&(t=new So(n)),u=h?t.fromEquirectangular(o,u):t.fromCubemap(o,u),e.set(o,u),u.texture}else{if(e.has(o))return e.get(o).texture;{let u=o.image;if(h&&u&&u.height>0||c&&u&&s(u)){t===null&&(t=new So(n));let f=h?t.fromEquirectangular(o):t.fromCubemap(o);return e.set(o,f),o.addEventListener("dispose",r),f.texture}else return null}}}return o}function s(o){let l=0,h=6;for(let c=0;c<h;c++)o[c]!==void 0&&l++;return l===h}function r(o){let l=o.target;l.removeEventListener("dispose",r);let h=e.get(l);h!==void 0&&(e.delete(l),h.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function Xx(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(i){let s=t(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function qx(n,e,t,i){let s={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let v=f.morphAttributes[g];for(let p=0,m=v.length;p<m;p++)e.remove(v[p])}f.removeEventListener("dispose",a),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let g in f)e.update(f[g],n.ARRAY_BUFFER);let d=u.morphAttributes;for(let g in d){let v=d[g];for(let p=0,m=v.length;p<m;p++)e.update(v[p],n.ARRAY_BUFFER)}}function h(u){let f=[],d=u.index,g=u.attributes.position,v=0;if(d!==null){let M=d.array;v=d.version;for(let _=0,w=M.length;_<w;_+=3){let I=M[_+0],P=M[_+1],L=M[_+2];f.push(I,P,P,L,L,I)}}else if(g!==void 0){let M=g.array;v=g.version;for(let _=0,w=M.length/3-1;_<w;_+=3){let I=_+0,P=_+1,L=_+2;f.push(I,P,P,L,L,I)}}else return;let p=new(Yf(f)?Mo:yo)(f,1);p.version=v;let m=r.get(u);m&&e.remove(m),r.set(u,p)}function c(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&h(u)}else h(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:c}}function Yx(n,e,t,i){let s=i.isWebGL2,r;function a(d){r=d}let o,l;function h(d){o=d.type,l=d.bytesPerElement}function c(d,g){n.drawElements(r,g,o,d*l),t.update(g,r,1)}function u(d,g,v){if(v===0)return;let p,m;if(s)p=n,m="drawElementsInstanced";else if(p=e.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[m](r,g,o,d*l,v),t.update(g,r,v)}function f(d,g,v){if(v===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<v;m++)this.render(d[m]/l,g[m]);else{p.multiDrawElementsWEBGL(r,g,0,o,d,0,v);let m=0;for(let M=0;M<v;M++)m+=g[M];t.update(m,r,1)}}this.setMode=a,this.setIndex=h,this.render=c,this.renderInstances=u,this.renderMultiDraw=f}function Zx(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function $x(n,e){return n[0]-e[0]}function Jx(n,e){return Math.abs(e[1])-Math.abs(n[1])}function Kx(n,e,t){let i={},s=new Float32Array(8),r=new WeakMap,a=new At,o=[];for(let h=0;h<8;h++)o[h]=[h,0];function l(h,c,u){let f=h.morphTargetInfluences;if(e.isWebGL2===!0){let d=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,g=d!==void 0?d.length:0,v=r.get(c);if(v===void 0||v.count!==g){let U=function(){Y.dispose(),r.delete(c),c.removeEventListener("dispose",U)};v!==void 0&&v.texture.dispose();let M=c.morphAttributes.position!==void 0,_=c.morphAttributes.normal!==void 0,w=c.morphAttributes.color!==void 0,I=c.morphAttributes.position||[],P=c.morphAttributes.normal||[],L=c.morphAttributes.color||[],F=0;M===!0&&(F=1),_===!0&&(F=2),w===!0&&(F=3);let b=c.attributes.position.count*F,T=1;b>e.maxTextureSize&&(T=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let V=new Float32Array(b*T*4*g),Y=new xo(V,b,T,g);Y.type=Zi,Y.needsUpdate=!0;let he=F*4;for(let z=0;z<g;z++){let Z=I[z],te=P[z],j=L[z],J=b*T*4*z;for(let re=0;re<Z.count;re++){let ce=re*he;M===!0&&(a.fromBufferAttribute(Z,re),V[J+ce+0]=a.x,V[J+ce+1]=a.y,V[J+ce+2]=a.z,V[J+ce+3]=0),_===!0&&(a.fromBufferAttribute(te,re),V[J+ce+4]=a.x,V[J+ce+5]=a.y,V[J+ce+6]=a.z,V[J+ce+7]=0),w===!0&&(a.fromBufferAttribute(j,re),V[J+ce+8]=a.x,V[J+ce+9]=a.y,V[J+ce+10]=a.z,V[J+ce+11]=j.itemSize===4?a.w:1)}}v={count:g,texture:Y,size:new ae(b,T)},r.set(c,v),c.addEventListener("dispose",U)}let p=0;for(let M=0;M<f.length;M++)p+=f[M];let m=c.morphTargetsRelative?1:1-p;u.getUniforms().setValue(n,"morphTargetBaseInfluence",m),u.getUniforms().setValue(n,"morphTargetInfluences",f),u.getUniforms().setValue(n,"morphTargetsTexture",v.texture,t),u.getUniforms().setValue(n,"morphTargetsTextureSize",v.size)}else{let d=f===void 0?0:f.length,g=i[c.id];if(g===void 0||g.length!==d){g=[];for(let _=0;_<d;_++)g[_]=[_,0];i[c.id]=g}for(let _=0;_<d;_++){let w=g[_];w[0]=_,w[1]=f[_]}g.sort(Jx);for(let _=0;_<8;_++)_<d&&g[_][1]?(o[_][0]=g[_][0],o[_][1]=g[_][1]):(o[_][0]=Number.MAX_SAFE_INTEGER,o[_][1]=0);o.sort($x);let v=c.morphAttributes.position,p=c.morphAttributes.normal,m=0;for(let _=0;_<8;_++){let w=o[_],I=w[0],P=w[1];I!==Number.MAX_SAFE_INTEGER&&P?(v&&c.getAttribute("morphTarget"+_)!==v[I]&&c.setAttribute("morphTarget"+_,v[I]),p&&c.getAttribute("morphNormal"+_)!==p[I]&&c.setAttribute("morphNormal"+_,p[I]),s[_]=P,m+=P):(v&&c.hasAttribute("morphTarget"+_)===!0&&c.deleteAttribute("morphTarget"+_),p&&c.hasAttribute("morphNormal"+_)===!0&&c.deleteAttribute("morphNormal"+_),s[_]=0)}let M=c.morphTargetsRelative?1:1-m;u.getUniforms().setValue(n,"morphTargetBaseInfluence",M),u.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:l}}function jx(n,e,t,i){let s=new WeakMap;function r(l){let h=i.render.frame,c=l.geometry,u=e.get(l,c);if(s.get(u)!==h&&(e.update(u),s.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==h&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return u}function a(){s=new WeakMap}function o(l){let h=l.target;h.removeEventListener("dispose",o),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:r,dispose:a}}var wo=class extends Xn{constructor(e,t,i,s,r,a,o,l,h,c){if(c=c!==void 0?c:ys,c!==ys&&c!==rr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&c===ys&&(i=Yi),i===void 0&&c===rr&&(i=vs),super(null,s,r,a,o,l,c,i,h),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:wn,this.minFilter=l!==void 0?l:wn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Kf=new Xn,jf=new wo(1,1);jf.compareFunction=qf;var Qf=new xo,ed=new Sc,td=new Eo,ff=[],df=[],pf=new Float32Array(16),mf=new Float32Array(9),gf=new Float32Array(4);function dr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=ff[s];if(r===void 0&&(r=new Float32Array(s),ff[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Zt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function $t(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Yo(n,e){let t=df[e];t===void 0&&(t=new Int32Array(e),df[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Qx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function e_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;n.uniform2fv(this.addr,e),$t(t,e)}}function t_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Zt(t,e))return;n.uniform3fv(this.addr,e),$t(t,e)}}function n_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;n.uniform4fv(this.addr,e),$t(t,e)}}function i_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Zt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),$t(t,e)}else{if(Zt(t,i))return;gf.set(i),n.uniformMatrix2fv(this.addr,!1,gf),$t(t,i)}}function s_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Zt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),$t(t,e)}else{if(Zt(t,i))return;mf.set(i),n.uniformMatrix3fv(this.addr,!1,mf),$t(t,i)}}function r_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Zt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),$t(t,e)}else{if(Zt(t,i))return;pf.set(i),n.uniformMatrix4fv(this.addr,!1,pf),$t(t,i)}}function a_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function o_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;n.uniform2iv(this.addr,e),$t(t,e)}}function l_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;n.uniform3iv(this.addr,e),$t(t,e)}}function c_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;n.uniform4iv(this.addr,e),$t(t,e)}}function h_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function u_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;n.uniform2uiv(this.addr,e),$t(t,e)}}function f_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;n.uniform3uiv(this.addr,e),$t(t,e)}}function d_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;n.uniform4uiv(this.addr,e),$t(t,e)}}function p_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r=this.type===n.SAMPLER_2D_SHADOW?jf:Kf;t.setTexture2D(e||r,s)}function m_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||ed,s)}function g_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||td,s)}function x_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Qf,s)}function __(n){switch(n){case 5126:return Qx;case 35664:return e_;case 35665:return t_;case 35666:return n_;case 35674:return i_;case 35675:return s_;case 35676:return r_;case 5124:case 35670:return a_;case 35667:case 35671:return o_;case 35668:case 35672:return l_;case 35669:case 35673:return c_;case 5125:return h_;case 36294:return u_;case 36295:return f_;case 36296:return d_;case 35678:case 36198:case 36298:case 36306:case 35682:return p_;case 35679:case 36299:case 36307:return m_;case 35680:case 36300:case 36308:case 36293:return g_;case 36289:case 36303:case 36311:case 36292:return x_}}function v_(n,e){n.uniform1fv(this.addr,e)}function y_(n,e){let t=dr(e,this.size,2);n.uniform2fv(this.addr,t)}function M_(n,e){let t=dr(e,this.size,3);n.uniform3fv(this.addr,t)}function b_(n,e){let t=dr(e,this.size,4);n.uniform4fv(this.addr,t)}function E_(n,e){let t=dr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function S_(n,e){let t=dr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function w_(n,e){let t=dr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function T_(n,e){n.uniform1iv(this.addr,e)}function A_(n,e){n.uniform2iv(this.addr,e)}function R_(n,e){n.uniform3iv(this.addr,e)}function C_(n,e){n.uniform4iv(this.addr,e)}function P_(n,e){n.uniform1uiv(this.addr,e)}function L_(n,e){n.uniform2uiv(this.addr,e)}function I_(n,e){n.uniform3uiv(this.addr,e)}function D_(n,e){n.uniform4uiv(this.addr,e)}function U_(n,e,t){let i=this.cache,s=e.length,r=Yo(t,s);Zt(i,r)||(n.uniform1iv(this.addr,r),$t(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Kf,r[a])}function N_(n,e,t){let i=this.cache,s=e.length,r=Yo(t,s);Zt(i,r)||(n.uniform1iv(this.addr,r),$t(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||ed,r[a])}function O_(n,e,t){let i=this.cache,s=e.length,r=Yo(t,s);Zt(i,r)||(n.uniform1iv(this.addr,r),$t(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||td,r[a])}function F_(n,e,t){let i=this.cache,s=e.length,r=Yo(t,s);Zt(i,r)||(n.uniform1iv(this.addr,r),$t(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Qf,r[a])}function z_(n){switch(n){case 5126:return v_;case 35664:return y_;case 35665:return M_;case 35666:return b_;case 35674:return E_;case 35675:return S_;case 35676:return w_;case 5124:case 35670:return T_;case 35667:case 35671:return A_;case 35668:case 35672:return R_;case 35669:case 35673:return C_;case 5125:return P_;case 36294:return L_;case 36295:return I_;case 36296:return D_;case 35678:case 36198:case 36298:case 36306:case 35682:return U_;case 35679:case 36299:case 36307:return N_;case 35680:case 36300:case 36308:case 36293:return O_;case 36289:case 36303:case 36311:case 36292:return F_}}var Rc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=__(t.type)}},Cc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=z_(t.type)}},Pc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},oc=/(\w+)(\])?(\[|\.)?/g;function xf(n,e){n.seq.push(e),n.map[e.id]=e}function B_(n,e,t){let i=n.name,s=i.length;for(oc.lastIndex=0;;){let r=oc.exec(i),a=oc.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===s){xf(t,h===void 0?new Rc(o,n,e):new Cc(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new Pc(o),xf(t,u)),t=u}}}var nr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);B_(r,a,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function _f(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var k_=37297,H_=0;function G_(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}function V_(n){let e=mt.getPrimaries(mt.workingColorSpace),t=mt.getPrimaries(n),i;switch(e===t?i="":e===uo&&t===ho?i="LinearDisplayP3ToLinearSRGB":e===ho&&t===uo&&(i="LinearSRGBToLinearDisplayP3"),n){case Li:case qo:return[i,"LinearTransferOETF"];case Xt:case ah:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function vf(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+G_(n.getShaderSource(e),a)}else return s}function W_(n,e){let t=V_(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function X_(n,e){let t;switch(e){case um:t="Linear";break;case fm:t="Reinhard";break;case dm:t="OptimizedCineon";break;case pm:t="ACESFilmic";break;case gm:t="AgX";break;case mm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function q_(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(er).join(`
`)}function Y_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(er).join(`
`)}function Z_(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function $_(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function er(n){return n!==""}function yf(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Mf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var J_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lc(n){return n.replace(J_,j_)}var K_=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function j_(n,e){let t=Qe[e];if(t===void 0){let i=K_.get(e);if(i!==void 0)t=Qe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Lc(t)}var Q_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bf(n){return n.replace(Q_,ev)}function ev(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ef(n){let e="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function tv(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===ko?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Ho?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ai&&(e="SHADOWMAP_TYPE_VSM"),e}function nv(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ir:case sr:e="ENVMAP_TYPE_CUBE";break;case Vo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function iv(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case sr:e="ENVMAP_MODE_REFRACTION";break}return e}function sv(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Go:e="ENVMAP_BLENDING_MULTIPLY";break;case cm:e="ENVMAP_BLENDING_MIX";break;case hm:e="ENVMAP_BLENDING_ADD";break}return e}function rv(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function av(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=tv(t),h=nv(t),c=iv(t),u=sv(t),f=rv(t),d=t.isWebGL2?"":q_(t),g=Y_(t),v=Z_(r),p=s.createProgram(),m,M,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(er).join(`
`),m.length>0&&(m+=`
`),M=[d,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(er).join(`
`),M.length>0&&(M+=`
`)):(m=[Ef(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(er).join(`
`),M=[d,Ef(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ji?"#define TONE_MAPPING":"",t.toneMapping!==Ji?Qe.tonemapping_pars_fragment:"",t.toneMapping!==Ji?X_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,W_("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(er).join(`
`)),a=Lc(a),a=yf(a,t),a=Mf(a,t),o=Lc(o),o=yf(o,t),o=Mf(o,t),a=bf(a),o=bf(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,M=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Hu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Hu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+M);let w=_+m+a,I=_+M+o,P=_f(s,s.VERTEX_SHADER,w),L=_f(s,s.FRAGMENT_SHADER,I);s.attachShader(p,P),s.attachShader(p,L),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function F(Y){if(n.debug.checkShaderErrors){let he=s.getProgramInfoLog(p).trim(),U=s.getShaderInfoLog(P).trim(),z=s.getShaderInfoLog(L).trim(),Z=!0,te=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(Z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,P,L);else{let j=vf(s,P,"vertex"),J=vf(s,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Program Info Log: `+he+`
`+j+`
`+J)}else he!==""?console.warn("THREE.WebGLProgram: Program Info Log:",he):(U===""||z==="")&&(te=!1);te&&(Y.diagnostics={runnable:Z,programLog:he,vertexShader:{log:U,prefix:m},fragmentShader:{log:z,prefix:M}})}s.deleteShader(P),s.deleteShader(L),b=new nr(s,p),T=$_(s,p)}let b;this.getUniforms=function(){return b===void 0&&F(this),b};let T;this.getAttributes=function(){return T===void 0&&F(this),T};let V=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return V===!1&&(V=s.getProgramParameter(p,k_)),V},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=H_++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=P,this.fragmentShader=L,this}var ov=0,Ic=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Dc(e),t.set(e,i)),i}},Dc=class{constructor(e){this.id=ov++,this.code=e,this.usedTimes=0}};function lv(n,e,t,i,s,r,a){let o=new vo,l=new Ic,h=[],c=s.isWebGL2,u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return b===0?"uv":`uv${b}`}function p(b,T,V,Y,he){let U=Y.fog,z=he.geometry,Z=b.isMeshStandardMaterial?Y.environment:null,te=(b.isMeshStandardMaterial?t:e).get(b.envMap||Z),j=te&&te.mapping===Vo?te.image.height:null,J=g[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let re=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ce=re!==void 0?re.length:0,Me=0;z.morphAttributes.position!==void 0&&(Me=1),z.morphAttributes.normal!==void 0&&(Me=2),z.morphAttributes.color!==void 0&&(Me=3);let q,ne,ve,Le;if(J){let Mn=fi[J];q=Mn.vertexShader,ne=Mn.fragmentShader}else q=b.vertexShader,ne=b.fragmentShader,l.update(b),ve=l.getVertexShaderID(b),Le=l.getFragmentShaderID(b);let Pe=n.getRenderTarget(),$e=he.isInstancedMesh===!0,Ke=he.isBatchedMesh===!0,ke=!!b.map,ht=!!b.matcap,B=!!te,yn=!!b.aoMap,Ne=!!b.lightMap,qe=!!b.bumpMap,Te=!!b.normalMap,Lt=!!b.displacementMap,et=!!b.emissiveMap,A=!!b.metalnessMap,E=!!b.roughnessMap,H=b.anisotropy>0,oe=b.clearcoat>0,se=b.iridescence>0,le=b.sheen>0,Ae=b.transmission>0,xe=H&&!!b.anisotropyMap,Ee=oe&&!!b.clearcoatMap,Be=oe&&!!b.clearcoatNormalMap,tt=oe&&!!b.clearcoatRoughnessMap,ie=se&&!!b.iridescenceMap,pt=se&&!!b.iridescenceThicknessMap,ot=le&&!!b.sheenColorMap,We=le&&!!b.sheenRoughnessMap,De=!!b.specularMap,Se=!!b.specularColorMap,je=!!b.specularIntensityMap,ft=Ae&&!!b.transmissionMap,Nt=Ae&&!!b.thicknessMap,st=!!b.gradientMap,fe=!!b.alphaMap,D=b.alphaTest>0,pe=!!b.alphaHash,me=!!b.extensions,He=!!z.attributes.uv1,Oe=!!z.attributes.uv2,vt=!!z.attributes.uv3,yt=Ji;return b.toneMapped&&(Pe===null||Pe.isXRRenderTarget===!0)&&(yt=n.toneMapping),{isWebGL2:c,shaderID:J,shaderType:b.type,shaderName:b.name,vertexShader:q,fragmentShader:ne,defines:b.defines,customVertexShaderID:ve,customFragmentShaderID:Le,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:Ke,instancing:$e,instancingColor:$e&&he.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:Pe===null?n.outputColorSpace:Pe.isXRRenderTarget===!0?Pe.texture.colorSpace:Li,map:ke,matcap:ht,envMap:B,envMapMode:B&&te.mapping,envMapCubeUVHeight:j,aoMap:yn,lightMap:Ne,bumpMap:qe,normalMap:Te,displacementMap:f&&Lt,emissiveMap:et,normalMapObjectSpace:Te&&b.normalMapType===Am,normalMapTangentSpace:Te&&b.normalMapType===Xo,metalnessMap:A,roughnessMap:E,anisotropy:H,anisotropyMap:xe,clearcoat:oe,clearcoatMap:Ee,clearcoatNormalMap:Be,clearcoatRoughnessMap:tt,iridescence:se,iridescenceMap:ie,iridescenceThicknessMap:pt,sheen:le,sheenColorMap:ot,sheenRoughnessMap:We,specularMap:De,specularColorMap:Se,specularIntensityMap:je,transmission:Ae,transmissionMap:ft,thicknessMap:Nt,gradientMap:st,opaque:b.transparent===!1&&b.blending===$i,alphaMap:fe,alphaTest:D,alphaHash:pe,combine:b.combine,mapUv:ke&&v(b.map.channel),aoMapUv:yn&&v(b.aoMap.channel),lightMapUv:Ne&&v(b.lightMap.channel),bumpMapUv:qe&&v(b.bumpMap.channel),normalMapUv:Te&&v(b.normalMap.channel),displacementMapUv:Lt&&v(b.displacementMap.channel),emissiveMapUv:et&&v(b.emissiveMap.channel),metalnessMapUv:A&&v(b.metalnessMap.channel),roughnessMapUv:E&&v(b.roughnessMap.channel),anisotropyMapUv:xe&&v(b.anisotropyMap.channel),clearcoatMapUv:Ee&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:Be&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:tt&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:ie&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:pt&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:ot&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:We&&v(b.sheenRoughnessMap.channel),specularMapUv:De&&v(b.specularMap.channel),specularColorMapUv:Se&&v(b.specularColorMap.channel),specularIntensityMapUv:je&&v(b.specularIntensityMap.channel),transmissionMapUv:ft&&v(b.transmissionMap.channel),thicknessMapUv:Nt&&v(b.thicknessMap.channel),alphaMapUv:fe&&v(b.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(Te||H),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,vertexUv1s:He,vertexUv2s:Oe,vertexUv3s:vt,pointsUvs:he.isPoints===!0&&!!z.attributes.uv&&(ke||fe),fog:!!U,useFog:b.fog===!0,fogExp2:U&&U.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:he.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:Me,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&V.length>0,shadowMapType:n.shadowMap.type,toneMapping:yt,useLegacyLights:n._useLegacyLights,decodeVideoTexture:ke&&b.map.isVideoTexture===!0&&mt.getTransfer(b.map.colorSpace)===bt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Rt,flipSided:b.side===Ln,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionDerivatives:me&&b.extensions.derivatives===!0,extensionFragDepth:me&&b.extensions.fragDepth===!0,extensionDrawBuffers:me&&b.extensions.drawBuffers===!0,extensionShaderTextureLOD:me&&b.extensions.shaderTextureLOD===!0,extensionClipCullDistance:me&&b.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:c||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:c||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:c||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()}}function m(b){let T=[];if(b.shaderID?T.push(b.shaderID):(T.push(b.customVertexShaderID),T.push(b.customFragmentShaderID)),b.defines!==void 0)for(let V in b.defines)T.push(V),T.push(b.defines[V]);return b.isRawShaderMaterial===!1&&(M(T,b),_(T,b),T.push(n.outputColorSpace)),T.push(b.customProgramCacheKey),T.join()}function M(b,T){b.push(T.precision),b.push(T.outputColorSpace),b.push(T.envMapMode),b.push(T.envMapCubeUVHeight),b.push(T.mapUv),b.push(T.alphaMapUv),b.push(T.lightMapUv),b.push(T.aoMapUv),b.push(T.bumpMapUv),b.push(T.normalMapUv),b.push(T.displacementMapUv),b.push(T.emissiveMapUv),b.push(T.metalnessMapUv),b.push(T.roughnessMapUv),b.push(T.anisotropyMapUv),b.push(T.clearcoatMapUv),b.push(T.clearcoatNormalMapUv),b.push(T.clearcoatRoughnessMapUv),b.push(T.iridescenceMapUv),b.push(T.iridescenceThicknessMapUv),b.push(T.sheenColorMapUv),b.push(T.sheenRoughnessMapUv),b.push(T.specularMapUv),b.push(T.specularColorMapUv),b.push(T.specularIntensityMapUv),b.push(T.transmissionMapUv),b.push(T.thicknessMapUv),b.push(T.combine),b.push(T.fogExp2),b.push(T.sizeAttenuation),b.push(T.morphTargetsCount),b.push(T.morphAttributeCount),b.push(T.numDirLights),b.push(T.numPointLights),b.push(T.numSpotLights),b.push(T.numSpotLightMaps),b.push(T.numHemiLights),b.push(T.numRectAreaLights),b.push(T.numDirLightShadows),b.push(T.numPointLightShadows),b.push(T.numSpotLightShadows),b.push(T.numSpotLightShadowsWithMaps),b.push(T.numLightProbes),b.push(T.shadowMapType),b.push(T.toneMapping),b.push(T.numClippingPlanes),b.push(T.numClipIntersection),b.push(T.depthPacking)}function _(b,T){o.disableAll(),T.isWebGL2&&o.enable(0),T.supportsVertexTextures&&o.enable(1),T.instancing&&o.enable(2),T.instancingColor&&o.enable(3),T.matcap&&o.enable(4),T.envMap&&o.enable(5),T.normalMapObjectSpace&&o.enable(6),T.normalMapTangentSpace&&o.enable(7),T.clearcoat&&o.enable(8),T.iridescence&&o.enable(9),T.alphaTest&&o.enable(10),T.vertexColors&&o.enable(11),T.vertexAlphas&&o.enable(12),T.vertexUv1s&&o.enable(13),T.vertexUv2s&&o.enable(14),T.vertexUv3s&&o.enable(15),T.vertexTangents&&o.enable(16),T.anisotropy&&o.enable(17),T.alphaHash&&o.enable(18),T.batching&&o.enable(19),b.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.skinning&&o.enable(4),T.morphTargets&&o.enable(5),T.morphNormals&&o.enable(6),T.morphColors&&o.enable(7),T.premultipliedAlpha&&o.enable(8),T.shadowMapEnabled&&o.enable(9),T.useLegacyLights&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),b.push(o.mask)}function w(b){let T=g[b.type],V;if(T){let Y=fi[T];V=fr.clone(Y.uniforms)}else V=b.uniforms;return V}function I(b,T){let V;for(let Y=0,he=h.length;Y<he;Y++){let U=h[Y];if(U.cacheKey===T){V=U,++V.usedTimes;break}}return V===void 0&&(V=new av(n,T,b,r),h.push(V)),V}function P(b){if(--b.usedTimes===0){let T=h.indexOf(b);h[T]=h[h.length-1],h.pop(),b.destroy()}}function L(b){l.remove(b)}function F(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:w,acquireProgram:I,releaseProgram:P,releaseShaderCache:L,programs:h,dispose:F}}function cv(){let n=new WeakMap;function e(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function t(r){n.delete(r)}function i(r,a,o){n.get(r)[a]=o}function s(){n=new WeakMap}return{get:e,remove:t,update:i,dispose:s}}function hv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Sf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function wf(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(u,f,d,g,v,p){let m=n[e];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:v,group:p},n[e]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=v,m.group=p),e++,m}function o(u,f,d,g,v,p){let m=a(u,f,d,g,v,p);d.transmission>0?i.push(m):d.transparent===!0?s.push(m):t.push(m)}function l(u,f,d,g,v,p){let m=a(u,f,d,g,v,p);d.transmission>0?i.unshift(m):d.transparent===!0?s.unshift(m):t.unshift(m)}function h(u,f){t.length>1&&t.sort(u||hv),i.length>1&&i.sort(f||Sf),s.length>1&&s.sort(f||Sf)}function c(){for(let u=e,f=n.length;u<f;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:c,sort:h}}function uv(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new wf,n.set(i,[a])):s>=r.length?(a=new wf,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function fv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new C,color:new Q};break;case"SpotLight":t={position:new C,direction:new C,color:new Q,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new Q,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new Q,groundColor:new Q};break;case"RectAreaLight":t={color:new Q,position:new C,halfWidth:new C,halfHeight:new C};break}return n[e.id]=t,t}}}function dv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var pv=0;function mv(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function gv(n,e){let t=new fv,i=dv(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)s.probe.push(new C);let r=new C,a=new Ct,o=new Ct;function l(c,u){let f=0,d=0,g=0;for(let Y=0;Y<9;Y++)s.probe[Y].set(0,0,0);let v=0,p=0,m=0,M=0,_=0,w=0,I=0,P=0,L=0,F=0,b=0;c.sort(mv);let T=u===!0?Math.PI:1;for(let Y=0,he=c.length;Y<he;Y++){let U=c[Y],z=U.color,Z=U.intensity,te=U.distance,j=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)f+=z.r*Z*T,d+=z.g*Z*T,g+=z.b*Z*T;else if(U.isLightProbe){for(let J=0;J<9;J++)s.probe[J].addScaledVector(U.sh.coefficients[J],Z);b++}else if(U.isDirectionalLight){let J=t.get(U);if(J.color.copy(U.color).multiplyScalar(U.intensity*T),U.castShadow){let re=U.shadow,ce=i.get(U);ce.shadowBias=re.bias,ce.shadowNormalBias=re.normalBias,ce.shadowRadius=re.radius,ce.shadowMapSize=re.mapSize,s.directionalShadow[v]=ce,s.directionalShadowMap[v]=j,s.directionalShadowMatrix[v]=U.shadow.matrix,w++}s.directional[v]=J,v++}else if(U.isSpotLight){let J=t.get(U);J.position.setFromMatrixPosition(U.matrixWorld),J.color.copy(z).multiplyScalar(Z*T),J.distance=te,J.coneCos=Math.cos(U.angle),J.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),J.decay=U.decay,s.spot[m]=J;let re=U.shadow;if(U.map&&(s.spotLightMap[L]=U.map,L++,re.updateMatrices(U),U.castShadow&&F++),s.spotLightMatrix[m]=re.matrix,U.castShadow){let ce=i.get(U);ce.shadowBias=re.bias,ce.shadowNormalBias=re.normalBias,ce.shadowRadius=re.radius,ce.shadowMapSize=re.mapSize,s.spotShadow[m]=ce,s.spotShadowMap[m]=j,P++}m++}else if(U.isRectAreaLight){let J=t.get(U);J.color.copy(z).multiplyScalar(Z),J.halfWidth.set(U.width*.5,0,0),J.halfHeight.set(0,U.height*.5,0),s.rectArea[M]=J,M++}else if(U.isPointLight){let J=t.get(U);if(J.color.copy(U.color).multiplyScalar(U.intensity*T),J.distance=U.distance,J.decay=U.decay,U.castShadow){let re=U.shadow,ce=i.get(U);ce.shadowBias=re.bias,ce.shadowNormalBias=re.normalBias,ce.shadowRadius=re.radius,ce.shadowMapSize=re.mapSize,ce.shadowCameraNear=re.camera.near,ce.shadowCameraFar=re.camera.far,s.pointShadow[p]=ce,s.pointShadowMap[p]=j,s.pointShadowMatrix[p]=U.shadow.matrix,I++}s.point[p]=J,p++}else if(U.isHemisphereLight){let J=t.get(U);J.skyColor.copy(U.color).multiplyScalar(Z*T),J.groundColor.copy(U.groundColor).multiplyScalar(Z*T),s.hemi[_]=J,_++}}M>0&&(e.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=de.LTC_FLOAT_1,s.rectAreaLTC2=de.LTC_FLOAT_2):(s.rectAreaLTC1=de.LTC_HALF_1,s.rectAreaLTC2=de.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=de.LTC_FLOAT_1,s.rectAreaLTC2=de.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=de.LTC_HALF_1,s.rectAreaLTC2=de.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=f,s.ambient[1]=d,s.ambient[2]=g;let V=s.hash;(V.directionalLength!==v||V.pointLength!==p||V.spotLength!==m||V.rectAreaLength!==M||V.hemiLength!==_||V.numDirectionalShadows!==w||V.numPointShadows!==I||V.numSpotShadows!==P||V.numSpotMaps!==L||V.numLightProbes!==b)&&(s.directional.length=v,s.spot.length=m,s.rectArea.length=M,s.point.length=p,s.hemi.length=_,s.directionalShadow.length=w,s.directionalShadowMap.length=w,s.pointShadow.length=I,s.pointShadowMap.length=I,s.spotShadow.length=P,s.spotShadowMap.length=P,s.directionalShadowMatrix.length=w,s.pointShadowMatrix.length=I,s.spotLightMatrix.length=P+L-F,s.spotLightMap.length=L,s.numSpotLightShadowsWithMaps=F,s.numLightProbes=b,V.directionalLength=v,V.pointLength=p,V.spotLength=m,V.rectAreaLength=M,V.hemiLength=_,V.numDirectionalShadows=w,V.numPointShadows=I,V.numSpotShadows=P,V.numSpotMaps=L,V.numLightProbes=b,s.version=pv++)}function h(c,u){let f=0,d=0,g=0,v=0,p=0,m=u.matrixWorldInverse;for(let M=0,_=c.length;M<_;M++){let w=c[M];if(w.isDirectionalLight){let I=s.directional[f];I.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),I.direction.sub(r),I.direction.transformDirection(m),f++}else if(w.isSpotLight){let I=s.spot[g];I.position.setFromMatrixPosition(w.matrixWorld),I.position.applyMatrix4(m),I.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),I.direction.sub(r),I.direction.transformDirection(m),g++}else if(w.isRectAreaLight){let I=s.rectArea[v];I.position.setFromMatrixPosition(w.matrixWorld),I.position.applyMatrix4(m),o.identity(),a.copy(w.matrixWorld),a.premultiply(m),o.extractRotation(a),I.halfWidth.set(w.width*.5,0,0),I.halfHeight.set(0,w.height*.5,0),I.halfWidth.applyMatrix4(o),I.halfHeight.applyMatrix4(o),v++}else if(w.isPointLight){let I=s.point[d];I.position.setFromMatrixPosition(w.matrixWorld),I.position.applyMatrix4(m),d++}else if(w.isHemisphereLight){let I=s.hemi[p];I.direction.setFromMatrixPosition(w.matrixWorld),I.direction.transformDirection(m),p++}}}return{setup:l,setupView:h,state:s}}function Tf(n,e){let t=new gv(n,e),i=[],s=[];function r(){i.length=0,s.length=0}function a(u){i.push(u)}function o(u){s.push(u)}function l(u){t.setup(i,u)}function h(u){t.setupView(i,u)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:t},setupLights:l,setupLightsView:h,pushLight:a,pushShadow:o}}function xv(n,e){let t=new WeakMap;function i(r,a=0){let o=t.get(r),l;return o===void 0?(l=new Tf(n,e),t.set(r,[l])):a>=o.length?(l=new Tf(n,e),o.push(l)):l=o[a],l}function s(){t=new WeakMap}return{get:i,dispose:s}}var lr=class extends pi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Tm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Uc=class extends pi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},_v=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vv=`uniform sampler2D shadow_pass;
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
}`;function yv(n,e,t){let i=new Wr,s=new ae,r=new ae,a=new At,o=new lr({depthPacking:Wo}),l=new Uc,h={},c=t.maxTextureSize,u={[Qi]:Ln,[Ln]:Qi,[Rt]:Rt},f=new Yt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:_v,fragmentShader:vv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Dt;g.setAttribute("position",new qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ue(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ko;let m=this.type;this.render=function(P,L,F){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||P.length===0)return;let b=n.getRenderTarget(),T=n.getActiveCubeFace(),V=n.getActiveMipmapLevel(),Y=n.state;Y.setBlending(di),Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let he=m!==Ai&&this.type===Ai,U=m===Ai&&this.type!==Ai;for(let z=0,Z=P.length;z<Z;z++){let te=P[z],j=te.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",te,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;s.copy(j.mapSize);let J=j.getFrameExtents();if(s.multiply(J),r.copy(j.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/J.x),s.x=r.x*J.x,j.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/J.y),s.y=r.y*J.y,j.mapSize.y=r.y)),j.map===null||he===!0||U===!0){let ce=this.type!==Ai?{minFilter:wn,magFilter:wn}:{};j.map!==null&&j.map.dispose(),j.map=new an(s.x,s.y,ce),j.map.texture.name=te.name+".shadowMap",j.camera.updateProjectionMatrix()}n.setRenderTarget(j.map),n.clear();let re=j.getViewportCount();for(let ce=0;ce<re;ce++){let Me=j.getViewport(ce);a.set(r.x*Me.x,r.y*Me.y,r.x*Me.z,r.y*Me.w),Y.viewport(a),j.updateMatrices(te,ce),i=j.getFrustum(),w(L,F,j.camera,te,this.type)}j.isPointLightShadow!==!0&&this.type===Ai&&M(j,F),j.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(b,T,V)};function M(P,L){let F=e.update(v);f.defines.VSM_SAMPLES!==P.blurSamples&&(f.defines.VSM_SAMPLES=P.blurSamples,d.defines.VSM_SAMPLES=P.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new an(s.x,s.y)),f.uniforms.shadow_pass.value=P.map.texture,f.uniforms.resolution.value=P.mapSize,f.uniforms.radius.value=P.radius,n.setRenderTarget(P.mapPass),n.clear(),n.renderBufferDirect(L,null,F,f,v,null),d.uniforms.shadow_pass.value=P.mapPass.texture,d.uniforms.resolution.value=P.mapSize,d.uniforms.radius.value=P.radius,n.setRenderTarget(P.map),n.clear(),n.renderBufferDirect(L,null,F,d,v,null)}function _(P,L,F,b){let T=null,V=F.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(V!==void 0)T=V;else if(T=F.isPointLight===!0?l:o,n.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){let Y=T.uuid,he=L.uuid,U=h[Y];U===void 0&&(U={},h[Y]=U);let z=U[he];z===void 0&&(z=T.clone(),U[he]=z,L.addEventListener("dispose",I)),T=z}if(T.visible=L.visible,T.wireframe=L.wireframe,b===Ai?T.side=L.shadowSide!==null?L.shadowSide:L.side:T.side=L.shadowSide!==null?L.shadowSide:u[L.side],T.alphaMap=L.alphaMap,T.alphaTest=L.alphaTest,T.map=L.map,T.clipShadows=L.clipShadows,T.clippingPlanes=L.clippingPlanes,T.clipIntersection=L.clipIntersection,T.displacementMap=L.displacementMap,T.displacementScale=L.displacementScale,T.displacementBias=L.displacementBias,T.wireframeLinewidth=L.wireframeLinewidth,T.linewidth=L.linewidth,F.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let Y=n.properties.get(T);Y.light=F}return T}function w(P,L,F,b,T){if(P.visible===!1)return;if(P.layers.test(L.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&T===Ai)&&(!P.frustumCulled||i.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,P.matrixWorld);let he=e.update(P),U=P.material;if(Array.isArray(U)){let z=he.groups;for(let Z=0,te=z.length;Z<te;Z++){let j=z[Z],J=U[j.materialIndex];if(J&&J.visible){let re=_(P,J,b,T);P.onBeforeShadow(n,P,L,F,he,re,j),n.renderBufferDirect(F,null,he,re,P,j),P.onAfterShadow(n,P,L,F,he,re,j)}}}else if(U.visible){let z=_(P,U,b,T);P.onBeforeShadow(n,P,L,F,he,z,null),n.renderBufferDirect(F,null,he,z,P,null),P.onAfterShadow(n,P,L,F,he,z,null)}}let Y=P.children;for(let he=0,U=Y.length;he<U;he++)w(Y[he],L,F,b,T)}function I(P){P.target.removeEventListener("dispose",I);for(let F in h){let b=h[F],T=P.target.uuid;T in b&&(b[T].dispose(),delete b[T])}}}function Mv(n,e,t){let i=t.isWebGL2;function s(){let D=!1,pe=new At,me=null,He=new At(0,0,0,0);return{setMask:function(Oe){me!==Oe&&!D&&(n.colorMask(Oe,Oe,Oe,Oe),me=Oe)},setLocked:function(Oe){D=Oe},setClear:function(Oe,vt,yt,Kt,Mn){Mn===!0&&(Oe*=Kt,vt*=Kt,yt*=Kt),pe.set(Oe,vt,yt,Kt),He.equals(pe)===!1&&(n.clearColor(Oe,vt,yt,Kt),He.copy(pe))},reset:function(){D=!1,me=null,He.set(-1,0,0,0)}}}function r(){let D=!1,pe=null,me=null,He=null;return{setTest:function(Oe){Oe?Ke(n.DEPTH_TEST):ke(n.DEPTH_TEST)},setMask:function(Oe){pe!==Oe&&!D&&(n.depthMask(Oe),pe=Oe)},setFunc:function(Oe){if(me!==Oe){switch(Oe){case nm:n.depthFunc(n.NEVER);break;case im:n.depthFunc(n.ALWAYS);break;case sm:n.depthFunc(n.LESS);break;case ao:n.depthFunc(n.LEQUAL);break;case rm:n.depthFunc(n.EQUAL);break;case am:n.depthFunc(n.GEQUAL);break;case om:n.depthFunc(n.GREATER);break;case lm:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}me=Oe}},setLocked:function(Oe){D=Oe},setClear:function(Oe){He!==Oe&&(n.clearDepth(Oe),He=Oe)},reset:function(){D=!1,pe=null,me=null,He=null}}}function a(){let D=!1,pe=null,me=null,He=null,Oe=null,vt=null,yt=null,Kt=null,Mn=null;return{setTest:function(Mt){D||(Mt?Ke(n.STENCIL_TEST):ke(n.STENCIL_TEST))},setMask:function(Mt){pe!==Mt&&!D&&(n.stencilMask(Mt),pe=Mt)},setFunc:function(Mt,bn,ui){(me!==Mt||He!==bn||Oe!==ui)&&(n.stencilFunc(Mt,bn,ui),me=Mt,He=bn,Oe=ui)},setOp:function(Mt,bn,ui){(vt!==Mt||yt!==bn||Kt!==ui)&&(n.stencilOp(Mt,bn,ui),vt=Mt,yt=bn,Kt=ui)},setLocked:function(Mt){D=Mt},setClear:function(Mt){Mn!==Mt&&(n.clearStencil(Mt),Mn=Mt)},reset:function(){D=!1,pe=null,me=null,He=null,Oe=null,vt=null,yt=null,Kt=null,Mn=null}}}let o=new s,l=new r,h=new a,c=new WeakMap,u=new WeakMap,f={},d={},g=new WeakMap,v=[],p=null,m=!1,M=null,_=null,w=null,I=null,P=null,L=null,F=null,b=new Q(0,0,0),T=0,V=!1,Y=null,he=null,U=null,z=null,Z=null,te=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,J=0,re=n.getParameter(n.VERSION);re.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(re)[1]),j=J>=1):re.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(re)[1]),j=J>=2);let ce=null,Me={},q=n.getParameter(n.SCISSOR_BOX),ne=n.getParameter(n.VIEWPORT),ve=new At().fromArray(q),Le=new At().fromArray(ne);function Pe(D,pe,me,He){let Oe=new Uint8Array(4),vt=n.createTexture();n.bindTexture(D,vt),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let yt=0;yt<me;yt++)i&&(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)?n.texImage3D(pe,0,n.RGBA,1,1,He,0,n.RGBA,n.UNSIGNED_BYTE,Oe):n.texImage2D(pe+yt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Oe);return vt}let $e={};$e[n.TEXTURE_2D]=Pe(n.TEXTURE_2D,n.TEXTURE_2D,1),$e[n.TEXTURE_CUBE_MAP]=Pe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&($e[n.TEXTURE_2D_ARRAY]=Pe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),$e[n.TEXTURE_3D]=Pe(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),h.setClear(0),Ke(n.DEPTH_TEST),l.setFunc(ao),et(!1),A(au),Ke(n.CULL_FACE),Te(di);function Ke(D){f[D]!==!0&&(n.enable(D),f[D]=!0)}function ke(D){f[D]!==!1&&(n.disable(D),f[D]=!1)}function ht(D,pe){return d[D]!==pe?(n.bindFramebuffer(D,pe),d[D]=pe,i&&(D===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=pe),D===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=pe)),!0):!1}function B(D,pe){let me=v,He=!1;if(D)if(me=g.get(pe),me===void 0&&(me=[],g.set(pe,me)),D.isWebGLMultipleRenderTargets){let Oe=D.texture;if(me.length!==Oe.length||me[0]!==n.COLOR_ATTACHMENT0){for(let vt=0,yt=Oe.length;vt<yt;vt++)me[vt]=n.COLOR_ATTACHMENT0+vt;me.length=Oe.length,He=!0}}else me[0]!==n.COLOR_ATTACHMENT0&&(me[0]=n.COLOR_ATTACHMENT0,He=!0);else me[0]!==n.BACK&&(me[0]=n.BACK,He=!0);He&&(t.isWebGL2?n.drawBuffers(me):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(me))}function yn(D){return p!==D?(n.useProgram(D),p=D,!0):!1}let Ne={[gs]:n.FUNC_ADD,[Hp]:n.FUNC_SUBTRACT,[Gp]:n.FUNC_REVERSE_SUBTRACT};if(i)Ne[cu]=n.MIN,Ne[hu]=n.MAX;else{let D=e.get("EXT_blend_minmax");D!==null&&(Ne[cu]=D.MIN_EXT,Ne[hu]=D.MAX_EXT)}let qe={[Vp]:n.ZERO,[Wp]:n.ONE,[Xp]:n.SRC_COLOR,[pc]:n.SRC_ALPHA,[Kp]:n.SRC_ALPHA_SATURATE,[$p]:n.DST_COLOR,[Yp]:n.DST_ALPHA,[qp]:n.ONE_MINUS_SRC_COLOR,[mc]:n.ONE_MINUS_SRC_ALPHA,[Jp]:n.ONE_MINUS_DST_COLOR,[Zp]:n.ONE_MINUS_DST_ALPHA,[jp]:n.CONSTANT_COLOR,[Qp]:n.ONE_MINUS_CONSTANT_COLOR,[em]:n.CONSTANT_ALPHA,[tm]:n.ONE_MINUS_CONSTANT_ALPHA};function Te(D,pe,me,He,Oe,vt,yt,Kt,Mn,Mt){if(D===di){m===!0&&(ke(n.BLEND),m=!1);return}if(m===!1&&(Ke(n.BLEND),m=!0),D!==kp){if(D!==M||Mt!==V){if((_!==gs||P!==gs)&&(n.blendEquation(n.FUNC_ADD),_=gs,P=gs),Mt)switch(D){case $i:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ht:n.blendFunc(n.ONE,n.ONE);break;case ou:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case lu:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case $i:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ht:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case ou:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case lu:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}w=null,I=null,L=null,F=null,b.set(0,0,0),T=0,M=D,V=Mt}return}Oe=Oe||pe,vt=vt||me,yt=yt||He,(pe!==_||Oe!==P)&&(n.blendEquationSeparate(Ne[pe],Ne[Oe]),_=pe,P=Oe),(me!==w||He!==I||vt!==L||yt!==F)&&(n.blendFuncSeparate(qe[me],qe[He],qe[vt],qe[yt]),w=me,I=He,L=vt,F=yt),(Kt.equals(b)===!1||Mn!==T)&&(n.blendColor(Kt.r,Kt.g,Kt.b,Mn),b.copy(Kt),T=Mn),M=D,V=!1}function Lt(D,pe){D.side===Rt?ke(n.CULL_FACE):Ke(n.CULL_FACE);let me=D.side===Ln;pe&&(me=!me),et(me),D.blending===$i&&D.transparent===!1?Te(di):Te(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),l.setFunc(D.depthFunc),l.setTest(D.depthTest),l.setMask(D.depthWrite),o.setMask(D.colorWrite);let He=D.stencilWrite;h.setTest(He),He&&(h.setMask(D.stencilWriteMask),h.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),h.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),H(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?Ke(n.SAMPLE_ALPHA_TO_COVERAGE):ke(n.SAMPLE_ALPHA_TO_COVERAGE)}function et(D){Y!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),Y=D)}function A(D){D!==zp?(Ke(n.CULL_FACE),D!==he&&(D===au?n.cullFace(n.BACK):D===Bp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ke(n.CULL_FACE),he=D}function E(D){D!==U&&(j&&n.lineWidth(D),U=D)}function H(D,pe,me){D?(Ke(n.POLYGON_OFFSET_FILL),(z!==pe||Z!==me)&&(n.polygonOffset(pe,me),z=pe,Z=me)):ke(n.POLYGON_OFFSET_FILL)}function oe(D){D?Ke(n.SCISSOR_TEST):ke(n.SCISSOR_TEST)}function se(D){D===void 0&&(D=n.TEXTURE0+te-1),ce!==D&&(n.activeTexture(D),ce=D)}function le(D,pe,me){me===void 0&&(ce===null?me=n.TEXTURE0+te-1:me=ce);let He=Me[me];He===void 0&&(He={type:void 0,texture:void 0},Me[me]=He),(He.type!==D||He.texture!==pe)&&(ce!==me&&(n.activeTexture(me),ce=me),n.bindTexture(D,pe||$e[D]),He.type=D,He.texture=pe)}function Ae(){let D=Me[ce];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function xe(){try{n.compressedTexImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ee(){try{n.compressedTexImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Be(){try{n.texSubImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function tt(){try{n.texSubImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ie(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function pt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ot(){try{n.texStorage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function We(){try{n.texStorage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function De(){try{n.texImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Se(){try{n.texImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function je(D){ve.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),ve.copy(D))}function ft(D){Le.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),Le.copy(D))}function Nt(D,pe){let me=u.get(pe);me===void 0&&(me=new WeakMap,u.set(pe,me));let He=me.get(D);He===void 0&&(He=n.getUniformBlockIndex(pe,D.name),me.set(D,He))}function st(D,pe){let He=u.get(pe).get(D);c.get(pe)!==He&&(n.uniformBlockBinding(pe,He,D.__bindingPointIndex),c.set(pe,He))}function fe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},ce=null,Me={},d={},g=new WeakMap,v=[],p=null,m=!1,M=null,_=null,w=null,I=null,P=null,L=null,F=null,b=new Q(0,0,0),T=0,V=!1,Y=null,he=null,U=null,z=null,Z=null,ve.set(0,0,n.canvas.width,n.canvas.height),Le.set(0,0,n.canvas.width,n.canvas.height),o.reset(),l.reset(),h.reset()}return{buffers:{color:o,depth:l,stencil:h},enable:Ke,disable:ke,bindFramebuffer:ht,drawBuffers:B,useProgram:yn,setBlending:Te,setMaterial:Lt,setFlipSided:et,setCullFace:A,setLineWidth:E,setPolygonOffset:H,setScissorTest:oe,activeTexture:se,bindTexture:le,unbindTexture:Ae,compressedTexImage2D:xe,compressedTexImage3D:Ee,texImage2D:De,texImage3D:Se,updateUBOMapping:Nt,uniformBlockBinding:st,texStorage2D:ot,texStorage3D:We,texSubImage2D:Be,texSubImage3D:tt,compressedTexSubImage2D:ie,compressedTexSubImage3D:pt,scissor:je,viewport:ft,reset:fe}}function bv(n,e,t,i,s,r,a){let o=s.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,E){return d?new OffscreenCanvas(A,E):po("canvas")}function v(A,E,H,oe){let se=1;if((A.width>oe||A.height>oe)&&(se=oe/Math.max(A.width,A.height)),se<1||E===!0)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap){let le=E?bc:Math.floor,Ae=le(se*A.width),xe=le(se*A.height);u===void 0&&(u=g(Ae,xe));let Ee=H?g(Ae,xe):u;return Ee.width=Ae,Ee.height=xe,Ee.getContext("2d").drawImage(A,0,0,Ae,xe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+A.width+"x"+A.height+") to ("+Ae+"x"+xe+")."),Ee}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+A.width+"x"+A.height+")."),A;return A}function p(A){return Gu(A.width)&&Gu(A.height)}function m(A){return o?!1:A.wrapS!==ii||A.wrapT!==ii||A.minFilter!==wn&&A.minFilter!==Vn}function M(A,E){return A.generateMipmaps&&E&&A.minFilter!==wn&&A.minFilter!==Vn}function _(A){n.generateMipmap(A)}function w(A,E,H,oe,se=!1){if(o===!1)return E;if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let le=E;if(E===n.RED&&(H===n.FLOAT&&(le=n.R32F),H===n.HALF_FLOAT&&(le=n.R16F),H===n.UNSIGNED_BYTE&&(le=n.R8)),E===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(le=n.R8UI),H===n.UNSIGNED_SHORT&&(le=n.R16UI),H===n.UNSIGNED_INT&&(le=n.R32UI),H===n.BYTE&&(le=n.R8I),H===n.SHORT&&(le=n.R16I),H===n.INT&&(le=n.R32I)),E===n.RG&&(H===n.FLOAT&&(le=n.RG32F),H===n.HALF_FLOAT&&(le=n.RG16F),H===n.UNSIGNED_BYTE&&(le=n.RG8)),E===n.RGBA){let Ae=se?co:mt.getTransfer(oe);H===n.FLOAT&&(le=n.RGBA32F),H===n.HALF_FLOAT&&(le=n.RGBA16F),H===n.UNSIGNED_BYTE&&(le=Ae===bt?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT_4_4_4_4&&(le=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(le=n.RGB5_A1)}return(le===n.R16F||le===n.R32F||le===n.RG16F||le===n.RG32F||le===n.RGBA16F||le===n.RGBA32F)&&e.get("EXT_color_buffer_float"),le}function I(A,E,H){return M(A,H)===!0||A.isFramebufferTexture&&A.minFilter!==wn&&A.minFilter!==Vn?Math.log2(Math.max(E.width,E.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?E.mipmaps.length:1}function P(A){return A===wn||A===uu||A===Ll?n.NEAREST:n.LINEAR}function L(A){let E=A.target;E.removeEventListener("dispose",L),b(E),E.isVideoTexture&&c.delete(E)}function F(A){let E=A.target;E.removeEventListener("dispose",F),V(E)}function b(A){let E=i.get(A);if(E.__webglInit===void 0)return;let H=A.source,oe=f.get(H);if(oe){let se=oe[E.__cacheKey];se.usedTimes--,se.usedTimes===0&&T(A),Object.keys(oe).length===0&&f.delete(H)}i.remove(A)}function T(A){let E=i.get(A);n.deleteTexture(E.__webglTexture);let H=A.source,oe=f.get(H);delete oe[E.__cacheKey],a.memory.textures--}function V(A){let E=A.texture,H=i.get(A),oe=i.get(E);if(oe.__webglTexture!==void 0&&(n.deleteTexture(oe.__webglTexture),a.memory.textures--),A.depthTexture&&A.depthTexture.dispose(),A.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(H.__webglFramebuffer[se]))for(let le=0;le<H.__webglFramebuffer[se].length;le++)n.deleteFramebuffer(H.__webglFramebuffer[se][le]);else n.deleteFramebuffer(H.__webglFramebuffer[se]);H.__webglDepthbuffer&&n.deleteRenderbuffer(H.__webglDepthbuffer[se])}else{if(Array.isArray(H.__webglFramebuffer))for(let se=0;se<H.__webglFramebuffer.length;se++)n.deleteFramebuffer(H.__webglFramebuffer[se]);else n.deleteFramebuffer(H.__webglFramebuffer);if(H.__webglDepthbuffer&&n.deleteRenderbuffer(H.__webglDepthbuffer),H.__webglMultisampledFramebuffer&&n.deleteFramebuffer(H.__webglMultisampledFramebuffer),H.__webglColorRenderbuffer)for(let se=0;se<H.__webglColorRenderbuffer.length;se++)H.__webglColorRenderbuffer[se]&&n.deleteRenderbuffer(H.__webglColorRenderbuffer[se]);H.__webglDepthRenderbuffer&&n.deleteRenderbuffer(H.__webglDepthRenderbuffer)}if(A.isWebGLMultipleRenderTargets)for(let se=0,le=E.length;se<le;se++){let Ae=i.get(E[se]);Ae.__webglTexture&&(n.deleteTexture(Ae.__webglTexture),a.memory.textures--),i.remove(E[se])}i.remove(E),i.remove(A)}let Y=0;function he(){Y=0}function U(){let A=Y;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),Y+=1,A}function z(A){let E=[];return E.push(A.wrapS),E.push(A.wrapT),E.push(A.wrapR||0),E.push(A.magFilter),E.push(A.minFilter),E.push(A.anisotropy),E.push(A.internalFormat),E.push(A.format),E.push(A.type),E.push(A.generateMipmaps),E.push(A.premultiplyAlpha),E.push(A.flipY),E.push(A.unpackAlignment),E.push(A.colorSpace),E.join()}function Z(A,E){let H=i.get(A);if(A.isVideoTexture&&Lt(A),A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version){let oe=A.image;if(oe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ve(H,A,E);return}}t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+E)}function te(A,E){let H=i.get(A);if(A.version>0&&H.__version!==A.version){ve(H,A,E);return}t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+E)}function j(A,E){let H=i.get(A);if(A.version>0&&H.__version!==A.version){ve(H,A,E);return}t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+E)}function J(A,E){let H=i.get(A);if(A.version>0&&H.__version!==A.version){Le(H,A,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+E)}let re={[In]:n.REPEAT,[ii]:n.CLAMP_TO_EDGE,[_c]:n.MIRRORED_REPEAT},ce={[wn]:n.NEAREST,[uu]:n.NEAREST_MIPMAP_NEAREST,[Ll]:n.NEAREST_MIPMAP_LINEAR,[Vn]:n.LINEAR,[xm]:n.LINEAR_MIPMAP_NEAREST,[Vr]:n.LINEAR_MIPMAP_LINEAR},Me={[Rm]:n.NEVER,[Um]:n.ALWAYS,[Cm]:n.LESS,[qf]:n.LEQUAL,[Pm]:n.EQUAL,[Dm]:n.GEQUAL,[Lm]:n.GREATER,[Im]:n.NOTEQUAL};function q(A,E,H){if(H?(n.texParameteri(A,n.TEXTURE_WRAP_S,re[E.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,re[E.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,re[E.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,ce[E.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,ce[E.minFilter])):(n.texParameteri(A,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(A,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(E.wrapS!==ii||E.wrapT!==ii)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(A,n.TEXTURE_MAG_FILTER,P(E.magFilter)),n.texParameteri(A,n.TEXTURE_MIN_FILTER,P(E.minFilter)),E.minFilter!==wn&&E.minFilter!==Vn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),E.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,Me[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let oe=e.get("EXT_texture_filter_anisotropic");if(E.magFilter===wn||E.minFilter!==Ll&&E.minFilter!==Vr||E.type===Zi&&e.has("OES_texture_float_linear")===!1||o===!1&&E.type===zn&&e.has("OES_texture_half_float_linear")===!1)return;(E.anisotropy>1||i.get(E).__currentAnisotropy)&&(n.texParameterf(A,oe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy)}}function ne(A,E){let H=!1;A.__webglInit===void 0&&(A.__webglInit=!0,E.addEventListener("dispose",L));let oe=E.source,se=f.get(oe);se===void 0&&(se={},f.set(oe,se));let le=z(E);if(le!==A.__cacheKey){se[le]===void 0&&(se[le]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,H=!0),se[le].usedTimes++;let Ae=se[A.__cacheKey];Ae!==void 0&&(se[A.__cacheKey].usedTimes--,Ae.usedTimes===0&&T(E)),A.__cacheKey=le,A.__webglTexture=se[le].texture}return H}function ve(A,E,H){let oe=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(oe=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(oe=n.TEXTURE_3D);let se=ne(A,E),le=E.source;t.bindTexture(oe,A.__webglTexture,n.TEXTURE0+H);let Ae=i.get(le);if(le.version!==Ae.__version||se===!0){t.activeTexture(n.TEXTURE0+H);let xe=mt.getPrimaries(mt.workingColorSpace),Ee=E.colorSpace===Wn?null:mt.getPrimaries(E.colorSpace),Be=E.colorSpace===Wn||xe===Ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be);let tt=m(E)&&p(E.image)===!1,ie=v(E.image,tt,!1,s.maxTextureSize);ie=et(E,ie);let pt=p(ie)||o,ot=r.convert(E.format,E.colorSpace),We=r.convert(E.type),De=w(E.internalFormat,ot,We,E.colorSpace,E.isVideoTexture);q(oe,E,pt);let Se,je=E.mipmaps,ft=o&&E.isVideoTexture!==!0&&De!==Wf,Nt=Ae.__version===void 0||se===!0,st=I(E,ie,pt);if(E.isDepthTexture)De=n.DEPTH_COMPONENT,o?E.type===Zi?De=n.DEPTH_COMPONENT32F:E.type===Yi?De=n.DEPTH_COMPONENT24:E.type===vs?De=n.DEPTH24_STENCIL8:De=n.DEPTH_COMPONENT16:E.type===Zi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),E.format===ys&&De===n.DEPTH_COMPONENT&&E.type!==rh&&E.type!==Yi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),E.type=Yi,We=r.convert(E.type)),E.format===rr&&De===n.DEPTH_COMPONENT&&(De=n.DEPTH_STENCIL,E.type!==vs&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),E.type=vs,We=r.convert(E.type))),Nt&&(ft?t.texStorage2D(n.TEXTURE_2D,1,De,ie.width,ie.height):t.texImage2D(n.TEXTURE_2D,0,De,ie.width,ie.height,0,ot,We,null));else if(E.isDataTexture)if(je.length>0&&pt){ft&&Nt&&t.texStorage2D(n.TEXTURE_2D,st,De,je[0].width,je[0].height);for(let fe=0,D=je.length;fe<D;fe++)Se=je[fe],ft?t.texSubImage2D(n.TEXTURE_2D,fe,0,0,Se.width,Se.height,ot,We,Se.data):t.texImage2D(n.TEXTURE_2D,fe,De,Se.width,Se.height,0,ot,We,Se.data);E.generateMipmaps=!1}else ft?(Nt&&t.texStorage2D(n.TEXTURE_2D,st,De,ie.width,ie.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,ie.width,ie.height,ot,We,ie.data)):t.texImage2D(n.TEXTURE_2D,0,De,ie.width,ie.height,0,ot,We,ie.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ft&&Nt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,st,De,je[0].width,je[0].height,ie.depth);for(let fe=0,D=je.length;fe<D;fe++)Se=je[fe],E.format!==si?ot!==null?ft?t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,0,Se.width,Se.height,ie.depth,ot,Se.data,0,0):t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,fe,De,Se.width,Se.height,ie.depth,0,Se.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ft?t.texSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,0,Se.width,Se.height,ie.depth,ot,We,Se.data):t.texImage3D(n.TEXTURE_2D_ARRAY,fe,De,Se.width,Se.height,ie.depth,0,ot,We,Se.data)}else{ft&&Nt&&t.texStorage2D(n.TEXTURE_2D,st,De,je[0].width,je[0].height);for(let fe=0,D=je.length;fe<D;fe++)Se=je[fe],E.format!==si?ot!==null?ft?t.compressedTexSubImage2D(n.TEXTURE_2D,fe,0,0,Se.width,Se.height,ot,Se.data):t.compressedTexImage2D(n.TEXTURE_2D,fe,De,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ft?t.texSubImage2D(n.TEXTURE_2D,fe,0,0,Se.width,Se.height,ot,We,Se.data):t.texImage2D(n.TEXTURE_2D,fe,De,Se.width,Se.height,0,ot,We,Se.data)}else if(E.isDataArrayTexture)ft?(Nt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,st,De,ie.width,ie.height,ie.depth),t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,ot,We,ie.data)):t.texImage3D(n.TEXTURE_2D_ARRAY,0,De,ie.width,ie.height,ie.depth,0,ot,We,ie.data);else if(E.isData3DTexture)ft?(Nt&&t.texStorage3D(n.TEXTURE_3D,st,De,ie.width,ie.height,ie.depth),t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,ot,We,ie.data)):t.texImage3D(n.TEXTURE_3D,0,De,ie.width,ie.height,ie.depth,0,ot,We,ie.data);else if(E.isFramebufferTexture){if(Nt)if(ft)t.texStorage2D(n.TEXTURE_2D,st,De,ie.width,ie.height);else{let fe=ie.width,D=ie.height;for(let pe=0;pe<st;pe++)t.texImage2D(n.TEXTURE_2D,pe,De,fe,D,0,ot,We,null),fe>>=1,D>>=1}}else if(je.length>0&&pt){ft&&Nt&&t.texStorage2D(n.TEXTURE_2D,st,De,je[0].width,je[0].height);for(let fe=0,D=je.length;fe<D;fe++)Se=je[fe],ft?t.texSubImage2D(n.TEXTURE_2D,fe,0,0,ot,We,Se):t.texImage2D(n.TEXTURE_2D,fe,De,ot,We,Se);E.generateMipmaps=!1}else ft?(Nt&&t.texStorage2D(n.TEXTURE_2D,st,De,ie.width,ie.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,ot,We,ie)):t.texImage2D(n.TEXTURE_2D,0,De,ot,We,ie);M(E,pt)&&_(oe),Ae.__version=le.version,E.onUpdate&&E.onUpdate(E)}A.__version=E.version}function Le(A,E,H){if(E.image.length!==6)return;let oe=ne(A,E),se=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+H);let le=i.get(se);if(se.version!==le.__version||oe===!0){t.activeTexture(n.TEXTURE0+H);let Ae=mt.getPrimaries(mt.workingColorSpace),xe=E.colorSpace===Wn?null:mt.getPrimaries(E.colorSpace),Ee=E.colorSpace===Wn||Ae===xe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let Be=E.isCompressedTexture||E.image[0].isCompressedTexture,tt=E.image[0]&&E.image[0].isDataTexture,ie=[];for(let fe=0;fe<6;fe++)!Be&&!tt?ie[fe]=v(E.image[fe],!1,!0,s.maxCubemapSize):ie[fe]=tt?E.image[fe].image:E.image[fe],ie[fe]=et(E,ie[fe]);let pt=ie[0],ot=p(pt)||o,We=r.convert(E.format,E.colorSpace),De=r.convert(E.type),Se=w(E.internalFormat,We,De,E.colorSpace),je=o&&E.isVideoTexture!==!0,ft=le.__version===void 0||oe===!0,Nt=I(E,pt,ot);q(n.TEXTURE_CUBE_MAP,E,ot);let st;if(Be){je&&ft&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Nt,Se,pt.width,pt.height);for(let fe=0;fe<6;fe++){st=ie[fe].mipmaps;for(let D=0;D<st.length;D++){let pe=st[D];E.format!==si?We!==null?je?t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,D,0,0,pe.width,pe.height,We,pe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,D,Se,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):je?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,D,0,0,pe.width,pe.height,We,De,pe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,D,Se,pe.width,pe.height,0,We,De,pe.data)}}}else{st=E.mipmaps,je&&ft&&(st.length>0&&Nt++,t.texStorage2D(n.TEXTURE_CUBE_MAP,Nt,Se,ie[0].width,ie[0].height));for(let fe=0;fe<6;fe++)if(tt){je?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,ie[fe].width,ie[fe].height,We,De,ie[fe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,Se,ie[fe].width,ie[fe].height,0,We,De,ie[fe].data);for(let D=0;D<st.length;D++){let me=st[D].image[fe].image;je?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,D+1,0,0,me.width,me.height,We,De,me.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,D+1,Se,me.width,me.height,0,We,De,me.data)}}else{je?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,We,De,ie[fe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,Se,We,De,ie[fe]);for(let D=0;D<st.length;D++){let pe=st[D];je?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,D+1,0,0,We,De,pe.image[fe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,D+1,Se,We,De,pe.image[fe])}}}M(E,ot)&&_(n.TEXTURE_CUBE_MAP),le.__version=se.version,E.onUpdate&&E.onUpdate(E)}A.__version=E.version}function Pe(A,E,H,oe,se,le){let Ae=r.convert(H.format,H.colorSpace),xe=r.convert(H.type),Ee=w(H.internalFormat,Ae,xe,H.colorSpace);if(!i.get(E).__hasExternalTextures){let tt=Math.max(1,E.width>>le),ie=Math.max(1,E.height>>le);se===n.TEXTURE_3D||se===n.TEXTURE_2D_ARRAY?t.texImage3D(se,le,Ee,tt,ie,E.depth,0,Ae,xe,null):t.texImage2D(se,le,Ee,tt,ie,0,Ae,xe,null)}t.bindFramebuffer(n.FRAMEBUFFER,A),Te(E)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,oe,se,i.get(H).__webglTexture,0,qe(E)):(se===n.TEXTURE_2D||se>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,oe,se,i.get(H).__webglTexture,le),t.bindFramebuffer(n.FRAMEBUFFER,null)}function $e(A,E,H){if(n.bindRenderbuffer(n.RENDERBUFFER,A),E.depthBuffer&&!E.stencilBuffer){let oe=o===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(H||Te(E)){let se=E.depthTexture;se&&se.isDepthTexture&&(se.type===Zi?oe=n.DEPTH_COMPONENT32F:se.type===Yi&&(oe=n.DEPTH_COMPONENT24));let le=qe(E);Te(E)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,le,oe,E.width,E.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,le,oe,E.width,E.height)}else n.renderbufferStorage(n.RENDERBUFFER,oe,E.width,E.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,A)}else if(E.depthBuffer&&E.stencilBuffer){let oe=qe(E);H&&Te(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,oe,n.DEPTH24_STENCIL8,E.width,E.height):Te(E)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,oe,n.DEPTH24_STENCIL8,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,A)}else{let oe=E.isWebGLMultipleRenderTargets===!0?E.texture:[E.texture];for(let se=0;se<oe.length;se++){let le=oe[se],Ae=r.convert(le.format,le.colorSpace),xe=r.convert(le.type),Ee=w(le.internalFormat,Ae,xe,le.colorSpace),Be=qe(E);H&&Te(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Be,Ee,E.width,E.height):Te(E)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Be,Ee,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Ee,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ke(A,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,A),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(E.depthTexture).__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),Z(E.depthTexture,0);let oe=i.get(E.depthTexture).__webglTexture,se=qe(E);if(E.depthTexture.format===ys)Te(E)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,oe,0,se):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,oe,0);else if(E.depthTexture.format===rr)Te(E)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,oe,0,se):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,oe,0);else throw new Error("Unknown depthTexture format")}function ke(A){let E=i.get(A),H=A.isWebGLCubeRenderTarget===!0;if(A.depthTexture&&!E.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");Ke(E.__webglFramebuffer,A)}else if(H){E.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[oe]),E.__webglDepthbuffer[oe]=n.createRenderbuffer(),$e(E.__webglDepthbuffer[oe],A,!1)}else t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer=n.createRenderbuffer(),$e(E.__webglDepthbuffer,A,!1);t.bindFramebuffer(n.FRAMEBUFFER,null)}function ht(A,E,H){let oe=i.get(A);E!==void 0&&Pe(oe.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&ke(A)}function B(A){let E=A.texture,H=i.get(A),oe=i.get(E);A.addEventListener("dispose",F),A.isWebGLMultipleRenderTargets!==!0&&(oe.__webglTexture===void 0&&(oe.__webglTexture=n.createTexture()),oe.__version=E.version,a.memory.textures++);let se=A.isWebGLCubeRenderTarget===!0,le=A.isWebGLMultipleRenderTargets===!0,Ae=p(A)||o;if(se){H.__webglFramebuffer=[];for(let xe=0;xe<6;xe++)if(o&&E.mipmaps&&E.mipmaps.length>0){H.__webglFramebuffer[xe]=[];for(let Ee=0;Ee<E.mipmaps.length;Ee++)H.__webglFramebuffer[xe][Ee]=n.createFramebuffer()}else H.__webglFramebuffer[xe]=n.createFramebuffer()}else{if(o&&E.mipmaps&&E.mipmaps.length>0){H.__webglFramebuffer=[];for(let xe=0;xe<E.mipmaps.length;xe++)H.__webglFramebuffer[xe]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(le)if(s.drawBuffers){let xe=A.texture;for(let Ee=0,Be=xe.length;Ee<Be;Ee++){let tt=i.get(xe[Ee]);tt.__webglTexture===void 0&&(tt.__webglTexture=n.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&A.samples>0&&Te(A)===!1){let xe=le?E:[E];H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let Ee=0;Ee<xe.length;Ee++){let Be=xe[Ee];H.__webglColorRenderbuffer[Ee]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[Ee]);let tt=r.convert(Be.format,Be.colorSpace),ie=r.convert(Be.type),pt=w(Be.internalFormat,tt,ie,Be.colorSpace,A.isXRRenderTarget===!0),ot=qe(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,ot,pt,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.RENDERBUFFER,H.__webglColorRenderbuffer[Ee])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),$e(H.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(se){t.bindTexture(n.TEXTURE_CUBE_MAP,oe.__webglTexture),q(n.TEXTURE_CUBE_MAP,E,Ae);for(let xe=0;xe<6;xe++)if(o&&E.mipmaps&&E.mipmaps.length>0)for(let Ee=0;Ee<E.mipmaps.length;Ee++)Pe(H.__webglFramebuffer[xe][Ee],A,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ee);else Pe(H.__webglFramebuffer[xe],A,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0);M(E,Ae)&&_(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(le){let xe=A.texture;for(let Ee=0,Be=xe.length;Ee<Be;Ee++){let tt=xe[Ee],ie=i.get(tt);t.bindTexture(n.TEXTURE_2D,ie.__webglTexture),q(n.TEXTURE_2D,tt,Ae),Pe(H.__webglFramebuffer,A,tt,n.COLOR_ATTACHMENT0+Ee,n.TEXTURE_2D,0),M(tt,Ae)&&_(n.TEXTURE_2D)}t.unbindTexture()}else{let xe=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(o?xe=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(xe,oe.__webglTexture),q(xe,E,Ae),o&&E.mipmaps&&E.mipmaps.length>0)for(let Ee=0;Ee<E.mipmaps.length;Ee++)Pe(H.__webglFramebuffer[Ee],A,E,n.COLOR_ATTACHMENT0,xe,Ee);else Pe(H.__webglFramebuffer,A,E,n.COLOR_ATTACHMENT0,xe,0);M(E,Ae)&&_(xe),t.unbindTexture()}A.depthBuffer&&ke(A)}function yn(A){let E=p(A)||o,H=A.isWebGLMultipleRenderTargets===!0?A.texture:[A.texture];for(let oe=0,se=H.length;oe<se;oe++){let le=H[oe];if(M(le,E)){let Ae=A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,xe=i.get(le).__webglTexture;t.bindTexture(Ae,xe),_(Ae),t.unbindTexture()}}}function Ne(A){if(o&&A.samples>0&&Te(A)===!1){let E=A.isWebGLMultipleRenderTargets?A.texture:[A.texture],H=A.width,oe=A.height,se=n.COLOR_BUFFER_BIT,le=[],Ae=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xe=i.get(A),Ee=A.isWebGLMultipleRenderTargets===!0;if(Ee)for(let Be=0;Be<E.length;Be++)t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let Be=0;Be<E.length;Be++){le.push(n.COLOR_ATTACHMENT0+Be),A.depthBuffer&&le.push(Ae);let tt=xe.__ignoreDepthValues!==void 0?xe.__ignoreDepthValues:!1;if(tt===!1&&(A.depthBuffer&&(se|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&(se|=n.STENCIL_BUFFER_BIT)),Ee&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,xe.__webglColorRenderbuffer[Be]),tt===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[Ae]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[Ae])),Ee){let ie=i.get(E[Be]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ie,0)}n.blitFramebuffer(0,0,H,oe,0,0,H,oe,se,n.NEAREST),h&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,le)}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Ee)for(let Be=0;Be<E.length;Be++){t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.RENDERBUFFER,xe.__webglColorRenderbuffer[Be]);let tt=i.get(E[Be]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.TEXTURE_2D,tt,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}}function qe(A){return Math.min(s.maxSamples,A.samples)}function Te(A){let E=i.get(A);return o&&A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Lt(A){let E=a.render.frame;c.get(A)!==E&&(c.set(A,E),A.update())}function et(A,E){let H=A.colorSpace,oe=A.format,se=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||A.format===yc||H!==Li&&H!==Wn&&(mt.getTransfer(H)===bt?o===!1?e.has("EXT_sRGB")===!0&&oe===si?(A.format=yc,A.minFilter=Vn,A.generateMipmaps=!1):E=mo.sRGBToLinear(E):(oe!==si||se!==Ki)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),E}this.allocateTextureUnit=U,this.resetTextureUnits=he,this.setTexture2D=Z,this.setTexture2DArray=te,this.setTexture3D=j,this.setTextureCube=J,this.rebindTextures=ht,this.setupRenderTarget=B,this.updateRenderTargetMipmap=yn,this.updateMultisampleRenderTarget=Ne,this.setupDepthRenderbuffer=ke,this.setupFrameBufferTexture=Pe,this.useMultisampledRTT=Te}function Ev(n,e,t){let i=t.isWebGL2;function s(r,a=Wn){let o,l=mt.getTransfer(a);if(r===Ki)return n.UNSIGNED_BYTE;if(r===Bf)return n.UNSIGNED_SHORT_4_4_4_4;if(r===kf)return n.UNSIGNED_SHORT_5_5_5_1;if(r===_m)return n.BYTE;if(r===vm)return n.SHORT;if(r===rh)return n.UNSIGNED_SHORT;if(r===zf)return n.INT;if(r===Yi)return n.UNSIGNED_INT;if(r===Zi)return n.FLOAT;if(r===zn)return i?n.HALF_FLOAT:(o=e.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===ym)return n.ALPHA;if(r===si)return n.RGBA;if(r===Mm)return n.LUMINANCE;if(r===bm)return n.LUMINANCE_ALPHA;if(r===ys)return n.DEPTH_COMPONENT;if(r===rr)return n.DEPTH_STENCIL;if(r===yc)return o=e.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===Em)return n.RED;if(r===Hf)return n.RED_INTEGER;if(r===Sm)return n.RG;if(r===Gf)return n.RG_INTEGER;if(r===Vf)return n.RGBA_INTEGER;if(r===Il||r===Dl||r===Ul||r===Nl)if(l===bt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===Il)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Dl)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Ul)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Nl)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===Il)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Dl)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Ul)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Nl)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===fu||r===du||r===pu||r===mu)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===fu)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===du)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===pu)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===mu)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Wf)return o=e.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===gu||r===xu)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(r===gu)return l===bt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===xu)return l===bt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===_u||r===vu||r===yu||r===Mu||r===bu||r===Eu||r===Su||r===wu||r===Tu||r===Au||r===Ru||r===Cu||r===Pu||r===Lu)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(r===_u)return l===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===vu)return l===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===yu)return l===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Mu)return l===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===bu)return l===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Eu)return l===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Su)return l===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===wu)return l===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Tu)return l===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Au)return l===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Ru)return l===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Cu)return l===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Pu)return l===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Lu)return l===bt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Ol||r===Iu||r===Du)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(r===Ol)return l===bt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Iu)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Du)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===wm||r===Uu||r===Nu||r===Ou)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(r===Ol)return o.COMPRESSED_RED_RGTC1_EXT;if(r===Uu)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Nu)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Ou)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===vs?i?n.UNSIGNED_INT_24_8:(o=e.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}var Nc=class extends xn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},kt=class extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}},Sv={type:"move"},kr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(let v of e.hand.values()){let p=t.getJointPose(v,i),m=this._getHandJoint(h,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let c=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],f=c.position.distanceTo(u.position),d=.02,g=.005;h.inputState.pinching&&f>d+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&f<=d-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Sv)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new kt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Oc=class extends es{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,h=null,c=null,u=null,f=null,d=null,g=null,v=t.getContextAttributes(),p=null,m=null,M=[],_=[],w=new ae,I=null,P=new xn;P.layers.enable(1),P.viewport=new At;let L=new xn;L.layers.enable(2),L.viewport=new At;let F=[P,L],b=new Nc;b.layers.enable(1),b.layers.enable(2);let T=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ne=M[q];return ne===void 0&&(ne=new kr,M[q]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(q){let ne=M[q];return ne===void 0&&(ne=new kr,M[q]=ne),ne.getGripSpace()},this.getHand=function(q){let ne=M[q];return ne===void 0&&(ne=new kr,M[q]=ne),ne.getHandSpace()};function Y(q){let ne=_.indexOf(q.inputSource);if(ne===-1)return;let ve=M[ne];ve!==void 0&&(ve.update(q.inputSource,q.frame,h||a),ve.dispatchEvent({type:q.type,data:q.inputSource}))}function he(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",he),s.removeEventListener("inputsourceschange",U);for(let q=0;q<M.length;q++){let ne=_[q];ne!==null&&(_[q]=null,M[q].disconnect(ne))}T=null,V=null,e.setRenderTarget(p),d=null,f=null,u=null,s=null,m=null,Me.stop(),i.isPresenting=!1,e.setPixelRatio(I),e.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(q){h=q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",he),s.addEventListener("inputsourceschange",U),v.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(w),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let ne={antialias:s.renderState.layers===void 0?v.antialias:!0,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ne),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),m=new an(d.framebufferWidth,d.framebufferHeight,{format:si,type:Ki,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil})}else{let ne=null,ve=null,Le=null;v.depth&&(Le=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=v.stencil?rr:ys,ve=v.stencil?vs:Yi);let Pe={colorFormat:t.RGBA8,depthFormat:Le,scaleFactor:r};u=new XRWebGLBinding(s,t),f=u.createProjectionLayer(Pe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),m=new an(f.textureWidth,f.textureHeight,{format:si,type:Ki,depthTexture:new wo(f.textureWidth,f.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0});let $e=e.properties.get(m);$e.__ignoreDepthValues=f.ignoreDepthValues}m.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await s.requestReferenceSpace(o),Me.setContext(s),Me.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function U(q){for(let ne=0;ne<q.removed.length;ne++){let ve=q.removed[ne],Le=_.indexOf(ve);Le>=0&&(_[Le]=null,M[Le].disconnect(ve))}for(let ne=0;ne<q.added.length;ne++){let ve=q.added[ne],Le=_.indexOf(ve);if(Le===-1){for(let $e=0;$e<M.length;$e++)if($e>=_.length){_.push(ve),Le=$e;break}else if(_[$e]===null){_[$e]=ve,Le=$e;break}if(Le===-1)break}let Pe=M[Le];Pe&&Pe.connect(ve)}}let z=new C,Z=new C;function te(q,ne,ve){z.setFromMatrixPosition(ne.matrixWorld),Z.setFromMatrixPosition(ve.matrixWorld);let Le=z.distanceTo(Z),Pe=ne.projectionMatrix.elements,$e=ve.projectionMatrix.elements,Ke=Pe[14]/(Pe[10]-1),ke=Pe[14]/(Pe[10]+1),ht=(Pe[9]+1)/Pe[5],B=(Pe[9]-1)/Pe[5],yn=(Pe[8]-1)/Pe[0],Ne=($e[8]+1)/$e[0],qe=Ke*yn,Te=Ke*Ne,Lt=Le/(-yn+Ne),et=Lt*-yn;ne.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(et),q.translateZ(Lt),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert();let A=Ke+Lt,E=ke+Lt,H=qe-et,oe=Te+(Le-et),se=ht*ke/E*A,le=B*ke/E*A;q.projectionMatrix.makePerspective(H,oe,se,le,A,E),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}function j(q,ne){ne===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ne.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;b.near=L.near=P.near=q.near,b.far=L.far=P.far=q.far,(T!==b.near||V!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),T=b.near,V=b.far);let ne=q.parent,ve=b.cameras;j(b,ne);for(let Le=0;Le<ve.length;Le++)j(ve[Le],ne);ve.length===2?te(b,P,L):b.projectionMatrix.copy(P.projectionMatrix),J(q,b,ne)};function J(q,ne,ve){ve===null?q.matrix.copy(ne.matrixWorld):(q.matrix.copy(ve.matrixWorld),q.matrix.invert(),q.matrix.multiply(ne.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ne.projectionMatrix),q.projectionMatrixInverse.copy(ne.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Mc*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(q){l=q,f!==null&&(f.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)};let re=null;function ce(q,ne){if(c=ne.getViewerPose(h||a),g=ne,c!==null){let ve=c.views;d!==null&&(e.setRenderTargetFramebuffer(m,d.framebuffer),e.setRenderTarget(m));let Le=!1;ve.length!==b.cameras.length&&(b.cameras.length=0,Le=!0);for(let Pe=0;Pe<ve.length;Pe++){let $e=ve[Pe],Ke=null;if(d!==null)Ke=d.getViewport($e);else{let ht=u.getViewSubImage(f,$e);Ke=ht.viewport,Pe===0&&(e.setRenderTargetTextures(m,ht.colorTexture,f.ignoreDepthValues?void 0:ht.depthStencilTexture),e.setRenderTarget(m))}let ke=F[Pe];ke===void 0&&(ke=new xn,ke.layers.enable(Pe),ke.viewport=new At,F[Pe]=ke),ke.matrix.fromArray($e.transform.matrix),ke.matrix.decompose(ke.position,ke.quaternion,ke.scale),ke.projectionMatrix.fromArray($e.projectionMatrix),ke.projectionMatrixInverse.copy(ke.projectionMatrix).invert(),ke.viewport.set(Ke.x,Ke.y,Ke.width,Ke.height),Pe===0&&(b.matrix.copy(ke.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),Le===!0&&b.cameras.push(ke)}}for(let ve=0;ve<M.length;ve++){let Le=_[ve],Pe=M[ve];Le!==null&&Pe!==void 0&&Pe.update(Le,ne,h||a)}re&&re(q,ne),ne.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ne}),g=null}let Me=new Jf;Me.setAnimationLoop(ce),this.setAnimationLoop=function(q){re=q},this.dispose=function(){}}};function wv(n,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,$f(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,M,_,w){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),c(p,m)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,w)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),v(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,M,_):m.isSpriteMaterial?h(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Ln&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Ln&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let M=e.get(m).envMap;if(M&&(p.envMap.value=M,p.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap){p.lightMap.value=m.lightMap;let _=n._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=m.lightMapIntensity*_,t(m.lightMap,p.lightMapTransform)}m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,M,_){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*M,p.scale.value=_*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),e.get(m).envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,M){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ln&&p.clearcoatNormalScale.value.negate())),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){let M=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Tv(n,e,t,i){let s={},r={},a=[],o=t.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(M,_){let w=_.program;i.uniformBlockBinding(M,w)}function h(M,_){let w=s[M.id];w===void 0&&(g(M),w=c(M),s[M.id]=w,M.addEventListener("dispose",p));let I=_.program;i.updateUBOMapping(M,I);let P=e.render.frame;r[M.id]!==P&&(f(M),r[M.id]=P)}function c(M){let _=u();M.__bindingPointIndex=_;let w=n.createBuffer(),I=M.__size,P=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,I,P),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,w),w}function u(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){let _=s[M.id],w=M.uniforms,I=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let P=0,L=w.length;P<L;P++){let F=Array.isArray(w[P])?w[P]:[w[P]];for(let b=0,T=F.length;b<T;b++){let V=F[b];if(d(V,P,b,I)===!0){let Y=V.__offset,he=Array.isArray(V.value)?V.value:[V.value],U=0;for(let z=0;z<he.length;z++){let Z=he[z],te=v(Z);typeof Z=="number"||typeof Z=="boolean"?(V.__data[0]=Z,n.bufferSubData(n.UNIFORM_BUFFER,Y+U,V.__data)):Z.isMatrix3?(V.__data[0]=Z.elements[0],V.__data[1]=Z.elements[1],V.__data[2]=Z.elements[2],V.__data[3]=0,V.__data[4]=Z.elements[3],V.__data[5]=Z.elements[4],V.__data[6]=Z.elements[5],V.__data[7]=0,V.__data[8]=Z.elements[6],V.__data[9]=Z.elements[7],V.__data[10]=Z.elements[8],V.__data[11]=0):(Z.toArray(V.__data,U),U+=te.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,Y,V.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(M,_,w,I){let P=M.value,L=_+"_"+w;if(I[L]===void 0)return typeof P=="number"||typeof P=="boolean"?I[L]=P:I[L]=P.clone(),!0;{let F=I[L];if(typeof P=="number"||typeof P=="boolean"){if(F!==P)return I[L]=P,!0}else if(F.equals(P)===!1)return F.copy(P),!0}return!1}function g(M){let _=M.uniforms,w=0,I=16;for(let L=0,F=_.length;L<F;L++){let b=Array.isArray(_[L])?_[L]:[_[L]];for(let T=0,V=b.length;T<V;T++){let Y=b[T],he=Array.isArray(Y.value)?Y.value:[Y.value];for(let U=0,z=he.length;U<z;U++){let Z=he[U],te=v(Z),j=w%I;j!==0&&I-j<te.boundary&&(w+=I-j),Y.__data=new Float32Array(te.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=w,w+=te.storage}}}let P=w%I;return P>0&&(w+=I-P),M.__size=w,M.__cache={},this}function v(M){let _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=48,_.storage=48):M.isMatrix4?(_.boundary=64,_.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),_}function p(M){let _=M.target;_.removeEventListener("dispose",p);let w=a.indexOf(_.__bindingPointIndex);a.splice(w,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(let M in s)n.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:l,update:h,dispose:m}}var Xr=class{constructor(e={}){let{canvas:t=Om(),context:i=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let f;i!==null?f=i.getContextAttributes().alpha:f=a;let d=new Uint32Array(4),g=new Int32Array(4),v=null,p=null,m=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Xt,this._useLegacyLights=!1,this.toneMapping=Ji,this.toneMappingExposure=1;let _=this,w=!1,I=0,P=0,L=null,F=-1,b=null,T=new At,V=new At,Y=null,he=new Q(0),U=0,z=t.width,Z=t.height,te=1,j=null,J=null,re=new At(0,0,z,Z),ce=new At(0,0,z,Z),Me=!1,q=new Wr,ne=!1,ve=!1,Le=null,Pe=new Ct,$e=new ae,Ke=new C,ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function ht(){return L===null?te:1}let B=i;function yn(S,O){for(let G=0;G<S.length;G++){let W=S[G],k=t.getContext(W,O);if(k!==null)return k}return null}try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${sh}`),t.addEventListener("webglcontextlost",fe,!1),t.addEventListener("webglcontextrestored",D,!1),t.addEventListener("webglcontextcreationerror",pe,!1),B===null){let O=["webgl2","webgl","experimental-webgl"];if(_.isWebGL1Renderer===!0&&O.shift(),B=yn(O,S),B===null)throw yn(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&B instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),B.getShaderPrecisionFormat===void 0&&(B.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Ne,qe,Te,Lt,et,A,E,H,oe,se,le,Ae,xe,Ee,Be,tt,ie,pt,ot,We,De,Se,je,ft;function Nt(){Ne=new Xx(B),qe=new Bx(B,Ne,e),Ne.init(qe),Se=new Ev(B,Ne,qe),Te=new Mv(B,Ne,qe),Lt=new Zx(B),et=new cv,A=new bv(B,Ne,Te,et,qe,Se,Lt),E=new Hx(_),H=new Wx(_),oe=new n0(B,qe),je=new Fx(B,Ne,oe,qe),se=new qx(B,oe,Lt,je),le=new jx(B,se,oe,Lt),ot=new Kx(B,qe,A),tt=new kx(et),Ae=new lv(_,E,H,Ne,qe,je,tt),xe=new wv(_,et),Ee=new uv,Be=new xv(Ne,qe),pt=new Ox(_,E,H,Te,le,f,l),ie=new yv(_,le,qe),ft=new Tv(B,Lt,qe,Te),We=new zx(B,Ne,Lt,qe),De=new Yx(B,Ne,Lt,qe),Lt.programs=Ae.programs,_.capabilities=qe,_.extensions=Ne,_.properties=et,_.renderLists=Ee,_.shadowMap=ie,_.state=Te,_.info=Lt}Nt();let st=new Oc(_,B);this.xr=st,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let S=Ne.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Ne.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return te},this.setPixelRatio=function(S){S!==void 0&&(te=S,this.setSize(z,Z,!1))},this.getSize=function(S){return S.set(z,Z)},this.setSize=function(S,O,G=!0){if(st.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=S,Z=O,t.width=Math.floor(S*te),t.height=Math.floor(O*te),G===!0&&(t.style.width=S+"px",t.style.height=O+"px"),this.setViewport(0,0,S,O)},this.getDrawingBufferSize=function(S){return S.set(z*te,Z*te).floor()},this.setDrawingBufferSize=function(S,O,G){z=S,Z=O,te=G,t.width=Math.floor(S*G),t.height=Math.floor(O*G),this.setViewport(0,0,S,O)},this.getCurrentViewport=function(S){return S.copy(T)},this.getViewport=function(S){return S.copy(re)},this.setViewport=function(S,O,G,W){S.isVector4?re.set(S.x,S.y,S.z,S.w):re.set(S,O,G,W),Te.viewport(T.copy(re).multiplyScalar(te).floor())},this.getScissor=function(S){return S.copy(ce)},this.setScissor=function(S,O,G,W){S.isVector4?ce.set(S.x,S.y,S.z,S.w):ce.set(S,O,G,W),Te.scissor(V.copy(ce).multiplyScalar(te).floor())},this.getScissorTest=function(){return Me},this.setScissorTest=function(S){Te.setScissorTest(Me=S)},this.setOpaqueSort=function(S){j=S},this.setTransparentSort=function(S){J=S},this.getClearColor=function(S){return S.copy(pt.getClearColor())},this.setClearColor=function(){pt.setClearColor.apply(pt,arguments)},this.getClearAlpha=function(){return pt.getClearAlpha()},this.setClearAlpha=function(){pt.setClearAlpha.apply(pt,arguments)},this.clear=function(S=!0,O=!0,G=!0){let W=0;if(S){let k=!1;if(L!==null){let ye=L.texture.format;k=ye===Vf||ye===Gf||ye===Hf}if(k){let ye=L.texture.type,Re=ye===Ki||ye===Yi||ye===rh||ye===vs||ye===Bf||ye===kf,ze=pt.getClearColor(),Ge=pt.getClearAlpha(),nt=ze.r,Ye=ze.g,Je=ze.b;Re?(d[0]=nt,d[1]=Ye,d[2]=Je,d[3]=Ge,B.clearBufferuiv(B.COLOR,0,d)):(g[0]=nt,g[1]=Ye,g[2]=Je,g[3]=Ge,B.clearBufferiv(B.COLOR,0,g))}else W|=B.COLOR_BUFFER_BIT}O&&(W|=B.DEPTH_BUFFER_BIT),G&&(W|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",fe,!1),t.removeEventListener("webglcontextrestored",D,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),Ee.dispose(),Be.dispose(),et.dispose(),E.dispose(),H.dispose(),le.dispose(),je.dispose(),ft.dispose(),Ae.dispose(),st.dispose(),st.removeEventListener("sessionstart",Mn),st.removeEventListener("sessionend",Mt),Le&&(Le.dispose(),Le=null),bn.stop()};function fe(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function D(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let S=Lt.autoReset,O=ie.enabled,G=ie.autoUpdate,W=ie.needsUpdate,k=ie.type;Nt(),Lt.autoReset=S,ie.enabled=O,ie.autoUpdate=G,ie.needsUpdate=W,ie.type=k}function pe(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function me(S){let O=S.target;O.removeEventListener("dispose",me),He(O)}function He(S){Oe(S),et.remove(S)}function Oe(S){let O=et.get(S).programs;O!==void 0&&(O.forEach(function(G){Ae.releaseProgram(G)}),S.isShaderMaterial&&Ae.releaseShaderCache(S))}this.renderBufferDirect=function(S,O,G,W,k,ye){O===null&&(O=ke);let Re=k.isMesh&&k.matrixWorld.determinant()<0,ze=Up(S,O,G,W,k);Te.setMaterial(W,Re);let Ge=G.index,nt=1;if(W.wireframe===!0){if(Ge=se.getWireframeAttribute(G),Ge===void 0)return;nt=2}let Ye=G.drawRange,Je=G.attributes.position,Bt=Ye.start*nt,Nn=(Ye.start+Ye.count)*nt;ye!==null&&(Bt=Math.max(Bt,ye.start*nt),Nn=Math.min(Nn,(ye.start+ye.count)*nt)),Ge!==null?(Bt=Math.max(Bt,0),Nn=Math.min(Nn,Ge.count)):Je!=null&&(Bt=Math.max(Bt,0),Nn=Math.min(Nn,Je.count));let jt=Nn-Bt;if(jt<0||jt===1/0)return;je.setup(k,W,ze,G,Ge);let Mi,It=We;if(Ge!==null&&(Mi=oe.get(Ge),It=De,It.setIndex(Mi)),k.isMesh)W.wireframe===!0?(Te.setLineWidth(W.wireframeLinewidth*ht()),It.setMode(B.LINES)):It.setMode(B.TRIANGLES);else if(k.isLine){let rt=W.linewidth;rt===void 0&&(rt=1),Te.setLineWidth(rt*ht()),k.isLineSegments?It.setMode(B.LINES):k.isLineLoop?It.setMode(B.LINE_LOOP):It.setMode(B.LINE_STRIP)}else k.isPoints?It.setMode(B.POINTS):k.isSprite&&It.setMode(B.TRIANGLES);if(k.isBatchedMesh)It.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else if(k.isInstancedMesh)It.renderInstances(Bt,jt,k.count);else if(G.isInstancedBufferGeometry){let rt=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Al=Math.min(G.instanceCount,rt);It.renderInstances(Bt,jt,Al)}else It.render(Bt,jt)};function vt(S,O,G){S.transparent===!0&&S.side===Rt&&S.forceSinglePass===!1?(S.side=Ln,S.needsUpdate=!0,La(S,O,G),S.side=Qi,S.needsUpdate=!0,La(S,O,G),S.side=Rt):La(S,O,G)}this.compile=function(S,O,G=null){G===null&&(G=S),p=Be.get(G),p.init(),M.push(p),G.traverseVisible(function(k){k.isLight&&k.layers.test(O.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),S!==G&&S.traverseVisible(function(k){k.isLight&&k.layers.test(O.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights(_._useLegacyLights);let W=new Set;return S.traverse(function(k){let ye=k.material;if(ye)if(Array.isArray(ye))for(let Re=0;Re<ye.length;Re++){let ze=ye[Re];vt(ze,G,k),W.add(ze)}else vt(ye,G,k),W.add(ye)}),M.pop(),p=null,W},this.compileAsync=function(S,O,G=null){let W=this.compile(S,O,G);return new Promise(k=>{function ye(){if(W.forEach(function(Re){et.get(Re).currentProgram.isReady()&&W.delete(Re)}),W.size===0){k(S);return}setTimeout(ye,10)}Ne.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let yt=null;function Kt(S){yt&&yt(S)}function Mn(){bn.stop()}function Mt(){bn.start()}let bn=new Jf;bn.setAnimationLoop(Kt),typeof self<"u"&&bn.setContext(self),this.setAnimationLoop=function(S){yt=S,st.setAnimationLoop(S),S===null?bn.stop():bn.start()},st.addEventListener("sessionstart",Mn),st.addEventListener("sessionend",Mt),this.render=function(S,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(st.cameraAutoUpdate===!0&&st.updateCamera(O),O=st.getCamera()),S.isScene===!0&&S.onBeforeRender(_,S,O,L),p=Be.get(S,M.length),p.init(),M.push(p),Pe.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),q.setFromProjectionMatrix(Pe),ve=this.localClippingEnabled,ne=tt.init(this.clippingPlanes,ve),v=Ee.get(S,m.length),v.init(),m.push(v),ui(S,O,0,_.sortObjects),v.finish(),_.sortObjects===!0&&v.sort(j,J),this.info.render.frame++,ne===!0&&tt.beginShadows();let G=p.state.shadowsArray;if(ie.render(G,S,O),ne===!0&&tt.endShadows(),this.info.autoReset===!0&&this.info.reset(),pt.render(v,S),p.setupLights(_._useLegacyLights),O.isArrayCamera){let W=O.cameras;for(let k=0,ye=W.length;k<ye;k++){let Re=W[k];eu(v,S,Re,Re.viewport)}}else eu(v,S,O);L!==null&&(A.updateMultisampleRenderTarget(L),A.updateRenderTargetMipmap(L)),S.isScene===!0&&S.onAfterRender(_,S,O),je.resetDefaultState(),F=-1,b=null,M.pop(),M.length>0?p=M[M.length-1]:p=null,m.pop(),m.length>0?v=m[m.length-1]:v=null};function ui(S,O,G,W){if(S.visible===!1)return;if(S.layers.test(O.layers)){if(S.isGroup)G=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(O);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||q.intersectsSprite(S)){W&&Ke.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Pe);let Re=le.update(S),ze=S.material;ze.visible&&v.push(S,Re,ze,G,Ke.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||q.intersectsObject(S))){let Re=le.update(S),ze=S.material;if(W&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ke.copy(S.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),Ke.copy(Re.boundingSphere.center)),Ke.applyMatrix4(S.matrixWorld).applyMatrix4(Pe)),Array.isArray(ze)){let Ge=Re.groups;for(let nt=0,Ye=Ge.length;nt<Ye;nt++){let Je=Ge[nt],Bt=ze[Je.materialIndex];Bt&&Bt.visible&&v.push(S,Re,Bt,G,Ke.z,Je)}}else ze.visible&&v.push(S,Re,ze,G,Ke.z,null)}}let ye=S.children;for(let Re=0,ze=ye.length;Re<ze;Re++)ui(ye[Re],O,G,W)}function eu(S,O,G,W){let k=S.opaque,ye=S.transmissive,Re=S.transparent;p.setupLightsView(G),ne===!0&&tt.setGlobalState(_.clippingPlanes,G),ye.length>0&&Dp(k,ye,O,G),W&&Te.viewport(T.copy(W)),k.length>0&&Pa(k,O,G),ye.length>0&&Pa(ye,O,G),Re.length>0&&Pa(Re,O,G),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function Dp(S,O,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;let ye=qe.isWebGL2;Le===null&&(Le=new an(1,1,{generateMipmaps:!0,type:Ne.has("EXT_color_buffer_half_float")?zn:Ki,minFilter:Vr,samples:ye?4:0})),_.getDrawingBufferSize($e),ye?Le.setSize($e.x,$e.y):Le.setSize(bc($e.x),bc($e.y));let Re=_.getRenderTarget();_.setRenderTarget(Le),_.getClearColor(he),U=_.getClearAlpha(),U<1&&_.setClearColor(16777215,.5),_.clear();let ze=_.toneMapping;_.toneMapping=Ji,Pa(S,G,W),A.updateMultisampleRenderTarget(Le),A.updateRenderTargetMipmap(Le);let Ge=!1;for(let nt=0,Ye=O.length;nt<Ye;nt++){let Je=O[nt],Bt=Je.object,Nn=Je.geometry,jt=Je.material,Mi=Je.group;if(jt.side===Rt&&Bt.layers.test(W.layers)){let It=jt.side;jt.side=Ln,jt.needsUpdate=!0,tu(Bt,G,W,Nn,jt,Mi),jt.side=It,jt.needsUpdate=!0,Ge=!0}}Ge===!0&&(A.updateMultisampleRenderTarget(Le),A.updateRenderTargetMipmap(Le)),_.setRenderTarget(Re),_.setClearColor(he,U),_.toneMapping=ze}function Pa(S,O,G){let W=O.isScene===!0?O.overrideMaterial:null;for(let k=0,ye=S.length;k<ye;k++){let Re=S[k],ze=Re.object,Ge=Re.geometry,nt=W===null?Re.material:W,Ye=Re.group;ze.layers.test(G.layers)&&tu(ze,O,G,Ge,nt,Ye)}}function tu(S,O,G,W,k,ye){S.onBeforeRender(_,O,G,W,k,ye),S.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),k.onBeforeRender(_,O,G,W,S,ye),k.transparent===!0&&k.side===Rt&&k.forceSinglePass===!1?(k.side=Ln,k.needsUpdate=!0,_.renderBufferDirect(G,O,W,k,S,ye),k.side=Qi,k.needsUpdate=!0,_.renderBufferDirect(G,O,W,k,S,ye),k.side=Rt):_.renderBufferDirect(G,O,W,k,S,ye),S.onAfterRender(_,O,G,W,k,ye)}function La(S,O,G){O.isScene!==!0&&(O=ke);let W=et.get(S),k=p.state.lights,ye=p.state.shadowsArray,Re=k.state.version,ze=Ae.getParameters(S,k.state,ye,O,G),Ge=Ae.getProgramCacheKey(ze),nt=W.programs;W.environment=S.isMeshStandardMaterial?O.environment:null,W.fog=O.fog,W.envMap=(S.isMeshStandardMaterial?H:E).get(S.envMap||W.environment),nt===void 0&&(S.addEventListener("dispose",me),nt=new Map,W.programs=nt);let Ye=nt.get(Ge);if(Ye!==void 0){if(W.currentProgram===Ye&&W.lightsStateVersion===Re)return iu(S,ze),Ye}else ze.uniforms=Ae.getUniforms(S),S.onBuild(G,ze,_),S.onBeforeCompile(ze,_),Ye=Ae.acquireProgram(ze,Ge),nt.set(Ge,Ye),W.uniforms=ze.uniforms;let Je=W.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Je.clippingPlanes=tt.uniform),iu(S,ze),W.needsLights=Op(S),W.lightsStateVersion=Re,W.needsLights&&(Je.ambientLightColor.value=k.state.ambient,Je.lightProbe.value=k.state.probe,Je.directionalLights.value=k.state.directional,Je.directionalLightShadows.value=k.state.directionalShadow,Je.spotLights.value=k.state.spot,Je.spotLightShadows.value=k.state.spotShadow,Je.rectAreaLights.value=k.state.rectArea,Je.ltc_1.value=k.state.rectAreaLTC1,Je.ltc_2.value=k.state.rectAreaLTC2,Je.pointLights.value=k.state.point,Je.pointLightShadows.value=k.state.pointShadow,Je.hemisphereLights.value=k.state.hemi,Je.directionalShadowMap.value=k.state.directionalShadowMap,Je.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Je.spotShadowMap.value=k.state.spotShadowMap,Je.spotLightMatrix.value=k.state.spotLightMatrix,Je.spotLightMap.value=k.state.spotLightMap,Je.pointShadowMap.value=k.state.pointShadowMap,Je.pointShadowMatrix.value=k.state.pointShadowMatrix),W.currentProgram=Ye,W.uniformsList=null,Ye}function nu(S){if(S.uniformsList===null){let O=S.currentProgram.getUniforms();S.uniformsList=nr.seqWithValue(O.seq,S.uniforms)}return S.uniformsList}function iu(S,O){let G=et.get(S);G.outputColorSpace=O.outputColorSpace,G.batching=O.batching,G.instancing=O.instancing,G.instancingColor=O.instancingColor,G.skinning=O.skinning,G.morphTargets=O.morphTargets,G.morphNormals=O.morphNormals,G.morphColors=O.morphColors,G.morphTargetsCount=O.morphTargetsCount,G.numClippingPlanes=O.numClippingPlanes,G.numIntersection=O.numClipIntersection,G.vertexAlphas=O.vertexAlphas,G.vertexTangents=O.vertexTangents,G.toneMapping=O.toneMapping}function Up(S,O,G,W,k){O.isScene!==!0&&(O=ke),A.resetTextureUnits();let ye=O.fog,Re=W.isMeshStandardMaterial?O.environment:null,ze=L===null?_.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Li,Ge=(W.isMeshStandardMaterial?H:E).get(W.envMap||Re),nt=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Ye=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Je=!!G.morphAttributes.position,Bt=!!G.morphAttributes.normal,Nn=!!G.morphAttributes.color,jt=Ji;W.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(jt=_.toneMapping);let Mi=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,It=Mi!==void 0?Mi.length:0,rt=et.get(W),Al=p.state.lights;if(ne===!0&&(ve===!0||S!==b)){let Hn=S===b&&W.id===F;tt.setState(W,S,Hn)}let Ot=!1;W.version===rt.__version?(rt.needsLights&&rt.lightsStateVersion!==Al.state.version||rt.outputColorSpace!==ze||k.isBatchedMesh&&rt.batching===!1||!k.isBatchedMesh&&rt.batching===!0||k.isInstancedMesh&&rt.instancing===!1||!k.isInstancedMesh&&rt.instancing===!0||k.isSkinnedMesh&&rt.skinning===!1||!k.isSkinnedMesh&&rt.skinning===!0||k.isInstancedMesh&&rt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&rt.instancingColor===!1&&k.instanceColor!==null||rt.envMap!==Ge||W.fog===!0&&rt.fog!==ye||rt.numClippingPlanes!==void 0&&(rt.numClippingPlanes!==tt.numPlanes||rt.numIntersection!==tt.numIntersection)||rt.vertexAlphas!==nt||rt.vertexTangents!==Ye||rt.morphTargets!==Je||rt.morphNormals!==Bt||rt.morphColors!==Nn||rt.toneMapping!==jt||qe.isWebGL2===!0&&rt.morphTargetsCount!==It)&&(Ot=!0):(Ot=!0,rt.__version=W.version);let cs=rt.currentProgram;Ot===!0&&(cs=La(W,O,k));let su=!1,Rr=!1,Rl=!1,pn=cs.getUniforms(),hs=rt.uniforms;if(Te.useProgram(cs.program)&&(su=!0,Rr=!0,Rl=!0),W.id!==F&&(F=W.id,Rr=!0),su||b!==S){pn.setValue(B,"projectionMatrix",S.projectionMatrix),pn.setValue(B,"viewMatrix",S.matrixWorldInverse);let Hn=pn.map.cameraPosition;Hn!==void 0&&Hn.setValue(B,Ke.setFromMatrixPosition(S.matrixWorld)),qe.logarithmicDepthBuffer&&pn.setValue(B,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&pn.setValue(B,"isOrthographic",S.isOrthographicCamera===!0),b!==S&&(b=S,Rr=!0,Rl=!0)}if(k.isSkinnedMesh){pn.setOptional(B,k,"bindMatrix"),pn.setOptional(B,k,"bindMatrixInverse");let Hn=k.skeleton;Hn&&(qe.floatVertexTextures?(Hn.boneTexture===null&&Hn.computeBoneTexture(),pn.setValue(B,"boneTexture",Hn.boneTexture,A)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}k.isBatchedMesh&&(pn.setOptional(B,k,"batchingTexture"),pn.setValue(B,"batchingTexture",k._matricesTexture,A));let Cl=G.morphAttributes;if((Cl.position!==void 0||Cl.normal!==void 0||Cl.color!==void 0&&qe.isWebGL2===!0)&&ot.update(k,G,cs),(Rr||rt.receiveShadow!==k.receiveShadow)&&(rt.receiveShadow=k.receiveShadow,pn.setValue(B,"receiveShadow",k.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(hs.envMap.value=Ge,hs.flipEnvMap.value=Ge.isCubeTexture&&Ge.isRenderTargetTexture===!1?-1:1),Rr&&(pn.setValue(B,"toneMappingExposure",_.toneMappingExposure),rt.needsLights&&Np(hs,Rl),ye&&W.fog===!0&&xe.refreshFogUniforms(hs,ye),xe.refreshMaterialUniforms(hs,W,te,Z,Le),nr.upload(B,nu(rt),hs,A)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(nr.upload(B,nu(rt),hs,A),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&pn.setValue(B,"center",k.center),pn.setValue(B,"modelViewMatrix",k.modelViewMatrix),pn.setValue(B,"normalMatrix",k.normalMatrix),pn.setValue(B,"modelMatrix",k.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let Hn=W.uniformsGroups;for(let Pl=0,Fp=Hn.length;Pl<Fp;Pl++)if(qe.isWebGL2){let ru=Hn[Pl];ft.update(ru,cs),ft.bind(ru,cs)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return cs}function Np(S,O){S.ambientLightColor.needsUpdate=O,S.lightProbe.needsUpdate=O,S.directionalLights.needsUpdate=O,S.directionalLightShadows.needsUpdate=O,S.pointLights.needsUpdate=O,S.pointLightShadows.needsUpdate=O,S.spotLights.needsUpdate=O,S.spotLightShadows.needsUpdate=O,S.rectAreaLights.needsUpdate=O,S.hemisphereLights.needsUpdate=O}function Op(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(S,O,G){et.get(S.texture).__webglTexture=O,et.get(S.depthTexture).__webglTexture=G;let W=et.get(S);W.__hasExternalTextures=!0,W.__hasExternalTextures&&(W.__autoAllocateDepthBuffer=G===void 0,W.__autoAllocateDepthBuffer||Ne.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(S,O){let G=et.get(S);G.__webglFramebuffer=O,G.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(S,O=0,G=0){L=S,I=O,P=G;let W=!0,k=null,ye=!1,Re=!1;if(S){let Ge=et.get(S);Ge.__useDefaultFramebuffer!==void 0?(Te.bindFramebuffer(B.FRAMEBUFFER,null),W=!1):Ge.__webglFramebuffer===void 0?A.setupRenderTarget(S):Ge.__hasExternalTextures&&A.rebindTextures(S,et.get(S.texture).__webglTexture,et.get(S.depthTexture).__webglTexture);let nt=S.texture;(nt.isData3DTexture||nt.isDataArrayTexture||nt.isCompressedArrayTexture)&&(Re=!0);let Ye=et.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ye[O])?k=Ye[O][G]:k=Ye[O],ye=!0):qe.isWebGL2&&S.samples>0&&A.useMultisampledRTT(S)===!1?k=et.get(S).__webglMultisampledFramebuffer:Array.isArray(Ye)?k=Ye[G]:k=Ye,T.copy(S.viewport),V.copy(S.scissor),Y=S.scissorTest}else T.copy(re).multiplyScalar(te).floor(),V.copy(ce).multiplyScalar(te).floor(),Y=Me;if(Te.bindFramebuffer(B.FRAMEBUFFER,k)&&qe.drawBuffers&&W&&Te.drawBuffers(S,k),Te.viewport(T),Te.scissor(V),Te.setScissorTest(Y),ye){let Ge=et.get(S.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+O,Ge.__webglTexture,G)}else if(Re){let Ge=et.get(S.texture),nt=O||0;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ge.__webglTexture,G||0,nt)}F=-1},this.readRenderTargetPixels=function(S,O,G,W,k,ye,Re){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=et.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Re!==void 0&&(ze=ze[Re]),ze){Te.bindFramebuffer(B.FRAMEBUFFER,ze);try{let Ge=S.texture,nt=Ge.format,Ye=Ge.type;if(nt!==si&&Se.convert(nt)!==B.getParameter(B.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Je=Ye===zn&&(Ne.has("EXT_color_buffer_half_float")||qe.isWebGL2&&Ne.has("EXT_color_buffer_float"));if(Ye!==Ki&&Se.convert(Ye)!==B.getParameter(B.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Ye===Zi&&(qe.isWebGL2||Ne.has("OES_texture_float")||Ne.has("WEBGL_color_buffer_float")))&&!Je){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=S.width-W&&G>=0&&G<=S.height-k&&B.readPixels(O,G,W,k,Se.convert(nt),Se.convert(Ye),ye)}finally{let Ge=L!==null?et.get(L).__webglFramebuffer:null;Te.bindFramebuffer(B.FRAMEBUFFER,Ge)}}},this.copyFramebufferToTexture=function(S,O,G=0){let W=Math.pow(2,-G),k=Math.floor(O.image.width*W),ye=Math.floor(O.image.height*W);A.setTexture2D(O,0),B.copyTexSubImage2D(B.TEXTURE_2D,G,0,0,S.x,S.y,k,ye),Te.unbindTexture()},this.copyTextureToTexture=function(S,O,G,W=0){let k=O.image.width,ye=O.image.height,Re=Se.convert(G.format),ze=Se.convert(G.type);A.setTexture2D(G,0),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,G.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,G.unpackAlignment),O.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,W,S.x,S.y,k,ye,Re,ze,O.image.data):O.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,W,S.x,S.y,O.mipmaps[0].width,O.mipmaps[0].height,Re,O.mipmaps[0].data):B.texSubImage2D(B.TEXTURE_2D,W,S.x,S.y,Re,ze,O.image),W===0&&G.generateMipmaps&&B.generateMipmap(B.TEXTURE_2D),Te.unbindTexture()},this.copyTextureToTexture3D=function(S,O,G,W,k=0){if(_.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let ye=S.max.x-S.min.x+1,Re=S.max.y-S.min.y+1,ze=S.max.z-S.min.z+1,Ge=Se.convert(W.format),nt=Se.convert(W.type),Ye;if(W.isData3DTexture)A.setTexture3D(W,0),Ye=B.TEXTURE_3D;else if(W.isDataArrayTexture||W.isCompressedArrayTexture)A.setTexture2DArray(W,0),Ye=B.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,W.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,W.unpackAlignment);let Je=B.getParameter(B.UNPACK_ROW_LENGTH),Bt=B.getParameter(B.UNPACK_IMAGE_HEIGHT),Nn=B.getParameter(B.UNPACK_SKIP_PIXELS),jt=B.getParameter(B.UNPACK_SKIP_ROWS),Mi=B.getParameter(B.UNPACK_SKIP_IMAGES),It=G.isCompressedTexture?G.mipmaps[k]:G.image;B.pixelStorei(B.UNPACK_ROW_LENGTH,It.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,It.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,S.min.x),B.pixelStorei(B.UNPACK_SKIP_ROWS,S.min.y),B.pixelStorei(B.UNPACK_SKIP_IMAGES,S.min.z),G.isDataTexture||G.isData3DTexture?B.texSubImage3D(Ye,k,O.x,O.y,O.z,ye,Re,ze,Ge,nt,It.data):G.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),B.compressedTexSubImage3D(Ye,k,O.x,O.y,O.z,ye,Re,ze,Ge,It.data)):B.texSubImage3D(Ye,k,O.x,O.y,O.z,ye,Re,ze,Ge,nt,It),B.pixelStorei(B.UNPACK_ROW_LENGTH,Je),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Bt),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Nn),B.pixelStorei(B.UNPACK_SKIP_ROWS,jt),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Mi),k===0&&W.generateMipmaps&&B.generateMipmap(Ye),Te.unbindTexture()},this.initTexture=function(S){S.isCubeTexture?A.setTextureCube(S,0):S.isData3DTexture?A.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?A.setTexture2DArray(S,0):A.setTexture2D(S,0),Te.unbindTexture()},this.resetState=function(){I=0,P=0,L=null,Te.reset(),je.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===ah?"display-p3":"srgb",t.unpackColorSpace=mt.workingColorSpace===qo?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Xt?Ms:Xf}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Ms?Xt:Li}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},Fc=class extends Xr{};Fc.prototype.isWebGL1Renderer=!0;var To=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Q(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ao=class extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},Ro=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=vc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=ji()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ji()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ji()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},En=new C,qr=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)En.fromBufferAttribute(this,t),En.applyMatrix4(e),this.setXYZ(t,En.x,En.y,En.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)En.fromBufferAttribute(this,t),En.applyNormalMatrix(e),this.setXYZ(t,En.x,En.y,En.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)En.fromBufferAttribute(this,t),En.transformDirection(e),this.setXYZ(t,En.x,En.y,En.z);return this}setX(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ci(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ci(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ci(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ci(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),i=gt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),i=gt(i,this.array),s=gt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),i=gt(i,this.array),s=gt(s,this.array),r=gt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new qt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ft=class extends pi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Q(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Zs,Dr=new C,$s=new C,Js=new C,Ks=new ae,Ur=new ae,nd=new Ct,eo=new C,Nr=new C,to=new C,Af=new ae,lc=new ae,Rf=new ae,Gt=class extends en{constructor(e=new Ft){if(super(),this.isSprite=!0,this.type="Sprite",Zs===void 0){Zs=new Dt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ro(t,5);Zs.setIndex([0,1,2,0,2,3]),Zs.setAttribute("position",new qr(i,3,0,!1)),Zs.setAttribute("uv",new qr(i,2,3,!1))}this.geometry=Zs,this.material=e,this.center=new ae(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),$s.setFromMatrixScale(this.matrixWorld),nd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Js.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&$s.multiplyScalar(-Js.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;no(eo.set(-.5,-.5,0),Js,a,$s,s,r),no(Nr.set(.5,-.5,0),Js,a,$s,s,r),no(to.set(.5,.5,0),Js,a,$s,s,r),Af.set(0,0),lc.set(1,0),Rf.set(1,1);let o=e.ray.intersectTriangle(eo,Nr,to,!1,Dr);if(o===null&&(no(Nr.set(-.5,.5,0),Js,a,$s,s,r),lc.set(0,1),o=e.ray.intersectTriangle(eo,to,Nr,!1,Dr),o===null))return;let l=e.ray.origin.distanceTo(Dr);l<e.near||l>e.far||t.push({distance:l,point:Dr.clone(),uv:_s.getInterpolation(Dr,eo,Nr,to,Af,lc,Rf,new ae),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function no(n,e,t,i,s,r){Ks.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Ur.x=r*Ks.x-s*Ks.y,Ur.y=s*Ks.x+r*Ks.y):Ur.copy(Ks),n.copy(e),n.x+=Ur.x,n.y+=Ur.y,n.applyMatrix4(nd)}var Yr=class extends qt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},js=new Ct,Cf=new Ct,io=[],Pf=new Ii,Av=new Ct,Or=new ue,Fr=new bs,Es=class extends ue{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Yr(new Float32Array(i*16),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Av)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ii),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,js),Pf.copy(e.boundingBox).applyMatrix4(js),this.boundingBox.union(Pf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new bs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,js),Fr.copy(e.boundingSphere).applyMatrix4(js),this.boundingSphere.union(Fr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Or.geometry=this.geometry,Or.material=this.material,Or.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fr.copy(this.boundingSphere),Fr.applyMatrix4(i),e.ray.intersectsSphere(Fr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,js),Cf.multiplyMatrices(i,js),Or.matrixWorld=Cf,Or.raycast(e,io);for(let a=0,o=io.length;a<o;a++){let l=io[a];l.instanceId=r,l.object=this,t.push(l)}io.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Yr(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Co=class extends Xn{constructor(e,t,i,s,r,a,o,l,h){super(e,t,i,s,r,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},qn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,h;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),h=i[s]-a,h<0)o=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let c=i[s],f=i[s+1]-c,d=(a-c)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ae:new C);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new C,s=[],r=[],a=[],o=new C,l=new Ct;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new C)}r[0]=new C,a[0]=new C;let h=Number.MAX_VALUE,c=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);c<=h&&(h=c,i.set(1,0,0)),u<=h&&(h=u,i.set(0,1,0)),f<=h&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(rn(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,g))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(rn(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Zr=class extends qn{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t){let i=t||new ae,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=h-this.aY;l=f*c-d*u+this.aX,h=f*u+d*c+this.aY}return i.set(l,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},zc=class extends Zr{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function lh(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,h){s(a,o,h*(o-r),h*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,h,c,u){let f=(a-r)/h-(o-r)/(h+c)+(o-a)/c,d=(o-a)/c-(l-a)/(c+u)+(l-o)/u;f*=c,d*=c,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var so=new C,cc=new lh,hc=new lh,uc=new lh,Bc=class extends qn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new C){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let h,c;this.closed||o>0?h=s[(o-1)%r]:(so.subVectors(s[0],s[1]).add(s[0]),h=so);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?c=s[(o+2)%r]:(so.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=so),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(h.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(c),d);v<1e-4&&(v=1),g<1e-4&&(g=v),p<1e-4&&(p=v),cc.initNonuniformCatmullRom(h.x,u.x,f.x,c.x,g,v,p),hc.initNonuniformCatmullRom(h.y,u.y,f.y,c.y,g,v,p),uc.initNonuniformCatmullRom(h.z,u.z,f.z,c.z,g,v,p)}else this.curveType==="catmullrom"&&(cc.initCatmullRom(h.x,u.x,f.x,c.x,this.tension),hc.initCatmullRom(h.y,u.y,f.y,c.y,this.tension),uc.initCatmullRom(h.z,u.z,f.z,c.z,this.tension));return i.set(cc.calc(l),hc.calc(l),uc.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new C().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Lf(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function Rv(n,e){let t=1-n;return t*t*e}function Cv(n,e){return 2*(1-n)*n*e}function Pv(n,e){return n*n*e}function Hr(n,e,t,i){return Rv(n,e)+Cv(n,t)+Pv(n,i)}function Lv(n,e){let t=1-n;return t*t*t*e}function Iv(n,e){let t=1-n;return 3*t*t*n*e}function Dv(n,e){return 3*(1-n)*n*n*e}function Uv(n,e){return n*n*n*e}function Gr(n,e,t,i,s){return Lv(n,e)+Iv(n,t)+Dv(n,i)+Uv(n,s)}var Po=class extends qn{constructor(e=new ae,t=new ae,i=new ae,s=new ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ae){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Gr(e,s.x,r.x,a.x,o.x),Gr(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},kc=class extends qn{constructor(e=new C,t=new C,i=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new C){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Gr(e,s.x,r.x,a.x,o.x),Gr(e,s.y,r.y,a.y,o.y),Gr(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Lo=class extends qn{constructor(e=new ae,t=new ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ae){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Hc=class extends qn{constructor(e=new C,t=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Io=class extends qn{constructor(e=new ae,t=new ae,i=new ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ae){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Hr(e,s.x,r.x,a.x),Hr(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Gc=class extends qn{constructor(e=new C,t=new C,i=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new C){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Hr(e,s.x,r.x,a.x),Hr(e,s.y,r.y,a.y),Hr(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Do=class extends qn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ae){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],h=s[a],c=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(Lf(o,l.x,h.x,c.x,u.x),Lf(o,l.y,h.y,c.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new ae().fromArray(s))}return this}},If=Object.freeze({__proto__:null,ArcCurve:zc,CatmullRomCurve3:Bc,CubicBezierCurve:Po,CubicBezierCurve3:kc,EllipseCurve:Zr,LineCurve:Lo,LineCurve3:Hc,QuadraticBezierCurve:Io,QuadraticBezierCurve3:Gc,SplineCurve:Do}),Vc=class extends qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new If[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),h=l===0?0:1-a/l;return o.getPointAt(h,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let h=0;h<l.length;h++){let c=l[h];i&&i.equals(c)||(t.push(c),i=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new If[s.type]().fromJSON(s))}return this}},Wc=class extends Vc{constructor(e){super(),this.type="Path",this.currentPoint=new ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Lo(this.currentPoint.clone(),new ae(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Io(this.currentPoint.clone(),new ae(e,t),new ae(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new Po(this.currentPoint.clone(),new ae(e,t),new ae(i,s),new ae(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Do(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let h=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+h,t+c,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let h=new Zr(e,t,i,s,r,a,o,l);if(this.curves.length>0){let u=h.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(h);let c=h.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},$r=class n extends Dt{constructor(e=[new ae(0,-.5),new ae(.5,0),new ae(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=rn(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],h=[],c=1/t,u=new C,f=new ae,d=new C,g=new C,v=new C,p=0,m=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:p=e[M+1].x-e[M].x,m=e[M+1].y-e[M].y,d.x=m*1,d.y=-p,d.z=m*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:p=e[M+1].x-e[M].x,m=e[M+1].y-e[M].y,d.x=m*1,d.y=-p,d.z=m*0,g.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(g)}for(let M=0;M<=t;M++){let _=i+M*c*s,w=Math.sin(_),I=Math.cos(_);for(let P=0;P<=e.length-1;P++){u.x=e[P].x*w,u.y=e[P].y,u.z=e[P].x*I,a.push(u.x,u.y,u.z),f.x=M/t,f.y=P/(e.length-1),o.push(f.x,f.y);let L=l[3*P+0]*w,F=l[3*P+1],b=l[3*P+0]*I;h.push(L,F,b)}}for(let M=0;M<t;M++)for(let _=0;_<e.length-1;_++){let w=_+M*e.length,I=w,P=w+e.length,L=w+e.length+1,F=w+1;r.push(I,P,F),r.push(L,F,P)}this.setIndex(r),this.setAttribute("position",new it(a,3)),this.setAttribute("uv",new it(o,2)),this.setAttribute("normal",new it(h,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},cr=class n extends $r{constructor(e=1,t=1,i=4,s=8){let r=new Wc;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:s}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}},hr=class n extends Dt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],h=new C,c=new ae;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=i+u/t*s;h.x=e*Math.cos(d),h.y=e*Math.sin(d),a.push(h.x,h.y,h.z),o.push(0,0,1),c.x=(a[f]/e+1)/2,c.y=(a[f+1]/e+1)/2,l.push(c.x,c.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new it(a,3)),this.setAttribute("normal",new it(o,3)),this.setAttribute("uv",new it(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Dn=class n extends Dt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let c=[],u=[],f=[],d=[],g=0,v=[],p=i/2,m=0;M(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(c),this.setAttribute("position",new it(u,3)),this.setAttribute("normal",new it(f,3)),this.setAttribute("uv",new it(d,2));function M(){let w=new C,I=new C,P=0,L=(t-e)/i;for(let F=0;F<=r;F++){let b=[],T=F/r,V=T*(t-e)+e;for(let Y=0;Y<=s;Y++){let he=Y/s,U=he*l+o,z=Math.sin(U),Z=Math.cos(U);I.x=V*z,I.y=-T*i+p,I.z=V*Z,u.push(I.x,I.y,I.z),w.set(z,L,Z).normalize(),f.push(w.x,w.y,w.z),d.push(he,1-T),b.push(g++)}v.push(b)}for(let F=0;F<s;F++)for(let b=0;b<r;b++){let T=v[b][F],V=v[b+1][F],Y=v[b+1][F+1],he=v[b][F+1];c.push(T,V,he),c.push(V,Y,he),P+=6}h.addGroup(m,P,0),m+=P}function _(w){let I=g,P=new ae,L=new C,F=0,b=w===!0?e:t,T=w===!0?1:-1;for(let Y=1;Y<=s;Y++)u.push(0,p*T,0),f.push(0,T,0),d.push(.5,.5),g++;let V=g;for(let Y=0;Y<=s;Y++){let U=Y/s*l+o,z=Math.cos(U),Z=Math.sin(U);L.x=b*Z,L.y=p*T,L.z=b*z,u.push(L.x,L.y,L.z),f.push(0,T,0),P.x=z*.5+.5,P.y=Z*.5*T+.5,d.push(P.x,P.y),g++}for(let Y=0;Y<s;Y++){let he=I+Y,U=V+Y;w===!0?c.push(U,U+1,he):c.push(U+1,U,he),F+=3}h.addGroup(m,F,w===!0?1:2),m+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Jr=class n extends Dn{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Xc=class n extends Dt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),h(i),c(),this.setAttribute("position",new it(r,3)),this.setAttribute("normal",new it(r.slice(),3)),this.setAttribute("uv",new it(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let _=new C,w=new C,I=new C;for(let P=0;P<t.length;P+=3)d(t[P+0],_),d(t[P+1],w),d(t[P+2],I),l(_,w,I,M)}function l(M,_,w,I){let P=I+1,L=[];for(let F=0;F<=P;F++){L[F]=[];let b=M.clone().lerp(w,F/P),T=_.clone().lerp(w,F/P),V=P-F;for(let Y=0;Y<=V;Y++)Y===0&&F===P?L[F][Y]=b:L[F][Y]=b.clone().lerp(T,Y/V)}for(let F=0;F<P;F++)for(let b=0;b<2*(P-F)-1;b++){let T=Math.floor(b/2);b%2===0?(f(L[F][T+1]),f(L[F+1][T]),f(L[F][T])):(f(L[F][T+1]),f(L[F+1][T+1]),f(L[F+1][T]))}}function h(M){let _=new C;for(let w=0;w<r.length;w+=3)_.x=r[w+0],_.y=r[w+1],_.z=r[w+2],_.normalize().multiplyScalar(M),r[w+0]=_.x,r[w+1]=_.y,r[w+2]=_.z}function c(){let M=new C;for(let _=0;_<r.length;_+=3){M.x=r[_+0],M.y=r[_+1],M.z=r[_+2];let w=p(M)/2/Math.PI+.5,I=m(M)/Math.PI+.5;a.push(w,1-I)}g(),u()}function u(){for(let M=0;M<a.length;M+=6){let _=a[M+0],w=a[M+2],I=a[M+4],P=Math.max(_,w,I),L=Math.min(_,w,I);P>.9&&L<.1&&(_<.2&&(a[M+0]+=1),w<.2&&(a[M+2]+=1),I<.2&&(a[M+4]+=1))}}function f(M){r.push(M.x,M.y,M.z)}function d(M,_){let w=M*3;_.x=e[w+0],_.y=e[w+1],_.z=e[w+2]}function g(){let M=new C,_=new C,w=new C,I=new C,P=new ae,L=new ae,F=new ae;for(let b=0,T=0;b<r.length;b+=9,T+=6){M.set(r[b+0],r[b+1],r[b+2]),_.set(r[b+3],r[b+4],r[b+5]),w.set(r[b+6],r[b+7],r[b+8]),P.set(a[T+0],a[T+1]),L.set(a[T+2],a[T+3]),F.set(a[T+4],a[T+5]),I.copy(M).add(_).add(w).divideScalar(3);let V=p(I);v(P,T+0,M,V),v(L,T+2,_,V),v(F,T+4,w,V)}}function v(M,_,w,I){I<0&&M.x===1&&(a[_]=M.x-1),w.x===0&&w.z===0&&(a[_]=I/2/Math.PI+.5)}function p(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var ns=class n extends Xc{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Kr=class n extends Dt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),h=0,c=[],u=new C,f=new C,d=[],g=[],v=[],p=[];for(let m=0;m<=i;m++){let M=[],_=m/i,w=0;m===0&&a===0?w=.5/t:m===i&&l===Math.PI&&(w=-.5/t);for(let I=0;I<=t;I++){let P=I/t;u.x=-e*Math.cos(s+P*r)*Math.sin(a+_*o),u.y=e*Math.cos(a+_*o),u.z=e*Math.sin(s+P*r)*Math.sin(a+_*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),p.push(P+w,1-_),M.push(h++)}c.push(M)}for(let m=0;m<i;m++)for(let M=0;M<t;M++){let _=c[m][M+1],w=c[m][M],I=c[m+1][M],P=c[m+1][M+1];(m!==0||a>0)&&d.push(_,w,P),(m!==i-1||l<Math.PI)&&d.push(w,I,P)}this.setIndex(d),this.setAttribute("position",new it(g,3)),this.setAttribute("normal",new it(v,3)),this.setAttribute("uv",new it(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Uo=class n extends Dt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],l=[],h=[],c=new C,u=new C,f=new C;for(let d=0;d<=i;d++)for(let g=0;g<=s;g++){let v=g/s*r,p=d/i*Math.PI*2;u.x=(e+t*Math.cos(p))*Math.cos(v),u.y=(e+t*Math.cos(p))*Math.sin(v),u.z=t*Math.sin(p),o.push(u.x,u.y,u.z),c.x=e*Math.cos(v),c.y=e*Math.sin(v),f.subVectors(u,c).normalize(),l.push(f.x,f.y,f.z),h.push(g/s),h.push(d/i)}for(let d=1;d<=i;d++)for(let g=1;g<=s;g++){let v=(s+1)*d+g-1,p=(s+1)*(d-1)+g-1,m=(s+1)*(d-1)+g,M=(s+1)*d+g;a.push(v,p,M),a.push(p,m,M)}this.setIndex(a),this.setAttribute("position",new it(o,3)),this.setAttribute("normal",new it(l,3)),this.setAttribute("uv",new it(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var _t=class extends pi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Q(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xo,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var No=class extends pi{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Q(16777215),this.specular=new Q(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xo,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Go,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var jr=class extends pi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Q(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xo,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Go,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function ro(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Nv(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var ur=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},qc=class extends ur{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fu,endingEnd:Fu}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case zu:r=e,o=2*t-i;break;case Bu:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case zu:a=e,l=2*i-t;break;case Bu:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let h=(i-t)*.5,c=this.valueSize;this._weightPrev=h/(t-o),this._weightNext=h/(l-i),this._offsetPrev=r*c,this._offsetNext=a*c}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,c=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(i-t)/(s-t),v=g*g,p=v*g,m=-f*p+2*f*v-f*g,M=(1+f)*p+(-1.5-2*f)*v+(-.5+f)*g+1,_=(-1-d)*p+(1.5+d)*v+.5*g,w=d*p-d*v;for(let I=0;I!==o;++I)r[I]=m*a[c+I]+M*a[h+I]+_*a[l+I]+w*a[u+I];return r}},Yc=class extends ur{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,c=(i-t)/(s-t),u=1-c;for(let f=0;f!==o;++f)r[f]=a[h+f]*u+a[l+f]*c;return r}},Zc=class extends ur{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ri=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ro(t,this.TimeBufferType),this.values=ro(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ro(e.times,Array),values:ro(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Zc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Yc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new qc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case oo:t=this.InterpolantFactoryMethodDiscrete;break;case lo:t=this.InterpolantFactoryMethodLinear;break;case Fl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return oo;case this.InterpolantFactoryMethodLinear:return lo;case this.InterpolantFactoryMethodSmooth:return Fl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Nv(s))for(let o=0,l=s.length;o!==l;++o){let h=s[o];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Fl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,h=e[o],c=e[o+1];if(h!==c&&(o!==1||h!==e[0]))if(s)l=!0;else{let u=o*i,f=u-i,d=u+i;for(let g=0;g!==i;++g){let v=t[u+g];if(v!==t[f+g]||v!==t[d+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*i,f=a*i;for(let d=0;d!==i;++d)t[f+d]=t[u+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,h=0;h!==i;++h)t[l+h]=t[o+h];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};ri.prototype.TimeBufferType=Float32Array;ri.prototype.ValueBufferType=Float32Array;ri.prototype.DefaultInterpolation=lo;var Ss=class extends ri{};Ss.prototype.ValueTypeName="bool";Ss.prototype.ValueBufferType=Array;Ss.prototype.DefaultInterpolation=oo;Ss.prototype.InterpolantFactoryMethodLinear=void 0;Ss.prototype.InterpolantFactoryMethodSmooth=void 0;var $c=class extends ri{};$c.prototype.ValueTypeName="color";var Jc=class extends ri{};Jc.prototype.ValueTypeName="number";var Kc=class extends ur{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),h=e*o;for(let c=h+o;h!==c;h+=4)ts.slerpFlat(r,0,a,h-o,a,h,l);return r}},Qr=class extends ri{InterpolantFactoryMethodLinear(e){return new Kc(this.times,this.values,this.getValueSize(),e)}};Qr.prototype.ValueTypeName="quaternion";Qr.prototype.DefaultInterpolation=lo;Qr.prototype.InterpolantFactoryMethodSmooth=void 0;var ws=class extends ri{};ws.prototype.ValueTypeName="string";ws.prototype.ValueBufferType=Array;ws.prototype.DefaultInterpolation=oo;ws.prototype.InterpolantFactoryMethodLinear=void 0;ws.prototype.InterpolantFactoryMethodSmooth=void 0;var jc=class extends ri{};jc.prototype.ValueTypeName="vector";var Qc=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(c){o++,r===!1&&s.onStart!==void 0&&s.onStart(c,a,o),r=!0},this.itemEnd=function(c){a++,s.onProgress!==void 0&&s.onProgress(c,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,u){return h.push(c,u),this},this.removeHandler=function(c){let u=h.indexOf(c);return u!==-1&&h.splice(u,2),this},this.getHandler=function(c){for(let u=0,f=h.length;u<f;u+=2){let d=h[u],g=h[u+1];if(d.global&&(d.lastIndex=0),d.test(c))return g}return null}}},Ov=new Qc,eh=class{constructor(e){this.manager=e!==void 0?e:Ov,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};eh.DEFAULT_MATERIAL_NAME="__DEFAULT";var ea=class extends en{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Q(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},Oo=class extends ea{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Q(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},fc=new Ct,Df=new C,Uf=new C,Fo=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.map=null,this.mapPass=null,this.matrix=new Ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wr,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new At(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Df.setFromMatrixPosition(e.matrixWorld),t.position.copy(Df),Uf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Uf),t.updateMatrixWorld(),fc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(fc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(fc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Nf=new Ct,zr=new C,dc=new C,th=class extends Fo{constructor(){super(new xn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ae(4,2),this._viewportCount=6,this._viewports=[new At(2,1,1,1),new At(0,1,1,1),new At(3,1,1,1),new At(1,1,1,1),new At(3,0,1,1),new At(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),zr.setFromMatrixPosition(e.matrixWorld),i.position.copy(zr),dc.copy(i.position),dc.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(dc),i.updateMatrixWorld(),s.makeTranslation(-zr.x,-zr.y,-zr.z),Nf.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Nf)}},ta=class extends ea{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new th}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},nh=class extends Fo{constructor(){super(new or(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},zo=class extends ea{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.shadow=new nh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Bo=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Of(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Of();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Of(){return(typeof performance>"u"?Date:performance).now()}var ch="\\[\\]\\.:\\/",Fv=new RegExp("["+ch+"]","g"),hh="[^"+ch+"]",zv="[^"+ch.replace("\\.","")+"]",Bv=/((?:WC+[\/:])*)/.source.replace("WC",hh),kv=/(WCOD+)?/.source.replace("WCOD",zv),Hv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hh),Gv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hh),Vv=new RegExp("^"+Bv+kv+Hv+Gv+"$"),Wv=["material","materials","bones","map"],ih=class{constructor(e,t,i){let s=i||Tt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Tt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Fv,"")}static parseTrackName(e){let t=Vv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Wv.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===h){h=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(h!==void 0){if(e[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let a=e[s];if(a===void 0){let h=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Tt.Composite=ih;Tt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Tt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Tt.prototype.GetterByBindingType=[Tt.prototype._getValue_direct,Tt.prototype._getValue_array,Tt.prototype._getValue_arrayElement,Tt.prototype._getValue_toArray];Tt.prototype.SetterByBindingTypeAndVersioning=[[Tt.prototype._setValue_direct,Tt.prototype._setValue_direct_setNeedsUpdate,Tt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_array,Tt.prototype._setValue_array_setNeedsUpdate,Tt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_arrayElement,Tt.prototype._setValue_arrayElement_setNeedsUpdate,Tt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_fromArray,Tt.prototype._setValue_fromArray_setNeedsUpdate,Tt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var dM=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:sh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=sh);var Zo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var ai=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Xv=new or(-1,1,1,-1,0,1),fh=class extends Dt{constructor(){super(),this.setAttribute("position",new it([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new it([0,2,0,0,2,0],2))}},qv=new fh,pr=class{constructor(e){this._mesh=new ue(qv,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Xv)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var mr=class extends ai{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Yt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=fr.clone(e.uniforms),this.material=new Yt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new pr(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var na=class extends ai{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},$o=class extends ai{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Jo=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new ae);this._width=i.width,this._height=i.height,t=new an(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:zn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new mr(Zo),this.copyPass.material.blending=di,this.clock=new Bo}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}na!==void 0&&(a instanceof na?i=!0:a instanceof $o&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ae);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Ko=class extends ai{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Q}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor)),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var id={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Q(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var gr=class n extends ai{constructor(e,t,i,s){super(),this.strength=t!==void 0?t:1,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new ae(e.x,e.y):new ae(256,256),this.clearColor=new Q(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new an(r,a,{type:zn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let f=new an(r,a,{type:zn});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let d=new an(r,a,{type:zn});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}let o=id;this.highPassUniforms=fr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Yt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new ae(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let c=Zo;this.copyUniforms=fr.clone(c.uniforms),this.blendMaterial=new Yt({uniforms:this.copyUniforms,vertexShader:c.vertexShader,fragmentShader:c.fragmentShader,blending:Ht,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Q,this.oldClearAlpha=1,this.basic=new dt,this.fsQuad=new pr(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ae(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let t=[];for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new Yt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new ae(.5,.5)},direction:{value:new ae(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new Yt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};gr.BlurDirectionX=new ae(1,0);gr.BlurDirectionY=new ae(0,1);var el={},sd={},Qo={},ph=null,jo=null;function rd(n,e){ph=n,jo=e}function mh(n){let e=jo&&jo.art&&jo.art[n];if(!e)return[];if(e===1)return[n];let t=[];for(let i=1;i<=e;i++)t.push(n+"-"+i);return t}function gh(n){let e=[];n.forEach(t=>mh(t).forEach(i=>{el[i]===void 0&&!sd[i]&&(sd[i]=1,e.push(i))}));for(let t=0;t<e.length;t+=80)ph&&ph({t:"pics",names:e.slice(t,t+80)})}function ad(n,e){let t=i=>{el[n]=i;let s=Qo[n];delete Qo[n],(s||[]).forEach(r=>{try{r()}catch{}})};if(!e)return t(null);try{let i=URL.createObjectURL(new Blob([e],{type:"image/webp"})),s=new Image;s.onload=()=>t(s),s.onerror=()=>t(null),s.src=i}catch{t(null)}}function xh(n){let e=mh(n);if(!e.length)return null;let t=e.map(i=>el[i]);return t.every(Boolean)?t:null}function ia(n,e){return gh(n),new Promise(t=>{let i=0,s=!1,r=()=>{s||(s=!0,t())};n.forEach(a=>mh(a).forEach(o=>{el[o]===void 0&&(i++,(Qo[o]=Qo[o]||[]).push(()=>{--i<=0&&r()}))})),i||r(),setTimeout(r,e)})}var dh={};function on(n){if(dh[n])return dh[n];let e=xh(n);if(!e)return null;let t=e.reduce((a,o)=>a+o.naturalWidth,0),i=document.createElement("canvas");i.width=t,i.height=e[0].naturalHeight;let s=i.getContext("2d"),r=0;return e.forEach(a=>{s.drawImage(a,r,0),r+=a.naturalWidth}),dh[n]=i}function Ts(n,e,t=4){let i=on(n);if(!i)return null;let s=document.createElement("canvas");return s.width=e[2]+t*2,s.height=e[3]+t,s.getContext("2d").drawImage(i,e[0],e[1],e[2],e[3],t,t,e[2],e[3]),s}function As(n,e){let t=e?Ts(n,e,0):on(n);try{return t?t.toDataURL("image/png"):""}catch{return""}}var Tn=2.8,Ut=[-Tn,0,Tn],ss=(n,e,t)=>Math.max(e,Math.min(t,n)),ge=(n,e,t)=>n+(e-n)*t,Fe=(n,e,t)=>{let i=ss((t-n)/(e-n),0,1);return i*i*(3-2*i)},rl=12345,$=()=>(rl=rl*16807%2147483647)/2147483647,nn=(n,e)=>{let t=document.createElement("canvas");return t.width=n,t.height=e,t};function Ze(n,e=!0){let t=new Co(n);return e&&(t.colorSpace=Xt),t.anisotropy=4,t}var oa={W1:{name:"oasis",sky:"dash-w1-sky",far:"dash-w1-far",dunes:"dash-w1-dunes",mid:"dash-w1-mid",midArc:[.05,.85],props:"oasis",path:"dash-path",ground:"sand",fog:16039288,fogN:45,fogF:260,bg:7315424,sun:16765594,sunI:2.6,hemi:[11061503,14719573,1.25],sunAz:-.62,sunEl:.3,sand:[236,168,98],prop:16773856,wall:16770760,water:"pool",tint:[1.03,1,.95]},W2:{name:"canyon",sky:"dash-w2-sky",far:"dash-w2-far",dunes:"dash-w2-dunes",mid:"dash-w2-mid",props:"canyon",path:"dash-path",ground:"canyon",fog:15902836,fogN:40,fogF:230,bg:15769696,sun:16763024,sunI:2.7,hemi:[16765088,12606e3,1.15],sunAz:-.3,sunEl:.42,sand:[226,140,86],prop:16771288,wall:16763048,tint:[1.05,.98,.92]},W3:{name:"bridge",sky:"dash-w3-sky",far:"dash-w3-far",mid:"dash-w3-mid",props:"bridge",path:"dash-bridge-path",ground:"gorge",fog:13623528,fogN:30,fogF:220,bg:9225456,sun:16773328,sunI:2.4,hemi:[12574975,10127978,1.35],sunAz:-.5,sunEl:.5,sand:[206,176,136],prop:16054512,wall:15787736,bridge:1,tint:[.98,1,1.03]},W4:{name:"dunes",sky:"dash-w4-sky",far:"dash-w4-far",mid:"dash-w4-mid",props:"dunes",path:"dash-path",ground:"tall",fog:15771752,fogN:50,fogF:280,bg:6982352,sun:16756848,sunI:2.9,hemi:[10137840,14712896,1.05],sunAz:-.75,sunEl:.16,sand:[238,160,88],prop:16770248,wall:16767152,tint:[1.07,.98,.9]},W5:{name:"springs",sky:"dash-w5-sky",far:"dash-w5-far",mid:"dash-w5-mid",props:"springs",path:"dash-path",ground:"springs",fog:14084304,fogN:40,fogF:240,bg:8042736,sun:16769712,sunI:2.5,hemi:[12115199,8953952,1.3],sunAz:-.45,sunEl:.38,sand:[222,182,120],prop:16318448,wall:16051416,water:"springs",tint:[.99,1.02,1]},W6:{name:"camp",sky:"dash-w6-sky",far:"dash-w6-far",mid:"dash-w6-mid",props:"camp",path:"dash-path",ground:"sand",fog:9069704,fogN:35,fogF:210,bg:4206698,sun:16752752,sunI:1.8,hemi:[9076944,7360624,1],sunAz:-.1,sunEl:.08,sand:[196,146,128],prop:14205128,wall:15255744,lanterns:1,tint:[.98,.95,1.06]}},St={q:2,scale:1,t:0},Bn,we,ut,Di,la,gi,Wt,xr,Fi,al,_e=oa.W1,Yv="W1",X={},Zv={uniforms:{tDiffuse:{value:null},uRes:{value:new ae(1,1)},uTime:{value:0},uStorm:{value:0},uHaze:{value:0},uSun:{value:new C(.3,.6,1)},uFocus:{value:.42},uExposure:{value:1},uGold:{value:0},uDark:{value:0},uNight:{value:0},uLamp:{value:new ae(.5,.35)},uDof:{value:1},uTint:{value:new C(1.03,1,.95)},uRay:{value:.45}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
    uniform sampler2D tDiffuse; uniform vec2 uRes, uLamp; uniform float uTime, uStorm, uHaze, uFocus, uExposure, uGold, uDark, uDof, uRay, uNight; uniform vec3 uSun, uTint; varying vec2 vUv;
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
      /* RULES 16 suspense: the storm builds on screen as its meter fills (the sky darkens, dust thickens, sand streaks blow across); each right door clears it */
      if (uHaze > 0.01) { float top = smoothstep(0.35, 0.95, uv.y); col = mix(col, col * vec3(0.46, 0.36, 0.30), uHaze * 0.8 * top);
        col = mix(col, vec3(0.62, 0.44, 0.27), uHaze * 0.14);
        vec2 q = uv * vec2(uRes.x / uRes.y, 1.0); float gx = q.x * 9.0 - uTime * 7.0 + hash(vec2(floor(q.y * 200.0), 3.0)) * 9.0;
        float sk = hash(vec2(floor(gx), floor(q.y * 200.0))), taper = sin(fract(gx) * 3.14159);
        float streak = step(0.993 - uHaze * 0.02, sk) * taper * taper * (0.35 + 0.65 * abs(uv.x - 0.5) * 2.0); col += vec3(0.50, 0.37, 0.20) * streak * uHaze * 0.55; }
      if (uNight > 0.001) { vec2 lp = (uv - uLamp) * vec2(uRes.x / uRes.y, 1.0); float pool = 1.0 - smoothstep(0.12, 0.8, length(lp));
        col *= mix(1.0, 0.3 + 0.7 * pool, uNight); col += vec3(0.015, 0.02, 0.05) * uNight * (1.0 - pool); }
      vec2 q = uv - 0.5; col *= 1.0 - dot(q, q) * 0.55; col = mix(col, vec3(0.03, 0.02, 0.02), uDark);
      col = toSRGB(col); col += (hash(uv * uRes + uTime) - 0.5) / 255.0; gl_FragColor = vec4(col, 1.0);
    }`},od;function md(n){Bn=new Xr({antialias:!1,powerPreference:"high-performance"}),St.scale=Math.min(window.devicePixelRatio||1,1.25),Bn.setPixelRatio(St.scale),Bn.setSize(innerWidth,innerHeight),Bn.shadowMap.enabled=!0,Bn.shadowMap.type=Ho,n.appendChild(Bn.domElement),we=new Ao,we.background=new Q(7315424),we.fog=new To(16039288,45,260),ut=new xn(52,innerWidth/innerHeight,.1,900),Wt=new zo(16765594,2.6),Wt.castShadow=!0,Wt.shadow.mapSize.set(2048,2048),Object.assign(Wt.shadow.camera,{left:-26,right:26,top:40,bottom:-40,near:1,far:160}),Wt.shadow.bias=-6e-4,Wt.shadow.normalBias=.02,we.add(Wt,Wt.target),xr=new Oo(11061503,14719573,1.25),we.add(xr),Fi=new ta(16762976,0,18,1.6),we.add(Fi),al=new ta(16758112,0,15,1.4),we.add(al),od=new an(innerWidth*St.scale,innerHeight*St.scale,{type:zn,samples:4}),Di=new Jo(Bn,od),Di.setPixelRatio(St.scale),Di.addPass(new Ko(we,ut)),la=new gr(new ae(innerWidth/2,innerHeight/2),.55,.55,.92),Di.addPass(la),gi=new mr(Zv),Di.addPass(gi),ny()}function pa(){Bn.setPixelRatio(St.scale),Bn.setSize(innerWidth,innerHeight),Di.setPixelRatio(St.scale),Di.setSize(innerWidth,innerHeight),ut.aspect=innerWidth/innerHeight,ut.updateProjectionMatrix(),gi.uniforms.uRes.value.set(innerWidth*St.scale,innerHeight*St.scale)}function hl(n){St.q=n,gi.uniforms.uDof.value=n>=2?1:0,la.enabled=n>=1;let e=n>=2?2048:1024;Wt.shadow.mapSize.x!==e&&(Wt.shadow.mapSize.set(e,e),Wt.shadow.map&&(Wt.shadow.map.dispose(),Wt.shadow.map=null)),Bn.shadowMap.type=n>=1?Ho:ko}function $v(n){try{let e=nn(1,1),t=e.getContext("2d");t.drawImage(n,0,0,1,1);let i=t.getImageData(0,0,1,1).data;return[i[0],i[1],i[2]]}catch{return null}}function gd(){let n=(r,a)=>{let o=r&&on(a);return o?(r.image=o,r.needsUpdate=!0,o):null};n(X.wallMat.map,"game-tex-sandstone")&&n(X.wallMat.bumpMap,"game-tex-sandstone");let t=n(X.woodTex,"game-tex-planks");if(t){let r=Ze(t);r.wrapS=r.wrapT=In,X.darkWood.map=r,X.darkWood.color.set(9067064),X.darkWood.needsUpdate=!0,X.woodMat.color.set(14727312)}n(X.ripple,"game-tex-water")&&X.waterMat.color.set(14219007),n(X.rockTex,"game-tex-canyon");let i=on("game-tex-rope");if(i){let r=Ze(i);r.wrapS=r.wrapT=In,r.repeat.set(1,60),r.rotation=Math.PI/2,X.rope.map=r,X.rope.color.set(16777215),X.rope.needsUpdate=!0}let s=on("game-tex-sand");X.sandPic=s?{c:s,m:$v(s)}:null}var ld={},il=null;function zi(n,e,t,i){let s=n+":"+e.join(","),r=ld[s];if(!r){let o=Ts(n,e);if(!o)return null;r=ld[s]={t:Ze(o),a:o.width/o.height}}let a=rs(r.t,t,r.a,{color:i||_e.prop});return we.remove(a),a}function ma(){if(!il)return null;let n=_e.props;return(il.props[yd[n]||n]||[]).filter(t=>t.rock)[0]||il.props.oasis.find(t=>t.rock)}var xi={chest:["dash-treasure",[43,74,438,382]],lantern:["dash-treasure",[1161,29,231,455]],jar:["dash-props-camp",[157,129,191,205]]};function Jv(n){let e=X.sandPic;if(!e||!e.m)return{t:Ze(Kv(n)),col:null};let t=Ze(e.c),i=s=>Math.min(1.6,(n[s]||e.m[s])/Math.max(1,e.m[s]));return{t,col:new Q(i(0),i(1),i(2))}}function sa(n,e=128){let t=nn(e,e),i=t.getContext("2d"),s=i.createRadialGradient(e/2,e/2,0,e/2,e/2,e/2);return n.forEach(r=>s.addColorStop(r[0],r[1])),i.fillStyle=s,i.fillRect(0,0,e,e),t}function Kv(n){let t=nn(256,256),i=t.getContext("2d"),s=i.createImageData(256,256);for(let r=0;r<256;r++)for(let a=0;a<256;a++){let o=Math.sin((a*.9+r*.35+Math.sin(r*.11)*6)*(Math.PI*2/256)*9)*.5+.5,l=Math.abs(Math.sin(a*12.9898+r*78.233)*43758.5453%1),h=.9+o*.08+l*.05,c=(r*256+a)*4;s.data[c]=n[0]*h,s.data[c+1]=n[1]*h,s.data[c+2]=n[2]*h,s.data[c+3]=255}return i.putImageData(s,0,0),t}function cd(n){let t=nn(512,512),i=t.getContext("2d");rl=777,i.fillStyle=n?"#5a5a5a":"#c99560",i.fillRect(0,0,512,512);let s=[0,92,190,268,370,452,512];for(let r=0;r<s.length-1;r++){let a=-$()*120,o=s[r],l=s[r+1]-s[r];for(;a<512;){let h=110+$()*140,c=n?140+$()*50:0,u=i.createLinearGradient(a,o,a+h*.4,o+l);if(n)i.fillStyle=`rgb(${c},${c},${c})`;else{let d=26+$()*10,g=42+$()*14,v=56+$()*12;u.addColorStop(0,`hsl(${d},${g}%,${v+8}%)`),u.addColorStop(1,`hsl(${d},${g}%,${v-6}%)`),i.fillStyle=u}let f=10;i.beginPath(),i.moveTo(a+4+f,o+4),i.arcTo(a+h-4,o+4,a+h-4,o+l-4,f),i.arcTo(a+h-4,o+l-4,a+4,o+l-4,f),i.arcTo(a+4,o+l-4,a+4,o+4,f),i.arcTo(a+4,o+4,a+h-4,o+4,f),i.fill();for(let d=0;d<26;d++)i.fillStyle=n?`rgba(${$()<.5?70:200},${$()<.5?70:200},128,.22)`:`rgba(${$()<.5?"110,60,25":"255,232,190"},.16)`,i.beginPath(),i.ellipse(a+10+$()*(h-20),o+8+$()*(l-16),2+$()*9,1+$()*3,$()*3,0,7),i.fill();if(!n&&$()<.3){i.strokeStyle="rgba(90,50,20,.25)",i.lineWidth=1.5,i.beginPath();let d=a+20+$()*(h-40);i.moveTo(d,o+6),i.lineTo(d+($()-.5)*30,o+l*.6),i.stroke()}a+=h}}return t}function jv(){let n=nn(256,64),e=n.getContext("2d");e.fillStyle="#8a5a2c",e.fillRect(0,0,256,64);for(let t=0;t<40;t++){e.strokeStyle=`rgba(${$()<.5?"60,30,10":"190,130,70"},.35)`,e.lineWidth=1+$()*2,e.beginPath();let i=$()*64;e.moveTo(0,i),e.bezierCurveTo(80,i+($()-.5)*10,170,i+($()-.5)*10,256,i),e.stroke()}return e.fillStyle="rgba(40,20,5,.5)",[30,226].forEach(t=>{e.beginPath(),e.arc(t,32,4,0,7),e.fill()}),n}function Qv(){let n=nn(256,256),e=n.getContext("2d");e.fillStyle="#4fb4d8",e.fillRect(0,0,256,256);for(let t=0;t<90;t++){e.strokeStyle=`rgba(255,255,255,${.12+$()*.3})`,e.lineWidth=1+$()*2,e.beginPath();let i=$()*256,s=$()*256;e.ellipse(i,s,8+$()*26,2+$()*4,0,0,Math.PI),e.stroke()}return n}function ey(){let n=nn(128,512),e=n.getContext("2d");e.fillStyle="rgba(170,220,245,.55)",e.fillRect(0,0,128,512);for(let i=0;i<140;i++){let s=$()*128,r=1+$()*4,a=$()*512,o=40+$()*200,l=e.createLinearGradient(0,a,0,a+o);l.addColorStop(0,"rgba(255,255,255,0)"),l.addColorStop(.5,`rgba(255,255,255,${.35+$()*.6})`),l.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=l,e.fillRect(s,a,r,o),e.fillRect(s,a-512,r,o)}let t=e.createLinearGradient(0,0,128,0);return t.addColorStop(0,"rgba(0,0,0,1)"),t.addColorStop(.14,"rgba(0,0,0,0)"),t.addColorStop(.86,"rgba(0,0,0,0)"),t.addColorStop(1,"rgba(0,0,0,1)"),e.globalCompositeOperation="destination-out",e.fillStyle=t,e.fillRect(0,0,128,512),n}function ty(){let n=nn(256,256),e=n.getContext("2d");e.fillStyle="#e8e0d8",e.fillRect(0,0,256,256);for(let t=0;t<70;t++){e.strokeStyle=`rgba(${$()<.5?"90,60,40":"255,250,240"},${.12+$()*.2})`,e.lineWidth=1+$()*3,e.beginPath();let i=$()*256;e.moveTo(0,i),e.bezierCurveTo(85,i+($()-.5)*14,170,i+($()-.5)*14,256,i+($()-.5)*6),e.stroke()}for(let t=0;t<500;t++)e.fillStyle=`rgba(${$()<.5?"70,45,30":"255,245,230"},${.1+$()*.2})`,e.fillRect($()*256,$()*256,1+$()*3,1+$()*2);return n}function ny(){X.spark=Ze((()=>{let a=sa([[0,"#fff"],[.25,"rgba(255,210,120,.9)"],[1,"rgba(0,0,0,0)"]],64),o=a.getContext("2d");return o.globalCompositeOperation="lighter",o.fillStyle="rgba(255,230,160,.8)",o.fillRect(30,4,4,56),o.fillRect(4,30,56,4),a})()),X.glow=Ze(sa([[0,"rgba(255,255,255,1)"],[.3,"rgba(255,220,150,.55)"],[1,"rgba(255,180,80,0)"]])),X.ring=Ze((()=>{let a=nn(128,128),o=a.getContext("2d");return o.strokeStyle="rgba(255,240,200,.9)",o.lineWidth=6,o.shadowColor="#ffd27a",o.shadowBlur=12,o.beginPath(),o.arc(64,64,50,0,7),o.stroke(),a})()),X.ball=Ze((()=>{let a=nn(128,128),o=a.getContext("2d"),l=o.createRadialGradient(52,46,4,64,64,60);return l.addColorStop(0,"#fffdf0"),l.addColorStop(.25,"#ffe58a"),l.addColorStop(.7,"#f0a020"),l.addColorStop(.95,"#b8640a"),l.addColorStop(1,"rgba(160,80,0,0)"),o.fillStyle=l,o.beginPath(),o.arc(64,64,60,0,7),o.fill(),o.fillStyle="rgba(255,255,255,.85)",o.beginPath(),o.ellipse(48,40,16,10,-.6,0,7),o.fill(),a})()),X.puff=Ze(sa([[0,"rgba(225,180,120,.9)"],[.5,"rgba(210,160,100,.45)"],[1,"rgba(200,150,90,0)"]])),X.mist=Ze(sa([[0,"rgba(255,255,255,.75)"],[.5,"rgba(240,248,255,.35)"],[1,"rgba(240,248,255,0)"]])),X.blob=Ze(sa([[0,"rgba(0,0,0,.55)"],[.6,"rgba(0,0,0,.25)"],[1,"rgba(0,0,0,0)"]]),!1),X.shaft=Ze((()=>{let a=nn(64,256),o=a.getContext("2d"),l=o.createLinearGradient(0,256,0,0);l.addColorStop(0,"rgba(255,255,255,1)"),l.addColorStop(1,"rgba(255,255,255,0)"),o.fillStyle=l,o.fillRect(0,0,64,256);let h=o.createLinearGradient(0,0,64,0);return h.addColorStop(0,"rgba(0,0,0,1)"),h.addColorStop(.3,"rgba(0,0,0,0)"),h.addColorStop(.7,"rgba(0,0,0,0)"),h.addColorStop(1,"rgba(0,0,0,1)"),o.globalCompositeOperation="destination-out",o.fillStyle=h,o.fillRect(0,0,64,256),a})());let n=Ze(cd(!1)),e=Ze(cd(!0),!1);n.wrapS=n.wrapT=e.wrapS=e.wrapT=In,X.wallMat=new _t({map:n,bumpMap:e,bumpScale:3,roughness:.9,color:16770760}),X.gildMat=new _t({map:n,bumpMap:e,bumpScale:2,roughness:.45,metalness:.55,color:16765040,emissive:3809280});let t=Ze(jv());t.wrapS=t.wrapT=In,X.woodTex=t,X.woodMat=new _t({map:t,color:12618330,roughness:.8}),X.darkWood=new _t({color:5911574,roughness:.85}),X.goldMat=new _t({color:16760896,roughness:.3,metalness:.8,emissive:4204544});let i=Ze(Qv());i.wrapS=i.wrapT=In,i.repeat.set(6,6),X.ripple=i,X.waterMat=new No({map:i,color:10478847,specular:16777215,shininess:90,transparent:!0,opacity:.88,emissive:670288}),X.rope=new _t({color:11569232,roughness:1});let s=Ze(ey());s.wrapS=s.wrapT=In,X.fallTex=s,X.fallMat=new dt({map:s,transparent:!0,depthWrite:!1,color:new Q(1.2,1.3,1.4),side:Rt});let r=Ze(ty());r.wrapS=r.wrapT=In,X.rockTex=r,X.cliffMat=new _t({vertexColors:!0,map:r,roughness:.95,flatShading:!0,side:Rt}),X.planeGeo=new xt(1,1).translate(0,.5,0)}function rs(n,e,t,i={}){let s=new dt({map:n,transparent:!0,alphaTest:.3,color:i.color||16773856,fog:i.fog!==!1,side:Rt}),r=new ue(X.planeGeo,s);return r.scale.set(e*t,e,1),r.castShadow=i.shadow!==!1,r.customDepthMaterial=new lr({depthPacking:Wo,map:n,alphaTest:.5}),we.add(r),r}var ga=(n,e=1)=>{n.rotation.y=Math.atan2(ut.position.x-n.position.x,ut.position.z-n.position.z)*e},ra=[];function oi(n,e,t={}){let i=ra.find(s=>!s.alive&&s.add===!!t.add);if(!i){if(ra.length>(St.q>=1?240:120))return null;let s=new Ft({map:n,transparent:!0,depthWrite:!1,blending:t.add?Ht:$i,fog:!t.add});i={s:new Gt(s),add:!!t.add},we.add(i.s),ra.push(i)}return i.alive=!0,i.s.visible=!0,i.s.material.map=n,i.s.position.copy(e),i.v=t.v?t.v.clone():new C,i.g=t.g??0,i.life=i.max=t.life||1,i.s0=t.s0??.5,i.s1=t.s1??1.5,i.a=t.a??1,i.s.material.color.copy(t.color||new Q(1,1,1)),i.s.material.rotation=t.rot??$()*6.28,i.spin=t.spin??0,i.drag=t.drag??.98,i}function Bi(n,e=1){oi(X.glow,n,{add:1,life:.55,s0:1*e,s1:4.2*e,color:new Q(1.5,1.15,.7)}),oi(X.ring,n,{add:1,life:.7,s0:.6*e,s1:6*e,color:new Q(1.2,1.1,.9)});let t=Math.round((St.q>=1?26:12)*e);for(let i=0;i<t;i++){let s=$()*6.28,r=$()*2-.6,a=3+$()*6;oi(X.spark,n,{add:1,life:.7+$()*.8,s0:.25+$()*.3,s1:.1,v:new C(Math.cos(s)*a,r*a+2,Math.sin(s)*a*.6+2),g:-6,color:new Q(2.6,2,1.1),drag:.96})}}function sn(n,e=10,t=1,i){for(let s=0;s<e;s++){let r=$()*6.28,a=(1+$()*3)*t;oi(X.puff,n.clone().add(new C(($()-.5)*.6,$()*.3,($()-.5)*.6)),{life:.7+$()*.6,s0:.4*t,s1:(1.3+$()*1.4)*t,a:.6,v:new C(Math.cos(r)*a,.8+$()*1.5,Math.sin(r)*a*.5),g:-.6,color:i||new Q(1,.9,.78),drag:.93})}}function xd(n){for(let e of ra){if(!e.alive)continue;if(e.life-=n,e.life<=0){e.alive=!1,e.s.visible=!1;continue}let t=1-e.life/e.max;e.v.multiplyScalar(Math.pow(e.drag,n*60)),e.v.y+=e.g*n,e.s.position.addScaledVector(e.v,n);let i=ge(e.s0,e.s1,1-Math.pow(1-t,2));e.s.scale.set(i,i,1),e.s.material.opacity=e.a*(t<.15?t/.15:1-(t-.15)/.85)*Fe(1.5,4.5,e.s.position.distanceTo(ut.position)),e.s.material.rotation+=e.spin*n}}function _d(){ra.forEach(n=>{n.alive=!1,n.s.visible=!1})}var zt={slide:null,leaps:[]},hd=(n,e)=>n<=0?0:n<e?n*n/(2*e):n-e/2;function cn(n){let e=zt.slide;if(!e)return 0;let t=e.zs-n;return-e.k*(hd(t,10)-hd(t-(e.zs-e.ze),10))}function _r(n,e=0){for(let t of zt.leaps)if(n<t.edge+e&&n>t.back-e)return t;return null}function Ui(n,e){let t=vd(n,e),i=_r(e,4);if(i){let s=Math.abs(n),r=Fe(i.edge+.6,i.edge-.6,e)*Fe(i.back-.6,i.back+.6,e),a=Fe(i.edge+4,i.edge,e)*Fe(i.back-4,i.back,e),o=ge(-9.6,9+1.4*Math.sin(e*.7+n*.3)+.8*Math.sin(e*1.9-n),Fe(9.2,11.5,s));t=s<9.2?ge(t,o,r):ge(t,Math.max(t,o),a)}return t+cn(e)}function vd(n,e){let t=Math.abs(n),i=Math.sign(n)||1,s=_e.ground;if(s==="gorge")return-34+Fe(23.5,28,t)*(44+2*Math.sin(e*.05+i)+1.5*Math.sin(e*.11-n*.07))+.6*Math.sin(e*.07+n*.1);if(s==="canyon"){let h=15+6*Math.sin(e*.045+i*1.3)+3*Math.sin(e*.13+i),c=Fe(7.8,11.5,t+.9*Math.sin(e*.21+i*2))*h,u=c-.55*Math.sin(c*2.6);return Math.max(0,u)+Fe(4.6,6.5,t)*.3+Fe(30,60,t)*14}let r=Fe(5,11,t)*(1.1+.8*Math.sin(e*.065+i*1.7+n*.09)+.5*Math.sin(e*.16-n*.21+1.3))*(.7+t*.05),a=Fe(14,46,t)*(5+3.5*Math.sin(e*.025+n*.04+i)+1.5*Math.sin(e*.06-n*.08)),o=Fe(4.4,6,t)*.06*Math.sin(n*2.3+e*.9);if(s==="tall"&&(r*=1.7,a=Fe(12,40,t)*(11+7*Math.sin(e*.02+n*.035+i)+3*Math.sin(e*.05-n*.07))),s==="springs"){let h=Fe(6.5,8,t)*.9+Fe(12,13.5,t)*1.6+Fe(19,20.5,t)*2.2+Fe(28,40,t)*6,c=(e%30+30)%30,u=(i>0?c<13:c>15&&c<28)?Fe(3.5,1.2,Math.hypot((t-9.5)/2.4,(i>0?c-6.5:c-21.5)/4.6)*3):0;return h+.15*Math.sin(e*.3+n)*Fe(7,9,t)-u*1.4+o}let l=Math.max(0,r)+a+o;if(_e.water==="pool"){let h=(e%90+90)%90;i<0&&h<30&&(l-=Fe(1,0,Math.hypot((t-13)/5.5,(h-15)/11))*2.6)}return l}function iy(n,e,t,i){let s=_e.ground,r=Math.abs(n);if(s==="canyon"){let l=Fe(.4,3,e),h=.5+.5*Math.sin(e*1.7);t[0]=ge(1,.95+h*.08,l),t[1]=ge(.97,.55+h*.12,l),t[2]=ge(.93,.42+h*.08,l);return}if(s==="gorge"){let l=.5+.5*Math.sin(e*.9),h=Fe(6,9,e);t[0]=ge(.95+l*.08,.86,h),t[1]=ge(.6+l*.08,.84,h),t[2]=ge(.45+l*.06,.55,h),e<-30&&(t[0]=.62,t[1]=.72,t[2]=.62);return}if(e>2.5&&r>9&&r<16&&_r(i,4)){let l=.5+.5*Math.sin(e*1.3);t[0]=.86+l*.08,t[1]=.74+l*.06,t[2]=.6;return}if(s==="springs"){let l=Fe(.6,1.2,e)*(.5+.5*Math.sin(n*.7+e*3));t[0]=ge(1,.7,l),t[1]=ge(.97,1.08,l),t[2]=ge(.93,.62,l),e<.1&&(t[0]*=.8,t[1]*=.85);return}let a=ss(e*.06,0,.25),o=Fe(4,7,r);t[0]=1+a*.2,t[1]=.97+a*.1-o*.03,t[2]=.93-o*.05}var ca=40,sy=7,_h=(()=>{let n=[];for(let e=-44;e<=44;e++){let t=e/44;n.push(Math.sign(t)*Math.pow(Math.abs(t),1.55)*95)}return n})(),ol=32,vr=[],Rs;function ry(){let n=new Dt,e=_h.length,t=e*(ol+1);["position","normal","color"].forEach(r=>n.setAttribute(r,new qt(new Float32Array(t*3),3))),n.setAttribute("uv",new qt(new Float32Array(t*2),2));let i=[];for(let r=0;r<ol;r++)for(let a=0;a<e-1;a++){let o=r*e+a,l=o+1,h=o+e,c=h+1;i.push(o,l,h,l,c,h)}n.setIndex(i);let s=new ue(n,Rs);return s.receiveShadow=!0,s.frustumCulled=!1,we.add(s),s}var tl=[0,0,0];function yh(n,e){n.z0=e;let t=n.geometry,i=t.attributes.position.array,s=t.attributes.normal.array,r=t.attributes.uv.array,a=t.attributes.color.array,o=_h.length,l=.25,h=new C;for(let c=0;c<=ol;c++)for(let u=0;u<o;u++){let f=c*o+u,d=_h[u],g=e-c/ol*ca,v=Ui(d,g);i[f*3]=d,i[f*3+1]=v,i[f*3+2]=g,h.set(Ui(d-l,g)-Ui(d+l,g),2*l,Ui(d,g-l)-Ui(d,g+l)).normalize(),s[f*3]=h.x,s[f*3+1]=h.y,s[f*3+2]=h.z,r[f*2]=d/7,r[f*2+1]=g/7,iy(d,v-cn(g),tl,g),a[f*3]=tl[0],a[f*3+1]=tl[1],a[f*3+2]=tl[2]}["position","normal","uv","color"].forEach(c=>{t.attributes[c].needsUpdate=!0}),t.computeBoundingSphere()}var ha=[],ud={vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform sampler2D map; uniform vec3 haze, tint; uniform float amount, bottom; varying vec2 vUv;
    void main(){ vec4 c = texture2D(map, vUv); if (c.a < 0.02) discard; float h = amount + (1.0 - smoothstep(0.0, bottom, vUv.y)) * (1.0 - amount); gl_FragColor = vec4(mix(c.rgb * tint, haze, clamp(h, 0.0, 1.0)), c.a); }`};function nl(n,e,t,i,s,r,a,o={}){let h=[],c=[],u=[];for(let v=0;v<=48;v++){let p=v/48,m=ge(t,i,p),M=Math.sin(m)*e,_=-Math.cos(m)*e;if(h.push(M,s,_,M,s+r,_),c.push(p*a,0,p*a,1),v<48){let w=v*2;u.push(w,w+2,w+1,w+1,w+2,w+3)}}let f=new Dt;f.setAttribute("position",new it(h,3)),f.setAttribute("uv",new it(c,2)),f.setIndex(u),n.wrapS=In;let d=o.plain?new dt({map:n,fog:!1,side:Rt,depthWrite:!1}):new Yt({uniforms:{map:{value:n},haze:{value:new Q(_e.fog)},tint:{value:new Q(o.tint||16777215)},amount:{value:o.haze||0},bottom:{value:o.bottom||.2}},vertexShader:ud.vertexShader,fragmentShader:ud.fragmentShader,transparent:!0,depthWrite:!1,side:Rt}),g=new ue(f,d);return g.frustumCulled=!1,g.renderOrder=o.order||-10,we.add(g),ha.push(g),g}function ay(){let n=nn(512,512),e=n.getContext("2d"),t=e.createLinearGradient(0,0,0,512),i=new Q(_e.bg),s=new Q(_e.fog);return t.addColorStop(0,"#"+i.getHexString()),t.addColorStop(.75,"#"+i.clone().lerp(s,.7).getHexString()),t.addColorStop(1,"#"+s.getHexString()),e.fillStyle=t,e.fillRect(0,0,512,512),n}var yd={dunes:"oasis",springs:"bridge"},Oi=[],xa=[],Jt=new en;function oy(n){let e=_e.props,t=(n.props[yd[e]||e]||[]).slice();if(e==="springs"&&t.push(...n.props.oasis.slice(0,2)),e==="dunes")for(let s=t.length-1;s>=0;s--)(s===2||s===6)&&t.splice(s,1);let i=[];return t.forEach((s,r)=>{let a=Ts(s.pic,s.box);if(!a)return;let o=Ze(a),l=s.h*2.24,h=new dt({map:o,transparent:!0,alphaTest:.35,color:_e.prop,side:Rt}),c=new Es(X.planeGeo,h,90);c.castShadow=!0,c.frustumCulled=!1,c.count=0,c.customDepthMaterial=new lr({depthPacking:Wo,map:o,alphaTest:.5}),we.add(c),i.push({mesh:c,tex:o,aspect:a.width/a.height,h:[l*.8,l*1.25],w:s.wt||(s.far?2.5:1.5),side:s.far?[7,32]:[5.4,22],rock:!!s.rock,sway:!!s.sway,pic:s.pic,box:s.box})}),i}function ly(){let n=Oi.reduce((t,i)=>t+i.w,0),e=$()*n;for(let t of Oi)if((e-=t.w)<=0)return t;return Oi[0]}function ul(n,e){_r(e,5)&&(e=_r(e,5).back-6);let t=ly();if(!t)return;let i=$()<.5?-1:1,s=ge(t.side[0],t.side[1],Math.pow($(),1.4));_e.ground==="gorge"&&(s=5.6+$()*1.2),_e.ground==="canyon"&&(s=Math.min(s,7.4)),n.k=t,n.x=i*s,n.z=e,n.h=ge(t.h[0],t.h[1],$()),n.flip=$()<.5?-1:1,n.y=_e.ground==="gorge"?0:Ui(n.x,e)-.08*n.h,n.ph=$()*6,_e.ground==="springs"&&n.y<.02&&n.k.h[1]>4&&ul(n,e-3)}var tn=[],mi=null,is=null,ll=[],ua=[],Ni=null,fa=[],cl=[],ln=null,da=[],Md=96,vh=.72;function cy(){_n.on=!1,_n.z=1e9,zt.slide=null,zt.leaps.length=0,da.forEach(n=>we.remove(n)),da=[],[...vr,...ha,...tn,...Oi.map(n=>n.mesh),...ua,...ll,...fa,...cl].forEach(n=>{we.remove(n),n.geometry&&n.geometry!==X.planeGeo&&n.geometry.dispose()}),Oi.forEach(n=>n.tex.dispose()),vr.length=ha.length=0,tn=[],Oi=[],xa=[],mi=is=Ni=null,ll=[],ua=[],fa=[],cl=[],ln&&(we.remove(ln),ln=null)}function bd(n,e){il=e,cy(),Yv=n,_e=oa[n]||oa.W1,rl=4242+n.charCodeAt(1)*31,we.background=new Q(_e.bg),we.fog.color.set(_e.fog),we.fog.near=_e.fogN,we.fog.far=_e.fogF,Wt.color.set(_e.sun),Wt.intensity=_e.sunI,xr.color.set(_e.hemi[0]),xr.groundColor.set(_e.hemi[1]),xr.intensity=_e.hemi[2],X.wallMat.color.set(_e.wall),gi.uniforms.uTint.value.set(..._e.tint),gi.uniforms.uRay.value=n==="W6"?.25:.45,X.sunDir=new C(_e.sunAz,_e.sunEl,-1).normalize(),X.lightDir=new C(-.85,Math.max(.3,_e.sunEl+.18),.18).normalize();let t=Jv(_e.sand),i=t.t;i.wrapS=i.wrapT=In,Rs&&(Rs.map&&Rs.map.dispose(),Rs.dispose()),Rs=new jr({map:i,vertexColors:!0}),t.col&&Rs.color.copy(t.col);for(let f=0;f<sy;f++){let d=ry();yh(d,20-f*ca),vr.push(d)}let s=f=>{let d=f&&on(f);return d?Ze(d):null},r=Math.atan2(X.sunDir.x,-X.sunDir.z),a=2.9;nl(s(_e.sky)||Ze(ay()),560,r-.47*a,r+.53*a,-36,560*a/2,1,{plain:!0,order:-20});let o=s(_e.far);o&&nl(o,470,-1.9,1.9,_e.ground==="gorge"?-40:-24,150,2,{haze:.42,bottom:.45,tint:16769232,order:-19});let l=s(_e.dunes);l&&nl(l,380,-1.9,1.9,-22,95,3,{haze:.18,bottom:.3,order:-18});let h=_e.ground==="gorge"?null:s(_e.mid);if(h){let f=_e.midArc||[-1.9,1.9];nl(h,300,f[0],f[1],_e.ground==="gorge"?-44:_e.ground==="canyon"?-6:-12,60,_e.midArc?1:2,{haze:.28,bottom:.32,order:-17})}let c=new Gt(new Ft({map:X.glow,color:new Q(2.6,1.9,1.1).multiplyScalar(n==="W6"?.6:1),blending:Ht,depthWrite:!1,fog:!1,transparent:!0}));c.renderOrder=-15,we.add(c),tn.push(c),X.sunGlow=c;let u=on(_e.path);if(_e.ground!=="gorge"){let f;if(u)f=Ze(u);else{let M=nn(256,256),_=M.getContext("2d");_.fillStyle="#e9a85e",_.fillRect(0,0,256,256),_.fillStyle="rgba(140,80,30,.35)";for(let w=0;w<60;w++)_.beginPath(),_.ellipse(w%2?85:171,w*4.3,5,3,0,0,7),_.fill();f=Ze(M)}f.wrapT=In;let d=nn(256,4),g=d.getContext("2d"),v=g.createLinearGradient(0,0,256,0);v.addColorStop(0,"#000"),v.addColorStop(.08,"#fff"),v.addColorStop(.92,"#fff"),v.addColorStop(1,"#000"),g.fillStyle=v,g.fillRect(0,0,256,4);let p=Tn*2/.67,m=320;ln=new ue(new xt(p,m,1,320).rotateX(-Math.PI/2),new jr({map:f,alphaMap:Ze(d,!1),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,color:n==="W6"?14203064:16773344})),f.repeat.set(1,m/p),ln.receiveShadow=!0,ln.renderOrder=-1,ln.position.y=.01,ln.tileLen=p,we.add(ln)}Oi=oy(e);for(let f=0;f<80;f++){let d={};ul(d,12-f*3-$()*3),xa.push(d)}if(_e.bridge){mi=new Es(new Et(10.4,.16,vh*.86),X.woodMat,Md),mi.castShadow=mi.receiveShadow=!0,mi.frustumCulled=!1,we.add(mi),tn.push(mi),is=new Es(new Dn(.13,.16,1.7,7).translate(0,.6,0),X.darkWood,48),is.castShadow=!0,is.frustumCulled=!1,we.add(is),tn.push(is),[-1,1].forEach(d=>[1.15,.55].forEach(g=>{let v=new ue(new Dn(.045,.045,260,5).rotateX(Math.PI/2),X.rope);v.s=d,v.y0=g,we.add(v),ll.push(v)}));let f=new ue(new xt(90,600).rotateX(-Math.PI/2),X.waterMat.clone());f.material.color.set(8378111),f.material.opacity=1,f.position.y=-32.5,f.follow=1,we.add(f),ua.push(f);for(let d=0;d<14;d++){let g=new Gt(new Ft({map:X.mist,transparent:!0,depthWrite:!1,opacity:.55,fog:!1}));g.scale.set(30,12,1),g.ox=($()-.5)*22,g.oz=-$()*160,g.oy=-14-$()*16,we.add(g),cl.push(g)}fy()}if(_e.water&&[-1,1].forEach(f=>{if(_e.water==="pool"&&f>0)return;let d=new ue(new xt(40,400).rotateX(-Math.PI/2),X.waterMat);d.springs=_e.water==="springs",d.position.set(f*25.4,_e.water==="pool"?-.25:-.05,0),d.follow=1,d.receiveShadow=!0,we.add(d),ua.push(d)}),_e.lanterns){Ni=new Es(new Dn(.045,.06,2,6).translate(0,1,0),X.woodMat,24),Ni.castShadow=!0,Ni.frustumCulled=!1,we.add(Ni),tn.push(Ni);for(let f=0;f<24;f++){let d=new Gt(new Ft({map:X.glow,color:new Q(2.4,1.5,.6),blending:Ht,depthWrite:!1,transparent:!0,fog:!1}));d.scale.set(2.2,2.2,1),we.add(d),fa.push(d);let g=new ue(new Et(.22,.3,.22),new dt({color:new Q(2.2,1.5,.7)}));d.box=g,we.add(g),tn.push(g)}}}var aa=240;function Ed(n,e,t){let i=n>0?1.7:.4,s=o=>Math.sin(t*6.2832*o/aa+i*o),r=Math.floor((e+37)/5.6),a=(e+37)/5.6-r;return 15.2+1.3*s(3)+.7*s(7)+.35*s(17)+r*.9+Fe(.8,.95,a)*1.1+.25*a+.35*Math.sin(t*.9+r*2.1)*(1-a)+.12*Math.sin(t*3.1+e*1.7)}var fd=[[.78,.36,.22],[.94,.62,.4],[.68,.3,.2],[.97,.74,.52],[.82,.42,.26],[.9,.55,.34],[.64,.28,.2],[.95,.68,.46]];function hy(n){let i=[],s=[],r=[],a=[];for(let l=0;l<=120;l++){let h=-l*aa/120;for(let c=0;c<=54;c++){let u=-37+c*.9074074074074074,f=Math.floor((u+37)/5.6),d=(u+37)/5.6-f,g=Ed(n,u,h);c===54&&(g+=20),i.push(n*g,u,h),r.push(h/9,u/9);let v=fd[f%fd.length],p=d>.84,m=p&&Math.sin(h*.21+f*1.7)>.35,M=.92+.08*Math.sin(h*2.3+u*5.1);m?s.push(.62*M,.74*M,.4*M):s.push(v[0]*M*(p?1.06:1),v[1]*M*(p?1.06:1),v[2]*M*(p?.9:1))}}for(let l=0;l<120;l++)for(let h=0;h<54;h++){let c=l*55+h,u=c+1,f=c+54+1,d=f+1;a.push(c,u,f,u,d,f)}let o=new Dt;return o.setAttribute("position",new it(i,3)),o.setAttribute("color",new it(s,3)),o.setAttribute("uv",new it(r,2)),o.setIndex(a),o.computeVertexNormals(),o}function uy(n,e,t){let i=[],s=[],r=[];for(let l=0;l<=30;l++){let h=11-l*1.4666666666666666;if([-1,1].forEach(c=>{let u=e+c*t/2;i.push(n*(Ed(n,h,u)-.45),h,u),s.push((c+1)/2,h/14)}),l<30){let c=l*2;r.push(c,c+2,c+1,c+1,c+2,c+3)}}let o=new Dt;return o.setAttribute("position",new it(i,3)),o.setAttribute("uv",new it(s,2)),o.setIndex(r),o}function fy(){[-1,1].forEach(n=>{let e=hy(n),t=(n>0?[-55,-170]:[-110,-215]).map(i=>uy(n,i,3.4+$()*2));for(let i=0;i<3;i++){let s=new ue(e,X.cliffMat);s.receiveShadow=!0,s.frustumCulled=!1,we.add(s),da.push(s),t.forEach((r,a)=>{let o=new ue(r,X.fallMat);o.renderOrder=1,s.add(o);let l=n>0?[-55,-170][a]:[-110,-215][a];[0,1].forEach(h=>{let c=new Gt(new Ft({map:X.mist,transparent:!0,depthWrite:!1,opacity:.8}));c.scale.set(10,6,1),c.position.set(n*14.5,-31+h*3,l+(h-.5)*2),s.add(c)})})}})}var dy=new Q(1314864),py=new Q(460824),WM=new Q,dd=0;function Sd(n,e,t,i){n<.001&&dd<.001||(dd=n,Wt.intensity=_e.sunI*(1-.9*n),xr.intensity=_e.hemi[2]*(1-.82*n),we.fog.color.set(_e.fog).lerp(dy,n),we.fog.far=ge(_e.fogF,70,n),we.fog.near=ge(_e.fogN,6,n),we.background.set(_e.bg).lerp(py,n),ha.forEach(s=>{s.material.uniforms?(s.material.uniforms.tint.value.setScalar(1-.85*n),s.material.uniforms.haze.value.copy(we.fog.color)):s.material.color.setScalar(1-.8*n)}),X.sunGlow&&(X.sunGlow.material.opacity=1-n),fa.forEach(s=>{s.material.opacity=1-.85*n}),al.intensity=14*n,al.position.set(e+.4,t+2.2,i-.8),gi.uniforms.uNight.value=n*.92)}var my=0;function wd(n,e){Jt.scale.set(1,1,1);let t=0;if(vr.forEach(s=>{if(!t&&s.z0-ca>n+25){let r=Math.min(...vr.map(a=>a.z0));yh(s,r-ca),t=1}}),my=t,xa.forEach(s=>{s.z>n+14&&ul(s,n-200-$()*30)}),ln){ln.position.z=Math.floor(n/ln.tileLen)*ln.tileLen-120;let s=!!(zt.slide||zt.leaps.length);if(s||ln.bent){let r=ln.geometry.attributes.position,a=ln.position.z;for(let o=0;o<r.count;o++)r.setY(o,s?gy(r.getZ(o)+a):0);r.needsUpdate=!0,ln.bent=s}}if(da.length){let s=Math.ceil((n+40)/aa)*aa;da.forEach((r,a)=>{r.position.z=s-a%3*aa})}X.fallTex.offset.y=e*1.6;let i=zt.leaps.some(s=>s.back>n-260&&s.edge<n+40);if(ua.forEach(s=>{s.follow&&(s.position.z=n-100),s.springs&&(s.visible=!i)}),X.ripple.offset.set(e*.02,-e*.05),mi){let s=Math.floor(n/vh)+14;for(let a=0;a<Md;a++){let o=(s-a)*vh,l=pd(o);Jt.position.set(Math.sin(o*3.1)*l*.08,sl(o,e)-.08-l,o),Jt.rotation.set(l*.05*Math.sin(o*1.7),0,Math.sin(o*.7)*.012+Math.sin(e*1.3+o*.05)*.015+l*.04*Math.sin(o*2.3)),Jt.scale.set(1,1,1),Jt.updateMatrix(),mi.setMatrixAt(a,Jt.matrix)}mi.instanceMatrix.needsUpdate=!0;let r=Math.floor(n/6)+2;for(let a=0;a<24;a++){let o=(r-a)*6;[-1,1].forEach((l,h)=>{let c=pd(o);Jt.position.set(l*5.1,sl(o,e)-c,o),Jt.rotation.set(0,0,l*c*.03),Jt.updateMatrix(),is.setMatrixAt(a*2+h,Jt.matrix)})}is.instanceMatrix.needsUpdate=!0,ll.forEach(a=>a.position.set(a.s*5.1,sl(n,e)+a.y0,Math.min(n+30,_n.z)-130)),cl.forEach(a=>{a.position.set(a.ox+Math.sin(e*.1+a.oz)*4,a.oy,n+((a.oz-n*.02)%160+160)%160-150)})}if(Ni){let s=Math.floor(n/11)+1;for(let r=0;r<12;r++){let a=(s-r)*11-3;[-1,1].forEach((o,l)=>{let h=o*4.9;Jt.position.set(h,Ui(h,a),a),Jt.rotation.set(0,0,0),Jt.updateMatrix(),Ni.setMatrixAt(r*2+l,Jt.matrix);let c=fa[r*2+l];c.position.set(h,Ui(h,a)+1.9,a);let u=1.3+.15*Math.sin(e*7+r*3+l);c.scale.set(u,u,1),c.box.position.copy(c.position)})}Ni.instanceMatrix.needsUpdate=!0}}var _n={on:!1,z:1e9},pd=n=>n>_n.z?Math.pow((n-_n.z)*1.3,1.6):0;function sl(n,e){return _e.bridge?Math.sin(e*1.6+n*.09)*.07:0}function Xe(n,e,t){if(_e.bridge)return sl(e,t);let i=_r(e);return i&&Math.abs(n)<4.3&&e>i.front&&e<i.edge?-9.6+cn(e):(Math.abs(n)<4.3?0:Math.max(0,vd(n,e)))+cn(e)}function gy(n){let e=_r(n);return(e&&n>e.back-.2?-40:0)+cn(n)}function _a(n,e){vr.forEach(t=>{t.z0>=e-2&&t.z0-ca<=n+2&&yh(t,t.z0)}),xa.forEach(t=>{t.k&&t.z<=n+4&&t.z>=e-4&&ul(t,t.z)})}function Td(n){let e=ut.position.x,t=ut.position.z;Oi.forEach(s=>{s.n=0}),xa.forEach(s=>{let r=s.k;if(!r||r.n>=90)return;let a=Math.atan2(e-s.x,t-s.z);Jt.position.set(s.x,s.y,s.z),Jt.rotation.set(0,a,r.sway?Math.sin(n*1.1+s.ph)*.025:0),Jt.scale.set(s.h*r.aspect*s.flip,s.h,1),Jt.updateMatrix(),r.mesh.setMatrixAt(r.n++,Jt.matrix)}),Oi.forEach(s=>{s.mesh.count=s.n,s.mesh.instanceMatrix.needsUpdate=!0});let i=cn(ut.position.z-260);if(ha.forEach(s=>{s.position.set(ut.position.x*.97,i,ut.position.z)}),X.sunGlow){let s=ut.position.clone().addScaledVector(X.sunDir,520);X.sunGlow.position.copy(s),X.sunGlow.scale.set(150,150,1)}}function Mh(){tn=tn.filter(n=>n.camp?(we.remove(n),n.geometry&&n.geometry!==X.planeGeo&&n.geometry.dispose(),!1):!0)}function va(n,e,t,i){let s=tn.length;xy(n,e,t,i);for(let r=s;r<tn.length;r++)tn[r].camp=1}function xy(n,e,t,i){let s=(o,l,h,c,u,f)=>{let d=Ts(o,l);if(!d)return;let g=rs(Ze(d),u,d.width/d.height,{color:_e.prop});g.position.set(h,Ui(h,c)-.1,c),f&&(g.scale.x*=-1),g.camp=1,tn.push(g)};if(t){let o=e.props.oasis;if(s(o[2].pic,o[2].box,-3.2,n-17,2.6),t.forEach(l=>{let h=e.props[l.set][l.i];s(h.pic,h.box,l.x,n+l.dz,l.h,l.flip)}),i){let l=e.props[i.set][i.i];s(l.pic,l.box,i.x,n+i.dz,i.h,i.flip);let h=tn[tn.length-1];h&&h.camp&&(h.material.transparent=!0,h.material.opacity=.45,h.material.color=new Q(1.6,1.3,.8),h.castShadow=!1);let c=new Gt(new Ft({map:X.glow,color:new Q(2,1.4,.5),blending:Ht,depthWrite:!1,transparent:!0,fog:!1}));c.position.set(i.x,Xe(i.x,n+i.dz,0)+.3,n+i.dz),c.scale.set(2.6,1.2,1),we.add(c),tn.push(c)}for(let l=0;l<8;l++){let h=n+10-l*4;[-4.6,4.6].forEach(c=>{let u=new Gt(new Ft({map:X.glow,color:new Q(2.2,1.5,.7),blending:Ht,depthWrite:!1,transparent:!0,fog:!1}));u.position.set(c,Xe(c,h,0)+1.6,h),u.scale.set(2,2,1),we.add(u),tn.push(u)})}return}let r=e.props.oasis;s(r[2].pic,r[2].box,-7.5,n-6,3.4),s(r[2].pic,r[2].box,8,n-9,3,1),s(r[2].pic,r[2].box,-11,n-16,3.2,1),s(r[0].pic,r[0].box,-5.6,n-2,7.5),s(r[0].pic,r[0].box,6,n-4,7,1),s(r[1].pic,r[1].box,-9,n-11,4.2);let a=e.props.camp;s(a[3].pic,a[3].box,-3.6,n-8,1.4),s(a[0].pic,a[0].box,4.2,n-7,1.8),s(a[1].pic,a[1].box,3.8,n-10,1);for(let o=0;o<8;o++){let l=n+10-o*4;[-4.6,4.6].forEach(h=>{let c=new Gt(new Ft({map:X.glow,color:new Q(2.2,1.5,.7),blending:Ht,depthWrite:!1,transparent:!0,fog:!1}));c.position.set(h,Xe(h,l,0)+1.6,l),c.scale.set(2,2,1),we.add(c),tn.push(c)})}}function Ad(){return ut.position.clone().addScaledVector(X.sunDir,520).project(ut)}function fl(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new Dt,h=0;for(let c=0;c<n.length;++c){let u=n[c],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,d,c),h+=d}}if(t){let c=0,u=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+c);c+=n[f].attributes.position.count}l.setIndex(u)}for(let c in r){let u=Rd(r[c]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,u)}for(let c in a){let u=a[c][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let f=0;f<u;++f){let d=[];for(let v=0;v<a[c].length;++v)d.push(a[c][v][f]);let g=Rd(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(g)}}return l}function Rd(n){let e,t,i,s=-1,r=0;for(let h=0;h<n.length;++h){let c=n[h];if(c.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(e===void 0&&(e=c.array.constructor),e!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=c.itemSize),t!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=c.normalized),i!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=c.gpuType),s!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.array.length}let a=new e(r),o=0;for(let h=0;h<n.length;++h)a.set(n[h].array,o),o+=n[h].array.length;let l=new qt(a,t,i);return s!==void 0&&(l.gpuType=s),l}var K={ctx:null,master:null,fx:null,music:null,muted:!1,on:!1,timer:null,step:0,next:0,wid:"W1",calm:!1,gold:!1,BUF:{},init(){if(!this.ctx)try{let n=window.AudioContext||window.webkitAudioContext;this.ctx=new n,this.master=this.ctx.createGain(),this.master.connect(this.ctx.destination),this.music=this.ctx.createGain(),this.music.gain.value=.055,this.music.connect(this.master),this.fx=this.ctx.createGain(),this.fx.gain.value=.55,this.fx.connect(this.master),this.mute(this.muted)}catch{this.ctx=null}},resume(){try{this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume()}catch{}},mute(n){this.muted=n,this.master&&(this.master.gain.value=n?0:1)},tone(n,e,t,i,s,r){if(!this.ctx)return;let a=this.ctx,o=a.currentTime+(e||0),l=a.createOscillator(),h=a.createGain();l.type=s||"sine",l.frequency.setValueAtTime(n,o),h.gain.setValueAtTime(0,o),h.gain.linearRampToValueAtTime(i,o+.012),h.gain.exponentialRampToValueAtTime(5e-4,o+t),l.connect(h),h.connect(r||this.fx),l.start(o),l.stop(o+t+.05)},nz(n){let e=this.ctx;this.nb=this.nb||{};let t=Math.round(n*10);if(this.nb[t])return this.nb[t];let i=Math.max(1,Math.floor(e.sampleRate*n)),s=e.createBuffer(1,i,e.sampleRate),r=s.getChannelData(0);for(let a=0;a<i;a++)r[a]=Math.random()*2-1;return this.nb[t]=s},noise(n,e,t,i,s,r,a){if(!this.ctx)return;let o=this.ctx,l=o.currentTime+(r||0),h=o.createBufferSource(),c=o.createBiquadFilter(),u=o.createGain();h.buffer=this.nz(n),c.type=e,c.frequency.setValueAtTime(t,l),c.frequency.exponentialRampToValueAtTime(i,l+n),u.gain.setValueAtTime(1e-4,l),u.gain.exponentialRampToValueAtTime(s,l+Math.min(.04,n*.2)),u.gain.exponentialRampToValueAtTime(5e-4,l+n),h.connect(c),c.connect(u),u.connect(a||this.fx),h.start(l),h.stop(l+n+.05)},hit(n){let e=Math.pow(2,Math.min(n||0,8)/24);this.tone(110,0,.18,.22),[880,1320,1760,2637].forEach((t,i)=>this.tone(t*e,i*.05,.35+i*.08,.18-i*.035)),this.noise(.5,"highpass",6e3,9e3,.05,.04)},chime(){this.tone(880,0,.25,.2),this.tone(1320,.07,.35,.16),this.tone(1760,.14,.4,.1)},orb(n){let e=880*Math.pow(2,Math.min(n,9)*2/12);this.tone(e,0,.12,.08),this.tone(e*1.5,.04,.16,.05)},footstep(n){this.noise(.06,"bandpass",900+n%2*260,480,.045)},plank(n){this.tone(160+n%2*25,0,.08,.06,"triangle"),this.noise(.05,"bandpass",700,400,.04)},hoof(n){this.tone(95+n%2*15,0,.09,.12),this.noise(.05,"bandpass",1600,900,.04)},whoosh(){this.noise(.2,"bandpass",1800,700,.1)},jump(){this.tone(392,0,.16,.09,"triangle"),this.tone(587,.05,.16,.06,"triangle")},land(){this.noise(.12,"lowpass",900,200,.12)},creak(){if(!this.ctx)return;let n=this.ctx,e=n.currentTime,t=n.createOscillator(),i=n.createBiquadFilter(),s=n.createGain();t.type="sawtooth",t.frequency.setValueAtTime(140,e),t.frequency.linearRampToValueAtTime(260,e+.25),t.frequency.linearRampToValueAtTime(190,e+.5),i.type="bandpass",i.frequency.value=900,i.Q.value=6,s.gain.setValueAtTime(0,e),s.gain.linearRampToValueAtTime(.05,e+.05),s.gain.exponentialRampToValueAtTime(5e-4,e+.55),t.connect(i),i.connect(s),s.connect(this.fx),t.start(e),t.stop(e+.6)},thud(){if(this.noise(.35,"lowpass",500,120,.4),!this.ctx)return;let n=this.ctx,e=n.currentTime,t=n.createOscillator(),i=n.createGain();t.frequency.setValueAtTime(120,e),t.frequency.exponentialRampToValueAtTime(40,e+.3),i.gain.setValueAtTime(.4,e),i.gain.exponentialRampToValueAtTime(.001,e+.35),t.connect(i),i.connect(this.fx),t.start(e),t.stop(e+.4)},sand(){this.noise(.7,"bandpass",2400,500,.12)},slam(){this.noise(.2,"lowpass",700,150,.3),this.tone(80,0,.2,.2)},rumble(){this.noise(1.1,"lowpass",300,80,.25)},chest(){this.creak(),[1047,1568,2093].forEach((n,e)=>this.tone(n,.25+e*.07,.4,.11))},fanfare(){[0,4,7,12,7,12,16,19].forEach((n,e)=>this.tone(392*Math.pow(2,n/12),e*.11,.7,.12,"triangle"))},goldRush(){[523,659,784,1047,1319].forEach((n,e)=>this.tone(n,e*.08,.4,.12,"triangle")),this.noise(1.2,"highpass",4e3,12e3,.05,.1),this.tone(65,0,.6,.22)},click(){this.tone(1200,0,.04,.05,"triangle")},wind(n){if(!this.ctx)return;let e=this.ctx;if(!this.wn){let i=e.createBufferSource(),s=e.createBiquadFilter(),r=e.createGain();i.buffer=this.nz(2),i.loop=!0,s.type="bandpass",s.frequency.value=500,s.Q.value=.7,r.gain.value=0,i.connect(s),s.connect(r),r.connect(this.fx),i.start(),this.wn={f:s,g:r}}let t=e.currentTime;this.wn.g.gain.setTargetAtTime(.01+.14*n*n,t,.3),this.wn.f.frequency.setTargetAtTime(380+900*n+120*Math.sin(t*.7),t,.3)},windOff(){this.wn&&this.ctx&&this.wn.g.gain.setTargetAtTime(0,this.ctx.currentTime,.2)},LOOPS:{rumble:["lowpass",150,1.2],hiss:["bandpass",2800,.7],roar:["bandpass",650,.45]},loop(n,e){if(!this.ctx&&(!e||(this.init(),!this.ctx)))return;let t=this.ctx;this.lp=this.lp||{};let i=this.lp[n];if(!i){if(!e)return;let s=t.createBufferSource(),r=t.createBiquadFilter(),a=t.createGain(),o=this.LOOPS[n];s.buffer=this.nz(2),s.loop=!0,r.type=o[0],r.frequency.value=o[1],r.Q.value=o[2],a.gain.value=0,s.connect(r),r.connect(a),a.connect(this.fx),s.start(),i=this.lp[n]={g:a}}i.g.gain.setTargetAtTime(e||0,t.currentTime,.25)},loopsOff(){Object.keys(this.lp||{}).forEach(n=>this.loop(n,0))},crash(){this.noise(1.6,"lowpass",900,60,.6),this.tone(55,0,.9,.4),this.tone(38,.05,1.2,.35),this.noise(.5,"bandpass",2200,600,.2,.08)},splash(){this.noise(.6,"highpass",1800,5e3,.3),this.noise(.9,"bandpass",900,300,.2,.05),[0,1,2,3].forEach(n=>this.tone(500+n*170+Math.random()*80,.15+n*.07,.12,.05,"sine"))},leap(){this.noise(.5,"bandpass",600,2400,.12),this.tone(330,0,.3,.07,"triangle"),this.tone(494,.08,.4,.06,"triangle")},blaze(){this.noise(.9,"highpass",3e3,9e3,.08),[523,784,1047,1568,2093].forEach((n,e)=>this.tone(n,e*.05,.6,.1)),this.tone(98,0,.6,.2)},gateOpen(){if(!this.ctx)return;let n=this.ctx,e=n.currentTime,t=n.createOscillator(),i=n.createBiquadFilter(),s=n.createGain();t.type="sawtooth",t.frequency.setValueAtTime(60,e),t.frequency.linearRampToValueAtTime(95,e+.9),t.frequency.linearRampToValueAtTime(70,e+1.4),i.type="bandpass",i.frequency.value=420,i.Q.value=5,s.gain.setValueAtTime(0,e),s.gain.linearRampToValueAtTime(.09,e+.2),s.gain.exponentialRampToValueAtTime(5e-4,e+1.5),t.connect(i),i.connect(s),s.connect(this.fx),t.start(e),t.stop(e+1.6),this.tone(49,0,1.4,.3),this.noise(1.4,"lowpass",400,80,.2),this.goldRush()},cheer(){for(let n=0;n<14;n++)this.noise(.04,"bandpass",1500+Math.random()*900,1200,.1,n*.09+Math.random()*.04);[0,.3].forEach(n=>{[392,494,587].forEach((e,t)=>{if(!this.ctx)return;let i=this.ctx,s=i.currentTime+n+t*.02,r=i.createOscillator(),a=i.createGain();r.type="triangle",r.frequency.setValueAtTime(e,s),r.frequency.linearRampToValueAtTime(e*1.5,s+.35),a.gain.setValueAtTime(0,s),a.gain.linearRampToValueAtTime(.035,s+.05),a.gain.exponentialRampToValueAtTime(5e-4,s+.5),r.connect(a),a.connect(this.fx),r.start(s),r.stop(s+.55)})})},fill(n){for(let e=0;e<9;e++)this.tone(260+n*60+e*45+Math.random()*30,e*.09,.08,.05,"sine");this.noise(.9,"bandpass",900,1400,.06)},lantern(){[784,988,1175,1568].forEach((n,e)=>this.tone(n,e*.09,.8,.1)),this.noise(.8,"highpass",5e3,1e4,.04,.1)},cricket(){for(let n=0;n<3;n++)this.tone(4200+Math.random()*300,n*.06,.04,.012,"sine")},clip(n){let e=this.BUF[n];if(!e||!this.ctx||this.muted)return!1;try{let t=this.ctx.createBufferSource();return t.buffer=e,t.connect(this.master),t.start(),!0}catch{return!1}},decode(n,e){if(this.init(),!!this.ctx)try{let t=this.ctx.decodeAudioData(e,i=>{this.BUF[n]=i,this.on&&!this.recSrc&&n===this.REC[this.calm?"calm":this.wid]&&this.recStart(this.calm?"calm":this.wid)&&this.timer&&(clearInterval(this.timer),this.timer=null)},()=>{});t&&t.catch&&t.catch(()=>{})}catch{}},TUNES:{W1:{base:130.8,beat:.42,sc:[0,2,4,7,9,12,9,7],ch:[0,0,5,7]},W2:{base:146.8,beat:.38,sc:[0,3,5,7,10,12,10,7],ch:[0,0,5,3]},W3:{base:123.5,beat:.4,sc:[0,2,5,7,9,12,9,5],ch:[0,5,7,5]},W4:{base:138.6,beat:.4,sc:[0,2,3,7,8,12,8,7],ch:[0,0,8,7]},W5:{base:155.6,beat:.44,sc:[0,2,4,7,11,12,11,7],ch:[0,5,0,7]},W6:{base:116.5,beat:.48,sc:[0,2,4,7,9,12,14,12],ch:[0,9,5,7]}},REC:{W1:"game-music-city",W2:"mus-rock-board",W3:"game-music-play",W4:"mus-gameshow-board",W5:"game-music-city",W6:"game-music-kingdom",boss:"game-music-boss",calm:"game-music-kingdom"},SFX:["sfx-whoosh-2","sfx-thunk","game-jingle-start","game-jingle-chapter","game-sfx-sparkle"],want(){let n=this.SFX.slice();return Object.keys(this.REC).forEach(e=>{n.indexOf(this.REC[e])<0&&n.push(this.REC[e])}),n},sfx(n,e){let t=this.BUF[n];if(!t||!this.ctx||this.muted)return!1;try{let i=this.ctx.createBufferSource(),s=this.ctx.createGain();return s.gain.value=e||.6,i.buffer=t,i.connect(s),s.connect(this.fx),i.start(),!0}catch{return!1}},recStart(n){let e=this.REC[n],t=this.BUF[e];if(!t||!this.ctx)return!1;if(this.recName===e&&this.recSrc)return!0;this.recStop(.6);try{let i=this.ctx,s=i.createBufferSource(),r=i.createGain();return s.buffer=t,s.loop=!0,r.gain.setValueAtTime(1e-4,i.currentTime),r.gain.exponentialRampToValueAtTime(n==="calm"?.22:.3,i.currentTime+1.2),s.connect(r),r.connect(this.master),s.start(),this.recSrc=s,this.recG=r,this.recName=e,!0}catch{return!1}},recStop(n){let e=this.recSrc,t=this.recG;if(this.recSrc=null,this.recName=null,!e||!this.ctx)return;let i=this.ctx.currentTime,s=n||.4;try{t.gain.cancelScheduledValues(i),t.gain.setValueAtTime(t.gain.value,i),t.gain.linearRampToValueAtTime(0,i+s),e.stop(i+s+.05)}catch{}},boss(n){this.on&&this.recStart(n?"boss":this.calm?"calm":this.wid)&&this.timer&&(clearInterval(this.timer),this.timer=null)},play(n,e){this.init(),this.wid=n||"W1",this.calm=!!e,!(!this.ctx||this.on)&&(this.on=!0,!this.recStart(e?"calm":this.wid)&&(this.step=0,this.next=this.ctx.currentTime+.1,this.timer=setInterval(()=>this.sched(),120)))},stop(){this.on=!1,this.recStop(.8),this.timer&&(clearInterval(this.timer),this.timer=null)},sched(){let n=this.ctx;if(!n)return;let e=this.TUNES[this.wid]||this.TUNES.W1,t=this.calm,i=this.gold,s=(t?.62:e.beat)*(i?.86:1),r=i?2:0,a=this.music;for(;this.next<n.currentTime+.3;){let o=this.step%32,l=e.ch[Math.floor(o/8)%4]+r,h=this.next-n.currentTime,c=Math.pow(2,l/12);o%8===0&&[0,4,7].forEach(u=>this.tone(e.base*Math.pow(2,(l+u)/12),h,s*7.5,.15,"sine",a)),!t&&o%2===0&&this.tone(e.base/2*c*(o%4===2?1.5:1),h,s*1.6,.24,"triangle",a),!t&&o%4===0&&this.tone(70,h,.16,.45,"sine",a),!t&&o%2===1&&this.noise(.05,"highpass",7e3,9e3,i?.15:.08,h,a),(!t||o%2===0)&&this.tone(e.base*2*Math.pow(2,(e.sc[(o*3+l)%e.sc.length]+l)/12),h,s*1.6,.2,"triangle",a),!t&&o%8===6&&this.tone(e.base*4*Math.pow(2,(e.sc[(o+2)%e.sc.length]+l)/12),h,s*2.2,.07,"sine",a),this.next+=s,this.step++}}};var Ie={objs:[],boulder:null,gap:0,fin:null,lamp:null,herd:[],hawk:null},An=n=>(we.add(n),Ie.objs.push(n),n),Ma=()=>X.rockM||(X.rockM=new _t({color:12089934,roughness:.95,flatShading:!0}));function yr(n,e,t=.22){let i=new ns(n,e),s=i.attributes.position;for(let r=0;r<s.count;r++){let a=s.getX(r),o=s.getY(r),l=s.getZ(r),h=1+t*(Math.sin(a*2.1+o*1.3)*Math.sin(l*1.7-a)+.4*Math.sin(o*4.1+l*3.3));s.setXYZ(r,a*h,o*h,l*h)}return i.computeVertexNormals(),i}function ya(n,e){let t=new Gt(new Ft({map:X.glow,color:n,blending:Ht,depthWrite:!1,transparent:!0,fog:!1}));return t.scale.set(e,e,1),t}function Eh(){Ie.objs.forEach(e=>{we.remove(e),e.traverse(t=>{t.geometry&&t.geometry!==X.planeGeo&&t.geometry.dispose()})}),Ie.objs=[],Ie.boulder=null,Ie.fin=null,Ie.herd=[],Ie.hawk=null;let n=zt.slide||zt.leaps.length;if(zt.slide=null,zt.leaps.length=0,n&&_a(1e9,-1e9),Object.assign(y,{cut:null,look:0,nightWant:0,night:0,carry:null,fade:0,sliding:!1,fin:null,finPose:"",friendsClose:0,leapCam:0}),K.loop("rumble",0),K.loop("hiss",0),K.loop("roar",0),y.friends.forEach(e=>{e.m.visible=!0}),!Ie.lamp){Ie.lamp=new kt;let e=new ue(new Et(.18,.24,.18),new dt({color:new Q(2.4,1.6,.7)})),t=new ue(new Jr(.15,.12,6),X.darkWood);t.position.y=.18,Ie.lamp.add(e,t,ya(new Q(2.4,1.5,.6),1.6)),we.add(Ie.lamp)}Ie.lamp.visible=!1}function Pd(){let n=new ue(yr(2.3,3),new _t({color:12607550,roughness:.95,flatShading:!0}));n.castShadow=!0,An(n),Ie.boulder=n,Ie.gap=19,y.look=y.reduce?0:2.4,K.loop("rumble",.35),n.position.set(0,2.2+cn(x.z),x.z+Ie.gap)}function Ld(n){Ie.boulder&&n&&(Ie.gap=Math.min(21,Ie.gap+4.5),y.boost=Math.min(.5,y.boost+.07))}function Id(n){let e=x.z-36,t=-7.9,i=Xe(t,e,y.t),s=new kt;s.position.set(t,i,e),An(s);let r=new ue(new hr(2.6,20,0,Math.PI).scale(1,1.25,1).rotateY(Math.PI/2),new dt({color:1707014}));r.position.x=.15,s.add(r);for(let a=0;a<=8;a++){let o=a/8*Math.PI,l=new ue(yr(.75+$()*.3,1),Ma());l.position.set(.3,Math.sin(o)*3.3,Math.cos(o)*2.8),l.castShadow=!0,s.add(l)}y.cut={k:"cave",zc:e,ph:0,t:0,done:n}}function _y(n){let e=y.cut,t=Ie.boulder;if(e.ph===0){let i=Fe(e.zc+16,e.zc+2,x.z);x.x=ge(x.x,-6.6,i*(1-Math.exp(-n*6))),x.speed=ge(x.speed,12,1-Math.exp(-n*2)),x.z-=x.speed*n,x.z<=e.zc&&(x.z=e.zc,x.speed=0,e.ph=1,e.t=0,K.whoosh())}else if(e.ph===1)if(e.t+=n,t){if(t.position.z-=26*n,t.position.x=ge(t.position.x,0,n*3),t.rotation.x-=26*n/2.3,t.position.y=2.2+cn(t.position.z),Math.abs(t.position.z-x.z)<3&&Yn(.3),t.position.z<e.zc-16){let i=t.position.clone();t.visible=!1,Ie.boulder=null,Yn(.9),K.crash(),K.loop("rumble",0);for(let s=0;s<4;s++)sn(i.clone().add(new C(($()-.5)*3,-1,($()-.5)*3)),16,2.2,new Q(1,.7,.55));for(let s=0;s<10;s++){let r=new ue(yr(.4+$()*.6,0),Ma());r.position.set(i.x+($()-.5)*5,Xe(i.x,i.z,y.t)+.3,i.z+($()-.5)*4),r.castShadow=!0,An(r),r.position.x=Math.max(-7,Math.min(7,r.position.x)),Math.abs(r.position.x)<4.3&&(r.position.x=(r.position.x<0?-1:1)*(4.6+$()))}e.ph=2,e.t=0,e.done&&e.done()}}else e.ph=2,e.t=0;else e.ph===2&&(e.t+=n,e.t>.8&&(x.x=ge(x.x,Ut[x.lane],1-Math.exp(-n*5)),x.speed=ge(x.speed,y.base,1-Math.exp(-n*1.5)),x.z-=x.speed*n,Math.abs(x.x-Ut[x.lane])<.25&&(y.cut=null)));x.y=Xe(x.x,x.z,y.t),x.lean=0}function Dd(){zt.slide={zs:x.z-12,ze:x.z-612,k:.3},_a(x.z,x.z-420),y.boost=.25,y.sliding=!0,K.loop("hiss",.13)}function Ud(){zt.slide&&(zt.slide.ze=Math.min(zt.slide.zs-20,x.z-26),_a(x.z-10,x.z-420),y.boost=0,y.sliding=!1,K.loop("hiss",0))}var ba=()=>!!(y.sliding&&zt.slide&&x.z<zt.slide.zs&&x.z>zt.slide.ze);function Nd(n,e,t){let i=new ue(new Dn(.07,.09,4.4,6).translate(0,2.2,0),X.darkWood);i.position.x=-1,i.castShadow=!0,e.slot.add(i);let s=new ue(new Dn(.05,.05,2,5).rotateZ(Math.PI/2),X.darkWood);s.position.set(0,4.3,0),e.slot.add(s);let r=Ze(pl(t,!1,!1)),a=new _t({map:r,roughness:.8,side:Rt,transparent:!0,alphaTest:.3}),o=new ue(new xt(1.75,2.62).translate(0,-1.31,0),a);o.position.set(0,4.25,.05),o.castShadow=!0,e.slot.add(o),e.door=o,e.faceMat=a,e.disp.push(r,o.geometry,i.geometry,s.geometry)}function Od(n){[-1.5,-.5,.5,1.5].forEach(e=>{let t=new ue(yr(1,1,.3),Ma());t.scale.set(.55,.95,8),t.position.set(e*Tn,.1,-7.5),t.castShadow=!0,n.grp.add(t),n.disp.push(t.geometry)})}var Cd=18;function Fd(n,e,t,i){let s=new ue(new Et(2.4,11,4.6),X.wallMat);s.position.set(0,-5.5,-1.55),s.castShadow=s.receiveShadow=!0,e.slot.add(s),[-1,1].forEach(l=>{let h=new ue(new Dn(.09,.11,4.9,6).translate(0,2.45,0),X.darkWood);h.position.set(l*1.05,0,-2.8),h.castShadow=!0,e.slot.add(h),e.disp.push(h.geometry)});let r=Ze(pl(t,!1,!1)),a=new _t({map:r,roughness:.8,transparent:!0,alphaTest:.3}),o=new ue(new xt(1.95,2.92),a);o.position.set(0,3.45,-2.75),o.castShadow=!0,e.slot.add(o),e.door=o,e.faceMat=a,e.disp.push(r,o.geometry,s.geometry)}function zd(n){let e={edge:n.z+lt/2+Cd,front:n.z+lt/2,back:n.z-3.85},t=cn(n.z),i=n.grp;zt.leaps.push(e),n.leap=e,_a(e.edge+6,e.back-6);let s=new ue(new xt(22,Cd+9).rotateX(-Math.PI/2),X.waterMat);s.position.set(0,-8.3,(e.edge+e.back)/2-n.z),i.add(s);let r=new ue(new Et(9,10.5,1.2),X.wallMat);r.position.set(0,-5.05,e.edge-n.z-.6),r.receiveShadow=!0,i.add(r);let a=n.z%2<1?-1:1,o=new ue(new xt(6,19).rotateY(-a*Math.PI/2),X.fallMat);o.position.set(a*9.3,1.2,(e.edge+e.front)/2-n.z),o.renderOrder=1,i.add(o);for(let l=0;l<3;l++){let h=new Gt(new Ft({map:X.mist,transparent:!0,depthWrite:!1,opacity:.85}));h.scale.set(9,5,1),h.position.set(a*(7.5-l),-7.4+l,o.position.z+(l-1)*2.5),i.add(h)}n.disp.push(s.geometry,r.geometry,o.geometry),i.position.y=t}var Bd=n=>-8.3+cn(n);function kd(){y.nightWant=1}function Hd(){y.nightWant=0}function Gd(n,e){let t=on(n);if(!t)return null;let i=Ze(t);i.repeat.set(1/6,1);let s=new ue(X.planeGeo,new dt({map:i,transparent:!0,alphaTest:.3,side:Rt,color:_e.prop||16777215}));return s.scale.set(e*(t.width/6)/t.height,e,1),An(s),s}function Vd(){let n=x.z-44,e=3,t=!1;for(let i=0;i<e;i++){let s=3-i*.25,r=Gd("dash-gazelle-run",s);if(!r)break;t=!0,Ie.herd.push({m:r,x:-21-i*2.6-$()*1.2,z:n-i*3+$(),f:$()*6,ph:$()*6.28,h:s})}return t}function Wd(n){let e=Gd("dash-hawk-fly",2.6);if(!e)return!1;let t=Ut[n];return Ie.hawk={m:e,x:t,t:0,f:0,sx:x.x*.4,trail:!1},e.position.set(x.x,x.y+6.5,x.z+5),K.whoosh&&K.whoosh(),!0}function Xd(){return{herd:Ie.herd.map(n=>[n.m.position.x,n.m.position.y,n.m.position.z,n.m.visible]),hawk:Ie.hawk&&Ie.hawk.m.position.toArray()}}function vy(n){Ie.herd=Ie.herd.filter(a=>{a.x+=n*9,a.f+=n*13;let o=Xe(0,a.z,0),l=Xe(a.x,a.z,0);return a.m.visible=l-o<4,a.m.position.set(a.x,l+a.h*.5+Math.abs(Math.sin(a.ph+a.x*.55))*.45,a.z),a.m.material.map.offset.x=Math.floor(a.f)%6/6,$()<n*6&&sn(new C(a.x-.4,l+.15,a.z),2,.9),Math.abs(a.x)<12&&$()<n*5&&K.hoof(Math.floor(a.f)),a.x>18?(a.m.visible=!1,!1):!0});let e=Ie.hawk;if(!e)return;e.t+=n,e.f+=n*10,e.m.material.map.offset.x=Math.floor(e.f)%6/6;let t=cn(x.z),i,s,r;if(e.t<1.6){let a=Fe(0,1.6,e.t);i=ge(e.sx,e.x,a),s=t+ge(6.5,3.4,a),r=x.z-ge(-5,13,a)}else if(e.t<4.2)i=e.x,s=t+3.2+Math.sin(e.t*3)*.25,r=x.z-13,e.trail||(e.trail=!0,Kd(e.x,x.z-26,6,2.6));else{let a=Fe(4.2,6,e.t);if(i=e.x,s=t+ge(3.2,14,a),r=x.z-ge(13,40,a),e.t>6){e.m.visible=!1,Ie.hawk=null;return}}e.m.position.set(i,s,r)}function qd(n){let e=Ie.boulder;if(e&&!(y.cut&&y.cut.k==="cave")&&(Ie.gap=Math.max(7,Ie.gap-n*(x.fall>0?2.6:.8)),e.position.set(ge(e.position.x,x.x*.5,n*2),2.2+cn(x.z+Ie.gap),x.z+Ie.gap),e.rotation.x-=Math.max(4,x.speed)*n/2.3,$()<n*9&&sn(new C(e.position.x+($()-.5)*3,e.position.y-1.9,e.position.z+1),2,1.6,new Q(1,.72,.55)),K.loop("rumble",.18+.35*Fe(20,7,Ie.gap)),Ie.gap<9.5&&$()<n*4&&Yn(.15)),y.look>0&&(y.look-=n),y.fade>0&&(y.fade=Math.max(0,y.fade-n*2.2)),ba()&&x.fall<=0&&!x.air&&$()<n*40&&sn(new C(x.x+($()-.5)*.5,x.y+.1,x.z+.4),1,.8),zt.leaps.length){let t=1e9;zt.leaps.forEach(i=>{t=Math.min(t,Math.abs(x.z-(i.edge+i.front)/2))}),K.loop("roar",.22*Fe(60,10,t))}y.night=ge(y.night||0,y.nightWant||0,1-Math.exp(-n*1.6)),Ie.fin&&Ey(n),(Ie.herd.length||Ie.hawk)&&vy(n)}function Yd(n){return y.cut&&y.cut.k==="cave"?(_y(n),!0):Ie.fin&&Ie.fin.ph!=="done"?(My(n),!0):!1}function Zd(){let n=y.carry==="lantern"||(y.night||0)>.05;if(Ie.lamp.visible=n&&!y.ride,n&&!Ie.lampPic){let e=zi(xi.lantern[0],xi.lantern[1],.42,16777215);e&&(Ie.lampPic=e,e.position.y=-.2,e.castShadow=!1,Ie.lamp.children.forEach(t=>{t.isMesh&&(t.visible=!1)}),Ie.lamp.add(e))}n&&Ie.lamp.position.set(x.x+.42,x.y+.95+Math.sin(y.t*9)*.03,x.z-.15)}function yy(n,e){let t=on("dash-great-gate-"+n),i=new kt;i.position.set(0,cn(e),e),An(i);let s={1:[894,516,259,436,.95],2:[870,394,324,582,1],3:[864,466,316,334,.55]}[n]||[894,516,259,436,.95],r=3.5,a=r*2048/s[2],o=a/2,l=a/2048,h=(v,p)=>{let m=s[2]/2,M=m*s[4];v.beginPath(),v.moveTo(s[0]-p,s[1]+s[3]+2),v.lineTo(s[0]-p,s[1]+M),v.ellipse(s[0]+m,s[1]+M,m+p,M+p,0,Math.PI,0),v.lineTo(s[0]+s[2]+p,s[1]+s[3]+2),v.closePath()},c=(s[1]+s[3])*l;if(t){let v=document.createElement("canvas");v.width=2048,v.height=1024;let p=v.getContext("2d");p.drawImage(t,0,0),p.globalCompositeOperation="destination-out",h(p,-2),p.fill();let m=Ze(v),M=new ue(new xt(a,o),new _t({map:m,transparent:!0,alphaTest:.4,roughness:.9}));M.position.set(0,o/2-(o-c),.4),M.castShadow=!0,i.add(M),[0,1].forEach(_=>{let w=document.createElement("canvas");w.width=Math.ceil(s[2]/2),w.height=s[3];let I=w.getContext("2d");I.save(),I.translate(-s[0]-_*s[2]/2,-s[1]),h(I,0),I.clip(),I.drawImage(t,0,0),I.restore();let P=Ze(w),L=r/2,F=s[3]*l,b=new ue(new xt(L,F).translate(_?-L/2:L/2,F/2,0),new _t({map:P,transparent:!0,alphaTest:.4,side:Rt,roughness:.8})),T=new kt;T.position.set(_?r/2:-r/2,0,.42),T.add(b),i.add(T),i["leaf"+_]=T})}else{let v=new ue(new Et(16,7,1.2),X.wallMat);v.position.y=3.5,i.add(v)}let u=_e.bridge?7:60,f=Math.min(o*.55,7);[-1,1].forEach(v=>{let p=a*.42,m=new ue(new Et(u-p,f,1.4),X.wallMat);m.position.set(v*(p+(u-p)/2),f/2-(_e.bridge?1:0),-.4),m.castShadow=!0,i.add(m)});let d=new ue(new xt(r+.4,s[3]*l+.5),new dt({color:new Q(2.2,1.7,1),fog:!1}));d.position.set(0,s[3]*l/2,-.6),i.add(d);let g=ya(new Q(2.2,1.6,.8),1);return g.position.set(0,2.5,-1.5),i.add(g),i.sunb=g,i}function $d(n,e,t){let i=x.z-44,s={kind:n,o:e,done:t,z:i,t:0,ph:"run",stopZ:i+6,parts:[]};if(Ie.fin=s,y.fin=s,x.lane=1,y.orbs.forEach(r=>{r.got=!0,r.s.visible=!1}),y.rocks.forEach(r=>{r.hit=!0,r.grp.visible=!1}),y.chests.forEach(r=>{r.done=!0,r.g.visible=!1}),n==="gate"){if(s.g=yy(e.great||1,i),s.stopZ=i+7.5,e.friend){let r=bh(e.friend,e.D);r&&(r.visible=!1,An(r),s.friend=r)}}else if(n==="lantern"){let r=ma(),a=r&&zi(r.pic,r.box,.95),o;a?(o=a,o.position.set(-2,Xe(-2,i,0)-.05,i),o.position.y+=.35):(o=new ue(yr(.85,2),Ma()),o.scale.set(1.2,.8,1),o.position.set(-2,Xe(-2,i,0)+.35,i)),o.castShadow=!0,An(o);let l=new kt,h=new ue(new Et(.34,.46,.34),new dt({color:new Q(2.6,1.7,.7)})),c=new ue(new Jr(.28,.22,6),X.goldMat);c.position.y=.34;let u=new ue(new Uo(.12,.025,6,12),X.goldMat);u.position.y=.5;let f=zi(xi.lantern[0],xi.lantern[1],.8,16777215);f?(f.position.y=-.3,l.add(f)):l.add(h,c,u),l.glow=ya(new Q(2.6,1.7,.6),3),l.add(l.glow),l.position.set(-2,o.position.y+.95,i),An(l),s.lan=l,s.stopZ=i+1.2}else if(n==="water"){let r=new ue(new hr(4.2,28).rotateX(-Math.PI/2),X.waterMat);r.position.set(-7.2,Xe(-7,i,0)+.08,i-1),An(r);let a=ma(),o=a&&zi(a.pic,a.box,2.6),l;o?(l=o,l.position.set(-9.2,Xe(-9,i,0)-.1,i-3.2)):(l=new ue(yr(1.6,2),Ma()),l.position.set(-9.2,Xe(-9,i,0)+1.2,i-3.2),l.scale.set(1,1.6,1)),l.castShadow=!0,An(l);let h=new ue(new xt(.9,2.6),X.fallMat);h.position.set(-8,Xe(-8,i,0)+1.4,i-2.4),h.rotation.y=.6,An(h);let c=[[0,0],[.32,0],[.48,.25],[.52,.6],[.4,.95],[.22,1.08],[.24,1.25],[.3,1.3]].map(d=>new ae(d[0],d[1])),u=new $r(c,16),f=new _t({color:14721136,roughness:.8,emissive:3807752,side:Rt});s.jars=[0,1,2].map(d=>{let g=zi(xi.jar[0],xi.jar[1],1.3,16777215)||new ue(u,f),v=-1.7-d*.95;g.position.set(v,Xe(v,i,0),i-.4-d*.5),g.castShadow=!0,An(g);let p=new ue(new hr(.2,14).rotateX(-Math.PI/2),new dt({color:new Q(.7,1.4,1.9)}));return p.add(ya(new Q(.4,.9,1.4),.9)),p.position.set(0,.1,0),p.visible=!1,g.add(p),{j:g,wv:p,lvl:0}}),s.spring=new C(-8,Xe(-8,i,0)+2.4,i-2.4),s.stopZ=i+1.4}else if(n==="camp"){va(i-6,e.D),y.friends.forEach(l=>{l.m.visible=!1});let r=[],a=ya(new Q(1.6,1.2,.7),9);a.position.set(0,Xe(0,i,0)+2,i-2.5),An(a);let o=on("dash-zeidy");if(o){let l=Ze(o);l.repeat.set(.25,1),l.offset.x=.75;let h=new ue(X.planeGeo,new dt({map:l,transparent:!0,alphaTest:.35,side:Rt}));h.scale.set(2.3,2.3,1),h.position.set(0,Xe(0,i-2,0)-.05,i-2),An(h),r.push({m:h,ph:0,h:2.3})}(e.crowd||[]).forEach((l,h)=>{let c=bh(l,e.D);if(!c)return;An(c);let u=(h%2?1:-1)*(1.7+Math.floor(h/2)*1.5);c.position.set(u,Xe(u,i-1.4,0),i-1.4-Math.floor(h/2)*.6),r.push({m:c,ph:h*1.3+.7,h:c.scale.y})}),s.crowd=r,s.stopZ=i+2.4}}function My(n){let e=Ie.fin;if(x.x=ge(x.x,0,1-Math.exp(-n*6)),x.lean=0,e.ph==="run"){let t=x.z-e.stopZ;x.speed=ge(x.speed,Math.max(2.5,Math.min(y.base,t*1.4)),1-Math.exp(-n*3)),x.z-=x.speed*n,x.dist+=x.speed*n,x.z<=e.stopZ&&(x.z=e.stopZ,x.speed=0,e.ph="act",e.t=0,by(e))}else x.speed=0;x.y=Xe(x.x,x.z,y.t)}function by(n){n.kind==="gate"&&(K.gateOpen(),y.gold=.6),n.kind==="camp"&&(K.cheer(),K.fanfare(),n.o.say("allHome")),n.kind==="lantern"&&K.chime()}function Ey(n){let e=Ie.fin;e.t+=n;let t=e.t;if(e.g&&e.g.sunb){let i=e.ph==="act"||e.ph==="done"?Fe(0,1.2,t):0;e.g.sunb.scale.setScalar(2+i*22),e.g.sunb.material.rotation+=n*.3}if(e.ph!=="run")if(e.kind==="gate"){let i=Fe(0,1.3,t)*1.9;if(e.g.leaf0&&(e.g.leaf0.rotation.y=-i,e.g.leaf1.rotation.y=i),t<1.4&&(Fi.position.set(0,Xe(0,e.z,0)+2.2,e.z+2),Fi.intensity=25*Fe(0,1,t)),e.friend){let s=e.friend,r=Fe(.9,2.5,t);s.visible=t>.8;let a=ge(e.z-.8,x.z-1.7,r),o=ge(0,1.25,r);s.position.set(o,Xe(o,a,y.t)+(r<1&&!y.reduce?Math.abs(Math.sin(t*11))*.25:0),a),t>2.6&&(s.position.y=Xe(o,a,y.t)+(y.reduce?0:Math.abs(Math.sin(t*7))*.18)),ga(s)}t>.9&&!e.said&&(e.said=1,e.o.say("gateOpen")),t>2.6&&!e.met&&(e.met=1,y.finPose="cheer",Bi(new C(x.x+.6,x.y+1.4,x.z-.8),1.5),K.cheer(),K.fanfare(),y.gold=.4,e.o.say("friend")),t>5.4&&e.ph==="act"&&(e.ph="done",y.finPose="",e.friend&&(e.friend.visible=!1),e.o.join(),y.friendsClose=1,dl(e))}else if(e.kind==="lantern"){let i=e.lan,s=Fe(.7,1.9,t);if(i.glow.scale.setScalar(3+Math.sin(t*8)*.3+Fe(0,.7,t)*2),t<1.95){let r=new C(-2,Xe(-2,e.z,0)+1.3,e.z),a=new C(x.x+.42,x.y+.95,x.z-.15);i.position.lerpVectors(r,a,s),i.position.y+=Math.sin(s*Math.PI)*1.4,s>0&&$()<n*30&&oi(X.spark,i.position,{add:1,life:.6,s0:.3,s1:.05,color:new Q(2.4,1.8,.9)})}else e.got||(e.got=1,i.visible=!1,y.carry="lantern",Bi(new C(x.x+.4,x.y+1.1,x.z-.2),1.3),K.lantern(),y.finPose="cheer",y.gold=.4,e.o.say("lanternGot"));t>4.4&&e.ph==="act"&&(e.ph="done",y.finPose="",dl(e))}else e.kind==="water"?(e.jars.forEach((i,s)=>{let r=.4+s*1.1;if(t>r&&t<r+.95){if($()<n*45){let a=i.j.position.clone().add(new C(0,1.3,0)),o=a.clone().sub(e.spring).multiplyScalar(1/.55);o.y+=.55*9/2,oi(X.glow,e.spring.clone().add(new C(0,0,($()-.5)*.2)),{add:1,life:.55,s0:.35,s1:.25,v:o,g:-9,color:new Q(.5,1,1.6),drag:1})}i.wv.visible=!0,i.lvl=Fe(r+.15,r+.95,t),i.wv.position.y=.2+i.lvl*1.05,i.wv.scale.setScalar(1+Math.sin(i.lvl*Math.PI)*1.3),i.snd||(i.snd=1,K.fill(s))}t>r+.95&&!i.full&&(i.full=1,Bi(i.j.position.clone().add(new C(0,1.4,0)),.6),K.chime())}),t>3.9&&!e.got&&(e.got=1,y.finPose="cheer",y.gold=.4,K.fanfare(),e.o.say("jarsFull")),t>6&&e.ph==="act"&&(e.ph="done",y.finPose="",dl(e))):e.kind==="camp"&&(e.crowd.forEach(i=>{i.m.position.y=Xe(i.m.position.x,i.m.position.z,y.t)+(y.reduce?0:Math.abs(Math.sin(t*6+i.ph))*.3),ga(i.m)}),!y.reduce&&$()<n*3&&Bi(new C(($()-.5)*6,x.y+2.5+$()*2,e.z-1-$()*3),.5),t>1.6&&!e.c2&&(e.c2=1,K.cheer()),t>5&&e.ph==="act"&&(e.ph="done",dl(e)))}function dl(n){let e=n.done;n.done=null,y.fin=null,n.kind!=="camp"&&(Ie.fin=null),e&&e()}function Jd(n,e,t){let i=Ie.fin;return!i||i.ph==="run"?!1:i.kind==="gate"&&i.t<2.4?(n.set(1.6,t+2.4,x.z+6.2),e.set(0,t+2.6,i.z),!0):i.kind==="camp"?(n.set(x.x+1.6,t+2.5,x.z+5.2),e.set(0,t+1.5,x.z-4),!0):i.kind==="gate"?(n.set(x.x+.7,t+1.9,x.z-7.2),e.set(x.x+.6,t+1.3,x.z-.8),!0):i.kind==="water"?(n.set(x.x+3,t+3.6,x.z-4.4),e.set(x.x-1.8,t+.7,x.z-.8),!0):(n.set(x.x+3.6,t+2.3,x.z-4.8),e.set(x.x-1.2,t+1.2,x.z-.4),!0)}var Rn=2.15,vn=3.2,li=4.7,lt=1.5,Th=1.75,jd="'MD3Heb','Frank Ruhl Libre','Noto Serif Hebrew',serif",Sy="'Andika','Trebuchet MS','Segoe UI',system-ui,Arial,sans-serif",x={x:0,z:0,y:0,vy:0,lane:1,speed:0,lean:0,fall:0,fallWall:null,knock:0,land:0,takeoff:0,air:!1,lock:-1,stumble:0,dist:0,step:0},y={on:!1,walls:[],orbs:[],rocks:[],chests:[],storm:0,gold:0,shake:0,swoop:0,slowT:0,timeScale:1,ride:!1,streak:0,base:13.5,boost:0,paused:!1,wait:!1,go:!1,focus:!1,reduce:!1,camp:null,ended:!1,endT:0,t:0,camRoll:0,dip:0,mode:"title",friends:[],hooks:{},dark:0,gustT:0},Cn={left:0,right:0,jump:0};function Jn(n){n<0?Cn.left=1:n>0?Cn.right=1:Cn.jump=1}var Pn=null,ml=null,Un=null,Zn=null,vi=null,Ue={};function Mr(n,e){let t=on(n);if(!t)return null;let i=Ze(t);return i.repeat.set(1/e,1),{t:i,n:e,fw:t.width/e,fh:t.height}}function gl(n,e){let t=e.sheets[n]||e.sheets.ari;Ue={run:Mr("dash-run-"+n,10),moves:Mr("dash-moves-"+n,6),ride:Mr("dash-ride-"+n,2),camel:Mr("dash-camel-run",6),runH:t.run,movesH:t.moves,rideH:(e.ride||{})[n],camelH:(e.ride||{}).camel},Pn||(Pn=rs(X.glow,1,1,{color:16777215,fog:!1}),Pn.material.alphaTest=.4,ml=new ue(new xt(1,1).rotateX(-Math.PI/2),new dt({map:X.blob,transparent:!0,depthWrite:!1,color:2757637,opacity:.8})),we.add(ml),Zn=rs(X.glow,1,1,{color:16774890}),vi=rs(X.glow,1,1,{color:16777215,fog:!1}),Zn.visible=vi.visible=!1),Ue.camel&&(Zn.material.map=Ue.camel.t,Zn.customDepthMaterial.map=Ue.camel.t,Zn.material.needsUpdate=Zn.customDepthMaterial.needsUpdate=!0),Ue.ride&&(vi.material.map=Ue.ride.t,vi.customDepthMaterial.map=Ue.ride.t,vi.material.needsUpdate=vi.customDepthMaterial.needsUpdate=!0),Pn.visible=!!Ue.run,Ue.run?Un&&(Un.visible=!1):(Un||(Un=wy()),Un.visible=!0)}function wy(){let n=new kt,e=new _t({color:15778970,roughness:.7}),t=new _t({color:16777215,roughness:.8}),i=new _t({color:2829114,roughness:.8}),s=new ue(new cr(.28,.5,4,8),t);s.position.y=1.05;let r=new ue(new Kr(.24,14,10),e);r.position.y=1.6;let a=new ue(new Kr(.17,12,6,0,Math.PI*2,0,1),i);a.position.y=1.7;let o=[-1,1].map(h=>{let c=new ue(new cr(.1,.55,3,6).translate(0,-.32,0),i);return c.position.set(h*.13,.75,0),n.add(c),c}),l=[-1,1].map(h=>{let c=new ue(new cr(.07,.45,3,6).translate(0,-.25,0),t);return c.position.set(h*.36,1.3,0),n.add(c),c});return n.add(s,r,a),n.traverse(h=>{h.isMesh&&(h.castShadow=!0)}),n.legs=o,n.arms=l,we.add(n),n}function wa(n){y.friends.forEach(e=>we.remove(e.m)),y.friends=[],n.forEach((e,t)=>{let i=Mr("dash-run-"+e,10);if(!i)return;let s=rs(i.t,1,1,{color:16777215});y.friends.push({id:e,m:s,s:i,side:t%2?1:-1,row:Math.floor(t/2),ph:.31*(t+1)})})}function bh(n,e){let t=Mr("dash-moves-"+n,6),i=e.sheets[n]&&e.sheets[n].moves;if(!t||!i)return null;t.t.offset.x=5/6;let s=Th*i[1]/i[2];return rs(t.t,s,i[0]/i[1],{color:16777215})}function Ty(n,e,t,i,s){let r=n.attributes.position,a=n.attributes.normal,o=n.attributes.uv;for(let l=0;l<r.count;l++){let h=r.getX(l)+e,c=r.getY(l)+t,u=r.getZ(l)+i,f=Math.abs(a.getX(l)),d=Math.abs(a.getY(l));o.setXY(l,(f>.5?u:h)/s,(d>.5?u:c)/s)}}function as(n,e,t,i,s,r,a){let o=new Et(e,t,i);Ty(o,s,r,a,4.2),o.translate(s,r,a),n.push(o)}function ep(n,e,t,i,s=110,r=120){let a=on("dash-plaques"),o=[[14,74,654,365],[696,75,657,362],[1380,76,654,361]][i];if(!a){let f=n.createLinearGradient(0,0,0,t);f.addColorStop(0,i===1?"#ffe08a":"#e8c79a"),f.addColorStop(1,i===1?"#d99a22":"#b98a58"),n.fillStyle=f,n.beginPath(),n.roundRect(6,6,e-12,t-12,40),n.fill(),n.lineWidth=10,n.strokeStyle=i===1?"#8a5a10":"#7a5230",n.stroke();return}let l=[o[0],o[0]+s,o[0]+o[2]-s,o[0]+o[2]],h=[o[1],o[1]+s,o[1]+o[3]-s,o[1]+o[3]],c=[0,r,e-r,e],u=[0,r,t-r,t];for(let f=0;f<3;f++)for(let d=0;d<3;d++)n.drawImage(a,l[f],h[d],l[f+1]-l[f],h[d+1]-h[d],c[f],u[d],c[f+1]-c[f],u[d+1]-u[d])}function br(n,e,t,i,s,r,a,o){if(n.textAlign="center",n.textBaseline="middle",a){n.direction="rtl";let c=r*.9;n.font=`700 ${c}px ${jd}`;let u=n.measureText(e).width;u>s&&(c*=s/u,n.font=`700 ${c}px ${jd}`),n.fillStyle="rgba(255,240,205,.9)",n.fillText(e,t+c*.02,i+c*.03+c*.05),n.fillStyle=o||"#3d2208",n.fillText(e,t,i+c*.05),n.direction="ltr";return}let l=Math.min(r*.62,150),h;for(;;){n.font=`900 ${l}px ${Sy}`,h=[];let c="";String(e).split(/\s+/).forEach(f=>{let d=c?c+" "+f:f;n.measureText(d).width>s&&c?(h.push(c),c=f):c=d}),c&&h.push(c);let u=Math.max(...h.map(f=>n.measureText(f).width));if(h.length*l*1.1<=r&&u<=s&&h.length<=3||l<18)break;l*=.9}h.forEach((c,u)=>{let f=i+(u-(h.length-1)/2)*l*1.1;n.fillStyle="rgba(255,245,210,.85)",n.fillText(c,t+3,f+4),n.fillStyle=o||"#3a1f06",n.fillText(c,t,f)})}function pl(n,e,t){let r=nn(384,576),a=r.getContext("2d");ep(a,384,576,e?1:t?2:0,110,96);let o=a.createRadialGradient(384/2,576*.48,20,384/2,576*.48,220);return o.addColorStop(0,"rgba(255,240,205,.5)"),o.addColorStop(1,"rgba(255,240,205,0)"),a.fillStyle=o,a.fillRect(0,0,384,576),n.he?br(a,n.he,384/2,576*.47,384*.76,576*.46,!0,e?"#5b2c00":"#3d2208"):n.icon?(a.textAlign="center",a.textBaseline="middle",a.font="150px 'Noto Color Emoji','Apple Color Emoji','Segoe UI Emoji',sans-serif",a.fillText(n.icon,384/2,576*.31),br(a,n.label||"",384/2,576*.66,384*.78,576*.36,!1,e?"#5b2c00":"#3a1f06")):br(a,n.label||"",384/2,576*.5,384*.76,576*.62,!1,e?"#5b2c00":"#3a1f06"),r}function Ah(n,e){let s=nn(1024,400),r=s.getContext("2d");return ep(r,1024,400,1,110,120),n.he?br(r,n.he,1024/2,400/2,1024*.8,400*.62,!0,"#3a1f06"):br(r,n.text||"",1024/2,400/2+4,1024*.82,400*.6,!1,"#3a1f06"),s}var Sa=null;function Ay(n){if(!Sa){let i=on("dash-door-rooms");Sa=i?Ze(i):!1}if(!Sa)return null;let e=Sa.clone();e.needsUpdate=!0;let t=(n?0:2)+($()<.5?1:0);return e.repeat.set(.25,575/768),e.offset.set(t*.25,97/768),e}var Ry={1:{span:.52,base:.87,plate:.35,pw:.3},2:{span:.66,base:.9,plate:.16,pw:.45},3:{span:.47,base:.8,plate:.35,pw:.4}};function tp(n){let e=n.choices.length,t=e===2?[0,2]:[0,1,2],i=_e.bridge?6.4:60,s=_e.bridge?-36:-7,r=n.style||"door",a=new kt;if(a.position.z=n.z,a.position.y=cn(n.z),we.add(a),r!=="door")return Py(n,a,t,r);let o=[],l=t.map(g=>[Ut[g]-Rn/2,Ut[g]+Rn/2]),h=[-i];l.forEach(g=>h.push(g[0],g[1])),h.push(i);for(let g=0;g<h.length;g+=2){let v=h[g],p=h[g+1];as(o,p-v,li-s,lt,(v+p)/2,(li+s)/2,0)}t.forEach(g=>{let v=Ut[g];as(o,Rn,li-vn,lt,v,(li+vn)/2,0),as(o,Rn+.9,.32,lt+.4,v,vn+.16,0),[-1,1].forEach(p=>as(o,.42,vn+.1,lt+.3,v+p*(Rn/2+.2),(vn+.1)/2,0))});for(let g=-i+1.2;g<=i-1.2;g+=1.7)as(o,.95,.75,lt+.08,g,li+.37,0);as(o,i*2+.4,.22,lt+.25,0,li-.1,0),(n.boss||_e.bridge)&&[-1,1].forEach(g=>{let v=_e.bridge?g*5.6:g*6.6;as(o,2.2,li+3.2-s,lt+1,v,(li+3.2+s)/2,0);for(let p=-1;p<=1;p++)as(o,.6,.7,lt+1.1,v+p*.8,li+3.55,0)});let c=n.gold?X.gildMat:X.wallMat,u=new ue(fl(o),c);u.castShadow=u.receiveShadow=!0,a.add(u),o.forEach(g=>g.dispose());let f={spec:n,z:n.z,grp:a,doors:[],lanes:t,cleared:!1,passX:null,tried:0,shown:!1,disp:[u.geometry]},d=n.great&&on("dash-great-gate-"+n.great);if(d){let g=Ry[n.great],v=(2*Tn+Rn*1.1)/g.span,p=v/2,m=Ze(d),M=new ue(new xt(v,p),new _t({map:m,transparent:!0,alphaTest:.4,roughness:.9}));M.position.set(0,(g.base+.06)*p-p/2,lt/2+.16),M.castShadow=!0,a.add(M),f.disp.push(M.geometry,m);let _=Ze(Ah(n.prompt)),w=new ue(new xt(v*g.pw,v*g.pw*.39),new dt({map:_,transparent:!0,alphaTest:.2}));w.position.set(0,M.position.y+p/2-g.plate*p,lt/2+.2),a.add(w),f.sign=w,f.disp.push(_,w.geometry),u.visible=!0}else{let g=Ze(Ah(n.prompt)),v=new ue(new xt(5.4,2.1),new dt({map:g,transparent:!0,alphaTest:.2,color:15128252}));v.position.set(0,li+1.9,lt/2+.1),a.add(v);let p=new ue(new Et(5.8,2.6,.3),c);p.position.set(0,li+1.75,lt/2-.1),p.castShadow=!0,a.add(p),f.sign=v,f.disp.push(g,v.geometry,p.geometry)}if(n.boss){let g=new Gt(new Ft({map:X.glow,color:new Q(2.2,1.6,.8),blending:Ht,depthWrite:!1,transparent:!0,fog:!1}));g.scale.set(26,26,1),g.position.set(0,6,-3),a.add(g),f.sunb=g}return n.choices.forEach((g,v)=>{let p=t[v],m=new kt;m.position.x=Ut[p],a.add(m);let M=new kt;M.position.set(-Rn/2,0,lt/2-.12),m.add(M);let _=Ze(pl(g,n.gold,n.glow&&g.right)),w=new _t({map:_,roughness:.75,emissive:new Q(n.glow&&g.right?6701072:0)}),I=new ue(new Et(Rn,vn,.16),[X.darkWood,X.darkWood,X.darkWood,X.darkWood,w,X.darkWood]);I.position.set(Rn/2,vn/2,0),I.castShadow=!0,M.add(I);let P=Ay(g.right),L=new ue(new xt(Rn,vn),g.right?new dt(P?{map:P,fog:!1,transparent:!0,color:new Q(1.5,1.3,1.05)}:{color:new Q(1.35,.98,.52),fog:!1,transparent:!0,blending:Ht,depthWrite:!1}):new dt(P?{map:P,fog:!1,color:new Q(.55,.5,.45)}:{color:new Q(.02,.015,.01),fog:!1}));L.position.set(0,vn/2,-lt/2+.2),m.add(L);let F={c:g,slot:m,hinge:M,door:I,faceMat:w,lane:p,home:p,right:!!g.right,open:0,target:0,shut:!1,inside:L,disp:[_,I.geometry,L.geometry,P]};if(g.right){let b=new ue(new xt(Rn*1.25,7).rotateX(-Math.PI/2).translate(0,.04,3.5),new dt({map:X.shaft,color:new Q(1.3,.95,.5),transparent:!0,opacity:0,blending:Ht,depthWrite:!1}));b.position.set(0,0,lt/2),m.add(b);let T=new ue(new xt(Rn*1.1,vn*1.4).translate(0,vn*.7,0),new dt({map:X.shaft,color:new Q(1,.75,.4),transparent:!0,opacity:n.glow?.35:0,blending:Ht,depthWrite:!1,side:Rt}));T.position.set(0,0,lt/2+.6),m.add(T),F.shaft=b,F.beam=T,F.disp.push(b.geometry,T.geometry)}if(n.night){w.emissiveMap=_,w.emissive.setRGB(.62,.52,.38);let b=new Gt(new Ft({map:X.glow,color:new Q(1.1,.75,.35),blending:Ht,depthWrite:!1,transparent:!0,fog:!1}));b.scale.set(2.2,2.2,1),b.position.set(0,vn+.75,lt/2+.5),m.add(b),F.nglow=b}f.doors.push(F)}),y.walls.push(f),f}var Cy=()=>new Set(Object.values(X).filter(n=>n&&n.isMaterial));function Rh(n){we.remove(n.grp),n.grp.traverse(e=>{e.material&&(Array.isArray(e.material)?e.material:[e.material]).forEach(t=>{Cy().has(t)||t.dispose()})}),n.disp.concat(...n.doors.map(e=>e.disp)).forEach(e=>{e&&e.dispose&&e.dispose()})}function Py(n,e,t,i){let s={spec:n,z:n.z,grp:e,doors:[],lanes:t,cleared:!1,passX:null,tried:0,shown:!1,disp:[],style:i},r=Ze(Ah(n.prompt)),a=new ue(new xt(4.6,1.8),new dt({map:r,transparent:!0,alphaTest:.2,color:15128252})),o=i==="ledges"?6.6:6,l=i==="ledges"?-3.2:0;return a.position.set(0,o,l),e.add(a),s.sign=a,s.disp.push(r,a.geometry),[-1,1].forEach(h=>{let c=new ue(new Dn(.1,.13,o+.9,6).translate(0,(o+.9)/2-(i==="ledges"?10:.3),0),X.darkWood);c.position.set(h*2.45,0,l-.1),c.castShadow=!0,e.add(c),s.disp.push(c.geometry)}),n.choices.forEach((h,c)=>{let u=t[c],f=new kt;f.position.x=Ut[u],e.add(f);let d=new kt;f.add(d);let g={c:h,slot:f,hinge:d,door:null,faceMat:null,lane:u,home:u,right:!!h.right,open:0,target:0,shut:!1,inside:null,disp:[],flag:i==="flags"};i==="flags"?Nd(s,g,h):Fd(s,g,h,c),s.doors.push(g)}),i==="flags"?Od(s):zd(s),y.walls.push(s),s}function Ly(n,e){return n.doors.find(t=>t.lane===e)||null}function Iy(n){let e=n.doors.find(r=>r.right),t=n.doors.filter(r=>r!==e),i=t[Math.floor($()*t.length)];if(!e||!i)return;let s=e.lane;e.lane=i.lane,i.lane=s,n.shuffled=1,K.whoosh()}function Ch(n,e,t){let i=new Gt(new Ft({map:X.ball,color:new Q(1.25,1.15,1),transparent:!0,depthWrite:!1,fog:!1}));i.scale.set(.8,.8,1),i.position.set(n,e,t),i.renderOrder=2,we.add(i);let s=new Gt(new Ft({map:X.glow,color:new Q(1.1,.8,.35),blending:Ht,depthWrite:!1,transparent:!0,fog:!1}));s.scale.set(1.9,1.9,1),s.renderOrder=1,i.add(s),y.orbs.push({s:i,x:n,y:e,z:t,got:!1,ph:$()*6})}function Kd(n,e,t=7,i=3){for(let s=0;s<t;s++)Ch(n,1.25,e-s*i)}function np(n,e=9){let t=$()*6.28,i=$()<.5?-1:1;for(let s=0;s<e;s++)Ch(i*Math.sin(t+s*.55)*Tn*1.05,1.25,n-s*2.4)}function Dy(){let n=new ns(.8,1),e=n.attributes.position;for(let t=0;t<e.count;t++){let i=.8+$()*.35;e.setXYZ(t,e.getX(t)*i*1.2,Math.max(-.3,e.getY(t)*i*.8),e.getZ(t)*i)}return n.computeVertexNormals(),n.translate(0,.35,0),n}function xl(n,e){let t=_e.name,i=new kt,s=0,r=ma(),a=r&&zi(r.pic,r.box,t==="dunes"?1:.95);if(a)t==="dunes"&&(a.geometry=X.rollGeo||(X.rollGeo=new xt(1,1)),a.position.y=.5,s=1),a.castShadow=!0,i.add(a);else if(t==="bridge"){let l=new ue(new Et(1.4,.9,1),X.woodMat);l.position.y=.45,l.rotation.y=.3,l.castShadow=!0,i.add(l);let h=new ue(new Et(1.6,.12,.3),X.darkWood);h.position.set(0,.95,0),h.rotation.z=.25,i.add(h)}else if(t==="dunes"){let l=new ue(new ns(.75,1),new _t({color:10121280,wireframe:!0}));l.position.y=.75,i.add(l);let h=new ue(new ns(.55,0),new _t({color:8017200,wireframe:!0}));l.add(h),s=1}else{let l=t==="canyon"?12605498:t==="springs"?9083498:t==="camp"?10517098:14196848,h=new ue(Dy(),new _t({color:l,roughness:.95,flatShading:!0}));h.castShadow=!0,i.add(h)}let o=Ut[e];i.position.set(o,Xe(o,n,y.t),n),we.add(i),y.rocks.push({grp:i,lane:e,x:o,z:n,hit:!1,roll:s,vx:s?(e===2?-1:e===0?1:$()<.5?-1:1)*1.6:0});for(let l=-2;l<=2;l++)Ch(o,1.3+(1-l*l/5)*1.7,n+l*2.2)}var Uy=(()=>{let n=[],e=new Et(1.3,.75,.9);e.translate(0,.38,0),n.push(e);let t=new Dn(.45,.45,1.3,12,1,!1,0,Math.PI).rotateZ(Math.PI/2).rotateX(-Math.PI/2);return t.translate(0,.75,0),n.push(t),fl(n.map(i=>i.toNonIndexed()))})(),Ny=(()=>{let n=[-.45,.45].map(i=>{let s=new Et(.14,.82,.96);return s.translate(i,.42,0),s.toNonIndexed()}),e=new Et(1.36,.1,.96);e.translate(0,.76,0),n.push(e.toNonIndexed());let t=new Et(.22,.26,.06);return t.translate(0,.62,.46),n.push(t.toNonIndexed()),fl(n)})();function Ph(n,e){e.forEach((t,i)=>{let s=new kt,r=zi(xi.chest[0],xi.chest[1],1.05,16777215);if(r)r.castShadow=!0,s.add(r);else{let f=new ue(Uy,X.woodMat),d=new ue(Ny,X.goldMat);f.castShadow=!0,s.add(f,d)}let a=nn(256,160),o=a.getContext("2d");o.fillStyle="rgba(255,248,225,.92)",o.beginPath(),o.roundRect(8,8,240,144,36),o.fill(),br(o,t.he,128,84,210,120,!0,"#3d2208");let l=Ze(a),h=new Gt(new Ft({map:l,transparent:!0,fog:!1}));h.scale.set(1.6,1,1),h.position.y=2.1,s.add(h);let c=new Gt(new Ft({map:X.glow,color:new Q(1.6,1.2,.5),blending:Ht,depthWrite:!1,transparent:!0}));c.scale.set(3,3,1),c.position.y=.6,s.add(c),s.glowS=c;let u=Ut[i];s.position.set(u,Xe(u,n,y.t),n),we.add(s),y.chests.push({g:s,lane:i,z:n,c:t,lt:l,done:!1})})}function Er(n){n.forEach(e=>{let t=e.s||e.grp||e.g;t&&we.remove(t),e.lt&&e.lt.dispose()}),n.length=0}function ip(n){y.walls.forEach(Rh),y.walls=[],Er(y.orbs),Er(y.rocks),Er(y.chests),_d(),Object.assign(x,{x:0,z:0,y:0,vy:0,lane:1,speed:0,lean:0,fall:0,fallWall:null,knock:0,land:0,takeoff:0,air:!1,lock:-1,stumble:0,dist:0}),Object.assign(y,{on:!0,storm:0,gold:0,shake:0,swoop:0,slowT:0,timeScale:1,ride:!1,streak:0,boost:0,paused:!1,wait:!1,go:!1,camp:null,ended:!1,endT:0,t:0,dip:0,mode:"run",dark:0,zoom:0,zWall:null,moved:!1,passN:0,waitKind:""},n||{}),_i.set(0,3.5,7.6),Sa=null,Eh()}function Lh(){Eh(),Mh(),y.campv=null,y.walls.forEach(Rh),y.walls=[],Er(y.orbs),Er(y.rocks),Er(y.chests),y.on=!1,y.mode="title",x.x=0,x.z=0,x.lane=1,x.speed=0,x.y=0,y.ride=!1,y.storm=0,y.ended=!1,_i.set(1.6,2.6,6.5)}function sp(n,e,t,i){y.campv?Mh():Lh();let s=-20;y.campv={z:s},va(s,n,e||[],t||null),we.children.forEach(r=>{r.camp&&r.isSprite&&r.scale.x>1.9&&r.scale.y>1.9&&(r.position.z>s-5?r.visible=!1:r.scale.set(1.1,1.1,1))}),x.x=-.6,x.z=s-14.5,x.y=Xe(x.x,x.z,y.t),i&&Bi(new C(i.x,Xe(i.x,s+i.dz,y.t)+Math.max(.8,i.h*.5),s+i.dz),1.4)}function Ih(n,e,t,i){y.camp={z:n},va(n,e,t||[],i||null)}var Oy=[.2,6.2,0,.2,-3.2,-10],Qd=[[-3.5,4.8,4,5.5,0,-11],[0,12,12,-1,-3.5,1]],Sh=n=>n<-Tn/2?0:n>Tn/2?2:1;function rp(n){let e=n&&n.doors.find(t=>t.right);return e&&(e.hint=1),e}function $n(){return y.walls.find(n=>!n.cleared&&n.z<x.z+1)}function ap(n){y.t+=n;let e=y.hooks;if(y.on&&!y.paused&&Yd(n))Cn.left=Cn.right=Cn.jump=0;else if(y.on&&!y.paused){x.fall<=0&&x.lock<0&&(Cn.left&&x.lane>0&&(x.lane--,K.whoosh()),Cn.right&&x.lane<2&&(x.lane++,K.whoosh()),(Cn.left||Cn.right)&&(y.moved=!0)),(Cn.jump||y.waitKind==="first"&&y.moved)&&y.wait?(y.wait=!1,y.go=!0,e.go&&e.go()):Cn.jump&&!x.air&&x.fall<=0&&!y.ride&&!($n()&&$n().style==="ledges"&&x.z<$n().leap.edge+6)&&(x.vy=9.2,x.air=!0,x.takeoff=.1,K.jump(),sn(new C(x.x,.1,x.z),5,.6));let t=$n(),i=t?t.z+lt/2:-1e9,s=t?x.z-i:1e9,r=!y.focus&&!y.moved&&!y.passN&&t&&!t.style&&!t.magnet;(y.focus||r)&&t&&!t.cleared&&s<12&&s>4&&!y.go&&!t.goDone?y.wait||(y.wait=!0,y.waitKind=y.focus?"calm":"first",e.wait&&e.wait(y.waitKind)):y.wait&&(!t||s<=4)&&(y.wait=!1),t&&y.go&&s<=4&&(t.goDone=1,y.go=!1);let a=x.fall>0&&!x.fallKind||y.ended||y.wait?0:(y.focus?6.2:y.base+Math.min(3.5,y.streak*.45))*(y.ride?1.25:1)*(1+y.boost);x.speed=ge(x.speed,a,1-Math.exp(-n*(x.speed<a?1.2:6))),x.knock>0&&(x.z+=x.knock*n,x.knock=Math.max(0,x.knock-n*14)),x.fallKind&&(x.speed=0),x.z-=x.speed*n,x.dist+=x.speed*n;let o=Ut[x.lane],l=o-x.x;x.x+=l*(1-Math.exp(-n*11)),x.lean=ss(l/Tn,-1,1);let h=Xe(x.x,x.z,y.t);if(x.fallKind==="sand")x.z-=x.sv*n,x.sv=Math.max(0,x.sv-n*10),x.sink=Math.min(.6,(x.sink||0)+n*.9),x.y=h-x.sink,$()<n*25&&sn(new C(x.x,x.y+.3,x.z),2,.9);else if(x.fallKind==="splash"){let c=Bd(x.z);if(x.z-=x.sv*n,x.sv=Math.max(0,x.sv-n*3),x.wet)x.y=c-.55+Math.sin(y.t*5)*.09,x.z+=n*.8;else if(x.vy-=18*n,x.y+=x.vy*n,x.y<=c){x.y=c,x.wet=!0,x.sv=0,K.splash();let u=new C(x.x,c+.2,x.z);sn(u,22,1.6,new Q(.85,.97,1.1)),oi(X.ring,u,{add:1,life:.9,s0:.5,s1:5,color:new Q(.8,1,1.2)})}}else x.air?(x.y+=x.vy*n,x.vy-=(x.g||24)*n,x.y<=h&&(x.y=h,x.air=!1,x.g=0,x.land=.12,K.land(),sn(new C(x.x,x.y+.1,x.z),6,.7))):x.y=h;{let c=$n();if(c&&c.style==="ledges"&&!x.air&&x.fall<=0&&!x.fallKind&&x.z<c.leap.edge+.3&&x.z>c.leap.front)if(x.y<h+.5&&x.z<c.leap.edge-1)x.z=c.leap.edge+6,x.y=Xe(x.x,x.z,y.t),y.fade=1;else{let u=(x.z-(c.leap.front-2))/Math.max(8,x.speed);x.air=!0,x.g=14,x.vy=x.g*u/2,x.takeoff=.15,K.leap(),y.reduce||(y.slowT=.85,y.leapCam=1),sn(new C(x.x,x.y+.1,x.z),6,.8)}}if(x.land=Math.max(0,x.land-n),x.takeoff=Math.max(0,x.takeoff-n),x.stumble=Math.max(0,x.stumble-n),!x.air&&x.speed>2&&x.fall<=0&&!ba()){let c=Math.floor(x.dist/1.1);c!==x.step&&(x.step=c,y.ride?c%2&&K.hoof(c):_e.bridge?K.plank(c):K.footstep(c))}if(x.fall>0&&(x.fall-=n,x.fall<=0)){let c=x.fallWall;c&&c.tried&&(c.tried.target=0,c.tried.shut=!0,x.fallKind||K.slam()),x.fallKind&&c&&(x.z=x.fallKind==="splash"?c.leap.edge+7:c.z+lt/2+5,x.y=Xe(x.x,x.z,y.t),x.air=!1,x.vy=0,x.g=0,x.sink=0,x.wet=!1,x.sv=0,y.fade=1),x.fallKind=null,x.lock=-1,x.fallWall=null,e.up&&e.up(c)}if(t){if(!t.shown&&s<56&&(t.shown=!0,e.near&&e.near(t)),t.spec.shuffle&&!t.shuffled&&s<26&&s>10&&Iy(t),t.magnet&&s<9&&x.fall<=0){let f=t.doors.find(d=>d.right);f&&x.lane!==f.lane&&(x.lane=f.lane,t.helped=!0)}let c=t.style==="ledges"?.7:Math.max(3.2,x.speed*.42),u=t.grp.position.y;if(x.lock<0&&s<c&&x.fall<=0){let f=Sh(x.x),d=Ly(t,f);x.lock=f,x.lane=f,y.passN=(y.passN||0)+1,d&&d.right?(d.target=1.75,t.cleared=!0,t.passX=t.style?null:Ut[f],K.creak(),K.sfx("sfx-whoosh-2",.7),Fi.position.set(Ut[f],u+2,t.z+lt/2+1.2),Fi.intensity=t.spec.night?40:14,Bi(new C(Ut[f],u+(t.style==="ledges"?3.4:t.style==="flags"?3.2:1.6),t.z+lt/2+.3),t.spec.night?1.8:y.streak>=4?1.25:1),t.spec.night&&(d.blaze=1,K.blaze()),t.style==="flags"&&(d.wave=1,K.chime()),e.right&&e.right(t,d)):t.style==="ledges"?(x.fallKind="splash",x.fall=2.6,x.fallWall=t,x.sv=x.speed*.45,x.vy=Math.min(x.vy,1.5),x.wet=!1,K.creak(),d&&!d.shut?(t.tried=d,d.sink=1,e.wrong&&e.wrong(t,d)):e.bump&&e.bump(t,d)):!d||d.shut?(Fy(t,d),e.bump&&e.bump(t,d)):t.style==="flags"?(x.fallKind="sand",x.fall=1.7,x.fallWall=t,t.tried=d,x.sv=x.speed*.8,x.sink=0,K.sand(),d.droop=1,e.wrong&&e.wrong(t,d)):(d.target=1.1,K.creak(),x.wrongPending={w:t,d},x.wrongT=.2,e.wrong&&e.wrong(t,d))}!t.cleared&&x.z<i+.55&&!x.fallKind&&(x.z=i+.55)}if(x.lock>=0){let c=y.walls.find(u=>Math.abs(u.z-x.z)<14);(!c||x.z<c.z-lt)&&(x.lock=-1)}if(x.wrongPending&&(x.wrongT-=n,x.wrongT<=0)){let{w:c,d:u}=x.wrongPending;x.wrongPending=null,c.tried=u,x.fall=1.5,x.fallWall=c,x.knock=12,x.speed=0,x.hitGround=!1,Yn(.6),K.thud(),K.sfx("sfx-thunk",.6),K.sand(),sn(new C(Ut[u.lane],.5,c.z+lt/2+.6),18,1.2);let f=new C(Ut[u.lane],c.grp.position.y+vn*.45,c.z+lt/2+.4);sn(f,y.reduce?10:30,1.7,new Q(1,.84,.6)),u.thud=.5}for(let c of y.orbs)c.got||(y.ride&&Math.abs(c.z-x.z)<14&&c.z<x.z&&(c.x+=(x.x-c.x)*Math.min(1,n*3),c.s.position.x=c.x),Math.abs(c.z-x.z)<.9&&Math.abs(c.x-x.x)<1&&Math.abs(c.y-(x.y+1.1))<(y.ride?2.2:1.1)&&(c.got=!0,c.s.visible=!1,y.orbRun=(y.orbRun||0)+1,K.orb(y.orbRun),oi(X.glow,c.s.position,{add:1,life:.3,s0:.5,s1:1.5,color:new Q(1.1,.85,.5)}),e.orb&&e.orb()));for(let c of y.rocks)c.roll&&(c.x+=c.vx*n,Math.abs(c.x)>Tn*1.2&&(c.vx=-c.vx),c.grp.position.x=c.x,c.grp.children[0].rotation.z-=c.vx*n*1.4,c.lane=Sh(c.x)),!c.hit&&Math.abs(c.z-x.z)<.6&&Math.abs(c.x-x.x)<1&&(c.hit=!0,y.ride?(c.grp.visible=!1,sn(new C(c.x,.5,c.z),14,1.2),K.thud(),e.rock&&e.rock("smash")):x.y-Xe(x.x,x.z,y.t)<.55?(x.stumble=.5,x.speed*=.45,Yn(.35),sn(new C(x.x,.3,x.z),10),K.thud(),e.rock&&e.rock("hit")):e.rock&&e.rock("jump"));for(let c of y.chests)c.done||Math.abs(c.z-x.z)<.7&&Sh(x.x)===c.lane&&(y.chests.forEach(u=>{Math.abs(u.z-c.z)<1&&(u.done=!0)}),c.g.visible=!1,c.c.right?(Bi(new C(c.g.position.x,1,c.z),1.3),K.chest()):(sn(new C(c.g.position.x,.5,c.z),10),K.sand()),e.chest&&e.chest(c.c));y.camp&&x.z<y.camp.z-6&&!y.ended&&e.camp&&e.camp()}else y.mode==="end"&&(y.endT+=n,x.speed=ge(x.speed,0,1-Math.exp(-n*2.5)),x.z-=x.speed*n,x.x+=(0-x.x)*(1-Math.exp(-n*3)));Cn.left=Cn.right=Cn.jump=0,y.gold=Math.max(0,y.gold-n*1.2),y.shake=Math.max(0,y.shake-n),Fi.intensity*=Math.exp(-n*1.2),zy(n),xd(n),qd(n);for(let t=y.walls.length-1;t>=0;t--)y.walls[t].z>x.z+30&&(Rh(y.walls[t]),y.walls.splice(t,1));for(let t of[y.orbs,y.rocks,y.chests])for(let i=t.length-1;i>=0;i--){let s=t[i];if(s.z>x.z+12){let r=s.s||s.grp||s.g;we.remove(r),s.lt&&s.lt.dispose(),t.splice(i,1)}}wd(x.z,y.t)}function Yn(n){y.reduce||(y.shake=Math.max(y.shake,n))}function Fy(n,e){x.fall=.7,x.fallWall=null,x.knock=8,Yn(.45),K.thud(),sn(new C(x.x,.4,n.z+lt/2+.6),12),e&&(e.thud=.4)}function zy(n){y.walls.forEach(e=>{e.doors.forEach(t=>{if(t.hint&&!e.cleared&&(t.hintT=(t.hintT||0)-n,t.hintT<=0&&(t.hintT=.8,oi(X.ring,new C(Ut[t.lane],e.grp.position.y+vn*.55,e.z+lt/2+.4),{add:1,life:.8,s0:1.4,s1:5.5,color:new Q(1.7,1.35,.6)}))),t.hint&&t.faceMat&&!e.cleared){let s=.55+.45*Math.sin(y.t*6);t.faceMat.emissive.setRGB(.6*s,.42*s,.1*s),t.nglow&&!t.blaze&&(t.nglow.material.opacity=.6+.4*s)}if(e.style){let s=Ut[t.lane];t.slot.position.x=s,t.sink&&(t.slot.position.y=ge(t.slot.position.y,-10.5,1-Math.exp(-n*2.2))),t.droop&&t.door&&(t.door.rotation.x=ge(t.door.rotation.x,.9,n*4)),t.wave&&t.door&&(t.wave+=n,t.door.rotation.y=Math.sin(t.wave*9)*.35*Math.max(0,1.5-t.wave),t.faceMat.emissive.setRGB(.5*Math.max(0,1-t.wave),.35*Math.max(0,1-t.wave),.1*Math.max(0,1-t.wave))),t.shut&&!t.dim&&(t.dim=!0,t.faceMat.color.set(8021590));return}t.open+=(t.target-t.open)*(1-Math.exp(-n*(t.target<t.open?7:3.6))),t.hinge.rotation.y=t.open,t.nglow&&(t.blaze?(t.blaze+=n,t.faceMat.emissive.setRGB(1.4,1,.5),t.nglow.material.color.setRGB(3,2,.9),t.nglow.position.y=vn/2,t.nglow.scale.setScalar(4+Math.min(1,t.blaze*3)*5)):t.nglow.material.opacity=(t.shut?.3:1)*(.75+.1*Math.sin(y.t*3))*(.3+.7*(y.night||0)));let i=Ut[t.lane];if(t.slot.position.x+=(i-t.slot.position.x)*(1-Math.exp(-n*6)),t.thud>0&&(t.thud-=n,t.hinge.position.x=-Rn/2+Math.sin(y.t*70)*.05*t.thud),t.shut&&!t.dim&&(t.dim=!0,t.faceMat.color.set(8021590)),t.right&&x.z<e.z+lt/2+3&&e.cleared&&(t.inside.material.transparent=!0,t.inside.material.opacity=Math.max(0,t.inside.material.opacity-n*3)),t.right&&t.shaft){let s=ss(t.open/1.6,0,1);t.shaft.material.opacity=s*.6,t.beam.material.opacity=Math.max(e.spec.glow&&!e.cleared?.3+.15*Math.sin(y.t*6):0,s*.55*(.85+.15*Math.sin(y.t*9)))}}),e.sunb&&(e.sunb.material.rotation+=n*.3)})}var _i=new C(1.6,2.6,6.5),hn=new C,Ea=new C;function wh(n,e){n.t.offset.x=e/n.n}function op(n,e){let t=y.t,i=y.reduce;if(Ue.run){let p=Ue.run,m=0,M=Ue.runH,_=0,w=1,I=1,P=0;if(y.mode==="end"&&y.endT>.5&&Ue.moves)p=Ue.moves,M=Ue.movesH,m=5,w=1+Math.abs(Math.sin(y.endT*6))*.03;else if(y.finPose==="cheer"&&Ue.moves)p=Ue.moves,M=Ue.movesH,m=5,P=i?0:Math.abs(Math.sin(t*7))*.16;else if(x.fallKind==="sand"&&Ue.moves)p=Ue.moves,M=Ue.movesH,m=4,w=.92,_=.12*Math.sin(t*6);else if(x.fallKind==="splash"&&Ue.moves&&!x.wet)p=Ue.moves,M=Ue.movesH,m=3,_=.5;else if(x.fallKind==="splash")m=Math.floor(t*6)%10,_=.1*Math.sin(t*3);else if(x.fall>0&&x.fallWall&&Ue.moves){let F=1.5-x.fall;p=Ue.moves,M=Ue.movesH,m=F<.42?3:4,_=F<.42?Fe(0,.42,F)*1.3:F<1.05?1.3:1.3*(1-Fe(1.05,1.4,F)),P=F<.42?Math.sin(Math.PI*F/.42)*.75:0,F>=.42&&!x.hitGround&&(x.hitGround=!0,Yn(.35),sn(new C(x.x-.6,.15,x.z),14,1),K.thud())}else x.fall>0&&Ue.moves?(p=Ue.moves,M=Ue.movesH,m=4,_=.35*Math.sin(Math.PI*ss(x.fall/.7,0,1)),w=.95):x.air&&Ue.moves?(p=Ue.moves,M=Ue.movesH,m=x.takeoff>0?2:3):ba()&&Ue.moves?(p=Ue.moves,M=Ue.movesH,m=Math.abs(x.lean)>.28?x.lean<0?0:1:4,w=.97,_=-x.lean*.15):x.land>0&&Ue.moves?(p=Ue.moves,M=Ue.movesH,m=4,w=.94,I=1.04):Math.abs(x.lean)>.28&&Ue.moves?(p=Ue.moves,M=Ue.movesH,m=x.lean<0?0:1,_=i?0:-x.lean*.14):y.mode==="title"&&Ue.moves?(p=Ue.moves,M=Ue.movesH,m=5,w=1+(y.reduce?0:Math.abs(Math.sin(t*3))*.02)):x.speed<.5?m=(y.fin,0):(m=Math.floor(x.dist/.55)%10,x.stumble>0&&(_=Math.sin(x.stumble*20)*.15));Pn.material.map!==p.t&&(Pn.material.map=p.t,Pn.customDepthMaterial.map=p.t,Pn.material.needsUpdate=Pn.customDepthMaterial.needsUpdate=!0),wh(p,m);let L=Th*M[1]/M[2];Pn.scale.set(L*M[0]/M[1]*I,L*w,1),Pn.position.set(x.x,x.y+P+(y.on&&!x.air&&x.fall<=0&&!i?Math.abs(Math.sin(t*15))*.04:0),x.z),Pn.rotation.set(0,0,0),Pn.rotation.y=Math.atan2(ut.position.x-x.x,ut.position.z-x.z)*(y.finPose?1:.6),Pn.rotateZ(_),Pn.visible=!y.ride}else if(Un){Un.position.set(x.x,x.y,x.z),Un.rotation.y=Math.PI;let p=x.speed>.5?Math.sin(x.dist*2.8):0;Un.legs[0].rotation.x=p*.8,Un.legs[1].rotation.x=-p*.8,Un.arms[0].rotation.x=-p*.7,Un.arms[1].rotation.x=p*.7,Un.rotation.z=x.fall>0&&x.fallWall?1.2*Math.sin(Math.PI*ss((1.5-x.fall)/1.5,0,1)):0,Un.visible=!y.ride}let s=y.ride&&Ue.camel&&Ue.ride;if(Zn.visible=vi.visible=!!s,s){let p=Ue.camelH,m=2.7,M=Math.floor(x.dist/.9)%6;wh(Ue.camel,M),Zn.scale.set(m*p[1]/p[2]*p[0]/p[1],m*p[1]/p[2],1),Zn.position.set(x.x,x.y+(i?0:Math.abs(Math.sin(t*9))*.06),x.z),Zn.rotation.set(0,Math.atan2(ut.position.x-x.x,ut.position.z-x.z)*.6,0);let _=Ue.rideH,w=1.55;wh(Ue.ride,y.streak%4===0&&y.rideCheer>0?1:0),vi.scale.set(w*_[0]/_[2],w*_[1]/_[2],1),vi.position.set(x.x,Zn.position.y+m*.6,x.z+.05),vi.rotation.copy(Zn.rotation)}y.rideCheer>0&&(y.rideCheer-=n),ml.position.set(x.x,Xe(x.x,x.z,t)+.03,x.z);let r=Math.max(.3,1-(x.y-Xe(x.x,x.z,t))*.25)*(s?1.6:1);ml.scale.set(1.1*r,1,.6*r*(s?1.5:1)),y.friends.forEach(p=>{let m=x.z-2.2-p.row*2.4,M=p.side*(y.friendsClose?1.3+p.row*.4:4.5),_=Th*1.03,w=Math.floor(x.dist/.55+p.ph*10)%10;p.m.material.map.offset.x=(y.mode==="title"?0:w)/10,p.m.scale.set(_*p.s.fw/p.s.fh,_,1),p.m.position.set(M,Xe(M,m,t),m),ga(p.m,.6)}),y.orbs.forEach(p=>{p.got||(p.s.position.y=p.y+Xe(p.x,p.z,t)+Math.sin(t*3+p.ph)*.12)}),y.chests.forEach(p=>{p.g.glowS.material.opacity=.5+.3*Math.sin(t*5),p.g.position.y=Xe(p.g.position.x,p.z,t)}),y.rocks.forEach(p=>{p.grp.position.y=Xe(p.x,p.z,t)});let a=y.on&&y.streak>=3&&!i?1:0;y.swoop=ge(y.swoop,a,1-Math.exp(-e*1.6));let o=ut.aspect<.9,l;if(y.mode==="end"){let p=Fe(0,3,y.endT);if(y.camp){let m=y.camp.z,M=x.y,_=y.endCam||Qd[o?1:0];l=Ea.set(ge(x.x,_[0],p),M+ge(3.4,_[1],p),ge(x.z+7.5,m+_[2],p)),hn.set(ge(x.x,_[3],p),M+ge(1.3,_[4],p),ge(x.z-10,m+_[5],p))}else l=Ea.set(x.x+ge(0,2.2,p),ge(3.4,1.9,p)+x.y,x.z+ge(7.5,5.4,p)),hn.set(x.x-p*.4,ge(1.3,1.6,p)+x.y,x.z-10)}else if(y.mode==="title"&&y.campv){let p=y.campv.z,m=y.campCam||(o?Oy:Qd[0]),M=i?0:Math.sin(t*.18)*1.2,_=Xe(0,p,t);l=Ea.set(m[0]+M,_+m[1],p+m[2]+Math.cos(t*.13)*(i?0:.6)),hn.set(m[3]+M*.4,_+m[4],p+m[5])}else if(y.mode==="title"){let p=i?.4:.4+Math.sin(t*.15)*.35;l=Ea.set(x.x+Math.sin(p)*4.6,1.15+(o?.5:0),x.z+Math.cos(p)*4.6),hn.set(x.x-.3,o?-1.3:-.55,x.z-2)}else{let p=cn(x.z),m=Math.max(-6,x.y-p),M=ba()?1:0;if(y.leapCam=ge(y.leapCam||0,x.air&&y.leapCam>.05&&!i?1:0,1-Math.exp(-e*(x.air?3:1.5))),l=Ea.set(x.x*.82+x.lean*-.25+y.leapCam*4.2,ge(3.5,1.85,y.swoop)+(s?1.3:0)+(x.y-Xe(x.x,x.z,t))*.25*(1-y.leapCam)+p+m*.6+(o?.9:0)+M*1.6+y.leapCam*.4,x.z+ge(7.6,5.6,y.swoop)+(s?1.5:0)+(o?-2.1:0)+(_n.on?2.4:0)+M*1.4-y.leapCam*3.5),_n.on&&(l.y+=.8),hn.set(x.x*.9-y.leapCam*.6,ge(1.25,1.55,y.swoop)+p+m*.8+(s?1:0)+(o?-.7:0)-M*2.2,x.z-(o?7:10)),y.look>0&&!i){let _=Fe(0,.5,y.look);l.set(ge(l.x,x.x+3.4,_),ge(l.y,p+7.5,_),ge(l.z,x.z+33,_)),hn.set(ge(hn.x,x.x,_),ge(hn.y,p+1.2,_),ge(hn.z,x.z-3,_))}{let _=o&&!i&&y.zoomOn!==!1&&!y.look?$n():null,w=0;if(_&&!_.cleared&&!_.style&&x.fall<=0){let I=x.z-(_.z+lt/2),P=Math.max(6,x.speed);w=Fe(P*4,P*3,I)*Fe(4,12,I),y.zWall=_}y.zoom=ge(y.zoom||0,w,1-Math.exp(-e*8));{let I=$n(),P=I&&!I.cleared?x.z-(I.z+lt/2):1e9,L=P<Math.max(6,x.speed)*3&&P>-2,F=y.findEl||(y.findEl=document.getElementById("find"));F&&F.classList.contains("aside")!==L&&F.classList.toggle("aside",L)}if(y.zoom>.01&&y.zWall){let I=y.zWall.grp.position.y;hn.set(ge(hn.x,0,y.zoom),ge(hn.y,I+(y.zLookY!=null?y.zLookY:.5),y.zoom),ge(hn.z,y.zWall.z,y.zoom))}}x.fallKind==="splash"&&(l.set(x.x*.6,p+5.2,x.z+7.5),hn.set(x.x,Math.max(x.y,p-9)+.8,x.z-3)),y.cut&&y.cut.k==="cave"&&(l.set(x.x+4.2,p+2.8,x.z+7),hn.set(x.x+2.5,p+1.6,x.z-6)),Jd(l,hn,p)&&i&&_i.copy(l)}let h=0,c=x.x;y.walls.forEach(p=>{if(p.passX!=null){let m=1-Fe(2.2,6,Math.abs(l.z-p.z));m>h&&(h=m,c=p.passX)}}),h>0&&(l.y=ge(l.y,2.25+x.y,h),l.x=ge(l.x,c,h)),_i.lerp(l,1-Math.exp(-e*(y.mode==="end"?2:y.mode==="title"?1.5:7))),h>.5&&(_i.x=ge(_i.x,c,h),_i.y=Math.min(_i.y,ge(3.4,2.5,h)+x.y)),y.dip=h,ut.position.copy(_i),y.shake>0&&!i&&ut.position.add(new C($()-.5,$()-.5,0).multiplyScalar(y.shake*.5)),ut.lookAt(hn),y.camRoll=ge(y.camRoll,i?0:-x.lean*.06,1-Math.exp(-e*6)),ut.rotateZ(y.camRoll);let u=Math.max(52,2*Math.atan(.62/ut.aspect)*180/Math.PI),f=Math.min(100,u+y.swoop*8+(y.slowT>0?-6:0)+Math.min(5,(x.speed-13)*.6)),d=f;if(y.zoom>.01&&y.zWall&&y.mode==="run"){let p=Math.max(1,_i.z-y.zWall.z),m=2*Math.atan((y.fitW||4.15)/p/ut.aspect)*180/Math.PI;d=ge(f,ss(m,24,f),y.zoom)}if(ut.fov=ge(ut.fov,d,1-Math.exp(-e*(y.zoom>.01?6:3))),ut.updateProjectionMatrix(),Td(t),Zd(),Sd(y.night||0,x.x,x.y,x.z),y.night>.001){let p=new C(x.x,x.y+1,x.z).project(ut);gi.uniforms.uLamp.value.set(p.x*.5+.5,p.y*.5+.5)}Wt.target.position.set(x.x,x.y,x.z-18),Wt.position.copy(Wt.target.position).addScaledVector(X.lightDir,80);let g=Ad(),v=gi.uniforms;v.uSun.value.set(g.x*.5+.5,g.y*.5+.5,g.z<1?1-y.dip*.9:0),v.uTime.value=t,v.uStorm.value=y.mode==="run"?Fe(.1,.9,y.storm)*(o?.45:.75):0,v.uHaze.value=y.mode==="run"&&!y.reduce?Fe(.05,.95,y.storm):0,v.uGold.value=y.gold*.3,v.uDark.value=Math.max(y.dark,(y.fade||0)*.95),v.uFocus.value=o?.36:.4,la.strength=.55+y.gold*.8+(y.mode==="end"?.3:0)}function lp(){let n=$n();if(!n||!n.doors)return null;let e=innerWidth,t=n.grp.position.y+vn/2,i=n.z+lt/2,s=r=>(new C(r,t,i).project(ut).x+1)/2*e;return{dist:Math.round(x.z-i),sp:Math.round(x.speed),w:n.doors.map(r=>Math.round(Math.abs(s(Ut[r.lane]+Rn/2)-s(Ut[r.lane]-Rn/2))))}}var Ce=window.MD_DATA,ct=window.MD_LEARN,be=window.TLK;CanvasRenderingContext2D.prototype.roundRect||(CanvasRenderingContext2D.prototype.roundRect=function(n,e,t,i,s){this.moveTo(n+s,e),this.arcTo(n+t,e,n+t,e+i,s),this.arcTo(n+t,e+i,n,e+i,s),this.arcTo(n,e+i,n,e,s),this.arcTo(n,e,n+t,e,s),this.closePath()});var ee={title:"Run through the midbar. Read the sign. Pick the right door!",titleCalm:"Calm run is on. Press Play when you are ready.",place:"Let\u2019s find your starting spot! Run through the right doors.",placed:"Great! Here is where you start.",meet:"Meet a new sound before you run.",say:"Say it with me!",again:"Let\u2019s look again.",reteach:"Let\u2019s meet this one again, nice and calm.",hear:"Listen. Run through the door you hear.",hearW:"Read the sign. Run through the door that says it.",look:"Careful! Look-alikes. Find the one on the sign.",name:"Read the sign. Run to its name or sound.",build:"Build it piece by piece. One door at a time.",rule:"Read the sign. Run to the group it belongs in.",mean:"Read the sign. Run to what it means.",order:"Run through the pieces in siddur order.",blocked:"Bonk! Not this door.",pickOne:"Pick a door! Run left or right.",findRight:"Find the right door to get through!",findGlow:"Run to the glowing door: {d}",findGlow0:"Run to the glowing door!",gotThrough:"That\u2019s it! Now you know it.",storm1:"A sandstorm is behind you! Right doors push it back!",stormHit:"The storm caught you! Shake it off!",stormBlew:"The storm blew away {n} light!",escape:"The storm is surging! Read fast and RUN!",collapse:"The bridge is falling! Read fast and RUN!",saved:"You crossed! The bridge held!",escaped:"You outran the storm! +3 light",escapeTry:"Phew! Keep running!",chase:"A boulder! Read fast and reach the cave!",chaseDone:"Into the cave! The boulder crashed past!",slide:"Dune slide! Read the flag. Pick the right slope!",slideDone:"What a slide! You reached the bottom!",sandSlow:"Soft sand! Climb back up.",leap:"Waterfall leap! Land on the ledge that matches the sign!",leapDone:"You crossed the falls!",splash:"Splash! Swim out and climb back.",night:"Night falls! Read by your lantern light.",nightDone:"You made it through the dark!",gateOpen:"The Great Gate opens!",lanternGot:"You found Zeidy\u2019s lantern!",jarsFull:"The water jars are full!",allHome:"Everyone is home! Zeidy is so proud.",herd:"Look! Gazelles!",hawk:"Follow the hawk to the light!",ride:"Camel ride! Four right in a row!",rideMiss:"The camel stops to rest. Read on!",chestRead:"Grab the chest that says",chestRight:"The right chest! +5 light",chestWrong:"Empty! Look again next time.",quick:"Quick read! +1",gold:"Gold Rush!",boss:"The Great Gate!",warm:"Warm-up!",run:"Here we go!",missionNew:"Free {n} new sounds and reach the next camp!",missionGo:"Run to the next camp! Stay ahead of the storm!",missionBoss:"The Great Gate! Free {f}!",freedFriend:"You freed {f}! He joins your caravan.",foundThing:"You found {t}!",worldDone:"World complete! The Great Gate is open.",lantern:"Zeidy\u2019s lantern",water:"water for the camp",home:"everyone home",fix:"Fix-It Tent",fixGo:"The Fix-It Tent. We practice the tricky ones, nice and slow.",fixDone:"You fixed",fixMore:"Some still need practice. Come back soon!",fixAsk:"That was a hard one. The Fix-It Tent can help!",daily:"Daily Gate",dailyGo:"The Daily Gate! Every sound you know, mixed.",focusGo:"Pick a door, then press Go.",firstGo:"Pick a door! Press the arrow keys, or tap the door.",firstGoTouch:"Pick a door! Swipe, or tap the door.",end:"Great run! You reached the camp.",worlds:"Pick a world. Each one is a new place.",levels:"Pick a level. Stars show what you know.",soon:"Coming soon",campTitle:"My Camp",campCan:"You have enough light! Build the next piece.",campMore:"Read on! {n} more light builds the next piece.",campAll:"Your camp is complete! Your friends love it.",campBuilt:"Built! It will stand in your camp.",campEnd:"You can build",locked:"Opens at two stars",freedSound:"You freed",record:"New record!",notYet:"Meet them all to earn a level star."},wr=be.WORDS||{},yl=["yehuda","ari","mendel","tzvi"],Ml={yehuda:"Yehuda",ari:"Ari",mendel:"Mendel",tzvi:"Tzvi"},kh=window.parent&&window.parent!==window;function jn(n){n.dash=1;try{kh?window.parent.postMessage(n,"*"):window.MD3_FAKE&&window.MD3_FAKE(n)}catch{}}var N={p:ct.fresh(),test:!0,sound:!0,reduce:!1,focus:!1,staffFocus:!1,mastered:[],grade:"",inited:!1,stand:!0,screen:"boot",rn:"ari",world:""};window.addEventListener("message",n=>{if(kh?n.source!==window.parent:n.source!==window)return;let e=n.data;if(!(!e||e.dash!==1))if(e.t==="init"&&!N.inited)N.inited=!0,N.stand=!1,N.p=ct.load(e.p),N.test=!!e.test,N.sound=e.sound!==!1,N.reduce=!!e.reduce,N.staffFocus=!!e.focus,N.focus=N.staffFocus||!!N.p.fm,N.mastered=Array.isArray(e.mastered)?e.mastered.filter(t=>/^LK\.KRI\./.test(t)):[],N.grade=e.grade,vp();else if(e.t==="pic"&&typeof e.name=="string")ad(e.name,e.buf);else if(e.t==="clip"&&typeof e.name=="string")e.buf&&K.decode(e.name,e.buf);else if(e.t==="spoke"&&os.wait[e.id]){let t=os.wait[e.id];delete os.wait[e.id],t()}else e.t==="sound"&&(N.sound=!!e.on,K.mute(!N.sound),xp())});rd(jn,Ce);jn({t:"hello"});setTimeout(()=>{N.inited||(N.inited=!0,N.stand=!0,vp())},kh||window.MD3_FAKE?2500:60);function ki(){if(N.stand)return;let n=ct.pack(N.p);JSON.stringify(n).length>ct.MAX_SAVE&&(delete n.r,n.bs={},n.sw=""),jn({t:"save",p:n})}function cp(n,e){let t=Ce.items[e.id];jn({t:"ev",skill:"KRI.DASH."+n.world+"."+e.id,item:n.kind+":"+(t.he||t.name),ok:!!e.ok,first:!!e.first})}var os={q:[],busy:!1,wait:{},id:0,add(n){!N.sound||N.stand||(this.q.length>2&&this.q.shift(),this.q.push(n),this.go())},go(){if(this.busy)return;let n=this.q.shift();if(!n)return;this.busy=!0;let e=++this.id,t=!1,i=()=>{t||(t=!0,this.busy=!1,this.go())};this.wait[e]=i,setTimeout(i,Math.min(9e3,1800+n.length*80)),jn({t:"say",id:e,text:n})},clear(){this.q=[]}},Pt=n=>os.add(n),ci=document.getElementById("ui"),Hh=document.getElementById("stage"),Ve=n=>String(n??"").replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),Sl=(n,e)=>'<span class="he'+(e?" "+e:"")+'" dir="rtl">'+Ve(n)+"</span>";function Qn(n,e){N.screen=e,ci.innerHTML=n;let t=ci.querySelector(".tlk-main");if(t&&N.acted&&!N.touch)try{t.focus({preventScroll:!0})}catch{}}var Gh=n=>n>=3?"\u2B50\u2B50\u2B50":n===2?"\u2B50\u2B50":n===1?"\u2B50":"\u2606",Aa=n=>{let e=Ce.level(n);return e?e.world:"W1"},Ra=n=>Ce.worlds.filter(e=>e.id===n)[0],yi=n=>N.test||!!Ce.clipsReady[Aa(n)];function hi(n){return'<div id="tools">'+be.tool(N.sound?"\u{1F50A}":"\u{1F507}",N.sound?"Sound off":"Sound on",'data-m3="snd"')+"</div>"}function xp(){let n=document.getElementById("tools");n&&(n.outerHTML=hi())}function Vh(){let n=N.p.r0||N.rn||"ari";return yl.filter(e=>e!==n)}var Wh=n=>(N.p.wc||"").indexOf(n)>=0;function ls(){return Vh().filter((n,e)=>Wh("W"+(e+1)))}function Ar(n){let e=+String(n).slice(1)-1,t=Vh();return e<3?{who:t[e],name:Ml[t[e]]}:n==="W4"?{thing:ee.lantern}:n==="W5"?{thing:ee.water}:{thing:ee.home}}var Dh={};function Xh(n){if(Dh[n])return Dh[n];let e=Ce.sheets[n],t=e&&Ts("dash-moves-"+n,[5*e.moves[0],0,e.moves[0],e.moves[1]],0);if(!t)return"";try{return Dh[n]=t.toDataURL("image/png")}catch{return""}}var qh=()=>Math.max(0,(N.p.lt||0)-(N.p.ls||0)),Sr=[{id:"a",name:"A cooking fire",cost:10,set:"camp",i:3,x:.4,dz:-9,h:.6},{id:"b",name:"Water jars",cost:20,set:"camp",i:0,x:-2.6,dz:-7,h:.9},{id:"c",name:"A basket of dates",cost:30,set:"camp",i:1,x:2.6,dz:-6.5,h:.45},{id:"d",name:"Rolled rugs",cost:45,set:"camp",i:2,x:-1.8,dz:-11.5,h:.55},{id:"e",name:"A crate of fruit",cost:60,set:"camp",i:4,x:2.2,dz:-11.5,h:.55},{id:"f",name:"Zeidy's stool",cost:80,set:"camp",i:5,x:3.4,dz:-8.6,h:.5},{id:"g",name:"A big tent",cost:110,set:"oasis",i:2,x:7.5,dz:-9,h:3.2,flip:1},{id:"h",name:"A date palm",cost:150,set:"oasis",i:0,x:-5.8,dz:-2,h:7.5},{id:"i",name:"Green bushes",cost:190,set:"oasis",i:5,x:-4.2,dz:-14,h:.6},{id:"j",name:"A second palm",cost:240,set:"oasis",i:0,x:6.2,dz:-4,h:7,flip:1},{id:"k",name:"A tent for your friends",cost:300,set:"oasis",i:2,x:-11,dz:-16,h:3.2,flip:1},{id:"l",name:"A little palm",cost:370,set:"oasis",i:1,x:-9,dz:-11,h:4.2}],Yh=n=>(N.p.cb||"").indexOf(n.id)>=0;function Ta(){return Sr.filter(Yh)}function Ls(){return Sr.find(n=>!Yh(n))||null}function By(n){let e=Ce.props[n.set][n.i];return As(e.pic,e.box)}function Fh(n){let e=Ls(),t=qh(),i=Ta().length,s=()=>sp(Ce,Ta(),e,n?Sr.find(o=>o.id===n):null);N.world!=="W1"?Zh("W1").then(()=>{N.screen==="camp"&&s()}):s();let r=Sr.map(o=>{let l=Yh(o),h=e&&o.id===e.id,c=By(o);return'<div class="tlk tlk-tile m3-campt'+(l?" m3-has":h?"":" m3-lost")+(n===o.id?" m3-new":"")+'">'+(c?'<img alt="" src="'+c+'">':"")+"<b>"+Ve(o.name)+"</b>"+(l?be.pill("now","\u2713 Built"):be.pill(h?"rank":"lock","\u2728 "+o.cost))+"</div>"}).join(""),a=e?t>=e.cost?ee.campCan:ee.campMore.replace("{n}",e.cost-t):ee.campAll;Qn('<div class="m3-scr m3-top m3-campv">'+be.back('data-m3="back"',"tl",be.young(N.grade))+'<div class="m3-card m3-wide"><h2 class="m3-h">\u26FA '+Ve(ee.campTitle)+'</h2><p class="m3-line">'+Ve(a)+'</p><div class="m3-row">'+be.pill("rank","\u2728 "+t+" light to spend")+be.pill("prog",i+" of "+Sr.length+" built")+'</div><div class="m3-camp">'+r+'</div><div class="m3-row">'+(e&&t>=e.cost?be.main("Build: "+e.name,'data-m3="build"'):be.main("Play",'data-m3="play"'))+"</div></div>"+hi()+"</div>","camp"),Pt(n?ee.campBuilt:a)}function ky(){let n=Ls();if(!n||qh()<n.cost)return Fh();N.p.ls=(N.p.ls||0)+n.cost,N.p.cb=(N.p.cb||"")+n.id,ki(),K.fanfare(),kn.push({k:"build",id:n.id}),Fh(n.id)}var Hy=["game-tex-sandstone","game-tex-planks","game-tex-water","game-tex-canyon","game-tex-sand","game-tex-rope"];function Gy(n){return Hy.concat(["dash-treasure","dash-props-camp","dash-props-oasis","dash-gazelle-run","dash-hawk-fly","dash-plaques","dash-door-rooms","dash-camel-run","dash-ride-"+n,"dash-zeidy","dash-stars"].concat(yl.map(e=>"dash-run-"+e),yl.map(e=>"dash-moves-"+e)))}function _p(n){let e=oa[n],t={dunes:["oasis"],springs:["bridge","oasis"],camp:["camp","oasis"]}[e.props]||[e.props],i=[e.sky,e.far,e.mid,e.dunes,e.path,"dash-open-"+n.toLowerCase()];return t.forEach(s=>(Ce.props[s]||[]).forEach(r=>i.push(r.pic))),Ce.props.oasis.slice(0,3).forEach(s=>i.push(s.pic)),Ce.props.camp.slice(0,2).forEach(s=>i.push(s.pic)),+n.slice(1)<=3&&i.push("dash-great-gate-"+n.slice(1)),i.filter((s,r,a)=>s&&a.indexOf(s)===r&&Ce.art[s])}async function vp(){N.reduce&&document.body.classList.add("m3-calm");try{md(Hh)}catch{ci.innerHTML='<div class="m3-scr"><div class="m3-card"><p class="m3-line">This computer cannot show the 3D game.</p>'+be.main(wr.close||"Close",'data-m3="close"')+"</div></div>",jn({t:"fail",why:"webgl"});return}K.mute(!N.sound),N.rn=N.p.rn||"ari",y.reduce=N.reduce,jn({t:"clips",names:K.want()});let n=ct.current(N.p),e=Aa(n),t=document.fonts&&document.fonts.load?Promise.all([document.fonts.load("700 64px MD3Heb","\u05D1\u05B8\u05BC"),document.fonts.load("700 64px Andika","ag"),document.fonts.load("400 20px Andika","ag"),document.fonts.ready]).catch(()=>{}):Promise.resolve();await Promise.all([t,N.stand?null:ia(Gy(N.rn).concat(_p(e)),6e3)]),gd(),await Zh(e),gl(N.rn,Ce),wa(ls()),pa(),document.body.classList.add("ready"),requestAnimationFrame(vl),Hi(),jn({t:"ready",w:e,lv:n,stars:ct.stars(N.p,n),soon:!yi(n)})}async function Zh(n){N.world!==n&&(N.stand||await ia(_p(n),6e3),bd(n,Ce),N.world=n)}function Hi(){Rp(),Lh();let n=ct.current(N.p),e=yi(n),t=Ce.level(n),i=Ra(t.world),s=N.p.r0?Vh().filter(l=>ls().indexOf(l)<0):[],r=yl.map(l=>{let h=l===N.rn,c=s.indexOf(l)>=0,u=Xh(l);return c?'<button type="button" class="tlk tlk-tile m3-lost" disabled aria-disabled="true">'+(u?'<img alt="" src="'+u+'">':"")+"<b>"+Ml[l]+"</b>"+be.pill("lock","\u{1F512} Lost")+"</button>":'<button type="button" class="tlk tlk-tile'+(h?" m3-pick":"")+'" data-m3="rn" data-id="'+l+'" aria-pressed="'+h+'">'+(u?'<img alt="" src="'+u+'">':"")+"<b>"+Ml[l]+"</b>"+(h?be.pill("now","Your runner"):"")+"</button>"}).join(""),a=ct.fixInfo(N.p),o=ct.dayInfo(N.p,Date.now());Qn('<div class="m3-scr m3-title"><h1 class="m3-logo" data-t="Midbar Dash">Midbar Dash</h1><div class="m3-card"><p class="m3-line">'+Ve(N.focus?ee.titleCalm:ee.title)+'</p><div class="m3-runners">'+r+'</div><div class="m3-row">'+be.pill("subj",i.name+" \xB7 "+t.title)+be.pill("rank",Gh(ct.stars(N.p,n)))+be.pill("rank","\u2728 "+(N.p.lt||0)+" light")+(N.focus?be.pill("now","Calm run is on"):"")+(e?"":be.pill("lock",ee.soon))+'</div><div class="m3-row">'+(e?be.main("Play",'data-m3="play"'):"")+be.quiet("\u{1F30D} Worlds",'data-m3="worlds"')+be.quiet("\u26FA My Camp \xB7 "+Ta().length+"/"+Sr.length,'data-m3="camp"')+(a.n&&e?be.quiet("\u{1F6E0}\uFE0F "+ee.fix+" \xB7 "+a.n,'data-m3="fix"'):"")+(o.ready&&e?be.quiet((o.done?"\u2713 ":"\u{1F525} ")+ee.daily+(o.streak?" \xB7 "+o.streak+(o.streak===1?" day":" days"):""),'data-m3="daily"'):"")+(N.staffFocus?"":be.quiet(N.focus?"Regular run":"Calm run",'data-m3="calm"'))+"</div></div>"+hi()+"</div>","title"),Pt(N.focus?ee.titleCalm:ee.title)}var Vy={W4:"\u{1F3EE}",W5:"\u{1F3FA}",W6:"\u26FA"};function bl(n){let e=Ar(n),t=Wh(n);return e.who?{text:t?e.name+" is free!":"Free "+e.name+"!",pic:Xh(e.who),done:t}:{text:({W4:["Find Zeidy\u2019s lantern!","You found the lantern!"],W5:["Bring water to the camp!","The camp has water!"],W6:["Bring everyone home!","Everyone is home!"]}[n]||["",""])[t?1:0],icon:Vy[n]||"",done:t}}var zh=n=>String(n.goal||"").split(new RegExp("(?<=[.!?])\\s"))[0];function $h(n){if(!n&&!N.stand){let i=Ce.worlds.map(s=>"dash-open-"+s.id.toLowerCase()).filter(s=>Ce.art[s]);i.every(s=>xh(s))||ia(i,8e3).then(()=>{N.screen==="worlds"&&$h(!0)})}let e=Ce.worlds.find(i=>ct.open(N.p,i.levels[0].id)&&yi(i.levels[0].id)&&!Wh(i.id)),t=Ce.worlds.map(i=>{let s=i.levels,r=s.filter(f=>ct.done(N.p,f.id)).length,a=ct.open(N.p,s[0].id),o=yi(s[0].id),l=As("dash-open-"+i.id.toLowerCase(),[0,0,1920,1080]),h=bl(i.id),c=e&&e.id===i.id,u=h.pic?'<img class="m3-wbadge" src="'+h.pic+'" alt="">':h.icon?'<span class="m3-wbadge m3-wicon" aria-hidden="true">'+h.icon+"</span>":"";return'<button type="button" class="tlk tlk-tile m3-wt'+(c?" m3-now":"")+(h.done?" m3-wdone":"")+'"'+(a&&o?' data-m3="world" data-id="'+i.id+'"':' disabled aria-disabled="true"')+'><i class="m3-wpic"'+(l?' style="background-image:url('+l+')"':"")+">"+u+"</i><b>"+Ve(i.name)+'</b><span class="m3-mis">'+(h.done?"\u2714\uFE0F ":"\u{1F3AF} ")+Ve(h.text)+'</span><span class="m3-goal">'+Ve(zh(i))+'</span><span class="m3-row">'+(o?a?h.done?be.pill("rank","\u{1F3C6} Complete"):be.pill(c?"now":"prog",(c?"\u25B6 ":"")+r+" of "+s.length+" done"):be.pill("lock","\u{1F512} Locked"):be.pill("lock",ee.soon))+"</span></button>"}).join("");!n&&e&&Pt("Your mission: "+bl(e.id).text.replace("!","")+". "+zh(e)),Qn('<div class="m3-scr m3-top">'+be.back('data-m3="back"',"tl",be.young(N.grade))+'<div class="m3-card m3-wide"><p class="m3-line">'+Ve(ee.worlds)+'</p><div class="m3-row">'+be.pill("rank","\u2728 "+(N.p.lt||0)+" light")+'</div><div class="m3-grid">'+t+"</div></div>"+hi()+"</div>","worlds")}function yp(n){let e=Ra(n),t=e.levels.map(i=>{let s=ct.open(N.p,i.id)&&yi(i.id),r=ct.stars(N.p,i.id);return'<button type="button" class="tlk tlk-tile"'+(s?' data-m3="lv" data-id="'+i.id+'"':' disabled aria-disabled="true"')+"><b>"+Ve(i.title)+'</b><span class="m3-row">'+(s?be.pill("rank",Gh(r)):be.pill("lock",ee.locked))+(i.boss?be.pill("now","\u{1F3F0} Great Gate"):"")+"</span></button>"}).join("");Qn('<div class="m3-scr m3-top">'+be.back('data-m3="worlds"',"tl",be.young(N.grade))+'<div class="m3-card m3-wide"><p class="m3-line"><b>'+Ve(e.name)+'</b></p><p class="m3-mis m3-line">'+(bl(n).done?"\u2714\uFE0F ":"\u{1F3AF} ")+Ve(bl(n).text)+' <span class="m3-goal">'+Ve(zh(e))+'</span></p><p class="m3-line">'+Ve(ee.levels)+'</p><div class="m3-grid">'+t+"</div></div>"+hi()+"</div>","levels")}function Wy(n,e){let t=As("dash-zeidy",[512,0,512,512]),i=Ar(n.id),s=n.story.map(a=>String(a).replace("{f}",i.name||"")),r=As("dash-open-"+n.id.toLowerCase(),[0,0,1920,1080]);Qn('<div class="m3-scr m3-veil"'+(r?' style="background-image:linear-gradient(rgba(40,16,0,.15),rgba(40,16,0,.45)),url('+r+')"':"")+'><div class="m3-card">'+(t?'<img class="m3-zeidy" src="'+t+'" alt="Zeidy Shlomo waves">':"")+be.pill("subj",n.name)+s.map(a=>'<p class="m3-line">'+Ve(a)+"</p>").join("")+'<div class="m3-row">'+be.main("Let\u2019s go!",'data-m3="story"')+"</div></div>"+hi()+"</div>","story"),N.storyGo=e,s.forEach(Pt)}function Mp(n,e,t){if(!n.length)return e();let i=0,s=0;y.paused=!0;let r=()=>{let a=Ce.items[n[i]],o=a.kind==="syl"||a.kind==="word"?a.sound:a.kind==="rule"?"\u201C"+a.name+"\u201D":a.name,l=a.kind==="nek"&&a.vclip||a.clip,h=a.kind==="order"?'<ol class="m3-order he" dir="rtl">'+a.tiles.map(c=>"<li>"+Ve(c)+"</li>").join("")+"</ol>":'<p class="m3-big he'+(a.he.length>8?" m3-long":"")+'" dir="rtl">'+Ve(a.he)+"</p>";Qn('<div class="m3-scr m3-veil"><div class="m3-card m3-tablet">'+be.pill("now",t||(n.length>1?"New "+(i+1)+" of "+n.length:"New"))+h+'<p class="m3-name">'+Ve(o)+"</p>"+(s===0?'<p class="m3-line">'+Ve(a.hook)+"</p>":'<p class="m3-say">'+Ve(ee.say)+'</p><p class="m3-line">'+Ve(a.hook)+"</p>")+'<div class="m3-steps"><span class="on"></span><span class="'+(s?"on":"")+'"></span></div><div class="m3-row">'+(l&&K.BUF[l]?be.tool("\u25B6","Hear it",'data-m3="hearit" data-clip="'+l+'"'):"")+be.main(wr.next||"Next",'data-m3="next"')+"</div></div>"+hi()+"</div>","meet"),s===0&&i===0&&!t&&Pt(ee.meet),s===1&&Pt(ee.say),l&&K.clip(l)};N.meetNext=()=>{if(s++,s>1&&(ct.meet(N.p,n[i],Date.now()),ki(),s=0,i++,i>=n.length))return N.meetNext=null,y.paused=!1,e();r()},r()}var R=null;function bp(n){let e=n.prompt&&n.prompt.clip;return e&&K.BUF[e]&&!K.muted?"":n.prompt&&n.prompt.text||""}function Bh(n){let e=n.prompt||{};return e.he?{he:e.he}:e.always?{text:e.text}:{text:bp(n)||"\u{1F50A}"}}async function El(n){if(!yi(n))return Hi();Rp();let e=Ra(Aa(n));if(e&&e.story&&(N.p.sw||"").indexOf(e.id)<0)return Wy(e,()=>{N.p.sw=(N.p.sw||"")+e.id,ki(),El(n)});N.p.cur=n,N.p.r0||(N.p.r0=N.rn||"ari");let t=new ct.Run(N.p,n,Date.now(),{focus:N.focus});await wl({run:t,lid:n})}async function Ep(){let n=ct.current(N.p);if(!yi(n))return Hi();Pt(ee.fixGo);let e=new ct.Run(N.p,n,Date.now(),{focus:N.focus,fix:!0});if(!e.plan.queue.length)return Hi();await wl({run:e,lid:n,fix:!0})}async function Sp(){let n=ct.current(N.p);if(!yi(n))return Hi();Pt(ee.dailyGo);let e=new ct.Run(N.p,n,Date.now(),{focus:N.focus,daily:!0});await wl({run:e,lid:n,daily:!0})}async function wp(){let n=new ct.Place(N.p,N.mastered,{});await wl({place:n,lid:"W1.1"})}async function wl(n){let e=n.lid,t=Aa(e),i=Ce.level(e);Qn('<div class="m3-scr"><div class="m3-card"><p class="m3-line">Getting the path ready\u2026</p></div></div>',"loading");let s=n.place?[]:ls();N.stand||await ia(["dash-ride-"+N.rn].concat(s.map(l=>"dash-run-"+l)),4e3),await Zh(t),gl(N.rn,Ce),wa(s);let r=N.focus&&!n.place,a=!r&&!n.place&&!n.fix;R={o:n,src:n.place||n.run,lid:e,wid:t,n:0,total:n.run?n.run.plan.queue.length:14,pts:0,combo:0,best:0,phase:"",learned:[],missed:[],seals:0,okN:0,esc:null,escDone:!1,chestDue:!1,ended:!1,place:!!n.place,fix:!!n.fix,daily:!!n.daily,focus:r,stormOn:a,boss:!!(i&&i.boss),seenKind:{},cur:null,lastLane:-1,quick:0},ip({focus:r,reduce:N.reduce,hooks:Qy,base:n.fix?9:13.5}),y.paused=!0,y.storm=a?.12:0,K.play(t,r),K.gold=!1,K.sfx("game-jingle-start",.5);let o=()=>{y.paused=!1,Qn(Ip(),"run"),dn();let l=Jy();l&&(Ca(l),Pt(l)),Tr(52)};R.met=n.run&&!n.fix?n.run.plan.meet.slice():[],R.wrongAll=[],n.run&&n.run.plan.meet.length?Mp(n.run.plan.meet,o):o()}var Xy={W1:"storm",W2:"chase",W3:"collapse",W4:"slide",W5:"leap",W6:"night"},qy={chase:4},hp={slide:"flags",leap:"ledges"},Tp={leap:46,slide:40},Ap={storm:["\u{1F32A}\uFE0F","escape","escaped"],collapse:["\u{1F309}","collapse","saved"],chase:["\u{1FAA8}","chase","chaseDone"],slide:["\u{1F3DC}\uFE0F","slide","slideDone"],leap:["\u{1F4A6}","leap","leapDone"],night:["\u{1F3EE}","night","nightDone"]};function Yy(){if(fn.moment)return fn.moment;let n=Ra(R.wid),e=n?n.levels.findIndex(i=>i.id===R.lid):0,t=Xy[R.wid]||"storm";return t==="collapse"&&!_e.bridge||t!=="storm"&&e%3===2?"storm":t}function Zy(n){let e=Yy(),t=Ap[e];return R.esc={kind:e,done:0,ok:0,need:qy[e]||3,br:e==="collapse"},R.pend=n,kn.push({k:"moment",kind:e,ev:"start"}),(e==="storm"||e==="collapse"||e==="chase")&&(y.boost=.22,Yn(.4),K.rumble()),e==="collapse"?(_n.on=!0,_n.z=x.z+6):e==="storm"?y.storm=Math.max(y.storm,.62):e==="chase"?Pd():e==="slide"?Dd():e==="night"?kd():e==="leap"&&(y.boost=0),Ca(t[0]+" "+ee[t[1]],1),Pt(ee[t[1]]),dn(),Tr(e==="leap"?52:60)}function $y(n){let e=Ap[n.kind],t=n.ok>=n.need-1,i=()=>{kn.push({k:"moment",kind:n.kind,ev:"end",ok:n.ok}),R&&(t?(R.pts+=3,dn(),Ca(e[0]+" "+ee[e[2]],1),K.fanfare()):un("\u{1F4A8} "+ee.escapeTry))};y.boost=0,_n.on=!1,n.kind==="storm"&&t&&(y.storm=.05),n.kind==="slide"&&Ud(),n.kind==="night"&&Hd(),n.kind==="chase"?Id(i):i()}function Jy(){let n=R.o;if(n.place||n.daily||n.fix)return"";let e=Ce.level(R.lid),t=Ar(R.wid),i=n.run?n.run.plan.meet.length:0;return e&&e.boss&&!R.focus?t.who?ee.missionBoss.replace("{f}",t.name):"The Great Gate! Find "+t.thing+"!":i?ee.missionNew.replace("{n}",i).replace("sounds",e&&e.world==="W1"?i===1?"letter":"letters":i===1?"sound":"sounds"):ee.missionGo}function Rp(){R&&(R.ended=!0),R=null,K.stop(),K.windOff(),K.loopsOff(),y.on=!1,wt.q=[],Jh()}function Tr(n){if(!R||R.ended)return;let e=R.pend||R.src.next(Date.now());if(R.pend=null,!e)return Pp();if(e.reteach)return y.paused=!0,Pt(ee.reteach),Mp([e.reteach],()=>{Qn(Ip(),"run"),dn(),y.paused=!1,Tr(40)},"Again");let t=e.gate,i=t.phase==="warm"?ee.warm:t.phase==="gold"?ee.gold:t.phase==="boss"?ee.boss:t.phase==="daily"?ee.daily:t.phase==="fix"?ee.fix:R.place?"":"Run";if(i!==R.phase&&(R.phase=i,dn(),K.boss(i===ee.boss),i===ee.gold||i===ee.boss)){let d=Ar(R.wid);return Ca(i===ee.boss?d.who?"Free "+d.name+"!":ee.boss:i,1),K.goldRush(),K.gold=!0,y.gold=.6,R.pend=e,Tr(70)}if(!R.escDone&&!R.esc&&(R.stormOn&&i==="Run"&&R.total>=8&&R.n>=Math.floor(R.total*.45)&&!R.daily||fn.moment&&R.n>=1&&!R.place))return Zy(e);R.n===1&&R.stormOn&&!N.p.st1&&(N.p.st1=1,Kn(ee.storm1),Pt(ee.storm1)),R.cur=t;let s=t.parts||[{choices:t.choices}],r=x.z-(n||(R.esc?Tp[R.esc.kind]||34:62)),a=t.phase==="gold"||t.phase==="boss",o=t.phase==="boss",l=o&&+R.wid.slice(1)<=3?+R.wid.slice(1):0,h=!R.esc&&!R.place&&!R.focus&&!R.fix&&!t.glow&&t.step>=3&&!t.parts&&t.choices.length===3&&$()<.4;t.walls=s.map((d,g)=>{let v=tp({z:r-g*(R.esc&&R.esc.kind==="leap"?34:26),choices:d.choices.map(p=>({id:p.id,he:p.he,label:p.label,icon:t.kind==="rule"&&jy[p.label]||"",right:p.right})),prompt:d.prompt||(g===0?Bh(t):{text:"Piece "+(g+1)}),glow:t.glow,gold:a,boss:o,great:g===0&&!(R.esc&&hp[R.esc.kind])?l:0,shuffle:h,style:R.esc?hp[R.esc.kind]:void 0,night:!!(R.esc&&R.esc.kind==="night")});return v.G=t,v.part=g,v.magnet=!!t.magnet,v}),t.parts&&t.walls.forEach((d,g)=>{g&&!s[g].prompt&&(d.spec.prompt=Bh(t))}),!R.focus&&!R.fix&&!R.place&&R.n>=1&&x.lane===R.lastLane&&r+24<x.z-8&&xl(r+24,x.lane),R.lastLane=x.lane,t.built="";let c=Ce.items[t.item]&&Ce.items[t.item].kind==="order"?"order":t.kind,u=!R.seenKind[c];R.seenKind[c]=1;let f=(c==="hear"||c==="look")&&bp(t)?ee.hearW:ee[c];Kn(f),(u||R.focus)&&Pt(f),t.prompt&&t.prompt.clip&&K.clip(t.prompt.clip),dn()}var kn=[],Ky=["Left","Middle","Right"],jy={"Ah sneaks in first":"\u{1F43E}","Has a sneaky ah":"\u{1F43E}","Ah first, then the letter":"\u{1F43E}","Read the normal way":"\u{1F4D6}","No sneaky ah":"\u{1F4D6}","Under the very last letter":"\u{1F51A}","Under an earlier letter":"\u{1F519}","Breathe out h":"\u{1F4A8}","Breathe out an h":"\u{1F4A8}","Quiet Hei":"\u{1F92B}","Keep the last letter quiet":"\u{1F92B}","Last Hei speaks":"\u{1F50A}","No speaking Hei":"\u{1F92B}","Sheva is read":"\u{1F50A}","Read the Sheva":"\u{1F50A}","Sheva is quiet":"\u{1F92B}","Keep it quiet":"\u{1F92B}","Vav says vo":"\u{1F5E3}\uFE0F","Says vo":"\u{1F5E3}\uFE0F","Vav says only oh":"\u2B55","Says only oh":"\u2B55","Hat for the letter before":"\u{1F448}","Hat for the Shin or Sin":"\u{1F3A9}","A trick at the end":"\u26A0\uFE0F","No trick at the end":"\u2705","On the hand":"\u{1F4AA}","Between the eyes":"\u{1F440}","On the door":"\u{1F6AA}","Up high":"\u2B06\uFE0F","Down low":"\u2B07\uFE0F","Up in the sky":"\u2601\uFE0F","Down on land":"\u26F0\uFE0F",Water:"\u{1F4A7}",Heaven:"\u2601\uFE0F","Day one":"1\uFE0F\u20E3","Day two":"2\uFE0F\u20E3","Day three":"3\uFE0F\u20E3"};function up(n){Pt("Which group? "+n.doors.slice().sort((e,t)=>e.lane-t.lane).map(e=>Ky[e.lane]+" door: "+e.c.label+".").join(" "))}var Qy={near(n){n.part===0&&dp(n.G),n.part===0&&n.G.kind==="rule"&&up(n)},wait(n){let e=document.createElement("div");e.id="go",e.innerHTML=be.main("Go",'data-m3="go"'),document.getElementById("go")||ci.appendChild(e);let t=n==="first"?N.touch?ee.firstGoTouch:ee.firstGo:ee.focusGo;Kn(t),n==="first"&&Pt(t)},go(){let n=document.getElementById("go");n&&n.remove()},right(n,e){let t=n.G;if(R){if(t.built=(t.built||"")+(t.parts?(t.built&&Ce.items[t.item].kind==="order"?" ":"")+String(e.c.he||"").replace("\u25CC",""):""),t.parts&&t.kind!=="rule"&&aM(t.built),t.parts&&n.part<t.walls.length-1){if(K.chime(),t.kind==="rule"){let i=t.walls[n.part+1];dp({kind:"rule",prompt:i.spec.prompt}),up(i)}return}if(t.answered){kn.push({k:"through",item:t.item}),K.chime(),un("\u2714\uFE0F "+ee.gotThrough),R.lastMiss=!0,Kn(""),Tl(),Cp(!0,!0);return}fp(t,!0,n.helped,e.c.id,n)}},wrong(n,e){let t=n.G;if(!R)return;R.combo=0,y.ride&&(y.ride=!1,un("\u{1F42A} "+ee.rideMiss)),R.stormOn&&(y.storm=Math.min(.97,y.storm+.3)),t.answered?(un("\u{1F616} "+ee.blocked),R.stormOn&&(y.storm=Math.min(.97,y.storm+.08))):fp(t,!1,!1,e.c.id,n),n.style==="ledges"?un("\u{1F4A6} "+ee.splash):n.style==="flags"&&un("\u{1F3DC}\uFE0F "+ee.sandSlow);let i=rp(n),s=i&&i.c&&i.c.label||"";Kn(s?ee.findGlow.replace("{d}",s):ee.findGlow0),dn()},bump(n,e){if(n.style==="ledges"){un("\u{1F4A6} "+ee.splash);return}e?un("\u{1F616} "+ee.blocked):(Kn(ee.pickOne),un(ee.pickOne),Pt(ee.pickOne))},up(n){n&&n.tried&&kn.push({k:"shut",item:n.G&&n.G.item,shut:!!n.tried.shut,cleared:n.cleared})},orb(){R&&(R.pts++,dn())},rock(n){R&&(n==="jump"||n==="smash"?(R.pts+=n==="smash"?1:2,dn()):R.stormOn&&(y.storm=Math.min(.97,y.storm+.1)))},chest(n){R&&(n.right?(R.pts+=5,un("\u{1F381} "+ee.chestRight)):un("\u{1F381} "+ee.chestWrong),Kn(""),dn())},camp(){R&&!R.ended&&y.camp&&!y.ended&&(y.ended=!0,Lp())}};function fp(n,e,t,i,s){n.answered=!0,kn.push({k:"answer",item:n.item,ok:e,helped:!!t,n:R.n});let r=R.src.answer(n,e,Date.now(),!!t&&!R.place,i);if(r&&r.ev&&!R.place?cp(n,r.ev):R.place&&!t&&cp(n,{id:n.item,ok:e,first:e}),R.n++,e&&R.okN++,n.phase==="boss"&&e&&R.seals++,e){R.combo++,R.best=Math.max(R.best,R.combo),y.streak=R.combo,R.pts+=1+(y.ride?1:0),K.hit(R.combo),y.gold=Math.max(y.gold,.12),R.stormOn&&(y.storm=Math.max(0,y.storm-.24-Math.min(.1,R.combo*.01))),s&&s.quick&&!t&&!R.place&&(R.pts++,un("\u26A1 "+ee.quick));let a=Ce.items[n.item];!R.place&&a.kind!=="order"&&rM(a.he),a.clip&&n.kind!=="hear"&&K.clip(a.clip),!R.place&&n.isNew&&iM(ee.freedSound,a.kind==="order"?"":a.he),!R.place&&!t&&(n.isNew||R.met.indexOf(n.item)>=0)&&R.wrongAll.indexOf(n.item)<0&&R.learned.indexOf(n.item)<0&&R.learned.push(n.item),!y.ride&&!R.focus&&!R.fix&&!R.place&&R.combo>=4&&R.combo%4===0&&(y.ride=!0,y.rideCheer=1.2,un("\u{1F42A} "+ee.ride),K.fanfare(),R.stormOn&&(y.storm=Math.max(0,y.storm-.2))),!R.focus&&!R.fix&&!R.place&&R.combo>=3&&!R.esc&&$()<.35&&(R.chestDue=!0),sM(R.combo)}else{y.streak=0,R.combo=0,R.wrongAll.indexOf(n.item)<0&&R.wrongAll.push(n.item);let a=R.learned.indexOf(n.item);a>=0&&R.learned.splice(a,1),R.missed.indexOf(n.item)<0&&R.missed.length<4&&R.missed.push(n.item),r&&r.card&&!R.place&&setTimeout(()=>{R&&!R.ended&&oM(r.card,n,(n.choices||[]).find(o=>o.id===i))},750)}ki(),dn(),e&&(Kn(""),Tl(),Cp(e,!1))}function Cp(n,e){if(Qh(),!R)return;let t=R.esc?Tp[R.esc.kind]||34:62;if(R.esc&&!e?(R.esc.done++,n&&R.esc.ok++):R.esc&&e&&R.esc.done++,R.esc&&R.esc.kind==="chase"&&Ld(!0),R.esc&&R.esc.done>=R.esc.need){let s=R.esc;R.esc=null,R.escDone=!0,$y(s),t=s.kind==="chase"?84:70}R.chestDue&&!R.esc?(R.chestDue=!1,eM(x.z-30)&&(t=82)):!R.focus&&!R.place&&!R.esc&&!(R.n===1&&!R.herd&&!R.fix&&!R.daily)&&$()<.7&&np(x.z-16);let i=!R.focus&&!R.place&&!R.fix&&!R.esc&&!R.daily;if(i&&R.n===1&&!R.herd&&(R.herd=Vd()))setTimeout(()=>{R&&!R.ended&&(un("\u{1F98C} "+ee.herd),Pt(ee.herd))},2300),kn.push({k:"herd"});else if(i&&R.n===2&&!R.hawk){let s=(x.lane+1+Math.floor($()*2))%3;if(R.hawk=Wd(s)){setTimeout(()=>{R&&!R.ended&&un("\u{1F985} "+ee.hawk)},1100),Pt(ee.hawk),kn.push({k:"hawk",lane:s}),dn(),Tr(t+18);return}}!R.focus&&!R.place&&!R.fix&&!R.esc&&!N.reduce&&$()<.55&&t<80&&xl(x.z-36,Math.floor($()*3)),dn(),Tr(t)}function eM(n){let e=Ce.level(R.lid),t=(e?e.items:[]).concat(Ce.order).filter((a,o,l)=>l.indexOf(a)===o&&ct.met(N.p,a)&&ct.reachable(R.lid,a)&&["letter","syl","word"].indexOf(Ce.items[a].kind)>=0);if(!t.length)return!1;let i=t[Math.floor($()*Math.min(t.length,12))],s=ct.gate(N.p,R.lid,i,3,{kind:"hear"});if(!s.choices||s.choices.length<3||!ct.fair(s))return!1;Ph(n,ct.shuffle(s.choices,Math.random).map(a=>({he:Ce.items[a.id].he,right:!!a.right})));let r=s.prompt&&s.prompt.text||Ce.items[i].name;return Kn("\u{1F381} "+ee.chestRead+" "+r+"!"),s.prompt&&s.prompt.clip&&K.clip(s.prompt.clip),!0}function tM(){if(y.ride){y.ride=!1,y.storm=.35,un("\u{1F42A} The camel outran the storm!"),dn();return}let n=Math.min(R.pts,5);R.pts-=n,y.storm=.3,R.combo=0,y.streak=0,x.stumble=1.1,x.speed*=.3,Yn(.4),K.rumble(),K.whoosh(),un("\u{1F32A}\uFE0F "+(n?ee.stormBlew.replace("{n}",n):ee.stormHit)),dn()}var nM={W1:"gate",W2:"gate",W3:"gate",W4:"lantern",W5:"water",W6:"camp"};function Pp(){if(!R||R.arriving)return;R.arriving=!0,Tl(),Kn("");let n=Ce.level(R.lid),e=n&&n.boss&&!R.focus&&R.seals>=1,t=(e||fn.finale)&&!R.place&&!R.fix&&!R.daily?nM[R.wid]:"";if(!t)return Ih(x.z-46,Ce,Ta(),Ls());fn.finale=!1,y.walls.forEach(r=>{r.cleared||(r.cleared=!0,r.grp.visible=!1)});let i=Ar(R.wid),s=R;kn.push({k:"finale",kind:t,ev:"start"}),K.windOff(),y.storm=0,$d(t,{great:+R.wid.slice(1),friend:i.who,D:Ce,crowd:ls(),reduce:N.reduce,say:r=>{let a=r==="friend"?ee.freedFriend.replace("{f}",i.name||""):ee[r];a&&(Ca(a,1),Pt(a))},join:()=>{i.who&&wa(ls().filter(r=>r!==i.who).concat(i.who))}},()=>{kn.push({k:"finale",kind:t,ev:"end"}),R===s&&(t==="camp"?(y.ended=!0,Lp()):Ih(x.z-40,Ce,Ta(),Ls()))})}function Lp(){let n=R;if(!n)return;if(y.mode="end",y.on=!1,y.endT=0,y.gold=.9,K.sfx("game-jingle-chapter",.7)||K.fanfare(),K.windOff(),Tl(),Kn(""),n.place){n.src.finish(),ki();let _=ct.current(N.p);setTimeout(()=>{Qn('<div class="m3-scr"><div class="m3-card"><p class="m3-line">'+Ve(ee.placed)+'</p><div class="m3-row">'+be.pill("subj",Ra(Aa(_)).name+" \xB7 "+Ce.level(_).title)+'</div><div class="m3-row">'+(yi(_)?be.main(wr.start||"Start",'data-m3="play"'):"")+be.quiet("\u{1F30D} Worlds",'data-m3="worlds"')+"</div></div>"+hi()+"</div>","placed"),Pt(ee.placed)},1500),R=null;return}let e=n.src.finish(Date.now()),t=N.p.lt||0;N.p.lt=Math.min(99999,t+n.pts),N.p.bs=N.p.bs||{};let i=!e.daily&&!e.fix&&n.best>=3&&n.best>(N.p.bs[n.lid]|0);i&&(N.p.bs[n.lid]=n.best);let s=Ce.level(n.lid),r=N.p.wc||"",a=!!(s&&s.boss&&(n.focus?e.stars>=2:n.seals>=1));a&&r.indexOf(s.world)<0&&(N.p.wc=r+s.world);let o=Ce.trails.filter(_=>_.at>t&&_.at<=N.p.lt).pop();o&&(N.p.tr=o.id),ki(),jn({t:"done",lv:n.lid,stars:e.stars,w:n.wid}),R=null;let l=e.fix||e.daily||!n.n?0:n.n>=6&&n.okN>=.95*n.n?3:n.okN>=.8*n.n?2:n.okN>=.5*n.n?1:0,h=e.stars||0,c=_=>Ce.items[_].kind==="order"?Ce.items[_].tiles[0]+" \u2026":Ce.items[_].he,u=n.learned.filter((_,w,I)=>I.indexOf(_)===w&&I.findIndex(P=>c(P)===c(_))===w).slice(0,6),f=Ar(s.world),d=a?Ce.worlds[Ce.worlds.map(_=>_.id).indexOf(s.world)+1]:null;a&&f.who&&wa(ls());let g=As("dash-stars",[0,0,512,512]),v=g&&As("dash-stars",[512,0,512,512]),p=l||h?'<p class="m3-line m3-runst">'+Ve(l===3?"A perfect run!":l===2?"Great reading!":l===1?"Good run!":"Keep reading!")+'</p><div class="m3-stars" aria-label="'+l+' stars this run">'+[0,1,2].map(_=>'<i class="'+(_<l?"":"off")+'" style="animation-delay:'+(.3+_*.4)+"s"+(g?";background-image:url("+(_<l?g:v)+")":"")+'">'+(g?"":"\u2B50")+"</i>").join("")+"</div>":"",m=Ce.level(n.lid).items,M=m.filter(_=>ct.met(N.p,_)).length;setTimeout(()=>{Qn('<div class="m3-scr m3-end"><div class="m3-card"><h2 class="m3-h">'+Ve(e.daily?ee.daily+" done!":e.fix?ee.fix:ee.end)+"</h2>"+p+(e.fix?'<p class="m3-line">\u{1F6E0}\uFE0F '+(e.fixed.length?Ve(ee.fixDone)+" "+e.fixed.map(_=>Sl(Ce.items[_].kind==="order"?Ce.items[_].tiles[0]:Ce.items[_].he)).join(" ")+"!":Ve(ee.fixMore))+"</p>":"")+(!h&&!e.fix&&!e.daily?'<p class="m3-line">'+Ve(M<m.length?"You have met "+M+" of the "+m.length+" "+(s.world==="W1"?"letters":"sounds")+" here. "+ee.notYet:"All "+m.length+" met! Come back tomorrow to make them strong.")+"</p>":"")+'<div class="m3-row">'+(h?be.pill("rank","Level: "+Gh(h)):"")+be.pill("subj",e.daily?ee.daily:Ce.level(n.lid).title)+be.pill("rank","\u2728 +"+n.pts+" light")+be.pill("prog","\u2728 "+N.p.lt+" in all")+(i?be.pill("now",ee.record):"")+(n.best>=2?be.pill("subj","Best streak "+n.best):"")+"</div>"+(a?'<p class="m3-line m3-unlock">\u{1F3C6} '+Ve(ee.worldDone)+'</p><p class="m3-line m3-unlock">'+(f.who?'<img class="m3-friend" alt="" src="'+Xh(f.who)+'">':"")+Ve(f.who?ee.freedFriend.replace("{f}",f.name):ee.foundThing.replace("{t}",f.thing))+"</p>"+(d?'<p class="m3-line">Next: '+Ve(d.name)+"</p>":""):"")+(Ls()&&qh()>=Ls().cost?'<p class="m3-line m3-unlock">\u26FA '+Ve(ee.campEnd)+": "+Ve(Ls().name)+"!</p>":"")+(ls().length&&!a?'<p class="m3-line">Your caravan: '+ls().map(_=>Ve(Ml[_])).join(", ")+"</p>":"")+(u.length?'<p class="m3-line">Today you freed:</p><div class="m3-row">'+u.map(_=>be.pill("now",Ce.items[_].kind==="order"?Ce.items[_].tiles[0]+" \u2026":Ce.items[_].he)).join("")+"</div>":"")+(!e.fix&&n.n>=6&&n.okN<.6*n.n&&ct.fixInfo(N.p).n?'<p class="m3-line">'+Ve(ee.fixAsk)+"</p>":"")+'<div class="m3-row">'+be.main(wr.next||"Next",'data-m3="play"')+be.quiet("Play again",'data-m3="again" data-id="'+n.lid+'"')+be.quiet("\u26FA My Camp",'data-m3="camp"')+(!e.fix&&n.n>=6&&n.okN<.6*n.n&&ct.fixInfo(N.p).n?be.quiet("\u{1F6E0}\uFE0F "+ee.fix,'data-m3="fix"'):"")+"</div></div>"+hi()+"</div>","end"),ci.querySelectorAll(".m3-row .tlk-pill").forEach(_=>{/[֐-׿]/.test(_.textContent)&&(_.classList.add("he"),_.dir="rtl")}),Pt(ee.end);for(let _=0;_<l;_++)setTimeout(()=>{N.screen==="end"&&K.hit(_*3)},380+_*420);l===3&&setTimeout(()=>{N.screen==="end"&&K.fanfare()},1700)},3200)}function Ip(){return'<div id="hud"></div><div id="find" hidden></div><div id="tip" hidden></div><div id="praise"></div>'+hi(!0)}function dn(){let n=document.getElementById("hud");if(!n||!R)return;let e=Ce.level(R.lid),t=Math.round(y.storm*5),i=R.combo%4;n.innerHTML='<div class="m3-hl">'+be.pill("subj",R.place?"Finding your spot":R.daily?"\u{1F525} "+ee.daily:R.fix?"\u{1F6E0}\uFE0F "+ee.fix:e.title)+(R.phase&&R.phase!=="Run"&&!R.daily?be.pill("now",R.phase):"")+(R.phase===ee.boss?be.pill("prog","Seals "+R.seals+" of 7"):"")+(y.ride?be.pill("now","\u{1F42A} Riding!"):!R.focus&&!R.fix&&!R.place?'<span class="tlk-pill tlk-prog" aria-label="Camel: '+i+' of 4">\u{1F42A} '+"\u25CF".repeat(i)+'<span style="opacity:.35">'+"\u25CF".repeat(4-i)+"</span></span>":"")+'</div><div class="m3-hr">'+(R.stormOn&&R.n>0?'<span class="tlk-pill tlk-prog" aria-label="The storm: '+t+' of 5">\u{1F32A}\uFE0F '+"\u25CF".repeat(t)+'<span style="opacity:.35">'+"\u25CF".repeat(5-t)+"</span></span>":"")+(R.place?"":R.n>=R.total?be.pill("now","Bonus gate "+(R.n-R.total+1)):be.pill("prog",R.n+1+" of "+Math.max(1,R.total)))+'<span id="m3-light" class="tlk-pill tlk-rank">\u2728 '+R.pts+"</span></div>"}function dp(n){let e=document.getElementById("find");if(!e)return;let t=Bh(n);e.innerHTML="<small>"+Ve(n.kind==="mean"?"What does it mean?":n.kind==="rule"?"Which group?":n.kind==="name"?"What does it say?":n.kind==="build"?"Build it":"Find the door")+"</small>"+(t.he?'<b class="he" dir="rtl">'+Ve(t.he)+"</b>":"<b>"+Ve(t.text)+"</b>"),e.hidden=!1}function Tl(){let n=document.getElementById("find");n&&(n.hidden=!0)}function Kn(n){let e=document.getElementById("tip");if(e){if(!n){e.hidden=!0;return}e.textContent=n,e.hidden=!1}}var wt={q:[],cur:null,curT:0,timer:0};function pp(){let n=document.getElementById("find");return N.screen==="run"&&(!!y.wait||!!(n&&!n.hidden&&n.classList.contains("aside")))}function Jh(){if(wt.cur){let n=wt.cur;n.classList.add("m3-out"),setTimeout(()=>n.remove(),250)}wt.cur=null,clearTimeout(wt.timer)}function Kh(n,e,t){t&&(Jh(),wt.q=wt.q.filter(i=>i.now)),wt.q.push({el:n,ms:e,now:t,at:Date.now()}),wt.q.length>3&&wt.q.splice(0,wt.q.length-3),jh()}function jh(){let n=Date.now();if(wt.cur&&pp()&&n-wt.curT>(wt.cur.classList.contains("m3-banner")?900:250)&&Jh(),wt.cur)return;wt.q=wt.q.filter(i=>n-i.at<4e3);let e=wt.q.findIndex(i=>i.now||!pp());if(e<0)return;let t=wt.q.splice(e,1)[0];wt.cur=t.el,wt.curT=n,ci.appendChild(t.el),wt.timer=setTimeout(()=>{wt.cur===t.el&&(t.el.remove(),wt.cur=null),jh()},t.ms)}setInterval(jh,200);function un(n){let e=document.createElement("div");e.className="m3-pop",e.textContent=n,Kh(e,1500)}function iM(n,e){let t=document.createElement("div");t.className="m3-pop",t.innerHTML=Ve(n)+(e?" "+Sl(e):"")+"!",Kh(t,1700)}function sM(n){let e=document.getElementById("praise");!e||wt.cur||(e.textContent=["","Yes!","Great!","On fire!","Amazing!","Unstoppable!"][Math.min(n,5)],e.classList.remove("pop"),e.offsetWidth,e.classList.add("pop"))}function Ca(n,e){let t=document.createElement("div");t.className="m3-banner"+(e?" big":""),t.textContent=n,Kh(t,2600,!0)}function rM(n){let e=document.createElement("div");e.className="m3-fly he",e.dir="rtl",e.textContent=n,e.style.left="50%",e.style.top="45%",ci.appendChild(e);let t=document.getElementById("m3-light"),i=t&&t.getBoundingClientRect();requestAnimationFrame(()=>{e.style.transform=i?"translate("+(i.left+i.width/2-innerWidth/2)+"px,"+(i.top-innerHeight*.45)+"px) scale(.4)":"",e.style.opacity="0.2"}),setTimeout(()=>e.remove(),800)}function aM(n){let e=document.getElementById("built");e||(e=document.createElement("div"),e.id="built",e.className="he",e.dir="rtl",ci.appendChild(e)),e.textContent=n,setTimeout(()=>{R&&R.cur&&R.cur.answered&&e.remove()},1800)}var Ps={};function oM(n,e,t){kn.push({k:"miss",item:n.item}),Qh(),Ps.c=n,Ps.G=e,Ps.p=t;let i=document.createElement("div");i.id="miss",i.setAttribute("role","status"),i.innerHTML="<p>"+(t&&t.he?"That is "+Sl(t.he)+".":Ve(ee.findGlow0))+"</p>"+be.quiet("How to do it",'data-m3="howopen"'),ci.appendChild(i),Kn(""),n.clip?K.clip(n.clip):Pt(n.line)}function Qh(){let n=document.getElementById("miss");n&&n.remove()}function lM(n,e,t){kn.push({k:"howto",item:n.item});let i=document.getElementById("howto");i&&i.remove(),y.paused=!0;let s=document.createElement("div");s.id="howto",s.className="m3-card m3-tablet",s.setAttribute("role","dialog");let r=String(n.he||"").replace(/[֑-ׇ]/g,""),a=String(n.he||"").indexOf(" \xB7 ")>0?n.he.split(" \xB7 "):null,o=r.replace(/[^א-ת]/g,"").length>9;s.innerHTML=be.pill("now","How to do it")+(a?'<ol class="m3-order he" dir="rtl">'+a.map(h=>"<li>"+Ve(h)+"</li>").join("")+"</ol>":o?'<p class="m3-hhe he" dir="rtl">'+Ve(n.he)+"</p>":'<canvas width="'+(r.length>3?384:220)+'" height="200"></canvas>')+(t&&(t.he||t.label)?'<p class="m3-line m3-picked">You ran to '+(t.he?Sl(t.he):Ve(t.label))+".</p>":"")+"<small>"+Ve(ee.again)+'</small><p class="m3-line"><b>'+Ve(n.line)+"</b></p>"+be.main(wr.tryAgain||"Try again",'data-m3="howto"'),ci.appendChild(s);let l=s.querySelector("canvas");l&&cM(l,n),n.clip?K.clip(n.clip):Pt(n.line);try{s.querySelector(".tlk-main").focus({preventScroll:!0})}catch{}}function cM(n,e){let t=n.getContext("2d"),i=n.width,s=n.height,r=Math.round(s*.62);t.textAlign="center",t.direction="rtl",t.font="700 "+r+"px MD3Heb, serif";let a=t.measureText(e.he).width;a>i*.92&&(r=Math.max(12,Math.floor(r*i*.92/a)),t.font="700 "+r+"px MD3Heb, serif");let o=t.measureText(e.he),l=i/2-o.actualBoundingBoxLeft,h=i/2+o.actualBoundingBoxRight,c=s*.72,u=c-o.actualBoundingBoxAscent,f=c+o.actualBoundingBoxDescent;if(e.spot){let d=h-e.spot[0]*(h-l),g=u+e.spot[1]*(f-u),v=t.createRadialGradient(d,g,2,d,g,i*.2);v.addColorStop(0,"rgba(255,200,50,.95)"),v.addColorStop(1,"rgba(255,200,50,0)"),t.fillStyle=v,t.fillRect(0,0,i,s)}t.fillStyle="#3B1F0A",t.fillText(e.he,i/2,c)}document.addEventListener("pointerdown",()=>{N.acted=!0},!0);document.addEventListener("keydown",()=>{N.acted=!0},!0);ci.addEventListener("click",n=>{let e=n.target.closest&&n.target.closest("[data-m3]");if(!e||e.disabled)return;K.init(),K.resume(),K.click();let t=e.getAttribute("data-m3");if(t==="snd"){N.sound=!N.sound,K.mute(!N.sound),xp(),jn({t:"sound",on:N.sound});return}if(t==="rn")return N.rn=e.getAttribute("data-id"),N.p.rn=N.rn,N.p.r0||(N.p.r0=N.rn),ki(),gh(["dash-ride-"+N.rn]),gl(N.rn,Ce),Hi();if(t==="play")return os.clear(),N.p.pl||N.stand?El(ct.current(N.p)):hM();if(t==="place")return wp();if(t==="worlds")return $h();if(t==="camp")return Fh();if(t==="build")return ky();if(t==="world")return yp(e.getAttribute("data-id"));if(t==="lv"||t==="again"){let i=e.getAttribute("data-id");return!ct.open(N.p,i)||!yi(i)?void 0:(N.p.cur=i,ki(),os.clear(),El(i))}if(t==="back")return Hi();if(t==="calm")return N.focus=!N.focus,N.p.fm=N.focus?1:0,ki(),Hi();if(t==="fix")return os.clear(),Ep();if(t==="daily")return os.clear(),Sp();if(t==="story"){let i=N.storyGo;N.storyGo=null,i&&i();return}if(t==="next"){N.meetNext&&N.meetNext();return}if(t==="hearit"){K.clip(e.getAttribute("data-clip"));return}if(t==="howopen"){Qh(),Ps.c&&lM(Ps.c,Ps.G,Ps.p);return}if(t==="howto"){let i=document.getElementById("howto");i&&i.remove(),y.paused=!1;return}if(t==="go"){Jn(0);return}if(t==="close")return jn({t:"close"})});function hM(){Qn('<div class="m3-scr"><div class="m3-card"><p class="m3-line">'+Ve(ee.place)+'</p><div class="m3-row">'+be.main(wr.start||"Start",'data-m3="place"')+"</div></div>"+hi()+"</div>","placeintro"),Pt(ee.place)}document.addEventListener("keydown",n=>{K.init(),K.resume();let e=n.key;if(e==="Escape"){n.preventDefault(),jn({t:"close"});return}N.screen!=="run"||y.paused||(e==="ArrowLeft"||e==="a"||e==="A"?(n.preventDefault(),Jn(-1)):e==="ArrowRight"||e==="d"||e==="D"?(n.preventDefault(),Jn(1)):(e==="ArrowUp"||e==="w"||e==="W"||e===" ")&&(n.preventDefault(),Jn(0)))});var Cs=null;Hh.addEventListener("pointerdown",n=>{K.init(),K.resume(),N.touch=n.pointerType==="touch",Cs={x:n.clientX,y:n.clientY,t:Date.now()}});Hh.addEventListener("pointerup",n=>{if(!Cs||N.screen!=="run"||y.paused){Cs=null;return}let e=n.clientX-Cs.x,t=n.clientY-Cs.y,i=Date.now()-Cs.t;if(Cs=null,Math.abs(e)>40&&Math.abs(e)>Math.abs(t))return Jn(e>0?1:-1);if(t<-40)return Jn(0);if(i<500&&Math.abs(e)<15&&Math.abs(t)<15){let s=n.clientX<innerWidth/3?-1:n.clientX>innerWidth*2/3?1:0;Jn(s)}});var mp=performance.now(),_l=0,Uh=0,Nh=0,Oh=0,fn={fixed:!1,steps:1,auto:null,autoPlan:"",moment:"",finale:!1};function vl(n){requestAnimationFrame(vl);let e=Math.min(.05,(n-mp)/1e3);mp=n,fn.fixed&&(e=1/60),_l+=(n-(vl.p||n))/1e3,vl.p=n,Uh++,_l>1&&(St.fps=Uh/_l,_l=0,Uh=0,fn.fixed||(St.fps<45?++Nh>1&&(Nh=0,St.scale>.8?(St.scale=Math.max(.75,St.scale-.15),pa()):St.q>0&&hl(St.q-1)):Nh=0,St.fps>58&&St.q<2?++Oh>6&&(Oh=0,hl(St.q+1)):Oh=0)),y.slowT>0?(y.slowT-=e,y.timeScale=gp(y.timeScale,.3,1-Math.exp(-e*10))):y.timeScale=gp(y.timeScale,1,1-Math.exp(-e*4));let t=e*y.timeScale,i=fn.steps;for(let s=0;s<i;s++)fM(),ap(t),uM(t);op(t*i,e*i),Di.render(e)}var gp=(n,e,t)=>n+(e-n)*t;function uM(n){if(!R||R.ended||y.paused||y.mode!=="run"){y.mode!=="run"&&K.windOff();return}if(y.night>.5&&Math.random()<n*.8&&K.cricket(),R.stormOn&&R.n>0&&R.phase!==ee.gold&&R.phase!==ee.boss&&!y.ended&&!R.arriving&&!(R.esc&&R.esc.kind!=="storm")){y.storm=Math.min(1,y.storm+n*(R.esc?.05:.035)),y.storm>=1&&tM();let t=Math.round(y.storm*5);t!==R.sk&&(R.sk=t,dn())}if(K.wind(R.stormOn?y.storm:.1),_n.on){let t=x.z+(x.fall>0?6:2.6);_n.z=t>_n.z?t:Math.max(t,_n.z-n*18),Math.random()<n*2.5&&(K.creak(),Math.random()<.4&&K.thud()),!N.reduce&&Math.random()<n*3&&Yn(.12)}let e=$n();if(e&&e.G&&!e.quick&&!R.focus){let t=x.z-(e.z+lt/2),i=e.doors.find(s=>s.right);t>28&&t<34&&i&&x.lane===i.lane&&e.part===0&&!e.spec.shuffle&&(e.quick=1)}R.combo&&R.combo%5===0&&R.slowAt!==R.combo&&!N.reduce&&!R.focus&&(R.slowAt=R.combo,y.slowT=.9)}function fM(){if(!fn.auto||!y.on||y.paused||x.fall>0){if(fn.auto&&y.paused){let i=document.getElementById("howto");i&&(i.remove(),y.paused=!1)}return}let n=$n(),e=null;if(n&&n.z>x.z-40){let i=n.G,s=i?R&&R.n:0,r=fn.autoPlan[s]||"R",a=n.doors.find(o=>o.right);if(r==="W"&&!i.answered){let o=n.doors.find(l=>!l.right);e=o?o.lane:a.lane}else e=a?a.lane:1;y.wait&&Jn(0)}else{let i=y.chests.find(s=>!s.done&&s.z<x.z&&s.z>x.z-30&&s.c.right);if(i)e=i.lane;else{let s=y.orbs.find(r=>!r.got&&r.z<x.z-3&&r.z>x.z-26);s&&(e=s.x<-Tn/2?0:s.x>Tn/2?2:1)}}let t=y.rocks.find(i=>!i.hit&&i.z<x.z-1&&i.z>x.z-6&&Math.abs(i.x-x.x)<1.2);t&&!x.air&&t.z>x.z-4.4&&Jn(0),e!=null&&x.lock<0&&(e<x.lane?Jn(-1):e>x.lane&&Jn(1))}addEventListener("resize",()=>{Bn&&pa()});window.MD3={S:N,R:y,P:x,T:ee,V:St,AU:K,events:()=>Xd(),get RC(){return R},D:Ce,LE:ct,title:Hi,worlds:$h,levels:yp,startLevel:El,startFix:Ep,startDaily:Sp,startPlace:wp,meetNext:()=>N.meetNext&&N.meetNext(),auto(n,e){fn.auto=n,fn.autoPlan=e||""},fixed(n,e){fn.fixed=!!n,fn.steps=e||1},quality:n=>hl(n),ride(){y.ride=!0,R&&(R.combo=4,dn())},storm(n){y.storm=n},escape(){R&&(R.n=Math.max(R.n,Math.floor(R.total*.45)),R.total=Math.max(R.total,8))},moment(n){fn.moment=n||""},finale(){fn.finale=!0,R&&!R.arriving&&(R.src.next=()=>null,Pp())},wall:()=>$n(),doorPx:()=>lp(),rockHere:n=>xl(x.z-22,n??x.lane),chestsHere:()=>Ph(x.z-22,[{he:"\u05D1\u05B8\u05BC",right:!0},{he:"\u05D2\u05B8"},{he:"\u05D3\u05B8"}]),log:kn,lowres(n){St.scale=n?.3:Math.min(window.devicePixelRatio||1,1.25),pa()},screen:()=>N.screen,info:()=>JSON.stringify(Bn.info.render)};})();
