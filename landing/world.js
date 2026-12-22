var Sp=0,Yf=1,Tp=2;var sd=1,rf=2,qi=3,Ri=0,Nn=1,ae=2,fs=0,Ti=1,an=2,Zf=3,$f=4,Ap=5,Us=100,Rp=101,Cp=102,Ip=103,Pp=104,Dp=200,Lp=201,Up=202,Np=203,Fl=204,Bl=205,Fp=206,Bp=207,Op=208,kp=209,Hp=210,zp=211,Vp=212,Gp=213,Wp=214,Ol=0,kl=1,Hl=2,Rr=3,zl=4,Vl=5,Gl=6,Wl=7,of=0,Xp=1,qp=2,Ai=0,Yp=1,Zp=2,$p=3,Jp=4,Kp=5,jp=6,Qp=7;var rd=300,Cr=301,Ir=302,Xl=303,ql=304,Ec=306,bo=1e3,Fs=1001,Eo=1002,Sn=1003,tm=1004;var Er=1005;var Yn=1006,Qc=1007;var Bs=1008;var $i=1009,od=1010,ad=1011,wo=1012,af=1013,Ji=1014,Si=1015,Ii=1016,cf=1017,lf=1018,Pr=1020,cd=35902,ld=1021,hd=1022,gi=1023,fd=1024,ud=1025,Sr=1026,Dr=1027,hf=1028,ff=1029,dd=1030,uf=1031;var df=1033,za=33776,Va=33777,Ga=33778,Wa=33779,Yl=35840,Zl=35841,$l=35842,Jl=35843,Kl=36196,jl=37492,Ql=37496,th=37808,eh=37809,nh=37810,ih=37811,sh=37812,rh=37813,oh=37814,ah=37815,ch=37816,lh=37817,hh=37818,fh=37819,uh=37820,dh=37821,Xa=36492,ph=36494,mh=36495,pd=36283,gh=36284,xh=36285,vh=36286;var qa=2300,_h=2301,tl=2302,Jf=2400,Kf=2401,jf=2402;var em=3200,Fo=3201;var pf=0,nm=1,Ei="",wn="srgb",ps="srgb-linear",wc="linear",ze="srgb";var sr=7680;var Qf=519,im=512,sm=513,rm=514,md=515,om=516,am=517,cm=518,lm=519,Mh=35044;var Ya="300 es",Yi=2e3,Za=2001,ds=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var el=Math.PI/180,yh=180/Math.PI;function us(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pn[i&255]+Pn[i>>8&255]+Pn[i>>16&255]+Pn[i>>24&255]+"-"+Pn[t&255]+Pn[t>>8&255]+"-"+Pn[t>>16&15|64]+Pn[t>>24&255]+"-"+Pn[e&63|128]+Pn[e>>8&255]+"-"+Pn[e>>16&255]+Pn[e>>24&255]+Pn[n&255]+Pn[n>>8&255]+Pn[n>>16&255]+Pn[n>>24&255]).toLowerCase()}function Ln(i,t,e){return Math.max(t,Math.min(e,i))}function hm(i,t){return(i%t+t)%t}function nl(i,t,e){return(1-e)*i+e*t}function wi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ve(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Vt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ln(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},xe=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],x=s[0],g=s[3],m=s[6],_=s[1],v=s[4],M=s[7],w=s[2],E=s[5],A=s[8];return r[0]=o*x+a*_+c*w,r[3]=o*g+a*v+c*E,r[6]=o*m+a*M+c*A,r[1]=l*x+h*_+u*w,r[4]=l*g+h*v+u*E,r[7]=l*m+h*M+u*A,r[2]=f*x+d*_+p*w,r[5]=f*g+d*v+p*E,r[8]=f*m+d*M+p*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,p=e*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(s*l-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=f*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(il.makeScale(t,e)),this}rotate(t){return this.premultiply(il.makeRotation(-t)),this}translate(t,e){return this.premultiply(il.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},il=new xe;function gd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function $a(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function fm(){let i=$a("canvas");return i.style.display="block",i}var tu={};function xo(i){i in tu||(tu[i]=!0,console.warn(i))}function um(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function dm(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function pm(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Ce={enabled:!0,workingColorSpace:ps,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ze&&(i.r=Zi(i.r),i.g=Zi(i.g),i.b=Zi(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ze&&(i.r=Tr(i.r),i.g=Tr(i.g),i.b=Tr(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ei?wc:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Zi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Tr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var eu=[.64,.33,.3,.6,.15,.06],nu=[.2126,.7152,.0722],iu=[.3127,.329],su=new xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ru=new xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ce.define({[ps]:{primaries:eu,whitePoint:iu,transfer:wc,toXYZ:su,fromXYZ:ru,luminanceCoefficients:nu,workingColorSpaceConfig:{unpackColorSpace:wn},outputColorSpaceConfig:{drawingBufferColorSpace:wn}},[wn]:{primaries:eu,whitePoint:iu,transfer:ze,toXYZ:su,fromXYZ:ru,luminanceCoefficients:nu,outputColorSpaceConfig:{drawingBufferColorSpace:wn}}});var rr,bh=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{rr===void 0&&(rr=$a("canvas")),rr.width=t.width,rr.height=t.height;let n=rr.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=rr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=$a("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Zi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Zi(e[n]/255)*255):e[n]=Zi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},mm=0,Ja=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=us(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(sl(s[o].image)):r.push(sl(s[o]))}else r=sl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function sl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?bh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var gm=0,Zn=class i extends ds{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Fs,s=Fs,r=Yn,o=Bs,a=gi,c=$i,l=i.DEFAULT_ANISOTROPY,h=Ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=us(),this.name="",this.source=new Ja(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Vt(0,0),this.repeat=new Vt(1,1),this.center=new Vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==rd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case bo:t.x=t.x-Math.floor(t.x);break;case Fs:t.x=t.x<0?0:1;break;case Eo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case bo:t.y=t.y-Math.floor(t.y);break;case Fs:t.y=t.y<0?0:1;break;case Eo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Zn.DEFAULT_IMAGE=null;Zn.DEFAULT_MAPPING=rd;Zn.DEFAULT_ANISOTROPY=1;var Ge=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],p=c[9],x=c[2],g=c[6],m=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(l+1)/2,M=(d+1)/2,w=(m+1)/2,E=(h+f)/4,A=(u+x)/4,U=(p+g)/4;return v>M&&v>w?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=E/n,r=A/n):M>w?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=E/s,r=U/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=A/r,s=U/r),this.set(n,s,r,e),this}let _=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(u-x)/_,this.z=(f-h)/_,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Eh=class extends ds{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ge(0,0,t,e),this.scissorTest=!1,this.viewport=new Ge(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Zn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Ja(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tn=class extends Eh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ka=class extends Zn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Fs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var wh=class extends Zn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Fs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ci=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],p=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=p,t[e+3]=x;return}if(u!==x||c!==f||l!==d||h!==p){let g=1-a,m=c*f+l*d+h*p+u*x,_=m>=0?1:-1,v=1-m*m;if(v>Number.EPSILON){let w=Math.sqrt(v),E=Math.atan2(w,m*_);g=Math.sin(g*E)/w,a=Math.sin(a*E)/w}let M=a*_;if(c=c*g+f*M,l=l*g+d*M,h=h*g+p*M,u=u*g+x*M,g===1-a){let w=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=w,l*=w,h*=w,u*=w}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+h*u+c*d-l*f,t[e+1]=c*p+h*f+l*u-a*d,t[e+2]=l*p+h*d+a*f-c*u,t[e+3]=h*p-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),d=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"YZX":this._x=f*h*u+l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u-f*d*p;break;case"XZY":this._x=f*h*u-l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ln(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ou.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ou.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return rl.copy(this).projectOnVector(t),this.sub(rl)}reflect(t){return this.sub(rl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ln(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},rl=new k,ou=new Ci,Ki=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ui.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ui.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ui.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ui):ui.fromBufferAttribute(r,o),ui.applyMatrix4(t.matrixWorld),this.expandByPoint(ui);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),fa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),fa.copy(n.boundingBox)),fa.applyMatrix4(t.matrixWorld),this.union(fa)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ui),ui.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ro),ua.subVectors(this.max,ro),or.subVectors(t.a,ro),ar.subVectors(t.b,ro),cr.subVectors(t.c,ro),ss.subVectors(ar,or),rs.subVectors(cr,ar),As.subVectors(or,cr);let e=[0,-ss.z,ss.y,0,-rs.z,rs.y,0,-As.z,As.y,ss.z,0,-ss.x,rs.z,0,-rs.x,As.z,0,-As.x,-ss.y,ss.x,0,-rs.y,rs.x,0,-As.y,As.x,0];return!ol(e,or,ar,cr,ua)||(e=[1,0,0,0,1,0,0,0,1],!ol(e,or,ar,cr,ua))?!1:(da.crossVectors(ss,rs),e=[da.x,da.y,da.z],ol(e,or,ar,cr,ua))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ui).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ui).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(zi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},zi=[new k,new k,new k,new k,new k,new k,new k,new k],ui=new k,fa=new Ki,or=new k,ar=new k,cr=new k,ss=new k,rs=new k,As=new k,ro=new k,ua=new k,da=new k,Rs=new k;function ol(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Rs.fromArray(i,r);let a=s.x*Math.abs(Rs.x)+s.y*Math.abs(Rs.y)+s.z*Math.abs(Rs.z),c=t.dot(Rs),l=e.dot(Rs),h=n.dot(Rs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var xm=new Ki,oo=new k,al=new k,ji=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):xm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;oo.subVectors(t,this.center);let e=oo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(oo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(al.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(oo.copy(t.center).add(al)),this.expandByPoint(oo.copy(t.center).sub(al))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Vi=new k,cl=new k,pa=new k,os=new k,ll=new k,ma=new k,hl=new k,So=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Vi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Vi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Vi.copy(this.origin).addScaledVector(this.direction,e),Vi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){cl.copy(t).add(e).multiplyScalar(.5),pa.copy(e).sub(t).normalize(),os.copy(this.origin).sub(cl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(pa),a=os.dot(this.direction),c=-os.dot(pa),l=os.lengthSq(),h=Math.abs(1-o*o),u,f,d,p;if(h>0)if(u=o*c-a,f=o*a-c,p=r*h,u>=0)if(f>=-p)if(f<=p){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=p?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(cl).addScaledVector(pa,f),d}intersectSphere(t,e){Vi.subVectors(t.center,this.origin);let n=Vi.dot(this.direction),s=Vi.dot(Vi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Vi)!==null}intersectTriangle(t,e,n,s,r){ll.subVectors(e,t),ma.subVectors(n,t),hl.crossVectors(ll,ma);let o=this.direction.dot(hl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;os.subVectors(this.origin,t);let c=a*this.direction.dot(ma.crossVectors(os,ma));if(c<0)return null;let l=a*this.direction.dot(ll.cross(os));if(l<0||c+l>o)return null;let h=-a*os.dot(hl);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ye=class i{constructor(t,e,n,s,r,o,a,c,l,h,u,f,d,p,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,f,d,p,x,g)}set(t,e,n,s,r,o,a,c,l,h,u,f,d,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/lr.setFromMatrixColumn(t,0).length(),r=1/lr.setFromMatrixColumn(t,1).length(),o=1/lr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,p=a*h,x=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+p*l,e[5]=f-x*l,e[9]=-a*c,e[2]=x-f*l,e[6]=p+d*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,d=c*u,p=l*h,x=l*u;e[0]=f+x*a,e[4]=p*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-p,e[6]=x+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,d=c*u,p=l*h,x=l*u;e[0]=f-x*a,e[4]=-o*u,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,d=o*u,p=a*h,x=a*u;e[0]=c*h,e[4]=p*l-d,e[8]=f*l+x,e[1]=c*u,e[5]=x*l+f,e[9]=d*l-p,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,d=o*l,p=a*c,x=a*l;e[0]=c*h,e[4]=x-f*u,e[8]=p*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+p,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*c,d=o*l,p=a*c,x=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(vm,t,_m)}lookAt(t,e,n){let s=this.elements;return jn.subVectors(t,e),jn.lengthSq()===0&&(jn.z=1),jn.normalize(),as.crossVectors(n,jn),as.lengthSq()===0&&(Math.abs(n.z)===1?jn.x+=1e-4:jn.z+=1e-4,jn.normalize(),as.crossVectors(n,jn)),as.normalize(),ga.crossVectors(jn,as),s[0]=as.x,s[4]=ga.x,s[8]=jn.x,s[1]=as.y,s[5]=ga.y,s[9]=jn.y,s[2]=as.z,s[6]=ga.z,s[10]=jn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],x=n[6],g=n[10],m=n[14],_=n[3],v=n[7],M=n[11],w=n[15],E=s[0],A=s[4],U=s[8],S=s[12],b=s[1],L=s[5],K=s[9],V=s[13],et=s[2],X=s[6],W=s[10],ft=s[14],st=s[3],Mt=s[7],St=s[11],at=s[15];return r[0]=o*E+a*b+c*et+l*st,r[4]=o*A+a*L+c*X+l*Mt,r[8]=o*U+a*K+c*W+l*St,r[12]=o*S+a*V+c*ft+l*at,r[1]=h*E+u*b+f*et+d*st,r[5]=h*A+u*L+f*X+d*Mt,r[9]=h*U+u*K+f*W+d*St,r[13]=h*S+u*V+f*ft+d*at,r[2]=p*E+x*b+g*et+m*st,r[6]=p*A+x*L+g*X+m*Mt,r[10]=p*U+x*K+g*W+m*St,r[14]=p*S+x*V+g*ft+m*at,r[3]=_*E+v*b+M*et+w*st,r[7]=_*A+v*L+M*X+w*Mt,r[11]=_*U+v*K+M*W+w*St,r[15]=_*S+v*V+M*ft+w*at,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],x=t[7],g=t[11],m=t[15];return p*(+r*c*u-s*l*u-r*a*f+n*l*f+s*a*d-n*c*d)+x*(+e*c*d-e*l*f+r*o*f-s*o*d+s*l*h-r*c*h)+g*(+e*l*u-e*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+m*(-s*a*h-e*c*u+e*a*f+s*o*u-n*o*f+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],x=t[13],g=t[14],m=t[15],_=u*g*l-x*f*l+x*c*d-a*g*d-u*c*m+a*f*m,v=p*f*l-h*g*l-p*c*d+o*g*d+h*c*m-o*f*m,M=h*x*l-p*u*l+p*a*d-o*x*d-h*a*m+o*u*m,w=p*u*c-h*x*c-p*a*f+o*x*f+h*a*g-o*u*g,E=e*_+n*v+s*M+r*w;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/E;return t[0]=_*A,t[1]=(x*f*r-u*g*r-x*s*d+n*g*d+u*s*m-n*f*m)*A,t[2]=(a*g*r-x*c*r+x*s*l-n*g*l-a*s*m+n*c*m)*A,t[3]=(u*c*r-a*f*r-u*s*l+n*f*l+a*s*d-n*c*d)*A,t[4]=v*A,t[5]=(h*g*r-p*f*r+p*s*d-e*g*d-h*s*m+e*f*m)*A,t[6]=(p*c*r-o*g*r-p*s*l+e*g*l+o*s*m-e*c*m)*A,t[7]=(o*f*r-h*c*r+h*s*l-e*f*l-o*s*d+e*c*d)*A,t[8]=M*A,t[9]=(p*u*r-h*x*r-p*n*d+e*x*d+h*n*m-e*u*m)*A,t[10]=(o*x*r-p*a*r+p*n*l-e*x*l-o*n*m+e*a*m)*A,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*d-e*a*d)*A,t[12]=w*A,t[13]=(h*x*s-p*u*s+p*n*f-e*x*f-h*n*g+e*u*g)*A,t[14]=(p*a*s-o*x*s-p*n*c+e*x*c+o*n*g-e*a*g)*A,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*f+e*a*f)*A,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,p=r*u,x=o*h,g=o*u,m=a*u,_=c*l,v=c*h,M=c*u,w=n.x,E=n.y,A=n.z;return s[0]=(1-(x+m))*w,s[1]=(d+M)*w,s[2]=(p-v)*w,s[3]=0,s[4]=(d-M)*E,s[5]=(1-(f+m))*E,s[6]=(g+_)*E,s[7]=0,s[8]=(p+v)*A,s[9]=(g-_)*A,s[10]=(1-(f+x))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=lr.set(s[0],s[1],s[2]).length(),o=lr.set(s[4],s[5],s[6]).length(),a=lr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],di.copy(this);let l=1/r,h=1/o,u=1/a;return di.elements[0]*=l,di.elements[1]*=l,di.elements[2]*=l,di.elements[4]*=h,di.elements[5]*=h,di.elements[6]*=h,di.elements[8]*=u,di.elements[9]*=u,di.elements[10]*=u,e.setFromRotationMatrix(di),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Yi){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),d,p;if(a===Yi)d=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===Za)d=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Yi){let c=this.elements,l=1/(e-t),h=1/(n-s),u=1/(o-r),f=(e+t)*l,d=(n+s)*h,p,x;if(a===Yi)p=(o+r)*u,x=-2*u;else if(a===Za)p=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=x,c[14]=-p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},lr=new k,di=new ye,vm=new k(0,0,0),_m=new k(1,1,1),as=new k,ga=new k,jn=new k,au=new ye,cu=new Ci,ti=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Ln(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ln(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ln(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ln(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ln(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ln(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return au.makeRotationFromQuaternion(t),this.setFromRotationMatrix(au,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return cu.setFromEuler(this),this.setFromQuaternion(cu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ti.DEFAULT_ORDER="XYZ";var ja=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Mm=0,lu=new k,hr=new Ci,Gi=new ye,xa=new k,ao=new k,ym=new k,bm=new Ci,hu=new k(1,0,0),fu=new k(0,1,0),uu=new k(0,0,1),du={type:"added"},Em={type:"removed"},fr={type:"childadded",child:null},fl={type:"childremoved",child:null},tn=class i extends ds{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mm++}),this.uuid=us(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new k,e=new ti,n=new Ci,s=new k(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ye},normalMatrix:{value:new xe}}),this.matrix=new ye,this.matrixWorld=new ye,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ja,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return hr.setFromAxisAngle(t,e),this.quaternion.multiply(hr),this}rotateOnWorldAxis(t,e){return hr.setFromAxisAngle(t,e),this.quaternion.premultiply(hr),this}rotateX(t){return this.rotateOnAxis(hu,t)}rotateY(t){return this.rotateOnAxis(fu,t)}rotateZ(t){return this.rotateOnAxis(uu,t)}translateOnAxis(t,e){return lu.copy(t).applyQuaternion(this.quaternion),this.position.add(lu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(hu,t)}translateY(t){return this.translateOnAxis(fu,t)}translateZ(t){return this.translateOnAxis(uu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Gi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?xa.copy(t):xa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ao.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gi.lookAt(ao,xa,this.up):Gi.lookAt(xa,ao,this.up),this.quaternion.setFromRotationMatrix(Gi),s&&(Gi.extractRotation(s.matrixWorld),hr.setFromRotationMatrix(Gi),this.quaternion.premultiply(hr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(du),fr.child=t,this.dispatchEvent(fr),fr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Em),fl.child=t,this.dispatchEvent(fl),fl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Gi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Gi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Gi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(du),fr.child=t,this.dispatchEvent(fr),fr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ao,t,ym),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ao,bm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};tn.DEFAULT_UP=new k(0,1,0);tn.DEFAULT_MATRIX_AUTO_UPDATE=!0;tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var pi=new k,Wi=new k,ul=new k,Xi=new k,ur=new k,dr=new k,pu=new k,dl=new k,pl=new k,ml=new k,gl=new Ge,xl=new Ge,vl=new Ge,hs=class i{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),pi.subVectors(t,e),s.cross(pi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){pi.subVectors(s,e),Wi.subVectors(n,e),ul.subVectors(t,e);let o=pi.dot(pi),a=pi.dot(Wi),c=pi.dot(ul),l=Wi.dot(Wi),h=Wi.dot(ul),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,p=(o*h-a*c)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Xi)===null?!1:Xi.x>=0&&Xi.y>=0&&Xi.x+Xi.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Xi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Xi.x),c.addScaledVector(o,Xi.y),c.addScaledVector(a,Xi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return gl.setScalar(0),xl.setScalar(0),vl.setScalar(0),gl.fromBufferAttribute(t,e),xl.fromBufferAttribute(t,n),vl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(gl,r.x),o.addScaledVector(xl,r.y),o.addScaledVector(vl,r.z),o}static isFrontFacing(t,e,n,s){return pi.subVectors(n,e),Wi.subVectors(t,e),pi.cross(Wi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return pi.subVectors(this.c,this.b),Wi.subVectors(this.a,this.b),pi.cross(Wi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;ur.subVectors(s,n),dr.subVectors(r,n),dl.subVectors(t,n);let c=ur.dot(dl),l=dr.dot(dl);if(c<=0&&l<=0)return e.copy(n);pl.subVectors(t,s);let h=ur.dot(pl),u=dr.dot(pl);if(h>=0&&u<=h)return e.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(ur,o);ml.subVectors(t,r);let d=ur.dot(ml),p=dr.dot(ml);if(p>=0&&d<=p)return e.copy(r);let x=d*l-c*p;if(x<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(n).addScaledVector(dr,a);let g=h*p-d*u;if(g<=0&&u-h>=0&&d-p>=0)return pu.subVectors(r,s),a=(u-h)/(u-h+(d-p)),e.copy(s).addScaledVector(pu,a);let m=1/(g+x+f);return o=x*m,a=f*m,e.copy(n).addScaledVector(ur,o).addScaledVector(dr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},xd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},cs={h:0,s:0,l:0},va={h:0,s:0,l:0};function _l(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var At=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=wn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ce.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ce.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Ce.workingColorSpace){if(t=hm(t,1),e=Ln(e,0,1),n=Ln(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=_l(o,r,t+1/3),this.g=_l(o,r,t),this.b=_l(o,r,t-1/3)}return Ce.toWorkingColorSpace(this,s),this}setStyle(t,e=wn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=wn){let n=xd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Zi(t.r),this.g=Zi(t.g),this.b=Zi(t.b),this}copyLinearToSRGB(t){return this.r=Tr(t.r),this.g=Tr(t.g),this.b=Tr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=wn){return Ce.fromWorkingColorSpace(Dn.copy(this),t),Math.round(Ln(Dn.r*255,0,255))*65536+Math.round(Ln(Dn.g*255,0,255))*256+Math.round(Ln(Dn.b*255,0,255))}getHexString(t=wn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ce.workingColorSpace){Ce.fromWorkingColorSpace(Dn.copy(this),e);let n=Dn.r,s=Dn.g,r=Dn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Ce.workingColorSpace){return Ce.fromWorkingColorSpace(Dn.copy(this),e),t.r=Dn.r,t.g=Dn.g,t.b=Dn.b,t}getStyle(t=wn){Ce.fromWorkingColorSpace(Dn.copy(this),t);let e=Dn.r,n=Dn.g,s=Dn.b;return t!==wn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(cs),this.setHSL(cs.h+t,cs.s+e,cs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(cs),t.getHSL(va);let n=nl(cs.h,va.h,e),s=nl(cs.s,va.s,e),r=nl(cs.l,va.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Dn=new At;At.NAMES=xd;var wm=0,ei=class extends ds{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wm++}),this.uuid=us(),this.name="",this.blending=Ti,this.side=Ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fl,this.blendDst=Bl,this.blendEquation=Us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new At(0,0,0),this.blendAlpha=0,this.depthFunc=Rr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=sr,this.stencilZFail=sr,this.stencilZPass=sr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ti&&(n.blending=this.blending),this.side!==Ri&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Fl&&(n.blendSrc=this.blendSrc),this.blendDst!==Bl&&(n.blendDst=this.blendDst),this.blendEquation!==Us&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Rr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Qf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==sr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==sr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==sr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},he=class extends ei{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new At(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.combine=of,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var mn=new k,_a=new Vt,Ze=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Mh,this.updateRanges=[],this.gpuType=Si,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)_a.fromBufferAttribute(this,e),_a.applyMatrix3(t),this.setXY(e,_a.x,_a.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.applyMatrix3(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.applyMatrix4(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.applyNormalMatrix(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.transformDirection(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=wi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ve(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=wi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=wi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=wi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=wi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ve(e,this.array),n=Ve(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ve(e,this.array),n=Ve(n,this.array),s=Ve(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ve(e,this.array),n=Ve(n,this.array),s=Ve(s,this.array),r=Ve(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Mh&&(t.usage=this.usage),t}};var Qa=class extends Ze{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var tc=class extends Ze{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var oe=class extends Ze{constructor(t,e,n){super(new Float32Array(t),e,n)}},Sm=0,oi=new ye,Ml=new tn,pr=new k,Qn=new Ki,co=new Ki,En=new k,be=class i extends ds{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sm++}),this.uuid=us(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(gd(t)?tc:Qa)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new xe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return oi.makeRotationFromQuaternion(t),this.applyMatrix4(oi),this}rotateX(t){return oi.makeRotationX(t),this.applyMatrix4(oi),this}rotateY(t){return oi.makeRotationY(t),this.applyMatrix4(oi),this}rotateZ(t){return oi.makeRotationZ(t),this.applyMatrix4(oi),this}translate(t,e,n){return oi.makeTranslation(t,e,n),this.applyMatrix4(oi),this}scale(t,e,n){return oi.makeScale(t,e,n),this.applyMatrix4(oi),this}lookAt(t){return Ml.lookAt(t),Ml.updateMatrix(),this.applyMatrix4(Ml.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pr).negate(),this.translate(pr.x,pr.y,pr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new oe(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ki);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Qn.setFromBufferAttribute(r),this.morphTargetsRelative?(En.addVectors(this.boundingBox.min,Qn.min),this.boundingBox.expandByPoint(En),En.addVectors(this.boundingBox.max,Qn.max),this.boundingBox.expandByPoint(En)):(this.boundingBox.expandByPoint(Qn.min),this.boundingBox.expandByPoint(Qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ji);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let n=this.boundingSphere.center;if(Qn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];co.setFromBufferAttribute(a),this.morphTargetsRelative?(En.addVectors(Qn.min,co.min),Qn.expandByPoint(En),En.addVectors(Qn.max,co.max),Qn.expandByPoint(En)):(Qn.expandByPoint(co.min),Qn.expandByPoint(co.max))}Qn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)En.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(En));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)En.fromBufferAttribute(a,l),c&&(pr.fromBufferAttribute(t,l),En.add(pr)),s=Math.max(s,n.distanceToSquared(En))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ze(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let U=0;U<n.count;U++)a[U]=new k,c[U]=new k;let l=new k,h=new k,u=new k,f=new Vt,d=new Vt,p=new Vt,x=new k,g=new k;function m(U,S,b){l.fromBufferAttribute(n,U),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,b),f.fromBufferAttribute(r,U),d.fromBufferAttribute(r,S),p.fromBufferAttribute(r,b),h.sub(l),u.sub(l),d.sub(f),p.sub(f);let L=1/(d.x*p.y-p.x*d.y);isFinite(L)&&(x.copy(h).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(L),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(L),a[U].add(x),a[S].add(x),a[b].add(x),c[U].add(g),c[S].add(g),c[b].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let U=0,S=_.length;U<S;++U){let b=_[U],L=b.start,K=b.count;for(let V=L,et=L+K;V<et;V+=3)m(t.getX(V+0),t.getX(V+1),t.getX(V+2))}let v=new k,M=new k,w=new k,E=new k;function A(U){w.fromBufferAttribute(s,U),E.copy(w);let S=a[U];v.copy(S),v.sub(w.multiplyScalar(w.dot(S))).normalize(),M.crossVectors(E,S);let L=M.dot(c[U])<0?-1:1;o.setXYZW(U,v.x,v.y,v.z,L)}for(let U=0,S=_.length;U<S;++U){let b=_[U],L=b.start,K=b.count;for(let V=L,et=L+K;V<et;V+=3)A(t.getX(V+0)),A(t.getX(V+1)),A(t.getX(V+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ze(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new k,r=new k,o=new k,a=new k,c=new k,l=new k,h=new k,u=new k;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)En.fromBufferAttribute(t,e),En.normalize(),t.setXYZ(e,En.x,En.y,En.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,p=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let m=0;m<h;m++)f[p++]=l[d++]}return new Ze(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},mu=new ye,Cs=new So,Ma=new ji,gu=new k,ya=new k,ba=new k,Ea=new k,yl=new k,wa=new k,xu=new k,Sa=new k,bt=class extends tn{constructor(t=new be,e=new he){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){wa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(yl.fromBufferAttribute(u,t),o?wa.addScaledVector(yl,h):wa.addScaledVector(yl.sub(e),h))}e.add(wa)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ma.copy(n.boundingSphere),Ma.applyMatrix4(r),Cs.copy(t.ray).recast(t.near),!(Ma.containsPoint(Cs.origin)===!1&&(Cs.intersectSphere(Ma,gu)===null||Cs.origin.distanceToSquared(gu)>(t.far-t.near)**2))&&(mu.copy(r).invert(),Cs.copy(t.ray).applyMatrix4(mu),!(n.boundingBox!==null&&Cs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Cs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let g=f[p],m=o[g.materialIndex],_=Math.max(g.start,d.start),v=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let M=_,w=v;M<w;M+=3){let E=a.getX(M),A=a.getX(M+1),U=a.getX(M+2);s=Ta(this,m,t,n,l,h,u,E,A,U),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let _=a.getX(g),v=a.getX(g+1),M=a.getX(g+2);s=Ta(this,o,t,n,l,h,u,_,v,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let g=f[p],m=o[g.materialIndex],_=Math.max(g.start,d.start),v=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let M=_,w=v;M<w;M+=3){let E=M,A=M+1,U=M+2;s=Ta(this,m,t,n,l,h,u,E,A,U),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let _=g,v=g+1,M=g+2;s=Ta(this,o,t,n,l,h,u,_,v,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Tm(i,t,e,n,s,r,o,a){let c;if(t.side===Nn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Ri,a),c===null)return null;Sa.copy(a),Sa.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Sa);return l<e.near||l>e.far?null:{distance:l,point:Sa.clone(),object:i}}function Ta(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,ya),i.getVertexPosition(c,ba),i.getVertexPosition(l,Ea);let h=Tm(i,t,e,n,ya,ba,Ea,xu);if(h){let u=new k;hs.getBarycoord(xu,ya,ba,Ea,u),s&&(h.uv=hs.getInterpolatedAttribute(s,a,c,l,u,new Vt)),r&&(h.uv1=hs.getInterpolatedAttribute(r,a,c,l,u,new Vt)),o&&(h.normal=hs.getInterpolatedAttribute(o,a,c,l,u,new k),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new k,materialIndex:0};hs.getNormal(ya,ba,Ea,f.normal),h.face=f,h.barycoord=u}return h}var Ee=class i extends be{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new oe(l,3)),this.setAttribute("normal",new oe(h,3)),this.setAttribute("uv",new oe(u,2));function p(x,g,m,_,v,M,w,E,A,U,S){let b=M/A,L=w/U,K=M/2,V=w/2,et=E/2,X=A+1,W=U+1,ft=0,st=0,Mt=new k;for(let St=0;St<W;St++){let at=St*L-V;for(let pt=0;pt<X;pt++){let Et=pt*b-K;Mt[x]=Et*_,Mt[g]=at*v,Mt[m]=et,l.push(Mt.x,Mt.y,Mt.z),Mt[x]=0,Mt[g]=0,Mt[m]=E>0?1:-1,h.push(Mt.x,Mt.y,Mt.z),u.push(pt/A),u.push(1-St/U),ft+=1}}for(let St=0;St<U;St++)for(let at=0;at<A;at++){let pt=f+at+X*St,Et=f+at+X*(St+1),nt=f+(at+1)+X*(St+1),it=f+(at+1)+X*St;c.push(pt,Et,it),c.push(Et,nt,it),st+=6}a.addGroup(d,st,S),d+=st,f+=ft}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Lr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Wn(i){let t={};for(let e=0;e<i.length;e++){let n=Lr(i[e]);for(let s in n)t[s]=n[s]}return t}function Am(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function vd(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ce.workingColorSpace}var Rm={clone:Lr,merge:Wn},Cm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Im=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ln=class extends ei{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cm,this.fragmentShader=Im,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Lr(t.uniforms),this.uniformsGroups=Am(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Ur=class extends tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ye,this.projectionMatrix=new ye,this.projectionMatrixInverse=new ye,this.coordinateSystem=Yi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ls=new k,vu=new Vt,_u=new Vt,Un=class extends Ur{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=yh*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(el*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return yh*2*Math.atan(Math.tan(el*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ls.x,ls.y).multiplyScalar(-t/ls.z),ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ls.x,ls.y).multiplyScalar(-t/ls.z)}getViewSize(t,e){return this.getViewBounds(t,vu,_u),e.subVectors(_u,vu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(el*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},mr=-90,gr=1,Sh=class extends tn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Un(mr,gr,t,e);s.layers=this.layers,this.add(s);let r=new Un(mr,gr,t,e);r.layers=this.layers,this.add(r);let o=new Un(mr,gr,t,e);o.layers=this.layers,this.add(o);let a=new Un(mr,gr,t,e);a.layers=this.layers,this.add(a);let c=new Un(mr,gr,t,e);c.layers=this.layers,this.add(c);let l=new Un(mr,gr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Yi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Za)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ec=class extends Zn{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Cr,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Th=class extends Tn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ec(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Yn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ee(5,5,5),r=new ln({name:"CubemapFromEquirect",uniforms:Lr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Nn,blending:fs});r.uniforms.tEquirect.value=e;let o=new bt(s,r),a=e.minFilter;return e.minFilter===Bs&&(e.minFilter=Yn),new Sh(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},bl=new k,Pm=new k,Dm=new xe,mi=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=bl.subVectors(n,e).cross(Pm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(bl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Dm.getNormalMatrix(t),s=this.coplanarPoint(bl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Is=new ji,Aa=new k,To=class{constructor(t=new mi,e=new mi,n=new mi,s=new mi,r=new mi,o=new mi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Yi){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],f=s[7],d=s[8],p=s[9],x=s[10],g=s[11],m=s[12],_=s[13],v=s[14],M=s[15];if(n[0].setComponents(c-r,f-l,g-d,M-m).normalize(),n[1].setComponents(c+r,f+l,g+d,M+m).normalize(),n[2].setComponents(c+o,f+h,g+p,M+_).normalize(),n[3].setComponents(c-o,f-h,g-p,M-_).normalize(),n[4].setComponents(c-a,f-u,g-x,M-v).normalize(),e===Yi)n[5].setComponents(c+a,f+u,g+x,M+v).normalize();else if(e===Za)n[5].setComponents(a,u,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Is.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Is.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Is)}intersectsSprite(t){return Is.center.set(0,0,0),Is.radius=.7071067811865476,Is.applyMatrix4(t.matrixWorld),this.intersectsSphere(Is)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Aa.x=s.normal.x>0?t.max.x:t.min.x,Aa.y=s.normal.y>0?t.max.y:t.min.y,Aa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Aa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function _d(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Lm(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){let p=u[f],x=u[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){let x=u[d];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Zt=class i extends be{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,f=e/c,d=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let _=m*f-o;for(let v=0;v<l;v++){let M=v*u-r;p.push(M,-_,0),x.push(0,0,1),g.push(v/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let _=0;_<a;_++){let v=_+l*m,M=_+l*(m+1),w=_+1+l*(m+1),E=_+1+l*m;d.push(v,M,E),d.push(M,w,E)}this.setIndex(d),this.setAttribute("position",new oe(p,3)),this.setAttribute("normal",new oe(x,3)),this.setAttribute("uv",new oe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Um=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Nm=`#ifdef USE_ALPHAHASH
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
#endif`,Bm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Om=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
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
#endif`,zm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vm=`#ifdef USE_BATCHING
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
#endif`,Gm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ym=`#ifdef USE_IRIDESCENCE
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
#endif`,Zm=`#ifdef USE_BUMPMAP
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
#endif`,$m=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Km=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,t0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,e0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,n0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,i0=`#define PI 3.141592653589793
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
} // validated`,s0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,r0=`vec3 transformedNormal = objectNormal;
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
#endif`,a0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,c0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,l0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,h0="gl_FragColor = linearToOutputTexel( gl_FragColor );",f0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,u0=`#ifdef USE_ENVMAP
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
#endif`,d0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,p0=`#ifdef USE_ENVMAP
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
#endif`,m0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,g0=`#ifdef USE_ENVMAP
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
#endif`,x0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,v0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_0=`#ifdef USE_FOG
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
#endif`,y0=`#ifdef USE_GRADIENTMAP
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
}`,b0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,E0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,w0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,S0=`uniform bool receiveShadow;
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
#endif`,T0=`#ifdef USE_ENVMAP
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
#endif`,A0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,R0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,C0=`BlinnPhongMaterial material;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,P0=`PhysicalMaterial material;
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
#endif`,D0=`struct PhysicalMaterial {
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
}`,L0=`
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
#endif`,U0=`#if defined( RE_IndirectDiffuse )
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
#endif`,N0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,F0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,B0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,O0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,k0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,H0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,z0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,V0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,G0=`#if defined( USE_POINTS_UV )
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
#endif`,W0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,X0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,q0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Y0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Z0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$0=`#ifdef USE_MORPHTARGETS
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
#endif`,J0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,K0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,j0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Q0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,t1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,e1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,n1=`#ifdef USE_NORMALMAP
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
#endif`,i1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,s1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,r1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,o1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,a1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,c1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,l1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,h1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,f1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,u1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,d1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,p1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,m1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,g1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,x1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,v1=`float getShadowMask() {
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
}`,_1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,M1=`#ifdef USE_SKINNING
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
#endif`,y1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,b1=`#ifdef USE_SKINNING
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
#endif`,E1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,w1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,S1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,T1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,A1=`#ifdef USE_TRANSMISSION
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
#endif`,R1=`#ifdef USE_TRANSMISSION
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
#endif`,C1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,L1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,U1=`uniform sampler2D t2D;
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
}`,N1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,F1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,B1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,O1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k1=`#include <common>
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
}`,H1=`#if DEPTH_PACKING == 3200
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
}`,z1=`#define DISTANCE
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
}`,V1=`#define DISTANCE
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
}`,G1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,W1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X1=`uniform float scale;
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
}`,q1=`uniform vec3 diffuse;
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
}`,Y1=`#include <common>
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
}`,Z1=`uniform vec3 diffuse;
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
}`,$1=`#define LAMBERT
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
}`,J1=`#define LAMBERT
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
}`,K1=`#define MATCAP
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
}`,j1=`#define MATCAP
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
}`,Q1=`#define NORMAL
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
}`,tg=`#define NORMAL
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
}`,eg=`#define PHONG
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
}`,ng=`#define PHONG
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
}`,ig=`#define STANDARD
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
}`,sg=`#define STANDARD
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
}`,rg=`#define TOON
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
}`,og=`#define TOON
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
}`,ag=`uniform float size;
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
}`,cg=`uniform vec3 diffuse;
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
}`,lg=`#include <common>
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
}`,hg=`uniform vec3 color;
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
}`,fg=`uniform float rotation;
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
}`,ug=`uniform vec3 diffuse;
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
}`,_e={alphahash_fragment:Um,alphahash_pars_fragment:Nm,alphamap_fragment:Fm,alphamap_pars_fragment:Bm,alphatest_fragment:Om,alphatest_pars_fragment:km,aomap_fragment:Hm,aomap_pars_fragment:zm,batching_pars_vertex:Vm,batching_vertex:Gm,begin_vertex:Wm,beginnormal_vertex:Xm,bsdfs:qm,iridescence_fragment:Ym,bumpmap_pars_fragment:Zm,clipping_planes_fragment:$m,clipping_planes_pars_fragment:Jm,clipping_planes_pars_vertex:Km,clipping_planes_vertex:jm,color_fragment:Qm,color_pars_fragment:t0,color_pars_vertex:e0,color_vertex:n0,common:i0,cube_uv_reflection_fragment:s0,defaultnormal_vertex:r0,displacementmap_pars_vertex:o0,displacementmap_vertex:a0,emissivemap_fragment:c0,emissivemap_pars_fragment:l0,colorspace_fragment:h0,colorspace_pars_fragment:f0,envmap_fragment:u0,envmap_common_pars_fragment:d0,envmap_pars_fragment:p0,envmap_pars_vertex:m0,envmap_physical_pars_fragment:T0,envmap_vertex:g0,fog_vertex:x0,fog_pars_vertex:v0,fog_fragment:_0,fog_pars_fragment:M0,gradientmap_pars_fragment:y0,lightmap_pars_fragment:b0,lights_lambert_fragment:E0,lights_lambert_pars_fragment:w0,lights_pars_begin:S0,lights_toon_fragment:A0,lights_toon_pars_fragment:R0,lights_phong_fragment:C0,lights_phong_pars_fragment:I0,lights_physical_fragment:P0,lights_physical_pars_fragment:D0,lights_fragment_begin:L0,lights_fragment_maps:U0,lights_fragment_end:N0,logdepthbuf_fragment:F0,logdepthbuf_pars_fragment:B0,logdepthbuf_pars_vertex:O0,logdepthbuf_vertex:k0,map_fragment:H0,map_pars_fragment:z0,map_particle_fragment:V0,map_particle_pars_fragment:G0,metalnessmap_fragment:W0,metalnessmap_pars_fragment:X0,morphinstance_vertex:q0,morphcolor_vertex:Y0,morphnormal_vertex:Z0,morphtarget_pars_vertex:$0,morphtarget_vertex:J0,normal_fragment_begin:K0,normal_fragment_maps:j0,normal_pars_fragment:Q0,normal_pars_vertex:t1,normal_vertex:e1,normalmap_pars_fragment:n1,clearcoat_normal_fragment_begin:i1,clearcoat_normal_fragment_maps:s1,clearcoat_pars_fragment:r1,iridescence_pars_fragment:o1,opaque_fragment:a1,packing:c1,premultiplied_alpha_fragment:l1,project_vertex:h1,dithering_fragment:f1,dithering_pars_fragment:u1,roughnessmap_fragment:d1,roughnessmap_pars_fragment:p1,shadowmap_pars_fragment:m1,shadowmap_pars_vertex:g1,shadowmap_vertex:x1,shadowmask_pars_fragment:v1,skinbase_vertex:_1,skinning_pars_vertex:M1,skinning_vertex:y1,skinnormal_vertex:b1,specularmap_fragment:E1,specularmap_pars_fragment:w1,tonemapping_fragment:S1,tonemapping_pars_fragment:T1,transmission_fragment:A1,transmission_pars_fragment:R1,uv_pars_fragment:C1,uv_pars_vertex:I1,uv_vertex:P1,worldpos_vertex:D1,background_vert:L1,background_frag:U1,backgroundCube_vert:N1,backgroundCube_frag:F1,cube_vert:B1,cube_frag:O1,depth_vert:k1,depth_frag:H1,distanceRGBA_vert:z1,distanceRGBA_frag:V1,equirect_vert:G1,equirect_frag:W1,linedashed_vert:X1,linedashed_frag:q1,meshbasic_vert:Y1,meshbasic_frag:Z1,meshlambert_vert:$1,meshlambert_frag:J1,meshmatcap_vert:K1,meshmatcap_frag:j1,meshnormal_vert:Q1,meshnormal_frag:tg,meshphong_vert:eg,meshphong_frag:ng,meshphysical_vert:ig,meshphysical_frag:sg,meshtoon_vert:rg,meshtoon_frag:og,points_vert:ag,points_frag:cg,shadow_vert:lg,shadow_frag:hg,sprite_vert:fg,sprite_frag:ug},Ut={common:{diffuse:{value:new At(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xe}},envmap:{envMap:{value:null},envMapRotation:{value:new xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xe},normalScale:{value:new Vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new At(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new At(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0},uvTransform:{value:new xe}},sprite:{diffuse:{value:new At(16777215)},opacity:{value:1},center:{value:new Vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}}},bi={basic:{uniforms:Wn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:_e.meshbasic_vert,fragmentShader:_e.meshbasic_frag},lambert:{uniforms:Wn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new At(0)}}]),vertexShader:_e.meshlambert_vert,fragmentShader:_e.meshlambert_frag},phong:{uniforms:Wn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new At(0)},specular:{value:new At(1118481)},shininess:{value:30}}]),vertexShader:_e.meshphong_vert,fragmentShader:_e.meshphong_frag},standard:{uniforms:Wn([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new At(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag},toon:{uniforms:Wn([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new At(0)}}]),vertexShader:_e.meshtoon_vert,fragmentShader:_e.meshtoon_frag},matcap:{uniforms:Wn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:_e.meshmatcap_vert,fragmentShader:_e.meshmatcap_frag},points:{uniforms:Wn([Ut.points,Ut.fog]),vertexShader:_e.points_vert,fragmentShader:_e.points_frag},dashed:{uniforms:Wn([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_e.linedashed_vert,fragmentShader:_e.linedashed_frag},depth:{uniforms:Wn([Ut.common,Ut.displacementmap]),vertexShader:_e.depth_vert,fragmentShader:_e.depth_frag},normal:{uniforms:Wn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:_e.meshnormal_vert,fragmentShader:_e.meshnormal_frag},sprite:{uniforms:Wn([Ut.sprite,Ut.fog]),vertexShader:_e.sprite_vert,fragmentShader:_e.sprite_frag},background:{uniforms:{uvTransform:{value:new xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_e.background_vert,fragmentShader:_e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xe}},vertexShader:_e.backgroundCube_vert,fragmentShader:_e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_e.cube_vert,fragmentShader:_e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_e.equirect_vert,fragmentShader:_e.equirect_frag},distanceRGBA:{uniforms:Wn([Ut.common,Ut.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_e.distanceRGBA_vert,fragmentShader:_e.distanceRGBA_frag},shadow:{uniforms:Wn([Ut.lights,Ut.fog,{color:{value:new At(0)},opacity:{value:1}}]),vertexShader:_e.shadow_vert,fragmentShader:_e.shadow_frag}};bi.physical={uniforms:Wn([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xe},clearcoatNormalScale:{value:new Vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xe},sheen:{value:0},sheenColor:{value:new At(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xe},transmissionSamplerSize:{value:new Vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xe},attenuationDistance:{value:0},attenuationColor:{value:new At(0)},specularColor:{value:new At(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xe},anisotropyVector:{value:new Vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xe}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag};var Ra={r:0,b:0,g:0},Ps=new ti,dg=new ye;function pg(i,t,e,n,s,r,o){let a=new At(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function p(_){let v=_.isScene===!0?_.background:null;return v&&v.isTexture&&(v=(_.backgroundBlurriness>0?e:t).get(v)),v}function x(_){let v=!1,M=p(_);M===null?m(a,c):M&&M.isColor&&(m(M,1),v=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(_,v){let M=p(v);M&&(M.isCubeTexture||M.mapping===Ec)?(h===void 0&&(h=new bt(new Ee(1,1,1),new ln({name:"BackgroundCubeMaterial",uniforms:Lr(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,fragmentShader:bi.backgroundCube.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,E,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ps.copy(v.backgroundRotation),Ps.x*=-1,Ps.y*=-1,Ps.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ps.y*=-1,Ps.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(dg.makeRotationFromEuler(Ps)),h.material.toneMapped=Ce.getTransfer(M.colorSpace)!==ze,(u!==M||f!==M.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=M,f=M.version,d=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new bt(new Zt(2,2),new ln({name:"BackgroundMaterial",uniforms:Lr(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.background.fragmentShader,side:Ri,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Ce.getTransfer(M.colorSpace)!==ze,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||f!==M.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=M,f=M.version,d=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function m(_,v){_.getRGB(Ra,vd(i)),n.buffers.color.setClear(Ra.r,Ra.g,Ra.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(_,v=1){a.set(_),c=v,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,m(a,c)},render:x,addToRenderList:g}}function mg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(b,L,K,V,et){let X=!1,W=u(V,K,L);r!==W&&(r=W,l(r.object)),X=d(b,V,K,et),X&&p(b,V,K,et),et!==null&&t.update(et,i.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,M(b,L,K,V),et!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(et).buffer))}function c(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function u(b,L,K){let V=K.wireframe===!0,et=n[b.id];et===void 0&&(et={},n[b.id]=et);let X=et[L.id];X===void 0&&(X={},et[L.id]=X);let W=X[V];return W===void 0&&(W=f(c()),X[V]=W),W}function f(b){let L=[],K=[],V=[];for(let et=0;et<e;et++)L[et]=0,K[et]=0,V[et]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:K,attributeDivisors:V,object:b,attributes:{},index:null}}function d(b,L,K,V){let et=r.attributes,X=L.attributes,W=0,ft=K.getAttributes();for(let st in ft)if(ft[st].location>=0){let St=et[st],at=X[st];if(at===void 0&&(st==="instanceMatrix"&&b.instanceMatrix&&(at=b.instanceMatrix),st==="instanceColor"&&b.instanceColor&&(at=b.instanceColor)),St===void 0||St.attribute!==at||at&&St.data!==at.data)return!0;W++}return r.attributesNum!==W||r.index!==V}function p(b,L,K,V){let et={},X=L.attributes,W=0,ft=K.getAttributes();for(let st in ft)if(ft[st].location>=0){let St=X[st];St===void 0&&(st==="instanceMatrix"&&b.instanceMatrix&&(St=b.instanceMatrix),st==="instanceColor"&&b.instanceColor&&(St=b.instanceColor));let at={};at.attribute=St,St&&St.data&&(at.data=St.data),et[st]=at,W++}r.attributes=et,r.attributesNum=W,r.index=V}function x(){let b=r.newAttributes;for(let L=0,K=b.length;L<K;L++)b[L]=0}function g(b){m(b,0)}function m(b,L){let K=r.newAttributes,V=r.enabledAttributes,et=r.attributeDivisors;K[b]=1,V[b]===0&&(i.enableVertexAttribArray(b),V[b]=1),et[b]!==L&&(i.vertexAttribDivisor(b,L),et[b]=L)}function _(){let b=r.newAttributes,L=r.enabledAttributes;for(let K=0,V=L.length;K<V;K++)L[K]!==b[K]&&(i.disableVertexAttribArray(K),L[K]=0)}function v(b,L,K,V,et,X,W){W===!0?i.vertexAttribIPointer(b,L,K,et,X):i.vertexAttribPointer(b,L,K,V,et,X)}function M(b,L,K,V){x();let et=V.attributes,X=K.getAttributes(),W=L.defaultAttributeValues;for(let ft in X){let st=X[ft];if(st.location>=0){let Mt=et[ft];if(Mt===void 0&&(ft==="instanceMatrix"&&b.instanceMatrix&&(Mt=b.instanceMatrix),ft==="instanceColor"&&b.instanceColor&&(Mt=b.instanceColor)),Mt!==void 0){let St=Mt.normalized,at=Mt.itemSize,pt=t.get(Mt);if(pt===void 0)continue;let Et=pt.buffer,nt=pt.type,it=pt.bytesPerElement,q=nt===i.INT||nt===i.UNSIGNED_INT||Mt.gpuType===af;if(Mt.isInterleavedBufferAttribute){let tt=Mt.data,C=tt.stride,O=Mt.offset;if(tt.isInstancedInterleavedBuffer){for(let G=0;G<st.locationSize;G++)m(st.location+G,tt.meshPerAttribute);b.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let G=0;G<st.locationSize;G++)g(st.location+G);i.bindBuffer(i.ARRAY_BUFFER,Et);for(let G=0;G<st.locationSize;G++)v(st.location+G,at/st.locationSize,nt,St,C*it,(O+at/st.locationSize*G)*it,q)}else{if(Mt.isInstancedBufferAttribute){for(let tt=0;tt<st.locationSize;tt++)m(st.location+tt,Mt.meshPerAttribute);b.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let tt=0;tt<st.locationSize;tt++)g(st.location+tt);i.bindBuffer(i.ARRAY_BUFFER,Et);for(let tt=0;tt<st.locationSize;tt++)v(st.location+tt,at/st.locationSize,nt,St,at*it,at/st.locationSize*tt*it,q)}}else if(W!==void 0){let St=W[ft];if(St!==void 0)switch(St.length){case 2:i.vertexAttrib2fv(st.location,St);break;case 3:i.vertexAttrib3fv(st.location,St);break;case 4:i.vertexAttrib4fv(st.location,St);break;default:i.vertexAttrib1fv(st.location,St)}}}}_()}function w(){U();for(let b in n){let L=n[b];for(let K in L){let V=L[K];for(let et in V)h(V[et].object),delete V[et];delete L[K]}delete n[b]}}function E(b){if(n[b.id]===void 0)return;let L=n[b.id];for(let K in L){let V=L[K];for(let et in V)h(V[et].object),delete V[et];delete L[K]}delete n[b.id]}function A(b){for(let L in n){let K=n[L];if(K[b.id]===void 0)continue;let V=K[b.id];for(let et in V)h(V[et].object),delete V[et];delete K[b.id]}}function U(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:U,resetDefaultState:S,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function gg(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let p=0;p<u;p++)d+=h[p];e.update(d,n,1)}function c(l,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<l.length;p++)o(l[p],h[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let p=0;for(let x=0;x<u;x++)p+=h[x]*f[x];e.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function xg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==gi&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let U=A===Ii&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==$i&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Si&&!U)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=p>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:M,vertexTextures:w,maxSamples:E}}function vg(i){let t=this,e=null,n=0,s=!1,r=!1,o=new mi,a=new xe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):l();else{let _=r?0:n,v=_*4,M=m.clippingState||null;c.value=M,M=h(p,f,v,d);for(let w=0;w!==v;++w)M[w]=e[w];m.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,p){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=c.value,p!==!0||g===null){let m=d+x*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let v=0,M=d;v!==x;++v,M+=4)o.copy(u[v]).applyMatrix4(_,a),o.normal.toArray(g,M),g[M+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function _g(i){let t=new WeakMap;function e(o,a){return a===Xl?o.mapping=Cr:a===ql&&(o.mapping=Ir),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Xl||a===ql)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Th(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var nc=class extends Ur{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},wr=4,Mu=[.125,.215,.35,.446,.526,.582],Ns=20,El=new nc,yu=new At,wl=null,Sl=0,Tl=0,Al=!1,Ls=(1+Math.sqrt(5))/2,xr=1/Ls,bu=[new k(-Ls,xr,0),new k(Ls,xr,0),new k(-xr,0,Ls),new k(xr,0,Ls),new k(0,Ls,-xr),new k(0,Ls,xr),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],ic=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){wl=this._renderer.getRenderTarget(),Sl=this._renderer.getActiveCubeFace(),Tl=this._renderer.getActiveMipmapLevel(),Al=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Su(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(wl,Sl,Tl),this._renderer.xr.enabled=Al,t.scissorTest=!1,Ca(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Cr||t.mapping===Ir?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),wl=this._renderer.getRenderTarget(),Sl=this._renderer.getActiveCubeFace(),Tl=this._renderer.getActiveMipmapLevel(),Al=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Yn,minFilter:Yn,generateMipmaps:!1,type:Ii,format:gi,colorSpace:ps,depthBuffer:!1},s=Eu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Eu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Mg(r)),this._blurMaterial=yg(r,t,e)}return s}_compileMaterial(t){let e=new bt(this._lodPlanes[0],t);this._renderer.compile(e,El)}_sceneToCubeUV(t,e,n,s){let a=new Un(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(yu),h.toneMapping=Ai,h.autoClear=!1;let d=new he({name:"PMREM.Background",side:Nn,depthWrite:!1,depthTest:!1}),p=new bt(new Ee,d),x=!1,g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,x=!0):(d.color.copy(yu),x=!0);for(let m=0;m<6;m++){let _=m%3;_===0?(a.up.set(0,c[m],0),a.lookAt(l[m],0,0)):_===1?(a.up.set(0,0,c[m]),a.lookAt(0,l[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,l[m]));let v=this._cubeSize;Ca(s,_*v,m>2?v:0,v,v),h.setRenderTarget(s),x&&h.render(p,a),h.render(t,a)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Cr||t.mapping===Ir;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Su()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new bt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Ca(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,El)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=bu[(s-r-1)%bu.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new bt(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ns-1),x=r/p,g=isFinite(r)?1+Math.floor(h*x):Ns;g>Ns&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ns}`);let m=[],_=0;for(let A=0;A<Ns;++A){let U=A/x,S=Math.exp(-U*U/2);m.push(S),A===0?_+=S:A<g&&(_+=2*S)}for(let A=0;A<m.length;A++)m[A]=m[A]/_;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:v}=this;f.dTheta.value=p,f.mipInt.value=v-n;let M=this._sizeLods[s],w=3*M*(s>v-wr?s-v+wr:0),E=4*(this._cubeSize-M);Ca(e,w,E,3*M,2*M),c.setRenderTarget(e),c.render(u,El)}};function Mg(i){let t=[],e=[],n=[],s=i,r=i-wr+1+Mu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-wr?c=Mu[o-i+wr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,p=6,x=3,g=2,m=1,_=new Float32Array(x*p*d),v=new Float32Array(g*p*d),M=new Float32Array(m*p*d);for(let E=0;E<d;E++){let A=E%3*2/3-1,U=E>2?0:-1,S=[A,U,0,A+2/3,U,0,A+2/3,U+1,0,A,U,0,A+2/3,U+1,0,A,U+1,0];_.set(S,x*p*E),v.set(f,g*p*E);let b=[E,E,E,E,E,E];M.set(b,m*p*E)}let w=new be;w.setAttribute("position",new Ze(_,x)),w.setAttribute("uv",new Ze(v,g)),w.setAttribute("faceIndex",new Ze(M,m)),t.push(w),s>wr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Eu(i,t,e){let n=new Tn(i,t,e);return n.texture.mapping=Ec,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ca(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function yg(i,t,e){let n=new Float32Array(Ns),s=new k(0,1,0);return new ln({name:"SphericalGaussianBlur",defines:{n:Ns,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:mf(),fragmentShader:`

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
		`,blending:fs,depthTest:!1,depthWrite:!1})}function wu(){return new ln({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:mf(),fragmentShader:`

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
		`,blending:fs,depthTest:!1,depthWrite:!1})}function Su(){return new ln({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:mf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:fs,depthTest:!1,depthWrite:!1})}function mf(){return`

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
	`}function bg(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Xl||c===ql,h=c===Cr||c===Ir;if(l||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new ic(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new ic(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Eg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&xo("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function wg(i,t,e,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let p in f.attributes)t.remove(f.attributes[p]);for(let p in f.morphAttributes){let x=f.morphAttributes[p];for(let g=0,m=x.length;g<m;g++)t.remove(x[g])}f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(u){let f=u.attributes;for(let p in f)t.update(f[p],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let p in d){let x=d[p];for(let g=0,m=x.length;g<m;g++)t.update(x[g],i.ARRAY_BUFFER)}}function l(u){let f=[],d=u.index,p=u.attributes.position,x=0;if(d!==null){let _=d.array;x=d.version;for(let v=0,M=_.length;v<M;v+=3){let w=_[v+0],E=_[v+1],A=_[v+2];f.push(w,E,E,A,A,w)}}else if(p!==void 0){let _=p.array;x=p.version;for(let v=0,M=_.length/3-1;v<M;v+=3){let w=v+0,E=v+1,A=v+2;f.push(w,E,E,A,A,w)}}else return;let g=new(gd(f)?tc:Qa)(f,1);g.version=x;let m=r.get(u);m&&t.remove(m),r.set(u,g)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Sg(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function l(f,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,f*o,p),e.update(d,n,p))}function h(f,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];e.update(g,n,1)}function u(f,d,p,x){if(p===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<f.length;m++)l(f[m]/o,d[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,p);let m=0;for(let _=0;_<p;_++)m+=d[_]*x[_];e.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Tg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Ag(i,t,e){let n=new WeakMap,s=new Ge;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let S=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],v=0;d===!0&&(v=1),p===!0&&(v=2),x===!0&&(v=3);let M=a.attributes.position.count*v,w=1;M>t.maxTextureSize&&(w=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let E=new Float32Array(M*w*4*u),A=new Ka(E,M,w,u);A.type=Si,A.needsUpdate=!0;let U=v*4;for(let b=0;b<u;b++){let L=g[b],K=m[b],V=_[b],et=M*w*4*b;for(let X=0;X<L.count;X++){let W=X*U;d===!0&&(s.fromBufferAttribute(L,X),E[et+W+0]=s.x,E[et+W+1]=s.y,E[et+W+2]=s.z,E[et+W+3]=0),p===!0&&(s.fromBufferAttribute(K,X),E[et+W+4]=s.x,E[et+W+5]=s.y,E[et+W+6]=s.z,E[et+W+7]=0),x===!0&&(s.fromBufferAttribute(V,X),E[et+W+8]=s.x,E[et+W+9]=s.y,E[et+W+10]=s.z,E[et+W+11]=V.itemSize===4?s.w:1)}}f={count:u,texture:A,size:new Vt(M,w)},n.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let p=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Rg(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Nr=class extends Zn{constructor(t,e,n,s,r,o,a,c,l,h=Sr){if(h!==Sr&&h!==Dr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Sr&&(n=Ji),n===void 0&&h===Dr&&(n=Pr),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Sn,this.minFilter=c!==void 0?c:Sn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Md=new Zn,Tu=new Nr(1,1),yd=new Ka,bd=new wh,Ed=new ec,Au=[],Ru=[],Cu=new Float32Array(16),Iu=new Float32Array(9),Pu=new Float32Array(4);function Or(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Au[s];if(r===void 0&&(r=new Float32Array(s),Au[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function _n(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Mn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Sc(i,t){let e=Ru[t];e===void 0&&(e=new Int32Array(t),Ru[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Cg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Ig(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_n(e,t))return;i.uniform2fv(this.addr,t),Mn(e,t)}}function Pg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(_n(e,t))return;i.uniform3fv(this.addr,t),Mn(e,t)}}function Dg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_n(e,t))return;i.uniform4fv(this.addr,t),Mn(e,t)}}function Lg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(_n(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Mn(e,t)}else{if(_n(e,n))return;Pu.set(n),i.uniformMatrix2fv(this.addr,!1,Pu),Mn(e,n)}}function Ug(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(_n(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Mn(e,t)}else{if(_n(e,n))return;Iu.set(n),i.uniformMatrix3fv(this.addr,!1,Iu),Mn(e,n)}}function Ng(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(_n(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Mn(e,t)}else{if(_n(e,n))return;Cu.set(n),i.uniformMatrix4fv(this.addr,!1,Cu),Mn(e,n)}}function Fg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Bg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_n(e,t))return;i.uniform2iv(this.addr,t),Mn(e,t)}}function Og(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_n(e,t))return;i.uniform3iv(this.addr,t),Mn(e,t)}}function kg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_n(e,t))return;i.uniform4iv(this.addr,t),Mn(e,t)}}function Hg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function zg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_n(e,t))return;i.uniform2uiv(this.addr,t),Mn(e,t)}}function Vg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_n(e,t))return;i.uniform3uiv(this.addr,t),Mn(e,t)}}function Gg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_n(e,t))return;i.uniform4uiv(this.addr,t),Mn(e,t)}}function Wg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Tu.compareFunction=md,r=Tu):r=Md,e.setTexture2D(t||r,s)}function Xg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||bd,s)}function qg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Ed,s)}function Yg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||yd,s)}function Zg(i){switch(i){case 5126:return Cg;case 35664:return Ig;case 35665:return Pg;case 35666:return Dg;case 35674:return Lg;case 35675:return Ug;case 35676:return Ng;case 5124:case 35670:return Fg;case 35667:case 35671:return Bg;case 35668:case 35672:return Og;case 35669:case 35673:return kg;case 5125:return Hg;case 36294:return zg;case 36295:return Vg;case 36296:return Gg;case 35678:case 36198:case 36298:case 36306:case 35682:return Wg;case 35679:case 36299:case 36307:return Xg;case 35680:case 36300:case 36308:case 36293:return qg;case 36289:case 36303:case 36311:case 36292:return Yg}}function $g(i,t){i.uniform1fv(this.addr,t)}function Jg(i,t){let e=Or(t,this.size,2);i.uniform2fv(this.addr,e)}function Kg(i,t){let e=Or(t,this.size,3);i.uniform3fv(this.addr,e)}function jg(i,t){let e=Or(t,this.size,4);i.uniform4fv(this.addr,e)}function Qg(i,t){let e=Or(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function tx(i,t){let e=Or(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function ex(i,t){let e=Or(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function nx(i,t){i.uniform1iv(this.addr,t)}function ix(i,t){i.uniform2iv(this.addr,t)}function sx(i,t){i.uniform3iv(this.addr,t)}function rx(i,t){i.uniform4iv(this.addr,t)}function ox(i,t){i.uniform1uiv(this.addr,t)}function ax(i,t){i.uniform2uiv(this.addr,t)}function cx(i,t){i.uniform3uiv(this.addr,t)}function lx(i,t){i.uniform4uiv(this.addr,t)}function hx(i,t,e){let n=this.cache,s=t.length,r=Sc(e,s);_n(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Md,r[o])}function fx(i,t,e){let n=this.cache,s=t.length,r=Sc(e,s);_n(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||bd,r[o])}function ux(i,t,e){let n=this.cache,s=t.length,r=Sc(e,s);_n(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Ed,r[o])}function dx(i,t,e){let n=this.cache,s=t.length,r=Sc(e,s);_n(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||yd,r[o])}function px(i){switch(i){case 5126:return $g;case 35664:return Jg;case 35665:return Kg;case 35666:return jg;case 35674:return Qg;case 35675:return tx;case 35676:return ex;case 5124:case 35670:return nx;case 35667:case 35671:return ix;case 35668:case 35672:return sx;case 35669:case 35673:return rx;case 5125:return ox;case 36294:return ax;case 36295:return cx;case 36296:return lx;case 35678:case 36198:case 36298:case 36306:case 35682:return hx;case 35679:case 36299:case 36307:return fx;case 35680:case 36300:case 36308:case 36293:return ux;case 36289:case 36303:case 36311:case 36292:return dx}}var Ah=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Zg(e.type)}},Rh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=px(e.type)}},Ch=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Rl=/(\w+)(\])?(\[|\.)?/g;function Du(i,t){i.seq.push(t),i.map[t.id]=t}function mx(i,t,e){let n=i.name,s=n.length;for(Rl.lastIndex=0;;){let r=Rl.exec(n),o=Rl.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Du(e,l===void 0?new Ah(a,i,t):new Rh(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Ch(a),Du(e,u)),e=u}}}var Ar=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);mx(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Lu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var gx=37297,xx=0;function vx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Uu=new xe;function _x(i){Ce._getMatrix(Uu,Ce.workingColorSpace,i);let t=`mat3( ${Uu.elements.map(e=>e.toFixed(4))} )`;switch(Ce.getTransfer(i)){case wc:return[t,"LinearTransferOETF"];case ze:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Nu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+vx(i.getShaderSource(t),o)}else return s}function Mx(i,t){let e=_x(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function yx(i,t){let e;switch(t){case Yp:e="Linear";break;case Zp:e="Reinhard";break;case $p:e="Cineon";break;case Jp:e="ACESFilmic";break;case jp:e="AgX";break;case Qp:e="Neutral";break;case Kp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ia=new k;function bx(){Ce.getLuminanceCoefficients(Ia);let i=Ia.x.toFixed(4),t=Ia.y.toFixed(4),e=Ia.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ex(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vo).join(`
`)}function wx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Sx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function vo(i){return i!==""}function Fu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Bu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Tx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ih(i){return i.replace(Tx,Rx)}var Ax=new Map;function Rx(i,t){let e=_e[t];if(e===void 0){let n=Ax.get(t);if(n!==void 0)e=_e[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ih(e)}var Cx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ou(i){return i.replace(Cx,Ix)}function Ix(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ku(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Px(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===sd?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===rf?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===qi&&(t="SHADOWMAP_TYPE_VSM"),t}function Dx(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Cr:case Ir:t="ENVMAP_TYPE_CUBE";break;case Ec:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Lx(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ir&&(t="ENVMAP_MODE_REFRACTION"),t}function Ux(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case of:t="ENVMAP_BLENDING_MULTIPLY";break;case Xp:t="ENVMAP_BLENDING_MIX";break;case qp:t="ENVMAP_BLENDING_ADD";break}return t}function Nx(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Fx(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Px(e),l=Dx(e),h=Lx(e),u=Ux(e),f=Nx(e),d=Ex(e),p=wx(r),x=s.createProgram(),g,m,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(vo).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(vo).join(`
`),m.length>0&&(m+=`
`)):(g=[ku(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vo).join(`
`),m=[ku(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ai?"#define TONE_MAPPING":"",e.toneMapping!==Ai?_e.tonemapping_pars_fragment:"",e.toneMapping!==Ai?yx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",_e.colorspace_pars_fragment,Mx("linearToOutputTexel",e.outputColorSpace),bx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(vo).join(`
`)),o=Ih(o),o=Fu(o,e),o=Bu(o,e),a=Ih(a),a=Fu(a,e),a=Bu(a,e),o=Ou(o),a=Ou(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Ya?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ya?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=_+g+o,M=_+m+a,w=Lu(s,s.VERTEX_SHADER,v),E=Lu(s,s.FRAGMENT_SHADER,M);s.attachShader(x,w),s.attachShader(x,E),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(L){if(i.debug.checkShaderErrors){let K=s.getProgramInfoLog(x).trim(),V=s.getShaderInfoLog(w).trim(),et=s.getShaderInfoLog(E).trim(),X=!0,W=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,w,E);else{let ft=Nu(s,w,"vertex"),st=Nu(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+K+`
`+ft+`
`+st)}else K!==""?console.warn("THREE.WebGLProgram: Program Info Log:",K):(V===""||et==="")&&(W=!1);W&&(L.diagnostics={runnable:X,programLog:K,vertexShader:{log:V,prefix:g},fragmentShader:{log:et,prefix:m}})}s.deleteShader(w),s.deleteShader(E),U=new Ar(s,x),S=Sx(s,x)}let U;this.getUniforms=function(){return U===void 0&&A(this),U};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(x,gx)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=xx++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=E,this}var Bx=0,Ph=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Dh(t),e.set(t,n)),n}},Dh=class{constructor(t){this.id=Bx++,this.code=t,this.usedTimes=0}};function Ox(i,t,e,n,s,r,o){let a=new ja,c=new Ph,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return l.add(S),S===0?"uv":`uv${S}`}function g(S,b,L,K,V){let et=K.fog,X=V.geometry,W=S.isMeshStandardMaterial?K.environment:null,ft=(S.isMeshStandardMaterial?e:t).get(S.envMap||W),st=ft&&ft.mapping===Ec?ft.image.height:null,Mt=p[S.type];S.precision!==null&&(d=s.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let St=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,at=St!==void 0?St.length:0,pt=0;X.morphAttributes.position!==void 0&&(pt=1),X.morphAttributes.normal!==void 0&&(pt=2),X.morphAttributes.color!==void 0&&(pt=3);let Et,nt,it,q;if(Mt){let Ie=bi[Mt];Et=Ie.vertexShader,nt=Ie.fragmentShader}else Et=S.vertexShader,nt=S.fragmentShader,c.update(S),it=c.getVertexShaderID(S),q=c.getFragmentShaderID(S);let tt=i.getRenderTarget(),C=i.state.buffers.depth.getReversed(),O=V.isInstancedMesh===!0,G=V.isBatchedMesh===!0,N=!!S.map,D=!!S.matcap,z=!!ft,R=!!S.aoMap,ht=!!S.lightMap,ot=!!S.bumpMap,yt=!!S.normalMap,wt=!!S.displacementMap,Jt=!!S.emissiveMap,Dt=!!S.metalnessMap,F=!!S.roughnessMap,T=S.anisotropy>0,Q=S.clearcoat>0,ut=S.dispersion>0,vt=S.iridescence>0,dt=S.sheen>0,qt=S.transmission>0,Rt=T&&!!S.anisotropyMap,Ot=Q&&!!S.clearcoatMap,Nt=Q&&!!S.clearcoatNormalMap,gt=Q&&!!S.clearcoatRoughnessMap,Ct=vt&&!!S.iridescenceMap,Ht=vt&&!!S.iridescenceThicknessMap,Bt=dt&&!!S.sheenColorMap,kt=dt&&!!S.sheenRoughnessMap,Kt=!!S.specularMap,ne=!!S.specularColorMap,Pe=!!S.specularIntensityMap,$=qt&&!!S.transmissionMap,It=qt&&!!S.thicknessMap,lt=!!S.gradientMap,mt=!!S.alphaMap,Lt=S.alphaTest>0,Pt=!!S.alphaHash,se=!!S.extensions,qe=Ai;S.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(qe=i.toneMapping);let bn={shaderID:Mt,shaderType:S.type,shaderName:S.name,vertexShader:Et,fragmentShader:nt,defines:S.defines,customVertexShaderID:it,customFragmentShaderID:q,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:G,batchingColor:G&&V._colorsTexture!==null,instancing:O,instancingColor:O&&V.instanceColor!==null,instancingMorph:O&&V.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:tt===null?i.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:ps,alphaToCoverage:!!S.alphaToCoverage,map:N,matcap:D,envMap:z,envMapMode:z&&ft.mapping,envMapCubeUVHeight:st,aoMap:R,lightMap:ht,bumpMap:ot,normalMap:yt,displacementMap:f&&wt,emissiveMap:Jt,normalMapObjectSpace:yt&&S.normalMapType===nm,normalMapTangentSpace:yt&&S.normalMapType===pf,metalnessMap:Dt,roughnessMap:F,anisotropy:T,anisotropyMap:Rt,clearcoat:Q,clearcoatMap:Ot,clearcoatNormalMap:Nt,clearcoatRoughnessMap:gt,dispersion:ut,iridescence:vt,iridescenceMap:Ct,iridescenceThicknessMap:Ht,sheen:dt,sheenColorMap:Bt,sheenRoughnessMap:kt,specularMap:Kt,specularColorMap:ne,specularIntensityMap:Pe,transmission:qt,transmissionMap:$,thicknessMap:It,gradientMap:lt,opaque:S.transparent===!1&&S.blending===Ti&&S.alphaToCoverage===!1,alphaMap:mt,alphaTest:Lt,alphaHash:Pt,combine:S.combine,mapUv:N&&x(S.map.channel),aoMapUv:R&&x(S.aoMap.channel),lightMapUv:ht&&x(S.lightMap.channel),bumpMapUv:ot&&x(S.bumpMap.channel),normalMapUv:yt&&x(S.normalMap.channel),displacementMapUv:wt&&x(S.displacementMap.channel),emissiveMapUv:Jt&&x(S.emissiveMap.channel),metalnessMapUv:Dt&&x(S.metalnessMap.channel),roughnessMapUv:F&&x(S.roughnessMap.channel),anisotropyMapUv:Rt&&x(S.anisotropyMap.channel),clearcoatMapUv:Ot&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:Nt&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:gt&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ct&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:Ht&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Bt&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:kt&&x(S.sheenRoughnessMap.channel),specularMapUv:Kt&&x(S.specularMap.channel),specularColorMapUv:ne&&x(S.specularColorMap.channel),specularIntensityMapUv:Pe&&x(S.specularIntensityMap.channel),transmissionMapUv:$&&x(S.transmissionMap.channel),thicknessMapUv:It&&x(S.thicknessMap.channel),alphaMapUv:mt&&x(S.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(yt||T),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!X.attributes.uv&&(N||mt),fog:!!et,useFog:S.fog===!0,fogExp2:!!et&&et.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:C,skinning:V.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:pt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:qe,decodeVideoTexture:N&&S.map.isVideoTexture===!0&&Ce.getTransfer(S.map.colorSpace)===ze,decodeVideoTextureEmissive:Jt&&S.emissiveMap.isVideoTexture===!0&&Ce.getTransfer(S.emissiveMap.colorSpace)===ze,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===ae,flipSided:S.side===Nn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:se&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(se&&S.extensions.multiDraw===!0||G)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return bn.vertexUv1s=l.has(1),bn.vertexUv2s=l.has(2),bn.vertexUv3s=l.has(3),l.clear(),bn}function m(S){let b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(let L in S.defines)b.push(L),b.push(S.defines[L]);return S.isRawShaderMaterial===!1&&(_(b,S),v(b,S),b.push(i.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function _(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function v(S,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),S.push(a.mask)}function M(S){let b=p[S.type],L;if(b){let K=bi[b];L=Rm.clone(K.uniforms)}else L=S.uniforms;return L}function w(S,b){let L;for(let K=0,V=h.length;K<V;K++){let et=h[K];if(et.cacheKey===b){L=et,++L.usedTimes;break}}return L===void 0&&(L=new Fx(i,b,S,r),h.push(L)),L}function E(S){if(--S.usedTimes===0){let b=h.indexOf(S);h[b]=h[h.length-1],h.pop(),S.destroy()}}function A(S){c.remove(S)}function U(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:M,acquireProgram:w,releaseProgram:E,releaseShaderCache:A,programs:h,dispose:U}}function kx(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Hx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Hu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function zu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,d,p,x,g){let m=i[t];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:p,renderOrder:u.renderOrder,z:x,group:g},i[t]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=x,m.group=g),t++,m}function a(u,f,d,p,x,g){let m=o(u,f,d,p,x,g);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):e.push(m)}function c(u,f,d,p,x,g){let m=o(u,f,d,p,x,g);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):e.unshift(m)}function l(u,f){e.length>1&&e.sort(u||Hx),n.length>1&&n.sort(f||Hu),s.length>1&&s.sort(f||Hu)}function h(){for(let u=t,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function zx(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new zu,i.set(n,[o])):s>=r.length?(o=new zu,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Vx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new k,color:new At};break;case"SpotLight":e={position:new k,direction:new k,color:new At,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new At,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new At,groundColor:new At};break;case"RectAreaLight":e={color:new At,position:new k,halfWidth:new k,halfHeight:new k};break}return i[t.id]=e,e}}}function Gx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Wx=0;function Xx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function qx(i){let t=new Vx,e=Gx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new k);let s=new k,r=new ye,o=new ye;function a(l){let h=0,u=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,p=0,x=0,g=0,m=0,_=0,v=0,M=0,w=0,E=0,A=0;l.sort(Xx);for(let S=0,b=l.length;S<b;S++){let L=l[S],K=L.color,V=L.intensity,et=L.distance,X=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=K.r*V,u+=K.g*V,f+=K.b*V;else if(L.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(L.sh.coefficients[W],V);A++}else if(L.isDirectionalLight){let W=t.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let ft=L.shadow,st=e.get(L);st.shadowIntensity=ft.intensity,st.shadowBias=ft.bias,st.shadowNormalBias=ft.normalBias,st.shadowRadius=ft.radius,st.shadowMapSize=ft.mapSize,n.directionalShadow[d]=st,n.directionalShadowMap[d]=X,n.directionalShadowMatrix[d]=L.shadow.matrix,_++}n.directional[d]=W,d++}else if(L.isSpotLight){let W=t.get(L);W.position.setFromMatrixPosition(L.matrixWorld),W.color.copy(K).multiplyScalar(V),W.distance=et,W.coneCos=Math.cos(L.angle),W.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),W.decay=L.decay,n.spot[x]=W;let ft=L.shadow;if(L.map&&(n.spotLightMap[w]=L.map,w++,ft.updateMatrices(L),L.castShadow&&E++),n.spotLightMatrix[x]=ft.matrix,L.castShadow){let st=e.get(L);st.shadowIntensity=ft.intensity,st.shadowBias=ft.bias,st.shadowNormalBias=ft.normalBias,st.shadowRadius=ft.radius,st.shadowMapSize=ft.mapSize,n.spotShadow[x]=st,n.spotShadowMap[x]=X,M++}x++}else if(L.isRectAreaLight){let W=t.get(L);W.color.copy(K).multiplyScalar(V),W.halfWidth.set(L.width*.5,0,0),W.halfHeight.set(0,L.height*.5,0),n.rectArea[g]=W,g++}else if(L.isPointLight){let W=t.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),W.distance=L.distance,W.decay=L.decay,L.castShadow){let ft=L.shadow,st=e.get(L);st.shadowIntensity=ft.intensity,st.shadowBias=ft.bias,st.shadowNormalBias=ft.normalBias,st.shadowRadius=ft.radius,st.shadowMapSize=ft.mapSize,st.shadowCameraNear=ft.camera.near,st.shadowCameraFar=ft.camera.far,n.pointShadow[p]=st,n.pointShadowMap[p]=X,n.pointShadowMatrix[p]=L.shadow.matrix,v++}n.point[p]=W,p++}else if(L.isHemisphereLight){let W=t.get(L);W.skyColor.copy(L.color).multiplyScalar(V),W.groundColor.copy(L.groundColor).multiplyScalar(V),n.hemi[m]=W,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ut.LTC_FLOAT_1,n.rectAreaLTC2=Ut.LTC_FLOAT_2):(n.rectAreaLTC1=Ut.LTC_HALF_1,n.rectAreaLTC2=Ut.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let U=n.hash;(U.directionalLength!==d||U.pointLength!==p||U.spotLength!==x||U.rectAreaLength!==g||U.hemiLength!==m||U.numDirectionalShadows!==_||U.numPointShadows!==v||U.numSpotShadows!==M||U.numSpotMaps!==w||U.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=M+w-E,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=A,U.directionalLength=d,U.pointLength=p,U.spotLength=x,U.rectAreaLength=g,U.hemiLength=m,U.numDirectionalShadows=_,U.numPointShadows=v,U.numSpotShadows=M,U.numSpotMaps=w,U.numLightProbes=A,n.version=Wx++)}function c(l,h){let u=0,f=0,d=0,p=0,x=0,g=h.matrixWorldInverse;for(let m=0,_=l.length;m<_;m++){let v=l[m];if(v.isDirectionalLight){let M=n.directional[u];M.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),u++}else if(v.isSpotLight){let M=n.spot[d];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),d++}else if(v.isRectAreaLight){let M=n.rectArea[p];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),M.halfWidth.set(v.width*.5,0,0),M.halfHeight.set(0,v.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),p++}else if(v.isPointLight){let M=n.point[f];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(g),f++}else if(v.isHemisphereLight){let M=n.hemi[x];M.direction.setFromMatrixPosition(v.matrixWorld),M.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:n}}function Vu(i){let t=new qx(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Yx(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Vu(i),t.set(s,[a])):r>=o.length?(a=new Vu(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Os=class extends ei{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=em,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ao=class extends ei{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Zx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$x=`uniform sampler2D shadow_pass;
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
}`;function Jx(i,t,e){let n=new To,s=new Vt,r=new Vt,o=new Ge,a=new Os({depthPacking:Fo}),c=new Ao,l={},h=e.maxTextureSize,u={[Ri]:Nn,[Nn]:Ri,[ae]:ae},f=new ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Vt},radius:{value:4}},vertexShader:Zx,fragmentShader:$x}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new be;p.setAttribute("position",new Ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new bt(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sd;let m=this.type;this.render=function(E,A,U){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;let S=i.getRenderTarget(),b=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),K=i.state;K.setBlending(fs),K.buffers.color.setClear(1,1,1,1),K.buffers.depth.setTest(!0),K.setScissorTest(!1);let V=m!==qi&&this.type===qi,et=m===qi&&this.type!==qi;for(let X=0,W=E.length;X<W;X++){let ft=E[X],st=ft.shadow;if(st===void 0){console.warn("THREE.WebGLShadowMap:",ft,"has no shadow.");continue}if(st.autoUpdate===!1&&st.needsUpdate===!1)continue;s.copy(st.mapSize);let Mt=st.getFrameExtents();if(s.multiply(Mt),r.copy(st.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Mt.x),s.x=r.x*Mt.x,st.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Mt.y),s.y=r.y*Mt.y,st.mapSize.y=r.y)),st.map===null||V===!0||et===!0){let at=this.type!==qi?{minFilter:Sn,magFilter:Sn}:{};st.map!==null&&st.map.dispose(),st.map=new Tn(s.x,s.y,at),st.map.texture.name=ft.name+".shadowMap",st.camera.updateProjectionMatrix()}i.setRenderTarget(st.map),i.clear();let St=st.getViewportCount();for(let at=0;at<St;at++){let pt=st.getViewport(at);o.set(r.x*pt.x,r.y*pt.y,r.x*pt.z,r.y*pt.w),K.viewport(o),st.updateMatrices(ft,at),n=st.getFrustum(),M(A,U,st.camera,ft,this.type)}st.isPointLightShadow!==!0&&this.type===qi&&_(st,U),st.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(S,b,L)};function _(E,A){let U=t.update(x);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Tn(s.x,s.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(A,null,U,f,x,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(A,null,U,d,x,null)}function v(E,A,U,S){let b=null,L=U.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(L!==void 0)b=L;else if(b=U.isPointLight===!0?c:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let K=b.uuid,V=A.uuid,et=l[K];et===void 0&&(et={},l[K]=et);let X=et[V];X===void 0&&(X=b.clone(),et[V]=X,A.addEventListener("dispose",w)),b=X}if(b.visible=A.visible,b.wireframe=A.wireframe,S===qi?b.side=A.shadowSide!==null?A.shadowSide:A.side:b.side=A.shadowSide!==null?A.shadowSide:u[A.side],b.alphaMap=A.alphaMap,b.alphaTest=A.alphaTest,b.map=A.map,b.clipShadows=A.clipShadows,b.clippingPlanes=A.clippingPlanes,b.clipIntersection=A.clipIntersection,b.displacementMap=A.displacementMap,b.displacementScale=A.displacementScale,b.displacementBias=A.displacementBias,b.wireframeLinewidth=A.wireframeLinewidth,b.linewidth=A.linewidth,U.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let K=i.properties.get(b);K.light=U}return b}function M(E,A,U,S,b){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&b===qi)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,E.matrixWorld);let V=t.update(E),et=E.material;if(Array.isArray(et)){let X=V.groups;for(let W=0,ft=X.length;W<ft;W++){let st=X[W],Mt=et[st.materialIndex];if(Mt&&Mt.visible){let St=v(E,Mt,S,b);E.onBeforeShadow(i,E,A,U,V,St,st),i.renderBufferDirect(U,null,V,St,E,st),E.onAfterShadow(i,E,A,U,V,St,st)}}}else if(et.visible){let X=v(E,et,S,b);E.onBeforeShadow(i,E,A,U,V,X,null),i.renderBufferDirect(U,null,V,X,E,null),E.onAfterShadow(i,E,A,U,V,X,null)}}let K=E.children;for(let V=0,et=K.length;V<et;V++)M(K[V],A,U,S,b)}function w(E){E.target.removeEventListener("dispose",w);for(let U in l){let S=l[U],b=E.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}var Kx={[Ol]:kl,[Hl]:Gl,[zl]:Wl,[Rr]:Vl,[kl]:Ol,[Gl]:Hl,[Wl]:zl,[Vl]:Rr};function jx(i,t){function e(){let $=!1,It=new Ge,lt=null,mt=new Ge(0,0,0,0);return{setMask:function(Lt){lt!==Lt&&!$&&(i.colorMask(Lt,Lt,Lt,Lt),lt=Lt)},setLocked:function(Lt){$=Lt},setClear:function(Lt,Pt,se,qe,bn){bn===!0&&(Lt*=qe,Pt*=qe,se*=qe),It.set(Lt,Pt,se,qe),mt.equals(It)===!1&&(i.clearColor(Lt,Pt,se,qe),mt.copy(It))},reset:function(){$=!1,lt=null,mt.set(-1,0,0,0)}}}function n(){let $=!1,It=!1,lt=null,mt=null,Lt=null;return{setReversed:function(Pt){if(It!==Pt){let se=t.get("EXT_clip_control");It?se.clipControlEXT(se.LOWER_LEFT_EXT,se.ZERO_TO_ONE_EXT):se.clipControlEXT(se.LOWER_LEFT_EXT,se.NEGATIVE_ONE_TO_ONE_EXT);let qe=Lt;Lt=null,this.setClear(qe)}It=Pt},getReversed:function(){return It},setTest:function(Pt){Pt?tt(i.DEPTH_TEST):C(i.DEPTH_TEST)},setMask:function(Pt){lt!==Pt&&!$&&(i.depthMask(Pt),lt=Pt)},setFunc:function(Pt){if(It&&(Pt=Kx[Pt]),mt!==Pt){switch(Pt){case Ol:i.depthFunc(i.NEVER);break;case kl:i.depthFunc(i.ALWAYS);break;case Hl:i.depthFunc(i.LESS);break;case Rr:i.depthFunc(i.LEQUAL);break;case zl:i.depthFunc(i.EQUAL);break;case Vl:i.depthFunc(i.GEQUAL);break;case Gl:i.depthFunc(i.GREATER);break;case Wl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}mt=Pt}},setLocked:function(Pt){$=Pt},setClear:function(Pt){Lt!==Pt&&(It&&(Pt=1-Pt),i.clearDepth(Pt),Lt=Pt)},reset:function(){$=!1,lt=null,mt=null,Lt=null,It=!1}}}function s(){let $=!1,It=null,lt=null,mt=null,Lt=null,Pt=null,se=null,qe=null,bn=null;return{setTest:function(Ie){$||(Ie?tt(i.STENCIL_TEST):C(i.STENCIL_TEST))},setMask:function(Ie){It!==Ie&&!$&&(i.stencilMask(Ie),It=Ie)},setFunc:function(Ie,On,Rn){(lt!==Ie||mt!==On||Lt!==Rn)&&(i.stencilFunc(Ie,On,Rn),lt=Ie,mt=On,Lt=Rn)},setOp:function(Ie,On,Rn){(Pt!==Ie||se!==On||qe!==Rn)&&(i.stencilOp(Ie,On,Rn),Pt=Ie,se=On,qe=Rn)},setLocked:function(Ie){$=Ie},setClear:function(Ie){bn!==Ie&&(i.clearStencil(Ie),bn=Ie)},reset:function(){$=!1,It=null,lt=null,mt=null,Lt=null,Pt=null,se=null,qe=null,bn=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],p=null,x=!1,g=null,m=null,_=null,v=null,M=null,w=null,E=null,A=new At(0,0,0),U=0,S=!1,b=null,L=null,K=null,V=null,et=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,ft=0,st=i.getParameter(i.VERSION);st.indexOf("WebGL")!==-1?(ft=parseFloat(/^WebGL (\d)/.exec(st)[1]),W=ft>=1):st.indexOf("OpenGL ES")!==-1&&(ft=parseFloat(/^OpenGL ES (\d)/.exec(st)[1]),W=ft>=2);let Mt=null,St={},at=i.getParameter(i.SCISSOR_BOX),pt=i.getParameter(i.VIEWPORT),Et=new Ge().fromArray(at),nt=new Ge().fromArray(pt);function it($,It,lt,mt){let Lt=new Uint8Array(4),Pt=i.createTexture();i.bindTexture($,Pt),i.texParameteri($,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri($,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let se=0;se<lt;se++)$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?i.texImage3D(It,0,i.RGBA,1,1,mt,0,i.RGBA,i.UNSIGNED_BYTE,Lt):i.texImage2D(It+se,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Lt);return Pt}let q={};q[i.TEXTURE_2D]=it(i.TEXTURE_2D,i.TEXTURE_2D,1),q[i.TEXTURE_CUBE_MAP]=it(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[i.TEXTURE_2D_ARRAY]=it(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),q[i.TEXTURE_3D]=it(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),tt(i.DEPTH_TEST),o.setFunc(Rr),ot(!1),yt(Yf),tt(i.CULL_FACE),R(fs);function tt($){h[$]!==!0&&(i.enable($),h[$]=!0)}function C($){h[$]!==!1&&(i.disable($),h[$]=!1)}function O($,It){return u[$]!==It?(i.bindFramebuffer($,It),u[$]=It,$===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=It),$===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=It),!0):!1}function G($,It){let lt=d,mt=!1;if($){lt=f.get(It),lt===void 0&&(lt=[],f.set(It,lt));let Lt=$.textures;if(lt.length!==Lt.length||lt[0]!==i.COLOR_ATTACHMENT0){for(let Pt=0,se=Lt.length;Pt<se;Pt++)lt[Pt]=i.COLOR_ATTACHMENT0+Pt;lt.length=Lt.length,mt=!0}}else lt[0]!==i.BACK&&(lt[0]=i.BACK,mt=!0);mt&&i.drawBuffers(lt)}function N($){return p!==$?(i.useProgram($),p=$,!0):!1}let D={[Us]:i.FUNC_ADD,[Rp]:i.FUNC_SUBTRACT,[Cp]:i.FUNC_REVERSE_SUBTRACT};D[Ip]=i.MIN,D[Pp]=i.MAX;let z={[Dp]:i.ZERO,[Lp]:i.ONE,[Up]:i.SRC_COLOR,[Fl]:i.SRC_ALPHA,[Hp]:i.SRC_ALPHA_SATURATE,[Op]:i.DST_COLOR,[Fp]:i.DST_ALPHA,[Np]:i.ONE_MINUS_SRC_COLOR,[Bl]:i.ONE_MINUS_SRC_ALPHA,[kp]:i.ONE_MINUS_DST_COLOR,[Bp]:i.ONE_MINUS_DST_ALPHA,[zp]:i.CONSTANT_COLOR,[Vp]:i.ONE_MINUS_CONSTANT_COLOR,[Gp]:i.CONSTANT_ALPHA,[Wp]:i.ONE_MINUS_CONSTANT_ALPHA};function R($,It,lt,mt,Lt,Pt,se,qe,bn,Ie){if($===fs){x===!0&&(C(i.BLEND),x=!1);return}if(x===!1&&(tt(i.BLEND),x=!0),$!==Ap){if($!==g||Ie!==S){if((m!==Us||M!==Us)&&(i.blendEquation(i.FUNC_ADD),m=Us,M=Us),Ie)switch($){case Ti:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case an:i.blendFunc(i.ONE,i.ONE);break;case Zf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $f:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}else switch($){case Ti:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case an:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Zf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $f:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}_=null,v=null,w=null,E=null,A.set(0,0,0),U=0,g=$,S=Ie}return}Lt=Lt||It,Pt=Pt||lt,se=se||mt,(It!==m||Lt!==M)&&(i.blendEquationSeparate(D[It],D[Lt]),m=It,M=Lt),(lt!==_||mt!==v||Pt!==w||se!==E)&&(i.blendFuncSeparate(z[lt],z[mt],z[Pt],z[se]),_=lt,v=mt,w=Pt,E=se),(qe.equals(A)===!1||bn!==U)&&(i.blendColor(qe.r,qe.g,qe.b,bn),A.copy(qe),U=bn),g=$,S=!1}function ht($,It){$.side===ae?C(i.CULL_FACE):tt(i.CULL_FACE);let lt=$.side===Nn;It&&(lt=!lt),ot(lt),$.blending===Ti&&$.transparent===!1?R(fs):R($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),o.setFunc($.depthFunc),o.setTest($.depthTest),o.setMask($.depthWrite),r.setMask($.colorWrite);let mt=$.stencilWrite;a.setTest(mt),mt&&(a.setMask($.stencilWriteMask),a.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),a.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),Jt($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?tt(i.SAMPLE_ALPHA_TO_COVERAGE):C(i.SAMPLE_ALPHA_TO_COVERAGE)}function ot($){b!==$&&($?i.frontFace(i.CW):i.frontFace(i.CCW),b=$)}function yt($){$!==Sp?(tt(i.CULL_FACE),$!==L&&($===Yf?i.cullFace(i.BACK):$===Tp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):C(i.CULL_FACE),L=$}function wt($){$!==K&&(W&&i.lineWidth($),K=$)}function Jt($,It,lt){$?(tt(i.POLYGON_OFFSET_FILL),(V!==It||et!==lt)&&(i.polygonOffset(It,lt),V=It,et=lt)):C(i.POLYGON_OFFSET_FILL)}function Dt($){$?tt(i.SCISSOR_TEST):C(i.SCISSOR_TEST)}function F($){$===void 0&&($=i.TEXTURE0+X-1),Mt!==$&&(i.activeTexture($),Mt=$)}function T($,It,lt){lt===void 0&&(Mt===null?lt=i.TEXTURE0+X-1:lt=Mt);let mt=St[lt];mt===void 0&&(mt={type:void 0,texture:void 0},St[lt]=mt),(mt.type!==$||mt.texture!==It)&&(Mt!==lt&&(i.activeTexture(lt),Mt=lt),i.bindTexture($,It||q[$]),mt.type=$,mt.texture=It)}function Q(){let $=St[Mt];$!==void 0&&$.type!==void 0&&(i.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function ut(){try{i.compressedTexImage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function vt(){try{i.compressedTexImage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function dt(){try{i.texSubImage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function qt(){try{i.texSubImage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Rt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Ot(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Nt(){try{i.texStorage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function gt(){try{i.texStorage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Ct(){try{i.texImage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Ht(){try{i.texImage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Bt($){Et.equals($)===!1&&(i.scissor($.x,$.y,$.z,$.w),Et.copy($))}function kt($){nt.equals($)===!1&&(i.viewport($.x,$.y,$.z,$.w),nt.copy($))}function Kt($,It){let lt=l.get(It);lt===void 0&&(lt=new WeakMap,l.set(It,lt));let mt=lt.get($);mt===void 0&&(mt=i.getUniformBlockIndex(It,$.name),lt.set($,mt))}function ne($,It){let mt=l.get(It).get($);c.get(It)!==mt&&(i.uniformBlockBinding(It,mt,$.__bindingPointIndex),c.set(It,mt))}function Pe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Mt=null,St={},u={},f=new WeakMap,d=[],p=null,x=!1,g=null,m=null,_=null,v=null,M=null,w=null,E=null,A=new At(0,0,0),U=0,S=!1,b=null,L=null,K=null,V=null,et=null,Et.set(0,0,i.canvas.width,i.canvas.height),nt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:tt,disable:C,bindFramebuffer:O,drawBuffers:G,useProgram:N,setBlending:R,setMaterial:ht,setFlipSided:ot,setCullFace:yt,setLineWidth:wt,setPolygonOffset:Jt,setScissorTest:Dt,activeTexture:F,bindTexture:T,unbindTexture:Q,compressedTexImage2D:ut,compressedTexImage3D:vt,texImage2D:Ct,texImage3D:Ht,updateUBOMapping:Kt,uniformBlockBinding:ne,texStorage2D:Nt,texStorage3D:gt,texSubImage2D:dt,texSubImage3D:qt,compressedTexSubImage2D:Rt,compressedTexSubImage3D:Ot,scissor:Bt,viewport:kt,reset:Pe}}function Gu(i,t,e,n){let s=Qx(n);switch(e){case ld:return i*t;case fd:return i*t;case ud:return i*t*2;case hf:return i*t/s.components*s.byteLength;case ff:return i*t/s.components*s.byteLength;case dd:return i*t*2/s.components*s.byteLength;case uf:return i*t*2/s.components*s.byteLength;case hd:return i*t*3/s.components*s.byteLength;case gi:return i*t*4/s.components*s.byteLength;case df:return i*t*4/s.components*s.byteLength;case za:case Va:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ga:case Wa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Zl:case Jl:return Math.max(i,16)*Math.max(t,8)/4;case Yl:case $l:return Math.max(i,8)*Math.max(t,8)/2;case Kl:case jl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ql:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case th:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case eh:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case nh:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ih:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case sh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case rh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case oh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ah:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ch:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case lh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case hh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case fh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case uh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case dh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Xa:case ph:case mh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case pd:case gh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case xh:case vh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Qx(i){switch(i){case $i:case od:return{byteLength:1,components:1};case wo:case ad:case Ii:return{byteLength:2,components:1};case cf:case lf:return{byteLength:2,components:4};case Ji:case af:case Si:return{byteLength:4,components:1};case cd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function tv(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Vt,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(F,T){return d?new OffscreenCanvas(F,T):$a("canvas")}function x(F,T,Q){let ut=1,vt=Dt(F);if((vt.width>Q||vt.height>Q)&&(ut=Q/Math.max(vt.width,vt.height)),ut<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let dt=Math.floor(ut*vt.width),qt=Math.floor(ut*vt.height);u===void 0&&(u=p(dt,qt));let Rt=T?p(dt,qt):u;return Rt.width=dt,Rt.height=qt,Rt.getContext("2d").drawImage(F,0,0,dt,qt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+vt.width+"x"+vt.height+") to ("+dt+"x"+qt+")."),Rt}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+vt.width+"x"+vt.height+")."),F;return F}function g(F){return F.generateMipmaps}function m(F){i.generateMipmap(F)}function _(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(F,T,Q,ut,vt=!1){if(F!==null){if(i[F]!==void 0)return i[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let dt=T;if(T===i.RED&&(Q===i.FLOAT&&(dt=i.R32F),Q===i.HALF_FLOAT&&(dt=i.R16F),Q===i.UNSIGNED_BYTE&&(dt=i.R8)),T===i.RED_INTEGER&&(Q===i.UNSIGNED_BYTE&&(dt=i.R8UI),Q===i.UNSIGNED_SHORT&&(dt=i.R16UI),Q===i.UNSIGNED_INT&&(dt=i.R32UI),Q===i.BYTE&&(dt=i.R8I),Q===i.SHORT&&(dt=i.R16I),Q===i.INT&&(dt=i.R32I)),T===i.RG&&(Q===i.FLOAT&&(dt=i.RG32F),Q===i.HALF_FLOAT&&(dt=i.RG16F),Q===i.UNSIGNED_BYTE&&(dt=i.RG8)),T===i.RG_INTEGER&&(Q===i.UNSIGNED_BYTE&&(dt=i.RG8UI),Q===i.UNSIGNED_SHORT&&(dt=i.RG16UI),Q===i.UNSIGNED_INT&&(dt=i.RG32UI),Q===i.BYTE&&(dt=i.RG8I),Q===i.SHORT&&(dt=i.RG16I),Q===i.INT&&(dt=i.RG32I)),T===i.RGB_INTEGER&&(Q===i.UNSIGNED_BYTE&&(dt=i.RGB8UI),Q===i.UNSIGNED_SHORT&&(dt=i.RGB16UI),Q===i.UNSIGNED_INT&&(dt=i.RGB32UI),Q===i.BYTE&&(dt=i.RGB8I),Q===i.SHORT&&(dt=i.RGB16I),Q===i.INT&&(dt=i.RGB32I)),T===i.RGBA_INTEGER&&(Q===i.UNSIGNED_BYTE&&(dt=i.RGBA8UI),Q===i.UNSIGNED_SHORT&&(dt=i.RGBA16UI),Q===i.UNSIGNED_INT&&(dt=i.RGBA32UI),Q===i.BYTE&&(dt=i.RGBA8I),Q===i.SHORT&&(dt=i.RGBA16I),Q===i.INT&&(dt=i.RGBA32I)),T===i.RGB&&Q===i.UNSIGNED_INT_5_9_9_9_REV&&(dt=i.RGB9_E5),T===i.RGBA){let qt=vt?wc:Ce.getTransfer(ut);Q===i.FLOAT&&(dt=i.RGBA32F),Q===i.HALF_FLOAT&&(dt=i.RGBA16F),Q===i.UNSIGNED_BYTE&&(dt=qt===ze?i.SRGB8_ALPHA8:i.RGBA8),Q===i.UNSIGNED_SHORT_4_4_4_4&&(dt=i.RGBA4),Q===i.UNSIGNED_SHORT_5_5_5_1&&(dt=i.RGB5_A1)}return(dt===i.R16F||dt===i.R32F||dt===i.RG16F||dt===i.RG32F||dt===i.RGBA16F||dt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),dt}function M(F,T){let Q;return F?T===null||T===Ji||T===Pr?Q=i.DEPTH24_STENCIL8:T===Si?Q=i.DEPTH32F_STENCIL8:T===wo&&(Q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ji||T===Pr?Q=i.DEPTH_COMPONENT24:T===Si?Q=i.DEPTH_COMPONENT32F:T===wo&&(Q=i.DEPTH_COMPONENT16),Q}function w(F,T){return g(F)===!0||F.isFramebufferTexture&&F.minFilter!==Sn&&F.minFilter!==Yn?Math.log2(Math.max(T.width,T.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?T.mipmaps.length:1}function E(F){let T=F.target;T.removeEventListener("dispose",E),U(T),T.isVideoTexture&&h.delete(T)}function A(F){let T=F.target;T.removeEventListener("dispose",A),b(T)}function U(F){let T=n.get(F);if(T.__webglInit===void 0)return;let Q=F.source,ut=f.get(Q);if(ut){let vt=ut[T.__cacheKey];vt.usedTimes--,vt.usedTimes===0&&S(F),Object.keys(ut).length===0&&f.delete(Q)}n.remove(F)}function S(F){let T=n.get(F);i.deleteTexture(T.__webglTexture);let Q=F.source,ut=f.get(Q);delete ut[T.__cacheKey],o.memory.textures--}function b(F){let T=n.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),n.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let ut=0;ut<6;ut++){if(Array.isArray(T.__webglFramebuffer[ut]))for(let vt=0;vt<T.__webglFramebuffer[ut].length;vt++)i.deleteFramebuffer(T.__webglFramebuffer[ut][vt]);else i.deleteFramebuffer(T.__webglFramebuffer[ut]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[ut])}else{if(Array.isArray(T.__webglFramebuffer))for(let ut=0;ut<T.__webglFramebuffer.length;ut++)i.deleteFramebuffer(T.__webglFramebuffer[ut]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ut=0;ut<T.__webglColorRenderbuffer.length;ut++)T.__webglColorRenderbuffer[ut]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[ut]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let Q=F.textures;for(let ut=0,vt=Q.length;ut<vt;ut++){let dt=n.get(Q[ut]);dt.__webglTexture&&(i.deleteTexture(dt.__webglTexture),o.memory.textures--),n.remove(Q[ut])}n.remove(F)}let L=0;function K(){L=0}function V(){let F=L;return F>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+s.maxTextures),L+=1,F}function et(F){let T=[];return T.push(F.wrapS),T.push(F.wrapT),T.push(F.wrapR||0),T.push(F.magFilter),T.push(F.minFilter),T.push(F.anisotropy),T.push(F.internalFormat),T.push(F.format),T.push(F.type),T.push(F.generateMipmaps),T.push(F.premultiplyAlpha),T.push(F.flipY),T.push(F.unpackAlignment),T.push(F.colorSpace),T.join()}function X(F,T){let Q=n.get(F);if(F.isVideoTexture&&wt(F),F.isRenderTargetTexture===!1&&F.version>0&&Q.__version!==F.version){let ut=F.image;if(ut===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ut.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{nt(Q,F,T);return}}e.bindTexture(i.TEXTURE_2D,Q.__webglTexture,i.TEXTURE0+T)}function W(F,T){let Q=n.get(F);if(F.version>0&&Q.__version!==F.version){nt(Q,F,T);return}e.bindTexture(i.TEXTURE_2D_ARRAY,Q.__webglTexture,i.TEXTURE0+T)}function ft(F,T){let Q=n.get(F);if(F.version>0&&Q.__version!==F.version){nt(Q,F,T);return}e.bindTexture(i.TEXTURE_3D,Q.__webglTexture,i.TEXTURE0+T)}function st(F,T){let Q=n.get(F);if(F.version>0&&Q.__version!==F.version){it(Q,F,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture,i.TEXTURE0+T)}let Mt={[bo]:i.REPEAT,[Fs]:i.CLAMP_TO_EDGE,[Eo]:i.MIRRORED_REPEAT},St={[Sn]:i.NEAREST,[tm]:i.NEAREST_MIPMAP_NEAREST,[Er]:i.NEAREST_MIPMAP_LINEAR,[Yn]:i.LINEAR,[Qc]:i.LINEAR_MIPMAP_NEAREST,[Bs]:i.LINEAR_MIPMAP_LINEAR},at={[im]:i.NEVER,[lm]:i.ALWAYS,[sm]:i.LESS,[md]:i.LEQUAL,[rm]:i.EQUAL,[cm]:i.GEQUAL,[om]:i.GREATER,[am]:i.NOTEQUAL};function pt(F,T){if(T.type===Si&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Yn||T.magFilter===Qc||T.magFilter===Er||T.magFilter===Bs||T.minFilter===Yn||T.minFilter===Qc||T.minFilter===Er||T.minFilter===Bs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(F,i.TEXTURE_WRAP_S,Mt[T.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,Mt[T.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,Mt[T.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,St[T.magFilter]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,St[T.minFilter]),T.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,at[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Sn||T.minFilter!==Er&&T.minFilter!==Bs||T.type===Si&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(F,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Et(F,T){let Q=!1;F.__webglInit===void 0&&(F.__webglInit=!0,T.addEventListener("dispose",E));let ut=T.source,vt=f.get(ut);vt===void 0&&(vt={},f.set(ut,vt));let dt=et(T);if(dt!==F.__cacheKey){vt[dt]===void 0&&(vt[dt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Q=!0),vt[dt].usedTimes++;let qt=vt[F.__cacheKey];qt!==void 0&&(vt[F.__cacheKey].usedTimes--,qt.usedTimes===0&&S(T)),F.__cacheKey=dt,F.__webglTexture=vt[dt].texture}return Q}function nt(F,T,Q){let ut=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ut=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ut=i.TEXTURE_3D);let vt=Et(F,T),dt=T.source;e.bindTexture(ut,F.__webglTexture,i.TEXTURE0+Q);let qt=n.get(dt);if(dt.version!==qt.__version||vt===!0){e.activeTexture(i.TEXTURE0+Q);let Rt=Ce.getPrimaries(Ce.workingColorSpace),Ot=T.colorSpace===Ei?null:Ce.getPrimaries(T.colorSpace),Nt=T.colorSpace===Ei||Rt===Ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt);let gt=x(T.image,!1,s.maxTextureSize);gt=Jt(T,gt);let Ct=r.convert(T.format,T.colorSpace),Ht=r.convert(T.type),Bt=v(T.internalFormat,Ct,Ht,T.colorSpace,T.isVideoTexture);pt(ut,T);let kt,Kt=T.mipmaps,ne=T.isVideoTexture!==!0,Pe=qt.__version===void 0||vt===!0,$=dt.dataReady,It=w(T,gt);if(T.isDepthTexture)Bt=M(T.format===Dr,T.type),Pe&&(ne?e.texStorage2D(i.TEXTURE_2D,1,Bt,gt.width,gt.height):e.texImage2D(i.TEXTURE_2D,0,Bt,gt.width,gt.height,0,Ct,Ht,null));else if(T.isDataTexture)if(Kt.length>0){ne&&Pe&&e.texStorage2D(i.TEXTURE_2D,It,Bt,Kt[0].width,Kt[0].height);for(let lt=0,mt=Kt.length;lt<mt;lt++)kt=Kt[lt],ne?$&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,kt.width,kt.height,Ct,Ht,kt.data):e.texImage2D(i.TEXTURE_2D,lt,Bt,kt.width,kt.height,0,Ct,Ht,kt.data);T.generateMipmaps=!1}else ne?(Pe&&e.texStorage2D(i.TEXTURE_2D,It,Bt,gt.width,gt.height),$&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,gt.width,gt.height,Ct,Ht,gt.data)):e.texImage2D(i.TEXTURE_2D,0,Bt,gt.width,gt.height,0,Ct,Ht,gt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ne&&Pe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,It,Bt,Kt[0].width,Kt[0].height,gt.depth);for(let lt=0,mt=Kt.length;lt<mt;lt++)if(kt=Kt[lt],T.format!==gi)if(Ct!==null)if(ne){if($)if(T.layerUpdates.size>0){let Lt=Gu(kt.width,kt.height,T.format,T.type);for(let Pt of T.layerUpdates){let se=kt.data.subarray(Pt*Lt/kt.data.BYTES_PER_ELEMENT,(Pt+1)*Lt/kt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,Pt,kt.width,kt.height,1,Ct,se)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,kt.width,kt.height,gt.depth,Ct,kt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,lt,Bt,kt.width,kt.height,gt.depth,0,kt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ne?$&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,kt.width,kt.height,gt.depth,Ct,Ht,kt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,lt,Bt,kt.width,kt.height,gt.depth,0,Ct,Ht,kt.data)}else{ne&&Pe&&e.texStorage2D(i.TEXTURE_2D,It,Bt,Kt[0].width,Kt[0].height);for(let lt=0,mt=Kt.length;lt<mt;lt++)kt=Kt[lt],T.format!==gi?Ct!==null?ne?$&&e.compressedTexSubImage2D(i.TEXTURE_2D,lt,0,0,kt.width,kt.height,Ct,kt.data):e.compressedTexImage2D(i.TEXTURE_2D,lt,Bt,kt.width,kt.height,0,kt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ne?$&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,kt.width,kt.height,Ct,Ht,kt.data):e.texImage2D(i.TEXTURE_2D,lt,Bt,kt.width,kt.height,0,Ct,Ht,kt.data)}else if(T.isDataArrayTexture)if(ne){if(Pe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,It,Bt,gt.width,gt.height,gt.depth),$)if(T.layerUpdates.size>0){let lt=Gu(gt.width,gt.height,T.format,T.type);for(let mt of T.layerUpdates){let Lt=gt.data.subarray(mt*lt/gt.data.BYTES_PER_ELEMENT,(mt+1)*lt/gt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,mt,gt.width,gt.height,1,Ct,Ht,Lt)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,Ct,Ht,gt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Bt,gt.width,gt.height,gt.depth,0,Ct,Ht,gt.data);else if(T.isData3DTexture)ne?(Pe&&e.texStorage3D(i.TEXTURE_3D,It,Bt,gt.width,gt.height,gt.depth),$&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,Ct,Ht,gt.data)):e.texImage3D(i.TEXTURE_3D,0,Bt,gt.width,gt.height,gt.depth,0,Ct,Ht,gt.data);else if(T.isFramebufferTexture){if(Pe)if(ne)e.texStorage2D(i.TEXTURE_2D,It,Bt,gt.width,gt.height);else{let lt=gt.width,mt=gt.height;for(let Lt=0;Lt<It;Lt++)e.texImage2D(i.TEXTURE_2D,Lt,Bt,lt,mt,0,Ct,Ht,null),lt>>=1,mt>>=1}}else if(Kt.length>0){if(ne&&Pe){let lt=Dt(Kt[0]);e.texStorage2D(i.TEXTURE_2D,It,Bt,lt.width,lt.height)}for(let lt=0,mt=Kt.length;lt<mt;lt++)kt=Kt[lt],ne?$&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,Ct,Ht,kt):e.texImage2D(i.TEXTURE_2D,lt,Bt,Ct,Ht,kt);T.generateMipmaps=!1}else if(ne){if(Pe){let lt=Dt(gt);e.texStorage2D(i.TEXTURE_2D,It,Bt,lt.width,lt.height)}$&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ct,Ht,gt)}else e.texImage2D(i.TEXTURE_2D,0,Bt,Ct,Ht,gt);g(T)&&m(ut),qt.__version=dt.version,T.onUpdate&&T.onUpdate(T)}F.__version=T.version}function it(F,T,Q){if(T.image.length!==6)return;let ut=Et(F,T),vt=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+Q);let dt=n.get(vt);if(vt.version!==dt.__version||ut===!0){e.activeTexture(i.TEXTURE0+Q);let qt=Ce.getPrimaries(Ce.workingColorSpace),Rt=T.colorSpace===Ei?null:Ce.getPrimaries(T.colorSpace),Ot=T.colorSpace===Ei||qt===Rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot);let Nt=T.isCompressedTexture||T.image[0].isCompressedTexture,gt=T.image[0]&&T.image[0].isDataTexture,Ct=[];for(let mt=0;mt<6;mt++)!Nt&&!gt?Ct[mt]=x(T.image[mt],!0,s.maxCubemapSize):Ct[mt]=gt?T.image[mt].image:T.image[mt],Ct[mt]=Jt(T,Ct[mt]);let Ht=Ct[0],Bt=r.convert(T.format,T.colorSpace),kt=r.convert(T.type),Kt=v(T.internalFormat,Bt,kt,T.colorSpace),ne=T.isVideoTexture!==!0,Pe=dt.__version===void 0||ut===!0,$=vt.dataReady,It=w(T,Ht);pt(i.TEXTURE_CUBE_MAP,T);let lt;if(Nt){ne&&Pe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,It,Kt,Ht.width,Ht.height);for(let mt=0;mt<6;mt++){lt=Ct[mt].mipmaps;for(let Lt=0;Lt<lt.length;Lt++){let Pt=lt[Lt];T.format!==gi?Bt!==null?ne?$&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Lt,0,0,Pt.width,Pt.height,Bt,Pt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Lt,Kt,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ne?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Lt,0,0,Pt.width,Pt.height,Bt,kt,Pt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Lt,Kt,Pt.width,Pt.height,0,Bt,kt,Pt.data)}}}else{if(lt=T.mipmaps,ne&&Pe){lt.length>0&&It++;let mt=Dt(Ct[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,It,Kt,mt.width,mt.height)}for(let mt=0;mt<6;mt++)if(gt){ne?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,Ct[mt].width,Ct[mt].height,Bt,kt,Ct[mt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,Kt,Ct[mt].width,Ct[mt].height,0,Bt,kt,Ct[mt].data);for(let Lt=0;Lt<lt.length;Lt++){let se=lt[Lt].image[mt].image;ne?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Lt+1,0,0,se.width,se.height,Bt,kt,se.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Lt+1,Kt,se.width,se.height,0,Bt,kt,se.data)}}else{ne?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,Bt,kt,Ct[mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,Kt,Bt,kt,Ct[mt]);for(let Lt=0;Lt<lt.length;Lt++){let Pt=lt[Lt];ne?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Lt+1,0,0,Bt,kt,Pt.image[mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Lt+1,Kt,Bt,kt,Pt.image[mt])}}}g(T)&&m(i.TEXTURE_CUBE_MAP),dt.__version=vt.version,T.onUpdate&&T.onUpdate(T)}F.__version=T.version}function q(F,T,Q,ut,vt,dt){let qt=r.convert(Q.format,Q.colorSpace),Rt=r.convert(Q.type),Ot=v(Q.internalFormat,qt,Rt,Q.colorSpace),Nt=n.get(T),gt=n.get(Q);if(gt.__renderTarget=T,!Nt.__hasExternalTextures){let Ct=Math.max(1,T.width>>dt),Ht=Math.max(1,T.height>>dt);vt===i.TEXTURE_3D||vt===i.TEXTURE_2D_ARRAY?e.texImage3D(vt,dt,Ot,Ct,Ht,T.depth,0,qt,Rt,null):e.texImage2D(vt,dt,Ot,Ct,Ht,0,qt,Rt,null)}e.bindFramebuffer(i.FRAMEBUFFER,F),yt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,vt,gt.__webglTexture,0,ot(T)):(vt===i.TEXTURE_2D||vt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&vt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ut,vt,gt.__webglTexture,dt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function tt(F,T,Q){if(i.bindRenderbuffer(i.RENDERBUFFER,F),T.depthBuffer){let ut=T.depthTexture,vt=ut&&ut.isDepthTexture?ut.type:null,dt=M(T.stencilBuffer,vt),qt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=ot(T);yt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Rt,dt,T.width,T.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Rt,dt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,dt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,qt,i.RENDERBUFFER,F)}else{let ut=T.textures;for(let vt=0;vt<ut.length;vt++){let dt=ut[vt],qt=r.convert(dt.format,dt.colorSpace),Rt=r.convert(dt.type),Ot=v(dt.internalFormat,qt,Rt,dt.colorSpace),Nt=ot(T);Q&&yt(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Nt,Ot,T.width,T.height):yt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Nt,Ot,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Ot,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function C(F,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,F),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ut=n.get(T.depthTexture);ut.__renderTarget=T,(!ut.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),X(T.depthTexture,0);let vt=ut.__webglTexture,dt=ot(T);if(T.depthTexture.format===Sr)yt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,vt,0,dt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,vt,0);else if(T.depthTexture.format===Dr)yt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,vt,0,dt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,vt,0);else throw new Error("Unknown depthTexture format")}function O(F){let T=n.get(F),Q=F.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==F.depthTexture){let ut=F.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ut){let vt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ut.removeEventListener("dispose",vt)};ut.addEventListener("dispose",vt),T.__depthDisposeCallback=vt}T.__boundDepthTexture=ut}if(F.depthTexture&&!T.__autoAllocateDepthBuffer){if(Q)throw new Error("target.depthTexture not supported in Cube render targets");C(T.__webglFramebuffer,F)}else if(Q){T.__webglDepthbuffer=[];for(let ut=0;ut<6;ut++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[ut]),T.__webglDepthbuffer[ut]===void 0)T.__webglDepthbuffer[ut]=i.createRenderbuffer(),tt(T.__webglDepthbuffer[ut],F,!1);else{let vt=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=T.__webglDepthbuffer[ut];i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,vt,i.RENDERBUFFER,dt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),tt(T.__webglDepthbuffer,F,!1);else{let ut=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,vt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,vt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function G(F,T,Q){let ut=n.get(F);T!==void 0&&q(ut.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Q!==void 0&&O(F)}function N(F){let T=F.texture,Q=n.get(F),ut=n.get(T);F.addEventListener("dispose",A);let vt=F.textures,dt=F.isWebGLCubeRenderTarget===!0,qt=vt.length>1;if(qt||(ut.__webglTexture===void 0&&(ut.__webglTexture=i.createTexture()),ut.__version=T.version,o.memory.textures++),dt){Q.__webglFramebuffer=[];for(let Rt=0;Rt<6;Rt++)if(T.mipmaps&&T.mipmaps.length>0){Q.__webglFramebuffer[Rt]=[];for(let Ot=0;Ot<T.mipmaps.length;Ot++)Q.__webglFramebuffer[Rt][Ot]=i.createFramebuffer()}else Q.__webglFramebuffer[Rt]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){Q.__webglFramebuffer=[];for(let Rt=0;Rt<T.mipmaps.length;Rt++)Q.__webglFramebuffer[Rt]=i.createFramebuffer()}else Q.__webglFramebuffer=i.createFramebuffer();if(qt)for(let Rt=0,Ot=vt.length;Rt<Ot;Rt++){let Nt=n.get(vt[Rt]);Nt.__webglTexture===void 0&&(Nt.__webglTexture=i.createTexture(),o.memory.textures++)}if(F.samples>0&&yt(F)===!1){Q.__webglMultisampledFramebuffer=i.createFramebuffer(),Q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let Rt=0;Rt<vt.length;Rt++){let Ot=vt[Rt];Q.__webglColorRenderbuffer[Rt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Q.__webglColorRenderbuffer[Rt]);let Nt=r.convert(Ot.format,Ot.colorSpace),gt=r.convert(Ot.type),Ct=v(Ot.internalFormat,Nt,gt,Ot.colorSpace,F.isXRRenderTarget===!0),Ht=ot(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ht,Ct,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,Q.__webglColorRenderbuffer[Rt])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&(Q.__webglDepthRenderbuffer=i.createRenderbuffer(),tt(Q.__webglDepthRenderbuffer,F,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(dt){e.bindTexture(i.TEXTURE_CUBE_MAP,ut.__webglTexture),pt(i.TEXTURE_CUBE_MAP,T);for(let Rt=0;Rt<6;Rt++)if(T.mipmaps&&T.mipmaps.length>0)for(let Ot=0;Ot<T.mipmaps.length;Ot++)q(Q.__webglFramebuffer[Rt][Ot],F,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Ot);else q(Q.__webglFramebuffer[Rt],F,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0);g(T)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(qt){for(let Rt=0,Ot=vt.length;Rt<Ot;Rt++){let Nt=vt[Rt],gt=n.get(Nt);e.bindTexture(i.TEXTURE_2D,gt.__webglTexture),pt(i.TEXTURE_2D,Nt),q(Q.__webglFramebuffer,F,Nt,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,0),g(Nt)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let Rt=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(Rt=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Rt,ut.__webglTexture),pt(Rt,T),T.mipmaps&&T.mipmaps.length>0)for(let Ot=0;Ot<T.mipmaps.length;Ot++)q(Q.__webglFramebuffer[Ot],F,T,i.COLOR_ATTACHMENT0,Rt,Ot);else q(Q.__webglFramebuffer,F,T,i.COLOR_ATTACHMENT0,Rt,0);g(T)&&m(Rt),e.unbindTexture()}F.depthBuffer&&O(F)}function D(F){let T=F.textures;for(let Q=0,ut=T.length;Q<ut;Q++){let vt=T[Q];if(g(vt)){let dt=_(F),qt=n.get(vt).__webglTexture;e.bindTexture(dt,qt),m(dt),e.unbindTexture()}}}let z=[],R=[];function ht(F){if(F.samples>0){if(yt(F)===!1){let T=F.textures,Q=F.width,ut=F.height,vt=i.COLOR_BUFFER_BIT,dt=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,qt=n.get(F),Rt=T.length>1;if(Rt)for(let Ot=0;Ot<T.length;Ot++)e.bindFramebuffer(i.FRAMEBUFFER,qt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,qt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,qt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,qt.__webglFramebuffer);for(let Ot=0;Ot<T.length;Ot++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(vt|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(vt|=i.STENCIL_BUFFER_BIT)),Rt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,qt.__webglColorRenderbuffer[Ot]);let Nt=n.get(T[Ot]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Nt,0)}i.blitFramebuffer(0,0,Q,ut,0,0,Q,ut,vt,i.NEAREST),c===!0&&(z.length=0,R.length=0,z.push(i.COLOR_ATTACHMENT0+Ot),F.depthBuffer&&F.resolveDepthBuffer===!1&&(z.push(dt),R.push(dt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,R)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,z))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Rt)for(let Ot=0;Ot<T.length;Ot++){e.bindFramebuffer(i.FRAMEBUFFER,qt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.RENDERBUFFER,qt.__webglColorRenderbuffer[Ot]);let Nt=n.get(T[Ot]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,qt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.TEXTURE_2D,Nt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,qt.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&c){let T=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function ot(F){return Math.min(s.maxSamples,F.samples)}function yt(F){let T=n.get(F);return F.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function wt(F){let T=o.render.frame;h.get(F)!==T&&(h.set(F,T),F.update())}function Jt(F,T){let Q=F.colorSpace,ut=F.format,vt=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||Q!==ps&&Q!==Ei&&(Ce.getTransfer(Q)===ze?(ut!==gi||vt!==$i)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Q)),T}function Dt(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(l.width=F.naturalWidth||F.width,l.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(l.width=F.displayWidth,l.height=F.displayHeight):(l.width=F.width,l.height=F.height),l}this.allocateTextureUnit=V,this.resetTextureUnits=K,this.setTexture2D=X,this.setTexture2DArray=W,this.setTexture3D=ft,this.setTextureCube=st,this.rebindTextures=G,this.setupRenderTarget=N,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=ht,this.setupDepthRenderbuffer=O,this.setupFrameBufferTexture=q,this.useMultisampledRTT=yt}function ev(i,t){function e(n,s=Ei){let r,o=Ce.getTransfer(s);if(n===$i)return i.UNSIGNED_BYTE;if(n===cf)return i.UNSIGNED_SHORT_4_4_4_4;if(n===lf)return i.UNSIGNED_SHORT_5_5_5_1;if(n===cd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===od)return i.BYTE;if(n===ad)return i.SHORT;if(n===wo)return i.UNSIGNED_SHORT;if(n===af)return i.INT;if(n===Ji)return i.UNSIGNED_INT;if(n===Si)return i.FLOAT;if(n===Ii)return i.HALF_FLOAT;if(n===ld)return i.ALPHA;if(n===hd)return i.RGB;if(n===gi)return i.RGBA;if(n===fd)return i.LUMINANCE;if(n===ud)return i.LUMINANCE_ALPHA;if(n===Sr)return i.DEPTH_COMPONENT;if(n===Dr)return i.DEPTH_STENCIL;if(n===hf)return i.RED;if(n===ff)return i.RED_INTEGER;if(n===dd)return i.RG;if(n===uf)return i.RG_INTEGER;if(n===df)return i.RGBA_INTEGER;if(n===za||n===Va||n===Ga||n===Wa)if(o===ze)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===za)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===za)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Va)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ga)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Wa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Yl||n===Zl||n===$l||n===Jl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Yl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Zl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===$l)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Jl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Kl||n===jl||n===Ql)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Kl||n===jl)return o===ze?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ql)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===th||n===eh||n===nh||n===ih||n===sh||n===rh||n===oh||n===ah||n===ch||n===lh||n===hh||n===fh||n===uh||n===dh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===th)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===eh)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===nh)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ih)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===sh)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===rh)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===oh)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ah)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ch)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===lh)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===hh)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===fh)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===uh)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===dh)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Xa||n===ph||n===mh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Xa)return o===ze?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ph)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===mh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===pd||n===gh||n===xh||n===vh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Xa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===gh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===xh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===vh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Pr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Lh=class extends Un{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},re=class extends tn{constructor(){super(),this.isGroup=!0,this.type="Group"}},nv={type:"move"},_o=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new re,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new re,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new re,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),m=this._getHandJoint(l,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;l.inputState.pinching&&f>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(nv)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new re;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},iv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sv=`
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

}`,Uh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Zn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ln({vertexShader:iv,fragmentShader:sv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new bt(new Zt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nh=class extends ds{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,p=null,x=new Uh,g=e.getContextAttributes(),m=null,_=null,v=[],M=[],w=new Vt,E=null,A=new Un;A.viewport=new Ge;let U=new Un;U.viewport=new Ge;let S=[A,U],b=new Lh,L=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(nt){let it=v[nt];return it===void 0&&(it=new _o,v[nt]=it),it.getTargetRaySpace()},this.getControllerGrip=function(nt){let it=v[nt];return it===void 0&&(it=new _o,v[nt]=it),it.getGripSpace()},this.getHand=function(nt){let it=v[nt];return it===void 0&&(it=new _o,v[nt]=it),it.getHandSpace()};function V(nt){let it=M.indexOf(nt.inputSource);if(it===-1)return;let q=v[it];q!==void 0&&(q.update(nt.inputSource,nt.frame,l||o),q.dispatchEvent({type:nt.type,data:nt.inputSource}))}function et(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",et),s.removeEventListener("inputsourceschange",X);for(let nt=0;nt<v.length;nt++){let it=M[nt];it!==null&&(M[nt]=null,v[nt].disconnect(it))}L=null,K=null,x.reset(),t.setRenderTarget(m),d=null,f=null,u=null,s=null,_=null,Et.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(nt){r=nt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(nt){a=nt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(nt){l=nt},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(nt){if(s=nt,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",et),s.addEventListener("inputsourceschange",X),g.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(w),s.renderState.layers===void 0){let it={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,it),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Tn(d.framebufferWidth,d.framebufferHeight,{format:gi,type:$i,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let it=null,q=null,tt=null;g.depth&&(tt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,it=g.stencil?Dr:Sr,q=g.stencil?Pr:Ji);let C={colorFormat:e.RGBA8,depthFormat:tt,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(C),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new Tn(f.textureWidth,f.textureHeight,{format:gi,type:$i,depthTexture:new Nr(f.textureWidth,f.textureHeight,q,void 0,void 0,void 0,void 0,void 0,void 0,it),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Et.setContext(s),Et.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function X(nt){for(let it=0;it<nt.removed.length;it++){let q=nt.removed[it],tt=M.indexOf(q);tt>=0&&(M[tt]=null,v[tt].disconnect(q))}for(let it=0;it<nt.added.length;it++){let q=nt.added[it],tt=M.indexOf(q);if(tt===-1){for(let O=0;O<v.length;O++)if(O>=M.length){M.push(q),tt=O;break}else if(M[O]===null){M[O]=q,tt=O;break}if(tt===-1)break}let C=v[tt];C&&C.connect(q)}}let W=new k,ft=new k;function st(nt,it,q){W.setFromMatrixPosition(it.matrixWorld),ft.setFromMatrixPosition(q.matrixWorld);let tt=W.distanceTo(ft),C=it.projectionMatrix.elements,O=q.projectionMatrix.elements,G=C[14]/(C[10]-1),N=C[14]/(C[10]+1),D=(C[9]+1)/C[5],z=(C[9]-1)/C[5],R=(C[8]-1)/C[0],ht=(O[8]+1)/O[0],ot=G*R,yt=G*ht,wt=tt/(-R+ht),Jt=wt*-R;if(it.matrixWorld.decompose(nt.position,nt.quaternion,nt.scale),nt.translateX(Jt),nt.translateZ(wt),nt.matrixWorld.compose(nt.position,nt.quaternion,nt.scale),nt.matrixWorldInverse.copy(nt.matrixWorld).invert(),C[10]===-1)nt.projectionMatrix.copy(it.projectionMatrix),nt.projectionMatrixInverse.copy(it.projectionMatrixInverse);else{let Dt=G+wt,F=N+wt,T=ot-Jt,Q=yt+(tt-Jt),ut=D*N/F*Dt,vt=z*N/F*Dt;nt.projectionMatrix.makePerspective(T,Q,ut,vt,Dt,F),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert()}}function Mt(nt,it){it===null?nt.matrixWorld.copy(nt.matrix):nt.matrixWorld.multiplyMatrices(it.matrixWorld,nt.matrix),nt.matrixWorldInverse.copy(nt.matrixWorld).invert()}this.updateCamera=function(nt){if(s===null)return;let it=nt.near,q=nt.far;x.texture!==null&&(x.depthNear>0&&(it=x.depthNear),x.depthFar>0&&(q=x.depthFar)),b.near=U.near=A.near=it,b.far=U.far=A.far=q,(L!==b.near||K!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),L=b.near,K=b.far),A.layers.mask=nt.layers.mask|2,U.layers.mask=nt.layers.mask|4,b.layers.mask=A.layers.mask|U.layers.mask;let tt=nt.parent,C=b.cameras;Mt(b,tt);for(let O=0;O<C.length;O++)Mt(C[O],tt);C.length===2?st(b,A,U):b.projectionMatrix.copy(A.projectionMatrix),St(nt,b,tt)};function St(nt,it,q){q===null?nt.matrix.copy(it.matrixWorld):(nt.matrix.copy(q.matrixWorld),nt.matrix.invert(),nt.matrix.multiply(it.matrixWorld)),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.updateMatrixWorld(!0),nt.projectionMatrix.copy(it.projectionMatrix),nt.projectionMatrixInverse.copy(it.projectionMatrixInverse),nt.isPerspectiveCamera&&(nt.fov=yh*2*Math.atan(1/nt.projectionMatrix.elements[5]),nt.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(nt){c=nt,f!==null&&(f.fixedFoveation=nt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=nt)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(b)};let at=null;function pt(nt,it){if(h=it.getViewerPose(l||o),p=it,h!==null){let q=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let tt=!1;q.length!==b.cameras.length&&(b.cameras.length=0,tt=!0);for(let O=0;O<q.length;O++){let G=q[O],N=null;if(d!==null)N=d.getViewport(G);else{let z=u.getViewSubImage(f,G);N=z.viewport,O===0&&(t.setRenderTargetTextures(_,z.colorTexture,f.ignoreDepthValues?void 0:z.depthStencilTexture),t.setRenderTarget(_))}let D=S[O];D===void 0&&(D=new Un,D.layers.enable(O),D.viewport=new Ge,S[O]=D),D.matrix.fromArray(G.transform.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale),D.projectionMatrix.fromArray(G.projectionMatrix),D.projectionMatrixInverse.copy(D.projectionMatrix).invert(),D.viewport.set(N.x,N.y,N.width,N.height),O===0&&(b.matrix.copy(D.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),tt===!0&&b.cameras.push(D)}let C=s.enabledFeatures;if(C&&C.includes("depth-sensing")){let O=u.getDepthInformation(q[0]);O&&O.isValid&&O.texture&&x.init(t,O,s.renderState)}}for(let q=0;q<v.length;q++){let tt=M[q],C=v[q];tt!==null&&C!==void 0&&C.update(tt,it,l||o)}at&&at(nt,it),it.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:it}),p=null}let Et=new _d;Et.setAnimationLoop(pt),this.setAnimationLoop=function(nt){at=nt},this.dispose=function(){}}},Ds=new ti,rv=new ye;function ov(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,vd(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,_,v,M){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,M)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,_,v):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Nn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Nn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let _=t.get(m),v=_.envMap,M=_.envMapRotation;v&&(g.envMap.value=v,Ds.copy(M),Ds.x*=-1,Ds.y*=-1,Ds.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ds.y*=-1,Ds.z*=-1),g.envMapRotation.value.setFromMatrix4(rv.makeRotationFromEuler(Ds)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,_,v){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=v*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,_){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Nn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let _=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function av(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,v){let M=v.program;n.uniformBlockBinding(_,M)}function l(_,v){let M=s[_.id];M===void 0&&(p(_),M=h(_),s[_.id]=M,_.addEventListener("dispose",g));let w=v.program;n.updateUBOMapping(_,w);let E=t.render.frame;r[_.id]!==E&&(f(_),r[_.id]=E)}function h(_){let v=u();_.__bindingPointIndex=v;let M=i.createBuffer(),w=_.__size,E=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,w,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,M),M}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let v=s[_.id],M=_.uniforms,w=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let E=0,A=M.length;E<A;E++){let U=Array.isArray(M[E])?M[E]:[M[E]];for(let S=0,b=U.length;S<b;S++){let L=U[S];if(d(L,E,S,w)===!0){let K=L.__offset,V=Array.isArray(L.value)?L.value:[L.value],et=0;for(let X=0;X<V.length;X++){let W=V[X],ft=x(W);typeof W=="number"||typeof W=="boolean"?(L.__data[0]=W,i.bufferSubData(i.UNIFORM_BUFFER,K+et,L.__data)):W.isMatrix3?(L.__data[0]=W.elements[0],L.__data[1]=W.elements[1],L.__data[2]=W.elements[2],L.__data[3]=0,L.__data[4]=W.elements[3],L.__data[5]=W.elements[4],L.__data[6]=W.elements[5],L.__data[7]=0,L.__data[8]=W.elements[6],L.__data[9]=W.elements[7],L.__data[10]=W.elements[8],L.__data[11]=0):(W.toArray(L.__data,et),et+=ft.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,K,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(_,v,M,w){let E=_.value,A=v+"_"+M;if(w[A]===void 0)return typeof E=="number"||typeof E=="boolean"?w[A]=E:w[A]=E.clone(),!0;{let U=w[A];if(typeof E=="number"||typeof E=="boolean"){if(U!==E)return w[A]=E,!0}else if(U.equals(E)===!1)return U.copy(E),!0}return!1}function p(_){let v=_.uniforms,M=0,w=16;for(let A=0,U=v.length;A<U;A++){let S=Array.isArray(v[A])?v[A]:[v[A]];for(let b=0,L=S.length;b<L;b++){let K=S[b],V=Array.isArray(K.value)?K.value:[K.value];for(let et=0,X=V.length;et<X;et++){let W=V[et],ft=x(W),st=M%w,Mt=st%ft.boundary,St=st+Mt;M+=Mt,St!==0&&w-St<ft.storage&&(M+=w-St),K.__data=new Float32Array(ft.storage/Float32Array.BYTES_PER_ELEMENT),K.__offset=M,M+=ft.storage}}}let E=M%w;return E>0&&(M+=w-E),_.__size=M,_.__cache={},this}function x(_){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=48,v.storage=48):_.isMatrix4?(v.boundary=64,v.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),v}function g(_){let v=_.target;v.removeEventListener("dispose",g);let M=o.indexOf(v.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function m(){for(let _ in s)i.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:c,update:l,dispose:m}}var sc=class{constructor(t={}){let{canvas:e=fm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let p=new Uint32Array(4),x=new Int32Array(4),g=null,m=null,_=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=wn,this.toneMapping=Ai,this.toneMappingExposure=1;let M=this,w=!1,E=0,A=0,U=null,S=-1,b=null,L=new Ge,K=new Ge,V=null,et=new At(0),X=0,W=e.width,ft=e.height,st=1,Mt=null,St=null,at=new Ge(0,0,W,ft),pt=new Ge(0,0,W,ft),Et=!1,nt=new To,it=!1,q=!1,tt=new ye,C=new ye,O=new k,G=new Ge,N={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},D=!1;function z(){return U===null?st:1}let R=n;function ht(I,J){return e.getContext(I,J)}try{let I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",mt,!1),e.addEventListener("webglcontextrestored",Lt,!1),e.addEventListener("webglcontextcreationerror",Pt,!1),R===null){let J="webgl2";if(R=ht(J,I),R===null)throw ht(J)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let ot,yt,wt,Jt,Dt,F,T,Q,ut,vt,dt,qt,Rt,Ot,Nt,gt,Ct,Ht,Bt,kt,Kt,ne,Pe,$;function It(){ot=new Eg(R),ot.init(),ne=new ev(R,ot),yt=new xg(R,ot,t,ne),wt=new jx(R,ot),yt.reverseDepthBuffer&&f&&wt.buffers.depth.setReversed(!0),Jt=new Tg(R),Dt=new kx,F=new tv(R,ot,wt,Dt,yt,ne,Jt),T=new _g(M),Q=new bg(M),ut=new Lm(R),Pe=new mg(R,ut),vt=new wg(R,ut,Jt,Pe),dt=new Rg(R,vt,ut,Jt),Bt=new Ag(R,yt,F),gt=new vg(Dt),qt=new Ox(M,T,Q,ot,yt,Pe,gt),Rt=new ov(M,Dt),Ot=new zx,Nt=new Yx(ot),Ht=new pg(M,T,Q,wt,dt,d,c),Ct=new Jx(M,dt,yt),$=new av(R,Jt,yt,wt),kt=new gg(R,ot,Jt),Kt=new Sg(R,ot,Jt),Jt.programs=qt.programs,M.capabilities=yt,M.extensions=ot,M.properties=Dt,M.renderLists=Ot,M.shadowMap=Ct,M.state=wt,M.info=Jt}It();let lt=new Nh(M,R);this.xr=lt,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let I=ot.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=ot.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return st},this.setPixelRatio=function(I){I!==void 0&&(st=I,this.setSize(W,ft,!1))},this.getSize=function(I){return I.set(W,ft)},this.setSize=function(I,J,H=!0){if(lt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=I,ft=J,e.width=Math.floor(I*st),e.height=Math.floor(J*st),H===!0&&(e.style.width=I+"px",e.style.height=J+"px"),this.setViewport(0,0,I,J)},this.getDrawingBufferSize=function(I){return I.set(W*st,ft*st).floor()},this.setDrawingBufferSize=function(I,J,H){W=I,ft=J,st=H,e.width=Math.floor(I*H),e.height=Math.floor(J*H),this.setViewport(0,0,I,J)},this.getCurrentViewport=function(I){return I.copy(L)},this.getViewport=function(I){return I.copy(at)},this.setViewport=function(I,J,H,rt){I.isVector4?at.set(I.x,I.y,I.z,I.w):at.set(I,J,H,rt),wt.viewport(L.copy(at).multiplyScalar(st).round())},this.getScissor=function(I){return I.copy(pt)},this.setScissor=function(I,J,H,rt){I.isVector4?pt.set(I.x,I.y,I.z,I.w):pt.set(I,J,H,rt),wt.scissor(K.copy(pt).multiplyScalar(st).round())},this.getScissorTest=function(){return Et},this.setScissorTest=function(I){wt.setScissorTest(Et=I)},this.setOpaqueSort=function(I){Mt=I},this.setTransparentSort=function(I){St=I},this.getClearColor=function(I){return I.copy(Ht.getClearColor())},this.setClearColor=function(){Ht.setClearColor.apply(Ht,arguments)},this.getClearAlpha=function(){return Ht.getClearAlpha()},this.setClearAlpha=function(){Ht.setClearAlpha.apply(Ht,arguments)},this.clear=function(I=!0,J=!0,H=!0){let rt=0;if(I){let j=!1;if(U!==null){let _t=U.texture.format;j=_t===df||_t===uf||_t===ff}if(j){let _t=U.texture.type,Ft=_t===$i||_t===Ji||_t===wo||_t===Pr||_t===cf||_t===lf,jt=Ht.getClearColor(),Wt=Ht.getClearAlpha(),ce=jt.r,pe=jt.g,Qt=jt.b;Ft?(p[0]=ce,p[1]=pe,p[2]=Qt,p[3]=Wt,R.clearBufferuiv(R.COLOR,0,p)):(x[0]=ce,x[1]=pe,x[2]=Qt,x[3]=Wt,R.clearBufferiv(R.COLOR,0,x))}else rt|=R.COLOR_BUFFER_BIT}J&&(rt|=R.DEPTH_BUFFER_BIT),H&&(rt|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(rt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",mt,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),Ot.dispose(),Nt.dispose(),Dt.dispose(),T.dispose(),Q.dispose(),dt.dispose(),Pe.dispose(),$.dispose(),qt.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",Js),lt.removeEventListener("sessionend",Ni),_i.stop()};function mt(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function Lt(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let I=Jt.autoReset,J=Ct.enabled,H=Ct.autoUpdate,rt=Ct.needsUpdate,j=Ct.type;It(),Jt.autoReset=I,Ct.enabled=J,Ct.autoUpdate=H,Ct.needsUpdate=rt,Ct.type=j}function Pt(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function se(I){let J=I.target;J.removeEventListener("dispose",se),qe(J)}function qe(I){bn(I),Dt.remove(I)}function bn(I){let J=Dt.get(I).programs;J!==void 0&&(J.forEach(function(H){qt.releaseProgram(H)}),I.isShaderMaterial&&qt.releaseShaderCache(I))}this.renderBufferDirect=function(I,J,H,rt,j,_t){J===null&&(J=N);let Ft=j.isMesh&&j.matrixWorld.determinant()<0,jt=kn(I,J,H,rt,j);wt.setMaterial(rt,Ft);let Wt=H.index,ce=1;if(rt.wireframe===!0){if(Wt=vt.getWireframeAttribute(H),Wt===void 0)return;ce=2}let pe=H.drawRange,Qt=H.attributes.position,Se=pe.start*ce,ke=(pe.start+pe.count)*ce;_t!==null&&(Se=Math.max(Se,_t.start*ce),ke=Math.min(ke,(_t.start+_t.count)*ce)),Wt!==null?(Se=Math.max(Se,0),ke=Math.min(ke,Wt.count)):Qt!=null&&(Se=Math.max(Se,0),ke=Math.min(ke,Qt.count));let Be=ke-Se;if(Be<0||Be===1/0)return;Pe.setup(j,rt,jt,H,Wt);let Cn,Re=kt;if(Wt!==null&&(Cn=ut.get(Wt),Re=Kt,Re.setIndex(Cn)),j.isMesh)rt.wireframe===!0?(wt.setLineWidth(rt.wireframeLinewidth*z()),Re.setMode(R.LINES)):Re.setMode(R.TRIANGLES);else if(j.isLine){let ee=rt.linewidth;ee===void 0&&(ee=1),wt.setLineWidth(ee*z()),j.isLineSegments?Re.setMode(R.LINES):j.isLineLoop?Re.setMode(R.LINE_LOOP):Re.setMode(R.LINE_STRIP)}else j.isPoints?Re.setMode(R.POINTS):j.isSprite&&Re.setMode(R.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)Re.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(ot.get("WEBGL_multi_draw"))Re.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let ee=j._multiDrawStarts,Hn=j._multiDrawCounts,$t=j._multiDrawCount,sn=Wt?ut.get(Wt).bytesPerElement:1,Oi=Dt.get(rt).currentProgram.getUniforms();for(let Je=0;Je<$t;Je++)Oi.setValue(R,"_gl_DrawID",Je),Re.render(ee[Je]/sn,Hn[Je])}else if(j.isInstancedMesh)Re.renderInstances(Se,Be,j.count);else if(H.isInstancedBufferGeometry){let ee=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Hn=Math.min(H.instanceCount,ee);Re.renderInstances(Se,Be,Hn)}else Re.render(Se,Be)};function Ie(I,J,H){I.transparent===!0&&I.side===ae&&I.forceSinglePass===!1?(I.side=Nn,I.needsUpdate=!0,li(I,J,H),I.side=Ri,I.needsUpdate=!0,li(I,J,H),I.side=ae):li(I,J,H)}this.compile=function(I,J,H=null){H===null&&(H=I),m=Nt.get(H),m.init(J),v.push(m),H.traverseVisible(function(j){j.isLight&&j.layers.test(J.layers)&&(m.pushLight(j),j.castShadow&&m.pushShadow(j))}),I!==H&&I.traverseVisible(function(j){j.isLight&&j.layers.test(J.layers)&&(m.pushLight(j),j.castShadow&&m.pushShadow(j))}),m.setupLights();let rt=new Set;return I.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let _t=j.material;if(_t)if(Array.isArray(_t))for(let Ft=0;Ft<_t.length;Ft++){let jt=_t[Ft];Ie(jt,H,j),rt.add(jt)}else Ie(_t,H,j),rt.add(_t)}),v.pop(),m=null,rt},this.compileAsync=function(I,J,H=null){let rt=this.compile(I,J,H);return new Promise(j=>{function _t(){if(rt.forEach(function(Ft){Dt.get(Ft).currentProgram.isReady()&&rt.delete(Ft)}),rt.size===0){j(I);return}setTimeout(_t,10)}ot.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let On=null;function Rn(I){On&&On(I)}function Js(){_i.stop()}function Ni(){_i.start()}let _i=new _d;_i.setAnimationLoop(Rn),typeof self<"u"&&_i.setContext(self),this.setAnimationLoop=function(I){On=I,lt.setAnimationLoop(I),I===null?_i.stop():_i.start()},lt.addEventListener("sessionstart",Js),lt.addEventListener("sessionend",Ni),this.render=function(I,J){if(J!==void 0&&J.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(J),J=lt.getCamera()),I.isScene===!0&&I.onBeforeRender(M,I,J,U),m=Nt.get(I,v.length),m.init(J),v.push(m),C.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),nt.setFromProjectionMatrix(C),q=this.localClippingEnabled,it=gt.init(this.clippingPlanes,q),g=Ot.get(I,_.length),g.init(),_.push(g),lt.enabled===!0&&lt.isPresenting===!0){let _t=M.xr.getDepthSensingMesh();_t!==null&&Jr(_t,J,-1/0,M.sortObjects)}Jr(I,J,0,M.sortObjects),g.finish(),M.sortObjects===!0&&g.sort(Mt,St),D=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,D&&Ht.addToRenderList(g,I),this.info.render.frame++,it===!0&&gt.beginShadows();let H=m.state.shadowsArray;Ct.render(H,I,J),it===!0&&gt.endShadows(),this.info.autoReset===!0&&this.info.reset();let rt=g.opaque,j=g.transmissive;if(m.setupLights(),J.isArrayCamera){let _t=J.cameras;if(j.length>0)for(let Ft=0,jt=_t.length;Ft<jt;Ft++){let Wt=_t[Ft];Ks(rt,j,I,Wt)}D&&Ht.render(I);for(let Ft=0,jt=_t.length;Ft<jt;Ft++){let Wt=_t[Ft];le(g,I,Wt,Wt.viewport)}}else j.length>0&&Ks(rt,j,I,J),D&&Ht.render(I),le(g,I,J);U!==null&&(F.updateMultisampleRenderTarget(U),F.updateRenderTargetMipmap(U)),I.isScene===!0&&I.onAfterRender(M,I,J),Pe.resetDefaultState(),S=-1,b=null,v.pop(),v.length>0?(m=v[v.length-1],it===!0&&gt.setGlobalState(M.clippingPlanes,m.state.camera)):m=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function Jr(I,J,H,rt){if(I.visible===!1)return;if(I.layers.test(J.layers)){if(I.isGroup)H=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(J);else if(I.isLight)m.pushLight(I),I.castShadow&&m.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||nt.intersectsSprite(I)){rt&&G.setFromMatrixPosition(I.matrixWorld).applyMatrix4(C);let Ft=dt.update(I),jt=I.material;jt.visible&&g.push(I,Ft,jt,H,G.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||nt.intersectsObject(I))){let Ft=dt.update(I),jt=I.material;if(rt&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),G.copy(I.boundingSphere.center)):(Ft.boundingSphere===null&&Ft.computeBoundingSphere(),G.copy(Ft.boundingSphere.center)),G.applyMatrix4(I.matrixWorld).applyMatrix4(C)),Array.isArray(jt)){let Wt=Ft.groups;for(let ce=0,pe=Wt.length;ce<pe;ce++){let Qt=Wt[ce],Se=jt[Qt.materialIndex];Se&&Se.visible&&g.push(I,Ft,Se,H,G.z,Qt)}}else jt.visible&&g.push(I,Ft,jt,H,G.z,null)}}let _t=I.children;for(let Ft=0,jt=_t.length;Ft<jt;Ft++)Jr(_t[Ft],J,H,rt)}function le(I,J,H,rt){let j=I.opaque,_t=I.transmissive,Ft=I.transparent;m.setupLightsView(H),it===!0&&gt.setGlobalState(M.clippingPlanes,H),rt&&wt.viewport(L.copy(rt)),j.length>0&&js(j,J,H),_t.length>0&&js(_t,J,H),Ft.length>0&&js(Ft,J,H),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function Ks(I,J,H,rt){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[rt.id]===void 0&&(m.state.transmissionRenderTarget[rt.id]=new Tn(1,1,{generateMipmaps:!0,type:ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float")?Ii:$i,minFilter:Bs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ce.workingColorSpace}));let _t=m.state.transmissionRenderTarget[rt.id],Ft=rt.viewport||L;_t.setSize(Ft.z,Ft.w);let jt=M.getRenderTarget();M.setRenderTarget(_t),M.getClearColor(et),X=M.getClearAlpha(),X<1&&M.setClearColor(16777215,.5),M.clear(),D&&Ht.render(H);let Wt=M.toneMapping;M.toneMapping=Ai;let ce=rt.viewport;if(rt.viewport!==void 0&&(rt.viewport=void 0),m.setupLightsView(rt),it===!0&&gt.setGlobalState(M.clippingPlanes,rt),js(I,H,rt),F.updateMultisampleRenderTarget(_t),F.updateRenderTargetMipmap(_t),ot.has("WEBGL_multisampled_render_to_texture")===!1){let pe=!1;for(let Qt=0,Se=J.length;Qt<Se;Qt++){let ke=J[Qt],Be=ke.object,Cn=ke.geometry,Re=ke.material,ee=ke.group;if(Re.side===ae&&Be.layers.test(rt.layers)){let Hn=Re.side;Re.side=Nn,Re.needsUpdate=!0,ia(Be,H,rt,Cn,Re,ee),Re.side=Hn,Re.needsUpdate=!0,pe=!0}}pe===!0&&(F.updateMultisampleRenderTarget(_t),F.updateRenderTargetMipmap(_t))}M.setRenderTarget(jt),M.setClearColor(et,X),ce!==void 0&&(rt.viewport=ce),M.toneMapping=Wt}function js(I,J,H){let rt=J.isScene===!0?J.overrideMaterial:null;for(let j=0,_t=I.length;j<_t;j++){let Ft=I[j],jt=Ft.object,Wt=Ft.geometry,ce=rt===null?Ft.material:rt,pe=Ft.group;jt.layers.test(H.layers)&&ia(jt,J,H,Wt,ce,pe)}}function ia(I,J,H,rt,j,_t){I.onBeforeRender(M,J,H,rt,j,_t),I.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),j.onBeforeRender(M,J,H,rt,I,_t),j.transparent===!0&&j.side===ae&&j.forceSinglePass===!1?(j.side=Nn,j.needsUpdate=!0,M.renderBufferDirect(H,J,rt,j,I,_t),j.side=Ri,j.needsUpdate=!0,M.renderBufferDirect(H,J,rt,j,I,_t),j.side=ae):M.renderBufferDirect(H,J,rt,j,I,_t),I.onAfterRender(M,J,H,rt,j,_t)}function li(I,J,H){J.isScene!==!0&&(J=N);let rt=Dt.get(I),j=m.state.lights,_t=m.state.shadowsArray,Ft=j.state.version,jt=qt.getParameters(I,j.state,_t,J,H),Wt=qt.getProgramCacheKey(jt),ce=rt.programs;rt.environment=I.isMeshStandardMaterial?J.environment:null,rt.fog=J.fog,rt.envMap=(I.isMeshStandardMaterial?Q:T).get(I.envMap||rt.environment),rt.envMapRotation=rt.environment!==null&&I.envMap===null?J.environmentRotation:I.envMapRotation,ce===void 0&&(I.addEventListener("dispose",se),ce=new Map,rt.programs=ce);let pe=ce.get(Wt);if(pe!==void 0){if(rt.currentProgram===pe&&rt.lightsStateVersion===Ft)return xn(I,jt),pe}else jt.uniforms=qt.getUniforms(I),I.onBeforeCompile(jt,M),pe=qt.acquireProgram(jt,Wt),ce.set(Wt,pe),rt.uniforms=jt.uniforms;let Qt=rt.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Qt.clippingPlanes=gt.uniform),xn(I,jt),rt.needsLights=Bi(I),rt.lightsStateVersion=Ft,rt.needsLights&&(Qt.ambientLightColor.value=j.state.ambient,Qt.lightProbe.value=j.state.probe,Qt.directionalLights.value=j.state.directional,Qt.directionalLightShadows.value=j.state.directionalShadow,Qt.spotLights.value=j.state.spot,Qt.spotLightShadows.value=j.state.spotShadow,Qt.rectAreaLights.value=j.state.rectArea,Qt.ltc_1.value=j.state.rectAreaLTC1,Qt.ltc_2.value=j.state.rectAreaLTC2,Qt.pointLights.value=j.state.point,Qt.pointLightShadows.value=j.state.pointShadow,Qt.hemisphereLights.value=j.state.hemi,Qt.directionalShadowMap.value=j.state.directionalShadowMap,Qt.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Qt.spotShadowMap.value=j.state.spotShadowMap,Qt.spotLightMatrix.value=j.state.spotLightMatrix,Qt.spotLightMap.value=j.state.spotLightMap,Qt.pointShadowMap.value=j.state.pointShadowMap,Qt.pointShadowMatrix.value=j.state.pointShadowMatrix),rt.currentProgram=pe,rt.uniformsList=null,pe}function Kr(I){if(I.uniformsList===null){let J=I.currentProgram.getUniforms();I.uniformsList=Ar.seqWithValue(J.seq,I.uniforms)}return I.uniformsList}function xn(I,J){let H=Dt.get(I);H.outputColorSpace=J.outputColorSpace,H.batching=J.batching,H.batchingColor=J.batchingColor,H.instancing=J.instancing,H.instancingColor=J.instancingColor,H.instancingMorph=J.instancingMorph,H.skinning=J.skinning,H.morphTargets=J.morphTargets,H.morphNormals=J.morphNormals,H.morphColors=J.morphColors,H.morphTargetsCount=J.morphTargetsCount,H.numClippingPlanes=J.numClippingPlanes,H.numIntersection=J.numClipIntersection,H.vertexAlphas=J.vertexAlphas,H.vertexTangents=J.vertexTangents,H.toneMapping=J.toneMapping}function kn(I,J,H,rt,j){J.isScene!==!0&&(J=N),F.resetTextureUnits();let _t=J.fog,Ft=rt.isMeshStandardMaterial?J.environment:null,jt=U===null?M.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:ps,Wt=(rt.isMeshStandardMaterial?Q:T).get(rt.envMap||Ft),ce=rt.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pe=!!H.attributes.tangent&&(!!rt.normalMap||rt.anisotropy>0),Qt=!!H.morphAttributes.position,Se=!!H.morphAttributes.normal,ke=!!H.morphAttributes.color,Be=Ai;rt.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Be=M.toneMapping);let Cn=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Re=Cn!==void 0?Cn.length:0,ee=Dt.get(rt),Hn=m.state.lights;if(it===!0&&(q===!0||I!==b)){let dn=I===b&&rt.id===S;gt.setState(rt,I,dn)}let $t=!1;rt.version===ee.__version?(ee.needsLights&&ee.lightsStateVersion!==Hn.state.version||ee.outputColorSpace!==jt||j.isBatchedMesh&&ee.batching===!1||!j.isBatchedMesh&&ee.batching===!0||j.isBatchedMesh&&ee.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&ee.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&ee.instancing===!1||!j.isInstancedMesh&&ee.instancing===!0||j.isSkinnedMesh&&ee.skinning===!1||!j.isSkinnedMesh&&ee.skinning===!0||j.isInstancedMesh&&ee.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&ee.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&ee.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&ee.instancingMorph===!1&&j.morphTexture!==null||ee.envMap!==Wt||rt.fog===!0&&ee.fog!==_t||ee.numClippingPlanes!==void 0&&(ee.numClippingPlanes!==gt.numPlanes||ee.numIntersection!==gt.numIntersection)||ee.vertexAlphas!==ce||ee.vertexTangents!==pe||ee.morphTargets!==Qt||ee.morphNormals!==Se||ee.morphColors!==ke||ee.toneMapping!==Be||ee.morphTargetsCount!==Re)&&($t=!0):($t=!0,ee.__version=rt.version);let sn=ee.currentProgram;$t===!0&&(sn=li(rt,J,j));let Oi=!1,Je=!1,He=!1,Gt=sn.getUniforms(),fn=ee.uniforms;if(wt.useProgram(sn.program)&&(Oi=!0,Je=!0,He=!0),rt.id!==S&&(S=rt.id,Je=!0),Oi||b!==I){wt.buffers.depth.getReversed()?(tt.copy(I.projectionMatrix),dm(tt),pm(tt),Gt.setValue(R,"projectionMatrix",tt)):Gt.setValue(R,"projectionMatrix",I.projectionMatrix),Gt.setValue(R,"viewMatrix",I.matrixWorldInverse);let ki=Gt.map.cameraPosition;ki!==void 0&&ki.setValue(R,O.setFromMatrixPosition(I.matrixWorld)),yt.logarithmicDepthBuffer&&Gt.setValue(R,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(rt.isMeshPhongMaterial||rt.isMeshToonMaterial||rt.isMeshLambertMaterial||rt.isMeshBasicMaterial||rt.isMeshStandardMaterial||rt.isShaderMaterial)&&Gt.setValue(R,"isOrthographic",I.isOrthographicCamera===!0),b!==I&&(b=I,Je=!0,He=!0)}if(j.isSkinnedMesh){Gt.setOptional(R,j,"bindMatrix"),Gt.setOptional(R,j,"bindMatrixInverse");let dn=j.skeleton;dn&&(dn.boneTexture===null&&dn.computeBoneTexture(),Gt.setValue(R,"boneTexture",dn.boneTexture,F))}j.isBatchedMesh&&(Gt.setOptional(R,j,"batchingTexture"),Gt.setValue(R,"batchingTexture",j._matricesTexture,F),Gt.setOptional(R,j,"batchingIdTexture"),Gt.setValue(R,"batchingIdTexture",j._indirectTexture,F),Gt.setOptional(R,j,"batchingColorTexture"),j._colorsTexture!==null&&Gt.setValue(R,"batchingColorTexture",j._colorsTexture,F));let Mi=H.morphAttributes;if((Mi.position!==void 0||Mi.normal!==void 0||Mi.color!==void 0)&&Bt.update(j,H,sn),(Je||ee.receiveShadow!==j.receiveShadow)&&(ee.receiveShadow=j.receiveShadow,Gt.setValue(R,"receiveShadow",j.receiveShadow)),rt.isMeshGouraudMaterial&&rt.envMap!==null&&(fn.envMap.value=Wt,fn.flipEnvMap.value=Wt.isCubeTexture&&Wt.isRenderTargetTexture===!1?-1:1),rt.isMeshStandardMaterial&&rt.envMap===null&&J.environment!==null&&(fn.envMapIntensity.value=J.environmentIntensity),Je&&(Gt.setValue(R,"toneMappingExposure",M.toneMappingExposure),ee.needsLights&&Fi(fn,He),_t&&rt.fog===!0&&Rt.refreshFogUniforms(fn,_t),Rt.refreshMaterialUniforms(fn,rt,st,ft,m.state.transmissionRenderTarget[I.id]),Ar.upload(R,Kr(ee),fn,F)),rt.isShaderMaterial&&rt.uniformsNeedUpdate===!0&&(Ar.upload(R,Kr(ee),fn,F),rt.uniformsNeedUpdate=!1),rt.isSpriteMaterial&&Gt.setValue(R,"center",j.center),Gt.setValue(R,"modelViewMatrix",j.modelViewMatrix),Gt.setValue(R,"normalMatrix",j.normalMatrix),Gt.setValue(R,"modelMatrix",j.matrixWorld),rt.isShaderMaterial||rt.isRawShaderMaterial){let dn=rt.uniformsGroups;for(let ki=0,zn=dn.length;ki<zn;ki++){let yi=dn[ki];$.update(yi,sn),$.bind(yi,sn)}}return sn}function Fi(I,J){I.ambientLightColor.needsUpdate=J,I.lightProbe.needsUpdate=J,I.directionalLights.needsUpdate=J,I.directionalLightShadows.needsUpdate=J,I.pointLights.needsUpdate=J,I.pointLightShadows.needsUpdate=J,I.spotLights.needsUpdate=J,I.spotLightShadows.needsUpdate=J,I.rectAreaLights.needsUpdate=J,I.hemisphereLights.needsUpdate=J}function Bi(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(I,J,H){Dt.get(I.texture).__webglTexture=J,Dt.get(I.depthTexture).__webglTexture=H;let rt=Dt.get(I);rt.__hasExternalTextures=!0,rt.__autoAllocateDepthBuffer=H===void 0,rt.__autoAllocateDepthBuffer||ot.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),rt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(I,J){let H=Dt.get(I);H.__webglFramebuffer=J,H.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(I,J=0,H=0){U=I,E=J,A=H;let rt=!0,j=null,_t=!1,Ft=!1;if(I){let Wt=Dt.get(I);if(Wt.__useDefaultFramebuffer!==void 0)wt.bindFramebuffer(R.FRAMEBUFFER,null),rt=!1;else if(Wt.__webglFramebuffer===void 0)F.setupRenderTarget(I);else if(Wt.__hasExternalTextures)F.rebindTextures(I,Dt.get(I.texture).__webglTexture,Dt.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Qt=I.depthTexture;if(Wt.__boundDepthTexture!==Qt){if(Qt!==null&&Dt.has(Qt)&&(I.width!==Qt.image.width||I.height!==Qt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");F.setupDepthRenderbuffer(I)}}let ce=I.texture;(ce.isData3DTexture||ce.isDataArrayTexture||ce.isCompressedArrayTexture)&&(Ft=!0);let pe=Dt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(pe[J])?j=pe[J][H]:j=pe[J],_t=!0):I.samples>0&&F.useMultisampledRTT(I)===!1?j=Dt.get(I).__webglMultisampledFramebuffer:Array.isArray(pe)?j=pe[H]:j=pe,L.copy(I.viewport),K.copy(I.scissor),V=I.scissorTest}else L.copy(at).multiplyScalar(st).floor(),K.copy(pt).multiplyScalar(st).floor(),V=Et;if(wt.bindFramebuffer(R.FRAMEBUFFER,j)&&rt&&wt.drawBuffers(I,j),wt.viewport(L),wt.scissor(K),wt.setScissorTest(V),_t){let Wt=Dt.get(I.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+J,Wt.__webglTexture,H)}else if(Ft){let Wt=Dt.get(I.texture),ce=J||0;R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,Wt.__webglTexture,H||0,ce)}S=-1},this.readRenderTargetPixels=function(I,J,H,rt,j,_t,Ft){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let jt=Dt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ft!==void 0&&(jt=jt[Ft]),jt){wt.bindFramebuffer(R.FRAMEBUFFER,jt);try{let Wt=I.texture,ce=Wt.format,pe=Wt.type;if(!yt.textureFormatReadable(ce)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!yt.textureTypeReadable(pe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=I.width-rt&&H>=0&&H<=I.height-j&&R.readPixels(J,H,rt,j,ne.convert(ce),ne.convert(pe),_t)}finally{let Wt=U!==null?Dt.get(U).__webglFramebuffer:null;wt.bindFramebuffer(R.FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(I,J,H,rt,j,_t,Ft){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let jt=Dt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ft!==void 0&&(jt=jt[Ft]),jt){let Wt=I.texture,ce=Wt.format,pe=Wt.type;if(!yt.textureFormatReadable(ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!yt.textureTypeReadable(pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(J>=0&&J<=I.width-rt&&H>=0&&H<=I.height-j){wt.bindFramebuffer(R.FRAMEBUFFER,jt);let Qt=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,Qt),R.bufferData(R.PIXEL_PACK_BUFFER,_t.byteLength,R.STREAM_READ),R.readPixels(J,H,rt,j,ne.convert(ce),ne.convert(pe),0);let Se=U!==null?Dt.get(U).__webglFramebuffer:null;wt.bindFramebuffer(R.FRAMEBUFFER,Se);let ke=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await um(R,ke,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,Qt),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,_t),R.deleteBuffer(Qt),R.deleteSync(ke),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(I,J=null,H=0){I.isTexture!==!0&&(xo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),J=arguments[0]||null,I=arguments[1]);let rt=Math.pow(2,-H),j=Math.floor(I.image.width*rt),_t=Math.floor(I.image.height*rt),Ft=J!==null?J.x:0,jt=J!==null?J.y:0;F.setTexture2D(I,0),R.copyTexSubImage2D(R.TEXTURE_2D,H,0,0,Ft,jt,j,_t),wt.unbindTexture()},this.copyTextureToTexture=function(I,J,H=null,rt=null,j=0){I.isTexture!==!0&&(xo("WebGLRenderer: copyTextureToTexture function signature has changed."),rt=arguments[0]||null,I=arguments[1],J=arguments[2],j=arguments[3]||0,H=null);let _t,Ft,jt,Wt,ce,pe,Qt,Se,ke,Be=I.isCompressedTexture?I.mipmaps[j]:I.image;H!==null?(_t=H.max.x-H.min.x,Ft=H.max.y-H.min.y,jt=H.isBox3?H.max.z-H.min.z:1,Wt=H.min.x,ce=H.min.y,pe=H.isBox3?H.min.z:0):(_t=Be.width,Ft=Be.height,jt=Be.depth||1,Wt=0,ce=0,pe=0),rt!==null?(Qt=rt.x,Se=rt.y,ke=rt.z):(Qt=0,Se=0,ke=0);let Cn=ne.convert(J.format),Re=ne.convert(J.type),ee;J.isData3DTexture?(F.setTexture3D(J,0),ee=R.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(F.setTexture2DArray(J,0),ee=R.TEXTURE_2D_ARRAY):(F.setTexture2D(J,0),ee=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,J.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,J.unpackAlignment);let Hn=R.getParameter(R.UNPACK_ROW_LENGTH),$t=R.getParameter(R.UNPACK_IMAGE_HEIGHT),sn=R.getParameter(R.UNPACK_SKIP_PIXELS),Oi=R.getParameter(R.UNPACK_SKIP_ROWS),Je=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,Be.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Be.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Wt),R.pixelStorei(R.UNPACK_SKIP_ROWS,ce),R.pixelStorei(R.UNPACK_SKIP_IMAGES,pe);let He=I.isDataArrayTexture||I.isData3DTexture,Gt=J.isDataArrayTexture||J.isData3DTexture;if(I.isRenderTargetTexture||I.isDepthTexture){let fn=Dt.get(I),Mi=Dt.get(J),dn=Dt.get(fn.__renderTarget),ki=Dt.get(Mi.__renderTarget);wt.bindFramebuffer(R.READ_FRAMEBUFFER,dn.__webglFramebuffer),wt.bindFramebuffer(R.DRAW_FRAMEBUFFER,ki.__webglFramebuffer);for(let zn=0;zn<jt;zn++)He&&R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Dt.get(I).__webglTexture,j,pe+zn),I.isDepthTexture?(Gt&&R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Dt.get(J).__webglTexture,j,ke+zn),R.blitFramebuffer(Wt,ce,_t,Ft,Qt,Se,_t,Ft,R.DEPTH_BUFFER_BIT,R.NEAREST)):Gt?R.copyTexSubImage3D(ee,j,Qt,Se,ke+zn,Wt,ce,_t,Ft):R.copyTexSubImage2D(ee,j,Qt,Se,ke+zn,Wt,ce,_t,Ft);wt.bindFramebuffer(R.READ_FRAMEBUFFER,null),wt.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else Gt?I.isDataTexture||I.isData3DTexture?R.texSubImage3D(ee,j,Qt,Se,ke,_t,Ft,jt,Cn,Re,Be.data):J.isCompressedArrayTexture?R.compressedTexSubImage3D(ee,j,Qt,Se,ke,_t,Ft,jt,Cn,Be.data):R.texSubImage3D(ee,j,Qt,Se,ke,_t,Ft,jt,Cn,Re,Be):I.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,j,Qt,Se,_t,Ft,Cn,Re,Be.data):I.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,j,Qt,Se,Be.width,Be.height,Cn,Be.data):R.texSubImage2D(R.TEXTURE_2D,j,Qt,Se,_t,Ft,Cn,Re,Be);R.pixelStorei(R.UNPACK_ROW_LENGTH,Hn),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,$t),R.pixelStorei(R.UNPACK_SKIP_PIXELS,sn),R.pixelStorei(R.UNPACK_SKIP_ROWS,Oi),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Je),j===0&&J.generateMipmaps&&R.generateMipmap(ee),wt.unbindTexture()},this.copyTextureToTexture3D=function(I,J,H=null,rt=null,j=0){return I.isTexture!==!0&&(xo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,rt=arguments[1]||null,I=arguments[2],J=arguments[3],j=arguments[4]||0),xo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(I,J,H,rt,j)},this.initRenderTarget=function(I){Dt.get(I).__webglFramebuffer===void 0&&F.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?F.setTextureCube(I,0):I.isData3DTexture?F.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?F.setTexture2DArray(I,0):F.setTexture2D(I,0),wt.unbindTexture()},this.resetState=function(){E=0,A=0,U=null,wt.reset(),Pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ce._getUnpackColorSpace()}},rc=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new At(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Fr=class extends tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ti,this.environmentIntensity=1,this.environmentRotation=new ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},oc=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Mh,this.updateRanges=[],this.version=0,this.uuid=us()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=us()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=us()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Gn=new k,Ro=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Gn.fromBufferAttribute(this,e),Gn.applyMatrix4(t),this.setXYZ(e,Gn.x,Gn.y,Gn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Gn.fromBufferAttribute(this,e),Gn.applyNormalMatrix(t),this.setXYZ(e,Gn.x,Gn.y,Gn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Gn.fromBufferAttribute(this,e),Gn.transformDirection(t),this.setXYZ(e,Gn.x,Gn.y,Gn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=wi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ve(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Ve(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=wi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=wi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=wi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=wi(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ve(e,this.array),n=Ve(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ve(e,this.array),n=Ve(n,this.array),s=Ve(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ve(e,this.array),n=Ve(n,this.array),s=Ve(s,this.array),r=Ve(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ze(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Co=class extends ei{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new At(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},vr,lo=new k,_r=new k,Mr=new k,yr=new Vt,ho=new Vt,wd=new ye,Pa=new k,fo=new k,Da=new k,Wu=new Vt,Cl=new Vt,Xu=new Vt,ac=class extends tn{constructor(t=new Co){if(super(),this.isSprite=!0,this.type="Sprite",vr===void 0){vr=new be;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new oc(e,5);vr.setIndex([0,1,2,0,2,3]),vr.setAttribute("position",new Ro(n,3,0,!1)),vr.setAttribute("uv",new Ro(n,2,3,!1))}this.geometry=vr,this.material=t,this.center=new Vt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),_r.setFromMatrixScale(this.matrixWorld),wd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Mr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&_r.multiplyScalar(-Mr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;La(Pa.set(-.5,-.5,0),Mr,o,_r,s,r),La(fo.set(.5,-.5,0),Mr,o,_r,s,r),La(Da.set(.5,.5,0),Mr,o,_r,s,r),Wu.set(0,0),Cl.set(1,0),Xu.set(1,1);let a=t.ray.intersectTriangle(Pa,fo,Da,!1,lo);if(a===null&&(La(fo.set(-.5,.5,0),Mr,o,_r,s,r),Cl.set(0,1),a=t.ray.intersectTriangle(Pa,Da,fo,!1,lo),a===null))return;let c=t.ray.origin.distanceTo(lo);c<t.near||c>t.far||e.push({distance:c,point:lo.clone(),uv:hs.getInterpolation(lo,Pa,fo,Da,Wu,Cl,Xu,new Vt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function La(i,t,e,n,s,r){yr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(ho.x=r*yr.x-s*yr.y,ho.y=s*yr.x+r*yr.y):ho.copy(yr),i.copy(t),i.x+=ho.x,i.y+=ho.y,i.applyMatrix4(wd)}var Io=class extends Zn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Sn,h=Sn,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qi=class extends Ze{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},br=new ye,qu=new ye,Ua=[],Yu=new Ki,cv=new ye,uo=new bt,po=new ji,ai=class extends bt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Qi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,cv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ki),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,br),Yu.copy(t.boundingBox).applyMatrix4(br),this.boundingBox.union(Yu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ji),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,br),po.copy(t.boundingSphere).applyMatrix4(br),this.boundingSphere.union(po)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(uo.geometry=this.geometry,uo.material=this.material,uo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),po.copy(this.boundingSphere),po.applyMatrix4(n),t.ray.intersectsSphere(po)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,br),qu.multiplyMatrices(n,br),uo.matrixWorld=qu,uo.raycast(t,Ua);for(let o=0,a=Ua.length;o<a;o++){let c=Ua[o];c.instanceId=r,c.object=this,e.push(c)}Ua.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Qi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Io(new Float32Array(s*this.count),s,this.count,hf,Si));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Po=class extends ei{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new At(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},cc=new k,lc=new k,Zu=new ye,mo=new So,Na=new ji,Il=new k,$u=new k,Fh=class extends tn{constructor(t=new be,e=new Po){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)cc.fromBufferAttribute(e,s-1),lc.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=cc.distanceTo(lc);t.setAttribute("lineDistance",new oe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Na.copy(n.boundingSphere),Na.applyMatrix4(s),Na.radius+=r,t.ray.intersectsSphere(Na)===!1)return;Zu.copy(s).invert(),mo.copy(t.ray).applyMatrix4(Zu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=d,g=p-1;x<g;x+=l){let m=h.getX(x),_=h.getX(x+1),v=Fa(this,t,mo,c,m,_);v&&e.push(v)}if(this.isLineLoop){let x=h.getX(p-1),g=h.getX(d),m=Fa(this,t,mo,c,x,g);m&&e.push(m)}}else{let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let x=d,g=p-1;x<g;x+=l){let m=Fa(this,t,mo,c,x,x+1);m&&e.push(m)}if(this.isLineLoop){let x=Fa(this,t,mo,c,p-1,d);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Fa(i,t,e,n,s,r){let o=i.geometry.attributes.position;if(cc.fromBufferAttribute(o,s),lc.fromBufferAttribute(o,r),e.distanceSqToSegment(cc,lc,Il,$u)>n)return;Il.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Il);if(!(c<t.near||c>t.far))return{distance:c,point:$u.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Ju=new k,Ku=new k,hc=class extends Fh{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Ju.fromBufferAttribute(e,s),Ku.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Ju.distanceTo(Ku);t.setAttribute("lineDistance",new oe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Bh=class extends ei{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new At(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ju=new ye,Oh=new So,Ba=new ji,Oa=new k,Do=class extends tn{constructor(t=new be,e=new Bh){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ba.copy(n.boundingSphere),Ba.applyMatrix4(s),Ba.radius+=r,t.ray.intersectsSphere(Ba)===!1)return;ju.copy(s).invert(),Oh.copy(t.ray).applyMatrix4(ju);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let p=f,x=d;p<x;p++){let g=l.getX(p);Oa.fromBufferAttribute(u,g),Qu(Oa,g,c,s,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=f,x=d;p<x;p++)Oa.fromBufferAttribute(u,p),Qu(Oa,p,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Qu(i,t,e,n,s,r,o){let a=Oh.distanceSqToPoint(i);if(a<e){let c=new k;Oh.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ks=class extends Zn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},xi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Vt:new k);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new k,s=[],r=[],o=[],a=new k,c=new ye;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new k)}r[0]=new k,o[0]=new k;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Ln(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Ln(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},fc=class extends xi{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Vt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},kh=class extends fc{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function gf(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var ka=new k,Pl=new gf,Dl=new gf,Ll=new gf,Lo=class extends xi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new k){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(ka.subVectors(s[0],s[1]).add(s[0]),l=ka);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ka.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ka),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),Pl.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,p,x,g),Dl.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,p,x,g),Ll.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(Pl.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Dl.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Ll.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(Pl.calc(c),Dl.calc(c),Ll.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new k().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function td(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function lv(i,t){let e=1-i;return e*e*t}function hv(i,t){return 2*(1-i)*i*t}function fv(i,t){return i*i*t}function Mo(i,t,e,n){return lv(i,t)+hv(i,e)+fv(i,n)}function uv(i,t){let e=1-i;return e*e*e*t}function dv(i,t){let e=1-i;return 3*e*e*i*t}function pv(i,t){return 3*(1-i)*i*i*t}function mv(i,t){return i*i*i*t}function yo(i,t,e,n,s){return uv(i,t)+dv(i,e)+pv(i,n)+mv(i,s)}var Hh=class extends xi{constructor(t=new Vt,e=new Vt,n=new Vt,s=new Vt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Vt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(yo(t,s.x,r.x,o.x,a.x),yo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},zh=class extends xi{constructor(t=new k,e=new k,n=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new k){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(yo(t,s.x,r.x,o.x,a.x),yo(t,s.y,r.y,o.y,a.y),yo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Vh=class extends xi{constructor(t=new Vt,e=new Vt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Vt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Vt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Gh=class extends xi{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wh=class extends xi{constructor(t=new Vt,e=new Vt,n=new Vt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Vt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Mo(t,s.x,r.x,o.x),Mo(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},uc=class extends xi{constructor(t=new k,e=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new k){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Mo(t,s.x,r.x,o.x),Mo(t,s.y,r.y,o.y),Mo(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xh=class extends xi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Vt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(td(a,c.x,l.x,h.x,u.x),td(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Vt().fromArray(s))}return this}},gv=Object.freeze({__proto__:null,ArcCurve:kh,CatmullRomCurve3:Lo,CubicBezierCurve:Hh,CubicBezierCurve3:zh,EllipseCurve:fc,LineCurve:Vh,LineCurve3:Gh,QuadraticBezierCurve:Wh,QuadraticBezierCurve3:uc,SplineCurve:Xh});var gn=class i extends be{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,x=[],g=n/2,m=0;_(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new oe(u,3)),this.setAttribute("normal",new oe(f,3)),this.setAttribute("uv",new oe(d,2));function _(){let M=new k,w=new k,E=0,A=(e-t)/n;for(let U=0;U<=r;U++){let S=[],b=U/r,L=b*(e-t)+t;for(let K=0;K<=s;K++){let V=K/s,et=V*c+a,X=Math.sin(et),W=Math.cos(et);w.x=L*X,w.y=-b*n+g,w.z=L*W,u.push(w.x,w.y,w.z),M.set(X,A,W).normalize(),f.push(M.x,M.y,M.z),d.push(V,1-b),S.push(p++)}x.push(S)}for(let U=0;U<s;U++)for(let S=0;S<r;S++){let b=x[S][U],L=x[S+1][U],K=x[S+1][U+1],V=x[S][U+1];(t>0||S!==0)&&(h.push(b,L,V),E+=3),(e>0||S!==r-1)&&(h.push(L,K,V),E+=3)}l.addGroup(m,E,0),m+=E}function v(M){let w=p,E=new Vt,A=new k,U=0,S=M===!0?t:e,b=M===!0?1:-1;for(let K=1;K<=s;K++)u.push(0,g*b,0),f.push(0,b,0),d.push(.5,.5),p++;let L=p;for(let K=0;K<=s;K++){let et=K/s*c+a,X=Math.cos(et),W=Math.sin(et);A.x=S*W,A.y=g*b,A.z=S*X,u.push(A.x,A.y,A.z),f.push(0,b,0),E.x=X*.5+.5,E.y=W*.5*b+.5,d.push(E.x,E.y),p++}for(let K=0;K<s;K++){let V=w+K,et=L+K;M===!0?h.push(et,et+1,V):h.push(et+1,et,V),U+=3}l.addGroup(m,U,M===!0?1:2),m+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var dc=class i extends be{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new k,f=new k,d=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let _=[],v=m/n,M=0;m===0&&o===0?M=.5/e:m===n&&c===Math.PI&&(M=-.5/e);for(let w=0;w<=e;w++){let E=w/e;u.x=-t*Math.cos(s+E*r)*Math.sin(o+v*a),u.y=t*Math.cos(o+v*a),u.z=t*Math.sin(s+E*r)*Math.sin(o+v*a),p.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(E+M,1-v),_.push(l++)}h.push(_)}for(let m=0;m<n;m++)for(let _=0;_<e;_++){let v=h[m][_+1],M=h[m][_],w=h[m+1][_],E=h[m+1][_+1];(m!==0||o>0)&&d.push(v,M,E),(m!==n-1||c<Math.PI)&&d.push(M,w,E)}this.setIndex(d),this.setAttribute("position",new oe(p,3)),this.setAttribute("normal",new oe(x,3)),this.setAttribute("uv",new oe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var pc=class i extends be{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new k,u=new k,f=new k;for(let d=0;d<=n;d++)for(let p=0;p<=s;p++){let x=p/s*r,g=d/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(x),u.y=(t+e*Math.cos(g))*Math.sin(x),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(p/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let p=1;p<=s;p++){let x=(s+1)*d+p-1,g=(s+1)*(d-1)+p-1,m=(s+1)*(d-1)+p,_=(s+1)*d+p;o.push(x,g,_),o.push(g,m,_)}this.setIndex(o),this.setAttribute("position",new oe(a,3)),this.setAttribute("normal",new oe(c,3)),this.setAttribute("uv",new oe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var mc=class i extends be{constructor(t=new uc(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new k,c=new k,l=new Vt,h=new k,u=[],f=[],d=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new oe(u,3)),this.setAttribute("normal",new oe(f,3)),this.setAttribute("uv",new oe(d,2));function x(){for(let v=0;v<e;v++)g(v);g(r===!1?e:0),_(),m()}function g(v){h=t.getPointAt(v/e,h);let M=o.normals[v],w=o.binormals[v];for(let E=0;E<=s;E++){let A=E/s*Math.PI*2,U=Math.sin(A),S=-Math.cos(A);c.x=S*M.x+U*w.x,c.y=S*M.y+U*w.y,c.z=S*M.z+U*w.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function m(){for(let v=1;v<=e;v++)for(let M=1;M<=s;M++){let w=(s+1)*(v-1)+(M-1),E=(s+1)*v+(M-1),A=(s+1)*v+M,U=(s+1)*(v-1)+M;p.push(w,E,U),p.push(E,A,U)}}function _(){for(let v=0;v<=e;v++)for(let M=0;M<=s;M++)l.x=v/e,l.y=M/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new gv[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var gc=class extends ln{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}},Uo=class extends ei{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new At(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new At(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pf,this.normalScale=new Vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ue=class extends ei{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new At(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new At(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pf,this.normalScale=new Vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.combine=of,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Ha(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function xv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Br=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},qh=class extends Br{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jf,endingEnd:Jf}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Kf:r=t,a=2*e-n;break;case jf:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Kf:o=t,c=2*n-e;break;case jf:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),x=p*p,g=x*p,m=-f*g+2*f*x-f*p,_=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*p+1,v=(-1-d)*g+(1.5+d)*x+.5*p,M=d*g-d*x;for(let w=0;w!==a;++w)r[w]=m*o[h+w]+_*o[l+w]+v*o[c+w]+M*o[u+w];return r}},Yh=class extends Br{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},Zh=class extends Br{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},vi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ha(e,this.TimeBufferType),this.values=Ha(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ha(t.times,Array),values:Ha(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Zh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Yh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new qh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case qa:e=this.InterpolantFactoryMethodDiscrete;break;case _h:e=this.InterpolantFactoryMethodLinear;break;case tl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qa;case this.InterpolantFactoryMethodLinear:return _h;case this.InterpolantFactoryMethodSmooth:return tl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&xv(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===tl,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let x=e[u+p];if(x!==e[f+p]||x!==e[d+p]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};vi.prototype.TimeBufferType=Float32Array;vi.prototype.ValueBufferType=Float32Array;vi.prototype.DefaultInterpolation=_h;var Hs=class extends vi{constructor(t,e,n){super(t,e,n)}};Hs.prototype.ValueTypeName="bool";Hs.prototype.ValueBufferType=Array;Hs.prototype.DefaultInterpolation=qa;Hs.prototype.InterpolantFactoryMethodLinear=void 0;Hs.prototype.InterpolantFactoryMethodSmooth=void 0;var $h=class extends vi{};$h.prototype.ValueTypeName="color";var Jh=class extends vi{};Jh.prototype.ValueTypeName="number";var Kh=class extends Br{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)Ci.slerpFlat(r,0,o,l-a,o,l,c);return r}},xc=class extends vi{InterpolantFactoryMethodLinear(t){return new Kh(this.times,this.values,this.getValueSize(),t)}};xc.prototype.ValueTypeName="quaternion";xc.prototype.InterpolantFactoryMethodSmooth=void 0;var zs=class extends vi{constructor(t,e,n){super(t,e,n)}};zs.prototype.ValueTypeName="string";zs.prototype.ValueBufferType=Array;zs.prototype.DefaultInterpolation=qa;zs.prototype.InterpolantFactoryMethodLinear=void 0;zs.prototype.InterpolantFactoryMethodSmooth=void 0;var jh=class extends vi{};jh.prototype.ValueTypeName="vector";var Qh=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],p=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null}}},vv=new Qh,tf=class{constructor(t){this.manager=t!==void 0?t:vv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};tf.DEFAULT_MATERIAL_NAME="__DEFAULT";var No=class extends tn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new At(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},vc=class extends No{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new At(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ul=new ye,ed=new k,nd=new k,_c=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Vt(512,512),this.map=null,this.mapPass=null,this.matrix=new ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new To,this._frameExtents=new Vt(1,1),this._viewportCount=1,this._viewports=[new Ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;ed.setFromMatrixPosition(t.matrixWorld),e.position.copy(ed),nd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(nd),e.updateMatrixWorld(),Ul.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ul),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ul)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var id=new ye,go=new k,Nl=new k,ef=class extends _c{constructor(){super(new Un(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Vt(4,2),this._viewportCount=6,this._viewports=[new Ge(2,1,1,1),new Ge(0,1,1,1),new Ge(3,1,1,1),new Ge(1,1,1,1),new Ge(3,0,1,1),new Ge(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),go.setFromMatrixPosition(t.matrixWorld),n.position.copy(go),Nl.copy(n.position),Nl.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Nl),n.updateMatrixWorld(),s.makeTranslation(-go.x,-go.y,-go.z),id.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(id)}},Mc=class extends No{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ef}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},nf=class extends _c{constructor(){super(new nc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},yc=class extends No{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.shadow=new nf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var bc=class extends be{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var xf="\\[\\]\\.:\\/",_v=new RegExp("["+xf+"]","g"),vf="[^"+xf+"]",Mv="[^"+xf.replace("\\.","")+"]",yv=/((?:WC+[\/:])*)/.source.replace("WC",vf),bv=/(WCOD+)?/.source.replace("WCOD",Mv),Ev=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vf),wv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vf),Sv=new RegExp("^"+yv+bv+Ev+wv+"$"),Tv=["material","materials","bones","map"],sf=class{constructor(t,e,n){let s=n||Qe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Qe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(_v,"")}static parseTrackName(t){let e=Sv.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Tv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Qe.Composite=sf;Qe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Qe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Qe.prototype.GetterByBindingType=[Qe.prototype._getValue_direct,Qe.prototype._getValue_array,Qe.prototype._getValue_arrayElement,Qe.prototype._getValue_toArray];Qe.prototype.SetterByBindingTypeAndVersioning=[[Qe.prototype._setValue_direct,Qe.prototype._setValue_direct_setNeedsUpdate,Qe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Qe.prototype._setValue_array,Qe.prototype._setValue_array_setNeedsUpdate,Qe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Qe.prototype._setValue_arrayElement,Qe.prototype._setValue_arrayElement_setNeedsUpdate,Qe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Qe.prototype._setValue_fromArray,Qe.prototype._setValue_fromArray_setNeedsUpdate,Qe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var v2=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Mf=32,Av=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],Rv=(i,t)=>(Av[(t&3)*4+(i&3)]+.5)/16;function B(i,t,e=0){let n=i*374761393+t*668265263+e*982451653|0;return n=(n^n>>>13)*1274126177,((n^n>>>16)>>>0)/4294967296}function Cv(i,t,e=0){let n=Math.floor(i),s=Math.floor(t),r=i-n,o=t-s,a=r*r*(3-2*r),c=o*o*(3-2*o),l=B(n,s,e),h=B(n+1,s,e),u=B(n,s+1,e),f=B(n+1,s+1,e);return l+(h-l)*a+(u-l)*c+(l-h-u+f)*a*c}var we=(i,t,e=0,n=4)=>{let s=0,r=1,o=.5,a=0;for(let c=0;c<n;c++)s+=Cv(i*r,t*r,e+c*17)*o,a+=o,r*=2,o*=.5;return s/a};function Xn(i){return function(){i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var ni=i=>{let t=parseInt(i.slice(1),16);return[t>>16&255,t>>8&255,t&255]},Iv=(i,t,e)=>[0,1,2].map(n=>Math.round(i[n]+(t[n]-i[n])*e)),de=class{constructor(t,e){this.w=t,this.h=e,this.c=document.createElement("canvas"),this.c.width=t,this.c.height=e,this.g=this.c.getContext("2d",{willReadFrequently:!0}),this.d=this.g.createImageData(t,e)}set(t,e,n,s=255){if(t|=0,e|=0,t<0||e<0||t>=this.w||e>=this.h)return;let r=(e*this.w+t)*4,o=typeof n=="string"?ni(n):n;this.d.data[r]=o[0],this.d.data[r+1]=o[1],this.d.data[r+2]=o[2],this.d.data[r+3]=s}get(t,e){if(t<0||e<0||t>=this.w||e>=this.h)return null;let n=(e*this.w+t)*4,s=this.d.data;return s[n+3]?[s[n],s[n+1],s[n+2],s[n+3]]:null}rect(t,e,n,s,r){for(let o=0;o<s;o++)for(let a=0;a<n;a++)this.set(t+a,e+o,r)}fill(t){for(let e=0;e<this.h;e++)for(let n=0;n<this.w;n++){let s=t(n,e);s&&this.set(n,e,s)}}ellipse(t,e,n,s,r){for(let o=Math.floor(e-s);o<=e+s;o++)for(let a=Math.floor(t-n);a<=t+n;a++){let c=(a+.5-t)/n,l=(o+.5-e)/s;c*c+l*l<=1&&this.set(a,o,typeof r=="function"?r(a,o,c,l):r)}}poly(t,e){let n=t.map(o=>o[1]),s=Math.floor(Math.min(...n)),r=Math.ceil(Math.max(...n));for(let o=s;o<=r;o++){let a=[],c=o+.5;for(let l=0;l<t.length;l++){let[h,u]=t[l],[f,d]=t[(l+1)%t.length];(u<=c&&d>c||d<=c&&u>c)&&a.push(h+(c-u)/(d-u)*(f-h))}a.sort((l,h)=>l-h);for(let l=0;l+1<a.length;l+=2)for(let h=Math.round(a[l]);h<Math.round(a[l+1]);h++)this.set(h,o,typeof e=="function"?e(h,o):e)}}line(t,e,n,s,r){t|=0,e|=0,n|=0,s|=0;let o=Math.abs(n-t),a=-Math.abs(s-e),c=t<n?1:-1,l=e<s?1:-1,h=o+a;for(;this.set(t,e,r),!(t===n&&e===s);){let u=2*h;u>=a&&(h+=a,t+=c),u<=o&&(h+=o,e+=l)}}outline(t=.32,e=[22,14,30]){let n=new Uint8ClampedArray(this.d.data),s=this.w,r=this.h,o=[];for(let a=0;a<r;a++)for(let c=0;c<s;c++){if(n[(a*s+c)*4+3])continue;let l=null;for(let[h,u]of[[0,1],[0,-1],[1,0],[-1,0]]){let f=c+h,d=a+u;if(f<0||d<0||f>=s||d>=r)continue;let p=(d*s+f)*4;if(n[p+3]>128&&!n.__skip){l=[n[p],n[p+1],n[p+2]];break}}l&&o.push([c,a,Iv(e,l,t)])}for(let[a,c,l]of o)this.set(a,c,l)}done(){return this.g.putImageData(this.d,0,0),this.c}};function te(i,t={}){let e=new ks(i);return e.magFilter=Sn,e.minFilter=t.mip?Er:Yn,e.generateMipmaps=!!t.mip,e.colorSpace=t.linear?Ei:wn,t.repeat&&(e.wrapS=e.wrapT=bo,e.repeat.set(t.repeat[0],t.repeat[1])),e.anisotropy=4,e}function ie(i,t=.45){let e=i.map(n=>typeof n=="string"?ni(n):n);return(n,s,r)=>{n=Math.max(0,Math.min(.9999,n))*(e.length-1);let o=Math.floor(n),a=n-o;return a=t>=1?a:Math.max(0,Math.min(1,(a-.5)/t+.5)),e[Math.min(e.length-1,o+(Rv(s,r)<a?1:0))]}}function Vs(i,t,e={}){let n=new de(i,t),s=e.pw??6,r=ie(e.cols??["#2b1a14","#4a2c1c","#6b4127","#8a5a35","#a8764a"]),o=e.seed??1;return n.fill((a,c)=>{let l=Math.floor(c/s),h=c%s,u=B(l,0,o)*40|0,f=Math.floor((a+u)/(e.len??40)),d=(a+u)%(e.len??40),p=.55+(B(l,f,o)-.5)*.35+(we(a*.5,l*3+h*.15,o)-.5)*.35;return h===0?p=.08:h===s-1?p-=.18:h===1&&(p+=.1),d===0&&(p=.12),(d===3||d===(e.len??40)-4)&&(h===2||h===s-3)&&e.nails!==!1&&(p=.95),r(p,a,c)}),n.done()}function Gs(i,t,e={}){let n=new de(i,t),s=e.seed??3,r=e.cell??7,o=ie(e.cols??["#1d1c24","#34323d","#4c4955","#67636c","#858089"]);return n.fill((a,c)=>{let l=Math.floor(a/r),h=Math.floor(c/r),u=1e9,f=1e9,d=0;for(let g=-1;g<=1;g++)for(let m=-1;m<=1;m++){let _=l+m,v=h+g,M=(_+.15+B(_,v,s)*.7)*r,w=(v+.15+B(v,_,s+5)*.7)*r,E=Math.hypot(a-M,c-w);E<u?(f=u,u=E,d=B(_,v,s+9)):E<f&&(f=E)}let p=f-u,x=.45+d*.3-u/r*.25+(we(a*.3,c*.3,s)-.5)*.2;return p<1.2?x=.06:p<2.2&&(x-=.15),o(x,a,c)}),n.done()}function Sd(i,t,e={}){let n=new de(i,t),s=e.seed??5,r=ie(e.cols??["#15141c","#2a2832","#403d47","#5a5660","#77727a","#96918f"]);return n.fill((o,a)=>{let c=we(o*.06,a*.09,s,5),l=Math.abs(we(o*.03+7,a*.05,s+3,3)-.5),h=.25+c*.75;l<.025&&(h*=.3);let u=Math.sin(a*.35+we(o*.05,a*.02,s+1)*6);return u>.92&&(h-=.2),u<-.9&&(h+=.08),r(h,o,a)}),n.done()}function Ws(i,t,e={}){let n=new de(i,t),s=e.seed??7,r=ie(e.wall??["#6f6658","#8d8373","#a89c88","#c2b59d"]),o=ie(e.beam??["#1e1310","#35211a","#4d3223"]),a=e.beams??[];return n.fill((c,l)=>{for(let u of a){if(u.t==="h"&&l>=u.y&&l<u.y+3)return o(l===u.y?.9:.4+B(c,l,s)*.3,c,l);if(u.t==="v"&&c>=u.x&&c<u.x+3)return o(c===u.x?.8:.35+B(c,l,s)*.3,c,l);if(u.t==="d"&&Math.abs(c-u.x-(l-u.y)*u.k)<1.6&&l>=u.y&&l<u.y+u.h)return o(.5,c,l)}let h=.5+(we(c*.15,l*.15,s)-.5)*.6;return B(c,l,s)>.985&&(h-=.35),r(h,c,l)}),n.done()}function Tc(i,t,e={}){let n=new de(i,t),s=e.seed??11,r=ie(e.cols??["#1c1418","#3b2226","#5a2f2c","#7a3f33","#94553f"]),o=e.rh??5,a=e.cw??5;return n.fill((c,l)=>{let h=Math.floor(l/o),u=l%o,f=(c+h%2*(a>>1))%a,p=.35+B(Math.floor((c+h%2*(a>>1))/a),h,s)*.35+u/o*.3;if(u===o-1&&(p=.1),f===0&&(p-=.25),e.snow){let x=we(c*.1,l*.2,s)+(u<2?.25:0);if(x>.62)return ni(x>.75?"#e6eef5":"#b9c7d6")}return r(p,c,l)}),n.done()}function Td(i,t,e={}){let n=new de(i,t),s=e.seed??13,r=ie(e.grass??["#0f1a14","#1a2b1c","#27402a","#3a5a36","#557a46"]),o=ie(e.dirt??["#1d1611","#33271c","#4d3b28","#6a5236"]),a=e.mask??(()=>1);return n.fill((c,l)=>{let h=a(c/i,l/t)+(we(c*.08,l*.08,s)-.5)*.8,u=we(c*.25,l*.25,s+2);if(h>.5){let d=.3+u*.6;return B(c,l,s)>.93&&(d+=.25),r(d,c,l)}let f=.3+u*.5;return B(c,l,s+1)>.96&&(f+=.3),o(f,c,l)}),n.done()}function Pv(i,t,e={}){let n=new ue({map:i,alphaTest:.5,side:ae,emissiveMap:t||null,emissive:t?new At(e.emCol??"#ffffff"):new At(0),emissiveIntensity:e.emI??1});e.color&&n.color.set(e.color);let s=new Os({depthPacking:Fo,map:i,alphaTest:.5,side:ae}),r=new Ao({map:i,alphaTest:.5,side:ae});return{m:n,depth:s,dist:r}}function $n(i,t,e,n={}){let s=new Zt(t,e);s.translate((.5-(n.ax??.5))*t,e/2-(n.ay??0)*e,0);let r=Pv(i,n.em,n),o=new bt(s,r.m);return o.castShadow=n.shadow??!0,o.receiveShadow=n.receive??!1,o.customDepthMaterial=r.depth,o.customDistanceMaterial=r.dist,o}var _f={};function Ad(i="soft",t=[[0,"rgba(255,255,255,1)"],[1,"rgba(255,255,255,0)"]]){if(_f[i])return _f[i];let e=document.createElement("canvas");e.width=e.height=128;let n=e.getContext("2d"),s=n.createRadialGradient(64,64,0,64,64,64);for(let[o,a]of t)s.addColorStop(o,a);n.fillStyle=s,n.fillRect(0,0,128,128);let r=new ks(e);return r.colorSpace=wn,_f[i]=r}function ms(i,t=.5,e="#0a0608"){let n=new bt(new Zt(i*2,i*1.2),new he({map:Ad("blob",[[0,"rgba(255,255,255,1)"],[.5,"rgba(255,255,255,.5)"],[1,"rgba(255,255,255,0)"]]),color:e,transparent:!0,opacity:t,depthWrite:!1}));return n.rotation.x=-Math.PI/2,n.renderOrder=1,n.material.polygonOffset=!0,n.material.polygonOffsetFactor=-2,n}function Oe(i,t,e=1){let n=new ac(new Co({map:Ad("glow",[[0,"rgba(255,255,255,1)"],[.18,"rgba(255,255,255,.55)"],[.45,"rgba(255,255,255,.12)"],[1,"rgba(255,255,255,0)"]]),color:new At(i).multiplyScalar(e),blending:an,depthWrite:!1,transparent:!0,fog:!1}));return n.scale.set(t,t,1),n}var Xs=(i,t=0)=>1+.09*Math.sin(i*13.1+t)+.06*Math.sin(i*23.7+t*2.1)+.05*Math.sin(i*7.3+t*3.3);function Rd(i={}){let t={top:{value:new At(i.top??"#070b1c")},mid:{value:new At(i.mid??"#16254a")},hor:{value:new At(i.hor??"#3a5270")},moonDir:{value:(i.moonDir??new k(-.3,.35,-1)).clone().normalize()},moonCol:{value:new At(i.moonCol??"#dfe8ff")},moonI:{value:i.moonI??1},k:{value:1}},e=new ln({uniforms:t,side:Nn,depthWrite:!1,fog:!1,vertexShader:"varying vec3 vD; void main(){ vD = normalize((modelMatrix * vec4(position,0.)).xyz); vec4 p = projectionMatrix * viewMatrix * vec4((modelMatrix*vec4(position,1.)).xyz,1.); gl_Position = p.xyww; }",fragmentShader:`varying vec3 vD; uniform vec3 top, mid, hor, moonCol; uniform vec3 moonDir; uniform float moonI, k;
      void main(){ float y = vD.y; vec3 c = y > .18 ? mix(mid, top, smoothstep(.18, .75, y)) : mix(hor, mid, smoothstep(-.02, .18, y));
        float d = max(dot(normalize(vD), moonDir), 0.); c += moonCol * (pow(d, 900.) * 6. + pow(d, 60.) * .25 + pow(d, 8.) * .06) * moonI;
        gl_FragColor = vec4(c * k, 1.); }`}),n=new bt(new dc(900,32,16),e);return n.renderOrder=-10,n.frustumCulled=!1,{mesh:n,u:t}}function Cd(i=600,t=3,e={}){let n=Xn(t),s=[],r=[];for(let l=0;l<i;l++){let h=n()*Math.PI*2,u=.08+Math.pow(n(),.8)*.9,f=Math.sqrt(1-u*u);s.push(Math.cos(h)*f*800,u*800,Math.sin(h)*f*800),r.push(n()*10,.4+n()*n()*1.6)}let o=new be;o.setAttribute("position",new oe(s,3)),o.setAttribute("ph",new oe(r,2));let a=new ln({uniforms:{t:{value:0},k:{value:1},px:{value:e.px??3}},transparent:!0,depthWrite:!1,blending:an,fog:!1,vertexShader:"attribute vec2 ph; uniform float t, px; varying float vA; void main(){ vec4 p = projectionMatrix * viewMatrix * vec4(position,1.); gl_Position = p.xyww; vA = ph.y * (.65 + .35 * sin(t * (1.5 + ph.x * .3) + ph.x * 7.)); gl_PointSize = px * (ph.y > 1.3 ? 2. : 1.); }",fragmentShader:"varying float vA; uniform float k; void main(){ gl_FragColor = vec4(vec3(.8,.87,1.) * vA * k, 1.); }"}),c=new Do(o,a);return c.frustumCulled=!1,c.renderOrder=-9,c}function Ac(i=600,t={}){let n={t:{value:0},ppm:{value:t.ppm??10},deep:{value:new At(t.deep??"#050c18")},shallow:{value:new At(t.shallow??"#112640")},crest:{value:new At(t.crest??"#3a6286")},camPos:{value:new k},lp:{value:[...Array(8)].map(()=>new k)},lc:{value:[...Array(8)].map(()=>new k)},nL:{value:0},fogColor:{value:new At},fogDensity:{value:0},calm:{value:0},bright:{value:1}},s=new ln({uniforms:n,vertexShader:"varying vec3 vW; varying float vFog; void main(){ vec4 w = modelMatrix * vec4(position,1.); vW = w.xyz; vec4 mv = viewMatrix * w; vFog = -mv.z; gl_Position = projectionMatrix * mv; }",fragmentShader:`
      varying vec3 vW; varying float vFog; uniform float t, ppm, nL, fogDensity, calm, bright; uniform vec3 deep, shallow, crest, camPos, fogColor; uniform vec3 lp[8]; uniform vec3 lc[8];
      float h(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
      float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x), mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x), f.y); }
      float bayer(vec2 p){ vec2 q = mod(floor(p), 4.); int x = int(q.x), y = int(q.y); int i = y*4+x; float B[16]; B[0]=0.;B[1]=8.;B[2]=2.;B[3]=10.;B[4]=12.;B[5]=4.;B[6]=14.;B[7]=6.;B[8]=3.;B[9]=11.;B[10]=1.;B[11]=9.;B[12]=15.;B[13]=7.;B[14]=13.;B[15]=5.; for(int k=0;k<16;k++) if(k==i) return (B[k]+.5)/16.; return .5; }
      void main(){
        vec2 P = floor(vW.xz * ppm) / ppm;           // pixel quantisation
        vec2 G = floor(vW.xz * ppm);
        float amp = 1. - calm * .7;
        float w1 = n(P * vec2(.35, 1.4) + vec2(t * .25, t * .06)), w2 = n(P * vec2(.8, 2.6) - vec2(t * .18, -t * .1) + 13.);
        float w = w1 * .6 + w2 * .4;
        float dist = length(vW.xz - camPos.xz);
        vec3 col = mix(shallow, deep, smoothstep(10., 120., dist));
        float band = smoothstep(.62, .7, w) * amp; col = mix(col, crest, band * .55 * (1. - smoothstep(60., 220., dist)));
        // reflected light: vertical streaks stretched along the "light \u2192 camera" direction, broken up by the ripples
        vec3 add = vec3(0.);
        for (int i = 0; i < 8; i++) { if (float(i) >= nL) break;
          vec2 L = lp[i].xz, C = camPos.xz; vec2 dir = normalize(C - L); vec2 d = vW.xz - L; float along = dot(d, dir); float perp = abs(d.x * dir.y - d.y * dir.x);
          float wid = max(.35, .5 + lp[i].y * .06 + along * .018); float s = exp(-perp * perp / (wid * wid)) * smoothstep(-2., 1., along) * exp(-max(along, 0.) / (18. + lp[i].y * 1.5));
          float br = step(.45 - .12 * sin(t * 2. + G.y * .7), fract(w * 5. + G.y * .13 + t * .6));
          add += lc[i] * s * (.25 + .75 * br);
        }
        // glint sparkles
        float sp = step(.985, h(G + floor(t * 6.))) * step(.55, w) * amp * (1. - smoothstep(20., 90., dist));
        col += add * bright + crest * sp * 1.2 * bright;
        float fog = 1. - exp(-fogDensity * fogDensity * vFog * vFog);
        col = mix(col, fogColor, fog);
        gl_FragColor = vec4(col, 1.);
      }`}),r=new bt(new Zt(i,i),s);return r.rotation.x=-Math.PI/2,r.receiveShadow=!1,{mesh:r,u:n,setLights(o){o.slice(0,8).forEach((a,c)=>{n.lp.value[c].copy(a.p),n.lc.value[c].set(a.c.r*a.i,a.c.g*a.i,a.c.b*a.i)}),n.nL.value=Math.min(8,o.length)}}}function hn(i,t,e={}){let n=new be,s=new Float32Array(i*3),r=new Float32Array(i),o=new Float32Array(i),a=new Float32Array(i*3);n.setAttribute("position",new Ze(s,3)),n.setAttribute("a",new Ze(r,1)),n.setAttribute("sz",new Ze(o,1)),n.setAttribute("col",new Ze(a,3));let c=new ln({uniforms:{scale:{value:e.scale??1},soft:{value:e.soft??0}},transparent:!0,depthWrite:!1,blending:e.blend??an,vertexShader:"attribute float a, sz; attribute vec3 col; varying float vA; varying vec3 vC; uniform float scale; void main(){ vec4 mv = modelViewMatrix * vec4(position,1.); gl_Position = projectionMatrix * mv; gl_PointSize = sz * scale * 400. / -mv.z; vA = a; vC = col; }",fragmentShader:"varying float vA; varying vec3 vC; uniform float soft; void main(){ vec2 d = gl_PointCoord - .5; float r = length(d) * 2.; float m = soft > .5 ? pow(max(0., 1. - r), 1.6) : step(max(abs(d.x), abs(d.y)), .5); gl_FragColor = vec4(vC * vA * m, soft > .5 ? m * vA : vA); }"}),l=new Do(n,c);l.frustumCulled=!1;let h={x:0,y:0,z:0,a:0,s:1,r:1,g:1,b:1};return l.userData.update=u=>{for(let f=0;f<i;f++)h.a=1,h.s=1,t(f,u,h),s[f*3]=h.x,s[f*3+1]=h.y,s[f*3+2]=h.z,r[f]=h.a,o[f]=h.s,a[f*3]=h.r,a[f*3+1]=h.g,a[f*3+2]=h.b;n.attributes.position.needsUpdate=n.attributes.a.needsUpdate=n.attributes.sz.needsUpdate=n.attributes.col.needsUpdate=!0},l}function Id(i,t,e={}){let n=new be,s=new Float32Array(i*6);n.setAttribute("position",new Ze(s,3));let r=new Po({color:e.color??"#9fb4d0",transparent:!0,opacity:e.opacity??.35,depthWrite:!1,blending:an}),o=new hc(n,r);o.frustumCulled=!1;let a=Xn(e.seed??9),c=[...Array(i)].map(()=>[a(),a(),a(),.7+a()*.6]);return o.userData.update=(l,h=[-6,0])=>{let[u,f,d,p,x,g]=t,m=x-f,_=e.speed??22,v=e.len??.9;for(let M=0;M<i;M++){let w=c[M],E=((w[1]*m-l*_*w[3])%m+m)%m,A=f+E,U=(m-E)/(_*w[3]),S=u+((w[0]*(p-u)+h[0]*U)%(p-u)+(p-u))%(p-u),b=d+w[2]*(g-d)+h[1]*U*0,L=h[0]/_*v,K=-v;s.set([S,A,b,S-L,A-K,b],M*6)}n.attributes.position.needsUpdate=!0},o}function Dv(i,t,e={}){i=i.index?i.toNonIndexed():i,i.computeVertexNormals();let n=i.attributes.position,s=i.attributes.normal,r=new Float32Array(n.count*2);for(let o=0;o<n.count;o++){let a=n.getX(o),c=n.getY(o),l=n.getZ(o),h=Math.abs(s.getX(o)),u=Math.abs(s.getY(o)),f=Math.abs(s.getZ(o)),d,p;u>=h&&u>=f?(d=e.swap?l:a,p=e.swap?a:l):h>=f?(d=l*Math.sign(s.getX(o)||1),p=c):(d=a*Math.sign(s.getZ(o)||1),p=c),r[o*2]=(d+(e.ou??0))/t,r[o*2+1]=(p+(e.ov??0))/t}return i.setAttribute("uv",new Ze(r,2)),i}function un(i,t={}){let e=te(i,{repeat:[1,1],mip:t.mip??!0}),n=new ue({map:e,color:t.color??"#ffffff"});return t.em&&(n.emissiveMap=te(t.em,{repeat:[1,1]}),n.emissive=new At(t.emCol??"#ffffff"),n.emissiveIntensity=t.emI??1),n.userData.tile=i.width/Mf,n}function Ue(i,t,e={}){let n=Dv(i,t.userData.tile??4,e),s=new bt(n,t);return s.castShadow=e.cast??!0,s.receiveShadow=e.recv??!0,s}var ge=(i,t,e,n,s)=>{let r=new Ee(i,t,e);return r.translate(0,t/2,0),Ue(r,n,s)},ii={};function Pd(){return ii.ok||(ii.plank=un(Vs(96,96,{pw:6,len:48,seed:2})),ii.plankDark=un(Vs(96,96,{pw:5,len:32,seed:4,cols:["#1a100c","#2e1d14","#452a1b","#5c3a24","#74492b"]})),ii.beam=un(Vs(48,48,{pw:48,len:96,seed:6,nails:!1,cols:["#1a0f0b","#2a1a12","#3e2618","#533420"]})),ii.wall=un(Ws(96,96,{seed:3,beams:[{t:"h",y:0},{t:"v",x:0},{t:"v",x:48},{t:"d",x:3,y:3,k:1,h:45},{t:"d",x:93,y:3,k:-1,h:45}]})),ii.wall2=un(Ws(96,96,{seed:8,wall:["#5d6068","#767a82","#90949a","#a9acb0"],beams:[{t:"h",y:0},{t:"h",y:48},{t:"v",x:0},{t:"v",x:32},{t:"v",x:64}]})),ii.wall3=un(Ws(96,96,{seed:12,wall:["#6c5646","#8a6f58","#a4886c","#bda283"],beams:[{t:"h",y:0},{t:"v",x:0},{t:"v",x:48}]})),ii.roof=un(Tc(96,96,{seed:1})),ii.roof2=un(Tc(96,96,{seed:5,cols:["#12161c","#1f2a33","#2d3b47","#3e4f5c","#546676"]})),ii.roof3=un(Tc(96,96,{seed:9,cols:["#1a140e","#2e2418","#4a3b25","#645034","#7d6746"]})),ii.ok=!0),ii}function Bo(i=.8){let t=new de(20,20),e=ie(["#2a180e","#4a2e18","#6e4826","#8c6034"]);t.fill((r,o)=>{let a=r<2||o<2||r>17||o>17,c=Math.abs(r-o)<1.5,l=a||c?.75:.45+(B(r>>2,o,5)-.5)*.3;return o%5===0&&!a&&(l-=.2),e(l,r,o)});let n=new ue({map:te(t.done())}),s=new bt(new Ee(i,i,i).translate(0,i/2,0),n);return s.castShadow=s.receiveShadow=!0,s}function Cc(i=.35,t=.9){let e=new de(24,24),n=ie(["#24140c","#43281a","#654028","#7f5634"]);e.fill((a,c)=>{if(c===3||c===4||c===19||c===20)return ie(["#1a1a20","#3a3a44","#5a5a66"])(c%2?.3:.8,a,c);let h=.5+(a%4===0?-.25:0)+(B(a>>2,0,3)-.5)*.3;return n(h,a,c)});let s=new gn(i*.92,i*.92,t,12,3),r=s.attributes.position;for(let a=0;a<r.count;a++){let c=r.getY(a)/t,l=1+.09*(1-4*c*c);r.setX(a,r.getX(a)*l),r.setZ(a,r.getZ(a)*l)}s.translate(0,t/2,0),s.computeVertexNormals();let o=new bt(s,new ue({map:te(e.done())}));return o.castShadow=o.receiveShadow=!0,o}var Rc=null;function Lv(){if(Rc)return Rc;let i=16,t=22,e=6,n=new de(i*e,t),s=ie(["#b3260e","#f0561a","#ff9a2a","#ffd35a","#fff6c8"],.3);for(let o=0;o<e;o++)for(let a=0;a<t;a++)for(let c=0;c<i;c++){let l=(c+.5-i/2)/(i/2),h=1-(a+.5)/t,u=Math.sin(h*7+o*1.05)*.12*h+(we(c*.3,a*.25-o*1.4,7)-.5)*.5*h,f=Math.pow(1-h,.7)*(1-h*.15),p=1-Math.abs(l-u)/Math.max(.05,f)-h*.55+(we(c*.5+o,a*.4-o*2,3)-.5)*.5;p>.05&&n.set(o*i+c,a,s(Math.min(.99,p*1.25),c,a))}let r=te(n.done());return r.repeat.set(1/e,1),Rc={t:r,n:e},Rc}function Ic(i=.8,t={}){let e=Lv(),n=e.t.clone();n.needsUpdate=!0,n.repeat.set(1/e.n,1);let s=new he({map:n,transparent:!0,alphaTest:.3,depthWrite:!1,color:new At(1,1,1).multiplyScalar(t.i??3.2),fog:!1}),r=new Zt(i*.73,i);r.translate(0,i/2,0);let o=new bt(r,s);return o.renderOrder=3,o.userData.update=(a,c,l=1)=>{n.offset.x=Math.floor(a*10+(t.seed??0))%e.n/e.n,c&&(o.rotation.y=Math.atan2(c.position.x-o.parent.position.x-o.position.x,c.position.z-o.parent.position.z-o.position.z)),o.scale.setScalar(Math.max(.001,l))},o}function Oo(i,t,e,n,s={}){let r=Math.round(i*(s.ppm??3)),o=Math.round(t*(s.ppm??3)),a=new de(r,o),c=ni(e);for(let u=0;u<r;u++){let f=o*(1-(.35+.6*we(u*(s.f??.012),0,n,4)));for(let d=Math.floor(f);d<o;d++)a.set(u,d,d-f<2?[c[0]+14,c[1]+16,c[2]+20]:c)}let l=new he({map:te(a.done()),transparent:!0,alphaTest:.5,fog:!0});return new bt(new Zt(i,t).translate(0,t/2,0),l)}var Uv="out vec2 v; void main(){ v = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }",kr=(i,t,e={})=>new gc({glslVersion:Ya,vertexShader:`precision highp float; in vec3 position; ${Uv}`,fragmentShader:`precision highp float; in vec2 v; out vec4 o; ${i}`,uniforms:t,depthTest:!1,depthWrite:!1,...e}),Me=i=>({value:i});function Dd(i,t={}){let e={type:Ii,depthBuffer:!1},n=new Fr,s=new Ur,r=new bt(new be().setAttribute("position",new oe([-1,-1,0,3,-1,0,-1,3,0],3)),null);r.frustumCulled=!1,n.add(r);let o=new Tn(4,4,{type:Ii,samples:t.samples??4,depthTexture:new Nr(4,4,Ji)}),a=new Tn(4,4,e),c=new Tn(4,4,e),l=[0,1,2,3].map(()=>new Tn(4,4,e)),h=[0,1,2].map(()=>new Tn(4,4,e)),u=new Tn(4,4,e),f=new k,d=kr(`uniform sampler2D tC, tD; uniform float near, far, B0, Bf, zf; uniform vec2 org; ivec2 S;
    float Z(vec2 p){ float d = texelFetch(tD, clamp(ivec2(p), ivec2(0), S - 1), 0).x; return near * far / (far - d * (far - near)); } vec4 C(vec2 p){ return texelFetch(tC, clamp(ivec2(p), ivec2(0), S - 1), 0); }
    float bay(ivec2 c){ int x = c.x & 3, y = c.y & 3, q = x ^ y; return float(((q & 1) << 3) | ((y & 1) << 2) | (q & 2) | ((y & 2) >> 1)) / 16. + .03; }
    void main(){ S = textureSize(tC, 0); vec2 p = gl_FragCoord.xy; float B = B0; vec2 c = floor((p - org) / B), m = (c + .5) * B + org; vec4 a = C(p), b = C(m); float za = Z(p), zb = Z(m); if (min(za, zb) > zf) { B = Bf; c = floor((p - org) / B); m = (c + .5) * B + org; b = C(m); zb = Z(m); } bool ma = a.a > 8., mb = b.a > 8.;
      if (mb && (ma || za > zb * 1.003)) { vec3 k = b.rgb; float n = 1.; for (int i = 0; i < 4; i++) { vec2 q = m + vec2(i < 2 ? -1. : 1., (i & 1) == 0 ? -1. : 1.) * (B * .5 - .5); vec4 e = C(q); if (e.a > 8.) { k += min(e.rgb, vec3(6.)); n += 1.; } } k /= n;
        float l = pow(max(max(k.r, max(k.g, k.b)), 1e-4), .4545), N = 13., s = (floor(l * N + bay(ivec2(c)) * .8 + .1) + .15) / N; if (l < 1.05) k *= pow(max(s, .02) / l, 2.2);
        float t = zb * 1.035 + .35, up = step(t, Z(m + vec2(0., B))), sd = max(step(t, Z(m - vec2(B, 0.))), step(t, Z(m + vec2(B, 0.)))), dn = step(t, Z(m - vec2(0., B))); k = up > .5 ? k * 1.28 + vec3(.012, .012, .03) : max(sd, dn) > .5 ? k * .5 : k; o = vec4(k, zb); }
      else if (ma && !mb && zb > za) o = vec4(b.rgb, zb); else o = vec4(a.rgb, za); }`,{tC:Me(o.texture),tD:Me(o.depthTexture),near:Me(1),far:Me(100),B0:Me(3),Bf:Me(2),zf:Me(34),org:Me(new Vt)}),p={focus:12,aper:60,maxCoc:11,tilt:8,tiltC:.5,tiltW:.13,tiltF:.42},x={bloom:.5,expo:1.12,sat:1,vig:.5,lift:new k(.012,.006,.03),fade:0},g=kr(`uniform sampler2D tC, tD; uniform float near, far, focus, aper, maxC, tilt, tC0, tW, tF; uniform vec2 px;
    void main(){ float z = texture(tC, v).a; float c = clamp(aper * (1. / focus - 1. / z), -maxC, maxC);
      float dy = v.y - tC0, t = min(maxC, tilt * smoothstep(tW, tW + tF, abs(dy))); if (t > abs(c)) c = dy > 0. ? t : -t; vec3 k = texture(tC, v).rgb; o = vec4(min(k, vec3(14.)), c); }`,{tC:Me(u.texture),tD:Me(o.depthTexture),near:Me(1),far:Me(100),focus:Me(1),aper:Me(1),maxC:Me(1),tilt:Me(0),tC0:Me(.5),tW:Me(.1),tF:Me(.3),px:Me(new Vt)}),m=kr(`uniform sampler2D t; uniform vec2 px; uniform float maxC; const int N = ${t.taps??40};
    void main(){ vec4 c = texture(t, v); float a = abs(c.a); float w0 = 1. / (a * a + 1.); vec3 s = c.rgb * w0; float W = w0, near = 0.; for (int i = 0; i < N; i++) { float r = maxC * sqrt((float(i) + .5) / float(N)), th = float(i) * 2.39996; vec4 q = texture(t, v + vec2(cos(th), sin(th)) * r * px); float b = abs(q.a); if (q.a > c.a) b = min(b, a); float w = smoothstep(r - 1.2, r + .6, b) / (b * b + 1.); s += q.rgb * w; W += w; if (q.a < 0.) near = max(near, smoothstep(r - 1.2, r + .6, b) * -q.a); } o = vec4(s / W, max(a, near)); }`,{t:Me(a.texture),px:Me(new Vt),maxC:Me(11)}),_=kr("uniform sampler2D t; uniform vec2 px; uniform float first; void main(){ vec3 c = texture(t, v).rgb * 4.; for (int i = 0; i < 4; i++) { vec2 d = vec2(i < 2 ? -1. : 1., (i & 1) == 0 ? -1. : 1.); c += texture(t, v + d * px).rgb; } c /= 8.; if (first > .5) { float l = max(c.r, max(c.g, c.b)); c *= smoothstep(.75, 1.5, l); } o = vec4(c, 1.); }",{t:Me(null),px:Me(new Vt),first:Me(0)}),v=kr("uniform sampler2D t, add; uniform vec2 px; void main(){ vec3 c = vec3(0.); for (int i = 0; i < 8; i++) { float a = float(i) * .7854; c += texture(t, v + vec2(cos(a), sin(a)) * px * 1.6).rgb; } o = vec4(c / 8. + texture(add, v).rgb, 1.); }",{t:Me(null),add:Me(null),px:Me(new Vt)}),M=kr(`uniform sampler2D tC, tB, tG; uniform float bloom, expo, sat, vig, fade; uniform vec3 lift; uniform vec2 res;
    vec3 aces(vec3 x){ return clamp(x * (2.51 * x + .03) / (x * (2.43 * x + .59) + .14), 0., 1.); }
    void main(){ vec4 b = texture(tB, v); vec3 c = mix(texture(tC, v).rgb, b.rgb, smoothstep(.35, 1.5, b.a)); c += texture(tG, v).rgb * bloom; c = aces(c * expo * .8 + lift); float l = dot(c, vec3(.3, .59, .11)); c = mix(vec3(l), c, sat);
      vec2 q = (v - .5) * vec2(1., .92); c *= 1. - vig * smoothstep(.22, .86, dot(q, q) * 2.2); c *= 1. - fade; c = mix(c * 12.92, 1.055 * pow(max(c, vec3(0.)), vec3(1. / 2.4)) - .055, step(.0031308, c)); o = vec4(c + (fract(sin(dot(gl_FragCoord.xy, vec2(12.99, 78.2))) * 43758.5) - .5) / 255., 1.); }`,{tC:Me(u.texture),tB:Me(c.texture),tG:Me(h[0].texture),bloom:Me(.5),expo:Me(1),sat:Me(1),vig:Me(.4),fade:Me(0),lift:Me(x.lift),res:Me(new Vt)}),w=(E,A)=>{r.material=E,i.setRenderTarget(A),i.render(n,s)};return{lens:p,look:x,size(E,A){o.setSize(E,A),u.setSize(E,A),this.h=A,d.uniforms.B0.value=this.cell=Math.max(2,Math.round(A/(t.rows??300)));let U=E>>1,S=A>>1;a.setSize(U,S),c.setSize(U,S),l.forEach((b,L)=>b.setSize(Math.max(2,U>>L+1),Math.max(2,S>>L+1))),h.forEach((b,L)=>b.setSize(Math.max(2,U>>L+1),Math.max(2,S>>L+1))),m.uniforms.px.value.set(1/U,1/S),g.uniforms.px.value.set(1/E,1/A),this.k=A/900},render(E,A,U,S){if(S){let V=Math.max(2,Math.round(this.h/270));Math.abs(S-this.cell)>.62&&(this.cell=Math.min(V,Math.max(2,Math.round(S)))),d.uniforms.B0.value=this.cell,d.uniforms.Bf.value=Math.max(2,Math.round(this.h/620))}i.setRenderTarget(o),i.clear(),i.render(E,A);let b=g.uniforms,L=this.k/2;b.near.value=A.near,b.far.value=A.far,b.focus.value=p.focus,b.aper.value=p.aper*L,b.maxC.value=m.uniforms.maxC.value=Math.max(1,p.maxCoc*L*2*.75),b.tilt.value=p.tilt*L*1.5,b.tC0.value=p.tiltC,b.tW.value=p.tiltW,b.tF.value=p.tiltF;{let V=d.uniforms,et=V.B0.value;if(V.near.value=A.near,V.far.value=A.far,U){f.copy(U).project(A);let X=(W,ft)=>{let st=Math.round((W*.5+.5)*ft);return Number.isFinite(st)?(st%et+et)%et:0};V.org.value.set(X(f.x,o.width),X(f.y,o.height))}w(d,u)}w(g,a),w(m,c);let K=c;l.forEach((V,et)=>{_.uniforms.t.value=K.texture,_.uniforms.px.value.set(1/K.width,1/K.height),_.uniforms.first.value=et?0:1,w(_,V),K=V});for(let V=2;V>=0;V--)v.uniforms.t.value=K.texture,v.uniforms.add.value=l[V].texture,v.uniforms.px.value.set(1/K.width,1/K.height),w(v,h[V]),K=h[V];for(let V of["bloom","expo","sat","vig","fade"])M.uniforms[V].value=x[V];w(M,null)}}}function Hr(i){if(i.userData.px)return i;i.userData.px=1;let t=i.onBeforeCompile,e=i.customProgramCacheKey();return i.onBeforeCompile=(n,s)=>{t.call(i,n,s),n.fragmentShader=n.fragmentShader.replace("#include <dithering_fragment>",`#include <dithering_fragment>
gl_FragColor.a = 64.;`)},i.customProgramCacheKey=()=>"px"+e,i.needsUpdate=!0,i}var Nv={value:1};function ko(i,{lo:t=.16,hi:e=1.05,dx:n=1/896,dy:s=1/1e3,foot:r=0,tall:o=1}={}){return i.onBeforeCompile=a=>{a.uniforms.uMoonlit=Nv,a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
uniform float uMoonlit;`).replace("#include <opaque_fragment>",`
    vec3 fL = min(max(outgoingLight, diffuseColor.rgb * ${t.toFixed(3)}), diffuseColor.rgb * ${e.toFixed(3)}); float fl = dot(fL, vec3(.3, .59, .11));
    fL = mix(fL, fl * vec3(.98, .84, 1.42), .26);
    float eg = 1. - texture2D(map, vMapUv + vec2(${(-n).toFixed(6)}, 0.)).a * texture2D(map, vMapUv + vec2(0., ${s.toFixed(6)})).a; fL += eg * vec3(.10, .11, .26) * uMoonlit;
    outgoingLight = max(fL, vec3(.010, .007, .030));
    #include <opaque_fragment>`)},i.customProgramCacheKey=()=>"fig"+[t,e,n,s],i}var Ld=i=>i.traverse(t=>{let e=t.material;t.isMesh&&e&&!Array.isArray(e)&&e.isMeshLambertMaterial&&!e.alphaTest&&!e.transparent&&!t.customDepthMaterial&&Hr(e)});var Pc=(i,t,e)=>i+(t-i)*e,Pi=class{constructor(){this.m={},this.w=[]}face(t,e,n,s,r,o=[[0,0],[1,0],[1,1],[0,1]]){let a=this.m[t]??={p:[],u:[]};for(let[c,l]of[[e,0],[n,1],[s,2],[e,0],[s,2],[r,3]])a.p.push(...c),a.u.push(...o[l])}box(t,e,n,s,r,o,a,c=3.2){let l=r/2,h=a/2,u=[e-l,e+l],f=[n,n+o],d=[s-h,s+h],p=(x,g)=>[[0,0],[x/c,0],[x/c,g/c],[0,g/c]];this.face(t,[u[0],f[0],d[1]],[u[1],f[0],d[1]],[u[1],f[1],d[1]],[u[0],f[1],d[1]],p(r,o)),this.face(t,[u[1],f[0],d[0]],[u[0],f[0],d[0]],[u[0],f[1],d[0]],[u[1],f[1],d[0]],p(r,o)),this.face(t,[u[1],f[0],d[1]],[u[1],f[0],d[0]],[u[1],f[1],d[0]],[u[1],f[1],d[1]],p(a,o)),this.face(t,[u[0],f[0],d[0]],[u[0],f[0],d[1]],[u[0],f[1],d[1]],[u[0],f[1],d[0]],p(a,o)),this.face(t,[u[0],f[1],d[1]],[u[1],f[1],d[1]],[u[1],f[1],d[0]],[u[0],f[1],d[0]],p(r,a))}sides(t){for(let[e,[n,s]]of[[1,0],[0,1],[-1,0],[0,-1]].entries())t((r,o,a)=>[r*n+a*s,o,-r*s+a*n],e%2)}walls(t,e,n,s,r,o,a="wall"){this.sides((c,l)=>{let h=(l?r:s)/2,u=(l?s:r)/2,f=(...d)=>{let p=c(...d);return[p[0]+t,p[1],p[2]+n]};this.face(a,f(-h,e,u),f(h,e,u),f(h,e+o,u),f(-h,e+o,u),[[0,0],[h*2/6.4,0],[h*2/6.4,1],[0,1]])})}stone(t,e,n,s,r,o,a,c,l=6){let h=u=>1-(1-u)**1.9;for(let u=0;u<l;u++){let f=u/l,d=(u+1)/l;this.sides((p,x)=>{let g=v=>Pc(x?r:s,x?a:o,h(v))/2,m=v=>Pc(x?s:r,x?o:a,h(v))/2,_=(v,M)=>{let w=p(v*g(M),e+c*M,m(M));return[w[0]+t,w[1],w[2]+n]};this.face("stone",_(-1,f),_(1,f),_(1,d),_(-1,d),[[-g(f)/9.6,f*c/9.6],[g(f)/9.6,f*c/9.6],[g(d)/9.6,d*c/9.6],[-g(d)/9.6,d*c/9.6]])})}this.box("edge",t,e+c-.3,n,o+.5,.3,a+.5)}roof(t,e,n,s,r,o,a,c,l=.9,h=6,u=10){let f=(d,p)=>e+c*(1-p)**1.7+l*p*p*Math.abs(d)**5;this.sides((d,p)=>{let x=v=>Pc(p?r:s,p?a:o,v),g=v=>Pc(p?s:r,p?o:a,v),m=(v,M,w=0,E=0)=>{let A=d(v*x(M),f(v,M)+w,g(M)-E);return[A[0]+t,A[1],A[2]+n]},_=(v,M)=>[v*x(M)/3.2,-M*(c+g(1)-g(0))/3.2];for(let v=0;v<u;v++){let M=v/u*2-1,w=(v+1)/u*2-1;for(let E=0;E<h;E++){let A=E/h,U=(E+1)/h;this.face("roof",m(M,U),m(w,U),m(w,A),m(M,A),[_(M,U),_(w,U),_(w,A),_(M,A)])}this.face("eave",m(M,1,-.42),m(w,1,-.42),m(w,1,.06),m(M,1,.06),[[M*x(1)/1.6,0],[w*x(1)/1.6,0],[w*x(1)/1.6,1],[M*x(1)/1.6,1]]),this.face("under",m(M,.12,-c*.72),m(w,.12,-c*.72),m(w,1,-.42),m(M,1,-.42))}for(let v=0;v<h;v++){let M=v/h,w=(v+1)/h,E=.3;for(let A of[-1,1]){let U=(b,L)=>{let K=m(A,b,.28+(b===1?.25:0));return L?[K[0],K[1]-.34,K[2]]:K},S=(b,L)=>{let K=d(A*(x(b)-L),f(A,b)+.02,g(b));return[K[0]+t,K[1],K[2]+n]};A>0?this.face("edge",S(w,E),U(w),U(M),S(M,E)):this.face("edge",U(w),S(w,E),S(M,E),U(M))}}})}gable(t,e,n,s,r,o,a=0,c=!1,l=1){let h=Math.cos(a),u=Math.sin(a),f=(m,_,v)=>[t+m*h+v*u,e+_,n-m*u+v*h],d=7,p=m=>c?r*(.5+.5*Math.cos(Math.PI*Math.min(1,m*1.02))):r*(1-m)**1.28,x=s/2;for(let m=0;m<d;m++){let _=m/d,v=(m+1)/d;for(let M of[-1,1]){let w=M>0?[_,v]:[v,_],[E,A]=w,U=S=>M*S*x*1.16;this.face("roof",f(U(E),p(E)+.3,.55),f(U(A),p(A)+.3,.55),f(U(A),p(A)+.3,-o),f(U(E),p(E)+.3,-o),[[0,E*x/3.2],[0,A*x/3.2],[o/3.2,A*x/3.2],[o/3.2,E*x/3.2]].map(([S,b])=>[b*1,S])),this.face("gold",f(U(E),p(E)+.3-.46*l,.58),f(U(A),p(A)+.3-.46*l,.58),f(U(A),p(A)+.3+.04*l,.58),f(U(E),p(E)+.3+.04*l,.58)),this.face("ink",f(U(E)*.97,p(E)+.3-.92*l,.5),f(U(A)*.97,p(A)+.3-.92*l,.5),f(U(A)*.97,p(A)+.3-.4*l,.5),f(U(E)*.97,p(E)+.3-.4*l,.5)),this.face("gablew",f(U(E)*.95,0,.2),f(U(A)*.95,0,.2),f(U(A)*.95,p(A),.2),f(U(E)*.95,p(E),.2),[[U(E)/3.2,0],[U(A)/3.2,0],[U(A)/3.2,p(A)/3.2],[U(E)/3.2,p(E)/3.2]])}}this.box("edge",...f(0,r+.2,-o/2+.3),Math.abs(u)>.5?o+.7:.42,.42,Math.abs(u)>.5?.42:o+.7);let g=f(0,r*.34,.72);this.box("gold",g[0],g[1],g[2],Math.abs(u)>.5?.1:s*.1,r*.26,Math.abs(u)>.5?s*.1:.1)}window(t,e,n,s,r,o,a){this.w.push([t,e,n,s,r,o,a])}lights(t,e,n,s,r,o,a,c,l,h){this.sides((u,f)=>{let d=f?l:c,p=f?r:s,x=(f?s:r)/2+.06,g=this.si=((this.si??-1)+1)%4;for(let m=0;m<d;m++){let _=(m+.5)/d*p*.86-p*.43;if(h&&!f&&Math.abs(_)<h)continue;let v=u(_,e,x);this.window(v[0]+t,v[1],v[2]+n,o,a,g*Math.PI/2)}})}},yf;function Fv(){if(yf)return yf;let i=(r,o,a)=>{let c=new de(r,o);return c.fill(a),c.done()},t=(r,o={})=>te(r,{repeat:[1,1],mip:!0,...o}),e=ie(["#0d1030","#1a2250","#2b3a78","#4460a8","#6f8fd0"],.3),n=ie(["#4d4a78","#8481ac","#bdbbd8","#e6e6f4"],.35),s=ie(["#0c0a1a","#17142b","#252142","#3a3560"],.4);return yf={roof:t(i(32,32,(r,o)=>{let a=r%8,c=o%8;return e([.14,.42,.72,.92,.74,.5,.28,.06][a]-(c===0?.32:c===7?-.1:0)+(B(r>>3,o>>3,2)-.5)*.16,r,o)})),wall:t(i(64,48,(r,o)=>{if(o<3)return s(.25,r,o);if(o<23){let a=o<9?.5:0;return r%32<2?s(.7,r,o):n(.86-a*(1-(o-3)/6)-(B(r>>1,o>>1,4)>.86?.14:0),r,o)}return o<25?[214,160,60]:o<27?s(.1,r,o):(o-27)%5===0?s(.02,r,o):r%16===8&&(o-27)%5===2?[150,112,60]:s(.42+.22*((o-27)%5===1)+(B(r>>3,o,5)-.5)*.2,r,o)})),stone:t(Gs(96,96,{seed:31,cell:13,cols:["#15142c","#2c2b4c","#474768","#676789","#8d8dac"]})),gablew:t(i(32,32,(r,o)=>r%5===0||o%8===0?s(.5,r,o):n(.62,r,o))),eave:t(i(16,8,(r,o)=>o>5?[16,14,34]:o>2?Math.hypot(r%8-3.5,o-4)<1.7?[240,186,84]:[92,88,128]:e(.5,r,o))),win:t(i(16,20,(r,o)=>r<1||r>14||o<1||o>18?[40,26,40]:r%4===3||o===9||o===10?[96,60,50]:[255,255,255]))}}var Bv=`
  float up = smoothstep(vK, vK + .05, uLv * 1.12); vec3 toC = normalize(cameraPosition - vWq); float rim = pow(1. - abs(dot(normalize(vNq), toC)), 3.);
  outgoingLight += diffuseColor.rgb * (vec3(1., .52, .2) * up * WARM * (1. + .05 * sin(uT * 3. + vK * 40.)) + vec3(.36, .44, 1.) * rim * .5 * (1. - .5 * up));`;function gs(i,{scale:t=1,top:e=48,fog:n=!0,key:s=(o,a)=>a/e,skin:r=null}={}){let o=new re,a=Fv(),c={value:0},l={value:0},h=[],u={roof:{map:a.roof,w:.16},wall:{map:a.wall,w:.62},stone:{map:a.stone,w:.22},gablew:{map:a.gablew,w:.6},eave:{map:a.eave,w:.7},edge:{color:"#7c86b8",w:.2},under:{color:"#1b1730",w:1.5},gold:{color:"#f0b448",w:.7,e:.16},ink:{color:"#17132a",w:.4},red:{color:"#b3262f",w:.5,e:.05},...r??{}};for(let[f,d]of Object.entries(i.m)){let p=u[f],x=new be;x.setAttribute("position",new oe(d.p,3)),x.setAttribute("uv",new oe(d.u,2)),x.computeVertexNormals();{let _=new Float32Array(d.p.length/3);for(let v=0;v<_.length;v++)_[v]=s(d.p[v*3],d.p[v*3+1],d.p[v*3+2]);x.setAttribute("aV",new Ze(_,1))}let g=new ue({map:p.map??null,color:p.color??"#ffffff",fog:n,side:f==="under"||f==="gold"||f==="ink"?ae:Ri});p.e&&(g.emissive.set(p.color),g.emissiveIntensity=p.e),g.onBeforeCompile=_=>{_.uniforms.uLv=c,_.uniforms.uT=l,_.vertexShader=_.vertexShader.replace("#include <common>",`#include <common>
attribute float aV; varying float vK; varying vec3 vWq, vNq;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vK = aV; vWq = (modelMatrix * vec4(position, 1.)).xyz; vNq = mat3(modelMatrix) * normal;`),_.fragmentShader=_.fragmentShader.replace("#include <common>",`#include <common>
varying float vK; varying vec3 vWq, vNq; uniform float uLv, uT;`).replace("#include <opaque_fragment>",Bv.replace("WARM",p.w.toFixed(2))+`
#include <opaque_fragment>`)},g.customProgramCacheKey=()=>"keep"+f+p.w,h.push(g),Hr(g);let m=new bt(x,g);m.frustumCulled=!0,o.add(m)}if(i.w.length){let f=[],d=[],p=[];i.w.forEach(([m,_,v,M,w,E],A)=>{let U=Math.cos(E),S=Math.sin(E),b=(V,et)=>[m+V*U,_+et,v-V*S],L=[b(-M/2,0),b(M/2,0),b(M/2,w),b(-M/2,w)],K=[[0,0],[1,0],[1,1],[0,1]];for(let V of[0,1,2,0,2,3])f.push(...L[V]),d.push(...K[V]),p.push(s(m,_,v)+(B(A,3)-.5)*.05,B(A,7))});let x=new be;x.setAttribute("position",new oe(f,3)),x.setAttribute("uv",new oe(d,2)),x.setAttribute("aK",new oe(p,2));let g=new he({map:a.win,fog:n});g.onBeforeCompile=m=>{m.uniforms.uLv=c,m.uniforms.uT=l,m.vertexShader=m.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aK; varying vec2 vA;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vA = aK;`),m.fragmentShader=m.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vA; uniform float uLv, uT;`).replace("#include <map_fragment>",`#include <map_fragment>
 float k = uLv * 1.12 - vA.x, on = k < 0. ? 0. : k < .05 ? step(.4, fract(k * 60. + vA.y)) : 1.; diffuseColor.rgb *= mix(vec3(.05, .05, .13), mix(vec3(1.9, 1.02, .36), vec3(2., 1.3, .62), vA.y) * (.9 + .1 * sin(uT * (2. + vA.y * 3.) + vA.y * 40.)) * (1. + .8 * smoothstep(.12, 0., k)), on);`)},g.customProgramCacheKey=()=>"keepwin",Hr(g),o.add(new bt(x,g))}return o.scale.setScalar(t),o.userData.set=(f,d=0)=>{c.value=f,l.value=d},o}function Nd(i,t,e,n,s){i.box("gold",t,e,n,.9,.7,.6),i.box("gold",t+s*.35,e+.6,n,.7,.8,.5),i.box("gold",t+s*.15,e+1.3,n,.5,.8,.4),i.box("gold",t-s*.3,e+2,n,.9,.35,.3),i.box("gold",t-s*.1,e+1.7,n,.45,.5,.35)}function Dc(i,t,e,n,s,r,o,a,c,l={}){i.walls(t,e,n,s,r,o),i.lights(t,e+o*.53,n,s,r,l.ww??1.05,o*.3,a,c,l.skip);for(let h of[-1,1])for(let u of[-1,1])i.box("ink",t+h*s/2,e,n+u*r/2,.4,o,.4)}var bf;function Ov(){if(bf)return bf;let i=new Pi;i.stone(0,0,0,34,28,26.4,20.4,10.4);let t=[[10.4,24.6,18.6,4.9,2.7,2.5],[17.5,20.4,15.2,4.4,2.5,2.4],[24,16.4,12.2,4.1,2.3,2.3],[30.1,12.8,9.6,3.9,2.1,2.2]];t.forEach(([n,s,r,o,a,c],l)=>{Dc(i,0,n,0,s,r,o,[9,7,6,5][l],[6,5,4,3][l]);let h=t[l+1]??[36.1,9.6,7.4];i.roof(0,n+o,0,h[1]/2-.1,h[2]/2-.1,s/2+a,r/2+a,c,1)}),i.gable(0,15.1,10.9,9.4,2.9,5,0,!0),i.gable(0,15.1,-10.9,9.4,2.9,5,Math.PI,!0);for(let n of[-1,1])i.gable(n*13.6,15.2,0,7.6,3.4,4.4,n*Math.PI/2),i.gable(n*5.1,21.7,8.9,6.4,3.5,4.4,0),i.gable(n*5.1,21.7,-8.9,6.4,3.5,4.4,Math.PI),i.gable(n*9.3,28,0,5.8,3,3.4,n*Math.PI/2);i.gable(0,27.9,7.2,7.6,3.9,4.2,0),i.gable(0,27.9,-7.2,7.6,3.9,4.2,Math.PI),i.gable(0,33.9,5.7,5.4,1.9,3,0,!0),i.gable(0,33.9,-5.7,5.4,1.9,3,Math.PI,!0);let e=36.1;i.box("ink",0,e-.3,0,12,.3,9.8),i.walls(0,e,0,9.4,7.2,4),i.lights(0,e+1.1,0,9.4,7.2,1.35,2,4,3);for(let n=0;n<=8;n++)for(let s of[-1,1])i.box("red",-5.8+n*1.45,e,s*4.75,.16,1.05,.16),n<7&&i.box("red",s*5.85,e,-4.35+n*1.45,.16,1.05,.16);for(let n of[.5,.95])for(let s of[-1,1])i.box("red",0,e+n,s*4.75,11.9,.13,.13),i.box("red",s*5.85,e+n,0,.13,.13,9.6);i.roof(0,e+4,0,4.6,2.5,7.5,6.2,1.9,1.25);for(let n of[-1,1])i.gable(n*4.5,e+5.6,0,5.4,3.1,4.7,n*Math.PI/2);i.gable(0,e+4.5,5.1,4.2,1.5,3,0,!0),i.box("edge",0,e+8.7,0,9.9,.7,.8);for(let n of[-1,1])Nd(i,n*4.6,e+9.3,0,-n);for(let n of[-1,1]){let s=n*25.5,r=3;i.stone(s,0,r,15,14,11,10,7),Dc(i,s,7,r,10,9,4,4,4),i.roof(s,11,r,3.5,3,7.1,6.6,2,.9),Dc(i,s,12.8,r,7.2,6.2,3.6,3,3),i.roof(s,16.4,r,2.4,1.2,5.6,5,1.7,.9),i.gable(s+2.3,17.8,r,2.8,2,2.4,Math.PI/2),i.gable(s-2.3,17.8,r,2.8,2,2.4,-Math.PI/2),i.box("edge",s,19.8,r,5.2,.5,.6),i.gable(s,11.4,r+5.6,4.6,2.3,3,0),i.stone(n*16.4,0,0,10,10,9.6,7,6.4),i.walls(n*16.6,6.4,0,9,5.6,3.4),i.lights(n*16.6,8.1,0,9,5.6,.8,1,4,0),i.roof(n*16.6,9.8,0,4.5,.3,5,4,1.7,.1)}return bf=i}var Ud=47;function Fd(i,t={}){let e=gs(Ov(),{scale:i/Ud,top:Ud,...t});return e.userData.h=i,e.userData.set(0),e}function Bd(){let i=new Pi,t=new re,e=3.1,n=6;for(let x of[-1,1])i.stone(x*7.2,0,0,8.4,6.6,7.4,5.4,6.6),i.box("red",x*(e+.35),0,1.6,.8,6.6,.8),i.box("ink",x*(e+.35),0,1.6,.95,.7,.95);i.box("red",0,6.05,1.6,8.6,.75,.9),i.box("gold",0,6.25,2.08,1.5,.4,.06),i.box("ink",0,6.6,0,22.4,.5,7),i.walls(0,7.1,0,21,5.4,3.6),i.lights(0,8.9,0,21,5.4,1.15,1.2,9,2),i.roof(0,10.7,0,9,1.1,13,5.4,3,1.3);for(let x of[-1,1])i.gable(x*8.8,12.9,0,3.6,2.2,3,x*Math.PI/2);i.box("edge",0,14.9,0,18.4,.6,.8);for(let x of[-1,1])Nd(i,x*9,15.3,0,-x);i.gable(0,11.3,4.7,8.6,2.6,4.6,0,!0);for(let x of[-1,1])i.stone(x*40,0,0,58,5,57.4,3.6,3.4,3),i.walls(x*40,3.4,0,56.6,1.6,3),i.roof(x*40,6.4,0,28.3,.15,28.9,2,1.1,.1),i.stone(x*34,0,.4,11,10,9,8,6,4),Dc(i,x*34,6,.4,8.2,7,4,4,3),i.roof(x*34,10,.4,3,1.2,6.2,5.6,2.4,1),i.box("edge",x*34,12.3,.4,6.2,.5,.6);let s=gs(i,{top:60,fog:!0});t.add(s);let r=new de(48,96),o=ie(["#22070f","#4b101b","#7c1b26","#a93034"],.4);r.fill((x,g)=>g<3||g>92||x<2||x>45?[22,18,34]:[14,15,47,48,80,81].includes(g)?x%6<3?[240,180,74]:[92,60,40]:x%12===0?o(.05,x,g):o(.62-(B(x>>2,g>>4,3)-.5)*.3,x,g));let a=new ue({map:te(r.done()),side:ae}),c=new ue({color:"#f0b448",emissive:"#f0b448",emissiveIntensity:.2}),l=x=>{let g=new re,m=new bt(new Ee(e,n,.3).translate(-x*e/2,n/2,0),a),_=new bt(new pc(.26,.06,6,12),c);return _.position.set(-x*(e-.5),2.6,.22),g.userData.live=1,g.add(m,_),g.position.set(x*e,0,1.3),t.add(g),g},h=l(-1),u=l(1),f=document.createElement("canvas");f.width=62,f.height=60;{let x=f.getContext("2d");for(let g=0;g<60;g++)for(let m=0;m<62;m++){let _=Math.max(Math.abs(m-30.5)/31,(30-g)/34,0),v=Math.max(0,1-Math.floor(_*7)/7),M=v*v;x.fillStyle=`rgb(${40+215*M|0},${18+190*M**1.4|0},${20+120*M**2.2|0})`,x.fillRect(m,g,1,1)}}let d=new bt(new Zt(e*2,n).translate(0,n/2,0),new he({map:te(f),fog:!1}));d.position.z=-2.4,d.userData.keep=1,t.add(d);for(let x of[-1,1]){let g=new bt(new Zt(4,n).rotateY(-x*Math.PI/2).translate(x*e,n/2,-.7),new he({color:"#8a4a22",fog:!1}));t.add(g)}let p=new bt(new Zt(e*2,4).rotateX(-Math.PI/2).translate(0,.06,-.6),new he({color:"#d98a3e",fog:!1}));return t.add(p),t.userData.open=x=>{h.rotation.y=x*1.5,u.rotation.y=-x*1.5},t.userData.set=(x,g)=>s.userData.set(x*.4,g),t.userData.inside=d,t.userData.open(0),t}var xs=(i,t=0,e=1)=>Math.min(e,Math.max(t,i));var Uc=(i,t,e)=>i+(t-i)*e;function kv(i=256,t={}){let e=new de(i,i),n=ie(t.cols??["#241f45","#352d58","#4a3f6c","#625480","#7d6e98","#9c8fb6"],.35),s=a=>(c,l)=>{let h=xs((c-i*.82)/(i*.18)),u=xs((l-i*.82)/(i*.18)),f=d=>a(c,d)*(1-h)+a(c-i,d)*h;return f(l)*(1-u)+f(l-i)*u},r=s((a,c)=>we(a*.025,c*.025,5,3)),o=s((a,c)=>we(a*.09,c*.09,9,3));e.fill((a,c)=>{let l=r(a,c),h=o(a,c),u=xs((l-.47)*7);return n(.3+(h-.5)*.42+u*.13+(B(a,c,2)>.96?.12:0),a,c)});for(let a=0;a<i*i/26;a++){let c=B(a,1)*i|0,l=B(a,2)*i|0,h=r(c,l),u=2+(B(a,3)*4|0);if(B(a,4)>xs((h-.4)*5))continue;let f=n(.62+B(a,5)*.36,c,l),d=B(a,6)>.5?1:-1;for(let p=0;p<u;p++)e.set((c+(p>u/2?d:0)+i)%i,(l-p+i)%i,f)}return e.done()}var Hv,Ef=()=>Hv??=(()=>{let i=ie(["#17153a","#29254f","#403a66","#5b5380","#7c739d"],.35),t=new de(96,96);return t.fill((e,n)=>{let s=we(e*.05,n*.12,4,3),r=we(e*.16,n*.05,8,3);return i(.42+(s-.5)*.9-(Math.abs(r-.5)<.035?.32:0)+((n+(s*18|0))%15<2?.2:0),e,n)}),{rock:te(t.done(),{repeat:[1,1],mip:!0}),grass:te(kv(),{repeat:[1,1],mip:!0})}})(),zo=(i={})=>new ue({map:Ef().grass,color:i.color??"#ffffff",fog:i.fog??!0});function zv(i,[t,e,n],[s,r,o],a={}){let c={rock:{p:[],u:[]},grass:{p:[],u:[]}},l=_=>Uc(t,e,_/n),h=_=>Uc(s,r,_/o),u=(_,v)=>{let M=l(_)+(B(_,v,1)-.5)*(a.rough??0),w=h(v)+(B(_,v,2)-.5)*(a.rough??0);return[M,i(M,w),w]},f=new k,d=new k,p=new k,x=new re,g=a.tile??7,m=(_,v,M)=>{if(a.sea!==void 0&&Math.max(_[1],v[1],M[1])<a.sea)return;d.set(v[0]-_[0],v[1]-_[1],v[2]-_[2]),p.set(M[0]-_[0],M[1]-_[1],M[2]-_[2]),f.crossVectors(d,p).normalize();let w=f.y<(a.steep??.62)?c.rock:c.grass,E=Math.abs(f.x)>Math.abs(f.z);for(let A of[_,v,M])w.p.push(...A),w.u.push(...w===c.rock?[(E?A[2]:A[0])/g,A[1]/g]:[A[0]/g,A[2]/g])};for(let _=0;_<n;_++)for(let v=0;v<o;v++){let M=u(_,v),w=u(_,v+1),E=u(_+1,v+1),A=u(_+1,v);m(M,w,E),m(M,E,A)}for(let[_,v]of Object.entries(c)){if(!v.p.length)continue;let M=new be;M.setAttribute("position",new oe(v.p,3)),M.setAttribute("uv",new oe(v.u,2)),M.computeVertexNormals();let w=new bt(M,new ue({map:(a.skin??Ef())[_],fog:a.fog??!0,color:a.color??"#ffffff",emissive:"#ffffff",emissiveMap:(a.skin??Ef())[_],emissiveIntensity:a.glow??.12}));w.receiveShadow=!!a.shadow,Hr(w.material),x.add(w)}return x}function qs({r:i=40,d:t=30,h:e=17,flat:n=.3,seed:s=1,sea:r=0,at:o=[0,0],fog:a,color:c,glow:l,skin:h,n:u=46,shape:f}){let d=f??((x,g)=>{let m=Math.atan2(g/t,x/i),_=Math.hypot((x-o[0]*0)/i,g/t)*(1+.13*Math.sin(m*3+s)+.08*Math.sin(m*7+s*2)+.05*Math.sin(m*13+s)),v=xs(1-(_-n)/(1-n)),M=4,w=v*M,E=Math.floor(w),A=w-E,U=(E+xs((A-.34)/.5)**.8)/M;return _>1.08?-6:_<n?e+we(x*.1,g*.1,s)*.5:-2.5+(e+2.5)*(U*.78+v*.22)+(we(x*.16+s,g*.16,s)-.5)*3.4*xs((1-v)*4)*xs(v*4)}),p=zv(d,[-i*1.12,i*1.12,u],[-t*1.12,t*1.12,Math.round(u*.8)],{rough:i/u*.7,sea:r-1,fog:a,color:c,glow:l,skin:h,tile:9});return p.userData.f=d,p.userData.spread=(x,g,m,_=n*1.05,v=.93)=>{let M=[];for(let w=0;M.length<x&&w<x*9;w++){let E=B(w,1,s)*6.283,A=Math.sqrt(Uc(_*_,v*v,B(w,2,s))),U=Math.cos(E)*A*i,S=Math.sin(E)*A*t,b=d(U,S),L=1.2,K=Math.hypot(d(U+L,S)-d(U-L,S),d(U,S+L)-d(U,S-L))/(2*L);b<r+1.2||K>2.4||M.push([U,b-.35,S,Uc(g,m,B(w,3,s)),B(w,4)>.5])}return M},p}function Ys(i,t=[],e={}){let n=new Pi;for(let[r,o,a,c,l,h]of i)n.stone(r,o-1.4,a,c+1.4,l+1.4,c+.7,l+.7,1.5,2),n.walls(r,o,a,c,l,2.6),n.lights(r,o+.8,a,c,l,.95,1.1,Math.max(2,Math.round(c/1.8)),2),h?(n.roof(r,o+2.5,a,c/2-.5,l/2-.5,c/2+1,l/2+1,.9,.25,3,4),n.walls(r,o+3.2,a,c-1.2,l-1.2,2.2),n.lights(r,o+3.9,a,c-1.2,l-1.2,.85,.95,Math.max(2,Math.round(c/2)),2),n.roof(r,o+5.3,a,c*.3,.1,c/2+.4,l/2+.4,2,.4,4,4),n.box("edge",r,o+7.2,a,c*.66,.3,.4)):(n.roof(r,o+2.5,a,c*.34,.1,c/2+1,l/2+1,2.1,.4,4,4),n.box("edge",r,o+4.5,a,c*.74,.3,.4));for(let[r,o,a,c]of t){n.stone(r,o-2,a,9*c,9*c,7.4*c,7.4*c,2,3);let l=o;for(let h=0;h<5;h++){let u=(5.6-h*.7)*c,f=(h?2:2.6)*c;n.walls(r,l,a,u,u,f),n.lights(r,l+f*.35,a,u,u,.7*c,f*.42,3,3),n.roof(r,l+f,a,u/2-.5*c,u/2-.5*c,u/2+1.5*c,u/2+1.5*c,.95*c,.5*c,3,6),l+=f+.75*c}n.box("gold",r,l,a,.3*c,4.2*c,.3*c);for(let h=0;h<4;h++)n.box("gold",r,l+(1+h*.7)*c,a,(1.1-h*.18)*c,.16*c,(1.1-h*.18)*c)}e.more?.(n);let s=gs(n,{top:e.top??60,fog:e.fog??!0,skin:e.skin,...e.key?{key:e.key}:{}});return s.userData.set(1.1,0),s}var Ho=new ue({color:"#7a3550"}),Lc=new ue({color:"#4a2040"}),Vv=new ue({color:"#e6cfa0"}),ts=(i,t,e,n,s,r,o,a,c=0)=>{let l=new bt(new Ee(s,r,o),a);return l.position.set(t,e+r/2,n),l.rotation.z=c,l.castShadow=l.receiveShadow=!0,i.add(l),l};function Od(i,t){t.forEach(([e,n,s],r)=>{ts(i,e,n-.2,s,.17,1.25,.17,Ho),ts(i,e,n+1.02,s,.21,.07,.21,Lc);for(let a of[.38,.78]){let c=ts(i,e,n+a-.08,s+.03,.24,.2,.22,Vv);c.castShadow=!1}let o=t[r+1];if(o)for(let a of[.42,.82]){let c=o[0]-e,l=o[1]-n,h=o[2]-s,u=Math.hypot(c,l,h),f=new bt(new Ee(u,.1,.09),Ho);f.position.set(e+c/2,n+a+l/2,s+h/2),f.rotation.set(0,-Math.atan2(h,c),Math.atan2(l,Math.hypot(c,h)),"YXZ"),f.castShadow=!0,i.add(f)}})}function wf(i,t,e,n,s=1,r=1){ts(i,t,e-.2,n,.26*s,3.9*s,.26*s,Ho),ts(i,t+r*.32*s,e+3.05*s,n,2*s,.26*s,.3*s,Lc),ts(i,t+r*.32*s,e+3.32*s,n,2.2*s,.1*s,.4*s,Ho),ts(i,t+r*.3*s,e+2.5*s,n,.7*s,.13*s,.13*s,Ho,r*.78);let o=[t+r*1*s,e+2.35*s,n];ts(i,o[0],o[1]+.5*s,n,.03,.24*s,.03,Lc);let a=new bt(new gn(.19*s,.19*s,.62*s,8),wf.m??=new he({color:new At(1.7,1.45,1.15),fog:!1}));a.position.set(o[0],o[1]+.2*s,n),i.add(a);for(let c of[-.15,.53])ts(i,o[0],o[1]+c*s,n,.3*s,.07*s,.3*s,Lc);return[o[0],o[1]+.1*s,n+.5]}var Gv,Sf=()=>Gv??=(()=>{let i=new de(96,40),t=["#2a1030","#3d1838","#5a2444","#74304e"].map(e=>[1,3,5].map(n=>parseInt(e.slice(n,n+2),16)));for(let e=0;e<150;e++){let n=B(e,1)*96,s=10+B(e,2)*29,r=(B(e,3)-.5)*15,o=t[e<60?0:e<110?1:e<138?2:3];for(let a=0;a<s;a++){let c=a/s,l=c<.5?2:1,h=Math.round(n+r*c*c);for(let u=0;u<l;u++)i.set((h+u+96)%96,39-a,o)}}return te(i.done())})();var zr=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Wv=(i,t,e)=>i+(t-i)*e,Xv=()=>{let t=ie(["#1d1946","#3a326e","#5d5196","#8d7dc0","#cdbbe8"],.3),e=new de(128,128),n=(c,l,h)=>{let u=zr((l-104)/24),f=zr((h-104)/24),d=p=>c(l,p)*(1-u)+c(l-128,p)*u;return d(h)*(1-f)+d(h-128)*f},s=(c,l)=>n((h,u)=>we(h*.05,u*.1,4,3),c,l),r=(c,l)=>n((h,u)=>we(h*.15,u*.06,9,3),c,l);e.fill((c,l)=>{let h=s(c,l),u=r(c,l),f=(l+(h*26|0))%21;if(h>.64&&f<5)return ie(["#1c3a52","#2b5a62","#47836f","#7db08a"],.4)(.35+(1-f/7)*.5+(B(c,l,3)-.5)*.3,c,l);let p=Math.floor(u*9)/9;return t(.44+(p-.5)*1.5+(h-.5)*.3-(Math.abs(u*9%1-.5)<.09?.26:0)+(f<1?.12:0),c,l)});let o=new de(128,128),a=ie(["#16304c","#1f4759","#2f6664","#4d8a70","#86b888"],.35);o.fill((c,l)=>{let h=s(c,l);return a(.4+(h-.5)*.9+(B(c,l,2)>.95?.16:0),c,l)});for(let c=0;c<900;c++){let l=B(c,1)*128|0,h=B(c,2)*128|0,u=c%6===0?[238,160,196]:c%11===0?[246,214,236]:a(.6+B(c,5)*.4,l,h);for(let f=0;f<(c%6?3:1);f++)o.set(l,(h-f+128)%128,u)}return{rock:te(e.done(),{repeat:[1,1],mip:!0}),grass:te(o.done(),{repeat:[1,1],mip:!0})}};function qv(){let i=new de(128,28),t=[ie(["#4a1e52","#8c3a78","#d06a9c","#ffb6cc"],.3),ie(["#12243f","#1e4456","#357064","#6fa684"],.3),ie(["#1a2f52","#2a5a68","#4e9080","#a6d3a4"],.3)];for(let e=0;e<2;e++)for(let n=0;n<46;n++){let s=B(n,e,1)*Math.PI,r=Math.sqrt(B(n,e,2))*12,o=16+e*32+Math.cos(s)*r*1.05,a=26-Math.sin(s)*r*.9-1;for(let c=-3;c<=3;c++)for(let l=-3;l<=3;l++)l*l+c*c<8.5&&a+c<28&&i.set(o+l|0,a+c|0,t[e](.55-(c+l*.5)*.13+(12-(26-a))*-.018+(B(o+l|0,a+c|0,4)-.5)*.25,o+l|0,a+c|0))}for(let e=0;e<26;e++){let n=(e/25-.5)*2.5,s=14+B(e,7)*9;for(let r=0;r<s;r++){let o=r/s,a=80+Math.sin(n)*r*.8,c=27-Math.cos(n*(1+o*.7))*r;i.set(a|0,c|0,t[2](.25+o*.6,a|0,c|0)),r%2&&i.set(a+1|0,c|0,t[2](.2+o*.5,a|0,c|0))}}for(let e=0;e<20;e++){let n=101+B(e,8)*22,s=12+B(e,9)*13,r=(B(e,10)-.5)*8;for(let o=0;o<s;o++)i.set(n+r*(o/s)**2|0,27-o|0,o>s-4?[240,190,210]:t[2](.2+o/s*.5,o,e))}return te(i.done())}var Nc=[[0,18],[.42,18],[.485,11.4],[.64,9],[.71,3.6],[.9,1.4],[.97,-1.2],[1.12,-7]];function Yv(i,t){let e=Math.atan2(t/30,i/44),n=Math.hypot(i/44,t/30),s=Math.abs(Math.sin(e*6.5+we(i*.05,t*.05,4)*5)),r=n*(1+.09*Math.sin(e*3+3)+.05*Math.sin(e*7+6))+(we(i*.11,t*.11,7,3)-.5)*.13*zr((n-.38)*8)+(1-s)**3*.1*zr((n-.44)*8),o=1;for(;o<Nc.length-1&&Nc[o][0]<r;)o++;let[a,c]=Nc[o-1],[l,h]=Nc[o],u=zr((r-a)/(l-a));return Wv(c,h,u)+(we(i*.3,t*.3,11,2)-.5)*1.3*zr((n-.4)*6)}function kd({small:i,sea:t,grove:e,castleAt:n}){let s=new re,r=qs({r:44,d:30,h:18,flat:.42,seed:3,sea:t,glow:.36,skin:Xv(),n:72,shape:Yv}),o=r.userData.f;s.add(r);let a=[[-27,15.5],[26,12.5],[-18,13.2],[31,4]].map(([x,g],m)=>[x,o(x,g)+.5,g,4.8,3.6,m%2===0]);s.add(Ys(a,[[-24,o(-24,4)+.2,4,.72]],{top:40}));let c=(x,g,m)=>!a.some(_=>Math.abs(_[0]-x)<m+2.6&&g>_[2]-2.4&&g-_[2]<m+2.6),l=["#ffffff","#ffdce8","#eec4de","#fff0f4"],h=r.userData.spread(i?74:122,.7,1.22,.44,.97).filter(x=>c(x[0],x[2],1.3)).map((x,g)=>[...x,l[g%4]]).sort((x,g)=>x[2]-g[2]);s.add(e(h,"mt",0,.42));let u=r.userData.spread(i?200:420,.75,1.7,.4,1).filter(x=>c(x[0],x[2],.2)),f=qv();for(let x=0;x<4;x++){let g=u.filter((M,w)=>[0,1,2,1,0,2,3][w%7]===x);if(!g.length)continue;let m=f.clone();m.repeat.set(.25,1),m.offset.set(x/4,0),m.needsUpdate=!0;let _=new ai(new Zt(2.6,2.3).translate(0,1.05,0),new ue({map:m,alphaTest:.5,side:ae,emissive:"#ffffff",emissiveMap:m,emissiveIntensity:.34}),g.length),v=new tn;g.forEach((M,w)=>{v.position.set(M[0],M[1]+.1,M[2]),v.scale.set(M[3]*(M[4]?1:-1),M[3],1),v.updateMatrix(),_.setMatrixAt(w,v.matrix)}),_.frustumCulled=!1,s.add(_)}let d=hn(i?24:50,(x,g,m)=>{let _=u[x*3%u.length];m.x=_[0]+Math.sin(g*.4+x)*1.5,m.y=_[1]+1.2+Math.sin(g*.7+x*2)*.8,m.z=_[2]+1,m.a=Math.max(0,Math.sin(g*1.3+x*1.7))*.9,m.s=.5,m.r=1.2,m.g=1.5,m.b=.7});s.add(d);let p=[[-30,30,30],[2,33,36],[30,30,28],[-8,20,20]].map(([x,g,m],_)=>{let v=Oe("#b79cf0",m,.2);return v.scale.set(m,m*.17,1),v.position.set(x,t+(_===3?9:1.6),g),s.add(v),[v,x,_]});return{G:s,MT:r,update(x){d.userData.update(x),p.forEach(([g,m,_])=>{g.position.x=m+Math.sin(x*.06+_*2)*5})}}}var Af={value:0},Hd=1/27,Tf=176*Hd,Vr=160*Hd,Zv=(i,t)=>{let e={value:t};return i.onBeforeCompile=n=>{n.uniforms.uWind=Af,n.uniforms.uAmp=e,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vSk; uniform float uWind;`).replace("#include <begin_vertex>",`#include <begin_vertex>
 
#ifdef USE_INSTANCING
 vec3 sk0 = (modelMatrix * instanceMatrix * vec4(transformed, 1.)).xyz;
#else
 vec3 sk0 = (modelMatrix * vec4(transformed, 1.)).xyz;
#endif
 transformed.x += sin(uWind * .9 + sk0.x * .16) * .085 * uv.y * uv.y;`).replace("#include <project_vertex>",`#include <project_vertex>
 vSk = sk0;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vSk; uniform float uWind, uAmp; vec4 skT;`).replace("#include <map_fragment>",`
      vec2 px = vec2(176., 160.), q = floor(vMapUv * px); float g = smoothstep(.30, .55, vMapUv.y) * uAmp, w = uWind;
      float n = sin(w * 1.7 + vSk.x * .55 + q.y * .11) + .7 * sin(w * 2.9 - q.x * .17 + q.y * .07 + vSk.x), v = sin(w * 2.2 + q.x * .13 + vSk.x * .4);
      skT = texture2D(map, vMapUv - floor(vec2(n * .62, v * .5) * g + .5) / px); diffuseColor *= skT;`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance *= skT.rgb;")},i.customProgramCacheKey=()=>"sak"+(t>0),i};function zd(i){let t={},e=(s,r,o,a,c,l)=>t[s+r+c+l]??=(()=>{let h=i[s][r].tex??=te(i[s][r]);return{m:Zv(new ue({map:h,alphaTest:.5,side:ae,color:c,emissive:"#ffffff",emissiveIntensity:a}),o),d:new Os({depthPacking:Fo,map:h,alphaTest:.5,side:ae})}})();n.grove=(s,r="grove",o=0,a=.3)=>{let c=new re,l=new tn,h=new At;for(let u of["a","b"]){let f=s.filter((x,g)=>(g%2?"b":"a")===u);if(!f.length)continue;let d=e(u,4,.8,a,"#ffffff",r),p=new ai(new Zt(Tf,Vr).translate(0,Vr/2,0),d.m,f.length);f.forEach((x,g)=>{l.position.set(x[0],x[1],x[2]),l.scale.setScalar(x[3]),l.rotation.y=o+(x[4]?Math.PI:0),l.updateMatrix(),p.setMatrixAt(g,l.matrix),p.setColorAt(g,h.set(x[5]??"#ffffff"))}),p.frustumCulled=!1,c.add(p)}return c};function n(s=1,r=1,o=!1,a=""){let c=new re,l=Math.round(s*100)%2?"b":"a",h=(u,f,d,p,x,g,m,_=0,v=0,M=1)=>{let w=e(l,u,p,x,g,a),E=new bt(new Zt(Tf,Vr).translate(0,Vr/2,0),w.m);E.scale.set(d*M,d,1),E.position.set(_,v-(d-1)*Vr*.55,f),E.castShadow=!!m,m&&(E.customDepthMaterial=w.d),c.add(E)};return o?(h(4,0,1,.8,.34,"#ffffff",!1),h(0,-.7,1.12,.8,.24,"#d9a8cc",!1,.3,.15,-1)):(h(0,-.95,1.12,.8,.2,"#cf9cc4",!1,-.25,.2,-1),h(0,-.45,1,1,.28,"#ffffff",!1),h(1,0,1,0,.16,"#ffffff",!0),h(2,.3,1,1.2,.36,"#ffffff",!0),h(3,.62,1.02,1.5,.4,"#ffffff",!1,.05)),c.scale.set(s*r,s,s),c.userData.crown={h:Vr*s,r:Tf*s*.4},c}return n}function Vd(i,{near:t,floor:e,amount:n}){let s=Array.from({length:i},()=>({end:-1})),r=Math.random,o="",a=0,c=hn(i,(h,u,f)=>{let d=s[h];if(u>=d.end){let m=t(),_=m.length&&m[Math.floor(r()*m.length)];if(!_||h/i>n()){d.end=u+.3+r(),d.c=null,f.a=0,f.y=-99;return}let v=r()*6.283,M=Math.sqrt(r());d.c=_,d.x=_[0]+Math.cos(v)*M*_[4],d.y=_[1]+_[3]*(.42+.42*r()),d.z=_[2]+.7+Math.sin(v)*M*1.1+r()*1.6,d.v=.55+r()*.5,d.w=.35+r()*.75,d.g=e(d.x,d.z);let w=Math.max(.5,(d.y-d.g)/d.v);d.t0=u-(a>0?r()*w:0),d.T=w,d.end=d.t0+w+2.2,d.f=2+r()*2.5,d.o=r()*6,d.k=r()}let p=u-d.t0,x=Math.min(p,d.T);f.x=d.x-d.w*x+Math.sin(x*d.f*.6+d.o)*.28,f.y=Math.max(d.g+.03,d.y-d.v*x+Math.sin(x*d.f+d.o)*.07),f.z=d.z+Math.cos(x*d.f*.5+d.o)*.2;let g=p>d.T;f.a=g?Math.max(0,1-(p-d.T)/2.2):Math.min(1,p*4),f.s=(g?.13:.1+.09*Math.abs(Math.sin(x*d.f*1.3+d.o)))*(f.userScale??1),[f.r,f.g,f.b]=d.k>.6?[1.02,.8,.88]:d.k>.25?[.98,.62,.76]:[.82,.42,.6]},{blend:Ti}),l=c.userData.update;return c.userData.update=(h,u)=>{u!==o&&(o=u,a=1,s.forEach(f=>{f.end=-1})),l(h),a=0},c}var Vo=i=>{let t=new bt(new Zt(1,1),new he({map:i.material.map,color:i.material.color,transparent:!0,opacity:i.material.opacity,blending:an,depthWrite:!1,fog:!1}));return t.scale.copy(i.scale),t},Gd=(i,t,e,n={})=>new bt(new Zt(t,e).translate(0,e/2,0),new he({map:i,transparent:!!n.soft,alphaTest:n.soft?.02:.5,fog:n.fog??!0,color:new At().setScalar(n.k??1),side:ae}));function Wd(i){let t=zd(i.trees);function e(s,r={}){let o=new re,a=Fd(s,{fog:r.fog??!0}),c=Oe("#ff9a52",s*1.5,.5);return c.position.set(0,s*.5,-s*.42),o.add(c,a),o.userData.keep=a,o.userData.set=(l,h=0)=>{a.userData.set(l,h),c.visible=l>.02,c.material.opacity=l*.55},o.userData.set(0),o.userData.h=s,o}return{sakura:t,great:e,farCastle:s=>e(s),A:i,texOf:te}}var Fn=2e3;var Xo=[Fn-1.7,.4],Gr=10.2,Go=(i,t,e)=>new k(i,t,e),Wo=(i,t=0,e=1)=>Math.min(e,Math.max(t,i));function Fc(i,t){let n=Object.assign(document.createElement("canvas"),{width:96,height:96}),s=n.getContext("2d"),r=["#c9587e","#de7090","#ee8aa0","#f9a8b2","#ffc8c6"],o=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],a=[[30,34,15],[44,46,12],[62,30,10],[66,62,14],[38,70,9],[22,56,6],[54,78,6],[76,46,5]];for(let c=0;c<96;c++)for(let l=0;l<96;l++){let h=l-47.5,u=c-47.5,f=Math.hypot(h,u);if(f>46.5)continue;let d=2.9-(h+u)*.012-Math.max(0,f-38)*.05;for(let[p,x,g]of a)Math.hypot(l-p,c-x)+Math.sin(l*.7+x)*1.1+Math.sin(c*.6+p)*1.1<g&&(d-=.95);s.fillStyle=r[Math.max(0,Math.min(4,Math.floor(d+(o[(c&3)*4+(l&3)]/16-.5)*.55)))],s.fillRect(l,c,1,1)}return new bt(new Zt(t,t),new he({map:te(n),transparent:!0,alphaTest:.5,fog:!1,color:new At(1.05,1,1)}))}function Xd({G:i,P:t,lamp:e,cob:n,stoneM:s,stoneLamp:r,sky:o,small:a}){let{A:c}=t,l=(q,tt,C,O)=>(q.position.set(Fn+tt,C,O),i.add(q),q),h=new re,u=[];i.add(h,o);let f=.1,d=48,p=l(t.great(d,{fog:!1}),1.2,-.6,-37),x=l(Bd(),0,-.05,-12),g=e(Go(Fn,3,-8.6),"#ffc070",60,{halo:0,range:24}),m=new bt(new Zt(1,1).rotateX(-Math.PI/2),new he({map:(()=>{let q=Object.assign(document.createElement("canvas"),{width:48,height:48}),tt=q.getContext("2d");for(let C=0;C<48;C++)for(let O=0;O<48;O++){let G=9+C*.3,N=Math.max(0,1-Math.abs(O-23.5)/G)*(1-C/48),D=Math.floor(N*8)/8;tt.fillStyle=`rgba(255,196,110,${D})`,tt.fillRect(O,C,1,1)}return te(q)})(),transparent:!0,blending:an,depthWrite:!1}));m.scale.set(12,1,17),l(m,0,.09,-1.6),m.visible=!1;let _=Ue(new Zt(130,40).rotateX(-Math.PI/2),zo({color:"#8d86b8"}),{cast:!1});{let q=_.geometry.attributes.uv;for(let tt=0;tt<q.count;tt++)q.setXY(tt,q.getX(tt)*20,q.getY(tt)*6)}l(_,0,-.1,-31);let v=Ue(new Zt(130,62).rotateX(-Math.PI/2),n,{cast:!1});l(v,0,0,22);let M=(()=>{let q=s.clone();q.map=s.map.clone(),q.map.wrapS=q.map.wrapT=Eo,q.map.repeat.set(1,1),q.map.needsUpdate=!0;let tt=new Zt(4.2,52).rotateX(-Math.PI/2).translate(0,.05,0),C=tt.attributes.uv;for(let G=0;G<C.count;G++)C.setXY(G,C.getX(G)*1.4,C.getY(G)*17);let O=new bt(tt,q);return O.receiveShadow=!0,O})();l(M,0,.01,17);for(let q of[-1,1])l(ge(.24,.14,52,s),q*2.2,0,17);let w=(q,tt,C,O,G)=>{let N=t.sakura(C,O,G);l(N,q,0,tt),u.push([Fn+q,0,tt,N.userData.crown.h,N.userData.crown.r])};for(let[q,tt,C,O]of[[-9.8,-5.4,1.21,1],[10.2,-5.2,1.24,-1],[-16.6,-1.6,1.13,-1],[17.2,-1.8,1.16,1]])w(q,tt,C,O,!1);for(let[q,tt,C,O]of[[-23,3,1.32,1],[23.6,3,1.35,-1],[-29,-4,1.5,-1],[30,-4,1.51,1],[-17,15,1.22,1],[17.4,15.5,1.25,-1],[-28,13,1.42,-1],[29,13,1.43,1],[-36,4,1.6,1],[37,4,1.61,-1]])w(q,tt,C,O,!0);for(let[q,tt,C]of[[-13,-18,1.5],[14,-18,1.51],[-26,-19,1.7],[27,-19,1.72],[-42,-19,1.9],[43,-19,1.91]])l(t.sakura(C,q<0?1:-1,!0),q,0,tt);for(let q of[-1,1])for(let tt of[-4.6,3.4,11.4,19.4,27.4]){let C=new re,O=r(C,0,0,0,s);l(C,q*3.1,0,tt),e(Go(Fn+q*3.1+O[0],O[1],tt+O[2]),"#ffab50",8,{halo:0,range:8})}let E=c.brazier.width*f,A=c.brazier.height*f,U=[-1,1].map(q=>{let tt=Gd(te(c.brazier),E,A,{k:.9}),C=Ic(2.1,{seed:3+q,i:1.7}),O=e(Go(Fn+q*3.8,1.9,-7.4),"#ff9a42",26,{halo:4.6,range:15}),G=e(Go(Fn+q*3.4,2.4,-2.6),"#ffa04c",16,{halo:0,range:12});return l(tt,q*3.8,-.05,-8.4),C.userData.live=1,l(C,q*3.8,1.15,-8.3),{f:C,L:O,E:G}}),S=hn(a?44:84,(q,tt,C)=>{let O=q%2?1:-1,G=(tt*.26+B(q,1))%1;C.x=Fn+O*3.8+(B(q,2)-.5)*1.2+Math.sin(tt*1.1+q)*G*1.2,C.y=1.5+G*8,C.z=-8+(B(q,3)-.5),C.a=(1-G)*1.3*it.k,C.s=.13,C.r=1.9,C.g=.85,C.b=.26});h.add(S);let b=hn(a?34:70,(q,tt,C)=>{let O=(tt*(.018+B(q,6)*.014)+B(q,7))%1;C.x=Fn-48+B(q,4)*96+Math.sin(tt*.2+q)*1.6,C.y=5+O*46,C.z=-14-B(q,5)*40,C.a=Math.sin(O*Math.PI)*1.15*Wo((it.age-6-B(q,9)*3)/2),C.s=1.1+B(q,8)*1,C.r=1.5,C.g=.78,C.b=.3},{soft:1});h.add(b);let L=1.2,K=d*.83,V=Vo(Oe("#fff0c8",9,1.5)),et=Vo(Oe("#ffc26a",40,.8)),X=Vo(Oe("#ff9d4a",96,.34));for(let q of[X,et,V])l(q,L,K,q===V?-30.6:-46);let W=hn(a?60:130,(q,tt,C)=>{let O=it.age-Gr-B(q,3)*.25,G=B(q,1)*6.283,N=7+B(q,2)*17,D=O/2.6;if(O<0||D>1){C.a=0,C.y=-99;return}let z=N*(1-Math.exp(-O*1.5))/1.5;C.x=Fn+L+Math.cos(G)*z,C.y=K+Math.sin(G)*z*.8-O*O*1.5,C.z=-29.5,C.a=(1-D)**1.4*1.6,C.s=.34+B(q,5)*.3,C.r=1.9,C.g=1.15+B(q,6)*.4,C.b=.5});h.add(W);let ft=(()=>{let q=Object.assign(document.createElement("canvas"),{width:28,height:104}),tt=q.getContext("2d");for(let C=0;C<104;C++)for(let O=0;O<28;O++){if(C>92&&Math.abs(O-13.5)<(C-92)*1.2)continue;let G=O<2||O>25||C<3;tt.fillStyle=G?"#f0b448":(O+C*3)%7===0?"#8e1426":(O>>2)%2?"#b41c30":"#a2182b",tt.fillRect(O,C,1,1)}for(let C of[26,66])for(let O=0;O<200;O++){let G=O/200*Math.PI,N=C===26?9:6;for(let D=0;D<3;D++)tt.fillStyle="#ffd98a",tt.fillRect(Math.round(13.5+Math.cos(G)*(N-D)),Math.round(C-Math.sin(G)*(N-D)),1,1)}return tt.fillStyle="#ffd98a",tt.fillRect(12,25,4,4),tt.fillRect(12,65,4,4),te(q)})(),st=[[-7,6.5,-8.2,1.5,5.2,0],[7,6.5,-8.2,1.5,5.2,1],[-7.6,15.2,-24.4,2.8,10.4,2],[10,15.2,-24.4,2.8,10.4,3]].map(([q,tt,C,O,G,N])=>{let D=new Zt(O,G,4,10).translate(0,-G/2,0),z=new bt(D,new ue({map:ft,side:ae,alphaTest:.5,emissive:"#ffffff",emissiveMap:ft,emissiveIntensity:.22}));return z.userData={live:1,p:D.attributes.position.array.slice(),h:G,i:N},l(z,q,tt,C),z}),Mt=new be;Mt.setAttribute("position",new oe([0,0,.3,0,0,-.35,1.25,.1,-.25],3));let St=a?9:16,at=new ai(Mt,new he({color:"#0c0920",side:ae,fog:!1}),St*2);at.frustumCulled=!1,i.add(at);let pt=new tn;pt.rotation.order="YZX";let Et=Array.from({length:7},(q,tt)=>{let C=Vo(Oe("#a78be0",1,.17));return C.scale.set(34+B(tt,1)*26,7+B(tt,2)*5,1),l(C,-36+tt*12,5+B(tt,3)*5,-21.6+B(tt,4)*2),C.userData.x=C.position.x,C}),nt=Go(0,0,0),it={want:0,k:0,age:0,door:0,crowns:u};return{st:it,light(q,tt){it.want=q?1:0,tt&&(it.k=it.door=it.want,it.age=q?99:0)},update(q,tt,C){o.userData.follow(C),o.userData.lift(Wo((C.getWorldDirection(nt).y-.11)/.13)*30),it.k+=Wo(it.want-it.k,-tt,tt*.9),it.age=it.want?it.age+tt:0;let O=it.k,G=Wo((it.age-5.6)/4.4),N=O>.02,D=Wo((it.age-Gr)/.35),z=it.age>Gr?Math.exp(-(it.age-Gr)*1.3):0;p.userData.set(G,q),x.userData.set(O,q),x.userData.open(it.door),g.off=it.door<.02,g.power=22*it.door,m.visible=it.door>.01,m.material.opacity=it.door*.32,x.userData.inside.material.color.setScalar(.35+it.door*.7),it.want&&!it.film?it.door=Math.min(1,it.door+tt*.5):it.want||(it.door=0);for(let R of st){let ht=R.geometry.attributes.position,ot=R.userData.p;for(let yt=0;yt<ht.count;yt++){let wt=-ot[yt*3+1]/R.userData.h;ht.array[yt*3+2]=Math.sin(q*1.7+R.userData.i*2-wt*4)*.34*wt}ht.needsUpdate=!0}Et.forEach((R,ht)=>{R.position.x=R.userData.x+Math.sin(q*.09+ht*2)*5});for(let R=0;R<St;R++){let ht=q*(.17+B(R,1)*.1)+R*1.7,ot=14+B(R,2)*16,yt=d*(.74+.36*B(R,3))+Math.sin(q*.6+R)*1.5,wt=Math.sin(q*(6+B(R,4)*3)+R)*.7*(Math.sin(q*.8+R)>-.3?1:.15);for(let Jt of[0,1])pt.position.set(Fn+L+Math.cos(ht)*ot,yt,-35+Math.sin(ht)*ot*.8),pt.rotation.set(0,-ht-Math.PI/2+Jt*Math.PI*0,0),pt.scale.set(Jt?-1:1,1,1),pt.rotation.z=(Jt?-1:1)*wt,pt.updateMatrix(),at.setMatrixAt(R*2+Jt,pt.matrix)}at.instanceMatrix.needsUpdate=!0,V.visible=et.visible=X.visible=D>0,V.material.opacity=D*(.75+.1*Math.sin(q*3)),V.scale.setScalar(9+9*z),et.material.opacity=D*(.3+.3*z),et.scale.setScalar(40+26*z),X.material.opacity=D*(.3+.4*z),U.forEach(({f:R,L:ht,E:ot},yt)=>{R.visible=N,R.userData.update(q,null,.25+.75*O),ht.off=ot.off=!N,ht.power=26*O,ot.power=16*O,ht.halo.visible=N,ht.halo.scale.setScalar(4.6*(.4+.6*O)*Xs(q,yt))}),S.visible=b.visible=N,W.visible=it.age>Gr-.1&&it.age<Gr+3.2,N&&(S.userData.update(q),b.userData.update(q)),W.visible&&W.userData.update(q)}}}function qo(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new be,l=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=qd(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);let p=qd(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}return c}function qd(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Ze(o,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<e;p++){let x=h.getComponent(f,p);a.setComponent(f+u,p,x)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var $v=ei.prototype.onBeforeCompile;function Yo(i,t=[]){i.updateMatrixWorld(!0);let e=new ye().copy(i.matrixWorld).invert(),n=new Map,s=new Set(t);i.traverse(r=>{let o=r.material;if(!r.isMesh||r.isInstancedMesh||!r.customDepthMaterial||s.has(r)||r.userData.live||r.userData.keep||r.renderOrder||r.children.length||!o.isMeshLambertMaterial||!o.map||o.transparent||o.side!==ae||o.onBeforeCompile!==$v||r.matrixWorld.determinant()<0)return;let a=o.color,c=[o.map.uuid,o.emissiveMap?.uuid,a.r,a.g,a.b,o.emissive.getHex(),o.emissiveIntensity,o.alphaTest,r.castShadow,r.receiveShadow].join(),l=n.get(c)??{o:r,l:[],gone:[]},h=r.geometry.index?r.geometry.toNonIndexed():r.geometry.clone();h.applyMatrix4(r.matrixWorld).applyMatrix4(e),l.l.push(h),l.gone.push(r),n.set(c,l)});for(let{o:r,l:o,gone:a}of n.values()){if(o.length<2)continue;let c=new bt(qo(o),r.material);c.castShadow=r.castShadow,c.receiveShadow=r.receiveShadow,c.customDepthMaterial=r.customDepthMaterial,c.customDistanceMaterial=r.customDistanceMaterial,a.forEach(l=>l.removeFromParent()),i.add(c)}return i}function Zo(i,t){if(!t.length)return[];i.updateMatrixWorld(!0);let e=new ye().copy(i.matrixWorld).invert(),n=t.length,s=new Float32Array(n*3),r=new Float32Array(n*2),o=new Float32Array(n*4),a=new k,c=new Zt(1,1),l=new bc;l.index=c.index,l.setAttribute("position",c.attributes.position),l.setAttribute("uv",c.attributes.uv),t.forEach((f,d)=>{a.setFromMatrixPosition(f.matrixWorld).applyMatrix4(e),s.set([a.x,a.y,a.z],d*3),r.set([f.scale.x,f.scale.y],d*2);let p=f.material.color;o.set([p.r,p.g,p.b,f.material.opacity],d*4),f.removeFromParent()}),l.setAttribute("aP",new Qi(s,3)),l.setAttribute("aZ",new Qi(r,2));let h=new Qi(o,4);l.setAttribute("aC",h),l.instanceCount=n;let u=new bt(l,new ln({uniforms:{map:{value:t[0].material.map}},transparent:!0,depthWrite:!1,blending:an,vertexShader:"attribute vec3 aP; attribute vec2 aZ; attribute vec4 aC; varying vec2 u; varying vec4 c; void main(){ u = uv; c = aC; vec4 p = modelViewMatrix * vec4(aP, 1.); p.xy += position.xy * aZ; gl_Position = projectionMatrix * p; }",fragmentShader:"uniform sampler2D map; varying vec2 u; varying vec4 c; void main(){ vec4 t = texture2D(map, u); gl_FragColor = vec4(t.rgb * c.rgb, t.a * c.a); }"}));return u.frustumCulled=!1,u.userData.live=u.userData.keep=1,i.add(u),t.map((f,d)=>({still:1,position:a,material:{set opacity(p){o[d*4+3]!==p&&(o[d*4+3]=p,h.needsUpdate=!0)}}}))}var Yd={" ":"000000","!":"5F",'"':"070007","#":"147F147F14","%":"2313086462","&":"3649562050","'":"07","(":"1C2241",")":"41221C","*":"2A1C7F1C2A","+":"08083E0808",",":"8060","-":"08080808",".":"6060","/":"2010080402",0:"3E5149453E",1:"00427F40",2:"7249494946",3:"2141494D33",4:"1814127F10",5:"2745454539",6:"3C4A494931",7:"4121110907",8:"3649494936",9:"464949291E",":":"14","<":"08142241","=":"14141414",">":"41221408","?":"0201590906",A:"7C1211127C",B:"7F49494936",C:"3E41414122",D:"7F4141413E",E:"7F494941",F:"7F090901",G:"3E41415173",H:"7F0808087F",I:"417F41",J:"2040413F01",K:"7F08142241",L:"7F404040",M:"7F021C027F",N:"7F0408107F",O:"3E4141413E",P:"7F09090906",Q:"3E4151215E",R:"7F09192946",S:"2649494932",T:"03017F0103",U:"3F4040403F",V:"1F2040201F",W:"3F4038403F",X:"6314081463",Y:"0304780403",Z:"6159494D43","\u25B6":"7F3E1C08","\u2713":"103020180C0603","\u2717":"4163361C366341","\u2665":"0E1F3E7C3E1F0E"},Jv={};for(let i in Yd)Jv[i]=Yd[i].match(/../g).map(t=>parseInt(t,16));var Rf=i=>new Promise((t,e)=>{let n=new Image;n.onload=()=>t(n),n.onerror=e,n.src=i});function Cf(i="sakura",t=1){let s=new de(168,180),r=Xn(t*77+5),o=ie(["#1b1226","#33203a","#53344c","#7a5260","#a77a76"]),a=ie({sakura:["#6b2a5e","#a8447e","#e0699c","#ff9ec4","#ffd0e2","#fff3f8"],pine:["#10202f","#183b41","#235a4c","#3a7f58","#6aa668","#a6cf86"],gold:["#5a2438","#96403a","#d06a3c","#f39a4a","#ffc878","#ffeebb"]}[i],.55),c=(p,x,g,m,_)=>{for(let v=0;v<m;v++){let M=_*(1-v/m*.45);for(let w=-M;w<=M;w++)s.set(Math.round(p+Math.cos(g+Math.PI/2)*w),Math.round(x+Math.sin(g+Math.PI/2)*w),o(.45+w/M*.4+(B(v>>1,w|0,t)-.5)*.4,v,w|0));p+=Math.cos(g),x+=Math.sin(g),g+=(r()-.5)*.07}return[p,x,g]},l=[],[h,u,f]=c(84,179,-Math.PI/2-.06,70,7);for(let p of[-1,-.45,.25,.85]){let x=c(h,u+8,f+p,40,4);l.push(x)}let d=[[84,46,38],[46,66,31],[124,64,32],[66,36,28],[106,34,27],[30,86,20],[142,84,20],[84,74,30]];for(let[p,x,g]of d.sort((m,_)=>_[1]-m[1]))for(let m=-g;m<=g;m++)for(let _=-g;_<=g;_++){let v=p+_,M=x+m,w=we(v*.12,M*.12,t,3),E=g*(.8+.34*w),A=Math.hypot(_,m*1.12);if(A>E||A>E-3&&B(v,M,t)>.62)continue;let U=Math.sqrt(Math.max(0,1-(A/E)**2)),S=.16+.44*(_/g*.55-m/g*.75)+U*.36+(we(v*.28,M*.28,t+4,2)-.5)*.62;s.set(v,M,a(S,v,M))}for(let p=0;p<60;p++){let x=14+r()*140,g=14+r()*96;s.get(x,g)&&s.rect(x|0,g|0,2,2,a(.97,0,0))}return s.outline(.3,[24,14,44]),te(s.done(),{mip:!0})}function $o(i=1,t="#ff9ec4"){let s=new de(64,40),r=ie(["#13222f","#1c3f42","#2c6550","#4c8a5a","#86b56c"]);for(let[o,a,c]of[[18,26,14],[44,27,14],[31,20,16]])for(let l=-c;l<=c;l++)for(let h=-c;h<=c;h++){let u=Math.hypot(h,l),f=o+h,d=a+l;u>c*(.85+.25*B(f>>1,d>>1,i))||d>39||s.set(f,d,B(f,d,i)>.965?ni(t):r(.35+.4*(h/c*.5-l/c*.7)+(B(f>>1,d>>1,3)-.5)*.45,f,d))}return s.outline(.3),te(s.done(),{mip:!0})}function Jo(i=1){let t=new de(32,22),e=ie(["#1b3342","#2d5f50","#5a8f5c","#a3c878"]),n=Xn(i);for(let s=0;s<15;s++){let r=4+n()*24,o=8+n()*12,a=(n()-.5)*.5;for(let c=0;c<o;c++)t.set(Math.round(r),21-c,e(.2+c/o*.75,r|0,c)),r+=a*c/o;n()>.72&&t.rect(Math.round(r)-1,20-o|0,3,2,n()>.5?"#ff9ec4":"#ffe9a0")}return te(t.done(),{mip:!0})}var _s={x:200,px:48,py:0},Ae={x:600,run:.345,rise:.1725,n:60};Ae.px=Ae.run*Ae.n;Ae.py=Ae.rise*Ae.n;var Xr=i=>Math.sin(i*Math.PI/12)*.6+Math.sin(i*Math.PI/24+1)*.42+.35,Oc=i=>Ae.rise*((i-Ae.x)/Ae.run-.5);function Kv(i,t,e){let n=i*32,s=Math.round((e-t)*32),r=new de(n,s),o=ie(["#0c1626","#13263a","#1d3a44","#2c564e","#437656"],.3),a=ie(["#150f1e","#251a28","#3a2a34","#523d40","#6b5350"],.3),c=ie(["#4a1c1c","#7a3520","#a8562a","#cf8038"],.3),l=p=>(x,g)=>{let m=Math.max(0,(x-(i-3)*32)/96);return m?p(x,g)*(1-m)+p(x-n,g)*m:p(x,g)},h=l((p,x)=>we(p*.025,x*.025,21)),u=l((p,x)=>we(p*.22,x*.22,23,3)),f=l((p,x)=>we(p*.06,x*.06,25,3)),d=l((p,x)=>we(p*.5,x*.5,29,2));return r.fill((p,x)=>{let g=p/32-i/2,m=Math.abs(t+x/32-Xr(g)),_=1.05+(h(p,x)-.5)*.9,v=u(p,x);return m<_?B(p,x,28)>.988||d(p,x)>.68&&B(p,x,21)>.62?c(B(p>>1,x>>1,3),p,x):a(.32+v*.5-m/_*.15+(B(p,x,22)>.97?.35:0),p,x):B(p,x,31)>.9975?c(B(p,x,4),p,x):o(.2+v*.6+(f(p,x)-.5)*.45+(B(p,x,24)>.94?.2:0),p,x)}),r.done()}function jv(){let i=new de(96,192),t=ie(["#0d0a1a","#1d1830","#332a48","#4d4060","#6b5a78"]),e=ie(["#0f2430","#1c4040","#2f6450","#58905e"]);return i.fill((n,s)=>{let r=n*Math.PI*2/96,o=Math.sin(r*5+we(n*.05,s*.04,3)*5)*.5+Math.sin(r*11+s*.09)*.3,a=.42+o*.3+(B(n>>1,s>>3,5)-.5)*.3;return Math.abs(o)<.06&&(a=.05),we(Math.cos(r)*3+5,s*.05,8)>.6?e(a*.8+.1,n,s):t(a,n,s)}),i.done()}function Qv(){let i=new de(20,18),t=new de(20,18),e=ie(["#1a5a7a","#39b0c8","#a8fff0"],.5);for(let[n,s,r]of[[7,7,5],[14,11,3.4]]){for(let o=s;o<18;o++)i.rect(n-1,o,2,1,"#8fb0b8");for(let o=-r;o<=0;o++)for(let a=-r;a<=r;a++)if(a*a+o*o*1.9<=r*r){let c=e(.55-o/r*.5,n+a,s+o);i.set(n+a,s+o,c),t.set(n+a,s+o,c)}}return[te(i.done()),te(t.done())]}function Zd(i){i.updateMatrixWorld(!0);let t=new Map,e=[];i.traverse(n=>{if(!n.isMesh||n.isInstancedMesh||n.customDepthMaterial||n.userData.keep)return;let s=n.geometry.index?n.geometry.toNonIndexed():n.geometry.clone();for(let o of Object.keys(s.attributes))["position","normal","uv"].includes(o)||s.deleteAttribute(o);s.applyMatrix4(n.matrixWorld);let r=t.get(n.material)||{l:[],c:n.castShadow};r.l.push(s),t.set(n.material,r),e.push(n)}),e.forEach(n=>n.removeFromParent());for(let[n,s]of t){let r=new bt(qo(s.l),n);r.castShadow=s.c,r.receiveShadow=!0,i.add(r)}return i}function kc(i,t){i.updateMatrixWorld(!0);let e=new ye().copy(i.matrixWorld).invert(),n=new Map,s=new Set(t),r=o=>{if(s.has(o)||o.userData.live)return;for(let f of[...o.children])r(f);let a=o.material,c=o.geometry;if(!o.isMesh||o.isInstancedMesh||o.userData.keep||o.renderOrder||o.children.length||!o.visible||Array.isArray(a)||a.isShaderMaterial||a.transparent||!c.attributes.uv||!c.attributes.normal||Object.keys(c.attributes).length>3)return;let l=a.uuid+o.castShadow+o.receiveShadow+(o.customDepthMaterial?.uuid??""),h=n.get(l)||{m:a,o,l:[],gone:[]},u=c.index?c.toNonIndexed():c.clone();if(u.applyMatrix4(o.matrixWorld).applyMatrix4(e),o.matrixWorld.determinant()<0){if(a.side!==ae)return;for(let f of Object.values(u.attributes))for(let d=0,p=f.itemSize,x=f.array;d<f.count;d+=3)for(let g=0;g<p;g++){let m=(d+1)*p+g,_=(d+2)*p+g,v=x[m];x[m]=x[_],x[_]=v}}h.l.push(u),h.gone.push(o),n.set(l,h)};for(let o of[...i.children])r(o);for(let o of n.values()){if(o.l.length<2)continue;let a=new bt(qo(o.l),o.m);a.castShadow=o.o.castShadow,a.receiveShadow=o.o.receiveShadow,o.o.customDepthMaterial&&(a.customDepthMaterial=o.o.customDepthMaterial),o.gone.forEach(c=>c.removeFromParent()),i.add(a)}}function $d(i,t){return[0,1,2].map(e=>{let n=e?i.clone(!0):i;if(e){let s=[],r=[];i.traverse(o=>s.push(o)),n.traverse(o=>r.push(o)),s.forEach((o,a)=>{r[a].customDepthMaterial=o.customDepthMaterial,r[a].customDistanceMaterial=o.customDistanceMaterial})}return t.add(n),n})}var vs=(i,t,e,n,s=!0)=>{let r=new ai(i,t,e.length),o=new ye,a=new Ci,c=new ti,l=new At;return e.forEach((h,u)=>{o.compose(new k(h[0],h[1],h[2]),a.setFromEuler(c.set(0,h[6]??0,h[7]??0)),new k(h[3],h[4],h[5])),r.setMatrixAt(u,o),r.setColorAt(u,l.setScalar(n?n(h,u):1))}),r.castShadow=s,r.receiveShadow=!0,r.frustumCulled=!1,r},Bc=(i,t,e,n={})=>[new Zt(t,e).translate(0,e/2,0),new ue({map:i,alphaTest:.5,side:ae,color:n.color??"#ffffff"})];function Zs(i,t,e,n,s,r=1){for(let[c,l,h]of[[.62,.18,0],[.28,.62,.18],[.66,.14,.8],[.82,.16,1.32],[.42,.14,1.48]]){let u=ge(c*r,l*r,c*r,s);u.position.set(t,e+h*r,n),i.add(u)}let o=new bt(new Ee(.42*r,.38*r,.42*r),Zs.m??=new he({color:new At(1.75,1.05,.45),fog:!1}));o.position.set(t,e+1.13*r,n),i.add(o);let a=Oe("#ffab50",1.9*r,.5);return a.position.set(t,e+1.13*r,n+.3),i.add(a),[t,e+1.15*r,n+.5]}var Jd=(i,t,e)=>{let n=i/e*Math.PI*2;return Math.sin(n+t*.21)*.5+Math.sin(n*2-t*.34+1)*.34+Math.sin(n*3+t*.5+2)*.2},Jn=(i,t,e)=>{let n=Math.abs(t),s=Math.min(1,Math.max(0,(n-2.6)/8));return t<0?-.04+Jd(i,t,e)*s*1.5+Math.min(.5,s)-Math.max(0,n-17)**1.35*.13:-.42-Math.max(0,n-3)**1.2*.19+Jd(i,t,e)*s*1.2};function t2(i,t,e){let s=[-2.25,-3,-4,-5.2,-6.6,-8.2,-10,-12,-14.5,-17,-20,-24,-29,-35,-43,-54,-70],r=[2.18,2.8,3.6,4.6,5.8,7.4,9.4,12,15,19,24,30,38,48,62],o=u=>{let f=[];for(let d=0;d<46;d++)for(let p=0;p<u.length-1;p++){let x=-i/2+d/46*i,g=x+i/46,m=u[p],_=u[p+1],v=(U,S)=>[U,t(U)+Jn(U,S,i),S],M=v(x,m),w=v(g,m),E=v(g,_),A=v(x,_);f.push(...(m<0?[M,w,A,w,E,A]:[M,A,w,w,A,E]).flat())}return f},a=new be;a.setAttribute("position",new oe([...o(s),...o(r)],3));let c=Ue(a,e,{cast:!1}),l=c.geometry.attributes.normal,h=c.geometry.attributes.position;for(let u=0;u<h.count;u++){let d=(M,w)=>t(M)+Jn(M,w,i),p=h.getX(u),x=h.getZ(u),g=(d(p+.05,x)-d(p-.05,x))/(2*.05),m=(d(p,x+.05)-d(p,x-.05))/(2*.05),_=Math.hypot(g,m,1);l.setXYZ(u,-g/_,1/_,-m/_),c.geometry.attributes.uv.setXY(u,p*3/i,x/7)}return c}var Pf=(i,t)=>{let e=Ae.rise/Ae.run,n=Math.min(1,(Math.abs(t)+Math.max(0,i))/14);return(Math.sin(i*.4+t*.3)*.25+Math.sin(t*.5-i*.2)*.2)*n-.12-Math.max(0,t-3)**1.2*.19-Math.max(0,-t-24)**1.3*.16-Math.max(0,i-38)**1.25*.2-(i<0?-i*e+Math.min(1.1,-i*.5):0)};function e2(){let i=[],n=(r,o)=>{let a=-24+r/46*92,c=-34+o/46*92;return[a,Pf(a,c),c]};for(let r=0;r<46;r++)for(let o=0;o<46;o++){let a=n(r,o),c=n(r+1,o),l=n(r+1,o+1),h=n(r,o+1);i.push(...a,...h,...c,...c,...h,...l)}let s=new be;return s.setAttribute("position",new oe(i,3)),s}function Kd({W:i,wetMat:t,stone:e,small:n,P:s}){let r=Xn(77),o=new re,a=new re,c=[],l=[];i.add(o,a);let h=un(jv()),u=un(Td(192,192,{seed:6,grass:["#0c1626","#13263a","#1f3f46","#336050","#4f845c"],dirt:["#120d1c","#231a2c","#3a2b3a","#57424a"],mask:()=>.74})),f=[Jo(3),Jo(8)],d=[$o(2,"#7ad0ff"),$o(5,"#ffd98a")],p=Cf("pine",3),x=Cf("pine",7),[g,m]=Qv();{let _=new re,v=_s.px,M=()=>(r()-.5)*v,w=[],E=[],A=[],U=-5.5,S=7.5,b=t(new ue({map:te(Kv(v,U,S),{mip:!0})})),L=new bt(new Zt(v,S-U).rotateX(-Math.PI/2),b);L.receiveShadow=!0,L.position.set(0,.01,(U+S)/2),_.add(L),L.userData.keep=1,l.push(L);for(let[X,W]of[[-13.5,17],[11.5,9]]){let ft=Ue(new Zt(v,W).rotateX(-Math.PI/2),u,{cast:!1});ft.position.set(0,0,X),_.add(ft)}let K=(X,W,ft)=>{w.push([X,-.2,W,ft,1,ft,r()*6,(r()-.5)*.05]),E.push([X,-.1,W,ft,1,ft,r()*6])};for(let X=0;X<12;X++)K(-v/2+(X+.5)*v/12+(r()-.5)*1.8,-2.9-r()*1.5,.24+r()*.16);for(let X=0;X<22;X++)K(-v/2+(X+r())*v/22,-6-r()*12,.26+r()*.26);for(let X of[-14,9.5])K(X,6.2,.2);let V=new gn(.82,1.1,15,10,1).translate(0,7.5,0),et=new gn(1.04,1.85,.95,9,1).translate(0,.47,0);_.add(vs(V,new ue({map:(()=>{let X=h.map.clone();return X.repeat.set(1,3),X.needsUpdate=!0,X})()}),w,(X,W)=>X[2]>4?.5:1.1+r()*.7),vs(et,new ue({map:h.map}),E,X=>X[2]>4?.5:1.4));for(let X=0;X<15;X++){let W=$n(r()>.5?p:x,5.25,5.63),ft=.7+r()*.75,st=-5.4-r()*11;W.position.set(M(),-.1,st),W.scale.setScalar(ft),W.material.color.setScalar(1.15),_.add(W)}for(let X=0;X<13;X++){let W=$n(r()>.5?p:x,7.4,7.9,{shadow:!1});W.position.set(-v/2+(X+r())*v/13,5.1+r()*1.6,-3.6-r()*5),W.material.color.setScalar(.95),_.add(W)}for(let X of f){let W=[];for(let ft=0;ft<(n?70:120);ft++){let st=M(),Mt=Xr(st),St=r()>.4?Mt-1.35-r()*6.5:Mt+1.45+r()*4.2;W.push([st,-.02,St,.8+r()*.8,(St>0?.55:.8)+r()*.8,1])}_.add(vs(...Bc(X,1,.69),W,()=>.7+r()*.5,!1))}for(let X=0;X<16;X++){let W=$n(d[X%2],1.8,1.1);W.position.set(M(),-.03,-2.3-r()*4),W.scale.setScalar(.8+r()*.7),_.add(W)}for(let X=0;X<9;X++){let W=$n(g,.62,.56,{em:m,emI:1.5,shadow:!1}),ft=-v/2+(X+.3+r()*.4)*v/9,st=Xr(ft)+(X%3===2?1.7:-1.6-r()*.6);W.position.set(ft,0,st),_.add(W);let Mt=Oe("#4fe0e8",1.3,.3);Mt.position.set(ft,.3,st+.1),_.add(Mt),X%2===0&&c.push({place:"forest",at:[ft,.4,st+.4],col:"#4fd8e8",power:2.6,range:3.6})}{let X=Ue(new gn(.42,.46,4.6,10,1).rotateZ(Math.PI/2),h);X.position.set(11.5,.36,-2.5),X.rotation.y=.22,_.add(X)}for(let X of[-13.4,13.9])c.push({place:"forest",at:Zs(_,X,0,-1.95,e),col:"#ffab50",power:9,range:8});for(let X=0;X<6;X++){let W=new gn(.35,1.5,13,18,1,!0),ft=new bt(W,new ln({transparent:!0,depthWrite:!1,blending:an,side:ae,vertexShader:"varying vec2 u; varying vec3 n, e; void main(){ u = uv; vec4 w = modelMatrix * vec4(position, 1.); n = normalize(mat3(modelMatrix) * normal); e = normalize(cameraPosition - w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:"varying vec2 u; varying vec3 n, e; void main(){ float a = pow(abs(dot(normalize(n), normalize(e))), 2.); gl_FragColor = vec4(vec3(.42, .52, .95) * a * smoothstep(0., .75, u.y) * .085, 1.); }"})),st=-v/2+(X+.5)*v/6+r()*2,Mt=[-.6,-2.8,.9][X%3];ft.position.set(st,5.3,Mt);{let St=ms(2.3,.3,"#7f98ff");St.material.blending=an,St.position.set(st+2.55,.04,Mt),St.scale.set(1.35,1,1),_.add(St),St.userData.keep=1,l.push(St)}ft.rotation.z=-.42,ft.userData.keep=1,_.add(ft),l.push(ft)}for(let X=0;X<10;X++){let W=Oe("#5a6cc4",1,.11);W.position.set(M(),.7+r()*.8,-3-r()*9),W.scale.set(11+r()*6,2.2+r()*1.4,1),_.add(W)}{let X=[];_.traverse(W=>{W.isSprite&&X.push(W)}),Zo(_,X)}o.tiles=$d(Yo(Zd(_)),o),o.tiles.forEach(X=>X.traverse(W=>{W.userData.keep&&!l.includes(W)&&l.push(W)}))}{let _=new re,{px:v,py:M,run:w,rise:E,n:A}=Ae,U=Math.atan2(E,w),S=Math.hypot(v,M),b=[],L=at=>E*((at+v/2)/w-.5),K=(at,pt,Et,nt)=>{let it=Ue(new Ee(S+.06,.3,at),Et,{cast:!1});it.rotation.z=U,it.position.set(0,M/2+nt-.1,pt),_.add(it)},V=new Uo({map:te(Gs(96,96,{seed:14,cell:17,cols:["#2c2946","#4d4a6e","#6d6a8e","#8f8cae","#b5b2cc"]}),{repeat:[1,1],mip:!0}),roughness:.96,metalness:0});V.userData.tile=3;for(let at=0;at<A;at++)b.push([-v/2+(at+.5)*w,at*E-.25,0,1,1,1]);let et=Ue(new Ee(w+.035,.5,3.7),V);_.add(vs(et.geometry,V,b,()=>.72+r()*.4));let X=new Uo({color:"#a9a6cc",roughness:.95});_.add(vs(new Ee(.05,.035,3.66),X,b.map(at=>[at[0]-w/2+.01,at[1]+.245,0,1,1,1]),()=>.7+r()*.4,!1)),K(.42,-2.02,e,.16),K(.3,2.02,e,-.04);let W=zo();W.userData.tile=3,_.add(t2(v,L,W));{let at=[];for(let it=0;it<=10;it++){let q=-v/2+it*v/10;at.push([q,L(q)+Jn(q,-3.7,v)+.02,-3.7])}let pt=new re;Od(pt,at),_.add(pt);for(let it of[20,50]){let q=-v/2+(it+.5)*w;c.push({place:"stairs",at:wf(pt,q,L(q)+Jn(q,-3.15,v),-3.15,1,1),col:"#ffe0b0",power:9,range:8})}let Et=[];for(let it=0;it<26;it++){let q=(it+r())/26*v-v/2,tt=4.3+it%3*1.1+r()*.5;Et.push([q,L(q)+Jn(q,tt,v)-.15,tt,1,.8+r()*.5,1])}let nt=vs(...Bc(Sf(),3.2,1.35),Et,()=>.8+r()*.3,!1);nt.material.emissive=new At("#ffffff"),nt.material.emissiveMap=Sf(),nt.material.emissiveIntensity=.35,_.add(nt)}for(let at of[6,36]){let pt=-v/2+(at+.5)*w,Et=L(pt);for(let nt of[-2.02,2.02])for(let[it,q,tt,C]of[[.34,3.55,0,"r"],[.5,.55,0,"k"]]){let O=ge(it,q,it,C==="r"?Wr:If);O.position.set(pt,Et+tt,nt),_.add(O)}for(let[nt,it,q,tt,C]of[[.28,.3,4.9,2.75,Wr],[.42,.3,5.5,3.5,Wr],[.6,.2,6,3.8,If]]){let O=ge(nt,it,q,C);O.position.set(pt,Et+tt,0),_.add(O)}}for(let at of[13,28,43,58]){let pt=-v/2+(at+.5)*w;c.push({place:"stairs",at:Zs(_,pt,L(pt)-.05,-2.65,e),col:"#ffab50",power:11,range:8})}for(let at of[3,33]){let pt=-v/2+(at+.5)*w;c.push({place:"stairs",at:Zs(_,pt,L(pt)+Jn(pt,3.1,v)-.06,3.1,e,.72),col:"#ffab50",power:8,range:7})}let ft=at=>-v/2+at*v,st=[],Mt=(at,pt,Et,nt,it)=>{let q=s.sakura(Et,nt,it,"st"),tt=ft(at),C=L(tt)+Jn(tt,pt,v)-.12;q.position.set(tt,C,pt),_.add(q),st.push([tt+v/2,C,pt,q.userData.crown.h,q.userData.crown.r])};a.crowns=st;for(let[at,pt,Et,nt]of[[.07,-5.2,1.02,1],[.4,-6.6,1.21,-1],[.72,-4.9,.94,1]])Mt(at,pt,Et,nt,!1);{let at=[];for(let Et=0;Et<(n?46:74);Et++){let nt=Et%5<3,it=B(Et,41),q=(Et*.618%1-.5)*v,tt=nt?-9.5-it**1.2*52:15+it*44,C=.95+B(Et,43)*.65+Math.abs(tt)*.006;at.push([q,L(q)+Jn(q,tt,v)-.15,tt,C,B(Et,44)>.5,["#ffffff","#ffe3ea","#f3cbe0","#e6bfe2"][Math.floor(B(Et,45)*4)]]),nt&&tt>-26&&st.push([q+v/2,L(q)+Jn(q,tt,v),tt,5.9*C,2.6*C])}at.sort((Et,nt)=>Et[2]-nt[2]),_.add(s.sakura.grove(at,"st"));let pt=[];for(let Et=0;Et<60;Et++){let nt=(r()-.5)*v,it=Et%3?-6-r()*26:9+r()*26;pt.push([nt,L(nt)+Jn(nt,it,v)-.15,it,1.2+r()*1.4,1+r()*.9,1])}_.add(vs(...Bc(d[0],1.8,1.1),pt,()=>.8+r()*.6,!1))}for(let at of f){let pt=[];for(let Et=0;Et<(n?50:90);Et++){let nt=r()<.2,it=(r()-.5)*v;{let q=nt?2.5+r()*3.4:-2.5-r()*5.5;pt.push([it,L(it)+Jn(it,q,v)-.1,q,.8+r()*.7,.8+r()*.8,1])}}_.add(vs(...Bc(at,1,.69),pt,()=>.75+r()*.45,!1))}for(let at=0;at<9;at++){let pt=ft((at+r())/9),Et=$n(d[at%2],1.8,1.1);{let nt=at%3?-3-r()*2.6:4.4+r()*2;Et.position.set(pt,L(pt)+Jn(pt,nt,v)-.1,nt)}_.add(Et)}for(let at=0;at<5;at++){let pt=ft((at+.5)/5),Et=Oe("#6272c8",1,.12);Et.position.set(pt,L(pt)+1,-7),Et.scale.set(12,4,1),_.add(Et)}{let at=[];_.traverse(pt=>{pt.isSprite&&at.push(pt)}),Zo(_,at)}Yo(Zd(_)),a.clip=new mi(new k(-1,0,0),1e6),_.traverse(at=>{if(!at.isMesh&&!at.isSprite)return;let pt=at.material;if(at.isSprite){at.userData.far=1;return}let Et=pt.clone();Et.onBeforeCompile=pt.onBeforeCompile,Et.customProgramCacheKey=pt.customProgramCacheKey,Et.userData=pt.userData,Et.clippingPlanes=[a.clip],at.material=Et}),a.tiles=$d(_,a),a.summit=new re,a.summit.position.set(Ae.x+33,Oc(Ae.x+33),0);let St=Ue(e2(),zo({color:"#c9c0e0"}),{cast:!1});a.summit.add(St),a.castle=s.great(38),a.castle.position.set(25,-.8,-19),a.castle.rotation.y=-.42,a.summit.add(a.castle);{let at=[];for(let pt=0;pt<120&&at.length<74;pt++){let Et=-22+B(pt,61)*88,nt=-32+B(pt,62)*88;Math.abs(nt)<5&&Et<14||Math.hypot((Et-25)/25,(nt+19)/15)<1||Math.abs(nt-(Et-8)*-.1)<3&&Et<26&&Et>0||at.push([Et,Pf(Et,nt)-.15,nt,1.15+B(pt,63)*.65,B(pt,64)>.5,["#ffffff","#ffe3ea","#f3cbe0"][pt%3]])}at.sort((pt,Et)=>pt[2]-Et[2]),a.summit.add(s.sakura.grove(at,"top",-.3))}for(let[at,pt]of[[2.5,-3],[2.5,2.6],[6.5,-3.6],[6.5,1.6],[10.5,-4.2],[10.5,.6]])Zs(a.summit,at,Pf(at,pt),pt,e,1.25);for(let at of[-2.3,2.3]){let pt=ge(.4,4.6,.4,Wr);pt.position.set(.3,-.1,at),a.summit.add(pt)}for(let[at,pt,Et,nt,it]of[[.34,.36,5.6,3.5,Wr],[.5,.36,6.6,4.45,Wr],[.7,.24,7.2,4.8,If]]){let q=ge(at,pt,Et,it);q.position.set(.3,nt,0),a.summit.add(q)}a.summit.visible=!1,a.add(a.summit)}return{F:o,S:a,lamps:c,noMirror:l}}var Wr=new ue({color:"#b3262f"}),If=new ue({color:"#1a1430"});var $e=1e3,Df=[$e+7.2,.75],Hc=[$e+11.1,.5],Di=-1.3,n2=(i,t,e)=>i+(t-i)*e;var $s=(i,t,e)=>new k(i,t,e);function jd({G:i,MM:t,cob:e,stoneM:n,red:s,ink:r,machiya:o,hang:a,lamp:c,strings:l,grow:h,P:u,old:f,moonArt:d,small:p}){let x=(N,D,z=0,R=0,ht=0,ot=1)=>(N.position.set($e+D,z,R),N.rotation.y=ht,N.scale.setScalar(ot),i.add(N),N),g=new re;i.add(g);let m=Rd({moonDir:$s(.2,.17,-1),top:"#15153c",mid:"#332c6e",hor:"#a05a90",moonI:0}),_=Cd(700,5);m.mesh.position.x=_.position.x=$e,g.add(m.mesh,_);{let N=Fc(d,84);N.position.set($e+76,82,-470),g.add(N);let D=Oe("#ff8fb0",190,.34);D.position.copy(N.position),g.add(D)}let v=un(Sd(96,96,{seed:2,cols:["#1a1830","#2c2846","#403b5c","#565072","#6d6788"]}));x(Ue(new Ee(60,.4,50).translate(-24,-.2,-19),e),0),x(Ue(new Ee(60,3.2,.6).translate(-24,-1.8,5.7),v),0),x(Ue(new Ee(.6,3.2,50).translate(5.7,-1.8,-19),v),0),x(Ue(new Ee(60.4,.22,.7).translate(-24,.02,5.7),n),0);for(let[N,D]of[[37.8,-25.1],[3.5,4.1]])x(Ue(new Ee(.7,.22,N).translate(5.7,.02,D),n),0);x(Ue(new Ee(14,.22,3).translate(12.5,-.11,.5),un(Vs(96,96,{pw:5,len:96,seed:8,cols:["#2a1520","#4a2a2c","#6d4136","#8d5b44","#a97656"]})),{swap:!0}),0);for(let N=6;N<=19;N+=2.1)for(let D of[-.95,1.95])x(Ue(new gn(.14,.16,3.4,8),t.beam),N,-1.8,D);for(let N=12.7;N<=19;N+=3.1)x(ge(.16,.7,.16,t.beam),N,0,-.95);x(ge(6.4,.1,.12,t.beam),15.8,.66,-.95);for(let[N,D]of[[13,1.9],[17,1.9],[8,-.9],[14.5,-.9]])x(Ue(new gn(.12,.15,.4,8),t.plankDark),N,.2,D);for(let[N,D,z,R]of[[-12,6,-5.6,{cloth:"#8a2f52",flag:"#5a3fa0"}],[-4.4,6.2,-5.2,{cloth:"#27506e",low:1,tile:"b",flag:"#8a2f52"}],[-19.6,6.4,-5.8,{tile:"b"}],[-27,6,-5.6,{low:1,cloth:"#8a2f52"}],[-9.4,6.4,-15,{tile:"b"}],[-1.6,6,-16.4,{}],[-17.4,6,-15.6,{cloth:"#27506e"}],[-26,6.4,-15.4,{tile:"b"}]])o($e+N,D,{...R,z:z+6.4});for(let[N,D,z,R]of[[1.9,-4.3,.84,1],[-8,-10.5,1.25,-1],[-15.7,-10.7,1.3,1],[-23.2,-10.4,1.25,-1],[2.6,-11,1.2,-1],[-31.8,-4.4,.95,1]])h($e+N,D,z,R);for(let[N,D]of[[-25,-14.5],[-14.5,-4],[-4,5]])l($e+N,4.5,$e+D,4.5,-1.5,8);for(let[N,D,z]of[[3.2,-1.8,.85],[3.9,-1.1,.7],[-7.6,-1.7,.8],[-15.4,-2.1,.75]])x(Bo(z),N,0,D,z);x(Bo(.6),3.3,.85,-1.75,.4);for(let[N,D]of[[4.4,2.9],[4.9,3.6],[-9.6,-1.9],[-.6,-1.7]])x(Cc(),N,0,D);for(let[N,D,z]of[[-1.4,3.7,3],[18.4,1.75,2.6],[-14,3.7,3]])x(ge(.16,z,.16,t.beam),N,0,D),x(ge(.8,.1,.1,t.beam),N+.3,z-.14,D),a($e+N+.6,z-.16,D+.05,"warm",1.35,10);let M=new re,w=new ue({color:"#2f2b40",side:ae}),E=new bt(new gn(.34,.2,.26,10,1,!0),w);E.position.y=.78,M.add(E);for(let N=0;N<3;N++){let D=N/3*Math.PI*2,z=new bt(new gn(.025,.025,.8,5),w);z.position.set(Math.cos(D)*.17,.4,Math.sin(D)*.17),z.rotation.set(Math.sin(D)*.25,0,-Math.cos(D)*.25),M.add(z)}let A=new bt(new gn(.3,.3,.05,10),new he({color:new At(1.9,.62,.16),fog:!1})),U=Ic(.8,{seed:2,i:1.9});A.position.y=.88,U.position.y=.86,U.userData.live=1,M.add(A,U),x(M,13,0,-.4);let S=c($s($e+13,1.45,.05),"#ff8c3a",17,{halo:2.6,range:10}),b=hn(34,(N,D,z)=>{let R=(D*.5+B(N,1))%1;z.x=$e+13+(B(N,2)-.5)*.4+Math.sin(D*2+N)*.15*R,z.y=1.1+R*2.2,z.z=-.4+(B(N,3)-.5)*.3,z.a=(1-R)*1.2,z.s=.1,z.r=1.8,z.g=.8,z.b=.25});g.add(b);let L=new re;L.userData.live=1;{let z=Nt=>1.55*(1-Math.abs(Nt)**3.2*(Nt>0?.97:.42)),R=Nt=>.62+(Nt>0?1.75:1.1)*Math.abs(Nt)**3,ht=Nt=>-.75+(Nt>0?1.5:.7)*Math.abs(Nt)**4,ot=[],yt=[],wt=(Nt,gt,Ct,Ht)=>{for(let Bt of[Nt,gt,Ct,Nt,Ct,Ht])ot.push(...Bt),yt.push(Bt[0]/3,Bt[1]/1.5)};for(let Nt=0;Nt<22;Nt++){let gt=Nt/22*2-1,Ct=(Nt+1)/22*2-1;for(let Ht of[-1,1]){let Bt=(Kt,ne)=>[Kt*5.4,n2(ht(Kt),R(Kt),ne),Ht*z(Kt)*(.42+.58*Math.sqrt(ne))];for(let[Kt,ne]of[[0,.45],[.45,1]])Ht>0?wt(Bt(gt,Kt),Bt(Ct,Kt),Bt(Ct,ne),Bt(gt,ne)):wt(Bt(Ct,Kt),Bt(gt,Kt),Bt(gt,ne),Bt(Ct,ne));let kt=(Kt,ne)=>[Kt*5.4,R(Kt)+.05,Ht*(z(Kt)+.1-ne)]}}let Jt=new be;Jt.setAttribute("position",new oe(ot,3)),Jt.setAttribute("uv",new oe(yt,2)),Jt.computeVertexNormals();let Dt=new ue({map:te(Vs(96,48,{pw:6,len:96,seed:5,cols:["#2f1520","#54262c","#7c3a36","#a35240","#c97a52"]}),{repeat:[1,1]}),side:ae});L.add(Ue(Jt,Dt));for(let Nt of[-1,1])for(let gt=0;gt<16;gt++){let Ct=gt/16*2-1,Ht=(gt+1)/16*2-1,Bt=$s(Ct*5.4,R(Ct),Nt*z(Ct)),kt=$s(Ht*5.4,R(Ht),Nt*z(Ht)),Kt=new bt(new Ee(Bt.distanceTo(kt)+.06,.16,.2),s);Kt.position.copy(Bt).add(kt).multiplyScalar(.5),Kt.lookAt(Kt.position.clone().add(kt.clone().sub(Bt).cross($s(0,1,0)))),L.add(Kt)}let F=Ue(new Ee(8,.1,2.5),t.plank);F.position.y=.42,L.add(F);let T=new Pi;for(let Nt of[-4,-.9])for(let gt of[-.95,.95])T.box("red",Nt,.45,gt,.14,1.75,.14);T.box("ink",-2.45,.45,0,3,.55,1.8),T.lights(-2.45,1.08,0,3.1,1.85,.62,.82,4,2),T.roof(-2.45,2.15,0,1.3,.1,2.15,1.5,.85,.25,4,6),T.box("edge",-2.45,2.98,0,2.9,.16,.22);let Q=gs(T,{top:8});Q.userData.set(1.1,0),L.add(Q),L.add(Ue(new gn(.09,.14,8.6,8).translate(1.1,4.6,0),t.beam));for(let Nt of[3,8.3])L.add(Ue(new gn(.07,.07,4.9,6).rotateX(Math.PI/2).translate(1.2,Nt,0),t.beam));let ut=new de(72,80),vt=ie(["#8d7f9c","#c3b2bd","#efe0d2","#fff6e6"],.3);ut.fill((Nt,gt)=>{let Ct=Nt%12===0,Ht=Math.hypot(Nt-36,gt-38);return Ht<17&&Ht>11&&gt<42||Ht<4?[200,48,62]:vt(.62-(Ct?.3:0)-(gt%20===0?.16:0)+Math.sin(Nt*.09)*.16+(B(Nt>>1,gt>>1,3)-.5)*.12,Nt,gt)});let dt=te(ut.done()),qt=new Zt(4.6,5.2,8,6).rotateY(Math.PI/2),Rt=qt.attributes.position;for(let Nt=0;Nt<Rt.count;Nt++)Rt.setX(Nt,1.25+.75*Math.cos(Rt.getZ(Nt)/4.6*Math.PI)*Math.cos(Rt.getY(Nt)/5.2*Math.PI));qt.translate(0,5.65,0),qt.computeVertexNormals();let Ot=new bt(qt,new ue({map:dt,side:ae,emissive:"#ffffff",emissiveMap:dt,emissiveIntensity:.26}));Ot.castShadow=!0,L.add(Ot),kc(L,[])}x(L,17.6,Di+.5,6.7,-.16);for(let[N,D,z]of[[13.9,1.55,9.2],[21.9,1.9,4]])a($e+N,D,z,"red",1.1,9);{let N=new re;for(let D of[-1,1]){let z=ge(.62,7.4,.62,s);z.position.set(D*2.9,0,0);let R=ge(.9,1.1,.9,r);R.position.set(D*2.9,0,0),N.add(z,R)}for(let[D,z,R,ht,ot]of[[8.2,.5,.5,5.2,s],[.5,.9,.4,5.7,s],[9.4,.5,.74,6.7,s],[10.2,.36,1.1,7.15,r]]){let yt=ge(D,z,R,ot);yt.position.y=ht,N.add(yt)}x(N,27,Di-.5,-21,-.3)}let K=kd({small:p,sea:Di,grove:u.sakura.grove});x(K.G,60,0,-80);let V=(N,D,z)=>N.map(R=>[R[0]+D,R[1],R[2]+z,R[3],R[4],["#ffffff","#ffdce8","#eec4de"][Math.floor(B(R[0]|0,R[2]|0)*3)]]).sort((R,ht)=>R[2]-ht[2]),et=u.farCastle(25);x(et,60,17.2,-81,-.3);let X=$s($e+60,38,-76),W=Oe("#ffb458",20,1);W.position.copy(X),g.add(W);let ft=qs({r:46,d:26,h:13,flat:.2,seed:9,sea:Di,color:"#d6c8ec",glow:.26,n:34});x(ft,142,0,-128),x(u.sakura.grove(ft.userData.spread(p?26:44,1.3,1.9,.1,.9),"m2",0,.32),142,0,-128),x(Ys([],[[0,12.6,0,1.2]]),142,0,-128);let st=qs({r:56,d:32,h:17,flat:.16,seed:5,sea:Di,color:"#f0e4ff",glow:.26,n:44});x(st,-50,-1,-55);{let N=st.userData.spread(220,0,1,.1,.92).filter(R=>R[2]>-14),D=[],z=[];for(let R of N)D.length<(p?20:34)&&!D.some(ht=>Math.abs(ht[0]-R[0])<7.6&&Math.abs(ht[2]-R[2])<5.4)?D.push([R[0],R[1]+.6,R[2],4.6+R[3]*1.8,3.8,R[4]]):z.push([R[0],R[1],R[2],.8+R[3]*.5,R[4]]);x(Ys(D,[[4,17.2,-2,1.05]],{top:40}),-50,-1,-55),x(u.sakura.grove(V(z.filter(R=>!D.some(ht=>Math.abs(ht[0]-R[0])<3.6&&R[2]>ht[2]&&R[2]-ht[2]<5)),0,0),"th",0,.36),-50,-1,-55)}let Mt=$s($e+60,60,-240);for(let[N,D,z,R,ht,ot]of[[700,-640,5200,118,"#352a6e",11],[700,-600,5200,74,"#2a2260",7]])x(Oo(z,R,ht,ot,{ppm:1}),N,Di-2,D);for(let[N,D,z,R,ht]of[[890,-330,134,"#352a6e",23],[860,-322,92,"#2a2260",29]])x(Oo(860,z,R,ht,{ppm:1}),N,Di-14,D,-1.17);let St=[];{let N=new de(28,30),D=ie(["#0d0b20","#1a1734","#2b2750"]),z=ie(["#6a5c96","#9a88c4","#cbb8e6"]);N.poly([[2,22],[26,22],[22,28],[6,28]],(ht,ot)=>D(.5,ht,ot)),N.rect(13,2,1,20,[24,20,44]),N.poly([[14,3],[24,7],[24,19],[14,20]],(ht,ot)=>z(.5+(ht-14)*.03,ht,ot)),N.poly([[12,5],[5,10],[5,19],[12,20]],(ht,ot)=>z(.35,ht,ot));let R=te(N.done());[[27,-40,1],[112,-58,1.5],[20,-126,1.5],[126,-88,1.5],[-6,-150,1.4],[98,-156,1.3]].forEach(([ht,ot,yt],wt)=>{let Jt=new bt(new Zt(7*yt,7.5*yt).translate(0,3.2*yt,0),new he({map:R,transparent:!0,alphaTest:.5,color:"#7a72a8"})),Dt=Oe("#ffc070",3.4*yt,1.5);Dt.material.depthTest=!1,Dt.renderOrder=5,g.add(Jt,Dt),St.push({m:Jt,g:Dt,x:ht,z:ot,s:yt,i:wt,on:0})})}let at=Ac(1400,{ppm:13,deep:"#1a1a52",shallow:"#2f2f80",crest:"#7d72c8"});at.mesh.position.set($e,Di,0),g.add(at.mesh),at.u.fogColor.value.set("#1f1d52"),at.u.fogDensity.value=.0032;let pt=[0,1,2].map(N=>{let D=new de(40,96),z=20;for(let ht=0;ht<96;ht++){z+=Math.round((B(ht>>1,N,3)-.5)*5),z=Math.max(6,Math.min(33,z));for(let ot=0;ot<(ht<60?2:1);ot++)D.set(z+ot,ht,[255,246,255]);if(B(ht,N,5)>.9)for(let ot=0,yt=z,wt=B(ht,N,6)>.5?1:-1;ot<14;ot++)yt+=wt*(B(ot,ht,7)>.45?1:0),ht+ot<96&&D.set(yt,ht+ot,[206,170,255])}let R=new bt(new Zt(64,150),new he({map:te(D.done()),transparent:!0,fog:!1,depthWrite:!1,blending:an,color:new At(1.5,1.2,1.9)}));return R.position.set($e+[235,330,150][N],118,-760),R.visible=!1,R.renderOrder=-6,g.add(R),R}),Et=Oe("#a06cff",420,0);Et.position.set($e+235,90,-758),Et.renderOrder=-7,g.add(Et);let nt=hn(p?26:54,(N,D,z)=>{let R=(D*(.035+B(N,4)*.04)+B(N,1))%1;z.x=$e-26+B(N,2)*44+Math.sin(D*.5+N)*.8,z.y=.3+R*7,z.z=-8+B(N,3)*13,z.a=Math.sin(R*Math.PI)*(.7+.5*Math.sin(D*3+N*2)),z.s=.13,z.r=1.1,z.g=.7,z.b=1.9});g.add(nt);let it=te(f);it.repeat.set(1/8,1/3);let q=$n(it,3.5,3.5,{ay:4.5/112}),tt=new re;ko(q.material,{lo:.22,hi:.95,dy:1/336}),q.scale.x=-1,tt.add(q),tt.position.set(Hc[0],0,Hc[1]),i.add(tt);let C=ms(.72,.6);C.position.set(Hc[0],.03,Hc[1]+.05),i.add(C);let O={lit:1,want:1,k:1,out:0,mood:"idle"},G=N=>new At(N);return{st:O,sea0:g,S2:at,stars:_,light(N,D){O.want!==(N?1:0)&&(O.want=N?1:0,O.out=N?0:.001,D&&(O.lit=O.want,O.out=0))},say(N){O.mood=N},big(N){tt.scale.setScalar(N)},at(N,D,z=-1){tt.position.set(N,0,D),C.position.set(N,.03,D+.05),q.scale.x=z},update(N,D,z,R){if(O.want)O.lit=Math.min(1.25,O.lit+D*.9);else if(O.out){O.out+=D;let ot=O.out/1.1;O.lit=ot>1?0:(ot<.25?.3:ot<.4?1:ot<.62?.15:ot<.72?.7:.05)*(1-ot*.6),ot>1&&(O.out=0)}else O.out||(O.lit=Math.max(0,O.lit-D));tt.rotation.y=Math.atan2(z.matrixWorld.elements[8],z.matrixWorld.elements[10]);let ht=O.lit;it.offset.set(Math.floor(N*(O.mood==="idle"?5:6))%8/8,1-({idle:0,talk:1,wave:2}[O.mood]+1)/3),_.material.uniforms.t.value=N,U.userData.update(N),U.rotation.y=0,b.userData.update(N),nt.userData.update(N);{let yt=Math.floor(N/9.5),wt=N-yt*9.5-3-B(yt,2)*4,Jt=Math.floor(B(yt,4)*3),Dt=wt>0&&wt<.5?wt<.07?1:wt<.13?.15:wt<.2?.9:1-(wt-.2)/.3:0;pt.forEach((F,T)=>{F.visible=T===Jt&&Dt>.1,F.material.opacity=Dt}),Et.position.x=pt[Jt].position.x,Et.material.opacity=Dt*.55,Et.visible=Dt>.02}L.position.y=Di+.5+Math.sin(N*.8)*.06,L.rotation.x=Math.sin(N*.7)*.012,W.visible=ht>.02,W.material.opacity=Math.min(1,ht),W.scale.setScalar(20*(.45+.55*ht)*Xs(N,3)),W.visible=!1,et.userData.set(ht,N),K.update(N),St.forEach(ot=>{let yt=O.want?Math.max(0,(O.home=O.home||0)-ot.i*.7):0;ot.on+=((yt>0?1:0)-ot.on)*Math.min(1,D*2);let wt=14-ot.x,Jt=-26-ot.z,Dt=Math.hypot(wt,Jt),F=Math.min(yt*.9,Dt*.62),T=$e+ot.x+wt/Dt*F,Q=ot.z+Jt/Dt*F,ut=Di+Math.sin(N*.8+ot.i)*.15;ot.m.position.set(T,ut,Q),ot.g.position.set(T-2*ot.s,ut+2.5*ot.s,Q+.1),ot.g.material.opacity=ot.on*1.5,ot.m.lookAt(z.position.x,ut,z.position.z)}),O.want?O.home=(O.home||0)+D:O.home=0,at.u.t.value=N,at.u.camPos.value.copy(z.position),at.setLights([{p:Mt,c:G("#ff9ab4"),i:1.25},{p:X,c:G("#ffae58"),i:Math.min(1.2,ht)},{p:S.pos,c:G("#ff8c3a"),i:.8*Xs(N,1)},...R.slice(0,2).map(ot=>({p:ot.pos,c:ot.col,i:.5})),...St.slice(0,3).map(ot=>({p:ot.g.position,c:G("#ffc070"),i:ot.on*.6}))])}}}function Qd({y:i,z0:t,z1:e,w:n,moon:s}){let r={t:{value:0},cam:{value:new k},moon:{value:s},y:{value:i},shore:{value:t},lit:{value:1}},o=new ln({uniforms:r,vertexShader:"varying vec3 vW; void main(){ vec4 p = modelMatrix * vec4(position, 1.); vW = vec3(position.x, p.y, p.z); gl_Position = projectionMatrix * viewMatrix * p; }",fragmentShader:`
    varying vec3 vW; uniform float t, moon, y, shore, lit; uniform vec3 cam;
    float h(vec2 p){ p = mod(p, 517.); return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
    float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
    const float K = 480.;
    void main(){
      float H = max(6., cam.y - y), D = max(1., cam.z - vW.z), row = H * K / D, ax = (vW.x - cam.x) / D;
      vec2 G = floor(vec2(ax * K, row)); row = G.y + .5; ax = (G.x + .5) / K; D = H * K / row; float X = (cam.x * .2 + ax * D) * K / D;   // back from the square pixel to the water
      float far0 = H * K / 760., near0 = H * K / max(1., cam.z - shore), k = clamp((row - far0) / (near0 - far0), 0., 1.);
      // three swells, long ones slow and short ones quick, all rolling towards the shore
      float a = n(vec2(X * .030 + t * .10, row * .34 - t * .55)), b = n(vec2(X * .075 - t * .16 + 7., row * .62 - t * .85)), c = n(vec2(X * .19 + t * .3, row * 1.0 - t * 1.1)), w = a * .46 + b * .34 + c * .2, set = n(vec2(X * .011 - t * .03, row * .11 - t * .12));
      vec3 col = mix(vec3(.50, .28, .56), vec3(.22, .20, .52), smoothstep(0., .22, k)); col = mix(col, vec3(.135, .165, .43), smoothstep(.12, .62, k)); col = mix(col, vec3(.10, .135, .37), smoothstep(.6, 1., k));
      col *= .86 + .30 * set; col = mix(col, col * .70, 1. - smoothstep(.34, .42, w)); col = mix(col, mix(vec3(.55, .42, .74), vec3(.30, .38, .80), smoothstep(0., .4, k)), smoothstep(.60, .65, w) * .5); col = mix(col, vec3(.62, .66, .98), step(.725, w) * (.2 + .45 * k));
      // the moon on the water: solid far out, breaking into dashes as it comes near
      float gw = mix(.030, .088, k) * (1. + .5 * (b - .5)), g = exp(-pow((ax - moon) / gw, 2.)), br = n(vec2(X * .11 + 3., row * .95 - t * 1.0)) * .6 + c * .4;
      col = mix(col, vec3(.98, .60, .70), smoothstep(.98 - g * .62, 1.02 - g * .62, br + .12) * min(1., g * 1.5) * .85); col = mix(col, vec3(1.12, .90, .90), step(1.04 - g * .66, br + .08) * step(.12, g)); col += vec3(.50, .20, .32) * g * .22;
      // glints, and the lamps of the quay in the near water
      col += vec3(.9, .8, 1.) * step(.9965, h(G + floor(t * 5.))) * step(.5, w) * .8; float q = step(.66, n(vec2(X * .085, 3.))) * smoothstep(.80, 1., k) * step(.47, n(vec2(X * .3, row * .8 - t * 1.4))); col += vec3(1.15, .58, .22) * q * .75 * lit;
      // surf
      float d = shore - vW.z, s1 = 2.2 + 2.4 * sin(t * .55 + n(vec2(vW.x * .05, 1.)) * 7.), s2 = 8. + 5. * fract(-t * .10 + n(vec2(vW.x * .03, 9.)) * 2.); float foam = step(abs(d - s1), 1.1) + step(abs(d - s2), .9) * step(.42, n(vec2(X * .12, t * .3))) + step(d, .9); col = mix(col, vec3(.86, .84, 1.), clamp(foam, 0., 1.) * .8);
      gl_FragColor = vec4(pow(max(col, 0.), vec3(2.1)), 1.);
    }`}),a=new bt(new Zt(n,t-e).rotateX(-Math.PI/2),o);return a.position.set(0,i,(t+e)/2),a.frustumCulled=!1,{mesh:a,u:r}}var tp=24,Lf;function Uf(){if(Lf)return Lf;let i=(u,f,d)=>{let p=new de(u,f);return p.fill(d),te(p.done(),{repeat:[1,1],mip:!0})},t=u=>ie(u,.3),e=t(["#120d2c","#251c50","#43377f","#6a5bb4","#a495e6"]),n=t(["#0d1530","#1a2a58","#2d4a86","#4a77b4","#86b7e2"]),s=ie(["#544a72","#8a80a8","#bdb4d0","#e4dcea","#f6f0f2"],.35),r=ie(["#130b18","#25142a","#3d2238","#5c3548","#7f4c58"],.4),o=ie(["#1e1020","#3a2030","#5e3440","#86504e","#ae7460"],.4),a=ie(["#1c1a34","#36335a","#56527c","#7c78a0"],.4),c=u=>i(64,60,(f,d)=>{let p=f%8,x=d%10,g=[.1,.34,.62,.88,.96,.72,.44,.18][p];return u(g*(x>7?.55:x<2?1.12:1)-(p===0?.1:0)+(B(f>>3,d/10|0,2)-.5)*.2,f,d)}),l=(u,f)=>r(.62+(B(u>>1,f>>3,6)-.5)*.3,u,f),h=(u,f,d)=>s(d-(B(u>>1,f>>1,4)>.9?.12:0)-(B(u>>4,f>>3,8)>.7?.05:0),u,f);return Lf={roof:{map:c(e),w:.1},roofb:{map:c(n),w:.1},low:{map:i(96,66,(u,f)=>f<4?f===3?[226,172,84]:l(u,f):u%48<4||f===4||f>34&&f<38?l(u,f):f<35?h(u,f,.9-Math.max(0,11-f)*.045):f>62?a(.5,u,f):u%4===0?r(.06,u,f):r(.44+(B(u>>2,f>>4,5)-.5)*.34-(f-38)*.006,u,f)),w:.16},up:{map:i(96,50,(u,f)=>f<3||f>46||u%32<3||f>33&&f<36?l(u,f):h(u,f,.88-Math.max(0,13-f)*.05-(f>35?.12:0))),w:.16},gablew:{map:i(48,48,(u,f)=>u%12<2||f%16<2?l(u,f):h(u,f,.74)),w:.14},eave:{map:i(32,10,(u,f)=>{let d=Math.hypot(u%8-3.5,f-3.5);return f>6?u%4<2?[58,32,48]:[20,13,30]:d<1.6?[246,200,110]:d<3.4?[150,134,206]:[44,34,84]}),w:.3},edge:{color:"#8f80d4",w:.08},wood:{color:"#4a2a40",w:.22},deck:{map:i(48,24,(u,f)=>f%6===0?o(.05,u,f):o(.6+(B(u>>3,f/6|0,3)-.5)*.4,u,f)),w:.1},red:{color:"#a8324a",w:.25,e:.06},plinth:{map:i(48,24,(u,f)=>f%8===0||(u+(f>>3)*7)%16===0?a(.08,u,f):a(.6+(B(u>>4,f>>3,7)-.5)*.5,u,f)),w:.1},under:{color:"#2a1a34",w:.95},gold:{color:"#ecb65a",w:.4,e:.2},ink:{color:"#1b1230",w:.2}}}function ep(i,t,e,n,s,r,o,a){i.sides((c,l)=>{let h=(l?o:r)/2,u=(l?r:o)/2,f=(p,x)=>{let g=c(p,x,u);return[g[0]+e,g[1],g[2]+s]},d=Math.max(1,Math.round(h*2/2))*(t==="up"?2/3:1)/2;i.face(t,f(-h,n),f(h,n),f(h,n+a),f(-h,n+a),[[0,0],[d,0],[d,1],[0,1]])})}var np=(i,t,e)=>{let n=i.m.roof;i.m.roof=i.m[e]?i.m[e]:void 0,i.m.roof||delete i.m.roof,t(),i.m[e]=i.m.roof,n?i.m.roof=n:delete i.m.roof};function ip(i,t,e,n,s){i.box("edge",t,e-.02,n,.3,.42,.52),i.box("gold",t+s*.2,e+.2,n,.16,.34,.3),i.box("gold",t+s*.3,e+.5,n,.14,.26,.2)}function sp(i,t,e,n,s={}){let o=e+2,a=s.seed??Math.abs(Math.round(t*7))%97,c=t-n*.22,l=t+n*.23,h={door:c,win:l,F:o,y2:0,z2:0},u=()=>{i.box("plinth",t,0,e,n+.24,.26,4+.34,2),ep(i,"low",t,0,e,n,4,2.75);for(let f of[-1,1])i.box("wood",t+f*n/2,0,o,.2,2.75,.2),i.box("wood",c+f*.92,0,o+.06,.15,2.45,.16);i.box("wood",c,2.32,o+.08,2.1,.2,.18),i.box("deck",l,.26,o+.42,n*.5,.14,.9,2);for(let f of[-1,0,1])i.box("wood",l+f*n*.22,0,o+.74,.12,.28,.12);i.box("plinth",c,0,o+.42,1.7,.16,.7,2);for(let f of[-1,1])i.box("wood",t+f*(n/2-.06),0,o+.98,.15,2.72,.15),i.box("plinth",t+f*(n/2-.06),0,o+.98,.3,.16,.3,2);if(i.box("wood",t,2.62,o+.98,n+.1,.15,.15),s.low){i.roof(t,2.86,e,n*.3,.12,n/2+.42,4/2+1.34,2.35,.62,6,10);let f=5.16;i.box("edge",t,f,e,n*.6+.3,.3,.36),i.box("gold",t,f+.28,e,n*.6,.07,.2);for(let d of[-1,1])ip(i,t+d*n*.3,f+.1,e,d),i.gable(t+d*n*.29,3.98,e,1.9,1.15,1,d*Math.PI/2,!1,.4);a%2?i.gable(c,3.02,o+.98,2.7,.95,1.6,0,!0,.4):i.gable(l,3.3,o+.42,2.9,1.35,1.9,0,!1,.4)}else{let f=n-.9,d=3,p=3.62,x=2.08,g=e-.1+d/2;h.y2=p,h.z2=g,h.w2=f,i.roof(t,2.86,e-.05,f/2-.05,d/2-.05,n/2+.36,4/2+1.32,.92,.44,4,10),ep(i,"up",t,p-.1,e-.1,f,d,x+.1);for(let _ of[-1,1])i.box("wood",t+_*f/2,p-.1,g,.17,x+.1,.17);i.box("deck",t,p+.02,g+.28,f*.94,.1,.56,2);for(let _=0;_<=8;_++)i.box(s.rail??"red",t-f*.46+_*f*.115,p+.1,g+.5,.08,.52,.08);for(let _ of[.3,.58])i.box(s.rail??"red",t,p+_,g+.5,f*.96,.08,.1);i.roof(t,p+x-.02,e-.1,f*.3,.12,f/2+.7,d/2+1,2.05,.66,6,10);let m=p+x+1.98;i.box("edge",t,m,e-.1,f*.6+.3,.3,.36),i.box("gold",t,m+.28,e-.1,f*.6,.07,.2);for(let _ of[-1,1])ip(i,t+_*f*.3,m+.1,e-.1,_),i.gable(t+_*f*.3,p+x+.95,e-.1,1.8,1.05,1,_*Math.PI/2,!1,.4);a%3&&i.gable(t,p+x+.22,g+.62,2.6,.92,1.5,0,!0,.4),a%2&&i.gable(c,3,o+1,2.5,.72,1.3,0,!0,.4)}};return s.tile==="b"?np(i,u,"roofb"):np(i,u,"roofa"),h}function rp(i){let t=Uf(),e=gs(i,{top:60,skin:{...t,roofa:t.roof}});return e.userData.set(1.1,0),e.traverse(n=>{n.isMesh&&(n.castShadow=n.receiveShadow=!0)}),e}var Nf=()=>new Pi,i2=(i,t,e,n)=>new bt(new Zt(e,n),new ue({map:te(i.done()),emissiveMap:te(t.done()),emissive:new At("#ffffff"),emissiveIntensity:.5,alphaTest:.5})),s2=ie(["#a8502a","#e2903e","#ffc56e","#ffe4a6","#fff4d2"],.5),zc=ie(["#160c18","#321c2c","#583446"],.4),r2={};function Ko(i,t,e,n=!1){e=Math.abs(Math.round(e))%3;let s=[i,t,e,n].join(),r=r2[s]??=o2(i,t,e,n);return new bt(r.geometry,r.material)}function o2(i,t,e,n){let s=Math.round(i*tp),r=Math.round(t*tp),o=new de(s,r),a=new de(s,r),c=(s-1)/2,l=(r-1)/2,h=Math.min(s,r)/2,u=[[.2,1,.9,.25],[.45,.6,.7,.1],[.55,.42,.3,.2]];return o.fill((f,d)=>{let p=Math.hypot(f-c,d-l);if(n){if(p>h)return null;if(p>h-2.4)return p>h-1?[226,172,84]:zc(.5,f,d)}else if(f<2||d<2||f>s-3||d>r-3)return zc(.75,f,d);if(n){let g=f/s,m=d/r,_=Math.abs(m-(.78-g*.5+Math.sin(g*7)*.06))<.025||g>.4&&Math.abs(m-(.2+(g-.4)*.55))<.02,v=B(f>>1,d>>1,e)>.87&&Math.abs(m-(.72-g*.45))<.16;if(_)return zc(.35,f,d);if(v)return[206,104,132]}else if(f%8===0||d%10===0)return zc(.3,f,d);let x=s2(.62+(1-d/r)*.22-Math.abs(f/s-.5)*.34+(B(f>>2,d>>2,e)-.5)*.1,f,d);return a.set(f,d,x),x}),i2(o,a,i,t)}var a2={},op=i=>a2[i]??=c2(i);function c2(i){let t=new de(44,17),e=ni(i);return t.fill((n,s)=>{if(s<2)return[38,22,36];if(n%15===14&&s>3||s>15&&(n+s)%3)return null;let r=Math.hypot(n%15-7,s-10);if(r<5.2&&r>3.4&&s<11||r<1.4)return[246,232,226];let o=.84+.28*B(n>>1,s>>2,4)-s*.012+(n%15<3?-.12:0);return e.map(a=>Math.min(255,a*o))}),te(t.done())}var l2={};function Ff(i,t,e,n,s,r=3.6){let o=l2[s]??=(()=>{let f=new de(16,62),d=ni(s);return f.fill((p,x)=>{if(x<1)return[38,22,36];if(x>56&&Math.abs(p-7.5)<(x-56)*1.3)return null;if(p<1||p>14)return[236,182,90];let g=Math.hypot(p-7.5,x-14);if(g<5.4&&g>3.4&&x<15||g<1.5)return[250,238,230];if(x>27&&x<52&&Math.abs(p-7.5)<3&&B(p>>1,x>>1,9)>.42&&(x-27)%9<7)return[226,214,236];let m=.86+.24*B(p>>1,x>>3,3)-(p>10?.1:0);return d.map(_=>Math.min(255,_*m))}),new ue({map:te(f.done()),side:ae,alphaTest:.5,emissive:s,emissiveIntensity:.12})})(),a=Ff.w??=new ue({color:"#3a2034"}),c=new bt(new Ee(.09,r+.5,.09).translate(0,(r+.5)/2,0),a),l=new bt(new Ee(.95,.07,.07),a),h=new bt(new Zt(.78,r-.7).translate(0,-(r-.7)/2,0),o),u=new re;return l.position.set(.4,r+.3,0),h.position.set(.46,r+.28,.02),h.castShadow=c.castShadow=!0,h.userData.keep=1,u.add(c,l,h),u.position.set(t,e,n),u.userData.flag=h,i.add(u),u}var An=2600,jo=[An-1.1,.35],ve=-34;function ap({G:i,MM:t,P:e,sky:n,hang:s,lamp:r,red:o,ink:a,small:c}){let l=(C,O,G,N)=>(C.position.set(An+O,G,N),i.add(C),C),h=Xn(41),u=[];i.add(n),l(Ue(new Ee(44,.3,7).translate(0,-.15,0),t.plank,{cast:!1}),0,0,1.6),l(ge(44,.5,.3,a),0,-.55,-1.95);for(let C=-20.4;C<21;C+=2.4){l(ge(.2,1.12,.2,o),C,0,-1.6);let O=l(ge(.26,.1,.26,a),C,1.1,-1.6);O.castShadow=!1}for(let[C,O,G]of[[.34,.1,.1],[.68,.1,.1],[1,.14,.2]])l(ge(44,O,G,o),0,C,-1.6);for(let C of[-12.8,-5.9,14.2])l(ge(.42,7.6,.42,o),C,0,-1.6),l(ge(.6,.3,.6,a),C,0,-1.6);{let C=l(Ue(new Ee(46,.22,3.4),t.roof2),0,8,-1.5);C.rotation.x=.34,l(ge(46,.34,.3,o),0,7.35,-1.6);for(let O=-20;O<21;O+=1.2)l(ge(.16,.16,2.6,a),O,7.65,-2)}for(let[C,O]of[[-9.4,"warm"],[-3.9,"red"],[3.9,"warm"],[9.4,"red"]])s(An+C,7.2,-1.5,O,1.35,10);let f=(C,O,G)=>{let N=Object.assign(document.createElement("canvas"),{width:C,height:O}),D=N.getContext("2d");return G(D,C,O),te(N,{repeat:[1,1]})},d=C=>Math.sin(C*.03)*9,p=9,x=-98,g=-156,m=-204,_=C=>-34+Math.sin(C*.045)*10,v=(C,O,G)=>.04+Math.min(1,Math.hypot(C*.55,G+34)/185)*.92,M=new bt(new Zt(560,210).rotateX(-Math.PI/2),new he({color:"#ffffff",fog:!0,map:f(560,210,(C,O,G)=>{for(let N=0;N<G;N++)for(let D=0;D<O;D++){let z=B(D>>1,N>>1,3)*.5+B(D>>3,N>>2,5)*.5,R=D-280,ht=m+N,ot=Math.abs(R)<150,yt=ot&&(Math.abs((ht+400)%13-6.5)>5||Math.abs((R-p+400)%21-10.5)>9.2);C.fillStyle=yt?z>.5?"#5f4a72":"#503e66":ot?z>.55?"#33305c":"#2a2850":z>.6?"#28335c":z>.35?"#212a52":"#1a2146",C.fillRect(D,N,1,1)}})}));l(M,0,ve,m+105);let w=new bt(new Zt(10.5,176).rotateX(-Math.PI/2),new he({fog:!0,map:f(42,704,(C,O,G)=>{for(let N=0;N<G;N++)for(let D=0;D<O;D++){let z=D<3||D>O-4,R=N%10===0||(D+(N/10|0)*6)%13===0,ht=B(D/13|0,N/10|0,4),ot=Math.exp(-(((N%52-26)/13)**2))*(Math.abs(D-20.5)/21)**1.4;C.fillStyle=z?"#a94e63":R?"#5b4470":`rgb(${118+ht*26+ot*96|0},${92+ht*22+ot*56|0},${134+ht*20-ot*18|0})`,C.fillRect(D,N,1,1)}})}));l(w,p,ve+.14,m+88);let E=Qd({y:ve-.6,z0:m,z1:-775,w:1700,moon:-.262});E.mesh.position.x=An,i.add(E.mesh);let A=[],U=[],S=[[52,ve,-78,1.9],[-66,ve,-122,1.7],[42,ve,-128,2.2],[-62,ve,-178,1.5]],b=(C,O)=>S.some(G=>Math.hypot(G[0]-C,G[2]-O)<6.4*G[3]),L=(C,O,G,N,D)=>{Math.abs(C-p)<6+G/2||Math.abs(C-_(O))<5.6+G/2||b(C,O)||Math.abs(O-x)<5.5+N/2||Math.abs(O-g)<5.5+N/2||A.push([C,ve,O,G,N,D])};for(let C of[-52,-69,-85])for(let O=-6;O<=6;O++){let G=p+O*14.2+Math.sign(O)*-2;!O||Math.abs(G)>78||c&&O%3===0||(L(G,C+(B(O,C,1)-.5)*2,9.4+B(O,C,2)*1.8,6.4,B(O,C,3)>.3),B(O,C,4)>.35&&U.push([G+7,ve-.3,C+3.4,1+B(O,C,5)*.5,O%2]))}for(let C=0;C<3;C++)for(let O=-11;O<=11;O++){let G=-111-C*13,N=p+O*9.6+(B(O,C,2)-.5)*1.6;if(!(Math.abs(N)>104||c&&B(O,C,9)<.3)){if(B(O,C,3)<.12){U.push([N,ve-.3,G,1.1+B(O,C,4)*.5,O%2]);continue}L(N,G,6+B(O,C,6)*2,5,B(O,C,8)>.4)}}for(let C=0;C<2;C++)for(let O=-8;O<=8;O++){let G=-171-C*15,N=p+O*15.4+(B(O,C,12)-.5)*3;c&&B(O,C,19)<.3||L(N,G,9+B(O,C,16)*3.4,5.2,B(O,C,18)>.72)}let V=Ys(A,S,{key:v,more:C=>{let O=(N,D,z=1)=>{C.stone(N,ve-1,D,11*z,10*z,8.6*z,7.6*z,7*z,4);let R=ve-1+7*z;C.walls(N,R,D,7.8*z,6.8*z,3.4*z),C.lights(N,R+1.3*z,D,7.8*z,6.8*z,1*z,1.2*z,3,3),C.roof(N,R+3.4*z,D,2.8*z,2.3*z,5.4*z,4.9*z,1.5*z,.7*z,3,6),R+=4.7*z,C.walls(N,R,D,5.8*z,4.8*z,2.8*z),C.lights(N,R+1*z,D,5.8*z,4.8*z,.9*z,1.1*z,3,2),C.roof(N,R+2.8*z,D,1.9*z,.15,4.4*z,3.8*z,2.2*z,.8*z,4,6),C.box("gold",N,R+5.1*z,D,3.6*z,.4*z,.5*z)},G=(N,D)=>{let z=ve;for(let R of[-1,1])C.stone(p+R*10*D,z-1,N,9.5*D,9*D,8*D,7*D,7.4*D,4),C.box("red",p+R*5.2*D,z,N+3*D,1*D,7*D,1*D);C.box("red",p,z+6.2*D,N+3*D,12*D,.9*D,1.1*D),C.box("gold",p,z+6.4*D,N+3.7*D,2.4*D,.6*D,.1),C.walls(p,z+6.6*D,N,25*D,6.4*D,3.8*D),C.lights(p,z+8*D,N,25*D,6.4*D,1.1*D,1.3*D,10,2),C.roof(p,z+10.4*D,N,10.5*D,2.4*D,15*D,6*D,1.9*D,1.1*D,4,8),C.walls(p,z+12*D,N,19*D,5*D,3.2*D),C.lights(p,z+13.2*D,N,19*D,5*D,1*D,1.2*D,8,2),C.roof(p,z+15.2*D,N,7.4*D,.3,12*D,5*D,3*D,1.4*D,5,8),C.box("gold",p,z+18.1*D,N,14.8*D,.55*D,.7*D);for(let R of[-1,1])C.box("gold",p+R*7.2*D,z+18.4*D,N,.9*D,1.7*D,.7*D);C.gable(p,z+10.9*D,N+5*D,8.6*D,2.6*D,4*D,0,!0,.8)};for(let[N,D,z]of[[x,112,1],[g,126,1.15]]){let R=_(N),ht=(ot,yt)=>{let wt=yt-ot,Jt=(ot+yt)/2;C.stone(Jt,ve-1,N,wt,5.4,wt,3.8,5.4,2),C.walls(Jt,ve+4.4,N,wt,2,2.4),C.roof(Jt,ve+6.8,N,wt/2,.15,wt/2,2.3,1.2,0,2,Math.max(2,wt/12|0))};ht(-D,R-7),ht(R+7,p-12*z),ht(p+12*z,D),G(N,z);for(let ot of[-D,R-11,R+11,44,78,D])O(ot,N,z*(Math.abs(ot)===D?1.15:.95));c||O(-72,N,z*.95)}for(let[N,D,z]of[[-46,1,0],[-126,1.1,0],[-188,1.3,0],[m-24,2.5,-3]]){let R=6.2*D,ht=ve+z;for(let ot of[-1,1])C.box("red",p+ot*R,ht,N,1.1*D,11*D,1.1*D),C.box("ink",p+ot*R,ht,N,1.5*D,1.4*D,1.5*D);C.box("red",p,ht+7.8*D,N,15*D,.9*D,.8*D),C.box("red",p,ht+8.7*D,N,.9*D,1.5*D,.7*D),C.box("red",p,ht+10.2*D,N,17*D,.9*D,1.2*D),C.box("ink",p,ht+11.1*D,N,18.6*D,.7*D,1.7*D);for(let ot of[-1,1])C.box("ink",p+ot*9*D,ht+11.6*D,N,1.4*D,.6*D,1.7*D)}for(let N=-50;N>-200;N-=13)if(Math.abs(N-x)>8&&Math.abs(N-g)>9)for(let D of[-1,1])C.box("ink",p+D*6.1,ve,N,.22,7.4,.22),C.box(N%2?"vio":"red",p+D*6.1+.75,ve+2.2,N,1.3,4.9,.12),C.box("gold",p+D*6.1+.6,ve+7.1,N,1.8,.16,.2);for(let N of[-96,-62,-8,36,66,98]){C.box("ink",N,ve-1,m-11,3.4,1.5,24);for(let D of[-1,1])for(let z=0;z<3;z++)C.box("red",N+D*1.5,ve-2,m-4-z*9,.4,3.8,.4)}},skin:{roof:Uf().roof,edge:{color:"#8f86cc",w:.2},vio:{color:"#6a48c8",w:.5,e:.2}}});l(V,0,0,0);for(let C=0;C<64;C++){let O=C%2?1:-1;U.push([O*(92+B(C,21)*56),ve-.3,-44-B(C,22)*155,1.2+B(C,23)*.8,B(C,24)>.5,"#f0d0e4"])}for(let C=-56;C>-92;C-=9)for(let O of[-1,1])U.push([p+O*9.4,ve-.3,C,.8,O>0]);U.sort((C,O)=>C[2]-O[2]),l(e.sakura.grove(U.filter(C=>Math.abs(C[2]-x)>6&&Math.abs(C[2]-g)>6),"low",0,.34),0,0,0);{let C=[],O=[];for(let z=0;z<69;z++){let R=-26-z*2.6,ht=R-2.6,ot=4.2;for(let[yt,wt,Jt]of[[_(R)-ot,R,0],[_(R)+ot,R,1],[_(ht)+ot,ht,1],[_(R)-ot,R,0],[_(ht)+ot,ht,1],[_(ht)-ot,ht,0]])C.push(yt,ve+.12,wt),O.push(Jt,-wt/14)}let G=new be;G.setAttribute("position",new oe(C,3)),G.setAttribute("uv",new oe(O,2));let N=f(28,48,(z,R,ht)=>{for(let ot=0;ot<ht;ot++)for(let yt=0;yt<R;yt++){let wt=B(yt>>2,ot,4);z.fillStyle=yt<2||yt>R-3?"#3b2f5c":wt>.9?"#ffb7a8":wt>.74?"#a06ab0":wt>.4?"#4b448f":"#3a3780",z.fillRect(yt,ot,1,1)}}),D=new bt(G,new he({side:ae,map:N}));D.userData.keep=1,l(D,0,0,0),i.userData.river=N;for(let z of[-62,-84,-118,-138,-180]){let R=l(ge(11,.5,2.4,o),_(z),ve+.7,z);for(let ht of[-1,1])l(ge(11,.16,.16,o),_(z),ve+1.9,z+ht);R.castShadow=!1}}for(let[C,O,G,N,D]of[[-178,-160,62,36,4],[182,-170,66,34,7],[-190,-80,50,26,2],[184,-84,52,28,6]]){let z=qs({r:G,d:G*.7,h:N,flat:.16,seed:D,sea:-2,color:"#cdbce6",glow:.2,n:26});l(z,C,ve,O),l(e.sakura.grove(z.userData.spread(c?24:46,1.5,2.3,.1,.9).map(R=>[...R,"#e8c4de"]),"low",0,.34),C,ve,O)}let et=[[-166,ve+33,-160,24,.35],[170,ve+31,-168,26,-.35]].map(([C,O,G,N,D])=>{let z=e.farCastle(N);return z.rotation.y=D,l(z,C,O,G),z}),X=[];{let C=document.createElement("canvas");C.width=34,C.height=36;let O=C.getContext("2d"),G=(D,z,R,ht,ot)=>{O.fillStyle=D,O.fillRect(z,R,ht,ot)};G("#1a1230",3,28,28,3),G("#2c1c3e",5,31,24,3),G("#120c24",8,34,18,2),G("#a8324a",3,27,28,1),G("#1a1230",17,2,1,26);for(let D=0;D<21;D++){let z=20-(D<3?3-D:0);G(D%5===4?"#8c78b4":"#c9b8e2",8+(D<3?1:0),5+D,z,1),G("#e9def4",9,5+D,4,1)}G("#6a48c8",15,10,6,2),G("#6a48c8",13,12,2,5),G("#6a48c8",21,12,2,5);let N=te(C);for(let[D,z,R]of[[-34,-238,1.2],[58,-234,1.2],[96,-268,1.3],[-104,-276,1.4],[-12,-300,1.4],[44,-350,1.7],[-170,-390,1.9],[130,-410,1.9],[-20,-480,2.2]]){let ht=new bt(new Zt(10*R,10.6*R).translate(0,4.9*R,0),new he({map:N,alphaTest:.5,fog:!0})),ot=Oe("#ffc070",7*R,.8);l(ht,D,ve-.4,z),l(ot,D-3*R,ve+2.4*R,z+.5),ht.userData.live=1,X.push([ht,ot,D,R])}}for(let[C,O,G,N,D]of[[-15,-7.4,-8,1.5,1],[17.5,-7.2,-9,1.52,-1],[-25,-9,-14,1.8,-1],[27,-9.4,-15,1.81,1]]){let z=e.sakura(N,D,N>1.55,"hi");l(z,C,O,G),u.push([An+C,O,G,z.userData.crown.h,z.userData.crown.r])}let W=50,ft=c?40:90,st=hn(W+ft,(C,O,G)=>{if(C<W){let ot=-44-(C>>1)*6.4,yt=Math.min(1,Math.max(0,(tt.lv*1.15-v(p,0,ot))*14));G.x=An+p+(C%2?5.2:-5.2),G.z=ot,G.y=ve+2.2,G.a=yt*1.15,G.s=5.4,G.r=1.7,G.g=1,G.b=.5;return}let N=C%2?1:-1,D=(B(C,31)+N*O*(.004+B(C,32)*.004)+50)%1,z=-42-D*160,R=Math.min(1,Math.max(0,(tt.lv*1.15-v(p,0,z))*14));G.x=An+p+(B(C,33)-.5)*7.4,G.z=z,G.y=ve+1+Math.abs(Math.sin(O*4+C))*.12,G.a=R,G.s=2.6;let ht=C%5;G.r=ht?1.7:1.2,G.g=ht?.72:.8,G.b=ht?.3:1.9},{soft:1});i.add(st);let Mt=A.flatMap(([C,O,G,N,D],z)=>[[C+N*.42,G+D/2+1.1,z],[C-N*.5,G+D/2+2.4,z+.5]]).filter((C,O)=>!c||O%3),St=hn(Mt.length,(C,O,G)=>{let[N,D,z]=Mt[C],R=Math.min(1,Math.max(0,(tt.lv*1.15-v(N,0,D))*14));G.x=An+N,G.z=D,G.y=ve+1.9,G.a=R*(.95+.18*Math.sin(O*2.4+z*3))*(1+(1-R)*2),G.s=7.5,G.r=1.7,G.g=.8,G.b=.28},{soft:1});i.add(St);let at=hn(14,(C,O,G)=>{let N=-40-(B(C,1)+O*.0035)%1*162;G.x=An+_(N)+(B(C,2)-.5)*3,G.z=N,G.y=ve+1,G.a=1,G.s=3.4,G.r=1.7,G.g=.8,G.b=.35},{soft:1});i.add(at);let pt=hn(c?36:74,(C,O,G)=>{let N=(O*(.012+B(C,6)*.012)+B(C,7))%1,D=-26-B(C,5)*120;G.x=An-D*-0+(B(C,4)-.5)*(50-D*1.1)+Math.sin(O*.2+C)*1.8,G.y=-30+N*72,G.z=D,G.a=Math.sin(N*Math.PI)*1.15,G.s=1+B(C,8)*.9,G.r=1.5,G.g=.78,G.b=.3},{soft:1});i.add(pt);for(let[C,O,G]of[[-40,-110,60],[30,-100,66],[80,-130,60],[-90,-130,60]]){let N=Oe("#ffa85a",G,.16);l(N,C,ve+6,O),N.scale.y=G*.3}let Et=c?5:8,nt=c?44:64,it=[[1.9,.55,.75],[1.9,1.3,.5],[.7,1.5,1.9],[1.5,.8,1.9],[.8,1.9,1.1]],q=hn(Et*nt,(C,O,G)=>{let N=C/nt|0,D=C%nt,z=3.4+B(N,1)*1.6,R=tt.fire>0?tt.fire-N*.52:-1;if(R<0){G.a=0,G.y=-99;return}let ht=Math.floor(R/z),ot=R-ht*z,yt=(B(N,ht,3)-.5)*150,wt=16+B(N,ht,4)*24,Jt=-150-B(N,ht,5)*50,Dt=it[Math.floor(B(N,ht,6)*5)];if(ot<.9){let vt=1-(1-ot/.9)**2;G.x=An+yt,G.y=ve+(wt-ve)*vt-D%8*.8,G.z=Jt,G.a=D<8?1-D/8:0,G.s=1.2,G.r=1.8,G.g=1.2,G.b=.6;return}let F=ot-.9,T=D/nt*6.283*5,Q=Math.acos(1-2*((D+.5)/nt)),ut=(19+D%2*6)*(1-Math.exp(-F*2.1));G.x=An+yt+Math.cos(T)*Math.sin(Q)*ut,G.y=wt+Math.cos(Q)*ut-F*F*2.4,G.z=Jt+Math.sin(T)*Math.sin(Q)*ut*.5,G.a=Math.max(0,1-F/2.1)*(F>1.1?.5+.5*Math.sin(O*30+D):1)*1.4,G.s=1.9*(1-F*.22),[G.r,G.g,G.b]=Dt},{soft:0});q.frustumCulled=!1,i.add(q);let tt={lv:1,fire:0};return{crowns:u,st:tt,update(C,O,G=0){tt.fire+=G,V.userData.set(tt.lv*1.15,C),q.userData.update(C);for(let N of[st,St,at,pt,q])N.material.uniforms.scale.value=tt.scale??1;n.userData.follow(O,4),E.u.t.value=C,E.u.cam.value.copy(O.position),E.u.cam.value.x-=An,i.userData.river.offset.y=-C*.05,et.forEach((N,D)=>N.userData.set(Math.max(0,tt.lv*1.3-.3),C)),X.forEach(([N,D,z,R],ht)=>{let ot=z+Math.sin(C*.02+ht)*6,yt=Math.sin(C*.7+ht*2)*.25;N.position.x=An+ot,N.position.y=ve-.4+yt,N.rotation.z=Math.sin(C*.6+ht)*.025,D.position.x=An+ot-3*R});for(let N of[st,St,at,pt])N.userData.update(C)}}}var Zr=256,Ms=176,si=128,Bn=156,h2=Math.PI*2,cn=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Li=i=>1-(1-cn(i))**3,qr=i=>(i=cn(i),i*i*(3-2*i)),Vc=i=>{let t=parseInt(i.slice(1),16);return(255<<24|(t&255)<<16|(t>>8&255)<<8|t>>16)>>>0},Yr=(...i)=>i.map(Vc),ta=Vc("#0b0a20"),f2={beam:Yr("#0f4a3c","#1f8a5c","#4fd992","#b9ffd0","#fffbe0","#ffd66a"),winky:Yr("#5c0a1c","#b3182a","#f04a26","#ff9a34","#ffe08a","#fff6d0"),nova:Yr("#0c2a6a","#1656ac","#2b8fd8","#7fd6f4","#ffffff","#d4f6ff"),shades:Yr("#160a34","#36187a","#6a34c4","#b06cff","#ecd0ff","#ffffff"),locked:Yr("#1b4a9c","#3b8ce0","#86d0fa","#d2f4ff","#ffffff","#ffffff"),zen:Yr("#33093f","#8c1658","#f0325a","#ffc42e","#fff6b0","#ffffff")};function cp(i){let t=(s,r,o)=>{s|=0,r|=0,s>=0&&r>=0&&s<Zr&&r<Ms&&(i[r*Zr+s]=o)},e=(s,r,o,a,c)=>{s=Math.round(s),r=Math.round(r);let l=Math.ceil(o);c&&e(s,r,o+1.2,ta);for(let h=-l;h<=l;h++)for(let u=-l;u<=l;u++)u*u+h*h<=o*o+.3&&t(s+u,r+h,a)};return{put:t,dot:e,stroke:(s,r,o,a,c,l,h={})=>{if(o-r<.015)return;let u=Math.ceil((h.len??230)*(o-r)*1.7),f=[];for(let g=0;g<=u;g++){let m=r+(o-r)*g/u,[_,v]=s(m),[M,w]=s(m+.004),E=Math.hypot(M-_,w-v)||1,A=g/u;f.push([_,v,(w-v)/E,-(M-_)/E,a*Math.min(1,(A/.5)**.75)*Math.min(1,((1-A)/(h.head??.12))**.6),m])}let d=h.fade??0,p=h.edge??(()=>0),x=g=>{for(let[m,_,v,M,w,E]of f){if(w<.35)continue;let A=w+p(E,w),U=-w*(h.thin??.8),S=U-(g?1.5:0),b=A+(g?1.5:0);for(let L=S;L<=b;L+=.7){let K=cn((L-U)/(A-U)),V=Math.round(m+v*L),et=Math.round(_+M*L);if(d&&B(V>>1,et>>1,5)<d*(1.25-K*.5))continue;if(g){t(V,et,ta);continue}let X=Math.floor(K*7),W=B(X,Math.floor(E*(h.dash??16)-l*(h.flow??9)+B(X,3)*9),2);t(V,et,K>.86?c[4]:W>.74&&K>.16?c[Math.min(5,2+Math.floor(K*3.6))]:W<.13&&K<.8?c[0]:c[K<.2?0:K<.44?1:K<.68?2:3])}}};x(!0),x(!1)}}}var Qo=(i,t,e,n,s,r,o=0)=>a=>{let c=s+(r-s)*a,l=1+o*a;return[si+i+Math.cos(c)*e*l,Bn+t+Math.sin(c)*n*l]},u2={beam(i,t,e,n,s){let r=Li(e/.42),o=qr((e-.34)/.6),a=cn((e-.6)/.4);for(let[c,l,h,u]of[[0,1,11,0],[1,1.24,4,.05],[2,.72,4.5,.08]]){let f=Qo(-6,-38,66*l,46*l,2.75,-1.35,.16);(c===2?t:i).stroke(f,cn(o-u),cn(r-u),h,s,n,{len:250*l,fade:a,edge:d=>2.4*Math.abs(Math.sin(d*26-n*12))*(c?.4:1)})}for(let c=0;c<22;c++){let l=2.6-B(c,1)*3.6,h=40+50*Li(e*1.2)*(.5+B(c,2)),u=si-6+Math.cos(l)*h+e*26,f=Bn-38+Math.sin(l)*h*.7;if(B(c,3)>a*1.1&&e>.12)for(let d=0;d<5;d++)i.put(u+d,f-d*.5,s[3+c%3])}},winky(i,t,e,n,s){let r=Li(e/.4),o=qr((e-.36)/.58),a=cn((e-.62)/.38),c=l=>11*(1-(l*11+n*2.2)%1)**1.6*(.6+.5*B(Math.floor(l*11+n*2.2),4));if(i.stroke(Qo(-10,-36,60,58,-2.95,.82,.1),o,r,12,s,n,{len:240,fade:a,edge:c,dash:22}),t.stroke(Qo(-14,-34,42,42,-2.6,.7),cn(o+.06),cn(r-.08),6,s,n,{len:170,fade:a,edge:l=>c(l+.3)*.6}),e>.3){let l=cn((e-.3)/.6);for(let h=0;h<11;h++){let u=si+22+(h-5)*9*(.5+l*.6),f=(1-l)*26*(.4+B(h,6))*(1-Math.abs(h-5)/8);for(let d=0;d<f;d++){let p=(1-d/f)*4.2;for(let x=-p;x<=p;x++)i.put(u+x+Math.sin(d*.4-n*16+h)*2,Bn-d,s[Math.abs(x)>p-1?1:Math.abs(x)>p*.5?3:4])}}}for(let l=0;l<26;l++){let h=cn(e*1.3-B(l,8)*.4);h>0&&h<1&&i.dot(si-40+B(l,1)*110+h*20,Bn-20-B(l,2)*50-h*44,h<.5?1.2:.5,s[2+l%3])}},nova(i,t,e,n,s){let r=Li(e/.5),o=qr((e-.42)/.55),a=cn((e-.68)/.32),c=h=>{let u=-2.7+h*8.4,f=1-.22*Math.cos(h*h2);return[si-74+h*142+Math.cos(u)*34*f,Bn-38+Math.sin(u)*30*f-h*14]},l=h=>3.4+2.6*Math.sin(h*58-n*14)+(B(Math.floor(h*30),1)>.6?4:0);if(t.stroke(c,o,Math.min(r,.5),12,s,n,{len:330,fade:a,edge:l,flow:12}),i.stroke(c,Math.max(o,.42),r,14,s,n,{len:330,fade:a,edge:l,flow:12}),r>.1&&a<.9){let[h,u]=c(r);for(let f=0;f<7;f++){let d=-1.9+f*.42+Math.sin(n*9+f)*.15,p=12+5*B(f,Math.floor(n*12));i.dot(h+Math.cos(d)*p,u+Math.sin(d)*p,2.6-f*.2,s[4],1)}}for(let h=0;h<30;h++){let u=cn(e*1.25-B(h,4)*.5)*1.4;u>0&&u<1&&i.dot(si-70+B(h,1)*150,Bn-34-B(h,2)*30-u*30+u*u*62,h%3?.6:1.4,s[3+h%2],h%3===0)}},shades(i,t,e,n,s){[[-.52,0,92],[.42,.07,86],[-.12,.13,98],[1.12,.2,70],[-1,.26,76],[.12,.33,104]].forEach(([o,a,c],l)=>{let h=(e-a)/.52;if(h<=0||h>=1)return;let u=Math.cos(o),f=Math.sin(o),d=l%2?15:-15,p=x=>{let g=(x-.5)*2*c,m=d*(1-(x*2-1)**2);return[si+8+g*u-m*f,Bn-36+g*f+m*u]};(l%3===2?t:i).stroke(p,qr((h-.3)/.7),Li(h/.4),l===5?6.5:4.6,s,n,{len:c*2,head:.5,thin:1,fade:cn((h-.6)/.4)});for(let x=0;x<3;x++){let[g,m]=p(.2+x*.3),_=cn(h*1.4-.2);if(_>0&&_<1)for(let v=0;v<13;v++){let M=o+1.2+v*.2,w=6*(1-_*.5);i.put(g+Math.cos(M)*w,m-_*12+Math.sin(M)*w,s[4]),i.put(g+Math.cos(M)*(w-1),m-_*12+Math.sin(M)*(w-1),s[3])}}});for(let o=0;o<16;o++){let a=(B(o,1)+e*1.4)%1,c=5*Math.sin(Math.PI*a)*(1-e);c>.8&&t.dot(si-60+B(o,2)*130,Bn-3-a*18,c,s[o%2])}},locked(i,t,e,n,s){let r=Li(e/.46),o=qr((e-.46)/.52),a=cn((e-.7)/.3),c=Qo(-8,-32,74,40,2.5,-1.15,.14);i.stroke(c,o,r,8,s,n,{len:240,fade:a,flow:6,edge:l=>{let h=l*17%1;return(B(Math.floor(l*17),2)*12+2)*(1-Math.abs(h*2-1))**1.4}}),t.stroke(l=>{let[h,u]=c(l);return[h-6,u+11]},o,cn(r-.05),3.4,s,n,{len:240,fade:a});for(let l=0;l<9;l++){let h=.08+l*.105,u=Li((r-h)*3.2)*(1-cn((e-.62-l*.02)/.3));if(u<=.05)continue;let f=si-62+l*16,d=(15+26*B(l,3))*u,p=(B(l,4)-.5)*.7;for(let x=0;x<d;x++){let g=x/d,m=4.4*(g<.72?1:(1-g)/.28);for(let _=-m-1;_<=m+1;_++)(l%3?t:i).put(f+_+x*p,Bn-x,Math.abs(_)>m?ta:s[_>m-1.2?4:_>0?3:_>-m*.5?2:1])}}for(let l=0;l<18;l++){let h=cn(e*1.2-B(l,5)*.3),u=si-70+B(l,6)*150+h*14,f=Bn-78+B(l,7)*40+h*34;if(h>0&&h<1&&(i.put(u,f,s[4]),l%2))for(let[d,p]of[[1,0],[-1,0],[0,1],[0,-1],[2,0],[-2,0],[0,2],[0,-2]])i.put(u+d,f+p,s[3])}},zen(i,t,e,n,s){let r=Li(e/.34),o=qr((e-.34)/.56),a=cn((e-.58)/.42),c=u=>{let f=u*13+n*3,d=Math.floor(f);return 13*Math.abs(f%1*2-1)*(.35+B(d,6))},l=Qo(-12,-34,58,62,-2.85,.95,.08),h=u=>{let[f,d]=l(u),p=u*8,x=(Math.abs(p%1*2-1)-.5)*15*(Math.floor(p)%2?1:.6);return[f+x,d-x*.7]};if(t.stroke(h,cn(o-.05),cn(r-.06),5,s,n,{len:330,fade:a,flow:18}),i.stroke(l,o,r,11,s,n,{len:240,fade:a,edge:c,dash:11,flow:16}),e>.24){let u=cn((e-.24)/.7),f=Math.floor(n*20);for(let d of[-1,1])for(let p=0;p<3;p++){let x=si+26,g=Bn-3-p*2,m=4+Math.floor(Li(u)*9);for(let _=0;_<m;_++){let v=x+d*(6+B(_,p,f)*7),M=Math.min(Ms-4,Bn-2-B(_,p+5,f)**2*(p===1?34:12)*(1-u)),w=Math.ceil(Math.hypot(v-x,M-g));if(B(_,p,9)>u*.9)for(let E=0;E<=w;E++){let A=x+(v-x)*E/w,U=g+(M-g)*E/w;for(let S=-2;S<=2;S++)i.put(A,U+S,Math.abs(S)===2?ta:S?s[3]:s[4])}x=v,g=M}}for(let d=0;d<12;d++){let p=Li(u*1.4)*(20+44*B(d,2))-u*u*52,x=si+26+(B(d,3)-.5)*(30+110*u),g=2+Math.floor(B(d,4)*5);if(p>0)for(let m=-1;m<=g;m++)for(let _=-1;_<=g;_++)i.put(x+m,Bn-p-_,m<0||_<0||m===g||_===g?ta:_===g-1?Vc("#c9805a"):Vc("#74404a"))}}}};function lp(i,t,e,n,s){n.fill(0),s.fill(0);let r=cp(n),o=cp(s),a=f2[i];if(u2[i](r,o,t,e,a),t>.1&&t<.3)for(let c=0;c<9;c++){let l=Bn-8-c*8-(B(c,1)*5|0),h=si-100+B(c,2)*40,u=40+90*B(c,3);for(let f=0;f<u;f++)o.put(h+f,l,f<u*.4?a[2]:a[4])}}var nn=.82,bs=2.35,ea=224,ys=168,me=112,fe=148,$r=1/32,ci=Math.PI*2,Ne=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),d2=i=>i*i*(3-2*i),en=i=>1-(1-Ne(i))**3,fp=i=>i<nn?1+Math.min(6,Math.floor(i/nn*7)):i<nn+.07?8:i<bs-.3?9+Math.floor((i-nn)*9)%5:i<bs-.12?14:15,up={beam:"#8dffb0",winky:"#ff7a3a",nova:"#7fe8ff",shades:"#c78bff",locked:"#9fe4ff",zen:"#ff4a3a"},hp={beam:["#1f7a52","#43d98a","#b8ffc8","#ffe07a","#fffbe0"],winky:["#7a1220","#d92f2a","#ff7a2e","#ffc24a","#fff3c0"],nova:["#0e4a6a","#1f9ab8","#6fe6ee","#d6ffff","#ffffff"],shades:["#2c1656","#5a2fa8","#a862ff","#e0b0ff","#ffffff"],locked:["#1f4fa8","#3f9cf0","#8fdcff","#d8f8ff","#ffffff"],zen:["#5a0a14","#b81622","#ff3a2a","#ff9a4a","#fff0b8"]},Bf=i=>{let t=(f,d,p,x=1,g=1)=>{i.fillStyle=p,i.fillRect(Math.round(f),Math.round(d),x,g)},e=(f,d,p,x,g,m=1)=>{let _=Math.max(1,Math.ceil(Math.max(Math.abs(p-f),Math.abs(x-d))));for(let v=0;v<=_;v++)t(f+(p-f)*v/_-(m>>1),d+(x-d)*v/_-(m>>1),g,m,m)};return{px:t,line:e,moon:(f,d,p,x,g,m,_,v=1,M=0)=>{let w=Math.ceil(Math.abs(m-g)*p);for(let E=0;E<=w;E++){let A=E/w,U=g+(m-g)*A,S=x*Math.sin(Math.PI*A)**.8;for(let b=0;b<S;b++){let L=b/Math.max(1,S);M&&B(E>>2,b>>1,7)<M*(.4+L)||t(f+Math.cos(U)*(p-b),d+Math.sin(U)*(p-b)*v,_[L<.16?4:L<.34?3:L<.62?2:L<.84?1:0])}}},ring:(f,d,p,x,g,m=.3,_=0)=>{let v=Math.ceil(ci*p);for(let M=0;M<v;M++){let w=M/v*ci;for(let E=0;E<x;E++)B(M>>2,E,3)>=_&&t(f+Math.cos(w)*(p-E),d+Math.sin(w)*(p-E)*m,g[Math.max(0,4-E)])}},disc:(f,d,p,x,g=0)=>{for(let m=-p;m<=p;m++){let _=Math.sqrt(Math.max(0,p*p-m*m));if(!g)t(f-_,d+m,x,Math.max(1,Math.round(_*2)),1);else for(let v=-_;v<=_;v++)(Math.round(f+v)+Math.round(d+m)&1||g<.5&&B(Math.round(v),Math.round(m))>g)&&t(f+v,d+m,x)}},flame:(f,d,p,x,g,m,_)=>{for(let v=0;v<x;v++){let M=v/x,w=p*(1-M)**.8*(.75+.25*Math.sin(M*7-g*13+m)),E=Math.sin(M*4.5-g*9+m)*4.5*M;for(let[A,U]of[[1,1],[.72,2],[.42,3],[.2,4]]){let S=w*A*(1-M*(A<.5?.9:.2));S>.4&&t(f+E-S,d-v,_[U],Math.max(1,Math.round(S*2)),1)}}},bolt:(f,d,p,x,g,m,_=3)=>{let v=f,M=d,w=9;for(let E=1;E<=w;E++){let A=E/w,U=f+(p-f)*A+(E<w?(B(E,g,1)-.5)*26:0),S=d+(x-d)*A;e(v,M,U,S,m[2],_+2),e(v,M,U,S,m[4],_-1),E%3===0&&e(U,S,U+(B(E,g,5)-.5)*38,S+14,m[3],1),v=U,M=S}},shard:(f,d,p,x,g,m)=>{let _=Math.cos(p),v=Math.sin(p);for(let M=0;M<x;M++){let w=M/x,E=g*(w<.7?.75+w*.36:(1-w)/.3);for(let A=-Math.ceil(E);A<=E;A++)t(f+_*M-v*A,d+v*M+_*A,m[Math.abs(A)>=E-.9?4:A<-E*.2?3:A<E*.35?2:1],1,1)}},star:(f,d,p,x)=>{t(f-p,d,x,p*2+1,1),t(f,d-p,x,1,p*2+1)},flake:(f,d,p,x,g,m=2)=>{for(let _=0;_<6;_++){let v=x+_/6*ci,M=Math.cos(v),w=Math.sin(v);e(f,d,f+M*p,d+w*p,g[3],m);for(let E of[.45,.7])for(let A of[-1,1])e(f+M*p*E,d+w*p*E,f+M*p*E+Math.cos(v+A*.9)*p*.28,d+w*p*E+Math.sin(v+A*.9)*p*.28,g[2],m)}},blade:(f,d,p,x)=>{for(let g=0;g<4;g++){let m=x+g*ci/4,_=Math.cos(m),v=Math.sin(m);for(let M=0;M<p;M++){let w=(1-M/p)*p*.42;e(f+_*M,d+v*M,f+_*M-v*w,d+v*M+_*w,M>p*.7?"#ffffff":g%2?"#c9b6ff":"#8f7ad8",1)}}t(f-1,d-1,"#1a0f33",3,3)}}},p2={beam(i,t,e,n,s){let r=Ne(e/nn),o=e-nn;if(o<0){for(let h=0;h<26;h++){let u=(B(h,1)+n*1.5)%1,f=B(h,2)*ci+n*5+u*4,d=(1-u)*(74+20*B(h,3))+7;for(let p=0;p<9;p++){let x=f-p*.045;(Math.sin(x)>0?t:i).px(me+Math.cos(x)*d,fe-34+Math.sin(x)*d*.42-(1-u)*12,s[p<2?4:p<5?2:1],2,r>.5?2:1)}}i.moon(me-6,fe-26,22+r*16,6*r,2+n*6,5+n*6,s);return}let a=en(o/.25),l=(1-Ne((o-.85)/.55))*(13+3*Math.sin(n*40))*a;for(let h=0;h<fe;h++){let u=l*(.72+.28*Math.sin(h*.15-n*26))*(.7+.5*h/fe);u>.5&&(i.px(me-3-u*1.8,h,s[1],Math.round(u*3.6),1),i.px(me-3-u,h,s[3],Math.round(u*2),1),i.px(me-3-u*.45,h,s[4],Math.max(1,Math.round(u*.9)),1))}for(let h=0;h<3;h++){let u=Ne((o-h*.13)/.75);u>0&&u<1&&(h===1?t:i).moon(me,fe-42,26+en(u)*82,17*(1-u*.7),-.5+h*2.15+u*2.6,1.9+h*2.15+u*2.6,s,.74,u*.7)}i.ring(me,fe-2,14+en(o/.6)*92,4,s,.22,Ne(o/.8));for(let h=0;h<34;h++){let u=B(h,4)*ci,f=40+B(h,5)*80,d=Ne(o/(.9+B(h,6)*.5));d<1&&t.px(me+Math.cos(u)*f*en(d),fe-38+Math.sin(u)*f*.66*en(d)+d*d*24,s[2+h%3],h%4?2:3,2)}},winky(i,t,e,n,s){let r=Ne(e/nn),o=e-nn,a=Ne((o-.8)/.6),c=Math.round(d2(r)*50*(1-a*.3));a<1&&(i.disc(me,fe-62,c+5,s[0],.5+a*.4),a<.55?(i.disc(me,fe-62,c,s[1]),i.disc(me-c*.18|0,fe-62-c*.14|0,Math.round(c*.74),"#f0402e")):i.disc(me,fe-62,c,s[1],.8));for(let l=0;l<13;l++){let h=me+(l-6)*9*(.6+r*.5),u=(.35+.65*B(l,2))*(1-Math.abs(l-6)/9)*62*r*(o<0?.8:1.15)*(1-a);u>4&&(l%3?i:t).flame(h,fe+1,6+3*B(l,3),u*(l%3?1:.42),n,l*2,s)}if(o>0){let l=Ne(o/.62);if(l<1){let u=me+8+l*l*62;t.moon(u-22,fe-40,40+en(l)*30,24*(1-l*.55),-1.45,1.45,s,1.05,l*.75),t.moon(u-44,fe-40,36+en(l)*22,12*(1-l),-1.2,1.2,s,1,.3+l*.6);for(let f=0;f<6;f++)t.px(me,fe-68+f*11,s[3+f%2],Math.round(100*en(l)),1)}let h=Ne(o/.5);h<1&&t.ring(me,fe-1,12+en(h)*88,3,s,.2,h)}for(let l=0;l<40;l++){let h=(B(l,7)+n*(.6+B(l,8)*.6))%1;B(l,9)<r*(1-a)&&t.px(me+(B(l,6)-.5)*150+Math.sin(n*4+l)*4,fe-h*130,s[2+l%3],h<.5?2:1,h<.5?2:1)}},nova(i,t,e,n,s){let r=Ne(e/nn),o=e-nn;if(o<0){for(let h=0;h<3;h++)for(let u=0;u<90*r;u++){let f=n*(4+h)+h*2.1+u*.035,d=26+h*13+Math.sin(u*.2+n*8)*2,p=fe-4-h*9-Math.sin(u*.11)*3;(Math.sin(f)>0?t:i).px(me+Math.cos(f)*d*(1.4-.3*r),p+Math.sin(f)*d*.26,s[u>70*r?4:u>40*r?2:1],2,u>50?3:2)}r>.82&&t.star(me-14,fe-24,Math.round((r-.82)*60),"#ffffff");return}let a=Ne(o/.16),c=Ne((o-.22)/.3);if(c<1){let h=Math.round(9*(1-c));t.px(me-108*en(a),fe-39-(h>>1)-2,s[2],Math.round(216*en(a)),h+4),t.px(me-111*en(a),fe-39-(h>>1),s[4],Math.round(222*en(a)),Math.max(1,h))}let l=Ne((o-.12)/1.1);if(l>0&&l<1)for(let h of[-1,1]){let u=Math.sin(Math.PI*l)**.6,f=58*u,d=me+h*(30+en(l)*44),p=fe-f*.72;for(let g=0;g<3;g++){let m=h>0?-2.5:-.64,_=h>0?1.5:-4.64;i.moon(d+h*g*2,p,f-g*9,(24-g*6)*u,m,_,s,1,l*.5)}for(let g=0;g<26;g++){let m=(h>0?-2.6:-.54)+(B(g,Math.floor(n*14))-.5)*1.1;t.disc(d+Math.cos(m)*f*(1+B(g,4)*.22),p+Math.sin(m)*f*(1+B(g,5)*.22),1+g%3,s[3+g%2])}let x=20*u;for(let g=0;g<74;g++){let m=g/73,_=x*(1-m)**.5+3*Math.sin(g*.3+n*12)*u,v=me+h*(22+g);for(let M=0;M<_;M+=2){let w=M/_;(w>.9||B(g>>1,(M>>1)+Math.floor(n*14),3)>.12)&&i.px(v+h*w**3*13,fe-M,s[w>.88?4:w>.72||(g+M+Math.floor(n*26))%13<3?3:w>.4?2:1],1,2)}B(g,Math.floor(n*16))>.55&&t.px(v+h*(13+B(g,5)*14),fe-_-B(g,6)*15,s[4],2,2)}}for(let h=0;h<24;h++){let u=Ne(o/(1+B(h,1)*.5));u<1&&t.px(me+(B(h,2)-.5)*190+u*14,fe-100+B(h,3)*40+u*70,h%2?"#ffb3c6":"#ffdfe0",3,2)}},shades(i,t,e,n,s,r){let o=Ne(e/nn),a=e-nn,c=Ne((a-.9)/.5);for(let l=0;l<22;l++){let h=(B(l,1)+n*.9)%1,u=(3+9*Math.sin(Math.PI*h))*(a<0?o:1-c);u>1&&(l%3?i:t).disc(me+(B(l,2)-.5)*(60+70*Ne(a*2)),fe-3-h*(l%3?34:12),Math.round(u),s[l%3?1:0],l%2?0:.8)}for(let l=0;l<20;l++){let h=(B(l,4)+n*1.2)%1,u=B(l,5)*ci+n*7,f=16+40*h;B(l,6)<o*(1-c)&&(Math.sin(u)>0?t:i).px(me+Math.cos(u)*f,fe-8-h*96+Math.sin(u)*f*.24,l%2?"#c8f06a":s[3],4,2)}if(r.clones=a>0?[Ne(a/.18),1-c]:[0,0],a>0){for(let l=0;l<9;l++){let h=Ne((a-.04*l)/.6);if(h>0&&h<1){let u=l/9*ci+.3,f=18+en(h)*96;t.line(me+Math.cos(u)*f*.72,fe-44+Math.sin(u)*f*.46,me+Math.cos(u)*f,fe-44+Math.sin(u)*f*.62,s[2],1),t.blade(me+Math.cos(u)*f,fe-44+Math.sin(u)*f*.62,8,n*22+l)}}for(let l=0;l<5;l++){let h=Ne((a-.3-l*.09)/.22);if(h>0&&h<1){let u=l%2?1:-1,f=fe-72+l*13;t.line(me-92*en(h*1.6),f+u*18,me+92*en(h*1.6),f-u*18,s[4],h<.5?3:1),t.line(me-80*h,f+u*16+2,me+80*h,f-u*16+2,s[2],1)}}}},locked(i,t,e,n,s){let r=Ne(e/nn),o=e-nn,a=Ne((o-.95)/.5);for(let l=0;l<34;l++){let h=(B(l,1)+n*1.1)%1,u=B(l,2)*ci+h,f=(1-h)*88+6;o<0&&t[l%5?"px":"star"](me+Math.cos(u)*f,fe-40+Math.sin(u)*f*.7,l%5?s[3]:3,l%5?2:s[4],2)}let c=o<0?r*30:30+en(o/.3)*34;if(a<1&&(i.flake(me,fe-60,c*(1-a*.2),n*.7,a>.5?[s[0],s[0],s[1],s[1]]:s,o>0&&a<.3?3:2),o>0&&i.ring(me,fe-60,c*1.12,2,s,1,.2+a*.7)),o>0){[[-20,-1.9,62],[-38,-2.1,82],[-56,-2.3,58],[-74,-2.5,38],[24,-1.24,58],[42,-1.04,84],[60,-.84,60],[78,-.64,38],[-30,-1.72,34],[34,-1.4,34]].forEach(([h,u,f],d)=>{let p=en((o-Math.abs(h)*.0022)/.16)*(1-a**2);p>.05&&(d>7?t:i).shard(me+h,fe+2,u,f*p,5+f*.06,s)});for(let h=0;h<34;h++){let u=(B(h,3)+o*.7)%1;a<.8&&t.px(me+(B(h,4)-.5)*200,fe-120+u*116,s[3+h%2],h%3?1:2,h%3?1:2)}let l=Ne(o/.5);l<1&&t.ring(me,fe-1,14+en(l)*90,4,s,.2,l)}},zen(i,t,e,n,s){let r=Ne(e/nn),o=e-nn,a=Ne((o-.85)/.55);for(let c=0;c<15;c++){let l=me+(c-7)*7,h=(.4+.6*B(c,2))*(1-Math.abs(c-7)/11)*78*r*(o<0?.7:1.2)*(1-a);h>4&&(c%4?i:t).flame(l,fe+1,6,h*(c%4?1:.32),n,c*3,s)}for(let c=0;c<8;c++){let l=me,h=fe,u=c<4?-1:1,f=Math.floor(9*(o<0?r*.6:1));for(let d=0;d<f;d++){let p=l+u*(6+B(c,d)*6),x=h+(B(c,d,4)-.5)*5+(c%4-1.5)*.9;a<1&&t.line(l,h,p,Math.min(ys-3,x),s[a>.5?1:3],2),l=p,h=x}}for(let c=0;c<16;c++){let l=o<0?r*22*B(c,6):en(o/.4)*(40+60*B(c,6))-o*o*46,h=me+(B(c,5)-.5)*(110+60*Ne(o)),u=3+Math.floor(B(c,7)*6);l>1&&(t.px(h,fe-l-u,"#6a3a44",u,u),t.px(h,fe-l-u,"#c9705a",u,1),t.px(h,fe-l-u,"#9a4c4c",1,u))}if(o>0){for(let c=0;c<5;c++){let l=c*.13,h=o-l;if(h>0&&h<.2){let u=me+[0,-58,62,-30,86][c];(c%2?t:i).bolt(u+16,0,u,fe,c*7+Math.floor(n*24),s,c?3:5),t.disc(u,fe-2,9,s[4])}}for(let c of[0,.16]){let l=Ne((o-c)/.55);l>0&&l<1&&t.ring(me,fe-2,14+en(l)*94,6,s,.24,l)}}}};function dp(i){let t=(_,v,M={})=>{let w=Object.assign(document.createElement("canvas"),{width:_,height:v}),E=new ks(w);return E.magFilter=Sn,E.minFilter=Yn,E.generateMipmaps=!1,E.colorSpace=wn,{c:w,g:w.getContext("2d"),t:E,m:new he({map:E,transparent:!0,depthWrite:!1,fog:!1,side:ae,color:new At().setScalar(M.k??1.35)})}},e=new re,n=t(ea,ys,{k:1.15}),s=t(ea,ys,{k:1.5}),r=t(96,96,{k:1.3}),o=new Zt(ea*$r,ys*$r).translate(0,(ys/2-(ys-fe))*$r,0),a=new bt(o,n.m),c=new bt(o,s.m),l=new bt(new Zt(1,1).rotateX(-Math.PI/2),r.m);r.m.blending=an,a.position.z=-.42,c.position.z=.5,a.renderOrder=6,c.renderOrder=9,l.renderOrder=5,e.add(a,c,l),e.visible=!1;let h=-1,u="",f=_=>{let v=new Uint8Array(Zr*Ms*4),M=new Io(v,Zr,Ms);M.colorSpace=wn,M.magFilter=M.minFilter=Sn;let w=new bt(d,new he({map:M,transparent:!0,alphaTest:.5,depthWrite:!1,fog:!1,side:ae,color:new At().setScalar(1.2)}));return w.position.z=_,w.renderOrder=_>-.5?9:6,w.visible=!1,e.add(w),{e:w,t:M,p:new Uint32Array(v.buffer)}},d=new Zt(Zr*$r,Ms*$r).translate(0,(Ms/2-(Ms-Bn))*$r,0);{let _=d.attributes.uv;for(let v=0;v<_.count;v++)_.setY(v,1-_.getY(v))}let p=f(-.2),x=f(-.95),g=[-1.55,-.8,.8,1.55].map(_=>{let v=new bt(i[0].fig.geometry,new he({transparent:!0,alphaTest:.1,side:ae,color:"#8a5cff",fog:!1,depthWrite:!1}));return v.position.set(_,0,-.15-Math.abs(_)*.1),v.renderOrder=7,v.visible=!1,e.add(v),v}),m=_=>{let v=r.g,M=Bf(v),w=hp[_];v.clearRect(0,0,96,96),M.ring(48,48,46,2,w,1),M.ring(48,48,34,1,w,1);for(let E=0;E<12;E++){let A=E/12*ci;M.line(48+Math.cos(A)*36,48+Math.sin(A)*36,48+Math.cos(A)*44,48+Math.sin(A)*44,w[3],E%3?1:3)}if(_==="locked")M.flake(48,48,32,0,w);else{let E={beam:3,winky:8,nova:2,shades:4,zen:5}[_];for(let A=0;A<E;A++){let U=A/E*ci,S=U+ci/E*(E>4?2:1);E===2?M.moon(48+Math.cos(U)*16,48,16,5,U,U+Math.PI,w):M.line(48+Math.cos(U)*32,48+Math.sin(U)*32,48+Math.cos(S)*32,48+Math.sin(S)*32,w[2],2)}}r.t.needsUpdate=!0};return{G:e,draw(_,v,M,w,E){let A=v==="attack";if(p.e.visible=x.e.visible=A,c.visible=a.visible=!A,!v){e.visible=!1,u="";return}let U=_.c.id,S=hp[U];if(e.visible=!0,e.position.set(A?_.at:_.x,E,_.z),c.scale.x=a.scale.x=_.dir,u!==U+v&&(u=U+v,h=-1,v==="power"&&m(U)),A){let V=Math.floor(M*17);V!==h&&(h=V,lp(U,Ne(M),w,p.p,x.p),p.t.needsUpdate=x.t.needsUpdate=!0),l.visible=!1,g.forEach(et=>{et.visible=!1});return}let b=Math.floor(M*24);if(b!==h){h=b;let V=Bf(n.g),et=Bf(s.g);n.g.clearRect(0,0,ea,ys),s.g.clearRect(0,0,ea,ys),_.clones=[0,0],p2[U](V,et,M,w,S,_),n.t.needsUpdate=s.t.needsUpdate=!0}if(l.visible=v==="power",l.visible){let V=en(M/.35)*(1-Ne((M-bs+.35)/.3));l.position.set(0,.07,.1),l.scale.setScalar(Math.max(.01,V*(M>nn?5.4:4.2))),l.rotation.y=w*1.6}let[L,K]=_.clones??[0,0];g.forEach((V,et)=>{V.visible=v==="power"&&L>0&&K>.02,V.visible&&(V.material.map=_.t,V.position.x=[-1.7,-.85,.85,1.7][et]*en(L),V.position.y=_.fig.position.y,V.scale.x=et%2?1:-1,V.material.opacity=K*.8)})}}}var m2=(i,t,e)=>i+(t-i)*e,pp=i=>[1,3,5].map(t=>parseInt(i.slice(t,t+2),16)),es=300;function mp({W:i=1200,H:t=430,seed:e=3,stops:n=[[0,"#15153c"],[.34,"#252358"],[.62,"#403578"],[.8,"#67458c"],[.92,"#985694"],[1,"#c06c94"]]}={}){let s=Object.assign(document.createElement("canvas"),{width:i,height:t}),r=s.getContext("2d"),o=Xn(e),a=f=>`rgb(${f.map(Math.round)})`,c=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],l=f=>{let d=1;for(;d<n.length-1&&f>n[d][0];)d++;let[p,x]=n[d-1],[g,m]=n[d],_=Math.max(0,Math.min(1,(f-p)/(g-p))),v=pp(x),M=pp(m);return v.map((w,E)=>m2(w,M[E],_))},h=34,u=Array.from({length:h+1},(f,d)=>a(l(d/h)));for(let f=0;f<es+40;f++){let d=Math.min(1,f/es)*h,p=Math.floor(d),x=d-p;if(r.fillStyle=u[Math.min(h,p)],r.fillRect(0,f,i,1),x>.72){r.fillStyle=u[Math.min(h,p+1)];for(let g=0;g<i;g++)c[(f&3)*4+(g&3)]/16<(x-.72)*2.6&&r.fillRect(g,f,1,1)}}for(let f=0;f<i*.32;f++){let d=o()*i|0,p=o()**1.4*es*.8|0,x=o();r.fillStyle=x>.93?"#fff3d6":x>.7?"#c9c0f0":"#7d74c0",r.fillRect(d,p,1,1),x>.975&&(r.fillStyle="#a79de0",r.fillRect(d-1,p,3,1),r.fillRect(d,p-1,1,3),r.fillStyle="#fff",r.fillRect(d,p,1,1))}for(let f=0;f<i/40;f++){let d=o()*i,p=es*(.34+o()*.58),x=50+o()*130,g=p/es,m=l(g+.1),_=l(Math.max(0,g-.13));for(let v=0;v<5;v++){let M=x*[.42,.78,1,.7,.34][v],w=(o()-.5)*22;r.fillStyle=a(v<2?m:v===2?l(g+.05):_),r.fillRect(Math.round(d+w-M/2),Math.round(p+v),Math.round(M),1)}}for(let[f,d,p,x,g,m]of[[-14,26,.011,0,"#6d4a86","#a0669c"],[6,20,.018,2,"#4c3a74","#74528c"],[26,15,.028,4,"#372f60","#54457c"],[46,9,.046,1,"#28244e","#3a3364"]])for(let _=0;_<i;_++){let v=_/i*Math.PI*2,M=es+f-d*(Math.sin(_*p+x)+.55*Math.sin(_*p*2.3+x*3)+.3*Math.abs(Math.sin(_*p*5.1+x))+.12*B(_>>1,f))|0;r.fillStyle=g,r.fillRect(_,M,1,t),r.fillStyle=m,r.fillRect(_,M,1,1),B(_,M,4)>.5&&r.fillRect(_,M+1,1,1)}{let f=r.createLinearGradient(0,es+10,0,t);f.addColorStop(0,"rgba(27,24,72,0)"),f.addColorStop(1,"rgba(24,22,66,1)"),r.fillStyle=f,r.fillRect(0,es+10,i,t)}return s}function Gc(i,{dist:t=230,px:e=.62,turn:n=0,moon:s,moonAt:r=[0,0],moonSize:o=34}){let a=new re,c=i.width*e,l=i.height*e,h=new bt(new Zt(c,l).translate(0,es*e-l/2,0),new he({map:te(i),fog:!1,depthWrite:!1}));if(h.renderOrder=-9,a.add(h),s){let f=s(o),d=Oe("#ff8fae",o*2.3,.3),p=Oe("#c98ae0",o*4,.16);f.renderOrder=-7,f.material.depthWrite=!1;for(let x of[d,p])x.renderOrder=-8;f.position.set(r[0],r[1],1),d.position.set(r[0],r[1],.6),p.position.set(r[0],r[1],.4),a.add(p,d,f),a.userData.lift=x=>{for(let g of[d,p,f])g.position.y=r[1]+x}}let u=new k(Math.sin(n),0,-Math.cos(n));return a.rotation.y=-n,a.userData.follow=(f,d=6)=>{a.position.set(f.position.x+u.x*t,f.position.y-d,f.position.z+u.z*t)},a.userData.tint=h.material.color,a}var Ui=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Fe=(i,t,e)=>i+(t-i)*e,Kn=(i,t,e)=>new k(i,t,e),ri=1/32,Wc=[{id:"beam",n:"Kai",r:"Swordsman",st:"sword-stand",hit:"sword-hit",flip:1,h:[40,36],p:[58,31],col:"#ffb950",z:1.1},{id:"winky",n:"Daigo",r:"Samurai",st:"samurai-stand",hit:"samurai-hit",h:[47,38],p:[59,30],col:"#ff9a48",z:.1},{id:"nova",n:"Jiro",r:"Ronin",st:"ronin-stand",hit:"ronin-hit",h:[41,40],p:[59,31],col:"#ffb050",z:1.7},{id:"shades",n:"Rin",r:"Ninja",st:"ninja-stand",hit:"ninja-hit",h:[48,35],p:[60,29],col:"#d9f07a",z:.3},{id:"locked",n:"Yuki",r:"Ice mage",st:"ice-stand",hit:"ice-hit",h:[54,25],p:[65,21],col:"#86d4ff",z:1.4},{id:"zen",n:"Goro",r:"Oni",st:"oni-stand",hit:"oni-hit",h:[47,39],p:[61,30],col:"#ff7a3a",z:.2}];function na(i){let t=new de(12,20),e=ie(i,.5);return t.fill((n,s)=>{if(s-=3,s<0)return n===5||n===6?ni("#1d110d"):null;if(s<2||s>14)return n>2&&n<9?ni("#1d110d"):null;let r=Math.abs(n-5.5)/5.5;return r>(s===2||s===14?.82:1.02)?null:e(1-r*.62-(s%4===0?.26:0)-Math.abs(s-8)*.025,n,s)}),te(t.done())}function g2(i,t=62,e=223,n=92,s=!1){let a=760-e>>1,c=(v,M)=>Object.assign(document.createElement("canvas"),{width:v,height:M}),l=c(760,n+130),h=l.getContext("2d"),u=c(320,200).getContext("2d",{willReadFrequently:!0});u.drawImage(i,0,0);let f=u.getImageData(0,0,320,200),d=f.data;if(!s){for(let v=0;v<92;v++)for(let M=155;M<262;M++){if(Math.hypot(M-208,v-40)>53)continue;let w=(v*320+M)*4,E=(d[w]*.4+d[w+1]*.45+d[w+2]*.15)/255;E<.5||d[w+1]<d[w]*.72||(d[w]=Math.min(255,60+205*E),d[w+1]=178*E,d[w+2]=30+178*E)}u.putImageData(f,0,0),i=u.canvas}let p=(v,M)=>{let w=(M*320+v)*4;return[d[w],d[w+1],d[w+2]]},x=p(s?300:20,2);for(let v=0;v<n+130;v++)if(v<130){let M=Math.pow(v/130,.8);h.fillStyle=`rgb(${[Fe(.42,1,M)*x[0],Fe(.42,1,M)*x[1],Fe(.55,1,M)*x[2]].map(Math.round)})`,h.fillRect(0,v,760,1)}else{let M=(v-130)/n;h.fillStyle=`rgb(${[Fe(x[0],74,M),Fe(x[1],52,M),Fe(x[2],128,M)].map(Math.round)})`,h.fillRect(0,v,760,1)}for(let[v,M,w,E,A,U]of[[40,11,.021,0,"#5a3f92","#7a58b0"],[56,9,.034,2,"#42306f","#5a4590"],[70,7,.05,4,"#2b2152","#3b2f6c"]])for(let S=0;S<760;S++){let b=130+v-M*(Math.sin(S*w+E)+.5*Math.sin(S*w*2.7+E*2)+.2*Math.sin(S*w*8))|0;h.fillStyle=A,h.fillRect(S,b,1,400),h.fillStyle=U,h.fillRect(S,b,1,1)}if(!s){let v=p(208,1);for(let M=0;M<14;M++){let w=Math.sqrt(Math.max(0,2601-(41+M)**2))|0;h.fillStyle=`rgb(${v})`,h.fillRect(a+208-t-w,129-M,w*2,1)}}{let v=c(e,n),M=v.getContext("2d");M.drawImage(i,t,0,e,n,0,0,e,n);let w=M.getImageData(0,0,e,n);for(let E=0;E<n;E++)for(let A=0;A<e;A++)Math.min(A,e-1-A)/34<B(A,E,3)*.8+(E>40&&A>175?.25:0)*B(A,E,9)&&(w.data[(E*e+A)*4+3]=0);M.putImageData(w,0,0),h.drawImage(v,a,130)}let g=Xn(5);for(let v=0;v<26;v++){let M=g()*760|0,w=g()*156|0,E=g();w>126&&M>a&&M<a+e||(h.fillStyle=E>.8?"#cfc4ee":"#6d64ad",h.fillRect(M,w,2,2))}for(let[v,M,w]of[[150,118,70],[560,104,90],[610,150,80],[90,160,90],[330,88,60]])for(let[E,A,U]of[[1,0,"#4b3c7e"],[.7,-1,"#6a54a0"],[.55,1,"#3a2f68"]])h.fillStyle=U,h.fillRect(v-w*E/2|0,M+A,w*E|0,1);let m=.142,_=new bt(new Zt(760*m,(n+130)*m),new he({map:te(l),fog:!1,depthWrite:!1}));return _.position.set(-4.4,6.2+(n+130)*m/2,-60),_.renderOrder=-5,_}var x2=`
  vec2 g = floor(vWp.xz * 32.) / 32.; float pud = smoothstep(.5 - wet * .22, .62 - wet * .18, nn(g * vec2(.45, .8) + 3.) * .7 + nn(g * 2.1) * .3);
  vec2 off = (vec2(nn(g * 7. + t * .6), nn(g * 7. - t * .5 + 9.)) - .5) * mix(.016, .005, pud); float ring = 0.;
  for (int k = 0; k < 2; k++) { vec2 cs = vWp.xz * (1.6 + float(k)) + float(k) * 7.3, id = floor(cs), f = fract(cs) - .5; float h = hh(id), sp0 = t * (1.1 + h * .6) + h * 9., ph = fract(sp0), d = length(f + (vec2(hh(id + 3.), hh(id + 5.)) - .5) * .4);
    float w = smoothstep(.06, 0., abs(d - ph * .42)) * (1. - ph) * step(.35, hh(id + floor(sp0))); ring += w; off += normalize(f + 1e-3) * w * .012 * drops; } ring *= drops;
  vec2 uvR = gl_FragCoord.xy / res + off * vec2(1., 1.6); vec3 rf = vec3(0.); float sp = mix(.030, .006, pud);
  for (int i = 0; i < 7; i++) rf += min(texture2D(tR, uvR + vec2(0., (float(i) - 3.) / 3. * sp)).rgb, vec3(3.5)); rf /= 7.;
  vec3 vd = normalize(cameraPosition - vWp); float fr = .34 + .66 * pow(1. - max(vd.y, 0.), 2.6), am = mix(.22, .9, pud) * wet;
  outgoingLight = outgoingLight * (1. - .42 * wet) + rf * fr * am + ring * vec3(.16, .2, .32);
  #include <opaque_fragment>`,Of=!1;async function RM({canvas:i,art:t="../app/companions/",scenes:e="../art/world/",moves:n="art/",rev:s="",still:r,onFollow:o=()=>{},onCatch:a=()=>{},onSwing:c=()=>{},onRain:l=()=>{},onPlace:h=()=>{},onLamp:u=()=>{},onFilm:f=()=>{},onPower:d=()=>{}}){let p=Math.min(innerWidth,innerHeight)<600,x=new sc({canvas:i,antialias:!1,powerPreference:"high-performance",stencil:!1}),g=P=>[0,1,2,3].map(Z=>`sak-${P}-${Z}`).concat("sak-"+P),m=["great","great-lit","gate","gate-lit","brazier",...g("a"),...g("b")],_=Promise.all(m.map(P=>Rf(n+P+".png"+s))),v=await(await fetch(n+"moves.json"+s)).json(),[M,w,E,A,U,...S]=await Promise.all([e+"town.png",n+"foes.png"+s,n+"baba.png"+s,e+"kai.png",n+"foes-glow.png"+s,...Wc.map(P=>n+P.n.toLowerCase()+".png"+s)].map(Rf));x.shadowMap.enabled=!0,x.shadowMap.type=rf,x.shadowMap.autoUpdate=!1,x.toneMapping=Ai,x.outputColorSpace=ps;let b=new Fr,L=new re,K=Dd(x,{samples:0,taps:p?9:24}),V=new Un(34,1,1,1e3);b.add(L),b.fog=new rc("#1c1a48",.011),b.background=new At("#17173c");let et=Pd(),X=Xn(12),W=(P,Z,y=0,Y=0,ct=0,Tt=1)=>(P.position.set(Z,y,Y),P.rotation.y=ct,P.scale.setScalar(Tt),L.add(P),P),ft=(P,Z)=>[{t:"h",y:0},{t:"h",y:P},...Array.from({length:192/Z},(y,Y)=>({t:"v",x:Y*Z}))],st=["#120b12","#20131a","#36211f"];et.night=un(Ws(192,96,{seed:21,wall:["#2a1d2a","#3c2a35","#523a42","#6b4d4c"],beam:st,beams:ft(62,32)})),et.night2=un(Ws(192,96,{seed:4,wall:["#6d6478","#8b8092","#a99ca8","#c4b6b9"],beam:st,beams:ft(58,48)}));let Mt=new ue({color:"#b3262f"}),St=new ue({color:"#1a1430"}),at=un(Gs(96,96,{seed:8,cell:14,cols:["#2a2540","#4c4566","#6f6787","#9089a2","#b0a8ba"]})),[pt,Et,nt,it,q,...tt]=await _,C=Wd({great:pt,greatLit:Et,gate:nt,gateLit:it,brazier:q,trees:{a:tt.slice(0,5),b:tt.slice(5)}}),O={town:[],harbour:[],stairs:[],castle:[],top:[],forest:[]},G=g2(M);L.add(G);for(let[P,Z,y,Y,ct,Tt]of[[-34,-44,46,9,"#2c2358",3],[36,-44,46,10,"#2c2358",8],[-26,-30,30,6,"#1d1842",5],[27,-30,32,6.4,"#1d1842",9]])W(Oo(y,Y,ct,Tt,{ppm:5,f:.03}),P,0,Z);let N={tR:{value:null},res:{value:new Vt(1,1)},wet:{value:0},t:{value:0},drops:{value:0}},D=un(Gs(192,192,{seed:3,cell:9,cols:["#15122a","#2b2644","#443d5e","#5f5777","#7d7491"]})),z=P=>(P.onBeforeCompile=Z=>{Object.assign(Z.uniforms,N),Z.vertexShader=Z.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWp = (modelMatrix * vec4(transformed, 1.)).xyz;`),Z.fragmentShader=Z.fragmentShader.replace("#include <common>",`#include <common>
      varying vec3 vWp; uniform sampler2D tR; uniform vec2 res; uniform float wet, t, drops;
      float hh(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); } float nn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(hh(i),hh(i+vec2(1,0)),f.x), mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x), f.y); }`).replace("#include <opaque_fragment>",x2)},P);z(D);let R=Ue(new Zt(74,9.4).rotateX(-Math.PI/2),D,{cast:!1});R.position.set(0,0,.3),L.add(R);let ht=Ue(new Zt(74,12).rotateX(-Math.PI/2),at,{cast:!1});ht.position.set(0,-.02,-10),L.add(ht);let ot=W(ge(74,1.4,.5,at),0,-1.28,5.1);for(let P=-30;P<=30;P+=3.1)W(ge(.34,.62,.34,at),P,.1,5.1);W(ge(62,.06,.06,et.beam,{cast:!1}),0,.56,5.1);let yt=Ac(80,{deep:"#0b1030",shallow:"#16204e",crest:"#4a5da6",ppm:14});yt.mesh.position.set(0,-1.05,45.2),b.add(yt.mesh),yt.u.fogColor.value.set("#1c1a48"),yt.u.fogDensity.value=.006;let wt="town",Jt=[],Dt=[],F={warm:na(["#8a2f14","#dd6a22","#ffb04a","#ffe9ac","#fffbe6"]),red:na(["#6d1220","#b62b2a","#ef5a35","#ffa55c","#ffe2ac"]),ice:na(["#1c4a86","#3f8fd0","#86d4ff","#d4f4ff","#ffffff"]),leaf:na(["#4a6a22","#8cb53a","#cfea6e","#f4ffb8","#ffffff"]),vio:na(["#3c2188","#7a4fd6","#b78cff","#e6d2ff","#ffffff"])},T=(P="warm",Z=1,y=1.2)=>{let Y=new bt(new Zt(12*ri*Z,20*ri*Z).translate(0,-10*ri*Z,0),new he({map:F[P],alphaTest:.5,side:ae,fog:!1,color:new At(y,y,y)}));return Y.renderOrder=2,Y},Q=(P,Z,y,Y={})=>{let ct={pos:P,col:new At(Z),power:y,range:Y.range??9,seed:Jt.length*2.3,halo:null,place:Y.place??wt};return Y.halo!==0&&(ct.halo=Oe(Z,Y.halo??2,.5),ct.halo.position.copy(P),L.add(ct.halo)),Jt.push(ct),ct},ut=(P,Z,y,Y="warm",ct=1.25,Tt=9)=>{let zt=T(Y,ct);zt.position.set(P,Z,y),zt.userData.sw=P*1.7,L.add(zt),Dt.push(zt),Q(Kn(P,Z-.35*ct,y+.35),Y==="red"?"#ff7a40":Y==="vio"?"#a87bff":"#ffb35a",Tt,{halo:1.9*ct})},vt=Nf(),dt=[],qt=()=>{L.add(rp(vt)),vt=Nf()},Rt=(P,Z,y={})=>{let Y=-6.4+(y.z??0),ct=sp(vt,P,Y,Z,y),Tt=ct.F+.03,zt=y.k??"warm";if(W(Ko(1.6,1.98,P),ct.door,.34,Tt).position.y+=.99,W(Ko(1.9,1.2,P+3),ct.win,1.5,Tt),W(new bt(new Zt(1.8,.7),new ue({map:op(y.cloth??"#5a3fa0"),side:ae,alphaTest:.5})),ct.door,2.02,Tt+.16),ct.y2)if(Math.round(Math.abs(P))%2)W(Ko(1.5,1.5,P,!0),P,ct.y2+1.12,ct.z2+.04);else for(let De of[-.25,.25])W(Ko(1.4,1.05,P+De*9),P+De*ct.w2,ct.y2+1.2,ct.z2+.03);Q(Kn(ct.win,1.5,Tt+.9),"#ff9d45",6,{halo:0,range:6}),ut(ct.win+1.4,2.5,Tt+.98,zt,1.3,8),ut(ct.door-1.05,2.5,Tt+.98,zt==="vio"?"warm":"vio",1.1,5),y.flag&&dt.push(Ff(L,P+Z/2+.1,0,ct.F+1.5,y.flag))};Rt(-23.2,6.6,{low:1,cloth:"#27506e",tile:"b"}),Rt(-16.2,6.2,{cloth:"#8a2f52",flag:"#5a3fa0"}),Rt(-9.2,6.6,{low:1,tile:"b",flag:"#8a2f52"}),Rt(10.2,6.6,{cloth:"#8a2f52",low:1,flag:"#5a3fa0"}),Rt(17.3,6.4,{cloth:"#27506e",tile:"b"}),Rt(24.3,6.8,{low:1}),qt();{for(let y of[-1,1])W(ge(.42,4.3,.42,Mt),.6+y*1.75,0,-5.2),W(ge(.62,.55,.62,St),.6+y*1.75,0,-5.2);W(ge(5.1,.34,.36,Mt),.6,3.25,-5.2),W(ge(.34,.55,.3,Mt),.6,3.58,-5.2),W(ge(5.7,.32,.5,Mt),.6,4.12,-5.2),W(ge(6.2,.24,.74,St),.6,4.42,-5.2);for(let y=0;y<9;y++)W(ge(4.2,.22*(y+1),.55,at),.6,0,-6.6-y*.52);for(let y of[-1,1])for(let[Y,ct]of[[-4.3,0],[-9.4,1.3]]){let Tt=new re;for(let[De,Te,We]of[[.62,.18,0],[.28,.72,.18],[.66,.14,.9],[.8,.16,1.42],[.42,.14,1.58]]){let Xt=ge(De,Te,De,at);Xt.position.y=We,Tt.add(Xt)}let zt=new bt(new Ee(.42,.38,.42),new he({color:new At(1.9,1.15,.5),fog:!1}));zt.position.y=1.23,Tt.add(zt),W(Tt,.6+y*2.75,ct,Y),Q(Kn(.6+y*2.75,ct+1.25,Y+.55),"#ffab50",ct?5:8,{halo:1.9})}}let Ot=new Set,Nt=new ue({color:"#c9a06a",emissive:"#6a4a34",emissiveIntensity:.5}),gt=(P,Z,y,Y,ct,Tt)=>{let zt=[];for(let Te=0;Te<=Tt;Te++){let We=Te/Tt,Xt=Fe(P,y,We),Xe=Fe(Z,Y,We)-Math.sin(Math.PI*We)*.75;if(zt.push(Kn(Xt,Xe,ct)),Te&&Te<Tt){let Ke=T(Te%3===0?"vio":Te%3===1?"warm":"red",.95,1.15);Ke.position.set(Xt,Xe,ct),Ke.userData.sw=Te,Dt.push(Ke),L.add(Ke);let je=Oe("#ff9d48",1.15,.32);je.userData.still=1,je.position.set(Xt,Xe-.25,ct+.05),L.add(je),Te%3===1&&Q(Kn(Xt,Xe-.3,ct+.4),"#ff9f4c",4.5,{halo:0,range:7})}}let De=new bt(new mc(new Lo(zt),48,.035,5),Nt);De.castShadow=!0,L.add(De);for(let[Te,[We,Xt]]of[[P,Z],[y,Y]].entries()){let Xe=`${We.toFixed(1)},${ct}`;if(Ot.has(Xe))continue;Ot.add(Xe);let Ke=new re,je=(Le,Ye,vn,xt,Yt,rn)=>{let on=ge(Le,Ye,vn,xt);on.position.set(Yt,rn,0),Ke.add(on)};je(.5,.4,.5,at,0,0),je(.2,Xt+.35,.2,et.beam,0,0),je(1.3,.13,.15,Mt,0,Xt-.06),je(.34,.12,.34,et.beam,0,Xt+.35),je(.14,.3,.14,Mt,0,Xt+.45);for(let Le of[-1,1])je(.07,.16,.2,Nt,Le*.5,Xt-.08);W(Ke,We,0,ct)}};for(let P of[[-15.4,4.4,-6,4.3,-2,8],[7,4.3,16.4,4.4,-2,8],[-27,4.3,-16.2,4.5,-2,8],[17.2,4.4,28,4.3,-2,8]])gt(...P);let Ct=(P,Z,y,Y=1,ct=!1)=>{let Tt=C.sakura(y,Y,ct);Tt.position.set(P,0,Z),L.add(Tt),O[wt].push([P,0,Z,Tt.userData.crown.h,Tt.userData.crown.r]),W(ms(1.3*y,.5),P,.03,Z+.1).rotation.x=-Math.PI/2};Ct(-3.25,-3.7,.8,1),Ct(4.35,-3.7,.8,-1);for(let[P,Z,y,Y]of[[-13,-11.4,1.35,1],[-20.2,-11.6,1.4,-1],[13.8,-11.4,1.35,-1],[21,-11.8,1.4,1],[-28.6,-4,1.1,-1],[29.4,-4,1.1,1]])Ct(P,Z,y,Y,Z<-8);for(let[P,Z,y]of[[-2.6,-3.6,1],[4.3,-3.6,2],[-11.9,-3.7,3],[12.7,-3.7,4]])W($n($o(y),1.8,1.1),P,0,Z);for(let[P,Z,y]of[[-6.2,-3.4,.72],[-5.6,-3.2,.5],[11.6,-3.4,.7],[18.4,-3.3,.75]])W(Bo(y),P,0,Z,y);for(let[P,Z]of[[7.1,-3.5],[-13.2,-3.4],[-12.6,-3.1]])W(Cc(),P,0,Z);W(ge(1.9,.12,.5,et.plank),9,.45,-3.2);for(let P of[-.75,.75])W(ge(.12,.45,.42,et.beam),9+P,0,-3.2);for(let P of[-24,-17.8,-11.6,-5.4,.8,7,13.2,19.4]){let Z=new bt(new Ee(.26,.26,.26),new he({color:new At(1.6,.95,.4),fog:!1}));W(Z,P,.85,5.1),W(ge(.42,.08,.42,at),P,.98,5.1),Q(Kn(P,.9,5.35),"#ffa84a",6,{halo:1.5,range:6})}for(let P=-26;P<27;P+=2.3)W($n(Jo(P|0),.9,.62,{shadow:!1}),P+X(),-.02,4.72);let Ht=new re,Bt=new re;[...L.children].filter(P=>P!==G).forEach(P=>Ht.add(P)),L.add(Ht),wt="harbour";let kt=L.children.length,Kt=jd({G:Bt,MM:et,cob:D,stoneM:at,red:Mt,ink:St,machiya:Rt,hang:ut,lamp:Q,strings:gt,grow:Ct,P:C,old:E,moonArt:A,small:p});qt(),[...L.children].slice(kt).forEach(P=>Bt.add(P)),L.add(Bt),wt="any";let ne=mp(),Pe=P=>Fc(A,P),$=(P,Z)=>{wt=P;let y=L.children.length,Y=new re,ct=Z(Y);return[...L.children].slice(y).forEach(Tt=>Y.add(Tt)),L.add(Y),wt="any",O[P]=ct.crowns??ct.st.crowns,[Y,ct]},[It,lt]=$("castle",P=>Xd({G:P,P:C,lamp:Q,cob:D,stoneM:at,stoneLamp:Zs,sky:Gc(ne,{moon:Pe,moonAt:[3,84],moonSize:100}),small:p})),[mt,Lt]=$("top",P=>ap({G:P,MM:et,P:C,sky:Gc(ne,{moon:Pe,moonAt:[-58,40],moonSize:30}),hang:ut,lamp:Q,red:Mt,ink:St,small:p})),Pt=Gc(ne,{turn:.5,moon:Pe,moonAt:[24,78],moonSize:88});L.add(Pt),x.localClippingEnabled=!0;let se=Kd({W:L,wetMat:z,stone:at,small:p,P:C});for(let P of se.lamps){let Z=P.place==="forest"?_s:Ae;Object.assign(Q(Kn(0,0,0),P.col,P.power,{halo:0,range:P.range,place:P.place}),{base:Kn(P.at[0]+(Z===Ae?Ae.px/2:0)+Z.x,P.at[1],P.at[2]),o:Z})}let qe={town:["#1c1a48",.01,.021],forest:["#141d44",.03,.038],stairs:["#1a2050",.016,.02],harbour:["#1f1d52",.0055,.012],castle:["#1f1d52",.0035,.01],top:["#2a2460",.0042,.01]},bn={town:[[1.5,5.3,11.6,.5,1.25,0,32],[1,6,13.4,.2,1.5,0,41]],forest:[[.7,6.3,12.6,0,.9,0,30],[.6,7.2,14.6,0,1.3,0,40]],stairs:[[-3.5,6.3,10.3,.95,.9,0,30],[-3.1,7,12.4,.5,1.1,0,40]]},Ie=[[-26,8,60,20.5,15,-6,39],[-12,9,88,22,12,-6,50]],On={wide:[[-17,13.5,38,16,6.4,-22,36],[-8,13,36,25,9,-30,62]],pier:[[9.6,5.5,11.6,9.1,1,.1,30],[9.4,6.4,14.4,9.1,1.25,0,39]],near:[[.6,2.1,17.5,.5,9.1,-12,52],[.2,2.4,21,.4,10.4,-12,58]],reveal:[[0,9,47,0,16.5,-20,42],[0,8,60,0,12,-20,56]],top:[[1.5,5,9,1.3,.7,-12,46],[-.3,5.4,11.4,-.4,-.9,-12,56]]},Rn=11.9,Js=[2.2,4.4],Ni=[2.6,7],_i={castle:[[0,[[0,1.75,8.4,0,1.75,-4,40],[0,1.75,11.4,0,1.9,-4,48]]],[.78,[[0,1.05,5.6,0,1.5,-4,40],[0,1.05,7.4,0,1.7,-4,48]]],[2.1,[[.5,1.25,6.3,0,1.75,-6,42],[.3,1.25,8.4,0,2,-6,50]]],[3.6,[[0,2.1,8.2,0,2.9,-12,42],[0,2.3,10.8,0,3.3,-12,54]]],[5.6,[[0,2.5,3.2,0,3.1,-12,40],[0,2.7,5,0,3.4,-12,52]]],[7.2,[[5,8.5,6.5,.8,12,-30,46],[3,8.5,9,.8,12.5,-30,58]]],[8.9,[[16.5,25,3,.8,25,-37,44],[12,25,9,1,25,-37,56]]],[10.5,[[11.5,41,-8,1,38,-37,38],[8.5,41,-3,1,38,-37,50]]],[Rn,[[2,39.4,-24,1.2,38.6,-37,32],[2,39.4,-22,1.2,38.6,-37,42]]]],top:[[Rn,[[-1.1,2.2,9.6,-1.1,2.1,-8,40],[-1.1,2.4,11.5,-1.1,2.3,-8,52]]],[14.2,[[-.6,3.3,7.6,-.8,1.7,-12,44],[-.9,3.4,9.4,-.9,1.8,-12,56]]],[16.4,[[2.4,3.6,-3.4,.8,-9,-60,52],[.6,3.6,-3.4,0,-8,-60,64]]],[18.6,[[1,4.2,-5.4,-2,-9,-72,54],[0,4.4,-5.4,-1,-8,-72,66]]],[22.6,"end"]]},Jr=22.8,le=null,Ks=!1,js=(P,Z)=>{let y=_i[H]??_i.top,Y=1;for(;Y<y.length-1&&P>y[Y][0];)Y++;let ct=Ye=>Math.max(0,Math.min(y.length-1,Ye)),Tt=Ye=>{let vn=y[ct(Ye)][1];return vn===null?le.from:vn==="end"?On.top[Z]:vn[Z]},zt=Ye=>y[ct(Ye)][0],De=Tt(Y-1),Te=Tt(Y),We=Tt(Y-2),Xt=Tt(Y+1),Xe=zt(Y)-zt(Y-1),Ke=Ui((P-zt(Y-1))/Xe),je=Ke*Ke,Le=je*Ke;return De.map((Ye,vn)=>{let xt=Y===1?0:(Te[vn]-We[vn])/(zt(Y)-zt(Y-2))*Xe,Yt=Y===y.length-1?0:(Xt[vn]-Ye)/(zt(Y+1)-zt(Y-1))*Xe;return(2*Le-3*je+1)*Ye+(Le-2*je+Ke)*xt+(3*je-2*Le)*Te[vn]+(Le-je)*Yt})},ia=[[1,4.6,19.5,0,3.1,-1,32],[.6,5.2,29.5,0,3.6,-1,45]],li=1,Kr="",xn="wide",kn=null,Fi=1,Bi=0,I=!1,J=!1,H="town",rt=[0,0],j=[0,0],_t=!1,Ft=[-3.6,-2.1,-.7,1.9,3.3,4.8],jt=[3.4,5.2,7,9,12.4,14.4],Wt=P=>H==="stairs"?Oc(P):0,ce=[],pe=new ye,Qt=(P,Z)=>{for(let y of ce)y.parent.visible&&(y.userData.l.forEach(([Y,ct,Tt,zt,De],Te)=>{let We=Math.sin(P*1.5+De)*Z,Xt=Math.cos(We)*zt,Xe=Math.sin(We)*zt;pe.set(Xt,-Xe,0,Y,Xe,Xt,0,ct,0,0,zt,Tt,0,0,0,1),y.setMatrixAt(Te,pe)}),y.instanceMatrix.needsUpdate=!0)},Se=[...Dt,R,ht,ot,yt.mesh,G];for(let P of[Ht,Bt,It,mt])kc(P,Se),Yo(P,Se),Ld(P);for(let P of[Ht,Bt]){let Z=Jt.filter(Y=>Y.halo?.isSprite&&Y.halo.parent===P),y=P.children.filter(Y=>Y.isSprite&&Y.userData.still);Zo(P,[...Z.map(Y=>Y.halo),...y]).forEach((Y,ct)=>{Z[ct]&&(Z[ct].halo=Y)})}{let P=new Map;for(let Z of Dt){if(![Ht,Bt,It,mt].includes(Z.parent))continue;let y=Z.parent.uuid+Z.material.map.uuid,Y=P.get(y)??{g:Z.parent,l:[]};Y.l.push(Z),P.set(y,Y)}for(let{g:Z,l:y}of P.values()){let Y=new ai(new Zt(12*ri,20*ri).translate(0,-10*ri,0),y[0].material,y.length);Y.frustumCulled=!1,Y.renderOrder=2,Y.userData.l=y.map(ct=>[ct.position.x,ct.position.y,ct.position.z,ct.geometry.parameters.width/(12*ri),ct.userData.sw]),Z.add(Y),ce.push(Y);for(let ct of y)ct.removeFromParent(),Dt.splice(Dt.indexOf(ct),1)}}let[ke,Be]=v.frame,Cn=Object.fromEntries(v.rows.map((P,Z)=>[P,Z])),Re={idle:6.5,look:3.4},ee={beam:.95,winky:.74,nova:.7,shades:.98,locked:.6,zen:.82},Hn=17,$t=Wc.map((P,Z)=>{let y=te(S[Z]);y.repeat.set(1/8,1/v.rows.length);let Y=new re,ct=new re,Tt=$n(y,ke*ri,Be*ri,{ay:v.foot[1]/Be});ko(Tt.material,{dy:1/(Be*v.rows.length)}),ct.add(Tt);let zt=new bt(new Ee(.38,.05,.05),new ue({color:"#8f5a34"})),De=T(P.id==="locked"?"ice":P.id==="shades"?"leaf":P.id==="zen"||P.id==="winky"?"red":"warm",.95,1.35),Te=new re;Te.add(zt,De),ct.add(Te),Y.add(ct),L.add(Y);let We=ms(.75,.62);L.add(We);let Xt=Z?-13.5+Z*5.4+(Z>2?.4:0):-14.4,Xe=Q(Kn(0,0,0),P.col,19,{halo:2.5,range:8.5}),Ke=1;return Xe.own=Z,Xe.place="any",{c:P,g:Y,body:ct,fig:Tt,n:je=>v.n?.[je]?.[P.n.toLowerCase()]??8,t:y,arm:Te,pole:zt,L:De,sh:We,q:Xe,hooks:v.hooks[P.n.toLowerCase()],lx:1,ly:1,sw:0,x:Xt,x0:Xt,z:P.z,dir:Ke,face:Ke,pause:Z*.7,act:0,foe:null,t0:Z*1.3,step:Z*.21,mood:"idle",since:0,vx:0}});function sn(P,Z,y){P.t.offset.set(y%8/8,1-(Cn[Z]+(y>>3)+1)/v.rows.length);let Y=P.hooks[Z][y];P.pole.visible=!1,P.lx=Y[0]*ri,P.ly=Y[1]*ri,P.L.position.set(P.lx,P.ly,.08)}let Oi=dp($t);L.add(Oi.G);let Je=[[-10.7,-1.7],[-5.1,.9],[.9,-2.2],[6.2,.8],[11.9,-1.5],[_s.x+9,-1.1],[_s.x+19,-2.4]].map(([P,Z],y)=>{let Y=y%3,ct=te(w),Tt=te(U);for(let Xe of[ct,Tt])Xe.repeat.set(1/12,1/3);let zt=$n(ct,80*ri,80*ri,{ay:6/80}),De=new re;zt.material.emissiveMap=ct,zt.material.emissive.set("#8f86ff"),zt.material.emissiveIntensity=.16,ko(zt.material,{hi:1.15,dx:1/960,dy:1/240}),De.add(zt);let Te=new bt(zt.geometry,new he({map:Tt,blending:an,transparent:!0,depthWrite:!1,fog:!1,color:new At(1.1,1.1,1.1)})),We=Oe(["#5fd0ff","#8f9cff","#ffb648"][Y],[1.5,1.1,1.7][Y],.42);Te.position.z=.02,We.position.set([.52,.55,0][Y],[.86,1,1.35][Y],.1),De.add(Te,We),De.position.set(P,0,Z),L.add(De);let Xt=ms(.7,.55);return L.add(Xt),{g:De,t:ct,e:Tt,y:Y,face:1,sh:Xt,q:Q(Kn(P,.9,Z+.6),["#6ad4ff","#a6b2ff","#ffbe5c"][Y],3,{halo:0,range:3.4,place:y>4?"forest":"town"}),x:P,z:Z,i:y,gone:0,k:1,place:y>4?"forest":"town"}}),He={v:0,want:0},Gt={x:$t[0].x+1,y:0},fn=[],Mi=hn(p?90:150,(P,Z,y)=>{let Y=fn[P];if(!Y||Y.n<=0){y.a=0,y.y=-9;return}y.x=Y.x,y.y=Y.y,y.z=Y.z,y.a=Math.min(1,Y.n*1.6),y.s=.24,[y.r,y.g,y.b]=Y.c});b.add(Mi);let dn=hn(p?14:40,(P,Z,y)=>{let Y=B(P,1),ct=B(P,2),Tt=B(P,3),zt=Z*(.35+ct*.3)+Y*40;y.x=Gt.x+((Y*30-zt*.9)%30+30)%30-15+Math.sin(Z*1.4+P)*.25,y.y=Gt.y+6-(zt*.55+Tt*6)%6.4,y.z=-4+Tt*9,y.s=.13+.08*Math.abs(Math.sin(Z*2.6+P)),y.a=(1-He.v*.7)*(H==="forest"?.3:H==="castle"&&le||H==="top"&&y.z>2.4?0:.8),[y.r,y.g,y.b]=B(P,5)>.5?[.92,.46,.64]:[.98,.68,.8]},{blend:Ti});b.add(dn);let zn=Vd(p?90:320,{near:()=>{let P=b.userData.e>.01?60:H==="castle"?40:17;if(H==="forest")return[];if(H!=="stairs")return O[H].filter(Y=>Math.abs(Y[0]-Gt.x)<P);let Z=Math.floor((Gt.x-Ae.x)/Ae.px),y=[];for(let Y=Z-1;Y<Z+3;Y++)for(let ct of se.S.crowns){let Tt=ct[0]+Ae.x+Y*Ae.px;Math.abs(Tt-Gt.x)<P&&y.push([Tt,ct[1]+Y*Ae.py,ct[2],ct[3],ct[4]])}return y},amount:()=>1-He.v*.6,floor:(P,Z)=>H==="stairs"?Oc(P)+(Math.abs(Z)<2?0:Jn(P-Ae.x-Ae.px/2,Z,Ae.px)):H==="harbour"?0:H==="top"?-12:0});b.add(zn);let yi=Id(p?260:1100,[-17,0,-7,17,10,9],{color:"#a9bdf0",opacity:.3,speed:17,len:.62});b.add(yi);let jr=hn(p?90:170,(P,Z,y)=>{let Y=Z/(.42+B(P,4)*.2)+B(P,9)*7,ct=Math.floor(Y),Tt=Y%1;y.x=Gt.x+(B(ct,P,1)-.5)*26+(B(ct,P,3)-.5)*Tt*.3;let zt=H==="stairs";y.z=zt?-1.8+B(ct,P,2)*3.6:-3.8+B(ct,P,2)*8.6,y.y=(zt?Ae.rise*Math.floor((y.x-Ae.x)/Ae.run):0)+.03+Math.sin(Tt*Math.PI)*.14,y.a=(1-Tt)*He.v,y.s=.13,y.r=.5,y.g=.62,y.b=.95});b.add(jr);let Es=hn(p?26:44,(P,Z,y)=>{let Y=B(P,21),ct=B(P,22),Tt=B(P,23);y.x=Gt.x+((Y*30-Gt.x+Math.sin(Z*.3+P)*1.2)%30+30)%30-15,y.y=.5+ct*2.6+Math.sin(Z*.7+P*2)*.3,y.z=-6+Tt*8.5,y.s=.16,y.a=Math.max(0,Math.sin(Z*(1+ct)+P*1.7))*1.5*(1-He.v),y.r=.95,y.g=1,y.b=.42});Es.visible=!1,b.add(Es);let kf=new vc("#7f8ee0","#2c2350",1.15),qn=new yc("#9db4ff",.95);L.add(kf,qn,qn.target),qn.castShadow=!0,qn.shadow.mapSize.setScalar(p?768:2048),qn.shadow.bias=-6e-4,qn.shadow.normalBias=.05,qn.shadow.radius=2.4,Object.assign(qn.shadow.camera,{left:-17,right:17,top:14,bottom:-12,near:2,far:60});let Qr=Array.from({length:p?4:9},()=>{let P=new Mc("#fff",0,9,1.7);return L.add(P),P}),sa=new Tn(4,4,{type:Ii}),ws=Kn(0,0,0),Xc=Kn(0,0,0),Qs=Kn(0,0,0),hi=()=>r?.matches,to=.016,qc=1,Ss=1,Ts=1,tr=1,er=!1,gp=0,eo=0,In=0,ns=0,ra=0,Yc=0,Hi=0,Hf=!1,no=0,nr=!1;function oa(){let P=()=>{for(let Tt of[dn,zn,jr,Mi,Es])Tt.material.uniforms.scale.value=i.height/810},Z=i.parentElement.getBoundingClientRect();Ss=Math.max(2,Z.width),Ts=Math.max(2,Z.height),er=Ss/Ts<.9;let y=Math.min(devicePixelRatio||1,p?1.25:1.5)*tr,Y=Math.round(Ss*y),ct=Math.round(Ts*y);x.setPixelRatio(1),x.setSize(Y,ct,!1),K.size(Y,ct),sa.setSize(Y>>1,ct>>1),N.res.value.set(Y,ct),V.aspect=Ss/Ts,P()}function xp(P,Z,y){Z.gone=y,Hi=1;let Y=new At(P.c.col);for(let ct=0;ct<60;ct++)fn.unshift({x:Z.x+(X()-.5)*.8,y:Wt(Z.x)+.2+X()*1.35,z:Z.z+.1,vx:P.dir*(.4+X()*1.8),vy:.2+X()*1.2,n:.5+X()*.7,c:X()>.5?[Y.r*1.3,Y.g*1.3,Y.b*1.3]:[.32,.22,.75]});fn.length=Math.min(fn.length,p?90:150),a(P.c,H)}function vp(P,Z){for(let y=0;y<16+14*Z;y++)fn.unshift({x:P.x+(X()-.5)*1.1,y:Wt(P.x)+.05,z:P.z+.15,vx:(X()-.5)*4.6*Z**.5,vy:.3+X()*1.1*Z,n:.35+X()*.5,c:X()>.5?[.62,.5,.42]:[.38,.32,.5]});fn.length=Math.min(fn.length,p?90:150)}function _p(P,Z){if(H==="stairs"){Object.assign(P,{act:4,since:0,hit:0,foe:null,turn:0,look:0,vx:0}),d(P.c,0);return}let y=Je.filter(Y=>Y.place===H&&!Y.gone&&Y.k>.9&&!$t.some(ct=>ct.foe===Y)&&Y.x>P.x+1.3&&Y.x<P.x+6.5).sort((Y,ct)=>Y.x-ct.x)[0];y||(y=Je.filter(Y=>Y.place===H&&!$t.some(ct=>ct.foe===Y)).sort((Y,ct)=>!!ct.gone-!!Y.gone||Y.x-ct.x)[0],y.x=P.x+4.4,y.z=.1,y.gone=0,y.k=.3),P.turn=P.look=0,P.dir=1,P.act=1,P.foe=y,y.seen=Z}let io=0,aa=0;function zf(P){P.x=-12;let Z=0;for(let y of Je)y.place==="town"&&(Object.assign(y,{x:P.x+7+Z*8,z:[-1.5,.6,-.6][Z%3],gone:Z>2?1:0,k:1,seen:0}),Z++)}let ca=()=>H==="harbour"||H==="castle"||H==="top",Vf=()=>H==="castle"?Fn:H==="top"?An:$e,is=0;function Mp(P,Z){is=Math.max(0,is-Z);for(let y of $t){let Y=$t[In]===y,ct=!la&&(H==="town"&&!J||Y||_t);if(y.g.visible!==ct&&(y.g.visible=y.sh.visible=ct),ct||(y.q.off=!0),!ct){y.q.halo.visible=!1;continue}let Tt=0;y.since+=Z;let zt=le&&Y?H==="castle"?Ui((le.t-Ni[0])/(Ni[1]-Ni[0])):H==="top"?Ui((le.t-Rn)/2.1):0:0,De=zt>0&&(H==="castle"||zt<1);if(zt>0){let Le=H==="castle"?zt*(.55+.45*zt):1-(1-zt)**1.7;if(y.act=0,H==="castle"){let Ye=le.t-Ni[0],vn=Ye-.3*(1-Math.exp(-Ye/.3));y.gone=vn*2.75,y.z=Xo[1]-y.gone,y.x=Fn}else y.z=Fe(5.4,jo[1],Le),y.gone=5.4-y.z}let Te=Le=>{y.mood!==Le&&(y.mood=Le,y.since=0)};if(!y.act&&y.want>0&&(y.want--,_p(y,P)),y.act===1){let Le=y.foe,Ye=Le.x-1.25-y.x;Ye<.06?(y.act=2,y.since=0,y.from=y.x,y.at=Le.x,y.swung=0):(Tt=Math.min(Ye/Math.max(Z,.001),4.6),y.z+=(Le.z+.5-y.z)*Math.min(1,Z*7))}else if(y.act===2){let Le=y.since*Hn;y.x=y.from+2.3*(1-(1-Ui((Le-5.3)/2.6))**2.4),y.vx=0,Le>5.3&&!y.swung&&(y.swung=1,Hi=.7,c(y.c)),Le>10.4&&!y.foe.gone&&xp(y,y.foe,P),y.since>16/Hn&&(y.act=0,y.foe=null,y.swung=0,y.pause=.12,Te("idle"))}else if(y.act===4)y.since>nn&&!y.hit&&(y.hit=1,Hi=Math.max(Hi,1.8),vp(y,1.6),d(y.c,1)),y.since>bs&&(y.act=0,y.pause=.6,y.hit=0,Te("idle"));else{let Le=_t?null:Je.find(Ye=>Ye.place===H&&!Ye.gone&&Ye.k>.9&&!$t.some(vn=>vn.foe===Ye)&&Ye.x-y.x>.6&&Ye.x-y.x<4.6);Le&&y.pause<=0&&!hi()?(y.act=1,y.foe=Le,Le.seen=P):y.pause>0?(y.pause-=Z,y.pause<=0&&(y.look=y.turn=0)):ca()?y.dir=1:!hi()&&H==="stairs"?Tt=.82:!hi()&&H==="forest"?(Tt=ee[y.c.id]*1.08,y.z+=(Xr(y.x-_s.x)+.1-y.z)*Math.min(1,Z*1.6)):hi()||(Tt=J?ee[y.c.id]:0,J&&y.x>14.5&&(aa=1,io>.97&&(zf(y),Gt.x=y.x+.9,aa=0)),y.z+=(y.c.z-y.z)*Z)}y.vx+=(Tt-y.vx)*Math.min(1,Z*9),y.act!==2&&y.act!==4&&(y.x+=(Math.abs(Tt)<.01&&Math.abs(y.vx)<.08?0:y.vx)*Z);let We=Math.abs(y.vx),Xt=y.act===1&&We>1.7;if(y.step+=We*Z/(Xt?1.95:v.stride[y.c.n.toLowerCase()]),De)sn(y,"away",Math.floor(y.gone/2.05*8)%8);else if(le&&Y&&H==="castle"&&le.t>Ni[0]-.3)sn(y,"turn",le.t>Ni[0]-.1?3:2);else if(y.act===2)sn(y,"attack",Math.min(15,Math.floor(y.since*Hn)));else if(y.act===4)sn(y,"power",fp(y.since));else if(H==="stairs"){let Le=(y.x-Ae.x)/(2*Ae.run);sn(y,"climb",Math.floor((Le-Math.floor(Le))*y.n("climb")))}else We>.12?sn(y,Xt?"run":"walk",Math.floor((y.step%1+1)%1*y.n(Xt?"run":"walk"))):is>0&&y===$t[In]?sn(y,"turn",is>3.7?2:is>3.45?3:is>.5?4:is>.25?3:2):H==="top"&&!_t?sn(y,"turn",4):Of&&y===$t[In]?sn(y,"talk",Math.floor(P*6)%8):(y.turn||y.look)&&y.pause>0?sn(y,"look",Math.min(7,Math.floor((2.35-y.pause)*Re.look))):sn(y,"idle",Math.floor((P+y.t0)*Re.idle)%8);y.face+=(y.dir-y.face)*Math.min(1,Z*13);let Xe=H!=="harbour"||I||_t;y.L.visible=!0,y.L.material.color.setScalar(Xe?1.35:.22),y.q.off=!Xe,y.body.scale.x=Math.abs(y.face)<.18?.18*Math.sign(y.dir):y.face;let Ke=Wt(y.x),je=H==="stairs"?.06:0;y.gy=Ke,y.g.position.set(y.x,Ke+je+0,y.z),y.body.rotation.z=0,y.sh.position.set(y.x,Ke+(H==="stairs"?.1:.035),y.z+.05),y.sh.visible=H!=="stairs",y.sw+=(-y.vx*y.dir*.16+Math.sin(P*2.3+y.t0)*.07+(We>.12?Math.sin(y.step*Math.PI*4)*.13:0)-y.sw)*Math.min(1,Z*7),y.L.rotation.z=y.sw,y.q.pos.x+=(y.x+y.dir*y.lx-y.q.pos.x)*Math.min(1,Z*16),y.q.pos.y=Ke+y.ly-.32,y.q.pos.z=y.z+.55,Math.abs(y.q.pos.x-y.x)>3&&(y.q.pos.x=y.x),y.q.halo.position.set(y.x+y.face*y.lx,Ke+y.ly-.34,y.z+.12),y.q.halo.visible=Xe}{let y=$t.find(Y=>Y.act===4&&Y.g.visible)||$t.find(Y=>Y.act===2&&Y.g.visible&&Y.since>5.2/Hn);Oi.draw(y,y&&(y.act===4?"power":"attack"),y&&(y.act===4?y.since:(y.since*Hn-5.2)/10.8),P,y&&y.gy)}for(let y of Je){if(y.place!==H||_t||la){y.g.visible=y.sh.visible=!1,y.q.off=!0;continue}if(H==="forest")(y.gone&&P>y.gone+2.5||y.x<Gt.x-13)&&(y.x=Math.max(Gt.x+12,...Je.filter(ct=>ct!==y&&ct.place==="forest").map(ct=>ct.x+7))+X()*6,y.z=X()>.5?-1.05:-.5,y.gone=0,y.k=1,y.seen=0);else if(!J&&y.gone&&P>y.gone+5){let ct=Tt=>Math.min(...$t.filter(zt=>zt.g.visible).map(zt=>Math.abs(zt.x-Tt)),...Je.filter(zt=>zt!==y&&!zt.gone&&zt.place==="town").map(zt=>Math.abs(zt.x-Tt)));y.x=[-11.5,-6.4,-1.2,3.8,8.9,14].sort((Tt,zt)=>ct(zt)-ct(Tt))[0]+(X()-.5),y.z=[-1.9,.9,-.6][Math.floor(X()*3)],y.gone=0,y.k=0,y.seen=0}y.k=y.gone?0:Math.min(1,y.k+Z*.8),y.g.visible=y.sh.visible=!y.gone;let Y=y.seen&&!y.gone&&P-y.seen<2?Math.sin(P*46)*.035:0;y.g.position.set(y.x+Y,(1-y.k)*-1.7,y.z),y.sh.position.set(y.x,.03,y.z+.05);{let ct=y.seen&&!y.gone,Tt=ct?8+Math.floor(P*9)%4:Math.floor(P*6+y.i*2.7)%8,zt=$t[In];(ct||y.gone===0&&Math.abs(zt.x-y.x)>1)&&(y.face=ct?Math.sign(zt.x-y.x)||1:y.i%2?-1:1),y.g.scale.x=y.face;for(let De of[y.t,y.e])De.offset.set(Tt/12,1-(y.y+1)/3)}y.q.pos.set(y.x+y.face*.5,.9,y.z+.6),y.q.off=!!y.gone||y.k<.8}for(let y of fn)y.n-=Z,y.x+=y.vx*Z,y.y+=y.vy*Z,y.vx*=1-Z*1.4}let Zc=[R,ht,ot,yt.mesh,yi,jr,dn,zn,Mi,Es,...se.noMirror];function yp(){let P=Zc.map(y=>y.visible),Z=qn.shadow.intensity;Zc.forEach(y=>{y.visible=!1}),L.scale.y=-1,qn.shadow.intensity=0,N.tR.value=null,x.shadowMap.needsUpdate=!1,x.setRenderTarget(sa),x.clear(),x.render(b,V),L.scale.y=1,L.updateMatrixWorld(!0),qn.shadow.intensity=Z,Zc.forEach((y,Y)=>{y.visible=P[Y]}),N.tR.value=sa.texture}let so=null,fi=0,la=/[?&]bare\b/.test(location.search),$c=ca,bp=()=>$c()&&fi<.3&&!(le&&(H==="castle"?le.t<6.4:le.t<15))&&(le||xn!=="pier"&&xn!=="near"&&xn!=="top");function Gf(P){let Z=eo?(P-eo)/1e3:.016,y=Math.min(.1,Z),Y=gp+=y,ct=$t[In],Tt=hi();eo=P,le&&H==="castle"&&le.t>=Rn&&Ep();{let xt=le?le.t:99;if(lt.st.film=!!le,le&&H==="castle"){let Yt=Ui((xt-Js[0])/(Js[1]-Js[0]));lt.st.door=Yt*Yt*(3-2*Yt)}Lt.st.lv=Ui((xt-13.6)/4.2),le&&xt<15.2&&(Lt.st.fire=0)}He.v=Tt?He.want:He.v+Ui(He.want-He.v,-y*.5,y*.3),no=Tt?He.want:Ui(no+(He.want?y*.4:-y*.5)),Mp(Y,Tt?0:y),io=Ui(io+(aa?y/.5:-y/.6)),Gt.x+=(($c()?H==="harbour"?$e+8.4:Vf():_t?.6:ct.x+ct.dir*.9)-Gt.x)*(Tt?1:1-Math.exp(-y*(ct.act===2?4.2:ct.act===1?2.6:1.7))),Hi=Math.max(0,Hi-y*4),Gt.y+=(Wt(Gt.x)-Gt.y)*(Tt||Math.abs(Wt(Gt.x)-Gt.y)>4?1:1-Math.exp(-y*6));let zt=er?1:0,De=ca(),Te=De?On[xn][zt]:(_t?ia:bn[H])[zt],We=De?0:Gt.y,Xt={p:[Te[0],Te[1]+We,Te[2]],l:[Te[3],Te[4]+We,Te[5]],fov:Te[6]},Xe=H!=="town",Ke=()=>(X()-.5)*.07*Hi;if(H==="stairs"&&Bi>0){!Tt&&!Ks&&(Bi=Math.max(0,Bi-Math.min(.12,Z)/3.7));let xt=Ui(Bi/.84),Yt=Tt?0:xt*xt*(3-2*xt),rn=Ie[zt];Xt.p=Xt.p.map((on,pn)=>Fe(on,rn[pn]+(pn===1?Gt.y:0),Yt)),Xt.l=Xt.l.map((on,pn)=>Fe(on,rn[3+pn]+(pn===1?Gt.y:0),Yt)),Xt.fov=Fe(Xt.fov,rn[6],Yt),b.userData.e=Yt}else b.userData.e=0;if(De&&kn){Fi=Math.min(1,Fi+y/(H==="castle"?4:2.3));let xt=Fi*Fi*(3-2*Fi);Xt.p=Xt.p.map((Yt,rn)=>Fe(kn[rn],Yt,xt)),Xt.l=Xt.l.map((Yt,rn)=>Fe(kn[3+rn],Yt,xt)),Xt.fov=Fe(kn[6],Xt.fov,xt),Fi>=1&&(kn=null)}let je=De?Vf():Gt.x;if(le){Ks||(le.t+=y);let xt=js(le.t,zt);Xt.p=xt.slice(0,3),Xt.l=xt.slice(3,6),Xt.fov=xt[6],le.t>=Jr&&(le=null,kn=null,f(!1))}if(so&&(Xt.p=so.slice(0,3),Xt.l=so.slice(3,6),Xt.fov=so[6]),Xt.now=[...Xt.p,...Xt.l,Xt.fov],b.userData.now=Xt.now,!Tt&&!le?(fi+=((ct.act===4&&ct.since<bs-.35&&!_t?1:0)-fi)*(1-Math.exp(-y*(ct.act===4?5.5:2.6))),fi<.002&&(fi=0)):fi=0,fi){let xt=ct.act===4?ct.since:bs,Yt=xt<nn?xt/nn:1+Math.min(.5,(xt-nn)*.3),rn=fi*fi*(3-2*fi),on=ct.x-je,pn=Wt(ct.x),Vn=er?11.6:9.2,ir=[on+Math.sin(xt*1.1)*.5,pn+1.7-Yt*.45,ct.z+Vn-Yt*1.8,on,pn+1.75,ct.z-3,er?46:38];Xt.p=Xt.p.map((Kc,jc)=>Fe(Kc,ir[jc],rn)),Xt.l=Xt.l.map((Kc,jc)=>Fe(Kc,ir[3+jc],rn)),Xt.fov=Fe(Xt.fov,ir[6],rn)}let Le=le?.04:.25*(1-fi);ws.set(je+Xt.p[0]+Math.sin(Y*.23)*Le,Xt.p[1]+Math.sin(Y*.31)*.08,Xt.p[2]),Xc.set(je+Xt.l[0]+Ke(),Xt.l[1]+Ke(),Xt.l[2]);let Ye=Tt?1:1-Math.exp(-y*3.2);rt[0]+=(j[0]-rt[0])*Ye,rt[1]+=(j[1]-rt[1])*Ye,V.fov=Xt.fov,V.position.copy(ws),V.lookAt(Xc),V.setViewOffset(Ss,Ts,-rt[0]*Ss,rt[1]*Ts,Ss,Ts),V.updateMatrixWorld(),V.getWorldDirection(Qs);{let xt=Math.atan2(-Qs.x,-Qs.z),Yt=Math.cos(xt),rn=Math.sin(xt);b.userData.yaw=xt;let on=H==="harbour"&&xn==="wide"?1.55:H==="castle"&&xn==="reveal"&&!le?1.35:1;li=Tt||Math.abs(on-li)<.01||Kr!==H?on:li+(on-li)*(1-Math.exp(-y*2.6)),Kr=H;let pn=li;Kt.big(pn);for(let Vn of $t){Vn.g.rotation.y=xt,Vn.g.scale.setScalar(pn);let ir=Vn.face*Vn.lx*pn;pn>1&&(Vn.q.halo.position.y=Vn.gy+(Vn.ly-.34)*pn),Vn.q.halo.position.x=Vn.x+ir*Yt+.12*rn,Vn.q.halo.position.z=Vn.z-ir*rn+.12*Yt}for(let Vn of Je)Vn.g.rotation.y=xt}G.position.x=Xe?Gt.x-5:-4.4+Gt.x*.9,G.position.y=G.userData.y+Gt.y,G.position.z=-60,G.scale.setScalar(1),G.material.color.setScalar(Fe(1.12,.72,He.v)),b.fog.color.set(qe[H][0]),b.fog.density=Fe(qe[H][1],qe[H][2],He.v),kf.intensity=Fe(.82,.7,He.v)*(H==="castle"?1.35:H==="forest"?1.75:H==="stairs"?1.35:1),qn.position.set(Gt.x-9,17+Gt.y,13),qn.target.position.set(Gt.x,Gt.y,-1),qn.intensity=Fe(.85,.5,He.v)*(H==="forest"||H==="stairs"?1.5:1);for(let xt of Dt)xt.rotation.z=Math.sin(Y*1.5+xt.userData.sw)*Fe(.05,.13,He.v);Qt(Y,Fe(.05,.13,He.v)),Af.value=Tt?0:Y;{let xt=b.userData.e,Yt=H==="stairs"&&xt>.01;se.S.summit.visible=Yt,se.S.clip.constant=Yt?Ae.x+33.2:1e6,Pt.visible=H==="stairs",Pt.visible&&Pt.userData.follow(V,Fe(16,5,xt)),Yt&&(b.fog.density*=Fe(1,.3,xt)),zn.userData.big=dn.material.uniforms.scale.value=i.height/810,zn.material.uniforms.scale.value=i.height/810*(1+xt*1.5+(H==="castle"&&xn==="reveal"?.7:0))}G.visible=H==="town"||H==="forest",H==="harbour"?Kt.update(Y,Tt?0:y,V,Jt.filter(xt=>xt.place==="harbour").slice(0,3)):H==="castle"?lt.update(Y,Tt?0:y,V):H==="top"&&(Lt.st.scale=i.height/810,Lt.update(Y,V,Tt?0:y)),V.getWorldDirection(Qs);{let xt=b.userData.e,Yt=bp();Object.assign(K.lens,{focus:Yt?46:Fe(Math.max(3,Kn(ct.x,Gt.y+1,ct.z).sub(ws).dot(Qs)),74,xt),aper:Yt?40:H==="top"?26:H==="castle"?30:Fe(105,34,xt),maxCoc:9,tilt:Yt?1.2:H==="top"||H==="castle"?1.4:Fe(6,1.2,xt),tiltC:(er?.42:.4)+rt[1],tiltW:Fe(.17,.4,xt)})}if(Object.assign(K.look,{bloom:.42,expo:1.2+(le?2.6*Math.exp(-Math.abs(le.t-Rn)*(le.t<Rn?5:2.4)):0),vig:.6,sat:1.1,fade:io}),Xe&&!$c()){let xt=H==="forest"?_s:Ae,Yt=H==="forest"?se.F:se.S,rn=Math.round((Gt.x-xt.x-(H==="stairs"?xt.px/2:0))/xt.px);Yt.tiles.forEach((on,pn)=>on.position.set(xt.x+(H==="stairs"?xt.px/2:0)+(rn+pn-1)*xt.px,(rn+pn-1)*xt.py,0));for(let on of Jt)if(on.base&&on.o===xt){let pn=Math.round((Gt.x-on.base.x)/xt.px);on.pos.set(on.base.x+pn*xt.px,on.base.y+pn*xt.py,on.base.z)}}for(let xt of Jt){if(xt.f=Tt?1:Xs(Y*.6,xt.seed),xt.own!==void 0){let Yt=$t[xt.own],rn=Yt.act===4?Yt.since<nn?1+Yt.since*1.4:1+3.4*Math.exp(-(Yt.since-nn)*2.2):1;xt.f*=rn,xt.col.set(Yt.act===4&&Yt.since>.12&&Yt.since<bs-.3?up[Yt.c.id]:Yt.c.col)}xt.halo&&xt.own===void 0&&(xt.halo.material.opacity=xt.f*.8),xt.score=xt.off||xt.place!=="any"&&xt.place!==H?0:xt.power*(xt.own===In?60:xt.own!==void 0?3:1)/(6+(xt.pos.x-Gt.x)**2+(xt.pos.z-.5)**2*.5)}let vn=Jt.filter(xt=>xt.score>0).sort((xt,Yt)=>Yt.score-xt.score).slice(0,Qr.length);for(let xt of Qr){let Yt=xt.userData.q;Yt&&!vn.includes(Yt)&&(xt.userData.k-=y*4,xt.userData.k<=0&&(xt.userData.q=null))}for(let xt of vn)if(!Qr.some(Yt=>Yt.userData.q===xt)){let Yt=Qr.find(rn=>!rn.userData.q);Yt&&(Yt.userData.q=xt,Yt.userData.k=0)}for(let xt of Qr){let Yt=xt.userData.q;if(!Yt){xt.intensity=0;continue}vn.includes(Yt)&&(xt.userData.k=Math.min(1,xt.userData.k+y*3)),xt.position.copy(Yt.pos),xt.color.copy(Yt.col),xt.distance=Yt.range,xt.intensity=Yt.off?0:Yt.power*Yt.f*xt.userData.k}yt.u.t.value=Y,yt.u.camPos.value.copy(ws),yt.setLights(vn.slice(0,7).map(xt=>({p:xt.pos,c:xt.col,i:Math.min(1,xt.power*.07)}))),dn.userData.update(Y),zn.userData.update(Y,H),Mi.userData.update(Y),yi.visible=jr.visible=He.v>.02,yi.position.set(Gt.x,Gt.y-1.5,0),Es.visible=H==="forest",Es.visible&&Es.userData.update(Y),yi.material.opacity=.34*He.v,yi.visible&&(yi.userData.update(Tt?3:Y,[-3.2,0]),jr.userData.update(Y)),N.t.value=Y,N.wet.value=no,N.drops.value=He.v,no>.02&&(H==="town"||H==="forest")?yp():N.tR.value=sa.texture,x.shadowMap.needsUpdate=ns<3||ns%(p?4:2)===0;{let xt=Math.max(1,Math.hypot(ws.x-ct.x,ws.y-Gt.y-1,ws.z-ct.z)),Yt=i.height/(2*Math.tan(V.fov*Math.PI/360)*xt)/32*(le?1:li);K.render(b,V,Qs.set(Math.round(Xc.x/14)*14,0,-6),Yt)}if(ns++,ns>45&&!i.dataset.fixed&&!document.hidden&&Z<.25&&(to+=(Z-to)*.05,ra=Math.max(0,ra+(Z>(nr?.042:.0215)?1:-.5)),ra>40)){ra=0;let xt=to<qc*.94;qc=to,tr>.7&&xt?(tr*=.86,oa()):p&&!nr?(nr=!0,qc=1,to=.033):nr&&tr>.6?(tr*=.86,oa()):i.dataset.fixed=1}ns===2&&(document.documentElement.dataset.world="ready")}G.userData.y=G.position.y,se.F.visible=se.S.visible=Bt.visible=It.visible=mt.visible=Pt.visible=!1;function Ep(){let P=le;le=null,Jc("top"),le=P,kn=null,$t[In].z=5.4}let wp=[["town",Ht],["harbour",Bt],["castle",It],["top",mt],["forest",se.F],["stairs",se.S],["stairs",Pt]];function Wf(P){yt.mesh.visible=P==="town";for(let[Z,y]of wp)y.visible=P===Z,y.visible&&!y.parent?L.add(y):!y.visible&&y.parent&&y.removeFromParent()}function Jc(P,Z=!1){let y=$t[In];_t=Z,H=P,Wf(P),le&&(le=null,f(!1)),P==="top"?xn="top":P==="castle"?xn!=="reveal"&&(xn="near"):P==="harbour"&&xn!=="pier"&&(xn="wide"),Bi=P==="stairs"&&!hi()?1:0,kn=null,fn.length=0;for(let Y of $t)Y.act=0,Y.foe=null,Y.pause=0,Y.turn=Y.look=0,Y.want=0,Y.x=J&&!_t&&P==="town"?-12:_t?P==="harbour"?$e+jt[$t.indexOf(Y)]:Ft[$t.indexOf(Y)]:Y.x0,_t&&(Y.dir=Y.face=1,Y.pause=.4+X()*2),Y.z=_t&&P==="harbour"?.3+$t.indexOf(Y)%2*.7:Y.c.z,Y.vx=0;if(io=aa=0,P==="town"&&!_t&&zf(y),P!=="town"&&!_t){y.x=P==="top"?jo[0]:P==="castle"?Xo[0]:P==="harbour"?Df[0]:P==="forest"?_s.x:Ae.x+10*Ae.run,y.z=P==="top"?jo[1]:P==="castle"?Xo[1]:P==="harbour"?Df[1]:P==="forest"?Xr(0)+.1:.15,y.dir=y.face=1,P==="stairs"&&!hi()&&(y.vx=.82);let Y=0;for(let ct of Je)ct.place===P&&(ct.x=y.x+9+Y++*11,ct.gone=0,ct.k=1,ct.seen=0)}Gt.x=P==="top"?An:P==="castle"?Fn:P==="harbour"?$e+8.4:_t?.6:y.x+y.dir*.9,Gt.y=Wt(Gt.x),ns=Math.min(ns,2),h(P)}try{await x.compileAsync(b,V)}catch{}Wf(H),Of=!1;let Xf=!1;dn.visible=!la;let ha=0,qf=P=>{if(!Hf&&(Yc=requestAnimationFrame(qf),!(document.hidden||Xf))){if(p){let Z=nr?33.3:16.6;if(P-ha<Z-4)return;ha=P-ha>Z*2?P:ha+Z}Gf(P)}};return oa(),new ResizeObserver(oa).observe(i.parentElement),Yc=requestAnimationFrame(qf),o(Wc[0]),{port(P,Z){P!==xn&&(ca()&&!Z&&!hi()&&b.userData.now?(kn=b.userData.now,Fi=0):kn=null,xn=P,Kt.say("idle"))},freeze(P){Xf=P},step(P=.05){for(let Z=Math.max(1,Math.round(P/.04));Z--;)eo=1,Gf(1+P*1e3/Math.max(1,Math.round(P/.04)));eo=0},scene:b,gl:x,get even(){return nr},lens(P){so=P},bare(P){la=P,dn.visible=!P},alone(P){J=P},chat(P){Of=!!P},fire(P,Z){P&&!lt.st.want&&!Z&&(Hi=.5),lt.light(P,Z)},cine(){if(hi()||H!=="castle")return this.fire(!0,!0),xn="reveal",kn=null,f(!1),!1;this.power();{let P=$t[In];P.x=Fn,P.z=Xo[1],P.vx=0,P.dir=P.face=1}return lt.light(!1,!0),lt.light(!0),le={t:0,from:b.userData.now??On.near[er?1:0]},kn=null,f(!0),!0},skip(){le&&(lt.light(!0,!0),le=null,H!=="top"&&Jc("top"),kn=null,$t[In].z=jo[1],f(!1))},get filming(){return!!le},hold(P){Ks=P,P&&H==="stairs"&&(Bi=1)},seek(P){le&&(le.t=P,lt.st.age=P,lt.st.k=Math.min(1,P),Lt.st.fire=Math.max(0,P-15.2))},light(P,Z){Kt.light(P,Z)},old(P){Kt.say(P)},gaze(P=4){is=P},take(P=!0){if(I!==P&&(I=P,P)){let Z=$t[In];Hi=.25;for(let y=0;y<26;y++)fn.unshift({x:Z.x+Z.lx,y:Z.ly-.3,z:Z.z+.2,vx:(X()-.5)*2.4,vy:X()*2,n:.4+X()*.5,c:[1.6,1.1,.45]});Kt.say("wave"),u()}},frame(P,Z,y){j=[P,Z],y&&(rt=[P,Z])},hunt(){let P=$t[In];hi()||(P.want=Math.min(H==="stairs"?1:3,(P.want||0)+1))},go:Jc,follow(P){let Z=$t[In],y=$t[P];In=P,(H!=="town"||J)&&Z!==y&&(Object.assign(y,{x:Z.x,z:Z.z,dir:1,face:1,vx:Z.vx,act:0,foe:null,pause:0,turn:0,look:0}),Z.act=0,Z.foe=null),o(Wc[P])},power(P=In){let Z=$t[P];return hi()||!Z.g.visible&&!J?!1:(Object.assign(Z,{act:4,since:0,hit:0,foe:null,turn:0,look:0,vx:0}),d(Z.c,0),!0)},rain(P){He.want=P?1:0,l(!!P)},stop(){Hf=!0,cancelAnimationFrame(Yc)},get state(){return{place:H,port:xn,far:+Bi.toFixed(2),lh:+Kt.st.lit.toFixed(2),fire:+lt.st.k.toFixed(2),view:[+Gt.x.toFixed(1),+Gt.y.toFixed(1)],calls:x.info.render.calls,follow:In,rain:+He.v.toFixed(2),wet:+no.toFixed(2),frames:ns,dpr:+tr.toFixed(2),x:$t.map(P=>+P.x.toFixed(1)),gone:Je.filter(P=>P.gone).length,moods:$t.map(P=>P.act?["","run","attack","cheer","power"][P.act]:Math.abs(P.vx)>.12?"walk":P.turn?"look":"idle").join()}}}}export{Wc as CAST,RM as createNight};
//! From Lemo-Opuscar (https://github.com/lemomo-ai/lemo-opuscar), styles/hd-2d/demo/px.js, MIT License, Copyright (c) 2026 SecondFirst Pty Ltd, trading as LemoLab. Changed for HabitArc. See LICENSE-lemo-opuscar.txt
//! From Lemo-Opuscar (https://github.com/lemomo-ai/lemo-opuscar), styles/hd-2d/demo/fx.js, MIT License, Copyright (c) 2026 SecondFirst Pty Ltd, trading as LemoLab. Changed for HabitArc. See LICENSE-lemo-opuscar.txt
//! From Lemo-Opuscar (https://github.com/lemomo-ai/lemo-opuscar), styles/hd-2d/demo/kit.js, MIT License, Copyright (c) 2026 SecondFirst Pty Ltd, trading as LemoLab. Changed for HabitArc. See LICENSE-lemo-opuscar.txt
//! Parts of this scene (quay, jetty, boat, headland, lighthouse, ships) follow Lemo-Opuscar (https://github.com/lemomo-ai/lemo-opuscar), styles/hd-2d/demo/harbor.js, MIT License, Copyright (c) 2026 SecondFirst Pty Ltd, trading as LemoLab. Changed for HabitArc. See LICENSE-lemo-opuscar.txt
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
