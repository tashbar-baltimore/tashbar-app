/* Midbar Dash (2.0), built by v2/games-src/midbar-dash/build.js (do not edit here). Includes three.js 0.160.0 (MIT, vendor/three-LICENSE.txt). */
(()=>{var Bc="160";var gp=0,kh=1,xp=2;var Io=1,Do=2,Ci=3,ji=0,Ln=1,Rt=2;var pi=0,Zi=1,Ht=2,Hh=3,Gh=4,_p=5,ms=100,vp=101,yp=102,Vh=103,Wh=104,Mp=200,bp=201,Ep=202,Sp=203,nc=204,ic=205,wp=206,Tp=207,Ap=208,Rp=209,Cp=210,Pp=211,Lp=212,Ip=213,Dp=214,Up=0,Np=1,Op=2,to=3,Fp=4,zp=5,Bp=6,kp=7,Uo=0,Hp=1,Gp=2,$i=0,Vp=1,Wp=2,Xp=3,qp=4,Yp=5,Zp=6;var mf=300,rr=301,ar=302,sc=303,rc=304,No=306,In=1e3,ii=1001,ac=1002,Sn=1003,Xh=1004;var bl=1005;var Gn=1006,$p=1007;var Hr=1008;var Ji=1009,Jp=1010,Kp=1011,kc=1012,gf=1013,qi=1014,Yi=1015,Fn=1016,xf=1017,_f=1018,_s=1020,jp=1021,si=1023,Qp=1024,em=1025,vs=1026,or=1027,tm=1028,vf=1029,nm=1030,yf=1031,Mf=1033,El=33776,Sl=33777,wl=33778,Tl=33779,qh=35840,Yh=35841,Zh=35842,$h=35843,bf=36196,Jh=37492,Kh=37496,jh=37808,Qh=37809,eu=37810,tu=37811,nu=37812,iu=37813,su=37814,ru=37815,au=37816,ou=37817,lu=37818,cu=37819,hu=37820,uu=37821,Al=36492,fu=36494,du=36495,im=36283,pu=36284,mu=36285,gu=36286;var no=2300,io=2301,Rl=2302,xu=2400,_u=2401,vu=2402;var Ef=3e3,ys=3001,sm=3200,Oo=3201,Fo=0,rm=1,Vn="",qt="srgb",Di="srgb-linear",Hc="display-p3",zo="display-p3-linear",so="linear",Mt="srgb",ro="rec709",ao="p3";var Us=7680;var yu=519,am=512,om=513,lm=514,Sf=515,cm=516,hm=517,um=518,fm=519,oc=35044;var Mu="300 es",lc=1035,Ii=2e3,oo=2001,Qi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Cl=Math.PI/180,cc=180/Math.PI;function Ki(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(pn[n&255]+pn[n>>8&255]+pn[n>>16&255]+pn[n>>24&255]+"-"+pn[e&255]+pn[e>>8&255]+"-"+pn[e>>16&15|64]+pn[e>>24&255]+"-"+pn[t&63|128]+pn[t>>8&255]+"-"+pn[t>>16&255]+pn[t>>24&255]+pn[i&255]+pn[i>>8&255]+pn[i>>16&255]+pn[i>>24&255]).toLowerCase()}function wn(n,e,t){return Math.max(e,Math.min(t,n))}function dm(n,e){return(n%e+e)%e}function Pl(n,e,t){return(1-t)*n+t*e}function bu(n){return(n&n-1)===0&&n!==0}function hc(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Li(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function gt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ve=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(wn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},rt=class n{constructor(e,t,i,s,r,o,a,l,h){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,h)}set(e,t,i,s,r,o,a,l,h){let c=this.elements;return c[0]=e,c[1]=s,c[2]=a,c[3]=t,c[4]=r,c[5]=l,c[6]=i,c[7]=o,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],h=i[1],c=i[4],f=i[7],u=i[2],p=i[5],x=i[8],v=s[0],d=s[3],m=s[6],M=s[1],_=s[4],w=s[7],I=s[2],C=s[5],P=s[8];return r[0]=o*v+a*M+l*I,r[3]=o*d+a*_+l*C,r[6]=o*m+a*w+l*P,r[1]=h*v+c*M+f*I,r[4]=h*d+c*_+f*C,r[7]=h*m+c*w+f*P,r[2]=u*v+p*M+x*I,r[5]=u*d+p*_+x*C,r[8]=u*m+p*w+x*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],h=e[7],c=e[8];return t*o*c-t*a*h-i*r*c+i*a*l+s*r*h-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],h=e[7],c=e[8],f=c*o-a*h,u=a*l-c*r,p=h*r-o*l,x=t*f+i*u+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/x;return e[0]=f*v,e[1]=(s*h-c*i)*v,e[2]=(a*i-s*o)*v,e[3]=u*v,e[4]=(c*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=p*v,e[7]=(i*l-h*t)*v,e[8]=(o*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),h=Math.sin(r);return this.set(i*l,i*h,-i*(l*o+h*a)+o+e,-s*h,s*l,-s*(-h*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ll.makeScale(e,t)),this}rotate(e){return this.premultiply(Ll.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ll.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ll=new rt;function wf(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function lo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function pm(){let n=lo("canvas");return n.style.display="block",n}var Eu={};function Br(n){n in Eu||(Eu[n]=!0,console.warn(n))}var Su=new rt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),wu=new rt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Ra={[Di]:{transfer:so,primaries:ro,toReference:n=>n,fromReference:n=>n},[qt]:{transfer:Mt,primaries:ro,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[zo]:{transfer:so,primaries:ao,toReference:n=>n.applyMatrix3(wu),fromReference:n=>n.applyMatrix3(Su)},[Hc]:{transfer:Mt,primaries:ao,toReference:n=>n.convertSRGBToLinear().applyMatrix3(wu),fromReference:n=>n.applyMatrix3(Su).convertLinearToSRGB()}},mm=new Set([Di,zo]),mt={enabled:!0,_workingColorSpace:Di,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!mm.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;let i=Ra[e].toReference,s=Ra[t].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return Ra[n].primaries},getTransfer:function(n){return n===Vn?so:Ra[n].transfer}};function ir(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Il(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ns,co=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ns===void 0&&(Ns=lo("canvas")),Ns.width=e.width,Ns.height=e.height;let i=Ns.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Ns}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=lo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ir(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ir(t[i]/255)*255):t[i]=ir(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},gm=0,ho=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=Ki(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Dl(s[o].image)):r.push(Dl(s[o]))}else r=Dl(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Dl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?co.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var xm=0,Wn=class n extends Qi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ii,s=ii,r=Gn,o=Hr,a=si,l=Ji,h=n.DEFAULT_ANISOTROPY,c=Vn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xm++}),this.uuid=Ki(),this.name="",this.source=new ho(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ve(0,0),this.repeat=new ve(1,1),this.center=new ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof c=="string"?this.colorSpace=c:(Br("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=c===ys?qt:Vn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==mf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case In:e.x=e.x-Math.floor(e.x);break;case ii:e.x=e.x<0?0:1;break;case ac:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case In:e.y=e.y-Math.floor(e.y);break;case ii:e.y=e.y<0?0:1;break;case ac:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Br("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===qt?ys:Ef}set encoding(e){Br("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===ys?qt:Vn}};Wn.DEFAULT_IMAGE=null;Wn.DEFAULT_MAPPING=mf;Wn.DEFAULT_ANISOTROPY=1;var At=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,h=l[0],c=l[4],f=l[8],u=l[1],p=l[5],x=l[9],v=l[2],d=l[6],m=l[10];if(Math.abs(c-u)<.01&&Math.abs(f-v)<.01&&Math.abs(x-d)<.01){if(Math.abs(c+u)<.1&&Math.abs(f+v)<.1&&Math.abs(x+d)<.1&&Math.abs(h+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(h+1)/2,w=(p+1)/2,I=(m+1)/2,C=(c+u)/4,P=(f+v)/4,F=(x+d)/4;return _>w&&_>I?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=C/i,r=P/i):w>I?w<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),i=C/s,r=F/s):I<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),i=P/r,s=F/r),this.set(i,s,r,t),this}let M=Math.sqrt((d-x)*(d-x)+(f-v)*(f-v)+(u-c)*(u-c));return Math.abs(M)<.001&&(M=1),this.x=(d-x)/M,this.y=(f-v)/M,this.z=(u-c)/M,this.w=Math.acos((h+p+m-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},uc=class extends Qi{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t);let s={width:e,height:t,depth:1};i.encoding!==void 0&&(Br("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===ys?qt:Vn),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new Wn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,t,i=1){(this.width!==e||this.height!==t||this.depth!==i)&&(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new ho(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},on=class extends uc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},uo=class extends Wn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fc=class extends Wn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var es=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],h=i[s+1],c=i[s+2],f=i[s+3],u=r[o+0],p=r[o+1],x=r[o+2],v=r[o+3];if(a===0){e[t+0]=l,e[t+1]=h,e[t+2]=c,e[t+3]=f;return}if(a===1){e[t+0]=u,e[t+1]=p,e[t+2]=x,e[t+3]=v;return}if(f!==v||l!==u||h!==p||c!==x){let d=1-a,m=l*u+h*p+c*x+f*v,M=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){let I=Math.sqrt(_),C=Math.atan2(I,m*M);d=Math.sin(d*C)/I,a=Math.sin(a*C)/I}let w=a*M;if(l=l*d+u*w,h=h*d+p*w,c=c*d+x*w,f=f*d+v*w,d===1-a){let I=1/Math.sqrt(l*l+h*h+c*c+f*f);l*=I,h*=I,c*=I,f*=I}}e[t]=l,e[t+1]=h,e[t+2]=c,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],h=i[s+2],c=i[s+3],f=r[o],u=r[o+1],p=r[o+2],x=r[o+3];return e[t]=a*x+c*f+l*p-h*u,e[t+1]=l*x+c*u+h*f-a*p,e[t+2]=h*x+c*p+a*u-l*f,e[t+3]=c*x-a*f-l*u-h*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,h=a(i/2),c=a(s/2),f=a(r/2),u=l(i/2),p=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=u*c*f+h*p*x,this._y=h*p*f-u*c*x,this._z=h*c*x+u*p*f,this._w=h*c*f-u*p*x;break;case"YXZ":this._x=u*c*f+h*p*x,this._y=h*p*f-u*c*x,this._z=h*c*x-u*p*f,this._w=h*c*f+u*p*x;break;case"ZXY":this._x=u*c*f-h*p*x,this._y=h*p*f+u*c*x,this._z=h*c*x+u*p*f,this._w=h*c*f-u*p*x;break;case"ZYX":this._x=u*c*f-h*p*x,this._y=h*p*f+u*c*x,this._z=h*c*x-u*p*f,this._w=h*c*f+u*p*x;break;case"YZX":this._x=u*c*f+h*p*x,this._y=h*p*f+u*c*x,this._z=h*c*x-u*p*f,this._w=h*c*f-u*p*x;break;case"XZY":this._x=u*c*f-h*p*x,this._y=h*p*f-u*c*x,this._z=h*c*x+u*p*f,this._w=h*c*f+u*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],h=t[2],c=t[6],f=t[10],u=i+a+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(c-l)*p,this._y=(r-h)*p,this._z=(o-s)*p}else if(i>a&&i>f){let p=2*Math.sqrt(1+i-a-f);this._w=(c-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+h)/p}else if(a>f){let p=2*Math.sqrt(1+a-i-f);this._w=(r-h)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+c)/p}else{let p=2*Math.sqrt(1+f-i-a);this._w=(o-s)/p,this._x=(r+h)/p,this._y=(l+c)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(wn(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,h=t._z,c=t._w;return this._x=i*c+o*a+s*h-r*l,this._y=s*c+o*l+r*a-i*h,this._z=r*c+o*h+i*l-s*a,this._w=o*c-i*a-s*l-r*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*i+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let h=Math.sqrt(l),c=Math.atan2(h,a),f=Math.sin((1-t)*c)/h,u=Math.sin(t*c)/h;return this._w=o*f+this._w*u,this._x=i*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(s),i*Math.sin(r),i*Math.cos(r),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Tu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Tu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,h=2*(o*s-a*i),c=2*(a*t-r*s),f=2*(r*i-o*t);return this.x=t+l*h+o*f-a*c,this.y=i+l*c+a*h-r*f,this.z=s+l*f+r*c-o*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ul.copy(this).projectOnVector(e),this.sub(Ul)}reflect(e){return this.sub(Ul.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(wn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(t),this.y=i*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ul=new L,Tu=new es,Ui=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ei.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ei.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ei.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ei):ei.fromBufferAttribute(r,o),ei.applyMatrix4(e.matrixWorld),this.expandByPoint(ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ca.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ca.copy(i.boundingBox)),Ca.applyMatrix4(e.matrixWorld),this.union(Ca)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,ei),ei.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Cr),Pa.subVectors(this.max,Cr),Os.subVectors(e.a,Cr),Fs.subVectors(e.b,Cr),zs.subVectors(e.c,Cr),Hi.subVectors(Fs,Os),Gi.subVectors(zs,Fs),hs.subVectors(Os,zs);let t=[0,-Hi.z,Hi.y,0,-Gi.z,Gi.y,0,-hs.z,hs.y,Hi.z,0,-Hi.x,Gi.z,0,-Gi.x,hs.z,0,-hs.x,-Hi.y,Hi.x,0,-Gi.y,Gi.x,0,-hs.y,hs.x,0];return!Nl(t,Os,Fs,zs,Pa)||(t=[1,0,0,0,1,0,0,0,1],!Nl(t,Os,Fs,zs,Pa))?!1:(La.crossVectors(Hi,Gi),t=[La.x,La.y,La.z],Nl(t,Os,Fs,zs,Pa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Si),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Si=[new L,new L,new L,new L,new L,new L,new L,new L],ei=new L,Ca=new Ui,Os=new L,Fs=new L,zs=new L,Hi=new L,Gi=new L,hs=new L,Cr=new L,Pa=new L,La=new L,us=new L;function Nl(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){us.fromArray(n,r);let a=s.x*Math.abs(us.x)+s.y*Math.abs(us.y)+s.z*Math.abs(us.z),l=e.dot(us),h=t.dot(us),c=i.dot(us);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>a)return!1}return!0}var _m=new Ui,Pr=new L,Ol=new L,Ms=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):_m.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Pr.subVectors(e,this.center);let t=Pr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Pr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ol.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Pr.copy(e.center).add(Ol)),this.expandByPoint(Pr.copy(e.center).sub(Ol))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},wi=new L,Fl=new L,Ia=new L,Vi=new L,zl=new L,Da=new L,Bl=new L,dc=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,wi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=wi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(wi.copy(this.origin).addScaledVector(this.direction,t),wi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Fl.copy(e).add(t).multiplyScalar(.5),Ia.copy(t).sub(e).normalize(),Vi.copy(this.origin).sub(Fl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ia),a=Vi.dot(this.direction),l=-Vi.dot(Ia),h=Vi.lengthSq(),c=Math.abs(1-o*o),f,u,p,x;if(c>0)if(f=o*l-a,u=o*a-l,x=r*c,f>=0)if(u>=-x)if(u<=x){let v=1/c;f*=v,u*=v,p=f*(f+o*u+2*a)+u*(o*f+u+2*l)+h}else u=r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+h;else u=-r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+h;else u<=-x?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+h):u<=x?(f=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+h):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+h);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Fl).addScaledVector(Ia,u),p}intersectSphere(e,t){wi.subVectors(e.center,this.origin);let i=wi.dot(this.direction),s=wi.dot(wi)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,h=1/this.direction.x,c=1/this.direction.y,f=1/this.direction.z,u=this.origin;return h>=0?(i=(e.min.x-u.x)*h,s=(e.max.x-u.x)*h):(i=(e.max.x-u.x)*h,s=(e.min.x-u.x)*h),c>=0?(r=(e.min.y-u.y)*c,o=(e.max.y-u.y)*c):(r=(e.max.y-u.y)*c,o=(e.min.y-u.y)*c),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(a=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,wi)!==null}intersectTriangle(e,t,i,s,r){zl.subVectors(t,e),Da.subVectors(i,e),Bl.crossVectors(zl,Da);let o=this.direction.dot(Bl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Vi.subVectors(this.origin,e);let l=a*this.direction.dot(Da.crossVectors(Vi,Da));if(l<0)return null;let h=a*this.direction.dot(zl.cross(Vi));if(h<0||l+h>o)return null;let c=-a*Vi.dot(Bl);return c<0?null:this.at(c/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Dt=class n{constructor(e,t,i,s,r,o,a,l,h,c,f,u,p,x,v,d){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,h,c,f,u,p,x,v,d)}set(e,t,i,s,r,o,a,l,h,c,f,u,p,x,v,d){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=h,m[6]=c,m[10]=f,m[14]=u,m[3]=p,m[7]=x,m[11]=v,m[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Bs.setFromMatrixColumn(e,0).length(),r=1/Bs.setFromMatrixColumn(e,1).length(),o=1/Bs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),h=Math.sin(s),c=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=o*c,p=o*f,x=a*c,v=a*f;t[0]=l*c,t[4]=-l*f,t[8]=h,t[1]=p+x*h,t[5]=u-v*h,t[9]=-a*l,t[2]=v-u*h,t[6]=x+p*h,t[10]=o*l}else if(e.order==="YXZ"){let u=l*c,p=l*f,x=h*c,v=h*f;t[0]=u+v*a,t[4]=x*a-p,t[8]=o*h,t[1]=o*f,t[5]=o*c,t[9]=-a,t[2]=p*a-x,t[6]=v+u*a,t[10]=o*l}else if(e.order==="ZXY"){let u=l*c,p=l*f,x=h*c,v=h*f;t[0]=u-v*a,t[4]=-o*f,t[8]=x+p*a,t[1]=p+x*a,t[5]=o*c,t[9]=v-u*a,t[2]=-o*h,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let u=o*c,p=o*f,x=a*c,v=a*f;t[0]=l*c,t[4]=x*h-p,t[8]=u*h+v,t[1]=l*f,t[5]=v*h+u,t[9]=p*h-x,t[2]=-h,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,p=o*h,x=a*l,v=a*h;t[0]=l*c,t[4]=v-u*f,t[8]=x*f+p,t[1]=f,t[5]=o*c,t[9]=-a*c,t[2]=-h*c,t[6]=p*f+x,t[10]=u-v*f}else if(e.order==="XZY"){let u=o*l,p=o*h,x=a*l,v=a*h;t[0]=l*c,t[4]=-f,t[8]=h*c,t[1]=u*f+v,t[5]=o*c,t[9]=p*f-x,t[2]=x*f-p,t[6]=a*c,t[10]=v*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(vm,e,ym)}lookAt(e,t,i){let s=this.elements;return Nn.subVectors(e,t),Nn.lengthSq()===0&&(Nn.z=1),Nn.normalize(),Wi.crossVectors(i,Nn),Wi.lengthSq()===0&&(Math.abs(i.z)===1?Nn.x+=1e-4:Nn.z+=1e-4,Nn.normalize(),Wi.crossVectors(i,Nn)),Wi.normalize(),Ua.crossVectors(Nn,Wi),s[0]=Wi.x,s[4]=Ua.x,s[8]=Nn.x,s[1]=Wi.y,s[5]=Ua.y,s[9]=Nn.y,s[2]=Wi.z,s[6]=Ua.z,s[10]=Nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],h=i[12],c=i[1],f=i[5],u=i[9],p=i[13],x=i[2],v=i[6],d=i[10],m=i[14],M=i[3],_=i[7],w=i[11],I=i[15],C=s[0],P=s[4],F=s[8],b=s[12],T=s[1],H=s[5],Y=s[9],ce=s[13],U=s[2],z=s[6],Z=s[10],te=s[14],Q=s[3],J=s[7],re=s[11],le=s[15];return r[0]=o*C+a*T+l*U+h*Q,r[4]=o*P+a*H+l*z+h*J,r[8]=o*F+a*Y+l*Z+h*re,r[12]=o*b+a*ce+l*te+h*le,r[1]=c*C+f*T+u*U+p*Q,r[5]=c*P+f*H+u*z+p*J,r[9]=c*F+f*Y+u*Z+p*re,r[13]=c*b+f*ce+u*te+p*le,r[2]=x*C+v*T+d*U+m*Q,r[6]=x*P+v*H+d*z+m*J,r[10]=x*F+v*Y+d*Z+m*re,r[14]=x*b+v*ce+d*te+m*le,r[3]=M*C+_*T+w*U+I*Q,r[7]=M*P+_*H+w*z+I*J,r[11]=M*F+_*Y+w*Z+I*re,r[15]=M*b+_*ce+w*te+I*le,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],h=e[13],c=e[2],f=e[6],u=e[10],p=e[14],x=e[3],v=e[7],d=e[11],m=e[15];return x*(+r*l*f-s*h*f-r*a*u+i*h*u+s*a*p-i*l*p)+v*(+t*l*p-t*h*u+r*o*u-s*o*p+s*h*c-r*l*c)+d*(+t*h*f-t*a*p-r*o*f+i*o*p+r*a*c-i*h*c)+m*(-s*a*c-t*l*f+t*a*u+s*o*f-i*o*u+i*l*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],h=e[7],c=e[8],f=e[9],u=e[10],p=e[11],x=e[12],v=e[13],d=e[14],m=e[15],M=f*d*h-v*u*h+v*l*p-a*d*p-f*l*m+a*u*m,_=x*u*h-c*d*h-x*l*p+o*d*p+c*l*m-o*u*m,w=c*v*h-x*f*h+x*a*p-o*v*p-c*a*m+o*f*m,I=x*f*l-c*v*l-x*a*u+o*v*u+c*a*d-o*f*d,C=t*M+i*_+s*w+r*I;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/C;return e[0]=M*P,e[1]=(v*u*r-f*d*r-v*s*p+i*d*p+f*s*m-i*u*m)*P,e[2]=(a*d*r-v*l*r+v*s*h-i*d*h-a*s*m+i*l*m)*P,e[3]=(f*l*r-a*u*r-f*s*h+i*u*h+a*s*p-i*l*p)*P,e[4]=_*P,e[5]=(c*d*r-x*u*r+x*s*p-t*d*p-c*s*m+t*u*m)*P,e[6]=(x*l*r-o*d*r-x*s*h+t*d*h+o*s*m-t*l*m)*P,e[7]=(o*u*r-c*l*r+c*s*h-t*u*h-o*s*p+t*l*p)*P,e[8]=w*P,e[9]=(x*f*r-c*v*r-x*i*p+t*v*p+c*i*m-t*f*m)*P,e[10]=(o*v*r-x*a*r+x*i*h-t*v*h-o*i*m+t*a*m)*P,e[11]=(c*a*r-o*f*r-c*i*h+t*f*h+o*i*p-t*a*p)*P,e[12]=I*P,e[13]=(c*v*s-x*f*s+x*i*u-t*v*u-c*i*d+t*f*d)*P,e[14]=(x*a*s-o*v*s-x*i*l+t*v*l+o*i*d-t*a*d)*P,e[15]=(o*f*s-c*a*s+c*i*l-t*f*l-o*i*u+t*a*u)*P,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,h=r*o,c=r*a;return this.set(h*o+i,h*a-s*l,h*l+s*a,0,h*a+s*l,c*a+i,c*l-s*o,0,h*l-s*a,c*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,h=r+r,c=o+o,f=a+a,u=r*h,p=r*c,x=r*f,v=o*c,d=o*f,m=a*f,M=l*h,_=l*c,w=l*f,I=i.x,C=i.y,P=i.z;return s[0]=(1-(v+m))*I,s[1]=(p+w)*I,s[2]=(x-_)*I,s[3]=0,s[4]=(p-w)*C,s[5]=(1-(u+m))*C,s[6]=(d+M)*C,s[7]=0,s[8]=(x+_)*P,s[9]=(d-M)*P,s[10]=(1-(u+v))*P,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Bs.set(s[0],s[1],s[2]).length(),o=Bs.set(s[4],s[5],s[6]).length(),a=Bs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ti.copy(this);let h=1/r,c=1/o,f=1/a;return ti.elements[0]*=h,ti.elements[1]*=h,ti.elements[2]*=h,ti.elements[4]*=c,ti.elements[5]*=c,ti.elements[6]*=c,ti.elements[8]*=f,ti.elements[9]*=f,ti.elements[10]*=f,t.setFromRotationMatrix(ti),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=Ii){let l=this.elements,h=2*r/(t-e),c=2*r/(i-s),f=(t+e)/(t-e),u=(i+s)/(i-s),p,x;if(a===Ii)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===oo)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=c,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Ii){let l=this.elements,h=1/(t-e),c=1/(i-s),f=1/(o-r),u=(t+e)*h,p=(i+s)*c,x,v;if(a===Ii)x=(o+r)*f,v=-2*f;else if(a===oo)x=r*f,v=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Bs=new L,ti=new Dt,vm=new L(0,0,0),ym=new L(1,1,1),Wi=new L,Ua=new L,Nn=new L,Au=new Dt,Ru=new es,fo=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],h=s[5],c=s[9],f=s[2],u=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(wn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-wn(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(wn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-wn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(wn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-wn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Au.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Au,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ru.setFromEuler(this),this.setFromQuaternion(Ru,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fo.DEFAULT_ORDER="XYZ";var po=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Mm=0,Cu=new L,ks=new es,Ti=new Dt,Na=new L,Lr=new L,bm=new L,Em=new es,Pu=new L(1,0,0),Lu=new L(0,1,0),Iu=new L(0,0,1),Sm={type:"added"},wm={type:"removed"},nn=class n extends Qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mm++}),this.uuid=Ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new L,t=new fo,i=new es,s=new L(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Dt},normalMatrix:{value:new rt}}),this.matrix=new Dt,this.matrixWorld=new Dt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new po,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ks.setFromAxisAngle(e,t),this.quaternion.multiply(ks),this}rotateOnWorldAxis(e,t){return ks.setFromAxisAngle(e,t),this.quaternion.premultiply(ks),this}rotateX(e){return this.rotateOnAxis(Pu,e)}rotateY(e){return this.rotateOnAxis(Lu,e)}rotateZ(e){return this.rotateOnAxis(Iu,e)}translateOnAxis(e,t){return Cu.copy(e).applyQuaternion(this.quaternion),this.position.add(Cu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Pu,e)}translateY(e){return this.translateOnAxis(Lu,e)}translateZ(e){return this.translateOnAxis(Iu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ti.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Na.copy(e):Na.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ti.lookAt(Lr,Na,this.up):Ti.lookAt(Na,Lr,this.up),this.quaternion.setFromRotationMatrix(Ti),s&&(Ti.extractRotation(s.matrixWorld),ks.setFromRotationMatrix(Ti),this.quaternion.premultiply(ks.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(Sm)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(wm)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ti.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ti.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ti),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lr,e,bm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lr,Em,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++){let r=t[i];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let f=l[h];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,h=this.material.length;l<h;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),h=o(e.textures),c=o(e.images),f=o(e.shapes),u=o(e.skeletons),p=o(e.animations),x=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),c.length>0&&(i.images=c),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),x.length>0&&(i.nodes=x)}return i.object=s,i;function o(a){let l=[];for(let h in a){let c=a[h];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};nn.DEFAULT_UP=new L(0,1,0);nn.DEFAULT_MATRIX_AUTO_UPDATE=!0;nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ni=new L,Ai=new L,kl=new L,Ri=new L,Hs=new L,Gs=new L,Du=new L,Hl=new L,Gl=new L,Vl=new L,Oa=!1,xs=class n{constructor(e=new L,t=new L,i=new L){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ni.subVectors(e,t),s.cross(ni);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){ni.subVectors(s,t),Ai.subVectors(i,t),kl.subVectors(e,t);let o=ni.dot(ni),a=ni.dot(Ai),l=ni.dot(kl),h=Ai.dot(Ai),c=Ai.dot(kl),f=o*h-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,p=(h*l-a*c)*u,x=(o*c-a*l)*u;return r.set(1-p-x,x,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ri)===null?!1:Ri.x>=0&&Ri.y>=0&&Ri.x+Ri.y<=1}static getUV(e,t,i,s,r,o,a,l){return Oa===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Oa=!0),this.getInterpolation(e,t,i,s,r,o,a,l)}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Ri)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ri.x),l.addScaledVector(o,Ri.y),l.addScaledVector(a,Ri.z),l)}static isFrontFacing(e,t,i,s){return ni.subVectors(i,t),Ai.subVectors(e,t),ni.cross(Ai).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ni.subVectors(this.c,this.b),Ai.subVectors(this.a,this.b),ni.cross(Ai).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,i,s,r){return Oa===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Oa=!0),n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Hs.subVectors(s,i),Gs.subVectors(r,i),Hl.subVectors(e,i);let l=Hs.dot(Hl),h=Gs.dot(Hl);if(l<=0&&h<=0)return t.copy(i);Gl.subVectors(e,s);let c=Hs.dot(Gl),f=Gs.dot(Gl);if(c>=0&&f<=c)return t.copy(s);let u=l*f-c*h;if(u<=0&&l>=0&&c<=0)return o=l/(l-c),t.copy(i).addScaledVector(Hs,o);Vl.subVectors(e,r);let p=Hs.dot(Vl),x=Gs.dot(Vl);if(x>=0&&p<=x)return t.copy(r);let v=p*h-l*x;if(v<=0&&h>=0&&x<=0)return a=h/(h-x),t.copy(i).addScaledVector(Gs,a);let d=c*x-p*f;if(d<=0&&f-c>=0&&p-x>=0)return Du.subVectors(r,s),a=(f-c)/(f-c+(p-x)),t.copy(s).addScaledVector(Du,a);let m=1/(d+v+u);return o=v*m,a=u*m,t.copy(i).addScaledVector(Hs,o).addScaledVector(Gs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Tf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xi={h:0,s:0,l:0},Fa={h:0,s:0,l:0};function Wl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var ee=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=mt.workingColorSpace){return this.r=e,this.g=t,this.b=i,mt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=mt.workingColorSpace){if(e=dm(e,1),t=wn(t,0,1),i=wn(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Wl(o,r,e+1/3),this.g=Wl(o,r,e),this.b=Wl(o,r,e-1/3)}return mt.toWorkingColorSpace(this,s),this}setStyle(e,t=qt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=qt){let i=Tf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ir(e.r),this.g=ir(e.g),this.b=ir(e.b),this}copyLinearToSRGB(e){return this.r=Il(e.r),this.g=Il(e.g),this.b=Il(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=qt){return mt.fromWorkingColorSpace(mn.copy(this),e),Math.round(wn(mn.r*255,0,255))*65536+Math.round(wn(mn.g*255,0,255))*256+Math.round(wn(mn.b*255,0,255))}getHexString(e=qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.fromWorkingColorSpace(mn.copy(this),t);let i=mn.r,s=mn.g,r=mn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,h,c=(a+o)/2;if(a===o)l=0,h=0;else{let f=o-a;switch(h=c<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return e.h=l,e.s=h,e.l=c,e}getRGB(e,t=mt.workingColorSpace){return mt.fromWorkingColorSpace(mn.copy(this),t),e.r=mn.r,e.g=mn.g,e.b=mn.b,e}getStyle(e=qt){mt.fromWorkingColorSpace(mn.copy(this),e);let t=mn.r,i=mn.g,s=mn.b;return e!==qt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Xi),this.setHSL(Xi.h+e,Xi.s+t,Xi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Xi),e.getHSL(Fa);let i=Pl(Xi.h,Fa.h,t),s=Pl(Xi.s,Fa.s,t),r=Pl(Xi.l,Fa.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mn=new ee;ee.NAMES=Tf;var Tm=0,mi=class extends Qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tm++}),this.uuid=Ki(),this.name="",this.type="Material",this.blending=Zi,this.side=ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nc,this.blendDst=ic,this.blendEquation=ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ee(0,0,0),this.blendAlpha=0,this.depthFunc=to,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Us,this.stencilZFail=Us,this.stencilZPass=Us,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Zi&&(i.blending=this.blending),this.side!==ji&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==nc&&(i.blendSrc=this.blendSrc),this.blendDst!==ic&&(i.blendDst=this.blendDst),this.blendEquation!==ms&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==to&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==yu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Us&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Us&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Us&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},dt=class extends mi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Uo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Vt=new L,za=new ve,Yt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=oc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Yi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)za.fromBufferAttribute(this,t),za.applyMatrix3(e),this.setXY(t,za.x,za.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix3(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix4(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyNormalMatrix(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.transformDirection(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Li(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=gt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Li(t,this.array)),t}setX(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Li(t,this.array)),t}setY(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Li(t,this.array)),t}setZ(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Li(t,this.array)),t}setW(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),i=gt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),i=gt(i,this.array),s=gt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),i=gt(i,this.array),s=gt(s,this.array),r=gt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==oc&&(e.usage=this.usage),e}};var mo=class extends Yt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var go=class extends Yt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ot=class extends Yt{constructor(e,t,i){super(new Float32Array(e),t,i)}};var Am=0,Hn=new Dt,Xl=new nn,Vs=new L,On=new Ui,Ir=new Ui,tn=new L,Ft=class n extends Qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=Ki(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(wf(e)?go:mo)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new rt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Hn.makeRotationFromQuaternion(e),this.applyMatrix4(Hn),this}rotateX(e){return Hn.makeRotationX(e),this.applyMatrix4(Hn),this}rotateY(e){return Hn.makeRotationY(e),this.applyMatrix4(Hn),this}rotateZ(e){return Hn.makeRotationZ(e),this.applyMatrix4(Hn),this}translate(e,t,i){return Hn.makeTranslation(e,t,i),this.applyMatrix4(Hn),this}scale(e,t,i){return Hn.makeScale(e,t,i),this.applyMatrix4(Hn),this}lookAt(e){return Xl.lookAt(e),Xl.updateMatrix(),this.applyMatrix4(Xl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vs).negate(),this.translate(Vs.x,Vs.y,Vs.z),this}setFromPoints(e){let t=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new ot(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ui);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];On.setFromBufferAttribute(r),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,On.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ms);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new L,1/0);return}if(e){let i=this.boundingSphere.center;if(On.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Ir.setFromBufferAttribute(a),this.morphTargetsRelative?(tn.addVectors(On.min,Ir.min),On.expandByPoint(tn),tn.addVectors(On.max,Ir.max),On.expandByPoint(tn)):(On.expandByPoint(Ir.min),On.expandByPoint(Ir.max))}On.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)tn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(tn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let h=0,c=a.count;h<c;h++)tn.fromBufferAttribute(a,h),l&&(Vs.fromBufferAttribute(e,h),tn.add(Vs)),s=Math.max(s,i.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.array,s=t.position.array,r=t.normal.array,o=t.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Yt(new Float32Array(4*a),4));let l=this.getAttribute("tangent").array,h=[],c=[];for(let T=0;T<a;T++)h[T]=new L,c[T]=new L;let f=new L,u=new L,p=new L,x=new ve,v=new ve,d=new ve,m=new L,M=new L;function _(T,H,Y){f.fromArray(s,T*3),u.fromArray(s,H*3),p.fromArray(s,Y*3),x.fromArray(o,T*2),v.fromArray(o,H*2),d.fromArray(o,Y*2),u.sub(f),p.sub(f),v.sub(x),d.sub(x);let ce=1/(v.x*d.y-d.x*v.y);isFinite(ce)&&(m.copy(u).multiplyScalar(d.y).addScaledVector(p,-v.y).multiplyScalar(ce),M.copy(p).multiplyScalar(v.x).addScaledVector(u,-d.x).multiplyScalar(ce),h[T].add(m),h[H].add(m),h[Y].add(m),c[T].add(M),c[H].add(M),c[Y].add(M))}let w=this.groups;w.length===0&&(w=[{start:0,count:i.length}]);for(let T=0,H=w.length;T<H;++T){let Y=w[T],ce=Y.start,U=Y.count;for(let z=ce,Z=ce+U;z<Z;z+=3)_(i[z+0],i[z+1],i[z+2])}let I=new L,C=new L,P=new L,F=new L;function b(T){P.fromArray(r,T*3),F.copy(P);let H=h[T];I.copy(H),I.sub(P.multiplyScalar(P.dot(H))).normalize(),C.crossVectors(F,H);let ce=C.dot(c[T])<0?-1:1;l[T*4]=I.x,l[T*4+1]=I.y,l[T*4+2]=I.z,l[T*4+3]=ce}for(let T=0,H=w.length;T<H;++T){let Y=w[T],ce=Y.start,U=Y.count;for(let z=ce,Z=ce+U;z<Z;z+=3)b(i[z+0]),b(i[z+1]),b(i[z+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Yt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let s=new L,r=new L,o=new L,a=new L,l=new L,h=new L,c=new L,f=new L;if(e)for(let u=0,p=e.count;u<p;u+=3){let x=e.getX(u+0),v=e.getX(u+1),d=e.getX(u+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,d),c.subVectors(o,r),f.subVectors(s,r),c.cross(f),a.fromBufferAttribute(i,x),l.fromBufferAttribute(i,v),h.fromBufferAttribute(i,d),a.add(c),l.add(c),h.add(c),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(d,h.x,h.y,h.z)}else for(let u=0,p=t.count;u<p;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),c.subVectors(o,r),f.subVectors(s,r),c.cross(f),i.setXYZ(u+0,c.x,c.y,c.z),i.setXYZ(u+1,c.x,c.y,c.z),i.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)tn.fromBufferAttribute(e,t),tn.normalize(),e.setXYZ(t,tn.x,tn.y,tn.z)}toNonIndexed(){function e(a,l){let h=a.array,c=a.itemSize,f=a.normalized,u=new h.constructor(l.length*c),p=0,x=0;for(let v=0,d=l.length;v<d;v++){a.isInterleavedBufferAttribute?p=l[v]*a.data.stride+a.offset:p=l[v]*c;for(let m=0;m<c;m++)u[x++]=h[p++]}return new Yt(u,c,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],h=e(l,i);t.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let l=[],h=r[a];for(let c=0,f=h.length;c<f;c++){let u=h[c],p=e(u,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let h=o[a];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let h=i[l];e.data.attributes[l]=h.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let f=0,u=h.length;f<u;f++){let p=h[f];c.push(p.toJSON(e.data))}c.length>0&&(s[l]=c,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let h in s){let c=s[h];this.setAttribute(h,c.clone(t))}let r=e.morphAttributes;for(let h in r){let c=[],f=r[h];for(let u=0,p=f.length;u<p;u++)c.push(f[u].clone(t));this.morphAttributes[h]=c}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let h=0,c=o.length;h<c;h++){let f=o[h];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Uu=new Dt,fs=new dc,Ba=new Ms,Nu=new L,Ws=new L,Xs=new L,qs=new L,ql=new L,ka=new L,Ha=new ve,Ga=new ve,Va=new ve,Ou=new L,Fu=new L,zu=new L,Wa=new L,Xa=new L,fe=class extends nn{constructor(e=new Ft,t=new dt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){ka.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let c=a[l],f=r[l];c!==0&&(ql.fromBufferAttribute(f,e),o?ka.addScaledVector(ql,c):ka.addScaledVector(ql.sub(t),c))}t.add(ka)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ba.copy(i.boundingSphere),Ba.applyMatrix4(r),fs.copy(e.ray).recast(e.near),!(Ba.containsPoint(fs.origin)===!1&&(fs.intersectSphere(Ba,Nu)===null||fs.origin.distanceToSquared(Nu)>(e.far-e.near)**2))&&(Uu.copy(r).invert(),fs.copy(e.ray).applyMatrix4(Uu),!(i.boundingBox!==null&&fs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,fs)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,v=u.length;x<v;x++){let d=u[x],m=o[d.materialIndex],M=Math.max(d.start,p.start),_=Math.min(a.count,Math.min(d.start+d.count,p.start+p.count));for(let w=M,I=_;w<I;w+=3){let C=a.getX(w),P=a.getX(w+1),F=a.getX(w+2);s=qa(this,m,e,i,h,c,f,C,P,F),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let x=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let d=x,m=v;d<m;d+=3){let M=a.getX(d),_=a.getX(d+1),w=a.getX(d+2);s=qa(this,o,e,i,h,c,f,M,_,w),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,v=u.length;x<v;x++){let d=u[x],m=o[d.materialIndex],M=Math.max(d.start,p.start),_=Math.min(l.count,Math.min(d.start+d.count,p.start+p.count));for(let w=M,I=_;w<I;w+=3){let C=w,P=w+1,F=w+2;s=qa(this,m,e,i,h,c,f,C,P,F),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let x=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let d=x,m=v;d<m;d+=3){let M=d,_=d+1,w=d+2;s=qa(this,o,e,i,h,c,f,M,_,w),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}}};function Rm(n,e,t,i,s,r,o,a){let l;if(e.side===Ln?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===ji,a),l===null)return null;Xa.copy(a),Xa.applyMatrix4(n.matrixWorld);let h=t.ray.origin.distanceTo(Xa);return h<t.near||h>t.far?null:{distance:h,point:Xa.clone(),object:n}}function qa(n,e,t,i,s,r,o,a,l,h){n.getVertexPosition(a,Ws),n.getVertexPosition(l,Xs),n.getVertexPosition(h,qs);let c=Rm(n,e,t,i,Ws,Xs,qs,Wa);if(c){s&&(Ha.fromBufferAttribute(s,a),Ga.fromBufferAttribute(s,l),Va.fromBufferAttribute(s,h),c.uv=xs.getInterpolation(Wa,Ws,Xs,qs,Ha,Ga,Va,new ve)),r&&(Ha.fromBufferAttribute(r,a),Ga.fromBufferAttribute(r,l),Va.fromBufferAttribute(r,h),c.uv1=xs.getInterpolation(Wa,Ws,Xs,qs,Ha,Ga,Va,new ve),c.uv2=c.uv1),o&&(Ou.fromBufferAttribute(o,a),Fu.fromBufferAttribute(o,l),zu.fromBufferAttribute(o,h),c.normal=xs.getInterpolation(Wa,Ws,Xs,qs,Ou,Fu,zu,new L),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let f={a,b:l,c:h,normal:new L,materialIndex:0};xs.getNormal(Ws,Xs,qs,f.normal),c.face=f}return c}var bt=class n extends Ft{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],h=[],c=[],f=[],u=0,p=0;x("z","y","x",-1,-1,i,t,e,o,r,0),x("z","y","x",1,-1,i,t,-e,o,r,1),x("x","z","y",1,1,e,i,t,s,o,2),x("x","z","y",1,-1,e,i,-t,s,o,3),x("x","y","z",1,-1,e,t,i,s,r,4),x("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ot(h,3)),this.setAttribute("normal",new ot(c,3)),this.setAttribute("uv",new ot(f,2));function x(v,d,m,M,_,w,I,C,P,F,b){let T=w/P,H=I/F,Y=w/2,ce=I/2,U=C/2,z=P+1,Z=F+1,te=0,Q=0,J=new L;for(let re=0;re<Z;re++){let le=re*H-ce;for(let Me=0;Me<z;Me++){let q=Me*T-Y;J[v]=q*M,J[d]=le*_,J[m]=U,h.push(J.x,J.y,J.z),J[v]=0,J[d]=0,J[m]=C>0?1:-1,c.push(J.x,J.y,J.z),f.push(Me/P),f.push(1-re/F),te+=1}}for(let re=0;re<F;re++)for(let le=0;le<P;le++){let Me=u+le+z*re,q=u+le+z*(re+1),ne=u+(le+1)+z*(re+1),_e=u+(le+1)+z*re;l.push(Me,q,_e),l.push(q,ne,_e),Q+=6}a.addGroup(p,Q,b),p+=Q,u+=te}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function lr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function En(n){let e={};for(let t=0;t<n.length;t++){let i=lr(n[t]);for(let s in i)e[s]=i[s]}return e}function Cm(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Af(n){return n.getRenderTarget()===null?n.outputColorSpace:mt.workingColorSpace}var dr={clone:lr,merge:En},Pm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Zt=class extends mi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pm,this.fragmentShader=Lm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=lr(e.uniforms),this.uniformsGroups=Cm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},xo=class extends nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Dt,this.projectionMatrix=new Dt,this.projectionMatrixInverse=new Dt,this.coordinateSystem=Ii}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},gn=class extends xo{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=cc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Cl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return cc*2*Math.atan(Math.tan(Cl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Cl*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/h,s*=o.width/l,i*=o.height/h}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ys=-90,Zs=1,pc=class extends nn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new gn(Ys,Zs,e,t);s.layers=this.layers,this.add(s);let r=new gn(Ys,Zs,e,t);r.layers=this.layers,this.add(r);let o=new gn(Ys,Zs,e,t);o.layers=this.layers,this.add(o);let a=new gn(Ys,Zs,e,t);a.layers=this.layers,this.add(a);let l=new gn(Ys,Zs,e,t);l.layers=this.layers,this.add(l);let h=new gn(Ys,Zs,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let h of t)this.remove(h);if(e===Ii)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===oo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,h,c]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,h),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,s),e.render(t,c),e.setRenderTarget(f,u,p),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},_o=class extends Wn{constructor(e,t,i,s,r,o,a,l,h,c){e=e!==void 0?e:[],t=t!==void 0?t:rr,super(e,t,i,s,r,o,a,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},mc=class extends on{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];t.encoding!==void 0&&(Br("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===ys?qt:Vn),this.texture=new _o(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Gn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new bt(5,5,5),r=new Zt({name:"CubemapFromEquirect",uniforms:lr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ln,blending:pi});r.uniforms.tEquirect.value=t;let o=new fe(s,r),a=t.minFilter;return t.minFilter===Hr&&(t.minFilter=Gn),new pc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Yl=new L,Im=new L,Dm=new rt,Pi=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Yl.subVectors(i,t).cross(Im.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Yl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Dm.getNormalMatrix(e),s=this.coplanarPoint(Yl).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ds=new Ms,Ya=new L,Gr=class{constructor(e=new Pi,t=new Pi,i=new Pi,s=new Pi,r=new Pi,o=new Pi){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ii){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],h=s[4],c=s[5],f=s[6],u=s[7],p=s[8],x=s[9],v=s[10],d=s[11],m=s[12],M=s[13],_=s[14],w=s[15];if(i[0].setComponents(l-r,u-h,d-p,w-m).normalize(),i[1].setComponents(l+r,u+h,d+p,w+m).normalize(),i[2].setComponents(l+o,u+c,d+x,w+M).normalize(),i[3].setComponents(l-o,u-c,d-x,w-M).normalize(),i[4].setComponents(l-a,u-f,d-v,w-_).normalize(),t===Ii)i[5].setComponents(l+a,u+f,d+v,w+_).normalize();else if(t===oo)i[5].setComponents(a,f,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ds.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ds.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ds)}intersectsSprite(e){return ds.center.set(0,0,0),ds.radius=.7071067811865476,ds.applyMatrix4(e.matrixWorld),this.intersectsSphere(ds)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Ya.x=s.normal.x>0?e.max.x:e.min.x,Ya.y=s.normal.y>0?e.max.y:e.min.y,Ya.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ya)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Rf(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Um(n,e){let t=e.isWebGL2,i=new WeakMap;function s(h,c){let f=h.array,u=h.usage,p=f.byteLength,x=n.createBuffer();n.bindBuffer(c,x),n.bufferData(c,f,u),h.onUploadCallback();let v;if(f instanceof Float32Array)v=n.FLOAT;else if(f instanceof Uint16Array)if(h.isFloat16BufferAttribute)if(t)v=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else v=n.UNSIGNED_SHORT;else if(f instanceof Int16Array)v=n.SHORT;else if(f instanceof Uint32Array)v=n.UNSIGNED_INT;else if(f instanceof Int32Array)v=n.INT;else if(f instanceof Int8Array)v=n.BYTE;else if(f instanceof Uint8Array)v=n.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)v=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:x,type:v,bytesPerElement:f.BYTES_PER_ELEMENT,version:h.version,size:p}}function r(h,c,f){let u=c.array,p=c._updateRange,x=c.updateRanges;if(n.bindBuffer(f,h),p.count===-1&&x.length===0&&n.bufferSubData(f,0,u),x.length!==0){for(let v=0,d=x.length;v<d;v++){let m=x[v];t?n.bufferSubData(f,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count):n.bufferSubData(f,m.start*u.BYTES_PER_ELEMENT,u.subarray(m.start,m.start+m.count))}c.clearUpdateRanges()}p.count!==-1&&(t?n.bufferSubData(f,p.offset*u.BYTES_PER_ELEMENT,u,p.offset,p.count):n.bufferSubData(f,p.offset*u.BYTES_PER_ELEMENT,u.subarray(p.offset,p.offset+p.count)),p.count=-1),c.onUploadCallback()}function o(h){return h.isInterleavedBufferAttribute&&(h=h.data),i.get(h)}function a(h){h.isInterleavedBufferAttribute&&(h=h.data);let c=i.get(h);c&&(n.deleteBuffer(c.buffer),i.delete(h))}function l(h,c){if(h.isGLBufferAttribute){let u=i.get(h);(!u||u.version<h.version)&&i.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}h.isInterleavedBufferAttribute&&(h=h.data);let f=i.get(h);if(f===void 0)i.set(h,s(h,c));else if(f.version<h.version){if(f.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(f.buffer,h,c),f.version=h.version}}return{get:o,remove:a,update:l}}var xt=class n extends Ft{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),h=a+1,c=l+1,f=e/a,u=t/l,p=[],x=[],v=[],d=[];for(let m=0;m<c;m++){let M=m*u-o;for(let _=0;_<h;_++){let w=_*f-r;x.push(w,-M,0),v.push(0,0,1),d.push(_/a),d.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<a;M++){let _=M+h*m,w=M+h*(m+1),I=M+1+h*(m+1),C=M+1+h*m;p.push(_,w,C),p.push(w,I,C)}this.setIndex(p),this.setAttribute("position",new ot(x,3)),this.setAttribute("normal",new ot(v,3)),this.setAttribute("uv",new ot(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Nm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Om=`#ifdef USE_ALPHAHASH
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
#endif`,Fm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bm=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,km=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hm=`#ifdef USE_AOMAP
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
#endif`,Gm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vm=`#ifdef USE_BATCHING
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
#endif`,Wm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Xm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ym=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zm=`#ifdef USE_IRIDESCENCE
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
#endif`,$m=`#ifdef USE_BUMPMAP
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
#endif`,Jm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Km=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,e0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,t0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,n0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,i0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,s0=`#define PI 3.141592653589793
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
} // validated`,r0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,a0=`vec3 transformedNormal = objectNormal;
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
#endif`,o0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,l0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,c0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,h0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,u0="gl_FragColor = linearToOutputTexel( gl_FragColor );",f0=`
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
}`,d0=`#ifdef USE_ENVMAP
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
#endif`,p0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,m0=`#ifdef USE_ENVMAP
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
#endif`,g0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,x0=`#ifdef USE_ENVMAP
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
#endif`,_0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,v0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,y0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,M0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,b0=`#ifdef USE_GRADIENTMAP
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
}`,E0=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,S0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,w0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,T0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,A0=`uniform bool receiveShadow;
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
#endif`,R0=`#ifdef USE_ENVMAP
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
#endif`,C0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,P0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,L0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,I0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,D0=`PhysicalMaterial material;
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
#endif`,U0=`struct PhysicalMaterial {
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
}`,N0=`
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
#endif`,O0=`#if defined( RE_IndirectDiffuse )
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
#endif`,F0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,z0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,B0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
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
#endif`,H0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,G0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,V0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,W0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,X0=`#if defined( USE_POINTS_UV )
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
#endif`,q0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Y0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Z0=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$0=`#ifdef USE_MORPHNORMALS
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
#endif`,J0=`#ifdef USE_MORPHTARGETS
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
#endif`,K0=`#ifdef USE_MORPHTARGETS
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
#endif`,j0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Q0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,eg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ng=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ig=`#ifdef USE_NORMALMAP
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
#endif`,sg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ag=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,og=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,hg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ug=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,fg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,pg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_g=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vg=`float getShadowMask() {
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
}`,yg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Mg=`#ifdef USE_SKINNING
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
#endif`,bg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Eg=`#ifdef USE_SKINNING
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
#endif`,Sg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Tg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ag=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Rg=`#ifdef USE_TRANSMISSION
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
#endif`,Cg=`#ifdef USE_TRANSMISSION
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
#endif`,Pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ug=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ng=`uniform sampler2D t2D;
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
}`,Og=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Bg=`uniform samplerCube tCube;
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
}`,Hg=`#if DEPTH_PACKING == 3200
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
}`,Gg=`#define DISTANCE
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
}`,Vg=`#define DISTANCE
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
}`,Wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Xg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qg=`uniform float scale;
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
}`,Yg=`uniform vec3 diffuse;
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
}`,Zg=`#include <common>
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
}`,$g=`uniform vec3 diffuse;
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
}`,Jg=`#define LAMBERT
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
}`,Kg=`#define LAMBERT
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
}`,jg=`#define MATCAP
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
}`,Qg=`#define MATCAP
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
}`,ex=`#define NORMAL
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
}`,tx=`#define NORMAL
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
}`,nx=`#define PHONG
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
}`,ix=`#define PHONG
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
}`,sx=`#define STANDARD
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
}`,rx=`#define STANDARD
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
}`,ax=`#define TOON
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
}`,ox=`#define TOON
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
}`,lx=`uniform float size;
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
}`,cx=`uniform vec3 diffuse;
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
}`,hx=`#include <common>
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
}`,ux=`uniform vec3 color;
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
}`,dx=`uniform vec3 diffuse;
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
}`,Qe={alphahash_fragment:Nm,alphahash_pars_fragment:Om,alphamap_fragment:Fm,alphamap_pars_fragment:zm,alphatest_fragment:Bm,alphatest_pars_fragment:km,aomap_fragment:Hm,aomap_pars_fragment:Gm,batching_pars_vertex:Vm,batching_vertex:Wm,begin_vertex:Xm,beginnormal_vertex:qm,bsdfs:Ym,iridescence_fragment:Zm,bumpmap_pars_fragment:$m,clipping_planes_fragment:Jm,clipping_planes_pars_fragment:Km,clipping_planes_pars_vertex:jm,clipping_planes_vertex:Qm,color_fragment:e0,color_pars_fragment:t0,color_pars_vertex:n0,color_vertex:i0,common:s0,cube_uv_reflection_fragment:r0,defaultnormal_vertex:a0,displacementmap_pars_vertex:o0,displacementmap_vertex:l0,emissivemap_fragment:c0,emissivemap_pars_fragment:h0,colorspace_fragment:u0,colorspace_pars_fragment:f0,envmap_fragment:d0,envmap_common_pars_fragment:p0,envmap_pars_fragment:m0,envmap_pars_vertex:g0,envmap_physical_pars_fragment:R0,envmap_vertex:x0,fog_vertex:_0,fog_pars_vertex:v0,fog_fragment:y0,fog_pars_fragment:M0,gradientmap_pars_fragment:b0,lightmap_fragment:E0,lightmap_pars_fragment:S0,lights_lambert_fragment:w0,lights_lambert_pars_fragment:T0,lights_pars_begin:A0,lights_toon_fragment:C0,lights_toon_pars_fragment:P0,lights_phong_fragment:L0,lights_phong_pars_fragment:I0,lights_physical_fragment:D0,lights_physical_pars_fragment:U0,lights_fragment_begin:N0,lights_fragment_maps:O0,lights_fragment_end:F0,logdepthbuf_fragment:z0,logdepthbuf_pars_fragment:B0,logdepthbuf_pars_vertex:k0,logdepthbuf_vertex:H0,map_fragment:G0,map_pars_fragment:V0,map_particle_fragment:W0,map_particle_pars_fragment:X0,metalnessmap_fragment:q0,metalnessmap_pars_fragment:Y0,morphcolor_vertex:Z0,morphnormal_vertex:$0,morphtarget_pars_vertex:J0,morphtarget_vertex:K0,normal_fragment_begin:j0,normal_fragment_maps:Q0,normal_pars_fragment:eg,normal_pars_vertex:tg,normal_vertex:ng,normalmap_pars_fragment:ig,clearcoat_normal_fragment_begin:sg,clearcoat_normal_fragment_maps:rg,clearcoat_pars_fragment:ag,iridescence_pars_fragment:og,opaque_fragment:lg,packing:cg,premultiplied_alpha_fragment:hg,project_vertex:ug,dithering_fragment:fg,dithering_pars_fragment:dg,roughnessmap_fragment:pg,roughnessmap_pars_fragment:mg,shadowmap_pars_fragment:gg,shadowmap_pars_vertex:xg,shadowmap_vertex:_g,shadowmask_pars_fragment:vg,skinbase_vertex:yg,skinning_pars_vertex:Mg,skinning_vertex:bg,skinnormal_vertex:Eg,specularmap_fragment:Sg,specularmap_pars_fragment:wg,tonemapping_fragment:Tg,tonemapping_pars_fragment:Ag,transmission_fragment:Rg,transmission_pars_fragment:Cg,uv_pars_fragment:Pg,uv_pars_vertex:Lg,uv_vertex:Ig,worldpos_vertex:Dg,background_vert:Ug,background_frag:Ng,backgroundCube_vert:Og,backgroundCube_frag:Fg,cube_vert:zg,cube_frag:Bg,depth_vert:kg,depth_frag:Hg,distanceRGBA_vert:Gg,distanceRGBA_frag:Vg,equirect_vert:Wg,equirect_frag:Xg,linedashed_vert:qg,linedashed_frag:Yg,meshbasic_vert:Zg,meshbasic_frag:$g,meshlambert_vert:Jg,meshlambert_frag:Kg,meshmatcap_vert:jg,meshmatcap_frag:Qg,meshnormal_vert:ex,meshnormal_frag:tx,meshphong_vert:nx,meshphong_frag:ix,meshphysical_vert:sx,meshphysical_frag:rx,meshtoon_vert:ax,meshtoon_frag:ox,points_vert:lx,points_frag:cx,shadow_vert:hx,shadow_frag:ux,sprite_vert:fx,sprite_frag:dx},ue={common:{diffuse:{value:new ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new ee(16777215)},opacity:{value:1},center:{value:new ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},di={basic:{uniforms:En([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:En([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new ee(0)}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:En([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new ee(0)},specular:{value:new ee(1118481)},shininess:{value:30}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:En([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:En([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new ee(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:En([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:En([ue.points,ue.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:En([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:En([ue.common,ue.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:En([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:En([ue.sprite,ue.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distanceRGBA:{uniforms:En([ue.common,ue.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distanceRGBA_vert,fragmentShader:Qe.distanceRGBA_frag},shadow:{uniforms:En([ue.lights,ue.fog,{color:{value:new ee(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};di.physical={uniforms:En([di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new ee(0)},specularColor:{value:new ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};var Za={r:0,b:0,g:0};function px(n,e,t,i,s,r,o){let a=new ee(0),l=r===!0?0:1,h,c,f=null,u=0,p=null;function x(d,m){let M=!1,_=m.isScene===!0?m.background:null;_&&_.isTexture&&(_=(m.backgroundBlurriness>0?t:e).get(_)),_===null?v(a,l):_&&_.isColor&&(v(_,1),M=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||M)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),_&&(_.isCubeTexture||_.mapping===No)?(c===void 0&&(c=new fe(new bt(1,1,1),new Zt({name:"BackgroundCubeMaterial",uniforms:lr(di.backgroundCube.uniforms),vertexShader:di.backgroundCube.vertexShader,fragmentShader:di.backgroundCube.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(I,C,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=mt.getTransfer(_.colorSpace)!==Mt,(f!==_||u!==_.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,f=_,u=_.version,p=n.toneMapping),c.layers.enableAll(),d.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(h===void 0&&(h=new fe(new xt(2,2),new Zt({name:"BackgroundMaterial",uniforms:lr(di.background.uniforms),vertexShader:di.background.vertexShader,fragmentShader:di.background.fragmentShader,side:ji,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=_,h.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,h.material.toneMapped=mt.getTransfer(_.colorSpace)!==Mt,_.matrixAutoUpdate===!0&&_.updateMatrix(),h.material.uniforms.uvTransform.value.copy(_.matrix),(f!==_||u!==_.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,f=_,u=_.version,p=n.toneMapping),h.layers.enableAll(),d.unshift(h,h.geometry,h.material,0,0,null))}function v(d,m){d.getRGB(Za,Af(n)),i.buffers.color.setClear(Za.r,Za.g,Za.b,m,o)}return{getClearColor:function(){return a},setClearColor:function(d,m=1){a.set(d),l=m,v(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(d){l=d,v(a,l)},render:x}}function mx(n,e,t,i){let s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:e.get("OES_vertex_array_object"),o=i.isWebGL2||r!==null,a={},l=d(null),h=l,c=!1;function f(U,z,Z,te,Q){let J=!1;if(o){let re=v(te,Z,z);h!==re&&(h=re,p(h.object)),J=m(U,te,Z,Q),J&&M(U,te,Z,Q)}else{let re=z.wireframe===!0;(h.geometry!==te.id||h.program!==Z.id||h.wireframe!==re)&&(h.geometry=te.id,h.program=Z.id,h.wireframe=re,J=!0)}Q!==null&&t.update(Q,n.ELEMENT_ARRAY_BUFFER),(J||c)&&(c=!1,F(U,z,Z,te),Q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(Q).buffer))}function u(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function p(U){return i.isWebGL2?n.bindVertexArray(U):r.bindVertexArrayOES(U)}function x(U){return i.isWebGL2?n.deleteVertexArray(U):r.deleteVertexArrayOES(U)}function v(U,z,Z){let te=Z.wireframe===!0,Q=a[U.id];Q===void 0&&(Q={},a[U.id]=Q);let J=Q[z.id];J===void 0&&(J={},Q[z.id]=J);let re=J[te];return re===void 0&&(re=d(u()),J[te]=re),re}function d(U){let z=[],Z=[],te=[];for(let Q=0;Q<s;Q++)z[Q]=0,Z[Q]=0,te[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:Z,attributeDivisors:te,object:U,attributes:{},index:null}}function m(U,z,Z,te){let Q=h.attributes,J=z.attributes,re=0,le=Z.getAttributes();for(let Me in le)if(le[Me].location>=0){let ne=Q[Me],_e=J[Me];if(_e===void 0&&(Me==="instanceMatrix"&&U.instanceMatrix&&(_e=U.instanceMatrix),Me==="instanceColor"&&U.instanceColor&&(_e=U.instanceColor)),ne===void 0||ne.attribute!==_e||_e&&ne.data!==_e.data)return!0;re++}return h.attributesNum!==re||h.index!==te}function M(U,z,Z,te){let Q={},J=z.attributes,re=0,le=Z.getAttributes();for(let Me in le)if(le[Me].location>=0){let ne=J[Me];ne===void 0&&(Me==="instanceMatrix"&&U.instanceMatrix&&(ne=U.instanceMatrix),Me==="instanceColor"&&U.instanceColor&&(ne=U.instanceColor));let _e={};_e.attribute=ne,ne&&ne.data&&(_e.data=ne.data),Q[Me]=_e,re++}h.attributes=Q,h.attributesNum=re,h.index=te}function _(){let U=h.newAttributes;for(let z=0,Z=U.length;z<Z;z++)U[z]=0}function w(U){I(U,0)}function I(U,z){let Z=h.newAttributes,te=h.enabledAttributes,Q=h.attributeDivisors;Z[U]=1,te[U]===0&&(n.enableVertexAttribArray(U),te[U]=1),Q[U]!==z&&((i.isWebGL2?n:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](U,z),Q[U]=z)}function C(){let U=h.newAttributes,z=h.enabledAttributes;for(let Z=0,te=z.length;Z<te;Z++)z[Z]!==U[Z]&&(n.disableVertexAttribArray(Z),z[Z]=0)}function P(U,z,Z,te,Q,J,re){re===!0?n.vertexAttribIPointer(U,z,Z,Q,J):n.vertexAttribPointer(U,z,Z,te,Q,J)}function F(U,z,Z,te){if(i.isWebGL2===!1&&(U.isInstancedMesh||te.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;_();let Q=te.attributes,J=Z.getAttributes(),re=z.defaultAttributeValues;for(let le in J){let Me=J[le];if(Me.location>=0){let q=Q[le];if(q===void 0&&(le==="instanceMatrix"&&U.instanceMatrix&&(q=U.instanceMatrix),le==="instanceColor"&&U.instanceColor&&(q=U.instanceColor)),q!==void 0){let ne=q.normalized,_e=q.itemSize,Ie=t.get(q);if(Ie===void 0)continue;let Pe=Ie.buffer,$e=Ie.type,Ke=Ie.bytesPerElement,ke=i.isWebGL2===!0&&($e===n.INT||$e===n.UNSIGNED_INT||q.gpuType===gf);if(q.isInterleavedBufferAttribute){let ht=q.data,B=ht.stride,vn=q.offset;if(ht.isInstancedInterleavedBuffer){for(let Ne=0;Ne<Me.locationSize;Ne++)I(Me.location+Ne,ht.meshPerAttribute);U.isInstancedMesh!==!0&&te._maxInstanceCount===void 0&&(te._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Ne=0;Ne<Me.locationSize;Ne++)w(Me.location+Ne);n.bindBuffer(n.ARRAY_BUFFER,Pe);for(let Ne=0;Ne<Me.locationSize;Ne++)P(Me.location+Ne,_e/Me.locationSize,$e,ne,B*Ke,(vn+_e/Me.locationSize*Ne)*Ke,ke)}else{if(q.isInstancedBufferAttribute){for(let ht=0;ht<Me.locationSize;ht++)I(Me.location+ht,q.meshPerAttribute);U.isInstancedMesh!==!0&&te._maxInstanceCount===void 0&&(te._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ht=0;ht<Me.locationSize;ht++)w(Me.location+ht);n.bindBuffer(n.ARRAY_BUFFER,Pe);for(let ht=0;ht<Me.locationSize;ht++)P(Me.location+ht,_e/Me.locationSize,$e,ne,_e*Ke,_e/Me.locationSize*ht*Ke,ke)}}else if(re!==void 0){let ne=re[le];if(ne!==void 0)switch(ne.length){case 2:n.vertexAttrib2fv(Me.location,ne);break;case 3:n.vertexAttrib3fv(Me.location,ne);break;case 4:n.vertexAttrib4fv(Me.location,ne);break;default:n.vertexAttrib1fv(Me.location,ne)}}}}C()}function b(){Y();for(let U in a){let z=a[U];for(let Z in z){let te=z[Z];for(let Q in te)x(te[Q].object),delete te[Q];delete z[Z]}delete a[U]}}function T(U){if(a[U.id]===void 0)return;let z=a[U.id];for(let Z in z){let te=z[Z];for(let Q in te)x(te[Q].object),delete te[Q];delete z[Z]}delete a[U.id]}function H(U){for(let z in a){let Z=a[z];if(Z[U.id]===void 0)continue;let te=Z[U.id];for(let Q in te)x(te[Q].object),delete te[Q];delete Z[U.id]}}function Y(){ce(),c=!0,h!==l&&(h=l,p(h.object))}function ce(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:f,reset:Y,resetDefaultState:ce,dispose:b,releaseStatesOfGeometry:T,releaseStatesOfProgram:H,initAttributes:_,enableAttribute:w,disableUnusedAttributes:C}}function gx(n,e,t,i){let s=i.isWebGL2,r;function o(c){r=c}function a(c,f){n.drawArrays(r,c,f),t.update(f,r,1)}function l(c,f,u){if(u===0)return;let p,x;if(s)p=n,x="drawArraysInstanced";else if(p=e.get("ANGLE_instanced_arrays"),x="drawArraysInstancedANGLE",p===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[x](r,c,f,u),t.update(f,r,u)}function h(c,f,u){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<u;x++)this.render(c[x],f[x]);else{p.multiDrawArraysWEBGL(r,c,0,f,0,u);let x=0;for(let v=0;v<u;v++)x+=f[v];t.update(x,r,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=h}function xx(n,e,t){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let P=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(P){if(P==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",l=r(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let h=o||e.has("WEBGL_draw_buffers"),c=t.logarithmicDepthBuffer===!0,f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),u=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),v=n.getParameter(n.MAX_VERTEX_ATTRIBS),d=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),m=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),_=u>0,w=o||e.has("OES_texture_float"),I=_&&w,C=o?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:h,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:c,maxTextures:f,maxVertexTextures:u,maxTextureSize:p,maxCubemapSize:x,maxAttributes:v,maxVertexUniforms:d,maxVaryings:m,maxFragmentUniforms:M,vertexTextures:_,floatFragmentTextures:w,floatVertexTextures:I,maxSamples:C}}function _x(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Pi,a=new rt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||i!==0||s;return s=u,i=f.length,p},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=c(f,u,0)},this.setState=function(f,u,p){let x=f.clippingPlanes,v=f.clipIntersection,d=f.clipShadows,m=n.get(f);if(!s||x===null||x.length===0||r&&!d)r?c(null):h();else{let M=r?0:i,_=M*4,w=m.clippingState||null;l.value=w,w=c(x,u,_,p);for(let I=0;I!==_;++I)w[I]=t[I];m.clippingState=w,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function h(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(f,u,p,x){let v=f!==null?f.length:0,d=null;if(v!==0){if(d=l.value,x!==!0||d===null){let m=p+v*4,M=u.matrixWorldInverse;a.getNormalMatrix(M),(d===null||d.length<m)&&(d=new Float32Array(m));for(let _=0,w=p;_!==v;++_,w+=4)o.copy(f[_]).applyMatrix4(M,a),o.normal.toArray(d,w),d[w+3]=o.constant}l.value=d,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,d}}function vx(n){let e=new WeakMap;function t(o,a){return a===sc?o.mapping=rr:a===rc&&(o.mapping=ar),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===sc||a===rc)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let h=new mc(l.height/2);return h.fromEquirectangularTexture(n,o),e.set(o,h),o.addEventListener("dispose",s),t(h.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var cr=class extends xo{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},tr=4,Bu=[.125,.215,.35,.446,.526,.582],gs=20,Zl=new cr,ku=new ee,$l=null,Jl=0,Kl=0,ps=(1+Math.sqrt(5))/2,$s=1/ps,Hu=[new L(1,1,1),new L(-1,1,1),new L(1,1,-1),new L(-1,1,-1),new L(0,ps,$s),new L(0,ps,-$s),new L($s,0,ps),new L(-$s,0,ps),new L(ps,$s,0),new L(-ps,$s,0)],vo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){$l=this._renderer.getRenderTarget(),Jl=this._renderer.getActiveCubeFace(),Kl=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget($l,Jl,Kl),e.scissorTest=!1,$a(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===rr||e.mapping===ar?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),$l=this._renderer.getRenderTarget(),Jl=this._renderer.getActiveCubeFace(),Kl=this._renderer.getActiveMipmapLevel();let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Gn,minFilter:Gn,generateMipmaps:!1,type:Fn,format:si,colorSpace:Di,depthBuffer:!1},s=Gu(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gu(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=yx(r)),this._blurMaterial=Mx(r,e,t)}return s}_compileMaterial(e){let t=new fe(this._lodPlanes[0],e);this._renderer.compile(t,Zl)}_sceneToCubeUV(e,t,i,s){let a=new gn(90,1,t,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],c=this._renderer,f=c.autoClear,u=c.toneMapping;c.getClearColor(ku),c.toneMapping=$i,c.autoClear=!1;let p=new dt({name:"PMREM.Background",side:Ln,depthWrite:!1,depthTest:!1}),x=new fe(new bt,p),v=!1,d=e.background;d?d.isColor&&(p.color.copy(d),e.background=null,v=!0):(p.color.copy(ku),v=!0);for(let m=0;m<6;m++){let M=m%3;M===0?(a.up.set(0,l[m],0),a.lookAt(h[m],0,0)):M===1?(a.up.set(0,0,l[m]),a.lookAt(0,h[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,h[m]));let _=this._cubeSize;$a(s,M*_,m>2?_:0,_,_),c.setRenderTarget(s),v&&c.render(x,a),c.render(e,a)}x.geometry.dispose(),x.material.dispose(),c.toneMapping=u,c.autoClear=f,e.background=d}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===rr||e.mapping===ar;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Vu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new fe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;$a(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,Zl)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Hu[(s-1)%Hu.length];this._blur(e,s-1,s,r,o)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let l=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,f=new fe(this._lodPlanes[s],h),u=h.uniforms,p=this._sizeLods[i]-1,x=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*gs-1),v=r/x,d=isFinite(r)?1+Math.floor(c*v):gs;d>gs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${gs}`);let m=[],M=0;for(let P=0;P<gs;++P){let F=P/v,b=Math.exp(-F*F/2);m.push(b),P===0?M+=b:P<d&&(M+=2*b)}for(let P=0;P<m.length;P++)m[P]=m[P]/M;u.envMap.value=e.texture,u.samples.value=d,u.weights.value=m,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:_}=this;u.dTheta.value=x,u.mipInt.value=_-i;let w=this._sizeLods[s],I=3*w*(s>_-tr?s-_+tr:0),C=4*(this._cubeSize-w);$a(t,I,C,3*w,2*w),l.setRenderTarget(t),l.render(f,Zl)}};function yx(n){let e=[],t=[],i=[],s=n,r=n-tr+1+Bu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>n-tr?l=Bu[o-n+tr-1]:o===0&&(l=0),i.push(l);let h=1/(a-2),c=-h,f=1+h,u=[c,c,f,c,f,f,c,c,f,f,c,f],p=6,x=6,v=3,d=2,m=1,M=new Float32Array(v*x*p),_=new Float32Array(d*x*p),w=new Float32Array(m*x*p);for(let C=0;C<p;C++){let P=C%3*2/3-1,F=C>2?0:-1,b=[P,F,0,P+2/3,F,0,P+2/3,F+1,0,P,F,0,P+2/3,F+1,0,P,F+1,0];M.set(b,v*x*C),_.set(u,d*x*C);let T=[C,C,C,C,C,C];w.set(T,m*x*C)}let I=new Ft;I.setAttribute("position",new Yt(M,v)),I.setAttribute("uv",new Yt(_,d)),I.setAttribute("faceIndex",new Yt(w,m)),e.push(I),s>tr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Gu(n,e,t){let i=new on(n,e,t);return i.texture.mapping=No,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function $a(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Mx(n,e,t){let i=new Float32Array(gs),s=new L(0,1,0);return new Zt({name:"SphericalGaussianBlur",defines:{n:gs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Gc(),fragmentShader:`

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
		`,blending:pi,depthTest:!1,depthWrite:!1})}function Vu(){return new Zt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Gc(),fragmentShader:`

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
		`,blending:pi,depthTest:!1,depthWrite:!1})}function Wu(){return new Zt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Gc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:pi,depthTest:!1,depthWrite:!1})}function Gc(){return`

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
	`}function bx(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,h=l===sc||l===rc,c=l===rr||l===ar;if(h||c)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let f=e.get(a);return t===null&&(t=new vo(n)),f=h?t.fromEquirectangular(a,f):t.fromCubemap(a,f),e.set(a,f),f.texture}else{if(e.has(a))return e.get(a).texture;{let f=a.image;if(h&&f&&f.height>0||c&&f&&s(f)){t===null&&(t=new vo(n));let u=h?t.fromEquirectangular(a):t.fromCubemap(a);return e.set(a,u),a.addEventListener("dispose",r),u.texture}else return null}}}return a}function s(a){let l=0,h=6;for(let c=0;c<h;c++)a[c]!==void 0&&l++;return l===h}function r(a){let l=a.target;l.removeEventListener("dispose",r);let h=e.get(l);h!==void 0&&(e.delete(l),h.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Ex(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(i){let s=t(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Sx(n,e,t,i){let s={},r=new WeakMap;function o(f){let u=f.target;u.index!==null&&e.remove(u.index);for(let x in u.attributes)e.remove(u.attributes[x]);for(let x in u.morphAttributes){let v=u.morphAttributes[x];for(let d=0,m=v.length;d<m;d++)e.remove(v[d])}u.removeEventListener("dispose",o),delete s[u.id];let p=r.get(u);p&&(e.remove(p),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,t.memory.geometries++),u}function l(f){let u=f.attributes;for(let x in u)e.update(u[x],n.ARRAY_BUFFER);let p=f.morphAttributes;for(let x in p){let v=p[x];for(let d=0,m=v.length;d<m;d++)e.update(v[d],n.ARRAY_BUFFER)}}function h(f){let u=[],p=f.index,x=f.attributes.position,v=0;if(p!==null){let M=p.array;v=p.version;for(let _=0,w=M.length;_<w;_+=3){let I=M[_+0],C=M[_+1],P=M[_+2];u.push(I,C,C,P,P,I)}}else if(x!==void 0){let M=x.array;v=x.version;for(let _=0,w=M.length/3-1;_<w;_+=3){let I=_+0,C=_+1,P=_+2;u.push(I,C,C,P,P,I)}}else return;let d=new(wf(u)?go:mo)(u,1);d.version=v;let m=r.get(f);m&&e.remove(m),r.set(f,d)}function c(f){let u=r.get(f);if(u){let p=f.index;p!==null&&u.version<p.version&&h(f)}else h(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:c}}function wx(n,e,t,i){let s=i.isWebGL2,r;function o(p){r=p}let a,l;function h(p){a=p.type,l=p.bytesPerElement}function c(p,x){n.drawElements(r,x,a,p*l),t.update(x,r,1)}function f(p,x,v){if(v===0)return;let d,m;if(s)d=n,m="drawElementsInstanced";else if(d=e.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",d===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}d[m](r,x,a,p*l,v),t.update(x,r,v)}function u(p,x,v){if(v===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<v;m++)this.render(p[m]/l,x[m]);else{d.multiDrawElementsWEBGL(r,x,0,a,p,0,v);let m=0;for(let M=0;M<v;M++)m+=x[M];t.update(m,r,1)}}this.setMode=o,this.setIndex=h,this.render=c,this.renderInstances=f,this.renderMultiDraw=u}function Tx(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Ax(n,e){return n[0]-e[0]}function Rx(n,e){return Math.abs(e[1])-Math.abs(n[1])}function Cx(n,e,t){let i={},s=new Float32Array(8),r=new WeakMap,o=new At,a=[];for(let h=0;h<8;h++)a[h]=[h,0];function l(h,c,f){let u=h.morphTargetInfluences;if(e.isWebGL2===!0){let p=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,x=p!==void 0?p.length:0,v=r.get(c);if(v===void 0||v.count!==x){let U=function(){Y.dispose(),r.delete(c),c.removeEventListener("dispose",U)};v!==void 0&&v.texture.dispose();let M=c.morphAttributes.position!==void 0,_=c.morphAttributes.normal!==void 0,w=c.morphAttributes.color!==void 0,I=c.morphAttributes.position||[],C=c.morphAttributes.normal||[],P=c.morphAttributes.color||[],F=0;M===!0&&(F=1),_===!0&&(F=2),w===!0&&(F=3);let b=c.attributes.position.count*F,T=1;b>e.maxTextureSize&&(T=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let H=new Float32Array(b*T*4*x),Y=new uo(H,b,T,x);Y.type=Yi,Y.needsUpdate=!0;let ce=F*4;for(let z=0;z<x;z++){let Z=I[z],te=C[z],Q=P[z],J=b*T*4*z;for(let re=0;re<Z.count;re++){let le=re*ce;M===!0&&(o.fromBufferAttribute(Z,re),H[J+le+0]=o.x,H[J+le+1]=o.y,H[J+le+2]=o.z,H[J+le+3]=0),_===!0&&(o.fromBufferAttribute(te,re),H[J+le+4]=o.x,H[J+le+5]=o.y,H[J+le+6]=o.z,H[J+le+7]=0),w===!0&&(o.fromBufferAttribute(Q,re),H[J+le+8]=o.x,H[J+le+9]=o.y,H[J+le+10]=o.z,H[J+le+11]=Q.itemSize===4?o.w:1)}}v={count:x,texture:Y,size:new ve(b,T)},r.set(c,v),c.addEventListener("dispose",U)}let d=0;for(let M=0;M<u.length;M++)d+=u[M];let m=c.morphTargetsRelative?1:1-d;f.getUniforms().setValue(n,"morphTargetBaseInfluence",m),f.getUniforms().setValue(n,"morphTargetInfluences",u),f.getUniforms().setValue(n,"morphTargetsTexture",v.texture,t),f.getUniforms().setValue(n,"morphTargetsTextureSize",v.size)}else{let p=u===void 0?0:u.length,x=i[c.id];if(x===void 0||x.length!==p){x=[];for(let _=0;_<p;_++)x[_]=[_,0];i[c.id]=x}for(let _=0;_<p;_++){let w=x[_];w[0]=_,w[1]=u[_]}x.sort(Rx);for(let _=0;_<8;_++)_<p&&x[_][1]?(a[_][0]=x[_][0],a[_][1]=x[_][1]):(a[_][0]=Number.MAX_SAFE_INTEGER,a[_][1]=0);a.sort(Ax);let v=c.morphAttributes.position,d=c.morphAttributes.normal,m=0;for(let _=0;_<8;_++){let w=a[_],I=w[0],C=w[1];I!==Number.MAX_SAFE_INTEGER&&C?(v&&c.getAttribute("morphTarget"+_)!==v[I]&&c.setAttribute("morphTarget"+_,v[I]),d&&c.getAttribute("morphNormal"+_)!==d[I]&&c.setAttribute("morphNormal"+_,d[I]),s[_]=C,m+=C):(v&&c.hasAttribute("morphTarget"+_)===!0&&c.deleteAttribute("morphTarget"+_),d&&c.hasAttribute("morphNormal"+_)===!0&&c.deleteAttribute("morphNormal"+_),s[_]=0)}let M=c.morphTargetsRelative?1:1-m;f.getUniforms().setValue(n,"morphTargetBaseInfluence",M),f.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:l}}function Px(n,e,t,i){let s=new WeakMap;function r(l){let h=i.render.frame,c=l.geometry,f=e.get(l,c);if(s.get(f)!==h&&(e.update(f),s.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==h&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==h&&(u.update(),s.set(u,h))}return f}function o(){s=new WeakMap}function a(l){let h=l.target;h.removeEventListener("dispose",a),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:r,dispose:o}}var yo=class extends Wn{constructor(e,t,i,s,r,o,a,l,h,c){if(c=c!==void 0?c:vs,c!==vs&&c!==or)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&c===vs&&(i=qi),i===void 0&&c===or&&(i=_s),super(null,s,r,o,a,l,c,i,h),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Sn,this.minFilter=l!==void 0?l:Sn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Cf=new Wn,Pf=new yo(1,1);Pf.compareFunction=Sf;var Lf=new uo,If=new fc,Df=new _o,Xu=[],qu=[],Yu=new Float32Array(16),Zu=new Float32Array(9),$u=new Float32Array(4);function pr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Xu[s];if(r===void 0&&(r=new Float32Array(s),Xu[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function $t(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Jt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Bo(n,e){let t=qu[e];t===void 0&&(t=new Int32Array(e),qu[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Lx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Ix(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;n.uniform2fv(this.addr,e),Jt(t,e)}}function Dx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if($t(t,e))return;n.uniform3fv(this.addr,e),Jt(t,e)}}function Ux(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;n.uniform4fv(this.addr,e),Jt(t,e)}}function Nx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if($t(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Jt(t,e)}else{if($t(t,i))return;$u.set(i),n.uniformMatrix2fv(this.addr,!1,$u),Jt(t,i)}}function Ox(n,e){let t=this.cache,i=e.elements;if(i===void 0){if($t(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Jt(t,e)}else{if($t(t,i))return;Zu.set(i),n.uniformMatrix3fv(this.addr,!1,Zu),Jt(t,i)}}function Fx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if($t(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Jt(t,e)}else{if($t(t,i))return;Yu.set(i),n.uniformMatrix4fv(this.addr,!1,Yu),Jt(t,i)}}function zx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Bx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;n.uniform2iv(this.addr,e),Jt(t,e)}}function kx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;n.uniform3iv(this.addr,e),Jt(t,e)}}function Hx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;n.uniform4iv(this.addr,e),Jt(t,e)}}function Gx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Vx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;n.uniform2uiv(this.addr,e),Jt(t,e)}}function Wx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;n.uniform3uiv(this.addr,e),Jt(t,e)}}function Xx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;n.uniform4uiv(this.addr,e),Jt(t,e)}}function qx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r=this.type===n.SAMPLER_2D_SHADOW?Pf:Cf;t.setTexture2D(e||r,s)}function Yx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||If,s)}function Zx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Df,s)}function $x(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Lf,s)}function Jx(n){switch(n){case 5126:return Lx;case 35664:return Ix;case 35665:return Dx;case 35666:return Ux;case 35674:return Nx;case 35675:return Ox;case 35676:return Fx;case 5124:case 35670:return zx;case 35667:case 35671:return Bx;case 35668:case 35672:return kx;case 35669:case 35673:return Hx;case 5125:return Gx;case 36294:return Vx;case 36295:return Wx;case 36296:return Xx;case 35678:case 36198:case 36298:case 36306:case 35682:return qx;case 35679:case 36299:case 36307:return Yx;case 35680:case 36300:case 36308:case 36293:return Zx;case 36289:case 36303:case 36311:case 36292:return $x}}function Kx(n,e){n.uniform1fv(this.addr,e)}function jx(n,e){let t=pr(e,this.size,2);n.uniform2fv(this.addr,t)}function Qx(n,e){let t=pr(e,this.size,3);n.uniform3fv(this.addr,t)}function e_(n,e){let t=pr(e,this.size,4);n.uniform4fv(this.addr,t)}function t_(n,e){let t=pr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function n_(n,e){let t=pr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function i_(n,e){let t=pr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function s_(n,e){n.uniform1iv(this.addr,e)}function r_(n,e){n.uniform2iv(this.addr,e)}function a_(n,e){n.uniform3iv(this.addr,e)}function o_(n,e){n.uniform4iv(this.addr,e)}function l_(n,e){n.uniform1uiv(this.addr,e)}function c_(n,e){n.uniform2uiv(this.addr,e)}function h_(n,e){n.uniform3uiv(this.addr,e)}function u_(n,e){n.uniform4uiv(this.addr,e)}function f_(n,e,t){let i=this.cache,s=e.length,r=Bo(t,s);$t(i,r)||(n.uniform1iv(this.addr,r),Jt(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Cf,r[o])}function d_(n,e,t){let i=this.cache,s=e.length,r=Bo(t,s);$t(i,r)||(n.uniform1iv(this.addr,r),Jt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||If,r[o])}function p_(n,e,t){let i=this.cache,s=e.length,r=Bo(t,s);$t(i,r)||(n.uniform1iv(this.addr,r),Jt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Df,r[o])}function m_(n,e,t){let i=this.cache,s=e.length,r=Bo(t,s);$t(i,r)||(n.uniform1iv(this.addr,r),Jt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Lf,r[o])}function g_(n){switch(n){case 5126:return Kx;case 35664:return jx;case 35665:return Qx;case 35666:return e_;case 35674:return t_;case 35675:return n_;case 35676:return i_;case 5124:case 35670:return s_;case 35667:case 35671:return r_;case 35668:case 35672:return a_;case 35669:case 35673:return o_;case 5125:return l_;case 36294:return c_;case 36295:return h_;case 36296:return u_;case 35678:case 36198:case 36298:case 36306:case 35682:return f_;case 35679:case 36299:case 36307:return d_;case 35680:case 36300:case 36308:case 36293:return p_;case 36289:case 36303:case 36311:case 36292:return m_}}var gc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Jx(t.type)}},xc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=g_(t.type)}},_c=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},jl=/(\w+)(\])?(\[|\.)?/g;function Ju(n,e){n.seq.push(e),n.map[e.id]=e}function x_(n,e,t){let i=n.name,s=i.length;for(jl.lastIndex=0;;){let r=jl.exec(i),o=jl.lastIndex,a=r[1],l=r[2]==="]",h=r[3];if(l&&(a=a|0),h===void 0||h==="["&&o+2===s){Ju(t,h===void 0?new gc(a,n,e):new xc(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new _c(a),Ju(t,f)),t=f}}}var sr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);x_(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Ku(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var __=37297,v_=0;function y_(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}function M_(n){let e=mt.getPrimaries(mt.workingColorSpace),t=mt.getPrimaries(n),i;switch(e===t?i="":e===ao&&t===ro?i="LinearDisplayP3ToLinearSRGB":e===ro&&t===ao&&(i="LinearSRGBToLinearDisplayP3"),n){case Di:case zo:return[i,"LinearTransferOETF"];case qt:case Hc:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function ju(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+y_(n.getShaderSource(e),o)}else return s}function b_(n,e){let t=M_(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function E_(n,e){let t;switch(e){case Vp:t="Linear";break;case Wp:t="Reinhard";break;case Xp:t="OptimizedCineon";break;case qp:t="ACESFilmic";break;case Zp:t="AgX";break;case Yp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function S_(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(nr).join(`
`)}function w_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(nr).join(`
`)}function T_(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function A_(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function nr(n){return n!==""}function Qu(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ef(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var R_=/^[ \t]*#include +<([\w\d./]+)>/gm;function vc(n){return n.replace(R_,P_)}var C_=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function P_(n,e){let t=Qe[e];if(t===void 0){let i=C_.get(e);if(i!==void 0)t=Qe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return vc(t)}var L_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tf(n){return n.replace(L_,I_)}function I_(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function nf(n){let e="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function D_(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Io?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Do?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ci&&(e="SHADOWMAP_TYPE_VSM"),e}function U_(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case rr:case ar:e="ENVMAP_TYPE_CUBE";break;case No:e="ENVMAP_TYPE_CUBE_UV";break}return e}function N_(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case ar:e="ENVMAP_MODE_REFRACTION";break}return e}function O_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Uo:e="ENVMAP_BLENDING_MULTIPLY";break;case Hp:e="ENVMAP_BLENDING_MIX";break;case Gp:e="ENVMAP_BLENDING_ADD";break}return e}function F_(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function z_(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=D_(t),h=U_(t),c=N_(t),f=O_(t),u=F_(t),p=t.isWebGL2?"":S_(t),x=w_(t),v=T_(r),d=s.createProgram(),m,M,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(nr).join(`
`),m.length>0&&(m+=`
`),M=[p,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(nr).join(`
`),M.length>0&&(M+=`
`)):(m=[nf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(nr).join(`
`),M=[p,nf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==$i?"#define TONE_MAPPING":"",t.toneMapping!==$i?Qe.tonemapping_pars_fragment:"",t.toneMapping!==$i?E_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,b_("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(nr).join(`
`)),o=vc(o),o=Qu(o,t),o=ef(o,t),a=vc(a),a=Qu(a,t),a=ef(a,t),o=tf(o),a=tf(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[x,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,M=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Mu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Mu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+M);let w=_+m+o,I=_+M+a,C=Ku(s,s.VERTEX_SHADER,w),P=Ku(s,s.FRAGMENT_SHADER,I);s.attachShader(d,C),s.attachShader(d,P),t.index0AttributeName!==void 0?s.bindAttribLocation(d,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function F(Y){if(n.debug.checkShaderErrors){let ce=s.getProgramInfoLog(d).trim(),U=s.getShaderInfoLog(C).trim(),z=s.getShaderInfoLog(P).trim(),Z=!0,te=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(Z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,d,C,P);else{let Q=ju(s,C,"vertex"),J=ju(s,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Program Info Log: `+ce+`
`+Q+`
`+J)}else ce!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ce):(U===""||z==="")&&(te=!1);te&&(Y.diagnostics={runnable:Z,programLog:ce,vertexShader:{log:U,prefix:m},fragmentShader:{log:z,prefix:M}})}s.deleteShader(C),s.deleteShader(P),b=new sr(s,d),T=A_(s,d)}let b;this.getUniforms=function(){return b===void 0&&F(this),b};let T;this.getAttributes=function(){return T===void 0&&F(this),T};let H=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return H===!1&&(H=s.getProgramParameter(d,__)),H},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=v_++,this.cacheKey=e,this.usedTimes=1,this.program=d,this.vertexShader=C,this.fragmentShader=P,this}var B_=0,yc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Mc(e),t.set(e,i)),i}},Mc=class{constructor(e){this.id=B_++,this.code=e,this.usedTimes=0}};function k_(n,e,t,i,s,r,o){let a=new po,l=new yc,h=[],c=s.isWebGL2,f=s.logarithmicDepthBuffer,u=s.vertexTextures,p=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return b===0?"uv":`uv${b}`}function d(b,T,H,Y,ce){let U=Y.fog,z=ce.geometry,Z=b.isMeshStandardMaterial?Y.environment:null,te=(b.isMeshStandardMaterial?t:e).get(b.envMap||Z),Q=te&&te.mapping===No?te.image.height:null,J=x[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));let re=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,le=re!==void 0?re.length:0,Me=0;z.morphAttributes.position!==void 0&&(Me=1),z.morphAttributes.normal!==void 0&&(Me=2),z.morphAttributes.color!==void 0&&(Me=3);let q,ne,_e,Ie;if(J){let yn=di[J];q=yn.vertexShader,ne=yn.fragmentShader}else q=b.vertexShader,ne=b.fragmentShader,l.update(b),_e=l.getVertexShaderID(b),Ie=l.getFragmentShaderID(b);let Pe=n.getRenderTarget(),$e=ce.isInstancedMesh===!0,Ke=ce.isBatchedMesh===!0,ke=!!b.map,ht=!!b.matcap,B=!!te,vn=!!b.aoMap,Ne=!!b.lightMap,qe=!!b.bumpMap,Ae=!!b.normalMap,Lt=!!b.displacementMap,et=!!b.emissiveMap,R=!!b.metalnessMap,E=!!b.roughnessMap,G=b.anisotropy>0,ae=b.clearcoat>0,se=b.iridescence>0,oe=b.sheen>0,Re=b.transmission>0,ge=G&&!!b.anisotropyMap,Se=ae&&!!b.clearcoatMap,Be=ae&&!!b.clearcoatNormalMap,tt=ae&&!!b.clearcoatRoughnessMap,ie=se&&!!b.iridescenceMap,pt=se&&!!b.iridescenceThicknessMap,at=oe&&!!b.sheenColorMap,We=oe&&!!b.sheenRoughnessMap,Ue=!!b.specularMap,we=!!b.specularColorMap,je=!!b.specularIntensityMap,ft=Re&&!!b.transmissionMap,Nt=Re&&!!b.thicknessMap,it=!!b.gradientMap,he=!!b.alphaMap,D=b.alphaTest>0,de=!!b.alphaHash,pe=!!b.extensions,He=!!z.attributes.uv1,Oe=!!z.attributes.uv2,_t=!!z.attributes.uv3,vt=$i;return b.toneMapped&&(Pe===null||Pe.isXRRenderTarget===!0)&&(vt=n.toneMapping),{isWebGL2:c,shaderID:J,shaderType:b.type,shaderName:b.name,vertexShader:q,fragmentShader:ne,defines:b.defines,customVertexShaderID:_e,customFragmentShaderID:Ie,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:Ke,instancing:$e,instancingColor:$e&&ce.instanceColor!==null,supportsVertexTextures:u,outputColorSpace:Pe===null?n.outputColorSpace:Pe.isXRRenderTarget===!0?Pe.texture.colorSpace:Di,map:ke,matcap:ht,envMap:B,envMapMode:B&&te.mapping,envMapCubeUVHeight:Q,aoMap:vn,lightMap:Ne,bumpMap:qe,normalMap:Ae,displacementMap:u&&Lt,emissiveMap:et,normalMapObjectSpace:Ae&&b.normalMapType===rm,normalMapTangentSpace:Ae&&b.normalMapType===Fo,metalnessMap:R,roughnessMap:E,anisotropy:G,anisotropyMap:ge,clearcoat:ae,clearcoatMap:Se,clearcoatNormalMap:Be,clearcoatRoughnessMap:tt,iridescence:se,iridescenceMap:ie,iridescenceThicknessMap:pt,sheen:oe,sheenColorMap:at,sheenRoughnessMap:We,specularMap:Ue,specularColorMap:we,specularIntensityMap:je,transmission:Re,transmissionMap:ft,thicknessMap:Nt,gradientMap:it,opaque:b.transparent===!1&&b.blending===Zi,alphaMap:he,alphaTest:D,alphaHash:de,combine:b.combine,mapUv:ke&&v(b.map.channel),aoMapUv:vn&&v(b.aoMap.channel),lightMapUv:Ne&&v(b.lightMap.channel),bumpMapUv:qe&&v(b.bumpMap.channel),normalMapUv:Ae&&v(b.normalMap.channel),displacementMapUv:Lt&&v(b.displacementMap.channel),emissiveMapUv:et&&v(b.emissiveMap.channel),metalnessMapUv:R&&v(b.metalnessMap.channel),roughnessMapUv:E&&v(b.roughnessMap.channel),anisotropyMapUv:ge&&v(b.anisotropyMap.channel),clearcoatMapUv:Se&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:Be&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:tt&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:ie&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:pt&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:at&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:We&&v(b.sheenRoughnessMap.channel),specularMapUv:Ue&&v(b.specularMap.channel),specularColorMapUv:we&&v(b.specularColorMap.channel),specularIntensityMapUv:je&&v(b.specularIntensityMap.channel),transmissionMapUv:ft&&v(b.transmissionMap.channel),thicknessMapUv:Nt&&v(b.thicknessMap.channel),alphaMapUv:he&&v(b.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(Ae||G),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,vertexUv1s:He,vertexUv2s:Oe,vertexUv3s:_t,pointsUvs:ce.isPoints===!0&&!!z.attributes.uv&&(ke||he),fog:!!U,useFog:b.fog===!0,fogExp2:U&&U.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,skinning:ce.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:le,morphTextureStride:Me,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&H.length>0,shadowMapType:n.shadowMap.type,toneMapping:vt,useLegacyLights:n._useLegacyLights,decodeVideoTexture:ke&&b.map.isVideoTexture===!0&&mt.getTransfer(b.map.colorSpace)===Mt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Rt,flipSided:b.side===Ln,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionDerivatives:pe&&b.extensions.derivatives===!0,extensionFragDepth:pe&&b.extensions.fragDepth===!0,extensionDrawBuffers:pe&&b.extensions.drawBuffers===!0,extensionShaderTextureLOD:pe&&b.extensions.shaderTextureLOD===!0,extensionClipCullDistance:pe&&b.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:c||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:c||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:c||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()}}function m(b){let T=[];if(b.shaderID?T.push(b.shaderID):(T.push(b.customVertexShaderID),T.push(b.customFragmentShaderID)),b.defines!==void 0)for(let H in b.defines)T.push(H),T.push(b.defines[H]);return b.isRawShaderMaterial===!1&&(M(T,b),_(T,b),T.push(n.outputColorSpace)),T.push(b.customProgramCacheKey),T.join()}function M(b,T){b.push(T.precision),b.push(T.outputColorSpace),b.push(T.envMapMode),b.push(T.envMapCubeUVHeight),b.push(T.mapUv),b.push(T.alphaMapUv),b.push(T.lightMapUv),b.push(T.aoMapUv),b.push(T.bumpMapUv),b.push(T.normalMapUv),b.push(T.displacementMapUv),b.push(T.emissiveMapUv),b.push(T.metalnessMapUv),b.push(T.roughnessMapUv),b.push(T.anisotropyMapUv),b.push(T.clearcoatMapUv),b.push(T.clearcoatNormalMapUv),b.push(T.clearcoatRoughnessMapUv),b.push(T.iridescenceMapUv),b.push(T.iridescenceThicknessMapUv),b.push(T.sheenColorMapUv),b.push(T.sheenRoughnessMapUv),b.push(T.specularMapUv),b.push(T.specularColorMapUv),b.push(T.specularIntensityMapUv),b.push(T.transmissionMapUv),b.push(T.thicknessMapUv),b.push(T.combine),b.push(T.fogExp2),b.push(T.sizeAttenuation),b.push(T.morphTargetsCount),b.push(T.morphAttributeCount),b.push(T.numDirLights),b.push(T.numPointLights),b.push(T.numSpotLights),b.push(T.numSpotLightMaps),b.push(T.numHemiLights),b.push(T.numRectAreaLights),b.push(T.numDirLightShadows),b.push(T.numPointLightShadows),b.push(T.numSpotLightShadows),b.push(T.numSpotLightShadowsWithMaps),b.push(T.numLightProbes),b.push(T.shadowMapType),b.push(T.toneMapping),b.push(T.numClippingPlanes),b.push(T.numClipIntersection),b.push(T.depthPacking)}function _(b,T){a.disableAll(),T.isWebGL2&&a.enable(0),T.supportsVertexTextures&&a.enable(1),T.instancing&&a.enable(2),T.instancingColor&&a.enable(3),T.matcap&&a.enable(4),T.envMap&&a.enable(5),T.normalMapObjectSpace&&a.enable(6),T.normalMapTangentSpace&&a.enable(7),T.clearcoat&&a.enable(8),T.iridescence&&a.enable(9),T.alphaTest&&a.enable(10),T.vertexColors&&a.enable(11),T.vertexAlphas&&a.enable(12),T.vertexUv1s&&a.enable(13),T.vertexUv2s&&a.enable(14),T.vertexUv3s&&a.enable(15),T.vertexTangents&&a.enable(16),T.anisotropy&&a.enable(17),T.alphaHash&&a.enable(18),T.batching&&a.enable(19),b.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.skinning&&a.enable(4),T.morphTargets&&a.enable(5),T.morphNormals&&a.enable(6),T.morphColors&&a.enable(7),T.premultipliedAlpha&&a.enable(8),T.shadowMapEnabled&&a.enable(9),T.useLegacyLights&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),b.push(a.mask)}function w(b){let T=x[b.type],H;if(T){let Y=di[T];H=dr.clone(Y.uniforms)}else H=b.uniforms;return H}function I(b,T){let H;for(let Y=0,ce=h.length;Y<ce;Y++){let U=h[Y];if(U.cacheKey===T){H=U,++H.usedTimes;break}}return H===void 0&&(H=new z_(n,T,b,r),h.push(H)),H}function C(b){if(--b.usedTimes===0){let T=h.indexOf(b);h[T]=h[h.length-1],h.pop(),b.destroy()}}function P(b){l.remove(b)}function F(){l.dispose()}return{getParameters:d,getProgramCacheKey:m,getUniforms:w,acquireProgram:I,releaseProgram:C,releaseShaderCache:P,programs:h,dispose:F}}function H_(){let n=new WeakMap;function e(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function t(r){n.delete(r)}function i(r,o,a){n.get(r)[o]=a}function s(){n=new WeakMap}return{get:e,remove:t,update:i,dispose:s}}function G_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function sf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function rf(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(f,u,p,x,v,d){let m=n[e];return m===void 0?(m={id:f.id,object:f,geometry:u,material:p,groupOrder:x,renderOrder:f.renderOrder,z:v,group:d},n[e]=m):(m.id=f.id,m.object=f,m.geometry=u,m.material=p,m.groupOrder=x,m.renderOrder=f.renderOrder,m.z=v,m.group=d),e++,m}function a(f,u,p,x,v,d){let m=o(f,u,p,x,v,d);p.transmission>0?i.push(m):p.transparent===!0?s.push(m):t.push(m)}function l(f,u,p,x,v,d){let m=o(f,u,p,x,v,d);p.transmission>0?i.unshift(m):p.transparent===!0?s.unshift(m):t.unshift(m)}function h(f,u){t.length>1&&t.sort(f||G_),i.length>1&&i.sort(u||sf),s.length>1&&s.sort(u||sf)}function c(){for(let f=e,u=n.length;f<u;f++){let p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:c,sort:h}}function V_(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new rf,n.set(i,[o])):s>=r.length?(o=new rf,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function W_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new ee};break;case"SpotLight":t={position:new L,direction:new L,color:new ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new ee,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new ee,groundColor:new ee};break;case"RectAreaLight":t={color:new ee,position:new L,halfWidth:new L,halfHeight:new L};break}return n[e.id]=t,t}}}function X_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var q_=0;function Y_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Z_(n,e){let t=new W_,i=X_(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)s.probe.push(new L);let r=new L,o=new Dt,a=new Dt;function l(c,f){let u=0,p=0,x=0;for(let Y=0;Y<9;Y++)s.probe[Y].set(0,0,0);let v=0,d=0,m=0,M=0,_=0,w=0,I=0,C=0,P=0,F=0,b=0;c.sort(Y_);let T=f===!0?Math.PI:1;for(let Y=0,ce=c.length;Y<ce;Y++){let U=c[Y],z=U.color,Z=U.intensity,te=U.distance,Q=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)u+=z.r*Z*T,p+=z.g*Z*T,x+=z.b*Z*T;else if(U.isLightProbe){for(let J=0;J<9;J++)s.probe[J].addScaledVector(U.sh.coefficients[J],Z);b++}else if(U.isDirectionalLight){let J=t.get(U);if(J.color.copy(U.color).multiplyScalar(U.intensity*T),U.castShadow){let re=U.shadow,le=i.get(U);le.shadowBias=re.bias,le.shadowNormalBias=re.normalBias,le.shadowRadius=re.radius,le.shadowMapSize=re.mapSize,s.directionalShadow[v]=le,s.directionalShadowMap[v]=Q,s.directionalShadowMatrix[v]=U.shadow.matrix,w++}s.directional[v]=J,v++}else if(U.isSpotLight){let J=t.get(U);J.position.setFromMatrixPosition(U.matrixWorld),J.color.copy(z).multiplyScalar(Z*T),J.distance=te,J.coneCos=Math.cos(U.angle),J.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),J.decay=U.decay,s.spot[m]=J;let re=U.shadow;if(U.map&&(s.spotLightMap[P]=U.map,P++,re.updateMatrices(U),U.castShadow&&F++),s.spotLightMatrix[m]=re.matrix,U.castShadow){let le=i.get(U);le.shadowBias=re.bias,le.shadowNormalBias=re.normalBias,le.shadowRadius=re.radius,le.shadowMapSize=re.mapSize,s.spotShadow[m]=le,s.spotShadowMap[m]=Q,C++}m++}else if(U.isRectAreaLight){let J=t.get(U);J.color.copy(z).multiplyScalar(Z),J.halfWidth.set(U.width*.5,0,0),J.halfHeight.set(0,U.height*.5,0),s.rectArea[M]=J,M++}else if(U.isPointLight){let J=t.get(U);if(J.color.copy(U.color).multiplyScalar(U.intensity*T),J.distance=U.distance,J.decay=U.decay,U.castShadow){let re=U.shadow,le=i.get(U);le.shadowBias=re.bias,le.shadowNormalBias=re.normalBias,le.shadowRadius=re.radius,le.shadowMapSize=re.mapSize,le.shadowCameraNear=re.camera.near,le.shadowCameraFar=re.camera.far,s.pointShadow[d]=le,s.pointShadowMap[d]=Q,s.pointShadowMatrix[d]=U.shadow.matrix,I++}s.point[d]=J,d++}else if(U.isHemisphereLight){let J=t.get(U);J.skyColor.copy(U.color).multiplyScalar(Z*T),J.groundColor.copy(U.groundColor).multiplyScalar(Z*T),s.hemi[_]=J,_++}}M>0&&(e.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=ue.LTC_FLOAT_1,s.rectAreaLTC2=ue.LTC_FLOAT_2):(s.rectAreaLTC1=ue.LTC_HALF_1,s.rectAreaLTC2=ue.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=ue.LTC_FLOAT_1,s.rectAreaLTC2=ue.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=ue.LTC_HALF_1,s.rectAreaLTC2=ue.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=u,s.ambient[1]=p,s.ambient[2]=x;let H=s.hash;(H.directionalLength!==v||H.pointLength!==d||H.spotLength!==m||H.rectAreaLength!==M||H.hemiLength!==_||H.numDirectionalShadows!==w||H.numPointShadows!==I||H.numSpotShadows!==C||H.numSpotMaps!==P||H.numLightProbes!==b)&&(s.directional.length=v,s.spot.length=m,s.rectArea.length=M,s.point.length=d,s.hemi.length=_,s.directionalShadow.length=w,s.directionalShadowMap.length=w,s.pointShadow.length=I,s.pointShadowMap.length=I,s.spotShadow.length=C,s.spotShadowMap.length=C,s.directionalShadowMatrix.length=w,s.pointShadowMatrix.length=I,s.spotLightMatrix.length=C+P-F,s.spotLightMap.length=P,s.numSpotLightShadowsWithMaps=F,s.numLightProbes=b,H.directionalLength=v,H.pointLength=d,H.spotLength=m,H.rectAreaLength=M,H.hemiLength=_,H.numDirectionalShadows=w,H.numPointShadows=I,H.numSpotShadows=C,H.numSpotMaps=P,H.numLightProbes=b,s.version=q_++)}function h(c,f){let u=0,p=0,x=0,v=0,d=0,m=f.matrixWorldInverse;for(let M=0,_=c.length;M<_;M++){let w=c[M];if(w.isDirectionalLight){let I=s.directional[u];I.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),I.direction.sub(r),I.direction.transformDirection(m),u++}else if(w.isSpotLight){let I=s.spot[x];I.position.setFromMatrixPosition(w.matrixWorld),I.position.applyMatrix4(m),I.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),I.direction.sub(r),I.direction.transformDirection(m),x++}else if(w.isRectAreaLight){let I=s.rectArea[v];I.position.setFromMatrixPosition(w.matrixWorld),I.position.applyMatrix4(m),a.identity(),o.copy(w.matrixWorld),o.premultiply(m),a.extractRotation(o),I.halfWidth.set(w.width*.5,0,0),I.halfHeight.set(0,w.height*.5,0),I.halfWidth.applyMatrix4(a),I.halfHeight.applyMatrix4(a),v++}else if(w.isPointLight){let I=s.point[p];I.position.setFromMatrixPosition(w.matrixWorld),I.position.applyMatrix4(m),p++}else if(w.isHemisphereLight){let I=s.hemi[d];I.direction.setFromMatrixPosition(w.matrixWorld),I.direction.transformDirection(m),d++}}}return{setup:l,setupView:h,state:s}}function af(n,e){let t=new Z_(n,e),i=[],s=[];function r(){i.length=0,s.length=0}function o(f){i.push(f)}function a(f){s.push(f)}function l(f){t.setup(i,f)}function h(f){t.setupView(i,f)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:t},setupLights:l,setupLightsView:h,pushLight:o,pushShadow:a}}function $_(n,e){let t=new WeakMap;function i(r,o=0){let a=t.get(r),l;return a===void 0?(l=new af(n,e),t.set(r,[l])):o>=a.length?(l=new af(n,e),a.push(l)):l=a[o],l}function s(){t=new WeakMap}return{get:i,dispose:s}}var hr=class extends mi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},bc=class extends mi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},J_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,K_=`uniform sampler2D shadow_pass;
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
}`;function j_(n,e,t){let i=new Gr,s=new ve,r=new ve,o=new At,a=new hr({depthPacking:Oo}),l=new bc,h={},c=t.maxTextureSize,f={[ji]:Ln,[Ln]:ji,[Rt]:Rt},u=new Zt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ve},radius:{value:4}},vertexShader:J_,fragmentShader:K_}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let x=new Ft;x.setAttribute("position",new Yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new fe(x,u),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Io;let m=this.type;this.render=function(C,P,F){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||C.length===0)return;let b=n.getRenderTarget(),T=n.getActiveCubeFace(),H=n.getActiveMipmapLevel(),Y=n.state;Y.setBlending(pi),Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let ce=m!==Ci&&this.type===Ci,U=m===Ci&&this.type!==Ci;for(let z=0,Z=C.length;z<Z;z++){let te=C[z],Q=te.shadow;if(Q===void 0){console.warn("THREE.WebGLShadowMap:",te,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;s.copy(Q.mapSize);let J=Q.getFrameExtents();if(s.multiply(J),r.copy(Q.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/J.x),s.x=r.x*J.x,Q.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/J.y),s.y=r.y*J.y,Q.mapSize.y=r.y)),Q.map===null||ce===!0||U===!0){let le=this.type!==Ci?{minFilter:Sn,magFilter:Sn}:{};Q.map!==null&&Q.map.dispose(),Q.map=new on(s.x,s.y,le),Q.map.texture.name=te.name+".shadowMap",Q.camera.updateProjectionMatrix()}n.setRenderTarget(Q.map),n.clear();let re=Q.getViewportCount();for(let le=0;le<re;le++){let Me=Q.getViewport(le);o.set(r.x*Me.x,r.y*Me.y,r.x*Me.z,r.y*Me.w),Y.viewport(o),Q.updateMatrices(te,le),i=Q.getFrustum(),w(P,F,Q.camera,te,this.type)}Q.isPointLightShadow!==!0&&this.type===Ci&&M(Q,F),Q.needsUpdate=!1}m=this.type,d.needsUpdate=!1,n.setRenderTarget(b,T,H)};function M(C,P){let F=e.update(v);u.defines.VSM_SAMPLES!==C.blurSamples&&(u.defines.VSM_SAMPLES=C.blurSamples,p.defines.VSM_SAMPLES=C.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new on(s.x,s.y)),u.uniforms.shadow_pass.value=C.map.texture,u.uniforms.resolution.value=C.mapSize,u.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(P,null,F,u,v,null),p.uniforms.shadow_pass.value=C.mapPass.texture,p.uniforms.resolution.value=C.mapSize,p.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(P,null,F,p,v,null)}function _(C,P,F,b){let T=null,H=F.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(H!==void 0)T=H;else if(T=F.isPointLight===!0?l:a,n.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){let Y=T.uuid,ce=P.uuid,U=h[Y];U===void 0&&(U={},h[Y]=U);let z=U[ce];z===void 0&&(z=T.clone(),U[ce]=z,P.addEventListener("dispose",I)),T=z}if(T.visible=P.visible,T.wireframe=P.wireframe,b===Ci?T.side=P.shadowSide!==null?P.shadowSide:P.side:T.side=P.shadowSide!==null?P.shadowSide:f[P.side],T.alphaMap=P.alphaMap,T.alphaTest=P.alphaTest,T.map=P.map,T.clipShadows=P.clipShadows,T.clippingPlanes=P.clippingPlanes,T.clipIntersection=P.clipIntersection,T.displacementMap=P.displacementMap,T.displacementScale=P.displacementScale,T.displacementBias=P.displacementBias,T.wireframeLinewidth=P.wireframeLinewidth,T.linewidth=P.linewidth,F.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let Y=n.properties.get(T);Y.light=F}return T}function w(C,P,F,b,T){if(C.visible===!1)return;if(C.layers.test(P.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&T===Ci)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,C.matrixWorld);let ce=e.update(C),U=C.material;if(Array.isArray(U)){let z=ce.groups;for(let Z=0,te=z.length;Z<te;Z++){let Q=z[Z],J=U[Q.materialIndex];if(J&&J.visible){let re=_(C,J,b,T);C.onBeforeShadow(n,C,P,F,ce,re,Q),n.renderBufferDirect(F,null,ce,re,C,Q),C.onAfterShadow(n,C,P,F,ce,re,Q)}}}else if(U.visible){let z=_(C,U,b,T);C.onBeforeShadow(n,C,P,F,ce,z,null),n.renderBufferDirect(F,null,ce,z,C,null),C.onAfterShadow(n,C,P,F,ce,z,null)}}let Y=C.children;for(let ce=0,U=Y.length;ce<U;ce++)w(Y[ce],P,F,b,T)}function I(C){C.target.removeEventListener("dispose",I);for(let F in h){let b=h[F],T=C.target.uuid;T in b&&(b[T].dispose(),delete b[T])}}}function Q_(n,e,t){let i=t.isWebGL2;function s(){let D=!1,de=new At,pe=null,He=new At(0,0,0,0);return{setMask:function(Oe){pe!==Oe&&!D&&(n.colorMask(Oe,Oe,Oe,Oe),pe=Oe)},setLocked:function(Oe){D=Oe},setClear:function(Oe,_t,vt,Qt,yn){yn===!0&&(Oe*=Qt,_t*=Qt,vt*=Qt),de.set(Oe,_t,vt,Qt),He.equals(de)===!1&&(n.clearColor(Oe,_t,vt,Qt),He.copy(de))},reset:function(){D=!1,pe=null,He.set(-1,0,0,0)}}}function r(){let D=!1,de=null,pe=null,He=null;return{setTest:function(Oe){Oe?Ke(n.DEPTH_TEST):ke(n.DEPTH_TEST)},setMask:function(Oe){de!==Oe&&!D&&(n.depthMask(Oe),de=Oe)},setFunc:function(Oe){if(pe!==Oe){switch(Oe){case Up:n.depthFunc(n.NEVER);break;case Np:n.depthFunc(n.ALWAYS);break;case Op:n.depthFunc(n.LESS);break;case to:n.depthFunc(n.LEQUAL);break;case Fp:n.depthFunc(n.EQUAL);break;case zp:n.depthFunc(n.GEQUAL);break;case Bp:n.depthFunc(n.GREATER);break;case kp:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}pe=Oe}},setLocked:function(Oe){D=Oe},setClear:function(Oe){He!==Oe&&(n.clearDepth(Oe),He=Oe)},reset:function(){D=!1,de=null,pe=null,He=null}}}function o(){let D=!1,de=null,pe=null,He=null,Oe=null,_t=null,vt=null,Qt=null,yn=null;return{setTest:function(yt){D||(yt?Ke(n.STENCIL_TEST):ke(n.STENCIL_TEST))},setMask:function(yt){de!==yt&&!D&&(n.stencilMask(yt),de=yt)},setFunc:function(yt,Mn,fi){(pe!==yt||He!==Mn||Oe!==fi)&&(n.stencilFunc(yt,Mn,fi),pe=yt,He=Mn,Oe=fi)},setOp:function(yt,Mn,fi){(_t!==yt||vt!==Mn||Qt!==fi)&&(n.stencilOp(yt,Mn,fi),_t=yt,vt=Mn,Qt=fi)},setLocked:function(yt){D=yt},setClear:function(yt){yn!==yt&&(n.clearStencil(yt),yn=yt)},reset:function(){D=!1,de=null,pe=null,He=null,Oe=null,_t=null,vt=null,Qt=null,yn=null}}}let a=new s,l=new r,h=new o,c=new WeakMap,f=new WeakMap,u={},p={},x=new WeakMap,v=[],d=null,m=!1,M=null,_=null,w=null,I=null,C=null,P=null,F=null,b=new ee(0,0,0),T=0,H=!1,Y=null,ce=null,U=null,z=null,Z=null,te=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,J=0,re=n.getParameter(n.VERSION);re.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(re)[1]),Q=J>=1):re.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(re)[1]),Q=J>=2);let le=null,Me={},q=n.getParameter(n.SCISSOR_BOX),ne=n.getParameter(n.VIEWPORT),_e=new At().fromArray(q),Ie=new At().fromArray(ne);function Pe(D,de,pe,He){let Oe=new Uint8Array(4),_t=n.createTexture();n.bindTexture(D,_t),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let vt=0;vt<pe;vt++)i&&(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)?n.texImage3D(de,0,n.RGBA,1,1,He,0,n.RGBA,n.UNSIGNED_BYTE,Oe):n.texImage2D(de+vt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Oe);return _t}let $e={};$e[n.TEXTURE_2D]=Pe(n.TEXTURE_2D,n.TEXTURE_2D,1),$e[n.TEXTURE_CUBE_MAP]=Pe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&($e[n.TEXTURE_2D_ARRAY]=Pe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),$e[n.TEXTURE_3D]=Pe(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),h.setClear(0),Ke(n.DEPTH_TEST),l.setFunc(to),et(!1),R(kh),Ke(n.CULL_FACE),Ae(pi);function Ke(D){u[D]!==!0&&(n.enable(D),u[D]=!0)}function ke(D){u[D]!==!1&&(n.disable(D),u[D]=!1)}function ht(D,de){return p[D]!==de?(n.bindFramebuffer(D,de),p[D]=de,i&&(D===n.DRAW_FRAMEBUFFER&&(p[n.FRAMEBUFFER]=de),D===n.FRAMEBUFFER&&(p[n.DRAW_FRAMEBUFFER]=de)),!0):!1}function B(D,de){let pe=v,He=!1;if(D)if(pe=x.get(de),pe===void 0&&(pe=[],x.set(de,pe)),D.isWebGLMultipleRenderTargets){let Oe=D.texture;if(pe.length!==Oe.length||pe[0]!==n.COLOR_ATTACHMENT0){for(let _t=0,vt=Oe.length;_t<vt;_t++)pe[_t]=n.COLOR_ATTACHMENT0+_t;pe.length=Oe.length,He=!0}}else pe[0]!==n.COLOR_ATTACHMENT0&&(pe[0]=n.COLOR_ATTACHMENT0,He=!0);else pe[0]!==n.BACK&&(pe[0]=n.BACK,He=!0);He&&(t.isWebGL2?n.drawBuffers(pe):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(pe))}function vn(D){return d!==D?(n.useProgram(D),d=D,!0):!1}let Ne={[ms]:n.FUNC_ADD,[vp]:n.FUNC_SUBTRACT,[yp]:n.FUNC_REVERSE_SUBTRACT};if(i)Ne[Vh]=n.MIN,Ne[Wh]=n.MAX;else{let D=e.get("EXT_blend_minmax");D!==null&&(Ne[Vh]=D.MIN_EXT,Ne[Wh]=D.MAX_EXT)}let qe={[Mp]:n.ZERO,[bp]:n.ONE,[Ep]:n.SRC_COLOR,[nc]:n.SRC_ALPHA,[Cp]:n.SRC_ALPHA_SATURATE,[Ap]:n.DST_COLOR,[wp]:n.DST_ALPHA,[Sp]:n.ONE_MINUS_SRC_COLOR,[ic]:n.ONE_MINUS_SRC_ALPHA,[Rp]:n.ONE_MINUS_DST_COLOR,[Tp]:n.ONE_MINUS_DST_ALPHA,[Pp]:n.CONSTANT_COLOR,[Lp]:n.ONE_MINUS_CONSTANT_COLOR,[Ip]:n.CONSTANT_ALPHA,[Dp]:n.ONE_MINUS_CONSTANT_ALPHA};function Ae(D,de,pe,He,Oe,_t,vt,Qt,yn,yt){if(D===pi){m===!0&&(ke(n.BLEND),m=!1);return}if(m===!1&&(Ke(n.BLEND),m=!0),D!==_p){if(D!==M||yt!==H){if((_!==ms||C!==ms)&&(n.blendEquation(n.FUNC_ADD),_=ms,C=ms),yt)switch(D){case Zi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ht:n.blendFunc(n.ONE,n.ONE);break;case Hh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Gh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Zi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ht:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Hh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Gh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}w=null,I=null,P=null,F=null,b.set(0,0,0),T=0,M=D,H=yt}return}Oe=Oe||de,_t=_t||pe,vt=vt||He,(de!==_||Oe!==C)&&(n.blendEquationSeparate(Ne[de],Ne[Oe]),_=de,C=Oe),(pe!==w||He!==I||_t!==P||vt!==F)&&(n.blendFuncSeparate(qe[pe],qe[He],qe[_t],qe[vt]),w=pe,I=He,P=_t,F=vt),(Qt.equals(b)===!1||yn!==T)&&(n.blendColor(Qt.r,Qt.g,Qt.b,yn),b.copy(Qt),T=yn),M=D,H=!1}function Lt(D,de){D.side===Rt?ke(n.CULL_FACE):Ke(n.CULL_FACE);let pe=D.side===Ln;de&&(pe=!pe),et(pe),D.blending===Zi&&D.transparent===!1?Ae(pi):Ae(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),l.setFunc(D.depthFunc),l.setTest(D.depthTest),l.setMask(D.depthWrite),a.setMask(D.colorWrite);let He=D.stencilWrite;h.setTest(He),He&&(h.setMask(D.stencilWriteMask),h.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),h.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),G(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?Ke(n.SAMPLE_ALPHA_TO_COVERAGE):ke(n.SAMPLE_ALPHA_TO_COVERAGE)}function et(D){Y!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),Y=D)}function R(D){D!==gp?(Ke(n.CULL_FACE),D!==ce&&(D===kh?n.cullFace(n.BACK):D===xp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ke(n.CULL_FACE),ce=D}function E(D){D!==U&&(Q&&n.lineWidth(D),U=D)}function G(D,de,pe){D?(Ke(n.POLYGON_OFFSET_FILL),(z!==de||Z!==pe)&&(n.polygonOffset(de,pe),z=de,Z=pe)):ke(n.POLYGON_OFFSET_FILL)}function ae(D){D?Ke(n.SCISSOR_TEST):ke(n.SCISSOR_TEST)}function se(D){D===void 0&&(D=n.TEXTURE0+te-1),le!==D&&(n.activeTexture(D),le=D)}function oe(D,de,pe){pe===void 0&&(le===null?pe=n.TEXTURE0+te-1:pe=le);let He=Me[pe];He===void 0&&(He={type:void 0,texture:void 0},Me[pe]=He),(He.type!==D||He.texture!==de)&&(le!==pe&&(n.activeTexture(pe),le=pe),n.bindTexture(D,de||$e[D]),He.type=D,He.texture=de)}function Re(){let D=Me[le];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function ge(){try{n.compressedTexImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Se(){try{n.compressedTexImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Be(){try{n.texSubImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function tt(){try{n.texSubImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ie(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function pt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function at(){try{n.texStorage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function We(){try{n.texStorage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ue(){try{n.texImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function we(){try{n.texImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function je(D){_e.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),_e.copy(D))}function ft(D){Ie.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),Ie.copy(D))}function Nt(D,de){let pe=f.get(de);pe===void 0&&(pe=new WeakMap,f.set(de,pe));let He=pe.get(D);He===void 0&&(He=n.getUniformBlockIndex(de,D.name),pe.set(D,He))}function it(D,de){let He=f.get(de).get(D);c.get(de)!==He&&(n.uniformBlockBinding(de,He,D.__bindingPointIndex),c.set(de,He))}function he(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},le=null,Me={},p={},x=new WeakMap,v=[],d=null,m=!1,M=null,_=null,w=null,I=null,C=null,P=null,F=null,b=new ee(0,0,0),T=0,H=!1,Y=null,ce=null,U=null,z=null,Z=null,_e.set(0,0,n.canvas.width,n.canvas.height),Ie.set(0,0,n.canvas.width,n.canvas.height),a.reset(),l.reset(),h.reset()}return{buffers:{color:a,depth:l,stencil:h},enable:Ke,disable:ke,bindFramebuffer:ht,drawBuffers:B,useProgram:vn,setBlending:Ae,setMaterial:Lt,setFlipSided:et,setCullFace:R,setLineWidth:E,setPolygonOffset:G,setScissorTest:ae,activeTexture:se,bindTexture:oe,unbindTexture:Re,compressedTexImage2D:ge,compressedTexImage3D:Se,texImage2D:Ue,texImage3D:we,updateUBOMapping:Nt,uniformBlockBinding:it,texStorage2D:at,texStorage3D:We,texSubImage2D:Be,texSubImage3D:tt,compressedTexSubImage2D:ie,compressedTexSubImage3D:pt,scissor:je,viewport:ft,reset:he}}function ev(n,e,t,i,s,r,o){let a=s.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new WeakMap,f,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(R,E){return p?new OffscreenCanvas(R,E):lo("canvas")}function v(R,E,G,ae){let se=1;if((R.width>ae||R.height>ae)&&(se=ae/Math.max(R.width,R.height)),se<1||E===!0)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap){let oe=E?hc:Math.floor,Re=oe(se*R.width),ge=oe(se*R.height);f===void 0&&(f=x(Re,ge));let Se=G?x(Re,ge):f;return Se.width=Re,Se.height=ge,Se.getContext("2d").drawImage(R,0,0,Re,ge),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+R.width+"x"+R.height+") to ("+Re+"x"+ge+")."),Se}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+R.width+"x"+R.height+")."),R;return R}function d(R){return bu(R.width)&&bu(R.height)}function m(R){return a?!1:R.wrapS!==ii||R.wrapT!==ii||R.minFilter!==Sn&&R.minFilter!==Gn}function M(R,E){return R.generateMipmaps&&E&&R.minFilter!==Sn&&R.minFilter!==Gn}function _(R){n.generateMipmap(R)}function w(R,E,G,ae,se=!1){if(a===!1)return E;if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let oe=E;if(E===n.RED&&(G===n.FLOAT&&(oe=n.R32F),G===n.HALF_FLOAT&&(oe=n.R16F),G===n.UNSIGNED_BYTE&&(oe=n.R8)),E===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(oe=n.R8UI),G===n.UNSIGNED_SHORT&&(oe=n.R16UI),G===n.UNSIGNED_INT&&(oe=n.R32UI),G===n.BYTE&&(oe=n.R8I),G===n.SHORT&&(oe=n.R16I),G===n.INT&&(oe=n.R32I)),E===n.RG&&(G===n.FLOAT&&(oe=n.RG32F),G===n.HALF_FLOAT&&(oe=n.RG16F),G===n.UNSIGNED_BYTE&&(oe=n.RG8)),E===n.RGBA){let Re=se?so:mt.getTransfer(ae);G===n.FLOAT&&(oe=n.RGBA32F),G===n.HALF_FLOAT&&(oe=n.RGBA16F),G===n.UNSIGNED_BYTE&&(oe=Re===Mt?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT_4_4_4_4&&(oe=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(oe=n.RGB5_A1)}return(oe===n.R16F||oe===n.R32F||oe===n.RG16F||oe===n.RG32F||oe===n.RGBA16F||oe===n.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function I(R,E,G){return M(R,G)===!0||R.isFramebufferTexture&&R.minFilter!==Sn&&R.minFilter!==Gn?Math.log2(Math.max(E.width,E.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?E.mipmaps.length:1}function C(R){return R===Sn||R===Xh||R===bl?n.NEAREST:n.LINEAR}function P(R){let E=R.target;E.removeEventListener("dispose",P),b(E),E.isVideoTexture&&c.delete(E)}function F(R){let E=R.target;E.removeEventListener("dispose",F),H(E)}function b(R){let E=i.get(R);if(E.__webglInit===void 0)return;let G=R.source,ae=u.get(G);if(ae){let se=ae[E.__cacheKey];se.usedTimes--,se.usedTimes===0&&T(R),Object.keys(ae).length===0&&u.delete(G)}i.remove(R)}function T(R){let E=i.get(R);n.deleteTexture(E.__webglTexture);let G=R.source,ae=u.get(G);delete ae[E.__cacheKey],o.memory.textures--}function H(R){let E=R.texture,G=i.get(R),ae=i.get(E);if(ae.__webglTexture!==void 0&&(n.deleteTexture(ae.__webglTexture),o.memory.textures--),R.depthTexture&&R.depthTexture.dispose(),R.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(G.__webglFramebuffer[se]))for(let oe=0;oe<G.__webglFramebuffer[se].length;oe++)n.deleteFramebuffer(G.__webglFramebuffer[se][oe]);else n.deleteFramebuffer(G.__webglFramebuffer[se]);G.__webglDepthbuffer&&n.deleteRenderbuffer(G.__webglDepthbuffer[se])}else{if(Array.isArray(G.__webglFramebuffer))for(let se=0;se<G.__webglFramebuffer.length;se++)n.deleteFramebuffer(G.__webglFramebuffer[se]);else n.deleteFramebuffer(G.__webglFramebuffer);if(G.__webglDepthbuffer&&n.deleteRenderbuffer(G.__webglDepthbuffer),G.__webglMultisampledFramebuffer&&n.deleteFramebuffer(G.__webglMultisampledFramebuffer),G.__webglColorRenderbuffer)for(let se=0;se<G.__webglColorRenderbuffer.length;se++)G.__webglColorRenderbuffer[se]&&n.deleteRenderbuffer(G.__webglColorRenderbuffer[se]);G.__webglDepthRenderbuffer&&n.deleteRenderbuffer(G.__webglDepthRenderbuffer)}if(R.isWebGLMultipleRenderTargets)for(let se=0,oe=E.length;se<oe;se++){let Re=i.get(E[se]);Re.__webglTexture&&(n.deleteTexture(Re.__webglTexture),o.memory.textures--),i.remove(E[se])}i.remove(E),i.remove(R)}let Y=0;function ce(){Y=0}function U(){let R=Y;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),Y+=1,R}function z(R){let E=[];return E.push(R.wrapS),E.push(R.wrapT),E.push(R.wrapR||0),E.push(R.magFilter),E.push(R.minFilter),E.push(R.anisotropy),E.push(R.internalFormat),E.push(R.format),E.push(R.type),E.push(R.generateMipmaps),E.push(R.premultiplyAlpha),E.push(R.flipY),E.push(R.unpackAlignment),E.push(R.colorSpace),E.join()}function Z(R,E){let G=i.get(R);if(R.isVideoTexture&&Lt(R),R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){let ae=R.image;if(ae===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{_e(G,R,E);return}}t.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+E)}function te(R,E){let G=i.get(R);if(R.version>0&&G.__version!==R.version){_e(G,R,E);return}t.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+E)}function Q(R,E){let G=i.get(R);if(R.version>0&&G.__version!==R.version){_e(G,R,E);return}t.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+E)}function J(R,E){let G=i.get(R);if(R.version>0&&G.__version!==R.version){Ie(G,R,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+E)}let re={[In]:n.REPEAT,[ii]:n.CLAMP_TO_EDGE,[ac]:n.MIRRORED_REPEAT},le={[Sn]:n.NEAREST,[Xh]:n.NEAREST_MIPMAP_NEAREST,[bl]:n.NEAREST_MIPMAP_LINEAR,[Gn]:n.LINEAR,[$p]:n.LINEAR_MIPMAP_NEAREST,[Hr]:n.LINEAR_MIPMAP_LINEAR},Me={[am]:n.NEVER,[fm]:n.ALWAYS,[om]:n.LESS,[Sf]:n.LEQUAL,[lm]:n.EQUAL,[um]:n.GEQUAL,[cm]:n.GREATER,[hm]:n.NOTEQUAL};function q(R,E,G){if(G?(n.texParameteri(R,n.TEXTURE_WRAP_S,re[E.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,re[E.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,re[E.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,le[E.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,le[E.minFilter])):(n.texParameteri(R,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(R,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(E.wrapS!==ii||E.wrapT!==ii)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(R,n.TEXTURE_MAG_FILTER,C(E.magFilter)),n.texParameteri(R,n.TEXTURE_MIN_FILTER,C(E.minFilter)),E.minFilter!==Sn&&E.minFilter!==Gn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),E.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,Me[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let ae=e.get("EXT_texture_filter_anisotropic");if(E.magFilter===Sn||E.minFilter!==bl&&E.minFilter!==Hr||E.type===Yi&&e.has("OES_texture_float_linear")===!1||a===!1&&E.type===Fn&&e.has("OES_texture_half_float_linear")===!1)return;(E.anisotropy>1||i.get(E).__currentAnisotropy)&&(n.texParameterf(R,ae.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy)}}function ne(R,E){let G=!1;R.__webglInit===void 0&&(R.__webglInit=!0,E.addEventListener("dispose",P));let ae=E.source,se=u.get(ae);se===void 0&&(se={},u.set(ae,se));let oe=z(E);if(oe!==R.__cacheKey){se[oe]===void 0&&(se[oe]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,G=!0),se[oe].usedTimes++;let Re=se[R.__cacheKey];Re!==void 0&&(se[R.__cacheKey].usedTimes--,Re.usedTimes===0&&T(E)),R.__cacheKey=oe,R.__webglTexture=se[oe].texture}return G}function _e(R,E,G){let ae=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ae=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ae=n.TEXTURE_3D);let se=ne(R,E),oe=E.source;t.bindTexture(ae,R.__webglTexture,n.TEXTURE0+G);let Re=i.get(oe);if(oe.version!==Re.__version||se===!0){t.activeTexture(n.TEXTURE0+G);let ge=mt.getPrimaries(mt.workingColorSpace),Se=E.colorSpace===Vn?null:mt.getPrimaries(E.colorSpace),Be=E.colorSpace===Vn||ge===Se?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be);let tt=m(E)&&d(E.image)===!1,ie=v(E.image,tt,!1,s.maxTextureSize);ie=et(E,ie);let pt=d(ie)||a,at=r.convert(E.format,E.colorSpace),We=r.convert(E.type),Ue=w(E.internalFormat,at,We,E.colorSpace,E.isVideoTexture);q(ae,E,pt);let we,je=E.mipmaps,ft=a&&E.isVideoTexture!==!0&&Ue!==bf,Nt=Re.__version===void 0||se===!0,it=I(E,ie,pt);if(E.isDepthTexture)Ue=n.DEPTH_COMPONENT,a?E.type===Yi?Ue=n.DEPTH_COMPONENT32F:E.type===qi?Ue=n.DEPTH_COMPONENT24:E.type===_s?Ue=n.DEPTH24_STENCIL8:Ue=n.DEPTH_COMPONENT16:E.type===Yi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),E.format===vs&&Ue===n.DEPTH_COMPONENT&&E.type!==kc&&E.type!==qi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),E.type=qi,We=r.convert(E.type)),E.format===or&&Ue===n.DEPTH_COMPONENT&&(Ue=n.DEPTH_STENCIL,E.type!==_s&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),E.type=_s,We=r.convert(E.type))),Nt&&(ft?t.texStorage2D(n.TEXTURE_2D,1,Ue,ie.width,ie.height):t.texImage2D(n.TEXTURE_2D,0,Ue,ie.width,ie.height,0,at,We,null));else if(E.isDataTexture)if(je.length>0&&pt){ft&&Nt&&t.texStorage2D(n.TEXTURE_2D,it,Ue,je[0].width,je[0].height);for(let he=0,D=je.length;he<D;he++)we=je[he],ft?t.texSubImage2D(n.TEXTURE_2D,he,0,0,we.width,we.height,at,We,we.data):t.texImage2D(n.TEXTURE_2D,he,Ue,we.width,we.height,0,at,We,we.data);E.generateMipmaps=!1}else ft?(Nt&&t.texStorage2D(n.TEXTURE_2D,it,Ue,ie.width,ie.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,ie.width,ie.height,at,We,ie.data)):t.texImage2D(n.TEXTURE_2D,0,Ue,ie.width,ie.height,0,at,We,ie.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ft&&Nt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,it,Ue,je[0].width,je[0].height,ie.depth);for(let he=0,D=je.length;he<D;he++)we=je[he],E.format!==si?at!==null?ft?t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,0,we.width,we.height,ie.depth,at,we.data,0,0):t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,he,Ue,we.width,we.height,ie.depth,0,we.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ft?t.texSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,0,we.width,we.height,ie.depth,at,We,we.data):t.texImage3D(n.TEXTURE_2D_ARRAY,he,Ue,we.width,we.height,ie.depth,0,at,We,we.data)}else{ft&&Nt&&t.texStorage2D(n.TEXTURE_2D,it,Ue,je[0].width,je[0].height);for(let he=0,D=je.length;he<D;he++)we=je[he],E.format!==si?at!==null?ft?t.compressedTexSubImage2D(n.TEXTURE_2D,he,0,0,we.width,we.height,at,we.data):t.compressedTexImage2D(n.TEXTURE_2D,he,Ue,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ft?t.texSubImage2D(n.TEXTURE_2D,he,0,0,we.width,we.height,at,We,we.data):t.texImage2D(n.TEXTURE_2D,he,Ue,we.width,we.height,0,at,We,we.data)}else if(E.isDataArrayTexture)ft?(Nt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,it,Ue,ie.width,ie.height,ie.depth),t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,at,We,ie.data)):t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ue,ie.width,ie.height,ie.depth,0,at,We,ie.data);else if(E.isData3DTexture)ft?(Nt&&t.texStorage3D(n.TEXTURE_3D,it,Ue,ie.width,ie.height,ie.depth),t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,at,We,ie.data)):t.texImage3D(n.TEXTURE_3D,0,Ue,ie.width,ie.height,ie.depth,0,at,We,ie.data);else if(E.isFramebufferTexture){if(Nt)if(ft)t.texStorage2D(n.TEXTURE_2D,it,Ue,ie.width,ie.height);else{let he=ie.width,D=ie.height;for(let de=0;de<it;de++)t.texImage2D(n.TEXTURE_2D,de,Ue,he,D,0,at,We,null),he>>=1,D>>=1}}else if(je.length>0&&pt){ft&&Nt&&t.texStorage2D(n.TEXTURE_2D,it,Ue,je[0].width,je[0].height);for(let he=0,D=je.length;he<D;he++)we=je[he],ft?t.texSubImage2D(n.TEXTURE_2D,he,0,0,at,We,we):t.texImage2D(n.TEXTURE_2D,he,Ue,at,We,we);E.generateMipmaps=!1}else ft?(Nt&&t.texStorage2D(n.TEXTURE_2D,it,Ue,ie.width,ie.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,at,We,ie)):t.texImage2D(n.TEXTURE_2D,0,Ue,at,We,ie);M(E,pt)&&_(ae),Re.__version=oe.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function Ie(R,E,G){if(E.image.length!==6)return;let ae=ne(R,E),se=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+G);let oe=i.get(se);if(se.version!==oe.__version||ae===!0){t.activeTexture(n.TEXTURE0+G);let Re=mt.getPrimaries(mt.workingColorSpace),ge=E.colorSpace===Vn?null:mt.getPrimaries(E.colorSpace),Se=E.colorSpace===Vn||Re===ge?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let Be=E.isCompressedTexture||E.image[0].isCompressedTexture,tt=E.image[0]&&E.image[0].isDataTexture,ie=[];for(let he=0;he<6;he++)!Be&&!tt?ie[he]=v(E.image[he],!1,!0,s.maxCubemapSize):ie[he]=tt?E.image[he].image:E.image[he],ie[he]=et(E,ie[he]);let pt=ie[0],at=d(pt)||a,We=r.convert(E.format,E.colorSpace),Ue=r.convert(E.type),we=w(E.internalFormat,We,Ue,E.colorSpace),je=a&&E.isVideoTexture!==!0,ft=oe.__version===void 0||ae===!0,Nt=I(E,pt,at);q(n.TEXTURE_CUBE_MAP,E,at);let it;if(Be){je&&ft&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Nt,we,pt.width,pt.height);for(let he=0;he<6;he++){it=ie[he].mipmaps;for(let D=0;D<it.length;D++){let de=it[D];E.format!==si?We!==null?je?t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,D,0,0,de.width,de.height,We,de.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,D,we,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):je?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,D,0,0,de.width,de.height,We,Ue,de.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,D,we,de.width,de.height,0,We,Ue,de.data)}}}else{it=E.mipmaps,je&&ft&&(it.length>0&&Nt++,t.texStorage2D(n.TEXTURE_CUBE_MAP,Nt,we,ie[0].width,ie[0].height));for(let he=0;he<6;he++)if(tt){je?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,ie[he].width,ie[he].height,We,Ue,ie[he].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,we,ie[he].width,ie[he].height,0,We,Ue,ie[he].data);for(let D=0;D<it.length;D++){let pe=it[D].image[he].image;je?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,D+1,0,0,pe.width,pe.height,We,Ue,pe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,D+1,we,pe.width,pe.height,0,We,Ue,pe.data)}}else{je?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,We,Ue,ie[he]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,we,We,Ue,ie[he]);for(let D=0;D<it.length;D++){let de=it[D];je?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,D+1,0,0,We,Ue,de.image[he]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,D+1,we,We,Ue,de.image[he])}}}M(E,at)&&_(n.TEXTURE_CUBE_MAP),oe.__version=se.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function Pe(R,E,G,ae,se,oe){let Re=r.convert(G.format,G.colorSpace),ge=r.convert(G.type),Se=w(G.internalFormat,Re,ge,G.colorSpace);if(!i.get(E).__hasExternalTextures){let tt=Math.max(1,E.width>>oe),ie=Math.max(1,E.height>>oe);se===n.TEXTURE_3D||se===n.TEXTURE_2D_ARRAY?t.texImage3D(se,oe,Se,tt,ie,E.depth,0,Re,ge,null):t.texImage2D(se,oe,Se,tt,ie,0,Re,ge,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),Ae(E)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ae,se,i.get(G).__webglTexture,0,qe(E)):(se===n.TEXTURE_2D||se>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ae,se,i.get(G).__webglTexture,oe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function $e(R,E,G){if(n.bindRenderbuffer(n.RENDERBUFFER,R),E.depthBuffer&&!E.stencilBuffer){let ae=a===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(G||Ae(E)){let se=E.depthTexture;se&&se.isDepthTexture&&(se.type===Yi?ae=n.DEPTH_COMPONENT32F:se.type===qi&&(ae=n.DEPTH_COMPONENT24));let oe=qe(E);Ae(E)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,oe,ae,E.width,E.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,oe,ae,E.width,E.height)}else n.renderbufferStorage(n.RENDERBUFFER,ae,E.width,E.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,R)}else if(E.depthBuffer&&E.stencilBuffer){let ae=qe(E);G&&Ae(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ae,n.DEPTH24_STENCIL8,E.width,E.height):Ae(E)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ae,n.DEPTH24_STENCIL8,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,R)}else{let ae=E.isWebGLMultipleRenderTargets===!0?E.texture:[E.texture];for(let se=0;se<ae.length;se++){let oe=ae[se],Re=r.convert(oe.format,oe.colorSpace),ge=r.convert(oe.type),Se=w(oe.internalFormat,Re,ge,oe.colorSpace),Be=qe(E);G&&Ae(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Be,Se,E.width,E.height):Ae(E)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Be,Se,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Se,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ke(R,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(E.depthTexture).__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),Z(E.depthTexture,0);let ae=i.get(E.depthTexture).__webglTexture,se=qe(E);if(E.depthTexture.format===vs)Ae(E)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ae,0,se):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ae,0);else if(E.depthTexture.format===or)Ae(E)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ae,0,se):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ae,0);else throw new Error("Unknown depthTexture format")}function ke(R){let E=i.get(R),G=R.isWebGLCubeRenderTarget===!0;if(R.depthTexture&&!E.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");Ke(E.__webglFramebuffer,R)}else if(G){E.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[ae]),E.__webglDepthbuffer[ae]=n.createRenderbuffer(),$e(E.__webglDepthbuffer[ae],R,!1)}else t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer=n.createRenderbuffer(),$e(E.__webglDepthbuffer,R,!1);t.bindFramebuffer(n.FRAMEBUFFER,null)}function ht(R,E,G){let ae=i.get(R);E!==void 0&&Pe(ae.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&ke(R)}function B(R){let E=R.texture,G=i.get(R),ae=i.get(E);R.addEventListener("dispose",F),R.isWebGLMultipleRenderTargets!==!0&&(ae.__webglTexture===void 0&&(ae.__webglTexture=n.createTexture()),ae.__version=E.version,o.memory.textures++);let se=R.isWebGLCubeRenderTarget===!0,oe=R.isWebGLMultipleRenderTargets===!0,Re=d(R)||a;if(se){G.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(a&&E.mipmaps&&E.mipmaps.length>0){G.__webglFramebuffer[ge]=[];for(let Se=0;Se<E.mipmaps.length;Se++)G.__webglFramebuffer[ge][Se]=n.createFramebuffer()}else G.__webglFramebuffer[ge]=n.createFramebuffer()}else{if(a&&E.mipmaps&&E.mipmaps.length>0){G.__webglFramebuffer=[];for(let ge=0;ge<E.mipmaps.length;ge++)G.__webglFramebuffer[ge]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(oe)if(s.drawBuffers){let ge=R.texture;for(let Se=0,Be=ge.length;Se<Be;Se++){let tt=i.get(ge[Se]);tt.__webglTexture===void 0&&(tt.__webglTexture=n.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&R.samples>0&&Ae(R)===!1){let ge=oe?E:[E];G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let Se=0;Se<ge.length;Se++){let Be=ge[Se];G.__webglColorRenderbuffer[Se]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[Se]);let tt=r.convert(Be.format,Be.colorSpace),ie=r.convert(Be.type),pt=w(Be.internalFormat,tt,ie,Be.colorSpace,R.isXRRenderTarget===!0),at=qe(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,at,pt,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.RENDERBUFFER,G.__webglColorRenderbuffer[Se])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),$e(G.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(se){t.bindTexture(n.TEXTURE_CUBE_MAP,ae.__webglTexture),q(n.TEXTURE_CUBE_MAP,E,Re);for(let ge=0;ge<6;ge++)if(a&&E.mipmaps&&E.mipmaps.length>0)for(let Se=0;Se<E.mipmaps.length;Se++)Pe(G.__webglFramebuffer[ge][Se],R,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Se);else Pe(G.__webglFramebuffer[ge],R,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);M(E,Re)&&_(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(oe){let ge=R.texture;for(let Se=0,Be=ge.length;Se<Be;Se++){let tt=ge[Se],ie=i.get(tt);t.bindTexture(n.TEXTURE_2D,ie.__webglTexture),q(n.TEXTURE_2D,tt,Re),Pe(G.__webglFramebuffer,R,tt,n.COLOR_ATTACHMENT0+Se,n.TEXTURE_2D,0),M(tt,Re)&&_(n.TEXTURE_2D)}t.unbindTexture()}else{let ge=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(a?ge=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(ge,ae.__webglTexture),q(ge,E,Re),a&&E.mipmaps&&E.mipmaps.length>0)for(let Se=0;Se<E.mipmaps.length;Se++)Pe(G.__webglFramebuffer[Se],R,E,n.COLOR_ATTACHMENT0,ge,Se);else Pe(G.__webglFramebuffer,R,E,n.COLOR_ATTACHMENT0,ge,0);M(E,Re)&&_(ge),t.unbindTexture()}R.depthBuffer&&ke(R)}function vn(R){let E=d(R)||a,G=R.isWebGLMultipleRenderTargets===!0?R.texture:[R.texture];for(let ae=0,se=G.length;ae<se;ae++){let oe=G[ae];if(M(oe,E)){let Re=R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,ge=i.get(oe).__webglTexture;t.bindTexture(Re,ge),_(Re),t.unbindTexture()}}}function Ne(R){if(a&&R.samples>0&&Ae(R)===!1){let E=R.isWebGLMultipleRenderTargets?R.texture:[R.texture],G=R.width,ae=R.height,se=n.COLOR_BUFFER_BIT,oe=[],Re=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=i.get(R),Se=R.isWebGLMultipleRenderTargets===!0;if(Se)for(let Be=0;Be<E.length;Be++)t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let Be=0;Be<E.length;Be++){oe.push(n.COLOR_ATTACHMENT0+Be),R.depthBuffer&&oe.push(Re);let tt=ge.__ignoreDepthValues!==void 0?ge.__ignoreDepthValues:!1;if(tt===!1&&(R.depthBuffer&&(se|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&(se|=n.STENCIL_BUFFER_BIT)),Se&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ge.__webglColorRenderbuffer[Be]),tt===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[Re]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[Re])),Se){let ie=i.get(E[Be]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ie,0)}n.blitFramebuffer(0,0,G,ae,0,0,G,ae,se,n.NEAREST),h&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,oe)}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Se)for(let Be=0;Be<E.length;Be++){t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.RENDERBUFFER,ge.__webglColorRenderbuffer[Be]);let tt=i.get(E[Be]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.TEXTURE_2D,tt,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}}function qe(R){return Math.min(s.maxSamples,R.samples)}function Ae(R){let E=i.get(R);return a&&R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Lt(R){let E=o.render.frame;c.get(R)!==E&&(c.set(R,E),R.update())}function et(R,E){let G=R.colorSpace,ae=R.format,se=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||R.format===lc||G!==Di&&G!==Vn&&(mt.getTransfer(G)===Mt?a===!1?e.has("EXT_sRGB")===!0&&ae===si?(R.format=lc,R.minFilter=Gn,R.generateMipmaps=!1):E=co.sRGBToLinear(E):(ae!==si||se!==Ji)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),E}this.allocateTextureUnit=U,this.resetTextureUnits=ce,this.setTexture2D=Z,this.setTexture2DArray=te,this.setTexture3D=Q,this.setTextureCube=J,this.rebindTextures=ht,this.setupRenderTarget=B,this.updateRenderTargetMipmap=vn,this.updateMultisampleRenderTarget=Ne,this.setupDepthRenderbuffer=ke,this.setupFrameBufferTexture=Pe,this.useMultisampledRTT=Ae}function tv(n,e,t){let i=t.isWebGL2;function s(r,o=Vn){let a,l=mt.getTransfer(o);if(r===Ji)return n.UNSIGNED_BYTE;if(r===xf)return n.UNSIGNED_SHORT_4_4_4_4;if(r===_f)return n.UNSIGNED_SHORT_5_5_5_1;if(r===Jp)return n.BYTE;if(r===Kp)return n.SHORT;if(r===kc)return n.UNSIGNED_SHORT;if(r===gf)return n.INT;if(r===qi)return n.UNSIGNED_INT;if(r===Yi)return n.FLOAT;if(r===Fn)return i?n.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===jp)return n.ALPHA;if(r===si)return n.RGBA;if(r===Qp)return n.LUMINANCE;if(r===em)return n.LUMINANCE_ALPHA;if(r===vs)return n.DEPTH_COMPONENT;if(r===or)return n.DEPTH_STENCIL;if(r===lc)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===tm)return n.RED;if(r===vf)return n.RED_INTEGER;if(r===nm)return n.RG;if(r===yf)return n.RG_INTEGER;if(r===Mf)return n.RGBA_INTEGER;if(r===El||r===Sl||r===wl||r===Tl)if(l===Mt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===El)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Sl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===wl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Tl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===El)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Sl)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===wl)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Tl)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===qh||r===Yh||r===Zh||r===$h)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===qh)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Yh)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Zh)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===$h)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===bf)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Jh||r===Kh)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(r===Jh)return l===Mt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===Kh)return l===Mt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===jh||r===Qh||r===eu||r===tu||r===nu||r===iu||r===su||r===ru||r===au||r===ou||r===lu||r===cu||r===hu||r===uu)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(r===jh)return l===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Qh)return l===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===eu)return l===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===tu)return l===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===nu)return l===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===iu)return l===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===su)return l===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===ru)return l===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===au)return l===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===ou)return l===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===lu)return l===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===cu)return l===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===hu)return l===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===uu)return l===Mt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Al||r===fu||r===du)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(r===Al)return l===Mt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===fu)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===du)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===im||r===pu||r===mu||r===gu)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(r===Al)return a.COMPRESSED_RED_RGTC1_EXT;if(r===pu)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===mu)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===gu)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===_s?i?n.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}var Ec=class extends gn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Wt=class extends nn{constructor(){super(),this.isGroup=!0,this.type="Group"}},nv={type:"move"},kr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){o=!0;for(let v of e.hand.values()){let d=t.getJointPose(v,i),m=this._getHandJoint(h,v);d!==null&&(m.matrix.fromArray(d.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=d.radius),m.visible=d!==null}let c=h.joints["index-finger-tip"],f=h.joints["thumb-tip"],u=c.position.distanceTo(f.position),p=.02,x=.005;h.inputState.pinching&&u>p+x?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&u<=p-x&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(nv)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Wt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Sc=class extends Qi{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,h=null,c=null,f=null,u=null,p=null,x=null,v=t.getContextAttributes(),d=null,m=null,M=[],_=[],w=new ve,I=null,C=new gn;C.layers.enable(1),C.viewport=new At;let P=new gn;P.layers.enable(2),P.viewport=new At;let F=[C,P],b=new Ec;b.layers.enable(1),b.layers.enable(2);let T=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ne=M[q];return ne===void 0&&(ne=new kr,M[q]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(q){let ne=M[q];return ne===void 0&&(ne=new kr,M[q]=ne),ne.getGripSpace()},this.getHand=function(q){let ne=M[q];return ne===void 0&&(ne=new kr,M[q]=ne),ne.getHandSpace()};function Y(q){let ne=_.indexOf(q.inputSource);if(ne===-1)return;let _e=M[ne];_e!==void 0&&(_e.update(q.inputSource,q.frame,h||o),_e.dispatchEvent({type:q.type,data:q.inputSource}))}function ce(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",ce),s.removeEventListener("inputsourceschange",U);for(let q=0;q<M.length;q++){let ne=_[q];ne!==null&&(_[q]=null,M[q].disconnect(ne))}T=null,H=null,e.setRenderTarget(d),p=null,u=null,f=null,s=null,m=null,Me.stop(),i.isPresenting=!1,e.setPixelRatio(I),e.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(q){h=q},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(d=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",ce),s.addEventListener("inputsourceschange",U),v.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(w),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let ne={antialias:s.renderState.layers===void 0?v.antialias:!0,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,ne),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),m=new on(p.framebufferWidth,p.framebufferHeight,{format:si,type:Ji,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil})}else{let ne=null,_e=null,Ie=null;v.depth&&(Ie=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=v.stencil?or:vs,_e=v.stencil?_s:qi);let Pe={colorFormat:t.RGBA8,depthFormat:Ie,scaleFactor:r};f=new XRWebGLBinding(s,t),u=f.createProjectionLayer(Pe),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),m=new on(u.textureWidth,u.textureHeight,{format:si,type:Ji,depthTexture:new yo(u.textureWidth,u.textureHeight,_e,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0});let $e=e.properties.get(m);$e.__ignoreDepthValues=u.ignoreDepthValues}m.isXRRenderTarget=!0,this.setFoveation(l),h=null,o=await s.requestReferenceSpace(a),Me.setContext(s),Me.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function U(q){for(let ne=0;ne<q.removed.length;ne++){let _e=q.removed[ne],Ie=_.indexOf(_e);Ie>=0&&(_[Ie]=null,M[Ie].disconnect(_e))}for(let ne=0;ne<q.added.length;ne++){let _e=q.added[ne],Ie=_.indexOf(_e);if(Ie===-1){for(let $e=0;$e<M.length;$e++)if($e>=_.length){_.push(_e),Ie=$e;break}else if(_[$e]===null){_[$e]=_e,Ie=$e;break}if(Ie===-1)break}let Pe=M[Ie];Pe&&Pe.connect(_e)}}let z=new L,Z=new L;function te(q,ne,_e){z.setFromMatrixPosition(ne.matrixWorld),Z.setFromMatrixPosition(_e.matrixWorld);let Ie=z.distanceTo(Z),Pe=ne.projectionMatrix.elements,$e=_e.projectionMatrix.elements,Ke=Pe[14]/(Pe[10]-1),ke=Pe[14]/(Pe[10]+1),ht=(Pe[9]+1)/Pe[5],B=(Pe[9]-1)/Pe[5],vn=(Pe[8]-1)/Pe[0],Ne=($e[8]+1)/$e[0],qe=Ke*vn,Ae=Ke*Ne,Lt=Ie/(-vn+Ne),et=Lt*-vn;ne.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(et),q.translateZ(Lt),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert();let R=Ke+Lt,E=ke+Lt,G=qe-et,ae=Ae+(Ie-et),se=ht*ke/E*R,oe=B*ke/E*R;q.projectionMatrix.makePerspective(G,ae,se,oe,R,E),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}function Q(q,ne){ne===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ne.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;b.near=P.near=C.near=q.near,b.far=P.far=C.far=q.far,(T!==b.near||H!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),T=b.near,H=b.far);let ne=q.parent,_e=b.cameras;Q(b,ne);for(let Ie=0;Ie<_e.length;Ie++)Q(_e[Ie],ne);_e.length===2?te(b,C,P):b.projectionMatrix.copy(C.projectionMatrix),J(q,b,ne)};function J(q,ne,_e){_e===null?q.matrix.copy(ne.matrixWorld):(q.matrix.copy(_e.matrixWorld),q.matrix.invert(),q.matrix.multiply(ne.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ne.projectionMatrix),q.projectionMatrixInverse.copy(ne.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=cc*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(q){l=q,u!==null&&(u.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q)};let re=null;function le(q,ne){if(c=ne.getViewerPose(h||o),x=ne,c!==null){let _e=c.views;p!==null&&(e.setRenderTargetFramebuffer(m,p.framebuffer),e.setRenderTarget(m));let Ie=!1;_e.length!==b.cameras.length&&(b.cameras.length=0,Ie=!0);for(let Pe=0;Pe<_e.length;Pe++){let $e=_e[Pe],Ke=null;if(p!==null)Ke=p.getViewport($e);else{let ht=f.getViewSubImage(u,$e);Ke=ht.viewport,Pe===0&&(e.setRenderTargetTextures(m,ht.colorTexture,u.ignoreDepthValues?void 0:ht.depthStencilTexture),e.setRenderTarget(m))}let ke=F[Pe];ke===void 0&&(ke=new gn,ke.layers.enable(Pe),ke.viewport=new At,F[Pe]=ke),ke.matrix.fromArray($e.transform.matrix),ke.matrix.decompose(ke.position,ke.quaternion,ke.scale),ke.projectionMatrix.fromArray($e.projectionMatrix),ke.projectionMatrixInverse.copy(ke.projectionMatrix).invert(),ke.viewport.set(Ke.x,Ke.y,Ke.width,Ke.height),Pe===0&&(b.matrix.copy(ke.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),Ie===!0&&b.cameras.push(ke)}}for(let _e=0;_e<M.length;_e++){let Ie=_[_e],Pe=M[_e];Ie!==null&&Pe!==void 0&&Pe.update(Ie,ne,h||o)}re&&re(q,ne),ne.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ne}),x=null}let Me=new Rf;Me.setAnimationLoop(le),this.setAnimationLoop=function(q){re=q},this.dispose=function(){}}};function iv(n,e){function t(d,m){d.matrixAutoUpdate===!0&&d.updateMatrix(),m.value.copy(d.matrix)}function i(d,m){m.color.getRGB(d.fogColor.value,Af(n)),m.isFog?(d.fogNear.value=m.near,d.fogFar.value=m.far):m.isFogExp2&&(d.fogDensity.value=m.density)}function s(d,m,M,_,w){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(d,m):m.isMeshToonMaterial?(r(d,m),f(d,m)):m.isMeshPhongMaterial?(r(d,m),c(d,m)):m.isMeshStandardMaterial?(r(d,m),u(d,m),m.isMeshPhysicalMaterial&&p(d,m,w)):m.isMeshMatcapMaterial?(r(d,m),x(d,m)):m.isMeshDepthMaterial?r(d,m):m.isMeshDistanceMaterial?(r(d,m),v(d,m)):m.isMeshNormalMaterial?r(d,m):m.isLineBasicMaterial?(o(d,m),m.isLineDashedMaterial&&a(d,m)):m.isPointsMaterial?l(d,m,M,_):m.isSpriteMaterial?h(d,m):m.isShadowMaterial?(d.color.value.copy(m.color),d.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(d,m){d.opacity.value=m.opacity,m.color&&d.diffuse.value.copy(m.color),m.emissive&&d.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(d.map.value=m.map,t(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,t(m.alphaMap,d.alphaMapTransform)),m.bumpMap&&(d.bumpMap.value=m.bumpMap,t(m.bumpMap,d.bumpMapTransform),d.bumpScale.value=m.bumpScale,m.side===Ln&&(d.bumpScale.value*=-1)),m.normalMap&&(d.normalMap.value=m.normalMap,t(m.normalMap,d.normalMapTransform),d.normalScale.value.copy(m.normalScale),m.side===Ln&&d.normalScale.value.negate()),m.displacementMap&&(d.displacementMap.value=m.displacementMap,t(m.displacementMap,d.displacementMapTransform),d.displacementScale.value=m.displacementScale,d.displacementBias.value=m.displacementBias),m.emissiveMap&&(d.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,d.emissiveMapTransform)),m.specularMap&&(d.specularMap.value=m.specularMap,t(m.specularMap,d.specularMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest);let M=e.get(m).envMap;if(M&&(d.envMap.value=M,d.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=m.reflectivity,d.ior.value=m.ior,d.refractionRatio.value=m.refractionRatio),m.lightMap){d.lightMap.value=m.lightMap;let _=n._useLegacyLights===!0?Math.PI:1;d.lightMapIntensity.value=m.lightMapIntensity*_,t(m.lightMap,d.lightMapTransform)}m.aoMap&&(d.aoMap.value=m.aoMap,d.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,d.aoMapTransform))}function o(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,m.map&&(d.map.value=m.map,t(m.map,d.mapTransform))}function a(d,m){d.dashSize.value=m.dashSize,d.totalSize.value=m.dashSize+m.gapSize,d.scale.value=m.scale}function l(d,m,M,_){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.size.value=m.size*M,d.scale.value=_*.5,m.map&&(d.map.value=m.map,t(m.map,d.uvTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,t(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function h(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.rotation.value=m.rotation,m.map&&(d.map.value=m.map,t(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,t(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function c(d,m){d.specular.value.copy(m.specular),d.shininess.value=Math.max(m.shininess,1e-4)}function f(d,m){m.gradientMap&&(d.gradientMap.value=m.gradientMap)}function u(d,m){d.metalness.value=m.metalness,m.metalnessMap&&(d.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,d.metalnessMapTransform)),d.roughness.value=m.roughness,m.roughnessMap&&(d.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,d.roughnessMapTransform)),e.get(m).envMap&&(d.envMapIntensity.value=m.envMapIntensity)}function p(d,m,M){d.ior.value=m.ior,m.sheen>0&&(d.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),d.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(d.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,d.sheenColorMapTransform)),m.sheenRoughnessMap&&(d.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,d.sheenRoughnessMapTransform))),m.clearcoat>0&&(d.clearcoat.value=m.clearcoat,d.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(d.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,d.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(d.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ln&&d.clearcoatNormalScale.value.negate())),m.iridescence>0&&(d.iridescence.value=m.iridescence,d.iridescenceIOR.value=m.iridescenceIOR,d.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(d.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,d.iridescenceMapTransform)),m.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),m.transmission>0&&(d.transmission.value=m.transmission,d.transmissionSamplerMap.value=M.texture,d.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(d.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,d.transmissionMapTransform)),d.thickness.value=m.thickness,m.thicknessMap&&(d.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=m.attenuationDistance,d.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(d.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(d.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=m.specularIntensity,d.specularColor.value.copy(m.specularColor),m.specularColorMap&&(d.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,d.specularColorMapTransform)),m.specularIntensityMap&&(d.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,d.specularIntensityMapTransform))}function x(d,m){m.matcap&&(d.matcap.value=m.matcap)}function v(d,m){let M=e.get(m).light;d.referencePosition.value.setFromMatrixPosition(M.matrixWorld),d.nearDistance.value=M.shadow.camera.near,d.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function sv(n,e,t,i){let s={},r={},o=[],a=t.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(M,_){let w=_.program;i.uniformBlockBinding(M,w)}function h(M,_){let w=s[M.id];w===void 0&&(x(M),w=c(M),s[M.id]=w,M.addEventListener("dispose",d));let I=_.program;i.updateUBOMapping(M,I);let C=e.render.frame;r[M.id]!==C&&(u(M),r[M.id]=C)}function c(M){let _=f();M.__bindingPointIndex=_;let w=n.createBuffer(),I=M.__size,C=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,I,C),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,w),w}function f(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(M){let _=s[M.id],w=M.uniforms,I=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let C=0,P=w.length;C<P;C++){let F=Array.isArray(w[C])?w[C]:[w[C]];for(let b=0,T=F.length;b<T;b++){let H=F[b];if(p(H,C,b,I)===!0){let Y=H.__offset,ce=Array.isArray(H.value)?H.value:[H.value],U=0;for(let z=0;z<ce.length;z++){let Z=ce[z],te=v(Z);typeof Z=="number"||typeof Z=="boolean"?(H.__data[0]=Z,n.bufferSubData(n.UNIFORM_BUFFER,Y+U,H.__data)):Z.isMatrix3?(H.__data[0]=Z.elements[0],H.__data[1]=Z.elements[1],H.__data[2]=Z.elements[2],H.__data[3]=0,H.__data[4]=Z.elements[3],H.__data[5]=Z.elements[4],H.__data[6]=Z.elements[5],H.__data[7]=0,H.__data[8]=Z.elements[6],H.__data[9]=Z.elements[7],H.__data[10]=Z.elements[8],H.__data[11]=0):(Z.toArray(H.__data,U),U+=te.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,Y,H.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(M,_,w,I){let C=M.value,P=_+"_"+w;if(I[P]===void 0)return typeof C=="number"||typeof C=="boolean"?I[P]=C:I[P]=C.clone(),!0;{let F=I[P];if(typeof C=="number"||typeof C=="boolean"){if(F!==C)return I[P]=C,!0}else if(F.equals(C)===!1)return F.copy(C),!0}return!1}function x(M){let _=M.uniforms,w=0,I=16;for(let P=0,F=_.length;P<F;P++){let b=Array.isArray(_[P])?_[P]:[_[P]];for(let T=0,H=b.length;T<H;T++){let Y=b[T],ce=Array.isArray(Y.value)?Y.value:[Y.value];for(let U=0,z=ce.length;U<z;U++){let Z=ce[U],te=v(Z),Q=w%I;Q!==0&&I-Q<te.boundary&&(w+=I-Q),Y.__data=new Float32Array(te.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=w,w+=te.storage}}}let C=w%I;return C>0&&(w+=I-C),M.__size=w,M.__cache={},this}function v(M){let _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=48,_.storage=48):M.isMatrix4?(_.boundary=64,_.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),_}function d(M){let _=M.target;_.removeEventListener("dispose",d);let w=o.indexOf(_.__bindingPointIndex);o.splice(w,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(let M in s)n.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:l,update:h,dispose:m}}var Vr=class{constructor(e={}){let{canvas:t=pm(),context:i=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:f=!1}=e;this.isWebGLRenderer=!0;let u;i!==null?u=i.getContextAttributes().alpha:u=o;let p=new Uint32Array(4),x=new Int32Array(4),v=null,d=null,m=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=qt,this._useLegacyLights=!1,this.toneMapping=$i,this.toneMappingExposure=1;let _=this,w=!1,I=0,C=0,P=null,F=-1,b=null,T=new At,H=new At,Y=null,ce=new ee(0),U=0,z=t.width,Z=t.height,te=1,Q=null,J=null,re=new At(0,0,z,Z),le=new At(0,0,z,Z),Me=!1,q=new Gr,ne=!1,_e=!1,Ie=null,Pe=new Dt,$e=new ve,Ke=new L,ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function ht(){return P===null?te:1}let B=i;function vn(S,O){for(let V=0;V<S.length;V++){let W=S[V],k=t.getContext(W,O);if(k!==null)return k}return null}try{let S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Bc}`),t.addEventListener("webglcontextlost",he,!1),t.addEventListener("webglcontextrestored",D,!1),t.addEventListener("webglcontextcreationerror",de,!1),B===null){let O=["webgl2","webgl","experimental-webgl"];if(_.isWebGL1Renderer===!0&&O.shift(),B=vn(O,S),B===null)throw vn(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&B instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),B.getShaderPrecisionFormat===void 0&&(B.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Ne,qe,Ae,Lt,et,R,E,G,ae,se,oe,Re,ge,Se,Be,tt,ie,pt,at,We,Ue,we,je,ft;function Nt(){Ne=new Ex(B),qe=new xx(B,Ne,e),Ne.init(qe),we=new tv(B,Ne,qe),Ae=new Q_(B,Ne,qe),Lt=new Tx(B),et=new H_,R=new ev(B,Ne,Ae,et,qe,we,Lt),E=new vx(_),G=new bx(_),ae=new Um(B,qe),je=new mx(B,Ne,ae,qe),se=new Sx(B,ae,Lt,je),oe=new Px(B,se,ae,Lt),at=new Cx(B,qe,R),tt=new _x(et),Re=new k_(_,E,G,Ne,qe,je,tt),ge=new iv(_,et),Se=new V_,Be=new $_(Ne,qe),pt=new px(_,E,G,Ae,oe,u,l),ie=new j_(_,oe,qe),ft=new sv(B,Lt,qe,Ae),We=new gx(B,Ne,Lt,qe),Ue=new wx(B,Ne,Lt,qe),Lt.programs=Re.programs,_.capabilities=qe,_.extensions=Ne,_.properties=et,_.renderLists=Se,_.shadowMap=ie,_.state=Ae,_.info=Lt}Nt();let it=new Sc(_,B);this.xr=it,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let S=Ne.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Ne.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return te},this.setPixelRatio=function(S){S!==void 0&&(te=S,this.setSize(z,Z,!1))},this.getSize=function(S){return S.set(z,Z)},this.setSize=function(S,O,V=!0){if(it.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=S,Z=O,t.width=Math.floor(S*te),t.height=Math.floor(O*te),V===!0&&(t.style.width=S+"px",t.style.height=O+"px"),this.setViewport(0,0,S,O)},this.getDrawingBufferSize=function(S){return S.set(z*te,Z*te).floor()},this.setDrawingBufferSize=function(S,O,V){z=S,Z=O,te=V,t.width=Math.floor(S*V),t.height=Math.floor(O*V),this.setViewport(0,0,S,O)},this.getCurrentViewport=function(S){return S.copy(T)},this.getViewport=function(S){return S.copy(re)},this.setViewport=function(S,O,V,W){S.isVector4?re.set(S.x,S.y,S.z,S.w):re.set(S,O,V,W),Ae.viewport(T.copy(re).multiplyScalar(te).floor())},this.getScissor=function(S){return S.copy(le)},this.setScissor=function(S,O,V,W){S.isVector4?le.set(S.x,S.y,S.z,S.w):le.set(S,O,V,W),Ae.scissor(H.copy(le).multiplyScalar(te).floor())},this.getScissorTest=function(){return Me},this.setScissorTest=function(S){Ae.setScissorTest(Me=S)},this.setOpaqueSort=function(S){Q=S},this.setTransparentSort=function(S){J=S},this.getClearColor=function(S){return S.copy(pt.getClearColor())},this.setClearColor=function(){pt.setClearColor.apply(pt,arguments)},this.getClearAlpha=function(){return pt.getClearAlpha()},this.setClearAlpha=function(){pt.setClearAlpha.apply(pt,arguments)},this.clear=function(S=!0,O=!0,V=!0){let W=0;if(S){let k=!1;if(P!==null){let ye=P.texture.format;k=ye===Mf||ye===yf||ye===vf}if(k){let ye=P.texture.type,Ce=ye===Ji||ye===qi||ye===kc||ye===_s||ye===xf||ye===_f,ze=pt.getClearColor(),Ge=pt.getClearAlpha(),nt=ze.r,Ye=ze.g,Je=ze.b;Ce?(p[0]=nt,p[1]=Ye,p[2]=Je,p[3]=Ge,B.clearBufferuiv(B.COLOR,0,p)):(x[0]=nt,x[1]=Ye,x[2]=Je,x[3]=Ge,B.clearBufferiv(B.COLOR,0,x))}else W|=B.COLOR_BUFFER_BIT}O&&(W|=B.DEPTH_BUFFER_BIT),V&&(W|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",he,!1),t.removeEventListener("webglcontextrestored",D,!1),t.removeEventListener("webglcontextcreationerror",de,!1),Se.dispose(),Be.dispose(),et.dispose(),E.dispose(),G.dispose(),oe.dispose(),je.dispose(),ft.dispose(),Re.dispose(),it.dispose(),it.removeEventListener("sessionstart",yn),it.removeEventListener("sessionend",yt),Ie&&(Ie.dispose(),Ie=null),Mn.stop()};function he(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function D(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let S=Lt.autoReset,O=ie.enabled,V=ie.autoUpdate,W=ie.needsUpdate,k=ie.type;Nt(),Lt.autoReset=S,ie.enabled=O,ie.autoUpdate=V,ie.needsUpdate=W,ie.type=k}function de(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function pe(S){let O=S.target;O.removeEventListener("dispose",pe),He(O)}function He(S){Oe(S),et.remove(S)}function Oe(S){let O=et.get(S).programs;O!==void 0&&(O.forEach(function(V){Re.releaseProgram(V)}),S.isShaderMaterial&&Re.releaseShaderCache(S))}this.renderBufferDirect=function(S,O,V,W,k,ye){O===null&&(O=ke);let Ce=k.isMesh&&k.matrixWorld.determinant()<0,ze=fp(S,O,V,W,k);Ae.setMaterial(W,Ce);let Ge=V.index,nt=1;if(W.wireframe===!0){if(Ge=se.getWireframeAttribute(V),Ge===void 0)return;nt=2}let Ye=V.drawRange,Je=V.attributes.position,kt=Ye.start*nt,Un=(Ye.start+Ye.count)*nt;ye!==null&&(kt=Math.max(kt,ye.start*nt),Un=Math.min(Un,(ye.start+ye.count)*nt)),Ge!==null?(kt=Math.max(kt,0),Un=Math.min(Un,Ge.count)):Je!=null&&(kt=Math.max(kt,0),Un=Math.min(Un,Je.count));let en=Un-kt;if(en<0||en===1/0)return;je.setup(k,W,ze,V,Ge);let Ei,It=We;if(Ge!==null&&(Ei=ae.get(Ge),It=Ue,It.setIndex(Ei)),k.isMesh)W.wireframe===!0?(Ae.setLineWidth(W.wireframeLinewidth*ht()),It.setMode(B.LINES)):It.setMode(B.TRIANGLES);else if(k.isLine){let st=W.linewidth;st===void 0&&(st=1),Ae.setLineWidth(st*ht()),k.isLineSegments?It.setMode(B.LINES):k.isLineLoop?It.setMode(B.LINE_LOOP):It.setMode(B.LINE_STRIP)}else k.isPoints?It.setMode(B.POINTS):k.isSprite&&It.setMode(B.TRIANGLES);if(k.isBatchedMesh)It.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else if(k.isInstancedMesh)It.renderInstances(kt,en,k.count);else if(V.isInstancedBufferGeometry){let st=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,_l=Math.min(V.instanceCount,st);It.renderInstances(kt,en,_l)}else It.render(kt,en)};function _t(S,O,V){S.transparent===!0&&S.side===Rt&&S.forceSinglePass===!1?(S.side=Ln,S.needsUpdate=!0,Aa(S,O,V),S.side=ji,S.needsUpdate=!0,Aa(S,O,V),S.side=Rt):Aa(S,O,V)}this.compile=function(S,O,V=null){V===null&&(V=S),d=Be.get(V),d.init(),M.push(d),V.traverseVisible(function(k){k.isLight&&k.layers.test(O.layers)&&(d.pushLight(k),k.castShadow&&d.pushShadow(k))}),S!==V&&S.traverseVisible(function(k){k.isLight&&k.layers.test(O.layers)&&(d.pushLight(k),k.castShadow&&d.pushShadow(k))}),d.setupLights(_._useLegacyLights);let W=new Set;return S.traverse(function(k){let ye=k.material;if(ye)if(Array.isArray(ye))for(let Ce=0;Ce<ye.length;Ce++){let ze=ye[Ce];_t(ze,V,k),W.add(ze)}else _t(ye,V,k),W.add(ye)}),M.pop(),d=null,W},this.compileAsync=function(S,O,V=null){let W=this.compile(S,O,V);return new Promise(k=>{function ye(){if(W.forEach(function(Ce){et.get(Ce).currentProgram.isReady()&&W.delete(Ce)}),W.size===0){k(S);return}setTimeout(ye,10)}Ne.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let vt=null;function Qt(S){vt&&vt(S)}function yn(){Mn.stop()}function yt(){Mn.start()}let Mn=new Rf;Mn.setAnimationLoop(Qt),typeof self<"u"&&Mn.setContext(self),this.setAnimationLoop=function(S){vt=S,it.setAnimationLoop(S),S===null?Mn.stop():Mn.start()},it.addEventListener("sessionstart",yn),it.addEventListener("sessionend",yt),this.render=function(S,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(it.cameraAutoUpdate===!0&&it.updateCamera(O),O=it.getCamera()),S.isScene===!0&&S.onBeforeRender(_,S,O,P),d=Be.get(S,M.length),d.init(),M.push(d),Pe.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),q.setFromProjectionMatrix(Pe),_e=this.localClippingEnabled,ne=tt.init(this.clippingPlanes,_e),v=Se.get(S,m.length),v.init(),m.push(v),fi(S,O,0,_.sortObjects),v.finish(),_.sortObjects===!0&&v.sort(Q,J),this.info.render.frame++,ne===!0&&tt.beginShadows();let V=d.state.shadowsArray;if(ie.render(V,S,O),ne===!0&&tt.endShadows(),this.info.autoReset===!0&&this.info.reset(),pt.render(v,S),d.setupLights(_._useLegacyLights),O.isArrayCamera){let W=O.cameras;for(let k=0,ye=W.length;k<ye;k++){let Ce=W[k];Uh(v,S,Ce,Ce.viewport)}}else Uh(v,S,O);P!==null&&(R.updateMultisampleRenderTarget(P),R.updateRenderTargetMipmap(P)),S.isScene===!0&&S.onAfterRender(_,S,O),je.resetDefaultState(),F=-1,b=null,M.pop(),M.length>0?d=M[M.length-1]:d=null,m.pop(),m.length>0?v=m[m.length-1]:v=null};function fi(S,O,V,W){if(S.visible===!1)return;if(S.layers.test(O.layers)){if(S.isGroup)V=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(O);else if(S.isLight)d.pushLight(S),S.castShadow&&d.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||q.intersectsSprite(S)){W&&Ke.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Pe);let Ce=oe.update(S),ze=S.material;ze.visible&&v.push(S,Ce,ze,V,Ke.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||q.intersectsObject(S))){let Ce=oe.update(S),ze=S.material;if(W&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ke.copy(S.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),Ke.copy(Ce.boundingSphere.center)),Ke.applyMatrix4(S.matrixWorld).applyMatrix4(Pe)),Array.isArray(ze)){let Ge=Ce.groups;for(let nt=0,Ye=Ge.length;nt<Ye;nt++){let Je=Ge[nt],kt=ze[Je.materialIndex];kt&&kt.visible&&v.push(S,Ce,kt,V,Ke.z,Je)}}else ze.visible&&v.push(S,Ce,ze,V,Ke.z,null)}}let ye=S.children;for(let Ce=0,ze=ye.length;Ce<ze;Ce++)fi(ye[Ce],O,V,W)}function Uh(S,O,V,W){let k=S.opaque,ye=S.transmissive,Ce=S.transparent;d.setupLightsView(V),ne===!0&&tt.setGlobalState(_.clippingPlanes,V),ye.length>0&&up(k,ye,O,V),W&&Ae.viewport(T.copy(W)),k.length>0&&Ta(k,O,V),ye.length>0&&Ta(ye,O,V),Ce.length>0&&Ta(Ce,O,V),Ae.buffers.depth.setTest(!0),Ae.buffers.depth.setMask(!0),Ae.buffers.color.setMask(!0),Ae.setPolygonOffset(!1)}function up(S,O,V,W){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;let ye=qe.isWebGL2;Ie===null&&(Ie=new on(1,1,{generateMipmaps:!0,type:Ne.has("EXT_color_buffer_half_float")?Fn:Ji,minFilter:Hr,samples:ye?4:0})),_.getDrawingBufferSize($e),ye?Ie.setSize($e.x,$e.y):Ie.setSize(hc($e.x),hc($e.y));let Ce=_.getRenderTarget();_.setRenderTarget(Ie),_.getClearColor(ce),U=_.getClearAlpha(),U<1&&_.setClearColor(16777215,.5),_.clear();let ze=_.toneMapping;_.toneMapping=$i,Ta(S,V,W),R.updateMultisampleRenderTarget(Ie),R.updateRenderTargetMipmap(Ie);let Ge=!1;for(let nt=0,Ye=O.length;nt<Ye;nt++){let Je=O[nt],kt=Je.object,Un=Je.geometry,en=Je.material,Ei=Je.group;if(en.side===Rt&&kt.layers.test(W.layers)){let It=en.side;en.side=Ln,en.needsUpdate=!0,Nh(kt,V,W,Un,en,Ei),en.side=It,en.needsUpdate=!0,Ge=!0}}Ge===!0&&(R.updateMultisampleRenderTarget(Ie),R.updateRenderTargetMipmap(Ie)),_.setRenderTarget(Ce),_.setClearColor(ce,U),_.toneMapping=ze}function Ta(S,O,V){let W=O.isScene===!0?O.overrideMaterial:null;for(let k=0,ye=S.length;k<ye;k++){let Ce=S[k],ze=Ce.object,Ge=Ce.geometry,nt=W===null?Ce.material:W,Ye=Ce.group;ze.layers.test(V.layers)&&Nh(ze,O,V,Ge,nt,Ye)}}function Nh(S,O,V,W,k,ye){S.onBeforeRender(_,O,V,W,k,ye),S.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),k.onBeforeRender(_,O,V,W,S,ye),k.transparent===!0&&k.side===Rt&&k.forceSinglePass===!1?(k.side=Ln,k.needsUpdate=!0,_.renderBufferDirect(V,O,W,k,S,ye),k.side=ji,k.needsUpdate=!0,_.renderBufferDirect(V,O,W,k,S,ye),k.side=Rt):_.renderBufferDirect(V,O,W,k,S,ye),S.onAfterRender(_,O,V,W,k,ye)}function Aa(S,O,V){O.isScene!==!0&&(O=ke);let W=et.get(S),k=d.state.lights,ye=d.state.shadowsArray,Ce=k.state.version,ze=Re.getParameters(S,k.state,ye,O,V),Ge=Re.getProgramCacheKey(ze),nt=W.programs;W.environment=S.isMeshStandardMaterial?O.environment:null,W.fog=O.fog,W.envMap=(S.isMeshStandardMaterial?G:E).get(S.envMap||W.environment),nt===void 0&&(S.addEventListener("dispose",pe),nt=new Map,W.programs=nt);let Ye=nt.get(Ge);if(Ye!==void 0){if(W.currentProgram===Ye&&W.lightsStateVersion===Ce)return Fh(S,ze),Ye}else ze.uniforms=Re.getUniforms(S),S.onBuild(V,ze,_),S.onBeforeCompile(ze,_),Ye=Re.acquireProgram(ze,Ge),nt.set(Ge,Ye),W.uniforms=ze.uniforms;let Je=W.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Je.clippingPlanes=tt.uniform),Fh(S,ze),W.needsLights=pp(S),W.lightsStateVersion=Ce,W.needsLights&&(Je.ambientLightColor.value=k.state.ambient,Je.lightProbe.value=k.state.probe,Je.directionalLights.value=k.state.directional,Je.directionalLightShadows.value=k.state.directionalShadow,Je.spotLights.value=k.state.spot,Je.spotLightShadows.value=k.state.spotShadow,Je.rectAreaLights.value=k.state.rectArea,Je.ltc_1.value=k.state.rectAreaLTC1,Je.ltc_2.value=k.state.rectAreaLTC2,Je.pointLights.value=k.state.point,Je.pointLightShadows.value=k.state.pointShadow,Je.hemisphereLights.value=k.state.hemi,Je.directionalShadowMap.value=k.state.directionalShadowMap,Je.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Je.spotShadowMap.value=k.state.spotShadowMap,Je.spotLightMatrix.value=k.state.spotLightMatrix,Je.spotLightMap.value=k.state.spotLightMap,Je.pointShadowMap.value=k.state.pointShadowMap,Je.pointShadowMatrix.value=k.state.pointShadowMatrix),W.currentProgram=Ye,W.uniformsList=null,Ye}function Oh(S){if(S.uniformsList===null){let O=S.currentProgram.getUniforms();S.uniformsList=sr.seqWithValue(O.seq,S.uniforms)}return S.uniformsList}function Fh(S,O){let V=et.get(S);V.outputColorSpace=O.outputColorSpace,V.batching=O.batching,V.instancing=O.instancing,V.instancingColor=O.instancingColor,V.skinning=O.skinning,V.morphTargets=O.morphTargets,V.morphNormals=O.morphNormals,V.morphColors=O.morphColors,V.morphTargetsCount=O.morphTargetsCount,V.numClippingPlanes=O.numClippingPlanes,V.numIntersection=O.numClipIntersection,V.vertexAlphas=O.vertexAlphas,V.vertexTangents=O.vertexTangents,V.toneMapping=O.toneMapping}function fp(S,O,V,W,k){O.isScene!==!0&&(O=ke),R.resetTextureUnits();let ye=O.fog,Ce=W.isMeshStandardMaterial?O.environment:null,ze=P===null?_.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Di,Ge=(W.isMeshStandardMaterial?G:E).get(W.envMap||Ce),nt=W.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Ye=!!V.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Je=!!V.morphAttributes.position,kt=!!V.morphAttributes.normal,Un=!!V.morphAttributes.color,en=$i;W.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(en=_.toneMapping);let Ei=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,It=Ei!==void 0?Ei.length:0,st=et.get(W),_l=d.state.lights;if(ne===!0&&(_e===!0||S!==b)){let kn=S===b&&W.id===F;tt.setState(W,S,kn)}let Ot=!1;W.version===st.__version?(st.needsLights&&st.lightsStateVersion!==_l.state.version||st.outputColorSpace!==ze||k.isBatchedMesh&&st.batching===!1||!k.isBatchedMesh&&st.batching===!0||k.isInstancedMesh&&st.instancing===!1||!k.isInstancedMesh&&st.instancing===!0||k.isSkinnedMesh&&st.skinning===!1||!k.isSkinnedMesh&&st.skinning===!0||k.isInstancedMesh&&st.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&st.instancingColor===!1&&k.instanceColor!==null||st.envMap!==Ge||W.fog===!0&&st.fog!==ye||st.numClippingPlanes!==void 0&&(st.numClippingPlanes!==tt.numPlanes||st.numIntersection!==tt.numIntersection)||st.vertexAlphas!==nt||st.vertexTangents!==Ye||st.morphTargets!==Je||st.morphNormals!==kt||st.morphColors!==Un||st.toneMapping!==en||qe.isWebGL2===!0&&st.morphTargetsCount!==It)&&(Ot=!0):(Ot=!0,st.__version=W.version);let ls=st.currentProgram;Ot===!0&&(ls=Aa(W,O,k));let zh=!1,Rr=!1,vl=!1,dn=ls.getUniforms(),cs=st.uniforms;if(Ae.useProgram(ls.program)&&(zh=!0,Rr=!0,vl=!0),W.id!==F&&(F=W.id,Rr=!0),zh||b!==S){dn.setValue(B,"projectionMatrix",S.projectionMatrix),dn.setValue(B,"viewMatrix",S.matrixWorldInverse);let kn=dn.map.cameraPosition;kn!==void 0&&kn.setValue(B,Ke.setFromMatrixPosition(S.matrixWorld)),qe.logarithmicDepthBuffer&&dn.setValue(B,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&dn.setValue(B,"isOrthographic",S.isOrthographicCamera===!0),b!==S&&(b=S,Rr=!0,vl=!0)}if(k.isSkinnedMesh){dn.setOptional(B,k,"bindMatrix"),dn.setOptional(B,k,"bindMatrixInverse");let kn=k.skeleton;kn&&(qe.floatVertexTextures?(kn.boneTexture===null&&kn.computeBoneTexture(),dn.setValue(B,"boneTexture",kn.boneTexture,R)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}k.isBatchedMesh&&(dn.setOptional(B,k,"batchingTexture"),dn.setValue(B,"batchingTexture",k._matricesTexture,R));let yl=V.morphAttributes;if((yl.position!==void 0||yl.normal!==void 0||yl.color!==void 0&&qe.isWebGL2===!0)&&at.update(k,V,ls),(Rr||st.receiveShadow!==k.receiveShadow)&&(st.receiveShadow=k.receiveShadow,dn.setValue(B,"receiveShadow",k.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(cs.envMap.value=Ge,cs.flipEnvMap.value=Ge.isCubeTexture&&Ge.isRenderTargetTexture===!1?-1:1),Rr&&(dn.setValue(B,"toneMappingExposure",_.toneMappingExposure),st.needsLights&&dp(cs,vl),ye&&W.fog===!0&&ge.refreshFogUniforms(cs,ye),ge.refreshMaterialUniforms(cs,W,te,Z,Ie),sr.upload(B,Oh(st),cs,R)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(sr.upload(B,Oh(st),cs,R),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&dn.setValue(B,"center",k.center),dn.setValue(B,"modelViewMatrix",k.modelViewMatrix),dn.setValue(B,"normalMatrix",k.normalMatrix),dn.setValue(B,"modelMatrix",k.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let kn=W.uniformsGroups;for(let Ml=0,mp=kn.length;Ml<mp;Ml++)if(qe.isWebGL2){let Bh=kn[Ml];ft.update(Bh,ls),ft.bind(Bh,ls)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return ls}function dp(S,O){S.ambientLightColor.needsUpdate=O,S.lightProbe.needsUpdate=O,S.directionalLights.needsUpdate=O,S.directionalLightShadows.needsUpdate=O,S.pointLights.needsUpdate=O,S.pointLightShadows.needsUpdate=O,S.spotLights.needsUpdate=O,S.spotLightShadows.needsUpdate=O,S.rectAreaLights.needsUpdate=O,S.hemisphereLights.needsUpdate=O}function pp(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(S,O,V){et.get(S.texture).__webglTexture=O,et.get(S.depthTexture).__webglTexture=V;let W=et.get(S);W.__hasExternalTextures=!0,W.__hasExternalTextures&&(W.__autoAllocateDepthBuffer=V===void 0,W.__autoAllocateDepthBuffer||Ne.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(S,O){let V=et.get(S);V.__webglFramebuffer=O,V.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(S,O=0,V=0){P=S,I=O,C=V;let W=!0,k=null,ye=!1,Ce=!1;if(S){let Ge=et.get(S);Ge.__useDefaultFramebuffer!==void 0?(Ae.bindFramebuffer(B.FRAMEBUFFER,null),W=!1):Ge.__webglFramebuffer===void 0?R.setupRenderTarget(S):Ge.__hasExternalTextures&&R.rebindTextures(S,et.get(S.texture).__webglTexture,et.get(S.depthTexture).__webglTexture);let nt=S.texture;(nt.isData3DTexture||nt.isDataArrayTexture||nt.isCompressedArrayTexture)&&(Ce=!0);let Ye=et.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ye[O])?k=Ye[O][V]:k=Ye[O],ye=!0):qe.isWebGL2&&S.samples>0&&R.useMultisampledRTT(S)===!1?k=et.get(S).__webglMultisampledFramebuffer:Array.isArray(Ye)?k=Ye[V]:k=Ye,T.copy(S.viewport),H.copy(S.scissor),Y=S.scissorTest}else T.copy(re).multiplyScalar(te).floor(),H.copy(le).multiplyScalar(te).floor(),Y=Me;if(Ae.bindFramebuffer(B.FRAMEBUFFER,k)&&qe.drawBuffers&&W&&Ae.drawBuffers(S,k),Ae.viewport(T),Ae.scissor(H),Ae.setScissorTest(Y),ye){let Ge=et.get(S.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+O,Ge.__webglTexture,V)}else if(Ce){let Ge=et.get(S.texture),nt=O||0;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ge.__webglTexture,V||0,nt)}F=-1},this.readRenderTargetPixels=function(S,O,V,W,k,ye,Ce){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=et.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ce!==void 0&&(ze=ze[Ce]),ze){Ae.bindFramebuffer(B.FRAMEBUFFER,ze);try{let Ge=S.texture,nt=Ge.format,Ye=Ge.type;if(nt!==si&&we.convert(nt)!==B.getParameter(B.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Je=Ye===Fn&&(Ne.has("EXT_color_buffer_half_float")||qe.isWebGL2&&Ne.has("EXT_color_buffer_float"));if(Ye!==Ji&&we.convert(Ye)!==B.getParameter(B.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Ye===Yi&&(qe.isWebGL2||Ne.has("OES_texture_float")||Ne.has("WEBGL_color_buffer_float")))&&!Je){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=S.width-W&&V>=0&&V<=S.height-k&&B.readPixels(O,V,W,k,we.convert(nt),we.convert(Ye),ye)}finally{let Ge=P!==null?et.get(P).__webglFramebuffer:null;Ae.bindFramebuffer(B.FRAMEBUFFER,Ge)}}},this.copyFramebufferToTexture=function(S,O,V=0){let W=Math.pow(2,-V),k=Math.floor(O.image.width*W),ye=Math.floor(O.image.height*W);R.setTexture2D(O,0),B.copyTexSubImage2D(B.TEXTURE_2D,V,0,0,S.x,S.y,k,ye),Ae.unbindTexture()},this.copyTextureToTexture=function(S,O,V,W=0){let k=O.image.width,ye=O.image.height,Ce=we.convert(V.format),ze=we.convert(V.type);R.setTexture2D(V,0),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,V.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,V.unpackAlignment),O.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,W,S.x,S.y,k,ye,Ce,ze,O.image.data):O.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,W,S.x,S.y,O.mipmaps[0].width,O.mipmaps[0].height,Ce,O.mipmaps[0].data):B.texSubImage2D(B.TEXTURE_2D,W,S.x,S.y,Ce,ze,O.image),W===0&&V.generateMipmaps&&B.generateMipmap(B.TEXTURE_2D),Ae.unbindTexture()},this.copyTextureToTexture3D=function(S,O,V,W,k=0){if(_.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let ye=S.max.x-S.min.x+1,Ce=S.max.y-S.min.y+1,ze=S.max.z-S.min.z+1,Ge=we.convert(W.format),nt=we.convert(W.type),Ye;if(W.isData3DTexture)R.setTexture3D(W,0),Ye=B.TEXTURE_3D;else if(W.isDataArrayTexture||W.isCompressedArrayTexture)R.setTexture2DArray(W,0),Ye=B.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,W.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,W.unpackAlignment);let Je=B.getParameter(B.UNPACK_ROW_LENGTH),kt=B.getParameter(B.UNPACK_IMAGE_HEIGHT),Un=B.getParameter(B.UNPACK_SKIP_PIXELS),en=B.getParameter(B.UNPACK_SKIP_ROWS),Ei=B.getParameter(B.UNPACK_SKIP_IMAGES),It=V.isCompressedTexture?V.mipmaps[k]:V.image;B.pixelStorei(B.UNPACK_ROW_LENGTH,It.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,It.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,S.min.x),B.pixelStorei(B.UNPACK_SKIP_ROWS,S.min.y),B.pixelStorei(B.UNPACK_SKIP_IMAGES,S.min.z),V.isDataTexture||V.isData3DTexture?B.texSubImage3D(Ye,k,O.x,O.y,O.z,ye,Ce,ze,Ge,nt,It.data):V.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),B.compressedTexSubImage3D(Ye,k,O.x,O.y,O.z,ye,Ce,ze,Ge,It.data)):B.texSubImage3D(Ye,k,O.x,O.y,O.z,ye,Ce,ze,Ge,nt,It),B.pixelStorei(B.UNPACK_ROW_LENGTH,Je),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,kt),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Un),B.pixelStorei(B.UNPACK_SKIP_ROWS,en),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Ei),k===0&&W.generateMipmaps&&B.generateMipmap(Ye),Ae.unbindTexture()},this.initTexture=function(S){S.isCubeTexture?R.setTextureCube(S,0):S.isData3DTexture?R.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?R.setTexture2DArray(S,0):R.setTexture2D(S,0),Ae.unbindTexture()},this.resetState=function(){I=0,C=0,P=null,Ae.reset(),je.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Hc?"display-p3":"srgb",t.unpackColorSpace=mt.workingColorSpace===zo?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===qt?ys:Ef}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===ys?qt:Di}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},wc=class extends Vr{};wc.prototype.isWebGL1Renderer=!0;var Mo=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new ee(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},bo=class extends nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},Eo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=oc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Ki()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ki()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ki()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},bn=new L,Wr=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)bn.fromBufferAttribute(this,t),bn.applyMatrix4(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)bn.fromBufferAttribute(this,t),bn.applyNormalMatrix(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)bn.fromBufferAttribute(this,t),bn.transformDirection(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}setX(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Li(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Li(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Li(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Li(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),i=gt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),i=gt(i,this.array),s=gt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),i=gt(i,this.array),s=gt(s,this.array),r=gt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Yt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},zt=class extends mi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ee(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Js,Dr=new L,Ks=new L,js=new L,Qs=new ve,Ur=new ve,Uf=new Dt,Ja=new L,Nr=new L,Ka=new L,of=new ve,Ql=new ve,lf=new ve,Gt=class extends nn{constructor(e=new zt){if(super(),this.isSprite=!0,this.type="Sprite",Js===void 0){Js=new Ft;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Eo(t,5);Js.setIndex([0,1,2,0,2,3]),Js.setAttribute("position",new Wr(i,3,0,!1)),Js.setAttribute("uv",new Wr(i,2,3,!1))}this.geometry=Js,this.material=e,this.center=new ve(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ks.setFromMatrixScale(this.matrixWorld),Uf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),js.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ks.multiplyScalar(-js.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;ja(Ja.set(-.5,-.5,0),js,o,Ks,s,r),ja(Nr.set(.5,-.5,0),js,o,Ks,s,r),ja(Ka.set(.5,.5,0),js,o,Ks,s,r),of.set(0,0),Ql.set(1,0),lf.set(1,1);let a=e.ray.intersectTriangle(Ja,Nr,Ka,!1,Dr);if(a===null&&(ja(Nr.set(-.5,.5,0),js,o,Ks,s,r),Ql.set(0,1),a=e.ray.intersectTriangle(Ja,Ka,Nr,!1,Dr),a===null))return;let l=e.ray.origin.distanceTo(Dr);l<e.near||l>e.far||t.push({distance:l,point:Dr.clone(),uv:xs.getInterpolation(Dr,Ja,Nr,Ka,of,Ql,lf,new ve),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function ja(n,e,t,i,s,r){Qs.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Ur.x=r*Qs.x-s*Qs.y,Ur.y=s*Qs.x+r*Qs.y):Ur.copy(Qs),n.copy(e),n.x+=Ur.x,n.y+=Ur.y,n.applyMatrix4(Uf)}var Xr=class extends Yt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},er=new Dt,cf=new Dt,Qa=[],hf=new Ui,rv=new Dt,Or=new fe,Fr=new Ms,bs=class extends fe{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Xr(new Float32Array(i*16),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,rv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ui),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,er),hf.copy(e.boundingBox).applyMatrix4(er),this.boundingBox.union(hf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ms),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,er),Fr.copy(e.boundingSphere).applyMatrix4(er),this.boundingSphere.union(Fr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Or.geometry=this.geometry,Or.material=this.material,Or.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fr.copy(this.boundingSphere),Fr.applyMatrix4(i),e.ray.intersectsSphere(Fr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,er),cf.multiplyMatrices(i,er),Or.matrixWorld=cf,Or.raycast(e,Qa);for(let o=0,a=Qa.length;o<a;o++){let l=Qa[o];l.instanceId=r,l.object=this,t.push(l)}Qa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Xr(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var So=class extends Wn{constructor(e,t,i,s,r,o,a,l,h){super(e,t,i,s,r,o,a,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var wo=class n extends Ft{constructor(e=[new ve(0,-.5),new ve(.5,0),new ve(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=wn(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],h=[],c=1/t,f=new L,u=new ve,p=new L,x=new L,v=new L,d=0,m=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:d=e[M+1].x-e[M].x,m=e[M+1].y-e[M].y,p.x=m*1,p.y=-d,p.z=m*0,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:d=e[M+1].x-e[M].x,m=e[M+1].y-e[M].y,p.x=m*1,p.y=-d,p.z=m*0,x.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(x)}for(let M=0;M<=t;M++){let _=i+M*c*s,w=Math.sin(_),I=Math.cos(_);for(let C=0;C<=e.length-1;C++){f.x=e[C].x*w,f.y=e[C].y,f.z=e[C].x*I,o.push(f.x,f.y,f.z),u.x=M/t,u.y=C/(e.length-1),a.push(u.x,u.y);let P=l[3*C+0]*w,F=l[3*C+1],b=l[3*C+0]*I;h.push(P,F,b)}}for(let M=0;M<t;M++)for(let _=0;_<e.length-1;_++){let w=_+M*e.length,I=w,C=w+e.length,P=w+e.length+1,F=w+1;r.push(I,C,F),r.push(P,F,C)}this.setIndex(r),this.setAttribute("position",new ot(o,3)),this.setAttribute("uv",new ot(a,2)),this.setAttribute("normal",new ot(h,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var ur=class n extends Ft{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],h=new L,c=new ve;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=t;f++,u+=3){let p=i+f/t*s;h.x=e*Math.cos(p),h.y=e*Math.sin(p),o.push(h.x,h.y,h.z),a.push(0,0,1),c.x=(o[u]/e+1)/2,c.y=(o[u+1]/e+1)/2,l.push(c.x,c.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ot(o,3)),this.setAttribute("normal",new ot(a,3)),this.setAttribute("uv",new ot(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Dn=class n extends Ft{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let c=[],f=[],u=[],p=[],x=0,v=[],d=i/2,m=0;M(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(c),this.setAttribute("position",new ot(f,3)),this.setAttribute("normal",new ot(u,3)),this.setAttribute("uv",new ot(p,2));function M(){let w=new L,I=new L,C=0,P=(t-e)/i;for(let F=0;F<=r;F++){let b=[],T=F/r,H=T*(t-e)+e;for(let Y=0;Y<=s;Y++){let ce=Y/s,U=ce*l+a,z=Math.sin(U),Z=Math.cos(U);I.x=H*z,I.y=-T*i+d,I.z=H*Z,f.push(I.x,I.y,I.z),w.set(z,P,Z).normalize(),u.push(w.x,w.y,w.z),p.push(ce,1-T),b.push(x++)}v.push(b)}for(let F=0;F<s;F++)for(let b=0;b<r;b++){let T=v[b][F],H=v[b+1][F],Y=v[b+1][F+1],ce=v[b][F+1];c.push(T,H,ce),c.push(H,Y,ce),C+=6}h.addGroup(m,C,0),m+=C}function _(w){let I=x,C=new ve,P=new L,F=0,b=w===!0?e:t,T=w===!0?1:-1;for(let Y=1;Y<=s;Y++)f.push(0,d*T,0),u.push(0,T,0),p.push(.5,.5),x++;let H=x;for(let Y=0;Y<=s;Y++){let U=Y/s*l+a,z=Math.cos(U),Z=Math.sin(U);P.x=b*Z,P.y=d*T,P.z=b*z,f.push(P.x,P.y,P.z),u.push(0,T,0),C.x=z*.5+.5,C.y=Z*.5*T+.5,p.push(C.x,C.y),x++}for(let Y=0;Y<s;Y++){let ce=I+Y,U=H+Y;w===!0?c.push(U,U+1,ce):c.push(U+1,U,ce),F+=3}h.addGroup(m,F,w===!0?1:2),m+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},qr=class n extends Dn{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Tc=class n extends Ft{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),h(i),c(),this.setAttribute("position",new ot(r,3)),this.setAttribute("normal",new ot(r.slice(),3)),this.setAttribute("uv",new ot(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let _=new L,w=new L,I=new L;for(let C=0;C<t.length;C+=3)p(t[C+0],_),p(t[C+1],w),p(t[C+2],I),l(_,w,I,M)}function l(M,_,w,I){let C=I+1,P=[];for(let F=0;F<=C;F++){P[F]=[];let b=M.clone().lerp(w,F/C),T=_.clone().lerp(w,F/C),H=C-F;for(let Y=0;Y<=H;Y++)Y===0&&F===C?P[F][Y]=b:P[F][Y]=b.clone().lerp(T,Y/H)}for(let F=0;F<C;F++)for(let b=0;b<2*(C-F)-1;b++){let T=Math.floor(b/2);b%2===0?(u(P[F][T+1]),u(P[F+1][T]),u(P[F][T])):(u(P[F][T+1]),u(P[F+1][T+1]),u(P[F+1][T]))}}function h(M){let _=new L;for(let w=0;w<r.length;w+=3)_.x=r[w+0],_.y=r[w+1],_.z=r[w+2],_.normalize().multiplyScalar(M),r[w+0]=_.x,r[w+1]=_.y,r[w+2]=_.z}function c(){let M=new L;for(let _=0;_<r.length;_+=3){M.x=r[_+0],M.y=r[_+1],M.z=r[_+2];let w=d(M)/2/Math.PI+.5,I=m(M)/Math.PI+.5;o.push(w,1-I)}x(),f()}function f(){for(let M=0;M<o.length;M+=6){let _=o[M+0],w=o[M+2],I=o[M+4],C=Math.max(_,w,I),P=Math.min(_,w,I);C>.9&&P<.1&&(_<.2&&(o[M+0]+=1),w<.2&&(o[M+2]+=1),I<.2&&(o[M+4]+=1))}}function u(M){r.push(M.x,M.y,M.z)}function p(M,_){let w=M*3;_.x=e[w+0],_.y=e[w+1],_.z=e[w+2]}function x(){let M=new L,_=new L,w=new L,I=new L,C=new ve,P=new ve,F=new ve;for(let b=0,T=0;b<r.length;b+=9,T+=6){M.set(r[b+0],r[b+1],r[b+2]),_.set(r[b+3],r[b+4],r[b+5]),w.set(r[b+6],r[b+7],r[b+8]),C.set(o[T+0],o[T+1]),P.set(o[T+2],o[T+3]),F.set(o[T+4],o[T+5]),I.copy(M).add(_).add(w).divideScalar(3);let H=d(I);v(C,T+0,M,H),v(P,T+2,_,H),v(F,T+4,w,H)}}function v(M,_,w,I){I<0&&M.x===1&&(o[_]=M.x-1),w.x===0&&w.z===0&&(o[_]=I/2/Math.PI+.5)}function d(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var ts=class n extends Tc{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var To=class n extends Ft{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],h=[],c=new L,f=new L,u=new L;for(let p=0;p<=i;p++)for(let x=0;x<=s;x++){let v=x/s*r,d=p/i*Math.PI*2;f.x=(e+t*Math.cos(d))*Math.cos(v),f.y=(e+t*Math.cos(d))*Math.sin(v),f.z=t*Math.sin(d),a.push(f.x,f.y,f.z),c.x=e*Math.cos(v),c.y=e*Math.sin(v),u.subVectors(f,c).normalize(),l.push(u.x,u.y,u.z),h.push(x/s),h.push(p/i)}for(let p=1;p<=i;p++)for(let x=1;x<=s;x++){let v=(s+1)*p+x-1,d=(s+1)*(p-1)+x-1,m=(s+1)*(p-1)+x,M=(s+1)*p+x;o.push(v,d,M),o.push(d,m,M)}this.setIndex(o),this.setAttribute("position",new ot(a,3)),this.setAttribute("normal",new ot(l,3)),this.setAttribute("uv",new ot(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Ct=class extends mi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fo,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ao=class extends mi{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new ee(16777215),this.specular=new ee(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fo,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Uo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Yr=class extends mi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fo,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Uo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function eo(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function av(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var fr=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ac=class extends fr{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xu,endingEnd:xu}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case _u:r=e,a=2*t-i;break;case vu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case _u:o=e,l=2*i-t;break;case vu:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let h=(i-t)*.5,c=this.valueSize;this._weightPrev=h/(t-a),this._weightNext=h/(l-i),this._offsetPrev=r*c,this._offsetNext=o*c}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,h=l-a,c=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,x=(i-t)/(s-t),v=x*x,d=v*x,m=-u*d+2*u*v-u*x,M=(1+u)*d+(-1.5-2*u)*v+(-.5+u)*x+1,_=(-1-p)*d+(1.5+p)*v+.5*x,w=p*d-p*v;for(let I=0;I!==a;++I)r[I]=m*o[c+I]+M*o[h+I]+_*o[l+I]+w*o[f+I];return r}},Rc=class extends fr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,h=l-a,c=(i-t)/(s-t),f=1-c;for(let u=0;u!==a;++u)r[u]=o[h+u]*f+o[l+u]*c;return r}},Cc=class extends fr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ri=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=eo(t,this.TimeBufferType),this.values=eo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:eo(e.times,Array),values:eo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Cc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Rc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ac(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case no:t=this.InterpolantFactoryMethodDiscrete;break;case io:t=this.InterpolantFactoryMethodLinear;break;case Rl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return no;case this.InterpolantFactoryMethodLinear:return io;case this.InterpolantFactoryMethodSmooth:return Rl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&av(s))for(let a=0,l=s.length;a!==l;++a){let h=s[a];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Rl,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,h=e[a],c=e[a+1];if(h!==c&&(a!==1||h!==e[0]))if(s)l=!0;else{let f=a*i,u=f-i,p=f+i;for(let x=0;x!==i;++x){let v=t[f+x];if(v!==t[u+x]||v!==t[p+x]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*i,u=o*i;for(let p=0;p!==i;++p)t[u+p]=t[f+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,h=0;h!==i;++h)t[l+h]=t[a+h];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};ri.prototype.TimeBufferType=Float32Array;ri.prototype.ValueBufferType=Float32Array;ri.prototype.DefaultInterpolation=io;var Es=class extends ri{};Es.prototype.ValueTypeName="bool";Es.prototype.ValueBufferType=Array;Es.prototype.DefaultInterpolation=no;Es.prototype.InterpolantFactoryMethodLinear=void 0;Es.prototype.InterpolantFactoryMethodSmooth=void 0;var Pc=class extends ri{};Pc.prototype.ValueTypeName="color";var Lc=class extends ri{};Lc.prototype.ValueTypeName="number";var Ic=class extends fr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),h=e*a;for(let c=h+a;h!==c;h+=4)es.slerpFlat(r,0,o,h-a,o,h,l);return r}},Zr=class extends ri{InterpolantFactoryMethodLinear(e){return new Ic(this.times,this.values,this.getValueSize(),e)}};Zr.prototype.ValueTypeName="quaternion";Zr.prototype.DefaultInterpolation=io;Zr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ss=class extends ri{};Ss.prototype.ValueTypeName="string";Ss.prototype.ValueBufferType=Array;Ss.prototype.DefaultInterpolation=no;Ss.prototype.InterpolantFactoryMethodLinear=void 0;Ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Dc=class extends ri{};Dc.prototype.ValueTypeName="vector";var Uc=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(c){a++,r===!1&&s.onStart!==void 0&&s.onStart(c,o,a),r=!0},this.itemEnd=function(c){o++,s.onProgress!==void 0&&s.onProgress(c,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,f){return h.push(c,f),this},this.removeHandler=function(c){let f=h.indexOf(c);return f!==-1&&h.splice(f,2),this},this.getHandler=function(c){for(let f=0,u=h.length;f<u;f+=2){let p=h[f],x=h[f+1];if(p.global&&(p.lastIndex=0),p.test(c))return x}return null}}},ov=new Uc,Nc=class{constructor(e){this.manager=e!==void 0?e:ov,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Nc.DEFAULT_MATERIAL_NAME="__DEFAULT";var $r=class extends nn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ee(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},Ro=class extends $r{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ee(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ec=new Dt,uf=new L,ff=new L,Co=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ve(512,512),this.map=null,this.mapPass=null,this.matrix=new Dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Gr,this._frameExtents=new ve(1,1),this._viewportCount=1,this._viewports=[new At(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;uf.setFromMatrixPosition(e.matrixWorld),t.position.copy(uf),ff.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ff),t.updateMatrixWorld(),ec.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ec),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ec)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var df=new Dt,zr=new L,tc=new L,Oc=class extends Co{constructor(){super(new gn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ve(4,2),this._viewportCount=6,this._viewports=[new At(2,1,1,1),new At(0,1,1,1),new At(3,1,1,1),new At(1,1,1,1),new At(3,0,1,1),new At(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),zr.setFromMatrixPosition(e.matrixWorld),i.position.copy(zr),tc.copy(i.position),tc.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(tc),i.updateMatrixWorld(),s.makeTranslation(-zr.x,-zr.y,-zr.z),df.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(df)}},Jr=class extends $r{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Oc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Fc=class extends Co{constructor(){super(new cr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Po=class extends $r{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.target=new nn,this.shadow=new Fc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Lo=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=pf(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=pf();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function pf(){return(typeof performance>"u"?Date:performance).now()}var Vc="\\[\\]\\.:\\/",lv=new RegExp("["+Vc+"]","g"),Wc="[^"+Vc+"]",cv="[^"+Vc.replace("\\.","")+"]",hv=/((?:WC+[\/:])*)/.source.replace("WC",Wc),uv=/(WCOD+)?/.source.replace("WCOD",cv),fv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wc),dv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wc),pv=new RegExp("^"+hv+uv+fv+dv+"$"),mv=["material","materials","bones","map"],zc=class{constructor(e,t,i){let s=i||Tt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Tt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(lv,"")}static parseTrackName(e){let t=pv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);mv.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===h){h=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(h!==void 0){if(e[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let o=e[s];if(o===void 0){let h=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Tt.Composite=zc;Tt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Tt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Tt.prototype.GetterByBindingType=[Tt.prototype._getValue_direct,Tt.prototype._getValue_array,Tt.prototype._getValue_arrayElement,Tt.prototype._getValue_toArray];Tt.prototype.SetterByBindingTypeAndVersioning=[[Tt.prototype._setValue_direct,Tt.prototype._setValue_direct_setNeedsUpdate,Tt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_array,Tt.prototype._setValue_array_setNeedsUpdate,Tt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_arrayElement,Tt.prototype._setValue_arrayElement_setNeedsUpdate,Tt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_fromArray,Tt.prototype._setValue_fromArray_setNeedsUpdate,Tt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var zy=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Bc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Bc);var ko={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var ai=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},gv=new cr(-1,1,1,-1,0,1),qc=class extends Ft{constructor(){super(),this.setAttribute("position",new ot([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ot([0,2,0,0,2,0],2))}},xv=new qc,mr=class{constructor(e){this._mesh=new fe(xv,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,gv)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var gr=class extends ai{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Zt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=dr.clone(e.uniforms),this.material=new Zt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new mr(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Kr=class extends ai{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Ho=class extends ai{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Go=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new ve);this._width=i.width,this._height=i.height,t=new on(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Fn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new gr(ko),this.copyPass.material.blending=pi,this.clock=new Lo}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Kr!==void 0&&(o instanceof Kr?i=!0:o instanceof Ho&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ve);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Vo=class extends ai{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ee}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor)),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var Nf={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ee(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var xr=class n extends ai{constructor(e,t,i,s){super(),this.strength=t!==void 0?t:1,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new ve(e.x,e.y):new ve(256,256),this.clearColor=new ee(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new on(r,o,{type:Fn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){let u=new on(r,o,{type:Fn});u.texture.name="UnrealBloomPass.h"+f,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let p=new on(r,o,{type:Fn});p.texture.name="UnrealBloomPass.v"+f,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),o=Math.round(o/2)}let a=Nf;this.highPassUniforms=dr.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Zt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new ve(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let c=ko;this.copyUniforms=dr.clone(c.uniforms),this.blendMaterial=new Zt({uniforms:this.copyUniforms,vertexShader:c.vertexShader,fragmentShader:c.fragmentShader,blending:Ht,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new ee,this.oldClearAlpha=1,this.basic=new dt,this.fsQuad=new mr(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ve(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeperableBlurMaterial(e){let t=[];for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new Zt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new ve(.5,.5)},direction:{value:new ve(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new Zt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};xr.BlurDirectionX=new ve(1,0);xr.BlurDirectionY=new ve(0,1);var qo={},Of={},Xo={},Zc=null,Wo=null;function Ff(n,e){Zc=n,Wo=e}function $c(n){let e=Wo&&Wo.art&&Wo.art[n];if(!e)return[];if(e===1)return[n];let t=[];for(let i=1;i<=e;i++)t.push(n+"-"+i);return t}function Jc(n){let e=[];n.forEach(t=>$c(t).forEach(i=>{qo[i]===void 0&&!Of[i]&&(Of[i]=1,e.push(i))}));for(let t=0;t<e.length;t+=80)Zc&&Zc({t:"pics",names:e.slice(t,t+80)})}function zf(n,e){let t=i=>{qo[n]=i;let s=Xo[n];delete Xo[n],(s||[]).forEach(r=>{try{r()}catch{}})};if(!e)return t(null);try{let i=URL.createObjectURL(new Blob([e],{type:"image/webp"})),s=new Image;s.onload=()=>t(s),s.onerror=()=>t(null),s.src=i}catch{t(null)}}function Kc(n){let e=$c(n);if(!e.length)return null;let t=e.map(i=>qo[i]);return t.every(Boolean)?t:null}function ws(n,e){return Jc(n),new Promise(t=>{let i=0,s=!1,r=()=>{s||(s=!0,t())};n.forEach(o=>$c(o).forEach(a=>{qo[a]===void 0&&(i++,(Xo[a]=Xo[a]||[]).push(()=>{--i<=0&&r()}))})),i||r(),setTimeout(r,e)})}var Yc={};function Pt(n){if(Yc[n])return Yc[n];let e=Kc(n);if(!e)return null;let t=e.reduce((o,a)=>o+a.naturalWidth,0),i=document.createElement("canvas");i.width=t,i.height=e[0].naturalHeight;let s=i.getContext("2d"),r=0;return e.forEach(o=>{s.drawImage(o,r,0),r+=o.naturalWidth}),Yc[n]=i}function Ts(n,e,t=4){let i=Pt(n);if(!i)return null;let s=document.createElement("canvas");return s.width=e[2]+t*2,s.height=e[3]+t,s.getContext("2d").drawImage(i,e[0],e[1],e[2],e[3],t,t,e[2],e[3]),s}function As(n,e){let t=e?Ts(n,e,0):Pt(n);try{return t?t.toDataURL("image/png"):""}catch{return""}}var Tn=2.8,Ut=[-Tn,0,Tn],Ps=(n,e,t)=>Math.max(e,Math.min(t,n)),me=(n,e,t)=>n+(e-n)*t,Fe=(n,e,t)=>{let i=Ps((t-n)/(e-n),0,1);return i*i*(3-2*i)},Ko=12345,$=()=>(Ko=Ko*16807%2147483647)/2147483647,sn=(n,e)=>{let t=document.createElement("canvas");return t.width=n,t.height=e,t};function Ze(n,e=!0){let t=new So(n);return e&&(t.colorSpace=qt),t.anisotropy=4,t}var ta={W1:{name:"oasis",sky:"dash-w1-sky",far:"dash-w1-far",dunes:"dash-w1-dunes",mid:"dash-w1-mid",midArc:[.05,.85],props:"oasis",path:"dash-path",ground:"sand",fog:16039288,fogN:45,fogF:260,bg:7315424,sun:16765594,sunI:2.6,hemi:[11061503,14719573,1.25],sunAz:-.62,sunEl:.3,sand:[236,168,98],prop:16773856,wall:16770760,water:"pool",tint:[1.03,1,.95]},W2:{name:"canyon",sky:"dash-w2-sky",far:"dash-w2-far",dunes:"dash-w2-dunes",mid:"dash-w2-mid",props:"canyon",path:"dash-path",ground:"canyon",fog:15902836,fogN:40,fogF:230,bg:15769696,sun:16763024,sunI:2.7,hemi:[16765088,12606e3,1.15],sunAz:-.3,sunEl:.42,sand:[226,140,86],prop:16771288,wall:16763048,tint:[1.05,.98,.92]},W3:{name:"bridge",sky:"dash-w3-sky",far:"dash-w3-far",mid:"dash-w3-mid",props:"bridge",path:"dash-bridge-path",ground:"gorge",fog:13623528,fogN:30,fogF:220,bg:9225456,sun:16773328,sunI:2.4,hemi:[12574975,10127978,1.35],sunAz:-.5,sunEl:.5,sand:[206,176,136],prop:16054512,wall:15787736,bridge:1,tint:[.98,1,1.03]},W4:{name:"dunes",sky:"dash-w4-sky",far:"dash-w4-far",mid:"dash-w4-mid",props:"dunes",path:"dash-path",ground:"tall",fog:15771752,fogN:50,fogF:280,bg:6982352,sun:16756848,sunI:2.9,hemi:[10137840,14712896,1.05],sunAz:-.75,sunEl:.16,sand:[238,160,88],prop:16770248,wall:16767152,tint:[1.07,.98,.9]},W5:{name:"springs",sky:"dash-w5-sky",far:"dash-w5-far",mid:"dash-w5-mid",props:"springs",path:"dash-path",ground:"springs",fog:14084304,fogN:40,fogF:240,bg:8042736,sun:16769712,sunI:2.5,hemi:[12115199,8953952,1.3],sunAz:-.45,sunEl:.38,sand:[222,182,120],prop:16318448,wall:16051416,water:"springs",tint:[.99,1.02,1]},W6:{name:"camp",sky:"dash-w6-sky",far:"dash-w6-far",mid:"dash-w6-mid",props:"camp",path:"dash-path",ground:"sand",fog:9069704,fogN:35,fogF:210,bg:4206698,sun:16752752,sunI:1.8,hemi:[9076944,7360624,1],sunAz:-.1,sunEl:.08,sand:[196,146,128],prop:14205128,wall:15255744,lanterns:1,tint:[.98,.95,1.06]}},Et={q:2,scale:1,t:0},zn,Te,ut,Ni,na,xi,Xt,_r,Fi,jo,xe=ta.W1,_v="W1",X={},vv={uniforms:{tDiffuse:{value:null},uRes:{value:new ve(1,1)},uTime:{value:0},uStorm:{value:0},uHaze:{value:0},uSun:{value:new L(.3,.6,1)},uFocus:{value:.42},uExposure:{value:1},uGold:{value:0},uDark:{value:0},uNight:{value:0},uLamp:{value:new ve(.5,.35)},uDof:{value:1},uTint:{value:new L(1.03,1,.95)},uRay:{value:.45}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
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
    }`},Bf;function Yf(n){zn=new Vr({antialias:!1,powerPreference:"high-performance"}),Et.scale=Math.min(window.devicePixelRatio||1,1.25),zn.setPixelRatio(Et.scale),zn.setSize(innerWidth,innerHeight),zn.shadowMap.enabled=!0,zn.shadowMap.type=Do,n.appendChild(zn.domElement),Te=new bo,Te.background=new ee(7315424),Te.fog=new Mo(16039288,45,260),ut=new gn(52,innerWidth/innerHeight,.1,900),Xt=new Po(16765594,2.6),Xt.castShadow=!0,Xt.shadow.mapSize.set(2048,2048),Object.assign(Xt.shadow.camera,{left:-26,right:26,top:40,bottom:-40,near:1,far:160}),Xt.shadow.bias=-6e-4,Xt.shadow.normalBias=.02,Te.add(Xt,Xt.target),_r=new Ro(11061503,14719573,1.25),Te.add(_r),Fi=new Jr(16762976,0,18,1.6),Te.add(Fi),jo=new Jr(16758112,0,15,1.4),Te.add(jo),Bf=new on(innerWidth*Et.scale,innerHeight*Et.scale,{type:Fn,samples:4}),Ni=new Go(zn,Bf),Ni.setPixelRatio(Et.scale),Ni.addPass(new Vo(Te,ut)),na=new xr(new ve(innerWidth/2,innerHeight/2),.55,.55,.92),Ni.addPass(na),xi=new gr(vv),Ni.addPass(xi),Av()}function la(){zn.setPixelRatio(Et.scale),zn.setSize(innerWidth,innerHeight),Ni.setPixelRatio(Et.scale),Ni.setSize(innerWidth,innerHeight),ut.aspect=innerWidth/innerHeight,ut.updateProjectionMatrix(),xi.uniforms.uRes.value.set(innerWidth*Et.scale,innerHeight*Et.scale)}function nl(n){Et.q=n,xi.uniforms.uDof.value=n>=2?1:0,na.enabled=n>=1;let e=n>=2?2048:1024;Xt.shadow.mapSize.x!==e&&(Xt.shadow.mapSize.set(e,e),Xt.shadow.map&&(Xt.shadow.map.dispose(),Xt.shadow.map=null)),zn.shadowMap.type=n>=1?Do:Io}function yv(n){try{let e=sn(1,1),t=e.getContext("2d");t.drawImage(n,0,0,1,1);let i=t.getImageData(0,0,1,1).data;return[i[0],i[1],i[2]]}catch{return null}}function Zf(){let n=(r,o)=>{let a=r&&Pt(o);return a?(r.image=a,r.needsUpdate=!0,a):null};n(X.wallMat.map,"game-tex-sandstone")&&n(X.wallMat.bumpMap,"game-tex-sandstone");let t=n(X.woodTex,"game-tex-planks");if(t){let r=Ze(t);r.wrapS=r.wrapT=In,X.darkWood.map=r,X.darkWood.color.set(9067064),X.darkWood.needsUpdate=!0,X.woodMat.color.set(14727312)}n(X.ripple,"game-tex-water")&&X.waterMat.color.set(14219007),n(X.rockTex,"game-tex-canyon");let i=Pt("game-tex-rope");if(i){let r=Ze(i);r.wrapS=r.wrapT=In,r.repeat.set(1,60),r.rotation=Math.PI/2,X.rope.map=r,X.rope.color.set(16777215),X.rope.needsUpdate=!0}let s=Pt("game-tex-sand");X.sandPic=s?{c:s,m:yv(s)}:null}var kf={},$o=null;function _i(n,e,t,i){let s=n+":"+e.join(","),r=kf[s];if(!r){let a=Ts(n,e);if(!a)return null;r=kf[s]={t:Ze(a),a:a.width/a.height}}let o=is(r.t,t,r.a,{color:i||xe.prop});return Te.remove(o),o}function ca(){if(!$o)return null;let n=xe.props;return($o.props[jf[n]||n]||[]).filter(t=>t.rock)[0]||$o.props.oasis.find(t=>t.rock)}var qn={chest:["dash-treasure",[43,74,438,382]],lantern:["dash-treasure",[1161,29,231,455]],jar:["dash-props-camp",[157,129,191,205]],post:["dash-props-bridge",[1500,40,304,330]]};function Mv(n){let e=X.sandPic;if(!e||!e.m)return{t:Ze(bv(n)),col:null};let t=Ze(e.c),i=s=>Math.min(1.6,(n[s]||e.m[s])/Math.max(1,e.m[s]));return{t,col:new ee(i(0),i(1),i(2))}}function jr(n,e=128){let t=sn(e,e),i=t.getContext("2d"),s=i.createRadialGradient(e/2,e/2,0,e/2,e/2,e/2);return n.forEach(r=>s.addColorStop(r[0],r[1])),i.fillStyle=s,i.fillRect(0,0,e,e),t}function bv(n){let t=sn(256,256),i=t.getContext("2d"),s=i.createImageData(256,256);for(let r=0;r<256;r++)for(let o=0;o<256;o++){let a=Math.sin((o*.9+r*.35+Math.sin(r*.11)*6)*(Math.PI*2/256)*9)*.5+.5,l=Math.abs(Math.sin(o*12.9898+r*78.233)*43758.5453%1),h=.9+a*.08+l*.05,c=(r*256+o)*4;s.data[c]=n[0]*h,s.data[c+1]=n[1]*h,s.data[c+2]=n[2]*h,s.data[c+3]=255}return i.putImageData(s,0,0),t}function Hf(n){let t=sn(512,512),i=t.getContext("2d");Ko=777,i.fillStyle=n?"#5a5a5a":"#c99560",i.fillRect(0,0,512,512);let s=[0,92,190,268,370,452,512];for(let r=0;r<s.length-1;r++){let o=-$()*120,a=s[r],l=s[r+1]-s[r];for(;o<512;){let h=110+$()*140,c=n?140+$()*50:0,f=i.createLinearGradient(o,a,o+h*.4,a+l);if(n)i.fillStyle=`rgb(${c},${c},${c})`;else{let p=26+$()*10,x=42+$()*14,v=56+$()*12;f.addColorStop(0,`hsl(${p},${x}%,${v+8}%)`),f.addColorStop(1,`hsl(${p},${x}%,${v-6}%)`),i.fillStyle=f}let u=10;i.beginPath(),i.moveTo(o+4+u,a+4),i.arcTo(o+h-4,a+4,o+h-4,a+l-4,u),i.arcTo(o+h-4,a+l-4,o+4,a+l-4,u),i.arcTo(o+4,a+l-4,o+4,a+4,u),i.arcTo(o+4,a+4,o+h-4,a+4,u),i.fill();for(let p=0;p<26;p++)i.fillStyle=n?`rgba(${$()<.5?70:200},${$()<.5?70:200},128,.22)`:`rgba(${$()<.5?"110,60,25":"255,232,190"},.16)`,i.beginPath(),i.ellipse(o+10+$()*(h-20),a+8+$()*(l-16),2+$()*9,1+$()*3,$()*3,0,7),i.fill();if(!n&&$()<.3){i.strokeStyle="rgba(90,50,20,.25)",i.lineWidth=1.5,i.beginPath();let p=o+20+$()*(h-40);i.moveTo(p,a+6),i.lineTo(p+($()-.5)*30,a+l*.6),i.stroke()}o+=h}}return t}function Ev(){let n=sn(256,64),e=n.getContext("2d");e.fillStyle="#8a5a2c",e.fillRect(0,0,256,64);for(let t=0;t<40;t++){e.strokeStyle=`rgba(${$()<.5?"60,30,10":"190,130,70"},.35)`,e.lineWidth=1+$()*2,e.beginPath();let i=$()*64;e.moveTo(0,i),e.bezierCurveTo(80,i+($()-.5)*10,170,i+($()-.5)*10,256,i),e.stroke()}return e.fillStyle="rgba(40,20,5,.5)",[30,226].forEach(t=>{e.beginPath(),e.arc(t,32,4,0,7),e.fill()}),n}function Sv(){let n=sn(256,256),e=n.getContext("2d");e.fillStyle="#4fb4d8",e.fillRect(0,0,256,256);for(let t=0;t<90;t++){e.strokeStyle=`rgba(255,255,255,${.12+$()*.3})`,e.lineWidth=1+$()*2,e.beginPath();let i=$()*256,s=$()*256;e.ellipse(i,s,8+$()*26,2+$()*4,0,0,Math.PI),e.stroke()}return n}function wv(){let n=sn(128,512),e=n.getContext("2d");e.fillStyle="rgba(170,220,245,.55)",e.fillRect(0,0,128,512);for(let i=0;i<140;i++){let s=$()*128,r=1+$()*4,o=$()*512,a=40+$()*200,l=e.createLinearGradient(0,o,0,o+a);l.addColorStop(0,"rgba(255,255,255,0)"),l.addColorStop(.5,`rgba(255,255,255,${.35+$()*.6})`),l.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=l,e.fillRect(s,o,r,a),e.fillRect(s,o-512,r,a)}let t=e.createLinearGradient(0,0,128,0);return t.addColorStop(0,"rgba(0,0,0,1)"),t.addColorStop(.14,"rgba(0,0,0,0)"),t.addColorStop(.86,"rgba(0,0,0,0)"),t.addColorStop(1,"rgba(0,0,0,1)"),e.globalCompositeOperation="destination-out",e.fillStyle=t,e.fillRect(0,0,128,512),n}function Tv(){let n=sn(256,256),e=n.getContext("2d");e.fillStyle="#e8e0d8",e.fillRect(0,0,256,256);for(let t=0;t<70;t++){e.strokeStyle=`rgba(${$()<.5?"90,60,40":"255,250,240"},${.12+$()*.2})`,e.lineWidth=1+$()*3,e.beginPath();let i=$()*256;e.moveTo(0,i),e.bezierCurveTo(85,i+($()-.5)*14,170,i+($()-.5)*14,256,i+($()-.5)*6),e.stroke()}for(let t=0;t<500;t++)e.fillStyle=`rgba(${$()<.5?"70,45,30":"255,245,230"},${.1+$()*.2})`,e.fillRect($()*256,$()*256,1+$()*3,1+$()*2);return n}function Av(){X.spark=Ze((()=>{let o=jr([[0,"#fff"],[.25,"rgba(255,210,120,.9)"],[1,"rgba(0,0,0,0)"]],64),a=o.getContext("2d");return a.globalCompositeOperation="lighter",a.fillStyle="rgba(255,230,160,.8)",a.fillRect(30,4,4,56),a.fillRect(4,30,56,4),o})()),X.glow=Ze(jr([[0,"rgba(255,255,255,1)"],[.3,"rgba(255,220,150,.55)"],[1,"rgba(255,180,80,0)"]])),X.ring=Ze((()=>{let o=sn(128,128),a=o.getContext("2d");return a.strokeStyle="rgba(255,240,200,.9)",a.lineWidth=6,a.shadowColor="#ffd27a",a.shadowBlur=12,a.beginPath(),a.arc(64,64,50,0,7),a.stroke(),o})()),X.ball=Ze((()=>{let o=sn(128,128),a=o.getContext("2d"),l=a.createRadialGradient(52,46,4,64,64,60);return l.addColorStop(0,"#fffdf0"),l.addColorStop(.25,"#ffe58a"),l.addColorStop(.7,"#f0a020"),l.addColorStop(.95,"#b8640a"),l.addColorStop(1,"rgba(160,80,0,0)"),a.fillStyle=l,a.beginPath(),a.arc(64,64,60,0,7),a.fill(),a.fillStyle="rgba(255,255,255,.85)",a.beginPath(),a.ellipse(48,40,16,10,-.6,0,7),a.fill(),o})()),X.puff=Ze(jr([[0,"rgba(225,180,120,.9)"],[.5,"rgba(210,160,100,.45)"],[1,"rgba(200,150,90,0)"]])),X.mist=Ze(jr([[0,"rgba(255,255,255,.75)"],[.5,"rgba(240,248,255,.35)"],[1,"rgba(240,248,255,0)"]])),X.blob=Ze(jr([[0,"rgba(0,0,0,.55)"],[.6,"rgba(0,0,0,.25)"],[1,"rgba(0,0,0,0)"]]),!1),X.shaft=Ze((()=>{let o=sn(64,256),a=o.getContext("2d"),l=a.createLinearGradient(0,256,0,0);l.addColorStop(0,"rgba(255,255,255,1)"),l.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=l,a.fillRect(0,0,64,256);let h=a.createLinearGradient(0,0,64,0);return h.addColorStop(0,"rgba(0,0,0,1)"),h.addColorStop(.3,"rgba(0,0,0,0)"),h.addColorStop(.7,"rgba(0,0,0,0)"),h.addColorStop(1,"rgba(0,0,0,1)"),a.globalCompositeOperation="destination-out",a.fillStyle=h,a.fillRect(0,0,64,256),o})());let n=Ze(Hf(!1)),e=Ze(Hf(!0),!1);n.wrapS=n.wrapT=e.wrapS=e.wrapT=In,X.wallMat=new Ct({map:n,bumpMap:e,bumpScale:3,roughness:.9,color:16770760}),X.gildMat=new Ct({map:n,bumpMap:e,bumpScale:2,roughness:.45,metalness:.55,color:16765040,emissive:3809280});let t=Ze(Ev());t.wrapS=t.wrapT=In,X.woodTex=t,X.woodMat=new Ct({map:t,color:12618330,roughness:.8}),X.darkWood=new Ct({color:5911574,roughness:.85}),X.goldMat=new Ct({color:16760896,roughness:.3,metalness:.8,emissive:4204544});let i=Ze(Sv());i.wrapS=i.wrapT=In,i.repeat.set(6,6),X.ripple=i,X.waterMat=new Ao({map:i,color:10478847,specular:16777215,shininess:90,transparent:!0,opacity:.88,emissive:670288}),X.rope=new Ct({color:11569232,roughness:1});let s=Ze(wv());s.wrapS=s.wrapT=In,X.fallTex=s,X.fallMat=new dt({map:s,transparent:!0,depthWrite:!1,color:new ee(1.2,1.3,1.4),side:Rt});let r=Ze(Tv());r.wrapS=r.wrapT=In,X.rockTex=r,X.cliffMat=new Ct({vertexColors:!0,map:r,roughness:.95,flatShading:!0,side:Rt}),X.planeGeo=new xt(1,1).translate(0,.5,0)}function is(n,e,t,i={}){let s=new dt({map:n,transparent:!0,alphaTest:.3,color:i.color||16773856,fog:i.fog!==!1,side:Rt}),r=new fe(X.planeGeo,s);return r.scale.set(e*t,e,1),r.castShadow=i.shadow!==!1,r.customDepthMaterial=new hr({depthPacking:Oo,map:n,alphaTest:.5}),Te.add(r),r}var ha=(n,e=1)=>{n.rotation.y=Math.atan2(ut.position.x-n.position.x,ut.position.z-n.position.z)*e},Qr=[];function li(n,e,t={}){let i=Qr.find(s=>!s.alive&&s.add===!!t.add);if(!i){if(Qr.length>(Et.q>=1?240:120))return null;let s=new zt({map:n,transparent:!0,depthWrite:!1,blending:t.add?Ht:Zi,fog:!t.add});i={s:new Gt(s),add:!!t.add},Te.add(i.s),Qr.push(i)}return i.alive=!0,i.s.visible=!0,i.s.material.map=n,i.s.position.copy(e),i.v=t.v?t.v.clone():new L,i.g=t.g??0,i.life=i.max=t.life||1,i.s0=t.s0??.5,i.s1=t.s1??1.5,i.a=t.a??1,i.s.material.color.copy(t.color||new ee(1,1,1)),i.s.material.rotation=t.rot??$()*6.28,i.spin=t.spin??0,i.drag=t.drag??.98,i}function zi(n,e=1){li(X.glow,n,{add:1,life:.55,s0:1*e,s1:4.2*e,color:new ee(1.5,1.15,.7)}),li(X.ring,n,{add:1,life:.7,s0:.6*e,s1:6*e,color:new ee(1.2,1.1,.9)});let t=Math.round((Et.q>=1?26:12)*e);for(let i=0;i<t;i++){let s=$()*6.28,r=$()*2-.6,o=3+$()*6;li(X.spark,n,{add:1,life:.7+$()*.8,s0:.25+$()*.3,s1:.1,v:new L(Math.cos(s)*o,r*o+2,Math.sin(s)*o*.6+2),g:-6,color:new ee(2.6,2,1.1),drag:.96})}}function rn(n,e=10,t=1,i){for(let s=0;s<e;s++){let r=$()*6.28,o=(1+$()*3)*t;li(X.puff,n.clone().add(new L(($()-.5)*.6,$()*.3,($()-.5)*.6)),{life:.7+$()*.6,s0:.4*t,s1:(1.3+$()*1.4)*t,a:.6,v:new L(Math.cos(r)*o,.8+$()*1.5,Math.sin(r)*o*.5),g:-.6,color:i||new ee(1,.9,.78),drag:.93})}}function $f(n){for(let e of Qr){if(!e.alive)continue;if(e.life-=n,e.life<=0){e.alive=!1,e.s.visible=!1;continue}let t=1-e.life/e.max;e.v.multiplyScalar(Math.pow(e.drag,n*60)),e.v.y+=e.g*n,e.s.position.addScaledVector(e.v,n);let i=me(e.s0,e.s1,1-Math.pow(1-t,2));e.s.scale.set(i,i,1),e.s.material.opacity=e.a*(t<.15?t/.15:1-(t-.15)/.85)*Fe(1.5,4.5,e.s.position.distanceTo(ut.position)),e.s.material.rotation+=e.spin*n}}function Jf(){Qr.forEach(n=>{n.alive=!1,n.s.visible=!1})}var Bt={slide:null,leaps:[]},Gf=(n,e)=>n<=0?0:n<e?n*n/(2*e):n-e/2;function cn(n){let e=Bt.slide;if(!e)return 0;let t=e.zs-n;return-e.k*(Gf(t,10)-Gf(t-(e.zs-e.ze),10))}function vr(n,e=0){for(let t of Bt.leaps)if(n<t.edge+e&&n>t.back-e)return t;return null}function oi(n,e){let t=Kf(n,e),i=vr(e,4);if(i){let s=Math.abs(n),r=Fe(i.edge+.6,i.edge-.6,e)*Fe(i.back-.6,i.back+.6,e),o=Fe(i.edge+4,i.edge,e)*Fe(i.back-4,i.back,e),a=me(-9.6,9+1.4*Math.sin(e*.7+n*.3)+.8*Math.sin(e*1.9-n),Fe(9.2,11.5,s));t=s<9.2?me(t,a,r):me(t,Math.max(t,a),o)}return t+cn(e)}function Kf(n,e){let t=Math.abs(n),i=Math.sign(n)||1,s=xe.ground;if(s==="gorge")return-34+Fe(23.5,28,t)*(44+2*Math.sin(e*.05+i)+1.5*Math.sin(e*.11-n*.07))+.6*Math.sin(e*.07+n*.1);if(s==="canyon"){let h=15+6*Math.sin(e*.045+i*1.3)+3*Math.sin(e*.13+i),c=Fe(7.8,11.5,t+.9*Math.sin(e*.21+i*2))*h,f=c-.55*Math.sin(c*2.6);return Math.max(0,f)+Fe(4.6,6.5,t)*.3+Fe(30,60,t)*14}let r=Fe(5,11,t)*(1.1+.8*Math.sin(e*.065+i*1.7+n*.09)+.5*Math.sin(e*.16-n*.21+1.3))*(.7+t*.05),o=Fe(14,46,t)*(5+3.5*Math.sin(e*.025+n*.04+i)+1.5*Math.sin(e*.06-n*.08)),a=Fe(4.4,6,t)*.06*Math.sin(n*2.3+e*.9);if(s==="tall"&&(r*=1.7,o=Fe(12,40,t)*(11+7*Math.sin(e*.02+n*.035+i)+3*Math.sin(e*.05-n*.07))),s==="springs"){let h=Fe(6.5,8,t)*.9+Fe(12,13.5,t)*1.6+Fe(19,20.5,t)*2.2+Fe(28,40,t)*6,c=(e%30+30)%30,f=(i>0?c<13:c>15&&c<28)?Fe(3.5,1.2,Math.hypot((t-9.5)/2.4,(i>0?c-6.5:c-21.5)/4.6)*3):0;return h+.15*Math.sin(e*.3+n)*Fe(7,9,t)-f*1.4+a}let l=Math.max(0,r)+o+a;if(xe.water==="pool"){let h=(e%90+90)%90;i<0&&h<30&&(l-=Fe(1,0,Math.hypot((t-13)/5.5,(h-15)/11))*2.6)}return l}function Rv(n,e,t,i){let s=xe.ground,r=Math.abs(n);if(s==="canyon"){let l=Fe(.4,3,e),h=.5+.5*Math.sin(e*1.7);t[0]=me(1,.95+h*.08,l),t[1]=me(.97,.55+h*.12,l),t[2]=me(.93,.42+h*.08,l);return}if(s==="gorge"){let l=.5+.5*Math.sin(e*.9),h=Fe(6,9,e);t[0]=me(.95+l*.08,.86,h),t[1]=me(.6+l*.08,.84,h),t[2]=me(.45+l*.06,.55,h),e<-30&&(t[0]=.62,t[1]=.72,t[2]=.62);return}if(e>2.5&&r>9&&r<16&&vr(i,4)){let l=.5+.5*Math.sin(e*1.3);t[0]=.86+l*.08,t[1]=.74+l*.06,t[2]=.6;return}if(s==="springs"){let l=Fe(.6,1.2,e)*(.5+.5*Math.sin(n*.7+e*3));t[0]=me(1,.7,l),t[1]=me(.97,1.08,l),t[2]=me(.93,.62,l),e<.1&&(t[0]*=.8,t[1]*=.85);return}let o=Ps(e*.06,0,.25),a=Fe(4,7,r);t[0]=1+o*.2,t[1]=.97+o*.1-a*.03,t[2]=.93-a*.05}var ia=40,Cv=7,jc=(()=>{let n=[];for(let e=-44;e<=44;e++){let t=e/44;n.push(Math.sign(t)*Math.pow(Math.abs(t),1.55)*95)}return n})(),Qo=32,yr=[],Rs;function Pv(){let n=new Ft,e=jc.length,t=e*(Qo+1);["position","normal","color"].forEach(r=>n.setAttribute(r,new Yt(new Float32Array(t*3),3))),n.setAttribute("uv",new Yt(new Float32Array(t*2),2));let i=[];for(let r=0;r<Qo;r++)for(let o=0;o<e-1;o++){let a=r*e+o,l=a+1,h=a+e,c=h+1;i.push(a,l,h,l,c,h)}n.setIndex(i);let s=new fe(n,Rs);return s.receiveShadow=!0,s.frustumCulled=!1,Te.add(s),s}var Yo=[0,0,0];function eh(n,e){n.z0=e;let t=n.geometry,i=t.attributes.position.array,s=t.attributes.normal.array,r=t.attributes.uv.array,o=t.attributes.color.array,a=jc.length,l=.25,h=new L;for(let c=0;c<=Qo;c++)for(let f=0;f<a;f++){let u=c*a+f,p=jc[f],x=e-c/Qo*ia,v=oi(p,x);i[u*3]=p,i[u*3+1]=v,i[u*3+2]=x,h.set(oi(p-l,x)-oi(p+l,x),2*l,oi(p,x-l)-oi(p,x+l)).normalize(),s[u*3]=h.x,s[u*3+1]=h.y,s[u*3+2]=h.z,r[u*2]=p/7,r[u*2+1]=x/7,Rv(p,v-cn(x),Yo,x),o[u*3]=Yo[0],o[u*3+1]=Yo[1],o[u*3+2]=Yo[2]}["position","normal","uv","color"].forEach(c=>{t.attributes[c].needsUpdate=!0}),t.computeBoundingSphere()}var sa=[],Vf={vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform sampler2D map; uniform vec3 haze, tint; uniform float amount, bottom; varying vec2 vUv;
    void main(){ vec4 c = texture2D(map, vUv); if (c.a < 0.02) discard; float h = amount + (1.0 - smoothstep(0.0, bottom, vUv.y)) * (1.0 - amount); gl_FragColor = vec4(mix(c.rgb * tint, haze, clamp(h, 0.0, 1.0)), c.a); }`};function Zo(n,e,t,i,s,r,o,a={}){let h=[],c=[],f=[];for(let v=0;v<=48;v++){let d=v/48,m=me(t,i,d),M=Math.sin(m)*e,_=-Math.cos(m)*e;if(h.push(M,s,_,M,s+r,_),c.push(d*o,0,d*o,1),v<48){let w=v*2;f.push(w,w+2,w+1,w+1,w+2,w+3)}}let u=new Ft;u.setAttribute("position",new ot(h,3)),u.setAttribute("uv",new ot(c,2)),u.setIndex(f),n.wrapS=In;let p=a.plain?new dt({map:n,fog:!1,side:Rt,depthWrite:!1}):new Zt({uniforms:{map:{value:n},haze:{value:new ee(xe.fog)},tint:{value:new ee(a.tint||16777215)},amount:{value:a.haze||0},bottom:{value:a.bottom||.2}},vertexShader:Vf.vertexShader,fragmentShader:Vf.fragmentShader,transparent:!0,depthWrite:!1,side:Rt}),x=new fe(u,p);return x.frustumCulled=!1,x.renderOrder=a.order||-10,Te.add(x),sa.push(x),x}function Lv(){let n=sn(512,512),e=n.getContext("2d"),t=e.createLinearGradient(0,0,0,512),i=new ee(xe.bg),s=new ee(xe.fog);return t.addColorStop(0,"#"+i.getHexString()),t.addColorStop(.75,"#"+i.clone().lerp(s,.7).getHexString()),t.addColorStop(1,"#"+s.getHexString()),e.fillStyle=t,e.fillRect(0,0,512,512),n}var jf={dunes:"oasis",springs:"bridge"},Oi=[],ua=[],Kt=new nn;function Iv(n){let e=xe.props,t=(n.props[jf[e]||e]||[]).slice();if(e==="springs"&&t.push(...n.props.oasis.slice(0,2)),e==="dunes")for(let s=t.length-1;s>=0;s--)(s===2||s===6)&&t.splice(s,1);let i=[];return t.forEach((s,r)=>{let o=Ts(s.pic,s.box);if(!o)return;let a=Ze(o),l=s.h*2.24,h=new dt({map:a,transparent:!0,alphaTest:.35,color:xe.prop,side:Rt}),c=new bs(X.planeGeo,h,90);c.castShadow=!0,c.frustumCulled=!1,c.count=0,c.customDepthMaterial=new hr({depthPacking:Oo,map:a,alphaTest:.5}),Te.add(c),i.push({mesh:c,tex:a,aspect:o.width/o.height,h:[l*.8,l*1.25],w:s.wt||(s.far?2.5:1.5),side:s.far?[7,32]:[5.4,22],rock:!!s.rock,sway:!!s.sway,pic:s.pic,box:s.box})}),i}function Dv(){let n=Oi.reduce((t,i)=>t+i.w,0),e=$()*n;for(let t of Oi)if((e-=t.w)<=0)return t;return Oi[0]}function il(n,e){vr(e,5)&&(e=vr(e,5).back-6);let t=Dv();if(!t)return;let i=$()<.5?-1:1,s=me(t.side[0],t.side[1],Math.pow($(),1.4));xe.ground==="gorge"&&(s=5.6+$()*1.2),xe.ground==="canyon"&&(s=Math.min(s,7.4)),n.k=t,n.x=i*s,n.z=e,n.h=me(t.h[0],t.h[1],$()),n.flip=$()<.5?-1:1,n.y=xe.ground==="gorge"?0:oi(n.x,e)-.08*n.h,n.ph=$()*6,xe.ground==="springs"&&n.y<.02&&n.k.h[1]>4&&il(n,e-3)}var jt=[],gi=null,ns=null,el=[],ra=[],Xn=null,Cs=[],aa=[],tl=[],ln=null,oa=[],Qf=96,Qc=.72;function Uv(){xn.on=!1,xn.z=1e9,Bt.slide=null,Bt.leaps.length=0,oa.forEach(n=>Te.remove(n)),oa=[],[...yr,...sa,...jt,...Oi.map(n=>n.mesh),...ra,...el,...aa,...tl].forEach(n=>{Te.remove(n),n.geometry&&n.geometry!==X.planeGeo&&n.geometry.dispose()}),Oi.forEach(n=>n.tex.dispose()),yr.length=sa.length=0,jt=[],Oi=[],ua=[],gi=ns=Xn=null,Cs=[],el=[],ra=[],aa=[],tl=[],ln&&(Te.remove(ln),ln=null)}function ed(n,e){$o=e,Uv(),_v=n,xe=ta[n]||ta.W1,Ko=4242+n.charCodeAt(1)*31,Te.background=new ee(xe.bg),Te.fog.color.set(xe.fog),Te.fog.near=xe.fogN,Te.fog.far=xe.fogF,Xt.color.set(xe.sun),Xt.intensity=xe.sunI,_r.color.set(xe.hemi[0]),_r.groundColor.set(xe.hemi[1]),_r.intensity=xe.hemi[2],X.wallMat.color.set(xe.wall),xi.uniforms.uTint.value.set(...xe.tint),xi.uniforms.uRay.value=n==="W6"?.25:.45,X.sunDir=new L(xe.sunAz,xe.sunEl,-1).normalize(),X.lightDir=new L(-.85,Math.max(.3,xe.sunEl+.18),.18).normalize();let t=Mv(xe.sand),i=t.t;i.wrapS=i.wrapT=In,Rs&&(Rs.map&&Rs.map.dispose(),Rs.dispose()),Rs=new Yr({map:i,vertexColors:!0}),t.col&&Rs.color.copy(t.col);for(let u=0;u<Cv;u++){let p=Pv();eh(p,20-u*ia),yr.push(p)}let s=u=>{let p=u&&Pt(u);return p?Ze(p):null},r=Math.atan2(X.sunDir.x,-X.sunDir.z),o=2.9;Zo(s(xe.sky)||Ze(Lv()),560,r-.47*o,r+.53*o,-36,560*o/2,1,{plain:!0,order:-20});let a=s(xe.far);a&&Zo(a,470,-1.9,1.9,xe.ground==="gorge"?-40:-24,150,2,{haze:.42,bottom:.45,tint:16769232,order:-19});let l=s(xe.dunes);l&&Zo(l,380,-1.9,1.9,-22,95,3,{haze:.18,bottom:.3,order:-18});let h=xe.ground==="gorge"?null:s(xe.mid);if(h){let u=xe.midArc||[-1.9,1.9];Zo(h,300,u[0],u[1],xe.ground==="gorge"?-44:xe.ground==="canyon"?-6:-12,60,xe.midArc?1:2,{haze:.28,bottom:.32,order:-17})}let c=new Gt(new zt({map:X.glow,color:new ee(2.6,1.9,1.1).multiplyScalar(n==="W6"?.6:1),blending:Ht,depthWrite:!1,fog:!1,transparent:!0}));c.renderOrder=-15,Te.add(c),jt.push(c),X.sunGlow=c;let f=Pt(xe.path);if(xe.ground!=="gorge"){let u;if(f)u=Ze(f);else{let M=sn(256,256),_=M.getContext("2d");_.fillStyle="#e9a85e",_.fillRect(0,0,256,256),_.fillStyle="rgba(140,80,30,.35)";for(let w=0;w<60;w++)_.beginPath(),_.ellipse(w%2?85:171,w*4.3,5,3,0,0,7),_.fill();u=Ze(M)}u.wrapT=In;let p=sn(256,4),x=p.getContext("2d"),v=x.createLinearGradient(0,0,256,0);v.addColorStop(0,"#000"),v.addColorStop(.08,"#fff"),v.addColorStop(.92,"#fff"),v.addColorStop(1,"#000"),x.fillStyle=v,x.fillRect(0,0,256,4);let d=Tn*2/.67,m=320;ln=new fe(new xt(d,m,1,320).rotateX(-Math.PI/2),new Yr({map:u,alphaMap:Ze(p,!1),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,color:n==="W6"?14203064:16773344})),u.repeat.set(1,m/d),ln.receiveShadow=!0,ln.renderOrder=-1,ln.position.y=.01,ln.tileLen=d,Te.add(ln)}Oi=Iv(e);for(let u=0;u<80;u++){let p={};il(p,12-u*3-$()*3),ua.push(p)}if(xe.bridge){gi=new bs(new bt(10.4,.16,Qc*.86),X.woodMat,Qf),gi.castShadow=gi.receiveShadow=!0,gi.frustumCulled=!1,Te.add(gi),jt.push(gi),ns=new bs(new Dn(.13,.16,1.7,7).translate(0,.6,0),X.darkWood,48),ns.castShadow=!0,ns.frustumCulled=!1,Te.add(ns),jt.push(ns),[-1,1].forEach(p=>[1.15,.55].forEach(x=>{let v=new fe(new Dn(.045,.045,260,5).rotateX(Math.PI/2),X.rope);v.s=p,v.y0=x,Te.add(v),el.push(v)}));let u=new fe(new xt(90,600).rotateX(-Math.PI/2),X.waterMat.clone());u.material.color.set(8378111),u.material.opacity=1,u.position.y=-32.5,u.follow=1,Te.add(u),ra.push(u);for(let p=0;p<14;p++){let x=new Gt(new zt({map:X.mist,transparent:!0,depthWrite:!1,opacity:.55,fog:!1}));x.scale.set(30,12,1),x.ox=($()-.5)*22,x.oz=-$()*160,x.oy=-14-$()*16,Te.add(x),tl.push(x)}Fv()}if(xe.water&&[-1,1].forEach(u=>{if(xe.water==="pool"&&u>0)return;let p=new fe(new xt(40,400).rotateX(-Math.PI/2),X.waterMat);p.springs=xe.water==="springs",p.position.set(u*25.4,xe.water==="pool"?-.25:-.05,0),p.follow=1,p.receiveShadow=!0,Te.add(p),ra.push(p)}),xe.lanterns){Cs=[];for(let u=0;u<24;u++){let p=_i(qn.post[0],qn.post[1],2.4,16777215);if(!p)break;u%2===1&&(p.scale.x*=-1),Te.add(p),jt.push(p),Cs.push(p)}Cs.length||(Xn=new bs(new Dn(.045,.06,2,6).translate(0,1,0),X.woodMat,24),Xn.castShadow=!0,Xn.frustumCulled=!1,Te.add(Xn),jt.push(Xn));for(let u=0;u<24;u++){let p=new Gt(new zt({map:X.glow,color:new ee(2.4,1.5,.6),blending:Ht,depthWrite:!1,transparent:!0,fog:!1}));p.scale.set(2.2,2.2,1),Te.add(p),aa.push(p);let x=new fe(new bt(.22,.3,.22),new dt({color:new ee(2.2,1.5,.7)}));p.box=x,x.visible=!Cs.length,Te.add(x),jt.push(x)}}}var ea=240;function td(n,e,t){let i=n>0?1.7:.4,s=a=>Math.sin(t*6.2832*a/ea+i*a),r=Math.floor((e+37)/5.6),o=(e+37)/5.6-r;return 15.2+1.3*s(3)+.7*s(7)+.35*s(17)+r*.9+Fe(.8,.95,o)*1.1+.25*o+.35*Math.sin(t*.9+r*2.1)*(1-o)+.12*Math.sin(t*3.1+e*1.7)}var Wf=[[.78,.36,.22],[.94,.62,.4],[.68,.3,.2],[.97,.74,.52],[.82,.42,.26],[.9,.55,.34],[.64,.28,.2],[.95,.68,.46]];function Nv(n){let i=[],s=[],r=[],o=[];for(let l=0;l<=120;l++){let h=-l*ea/120;for(let c=0;c<=54;c++){let f=-37+c*.9074074074074074,u=Math.floor((f+37)/5.6),p=(f+37)/5.6-u,x=td(n,f,h);c===54&&(x+=20),i.push(n*x,f,h),r.push(h/9,f/9);let v=Wf[u%Wf.length],d=p>.84,m=d&&Math.sin(h*.21+u*1.7)>.35,M=.92+.08*Math.sin(h*2.3+f*5.1);m?s.push(.62*M,.74*M,.4*M):s.push(v[0]*M*(d?1.06:1),v[1]*M*(d?1.06:1),v[2]*M*(d?.9:1))}}for(let l=0;l<120;l++)for(let h=0;h<54;h++){let c=l*55+h,f=c+1,u=c+54+1,p=u+1;o.push(c,f,u,f,p,u)}let a=new Ft;return a.setAttribute("position",new ot(i,3)),a.setAttribute("color",new ot(s,3)),a.setAttribute("uv",new ot(r,2)),a.setIndex(o),a.computeVertexNormals(),a}function Ov(n,e,t){let i=[],s=[],r=[];for(let l=0;l<=30;l++){let h=11-l*1.4666666666666666;if([-1,1].forEach(c=>{let f=e+c*t/2;i.push(n*(td(n,h,f)-.45),h,f),s.push((c+1)/2,h/14)}),l<30){let c=l*2;r.push(c,c+2,c+1,c+1,c+2,c+3)}}let a=new Ft;return a.setAttribute("position",new ot(i,3)),a.setAttribute("uv",new ot(s,2)),a.setIndex(r),a}function Fv(){[-1,1].forEach(n=>{let e=Nv(n),t=(n>0?[-55,-170]:[-110,-215]).map(i=>Ov(n,i,3.4+$()*2));for(let i=0;i<3;i++){let s=new fe(e,X.cliffMat);s.receiveShadow=!0,s.frustumCulled=!1,Te.add(s),oa.push(s),t.forEach((r,o)=>{let a=new fe(r,X.fallMat);a.renderOrder=1,s.add(a);let l=n>0?[-55,-170][o]:[-110,-215][o];[0,1].forEach(h=>{let c=new Gt(new zt({map:X.mist,transparent:!0,depthWrite:!1,opacity:.8}));c.scale.set(10,6,1),c.position.set(n*14.5,-31+h*3,l+(h-.5)*2),s.add(c)})})}})}var zv=new ee(1314864),Bv=new ee(460824),mM=new ee,Xf=0;function nd(n,e,t,i){n<.001&&Xf<.001||(Xf=n,Xt.intensity=xe.sunI*(1-.9*n),_r.intensity=xe.hemi[2]*(1-.82*n),Te.fog.color.set(xe.fog).lerp(zv,n),Te.fog.far=me(xe.fogF,70,n),Te.fog.near=me(xe.fogN,6,n),Te.background.set(xe.bg).lerp(Bv,n),sa.forEach(s=>{s.material.uniforms?(s.material.uniforms.tint.value.setScalar(1-.85*n),s.material.uniforms.haze.value.copy(Te.fog.color)):s.material.color.setScalar(1-.8*n)}),X.sunGlow&&(X.sunGlow.material.opacity=1-n),aa.forEach(s=>{s.material.opacity=1-.85*n}),jo.intensity=14*n,jo.position.set(e+.4,t+2.2,i-.8),xi.uniforms.uNight.value=n*.92)}var kv=0;function id(n,e){Kt.scale.set(1,1,1);let t=0;if(yr.forEach(s=>{if(!t&&s.z0-ia>n+25){let r=Math.min(...yr.map(o=>o.z0));eh(s,r-ia),t=1}}),kv=t,ua.forEach(s=>{s.z>n+14&&il(s,n-200-$()*30)}),ln){ln.position.z=Math.floor(n/ln.tileLen)*ln.tileLen-120;let s=!!(Bt.slide||Bt.leaps.length);if(s||ln.bent){let r=ln.geometry.attributes.position,o=ln.position.z;for(let a=0;a<r.count;a++)r.setY(a,s?Hv(r.getZ(a)+o):0);r.needsUpdate=!0,ln.bent=s}}if(oa.length){let s=Math.ceil((n+40)/ea)*ea;oa.forEach((r,o)=>{r.position.z=s-o%3*ea})}X.fallTex.offset.y=e*1.6;let i=Bt.leaps.some(s=>s.back>n-260&&s.edge<n+40);if(ra.forEach(s=>{s.follow&&(s.position.z=n-100),s.springs&&(s.visible=!i)}),X.ripple.offset.set(e*.02,-e*.05),gi){let s=Math.floor(n/Qc)+14;for(let o=0;o<Qf;o++){let a=(s-o)*Qc,l=qf(a);Kt.position.set(Math.sin(a*3.1)*l*.08,Jo(a,e)-.08-l,a),Kt.rotation.set(l*.05*Math.sin(a*1.7),0,Math.sin(a*.7)*.012+Math.sin(e*1.3+a*.05)*.015+l*.04*Math.sin(a*2.3)),Kt.scale.set(1,1,1),Kt.updateMatrix(),gi.setMatrixAt(o,Kt.matrix)}gi.instanceMatrix.needsUpdate=!0;let r=Math.floor(n/6)+2;for(let o=0;o<24;o++){let a=(r-o)*6;[-1,1].forEach((l,h)=>{let c=qf(a);Kt.position.set(l*5.1,Jo(a,e)-c,a),Kt.rotation.set(0,0,l*c*.03),Kt.updateMatrix(),ns.setMatrixAt(o*2+h,Kt.matrix)})}ns.instanceMatrix.needsUpdate=!0,el.forEach(o=>o.position.set(o.s*5.1,Jo(n,e)+o.y0,Math.min(n+30,xn.z)-130)),tl.forEach(o=>{o.position.set(o.ox+Math.sin(e*.1+o.oz)*4,o.oy,n+((o.oz-n*.02)%160+160)%160-150)})}if(Xn||Cs.length){let s=Math.floor(n/11)+1;for(let r=0;r<12;r++){let o=(s-r)*11-3;[-1,1].forEach((a,l)=>{let h=a*4.9,c=aa[r*2+l];Xn?(Kt.position.set(h,oi(h,o),o),Kt.rotation.set(0,0,0),Kt.updateMatrix(),Xn.setMatrixAt(r*2+l,Kt.matrix),c.position.set(h,oi(h,o)+1.9,o)):(Cs[r*2+l].position.set(h-a*.35,oi(h,o)-.15,o),c.position.set(h-a*.85,oi(h,o)+1.2,o+.05));let f=(Xn?1.3:1)+.15*Math.sin(e*7+r*3+l);c.scale.set(f,f,1),c.box.position.copy(c.position)})}Xn&&(Xn.instanceMatrix.needsUpdate=!0)}}var xn={on:!1,z:1e9},qf=n=>n>xn.z?Math.pow((n-xn.z)*1.3,1.6):0;function Jo(n,e){return xe.bridge?Math.sin(e*1.6+n*.09)*.07:0}function Xe(n,e,t){if(xe.bridge)return Jo(e,t);let i=vr(e);return i&&Math.abs(n)<4.3&&e>i.front&&e<i.edge?-9.6+cn(e):(Math.abs(n)<4.3?0:Math.max(0,Kf(n,e)))+cn(e)}function Hv(n){let e=vr(n);return(e&&n>e.back-.2?-40:0)+cn(n)}function fa(n,e){yr.forEach(t=>{t.z0>=e-2&&t.z0-ia<=n+2&&eh(t,t.z0)}),ua.forEach(t=>{t.k&&t.z<=n+4&&t.z>=e-4&&il(t,t.z)})}function sd(n){let e=ut.position.x,t=ut.position.z;Oi.forEach(s=>{s.n=0}),ua.forEach(s=>{let r=s.k;if(!r||r.n>=90)return;let o=Math.atan2(e-s.x,t-s.z);Kt.position.set(s.x,s.y,s.z),Kt.rotation.set(0,o,r.sway?Math.sin(n*1.1+s.ph)*.025:0),Kt.scale.set(s.h*r.aspect*s.flip,s.h,1),Kt.updateMatrix(),r.mesh.setMatrixAt(r.n++,Kt.matrix)}),Oi.forEach(s=>{s.mesh.count=s.n,s.mesh.instanceMatrix.needsUpdate=!0});let i=cn(ut.position.z-260);if(sa.forEach(s=>{s.position.set(ut.position.x*.97,i,ut.position.z)}),X.sunGlow){let s=ut.position.clone().addScaledVector(X.sunDir,520);X.sunGlow.position.copy(s),X.sunGlow.scale.set(150,150,1)}}function th(){jt=jt.filter(n=>n.camp?(Te.remove(n),n.geometry&&n.geometry!==X.planeGeo&&n.geometry.dispose(),!1):!0)}function da(n,e,t,i){let s=jt.length;Gv(n,e,t,i);for(let r=s;r<jt.length;r++)jt[r].camp=1}function Gv(n,e,t,i){let s=(a,l,h,c,f,u)=>{let p=Ts(a,l);if(!p)return;let x=is(Ze(p),f,p.width/p.height,{color:xe.prop});x.position.set(h,oi(h,c)-.1,c),u&&(x.scale.x*=-1),x.camp=1,jt.push(x)};if(t){let a=e.props.oasis;if(s(a[2].pic,a[2].box,-3.2,n-17,2.6),t.forEach(l=>{let h=e.props[l.set][l.i];s(h.pic,h.box,l.x,n+l.dz,l.h,l.flip)}),i){let l=e.props[i.set][i.i];s(l.pic,l.box,i.x,n+i.dz,i.h,i.flip);let h=jt[jt.length-1];h&&h.camp&&(h.material.transparent=!0,h.material.opacity=.45,h.material.color=new ee(1.6,1.3,.8),h.castShadow=!1);let c=new Gt(new zt({map:X.glow,color:new ee(2,1.4,.5),blending:Ht,depthWrite:!1,transparent:!0,fog:!1}));c.position.set(i.x,Xe(i.x,n+i.dz,0)+.3,n+i.dz),c.scale.set(2.6,1.2,1),Te.add(c),jt.push(c)}for(let l=0;l<8;l++){let h=n+10-l*4;[-4.6,4.6].forEach(c=>{let f=new Gt(new zt({map:X.glow,color:new ee(2.2,1.5,.7),blending:Ht,depthWrite:!1,transparent:!0,fog:!1}));f.position.set(c,Xe(c,h,0)+1.6,h),f.scale.set(2,2,1),Te.add(f),jt.push(f)})}return}let r=e.props.oasis;s(r[2].pic,r[2].box,-7.5,n-6,3.4),s(r[2].pic,r[2].box,8,n-9,3,1),s(r[2].pic,r[2].box,-11,n-16,3.2,1),s(r[0].pic,r[0].box,-5.6,n-2,7.5),s(r[0].pic,r[0].box,6,n-4,7,1),s(r[1].pic,r[1].box,-9,n-11,4.2);let o=e.props.camp;s(o[3].pic,o[3].box,-3.6,n-8,1.4),s(o[0].pic,o[0].box,4.2,n-7,1.8),s(o[1].pic,o[1].box,3.8,n-10,1);for(let a=0;a<8;a++){let l=n+10-a*4;[-4.6,4.6].forEach(h=>{let c=new Gt(new zt({map:X.glow,color:new ee(2.2,1.5,.7),blending:Ht,depthWrite:!1,transparent:!0,fog:!1}));c.position.set(h,Xe(h,l,0)+1.6,l),c.scale.set(2,2,1),Te.add(c),jt.push(c)})}}function rd(){return ut.position.clone().addScaledVector(X.sunDir,520).project(ut)}function sl(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new Ft,h=0;for(let c=0;c<n.length;++c){let f=n[c],u=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(f.morphAttributes[p])}if(e){let p;if(t)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,p,c),h+=p}}if(t){let c=0,f=[];for(let u=0;u<n.length;++u){let p=n[u].index;for(let x=0;x<p.count;++x)f.push(p.getX(x)+c);c+=n[u].attributes.position.count}l.setIndex(f)}for(let c in r){let f=ad(r[c]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,f)}for(let c in o){let f=o[c][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let u=0;u<f;++u){let p=[];for(let v=0;v<o[c].length;++v)p.push(o[c][v][u]);let x=ad(p);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(x)}}return l}function ad(n){let e,t,i,s=-1,r=0;for(let h=0;h<n.length;++h){let c=n[h];if(c.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(e===void 0&&(e=c.array.constructor),e!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=c.itemSize),t!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=c.normalized),i!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=c.gpuType),s!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.array.length}let o=new e(r),a=0;for(let h=0;h<n.length;++h)o.set(n[h].array,a),a+=n[h].array.length;let l=new Yt(o,t,i);return s!==void 0&&(l.gpuType=s),l}var K={ctx:null,master:null,fx:null,music:null,muted:!1,on:!1,timer:null,step:0,next:0,wid:"W1",calm:!1,gold:!1,BUF:{},init(){if(!this.ctx)try{let n=window.AudioContext||window.webkitAudioContext;this.ctx=new n,this.master=this.ctx.createGain(),this.master.connect(this.ctx.destination),this.music=this.ctx.createGain(),this.music.gain.value=.055,this.music.connect(this.master),this.fx=this.ctx.createGain(),this.fx.gain.value=.55,this.fx.connect(this.master),this.mute(this.muted)}catch{this.ctx=null}},resume(){try{this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume()}catch{}},mute(n){this.muted=n,this.master&&(this.master.gain.value=n?0:1)},tone(n,e,t,i,s,r){if(!this.ctx)return;let o=this.ctx,a=o.currentTime+(e||0),l=o.createOscillator(),h=o.createGain();l.type=s||"sine",l.frequency.setValueAtTime(n,a),h.gain.setValueAtTime(0,a),h.gain.linearRampToValueAtTime(i,a+.012),h.gain.exponentialRampToValueAtTime(5e-4,a+t),l.connect(h),h.connect(r||this.fx),l.start(a),l.stop(a+t+.05)},nz(n){let e=this.ctx;this.nb=this.nb||{};let t=Math.round(n*10);if(this.nb[t])return this.nb[t];let i=Math.max(1,Math.floor(e.sampleRate*n)),s=e.createBuffer(1,i,e.sampleRate),r=s.getChannelData(0);for(let o=0;o<i;o++)r[o]=Math.random()*2-1;return this.nb[t]=s},noise(n,e,t,i,s,r,o){if(!this.ctx)return;let a=this.ctx,l=a.currentTime+(r||0),h=a.createBufferSource(),c=a.createBiquadFilter(),f=a.createGain();h.buffer=this.nz(n),c.type=e,c.frequency.setValueAtTime(t,l),c.frequency.exponentialRampToValueAtTime(i,l+n),f.gain.setValueAtTime(1e-4,l),f.gain.exponentialRampToValueAtTime(s,l+Math.min(.04,n*.2)),f.gain.exponentialRampToValueAtTime(5e-4,l+n),h.connect(c),c.connect(f),f.connect(o||this.fx),h.start(l),h.stop(l+n+.05)},hit(n){let e=Math.pow(2,Math.min(n||0,8)/24);this.tone(110,0,.18,.22),[880,1320,1760,2637].forEach((t,i)=>this.tone(t*e,i*.05,.35+i*.08,.18-i*.035)),this.noise(.5,"highpass",6e3,9e3,.05,.04)},chime(){this.tone(880,0,.25,.2),this.tone(1320,.07,.35,.16),this.tone(1760,.14,.4,.1)},orb(n){let e=880*Math.pow(2,Math.min(n,9)*2/12);this.tone(e,0,.12,.08),this.tone(e*1.5,.04,.16,.05)},footstep(n){this.noise(.06,"bandpass",900+n%2*260,480,.045)},plank(n){this.tone(160+n%2*25,0,.08,.06,"triangle"),this.noise(.05,"bandpass",700,400,.04)},hoof(n){this.tone(95+n%2*15,0,.09,.12),this.noise(.05,"bandpass",1600,900,.04)},whoosh(){this.noise(.2,"bandpass",1800,700,.1)},jump(){this.tone(392,0,.16,.09,"triangle"),this.tone(587,.05,.16,.06,"triangle")},land(){this.noise(.12,"lowpass",900,200,.12)},creak(){if(!this.ctx)return;let n=this.ctx,e=n.currentTime,t=n.createOscillator(),i=n.createBiquadFilter(),s=n.createGain();t.type="sawtooth",t.frequency.setValueAtTime(140,e),t.frequency.linearRampToValueAtTime(260,e+.25),t.frequency.linearRampToValueAtTime(190,e+.5),i.type="bandpass",i.frequency.value=900,i.Q.value=6,s.gain.setValueAtTime(0,e),s.gain.linearRampToValueAtTime(.05,e+.05),s.gain.exponentialRampToValueAtTime(5e-4,e+.55),t.connect(i),i.connect(s),s.connect(this.fx),t.start(e),t.stop(e+.6)},thud(){if(this.noise(.35,"lowpass",500,120,.4),!this.ctx)return;let n=this.ctx,e=n.currentTime,t=n.createOscillator(),i=n.createGain();t.frequency.setValueAtTime(120,e),t.frequency.exponentialRampToValueAtTime(40,e+.3),i.gain.setValueAtTime(.4,e),i.gain.exponentialRampToValueAtTime(.001,e+.35),t.connect(i),i.connect(this.fx),t.start(e),t.stop(e+.4)},sand(){this.noise(.7,"bandpass",2400,500,.12)},slam(){this.noise(.2,"lowpass",700,150,.3),this.tone(80,0,.2,.2)},rumble(){this.noise(1.1,"lowpass",300,80,.25)},chest(){this.creak(),[1047,1568,2093].forEach((n,e)=>this.tone(n,.25+e*.07,.4,.11))},fanfare(){[0,4,7,12,7,12,16,19].forEach((n,e)=>this.tone(392*Math.pow(2,n/12),e*.11,.7,.12,"triangle"))},goldRush(){[523,659,784,1047,1319].forEach((n,e)=>this.tone(n,e*.08,.4,.12,"triangle")),this.noise(1.2,"highpass",4e3,12e3,.05,.1),this.tone(65,0,.6,.22)},click(){this.tone(1200,0,.04,.05,"triangle")},wind(n){if(!this.ctx)return;let e=this.ctx;if(!this.wn){let i=e.createBufferSource(),s=e.createBiquadFilter(),r=e.createGain();i.buffer=this.nz(2),i.loop=!0,s.type="bandpass",s.frequency.value=500,s.Q.value=.7,r.gain.value=0,i.connect(s),s.connect(r),r.connect(this.fx),i.start(),this.wn={f:s,g:r}}let t=e.currentTime;this.wn.g.gain.setTargetAtTime(.01+.14*n*n,t,.3),this.wn.f.frequency.setTargetAtTime(380+900*n+120*Math.sin(t*.7),t,.3)},windOff(){this.wn&&this.ctx&&this.wn.g.gain.setTargetAtTime(0,this.ctx.currentTime,.2)},LOOPS:{rumble:["lowpass",150,1.2],hiss:["bandpass",2800,.7],roar:["bandpass",650,.45]},loop(n,e){if(!this.ctx&&(!e||(this.init(),!this.ctx)))return;let t=this.ctx;this.lp=this.lp||{};let i=this.lp[n];if(!i){if(!e)return;let s=t.createBufferSource(),r=t.createBiquadFilter(),o=t.createGain(),a=this.LOOPS[n];s.buffer=this.nz(2),s.loop=!0,r.type=a[0],r.frequency.value=a[1],r.Q.value=a[2],o.gain.value=0,s.connect(r),r.connect(o),o.connect(this.fx),s.start(),i=this.lp[n]={g:o}}i.g.gain.setTargetAtTime(e||0,t.currentTime,.25)},loopsOff(){Object.keys(this.lp||{}).forEach(n=>this.loop(n,0))},crash(){this.noise(1.6,"lowpass",900,60,.6),this.tone(55,0,.9,.4),this.tone(38,.05,1.2,.35),this.noise(.5,"bandpass",2200,600,.2,.08)},splash(){this.noise(.6,"highpass",1800,5e3,.3),this.noise(.9,"bandpass",900,300,.2,.05),[0,1,2,3].forEach(n=>this.tone(500+n*170+Math.random()*80,.15+n*.07,.12,.05,"sine"))},leap(){this.noise(.5,"bandpass",600,2400,.12),this.tone(330,0,.3,.07,"triangle"),this.tone(494,.08,.4,.06,"triangle")},blaze(){this.noise(.9,"highpass",3e3,9e3,.08),[523,784,1047,1568,2093].forEach((n,e)=>this.tone(n,e*.05,.6,.1)),this.tone(98,0,.6,.2)},gateOpen(){if(!this.ctx)return;let n=this.ctx,e=n.currentTime,t=n.createOscillator(),i=n.createBiquadFilter(),s=n.createGain();t.type="sawtooth",t.frequency.setValueAtTime(60,e),t.frequency.linearRampToValueAtTime(95,e+.9),t.frequency.linearRampToValueAtTime(70,e+1.4),i.type="bandpass",i.frequency.value=420,i.Q.value=5,s.gain.setValueAtTime(0,e),s.gain.linearRampToValueAtTime(.09,e+.2),s.gain.exponentialRampToValueAtTime(5e-4,e+1.5),t.connect(i),i.connect(s),s.connect(this.fx),t.start(e),t.stop(e+1.6),this.tone(49,0,1.4,.3),this.noise(1.4,"lowpass",400,80,.2),this.goldRush()},cheer(){for(let n=0;n<14;n++)this.noise(.04,"bandpass",1500+Math.random()*900,1200,.1,n*.09+Math.random()*.04);[0,.3].forEach(n=>{[392,494,587].forEach((e,t)=>{if(!this.ctx)return;let i=this.ctx,s=i.currentTime+n+t*.02,r=i.createOscillator(),o=i.createGain();r.type="triangle",r.frequency.setValueAtTime(e,s),r.frequency.linearRampToValueAtTime(e*1.5,s+.35),o.gain.setValueAtTime(0,s),o.gain.linearRampToValueAtTime(.035,s+.05),o.gain.exponentialRampToValueAtTime(5e-4,s+.5),r.connect(o),o.connect(this.fx),r.start(s),r.stop(s+.55)})})},fill(n){for(let e=0;e<9;e++)this.tone(260+n*60+e*45+Math.random()*30,e*.09,.08,.05,"sine");this.noise(.9,"bandpass",900,1400,.06)},lantern(){[784,988,1175,1568].forEach((n,e)=>this.tone(n,e*.09,.8,.1)),this.noise(.8,"highpass",5e3,1e4,.04,.1)},cricket(){for(let n=0;n<3;n++)this.tone(4200+Math.random()*300,n*.06,.04,.012,"sine")},clip(n){let e=this.BUF[n];if(!e||!this.ctx||this.muted)return!1;try{let t=this.ctx.createBufferSource();return t.buffer=e,t.connect(this.master),t.start(),!0}catch{return!1}},decode(n,e){if(this.init(),!!this.ctx)try{let t=this.ctx.decodeAudioData(e,i=>{this.BUF[n]=i,this.on&&!this.recSrc&&n===this.REC[this.calm?"calm":this.wid]&&this.recStart(this.calm?"calm":this.wid)&&this.timer&&(clearInterval(this.timer),this.timer=null)},()=>{});t&&t.catch&&t.catch(()=>{})}catch{}},TUNES:{W1:{base:130.8,beat:.42,sc:[0,2,4,7,9,12,9,7],ch:[0,0,5,7]},W2:{base:146.8,beat:.38,sc:[0,3,5,7,10,12,10,7],ch:[0,0,5,3]},W3:{base:123.5,beat:.4,sc:[0,2,5,7,9,12,9,5],ch:[0,5,7,5]},W4:{base:138.6,beat:.4,sc:[0,2,3,7,8,12,8,7],ch:[0,0,8,7]},W5:{base:155.6,beat:.44,sc:[0,2,4,7,11,12,11,7],ch:[0,5,0,7]},W6:{base:116.5,beat:.48,sc:[0,2,4,7,9,12,14,12],ch:[0,9,5,7]}},REC:{W1:"game-music-city",W2:"mus-rock-board",W3:"game-music-play",W4:"mus-gameshow-board",W5:"game-music-city",W6:"game-music-kingdom",boss:"game-music-boss",calm:"game-music-kingdom"},SFX:["sfx-whoosh-2","sfx-thunk","game-jingle-start","game-jingle-chapter","game-sfx-sparkle"],want(){let n=this.SFX.slice();return Object.keys(this.REC).forEach(e=>{n.indexOf(this.REC[e])<0&&n.push(this.REC[e])}),n},sfx(n,e){let t=this.BUF[n];if(!t||!this.ctx||this.muted)return!1;try{let i=this.ctx.createBufferSource(),s=this.ctx.createGain();return s.gain.value=e||.6,i.buffer=t,i.connect(s),s.connect(this.fx),i.start(),!0}catch{return!1}},recStart(n){let e=this.REC[n],t=this.BUF[e];if(!t||!this.ctx)return!1;if(this.recName===e&&this.recSrc)return!0;this.recStop(.6);try{let i=this.ctx,s=i.createBufferSource(),r=i.createGain();return s.buffer=t,s.loop=!0,r.gain.setValueAtTime(1e-4,i.currentTime),r.gain.exponentialRampToValueAtTime(n==="calm"?.22:.3,i.currentTime+1.2),s.connect(r),r.connect(this.master),s.start(),this.recSrc=s,this.recG=r,this.recName=e,!0}catch{return!1}},recStop(n){let e=this.recSrc,t=this.recG;if(this.recSrc=null,this.recName=null,!e||!this.ctx)return;let i=this.ctx.currentTime,s=n||.4;try{t.gain.cancelScheduledValues(i),t.gain.setValueAtTime(t.gain.value,i),t.gain.linearRampToValueAtTime(0,i+s),e.stop(i+s+.05)}catch{}},boss(n){this.on&&this.recStart(n?"boss":this.calm?"calm":this.wid)&&this.timer&&(clearInterval(this.timer),this.timer=null)},play(n,e){this.init(),this.wid=n||"W1",this.calm=!!e,!(!this.ctx||this.on)&&(this.on=!0,!this.recStart(e?"calm":this.wid)&&(this.step=0,this.next=this.ctx.currentTime+.1,this.timer=setInterval(()=>this.sched(),120)))},stop(){this.on=!1,this.recStop(.8),this.timer&&(clearInterval(this.timer),this.timer=null)},sched(){let n=this.ctx;if(!n)return;let e=this.TUNES[this.wid]||this.TUNES.W1,t=this.calm,i=this.gold,s=(t?.62:e.beat)*(i?.86:1),r=i?2:0,o=this.music;for(;this.next<n.currentTime+.3;){let a=this.step%32,l=e.ch[Math.floor(a/8)%4]+r,h=this.next-n.currentTime,c=Math.pow(2,l/12);a%8===0&&[0,4,7].forEach(f=>this.tone(e.base*Math.pow(2,(l+f)/12),h,s*7.5,.15,"sine",o)),!t&&a%2===0&&this.tone(e.base/2*c*(a%4===2?1.5:1),h,s*1.6,.24,"triangle",o),!t&&a%4===0&&this.tone(70,h,.16,.45,"sine",o),!t&&a%2===1&&this.noise(.05,"highpass",7e3,9e3,i?.15:.08,h,o),(!t||a%2===0)&&this.tone(e.base*2*Math.pow(2,(e.sc[(a*3+l)%e.sc.length]+l)/12),h,s*1.6,.2,"triangle",o),!t&&a%8===6&&this.tone(e.base*4*Math.pow(2,(e.sc[(a+2)%e.sc.length]+l)/12),h,s*2.2,.07,"sine",o),this.next+=s,this.step++}}};var De={objs:[],boulder:null,gap:0,fin:null,lamp:null,herd:[],hawk:null},An=n=>(Te.add(n),De.objs.push(n),n),ma=()=>X.rockM||(X.rockM=new Ct({map:X.rockTex,color:14723204,roughness:.95,flatShading:!0}));function Mr(n,e,t=.22){let i=new ts(n,e),s=i.attributes.position;for(let r=0;r<s.count;r++){let o=s.getX(r),a=s.getY(r),l=s.getZ(r),h=1+t*(Math.sin(o*2.1+a*1.3)*Math.sin(l*1.7-o)+.4*Math.sin(a*4.1+l*3.3));s.setXYZ(r,o*h,a*h,l*h)}return i.computeVertexNormals(),i}function pa(n,e){let t=new Gt(new zt({map:X.glow,color:n,blending:Ht,depthWrite:!1,transparent:!0,fog:!1}));return t.scale.set(e,e,1),t}function ih(){De.objs.forEach(e=>{Te.remove(e),e.traverse(t=>{t.geometry&&t.geometry!==X.planeGeo&&t.geometry.dispose()})}),De.objs=[],De.boulder=null,De.fin=null,De.herd=[],De.hawk=null;let n=Bt.slide||Bt.leaps.length;if(Bt.slide=null,Bt.leaps.length=0,n&&fa(1e9,-1e9),Object.assign(y,{cut:null,look:0,nightWant:0,night:0,carry:null,fade:0,sliding:!1,fin:null,finPose:"",friendsClose:0,leapCam:0}),K.loop("rumble",0),K.loop("hiss",0),K.loop("roar",0),y.friends.forEach(e=>{e.m.visible=!0}),!De.lamp){De.lamp=new Wt;let e=new fe(new bt(.18,.24,.18),new dt({color:new ee(2.4,1.6,.7)})),t=new fe(new qr(.15,.12,6),X.darkWood);t.position.y=.18,De.lamp.add(e,t,pa(new ee(2.4,1.5,.6),1.6)),Te.add(De.lamp)}De.lamp.visible=!1}function ld(){let n=new fe(Mr(2.3,3),new Ct({map:X.rockTex,color:15243896,roughness:.95,flatShading:!0}));n.castShadow=!0,An(n),De.boulder=n,De.gap=19,y.look=y.reduce?0:2.4,K.loop("rumble",.35),n.position.set(0,2.2+cn(g.z),g.z+De.gap)}function cd(n){De.boulder&&n&&(De.gap=Math.min(21,De.gap+4.5),y.boost=Math.min(.5,y.boost+.07))}function hd(n){let e=g.z-36,t=-7.9,i=Xe(t,e,y.t),s=new Wt;s.position.set(t,i,e),An(s);let r=new fe(new ur(2.6,20,0,Math.PI).scale(1,1.25,1).rotateY(Math.PI/2),new dt({color:1707014}));r.position.x=.15,s.add(r);for(let o=0;o<=8;o++){let a=o/8*Math.PI,l=new fe(Mr(.75+$()*.3,1),ma());l.position.set(.3,Math.sin(a)*3.3,Math.cos(a)*2.8),l.castShadow=!0,s.add(l)}y.cut={k:"cave",zc:e,ph:0,t:0,done:n}}function Vv(n){let e=y.cut,t=De.boulder;if(e.ph===0){let i=Fe(e.zc+16,e.zc+2,g.z);g.x=me(g.x,-6.6,i*(1-Math.exp(-n*6))),g.speed=me(g.speed,12,1-Math.exp(-n*2)),g.z-=g.speed*n,g.z<=e.zc&&(g.z=e.zc,g.speed=0,e.ph=1,e.t=0,K.whoosh())}else if(e.ph===1)if(e.t+=n,t){if(t.position.z-=26*n,t.position.x=me(t.position.x,0,n*3),t.rotation.x-=26*n/2.3,t.position.y=2.2+cn(t.position.z),Math.abs(t.position.z-g.z)<3&&Yn(.3),t.position.z<e.zc-16){let i=t.position.clone();t.visible=!1,De.boulder=null,Yn(.9),K.crash(),K.loop("rumble",0);for(let s=0;s<4;s++)rn(i.clone().add(new L(($()-.5)*3,-1,($()-.5)*3)),16,2.2,new ee(1,.7,.55));for(let s=0;s<10;s++){let r=new fe(Mr(.4+$()*.6,0),ma());r.position.set(i.x+($()-.5)*5,Xe(i.x,i.z,y.t)+.3,i.z+($()-.5)*4),r.castShadow=!0,An(r),r.position.x=Math.max(-7,Math.min(7,r.position.x)),Math.abs(r.position.x)<4.3&&(r.position.x=(r.position.x<0?-1:1)*(4.6+$()))}e.ph=2,e.t=0,e.done&&e.done()}}else e.ph=2,e.t=0;else e.ph===2&&(e.t+=n,e.t>.8&&(g.x=me(g.x,Ut[g.lane],1-Math.exp(-n*5)),g.speed=me(g.speed,y.base,1-Math.exp(-n*1.5)),g.z-=g.speed*n,Math.abs(g.x-Ut[g.lane])<.25&&(y.cut=null)));g.y=Xe(g.x,g.z,y.t),g.lean=0}function ud(){Bt.slide={zs:g.z-12,ze:g.z-612,k:.3},fa(g.z,g.z-420),y.boost=.25,y.sliding=!0,K.loop("hiss",.13)}function fd(){Bt.slide&&(Bt.slide.ze=Math.min(Bt.slide.zs-20,g.z-26),fa(g.z-10,g.z-420),y.boost=0,y.sliding=!1,K.loop("hiss",0))}var ga=()=>!!(y.sliding&&Bt.slide&&g.z<Bt.slide.zs&&g.z>Bt.slide.ze);function dd(n,e,t){let i=new fe(new Dn(.07,.09,4.4,6).translate(0,2.2,0),X.darkWood);i.position.x=-1,i.castShadow=!0,e.slot.add(i);let s=new fe(new Dn(.05,.05,2,5).rotateZ(Math.PI/2),X.darkWood);s.position.set(0,4.3,0),e.slot.add(s);let r=Ze(al(t,!1,!1)),o=new Ct({map:r,roughness:.8,side:Rt,transparent:!0,alphaTest:.3}),a=new fe(new xt(1.75,2.62).translate(0,-1.31,0),o);a.position.set(0,4.25,.05),a.castShadow=!0,e.slot.add(a),e.door=a,e.faceMat=o,e.disp.push(r,a.geometry,i.geometry,s.geometry)}function pd(n){[-1.5,-.5,.5,1.5].forEach(e=>{let t=new fe(Mr(1,1,.3),ma());t.scale.set(.55,.95,8),t.position.set(e*Tn,.1,-7.5),t.castShadow=!0,n.grp.add(t),n.disp.push(t.geometry)})}var od=18;function md(n,e,t,i){let s=new fe(new bt(2.4,11,4.6),X.wallMat);s.position.set(0,-5.5,-1.55),s.castShadow=s.receiveShadow=!0,e.slot.add(s),[-1,1].forEach(l=>{let h=new fe(new Dn(.09,.11,4.9,6).translate(0,2.45,0),X.darkWood);h.position.set(l*1.05,0,-2.8),h.castShadow=!0,e.slot.add(h),e.disp.push(h.geometry)});let r=Ze(al(t,!1,!1)),o=new Ct({map:r,roughness:.8,transparent:!0,alphaTest:.3}),a=new fe(new xt(1.95,2.92),o);a.position.set(0,3.45,-2.75),a.castShadow=!0,e.slot.add(a),e.door=a,e.faceMat=o,e.disp.push(r,a.geometry,s.geometry)}function gd(n){let e={edge:n.z+lt/2+od,front:n.z+lt/2,back:n.z-3.85},t=cn(n.z),i=n.grp;Bt.leaps.push(e),n.leap=e,fa(e.edge+6,e.back-6);let s=new fe(new xt(22,od+9).rotateX(-Math.PI/2),X.waterMat);s.position.set(0,-8.3,(e.edge+e.back)/2-n.z),i.add(s);let r=new fe(new bt(9,10.5,1.2),X.wallMat);r.position.set(0,-5.05,e.edge-n.z-.6),r.receiveShadow=!0,i.add(r);let o=n.z%2<1?-1:1,a=new fe(new xt(6,19).rotateY(-o*Math.PI/2),X.fallMat);a.position.set(o*9.3,1.2,(e.edge+e.front)/2-n.z),a.renderOrder=1,i.add(a);for(let l=0;l<3;l++){let h=new Gt(new zt({map:X.mist,transparent:!0,depthWrite:!1,opacity:.85}));h.scale.set(9,5,1),h.position.set(o*(7.5-l),-7.4+l,a.position.z+(l-1)*2.5),i.add(h)}n.disp.push(s.geometry,r.geometry,a.geometry),i.position.y=t}var xd=n=>-8.3+cn(n);function _d(){y.nightWant=1}function vd(){y.nightWant=0}function yd(n,e){let t=Pt(n);if(!t)return null;let i=Ze(t);i.repeat.set(1/6,1);let s=new fe(X.planeGeo,new dt({map:i,transparent:!0,alphaTest:.3,side:Rt,color:xe.prop||16777215}));return s.scale.set(e*(t.width/6)/t.height,e,1),An(s),s}function Md(){let n=g.z-44,e=3,t=!1;for(let i=0;i<e;i++){let s=3-i*.25,r=yd("dash-gazelle-run",s);if(!r)break;t=!0,De.herd.push({m:r,x:-21-i*2.6-$()*1.2,z:n-i*3+$(),f:$()*6,ph:$()*6.28,h:s})}return t}function bd(n){let e=yd("dash-hawk-fly",2.6);if(!e)return!1;let t=Ut[n];return De.hawk={m:e,x:t,t:0,f:0,sx:g.x*.4,trail:!1},e.position.set(g.x,g.y+6.5,g.z+5),K.whoosh&&K.whoosh(),!0}function Ed(){return{herd:De.herd.map(n=>[n.m.position.x,n.m.position.y,n.m.position.z,n.m.visible]),hawk:De.hawk&&De.hawk.m.position.toArray()}}function Wv(n){De.herd=De.herd.filter(o=>{o.x+=n*9,o.f+=n*13;let a=Xe(0,o.z,0),l=Xe(o.x,o.z,0);return o.m.visible=l-a<4,o.m.position.set(o.x,l+o.h*.5+Math.abs(Math.sin(o.ph+o.x*.55))*.45,o.z),o.m.material.map.offset.x=Math.floor(o.f)%6/6,$()<n*6&&rn(new L(o.x-.4,l+.15,o.z),2,.9),Math.abs(o.x)<12&&$()<n*5&&K.hoof(Math.floor(o.f)),o.x>18?(o.m.visible=!1,!1):!0});let e=De.hawk;if(!e)return;e.t+=n,e.f+=n*10,e.m.material.map.offset.x=Math.floor(e.f)%6/6;let t=cn(g.z),i,s,r;if(e.t<1.6){let o=Fe(0,1.6,e.t);i=me(e.sx,e.x,o),s=t+me(6.5,3.4,o),r=g.z-me(-5,13,o)}else if(e.t<4.2)i=e.x,s=t+3.2+Math.sin(e.t*3)*.25,r=g.z-13,e.trail||(e.trail=!0,Cd(e.x,g.z-26,6,2.6));else{let o=Fe(4.2,6,e.t);if(i=e.x,s=t+me(3.2,14,o),r=g.z-me(13,40,o),e.t>6){e.m.visible=!1,De.hawk=null;return}}e.m.position.set(i,s,r)}function Sd(n){let e=De.boulder;if(e&&!(y.cut&&y.cut.k==="cave")&&(De.gap=Math.max(7,De.gap-n*(g.fall>0?2.6:.8)),e.position.set(me(e.position.x,g.x*.5,n*2),2.2+cn(g.z+De.gap),g.z+De.gap),e.rotation.x-=Math.max(4,g.speed)*n/2.3,$()<n*9&&rn(new L(e.position.x+($()-.5)*3,e.position.y-1.9,e.position.z+1),2,1.6,new ee(1,.72,.55)),K.loop("rumble",.18+.35*Fe(20,7,De.gap)),De.gap<9.5&&$()<n*4&&Yn(.15)),y.look>0&&(y.look-=n),y.fade>0&&(y.fade=Math.max(0,y.fade-n*2.2)),ga()&&g.fall<=0&&!g.air&&$()<n*40&&rn(new L(g.x+($()-.5)*.5,g.y+.1,g.z+.4),1,.8),Bt.leaps.length){let t=1e9;Bt.leaps.forEach(i=>{t=Math.min(t,Math.abs(g.z-(i.edge+i.front)/2))}),K.loop("roar",.22*Fe(60,10,t))}y.night=me(y.night||0,y.nightWant||0,1-Math.exp(-n*1.6)),De.fin&&Zv(n),(De.herd.length||De.hawk)&&Wv(n)}function wd(n){return y.cut&&y.cut.k==="cave"?(Vv(n),!0):De.fin&&De.fin.ph!=="done"?(qv(n),!0):!1}function Td(){let n=y.carry==="lantern"||(y.night||0)>.05;if(De.lamp.visible=n&&!y.ride,n&&!De.lampPic){let e=_i(qn.lantern[0],qn.lantern[1],.42,16777215);e&&(De.lampPic=e,e.position.y=-.2,e.castShadow=!1,De.lamp.children.forEach(t=>{t.isMesh&&(t.visible=!1)}),De.lamp.add(e))}n&&De.lamp.position.set(g.x+.42,g.y+.95+Math.sin(y.t*9)*.03,g.z-.15)}function Xv(n,e){let t=Pt("dash-great-gate-"+n),i=new Wt;i.position.set(0,cn(e),e),An(i);let s={1:[894,516,259,436,.95],2:[870,394,324,582,1],3:[864,466,316,334,.55]}[n]||[894,516,259,436,.95],r=3.5,o=r*2048/s[2],a=o/2,l=o/2048,h=(v,d)=>{let m=s[2]/2,M=m*s[4];v.beginPath(),v.moveTo(s[0]-d,s[1]+s[3]+2),v.lineTo(s[0]-d,s[1]+M),v.ellipse(s[0]+m,s[1]+M,m+d,M+d,0,Math.PI,0),v.lineTo(s[0]+s[2]+d,s[1]+s[3]+2),v.closePath()},c=(s[1]+s[3])*l;if(t){let v=document.createElement("canvas");v.width=2048,v.height=1024;let d=v.getContext("2d");d.drawImage(t,0,0),d.globalCompositeOperation="destination-out",h(d,-2),d.fill();let m=Ze(v),M=new fe(new xt(o,a),new Ct({map:m,transparent:!0,alphaTest:.4,roughness:.9}));M.position.set(0,a/2-(a-c),.4),M.castShadow=!0,i.add(M),[0,1].forEach(_=>{let w=document.createElement("canvas");w.width=Math.ceil(s[2]/2),w.height=s[3];let I=w.getContext("2d");I.save(),I.translate(-s[0]-_*s[2]/2,-s[1]),h(I,0),I.clip(),I.drawImage(t,0,0),I.restore();let C=Ze(w),P=r/2,F=s[3]*l,b=new fe(new xt(P,F).translate(_?-P/2:P/2,F/2,0),new Ct({map:C,transparent:!0,alphaTest:.4,side:Rt,roughness:.8})),T=new Wt;T.position.set(_?r/2:-r/2,0,.42),T.add(b),i.add(T),i["leaf"+_]=T})}else{let v=new fe(new bt(16,7,1.2),X.wallMat);v.position.y=3.5,i.add(v)}let f=xe.bridge?7:60,u=Math.min(a*.55,7);[-1,1].forEach(v=>{let d=o*.42,m=new fe(new bt(f-d,u,1.4),X.wallMat);m.position.set(v*(d+(f-d)/2),u/2-(xe.bridge?1:0),-.4),m.castShadow=!0,i.add(m)});let p=new fe(new xt(r+.4,s[3]*l+.5),new dt({color:new ee(2.2,1.7,1),fog:!1}));p.position.set(0,s[3]*l/2,-.6),i.add(p);let x=pa(new ee(2.2,1.6,.8),1);return x.position.set(0,2.5,-1.5),i.add(x),i.sunb=x,i}function Ad(n,e,t){let i=g.z-44,s={kind:n,o:e,done:t,z:i,t:0,ph:"run",stopZ:i+6,parts:[]};if(De.fin=s,y.fin=s,g.lane=1,y.orbs.forEach(r=>{r.got=!0,r.s.visible=!1}),y.rocks.forEach(r=>{r.hit=!0,r.grp.visible=!1}),y.chests.forEach(r=>{r.done=!0,r.g.visible=!1}),n==="gate"){if(s.g=Xv(e.great||1,i),s.stopZ=i+7.5,e.friend){let r=nh(e.friend,e.D);r&&(r.visible=!1,An(r),s.friend=r)}}else if(n==="lantern"){let r=ca(),o=r&&_i(r.pic,r.box,.95),a;o?(a=o,a.position.set(-2,Xe(-2,i,0)-.05,i),a.position.y+=.35):(a=new fe(Mr(.85,2),ma()),a.scale.set(1.2,.8,1),a.position.set(-2,Xe(-2,i,0)+.35,i)),a.castShadow=!0,An(a);let l=new Wt,h=new fe(new bt(.34,.46,.34),new dt({color:new ee(2.6,1.7,.7)})),c=new fe(new qr(.28,.22,6),X.goldMat);c.position.y=.34;let f=new fe(new To(.12,.025,6,12),X.goldMat);f.position.y=.5;let u=_i(qn.lantern[0],qn.lantern[1],.8,16777215);u?(u.position.y=-.3,l.add(u)):l.add(h,c,f),l.glow=pa(new ee(2.6,1.7,.6),3),l.add(l.glow),l.position.set(-2,a.position.y+.95,i),An(l),s.lan=l,s.stopZ=i+1.2}else if(n==="water"){let r=new fe(new ur(4.2,28).rotateX(-Math.PI/2),X.waterMat);r.position.set(-7.2,Xe(-7,i,0)+.08,i-1),An(r);let o=ca(),a=o&&_i(o.pic,o.box,2.6),l;a?(l=a,l.position.set(-9.2,Xe(-9,i,0)-.1,i-3.2)):(l=new fe(Mr(1.6,2),ma()),l.position.set(-9.2,Xe(-9,i,0)+1.2,i-3.2),l.scale.set(1,1.6,1)),l.castShadow=!0,An(l);let h=new fe(new xt(.9,2.6),X.fallMat);h.position.set(-8,Xe(-8,i,0)+1.4,i-2.4),h.rotation.y=.6,An(h);let c=[[0,0],[.32,0],[.48,.25],[.52,.6],[.4,.95],[.22,1.08],[.24,1.25],[.3,1.3]].map(p=>new ve(p[0],p[1])),f=new wo(c,16),u=new Ct({color:14721136,roughness:.8,emissive:3807752,side:Rt});s.jars=[0,1,2].map(p=>{let x=_i(qn.jar[0],qn.jar[1],1.3,16777215)||new fe(f,u),v=-1.7-p*.95;x.position.set(v,Xe(v,i,0),i-.4-p*.5),x.castShadow=!0,An(x);let d=new fe(new ur(.2,14).rotateX(-Math.PI/2),new dt({color:new ee(.7,1.4,1.9)}));return d.add(pa(new ee(.4,.9,1.4),.9)),d.position.set(0,.1,0),d.visible=!1,x.add(d),{j:x,wv:d,lvl:0}}),s.spring=new L(-8,Xe(-8,i,0)+2.4,i-2.4),s.stopZ=i+1.4}else if(n==="camp"){da(i-6,e.D),y.friends.forEach(l=>{l.m.visible=!1});let r=[],o=pa(new ee(1.6,1.2,.7),9);o.position.set(0,Xe(0,i,0)+2,i-2.5),An(o);let a=Pt("dash-zeidy");if(a){let l=Ze(a);l.repeat.set(.25,1),l.offset.x=.75;let h=new fe(X.planeGeo,new dt({map:l,transparent:!0,alphaTest:.35,side:Rt}));h.scale.set(2.3,2.3,1),h.position.set(0,Xe(0,i-2,0)-.05,i-2),An(h),r.push({m:h,ph:0,h:2.3})}(e.crowd||[]).forEach((l,h)=>{let c=nh(l,e.D);if(!c)return;An(c);let f=(h%2?1:-1)*(1.7+Math.floor(h/2)*1.5);c.position.set(f,Xe(f,i-1.4,0),i-1.4-Math.floor(h/2)*.6),r.push({m:c,ph:h*1.3+.7,h:c.scale.y})}),s.crowd=r,s.stopZ=i+2.4}}function qv(n){let e=De.fin;if(g.x=me(g.x,0,1-Math.exp(-n*6)),g.lean=0,e.ph==="run"){let t=g.z-e.stopZ;g.speed=me(g.speed,Math.max(2.5,Math.min(y.base,t*1.4)),1-Math.exp(-n*3)),g.z-=g.speed*n,g.dist+=g.speed*n,g.z<=e.stopZ&&(g.z=e.stopZ,g.speed=0,e.ph="act",e.t=0,Yv(e))}else g.speed=0;g.y=Xe(g.x,g.z,y.t)}function Yv(n){n.kind==="gate"&&(K.gateOpen(),y.gold=.6),n.kind==="camp"&&(K.cheer(),K.fanfare(),n.o.say("allHome")),n.kind==="lantern"&&K.chime()}function Zv(n){let e=De.fin;e.t+=n;let t=e.t;if(e.g&&e.g.sunb){let i=e.ph==="act"||e.ph==="done"?Fe(0,1.2,t):0;e.g.sunb.scale.setScalar(2+i*22),e.g.sunb.material.rotation+=n*.3}if(e.ph!=="run")if(e.kind==="gate"){let i=Fe(0,1.3,t)*1.9;if(e.g.leaf0&&(e.g.leaf0.rotation.y=-i,e.g.leaf1.rotation.y=i),t<1.4&&(Fi.position.set(0,Xe(0,e.z,0)+2.2,e.z+2),Fi.intensity=25*Fe(0,1,t)),e.friend){let s=e.friend,r=Fe(.9,2.5,t);s.visible=t>.8;let o=me(e.z-.8,g.z-1.7,r),a=me(0,1.25,r);s.position.set(a,Xe(a,o,y.t)+(r<1&&!y.reduce?Math.abs(Math.sin(t*11))*.25:0),o),t>2.6&&(s.position.y=Xe(a,o,y.t)+(y.reduce?0:Math.abs(Math.sin(t*7))*.18)),ha(s)}t>.9&&!e.said&&(e.said=1,e.o.say("gateOpen")),t>2.6&&!e.met&&(e.met=1,y.finPose="cheer",zi(new L(g.x+.6,g.y+1.4,g.z-.8),1.5),K.cheer(),K.fanfare(),y.gold=.4,e.o.say("friend")),t>5.4&&e.ph==="act"&&(e.ph="done",y.finPose="",e.friend&&(e.friend.visible=!1),e.o.join(),y.friendsClose=1,rl(e))}else if(e.kind==="lantern"){let i=e.lan,s=Fe(.7,1.9,t);if(i.glow.scale.setScalar(3+Math.sin(t*8)*.3+Fe(0,.7,t)*2),t<1.95){let r=new L(-2,Xe(-2,e.z,0)+1.3,e.z),o=new L(g.x+.42,g.y+.95,g.z-.15);i.position.lerpVectors(r,o,s),i.position.y+=Math.sin(s*Math.PI)*1.4,s>0&&$()<n*30&&li(X.spark,i.position,{add:1,life:.6,s0:.3,s1:.05,color:new ee(2.4,1.8,.9)})}else e.got||(e.got=1,i.visible=!1,y.carry="lantern",zi(new L(g.x+.4,g.y+1.1,g.z-.2),1.3),K.lantern(),y.finPose="cheer",y.gold=.4,e.o.say("lanternGot"));t>4.4&&e.ph==="act"&&(e.ph="done",y.finPose="",rl(e))}else e.kind==="water"?(e.jars.forEach((i,s)=>{let r=.4+s*1.1;if(t>r&&t<r+.95){if($()<n*45){let o=i.j.position.clone().add(new L(0,1.3,0)),a=o.clone().sub(e.spring).multiplyScalar(1/.55);a.y+=.55*9/2,li(X.glow,e.spring.clone().add(new L(0,0,($()-.5)*.2)),{add:1,life:.55,s0:.35,s1:.25,v:a,g:-9,color:new ee(.5,1,1.6),drag:1})}i.wv.visible=!0,i.lvl=Fe(r+.15,r+.95,t),i.wv.position.y=.2+i.lvl*1.05,i.wv.scale.setScalar(1+Math.sin(i.lvl*Math.PI)*1.3),i.snd||(i.snd=1,K.fill(s))}t>r+.95&&!i.full&&(i.full=1,zi(i.j.position.clone().add(new L(0,1.4,0)),.6),K.chime())}),t>3.9&&!e.got&&(e.got=1,y.finPose="cheer",y.gold=.4,K.fanfare(),e.o.say("jarsFull")),t>6&&e.ph==="act"&&(e.ph="done",y.finPose="",rl(e))):e.kind==="camp"&&(e.crowd.forEach(i=>{i.m.position.y=Xe(i.m.position.x,i.m.position.z,y.t)+(y.reduce?0:Math.abs(Math.sin(t*6+i.ph))*.3),ha(i.m)}),!y.reduce&&$()<n*3&&zi(new L(($()-.5)*6,g.y+2.5+$()*2,e.z-1-$()*3),.5),t>1.6&&!e.c2&&(e.c2=1,K.cheer()),t>5&&e.ph==="act"&&(e.ph="done",rl(e)))}function rl(n){let e=n.done;n.done=null,y.fin=null,n.kind!=="camp"&&(De.fin=null),e&&e()}function Rd(n,e,t){let i=De.fin;return!i||i.ph==="run"?!1:i.kind==="gate"&&i.t<2.4?(n.set(1.6,t+2.4,g.z+6.2),e.set(0,t+2.6,i.z),!0):i.kind==="camp"?(n.set(g.x+1.6,t+2.5,g.z+5.2),e.set(0,t+1.5,g.z-4),!0):i.kind==="gate"?(n.set(g.x+.7,t+1.9,g.z-7.2),e.set(g.x+.6,t+1.3,g.z-.8),!0):i.kind==="water"?(n.set(g.x+3,t+3.6,g.z-4.4),e.set(g.x-1.8,t+.7,g.z-.8),!0):(n.set(g.x+3.6,t+2.3,g.z-4.8),e.set(g.x-1.2,t+1.2,g.z-.4),!0)}var va=[256,256,210],ah=18/256,Rn=2.15,_n=3.2,ci=4.7,lt=1.5,ol=1.75,Pd="'MD3Heb','Frank Ruhl Libre','Noto Serif Hebrew',serif",$v="'Andika','Trebuchet MS','Segoe UI',system-ui,Arial,sans-serif",g={x:0,z:0,y:0,vy:0,lane:1,speed:0,lean:0,fall:0,fallWall:null,knock:0,land:0,takeoff:0,air:!1,lock:-1,stumble:0,dist:0,step:0},y={on:!1,walls:[],orbs:[],rocks:[],chests:[],storm:0,gold:0,shake:0,swoop:0,slowT:0,timeScale:1,ride:!1,streak:0,base:13.5,boost:0,paused:!1,wait:!1,go:!1,focus:!1,reduce:!1,camp:null,ended:!1,endT:0,t:0,camRoll:0,dip:0,mode:"title",friends:[],hooks:{},dark:0,gustT:0},Cn={left:0,right:0,jump:0};function Jn(n){n<0?Cn.left=1:n>0?Cn.right=1:Cn.jump=1}var Pn=null,ll=null,Zn=null,Mi=null,Ee={};function yi(n,e){let t=Pt(n);if(!t)return null;let i=Ze(t);return i.repeat.set(1/e,1),{t:i,n:e,fw:t.width/e,fh:t.height}}function rs(n,e){let t=e.sheets[n]||e.sheets.ari;Ee={run16:yi("dash-run16-"+n,16),turn:yi("dash-turn-"+n,12),act:yi("dash-act-"+n,16),run:yi("dash-run-"+n,10),moves:yi("dash-moves-"+n,6),ride:yi("dash-ride-"+n,2),camel:yi("dash-camel-run",6),runH:t.run,movesH:t.moves,rideH:(e.ride||{})[n],camelH:(e.ride||{}).camel},Pn||(Pn=is(X.glow,1,1,{color:16777215,fog:!1}),Pn.material.alphaTest=.4,ll=new fe(new xt(1,1).rotateX(-Math.PI/2),new dt({map:X.blob,transparent:!0,depthWrite:!1,color:2757637,opacity:.8})),Te.add(ll),Zn=is(X.glow,1,1,{color:16774890}),Mi=is(X.glow,1,1,{color:16777215,fog:!1}),Zn.visible=Mi.visible=!1),Ee.camel&&(Zn.material.map=Ee.camel.t,Zn.customDepthMaterial.map=Ee.camel.t,Zn.material.needsUpdate=Zn.customDepthMaterial.needsUpdate=!0),Ee.ride&&(Mi.material.map=Ee.ride.t,Mi.customDepthMaterial.map=Ee.ride.t,Mi.material.needsUpdate=Mi.customDepthMaterial.needsUpdate=!0),Pn.visible=!!Ee.run,!(Ee.run16&&Ee.turn&&Ee.act)&&!rs.wait&&(rs.wait=1,ws(["dash-run16-"+n,"dash-turn-"+n,"dash-act-"+n,"dash-run-"+n,"dash-moves-"+n],2e4).then(()=>{rs.wait=0,(Jv(n)||Pt("dash-run-"+n))&&rs(n,e)}))}var Jv=n=>Pt("dash-run16-"+n)&&Pt("dash-turn-"+n)&&Pt("dash-act-"+n);function Ma(n){y.friends.forEach(e=>Te.remove(e.m)),y.friends=[],n.forEach((e,t)=>{let i=!!Pt("dash-run16-"+e),s=i?yi("dash-run16-"+e,16):yi("dash-run-"+e,10);if(!s)return;let r=is(s.t,1,1,{color:16777215});y.friends.push({id:e,m:r,s,n9:i,side:t%2?1:-1,row:Math.floor(t/2),ph:.31*(t+1)})})}function nh(n,e){let t=yi("dash-act-"+n,16);if(t){t.t.offset.x=9/16;let i=ol*va[1]/va[2],s=is(t.t,i,1,{color:16777215});return s.geometry=s.geometry.clone().translate(0,-ah,0),s}return null}function Kv(n,e,t,i,s){let r=n.attributes.position,o=n.attributes.normal,a=n.attributes.uv;for(let l=0;l<r.count;l++){let h=r.getX(l)+e,c=r.getY(l)+t,f=r.getZ(l)+i,u=Math.abs(o.getX(l)),p=Math.abs(o.getY(l));a.setXY(l,(u>.5?f:h)/s,(p>.5?f:c)/s)}}function ss(n,e,t,i,s,r,o){let a=new bt(e,t,i);Kv(a,s,r,o,4.2),a.translate(s,r,o),n.push(a)}function Id(n,e,t,i,s=110,r=120){let o=Pt("dash-plaques"),a=[[14,74,654,365],[696,75,657,362],[1380,76,654,361]][i];if(!o){let u=n.createLinearGradient(0,0,0,t);u.addColorStop(0,i===1?"#ffe08a":"#e8c79a"),u.addColorStop(1,i===1?"#d99a22":"#b98a58"),n.fillStyle=u,n.beginPath(),n.roundRect(6,6,e-12,t-12,40),n.fill(),n.lineWidth=10,n.strokeStyle=i===1?"#8a5a10":"#7a5230",n.stroke();return}let l=[a[0],a[0]+s,a[0]+a[2]-s,a[0]+a[2]],h=[a[1],a[1]+s,a[1]+a[3]-s,a[1]+a[3]],c=[0,r,e-r,e],f=[0,r,t-r,t];for(let u=0;u<3;u++)for(let p=0;p<3;p++)n.drawImage(o,l[u],h[p],l[u+1]-l[u],h[p+1]-h[p],c[u],f[p],c[u+1]-c[u],f[p+1]-f[p])}function ya(n,e,t,i,s,r,o,a){if(n.textAlign="center",n.textBaseline="middle",o){n.direction="rtl";let c=r*.9;n.font=`700 ${c}px ${Pd}`;let f=n.measureText(e).width;f>s&&(c*=s/f,n.font=`700 ${c}px ${Pd}`),n.fillStyle="rgba(255,240,205,.9)",n.fillText(e,t+c*.02,i+c*.03+c*.05),n.fillStyle=a||"#3d2208",n.fillText(e,t,i+c*.05),n.direction="ltr";return}let l=Math.min(r*.62,150),h;for(;;){n.font=`900 ${l}px ${$v}`,h=[];let c="";String(e).split(/\s+/).forEach(u=>{let p=c?c+" "+u:u;n.measureText(p).width>s&&c?(h.push(c),c=u):c=p}),c&&h.push(c);let f=Math.max(...h.map(u=>n.measureText(u).width));if(h.length*l*1.1<=r&&f<=s&&h.length<=3||l<18)break;l*=.9}h.forEach((c,f)=>{let u=i+(f-(h.length-1)/2)*l*1.1;n.fillStyle="rgba(255,245,210,.85)",n.fillText(c,t+3,u+4),n.fillStyle=a||"#3a1f06",n.fillText(c,t,u)})}function al(n,e,t){let r=sn(384,576),o=r.getContext("2d");Id(o,384,576,e?1:t?2:0,110,96);let a=o.createRadialGradient(384/2,576*.48,20,384/2,576*.48,220);return a.addColorStop(0,"rgba(255,240,205,.5)"),a.addColorStop(1,"rgba(255,240,205,0)"),o.fillStyle=a,o.fillRect(0,0,384,576),n.he?ya(o,n.he,384/2,576*.47,384*.76,576*.46,!0,e?"#5b2c00":"#3d2208"):ya(o,n.label||"",384/2,576*.5,384*.76,576*.62,!1,e?"#5b2c00":"#3a1f06"),r}function oh(n,e){let s=sn(1024,400),r=s.getContext("2d");return Id(r,1024,400,1,110,120),n.he?ya(r,n.he,1024/2,400/2,1024*.8,400*.62,!0,"#3a1f06"):ya(r,n.text||"",1024/2,400/2+4,1024*.82,400*.6,!1,"#3a1f06"),s}var _a=null;function jv(n){if(!_a){let i=Pt("dash-door-rooms");_a=i?Ze(i):!1}if(!_a)return null;let e=_a.clone();e.needsUpdate=!0;let t=(n?0:2)+($()<.5?1:0);return e.repeat.set(.25,575/768),e.offset.set(t*.25,97/768),e}var Qv={1:{span:.52,base:.87,plate:.35,pw:.3},2:{span:.66,base:.9,plate:.16,pw:.45},3:{span:.47,base:.8,plate:.35,pw:.4}};function Dd(n){let e=n.choices.length,t=e===2?[0,2]:[0,1,2],i=xe.bridge?6.4:60,s=xe.bridge?-36:-7,r=n.style||"door",o=new Wt;if(o.position.z=n.z,o.position.y=cn(n.z),Te.add(o),r!=="door")return ty(n,o,t,r);let a=[],l=t.map(x=>[Ut[x]-Rn/2,Ut[x]+Rn/2]),h=[-i];l.forEach(x=>h.push(x[0],x[1])),h.push(i);for(let x=0;x<h.length;x+=2){let v=h[x],d=h[x+1];ss(a,d-v,ci-s,lt,(v+d)/2,(ci+s)/2,0)}t.forEach(x=>{let v=Ut[x];ss(a,Rn,ci-_n,lt,v,(ci+_n)/2,0),ss(a,Rn+.9,.32,lt+.4,v,_n+.16,0),[-1,1].forEach(d=>ss(a,.42,_n+.1,lt+.3,v+d*(Rn/2+.2),(_n+.1)/2,0))});for(let x=-i+1.2;x<=i-1.2;x+=1.7)ss(a,.95,.75,lt+.08,x,ci+.37,0);ss(a,i*2+.4,.22,lt+.25,0,ci-.1,0),(n.boss||xe.bridge)&&[-1,1].forEach(x=>{let v=xe.bridge?x*5.6:x*6.6;ss(a,2.2,ci+3.2-s,lt+1,v,(ci+3.2+s)/2,0);for(let d=-1;d<=1;d++)ss(a,.6,.7,lt+1.1,v+d*.8,ci+3.55,0)});let c=n.gold?X.gildMat:X.wallMat,f=new fe(sl(a),c);f.castShadow=f.receiveShadow=!0,o.add(f),a.forEach(x=>x.dispose());let u={spec:n,z:n.z,grp:o,doors:[],lanes:t,cleared:!1,passX:null,tried:0,shown:!1,disp:[f.geometry]},p=n.great&&Pt("dash-great-gate-"+n.great);if(p){let x=Qv[n.great],v=(2*Tn+Rn*1.1)/x.span,d=v/2,m=Ze(p),M=new fe(new xt(v,d),new Ct({map:m,transparent:!0,alphaTest:.4,roughness:.9}));M.position.set(0,(x.base+.06)*d-d/2,lt/2+.16),M.castShadow=!0,o.add(M),u.disp.push(M.geometry,m);let _=Ze(oh(n.prompt)),w=new fe(new xt(v*x.pw,v*x.pw*.39),new dt({map:_,transparent:!0,alphaTest:.2}));w.position.set(0,M.position.y+d/2-x.plate*d,lt/2+.2),o.add(w),u.sign=w,u.disp.push(_,w.geometry),f.visible=!0}else{let x=Ze(oh(n.prompt)),v=new fe(new xt(5.4,2.1),new dt({map:x,transparent:!0,alphaTest:.2,color:15128252}));v.position.set(0,ci+1.9,lt/2+.1),o.add(v);let d=new fe(new bt(5.8,2.6,.3),c);d.position.set(0,ci+1.75,lt/2-.1),d.castShadow=!0,o.add(d),u.sign=v,u.disp.push(x,v.geometry,d.geometry)}if(n.boss){let x=new Gt(new zt({map:X.glow,color:new ee(2.2,1.6,.8),blending:Ht,depthWrite:!1,transparent:!0,fog:!1}));x.scale.set(26,26,1),x.position.set(0,6,-3),o.add(x),u.sunb=x}return n.choices.forEach((x,v)=>{let d=t[v],m=new Wt;m.position.x=Ut[d],o.add(m);let M=new Wt;M.position.set(-Rn/2,0,lt/2-.12),m.add(M);let _=Ze(al(x,n.gold,n.glow&&x.right)),w=new Ct({map:_,roughness:.75,emissive:new ee(n.glow&&x.right?6701072:0)}),I=new fe(new bt(Rn,_n,.16),[X.darkWood,X.darkWood,X.darkWood,X.darkWood,w,X.darkWood]);I.position.set(Rn/2,_n/2,0),I.castShadow=!0,M.add(I);let C=jv(x.right),P=new fe(new xt(Rn,_n),x.right?new dt(C?{map:C,fog:!1,transparent:!0,color:new ee(1.5,1.3,1.05)}:{color:new ee(1.35,.98,.52),fog:!1,transparent:!0,blending:Ht,depthWrite:!1}):new dt(C?{map:C,fog:!1,color:new ee(.55,.5,.45)}:{color:new ee(.02,.015,.01),fog:!1}));P.position.set(0,_n/2,-lt/2+.2),m.add(P);let F={c:x,slot:m,hinge:M,door:I,faceMat:w,lane:d,home:d,right:!!x.right,open:0,target:0,shut:!1,inside:P,disp:[_,I.geometry,P.geometry,C]};if(x.right){let b=new fe(new xt(Rn*1.25,7).rotateX(-Math.PI/2).translate(0,.04,3.5),new dt({map:X.shaft,color:new ee(1.3,.95,.5),transparent:!0,opacity:0,blending:Ht,depthWrite:!1}));b.position.set(0,0,lt/2),m.add(b);let T=new fe(new xt(Rn*1.1,_n*1.4).translate(0,_n*.7,0),new dt({map:X.shaft,color:new ee(1,.75,.4),transparent:!0,opacity:n.glow?.35:0,blending:Ht,depthWrite:!1,side:Rt}));T.position.set(0,0,lt/2+.6),m.add(T),F.shaft=b,F.beam=T,F.disp.push(b.geometry,T.geometry)}if(n.night){w.emissiveMap=_,w.emissive.setRGB(.62,.52,.38);let b=new Gt(new zt({map:X.glow,color:new ee(1.1,.75,.35),blending:Ht,depthWrite:!1,transparent:!0,fog:!1}));b.scale.set(2.2,2.2,1),b.position.set(0,_n+.75,lt/2+.5),m.add(b),F.nglow=b}u.doors.push(F)}),y.walls.push(u),u}var ey=()=>new Set(Object.values(X).filter(n=>n&&n.isMaterial));function lh(n){Te.remove(n.grp),n.grp.traverse(e=>{e.material&&(Array.isArray(e.material)?e.material:[e.material]).forEach(t=>{ey().has(t)||t.dispose()})}),n.disp.concat(...n.doors.map(e=>e.disp)).forEach(e=>{e&&e.dispose&&e.dispose()})}function ty(n,e,t,i){let s={spec:n,z:n.z,grp:e,doors:[],lanes:t,cleared:!1,passX:null,tried:0,shown:!1,disp:[],style:i},r=Ze(oh(n.prompt)),o=new fe(new xt(4.6,1.8),new dt({map:r,transparent:!0,alphaTest:.2,color:15128252})),a=i==="ledges"?6.6:6,l=i==="ledges"?-3.2:0;return o.position.set(0,a,l),e.add(o),s.sign=o,s.disp.push(r,o.geometry),[-1,1].forEach(h=>{let c=new fe(new Dn(.1,.13,a+.9,6).translate(0,(a+.9)/2-(i==="ledges"?10:.3),0),X.darkWood);c.position.set(h*2.45,0,l-.1),c.castShadow=!0,e.add(c),s.disp.push(c.geometry)}),n.choices.forEach((h,c)=>{let f=t[c],u=new Wt;u.position.x=Ut[f],e.add(u);let p=new Wt;u.add(p);let x={c:h,slot:u,hinge:p,door:null,faceMat:null,lane:f,home:f,right:!!h.right,open:0,target:0,shut:!1,inside:null,disp:[],flag:i==="flags"};i==="flags"?dd(s,x,h):md(s,x,h,c),s.doors.push(x)}),i==="flags"?pd(s):gd(s),y.walls.push(s),s}function ny(n,e){return n.doors.find(t=>t.lane===e)||null}function iy(n){let e=n.doors.find(r=>r.right),t=n.doors.filter(r=>r!==e),i=t[Math.floor($()*t.length)];if(!e||!i)return;let s=e.lane;e.lane=i.lane,i.lane=s,n.shuffled=1,K.whoosh()}function ch(n,e,t){let i=new Gt(new zt({map:X.ball,color:new ee(1.25,1.15,1),transparent:!0,depthWrite:!1,fog:!1}));i.scale.set(.8,.8,1),i.position.set(n,e,t),i.renderOrder=2,Te.add(i);let s=new Gt(new zt({map:X.glow,color:new ee(1.1,.8,.35),blending:Ht,depthWrite:!1,transparent:!0,fog:!1}));s.scale.set(1.9,1.9,1),s.renderOrder=1,i.add(s),y.orbs.push({s:i,x:n,y:e,z:t,got:!1,ph:$()*6})}function Cd(n,e,t=7,i=3){for(let s=0;s<t;s++)ch(n,1.25,e-s*i)}function Ud(n,e=9){let t=$()*6.28,i=$()<.5?-1:1;for(let s=0;s<e;s++)ch(i*Math.sin(t+s*.55)*Tn*1.05,1.25,n-s*2.4)}function sy(){let n=new ts(.8,1),e=n.attributes.position;for(let t=0;t<e.count;t++){let i=.8+$()*.35;e.setXYZ(t,e.getX(t)*i*1.2,Math.max(-.3,e.getY(t)*i*.8),e.getZ(t)*i)}return n.computeVertexNormals(),n.translate(0,.35,0),n}function cl(n,e){let t=xe.name,i=new Wt,s=0,r=ca(),o=r&&_i(r.pic,r.box,t==="dunes"?1:.95);if(o)t==="dunes"&&(o.geometry=X.rollGeo||(X.rollGeo=new xt(1,1)),o.position.y=.5,s=1),o.castShadow=!0,i.add(o);else if(t==="bridge"){let l=new fe(new bt(1.4,.9,1),X.woodMat);l.position.y=.45,l.rotation.y=.3,l.castShadow=!0,i.add(l);let h=new fe(new bt(1.6,.12,.3),X.darkWood);h.position.set(0,.95,0),h.rotation.z=.25,i.add(h)}else if(t==="dunes"){let l=new fe(new ts(.75,1),new Ct({color:10121280,wireframe:!0}));l.position.y=.75,i.add(l);let h=new fe(new ts(.55,0),new Ct({color:8017200,wireframe:!0}));l.add(h),s=1}else{let l=t==="canyon"?12605498:t==="springs"?9083498:t==="camp"?10517098:14196848,h=new fe(sy(),new Ct({color:l,roughness:.95,flatShading:!0}));h.castShadow=!0,i.add(h)}let a=Ut[e];i.position.set(a,Xe(a,n,y.t),n),Te.add(i),y.rocks.push({grp:i,lane:e,x:a,z:n,hit:!1,roll:s,vx:s?(e===2?-1:e===0?1:$()<.5?-1:1)*1.6:0});for(let l=-2;l<=2;l++)ch(a,1.3+(1-l*l/5)*1.7,n+l*2.2)}var ry=(()=>{let n=[],e=new bt(1.3,.75,.9);e.translate(0,.38,0),n.push(e);let t=new Dn(.45,.45,1.3,12,1,!1,0,Math.PI).rotateZ(Math.PI/2).rotateX(-Math.PI/2);return t.translate(0,.75,0),n.push(t),sl(n.map(i=>i.toNonIndexed()))})(),ay=(()=>{let n=[-.45,.45].map(i=>{let s=new bt(.14,.82,.96);return s.translate(i,.42,0),s.toNonIndexed()}),e=new bt(1.36,.1,.96);e.translate(0,.76,0),n.push(e.toNonIndexed());let t=new bt(.22,.26,.06);return t.translate(0,.62,.46),n.push(t.toNonIndexed()),sl(n)})();function hh(n,e){e.forEach((t,i)=>{let s=new Wt,r=_i(qn.chest[0],qn.chest[1],1.05,16777215);if(r)r.castShadow=!0,s.add(r);else{let u=new fe(ry,X.woodMat),p=new fe(ay,X.goldMat);u.castShadow=!0,s.add(u,p)}let o=sn(256,160),a=o.getContext("2d");a.fillStyle="rgba(255,248,225,.92)",a.beginPath(),a.roundRect(8,8,240,144,36),a.fill(),ya(a,t.he,128,84,210,120,!0,"#3d2208");let l=Ze(o),h=new Gt(new zt({map:l,transparent:!0,fog:!1}));h.scale.set(1.6,1,1),h.position.y=2.1,s.add(h);let c=new Gt(new zt({map:X.glow,color:new ee(1.6,1.2,.5),blending:Ht,depthWrite:!1,transparent:!0}));c.scale.set(3,3,1),c.position.y=.6,s.add(c),s.glowS=c;let f=Ut[i];s.position.set(f,Xe(f,n,y.t),n),Te.add(s),y.chests.push({g:s,lane:i,z:n,c:t,lt:l,done:!1})})}function br(n){n.forEach(e=>{let t=e.s||e.grp||e.g;t&&Te.remove(t),e.lt&&e.lt.dispose()}),n.length=0}function Nd(n){y.walls.forEach(lh),y.walls=[],br(y.orbs),br(y.rocks),br(y.chests),Jf(),Object.assign(g,{x:0,z:0,y:0,vy:0,lane:1,speed:0,lean:0,fall:0,fallWall:null,knock:0,land:0,takeoff:0,air:!1,lock:-1,stumble:0,dist:0}),Object.assign(y,{on:!0,storm:0,stormLook:null,gold:0,shake:0,swoop:0,slowT:0,timeScale:1,ride:!1,streak:0,boost:0,paused:!1,wait:!1,go:!1,camp:null,ended:!1,endT:0,t:0,dip:0,mode:"run",dark:0,zoom:0,zWall:null,moved:!1,passN:0,waitKind:""},n||{}),vi.set(0,3.5,7.6),_a=null,ih()}function uh(){ih(),th(),y.campv=null,y.walls.forEach(lh),y.walls=[],br(y.orbs),br(y.rocks),br(y.chests),y.on=!1,y.mode="title",g.x=0,g.z=0,g.lane=1,g.speed=0,g.y=0,y.ride=!1,y.storm=0,y.ended=!1,vi.set(1.6,2.6,6.5)}function Od(n,e,t,i){y.campv?th():uh();let s=-20;y.campv={z:s},da(s,n,e||[],t||null),Te.children.forEach(r=>{r.camp&&r.isSprite&&r.scale.x>1.9&&r.scale.y>1.9&&(r.position.z>s-5?r.visible=!1:r.scale.set(1.1,1.1,1))}),g.x=-.6,g.z=s-14.5,g.y=Xe(g.x,g.z,y.t),i&&zi(new L(i.x,Xe(i.x,s+i.dz,y.t)+Math.max(.8,i.h*.5),s+i.dz),1.4)}function fh(n,e,t,i){y.camp={z:n},da(n,e,t||[],i||null)}var oy=[.2,6.2,0,.2,-3.2,-10],Ld=[[-3.5,4.8,4,5.5,0,-11],[0,12,12,-1,-3.5,1]],sh=n=>n<-Tn/2?0:n>Tn/2?2:1;function Fd(n){let e=n&&n.doors.find(t=>t.right);return e&&(e.hint=1),e}function $n(){return y.walls.find(n=>!n.cleared&&n.z<g.z+1)}function zd(n){y.t+=n;let e=y.hooks;if(y.on&&!y.paused&&wd(n))Cn.left=Cn.right=Cn.jump=0;else if(y.on&&!y.paused){g.fall<=0&&g.lock<0&&(Cn.left&&g.lane>0&&(g.lane--,K.whoosh()),Cn.right&&g.lane<2&&(g.lane++,K.whoosh()),(Cn.left||Cn.right)&&(y.moved=!0)),(Cn.jump||y.waitKind==="first"&&y.moved)&&y.wait?(y.wait=!1,y.go=!0,e.go&&e.go()):Cn.jump&&!g.air&&g.fall<=0&&!y.ride&&!($n()&&$n().style==="ledges"&&g.z<$n().leap.edge+6)&&(g.vy=9.2,g.air=!0,g.takeoff=.1,K.jump(),rn(new L(g.x,.1,g.z),5,.6));let t=$n(),i=t?t.z+lt/2:-1e9,s=t?g.z-i:1e9,r=!y.focus&&!y.moved&&!y.passN&&t&&!t.style&&!t.magnet;(y.focus||r)&&t&&!t.cleared&&s<12&&s>4&&!y.go&&!t.goDone?y.wait||(y.wait=!0,y.waitKind=y.focus?"calm":"first",e.wait&&e.wait(y.waitKind)):y.wait&&(!t||s<=4)&&(y.wait=!1),t&&y.go&&s<=4&&(t.goDone=1,y.go=!1);let o=g.fall>0&&!g.fallKind||y.ended||y.wait?0:(y.focus?6.2:y.base+Math.min(3.5,y.streak*.45))*(y.ride?1.25:1)*(1+y.boost);g.speed=me(g.speed,o,1-Math.exp(-n*(g.speed<o?1.2:6))),g.knock>0&&(g.z+=g.knock*n,g.knock=Math.max(0,g.knock-n*14)),g.fallKind&&(g.speed=0),g.z-=g.speed*n,g.dist+=g.speed*n;let a=Ut[g.lane],l=a-g.x;g.x+=l*(1-Math.exp(-n*11)),g.lean=Ps(l/Tn,-1,1);let h=Xe(g.x,g.z,y.t);if(g.fallKind==="sand")g.z-=g.sv*n,g.sv=Math.max(0,g.sv-n*10),g.sink=Math.min(.6,(g.sink||0)+n*.9),g.y=h-g.sink,$()<n*25&&rn(new L(g.x,g.y+.3,g.z),2,.9);else if(g.fallKind==="splash"){let c=xd(g.z);if(g.z-=g.sv*n,g.sv=Math.max(0,g.sv-n*3),g.wet)g.y=c-.55+Math.sin(y.t*5)*.09,g.z+=n*.8;else if(g.vy-=18*n,g.y+=g.vy*n,g.y<=c){g.y=c,g.wet=!0,g.sv=0,K.splash();let f=new L(g.x,c+.2,g.z);rn(f,22,1.6,new ee(.85,.97,1.1)),li(X.ring,f,{add:1,life:.9,s0:.5,s1:5,color:new ee(.8,1,1.2)})}}else g.air?(g.y+=g.vy*n,g.vy-=(g.g||24)*n,g.y<=h&&(g.y=h,g.air=!1,g.g=0,g.land=.12,K.land(),rn(new L(g.x,g.y+.1,g.z),6,.7))):g.y=h;{let c=$n();if(c&&c.style==="ledges"&&!g.air&&g.fall<=0&&!g.fallKind&&g.z<c.leap.edge+.3&&g.z>c.leap.front)if(g.y<h+.5&&g.z<c.leap.edge-1)g.z=c.leap.edge+6,g.y=Xe(g.x,g.z,y.t),y.fade=1;else{let f=(g.z-(c.leap.front-2))/Math.max(8,g.speed);g.air=!0,g.g=14,g.vy=g.g*f/2,g.takeoff=.15,K.leap(),y.reduce||(y.slowT=.85,y.leapCam=1),rn(new L(g.x,g.y+.1,g.z),6,.8)}}if(g.land=Math.max(0,g.land-n),g.takeoff=Math.max(0,g.takeoff-n),g.stumble=Math.max(0,g.stumble-n),!g.air&&g.speed>2&&g.fall<=0&&!ga()){let c=Math.floor(g.dist/1.1);c!==g.step&&(g.step=c,y.ride?c%2&&K.hoof(c):xe.bridge?K.plank(c):K.footstep(c))}if(g.fall>0&&(g.fall-=n,g.fall<=0)){let c=g.fallWall;c&&c.tried&&(c.tried.target=0,c.tried.shut=!0,g.fallKind||K.slam()),g.fallKind&&c&&(g.z=g.fallKind==="splash"?c.leap.edge+7:c.z+lt/2+5,g.y=Xe(g.x,g.z,y.t),g.air=!1,g.vy=0,g.g=0,g.sink=0,g.wet=!1,g.sv=0,y.fade=1),g.fallKind=null,g.lock=-1,g.fallWall=null,e.up&&e.up(c)}if(t){if(!t.shown&&s<56&&(t.shown=!0,e.near&&e.near(t)),t.spec.shuffle&&!t.shuffled&&s<26&&s>10&&iy(t),t.magnet&&s<9&&g.fall<=0){let u=t.doors.find(p=>p.right);u&&g.lane!==u.lane&&(g.lane=u.lane,t.helped=!0)}let c=t.style==="ledges"?.7:Math.max(3.2,g.speed*.42),f=t.grp.position.y;if(g.lock<0&&s<c&&g.fall<=0){let u=sh(g.x),p=ny(t,u);g.lock=u,g.lane=u,y.passN=(y.passN||0)+1,p&&p.right?(p.target=1.75,t.cleared=!0,t.passX=t.style?null:Ut[u],K.creak(),K.sfx("sfx-whoosh-2",.7),Fi.position.set(Ut[u],f+2,t.z+lt/2+1.2),Fi.intensity=t.spec.night?40:14,zi(new L(Ut[u],f+(t.style==="ledges"?3.4:t.style==="flags"?3.2:1.6),t.z+lt/2+.3),t.spec.night?1.8:y.streak>=4?1.25:1),t.spec.night&&(p.blaze=1,K.blaze()),t.style==="flags"&&(p.wave=1,K.chime()),e.right&&e.right(t,p)):t.style==="ledges"?(g.fallKind="splash",g.fall=2.6,g.fallWall=t,g.sv=g.speed*.45,g.vy=Math.min(g.vy,1.5),g.wet=!1,K.creak(),p&&!p.shut?(t.tried=p,p.sink=1,e.wrong&&e.wrong(t,p)):e.bump&&e.bump(t,p)):!p||p.shut?(ly(t,p),e.bump&&e.bump(t,p)):t.style==="flags"?(g.fallKind="sand",g.fall=1.7,g.fallWall=t,t.tried=p,g.sv=g.speed*.8,g.sink=0,K.sand(),p.droop=1,e.wrong&&e.wrong(t,p)):(p.target=1.1,K.creak(),g.wrongPending={w:t,d:p},g.wrongT=.2,e.wrong&&e.wrong(t,p))}!t.cleared&&g.z<i+.55&&!g.fallKind&&(g.z=i+.55)}if(g.lock>=0){let c=y.walls.find(f=>Math.abs(f.z-g.z)<14);(!c||g.z<c.z-lt)&&(g.lock=-1)}if(g.wrongPending&&(g.wrongT-=n,g.wrongT<=0)){let{w:c,d:f}=g.wrongPending;g.wrongPending=null,c.tried=f,g.fall=1.5,g.fallWall=c,g.knock=12,g.speed=0,g.hitGround=!1,Yn(.6),K.thud(),K.sfx("sfx-thunk",.6),K.sand(),rn(new L(Ut[f.lane],.5,c.z+lt/2+.6),18,1.2);let u=new L(Ut[f.lane],c.grp.position.y+_n*.45,c.z+lt/2+.4);rn(u,y.reduce?10:30,1.7,new ee(1,.84,.6)),f.thud=.5}for(let c of y.orbs)c.got||(y.ride&&Math.abs(c.z-g.z)<14&&c.z<g.z&&(c.x+=(g.x-c.x)*Math.min(1,n*3),c.s.position.x=c.x),Math.abs(c.z-g.z)<.9&&Math.abs(c.x-g.x)<1&&Math.abs(c.y-(g.y+1.1))<(y.ride?2.2:1.1)&&(c.got=!0,c.s.visible=!1,y.orbRun=(y.orbRun||0)+1,K.orb(y.orbRun),li(X.glow,c.s.position,{add:1,life:.3,s0:.5,s1:1.5,color:new ee(1.1,.85,.5)}),e.orb&&e.orb()));for(let c of y.rocks)c.roll&&(c.x+=c.vx*n,Math.abs(c.x)>Tn*1.2&&(c.vx=-c.vx),c.grp.position.x=c.x,c.grp.children[0].rotation.z-=c.vx*n*1.4,c.lane=sh(c.x)),!c.hit&&Math.abs(c.z-g.z)<.6&&Math.abs(c.x-g.x)<1&&(c.hit=!0,y.ride?(c.grp.visible=!1,rn(new L(c.x,.5,c.z),14,1.2),K.thud(),e.rock&&e.rock("smash")):g.y-Xe(g.x,g.z,y.t)<.55?(g.stumble=.5,g.speed*=.45,Yn(.35),rn(new L(g.x,.3,g.z),10),K.thud(),e.rock&&e.rock("hit")):e.rock&&e.rock("jump"));for(let c of y.chests)c.done||Math.abs(c.z-g.z)<.7&&sh(g.x)===c.lane&&(y.chests.forEach(f=>{Math.abs(f.z-c.z)<1&&(f.done=!0)}),c.g.visible=!1,c.c.right?(zi(new L(c.g.position.x,1,c.z),1.3),K.chest()):(rn(new L(c.g.position.x,.5,c.z),10),K.sand()),e.chest&&e.chest(c.c));y.camp&&g.z<y.camp.z-6&&!y.ended&&e.camp&&e.camp()}else y.mode==="end"&&(y.endT+=n,g.speed=me(g.speed,0,1-Math.exp(-n*2.5)),g.z-=g.speed*n,g.x+=(0-g.x)*(1-Math.exp(-n*3)));Cn.left=Cn.right=Cn.jump=0,y.gold=Math.max(0,y.gold-n*1.2),y.shake=Math.max(0,y.shake-n),Fi.intensity*=Math.exp(-n*1.2),cy(n),$f(n),Sd(n);for(let t=y.walls.length-1;t>=0;t--)y.walls[t].z>g.z+30&&(lh(y.walls[t]),y.walls.splice(t,1));for(let t of[y.orbs,y.rocks,y.chests])for(let i=t.length-1;i>=0;i--){let s=t[i];if(s.z>g.z+12){let r=s.s||s.grp||s.g;Te.remove(r),s.lt&&s.lt.dispose(),t.splice(i,1)}}id(g.z,y.t)}function Yn(n){y.reduce||(y.shake=Math.max(y.shake,n))}function ly(n,e){g.fall=.7,g.fallWall=null,g.knock=8,Yn(.45),K.thud(),rn(new L(g.x,.4,n.z+lt/2+.6),12),e&&(e.thud=.4)}function cy(n){y.walls.forEach(e=>{e.doors.forEach(t=>{if(t.hint&&!e.cleared&&(t.hintT=(t.hintT||0)-n,t.hintT<=0&&(t.hintT=.8,li(X.ring,new L(Ut[t.lane],e.grp.position.y+_n*.55,e.z+lt/2+.4),{add:1,life:.8,s0:1.4,s1:5.5,color:new ee(1.7,1.35,.6)}))),t.hint&&t.faceMat&&!e.cleared){let s=.55+.45*Math.sin(y.t*6);t.faceMat.emissive.setRGB(.6*s,.42*s,.1*s),t.nglow&&!t.blaze&&(t.nglow.material.opacity=.6+.4*s)}if(e.style){let s=Ut[t.lane];t.slot.position.x=s,t.sink&&(t.slot.position.y=me(t.slot.position.y,-10.5,1-Math.exp(-n*2.2))),t.droop&&t.door&&(t.door.rotation.x=me(t.door.rotation.x,.9,n*4)),t.wave&&t.door&&(t.wave+=n,t.door.rotation.y=Math.sin(t.wave*9)*.35*Math.max(0,1.5-t.wave),t.faceMat.emissive.setRGB(.5*Math.max(0,1-t.wave),.35*Math.max(0,1-t.wave),.1*Math.max(0,1-t.wave))),t.shut&&!t.dim&&(t.dim=!0,t.faceMat.color.set(8021590));return}t.open+=(t.target-t.open)*(1-Math.exp(-n*(t.target<t.open?7:3.6))),t.hinge.rotation.y=t.open,t.nglow&&(t.blaze?(t.blaze+=n,t.faceMat.emissive.setRGB(1.4,1,.5),t.nglow.material.color.setRGB(3,2,.9),t.nglow.position.y=_n/2,t.nglow.scale.setScalar(4+Math.min(1,t.blaze*3)*5)):t.nglow.material.opacity=(t.shut?.3:1)*(.75+.1*Math.sin(y.t*3))*(.3+.7*(y.night||0)));let i=Ut[t.lane];if(t.slot.position.x+=(i-t.slot.position.x)*(1-Math.exp(-n*6)),t.thud>0&&(t.thud-=n,t.hinge.position.x=-Rn/2+Math.sin(y.t*70)*.05*t.thud),t.shut&&!t.dim&&(t.dim=!0,t.faceMat.color.set(8021590)),t.right&&g.z<e.z+lt/2+3&&e.cleared&&(t.inside.material.transparent=!0,t.inside.material.opacity=Math.max(0,t.inside.material.opacity-n*3)),t.right&&t.shaft){let s=Ps(t.open/1.6,0,1);t.shaft.material.opacity=s*.6,t.beam.material.opacity=Math.max(e.spec.glow&&!e.cleared?.3+.15*Math.sin(y.t*6):0,s*.55*(.85+.15*Math.sin(y.t*9)))}}),e.sunb&&(e.sunb.material.rotation+=n*.3)})}var vi=new L(1.6,2.6,6.5),hn=new L,xa=new L;function rh(n,e){n.t.offset.x=e/n.n}function Bd(n,e){let t=y.t,i=y.reduce;if(Ee.run){let d=Ee.run,m=0,M=Ee.runH,_=0,w=1,I=1,C=0;if(y.mode==="end"&&y.endT>.5&&Ee.moves)d=Ee.moves,M=Ee.movesH,m=5,w=1+Math.abs(Math.sin(y.endT*6))*.03;else if(y.finPose==="cheer"&&Ee.moves)d=Ee.moves,M=Ee.movesH,m=5,C=i?0:Math.abs(Math.sin(t*7))*.16;else if(g.fallKind==="sand"&&Ee.moves)d=Ee.moves,M=Ee.movesH,m=4,w=.92,_=.12*Math.sin(t*6);else if(g.fallKind==="splash"&&Ee.moves&&!g.wet)d=Ee.moves,M=Ee.movesH,m=3,_=.5;else if(g.fallKind==="splash")m=Math.floor(t*6)%10,_=.1*Math.sin(t*3);else if(g.fall>0&&g.fallWall&&Ee.moves){let b=1.5-g.fall;d=Ee.moves,M=Ee.movesH,m=b<.42?3:4,_=b<.42?Fe(0,.42,b)*1.3:b<1.05?1.3:1.3*(1-Fe(1.05,1.4,b)),C=b<.42?Math.sin(Math.PI*b/.42)*.75:0,b>=.42&&!g.hitGround&&(g.hitGround=!0,Yn(.35),rn(new L(g.x-.6,.15,g.z),14,1),K.thud())}else g.fall>0&&Ee.moves?(d=Ee.moves,M=Ee.movesH,m=4,_=.35*Math.sin(Math.PI*Ps(g.fall/.7,0,1)),w=.95):g.air&&Ee.moves?(d=Ee.moves,M=Ee.movesH,m=g.takeoff>0?2:3):ga()&&Ee.moves?(d=Ee.moves,M=Ee.movesH,m=Math.abs(g.lean)>.28?g.lean<0?0:1:4,w=.97,_=-g.lean*.15):g.land>0&&Ee.moves?(d=Ee.moves,M=Ee.movesH,m=4,w=.94,I=1.04):Math.abs(g.lean)>.28&&Ee.moves?(d=Ee.moves,M=Ee.movesH,m=g.lean<0?0:1,_=i?0:-g.lean*.14):y.mode==="title"&&Ee.moves?(d=Ee.moves,M=Ee.movesH,m=5,w=1+(y.reduce?0:Math.abs(Math.sin(t*3))*.02)):g.speed<.5?m=(y.fin,0):(m=Math.floor(g.dist/.55)%10,g.stumble>0&&(_=Math.sin(g.stumble*20)*.15));let P=0;if(Ee.run16&&Ee.turn&&Ee.act){let b=g.speed<.5?0:Math.floor(g.dist/.34)%16,T=Ee.act,H=1.5-g.fall;M=va,P=ah,d===Ee.run?(d=Ee.run16,m=g.fallKind==="splash"?Math.floor(t*10)%16:b):m===0||m===1?(d=Ee.turn,m=b%6+m*6,_*=.3):m===2||m===3&&g.air&&!(g.fall>0)?(d=Ee.run16,m=6):m===3?(d=T,m=1,_=0):m===4?(_=g.fallKind==="sand"?_*.3:0,w=1,I=1,g.fallKind==="sand"?(d=T,m=0):g.fall>0&&g.fallWall?(d=T,m=H>1.12?3:2):g.fall>0?(d=T,m=2):g.land>0?(d=T,m=15):(d=Ee.run16,m=b)):m===5&&(d=T,m=y.finPose==="cheer"?10:9)}Pn.material.map!==d.t&&(Pn.material.map=d.t,Pn.customDepthMaterial.map=d.t,Pn.material.needsUpdate=Pn.customDepthMaterial.needsUpdate=!0),rh(d,m);let F=ol*M[1]/M[2];Pn.scale.set(F*M[0]/M[1]*I,F*w,1),Pn.position.set(g.x,g.y-F*w*P+C+(y.on&&!g.air&&g.fall<=0&&!i?Math.abs(Math.sin(t*15))*.04:0),g.z),Pn.rotation.set(0,0,0),Pn.rotation.y=Math.atan2(ut.position.x-g.x,ut.position.z-g.z)*(y.finPose?1:.6),Pn.rotateZ(_),Pn.visible=!y.ride}let s=y.ride&&Ee.camel&&Ee.ride;if(Zn.visible=Mi.visible=!!s,s){let d=Ee.camelH,m=2.7,M=Math.floor(g.dist/.9)%6;rh(Ee.camel,M),Zn.scale.set(m*d[1]/d[2]*d[0]/d[1],m*d[1]/d[2],1),Zn.position.set(g.x,g.y+(i?0:Math.abs(Math.sin(t*9))*.06),g.z),Zn.rotation.set(0,Math.atan2(ut.position.x-g.x,ut.position.z-g.z)*.6,0);let _=Ee.rideH,w=1.55;rh(Ee.ride,y.streak%4===0&&y.rideCheer>0?1:0),Mi.scale.set(w*_[0]/_[2],w*_[1]/_[2],1),Mi.position.set(g.x,Zn.position.y+m*.6,g.z+.05),Mi.rotation.copy(Zn.rotation)}y.rideCheer>0&&(y.rideCheer-=n),ll.position.set(g.x,Xe(g.x,g.z,t)+.03,g.z);let r=Math.max(.3,1-(g.y-Xe(g.x,g.z,t))*.25)*(s?1.6:1);ll.scale.set(1.1*r,1,.6*r*(s?1.5:1)),y.friends.forEach(d=>{let m=g.z-2.2-d.row*2.4,M=d.side*(y.friendsClose?1.3+d.row*.4:4.5),_=d.n9?ol*va[1]/va[2]:ol*1.03,w=d.s.n,I=Math.floor(g.dist/(d.n9?.34:.55)+d.ph*w)%w;d.m.material.map.offset.x=(y.mode==="title"?0:I)/w,d.m.scale.set(_*d.s.fw/d.s.fh,_,1),d.m.position.set(M,Xe(M,m,t)-(d.n9?_*ah:0),m),ha(d.m,.6)}),y.orbs.forEach(d=>{d.got||(d.s.position.y=d.y+Xe(d.x,d.z,t)+Math.sin(t*3+d.ph)*.12)}),y.chests.forEach(d=>{d.g.glowS.material.opacity=.5+.3*Math.sin(t*5),d.g.position.y=Xe(d.g.position.x,d.z,t)}),y.rocks.forEach(d=>{d.grp.position.y=Xe(d.x,d.z,t)});let o=y.on&&y.streak>=3&&!i?1:0;y.swoop=me(y.swoop,o,1-Math.exp(-e*1.6));let a=ut.aspect<.9,l;if(y.mode==="end"){let d=Fe(0,3,y.endT);if(y.camp){let m=y.camp.z,M=g.y,_=y.endCam||Ld[a?1:0];l=xa.set(me(g.x,_[0],d),M+me(3.4,_[1],d),me(g.z+7.5,m+_[2],d)),hn.set(me(g.x,_[3],d),M+me(1.3,_[4],d),me(g.z-10,m+_[5],d))}else l=xa.set(g.x+me(0,2.2,d),me(3.4,1.9,d)+g.y,g.z+me(7.5,5.4,d)),hn.set(g.x-d*.4,me(1.3,1.6,d)+g.y,g.z-10)}else if(y.mode==="title"&&y.campv){let d=y.campv.z,m=y.campCam||(a?oy:Ld[0]),M=i?0:Math.sin(t*.18)*1.2,_=Xe(0,d,t);l=xa.set(m[0]+M,_+m[1],d+m[2]+Math.cos(t*.13)*(i?0:.6)),hn.set(m[3]+M*.4,_+m[4],d+m[5])}else if(y.mode==="title"){let d=i?.4:.4+Math.sin(t*.15)*.35;l=xa.set(g.x+Math.sin(d)*4.6,1.15+(a?.5:0),g.z+Math.cos(d)*4.6),hn.set(g.x-.3,a?-1.3:-.55,g.z-2)}else{let d=cn(g.z),m=Math.max(-6,g.y-d),M=ga()?1:0;if(y.leapCam=me(y.leapCam||0,g.air&&y.leapCam>.05&&!i?1:0,1-Math.exp(-e*(g.air?3:1.5))),l=xa.set(g.x*.82+g.lean*-.25+y.leapCam*4.2,me(3.5,1.85,y.swoop)+(s?1.3:0)+(g.y-Xe(g.x,g.z,t))*.25*(1-y.leapCam)+d+m*.6+(a?.9:0)+M*1.6+y.leapCam*.4,g.z+me(7.6,5.6,y.swoop)+(s?1.5:0)+(a?-2.1:0)+(xn.on?2.4:0)+M*1.4-y.leapCam*3.5),xn.on&&(l.y+=.8),hn.set(g.x*.9-y.leapCam*.6,me(1.25,1.55,y.swoop)+d+m*.8+(s?1:0)+(a?-.7:0)-M*2.2,g.z-(a?7:10)),y.look>0&&!i){let _=Fe(0,.5,y.look);l.set(me(l.x,g.x+3.4,_),me(l.y,d+7.5,_),me(l.z,g.z+33,_)),hn.set(me(hn.x,g.x,_),me(hn.y,d+1.2,_),me(hn.z,g.z-3,_))}{let _=a&&!i&&y.zoomOn!==!1&&!y.look?$n():null,w=0;if(_&&!_.cleared&&!_.style&&g.fall<=0){let I=g.z-(_.z+lt/2),C=Math.max(6,g.speed);w=Fe(C*4,C*3,I)*Fe(4,12,I),y.zWall=_}y.zoom=me(y.zoom||0,w,1-Math.exp(-e*8));{let I=$n(),C=I&&!I.cleared?g.z-(I.z+lt/2):1e9,P=C<Math.max(6,g.speed)*3&&C>-2,F=y.findEl||(y.findEl=document.getElementById("find"));F&&F.classList.contains("aside")!==P&&F.classList.toggle("aside",P)}if(y.zoom>.01&&y.zWall){let I=y.zWall.grp.position.y;hn.set(me(hn.x,0,y.zoom),me(hn.y,I+(y.zLookY!=null?y.zLookY:.5),y.zoom),me(hn.z,y.zWall.z,y.zoom))}}g.fallKind==="splash"&&(l.set(g.x*.6,d+5.2,g.z+7.5),hn.set(g.x,Math.max(g.y,d-9)+.8,g.z-3)),y.cut&&y.cut.k==="cave"&&(l.set(g.x+4.2,d+2.8,g.z+7),hn.set(g.x+2.5,d+1.6,g.z-6)),Rd(l,hn,d)&&i&&vi.copy(l)}let h=0,c=g.x;y.walls.forEach(d=>{if(d.passX!=null){let m=1-Fe(2.2,6,Math.abs(l.z-d.z));m>h&&(h=m,c=d.passX)}}),h>0&&(l.y=me(l.y,2.25+g.y,h),l.x=me(l.x,c,h)),vi.lerp(l,1-Math.exp(-e*(y.mode==="end"?2:y.mode==="title"?1.5:7))),h>.5&&(vi.x=me(vi.x,c,h),vi.y=Math.min(vi.y,me(3.4,2.5,h)+g.y)),y.dip=h,ut.position.copy(vi),y.shake>0&&!i&&ut.position.add(new L($()-.5,$()-.5,0).multiplyScalar(y.shake*.5)),ut.lookAt(hn),y.camRoll=me(y.camRoll,i?0:-g.lean*.06,1-Math.exp(-e*6)),ut.rotateZ(y.camRoll);let f=Math.max(52,2*Math.atan(.62/ut.aspect)*180/Math.PI),u=Math.min(100,f+y.swoop*8+(y.slowT>0?-6:0)+Math.min(5,(g.speed-13)*.6)),p=u;if(y.zoom>.01&&y.zWall&&y.mode==="run"){let d=Math.max(1,vi.z-y.zWall.z),m=2*Math.atan((y.fitW||4.15)/d/ut.aspect)*180/Math.PI;p=me(u,Ps(m,24,u),y.zoom)}if(ut.fov=me(ut.fov,p,1-Math.exp(-e*(y.zoom>.01?6:3))),ut.updateProjectionMatrix(),sd(t),Td(),nd(y.night||0,g.x,g.y,g.z),y.night>.001){let d=new L(g.x,g.y+1,g.z).project(ut);xi.uniforms.uLamp.value.set(d.x*.5+.5,d.y*.5+.5)}Xt.target.position.set(g.x,g.y,g.z-18),Xt.position.copy(Xt.target.position).addScaledVector(X.lightDir,80);let x=rd(),v=xi.uniforms;v.uSun.value.set(x.x*.5+.5,x.y*.5+.5,x.z<1?1-y.dip*.9:0),v.uTime.value=t,v.uStorm.value=y.mode==="run"?Fe(.1,.9,y.stormLook==null?y.storm:y.stormLook)*(a?.45:.75):0,v.uHaze.value=y.mode==="run"&&!y.reduce?Fe(.05,.95,y.stormLook==null?y.storm:y.stormLook):0,v.uGold.value=y.gold*.3,v.uDark.value=Math.max(y.dark,(y.fade||0)*.95),v.uFocus.value=a?.36:.4,na.strength=.55+y.gold*.8+(y.mode==="end"?.3:0)}function kd(){let n=$n();if(!n||!n.doors)return null;let e=innerWidth,t=n.grp.position.y+_n/2,i=n.z+lt/2,s=r=>(new L(r,t,i).project(ut).x+1)/2*e;return{dist:Math.round(g.z-i),sp:Math.round(g.speed),w:n.doors.map(r=>Math.round(Math.abs(s(Ut[r.lane]+Rn/2)-s(Ut[r.lane]-Rn/2))))}}var Le=window.MD_DATA,ct=window.MD_LEARN,be=window.TLK;CanvasRenderingContext2D.prototype.roundRect||(CanvasRenderingContext2D.prototype.roundRect=function(n,e,t,i,s){this.moveTo(n+s,e),this.arcTo(n+t,e,n+t,e+i,s),this.arcTo(n+t,e+i,n,e+i,s),this.arcTo(n,e+i,n,e,s),this.arcTo(n,e,n+t,e,s),this.closePath()});var j={title:"Run through the midbar. Read the sign. Pick the right door!",titleCalm:"Calm run is on. Press Play when you are ready.",place:"Let\u2019s find your starting spot! Run through the right doors.",placed:"Great! Here is where you start.",meet:"Meet a new sound before you run.",say:"Say it with me!",again:"Let\u2019s look again.",reteach:"Let\u2019s meet this one again, nice and calm.",hear:"Listen. Run through the door you hear.",hearW:"Read the sign. Run through the door that says it.",look:"Careful! Look-alikes. Find the one on the sign.",name:"Read the sign. Run to its name or sound.",build:"Build it piece by piece. One door at a time.",rule:"Read the sign. Run to the group it belongs in.",mean:"Read the sign. Run to what it means.",order:"Run through the pieces in siddur order.",blocked:"Bonk! Not this door.",pickOne:"Pick a door! Run left or right.",findRight:"Find the right door to get through!",findGlow:"Run to the glowing door: {d}",findGlow0:"Run to the glowing door!",gotThrough:"That\u2019s it! Now you know it.",storm1:"A sandstorm is behind you! Right doors push it back!",closing:"The storm is closing in! Run for the camp!",stormHit:"The storm caught you! Shake it off!",stormBlew:"The storm blew away {n} light!",escape:"The storm is surging! Read fast and RUN!",collapse:"The bridge is falling! Read fast and RUN!",saved:"You crossed! The bridge held!",escaped:"You outran the storm! +3 light",escapeTry:"Phew! Keep running!",chase:"A boulder! Read fast and reach the cave!",chaseDone:"Into the cave! The boulder crashed past!",slide:"Dune slide! Read the flag. Pick the right slope!",slideDone:"What a slide! You reached the bottom!",sandSlow:"Soft sand! Climb back up.",leap:"Waterfall leap! Land on the ledge that matches the sign!",leapDone:"You crossed the falls!",splash:"Splash! Swim out and climb back.",night:"Night falls! Read by your lantern light.",nightDone:"You made it through the dark!",gateOpen:"The Great Gate opens!",lanternGot:"You found Zeidy\u2019s lantern!",jarsFull:"The water jars are full!",allHome:"Everyone is home! Zeidy is so proud.",herd:"Look! Gazelles!",hawk:"Follow the hawk to the light!",ride:"Camel ride! Four right in a row!",rideMiss:"The camel stops to rest. Read on!",chestRead:"Grab the chest that says",chestRight:"The right chest! +5 light",chestWrong:"Empty! Look again next time.",quick:"Quick read! +1",gold:"Gold Rush!",boss:"The Great Gate!",warm:"Warm-up!",run:"Here we go!",missionNew:"Free {n} new sounds and reach the next camp!",missionGo:"Run to the next camp! Stay ahead of the storm!",missionBoss:"The Great Gate! Free {f}!",freedFriend:"You freed {f}! He joins your caravan.",foundThing:"You found {t}!",worldDone:"World complete! The Great Gate is open.",lantern:"Zeidy\u2019s lantern",water:"water for the camp",home:"everyone home",fix:"Fix-It Tent",fixGo:"The Fix-It Tent. We practice the tricky ones, nice and slow.",fixDone:"You fixed",fixMore:"Some still need practice. Come back soon!",fixAsk:"That was a hard one. The Fix-It Tent can help!",daily:"Daily Gate",dailyGo:"The Daily Gate! Every sound you know, mixed.",focusGo:"Pick a door, then press Go.",firstGo:"Pick a door! Press the arrow keys, or tap the door.",firstGoTouch:"Pick a door! Swipe, or tap the door.",end:"Great run! You reached the camp.",worlds:"Pick a world. Each one is a new place.",levels:"Pick a level. Stars show what you know.",soon:"Coming soon",campTitle:"My Camp",campCan:"You have enough light! Build the next piece.",campMore:"Read on! {n} more light builds the next piece.",campAll:"Your camp is complete! Your friends love it.",campBuilt:"Built! It will stand in your camp.",campEnd:"You can build",locked:"Opens at two stars",freedSound:"You freed",record:"New record!",notYet:"Meet them all to earn a level star."},wr=be.WORDS||{},Er=["yehuda","ari","mendel","tzvi"],fl={yehuda:"Yehuda",ari:"Ari",mendel:"Mendel",tzvi:"Tzvi"},yh=window.parent&&window.parent!==window;function jn(n){n.dash=1;try{yh?window.parent.postMessage(n,"*"):window.MD3_FAKE&&window.MD3_FAKE(n)}catch{}}var N={p:ct.fresh(),test:!0,sound:!0,reduce:!1,focus:!1,staffFocus:!1,mastered:[],grade:"",inited:!1,stand:!0,screen:"boot",rn:"ari",world:""};window.addEventListener("message",n=>{if(yh?n.source!==window.parent:n.source!==window)return;let e=n.data;if(!(!e||e.dash!==1))if(e.t==="init"&&!N.inited)N.inited=!0,N.stand=!1,N.p=ct.load(e.p),N.test=!!e.test,N.sound=e.sound!==!1,N.reduce=!!e.reduce,N.staffFocus=!!e.focus,N.focus=N.staffFocus||!!N.p.fm,N.mastered=Array.isArray(e.mastered)?e.mastered.filter(t=>/^LK\.KRI\./.test(t)):[],N.grade=e.grade,Kd();else if(e.t==="pic"&&typeof e.name=="string")zf(e.name,e.buf);else if(e.t==="clip"&&typeof e.name=="string")e.buf&&K.decode(e.name,e.buf);else if(e.t==="spoke"&&as.wait[e.id]){let t=as.wait[e.id];delete as.wait[e.id],t()}else e.t==="sound"&&(N.sound=!!e.on,K.mute(!N.sound),$d())});Ff(jn,Le);jn({t:"hello"});setTimeout(()=>{N.inited||(N.inited=!0,N.stand=!0,Kd())},yh||window.MD3_FAKE?2500:60);function Bi(){if(N.stand)return;let n=ct.pack(N.p);JSON.stringify(n).length>ct.MAX_SAVE&&(delete n.r,n.bs={},n.sw=""),jn({t:"save",p:n})}function Hd(n,e){let t=Le.items[e.id];jn({t:"ev",skill:"KRI.DASH."+n.world+"."+e.id,item:n.kind+":"+(t.he||t.name),ok:!!e.ok,first:!!e.first})}var as={q:[],busy:!1,wait:{},id:0,add(n){!N.sound||N.stand||(this.q.length>2&&this.q.shift(),this.q.push(n),this.go())},go(){if(this.busy)return;let n=this.q.shift();if(!n)return;this.busy=!0;let e=++this.id,t=!1,i=()=>{t||(t=!0,this.busy=!1,this.go())};this.wait[e]=i,setTimeout(i,Math.min(9e3,1800+n.length*80)),jn({t:"say",id:e,text:n})},clear(){this.q=[]}},wt=n=>as.add(n),hi=document.getElementById("ui"),Mh=document.getElementById("stage"),Ve=n=>String(n??"").replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),ml=(n,e)=>'<span class="he'+(e?" "+e:"")+'" dir="rtl">'+Ve(n)+"</span>";function Qn(n,e){N.screen=e,hi.innerHTML=n;let t=hi.querySelector(".tlk-main");if(t&&N.acted&&!N.touch)try{t.focus({preventScroll:!0})}catch{}}var bh=n=>n>=3?"3 stars":n===2?"2 stars":n===1?"1 star":"No stars yet",Ea=n=>{let e=Le.level(n);return e?e.world:"W1"},Sa=n=>Le.worlds.filter(e=>e.id===n)[0],bi=n=>N.test||!!Le.clipsReady[Ea(n)];function ui(n){return'<div id="tools">'+be.tool(N.sound?'<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 7.5h3l4-3.5v12l-4-3.5H3z" fill="currentColor"/><path d="M13 7a4 4 0 0 1 0 6M15.5 4.5a7.5 7.5 0 0 1 0 11" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>':'<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 7.5h3l4-3.5v12l-4-3.5H3z" fill="currentColor"/><path d="M13 7.5l5 5M18 7.5l-5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',N.sound?"Sound off":"Sound on",'data-m3="snd"')+"</div>"}function $d(){let n=document.getElementById("tools");n&&(n.outerHTML=ui())}function Eh(){let n=N.p.r0||N.rn||"ari";return Er.filter(e=>e!==n)}var Sh=n=>(N.p.wc||"").indexOf(n)>=0;function os(){return Eh().filter((n,e)=>Sh("W"+(e+1)))}function Ar(n){let e=+String(n).slice(1)-1,t=Eh();return e<3?{who:t[e],name:fl[t[e]]}:n==="W4"?{thing:j.lantern}:n==="W5"?{thing:j.water}:{thing:j.home}}var dh={};function wh(n){if(dh[n])return dh[n];let e=Pt("dash-act-"+n),t=e&&e.width/16,i=e&&Ts("dash-act-"+n,[9*t,0,t,e.height],0);if(!i)return"";try{return dh[n]=i.toDataURL("image/png")}catch{return""}}var Th=()=>Math.max(0,(N.p.lt||0)-(N.p.ls||0)),Sr=[{id:"a",name:"A cooking fire",cost:10,set:"camp",i:3,x:.4,dz:-9,h:.6},{id:"b",name:"Water jars",cost:20,set:"camp",i:0,x:-2.6,dz:-7,h:.9},{id:"c",name:"A basket of dates",cost:30,set:"camp",i:1,x:2.6,dz:-6.5,h:.45},{id:"d",name:"Rolled rugs",cost:45,set:"camp",i:2,x:-1.8,dz:-11.5,h:.55},{id:"e",name:"A crate of fruit",cost:60,set:"camp",i:4,x:2.2,dz:-11.5,h:.55},{id:"f",name:"Zeidy's stool",cost:80,set:"camp",i:5,x:3.4,dz:-8.6,h:.5},{id:"g",name:"A big tent",cost:110,set:"oasis",i:2,x:7.5,dz:-9,h:3.2,flip:1},{id:"h",name:"A date palm",cost:150,set:"oasis",i:0,x:-5.8,dz:-2,h:7.5},{id:"i",name:"Green bushes",cost:190,set:"oasis",i:5,x:-4.2,dz:-14,h:.6},{id:"j",name:"A second palm",cost:240,set:"oasis",i:0,x:6.2,dz:-4,h:7,flip:1},{id:"k",name:"A tent for your friends",cost:300,set:"oasis",i:2,x:-11,dz:-16,h:3.2,flip:1},{id:"l",name:"A little palm",cost:370,set:"oasis",i:1,x:-9,dz:-11,h:4.2}],Ah=n=>(N.p.cb||"").indexOf(n.id)>=0;function ba(){return Sr.filter(Ah)}function Ds(){return Sr.find(n=>!Ah(n))||null}function hy(n){let e=Le.props[n.set][n.i];return As(e.pic,e.box)}function xh(n){let e=Ds(),t=Th(),i=ba().length,s=()=>Od(Le,ba(),e,n?Sr.find(a=>a.id===n):null);N.world!=="W1"?Rh("W1").then(()=>{N.screen==="camp"&&s()}):s();let r=Sr.map(a=>{let l=Ah(a),h=e&&a.id===e.id,c=hy(a);return'<div class="tlk tlk-tile m3-campt'+(l?" m3-has":h?"":" m3-lost")+(n===a.id?" m3-new":"")+'">'+(c?'<img alt="" src="'+c+'">':"")+"<b>"+Ve(a.name)+"</b>"+(l?be.pill("now","Built"):be.pill(h?"rank":"lock",""+a.cost))+"</div>"}).join(""),o=e?t>=e.cost?j.campCan:j.campMore.replace("{n}",e.cost-t):j.campAll;Qn('<div class="m3-scr m3-top m3-campv">'+be.back('data-m3="back"',"tl",be.young(N.grade))+'<div class="m3-card m3-wide"><h2 class="m3-h">'+Ve(j.campTitle)+'</h2><p class="m3-line">'+Ve(o)+'</p><div class="m3-row">'+be.pill("rank",""+t+" light to spend")+be.pill("prog",i+" of "+Sr.length+" built")+'</div><div class="m3-camp">'+r+'</div><div class="m3-row">'+(e&&t>=e.cost?be.main("Build: "+e.name,'data-m3="build"'):be.main("Play",'data-m3="play"'))+"</div></div>"+ui()+"</div>","camp"),wt(n?j.campBuilt:o)}function uy(){let n=Ds();if(!n||Th()<n.cost)return xh();N.p.ls=(N.p.ls||0)+n.cost,N.p.cb=(N.p.cb||"")+n.id,Bi(),K.fanfare(),Bn.push({k:"build",id:n.id}),xh(n.id)}var fy=["game-tex-sandstone","game-tex-planks","game-tex-water","game-tex-canyon","game-tex-sand","game-tex-rope"];function dy(n){return fy.concat(["dash-treasure","dash-props-camp","dash-props-oasis","dash-gazelle-run","dash-hawk-fly","dash-plaques","dash-door-rooms","dash-camel-run","dash-ride-"+n,"dash-zeidy","dash-stars"].concat(Er.map(e=>"dash-run-"+e),Er.map(e=>"dash-moves-"+e),Er.map(e=>"dash-run16-"+e),Er.map(e=>"dash-act-"+e),["dash-turn-"+n]))}function Jd(n){let e=ta[n],t={dunes:["oasis"],springs:["bridge","oasis"],camp:["camp","oasis"]}[e.props]||[e.props],i=[e.sky,e.far,e.mid,e.dunes,e.path,"dash-open-"+n.toLowerCase()];return t.forEach(s=>(Le.props[s]||[]).forEach(r=>i.push(r.pic))),e.lanterns&&i.push("dash-props-bridge"),Le.props.oasis.slice(0,3).forEach(s=>i.push(s.pic)),Le.props.camp.slice(0,2).forEach(s=>i.push(s.pic)),+n.slice(1)<=3&&i.push("dash-great-gate-"+n.slice(1)),i.filter((s,r,o)=>s&&o.indexOf(s)===r&&Le.art[s])}async function Kd(){N.reduce&&document.body.classList.add("m3-calm");try{Yf(Mh)}catch{hi.innerHTML='<div class="m3-scr"><div class="m3-card"><p class="m3-line">This computer cannot show the 3D game.</p>'+be.main(wr.close||"Close",'data-m3="close"')+"</div></div>",jn({t:"fail",why:"webgl"});return}K.mute(!N.sound),N.rn=N.p.rn||"ari",y.reduce=N.reduce,jn({t:"clips",names:K.want()});let n=ct.current(N.p),e=Ea(n),t=document.fonts&&document.fonts.load?Promise.all([document.fonts.load("700 64px MD3Heb","\u05D1\u05B8\u05BC"),document.fonts.load("700 64px Andika","ag"),document.fonts.load("400 20px Andika","ag"),document.fonts.ready]).catch(()=>{}):Promise.resolve();await Promise.all([t,N.stand?null:ws(dy(N.rn).concat(Jd(e)),6e3)]),Zf(),await Rh(e),rs(N.rn,Le),Ma(os()),la(),document.body.classList.add("ready"),requestAnimationFrame(ul),ki(),jn({t:"ready",w:e,lv:n,stars:ct.stars(N.p,n),soon:!bi(n)})}async function Rh(n){N.world!==n&&(N.stand||await ws(Jd(n),6e3),ed(n,Le),N.world=n)}function ki(){ap(),uh();let n=ct.current(N.p),e=bi(n),t=Le.level(n),i=Sa(t.world),s=N.p.r0?Eh().filter(l=>os().indexOf(l)<0):[],r=Er.map(l=>{let h=l===N.rn,c=s.indexOf(l)>=0,f=wh(l);return c?'<button type="button" class="tlk tlk-tile m3-lost" disabled aria-disabled="true">'+(f?'<img alt="" src="'+f+'">':"")+"<b>"+fl[l]+"</b>"+be.pill("lock","Lost")+"</button>":'<button type="button" class="tlk tlk-tile'+(h?" m3-pick":"")+'" data-m3="rn" data-id="'+l+'" aria-pressed="'+h+'">'+(f?'<img alt="" src="'+f+'">':"")+"<b>"+fl[l]+"</b>"+(h?be.pill("now","Picked"):"")+"</button>"}).join(""),o=ct.fixInfo(N.p),a=ct.dayInfo(N.p,Date.now());Qn('<div class="m3-scr m3-title"><h1 class="m3-logo" data-t="Midbar Dash">Midbar Dash</h1><div class="m3-card"><p class="m3-line">'+Ve(N.focus?j.titleCalm:j.title)+'</p><div class="m3-runners">'+r+'</div><div class="m3-row">'+be.pill("subj",i.name+" \xB7 "+t.title)+be.pill("rank",bh(ct.stars(N.p,n)))+be.pill("rank",""+(N.p.lt||0)+" light")+(N.focus?be.pill("now","Calm run is on"):"")+(e?"":be.pill("lock",j.soon))+'</div><div class="m3-row">'+(e?be.main("Play",'data-m3="play"'):"")+be.quiet("Worlds",'data-m3="worlds"')+be.quiet("My Camp \xB7 "+ba().length+"/"+Sr.length,'data-m3="camp"')+(o.n&&e?be.quiet(j.fix+" \xB7 "+o.n,'data-m3="fix"'):"")+(a.ready&&e?be.quiet((a.done,""+j.daily+(a.streak?" \xB7 "+a.streak+(a.streak===1?" day":" days"):"")),'data-m3="daily"'):"")+(N.staffFocus?"":be.quiet(N.focus?"Regular run":"Calm run",'data-m3="calm"'))+"</div></div>"+ui()+"</div>","title"),wt(N.focus?j.titleCalm:j.title)}var py={};function dl(n){let e=Ar(n),t=Sh(n);return e.who?{text:t?e.name+" is free!":"Free "+e.name+"!",pic:wh(e.who),done:t}:{text:({W4:["Find Zeidy\u2019s lantern!","You found the lantern!"],W5:["Bring water to the camp!","The camp has water!"],W6:["Bring everyone home!","Everyone is home!"]}[n]||["",""])[t?1:0],icon:py[n]||"",done:t}}var _h=n=>String(n.goal||"").split(new RegExp("(?<=[.!?])\\s"))[0];function Ch(n){if(!n&&!N.stand){let i=Le.worlds.map(s=>"dash-open-"+s.id.toLowerCase()).filter(s=>Le.art[s]);i.every(s=>Kc(s))||ws(i,8e3).then(()=>{N.screen==="worlds"&&Ch(!0)})}let e=Le.worlds.find(i=>ct.open(N.p,i.levels[0].id)&&bi(i.levels[0].id)&&!Sh(i.id)),t=Le.worlds.map(i=>{let s=i.levels,r=s.filter(u=>ct.done(N.p,u.id)).length,o=ct.open(N.p,s[0].id),a=bi(s[0].id),l=As("dash-open-"+i.id.toLowerCase(),[0,0,1920,1080]),h=dl(i.id),c=e&&e.id===i.id,f=h.pic?'<img class="m3-wbadge" src="'+h.pic+'" alt="">':h.icon?'<span class="m3-wbadge m3-wicon" aria-hidden="true">'+h.icon+"</span>":"";return'<button type="button" class="tlk tlk-tile m3-wt'+(c?" m3-now":"")+(h.done?" m3-wdone":"")+'"'+(o&&a?' data-m3="world" data-id="'+i.id+'"':' disabled aria-disabled="true"')+'><i class="m3-wpic"'+(l?' style="background-image:url('+l+')"':"")+">"+f+"</i><b>"+Ve(i.name)+'</b><span class="m3-mis">'+(h.done,"")+Ve(h.text)+'</span><span class="m3-goal">'+Ve(_h(i))+'</span><span class="m3-row">'+(a?o?h.done?be.pill("rank","Complete"):be.pill(c?"now":"prog",(c?"\u25B6 ":"")+r+" of "+s.length+" done"):be.pill("lock","Locked"):be.pill("lock",j.soon))+"</span></button>"}).join("");!n&&e&&wt("Your mission: "+dl(e.id).text.replace("!","")+". "+_h(e)),Qn('<div class="m3-scr m3-top">'+be.back('data-m3="back"',"tl",be.young(N.grade))+'<div class="m3-card m3-wide"><p class="m3-line">'+Ve(j.worlds)+'</p><div class="m3-row">'+be.pill("rank",""+(N.p.lt||0)+" light")+'</div><div class="m3-grid">'+t+"</div></div>"+ui()+"</div>","worlds")}function jd(n){let e=Sa(n),t=e.levels.map(i=>{let s=ct.open(N.p,i.id)&&bi(i.id),r=ct.stars(N.p,i.id);return'<button type="button" class="tlk tlk-tile"'+(s?' data-m3="lv" data-id="'+i.id+'"':' disabled aria-disabled="true"')+"><b>"+Ve(i.title)+'</b><span class="m3-row">'+(s?be.pill("rank",bh(r)):be.pill("lock",j.locked))+(i.boss?be.pill("now","Great Gate"):"")+"</span></button>"}).join("");Qn('<div class="m3-scr m3-top">'+be.back('data-m3="worlds"',"tl",be.young(N.grade))+'<div class="m3-card m3-wide"><p class="m3-line"><b>'+Ve(e.name)+'</b></p><p class="m3-mis m3-line">'+(dl(n).done,"")+Ve(dl(n).text)+' <span class="m3-goal">'+Ve(_h(e))+'</span></p><p class="m3-line">'+Ve(j.levels)+'</p><div class="m3-grid">'+t+"</div></div>"+ui()+"</div>","levels")}function my(n,e){let t=As("dash-zeidy",[512,0,512,512]),i=Ar(n.id),s=n.story.map(o=>String(o).replace("{f}",i.name||"")),r=As("dash-open-"+n.id.toLowerCase(),[0,0,1920,1080]);Qn('<div class="m3-scr m3-veil"'+(r?' style="background-image:linear-gradient(rgba(40,16,0,.15),rgba(40,16,0,.45)),url('+r+')"':"")+'><div class="m3-card">'+(t?'<img class="m3-zeidy" src="'+t+'" alt="Zeidy Shlomo waves">':"")+be.pill("subj",n.name)+s.map(o=>'<p class="m3-line">'+Ve(o)+"</p>").join("")+'<div class="m3-row">'+be.main("Let\u2019s go!",'data-m3="story"')+"</div></div>"+ui()+"</div>","story"),N.storyGo=e,s.forEach(wt)}function Qd(n,e,t){if(!n.length)return e();let i=0,s=0;y.paused=!0;let r=()=>{let o=Le.items[n[i]],a=o.kind==="syl"||o.kind==="word"?o.sound:o.kind==="rule"?"\u201C"+o.name+"\u201D":o.name,l=o.kind==="nek"&&o.vclip||o.clip,h=o.kind==="order"?'<ol class="m3-order he" dir="rtl">'+o.tiles.map(c=>"<li>"+Ve(c)+"</li>").join("")+"</ol>":'<p class="m3-big he'+(o.he.length>8?" m3-long":"")+'" dir="rtl">'+Ve(o.he)+"</p>";Qn('<div class="m3-scr m3-veil"><div class="m3-card m3-tablet">'+be.pill("now",t||(n.length>1?"New "+(i+1)+" of "+n.length:"New"))+h+'<p class="m3-name">'+Ve(a)+"</p>"+(s===0?'<p class="m3-line">'+Ve(o.hook)+"</p>":'<p class="m3-say">'+Ve(j.say)+'</p><p class="m3-line">'+Ve(o.hook)+"</p>")+'<div class="m3-steps"><span class="on"></span><span class="'+(s?"on":"")+'"></span></div><div class="m3-row">'+(l&&K.BUF[l]?be.tool("\u25B6","Hear it",'data-m3="hearit" data-clip="'+l+'"'):"")+be.main(wr.next||"Next",'data-m3="next"')+"</div></div>"+ui()+"</div>","meet"),s===0&&i===0&&!t&&wt(j.meet),s===1&&wt(j.say),l&&K.clip(l)};N.meetNext=()=>{if(s++,s>1&&(ct.meet(N.p,n[i],Date.now()),Bi(),s=0,i++,i>=n.length))return N.meetNext=null,y.paused=!1,e();r()},r()}var A=null;function ep(n){let e=n.prompt&&n.prompt.clip;return e&&K.BUF[e]&&!K.muted?"":n.prompt&&n.prompt.text||""}function vh(n){let e=n.prompt||{};return e.he?{he:e.he}:e.always?{text:e.text}:{text:ep(n)||"Listen!"}}async function pl(n){if(!bi(n))return ki();ap();let e=Sa(Ea(n));if(e&&e.story&&(N.p.sw||"").indexOf(e.id)<0)return my(e,()=>{N.p.sw=(N.p.sw||"")+e.id,Bi(),pl(n)});N.p.cur=n,N.p.r0||(N.p.r0=N.rn||"ari");let t=new ct.Run(N.p,n,Date.now(),{focus:N.focus});await gl({run:t,lid:n})}async function tp(){let n=ct.current(N.p);if(!bi(n))return ki();wt(j.fixGo);let e=new ct.Run(N.p,n,Date.now(),{focus:N.focus,fix:!0});if(!e.plan.queue.length)return ki();await gl({run:e,lid:n,fix:!0})}async function np(){let n=ct.current(N.p);if(!bi(n))return ki();wt(j.dailyGo);let e=new ct.Run(N.p,n,Date.now(),{focus:N.focus,daily:!0});await gl({run:e,lid:n,daily:!0})}async function ip(){let n=new ct.Place(N.p,N.mastered,{});await gl({place:n,lid:"W1.1"})}async function gl(n){let e=n.lid,t=Ea(e),i=Le.level(e);Qn('<div class="m3-scr"><div class="m3-card"><p class="m3-line">Getting the path ready\u2026</p></div></div>',"loading");let s=n.place?[]:os();N.stand||await ws(["dash-ride-"+N.rn,"dash-run16-"+N.rn,"dash-turn-"+N.rn,"dash-act-"+N.rn].concat(s.map(l=>"dash-run16-"+l),s.map(l=>"dash-act-"+l)),4e3),await Rh(t),rs(N.rn,Le),Ma(s);let r=N.focus&&!n.place,o=!r&&!n.place&&!n.fix;A={o:n,src:n.place||n.run,lid:e,wid:t,n:0,total:n.run?n.run.plan.queue.length:14,pts:0,combo:0,best:0,phase:"",learned:[],missed:[],seals:0,okN:0,esc:null,escDone:!1,chestDue:!1,ended:!1,place:!!n.place,fix:!!n.fix,daily:!!n.daily,focus:r,stormOn:o,boss:!!(i&&i.boss),seenKind:{},cur:null,lastLane:-1,quick:0},Nd({focus:r,reduce:N.reduce,hooks:Sy,base:n.fix?9:13.5}),y.paused=!0,y.storm=o?.12:0,A.passed=!!(e&&ct.done(N.p,e)),y.stormLook=y.storm,K.play(t,r),K.gold=!1,K.sfx("game-jingle-start",.5);let a=()=>{y.paused=!1,Qn(hp(),"run"),fn();let l=My();l&&(wa(l),wt(l)),Tr(52)};A.met=n.run&&!n.fix?n.run.plan.meet.slice():[],A.wrongAll=[],n.run&&n.run.plan.meet.length?Qd(n.run.plan.meet,a):a()}var gy={W1:"storm",W2:"chase",W3:"collapse",W4:"slide",W5:"leap",W6:"night"},xy={chase:4},Gd={slide:"flags",leap:"ledges"},sp={leap:46,slide:40},rp={storm:["","escape","escaped"],collapse:["","collapse","saved"],chase:["","chase","chaseDone"],slide:["","slide","slideDone"],leap:["","leap","leapDone"],night:["","night","nightDone"]};function _y(){if(un.moment)return un.moment;let n=Sa(A.wid),e=n?n.levels.findIndex(i=>i.id===A.lid):0,t=gy[A.wid]||"storm";return t==="collapse"&&!xe.bridge||t!=="storm"&&e%3===2?"storm":t}function vy(n){let e=_y(),t=rp[e];return A.esc={kind:e,done:0,ok:0,need:xy[e]||3,br:e==="collapse"},A.pend=n,Bn.push({k:"moment",kind:e,ev:"start"}),(e==="storm"||e==="collapse"||e==="chase")&&(y.boost=.22,Yn(.4),K.rumble()),e==="collapse"?(xn.on=!0,xn.z=g.z+6):e==="storm"?y.storm=Math.max(y.storm,.62):e==="chase"?ld():e==="slide"?ud():e==="night"?_d():e==="leap"&&(y.boost=0),wa(j[t[1]],1),wt(j[t[1]]),fn(),Tr(e==="leap"?52:60)}function yy(n){let e=rp[n.kind],t=n.ok>=n.need-1,i=()=>{Bn.push({k:"moment",kind:n.kind,ev:"end",ok:n.ok}),A&&(t?(A.pts+=3,fn(),wa(j[e[2]],1),K.fanfare()):an(j.escapeTry))};y.boost=0,xn.on=!1,n.kind==="storm"&&t&&(y.storm=.05),n.kind==="slide"&&fd(),n.kind==="night"&&vd(),n.kind==="chase"?hd(i):i()}function My(){let n=A.o;if(n.place||n.daily||n.fix)return"";let e=Le.level(A.lid),t=Ar(A.wid),i=n.run?n.run.plan.meet.length:0;return e&&e.boss&&!A.focus?t.who?j.missionBoss.replace("{f}",t.name):"The Great Gate! Find "+t.thing+"!":i?j.missionNew.replace("{n}",i).replace("sounds",e&&e.world==="W1"?i===1?"letter":"letters":i===1?"sound":"sounds"):j.missionGo}function ap(){A&&(A.ended=!0),A=null,K.stop(),K.windOff(),K.loopsOff(),y.on=!1,St.q=[],Ph()}function Tr(n){if(!A||A.ended)return;let e=A.pend||A.src.next(Date.now());if(A.pend=null,!e)return lp();if(e.reteach)return y.paused=!0,wt(j.reteach),Qd([e.reteach],()=>{Qn(hp(),"run"),fn(),y.paused=!1,Tr(40)},"Again");let t=e.gate,i=t.phase==="warm"?j.warm:t.phase==="gold"?j.gold:t.phase==="boss"?j.boss:t.phase==="daily"?j.daily:t.phase==="fix"?j.fix:A.place?"":"Run";if(i!==A.phase&&(A.phase=i,fn(),K.boss(i===j.boss),i===j.gold||i===j.boss)){let p=Ar(A.wid);return wa(i===j.boss?p.who?"Free "+p.name+"!":j.boss:i,1),K.goldRush(),K.gold=!0,y.gold=.6,A.pend=e,Tr(70)}if(!A.escDone&&!A.esc&&(A.stormOn&&i==="Run"&&A.total>=8&&A.n>=Math.floor(A.total*.45)&&!A.daily||un.moment&&A.n>=1&&!A.place))return vy(e);A.n===1&&A.stormOn&&!N.p.st1&&(N.p.st1=1,Kn(j.storm1),wt(j.storm1)),A.cur=t;let s=t.parts||[{choices:t.choices}],r=g.z-(n||(A.esc?sp[A.esc.kind]||34:62)),o=t.phase==="gold"||t.phase==="boss",a=t.phase==="boss",l=a&&+A.wid.slice(1)<=3?+A.wid.slice(1):0,h=!A.esc&&!A.place&&!A.focus&&!A.fix&&!t.glow&&t.step>=3&&!t.parts&&t.choices.length===3&&$()<.4;t.walls=s.map((p,x)=>{let v=Dd({z:r-x*(A.esc&&A.esc.kind==="leap"?34:26),choices:p.choices.map(d=>({id:d.id,he:d.he,label:d.label,icon:t.kind==="rule"&&Ey[d.label]||"",right:d.right})),prompt:p.prompt||(x===0?vh(t):{text:"Piece "+(x+1)}),glow:t.glow,gold:o,boss:a,great:x===0&&!(A.esc&&Gd[A.esc.kind])?l:0,shuffle:h,style:A.esc?Gd[A.esc.kind]:void 0,night:!!(A.esc&&A.esc.kind==="night")});return v.G=t,v.part=x,v.magnet=!!t.magnet,v}),t.parts&&t.walls.forEach((p,x)=>{x&&!s[x].prompt&&(p.spec.prompt=vh(t))}),!A.focus&&!A.fix&&!A.place&&A.n>=1&&g.lane===A.lastLane&&r+24<g.z-8&&cl(r+24,g.lane),A.lastLane=g.lane,t.built="";let c=Le.items[t.item]&&Le.items[t.item].kind==="order"?"order":t.kind,f=!A.seenKind[c];A.seenKind[c]=1;let u=(c==="hear"||c==="look")&&ep(t)?j.hearW:j[c];Kn(u),(f||A.focus)&&wt(u),t.prompt&&t.prompt.clip&&K.clip(t.prompt.clip),fn()}var Bn=[],by=["Left","Middle","Right"],Ey={};function Vd(n){wt("Which group? "+n.doors.slice().sort((e,t)=>e.lane-t.lane).map(e=>by[e.lane]+" door: "+e.c.label+".").join(" "))}var Sy={near(n){n.part===0&&Xd(n.G),n.part===0&&n.G.kind==="rule"&&Vd(n)},wait(n){let e=document.createElement("div");e.id="go",e.innerHTML=be.main("Go",'data-m3="go"'),document.getElementById("go")||hi.appendChild(e);let t=n==="first"?N.touch?j.firstGoTouch:j.firstGo:j.focusGo;Kn(t),n==="first"&&wt(t)},go(){let n=document.getElementById("go");n&&n.remove()},right(n,e){let t=n.G;if(A){if(t.built=(t.built||"")+(t.parts?(t.built&&Le.items[t.item].kind==="order"?" ":"")+String(e.c.he||"").replace("\u25CC",""):""),t.parts&&t.kind!=="rule"&&Ly(t.built),t.parts&&n.part<t.walls.length-1){if(K.chime(),t.kind==="rule"){let i=t.walls[n.part+1];Xd({kind:"rule",prompt:i.spec.prompt}),Vd(i)}return}if(t.answered){Bn.push({k:"through",item:t.item}),K.chime(),an(j.gotThrough),A.lastMiss=!0,Kn(""),xl(),op(!0,!0);return}Wd(t,!0,n.helped,e.c.id,n)}},wrong(n,e){let t=n.G;if(!A)return;A.combo=0,y.ride&&(y.ride=!1,an(j.rideMiss)),A.stormOn&&(y.storm=Math.min(.97,y.storm+.3)),t.answered?(an(j.blocked),A.stormOn&&(y.storm=Math.min(.97,y.storm+.08))):Wd(t,!1,!1,e.c.id,n),n.style==="ledges"?an(j.splash):n.style==="flags"&&an(j.sandSlow);let i=Fd(n),s=i&&i.c&&i.c.label||"";Kn(s?j.findGlow.replace("{d}",s):j.findGlow0),fn()},bump(n,e){if(n.style==="ledges"){an(j.splash);return}e?an(j.blocked):(Kn(j.pickOne),an(j.pickOne),wt(j.pickOne))},up(n){n&&n.tried&&Bn.push({k:"shut",item:n.G&&n.G.item,shut:!!n.tried.shut,cleared:n.cleared})},orb(){A&&(A.pts++,fn())},rock(n){A&&(n==="jump"||n==="smash"?(A.pts+=n==="smash"?1:2,fn()):A.stormOn&&(y.storm=Math.min(.97,y.storm+.1)))},chest(n){A&&(n.right?(A.pts+=5,an(j.chestRight)):an(j.chestWrong),Kn(""),fn())},camp(){A&&!A.ended&&y.camp&&!y.ended&&(y.ended=!0,cp())}};function Wd(n,e,t,i,s){n.answered=!0,Bn.push({k:"answer",item:n.item,ok:e,helped:!!t,n:A.n});let r=A.src.answer(n,e,Date.now(),!!t&&!A.place,i);if(r&&r.ev&&!A.place?Hd(n,r.ev):A.place&&!t&&Hd(n,{id:n.item,ok:e,first:e}),A.n++,e&&A.okN++,n.phase==="boss"&&e&&A.seals++,e){A.combo++,A.best=Math.max(A.best,A.combo),y.streak=A.combo,A.pts+=1+(y.ride?1:0),K.hit(A.combo),y.gold=Math.max(y.gold,.12),A.stormOn&&(y.storm=Math.max(0,y.storm-.24-Math.min(.1,A.combo*.01))),s&&s.quick&&!t&&!A.place&&(A.pts++,an(j.quick));let o=Le.items[n.item];!A.place&&o.kind!=="order"&&Py(o.he),o.clip&&n.kind!=="hear"&&K.clip(o.clip),!A.place&&n.isNew&&Ry(j.freedSound,o.kind==="order"?"":o.he),!A.place&&!t&&(n.isNew||A.met.indexOf(n.item)>=0)&&A.wrongAll.indexOf(n.item)<0&&A.learned.indexOf(n.item)<0&&A.learned.push(n.item),!y.ride&&!A.focus&&!A.fix&&!A.place&&A.combo>=4&&A.combo%4===0&&(y.ride=!0,y.rideCheer=1.2,an(j.ride),K.fanfare(),A.stormOn&&(y.storm=Math.max(0,y.storm-.2))),!A.focus&&!A.fix&&!A.place&&A.combo>=3&&!A.esc&&$()<.35&&(A.chestDue=!0),Cy(A.combo)}else{y.streak=0,A.combo=0,A.wrongAll.indexOf(n.item)<0&&A.wrongAll.push(n.item);let o=A.learned.indexOf(n.item);o>=0&&A.learned.splice(o,1),A.missed.indexOf(n.item)<0&&A.missed.length<4&&A.missed.push(n.item),r&&r.card&&!A.place&&setTimeout(()=>{A&&!A.ended&&Iy(r.card,n,(n.choices||[]).find(a=>a.id===i))},750)}Bi(),fn(),e&&(Kn(""),xl(),op(e,!1))}function op(n,e){if(Dh(),!A)return;let t=A.esc?sp[A.esc.kind]||34:62;if(A.esc&&!e?(A.esc.done++,n&&A.esc.ok++):A.esc&&e&&A.esc.done++,A.esc&&A.esc.kind==="chase"&&cd(!0),A.esc&&A.esc.done>=A.esc.need){let s=A.esc;A.esc=null,A.escDone=!0,yy(s),t=s.kind==="chase"?84:70}A.chestDue&&!A.esc?(A.chestDue=!1,wy(g.z-30)&&(t=82)):!A.focus&&!A.place&&!A.esc&&!(A.n===1&&!A.herd&&!A.fix&&!A.daily)&&$()<.7&&Ud(g.z-16);let i=!A.focus&&!A.place&&!A.fix&&!A.esc&&!A.daily;if(i&&A.n===1&&!A.herd&&(A.herd=Md()))setTimeout(()=>{A&&!A.ended&&(an(j.herd),wt(j.herd))},2300),Bn.push({k:"herd"});else if(i&&A.n===2&&!A.hawk){let s=(g.lane+1+Math.floor($()*2))%3;if(A.hawk=bd(s)){setTimeout(()=>{A&&!A.ended&&an(j.hawk)},1100),wt(j.hawk),Bn.push({k:"hawk",lane:s}),fn(),Tr(t+18);return}}!A.focus&&!A.place&&!A.fix&&!A.esc&&!N.reduce&&$()<.55&&t<80&&cl(g.z-36,Math.floor($()*3)),fn(),Tr(t)}function wy(n){let e=Le.level(A.lid),t=(e?e.items:[]).concat(Le.order).filter((o,a,l)=>l.indexOf(o)===a&&ct.met(N.p,o)&&ct.reachable(A.lid,o)&&["letter","syl","word"].indexOf(Le.items[o].kind)>=0);if(!t.length)return!1;let i=t[Math.floor($()*Math.min(t.length,12))],s=ct.gate(N.p,A.lid,i,3,{kind:"hear"});if(!s.choices||s.choices.length<3||!ct.fair(s))return!1;hh(n,ct.shuffle(s.choices,Math.random).map(o=>({he:Le.items[o.id].he,right:!!o.right})));let r=s.prompt&&s.prompt.text||Le.items[i].name;return Kn(j.chestRead+" "+r+"!"),s.prompt&&s.prompt.clip&&K.clip(s.prompt.clip),!0}function Ty(){if(y.ride){y.ride=!1,y.storm=.35,an("The camel outran the storm!"),fn();return}let n=Math.min(A.pts,5);A.pts-=n,y.storm=.3,A.combo=0,y.streak=0,g.stumble=1.1,g.speed*=.3,Yn(.4),K.rumble(),K.whoosh(),an(n?j.stormBlew.replace("{n}",n):j.stormHit),fn()}var Ay={W1:"gate",W2:"gate",W3:"gate",W4:"lantern",W5:"water",W6:"camp"};function lp(){if(!A||A.arriving)return;A.arriving=!0,xl(),Kn("");let n=Le.level(A.lid),e=n&&n.boss&&!A.focus&&A.seals>=1,t=(e||un.finale)&&!A.place&&!A.fix&&!A.daily?Ay[A.wid]:"";if(!t)return fh(g.z-46,Le,ba(),Ds());un.finale=!1,y.walls.forEach(r=>{r.cleared||(r.cleared=!0,r.grp.visible=!1)});let i=Ar(A.wid),s=A;Bn.push({k:"finale",kind:t,ev:"start"}),K.windOff(),y.storm=0,Ad(t,{great:+A.wid.slice(1),friend:i.who,D:Le,crowd:os(),reduce:N.reduce,say:r=>{let o=r==="friend"?j.freedFriend.replace("{f}",i.name||""):j[r];o&&(wa(o,1),wt(o))},join:()=>{i.who&&Ma(os().filter(r=>r!==i.who).concat(i.who))}},()=>{Bn.push({k:"finale",kind:t,ev:"end"}),A===s&&(t==="camp"?(y.ended=!0,cp()):fh(g.z-40,Le,ba(),Ds()))})}function cp(){let n=A;if(!n)return;if(y.mode="end",y.on=!1,y.endT=0,y.gold=.9,K.sfx("game-jingle-chapter",.7)||K.fanfare(),K.windOff(),xl(),Kn(""),n.place){n.src.finish(),Bi();let _=ct.current(N.p);setTimeout(()=>{Qn('<div class="m3-scr"><div class="m3-card"><p class="m3-line">'+Ve(j.placed)+'</p><div class="m3-row">'+be.pill("subj",Sa(Ea(_)).name+" \xB7 "+Le.level(_).title)+'</div><div class="m3-row">'+(bi(_)?be.main(wr.start||"Start",'data-m3="play"'):"")+be.quiet("Worlds",'data-m3="worlds"')+"</div></div>"+ui()+"</div>","placed"),wt(j.placed)},1500),A=null;return}let e=n.src.finish(Date.now()),t=N.p.lt||0;N.p.lt=Math.min(99999,t+n.pts),N.p.bs=N.p.bs||{};let i=!e.daily&&!e.fix&&n.best>=3&&n.best>(N.p.bs[n.lid]|0);i&&(N.p.bs[n.lid]=n.best);let s=Le.level(n.lid),r=N.p.wc||"",o=!!(s&&s.boss&&(n.focus?e.stars>=2:n.seals>=1));o&&r.indexOf(s.world)<0&&(N.p.wc=r+s.world);let a=Le.trails.filter(_=>_.at>t&&_.at<=N.p.lt).pop();a&&(N.p.tr=a.id),Bi(),jn({t:"done",lv:n.lid,stars:e.stars,w:n.wid}),A=null;let l=e.fix||e.daily||!n.n?0:n.n>=6&&n.okN>=.95*n.n?3:n.okN>=.8*n.n?2:n.okN>=.5*n.n?1:0,h=e.stars||0,c=_=>Le.items[_].kind==="order"?Le.items[_].tiles[0]+" \u2026":Le.items[_].he,f=n.learned.filter((_,w,I)=>I.indexOf(_)===w&&I.findIndex(C=>c(C)===c(_))===w).slice(0,6),u=Ar(s.world),p=o?Le.worlds[Le.worlds.map(_=>_.id).indexOf(s.world)+1]:null;o&&u.who&&Ma(os());let x=As("dash-stars",[0,0,512,512]),v=x&&As("dash-stars",[512,0,512,512]),d=l||h?'<p class="m3-line m3-runst">'+Ve(l===3?"A perfect run!":l===2?"Great reading!":l===1?"Good run!":"Keep reading!")+'</p><div class="m3-stars" aria-label="'+l+' stars this run">'+[0,1,2].map(_=>'<i class="'+(_<l?"":"off")+'" style="animation-delay:'+(.3+_*.4)+"s"+(x?";background-image:url("+(_<l?x:v)+")":"")+'"></i>').join("")+"</div>":"",m=Le.level(n.lid).items,M=m.filter(_=>ct.met(N.p,_)).length;setTimeout(()=>{Qn('<div class="m3-scr m3-end"><div class="m3-card"><h2 class="m3-h">'+Ve(e.daily?j.daily+" done!":e.fix?j.fix:j.end)+"</h2>"+d+(e.fix?'<p class="m3-line">'+(e.fixed.length?Ve(j.fixDone)+" "+e.fixed.map(_=>ml(Le.items[_].kind==="order"?Le.items[_].tiles[0]:Le.items[_].he)).join(" ")+"!":Ve(j.fixMore))+"</p>":"")+(!h&&!e.fix&&!e.daily?'<p class="m3-line">'+Ve(M<m.length?"You have met "+M+" of the "+m.length+" "+(s.world==="W1"?"letters":"sounds")+" here. "+j.notYet:"All "+m.length+" met! Come back tomorrow to make them strong.")+"</p>":"")+'<div class="m3-row">'+(h?be.pill("rank","Level: "+bh(h)):"")+be.pill("subj",e.daily?j.daily:Le.level(n.lid).title)+be.pill("rank","+"+n.pts+" light")+be.pill("prog",""+N.p.lt+" in all")+(i?be.pill("now",j.record):"")+(n.best>=2?be.pill("subj","Best streak "+n.best):"")+"</div>"+(o?'<p class="m3-line m3-unlock">'+Ve(j.worldDone)+'</p><p class="m3-line m3-unlock">'+(u.who?'<img class="m3-friend" alt="" src="'+wh(u.who)+'">':"")+Ve(u.who?j.freedFriend.replace("{f}",u.name):j.foundThing.replace("{t}",u.thing))+"</p>"+(p?'<p class="m3-line">Next: '+Ve(p.name)+"</p>":""):"")+(Ds()&&Th()>=Ds().cost?'<p class="m3-line m3-unlock">'+Ve(j.campEnd)+": "+Ve(Ds().name)+"!</p>":"")+(os().length&&!o?'<p class="m3-line">Your caravan: '+os().map(_=>Ve(fl[_])).join(", ")+"</p>":"")+(f.length?'<p class="m3-line">Today you freed:</p><div class="m3-row">'+f.map(_=>be.pill("now",Le.items[_].kind==="order"?Le.items[_].tiles[0]+" \u2026":Le.items[_].he)).join("")+"</div>":"")+(!e.fix&&n.n>=6&&n.okN<.6*n.n&&ct.fixInfo(N.p).n?'<p class="m3-line">'+Ve(j.fixAsk)+"</p>":"")+'<div class="m3-row">'+be.main(wr.next||"Next",'data-m3="play"')+be.quiet("Play again",'data-m3="again" data-id="'+n.lid+'"')+be.quiet("My Camp",'data-m3="camp"')+(!e.fix&&n.n>=6&&n.okN<.6*n.n&&ct.fixInfo(N.p).n?be.quiet(j.fix,'data-m3="fix"'):"")+"</div></div>"+ui()+"</div>","end"),hi.querySelectorAll(".m3-row .tlk-pill").forEach(_=>{/[֐-׿]/.test(_.textContent)&&(_.classList.add("he"),_.dir="rtl")}),wt(j.end);for(let _=0;_<l;_++)setTimeout(()=>{N.screen==="end"&&K.hit(_*3)},380+_*420);l===3&&setTimeout(()=>{N.screen==="end"&&K.fanfare()},1700)},3200)}function hp(){return'<div id="hud"></div><div id="find" hidden></div><div id="tip" hidden></div><div id="praise"></div>'+ui(!0)}function fn(){let n=document.getElementById("hud");if(!n||!A)return;let e=Le.level(A.lid),t=Math.round(y.storm*5),i=A.combo%4;n.innerHTML='<div class="m3-hl">'+be.pill("subj",A.place?"Finding your spot":A.daily?""+j.daily:A.fix?""+j.fix:e.title)+(A.phase&&A.phase!=="Run"&&!A.daily?be.pill("now",A.phase):"")+(A.phase===j.boss?be.pill("prog","Seals "+A.seals+" of 7"):"")+(y.ride?be.pill("now","Riding!"):!A.focus&&!A.fix&&!A.place?'<span class="tlk-pill tlk-prog" aria-label="Camel: '+i+' of 4">'+"\u25CF".repeat(i)+'<span style="opacity:.35">'+"\u25CF".repeat(4-i)+"</span></span>":"")+'</div><div class="m3-hr">'+(A.stormOn&&A.n>0?'<span class="tlk-pill tlk-prog" aria-label="The storm: '+t+' of 5">'+"\u25CF".repeat(t)+'<span style="opacity:.35">'+"\u25CF".repeat(5-t)+"</span></span>":"")+(A.place?"":A.n>=A.total?be.pill("now","Bonus gate "+(A.n-A.total+1)):be.pill("prog",A.n+1+" of "+Math.max(1,A.total)))+'<span id="m3-light" class="tlk-pill tlk-rank">'+A.pts+"</span></div>"}function Xd(n){let e=document.getElementById("find");if(!e)return;let t=vh(n);e.innerHTML="<small>"+Ve(n.kind==="mean"?"What does it mean?":n.kind==="rule"?"Which group?":n.kind==="name"?"What does it say?":n.kind==="build"?"Build it":"Find the door")+"</small>"+(t.he?'<b class="he" dir="rtl">'+Ve(t.he)+"</b>":"<b>"+Ve(t.text)+"</b>"),e.hidden=!1}function xl(){let n=document.getElementById("find");n&&(n.hidden=!0)}function Kn(n){let e=document.getElementById("tip");if(e){if(!n){e.hidden=!0;return}e.textContent=n,e.hidden=!1}}var St={q:[],cur:null,curT:0,timer:0};function qd(){let n=document.getElementById("find");return N.screen==="run"&&(!!y.wait||!!(n&&!n.hidden&&n.classList.contains("aside")))}function Ph(){if(St.cur){let n=St.cur;n.classList.add("m3-out"),setTimeout(()=>n.remove(),250)}St.cur=null,clearTimeout(St.timer)}function Lh(n,e,t){t&&(Ph(),St.q=St.q.filter(i=>i.now)),St.q.push({el:n,ms:e,now:t,at:Date.now()}),St.q.length>3&&St.q.splice(0,St.q.length-3),Ih()}function Ih(){let n=Date.now();if(St.cur&&qd()&&n-St.curT>(St.cur.classList.contains("m3-banner")?900:250)&&Ph(),St.cur)return;St.q=St.q.filter(i=>n-i.at<4e3);let e=St.q.findIndex(i=>i.now||!qd());if(e<0)return;let t=St.q.splice(e,1)[0];St.cur=t.el,St.curT=n,hi.appendChild(t.el),St.timer=setTimeout(()=>{St.cur===t.el&&(t.el.remove(),St.cur=null),Ih()},t.ms)}setInterval(Ih,200);function an(n){let e=document.createElement("div");e.className="m3-pop",e.textContent=n,Lh(e,1500)}function Ry(n,e){let t=document.createElement("div");t.className="m3-pop",t.innerHTML=Ve(n)+(e?" "+ml(e):"")+"!",Lh(t,1700)}function Cy(n){let e=document.getElementById("praise");!e||St.cur||(e.textContent=["","Yes!","Great!","On fire!","Amazing!","Unstoppable!"][Math.min(n,5)],e.classList.remove("pop"),e.offsetWidth,e.classList.add("pop"))}function wa(n,e){let t=document.createElement("div");t.className="m3-banner"+(e?" big":""),t.textContent=n,Lh(t,2600,!0)}function Py(n){let e=document.createElement("div");e.className="m3-fly he",e.dir="rtl",e.textContent=n,e.style.left="50%",e.style.top="45%",hi.appendChild(e);let t=document.getElementById("m3-light"),i=t&&t.getBoundingClientRect();requestAnimationFrame(()=>{e.style.transform=i?"translate("+(i.left+i.width/2-innerWidth/2)+"px,"+(i.top-innerHeight*.45)+"px) scale(.4)":"",e.style.opacity="0.2"}),setTimeout(()=>e.remove(),800)}function Ly(n){let e=document.getElementById("built");e||(e=document.createElement("div"),e.id="built",e.className="he",e.dir="rtl",hi.appendChild(e)),e.textContent=n,setTimeout(()=>{A&&A.cur&&A.cur.answered&&e.remove()},1800)}var Is={};function Iy(n,e,t){Bn.push({k:"miss",item:n.item}),Dh(),Is.c=n,Is.G=e,Is.p=t;let i=document.createElement("div");i.id="miss",i.setAttribute("role","status"),i.innerHTML="<p>"+(t&&t.he?"That is "+ml(t.he)+".":Ve(j.findGlow0))+"</p>"+be.quiet("How to do it",'data-m3="howopen"'),hi.appendChild(i),Kn(""),n.clip?K.clip(n.clip):wt(n.line)}function Dh(){let n=document.getElementById("miss");n&&n.remove()}function Dy(n,e,t){Bn.push({k:"howto",item:n.item});let i=document.getElementById("howto");i&&i.remove(),y.paused=!0;let s=document.createElement("div");s.id="howto",s.className="m3-card m3-tablet",s.setAttribute("role","dialog");let r=String(n.he||"").replace(/[֑-ׇ]/g,""),o=String(n.he||"").indexOf(" \xB7 ")>0?n.he.split(" \xB7 "):null,a=r.replace(/[^א-ת]/g,"").length>9;s.innerHTML=be.pill("now","How to do it")+(o?'<ol class="m3-order he" dir="rtl">'+o.map(h=>"<li>"+Ve(h)+"</li>").join("")+"</ol>":a?'<p class="m3-hhe he" dir="rtl">'+Ve(n.he)+"</p>":'<canvas width="'+(r.length>3?384:220)+'" height="200"></canvas>')+(t&&(t.he||t.label)?'<p class="m3-line m3-picked">You ran to '+(t.he?ml(t.he):Ve(t.label))+".</p>":"")+"<small>"+Ve(j.again)+'</small><p class="m3-line"><b>'+Ve(n.line)+"</b></p>"+be.main(wr.tryAgain||"Try again",'data-m3="howto"'),hi.appendChild(s);let l=s.querySelector("canvas");l&&Uy(l,n),n.clip?K.clip(n.clip):wt(n.line);try{s.querySelector(".tlk-main").focus({preventScroll:!0})}catch{}}function Uy(n,e){let t=n.getContext("2d"),i=n.width,s=n.height,r=Math.round(s*.62);t.textAlign="center",t.direction="rtl",t.font="700 "+r+"px MD3Heb, serif";let o=t.measureText(e.he).width;o>i*.92&&(r=Math.max(12,Math.floor(r*i*.92/o)),t.font="700 "+r+"px MD3Heb, serif");let a=t.measureText(e.he),l=i/2-a.actualBoundingBoxLeft,h=i/2+a.actualBoundingBoxRight,c=s*.72,f=c-a.actualBoundingBoxAscent,u=c+a.actualBoundingBoxDescent;if(e.spot){let p=h-e.spot[0]*(h-l),x=f+e.spot[1]*(u-f),v=t.createRadialGradient(p,x,2,p,x,i*.2);v.addColorStop(0,"rgba(255,200,50,.95)"),v.addColorStop(1,"rgba(255,200,50,0)"),t.fillStyle=v,t.fillRect(0,0,i,s)}t.fillStyle="#3B1F0A",t.fillText(e.he,i/2,c)}document.addEventListener("pointerdown",()=>{N.acted=!0},!0);document.addEventListener("keydown",()=>{N.acted=!0},!0);hi.addEventListener("click",n=>{let e=n.target.closest&&n.target.closest("[data-m3]");if(!e||e.disabled)return;K.init(),K.resume(),K.click();let t=e.getAttribute("data-m3");if(t==="snd"){N.sound=!N.sound,K.mute(!N.sound),$d(),jn({t:"sound",on:N.sound});return}if(t==="rn")return N.rn=e.getAttribute("data-id"),N.p.rn=N.rn,N.p.r0||(N.p.r0=N.rn),Bi(),Jc(["dash-ride-"+N.rn,"dash-run16-"+N.rn,"dash-turn-"+N.rn,"dash-act-"+N.rn]),rs(N.rn,Le),ki();if(t==="play")return as.clear(),N.p.pl||N.stand?pl(ct.current(N.p)):Ny();if(t==="place")return ip();if(t==="worlds")return Ch();if(t==="camp")return xh();if(t==="build")return uy();if(t==="world")return jd(e.getAttribute("data-id"));if(t==="lv"||t==="again"){let i=e.getAttribute("data-id");return!ct.open(N.p,i)||!bi(i)?void 0:(N.p.cur=i,Bi(),as.clear(),pl(i))}if(t==="back")return ki();if(t==="calm")return N.focus=!N.focus,N.p.fm=N.focus?1:0,Bi(),ki();if(t==="fix")return as.clear(),tp();if(t==="daily")return as.clear(),np();if(t==="story"){let i=N.storyGo;N.storyGo=null,i&&i();return}if(t==="next"){N.meetNext&&N.meetNext();return}if(t==="hearit"){K.clip(e.getAttribute("data-clip"));return}if(t==="howopen"){Dh(),Is.c&&Dy(Is.c,Is.G,Is.p);return}if(t==="howto"){let i=document.getElementById("howto");i&&i.remove(),y.paused=!1;return}if(t==="go"){Jn(0);return}if(t==="close")return jn({t:"close"})});function Ny(){Qn('<div class="m3-scr"><div class="m3-card"><p class="m3-line">'+Ve(j.place)+'</p><div class="m3-row">'+be.main(wr.start||"Start",'data-m3="place"')+"</div></div>"+ui()+"</div>","placeintro"),wt(j.place)}document.addEventListener("keydown",n=>{K.init(),K.resume();let e=n.key;if(e==="Escape"){n.preventDefault(),jn({t:"close"});return}N.screen!=="run"||y.paused||(e==="ArrowLeft"||e==="a"||e==="A"?(n.preventDefault(),Jn(-1)):e==="ArrowRight"||e==="d"||e==="D"?(n.preventDefault(),Jn(1)):(e==="ArrowUp"||e==="w"||e==="W"||e===" ")&&(n.preventDefault(),Jn(0)))});var Ls=null;Mh.addEventListener("pointerdown",n=>{K.init(),K.resume(),N.touch=n.pointerType==="touch",Ls={x:n.clientX,y:n.clientY,t:Date.now()}});Mh.addEventListener("pointerup",n=>{if(!Ls||N.screen!=="run"||y.paused){Ls=null;return}let e=n.clientX-Ls.x,t=n.clientY-Ls.y,i=Date.now()-Ls.t;if(Ls=null,Math.abs(e)>40&&Math.abs(e)>Math.abs(t))return Jn(e>0?1:-1);if(t<-40)return Jn(0);if(i<500&&Math.abs(e)<15&&Math.abs(t)<15){let s=n.clientX<innerWidth/3?-1:n.clientX>innerWidth*2/3?1:0;Jn(s)}});var Yd=performance.now(),hl=0,ph=0,mh=0,gh=0,un={fixed:!1,steps:1,auto:null,autoPlan:"",moment:"",finale:!1};function ul(n){requestAnimationFrame(ul);let e=Math.min(.05,(n-Yd)/1e3);Yd=n,un.fixed&&(e=1/60),hl+=(n-(ul.p||n))/1e3,ul.p=n,ph++,hl>1&&(Et.fps=ph/hl,hl=0,ph=0,un.fixed||(Et.fps<45?++mh>1&&(mh=0,Et.scale>.8?(Et.scale=Math.max(.75,Et.scale-.15),la()):Et.q>0&&nl(Et.q-1)):mh=0,Et.fps>58&&Et.q<2?++gh>6&&(gh=0,nl(Et.q+1)):gh=0)),y.slowT>0?(y.slowT-=e,y.timeScale=Zd(y.timeScale,.3,1-Math.exp(-e*10))):y.timeScale=Zd(y.timeScale,1,1-Math.exp(-e*4));let t=e*y.timeScale,i=un.steps;for(let s=0;s<i;s++)Fy(),zd(t),Oy(t);Bd(t*i,e*i),Ni.render(e)}var Zd=(n,e,t)=>n+(e-n)*t;function Oy(n){if(!A||A.ended||y.paused||y.mode!=="run"){y.mode!=="run"&&K.windOff();return}if(y.night>.5&&Math.random()<n*.8&&K.cricket(),A.stormOn&&A.n>0&&A.phase!==j.gold&&A.phase!==j.boss&&!y.ended&&!A.arriving&&!(A.esc&&A.esc.kind!=="storm")){y.storm=Math.min(1,y.storm+n*(A.esc?.05:.035)),y.storm>=1&&Ty();let i=Math.round(y.storm*5);i!==A.sk&&(A.sk=i,fn())}let e=A.stormOn&&!A.daily&&A.total>=8&&A.phase!==j.gold&&A.phase!==j.boss&&!A.arriving&&!A.esc?Math.max(0,Math.min(1,(A.n-A.total*.7)/(A.total*.3))):0;if(e>0&&!A.closeSaid&&(A.closeSaid=1,an(j.closing),wt(j.closing),K.rumble()),e>0&&A.passed&&(y.storm=Math.max(y.storm,.2+.3*e)),y.stormLook=e>0?Math.max(y.storm,.35+.45*e):y.storm,K.wind(A.stormOn?y.stormLook:.1),xn.on){let i=g.z+(g.fall>0?6:2.6);xn.z=i>xn.z?i:Math.max(i,xn.z-n*18),Math.random()<n*2.5&&(K.creak(),Math.random()<.4&&K.thud()),!N.reduce&&Math.random()<n*3&&Yn(.12)}let t=$n();if(t&&t.G&&!t.quick&&!A.focus){let i=g.z-(t.z+lt/2),s=t.doors.find(r=>r.right);i>28&&i<34&&s&&g.lane===s.lane&&t.part===0&&!t.spec.shuffle&&(t.quick=1)}A.combo&&A.combo%5===0&&A.slowAt!==A.combo&&!N.reduce&&!A.focus&&(A.slowAt=A.combo,y.slowT=.9)}function Fy(){if(!un.auto||!y.on||y.paused||g.fall>0){if(un.auto&&y.paused){let i=document.getElementById("howto");i&&(i.remove(),y.paused=!1)}return}let n=$n(),e=null;if(n&&n.z>g.z-40){let i=n.G,s=i?A&&A.n:0,r=un.autoPlan[s]||"R",o=n.doors.find(a=>a.right);if(r==="W"&&!i.answered){let a=n.doors.find(l=>!l.right);e=a?a.lane:o.lane}else e=o?o.lane:1;y.wait&&Jn(0)}else{let i=y.chests.find(s=>!s.done&&s.z<g.z&&s.z>g.z-30&&s.c.right);if(i)e=i.lane;else{let s=y.orbs.find(r=>!r.got&&r.z<g.z-3&&r.z>g.z-26);s&&(e=s.x<-Tn/2?0:s.x>Tn/2?2:1)}}let t=y.rocks.find(i=>!i.hit&&i.z<g.z-1&&i.z>g.z-6&&Math.abs(i.x-g.x)<1.2);t&&!g.air&&t.z>g.z-4.4&&Jn(0),e!=null&&g.lock<0&&(e<g.lane?Jn(-1):e>g.lane&&Jn(1))}addEventListener("resize",()=>{zn&&la()});window.MD3={S:N,R:y,P:g,T:j,V:Et,AU:K,events:()=>Ed(),get RC(){return A},D:Le,LE:ct,title:ki,worlds:Ch,levels:jd,startLevel:pl,startFix:tp,startDaily:np,startPlace:ip,meetNext:()=>N.meetNext&&N.meetNext(),auto(n,e){un.auto=n,un.autoPlan=e||""},fixed(n,e){un.fixed=!!n,un.steps=e||1},quality:n=>nl(n),ride(){y.ride=!0,A&&(A.combo=4,fn())},storm(n){y.storm=n},escape(){A&&(A.n=Math.max(A.n,Math.floor(A.total*.45)),A.total=Math.max(A.total,8))},moment(n){un.moment=n||""},finale(){un.finale=!0,A&&!A.arriving&&(A.src.next=()=>null,lp())},wall:()=>$n(),doorPx:()=>kd(),rockHere:n=>cl(g.z-22,n??g.lane),chestsHere:()=>hh(g.z-22,[{he:"\u05D1\u05B8\u05BC",right:!0},{he:"\u05D2\u05B8"},{he:"\u05D3\u05B8"}]),log:Bn,lowres(n){Et.scale=n?.3:Math.min(window.devicePixelRatio||1,1.25),la()},screen:()=>N.screen,info:()=>JSON.stringify(zn.info.render)};})();
