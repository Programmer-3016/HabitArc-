var ep=0,Tu=1,np=2;var Of=1,Fh=2,Hi=3,bi=0,Fn=1,me=2,rs=0,Mi=1,ln=2,Au=3,Ru=4,ip=5,Rs=100,sp=101,rp=102,op=103,ap=104,cp=200,lp=201,hp=202,up=203,dl=204,pl=205,fp=206,dp=207,pp=208,mp=209,gp=210,xp=211,vp=212,_p=213,Mp=214,ml=0,gl=1,xl=2,Mr=3,vl=4,_l=5,Ml=6,yl=7,Bh=0,yp=1,bp=2,yi=0,Ep=1,wp=2,Sp=3,Tp=4,Ap=5,Rp=6,Cp=7;var kf=300,yr=301,br=302,bl=303,El=304,ec=306,ao=1e3,Is=1001,co=1002,Cn=1003,Ip=1004;var mr=1005;var Wn=1006,Ic=1007;var Ps=1008;var Gi=1009,Hf=1010,zf=1011,lo=1012,Oh=1013,Wi=1014,_i=1015,Si=1016,kh=1017,Hh=1018,Er=1020,Vf=35902,Gf=1021,Wf=1022,li=1023,Xf=1024,qf=1025,xr=1026,wr=1027,zh=1028,Vh=1029,Yf=1030,Gh=1031;var Wh=1033,Ma=33776,ya=33777,ba=33778,Ea=33779,wl=35840,Sl=35841,Tl=35842,Al=35843,Rl=36196,Cl=37492,Il=37496,Pl=37808,Dl=37809,Ll=37810,Ul=37811,Nl=37812,Fl=37813,Bl=37814,Ol=37815,kl=37816,Hl=37817,zl=37818,Vl=37819,Gl=37820,Wl=37821,wa=36492,Xl=36494,ql=36495,Zf=36283,Yl=36284,Zl=36285,$l=36286;var Sa=2300,Jl=2301,Pc=2302,Cu=2400,Iu=2401,Pu=2402;var Pp=3200,bo=3201;var Xh=0,Dp=1,xi="",Rn="srgb",cs="srgb-linear",nc="linear",He="srgb";var Js=7680;var Du=519,Lp=512,Up=513,Np=514,$f=515,Fp=516,Bp=517,Op=518,kp=519,Kl=35044;var Ta="300 es",zi=2e3,Aa=2001,as=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Dc=Math.PI/180,jl=180/Math.PI;function os(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Dn[i&255]+Dn[i>>8&255]+Dn[i>>16&255]+Dn[i>>24&255]+"-"+Dn[t&255]+Dn[t>>8&255]+"-"+Dn[t>>16&15|64]+Dn[t>>24&255]+"-"+Dn[e&63|128]+Dn[e>>8&255]+"-"+Dn[e>>16&255]+Dn[e>>24&255]+Dn[n&255]+Dn[n>>8&255]+Dn[n>>16&255]+Dn[n>>24&255]).toLowerCase()}function Un(i,t,e){return Math.max(t,Math.min(e,i))}function Hp(i,t){return(i%t+t)%t}function Lc(i,t,e){return(1-e)*i+e*t}function vi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ze(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var zt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Un(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},xe=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],f=n[7],u=n[2],d=n[5],p=n[8],x=s[0],g=s[3],m=s[6],_=s[1],v=s[4],M=s[7],T=s[2],S=s[5],C=s[8];return r[0]=o*x+a*_+c*T,r[3]=o*g+a*v+c*S,r[6]=o*m+a*M+c*C,r[1]=l*x+h*_+f*T,r[4]=l*g+h*v+f*S,r[7]=l*m+h*M+f*C,r[2]=u*x+d*_+p*T,r[5]=u*g+d*v+p*S,r[8]=u*m+d*M+p*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=h*o-a*l,u=a*c-h*r,d=l*r-o*c,p=e*f+n*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=f*x,t[1]=(s*l-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=u*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Uc.makeScale(t,e)),this}rotate(t){return this.premultiply(Uc.makeRotation(-t)),this}translate(t,e){return this.premultiply(Uc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Uc=new xe;function Jf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ra(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function zp(){let i=Ra("canvas");return i.style.display="block",i}var Lu={};function no(i){i in Lu||(Lu[i]=!0,console.warn(i))}function Vp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Gp(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Wp(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Ce={enabled:!0,workingColorSpace:cs,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===He&&(i.r=Vi(i.r),i.g=Vi(i.g),i.b=Vi(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===He&&(i.r=vr(i.r),i.g=vr(i.g),i.b=vr(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===xi?nc:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Vi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function vr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Uu=[.64,.33,.3,.6,.15,.06],Nu=[.2126,.7152,.0722],Fu=[.3127,.329],Bu=new xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ou=new xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ce.define({[cs]:{primaries:Uu,whitePoint:Fu,transfer:nc,toXYZ:Bu,fromXYZ:Ou,luminanceCoefficients:Nu,workingColorSpaceConfig:{unpackColorSpace:Rn},outputColorSpaceConfig:{drawingBufferColorSpace:Rn}},[Rn]:{primaries:Uu,whitePoint:Fu,transfer:He,toXYZ:Bu,fromXYZ:Ou,luminanceCoefficients:Nu,outputColorSpaceConfig:{drawingBufferColorSpace:Rn}}});var Ks,Ql=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ks===void 0&&(Ks=Ra("canvas")),Ks.width=t.width,Ks.height=t.height;let n=Ks.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ks}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ra("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Vi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Vi(e[n]/255)*255):e[n]=Vi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Xp=0,Ca=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=os(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Nc(s[o].image)):r.push(Nc(s[o]))}else r=Nc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Nc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ql.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var qp=0,Xn=class i extends as{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Is,s=Is,r=Wn,o=Ps,a=li,c=Gi,l=i.DEFAULT_ANISOTROPY,h=xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=os(),this.name="",this.source=new Ca(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new zt(0,0),this.repeat=new zt(1,1),this.center=new zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==kf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ao:t.x=t.x-Math.floor(t.x);break;case Is:t.x=t.x<0?0:1;break;case co:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ao:t.y=t.y-Math.floor(t.y);break;case Is:t.y=t.y<0?0:1;break;case co:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Xn.DEFAULT_IMAGE=null;Xn.DEFAULT_MAPPING=kf;Xn.DEFAULT_ANISOTROPY=1;var Ve=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],f=c[8],u=c[1],d=c[5],p=c[9],x=c[2],g=c[6],m=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(p+g)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(l+1)/2,M=(d+1)/2,T=(m+1)/2,S=(h+u)/4,C=(f+x)/4,U=(p+g)/4;return v>M&&v>T?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=S/n,r=C/n):M>T?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=S/s,r=U/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=C/r,s=U/r),this.set(n,s,r,e),this}let _=Math.sqrt((g-p)*(g-p)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(f-x)/_,this.z=(u-h)/_,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},th=class extends as{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ve(0,0,t,e),this.scissorTest=!1,this.viewport=new Ve(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Xn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Ca(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sn=class extends th{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ia=class extends Xn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=Is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var eh=class extends Xn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=Is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ei=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],d=r[o+1],p=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=u,t[e+1]=d,t[e+2]=p,t[e+3]=x;return}if(f!==x||c!==u||l!==d||h!==p){let g=1-a,m=c*u+l*d+h*p+f*x,_=m>=0?1:-1,v=1-m*m;if(v>Number.EPSILON){let T=Math.sqrt(v),S=Math.atan2(T,m*_);g=Math.sin(g*S)/T,a=Math.sin(a*S)/T}let M=a*_;if(c=c*g+u*M,l=l*g+d*M,h=h*g+p*M,f=f*g+x*M,g===1-a){let T=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=T,l*=T,h*=T,f*=T}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[o],u=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+h*f+c*d-l*u,t[e+1]=c*p+h*u+l*f-a*d,t[e+2]=l*p+h*d+a*u-c*f,t[e+3]=h*p-a*f-c*u-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),f=a(r/2),u=c(n/2),d=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=u*h*f+l*d*p,this._y=l*d*f-u*h*p,this._z=l*h*p+u*d*f,this._w=l*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+l*d*p,this._y=l*d*f-u*h*p,this._z=l*h*p-u*d*f,this._w=l*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-l*d*p,this._y=l*d*f+u*h*p,this._z=l*h*p+u*d*f,this._w=l*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-l*d*p,this._y=l*d*f+u*h*p,this._z=l*h*p-u*d*f,this._w=l*h*f+u*d*p;break;case"YZX":this._x=u*h*f+l*d*p,this._y=l*d*f+u*h*p,this._z=l*h*p-u*d*f,this._w=l*h*f-u*d*p;break;case"XZY":this._x=u*h*f-l*d*p,this._y=l*d*f-u*h*p,this._z=l*h*p+u*d*f,this._w=l*h*f+u*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Un(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=o*f+this._w*u,this._x=n*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ku.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ku.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+c*l+o*f-a*h,this.y=n+c*h+a*l-r*f,this.z=s+c*f+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Fc.copy(this).projectOnVector(t),this.sub(Fc)}reflect(t){return this.sub(Fc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Un(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Fc=new H,ku=new Ei,Xi=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ri.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ri.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ri.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ri):ri.fromBufferAttribute(r,o),ri.applyMatrix4(t.matrixWorld),this.expandByPoint(ri);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Wo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Wo.copy(n.boundingBox)),Wo.applyMatrix4(t.matrixWorld),this.union(Wo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ri),ri.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Xr),Xo.subVectors(this.max,Xr),js.subVectors(t.a,Xr),Qs.subVectors(t.b,Xr),tr.subVectors(t.c,Xr),ji.subVectors(Qs,js),Qi.subVectors(tr,Qs),ys.subVectors(js,tr);let e=[0,-ji.z,ji.y,0,-Qi.z,Qi.y,0,-ys.z,ys.y,ji.z,0,-ji.x,Qi.z,0,-Qi.x,ys.z,0,-ys.x,-ji.y,ji.x,0,-Qi.y,Qi.x,0,-ys.y,ys.x,0];return!Bc(e,js,Qs,tr,Xo)||(e=[1,0,0,0,1,0,0,0,1],!Bc(e,js,Qs,tr,Xo))?!1:(qo.crossVectors(ji,Qi),e=[qo.x,qo.y,qo.z],Bc(e,js,Qs,tr,Xo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ri).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ri).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ni),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Ni=[new H,new H,new H,new H,new H,new H,new H,new H],ri=new H,Wo=new Xi,js=new H,Qs=new H,tr=new H,ji=new H,Qi=new H,ys=new H,Xr=new H,Xo=new H,qo=new H,bs=new H;function Bc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){bs.fromArray(i,r);let a=s.x*Math.abs(bs.x)+s.y*Math.abs(bs.y)+s.z*Math.abs(bs.z),c=t.dot(bs),l=e.dot(bs),h=n.dot(bs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Yp=new Xi,qr=new H,Oc=new H,qi=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Yp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;qr.subVectors(t,this.center);let e=qr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(qr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Oc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(qr.copy(t.center).add(Oc)),this.expandByPoint(qr.copy(t.center).sub(Oc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Fi=new H,kc=new H,Yo=new H,ts=new H,Hc=new H,Zo=new H,zc=new H,ho=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Fi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Fi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Fi.copy(this.origin).addScaledVector(this.direction,e),Fi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){kc.copy(t).add(e).multiplyScalar(.5),Yo.copy(e).sub(t).normalize(),ts.copy(this.origin).sub(kc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Yo),a=ts.dot(this.direction),c=-ts.dot(Yo),l=ts.lengthSq(),h=Math.abs(1-o*o),f,u,d,p;if(h>0)if(f=o*c-a,u=o*a-c,p=r*h,f>=0)if(u>=-p)if(u<=p){let x=1/h;f*=x,u*=x,d=f*(f+o*u+2*a)+u*(o*f+u+2*c)+l}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;else u<=-p?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l):u<=p?(f=0,u=Math.min(Math.max(-r,-c),r),d=u*(u+2*c)+l):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(kc).addScaledVector(Yo,u),d}intersectSphere(t,e){Fi.subVectors(t.center,this.origin);let n=Fi.dot(this.direction),s=Fi.dot(Fi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,c=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,c=(t.min.z-u.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Fi)!==null}intersectTriangle(t,e,n,s,r){Hc.subVectors(e,t),Zo.subVectors(n,t),zc.crossVectors(Hc,Zo);let o=this.direction.dot(zc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ts.subVectors(this.origin,t);let c=a*this.direction.dot(Zo.crossVectors(ts,Zo));if(c<0)return null;let l=a*this.direction.dot(Hc.cross(ts));if(l<0||c+l>o)return null;let h=-a*ts.dot(zc);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ie=class i{constructor(t,e,n,s,r,o,a,c,l,h,f,u,d,p,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,f,u,d,p,x,g)}set(t,e,n,s,r,o,a,c,l,h,f,u,d,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=f,m[14]=u,m[3]=d,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/er.setFromMatrixColumn(t,0).length(),r=1/er.setFromMatrixColumn(t,1).length(),o=1/er.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,d=o*f,p=a*h,x=a*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=d+p*l,e[5]=u-x*l,e[9]=-a*c,e[2]=x-u*l,e[6]=p+d*l,e[10]=o*c}else if(t.order==="YXZ"){let u=c*h,d=c*f,p=l*h,x=l*f;e[0]=u+x*a,e[4]=p*a-d,e[8]=o*l,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-p,e[6]=x+u*a,e[10]=o*c}else if(t.order==="ZXY"){let u=c*h,d=c*f,p=l*h,x=l*f;e[0]=u-x*a,e[4]=-o*f,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*h,e[9]=x-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let u=o*h,d=o*f,p=a*h,x=a*f;e[0]=c*h,e[4]=p*l-d,e[8]=u*l+x,e[1]=c*f,e[5]=x*l+u,e[9]=d*l-p,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let u=o*c,d=o*l,p=a*c,x=a*l;e[0]=c*h,e[4]=x-u*f,e[8]=p*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*f+p,e[10]=u-x*f}else if(t.order==="XZY"){let u=o*c,d=o*l,p=a*c,x=a*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=u*f+x,e[5]=o*h,e[9]=d*f-p,e[2]=p*f-d,e[6]=a*h,e[10]=x*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Zp,t,$p)}lookAt(t,e,n){let s=this.elements;return Kn.subVectors(t,e),Kn.lengthSq()===0&&(Kn.z=1),Kn.normalize(),es.crossVectors(n,Kn),es.lengthSq()===0&&(Math.abs(n.z)===1?Kn.x+=1e-4:Kn.z+=1e-4,Kn.normalize(),es.crossVectors(n,Kn)),es.normalize(),$o.crossVectors(Kn,es),s[0]=es.x,s[4]=$o.x,s[8]=Kn.x,s[1]=es.y,s[5]=$o.y,s[9]=Kn.y,s[2]=es.z,s[6]=$o.z,s[10]=Kn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],f=n[5],u=n[9],d=n[13],p=n[2],x=n[6],g=n[10],m=n[14],_=n[3],v=n[7],M=n[11],T=n[15],S=s[0],C=s[4],U=s[8],E=s[12],b=s[1],F=s[5],X=s[9],Y=s[13],j=s[2],G=s[6],$=s[10],ht=s[14],it=s[3],yt=s[7],Mt=s[11],at=s[15];return r[0]=o*S+a*b+c*j+l*it,r[4]=o*C+a*F+c*G+l*yt,r[8]=o*U+a*X+c*$+l*Mt,r[12]=o*E+a*Y+c*ht+l*at,r[1]=h*S+f*b+u*j+d*it,r[5]=h*C+f*F+u*G+d*yt,r[9]=h*U+f*X+u*$+d*Mt,r[13]=h*E+f*Y+u*ht+d*at,r[2]=p*S+x*b+g*j+m*it,r[6]=p*C+x*F+g*G+m*yt,r[10]=p*U+x*X+g*$+m*Mt,r[14]=p*E+x*Y+g*ht+m*at,r[3]=_*S+v*b+M*j+T*it,r[7]=_*C+v*F+M*G+T*yt,r[11]=_*U+v*X+M*$+T*Mt,r[15]=_*E+v*Y+M*ht+T*at,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],f=t[6],u=t[10],d=t[14],p=t[3],x=t[7],g=t[11],m=t[15];return p*(+r*c*f-s*l*f-r*a*u+n*l*u+s*a*d-n*c*d)+x*(+e*c*d-e*l*u+r*o*u-s*o*d+s*l*h-r*c*h)+g*(+e*l*f-e*a*d-r*o*f+n*o*d+r*a*h-n*l*h)+m*(-s*a*h-e*c*f+e*a*u+s*o*f-n*o*u+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=t[9],u=t[10],d=t[11],p=t[12],x=t[13],g=t[14],m=t[15],_=f*g*l-x*u*l+x*c*d-a*g*d-f*c*m+a*u*m,v=p*u*l-h*g*l-p*c*d+o*g*d+h*c*m-o*u*m,M=h*x*l-p*f*l+p*a*d-o*x*d-h*a*m+o*f*m,T=p*f*c-h*x*c-p*a*u+o*x*u+h*a*g-o*f*g,S=e*_+n*v+s*M+r*T;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/S;return t[0]=_*C,t[1]=(x*u*r-f*g*r-x*s*d+n*g*d+f*s*m-n*u*m)*C,t[2]=(a*g*r-x*c*r+x*s*l-n*g*l-a*s*m+n*c*m)*C,t[3]=(f*c*r-a*u*r-f*s*l+n*u*l+a*s*d-n*c*d)*C,t[4]=v*C,t[5]=(h*g*r-p*u*r+p*s*d-e*g*d-h*s*m+e*u*m)*C,t[6]=(p*c*r-o*g*r-p*s*l+e*g*l+o*s*m-e*c*m)*C,t[7]=(o*u*r-h*c*r+h*s*l-e*u*l-o*s*d+e*c*d)*C,t[8]=M*C,t[9]=(p*f*r-h*x*r-p*n*d+e*x*d+h*n*m-e*f*m)*C,t[10]=(o*x*r-p*a*r+p*n*l-e*x*l-o*n*m+e*a*m)*C,t[11]=(h*a*r-o*f*r-h*n*l+e*f*l+o*n*d-e*a*d)*C,t[12]=T*C,t[13]=(h*x*s-p*f*s+p*n*u-e*x*u-h*n*g+e*f*g)*C,t[14]=(p*a*s-o*x*s-p*n*c+e*x*c+o*n*g-e*a*g)*C,t[15]=(o*f*s-h*a*s+h*n*c-e*f*c-o*n*u+e*a*u)*C,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,f=a+a,u=r*l,d=r*h,p=r*f,x=o*h,g=o*f,m=a*f,_=c*l,v=c*h,M=c*f,T=n.x,S=n.y,C=n.z;return s[0]=(1-(x+m))*T,s[1]=(d+M)*T,s[2]=(p-v)*T,s[3]=0,s[4]=(d-M)*S,s[5]=(1-(u+m))*S,s[6]=(g+_)*S,s[7]=0,s[8]=(p+v)*C,s[9]=(g-_)*C,s[10]=(1-(u+x))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=er.set(s[0],s[1],s[2]).length(),o=er.set(s[4],s[5],s[6]).length(),a=er.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],oi.copy(this);let l=1/r,h=1/o,f=1/a;return oi.elements[0]*=l,oi.elements[1]*=l,oi.elements[2]*=l,oi.elements[4]*=h,oi.elements[5]*=h,oi.elements[6]*=h,oi.elements[8]*=f,oi.elements[9]*=f,oi.elements[10]*=f,e.setFromRotationMatrix(oi),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=zi){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),u=(n+s)/(n-s),d,p;if(a===zi)d=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===Aa)d=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=zi){let c=this.elements,l=1/(e-t),h=1/(n-s),f=1/(o-r),u=(e+t)*l,d=(n+s)*h,p,x;if(a===zi)p=(o+r)*f,x=-2*f;else if(a===Aa)p=r*f,x=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=x,c[14]=-p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},er=new H,oi=new Ie,Zp=new H(0,0,0),$p=new H(1,1,1),es=new H,$o=new H,Kn=new H,Hu=new Ie,zu=new Ei,Qn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Un(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Un(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Un(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Un(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Un(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Un(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Hu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Hu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return zu.setFromEuler(this),this.setFromQuaternion(zu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qn.DEFAULT_ORDER="XYZ";var Pa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Jp=0,Vu=new H,nr=new Ei,Bi=new Ie,Jo=new H,Yr=new H,Kp=new H,jp=new Ei,Gu=new H(1,0,0),Wu=new H(0,1,0),Xu=new H(0,0,1),qu={type:"added"},Qp={type:"removed"},ir={type:"childadded",child:null},Vc={type:"childremoved",child:null},tn=class i extends as{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=os(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new H,e=new Qn,n=new Ei,s=new H(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ie},normalMatrix:{value:new xe}}),this.matrix=new Ie,this.matrixWorld=new Ie,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Pa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return nr.setFromAxisAngle(t,e),this.quaternion.multiply(nr),this}rotateOnWorldAxis(t,e){return nr.setFromAxisAngle(t,e),this.quaternion.premultiply(nr),this}rotateX(t){return this.rotateOnAxis(Gu,t)}rotateY(t){return this.rotateOnAxis(Wu,t)}rotateZ(t){return this.rotateOnAxis(Xu,t)}translateOnAxis(t,e){return Vu.copy(t).applyQuaternion(this.quaternion),this.position.add(Vu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Gu,t)}translateY(t){return this.translateOnAxis(Wu,t)}translateZ(t){return this.translateOnAxis(Xu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Bi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Jo.copy(t):Jo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Yr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bi.lookAt(Yr,Jo,this.up):Bi.lookAt(Jo,Yr,this.up),this.quaternion.setFromRotationMatrix(Bi),s&&(Bi.extractRotation(s.matrixWorld),nr.setFromRotationMatrix(Bi),this.quaternion.premultiply(nr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(qu),ir.child=t,this.dispatchEvent(ir),ir.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Qp),Vc.child=t,this.dispatchEvent(Vc),Vc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Bi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Bi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Bi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(qu),ir.child=t,this.dispatchEvent(ir),ir.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yr,t,Kp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yr,jp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};tn.DEFAULT_UP=new H(0,1,0);tn.DEFAULT_MATRIX_AUTO_UPDATE=!0;tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ai=new H,Oi=new H,Gc=new H,ki=new H,sr=new H,rr=new H,Yu=new H,Wc=new H,Xc=new H,qc=new H,Yc=new Ve,Zc=new Ve,$c=new Ve,ss=class i{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ai.subVectors(t,e),s.cross(ai);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ai.subVectors(s,e),Oi.subVectors(n,e),Gc.subVectors(t,e);let o=ai.dot(ai),a=ai.dot(Oi),c=ai.dot(Gc),l=Oi.dot(Oi),h=Oi.dot(Gc),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(l*c-a*h)*u,p=(o*h-a*c)*u;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ki)===null?!1:ki.x>=0&&ki.y>=0&&ki.x+ki.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,ki)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ki.x),c.addScaledVector(o,ki.y),c.addScaledVector(a,ki.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Yc.setScalar(0),Zc.setScalar(0),$c.setScalar(0),Yc.fromBufferAttribute(t,e),Zc.fromBufferAttribute(t,n),$c.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Yc,r.x),o.addScaledVector(Zc,r.y),o.addScaledVector($c,r.z),o}static isFrontFacing(t,e,n,s){return ai.subVectors(n,e),Oi.subVectors(t,e),ai.cross(Oi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ai.subVectors(this.c,this.b),Oi.subVectors(this.a,this.b),ai.cross(Oi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;sr.subVectors(s,n),rr.subVectors(r,n),Wc.subVectors(t,n);let c=sr.dot(Wc),l=rr.dot(Wc);if(c<=0&&l<=0)return e.copy(n);Xc.subVectors(t,s);let h=sr.dot(Xc),f=rr.dot(Xc);if(h>=0&&f<=h)return e.copy(s);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(sr,o);qc.subVectors(t,r);let d=sr.dot(qc),p=rr.dot(qc);if(p>=0&&d<=p)return e.copy(r);let x=d*l-c*p;if(x<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(n).addScaledVector(rr,a);let g=h*p-d*f;if(g<=0&&f-h>=0&&d-p>=0)return Yu.subVectors(r,s),a=(f-h)/(f-h+(d-p)),e.copy(s).addScaledVector(Yu,a);let m=1/(g+x+u);return o=x*m,a=u*m,e.copy(n).addScaledVector(sr,o).addScaledVector(rr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Kf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ns={h:0,s:0,l:0},Ko={h:0,s:0,l:0};function Jc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Rt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ce.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ce.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Ce.workingColorSpace){if(t=Hp(t,1),e=Un(e,0,1),n=Un(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Jc(o,r,t+1/3),this.g=Jc(o,r,t),this.b=Jc(o,r,t-1/3)}return Ce.toWorkingColorSpace(this,s),this}setStyle(t,e=Rn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Rn){let n=Kf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Vi(t.r),this.g=Vi(t.g),this.b=Vi(t.b),this}copyLinearToSRGB(t){return this.r=vr(t.r),this.g=vr(t.g),this.b=vr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Rn){return Ce.fromWorkingColorSpace(Ln.copy(this),t),Math.round(Un(Ln.r*255,0,255))*65536+Math.round(Un(Ln.g*255,0,255))*256+Math.round(Un(Ln.b*255,0,255))}getHexString(t=Rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ce.workingColorSpace){Ce.fromWorkingColorSpace(Ln.copy(this),e);let n=Ln.r,s=Ln.g,r=Ln.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Ce.workingColorSpace){return Ce.fromWorkingColorSpace(Ln.copy(this),e),t.r=Ln.r,t.g=Ln.g,t.b=Ln.b,t}getStyle(t=Rn){Ce.fromWorkingColorSpace(Ln.copy(this),t);let e=Ln.r,n=Ln.g,s=Ln.b;return t!==Rn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ns),this.setHSL(ns.h+t,ns.s+e,ns.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ns),t.getHSL(Ko);let n=Lc(ns.h,Ko.h,e),s=Lc(ns.s,Ko.s,e),r=Lc(ns.l,Ko.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ln=new Rt;Rt.NAMES=Kf;var tm=0,hi=class extends as{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=os(),this.name="",this.blending=Mi,this.side=bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=dl,this.blendDst=pl,this.blendEquation=Rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Rt(0,0,0),this.blendAlpha=0,this.depthFunc=Mr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Du,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Js,this.stencilZFail=Js,this.stencilZPass=Js,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Mi&&(n.blending=this.blending),this.side!==bi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==dl&&(n.blendSrc=this.blendSrc),this.blendDst!==pl&&(n.blendDst=this.blendDst),this.blendEquation!==Rs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Mr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Du&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Js&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Js&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Js&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ue=class extends hi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=Bh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var dn=new H,jo=new zt,Xe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Kl,this.updateRanges=[],this.gpuType=_i,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)jo.fromBufferAttribute(this,e),jo.applyMatrix3(t),this.setXY(e,jo.x,jo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix3(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix4(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyNormalMatrix(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.transformDirection(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=vi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ze(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=vi(e,this.array)),e}setX(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=vi(e,this.array)),e}setY(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=vi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=vi(e,this.array)),e}setW(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array),s=ze(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array),s=ze(s,this.array),r=ze(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Kl&&(t.usage=this.usage),t}};var Da=class extends Xe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var La=class extends Xe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var oe=class extends Xe{constructor(t,e,n){super(new Float32Array(t),e,n)}},em=0,ni=new Ie,Kc=new tn,or=new H,jn=new Xi,Zr=new Xi,wn=new H,Ee=class i extends as{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=os(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Jf(t)?La:Da)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new xe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ni.makeRotationFromQuaternion(t),this.applyMatrix4(ni),this}rotateX(t){return ni.makeRotationX(t),this.applyMatrix4(ni),this}rotateY(t){return ni.makeRotationY(t),this.applyMatrix4(ni),this}rotateZ(t){return ni.makeRotationZ(t),this.applyMatrix4(ni),this}translate(t,e,n){return ni.makeTranslation(t,e,n),this.applyMatrix4(ni),this}scale(t,e,n){return ni.makeScale(t,e,n),this.applyMatrix4(ni),this}lookAt(t){return Kc.lookAt(t),Kc.updateMatrix(),this.applyMatrix4(Kc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(or).negate(),this.translate(or.x,or.y,or.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new oe(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];jn.setFromBufferAttribute(r),this.morphTargetsRelative?(wn.addVectors(this.boundingBox.min,jn.min),this.boundingBox.expandByPoint(wn),wn.addVectors(this.boundingBox.max,jn.max),this.boundingBox.expandByPoint(wn)):(this.boundingBox.expandByPoint(jn.min),this.boundingBox.expandByPoint(jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let n=this.boundingSphere.center;if(jn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Zr.setFromBufferAttribute(a),this.morphTargetsRelative?(wn.addVectors(jn.min,Zr.min),jn.expandByPoint(wn),wn.addVectors(jn.max,Zr.max),jn.expandByPoint(wn)):(jn.expandByPoint(Zr.min),jn.expandByPoint(Zr.max))}jn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)wn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(wn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)wn.fromBufferAttribute(a,l),c&&(or.fromBufferAttribute(t,l),wn.add(or)),s=Math.max(s,n.distanceToSquared(wn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Xe(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let U=0;U<n.count;U++)a[U]=new H,c[U]=new H;let l=new H,h=new H,f=new H,u=new zt,d=new zt,p=new zt,x=new H,g=new H;function m(U,E,b){l.fromBufferAttribute(n,U),h.fromBufferAttribute(n,E),f.fromBufferAttribute(n,b),u.fromBufferAttribute(r,U),d.fromBufferAttribute(r,E),p.fromBufferAttribute(r,b),h.sub(l),f.sub(l),d.sub(u),p.sub(u);let F=1/(d.x*p.y-p.x*d.y);isFinite(F)&&(x.copy(h).multiplyScalar(p.y).addScaledVector(f,-d.y).multiplyScalar(F),g.copy(f).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(F),a[U].add(x),a[E].add(x),a[b].add(x),c[U].add(g),c[E].add(g),c[b].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let U=0,E=_.length;U<E;++U){let b=_[U],F=b.start,X=b.count;for(let Y=F,j=F+X;Y<j;Y+=3)m(t.getX(Y+0),t.getX(Y+1),t.getX(Y+2))}let v=new H,M=new H,T=new H,S=new H;function C(U){T.fromBufferAttribute(s,U),S.copy(T);let E=a[U];v.copy(E),v.sub(T.multiplyScalar(T.dot(E))).normalize(),M.crossVectors(S,E);let F=M.dot(c[U])<0?-1:1;o.setXYZW(U,v.x,v.y,v.z,F)}for(let U=0,E=_.length;U<E;++U){let b=_[U],F=b.start,X=b.count;for(let Y=F,j=F+X;Y<j;Y+=3)C(t.getX(Y+0)),C(t.getX(Y+1)),C(t.getX(Y+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Xe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new H,r=new H,o=new H,a=new H,c=new H,l=new H,h=new H,f=new H;if(t)for(let u=0,d=t.count;u<d;u+=3){let p=t.getX(u+0),x=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)wn.fromBufferAttribute(t,e),wn.normalize(),t.setXYZ(e,wn.x,wn.y,wn.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,f=a.normalized,u=new l.constructor(c.length*h),d=0,p=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let m=0;m<h;m++)u[p++]=l[d++]}return new Xe(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){let u=l[h],d=t(u,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let d=l[f];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],f=r[l];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zu=new Ie,Es=new ho,Qo=new qi,$u=new H,ta=new H,ea=new H,na=new H,jc=new H,ia=new H,Ju=new H,sa=new H,St=class extends tn{constructor(t=new Ee,e=new ue){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){ia.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],f=r[c];h!==0&&(jc.fromBufferAttribute(f,t),o?ia.addScaledVector(jc,h):ia.addScaledVector(jc.sub(e),h))}e.add(ia)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Qo.copy(n.boundingSphere),Qo.applyMatrix4(r),Es.copy(t.ray).recast(t.near),!(Qo.containsPoint(Es.origin)===!1&&(Es.intersectSphere(Qo,$u)===null||Es.origin.distanceToSquared($u)>(t.far-t.near)**2))&&(Zu.copy(r).invert(),Es.copy(t.ray).applyMatrix4(Zu),!(n.boundingBox!==null&&Es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Es)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=u.length;p<x;p++){let g=u[p],m=o[g.materialIndex],_=Math.max(g.start,d.start),v=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let M=_,T=v;M<T;M+=3){let S=a.getX(M),C=a.getX(M+1),U=a.getX(M+2);s=ra(this,m,t,n,l,h,f,S,C,U),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let _=a.getX(g),v=a.getX(g+1),M=a.getX(g+2);s=ra(this,o,t,n,l,h,f,_,v,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,x=u.length;p<x;p++){let g=u[p],m=o[g.materialIndex],_=Math.max(g.start,d.start),v=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let M=_,T=v;M<T;M+=3){let S=M,C=M+1,U=M+2;s=ra(this,m,t,n,l,h,f,S,C,U),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let _=g,v=g+1,M=g+2;s=ra(this,o,t,n,l,h,f,_,v,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function nm(i,t,e,n,s,r,o,a){let c;if(t.side===Fn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===bi,a),c===null)return null;sa.copy(a),sa.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(sa);return l<e.near||l>e.far?null:{distance:l,point:sa.clone(),object:i}}function ra(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,ta),i.getVertexPosition(c,ea),i.getVertexPosition(l,na);let h=nm(i,t,e,n,ta,ea,na,Ju);if(h){let f=new H;ss.getBarycoord(Ju,ta,ea,na,f),s&&(h.uv=ss.getInterpolatedAttribute(s,a,c,l,f,new zt)),r&&(h.uv1=ss.getInterpolatedAttribute(r,a,c,l,f,new zt)),o&&(h.normal=ss.getInterpolatedAttribute(o,a,c,l,f,new H),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new H,materialIndex:0};ss.getNormal(ta,ea,na,u.normal),h.face=u,h.barycoord=f}return h}var Me=class i extends Ee{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new oe(l,3)),this.setAttribute("normal",new oe(h,3)),this.setAttribute("uv",new oe(f,2));function p(x,g,m,_,v,M,T,S,C,U,E){let b=M/C,F=T/U,X=M/2,Y=T/2,j=S/2,G=C+1,$=U+1,ht=0,it=0,yt=new H;for(let Mt=0;Mt<$;Mt++){let at=Mt*F-Y;for(let pt=0;pt<G;pt++){let bt=pt*b-X;yt[x]=bt*_,yt[g]=at*v,yt[m]=j,l.push(yt.x,yt.y,yt.z),yt[x]=0,yt[g]=0,yt[m]=S>0?1:-1,h.push(yt.x,yt.y,yt.z),f.push(pt/C),f.push(1-Mt/U),ht+=1}}for(let Mt=0;Mt<U;Mt++)for(let at=0;at<C;at++){let pt=u+at+G*Mt,bt=u+at+G*(Mt+1),et=u+(at+1)+G*(Mt+1),nt=u+(at+1)+G*Mt;c.push(pt,bt,nt),c.push(bt,et,nt),it+=6}a.addGroup(d,it,E),d+=it,u+=ht}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Sr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function zn(i){let t={};for(let e=0;e<i.length;e++){let n=Sr(i[e]);for(let s in n)t[s]=n[s]}return t}function im(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function jf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ce.workingColorSpace}var sm={clone:Sr,merge:zn},rm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,om=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pn=class extends hi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rm,this.fragmentShader=om,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Sr(t.uniforms),this.uniformsGroups=im(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Tr=class extends tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ie,this.projectionMatrix=new Ie,this.projectionMatrixInverse=new Ie,this.coordinateSystem=zi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},is=new H,Ku=new zt,ju=new zt,Nn=class extends Tr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=jl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Dc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return jl*2*Math.atan(Math.tan(Dc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(is.x,is.y).multiplyScalar(-t/is.z),is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(is.x,is.y).multiplyScalar(-t/is.z)}getViewSize(t,e){return this.getViewBounds(t,Ku,ju),e.subVectors(ju,Ku)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Dc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ar=-90,cr=1,nh=class extends tn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Nn(ar,cr,t,e);s.layers=this.layers,this.add(s);let r=new Nn(ar,cr,t,e);r.layers=this.layers,this.add(r);let o=new Nn(ar,cr,t,e);o.layers=this.layers,this.add(o);let a=new Nn(ar,cr,t,e);a.layers=this.layers,this.add(a);let c=new Nn(ar,cr,t,e);c.layers=this.layers,this.add(c);let l=new Nn(ar,cr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===zi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Aa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ua=class extends Xn{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:yr,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ih=class extends Sn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ua(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Wn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Me(5,5,5),r=new pn({name:"CubemapFromEquirect",uniforms:Sr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Fn,blending:rs});r.uniforms.tEquirect.value=e;let o=new St(s,r),a=e.minFilter;return e.minFilter===Ps&&(e.minFilter=Wn),new nh(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Qc=new H,am=new H,cm=new xe,ci=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Qc.subVectors(n,e).cross(am.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Qc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||cm.getNormalMatrix(t),s=this.coplanarPoint(Qc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ws=new qi,oa=new H,uo=class{constructor(t=new ci,e=new ci,n=new ci,s=new ci,r=new ci,o=new ci){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=zi){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],f=s[6],u=s[7],d=s[8],p=s[9],x=s[10],g=s[11],m=s[12],_=s[13],v=s[14],M=s[15];if(n[0].setComponents(c-r,u-l,g-d,M-m).normalize(),n[1].setComponents(c+r,u+l,g+d,M+m).normalize(),n[2].setComponents(c+o,u+h,g+p,M+_).normalize(),n[3].setComponents(c-o,u-h,g-p,M-_).normalize(),n[4].setComponents(c-a,u-f,g-x,M-v).normalize(),e===zi)n[5].setComponents(c+a,u+f,g+x,M+v).normalize();else if(e===Aa)n[5].setComponents(a,f,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ws.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ws.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ws)}intersectsSprite(t){return ws.center.set(0,0,0),ws.radius=.7071067811865476,ws.applyMatrix4(t.matrixWorld),this.intersectsSphere(ws)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(oa.x=s.normal.x>0?t.max.x:t.min.x,oa.y=s.normal.y>0?t.max.y:t.min.y,oa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(oa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Qf(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function lm(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,f=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){let h=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,h);else{f.sort((d,p)=>d.start-p.start);let u=0;for(let d=1;d<f.length;d++){let p=f[u],x=f[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++u,f[u]=x)}f.length=u+1;for(let d=0,p=f.length;d<p;d++){let x=f[d];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var jt=class i extends Ee{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,f=t/a,u=e/c,d=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let _=m*u-o;for(let v=0;v<l;v++){let M=v*f-r;p.push(M,-_,0),x.push(0,0,1),g.push(v/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let _=0;_<a;_++){let v=_+l*m,M=_+l*(m+1),T=_+1+l*(m+1),S=_+1+l*m;d.push(v,M,S),d.push(M,T,S)}this.setIndex(d),this.setAttribute("position",new oe(p,3)),this.setAttribute("normal",new oe(x,3)),this.setAttribute("uv",new oe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},hm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,um=`#ifdef USE_ALPHAHASH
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
#endif`,fm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,dm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gm=`#ifdef USE_AOMAP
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
#endif`,xm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vm=`#ifdef USE_BATCHING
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
#endif`,_m=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Mm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ym=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Em=`#ifdef USE_IRIDESCENCE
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
#endif`,wm=`#ifdef USE_BUMPMAP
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
#endif`,Sm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Tm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Am=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Im=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Pm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Dm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Lm=`#define PI 3.141592653589793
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
} // validated`,Um=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Nm=`vec3 transformedNormal = objectNormal;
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
#endif`,Fm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Om=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,km=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hm="gl_FragColor = linearToOutputTexel( gl_FragColor );",zm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vm=`#ifdef USE_ENVMAP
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
#endif`,Gm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Wm=`#ifdef USE_ENVMAP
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
#endif`,Xm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qm=`#ifdef USE_ENVMAP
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
#endif`,Ym=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$m=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Km=`#ifdef USE_GRADIENTMAP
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
}`,jm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,t0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,e0=`uniform bool receiveShadow;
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
#endif`,n0=`#ifdef USE_ENVMAP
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
#endif`,i0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,s0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,r0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,o0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,a0=`PhysicalMaterial material;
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
#endif`,c0=`struct PhysicalMaterial {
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
}`,l0=`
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
#endif`,h0=`#if defined( RE_IndirectDiffuse )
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
#endif`,u0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,f0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,d0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,p0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,m0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,g0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,x0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,v0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_0=`#if defined( USE_POINTS_UV )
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
#endif`,M0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,y0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,b0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,E0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,w0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,S0=`#ifdef USE_MORPHTARGETS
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
#endif`,T0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,A0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,R0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,C0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,P0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,D0=`#ifdef USE_NORMALMAP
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
#endif`,L0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,U0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,N0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,F0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,B0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,O0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,k0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,H0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,z0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,V0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,G0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,W0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,X0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,q0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Y0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Z0=`float getShadowMask() {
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
}`,$0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,J0=`#ifdef USE_SKINNING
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
#endif`,K0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,j0=`#ifdef USE_SKINNING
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
#endif`,Q0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,t1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,e1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,n1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,i1=`#ifdef USE_TRANSMISSION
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
#endif`,s1=`#ifdef USE_TRANSMISSION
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
#endif`,r1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,l1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,h1=`uniform sampler2D t2D;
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
}`,u1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,f1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,d1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,p1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m1=`#include <common>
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
}`,g1=`#if DEPTH_PACKING == 3200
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
}`,x1=`#define DISTANCE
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
}`,v1=`#define DISTANCE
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
}`,_1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,M1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y1=`uniform float scale;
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
}`,b1=`uniform vec3 diffuse;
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
}`,E1=`#include <common>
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
}`,w1=`uniform vec3 diffuse;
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
}`,S1=`#define LAMBERT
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
}`,T1=`#define LAMBERT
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
}`,A1=`#define MATCAP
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
}`,R1=`#define MATCAP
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
}`,C1=`#define NORMAL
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
}`,I1=`#define NORMAL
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
}`,P1=`#define PHONG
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
}`,D1=`#define PHONG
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
}`,L1=`#define STANDARD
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
}`,U1=`#define STANDARD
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
}`,N1=`#define TOON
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
}`,F1=`#define TOON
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
}`,B1=`uniform float size;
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
}`,O1=`uniform vec3 diffuse;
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
}`,k1=`#include <common>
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
}`,H1=`uniform vec3 color;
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
}`,z1=`uniform float rotation;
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
}`,V1=`uniform vec3 diffuse;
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
}`,_e={alphahash_fragment:hm,alphahash_pars_fragment:um,alphamap_fragment:fm,alphamap_pars_fragment:dm,alphatest_fragment:pm,alphatest_pars_fragment:mm,aomap_fragment:gm,aomap_pars_fragment:xm,batching_pars_vertex:vm,batching_vertex:_m,begin_vertex:Mm,beginnormal_vertex:ym,bsdfs:bm,iridescence_fragment:Em,bumpmap_pars_fragment:wm,clipping_planes_fragment:Sm,clipping_planes_pars_fragment:Tm,clipping_planes_pars_vertex:Am,clipping_planes_vertex:Rm,color_fragment:Cm,color_pars_fragment:Im,color_pars_vertex:Pm,color_vertex:Dm,common:Lm,cube_uv_reflection_fragment:Um,defaultnormal_vertex:Nm,displacementmap_pars_vertex:Fm,displacementmap_vertex:Bm,emissivemap_fragment:Om,emissivemap_pars_fragment:km,colorspace_fragment:Hm,colorspace_pars_fragment:zm,envmap_fragment:Vm,envmap_common_pars_fragment:Gm,envmap_pars_fragment:Wm,envmap_pars_vertex:Xm,envmap_physical_pars_fragment:n0,envmap_vertex:qm,fog_vertex:Ym,fog_pars_vertex:Zm,fog_fragment:$m,fog_pars_fragment:Jm,gradientmap_pars_fragment:Km,lightmap_pars_fragment:jm,lights_lambert_fragment:Qm,lights_lambert_pars_fragment:t0,lights_pars_begin:e0,lights_toon_fragment:i0,lights_toon_pars_fragment:s0,lights_phong_fragment:r0,lights_phong_pars_fragment:o0,lights_physical_fragment:a0,lights_physical_pars_fragment:c0,lights_fragment_begin:l0,lights_fragment_maps:h0,lights_fragment_end:u0,logdepthbuf_fragment:f0,logdepthbuf_pars_fragment:d0,logdepthbuf_pars_vertex:p0,logdepthbuf_vertex:m0,map_fragment:g0,map_pars_fragment:x0,map_particle_fragment:v0,map_particle_pars_fragment:_0,metalnessmap_fragment:M0,metalnessmap_pars_fragment:y0,morphinstance_vertex:b0,morphcolor_vertex:E0,morphnormal_vertex:w0,morphtarget_pars_vertex:S0,morphtarget_vertex:T0,normal_fragment_begin:A0,normal_fragment_maps:R0,normal_pars_fragment:C0,normal_pars_vertex:I0,normal_vertex:P0,normalmap_pars_fragment:D0,clearcoat_normal_fragment_begin:L0,clearcoat_normal_fragment_maps:U0,clearcoat_pars_fragment:N0,iridescence_pars_fragment:F0,opaque_fragment:B0,packing:O0,premultiplied_alpha_fragment:k0,project_vertex:H0,dithering_fragment:z0,dithering_pars_fragment:V0,roughnessmap_fragment:G0,roughnessmap_pars_fragment:W0,shadowmap_pars_fragment:X0,shadowmap_pars_vertex:q0,shadowmap_vertex:Y0,shadowmask_pars_fragment:Z0,skinbase_vertex:$0,skinning_pars_vertex:J0,skinning_vertex:K0,skinnormal_vertex:j0,specularmap_fragment:Q0,specularmap_pars_fragment:t1,tonemapping_fragment:e1,tonemapping_pars_fragment:n1,transmission_fragment:i1,transmission_pars_fragment:s1,uv_pars_fragment:r1,uv_pars_vertex:o1,uv_vertex:a1,worldpos_vertex:c1,background_vert:l1,background_frag:h1,backgroundCube_vert:u1,backgroundCube_frag:f1,cube_vert:d1,cube_frag:p1,depth_vert:m1,depth_frag:g1,distanceRGBA_vert:x1,distanceRGBA_frag:v1,equirect_vert:_1,equirect_frag:M1,linedashed_vert:y1,linedashed_frag:b1,meshbasic_vert:E1,meshbasic_frag:w1,meshlambert_vert:S1,meshlambert_frag:T1,meshmatcap_vert:A1,meshmatcap_frag:R1,meshnormal_vert:C1,meshnormal_frag:I1,meshphong_vert:P1,meshphong_frag:D1,meshphysical_vert:L1,meshphysical_frag:U1,meshtoon_vert:N1,meshtoon_frag:F1,points_vert:B1,points_frag:O1,shadow_vert:k1,shadow_frag:H1,sprite_vert:z1,sprite_frag:V1},Ut={common:{diffuse:{value:new Rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xe}},envmap:{envMap:{value:null},envMapRotation:{value:new xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xe},normalScale:{value:new zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0},uvTransform:{value:new xe}},sprite:{diffuse:{value:new Rt(16777215)},opacity:{value:1},center:{value:new zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}}},gi={basic:{uniforms:zn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:_e.meshbasic_vert,fragmentShader:_e.meshbasic_frag},lambert:{uniforms:zn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Rt(0)}}]),vertexShader:_e.meshlambert_vert,fragmentShader:_e.meshlambert_frag},phong:{uniforms:zn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Rt(0)},specular:{value:new Rt(1118481)},shininess:{value:30}}]),vertexShader:_e.meshphong_vert,fragmentShader:_e.meshphong_frag},standard:{uniforms:zn([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new Rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag},toon:{uniforms:zn([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new Rt(0)}}]),vertexShader:_e.meshtoon_vert,fragmentShader:_e.meshtoon_frag},matcap:{uniforms:zn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:_e.meshmatcap_vert,fragmentShader:_e.meshmatcap_frag},points:{uniforms:zn([Ut.points,Ut.fog]),vertexShader:_e.points_vert,fragmentShader:_e.points_frag},dashed:{uniforms:zn([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_e.linedashed_vert,fragmentShader:_e.linedashed_frag},depth:{uniforms:zn([Ut.common,Ut.displacementmap]),vertexShader:_e.depth_vert,fragmentShader:_e.depth_frag},normal:{uniforms:zn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:_e.meshnormal_vert,fragmentShader:_e.meshnormal_frag},sprite:{uniforms:zn([Ut.sprite,Ut.fog]),vertexShader:_e.sprite_vert,fragmentShader:_e.sprite_frag},background:{uniforms:{uvTransform:{value:new xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_e.background_vert,fragmentShader:_e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xe}},vertexShader:_e.backgroundCube_vert,fragmentShader:_e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_e.cube_vert,fragmentShader:_e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_e.equirect_vert,fragmentShader:_e.equirect_frag},distanceRGBA:{uniforms:zn([Ut.common,Ut.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_e.distanceRGBA_vert,fragmentShader:_e.distanceRGBA_frag},shadow:{uniforms:zn([Ut.lights,Ut.fog,{color:{value:new Rt(0)},opacity:{value:1}}]),vertexShader:_e.shadow_vert,fragmentShader:_e.shadow_frag}};gi.physical={uniforms:zn([gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xe},clearcoatNormalScale:{value:new zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xe},sheen:{value:0},sheenColor:{value:new Rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xe},transmissionSamplerSize:{value:new zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xe},attenuationDistance:{value:0},attenuationColor:{value:new Rt(0)},specularColor:{value:new Rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xe},anisotropyVector:{value:new zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xe}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag};var aa={r:0,b:0,g:0},Ss=new Qn,G1=new Ie;function W1(i,t,e,n,s,r,o){let a=new Rt(0),c=r===!0?0:1,l,h,f=null,u=0,d=null;function p(_){let v=_.isScene===!0?_.background:null;return v&&v.isTexture&&(v=(_.backgroundBlurriness>0?e:t).get(v)),v}function x(_){let v=!1,M=p(_);M===null?m(a,c):M&&M.isColor&&(m(M,1),v=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(_,v){let M=p(v);M&&(M.isCubeTexture||M.mapping===ec)?(h===void 0&&(h=new St(new Me(1,1,1),new pn({name:"BackgroundCubeMaterial",uniforms:Sr(gi.backgroundCube.uniforms),vertexShader:gi.backgroundCube.vertexShader,fragmentShader:gi.backgroundCube.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,S,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ss.copy(v.backgroundRotation),Ss.x*=-1,Ss.y*=-1,Ss.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ss.y*=-1,Ss.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(G1.makeRotationFromEuler(Ss)),h.material.toneMapped=Ce.getTransfer(M.colorSpace)!==He,(f!==M||u!==M.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,f=M,u=M.version,d=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new St(new jt(2,2),new pn({name:"BackgroundMaterial",uniforms:Sr(gi.background.uniforms),vertexShader:gi.background.vertexShader,fragmentShader:gi.background.fragmentShader,side:bi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Ce.getTransfer(M.colorSpace)!==He,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||u!==M.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,f=M,u=M.version,d=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function m(_,v){_.getRGB(aa,jf(i)),n.buffers.color.setClear(aa.r,aa.g,aa.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(_,v=1){a.set(_),c=v,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,m(a,c)},render:x,addToRenderList:g}}function X1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(b,F,X,Y,j){let G=!1,$=f(Y,X,F);r!==$&&(r=$,l(r.object)),G=d(b,Y,X,j),G&&p(b,Y,X,j),j!==null&&t.update(j,i.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,M(b,F,X,Y),j!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(j).buffer))}function c(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function f(b,F,X){let Y=X.wireframe===!0,j=n[b.id];j===void 0&&(j={},n[b.id]=j);let G=j[F.id];G===void 0&&(G={},j[F.id]=G);let $=G[Y];return $===void 0&&($=u(c()),G[Y]=$),$}function u(b){let F=[],X=[],Y=[];for(let j=0;j<e;j++)F[j]=0,X[j]=0,Y[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:X,attributeDivisors:Y,object:b,attributes:{},index:null}}function d(b,F,X,Y){let j=r.attributes,G=F.attributes,$=0,ht=X.getAttributes();for(let it in ht)if(ht[it].location>=0){let Mt=j[it],at=G[it];if(at===void 0&&(it==="instanceMatrix"&&b.instanceMatrix&&(at=b.instanceMatrix),it==="instanceColor"&&b.instanceColor&&(at=b.instanceColor)),Mt===void 0||Mt.attribute!==at||at&&Mt.data!==at.data)return!0;$++}return r.attributesNum!==$||r.index!==Y}function p(b,F,X,Y){let j={},G=F.attributes,$=0,ht=X.getAttributes();for(let it in ht)if(ht[it].location>=0){let Mt=G[it];Mt===void 0&&(it==="instanceMatrix"&&b.instanceMatrix&&(Mt=b.instanceMatrix),it==="instanceColor"&&b.instanceColor&&(Mt=b.instanceColor));let at={};at.attribute=Mt,Mt&&Mt.data&&(at.data=Mt.data),j[it]=at,$++}r.attributes=j,r.attributesNum=$,r.index=Y}function x(){let b=r.newAttributes;for(let F=0,X=b.length;F<X;F++)b[F]=0}function g(b){m(b,0)}function m(b,F){let X=r.newAttributes,Y=r.enabledAttributes,j=r.attributeDivisors;X[b]=1,Y[b]===0&&(i.enableVertexAttribArray(b),Y[b]=1),j[b]!==F&&(i.vertexAttribDivisor(b,F),j[b]=F)}function _(){let b=r.newAttributes,F=r.enabledAttributes;for(let X=0,Y=F.length;X<Y;X++)F[X]!==b[X]&&(i.disableVertexAttribArray(X),F[X]=0)}function v(b,F,X,Y,j,G,$){$===!0?i.vertexAttribIPointer(b,F,X,j,G):i.vertexAttribPointer(b,F,X,Y,j,G)}function M(b,F,X,Y){x();let j=Y.attributes,G=X.getAttributes(),$=F.defaultAttributeValues;for(let ht in G){let it=G[ht];if(it.location>=0){let yt=j[ht];if(yt===void 0&&(ht==="instanceMatrix"&&b.instanceMatrix&&(yt=b.instanceMatrix),ht==="instanceColor"&&b.instanceColor&&(yt=b.instanceColor)),yt!==void 0){let Mt=yt.normalized,at=yt.itemSize,pt=t.get(yt);if(pt===void 0)continue;let bt=pt.buffer,et=pt.type,nt=pt.bytesPerElement,W=et===i.INT||et===i.UNSIGNED_INT||yt.gpuType===Oh;if(yt.isInterleavedBufferAttribute){let K=yt.data,I=K.stride,O=yt.offset;if(K.isInstancedInterleavedBuffer){for(let V=0;V<it.locationSize;V++)m(it.location+V,K.meshPerAttribute);b.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let V=0;V<it.locationSize;V++)g(it.location+V);i.bindBuffer(i.ARRAY_BUFFER,bt);for(let V=0;V<it.locationSize;V++)v(it.location+V,at/it.locationSize,et,Mt,I*nt,(O+at/it.locationSize*V)*nt,W)}else{if(yt.isInstancedBufferAttribute){for(let K=0;K<it.locationSize;K++)m(it.location+K,yt.meshPerAttribute);b.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let K=0;K<it.locationSize;K++)g(it.location+K);i.bindBuffer(i.ARRAY_BUFFER,bt);for(let K=0;K<it.locationSize;K++)v(it.location+K,at/it.locationSize,et,Mt,at*nt,at/it.locationSize*K*nt,W)}}else if($!==void 0){let Mt=$[ht];if(Mt!==void 0)switch(Mt.length){case 2:i.vertexAttrib2fv(it.location,Mt);break;case 3:i.vertexAttrib3fv(it.location,Mt);break;case 4:i.vertexAttrib4fv(it.location,Mt);break;default:i.vertexAttrib1fv(it.location,Mt)}}}}_()}function T(){U();for(let b in n){let F=n[b];for(let X in F){let Y=F[X];for(let j in Y)h(Y[j].object),delete Y[j];delete F[X]}delete n[b]}}function S(b){if(n[b.id]===void 0)return;let F=n[b.id];for(let X in F){let Y=F[X];for(let j in Y)h(Y[j].object),delete Y[j];delete F[X]}delete n[b.id]}function C(b){for(let F in n){let X=n[F];if(X[b.id]===void 0)continue;let Y=X[b.id];for(let j in Y)h(Y[j].object),delete Y[j];delete X[b.id]}}function U(){E(),o=!0,r!==s&&(r=s,l(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:U,resetDefaultState:E,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function q1(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,f){f!==0&&(i.drawArraysInstanced(n,l,h,f),e.update(h,n,f))}function a(l,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let d=0;for(let p=0;p<f;p++)d+=h[p];e.update(d,n,1)}function c(l,h,f,u){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<l.length;p++)o(l[p],h[p],u[p]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,f);let p=0;for(let x=0;x<f;x++)p+=h[x]*u[x];e.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Y1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==li&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let U=C===Si&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Gi&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==_i&&!U)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=p>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:M,vertexTextures:T,maxSamples:S}}function Z1(i){let t=this,e=null,n=0,s=!1,r=!1,o=new ci,a=new xe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,x=f.clipIntersection,g=f.clipShadows,m=i.get(f);if(!s||p===null||p.length===0||r&&!g)r?h(null):l();else{let _=r?0:n,v=_*4,M=m.clippingState||null;c.value=M,M=h(p,u,v,d);for(let T=0;T!==v;++T)M[T]=e[T];m.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,p){let x=f!==null?f.length:0,g=null;if(x!==0){if(g=c.value,p!==!0||g===null){let m=d+x*4,_=u.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let v=0,M=d;v!==x;++v,M+=4)o.copy(f[v]).applyMatrix4(_,a),o.normal.toArray(g,M),g[M+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function $1(i){let t=new WeakMap;function e(o,a){return a===bl?o.mapping=yr:a===El&&(o.mapping=br),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===bl||a===El)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new ih(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Na=class extends Tr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},gr=4,Qu=[.125,.215,.35,.446,.526,.582],Cs=20,tl=new Na,tf=new Rt,el=null,nl=0,il=0,sl=!1,As=(1+Math.sqrt(5))/2,lr=1/As,ef=[new H(-As,lr,0),new H(As,lr,0),new H(-lr,0,As),new H(lr,0,As),new H(0,As,-lr),new H(0,As,lr),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],Fa=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){el=this._renderer.getRenderTarget(),nl=this._renderer.getActiveCubeFace(),il=this._renderer.getActiveMipmapLevel(),sl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(el,nl,il),this._renderer.xr.enabled=sl,t.scissorTest=!1,ca(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===yr||t.mapping===br?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),el=this._renderer.getRenderTarget(),nl=this._renderer.getActiveCubeFace(),il=this._renderer.getActiveMipmapLevel(),sl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Wn,minFilter:Wn,generateMipmaps:!1,type:Si,format:li,colorSpace:cs,depthBuffer:!1},s=nf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=nf(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=J1(r)),this._blurMaterial=K1(r,t,e)}return s}_compileMaterial(t){let e=new St(this._lodPlanes[0],t);this._renderer.compile(e,tl)}_sceneToCubeUV(t,e,n,s){let a=new Nn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor(tf),h.toneMapping=yi,h.autoClear=!1;let d=new ue({name:"PMREM.Background",side:Fn,depthWrite:!1,depthTest:!1}),p=new St(new Me,d),x=!1,g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,x=!0):(d.color.copy(tf),x=!0);for(let m=0;m<6;m++){let _=m%3;_===0?(a.up.set(0,c[m],0),a.lookAt(l[m],0,0)):_===1?(a.up.set(0,0,c[m]),a.lookAt(0,l[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,l[m]));let v=this._cubeSize;ca(s,_*v,m>2?v:0,v,v),h.setRenderTarget(s),x&&h.render(p,a),h.render(t,a)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=u,h.autoClear=f,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===yr||t.mapping===br;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=rf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=sf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new St(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;ca(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,tl)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=ef[(s-r-1)%ef.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new St(this._lodPlanes[s],l),u=l.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Cs-1),x=r/p,g=isFinite(r)?1+Math.floor(h*x):Cs;g>Cs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Cs}`);let m=[],_=0;for(let C=0;C<Cs;++C){let U=C/x,E=Math.exp(-U*U/2);m.push(E),C===0?_+=E:C<g&&(_+=2*E)}for(let C=0;C<m.length;C++)m[C]=m[C]/_;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=m,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:v}=this;u.dTheta.value=p,u.mipInt.value=v-n;let M=this._sizeLods[s],T=3*M*(s>v-gr?s-v+gr:0),S=4*(this._cubeSize-M);ca(e,T,S,3*M,2*M),c.setRenderTarget(e),c.render(f,tl)}};function J1(i){let t=[],e=[],n=[],s=i,r=i-gr+1+Qu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-gr?c=Qu[o-i+gr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,f=1+l,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,p=6,x=3,g=2,m=1,_=new Float32Array(x*p*d),v=new Float32Array(g*p*d),M=new Float32Array(m*p*d);for(let S=0;S<d;S++){let C=S%3*2/3-1,U=S>2?0:-1,E=[C,U,0,C+2/3,U,0,C+2/3,U+1,0,C,U,0,C+2/3,U+1,0,C,U+1,0];_.set(E,x*p*S),v.set(u,g*p*S);let b=[S,S,S,S,S,S];M.set(b,m*p*S)}let T=new Ee;T.setAttribute("position",new Xe(_,x)),T.setAttribute("uv",new Xe(v,g)),T.setAttribute("faceIndex",new Xe(M,m)),t.push(T),s>gr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function nf(i,t,e){let n=new Sn(i,t,e);return n.texture.mapping=ec,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ca(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function K1(i,t,e){let n=new Float32Array(Cs),s=new H(0,1,0);return new pn({name:"SphericalGaussianBlur",defines:{n:Cs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:qh(),fragmentShader:`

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
		`,blending:rs,depthTest:!1,depthWrite:!1})}function sf(){return new pn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:qh(),fragmentShader:`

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
		`,blending:rs,depthTest:!1,depthWrite:!1})}function rf(){return new pn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:qh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:rs,depthTest:!1,depthWrite:!1})}function qh(){return`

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
	`}function j1(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===bl||c===El,h=c===yr||c===br;if(l||h){let f=t.get(a),u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new Fa(i)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Fa(i)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Q1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&no("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function tg(i,t,e,n){let s={},r=new WeakMap;function o(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let p in u.attributes)t.remove(u.attributes[p]);for(let p in u.morphAttributes){let x=u.morphAttributes[p];for(let g=0,m=x.length;g<m;g++)t.remove(x[g])}u.removeEventListener("dispose",o),delete s[u.id];let d=r.get(u);d&&(t.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function c(f){let u=f.attributes;for(let p in u)t.update(u[p],i.ARRAY_BUFFER);let d=f.morphAttributes;for(let p in d){let x=d[p];for(let g=0,m=x.length;g<m;g++)t.update(x[g],i.ARRAY_BUFFER)}}function l(f){let u=[],d=f.index,p=f.attributes.position,x=0;if(d!==null){let _=d.array;x=d.version;for(let v=0,M=_.length;v<M;v+=3){let T=_[v+0],S=_[v+1],C=_[v+2];u.push(T,S,S,C,C,T)}}else if(p!==void 0){let _=p.array;x=p.version;for(let v=0,M=_.length/3-1;v<M;v+=3){let T=v+0,S=v+1,C=v+2;u.push(T,S,S,C,C,T)}}else return;let g=new(Jf(u)?La:Da)(u,1);g.version=x;let m=r.get(f);m&&t.remove(m),r.set(f,g)}function h(f){let u=r.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function eg(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,d){i.drawElements(n,d,r,u*o),e.update(d,n,1)}function l(u,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,u*o,p),e.update(d,n,p))}function h(u,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];e.update(g,n,1)}function f(u,d,p,x){if(p===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<u.length;m++)l(u[m]/o,d[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,u,0,x,0,p);let m=0;for(let _=0;_<p;_++)m+=d[_]*x[_];e.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function ng(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function ig(i,t,e){let n=new WeakMap,s=new Ve;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let E=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",E)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],v=0;d===!0&&(v=1),p===!0&&(v=2),x===!0&&(v=3);let M=a.attributes.position.count*v,T=1;M>t.maxTextureSize&&(T=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let S=new Float32Array(M*T*4*f),C=new Ia(S,M,T,f);C.type=_i,C.needsUpdate=!0;let U=v*4;for(let b=0;b<f;b++){let F=g[b],X=m[b],Y=_[b],j=M*T*4*b;for(let G=0;G<F.count;G++){let $=G*U;d===!0&&(s.fromBufferAttribute(F,G),S[j+$+0]=s.x,S[j+$+1]=s.y,S[j+$+2]=s.z,S[j+$+3]=0),p===!0&&(s.fromBufferAttribute(X,G),S[j+$+4]=s.x,S[j+$+5]=s.y,S[j+$+6]=s.z,S[j+$+7]=0),x===!0&&(s.fromBufferAttribute(Y,G),S[j+$+8]=s.x,S[j+$+9]=s.y,S[j+$+10]=s.z,S[j+$+11]=Y.itemSize===4?s.w:1)}}u={count:f,texture:C,size:new zt(M,T)},n.set(a,u),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let p=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function sg(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,f=t.get(c,h);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return f}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Ar=class extends Xn{constructor(t,e,n,s,r,o,a,c,l,h=xr){if(h!==xr&&h!==wr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===xr&&(n=Wi),n===void 0&&h===wr&&(n=Er),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Cn,this.minFilter=c!==void 0?c:Cn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},td=new Xn,of=new Ar(1,1),ed=new Ia,nd=new eh,id=new Ua,af=[],cf=[],lf=new Float32Array(16),hf=new Float32Array(9),uf=new Float32Array(4);function Ir(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=af[s];if(r===void 0&&(r=new Float32Array(s),af[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function vn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function _n(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ic(i,t){let e=cf[t];e===void 0&&(e=new Int32Array(t),cf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function rg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function og(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;i.uniform2fv(this.addr,t),_n(e,t)}}function ag(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(vn(e,t))return;i.uniform3fv(this.addr,t),_n(e,t)}}function cg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;i.uniform4fv(this.addr,t),_n(e,t)}}function lg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(vn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),_n(e,t)}else{if(vn(e,n))return;uf.set(n),i.uniformMatrix2fv(this.addr,!1,uf),_n(e,n)}}function hg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(vn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),_n(e,t)}else{if(vn(e,n))return;hf.set(n),i.uniformMatrix3fv(this.addr,!1,hf),_n(e,n)}}function ug(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(vn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),_n(e,t)}else{if(vn(e,n))return;lf.set(n),i.uniformMatrix4fv(this.addr,!1,lf),_n(e,n)}}function fg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function dg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;i.uniform2iv(this.addr,t),_n(e,t)}}function pg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(vn(e,t))return;i.uniform3iv(this.addr,t),_n(e,t)}}function mg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;i.uniform4iv(this.addr,t),_n(e,t)}}function gg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function xg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;i.uniform2uiv(this.addr,t),_n(e,t)}}function vg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(vn(e,t))return;i.uniform3uiv(this.addr,t),_n(e,t)}}function _g(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;i.uniform4uiv(this.addr,t),_n(e,t)}}function Mg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(of.compareFunction=$f,r=of):r=td,e.setTexture2D(t||r,s)}function yg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||nd,s)}function bg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||id,s)}function Eg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ed,s)}function wg(i){switch(i){case 5126:return rg;case 35664:return og;case 35665:return ag;case 35666:return cg;case 35674:return lg;case 35675:return hg;case 35676:return ug;case 5124:case 35670:return fg;case 35667:case 35671:return dg;case 35668:case 35672:return pg;case 35669:case 35673:return mg;case 5125:return gg;case 36294:return xg;case 36295:return vg;case 36296:return _g;case 35678:case 36198:case 36298:case 36306:case 35682:return Mg;case 35679:case 36299:case 36307:return yg;case 35680:case 36300:case 36308:case 36293:return bg;case 36289:case 36303:case 36311:case 36292:return Eg}}function Sg(i,t){i.uniform1fv(this.addr,t)}function Tg(i,t){let e=Ir(t,this.size,2);i.uniform2fv(this.addr,e)}function Ag(i,t){let e=Ir(t,this.size,3);i.uniform3fv(this.addr,e)}function Rg(i,t){let e=Ir(t,this.size,4);i.uniform4fv(this.addr,e)}function Cg(i,t){let e=Ir(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Ig(i,t){let e=Ir(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Pg(i,t){let e=Ir(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Dg(i,t){i.uniform1iv(this.addr,t)}function Lg(i,t){i.uniform2iv(this.addr,t)}function Ug(i,t){i.uniform3iv(this.addr,t)}function Ng(i,t){i.uniform4iv(this.addr,t)}function Fg(i,t){i.uniform1uiv(this.addr,t)}function Bg(i,t){i.uniform2uiv(this.addr,t)}function Og(i,t){i.uniform3uiv(this.addr,t)}function kg(i,t){i.uniform4uiv(this.addr,t)}function Hg(i,t,e){let n=this.cache,s=t.length,r=ic(e,s);vn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||td,r[o])}function zg(i,t,e){let n=this.cache,s=t.length,r=ic(e,s);vn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||nd,r[o])}function Vg(i,t,e){let n=this.cache,s=t.length,r=ic(e,s);vn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||id,r[o])}function Gg(i,t,e){let n=this.cache,s=t.length,r=ic(e,s);vn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||ed,r[o])}function Wg(i){switch(i){case 5126:return Sg;case 35664:return Tg;case 35665:return Ag;case 35666:return Rg;case 35674:return Cg;case 35675:return Ig;case 35676:return Pg;case 5124:case 35670:return Dg;case 35667:case 35671:return Lg;case 35668:case 35672:return Ug;case 35669:case 35673:return Ng;case 5125:return Fg;case 36294:return Bg;case 36295:return Og;case 36296:return kg;case 35678:case 36198:case 36298:case 36306:case 35682:return Hg;case 35679:case 36299:case 36307:return zg;case 35680:case 36300:case 36308:case 36293:return Vg;case 36289:case 36303:case 36311:case 36292:return Gg}}var sh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=wg(e.type)}},rh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Wg(e.type)}},oh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},rl=/(\w+)(\])?(\[|\.)?/g;function ff(i,t){i.seq.push(t),i.map[t.id]=t}function Xg(i,t,e){let n=i.name,s=n.length;for(rl.lastIndex=0;;){let r=rl.exec(n),o=rl.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){ff(e,l===void 0?new sh(a,i,t):new rh(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new oh(a),ff(e,f)),e=f}}}var _r=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Xg(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function df(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var qg=37297,Yg=0;function Zg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var pf=new xe;function $g(i){Ce._getMatrix(pf,Ce.workingColorSpace,i);let t=`mat3( ${pf.elements.map(e=>e.toFixed(4))} )`;switch(Ce.getTransfer(i)){case nc:return[t,"LinearTransferOETF"];case He:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function mf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Zg(i.getShaderSource(t),o)}else return s}function Jg(i,t){let e=$g(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Kg(i,t){let e;switch(t){case Ep:e="Linear";break;case wp:e="Reinhard";break;case Sp:e="Cineon";break;case Tp:e="ACESFilmic";break;case Rp:e="AgX";break;case Cp:e="Neutral";break;case Ap:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var la=new H;function jg(){Ce.getLuminanceCoefficients(la);let i=la.x.toFixed(4),t=la.y.toFixed(4),e=la.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Qg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(io).join(`
`)}function tx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ex(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function io(i){return i!==""}function gf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function xf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var nx=/^[ \t]*#include +<([\w\d./]+)>/gm;function ah(i){return i.replace(nx,sx)}var ix=new Map;function sx(i,t){let e=_e[t];if(e===void 0){let n=ix.get(t);if(n!==void 0)e=_e[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ah(e)}var rx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vf(i){return i.replace(rx,ox)}function ox(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function _f(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function ax(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Of?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Fh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Hi&&(t="SHADOWMAP_TYPE_VSM"),t}function cx(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case yr:case br:t="ENVMAP_TYPE_CUBE";break;case ec:t="ENVMAP_TYPE_CUBE_UV";break}return t}function lx(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===br&&(t="ENVMAP_MODE_REFRACTION"),t}function hx(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Bh:t="ENVMAP_BLENDING_MULTIPLY";break;case yp:t="ENVMAP_BLENDING_MIX";break;case bp:t="ENVMAP_BLENDING_ADD";break}return t}function ux(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function fx(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=ax(e),l=cx(e),h=lx(e),f=hx(e),u=ux(e),d=Qg(e),p=tx(r),x=s.createProgram(),g,m,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(io).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(io).join(`
`),m.length>0&&(m+=`
`)):(g=[_f(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(io).join(`
`),m=[_f(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==yi?"#define TONE_MAPPING":"",e.toneMapping!==yi?_e.tonemapping_pars_fragment:"",e.toneMapping!==yi?Kg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",_e.colorspace_pars_fragment,Jg("linearToOutputTexel",e.outputColorSpace),jg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(io).join(`
`)),o=ah(o),o=gf(o,e),o=xf(o,e),a=ah(a),a=gf(a,e),a=xf(a,e),o=vf(o),a=vf(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Ta?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ta?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=_+g+o,M=_+m+a,T=df(s,s.VERTEX_SHADER,v),S=df(s,s.FRAGMENT_SHADER,M);s.attachShader(x,T),s.attachShader(x,S),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function C(F){if(i.debug.checkShaderErrors){let X=s.getProgramInfoLog(x).trim(),Y=s.getShaderInfoLog(T).trim(),j=s.getShaderInfoLog(S).trim(),G=!0,$=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,T,S);else{let ht=mf(s,T,"vertex"),it=mf(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+X+`
`+ht+`
`+it)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(Y===""||j==="")&&($=!1);$&&(F.diagnostics={runnable:G,programLog:X,vertexShader:{log:Y,prefix:g},fragmentShader:{log:j,prefix:m}})}s.deleteShader(T),s.deleteShader(S),U=new _r(s,x),E=ex(s,x)}let U;this.getUniforms=function(){return U===void 0&&C(this),U};let E;this.getAttributes=function(){return E===void 0&&C(this),E};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(x,qg)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Yg++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=S,this}var dx=0,ch=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new lh(t),e.set(t,n)),n}},lh=class{constructor(t){this.id=dx++,this.code=t,this.usedTimes=0}};function px(i,t,e,n,s,r,o){let a=new Pa,c=new ch,l=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures,d=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(E){return l.add(E),E===0?"uv":`uv${E}`}function g(E,b,F,X,Y){let j=X.fog,G=Y.geometry,$=E.isMeshStandardMaterial?X.environment:null,ht=(E.isMeshStandardMaterial?e:t).get(E.envMap||$),it=ht&&ht.mapping===ec?ht.image.height:null,yt=p[E.type];E.precision!==null&&(d=s.getMaxPrecision(E.precision),d!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",d,"instead."));let Mt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,at=Mt!==void 0?Mt.length:0,pt=0;G.morphAttributes.position!==void 0&&(pt=1),G.morphAttributes.normal!==void 0&&(pt=2),G.morphAttributes.color!==void 0&&(pt=3);let bt,et,nt,W;if(yt){let Ae=gi[yt];bt=Ae.vertexShader,et=Ae.fragmentShader}else bt=E.vertexShader,et=E.fragmentShader,c.update(E),nt=c.getVertexShaderID(E),W=c.getFragmentShaderID(E);let K=i.getRenderTarget(),I=i.state.buffers.depth.getReversed(),O=Y.isInstancedMesh===!0,V=Y.isBatchedMesh===!0,L=!!E.map,D=!!E.matcap,z=!!ht,A=!!E.aoMap,ut=!!E.lightMap,st=!!E.bumpMap,wt=!!E.normalMap,Et=!!E.displacementMap,Qt=!!E.emissiveMap,Bt=!!E.metalnessMap,N=!!E.roughnessMap,w=E.anisotropy>0,tt=E.clearcoat>0,ft=E.dispersion>0,xt=E.iridescence>0,dt=E.sheen>0,kt=E.transmission>0,Pt=w&&!!E.anisotropyMap,Ot=tt&&!!E.clearcoatMap,Nt=tt&&!!E.clearcoatNormalMap,gt=tt&&!!E.clearcoatRoughnessMap,Ct=xt&&!!E.iridescenceMap,Ht=xt&&!!E.iridescenceThicknessMap,Wt=dt&&!!E.sheenColorMap,Dt=dt&&!!E.sheenRoughnessMap,ee=!!E.specularMap,ne=!!E.specularColorMap,Ue=!!E.specularIntensityMap,q=kt&&!!E.transmissionMap,At=kt&&!!E.thicknessMap,ct=!!E.gradientMap,mt=!!E.alphaMap,Lt=E.alphaTest>0,It=!!E.alphaHash,he=!!E.extensions,Ze=yi;E.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Ze=i.toneMapping);let Mn={shaderID:yt,shaderType:E.type,shaderName:E.name,vertexShader:bt,fragmentShader:et,defines:E.defines,customVertexShaderID:nt,customFragmentShaderID:W,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:d,batching:V,batchingColor:V&&Y._colorsTexture!==null,instancing:O,instancingColor:O&&Y.instanceColor!==null,instancingMorph:O&&Y.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:K===null?i.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:cs,alphaToCoverage:!!E.alphaToCoverage,map:L,matcap:D,envMap:z,envMapMode:z&&ht.mapping,envMapCubeUVHeight:it,aoMap:A,lightMap:ut,bumpMap:st,normalMap:wt,displacementMap:u&&Et,emissiveMap:Qt,normalMapObjectSpace:wt&&E.normalMapType===Dp,normalMapTangentSpace:wt&&E.normalMapType===Xh,metalnessMap:Bt,roughnessMap:N,anisotropy:w,anisotropyMap:Pt,clearcoat:tt,clearcoatMap:Ot,clearcoatNormalMap:Nt,clearcoatRoughnessMap:gt,dispersion:ft,iridescence:xt,iridescenceMap:Ct,iridescenceThicknessMap:Ht,sheen:dt,sheenColorMap:Wt,sheenRoughnessMap:Dt,specularMap:ee,specularColorMap:ne,specularIntensityMap:Ue,transmission:kt,transmissionMap:q,thicknessMap:At,gradientMap:ct,opaque:E.transparent===!1&&E.blending===Mi&&E.alphaToCoverage===!1,alphaMap:mt,alphaTest:Lt,alphaHash:It,combine:E.combine,mapUv:L&&x(E.map.channel),aoMapUv:A&&x(E.aoMap.channel),lightMapUv:ut&&x(E.lightMap.channel),bumpMapUv:st&&x(E.bumpMap.channel),normalMapUv:wt&&x(E.normalMap.channel),displacementMapUv:Et&&x(E.displacementMap.channel),emissiveMapUv:Qt&&x(E.emissiveMap.channel),metalnessMapUv:Bt&&x(E.metalnessMap.channel),roughnessMapUv:N&&x(E.roughnessMap.channel),anisotropyMapUv:Pt&&x(E.anisotropyMap.channel),clearcoatMapUv:Ot&&x(E.clearcoatMap.channel),clearcoatNormalMapUv:Nt&&x(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:gt&&x(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Ct&&x(E.iridescenceMap.channel),iridescenceThicknessMapUv:Ht&&x(E.iridescenceThicknessMap.channel),sheenColorMapUv:Wt&&x(E.sheenColorMap.channel),sheenRoughnessMapUv:Dt&&x(E.sheenRoughnessMap.channel),specularMapUv:ee&&x(E.specularMap.channel),specularColorMapUv:ne&&x(E.specularColorMap.channel),specularIntensityMapUv:Ue&&x(E.specularIntensityMap.channel),transmissionMapUv:q&&x(E.transmissionMap.channel),thicknessMapUv:At&&x(E.thicknessMap.channel),alphaMapUv:mt&&x(E.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(wt||w),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:Y.isPoints===!0&&!!G.attributes.uv&&(L||mt),fog:!!j,useFog:E.fog===!0,fogExp2:!!j&&j.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:I,skinning:Y.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:pt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ze,decodeVideoTexture:L&&E.map.isVideoTexture===!0&&Ce.getTransfer(E.map.colorSpace)===He,decodeVideoTextureEmissive:Qt&&E.emissiveMap.isVideoTexture===!0&&Ce.getTransfer(E.emissiveMap.colorSpace)===He,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===me,flipSided:E.side===Fn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:he&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(he&&E.extensions.multiDraw===!0||V)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Mn.vertexUv1s=l.has(1),Mn.vertexUv2s=l.has(2),Mn.vertexUv3s=l.has(3),l.clear(),Mn}function m(E){let b=[];if(E.shaderID?b.push(E.shaderID):(b.push(E.customVertexShaderID),b.push(E.customFragmentShaderID)),E.defines!==void 0)for(let F in E.defines)b.push(F),b.push(E.defines[F]);return E.isRawShaderMaterial===!1&&(_(b,E),v(b,E),b.push(i.outputColorSpace)),b.push(E.customProgramCacheKey),b.join()}function _(E,b){E.push(b.precision),E.push(b.outputColorSpace),E.push(b.envMapMode),E.push(b.envMapCubeUVHeight),E.push(b.mapUv),E.push(b.alphaMapUv),E.push(b.lightMapUv),E.push(b.aoMapUv),E.push(b.bumpMapUv),E.push(b.normalMapUv),E.push(b.displacementMapUv),E.push(b.emissiveMapUv),E.push(b.metalnessMapUv),E.push(b.roughnessMapUv),E.push(b.anisotropyMapUv),E.push(b.clearcoatMapUv),E.push(b.clearcoatNormalMapUv),E.push(b.clearcoatRoughnessMapUv),E.push(b.iridescenceMapUv),E.push(b.iridescenceThicknessMapUv),E.push(b.sheenColorMapUv),E.push(b.sheenRoughnessMapUv),E.push(b.specularMapUv),E.push(b.specularColorMapUv),E.push(b.specularIntensityMapUv),E.push(b.transmissionMapUv),E.push(b.thicknessMapUv),E.push(b.combine),E.push(b.fogExp2),E.push(b.sizeAttenuation),E.push(b.morphTargetsCount),E.push(b.morphAttributeCount),E.push(b.numDirLights),E.push(b.numPointLights),E.push(b.numSpotLights),E.push(b.numSpotLightMaps),E.push(b.numHemiLights),E.push(b.numRectAreaLights),E.push(b.numDirLightShadows),E.push(b.numPointLightShadows),E.push(b.numSpotLightShadows),E.push(b.numSpotLightShadowsWithMaps),E.push(b.numLightProbes),E.push(b.shadowMapType),E.push(b.toneMapping),E.push(b.numClippingPlanes),E.push(b.numClipIntersection),E.push(b.depthPacking)}function v(E,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),E.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),E.push(a.mask)}function M(E){let b=p[E.type],F;if(b){let X=gi[b];F=sm.clone(X.uniforms)}else F=E.uniforms;return F}function T(E,b){let F;for(let X=0,Y=h.length;X<Y;X++){let j=h[X];if(j.cacheKey===b){F=j,++F.usedTimes;break}}return F===void 0&&(F=new fx(i,b,E,r),h.push(F)),F}function S(E){if(--E.usedTimes===0){let b=h.indexOf(E);h[b]=h[h.length-1],h.pop(),E.destroy()}}function C(E){c.remove(E)}function U(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:M,acquireProgram:T,releaseProgram:S,releaseShaderCache:C,programs:h,dispose:U}}function mx(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function gx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Mf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function yf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,u,d,p,x,g){let m=i[t];return m===void 0?(m={id:f.id,object:f,geometry:u,material:d,groupOrder:p,renderOrder:f.renderOrder,z:x,group:g},i[t]=m):(m.id=f.id,m.object=f,m.geometry=u,m.material=d,m.groupOrder=p,m.renderOrder=f.renderOrder,m.z=x,m.group=g),t++,m}function a(f,u,d,p,x,g){let m=o(f,u,d,p,x,g);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):e.push(m)}function c(f,u,d,p,x,g){let m=o(f,u,d,p,x,g);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):e.unshift(m)}function l(f,u){e.length>1&&e.sort(f||gx),n.length>1&&n.sort(u||Mf),s.length>1&&s.sort(u||Mf)}function h(){for(let f=t,u=i.length;f<u;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function xx(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new yf,i.set(n,[o])):s>=r.length?(o=new yf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function vx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new H,color:new Rt};break;case"SpotLight":e={position:new H,direction:new H,color:new Rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new Rt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new Rt,groundColor:new Rt};break;case"RectAreaLight":e={color:new Rt,position:new H,halfWidth:new H,halfHeight:new H};break}return i[t.id]=e,e}}}function _x(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Mx=0;function yx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function bx(i){let t=new vx,e=_x(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new H);let s=new H,r=new Ie,o=new Ie;function a(l){let h=0,f=0,u=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let d=0,p=0,x=0,g=0,m=0,_=0,v=0,M=0,T=0,S=0,C=0;l.sort(yx);for(let E=0,b=l.length;E<b;E++){let F=l[E],X=F.color,Y=F.intensity,j=F.distance,G=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)h+=X.r*Y,f+=X.g*Y,u+=X.b*Y;else if(F.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(F.sh.coefficients[$],Y);C++}else if(F.isDirectionalLight){let $=t.get(F);if($.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let ht=F.shadow,it=e.get(F);it.shadowIntensity=ht.intensity,it.shadowBias=ht.bias,it.shadowNormalBias=ht.normalBias,it.shadowRadius=ht.radius,it.shadowMapSize=ht.mapSize,n.directionalShadow[d]=it,n.directionalShadowMap[d]=G,n.directionalShadowMatrix[d]=F.shadow.matrix,_++}n.directional[d]=$,d++}else if(F.isSpotLight){let $=t.get(F);$.position.setFromMatrixPosition(F.matrixWorld),$.color.copy(X).multiplyScalar(Y),$.distance=j,$.coneCos=Math.cos(F.angle),$.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),$.decay=F.decay,n.spot[x]=$;let ht=F.shadow;if(F.map&&(n.spotLightMap[T]=F.map,T++,ht.updateMatrices(F),F.castShadow&&S++),n.spotLightMatrix[x]=ht.matrix,F.castShadow){let it=e.get(F);it.shadowIntensity=ht.intensity,it.shadowBias=ht.bias,it.shadowNormalBias=ht.normalBias,it.shadowRadius=ht.radius,it.shadowMapSize=ht.mapSize,n.spotShadow[x]=it,n.spotShadowMap[x]=G,M++}x++}else if(F.isRectAreaLight){let $=t.get(F);$.color.copy(X).multiplyScalar(Y),$.halfWidth.set(F.width*.5,0,0),$.halfHeight.set(0,F.height*.5,0),n.rectArea[g]=$,g++}else if(F.isPointLight){let $=t.get(F);if($.color.copy(F.color).multiplyScalar(F.intensity),$.distance=F.distance,$.decay=F.decay,F.castShadow){let ht=F.shadow,it=e.get(F);it.shadowIntensity=ht.intensity,it.shadowBias=ht.bias,it.shadowNormalBias=ht.normalBias,it.shadowRadius=ht.radius,it.shadowMapSize=ht.mapSize,it.shadowCameraNear=ht.camera.near,it.shadowCameraFar=ht.camera.far,n.pointShadow[p]=it,n.pointShadowMap[p]=G,n.pointShadowMatrix[p]=F.shadow.matrix,v++}n.point[p]=$,p++}else if(F.isHemisphereLight){let $=t.get(F);$.skyColor.copy(F.color).multiplyScalar(Y),$.groundColor.copy(F.groundColor).multiplyScalar(Y),n.hemi[m]=$,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ut.LTC_FLOAT_1,n.rectAreaLTC2=Ut.LTC_FLOAT_2):(n.rectAreaLTC1=Ut.LTC_HALF_1,n.rectAreaLTC2=Ut.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let U=n.hash;(U.directionalLength!==d||U.pointLength!==p||U.spotLength!==x||U.rectAreaLength!==g||U.hemiLength!==m||U.numDirectionalShadows!==_||U.numPointShadows!==v||U.numSpotShadows!==M||U.numSpotMaps!==T||U.numLightProbes!==C)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=M+T-S,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=C,U.directionalLength=d,U.pointLength=p,U.spotLength=x,U.rectAreaLength=g,U.hemiLength=m,U.numDirectionalShadows=_,U.numPointShadows=v,U.numSpotShadows=M,U.numSpotMaps=T,U.numLightProbes=C,n.version=Mx++)}function c(l,h){let f=0,u=0,d=0,p=0,x=0,g=h.matrixWorldInverse;for(let m=0,_=l.length;m<_;m++){let v=l[m];if(v.isDirectionalLight){let M=n.directional[f];M.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),f++}else if(v.isSpotLight){let M=n.spot[d];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),d++}else if(v.isRectAreaLight){let M=n.rectArea[p];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),M.halfWidth.set(v.width*.5,0,0),M.halfHeight.set(0,v.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),p++}else if(v.isPointLight){let M=n.point[u];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(g),u++}else if(v.isHemisphereLight){let M=n.hemi[x];M.direction.setFromMatrixPosition(v.matrixWorld),M.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:n}}function bf(i){let t=new bx(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Ex(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new bf(i),t.set(s,[a])):r>=o.length?(a=new bf(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Ds=class extends hi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Pp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},fo=class extends hi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},wx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Sx=`uniform sampler2D shadow_pass;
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
}`;function Tx(i,t,e){let n=new uo,s=new zt,r=new zt,o=new Ve,a=new Ds({depthPacking:bo}),c=new fo,l={},h=e.maxTextureSize,f={[bi]:Fn,[Fn]:bi,[me]:me},u=new pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new zt},radius:{value:4}},vertexShader:wx,fragmentShader:Sx}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new Ee;p.setAttribute("position",new Xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new St(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Of;let m=this.type;this.render=function(S,C,U){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;let E=i.getRenderTarget(),b=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),X=i.state;X.setBlending(rs),X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let Y=m!==Hi&&this.type===Hi,j=m===Hi&&this.type!==Hi;for(let G=0,$=S.length;G<$;G++){let ht=S[G],it=ht.shadow;if(it===void 0){console.warn("THREE.WebGLShadowMap:",ht,"has no shadow.");continue}if(it.autoUpdate===!1&&it.needsUpdate===!1)continue;s.copy(it.mapSize);let yt=it.getFrameExtents();if(s.multiply(yt),r.copy(it.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/yt.x),s.x=r.x*yt.x,it.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/yt.y),s.y=r.y*yt.y,it.mapSize.y=r.y)),it.map===null||Y===!0||j===!0){let at=this.type!==Hi?{minFilter:Cn,magFilter:Cn}:{};it.map!==null&&it.map.dispose(),it.map=new Sn(s.x,s.y,at),it.map.texture.name=ht.name+".shadowMap",it.camera.updateProjectionMatrix()}i.setRenderTarget(it.map),i.clear();let Mt=it.getViewportCount();for(let at=0;at<Mt;at++){let pt=it.getViewport(at);o.set(r.x*pt.x,r.y*pt.y,r.x*pt.z,r.y*pt.w),X.viewport(o),it.updateMatrices(ht,at),n=it.getFrustum(),M(C,U,it.camera,ht,this.type)}it.isPointLightShadow!==!0&&this.type===Hi&&_(it,U),it.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(E,b,F)};function _(S,C){let U=t.update(x);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Sn(s.x,s.y)),u.uniforms.shadow_pass.value=S.map.texture,u.uniforms.resolution.value=S.mapSize,u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(C,null,U,u,x,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(C,null,U,d,x,null)}function v(S,C,U,E){let b=null,F=U.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(F!==void 0)b=F;else if(b=U.isPointLight===!0?c:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let X=b.uuid,Y=C.uuid,j=l[X];j===void 0&&(j={},l[X]=j);let G=j[Y];G===void 0&&(G=b.clone(),j[Y]=G,C.addEventListener("dispose",T)),b=G}if(b.visible=C.visible,b.wireframe=C.wireframe,E===Hi?b.side=C.shadowSide!==null?C.shadowSide:C.side:b.side=C.shadowSide!==null?C.shadowSide:f[C.side],b.alphaMap=C.alphaMap,b.alphaTest=C.alphaTest,b.map=C.map,b.clipShadows=C.clipShadows,b.clippingPlanes=C.clippingPlanes,b.clipIntersection=C.clipIntersection,b.displacementMap=C.displacementMap,b.displacementScale=C.displacementScale,b.displacementBias=C.displacementBias,b.wireframeLinewidth=C.wireframeLinewidth,b.linewidth=C.linewidth,U.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let X=i.properties.get(b);X.light=U}return b}function M(S,C,U,E,b){if(S.visible===!1)return;if(S.layers.test(C.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&b===Hi)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,S.matrixWorld);let Y=t.update(S),j=S.material;if(Array.isArray(j)){let G=Y.groups;for(let $=0,ht=G.length;$<ht;$++){let it=G[$],yt=j[it.materialIndex];if(yt&&yt.visible){let Mt=v(S,yt,E,b);S.onBeforeShadow(i,S,C,U,Y,Mt,it),i.renderBufferDirect(U,null,Y,Mt,S,it),S.onAfterShadow(i,S,C,U,Y,Mt,it)}}}else if(j.visible){let G=v(S,j,E,b);S.onBeforeShadow(i,S,C,U,Y,G,null),i.renderBufferDirect(U,null,Y,G,S,null),S.onAfterShadow(i,S,C,U,Y,G,null)}}let X=S.children;for(let Y=0,j=X.length;Y<j;Y++)M(X[Y],C,U,E,b)}function T(S){S.target.removeEventListener("dispose",T);for(let U in l){let E=l[U],b=S.target.uuid;b in E&&(E[b].dispose(),delete E[b])}}}var Ax={[ml]:gl,[xl]:Ml,[vl]:yl,[Mr]:_l,[gl]:ml,[Ml]:xl,[yl]:vl,[_l]:Mr};function Rx(i,t){function e(){let q=!1,At=new Ve,ct=null,mt=new Ve(0,0,0,0);return{setMask:function(Lt){ct!==Lt&&!q&&(i.colorMask(Lt,Lt,Lt,Lt),ct=Lt)},setLocked:function(Lt){q=Lt},setClear:function(Lt,It,he,Ze,Mn){Mn===!0&&(Lt*=Ze,It*=Ze,he*=Ze),At.set(Lt,It,he,Ze),mt.equals(At)===!1&&(i.clearColor(Lt,It,he,Ze),mt.copy(At))},reset:function(){q=!1,ct=null,mt.set(-1,0,0,0)}}}function n(){let q=!1,At=!1,ct=null,mt=null,Lt=null;return{setReversed:function(It){if(At!==It){let he=t.get("EXT_clip_control");At?he.clipControlEXT(he.LOWER_LEFT_EXT,he.ZERO_TO_ONE_EXT):he.clipControlEXT(he.LOWER_LEFT_EXT,he.NEGATIVE_ONE_TO_ONE_EXT);let Ze=Lt;Lt=null,this.setClear(Ze)}At=It},getReversed:function(){return At},setTest:function(It){It?K(i.DEPTH_TEST):I(i.DEPTH_TEST)},setMask:function(It){ct!==It&&!q&&(i.depthMask(It),ct=It)},setFunc:function(It){if(At&&(It=Ax[It]),mt!==It){switch(It){case ml:i.depthFunc(i.NEVER);break;case gl:i.depthFunc(i.ALWAYS);break;case xl:i.depthFunc(i.LESS);break;case Mr:i.depthFunc(i.LEQUAL);break;case vl:i.depthFunc(i.EQUAL);break;case _l:i.depthFunc(i.GEQUAL);break;case Ml:i.depthFunc(i.GREATER);break;case yl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}mt=It}},setLocked:function(It){q=It},setClear:function(It){Lt!==It&&(At&&(It=1-It),i.clearDepth(It),Lt=It)},reset:function(){q=!1,ct=null,mt=null,Lt=null,At=!1}}}function s(){let q=!1,At=null,ct=null,mt=null,Lt=null,It=null,he=null,Ze=null,Mn=null;return{setTest:function(Ae){q||(Ae?K(i.STENCIL_TEST):I(i.STENCIL_TEST))},setMask:function(Ae){At!==Ae&&!q&&(i.stencilMask(Ae),At=Ae)},setFunc:function(Ae,yn,$n){(ct!==Ae||mt!==yn||Lt!==$n)&&(i.stencilFunc(Ae,yn,$n),ct=Ae,mt=yn,Lt=$n)},setOp:function(Ae,yn,$n){(It!==Ae||he!==yn||Ze!==$n)&&(i.stencilOp(Ae,yn,$n),It=Ae,he=yn,Ze=$n)},setLocked:function(Ae){q=Ae},setClear:function(Ae){Mn!==Ae&&(i.clearStencil(Ae),Mn=Ae)},reset:function(){q=!1,At=null,ct=null,mt=null,Lt=null,It=null,he=null,Ze=null,Mn=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},f={},u=new WeakMap,d=[],p=null,x=!1,g=null,m=null,_=null,v=null,M=null,T=null,S=null,C=new Rt(0,0,0),U=0,E=!1,b=null,F=null,X=null,Y=null,j=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,ht=0,it=i.getParameter(i.VERSION);it.indexOf("WebGL")!==-1?(ht=parseFloat(/^WebGL (\d)/.exec(it)[1]),$=ht>=1):it.indexOf("OpenGL ES")!==-1&&(ht=parseFloat(/^OpenGL ES (\d)/.exec(it)[1]),$=ht>=2);let yt=null,Mt={},at=i.getParameter(i.SCISSOR_BOX),pt=i.getParameter(i.VIEWPORT),bt=new Ve().fromArray(at),et=new Ve().fromArray(pt);function nt(q,At,ct,mt){let Lt=new Uint8Array(4),It=i.createTexture();i.bindTexture(q,It),i.texParameteri(q,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(q,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let he=0;he<ct;he++)q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY?i.texImage3D(At,0,i.RGBA,1,1,mt,0,i.RGBA,i.UNSIGNED_BYTE,Lt):i.texImage2D(At+he,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Lt);return It}let W={};W[i.TEXTURE_2D]=nt(i.TEXTURE_2D,i.TEXTURE_2D,1),W[i.TEXTURE_CUBE_MAP]=nt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[i.TEXTURE_2D_ARRAY]=nt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),W[i.TEXTURE_3D]=nt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(i.DEPTH_TEST),o.setFunc(Mr),st(!1),wt(Tu),K(i.CULL_FACE),A(rs);function K(q){h[q]!==!0&&(i.enable(q),h[q]=!0)}function I(q){h[q]!==!1&&(i.disable(q),h[q]=!1)}function O(q,At){return f[q]!==At?(i.bindFramebuffer(q,At),f[q]=At,q===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=At),q===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=At),!0):!1}function V(q,At){let ct=d,mt=!1;if(q){ct=u.get(At),ct===void 0&&(ct=[],u.set(At,ct));let Lt=q.textures;if(ct.length!==Lt.length||ct[0]!==i.COLOR_ATTACHMENT0){for(let It=0,he=Lt.length;It<he;It++)ct[It]=i.COLOR_ATTACHMENT0+It;ct.length=Lt.length,mt=!0}}else ct[0]!==i.BACK&&(ct[0]=i.BACK,mt=!0);mt&&i.drawBuffers(ct)}function L(q){return p!==q?(i.useProgram(q),p=q,!0):!1}let D={[Rs]:i.FUNC_ADD,[sp]:i.FUNC_SUBTRACT,[rp]:i.FUNC_REVERSE_SUBTRACT};D[op]=i.MIN,D[ap]=i.MAX;let z={[cp]:i.ZERO,[lp]:i.ONE,[hp]:i.SRC_COLOR,[dl]:i.SRC_ALPHA,[gp]:i.SRC_ALPHA_SATURATE,[pp]:i.DST_COLOR,[fp]:i.DST_ALPHA,[up]:i.ONE_MINUS_SRC_COLOR,[pl]:i.ONE_MINUS_SRC_ALPHA,[mp]:i.ONE_MINUS_DST_COLOR,[dp]:i.ONE_MINUS_DST_ALPHA,[xp]:i.CONSTANT_COLOR,[vp]:i.ONE_MINUS_CONSTANT_COLOR,[_p]:i.CONSTANT_ALPHA,[Mp]:i.ONE_MINUS_CONSTANT_ALPHA};function A(q,At,ct,mt,Lt,It,he,Ze,Mn,Ae){if(q===rs){x===!0&&(I(i.BLEND),x=!1);return}if(x===!1&&(K(i.BLEND),x=!0),q!==ip){if(q!==g||Ae!==E){if((m!==Rs||M!==Rs)&&(i.blendEquation(i.FUNC_ADD),m=Rs,M=Rs),Ae)switch(q){case Mi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ln:i.blendFunc(i.ONE,i.ONE);break;case Au:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ru:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}else switch(q){case Mi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ln:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Au:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ru:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}_=null,v=null,T=null,S=null,C.set(0,0,0),U=0,g=q,E=Ae}return}Lt=Lt||At,It=It||ct,he=he||mt,(At!==m||Lt!==M)&&(i.blendEquationSeparate(D[At],D[Lt]),m=At,M=Lt),(ct!==_||mt!==v||It!==T||he!==S)&&(i.blendFuncSeparate(z[ct],z[mt],z[It],z[he]),_=ct,v=mt,T=It,S=he),(Ze.equals(C)===!1||Mn!==U)&&(i.blendColor(Ze.r,Ze.g,Ze.b,Mn),C.copy(Ze),U=Mn),g=q,E=!1}function ut(q,At){q.side===me?I(i.CULL_FACE):K(i.CULL_FACE);let ct=q.side===Fn;At&&(ct=!ct),st(ct),q.blending===Mi&&q.transparent===!1?A(rs):A(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),o.setFunc(q.depthFunc),o.setTest(q.depthTest),o.setMask(q.depthWrite),r.setMask(q.colorWrite);let mt=q.stencilWrite;a.setTest(mt),mt&&(a.setMask(q.stencilWriteMask),a.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),a.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),Qt(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?K(i.SAMPLE_ALPHA_TO_COVERAGE):I(i.SAMPLE_ALPHA_TO_COVERAGE)}function st(q){b!==q&&(q?i.frontFace(i.CW):i.frontFace(i.CCW),b=q)}function wt(q){q!==ep?(K(i.CULL_FACE),q!==F&&(q===Tu?i.cullFace(i.BACK):q===np?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):I(i.CULL_FACE),F=q}function Et(q){q!==X&&($&&i.lineWidth(q),X=q)}function Qt(q,At,ct){q?(K(i.POLYGON_OFFSET_FILL),(Y!==At||j!==ct)&&(i.polygonOffset(At,ct),Y=At,j=ct)):I(i.POLYGON_OFFSET_FILL)}function Bt(q){q?K(i.SCISSOR_TEST):I(i.SCISSOR_TEST)}function N(q){q===void 0&&(q=i.TEXTURE0+G-1),yt!==q&&(i.activeTexture(q),yt=q)}function w(q,At,ct){ct===void 0&&(yt===null?ct=i.TEXTURE0+G-1:ct=yt);let mt=Mt[ct];mt===void 0&&(mt={type:void 0,texture:void 0},Mt[ct]=mt),(mt.type!==q||mt.texture!==At)&&(yt!==ct&&(i.activeTexture(ct),yt=ct),i.bindTexture(q,At||W[q]),mt.type=q,mt.texture=At)}function tt(){let q=Mt[yt];q!==void 0&&q.type!==void 0&&(i.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function ft(){try{i.compressedTexImage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function xt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function dt(){try{i.texSubImage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function kt(){try{i.texSubImage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Pt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Ot(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Nt(){try{i.texStorage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function gt(){try{i.texStorage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Ct(){try{i.texImage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Ht(){try{i.texImage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Wt(q){bt.equals(q)===!1&&(i.scissor(q.x,q.y,q.z,q.w),bt.copy(q))}function Dt(q){et.equals(q)===!1&&(i.viewport(q.x,q.y,q.z,q.w),et.copy(q))}function ee(q,At){let ct=l.get(At);ct===void 0&&(ct=new WeakMap,l.set(At,ct));let mt=ct.get(q);mt===void 0&&(mt=i.getUniformBlockIndex(At,q.name),ct.set(q,mt))}function ne(q,At){let mt=l.get(At).get(q);c.get(At)!==mt&&(i.uniformBlockBinding(At,mt,q.__bindingPointIndex),c.set(At,mt))}function Ue(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},yt=null,Mt={},f={},u=new WeakMap,d=[],p=null,x=!1,g=null,m=null,_=null,v=null,M=null,T=null,S=null,C=new Rt(0,0,0),U=0,E=!1,b=null,F=null,X=null,Y=null,j=null,bt.set(0,0,i.canvas.width,i.canvas.height),et.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:K,disable:I,bindFramebuffer:O,drawBuffers:V,useProgram:L,setBlending:A,setMaterial:ut,setFlipSided:st,setCullFace:wt,setLineWidth:Et,setPolygonOffset:Qt,setScissorTest:Bt,activeTexture:N,bindTexture:w,unbindTexture:tt,compressedTexImage2D:ft,compressedTexImage3D:xt,texImage2D:Ct,texImage3D:Ht,updateUBOMapping:ee,uniformBlockBinding:ne,texStorage2D:Nt,texStorage3D:gt,texSubImage2D:dt,texSubImage3D:kt,compressedTexSubImage2D:Pt,compressedTexSubImage3D:Ot,scissor:Wt,viewport:Dt,reset:Ue}}function Ef(i,t,e,n){let s=Cx(n);switch(e){case Gf:return i*t;case Xf:return i*t;case qf:return i*t*2;case zh:return i*t/s.components*s.byteLength;case Vh:return i*t/s.components*s.byteLength;case Yf:return i*t*2/s.components*s.byteLength;case Gh:return i*t*2/s.components*s.byteLength;case Wf:return i*t*3/s.components*s.byteLength;case li:return i*t*4/s.components*s.byteLength;case Wh:return i*t*4/s.components*s.byteLength;case Ma:case ya:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ba:case Ea:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Sl:case Al:return Math.max(i,16)*Math.max(t,8)/4;case wl:case Tl:return Math.max(i,8)*Math.max(t,8)/2;case Rl:case Cl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Il:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Pl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Dl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ll:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ul:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Nl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Fl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Bl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ol:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case kl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Hl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case zl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Vl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Gl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Wl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case wa:case Xl:case ql:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Zf:case Yl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Zl:case $l:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Cx(i){switch(i){case Gi:case Hf:return{byteLength:1,components:1};case lo:case zf:case Si:return{byteLength:2,components:1};case kh:case Hh:return{byteLength:2,components:4};case Wi:case Oh:case _i:return{byteLength:4,components:1};case Vf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Ix(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new zt,h=new WeakMap,f,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(N,w){return d?new OffscreenCanvas(N,w):Ra("canvas")}function x(N,w,tt){let ft=1,xt=Bt(N);if((xt.width>tt||xt.height>tt)&&(ft=tt/Math.max(xt.width,xt.height)),ft<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let dt=Math.floor(ft*xt.width),kt=Math.floor(ft*xt.height);f===void 0&&(f=p(dt,kt));let Pt=w?p(dt,kt):f;return Pt.width=dt,Pt.height=kt,Pt.getContext("2d").drawImage(N,0,0,dt,kt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+xt.width+"x"+xt.height+") to ("+dt+"x"+kt+")."),Pt}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+xt.width+"x"+xt.height+")."),N;return N}function g(N){return N.generateMipmaps}function m(N){i.generateMipmap(N)}function _(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(N,w,tt,ft,xt=!1){if(N!==null){if(i[N]!==void 0)return i[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let dt=w;if(w===i.RED&&(tt===i.FLOAT&&(dt=i.R32F),tt===i.HALF_FLOAT&&(dt=i.R16F),tt===i.UNSIGNED_BYTE&&(dt=i.R8)),w===i.RED_INTEGER&&(tt===i.UNSIGNED_BYTE&&(dt=i.R8UI),tt===i.UNSIGNED_SHORT&&(dt=i.R16UI),tt===i.UNSIGNED_INT&&(dt=i.R32UI),tt===i.BYTE&&(dt=i.R8I),tt===i.SHORT&&(dt=i.R16I),tt===i.INT&&(dt=i.R32I)),w===i.RG&&(tt===i.FLOAT&&(dt=i.RG32F),tt===i.HALF_FLOAT&&(dt=i.RG16F),tt===i.UNSIGNED_BYTE&&(dt=i.RG8)),w===i.RG_INTEGER&&(tt===i.UNSIGNED_BYTE&&(dt=i.RG8UI),tt===i.UNSIGNED_SHORT&&(dt=i.RG16UI),tt===i.UNSIGNED_INT&&(dt=i.RG32UI),tt===i.BYTE&&(dt=i.RG8I),tt===i.SHORT&&(dt=i.RG16I),tt===i.INT&&(dt=i.RG32I)),w===i.RGB_INTEGER&&(tt===i.UNSIGNED_BYTE&&(dt=i.RGB8UI),tt===i.UNSIGNED_SHORT&&(dt=i.RGB16UI),tt===i.UNSIGNED_INT&&(dt=i.RGB32UI),tt===i.BYTE&&(dt=i.RGB8I),tt===i.SHORT&&(dt=i.RGB16I),tt===i.INT&&(dt=i.RGB32I)),w===i.RGBA_INTEGER&&(tt===i.UNSIGNED_BYTE&&(dt=i.RGBA8UI),tt===i.UNSIGNED_SHORT&&(dt=i.RGBA16UI),tt===i.UNSIGNED_INT&&(dt=i.RGBA32UI),tt===i.BYTE&&(dt=i.RGBA8I),tt===i.SHORT&&(dt=i.RGBA16I),tt===i.INT&&(dt=i.RGBA32I)),w===i.RGB&&tt===i.UNSIGNED_INT_5_9_9_9_REV&&(dt=i.RGB9_E5),w===i.RGBA){let kt=xt?nc:Ce.getTransfer(ft);tt===i.FLOAT&&(dt=i.RGBA32F),tt===i.HALF_FLOAT&&(dt=i.RGBA16F),tt===i.UNSIGNED_BYTE&&(dt=kt===He?i.SRGB8_ALPHA8:i.RGBA8),tt===i.UNSIGNED_SHORT_4_4_4_4&&(dt=i.RGBA4),tt===i.UNSIGNED_SHORT_5_5_5_1&&(dt=i.RGB5_A1)}return(dt===i.R16F||dt===i.R32F||dt===i.RG16F||dt===i.RG32F||dt===i.RGBA16F||dt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),dt}function M(N,w){let tt;return N?w===null||w===Wi||w===Er?tt=i.DEPTH24_STENCIL8:w===_i?tt=i.DEPTH32F_STENCIL8:w===lo&&(tt=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Wi||w===Er?tt=i.DEPTH_COMPONENT24:w===_i?tt=i.DEPTH_COMPONENT32F:w===lo&&(tt=i.DEPTH_COMPONENT16),tt}function T(N,w){return g(N)===!0||N.isFramebufferTexture&&N.minFilter!==Cn&&N.minFilter!==Wn?Math.log2(Math.max(w.width,w.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?w.mipmaps.length:1}function S(N){let w=N.target;w.removeEventListener("dispose",S),U(w),w.isVideoTexture&&h.delete(w)}function C(N){let w=N.target;w.removeEventListener("dispose",C),b(w)}function U(N){let w=n.get(N);if(w.__webglInit===void 0)return;let tt=N.source,ft=u.get(tt);if(ft){let xt=ft[w.__cacheKey];xt.usedTimes--,xt.usedTimes===0&&E(N),Object.keys(ft).length===0&&u.delete(tt)}n.remove(N)}function E(N){let w=n.get(N);i.deleteTexture(w.__webglTexture);let tt=N.source,ft=u.get(tt);delete ft[w.__cacheKey],o.memory.textures--}function b(N){let w=n.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),n.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let ft=0;ft<6;ft++){if(Array.isArray(w.__webglFramebuffer[ft]))for(let xt=0;xt<w.__webglFramebuffer[ft].length;xt++)i.deleteFramebuffer(w.__webglFramebuffer[ft][xt]);else i.deleteFramebuffer(w.__webglFramebuffer[ft]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[ft])}else{if(Array.isArray(w.__webglFramebuffer))for(let ft=0;ft<w.__webglFramebuffer.length;ft++)i.deleteFramebuffer(w.__webglFramebuffer[ft]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ft=0;ft<w.__webglColorRenderbuffer.length;ft++)w.__webglColorRenderbuffer[ft]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[ft]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let tt=N.textures;for(let ft=0,xt=tt.length;ft<xt;ft++){let dt=n.get(tt[ft]);dt.__webglTexture&&(i.deleteTexture(dt.__webglTexture),o.memory.textures--),n.remove(tt[ft])}n.remove(N)}let F=0;function X(){F=0}function Y(){let N=F;return N>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+s.maxTextures),F+=1,N}function j(N){let w=[];return w.push(N.wrapS),w.push(N.wrapT),w.push(N.wrapR||0),w.push(N.magFilter),w.push(N.minFilter),w.push(N.anisotropy),w.push(N.internalFormat),w.push(N.format),w.push(N.type),w.push(N.generateMipmaps),w.push(N.premultiplyAlpha),w.push(N.flipY),w.push(N.unpackAlignment),w.push(N.colorSpace),w.join()}function G(N,w){let tt=n.get(N);if(N.isVideoTexture&&Et(N),N.isRenderTargetTexture===!1&&N.version>0&&tt.__version!==N.version){let ft=N.image;if(ft===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ft.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{et(tt,N,w);return}}e.bindTexture(i.TEXTURE_2D,tt.__webglTexture,i.TEXTURE0+w)}function $(N,w){let tt=n.get(N);if(N.version>0&&tt.__version!==N.version){et(tt,N,w);return}e.bindTexture(i.TEXTURE_2D_ARRAY,tt.__webglTexture,i.TEXTURE0+w)}function ht(N,w){let tt=n.get(N);if(N.version>0&&tt.__version!==N.version){et(tt,N,w);return}e.bindTexture(i.TEXTURE_3D,tt.__webglTexture,i.TEXTURE0+w)}function it(N,w){let tt=n.get(N);if(N.version>0&&tt.__version!==N.version){nt(tt,N,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture,i.TEXTURE0+w)}let yt={[ao]:i.REPEAT,[Is]:i.CLAMP_TO_EDGE,[co]:i.MIRRORED_REPEAT},Mt={[Cn]:i.NEAREST,[Ip]:i.NEAREST_MIPMAP_NEAREST,[mr]:i.NEAREST_MIPMAP_LINEAR,[Wn]:i.LINEAR,[Ic]:i.LINEAR_MIPMAP_NEAREST,[Ps]:i.LINEAR_MIPMAP_LINEAR},at={[Lp]:i.NEVER,[kp]:i.ALWAYS,[Up]:i.LESS,[$f]:i.LEQUAL,[Np]:i.EQUAL,[Op]:i.GEQUAL,[Fp]:i.GREATER,[Bp]:i.NOTEQUAL};function pt(N,w){if(w.type===_i&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Wn||w.magFilter===Ic||w.magFilter===mr||w.magFilter===Ps||w.minFilter===Wn||w.minFilter===Ic||w.minFilter===mr||w.minFilter===Ps)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,yt[w.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,yt[w.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,yt[w.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,Mt[w.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,Mt[w.minFilter]),w.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,at[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Cn||w.minFilter!==mr&&w.minFilter!==Ps||w.type===_i&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let tt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(N,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function bt(N,w){let tt=!1;N.__webglInit===void 0&&(N.__webglInit=!0,w.addEventListener("dispose",S));let ft=w.source,xt=u.get(ft);xt===void 0&&(xt={},u.set(ft,xt));let dt=j(w);if(dt!==N.__cacheKey){xt[dt]===void 0&&(xt[dt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,tt=!0),xt[dt].usedTimes++;let kt=xt[N.__cacheKey];kt!==void 0&&(xt[N.__cacheKey].usedTimes--,kt.usedTimes===0&&E(w)),N.__cacheKey=dt,N.__webglTexture=xt[dt].texture}return tt}function et(N,w,tt){let ft=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ft=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ft=i.TEXTURE_3D);let xt=bt(N,w),dt=w.source;e.bindTexture(ft,N.__webglTexture,i.TEXTURE0+tt);let kt=n.get(dt);if(dt.version!==kt.__version||xt===!0){e.activeTexture(i.TEXTURE0+tt);let Pt=Ce.getPrimaries(Ce.workingColorSpace),Ot=w.colorSpace===xi?null:Ce.getPrimaries(w.colorSpace),Nt=w.colorSpace===xi||Pt===Ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt);let gt=x(w.image,!1,s.maxTextureSize);gt=Qt(w,gt);let Ct=r.convert(w.format,w.colorSpace),Ht=r.convert(w.type),Wt=v(w.internalFormat,Ct,Ht,w.colorSpace,w.isVideoTexture);pt(ft,w);let Dt,ee=w.mipmaps,ne=w.isVideoTexture!==!0,Ue=kt.__version===void 0||xt===!0,q=dt.dataReady,At=T(w,gt);if(w.isDepthTexture)Wt=M(w.format===wr,w.type),Ue&&(ne?e.texStorage2D(i.TEXTURE_2D,1,Wt,gt.width,gt.height):e.texImage2D(i.TEXTURE_2D,0,Wt,gt.width,gt.height,0,Ct,Ht,null));else if(w.isDataTexture)if(ee.length>0){ne&&Ue&&e.texStorage2D(i.TEXTURE_2D,At,Wt,ee[0].width,ee[0].height);for(let ct=0,mt=ee.length;ct<mt;ct++)Dt=ee[ct],ne?q&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,Dt.width,Dt.height,Ct,Ht,Dt.data):e.texImage2D(i.TEXTURE_2D,ct,Wt,Dt.width,Dt.height,0,Ct,Ht,Dt.data);w.generateMipmaps=!1}else ne?(Ue&&e.texStorage2D(i.TEXTURE_2D,At,Wt,gt.width,gt.height),q&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,gt.width,gt.height,Ct,Ht,gt.data)):e.texImage2D(i.TEXTURE_2D,0,Wt,gt.width,gt.height,0,Ct,Ht,gt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ne&&Ue&&e.texStorage3D(i.TEXTURE_2D_ARRAY,At,Wt,ee[0].width,ee[0].height,gt.depth);for(let ct=0,mt=ee.length;ct<mt;ct++)if(Dt=ee[ct],w.format!==li)if(Ct!==null)if(ne){if(q)if(w.layerUpdates.size>0){let Lt=Ef(Dt.width,Dt.height,w.format,w.type);for(let It of w.layerUpdates){let he=Dt.data.subarray(It*Lt/Dt.data.BYTES_PER_ELEMENT,(It+1)*Lt/Dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,It,Dt.width,Dt.height,1,Ct,he)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,Dt.width,Dt.height,gt.depth,Ct,Dt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ct,Wt,Dt.width,Dt.height,gt.depth,0,Dt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ne?q&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,Dt.width,Dt.height,gt.depth,Ct,Ht,Dt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ct,Wt,Dt.width,Dt.height,gt.depth,0,Ct,Ht,Dt.data)}else{ne&&Ue&&e.texStorage2D(i.TEXTURE_2D,At,Wt,ee[0].width,ee[0].height);for(let ct=0,mt=ee.length;ct<mt;ct++)Dt=ee[ct],w.format!==li?Ct!==null?ne?q&&e.compressedTexSubImage2D(i.TEXTURE_2D,ct,0,0,Dt.width,Dt.height,Ct,Dt.data):e.compressedTexImage2D(i.TEXTURE_2D,ct,Wt,Dt.width,Dt.height,0,Dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ne?q&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,Dt.width,Dt.height,Ct,Ht,Dt.data):e.texImage2D(i.TEXTURE_2D,ct,Wt,Dt.width,Dt.height,0,Ct,Ht,Dt.data)}else if(w.isDataArrayTexture)if(ne){if(Ue&&e.texStorage3D(i.TEXTURE_2D_ARRAY,At,Wt,gt.width,gt.height,gt.depth),q)if(w.layerUpdates.size>0){let ct=Ef(gt.width,gt.height,w.format,w.type);for(let mt of w.layerUpdates){let Lt=gt.data.subarray(mt*ct/gt.data.BYTES_PER_ELEMENT,(mt+1)*ct/gt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,mt,gt.width,gt.height,1,Ct,Ht,Lt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,Ct,Ht,gt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Wt,gt.width,gt.height,gt.depth,0,Ct,Ht,gt.data);else if(w.isData3DTexture)ne?(Ue&&e.texStorage3D(i.TEXTURE_3D,At,Wt,gt.width,gt.height,gt.depth),q&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,Ct,Ht,gt.data)):e.texImage3D(i.TEXTURE_3D,0,Wt,gt.width,gt.height,gt.depth,0,Ct,Ht,gt.data);else if(w.isFramebufferTexture){if(Ue)if(ne)e.texStorage2D(i.TEXTURE_2D,At,Wt,gt.width,gt.height);else{let ct=gt.width,mt=gt.height;for(let Lt=0;Lt<At;Lt++)e.texImage2D(i.TEXTURE_2D,Lt,Wt,ct,mt,0,Ct,Ht,null),ct>>=1,mt>>=1}}else if(ee.length>0){if(ne&&Ue){let ct=Bt(ee[0]);e.texStorage2D(i.TEXTURE_2D,At,Wt,ct.width,ct.height)}for(let ct=0,mt=ee.length;ct<mt;ct++)Dt=ee[ct],ne?q&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,Ct,Ht,Dt):e.texImage2D(i.TEXTURE_2D,ct,Wt,Ct,Ht,Dt);w.generateMipmaps=!1}else if(ne){if(Ue){let ct=Bt(gt);e.texStorage2D(i.TEXTURE_2D,At,Wt,ct.width,ct.height)}q&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ct,Ht,gt)}else e.texImage2D(i.TEXTURE_2D,0,Wt,Ct,Ht,gt);g(w)&&m(ft),kt.__version=dt.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function nt(N,w,tt){if(w.image.length!==6)return;let ft=bt(N,w),xt=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+tt);let dt=n.get(xt);if(xt.version!==dt.__version||ft===!0){e.activeTexture(i.TEXTURE0+tt);let kt=Ce.getPrimaries(Ce.workingColorSpace),Pt=w.colorSpace===xi?null:Ce.getPrimaries(w.colorSpace),Ot=w.colorSpace===xi||kt===Pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot);let Nt=w.isCompressedTexture||w.image[0].isCompressedTexture,gt=w.image[0]&&w.image[0].isDataTexture,Ct=[];for(let mt=0;mt<6;mt++)!Nt&&!gt?Ct[mt]=x(w.image[mt],!0,s.maxCubemapSize):Ct[mt]=gt?w.image[mt].image:w.image[mt],Ct[mt]=Qt(w,Ct[mt]);let Ht=Ct[0],Wt=r.convert(w.format,w.colorSpace),Dt=r.convert(w.type),ee=v(w.internalFormat,Wt,Dt,w.colorSpace),ne=w.isVideoTexture!==!0,Ue=dt.__version===void 0||ft===!0,q=xt.dataReady,At=T(w,Ht);pt(i.TEXTURE_CUBE_MAP,w);let ct;if(Nt){ne&&Ue&&e.texStorage2D(i.TEXTURE_CUBE_MAP,At,ee,Ht.width,Ht.height);for(let mt=0;mt<6;mt++){ct=Ct[mt].mipmaps;for(let Lt=0;Lt<ct.length;Lt++){let It=ct[Lt];w.format!==li?Wt!==null?ne?q&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Lt,0,0,It.width,It.height,Wt,It.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Lt,ee,It.width,It.height,0,It.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ne?q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Lt,0,0,It.width,It.height,Wt,Dt,It.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Lt,ee,It.width,It.height,0,Wt,Dt,It.data)}}}else{if(ct=w.mipmaps,ne&&Ue){ct.length>0&&At++;let mt=Bt(Ct[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,At,ee,mt.width,mt.height)}for(let mt=0;mt<6;mt++)if(gt){ne?q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,Ct[mt].width,Ct[mt].height,Wt,Dt,Ct[mt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,ee,Ct[mt].width,Ct[mt].height,0,Wt,Dt,Ct[mt].data);for(let Lt=0;Lt<ct.length;Lt++){let he=ct[Lt].image[mt].image;ne?q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Lt+1,0,0,he.width,he.height,Wt,Dt,he.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Lt+1,ee,he.width,he.height,0,Wt,Dt,he.data)}}else{ne?q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,Wt,Dt,Ct[mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,ee,Wt,Dt,Ct[mt]);for(let Lt=0;Lt<ct.length;Lt++){let It=ct[Lt];ne?q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Lt+1,0,0,Wt,Dt,It.image[mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Lt+1,ee,Wt,Dt,It.image[mt])}}}g(w)&&m(i.TEXTURE_CUBE_MAP),dt.__version=xt.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function W(N,w,tt,ft,xt,dt){let kt=r.convert(tt.format,tt.colorSpace),Pt=r.convert(tt.type),Ot=v(tt.internalFormat,kt,Pt,tt.colorSpace),Nt=n.get(w),gt=n.get(tt);if(gt.__renderTarget=w,!Nt.__hasExternalTextures){let Ct=Math.max(1,w.width>>dt),Ht=Math.max(1,w.height>>dt);xt===i.TEXTURE_3D||xt===i.TEXTURE_2D_ARRAY?e.texImage3D(xt,dt,Ot,Ct,Ht,w.depth,0,kt,Pt,null):e.texImage2D(xt,dt,Ot,Ct,Ht,0,kt,Pt,null)}e.bindFramebuffer(i.FRAMEBUFFER,N),wt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,xt,gt.__webglTexture,0,st(w)):(xt===i.TEXTURE_2D||xt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&xt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ft,xt,gt.__webglTexture,dt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function K(N,w,tt){if(i.bindRenderbuffer(i.RENDERBUFFER,N),w.depthBuffer){let ft=w.depthTexture,xt=ft&&ft.isDepthTexture?ft.type:null,dt=M(w.stencilBuffer,xt),kt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pt=st(w);wt(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pt,dt,w.width,w.height):tt?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt,dt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,dt,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,kt,i.RENDERBUFFER,N)}else{let ft=w.textures;for(let xt=0;xt<ft.length;xt++){let dt=ft[xt],kt=r.convert(dt.format,dt.colorSpace),Pt=r.convert(dt.type),Ot=v(dt.internalFormat,kt,Pt,dt.colorSpace),Nt=st(w);tt&&wt(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Nt,Ot,w.width,w.height):wt(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Nt,Ot,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Ot,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function I(N,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,N),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ft=n.get(w.depthTexture);ft.__renderTarget=w,(!ft.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),G(w.depthTexture,0);let xt=ft.__webglTexture,dt=st(w);if(w.depthTexture.format===xr)wt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,xt,0,dt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,xt,0);else if(w.depthTexture.format===wr)wt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,xt,0,dt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,xt,0);else throw new Error("Unknown depthTexture format")}function O(N){let w=n.get(N),tt=N.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==N.depthTexture){let ft=N.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ft){let xt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ft.removeEventListener("dispose",xt)};ft.addEventListener("dispose",xt),w.__depthDisposeCallback=xt}w.__boundDepthTexture=ft}if(N.depthTexture&&!w.__autoAllocateDepthBuffer){if(tt)throw new Error("target.depthTexture not supported in Cube render targets");I(w.__webglFramebuffer,N)}else if(tt){w.__webglDepthbuffer=[];for(let ft=0;ft<6;ft++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[ft]),w.__webglDepthbuffer[ft]===void 0)w.__webglDepthbuffer[ft]=i.createRenderbuffer(),K(w.__webglDepthbuffer[ft],N,!1);else{let xt=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=w.__webglDepthbuffer[ft];i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,xt,i.RENDERBUFFER,dt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),K(w.__webglDepthbuffer,N,!1);else{let ft=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,xt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,xt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function V(N,w,tt){let ft=n.get(N);w!==void 0&&W(ft.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),tt!==void 0&&O(N)}function L(N){let w=N.texture,tt=n.get(N),ft=n.get(w);N.addEventListener("dispose",C);let xt=N.textures,dt=N.isWebGLCubeRenderTarget===!0,kt=xt.length>1;if(kt||(ft.__webglTexture===void 0&&(ft.__webglTexture=i.createTexture()),ft.__version=w.version,o.memory.textures++),dt){tt.__webglFramebuffer=[];for(let Pt=0;Pt<6;Pt++)if(w.mipmaps&&w.mipmaps.length>0){tt.__webglFramebuffer[Pt]=[];for(let Ot=0;Ot<w.mipmaps.length;Ot++)tt.__webglFramebuffer[Pt][Ot]=i.createFramebuffer()}else tt.__webglFramebuffer[Pt]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){tt.__webglFramebuffer=[];for(let Pt=0;Pt<w.mipmaps.length;Pt++)tt.__webglFramebuffer[Pt]=i.createFramebuffer()}else tt.__webglFramebuffer=i.createFramebuffer();if(kt)for(let Pt=0,Ot=xt.length;Pt<Ot;Pt++){let Nt=n.get(xt[Pt]);Nt.__webglTexture===void 0&&(Nt.__webglTexture=i.createTexture(),o.memory.textures++)}if(N.samples>0&&wt(N)===!1){tt.__webglMultisampledFramebuffer=i.createFramebuffer(),tt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,tt.__webglMultisampledFramebuffer);for(let Pt=0;Pt<xt.length;Pt++){let Ot=xt[Pt];tt.__webglColorRenderbuffer[Pt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,tt.__webglColorRenderbuffer[Pt]);let Nt=r.convert(Ot.format,Ot.colorSpace),gt=r.convert(Ot.type),Ct=v(Ot.internalFormat,Nt,gt,Ot.colorSpace,N.isXRRenderTarget===!0),Ht=st(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ht,Ct,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,tt.__webglColorRenderbuffer[Pt])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(tt.__webglDepthRenderbuffer=i.createRenderbuffer(),K(tt.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(dt){e.bindTexture(i.TEXTURE_CUBE_MAP,ft.__webglTexture),pt(i.TEXTURE_CUBE_MAP,w);for(let Pt=0;Pt<6;Pt++)if(w.mipmaps&&w.mipmaps.length>0)for(let Ot=0;Ot<w.mipmaps.length;Ot++)W(tt.__webglFramebuffer[Pt][Ot],N,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Ot);else W(tt.__webglFramebuffer[Pt],N,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0);g(w)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(kt){for(let Pt=0,Ot=xt.length;Pt<Ot;Pt++){let Nt=xt[Pt],gt=n.get(Nt);e.bindTexture(i.TEXTURE_2D,gt.__webglTexture),pt(i.TEXTURE_2D,Nt),W(tt.__webglFramebuffer,N,Nt,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,0),g(Nt)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let Pt=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Pt=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Pt,ft.__webglTexture),pt(Pt,w),w.mipmaps&&w.mipmaps.length>0)for(let Ot=0;Ot<w.mipmaps.length;Ot++)W(tt.__webglFramebuffer[Ot],N,w,i.COLOR_ATTACHMENT0,Pt,Ot);else W(tt.__webglFramebuffer,N,w,i.COLOR_ATTACHMENT0,Pt,0);g(w)&&m(Pt),e.unbindTexture()}N.depthBuffer&&O(N)}function D(N){let w=N.textures;for(let tt=0,ft=w.length;tt<ft;tt++){let xt=w[tt];if(g(xt)){let dt=_(N),kt=n.get(xt).__webglTexture;e.bindTexture(dt,kt),m(dt),e.unbindTexture()}}}let z=[],A=[];function ut(N){if(N.samples>0){if(wt(N)===!1){let w=N.textures,tt=N.width,ft=N.height,xt=i.COLOR_BUFFER_BIT,dt=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,kt=n.get(N),Pt=w.length>1;if(Pt)for(let Ot=0;Ot<w.length;Ot++)e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,kt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let Ot=0;Ot<w.length;Ot++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(xt|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(xt|=i.STENCIL_BUFFER_BIT)),Pt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,kt.__webglColorRenderbuffer[Ot]);let Nt=n.get(w[Ot]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Nt,0)}i.blitFramebuffer(0,0,tt,ft,0,0,tt,ft,xt,i.NEAREST),c===!0&&(z.length=0,A.length=0,z.push(i.COLOR_ATTACHMENT0+Ot),N.depthBuffer&&N.resolveDepthBuffer===!1&&(z.push(dt),A.push(dt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,A)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,z))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Pt)for(let Ot=0;Ot<w.length;Ot++){e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.RENDERBUFFER,kt.__webglColorRenderbuffer[Ot]);let Nt=n.get(w[Ot]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.TEXTURE_2D,Nt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,kt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&c){let w=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function st(N){return Math.min(s.maxSamples,N.samples)}function wt(N){let w=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Et(N){let w=o.render.frame;h.get(N)!==w&&(h.set(N,w),N.update())}function Qt(N,w){let tt=N.colorSpace,ft=N.format,xt=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||tt!==cs&&tt!==xi&&(Ce.getTransfer(tt)===He?(ft!==li||xt!==Gi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",tt)),w}function Bt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(l.width=N.naturalWidth||N.width,l.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(l.width=N.displayWidth,l.height=N.displayHeight):(l.width=N.width,l.height=N.height),l}this.allocateTextureUnit=Y,this.resetTextureUnits=X,this.setTexture2D=G,this.setTexture2DArray=$,this.setTexture3D=ht,this.setTextureCube=it,this.rebindTextures=V,this.setupRenderTarget=L,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=ut,this.setupDepthRenderbuffer=O,this.setupFrameBufferTexture=W,this.useMultisampledRTT=wt}function Px(i,t){function e(n,s=xi){let r,o=Ce.getTransfer(s);if(n===Gi)return i.UNSIGNED_BYTE;if(n===kh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Hh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Vf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Hf)return i.BYTE;if(n===zf)return i.SHORT;if(n===lo)return i.UNSIGNED_SHORT;if(n===Oh)return i.INT;if(n===Wi)return i.UNSIGNED_INT;if(n===_i)return i.FLOAT;if(n===Si)return i.HALF_FLOAT;if(n===Gf)return i.ALPHA;if(n===Wf)return i.RGB;if(n===li)return i.RGBA;if(n===Xf)return i.LUMINANCE;if(n===qf)return i.LUMINANCE_ALPHA;if(n===xr)return i.DEPTH_COMPONENT;if(n===wr)return i.DEPTH_STENCIL;if(n===zh)return i.RED;if(n===Vh)return i.RED_INTEGER;if(n===Yf)return i.RG;if(n===Gh)return i.RG_INTEGER;if(n===Wh)return i.RGBA_INTEGER;if(n===Ma||n===ya||n===ba||n===Ea)if(o===He)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ma)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ma)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ya)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ba)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ea)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===wl||n===Sl||n===Tl||n===Al)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===wl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Sl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Tl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Al)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Rl||n===Cl||n===Il)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Rl||n===Cl)return o===He?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Il)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Pl||n===Dl||n===Ll||n===Ul||n===Nl||n===Fl||n===Bl||n===Ol||n===kl||n===Hl||n===zl||n===Vl||n===Gl||n===Wl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Pl)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Dl)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ll)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ul)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Nl)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fl)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Bl)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ol)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===kl)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Hl)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===zl)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Vl)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Gl)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Wl)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wa||n===Xl||n===ql)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===wa)return o===He?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Xl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ql)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Zf||n===Yl||n===Zl||n===$l)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===wa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Yl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Zl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===$l)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Er?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var hh=class extends Nn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},se=class extends tn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Dx={type:"move"},so=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new se,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new se,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new se,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),m=this._getHandJoint(l,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;l.inputState.pinching&&u>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Dx)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new se;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Lx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ux=`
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

}`,uh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Xn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new pn({vertexShader:Lx,fragmentShader:Ux,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new St(new jt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},fh=class extends as{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,u=null,d=null,p=null,x=new uh,g=e.getContextAttributes(),m=null,_=null,v=[],M=[],T=new zt,S=null,C=new Nn;C.viewport=new Ve;let U=new Nn;U.viewport=new Ve;let E=[C,U],b=new hh,F=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let nt=v[et];return nt===void 0&&(nt=new so,v[et]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(et){let nt=v[et];return nt===void 0&&(nt=new so,v[et]=nt),nt.getGripSpace()},this.getHand=function(et){let nt=v[et];return nt===void 0&&(nt=new so,v[et]=nt),nt.getHandSpace()};function Y(et){let nt=M.indexOf(et.inputSource);if(nt===-1)return;let W=v[nt];W!==void 0&&(W.update(et.inputSource,et.frame,l||o),W.dispatchEvent({type:et.type,data:et.inputSource}))}function j(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",j),s.removeEventListener("inputsourceschange",G);for(let et=0;et<v.length;et++){let nt=M[et];nt!==null&&(M[et]=null,v[et].disconnect(nt))}F=null,X=null,x.reset(),t.setRenderTarget(m),d=null,u=null,f=null,s=null,_=null,bt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){r=et,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){a=et,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(et){l=et},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(et){if(s=et,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",j),s.addEventListener("inputsourceschange",G),g.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(T),s.renderState.layers===void 0){let nt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,nt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Sn(d.framebufferWidth,d.framebufferHeight,{format:li,type:Gi,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let nt=null,W=null,K=null;g.depth&&(K=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=g.stencil?wr:xr,W=g.stencil?Er:Wi);let I={colorFormat:e.RGBA8,depthFormat:K,scaleFactor:r};f=new XRWebGLBinding(s,e),u=f.createProjectionLayer(I),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),_=new Sn(u.textureWidth,u.textureHeight,{format:li,type:Gi,depthTexture:new Ar(u.textureWidth,u.textureHeight,W,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),bt.setContext(s),bt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function G(et){for(let nt=0;nt<et.removed.length;nt++){let W=et.removed[nt],K=M.indexOf(W);K>=0&&(M[K]=null,v[K].disconnect(W))}for(let nt=0;nt<et.added.length;nt++){let W=et.added[nt],K=M.indexOf(W);if(K===-1){for(let O=0;O<v.length;O++)if(O>=M.length){M.push(W),K=O;break}else if(M[O]===null){M[O]=W,K=O;break}if(K===-1)break}let I=v[K];I&&I.connect(W)}}let $=new H,ht=new H;function it(et,nt,W){$.setFromMatrixPosition(nt.matrixWorld),ht.setFromMatrixPosition(W.matrixWorld);let K=$.distanceTo(ht),I=nt.projectionMatrix.elements,O=W.projectionMatrix.elements,V=I[14]/(I[10]-1),L=I[14]/(I[10]+1),D=(I[9]+1)/I[5],z=(I[9]-1)/I[5],A=(I[8]-1)/I[0],ut=(O[8]+1)/O[0],st=V*A,wt=V*ut,Et=K/(-A+ut),Qt=Et*-A;if(nt.matrixWorld.decompose(et.position,et.quaternion,et.scale),et.translateX(Qt),et.translateZ(Et),et.matrixWorld.compose(et.position,et.quaternion,et.scale),et.matrixWorldInverse.copy(et.matrixWorld).invert(),I[10]===-1)et.projectionMatrix.copy(nt.projectionMatrix),et.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{let Bt=V+Et,N=L+Et,w=st-Qt,tt=wt+(K-Qt),ft=D*L/N*Bt,xt=z*L/N*Bt;et.projectionMatrix.makePerspective(w,tt,ft,xt,Bt,N),et.projectionMatrixInverse.copy(et.projectionMatrix).invert()}}function yt(et,nt){nt===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(nt.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(s===null)return;let nt=et.near,W=et.far;x.texture!==null&&(x.depthNear>0&&(nt=x.depthNear),x.depthFar>0&&(W=x.depthFar)),b.near=U.near=C.near=nt,b.far=U.far=C.far=W,(F!==b.near||X!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),F=b.near,X=b.far),C.layers.mask=et.layers.mask|2,U.layers.mask=et.layers.mask|4,b.layers.mask=C.layers.mask|U.layers.mask;let K=et.parent,I=b.cameras;yt(b,K);for(let O=0;O<I.length;O++)yt(I[O],K);I.length===2?it(b,C,U):b.projectionMatrix.copy(C.projectionMatrix),Mt(et,b,K)};function Mt(et,nt,W){W===null?et.matrix.copy(nt.matrixWorld):(et.matrix.copy(W.matrixWorld),et.matrix.invert(),et.matrix.multiply(nt.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(nt.projectionMatrix),et.projectionMatrixInverse.copy(nt.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=jl*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(et){c=et,u!==null&&(u.fixedFoveation=et),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=et)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(b)};let at=null;function pt(et,nt){if(h=nt.getViewerPose(l||o),p=nt,h!==null){let W=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let K=!1;W.length!==b.cameras.length&&(b.cameras.length=0,K=!0);for(let O=0;O<W.length;O++){let V=W[O],L=null;if(d!==null)L=d.getViewport(V);else{let z=f.getViewSubImage(u,V);L=z.viewport,O===0&&(t.setRenderTargetTextures(_,z.colorTexture,u.ignoreDepthValues?void 0:z.depthStencilTexture),t.setRenderTarget(_))}let D=E[O];D===void 0&&(D=new Nn,D.layers.enable(O),D.viewport=new Ve,E[O]=D),D.matrix.fromArray(V.transform.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale),D.projectionMatrix.fromArray(V.projectionMatrix),D.projectionMatrixInverse.copy(D.projectionMatrix).invert(),D.viewport.set(L.x,L.y,L.width,L.height),O===0&&(b.matrix.copy(D.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),K===!0&&b.cameras.push(D)}let I=s.enabledFeatures;if(I&&I.includes("depth-sensing")){let O=f.getDepthInformation(W[0]);O&&O.isValid&&O.texture&&x.init(t,O,s.renderState)}}for(let W=0;W<v.length;W++){let K=M[W],I=v[W];K!==null&&I!==void 0&&I.update(K,nt,l||o)}at&&at(et,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),p=null}let bt=new Qf;bt.setAnimationLoop(pt),this.setAnimationLoop=function(et){at=et},this.dispose=function(){}}},Ts=new Qn,Nx=new Ie;function Fx(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,jf(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,_,v,M){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&d(g,m,M)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,_,v):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Fn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Fn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let _=t.get(m),v=_.envMap,M=_.envMapRotation;v&&(g.envMap.value=v,Ts.copy(M),Ts.x*=-1,Ts.y*=-1,Ts.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ts.y*=-1,Ts.z*=-1),g.envMapRotation.value.setFromMatrix4(Nx.makeRotationFromEuler(Ts)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,_,v){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=v*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,_){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Fn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let _=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Bx(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,v){let M=v.program;n.uniformBlockBinding(_,M)}function l(_,v){let M=s[_.id];M===void 0&&(p(_),M=h(_),s[_.id]=M,_.addEventListener("dispose",g));let T=v.program;n.updateUBOMapping(_,T);let S=t.render.frame;r[_.id]!==S&&(u(_),r[_.id]=S)}function h(_){let v=f();_.__bindingPointIndex=v;let M=i.createBuffer(),T=_.__size,S=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,T,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,M),M}function f(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(_){let v=s[_.id],M=_.uniforms,T=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let S=0,C=M.length;S<C;S++){let U=Array.isArray(M[S])?M[S]:[M[S]];for(let E=0,b=U.length;E<b;E++){let F=U[E];if(d(F,S,E,T)===!0){let X=F.__offset,Y=Array.isArray(F.value)?F.value:[F.value],j=0;for(let G=0;G<Y.length;G++){let $=Y[G],ht=x($);typeof $=="number"||typeof $=="boolean"?(F.__data[0]=$,i.bufferSubData(i.UNIFORM_BUFFER,X+j,F.__data)):$.isMatrix3?(F.__data[0]=$.elements[0],F.__data[1]=$.elements[1],F.__data[2]=$.elements[2],F.__data[3]=0,F.__data[4]=$.elements[3],F.__data[5]=$.elements[4],F.__data[6]=$.elements[5],F.__data[7]=0,F.__data[8]=$.elements[6],F.__data[9]=$.elements[7],F.__data[10]=$.elements[8],F.__data[11]=0):($.toArray(F.__data,j),j+=ht.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,X,F.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(_,v,M,T){let S=_.value,C=v+"_"+M;if(T[C]===void 0)return typeof S=="number"||typeof S=="boolean"?T[C]=S:T[C]=S.clone(),!0;{let U=T[C];if(typeof S=="number"||typeof S=="boolean"){if(U!==S)return T[C]=S,!0}else if(U.equals(S)===!1)return U.copy(S),!0}return!1}function p(_){let v=_.uniforms,M=0,T=16;for(let C=0,U=v.length;C<U;C++){let E=Array.isArray(v[C])?v[C]:[v[C]];for(let b=0,F=E.length;b<F;b++){let X=E[b],Y=Array.isArray(X.value)?X.value:[X.value];for(let j=0,G=Y.length;j<G;j++){let $=Y[j],ht=x($),it=M%T,yt=it%ht.boundary,Mt=it+yt;M+=yt,Mt!==0&&T-Mt<ht.storage&&(M+=T-Mt),X.__data=new Float32Array(ht.storage/Float32Array.BYTES_PER_ELEMENT),X.__offset=M,M+=ht.storage}}}let S=M%T;return S>0&&(M+=T-S),_.__size=M,_.__cache={},this}function x(_){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=48,v.storage=48):_.isMatrix4?(v.boundary=64,v.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),v}function g(_){let v=_.target;v.removeEventListener("dispose",g);let M=o.indexOf(v.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function m(){for(let _ in s)i.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:c,update:l,dispose:m}}var Ba=class{constructor(t={}){let{canvas:e=zp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let p=new Uint32Array(4),x=new Int32Array(4),g=null,m=null,_=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Rn,this.toneMapping=yi,this.toneMappingExposure=1;let M=this,T=!1,S=0,C=0,U=null,E=-1,b=null,F=new Ve,X=new Ve,Y=null,j=new Rt(0),G=0,$=e.width,ht=e.height,it=1,yt=null,Mt=null,at=new Ve(0,0,$,ht),pt=new Ve(0,0,$,ht),bt=!1,et=new uo,nt=!1,W=!1,K=new Ie,I=new Ie,O=new H,V=new Ve,L={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},D=!1;function z(){return U===null?it:1}let A=n;function ut(R,B){return e.getContext(R,B)}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",mt,!1),e.addEventListener("webglcontextrestored",Lt,!1),e.addEventListener("webglcontextcreationerror",It,!1),A===null){let B="webgl2";if(A=ut(B,R),A===null)throw ut(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let st,wt,Et,Qt,Bt,N,w,tt,ft,xt,dt,kt,Pt,Ot,Nt,gt,Ct,Ht,Wt,Dt,ee,ne,Ue,q;function At(){st=new Q1(A),st.init(),ne=new Px(A,st),wt=new Y1(A,st,t,ne),Et=new Rx(A,st),wt.reverseDepthBuffer&&u&&Et.buffers.depth.setReversed(!0),Qt=new ng(A),Bt=new mx,N=new Ix(A,st,Et,Bt,wt,ne,Qt),w=new $1(M),tt=new j1(M),ft=new lm(A),Ue=new X1(A,ft),xt=new tg(A,ft,Qt,Ue),dt=new sg(A,xt,ft,Qt),Wt=new ig(A,wt,N),gt=new Z1(Bt),kt=new px(M,w,tt,st,wt,Ue,gt),Pt=new Fx(M,Bt),Ot=new xx,Nt=new Ex(st),Ht=new W1(M,w,tt,Et,dt,d,c),Ct=new Tx(M,dt,wt),q=new Bx(A,Qt,wt,Et),Dt=new q1(A,st,Qt),ee=new eg(A,st,Qt),Qt.programs=kt.programs,M.capabilities=wt,M.extensions=st,M.properties=Bt,M.renderLists=Ot,M.shadowMap=Ct,M.state=Et,M.info=Qt}At();let ct=new fh(M,A);this.xr=ct,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){let R=st.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=st.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return it},this.setPixelRatio=function(R){R!==void 0&&(it=R,this.setSize($,ht,!1))},this.getSize=function(R){return R.set($,ht)},this.setSize=function(R,B,rt=!0){if(ct.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=R,ht=B,e.width=Math.floor(R*it),e.height=Math.floor(B*it),rt===!0&&(e.style.width=R+"px",e.style.height=B+"px"),this.setViewport(0,0,R,B)},this.getDrawingBufferSize=function(R){return R.set($*it,ht*it).floor()},this.setDrawingBufferSize=function(R,B,rt){$=R,ht=B,it=rt,e.width=Math.floor(R*rt),e.height=Math.floor(B*rt),this.setViewport(0,0,R,B)},this.getCurrentViewport=function(R){return R.copy(F)},this.getViewport=function(R){return R.copy(at)},this.setViewport=function(R,B,rt,ot){R.isVector4?at.set(R.x,R.y,R.z,R.w):at.set(R,B,rt,ot),Et.viewport(F.copy(at).multiplyScalar(it).round())},this.getScissor=function(R){return R.copy(pt)},this.setScissor=function(R,B,rt,ot){R.isVector4?pt.set(R.x,R.y,R.z,R.w):pt.set(R,B,rt,ot),Et.scissor(X.copy(pt).multiplyScalar(it).round())},this.getScissorTest=function(){return bt},this.setScissorTest=function(R){Et.setScissorTest(bt=R)},this.setOpaqueSort=function(R){yt=R},this.setTransparentSort=function(R){Mt=R},this.getClearColor=function(R){return R.copy(Ht.getClearColor())},this.setClearColor=function(){Ht.setClearColor.apply(Ht,arguments)},this.getClearAlpha=function(){return Ht.getClearAlpha()},this.setClearAlpha=function(){Ht.setClearAlpha.apply(Ht,arguments)},this.clear=function(R=!0,B=!0,rt=!0){let ot=0;if(R){let Z=!1;if(U!==null){let vt=U.texture.format;Z=vt===Wh||vt===Gh||vt===Vh}if(Z){let vt=U.texture.type,Ft=vt===Gi||vt===Wi||vt===lo||vt===Er||vt===kh||vt===Hh,$t=Ht.getClearColor(),Vt=Ht.getClearAlpha(),le=$t.r,pe=$t.g,Jt=$t.b;Ft?(p[0]=le,p[1]=pe,p[2]=Jt,p[3]=Vt,A.clearBufferuiv(A.COLOR,0,p)):(x[0]=le,x[1]=pe,x[2]=Jt,x[3]=Vt,A.clearBufferiv(A.COLOR,0,x))}else ot|=A.COLOR_BUFFER_BIT}B&&(ot|=A.DEPTH_BUFFER_BIT),rt&&(ot|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(ot)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",mt,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",It,!1),Ot.dispose(),Nt.dispose(),Bt.dispose(),w.dispose(),tt.dispose(),dt.dispose(),Ue.dispose(),q.dispose(),kt.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",Ri),ct.removeEventListener("sessionend",Or),Ci.stop()};function mt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Lt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let R=Qt.autoReset,B=Ct.enabled,rt=Ct.autoUpdate,ot=Ct.needsUpdate,Z=Ct.type;At(),Qt.autoReset=R,Ct.enabled=B,Ct.autoUpdate=rt,Ct.needsUpdate=ot,Ct.type=Z}function It(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function he(R){let B=R.target;B.removeEventListener("dispose",he),Ze(B)}function Ze(R){Mn(R),Bt.remove(R)}function Mn(R){let B=Bt.get(R).programs;B!==void 0&&(B.forEach(function(rt){kt.releaseProgram(rt)}),R.isShaderMaterial&&kt.releaseShaderCache(R))}this.renderBufferDirect=function(R,B,rt,ot,Z,vt){B===null&&(B=L);let Ft=Z.isMesh&&Z.matrixWorld.determinant()<0,$t=Ii(R,B,rt,ot,Z);Et.setMaterial(ot,Ft);let Vt=rt.index,le=1;if(ot.wireframe===!0){if(Vt=xt.getWireframeAttribute(rt),Vt===void 0)return;le=2}let pe=rt.drawRange,Jt=rt.attributes.position,Se=pe.start*le,Be=(pe.start+pe.count)*le;vt!==null&&(Se=Math.max(Se,vt.start*le),Be=Math.min(Be,(vt.start+vt.count)*le)),Vt!==null?(Se=Math.max(Se,0),Be=Math.min(Be,Vt.count)):Jt!=null&&(Se=Math.max(Se,0),Be=Math.min(Be,Jt.count));let Oe=Be-Se;if(Oe<0||Oe===1/0)return;Ue.setup(Z,ot,$t,rt,Vt);let bn,Re=Dt;if(Vt!==null&&(bn=ft.get(Vt),Re=ee,Re.setIndex(bn)),Z.isMesh)ot.wireframe===!0?(Et.setLineWidth(ot.wireframeLinewidth*z()),Re.setMode(A.LINES)):Re.setMode(A.TRIANGLES);else if(Z.isLine){let te=ot.linewidth;te===void 0&&(te=1),Et.setLineWidth(te*z()),Z.isLineSegments?Re.setMode(A.LINES):Z.isLineLoop?Re.setMode(A.LINE_LOOP):Re.setMode(A.LINE_STRIP)}else Z.isPoints?Re.setMode(A.POINTS):Z.isSprite&&Re.setMode(A.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)Re.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(st.get("WEBGL_multi_draw"))Re.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let te=Z._multiDrawStarts,Pn=Z._multiDrawCounts,Xt=Z._multiDrawCount,$e=Vt?ft.get(Vt).bytesPerElement:1,Di=Bt.get(ot).currentProgram.getUniforms();for(let nn=0;nn<Xt;nn++)Di.setValue(A,"_gl_DrawID",nn),Re.render(te[nn]/$e,Pn[nn])}else if(Z.isInstancedMesh)Re.renderInstances(Se,Oe,Z.count);else if(rt.isInstancedBufferGeometry){let te=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,Pn=Math.min(rt.instanceCount,te);Re.renderInstances(Se,Oe,Pn)}else Re.render(Se,Oe)};function Ae(R,B,rt){R.transparent===!0&&R.side===me&&R.forceSinglePass===!1?(R.side=Fn,R.needsUpdate=!0,xs(R,B,rt),R.side=bi,R.needsUpdate=!0,xs(R,B,rt),R.side=me):xs(R,B,rt)}this.compile=function(R,B,rt=null){rt===null&&(rt=R),m=Nt.get(rt),m.init(B),v.push(m),rt.traverseVisible(function(Z){Z.isLight&&Z.layers.test(B.layers)&&(m.pushLight(Z),Z.castShadow&&m.pushShadow(Z))}),R!==rt&&R.traverseVisible(function(Z){Z.isLight&&Z.layers.test(B.layers)&&(m.pushLight(Z),Z.castShadow&&m.pushShadow(Z))}),m.setupLights();let ot=new Set;return R.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let vt=Z.material;if(vt)if(Array.isArray(vt))for(let Ft=0;Ft<vt.length;Ft++){let $t=vt[Ft];Ae($t,rt,Z),ot.add($t)}else Ae(vt,rt,Z),ot.add(vt)}),v.pop(),m=null,ot},this.compileAsync=function(R,B,rt=null){let ot=this.compile(R,B,rt);return new Promise(Z=>{function vt(){if(ot.forEach(function(Ft){Bt.get(Ft).currentProgram.isReady()&&ot.delete(Ft)}),ot.size===0){Z(R);return}setTimeout(vt,10)}st.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let yn=null;function $n(R){yn&&yn(R)}function Ri(){Ci.stop()}function Or(){Ci.start()}let Ci=new Qf;Ci.setAnimationLoop($n),typeof self<"u"&&Ci.setContext(self),this.setAnimationLoop=function(R){yn=R,ct.setAnimationLoop(R),R===null?Ci.stop():Ci.start()},ct.addEventListener("sessionstart",Ri),ct.addEventListener("sessionend",Or),this.render=function(R,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(B),B=ct.getCamera()),R.isScene===!0&&R.onBeforeRender(M,R,B,U),m=Nt.get(R,v.length),m.init(B),v.push(m),I.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),et.setFromProjectionMatrix(I),W=this.localClippingEnabled,nt=gt.init(this.clippingPlanes,W),g=Ot.get(R,_.length),g.init(),_.push(g),ct.enabled===!0&&ct.isPresenting===!0){let vt=M.xr.getDepthSensingMesh();vt!==null&&ce(vt,B,-1/0,M.sortObjects)}ce(R,B,0,M.sortObjects),g.finish(),M.sortObjects===!0&&g.sort(yt,Mt),D=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,D&&Ht.addToRenderList(g,R),this.info.render.frame++,nt===!0&&gt.beginShadows();let rt=m.state.shadowsArray;Ct.render(rt,R,B),nt===!0&&gt.endShadows(),this.info.autoReset===!0&&this.info.reset();let ot=g.opaque,Z=g.transmissive;if(m.setupLights(),B.isArrayCamera){let vt=B.cameras;if(Z.length>0)for(let Ft=0,$t=vt.length;Ft<$t;Ft++){let Vt=vt[Ft];Bo(ot,Z,R,Vt)}D&&Ht.render(R);for(let Ft=0,$t=vt.length;Ft<$t;Ft++){let Vt=vt[Ft];Ws(g,R,Vt,Vt.viewport)}}else Z.length>0&&Bo(ot,Z,R,B),D&&Ht.render(R),Ws(g,R,B);U!==null&&(N.updateMultisampleRenderTarget(U),N.updateRenderTargetMipmap(U)),R.isScene===!0&&R.onAfterRender(M,R,B),Ue.resetDefaultState(),E=-1,b=null,v.pop(),v.length>0?(m=v[v.length-1],nt===!0&&gt.setGlobalState(M.clippingPlanes,m.state.camera)):m=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function ce(R,B,rt,ot){if(R.visible===!1)return;if(R.layers.test(B.layers)){if(R.isGroup)rt=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(B);else if(R.isLight)m.pushLight(R),R.castShadow&&m.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||et.intersectsSprite(R)){ot&&V.setFromMatrixPosition(R.matrixWorld).applyMatrix4(I);let Ft=dt.update(R),$t=R.material;$t.visible&&g.push(R,Ft,$t,rt,V.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||et.intersectsObject(R))){let Ft=dt.update(R),$t=R.material;if(ot&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),V.copy(R.boundingSphere.center)):(Ft.boundingSphere===null&&Ft.computeBoundingSphere(),V.copy(Ft.boundingSphere.center)),V.applyMatrix4(R.matrixWorld).applyMatrix4(I)),Array.isArray($t)){let Vt=Ft.groups;for(let le=0,pe=Vt.length;le<pe;le++){let Jt=Vt[le],Se=$t[Jt.materialIndex];Se&&Se.visible&&g.push(R,Ft,Se,rt,V.z,Jt)}}else $t.visible&&g.push(R,Ft,$t,rt,V.z,null)}}let vt=R.children;for(let Ft=0,$t=vt.length;Ft<$t;Ft++)ce(vt[Ft],B,rt,ot)}function Ws(R,B,rt,ot){let Z=R.opaque,vt=R.transmissive,Ft=R.transparent;m.setupLightsView(rt),nt===!0&&gt.setGlobalState(M.clippingPlanes,rt),ot&&Et.viewport(F.copy(ot)),Z.length>0&&Xs(Z,B,rt),vt.length>0&&Xs(vt,B,rt),Ft.length>0&&Xs(Ft,B,rt),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function Bo(R,B,rt,ot){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[ot.id]===void 0&&(m.state.transmissionRenderTarget[ot.id]=new Sn(1,1,{generateMipmaps:!0,type:st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float")?Si:Gi,minFilter:Ps,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ce.workingColorSpace}));let vt=m.state.transmissionRenderTarget[ot.id],Ft=ot.viewport||F;vt.setSize(Ft.z,Ft.w);let $t=M.getRenderTarget();M.setRenderTarget(vt),M.getClearColor(j),G=M.getClearAlpha(),G<1&&M.setClearColor(16777215,.5),M.clear(),D&&Ht.render(rt);let Vt=M.toneMapping;M.toneMapping=yi;let le=ot.viewport;if(ot.viewport!==void 0&&(ot.viewport=void 0),m.setupLightsView(ot),nt===!0&&gt.setGlobalState(M.clippingPlanes,ot),Xs(R,rt,ot),N.updateMultisampleRenderTarget(vt),N.updateRenderTargetMipmap(vt),st.has("WEBGL_multisampled_render_to_texture")===!1){let pe=!1;for(let Jt=0,Se=B.length;Jt<Se;Jt++){let Be=B[Jt],Oe=Be.object,bn=Be.geometry,Re=Be.material,te=Be.group;if(Re.side===me&&Oe.layers.test(ot.layers)){let Pn=Re.side;Re.side=Fn,Re.needsUpdate=!0,Ji(Oe,rt,ot,bn,Re,te),Re.side=Pn,Re.needsUpdate=!0,pe=!0}}pe===!0&&(N.updateMultisampleRenderTarget(vt),N.updateRenderTargetMipmap(vt))}M.setRenderTarget($t),M.setClearColor(j,G),le!==void 0&&(ot.viewport=le),M.toneMapping=Vt}function Xs(R,B,rt){let ot=B.isScene===!0?B.overrideMaterial:null;for(let Z=0,vt=R.length;Z<vt;Z++){let Ft=R[Z],$t=Ft.object,Vt=Ft.geometry,le=ot===null?Ft.material:ot,pe=Ft.group;$t.layers.test(rt.layers)&&Ji($t,B,rt,Vt,le,pe)}}function Ji(R,B,rt,ot,Z,vt){R.onBeforeRender(M,B,rt,ot,Z,vt),R.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Z.onBeforeRender(M,B,rt,ot,R,vt),Z.transparent===!0&&Z.side===me&&Z.forceSinglePass===!1?(Z.side=Fn,Z.needsUpdate=!0,M.renderBufferDirect(rt,B,ot,Z,R,vt),Z.side=bi,Z.needsUpdate=!0,M.renderBufferDirect(rt,B,ot,Z,R,vt),Z.side=me):M.renderBufferDirect(rt,B,ot,Z,R,vt),R.onAfterRender(M,B,rt,ot,Z,vt)}function xs(R,B,rt){B.isScene!==!0&&(B=L);let ot=Bt.get(R),Z=m.state.lights,vt=m.state.shadowsArray,Ft=Z.state.version,$t=kt.getParameters(R,Z.state,vt,B,rt),Vt=kt.getProgramCacheKey($t),le=ot.programs;ot.environment=R.isMeshStandardMaterial?B.environment:null,ot.fog=B.fog,ot.envMap=(R.isMeshStandardMaterial?tt:w).get(R.envMap||ot.environment),ot.envMapRotation=ot.environment!==null&&R.envMap===null?B.environmentRotation:R.envMapRotation,le===void 0&&(R.addEventListener("dispose",he),le=new Map,ot.programs=le);let pe=le.get(Vt);if(pe!==void 0){if(ot.currentProgram===pe&&ot.lightsStateVersion===Ft)return In(R,$t),pe}else $t.uniforms=kt.getUniforms(R),R.onBeforeCompile($t,M),pe=kt.acquireProgram($t,Vt),le.set(Vt,pe),ot.uniforms=$t.uniforms;let Jt=ot.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Jt.clippingPlanes=gt.uniform),In(R,$t),ot.needsLights=kr(R),ot.lightsStateVersion=Ft,ot.needsLights&&(Jt.ambientLightColor.value=Z.state.ambient,Jt.lightProbe.value=Z.state.probe,Jt.directionalLights.value=Z.state.directional,Jt.directionalLightShadows.value=Z.state.directionalShadow,Jt.spotLights.value=Z.state.spot,Jt.spotLightShadows.value=Z.state.spotShadow,Jt.rectAreaLights.value=Z.state.rectArea,Jt.ltc_1.value=Z.state.rectAreaLTC1,Jt.ltc_2.value=Z.state.rectAreaLTC2,Jt.pointLights.value=Z.state.point,Jt.pointLightShadows.value=Z.state.pointShadow,Jt.hemisphereLights.value=Z.state.hemi,Jt.directionalShadowMap.value=Z.state.directionalShadowMap,Jt.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Jt.spotShadowMap.value=Z.state.spotShadowMap,Jt.spotLightMatrix.value=Z.state.spotLightMatrix,Jt.spotLightMap.value=Z.state.spotLightMap,Jt.pointShadowMap.value=Z.state.pointShadowMap,Jt.pointShadowMatrix.value=Z.state.pointShadowMatrix),ot.currentProgram=pe,ot.uniformsList=null,pe}function gn(R){if(R.uniformsList===null){let B=R.currentProgram.getUniforms();R.uniformsList=_r.seqWithValue(B.seq,R.uniforms)}return R.uniformsList}function In(R,B){let rt=Bt.get(R);rt.outputColorSpace=B.outputColorSpace,rt.batching=B.batching,rt.batchingColor=B.batchingColor,rt.instancing=B.instancing,rt.instancingColor=B.instancingColor,rt.instancingMorph=B.instancingMorph,rt.skinning=B.skinning,rt.morphTargets=B.morphTargets,rt.morphNormals=B.morphNormals,rt.morphColors=B.morphColors,rt.morphTargetsCount=B.morphTargetsCount,rt.numClippingPlanes=B.numClippingPlanes,rt.numIntersection=B.numClipIntersection,rt.vertexAlphas=B.vertexAlphas,rt.vertexTangents=B.vertexTangents,rt.toneMapping=B.toneMapping}function Ii(R,B,rt,ot,Z){B.isScene!==!0&&(B=L),N.resetTextureUnits();let vt=B.fog,Ft=ot.isMeshStandardMaterial?B.environment:null,$t=U===null?M.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:cs,Vt=(ot.isMeshStandardMaterial?tt:w).get(ot.envMap||Ft),le=ot.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,pe=!!rt.attributes.tangent&&(!!ot.normalMap||ot.anisotropy>0),Jt=!!rt.morphAttributes.position,Se=!!rt.morphAttributes.normal,Be=!!rt.morphAttributes.color,Oe=yi;ot.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Oe=M.toneMapping);let bn=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,Re=bn!==void 0?bn.length:0,te=Bt.get(ot),Pn=m.state.lights;if(nt===!0&&(W===!0||R!==b)){let un=R===b&&ot.id===E;gt.setState(ot,R,un)}let Xt=!1;ot.version===te.__version?(te.needsLights&&te.lightsStateVersion!==Pn.state.version||te.outputColorSpace!==$t||Z.isBatchedMesh&&te.batching===!1||!Z.isBatchedMesh&&te.batching===!0||Z.isBatchedMesh&&te.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&te.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&te.instancing===!1||!Z.isInstancedMesh&&te.instancing===!0||Z.isSkinnedMesh&&te.skinning===!1||!Z.isSkinnedMesh&&te.skinning===!0||Z.isInstancedMesh&&te.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&te.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&te.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&te.instancingMorph===!1&&Z.morphTexture!==null||te.envMap!==Vt||ot.fog===!0&&te.fog!==vt||te.numClippingPlanes!==void 0&&(te.numClippingPlanes!==gt.numPlanes||te.numIntersection!==gt.numIntersection)||te.vertexAlphas!==le||te.vertexTangents!==pe||te.morphTargets!==Jt||te.morphNormals!==Se||te.morphColors!==Be||te.toneMapping!==Oe||te.morphTargetsCount!==Re)&&(Xt=!0):(Xt=!0,te.__version=ot.version);let $e=te.currentProgram;Xt===!0&&($e=xs(ot,B,Z));let Di=!1,nn=!1,Ge=!1,Gt=$e.getUniforms(),cn=te.uniforms;if(Et.useProgram($e.program)&&(Di=!0,nn=!0,Ge=!0),ot.id!==E&&(E=ot.id,nn=!0),Di||b!==R){Et.buffers.depth.getReversed()?(K.copy(R.projectionMatrix),Gp(K),Wp(K),Gt.setValue(A,"projectionMatrix",K)):Gt.setValue(A,"projectionMatrix",R.projectionMatrix),Gt.setValue(A,"viewMatrix",R.matrixWorldInverse);let Li=Gt.map.cameraPosition;Li!==void 0&&Li.setValue(A,O.setFromMatrixPosition(R.matrixWorld)),wt.logarithmicDepthBuffer&&Gt.setValue(A,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ot.isMeshPhongMaterial||ot.isMeshToonMaterial||ot.isMeshLambertMaterial||ot.isMeshBasicMaterial||ot.isMeshStandardMaterial||ot.isShaderMaterial)&&Gt.setValue(A,"isOrthographic",R.isOrthographicCamera===!0),b!==R&&(b=R,nn=!0,Ge=!0)}if(Z.isSkinnedMesh){Gt.setOptional(A,Z,"bindMatrix"),Gt.setOptional(A,Z,"bindMatrixInverse");let un=Z.skeleton;un&&(un.boneTexture===null&&un.computeBoneTexture(),Gt.setValue(A,"boneTexture",un.boneTexture,N))}Z.isBatchedMesh&&(Gt.setOptional(A,Z,"batchingTexture"),Gt.setValue(A,"batchingTexture",Z._matricesTexture,N),Gt.setOptional(A,Z,"batchingIdTexture"),Gt.setValue(A,"batchingIdTexture",Z._indirectTexture,N),Gt.setOptional(A,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Gt.setValue(A,"batchingColorTexture",Z._colorsTexture,N));let di=rt.morphAttributes;if((di.position!==void 0||di.normal!==void 0||di.color!==void 0)&&Wt.update(Z,rt,$e),(nn||te.receiveShadow!==Z.receiveShadow)&&(te.receiveShadow=Z.receiveShadow,Gt.setValue(A,"receiveShadow",Z.receiveShadow)),ot.isMeshGouraudMaterial&&ot.envMap!==null&&(cn.envMap.value=Vt,cn.flipEnvMap.value=Vt.isCubeTexture&&Vt.isRenderTargetTexture===!1?-1:1),ot.isMeshStandardMaterial&&ot.envMap===null&&B.environment!==null&&(cn.envMapIntensity.value=B.environmentIntensity),nn&&(Gt.setValue(A,"toneMappingExposure",M.toneMappingExposure),te.needsLights&&Pi(cn,Ge),vt&&ot.fog===!0&&Pt.refreshFogUniforms(cn,vt),Pt.refreshMaterialUniforms(cn,ot,it,ht,m.state.transmissionRenderTarget[R.id]),_r.upload(A,gn(te),cn,N)),ot.isShaderMaterial&&ot.uniformsNeedUpdate===!0&&(_r.upload(A,gn(te),cn,N),ot.uniformsNeedUpdate=!1),ot.isSpriteMaterial&&Gt.setValue(A,"center",Z.center),Gt.setValue(A,"modelViewMatrix",Z.modelViewMatrix),Gt.setValue(A,"normalMatrix",Z.normalMatrix),Gt.setValue(A,"modelMatrix",Z.matrixWorld),ot.isShaderMaterial||ot.isRawShaderMaterial){let un=ot.uniformsGroups;for(let Li=0,On=un.length;Li<On;Li++){let pi=un[Li];q.update(pi,$e),q.bind(pi,$e)}}return $e}function Pi(R,B){R.ambientLightColor.needsUpdate=B,R.lightProbe.needsUpdate=B,R.directionalLights.needsUpdate=B,R.directionalLightShadows.needsUpdate=B,R.pointLights.needsUpdate=B,R.pointLightShadows.needsUpdate=B,R.spotLights.needsUpdate=B,R.spotLightShadows.needsUpdate=B,R.rectAreaLights.needsUpdate=B,R.hemisphereLights.needsUpdate=B}function kr(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(R,B,rt){Bt.get(R.texture).__webglTexture=B,Bt.get(R.depthTexture).__webglTexture=rt;let ot=Bt.get(R);ot.__hasExternalTextures=!0,ot.__autoAllocateDepthBuffer=rt===void 0,ot.__autoAllocateDepthBuffer||st.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ot.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,B){let rt=Bt.get(R);rt.__webglFramebuffer=B,rt.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(R,B=0,rt=0){U=R,S=B,C=rt;let ot=!0,Z=null,vt=!1,Ft=!1;if(R){let Vt=Bt.get(R);if(Vt.__useDefaultFramebuffer!==void 0)Et.bindFramebuffer(A.FRAMEBUFFER,null),ot=!1;else if(Vt.__webglFramebuffer===void 0)N.setupRenderTarget(R);else if(Vt.__hasExternalTextures)N.rebindTextures(R,Bt.get(R.texture).__webglTexture,Bt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Jt=R.depthTexture;if(Vt.__boundDepthTexture!==Jt){if(Jt!==null&&Bt.has(Jt)&&(R.width!==Jt.image.width||R.height!==Jt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");N.setupDepthRenderbuffer(R)}}let le=R.texture;(le.isData3DTexture||le.isDataArrayTexture||le.isCompressedArrayTexture)&&(Ft=!0);let pe=Bt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(pe[B])?Z=pe[B][rt]:Z=pe[B],vt=!0):R.samples>0&&N.useMultisampledRTT(R)===!1?Z=Bt.get(R).__webglMultisampledFramebuffer:Array.isArray(pe)?Z=pe[rt]:Z=pe,F.copy(R.viewport),X.copy(R.scissor),Y=R.scissorTest}else F.copy(at).multiplyScalar(it).floor(),X.copy(pt).multiplyScalar(it).floor(),Y=bt;if(Et.bindFramebuffer(A.FRAMEBUFFER,Z)&&ot&&Et.drawBuffers(R,Z),Et.viewport(F),Et.scissor(X),Et.setScissorTest(Y),vt){let Vt=Bt.get(R.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+B,Vt.__webglTexture,rt)}else if(Ft){let Vt=Bt.get(R.texture),le=B||0;A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,Vt.__webglTexture,rt||0,le)}E=-1},this.readRenderTargetPixels=function(R,B,rt,ot,Z,vt,Ft){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let $t=Bt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ft!==void 0&&($t=$t[Ft]),$t){Et.bindFramebuffer(A.FRAMEBUFFER,$t);try{let Vt=R.texture,le=Vt.format,pe=Vt.type;if(!wt.textureFormatReadable(le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!wt.textureTypeReadable(pe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=R.width-ot&&rt>=0&&rt<=R.height-Z&&A.readPixels(B,rt,ot,Z,ne.convert(le),ne.convert(pe),vt)}finally{let Vt=U!==null?Bt.get(U).__webglFramebuffer:null;Et.bindFramebuffer(A.FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(R,B,rt,ot,Z,vt,Ft){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let $t=Bt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ft!==void 0&&($t=$t[Ft]),$t){let Vt=R.texture,le=Vt.format,pe=Vt.type;if(!wt.textureFormatReadable(le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!wt.textureTypeReadable(pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=R.width-ot&&rt>=0&&rt<=R.height-Z){Et.bindFramebuffer(A.FRAMEBUFFER,$t);let Jt=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,Jt),A.bufferData(A.PIXEL_PACK_BUFFER,vt.byteLength,A.STREAM_READ),A.readPixels(B,rt,ot,Z,ne.convert(le),ne.convert(pe),0);let Se=U!==null?Bt.get(U).__webglFramebuffer:null;Et.bindFramebuffer(A.FRAMEBUFFER,Se);let Be=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await Vp(A,Be,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,Jt),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,vt),A.deleteBuffer(Jt),A.deleteSync(Be),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,B=null,rt=0){R.isTexture!==!0&&(no("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,R=arguments[1]);let ot=Math.pow(2,-rt),Z=Math.floor(R.image.width*ot),vt=Math.floor(R.image.height*ot),Ft=B!==null?B.x:0,$t=B!==null?B.y:0;N.setTexture2D(R,0),A.copyTexSubImage2D(A.TEXTURE_2D,rt,0,0,Ft,$t,Z,vt),Et.unbindTexture()},this.copyTextureToTexture=function(R,B,rt=null,ot=null,Z=0){R.isTexture!==!0&&(no("WebGLRenderer: copyTextureToTexture function signature has changed."),ot=arguments[0]||null,R=arguments[1],B=arguments[2],Z=arguments[3]||0,rt=null);let vt,Ft,$t,Vt,le,pe,Jt,Se,Be,Oe=R.isCompressedTexture?R.mipmaps[Z]:R.image;rt!==null?(vt=rt.max.x-rt.min.x,Ft=rt.max.y-rt.min.y,$t=rt.isBox3?rt.max.z-rt.min.z:1,Vt=rt.min.x,le=rt.min.y,pe=rt.isBox3?rt.min.z:0):(vt=Oe.width,Ft=Oe.height,$t=Oe.depth||1,Vt=0,le=0,pe=0),ot!==null?(Jt=ot.x,Se=ot.y,Be=ot.z):(Jt=0,Se=0,Be=0);let bn=ne.convert(B.format),Re=ne.convert(B.type),te;B.isData3DTexture?(N.setTexture3D(B,0),te=A.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(N.setTexture2DArray(B,0),te=A.TEXTURE_2D_ARRAY):(N.setTexture2D(B,0),te=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,B.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,B.unpackAlignment);let Pn=A.getParameter(A.UNPACK_ROW_LENGTH),Xt=A.getParameter(A.UNPACK_IMAGE_HEIGHT),$e=A.getParameter(A.UNPACK_SKIP_PIXELS),Di=A.getParameter(A.UNPACK_SKIP_ROWS),nn=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,Oe.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,Oe.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Vt),A.pixelStorei(A.UNPACK_SKIP_ROWS,le),A.pixelStorei(A.UNPACK_SKIP_IMAGES,pe);let Ge=R.isDataArrayTexture||R.isData3DTexture,Gt=B.isDataArrayTexture||B.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){let cn=Bt.get(R),di=Bt.get(B),un=Bt.get(cn.__renderTarget),Li=Bt.get(di.__renderTarget);Et.bindFramebuffer(A.READ_FRAMEBUFFER,un.__webglFramebuffer),Et.bindFramebuffer(A.DRAW_FRAMEBUFFER,Li.__webglFramebuffer);for(let On=0;On<$t;On++)Ge&&A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Bt.get(R).__webglTexture,Z,pe+On),R.isDepthTexture?(Gt&&A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Bt.get(B).__webglTexture,Z,Be+On),A.blitFramebuffer(Vt,le,vt,Ft,Jt,Se,vt,Ft,A.DEPTH_BUFFER_BIT,A.NEAREST)):Gt?A.copyTexSubImage3D(te,Z,Jt,Se,Be+On,Vt,le,vt,Ft):A.copyTexSubImage2D(te,Z,Jt,Se,Be+On,Vt,le,vt,Ft);Et.bindFramebuffer(A.READ_FRAMEBUFFER,null),Et.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else Gt?R.isDataTexture||R.isData3DTexture?A.texSubImage3D(te,Z,Jt,Se,Be,vt,Ft,$t,bn,Re,Oe.data):B.isCompressedArrayTexture?A.compressedTexSubImage3D(te,Z,Jt,Se,Be,vt,Ft,$t,bn,Oe.data):A.texSubImage3D(te,Z,Jt,Se,Be,vt,Ft,$t,bn,Re,Oe):R.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,Z,Jt,Se,vt,Ft,bn,Re,Oe.data):R.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,Z,Jt,Se,Oe.width,Oe.height,bn,Oe.data):A.texSubImage2D(A.TEXTURE_2D,Z,Jt,Se,vt,Ft,bn,Re,Oe);A.pixelStorei(A.UNPACK_ROW_LENGTH,Pn),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,Xt),A.pixelStorei(A.UNPACK_SKIP_PIXELS,$e),A.pixelStorei(A.UNPACK_SKIP_ROWS,Di),A.pixelStorei(A.UNPACK_SKIP_IMAGES,nn),Z===0&&B.generateMipmaps&&A.generateMipmap(te),Et.unbindTexture()},this.copyTextureToTexture3D=function(R,B,rt=null,ot=null,Z=0){return R.isTexture!==!0&&(no("WebGLRenderer: copyTextureToTexture3D function signature has changed."),rt=arguments[0]||null,ot=arguments[1]||null,R=arguments[2],B=arguments[3],Z=arguments[4]||0),no('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,B,rt,ot,Z)},this.initRenderTarget=function(R){Bt.get(R).__webglFramebuffer===void 0&&N.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?N.setTextureCube(R,0):R.isData3DTexture?N.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?N.setTexture2DArray(R,0):N.setTexture2D(R,0),Et.unbindTexture()},this.resetState=function(){S=0,C=0,U=null,Et.reset(),Ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ce._getUnpackColorSpace()}},Oa=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Rt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Rr=class extends tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qn,this.environmentIntensity=1,this.environmentRotation=new Qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},ka=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Kl,this.updateRanges=[],this.version=0,this.uuid=os()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=os()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=os()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Hn=new H,po=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Hn.fromBufferAttribute(this,e),Hn.applyMatrix4(t),this.setXYZ(e,Hn.x,Hn.y,Hn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Hn.fromBufferAttribute(this,e),Hn.applyNormalMatrix(t),this.setXYZ(e,Hn.x,Hn.y,Hn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Hn.fromBufferAttribute(this,e),Hn.transformDirection(t),this.setXYZ(e,Hn.x,Hn.y,Hn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=vi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ze(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ze(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ze(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ze(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ze(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=vi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=vi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=vi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=vi(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array),s=ze(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array),s=ze(s,this.array),r=ze(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Xe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},mo=class extends hi{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Rt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},hr,$r=new H,ur=new H,fr=new H,dr=new zt,Jr=new zt,sd=new Ie,ha=new H,Kr=new H,ua=new H,wf=new zt,ol=new zt,Sf=new zt,Ha=class extends tn{constructor(t=new mo){if(super(),this.isSprite=!0,this.type="Sprite",hr===void 0){hr=new Ee;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ka(e,5);hr.setIndex([0,1,2,0,2,3]),hr.setAttribute("position",new po(n,3,0,!1)),hr.setAttribute("uv",new po(n,2,3,!1))}this.geometry=hr,this.material=t,this.center=new zt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ur.setFromMatrixScale(this.matrixWorld),sd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),fr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ur.multiplyScalar(-fr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;fa(ha.set(-.5,-.5,0),fr,o,ur,s,r),fa(Kr.set(.5,-.5,0),fr,o,ur,s,r),fa(ua.set(.5,.5,0),fr,o,ur,s,r),wf.set(0,0),ol.set(1,0),Sf.set(1,1);let a=t.ray.intersectTriangle(ha,Kr,ua,!1,$r);if(a===null&&(fa(Kr.set(-.5,.5,0),fr,o,ur,s,r),ol.set(0,1),a=t.ray.intersectTriangle(ha,ua,Kr,!1,$r),a===null))return;let c=t.ray.origin.distanceTo($r);c<t.near||c>t.far||e.push({distance:c,point:$r.clone(),uv:ss.getInterpolation($r,ha,Kr,ua,wf,ol,Sf,new zt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function fa(i,t,e,n,s,r){dr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Jr.x=r*dr.x-s*dr.y,Jr.y=s*dr.x+r*dr.y):Jr.copy(dr),i.copy(t),i.x+=Jr.x,i.y+=Jr.y,i.applyMatrix4(sd)}var dh=class extends Xn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Cn,h=Cn,f,u){super(null,o,a,c,l,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var go=class extends Xe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},pr=new Ie,Tf=new Ie,da=[],Af=new Xi,Ox=new Ie,jr=new St,Qr=new qi,wi=class extends St{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new go(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ox)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Xi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,pr),Af.copy(t.boundingBox).applyMatrix4(pr),this.boundingBox.union(Af)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new qi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,pr),Qr.copy(t.boundingSphere).applyMatrix4(pr),this.boundingSphere.union(Qr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(jr.geometry=this.geometry,jr.material=this.material,jr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qr.copy(this.boundingSphere),Qr.applyMatrix4(n),t.ray.intersectsSphere(Qr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,pr),Tf.multiplyMatrices(n,pr),jr.matrixWorld=Tf,jr.raycast(t,da);for(let o=0,a=da.length;o<a;o++){let c=da[o];c.instanceId=r,c.object=this,e.push(c)}da.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new go(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new dh(new Float32Array(s*this.count),s,this.count,zh,_i));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var xo=class extends hi{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Rt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},za=new H,Va=new H,Rf=new Ie,to=new ho,pa=new qi,al=new H,Cf=new H,ph=class extends tn{constructor(t=new Ee,e=new xo){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)za.fromBufferAttribute(e,s-1),Va.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=za.distanceTo(Va);t.setAttribute("lineDistance",new oe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pa.copy(n.boundingSphere),pa.applyMatrix4(s),pa.radius+=r,t.ray.intersectsSphere(pa)===!1)return;Rf.copy(s).invert(),to.copy(t.ray).applyMatrix4(Rf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=d,g=p-1;x<g;x+=l){let m=h.getX(x),_=h.getX(x+1),v=ma(this,t,to,c,m,_);v&&e.push(v)}if(this.isLineLoop){let x=h.getX(p-1),g=h.getX(d),m=ma(this,t,to,c,x,g);m&&e.push(m)}}else{let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let x=d,g=p-1;x<g;x+=l){let m=ma(this,t,to,c,x,x+1);m&&e.push(m)}if(this.isLineLoop){let x=ma(this,t,to,c,p-1,d);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ma(i,t,e,n,s,r){let o=i.geometry.attributes.position;if(za.fromBufferAttribute(o,s),Va.fromBufferAttribute(o,r),e.distanceSqToSegment(za,Va,al,Cf)>n)return;al.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(al);if(!(c<t.near||c>t.far))return{distance:c,point:Cf.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var If=new H,Pf=new H,Ga=class extends ph{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)If.fromBufferAttribute(e,s),Pf.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+If.distanceTo(Pf);t.setAttribute("lineDistance",new oe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var mh=class extends hi{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Rt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Df=new Ie,gh=new ho,ga=new qi,xa=new H,vo=class extends tn{constructor(t=new Ee,e=new mh){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ga.copy(n.boundingSphere),ga.applyMatrix4(s),ga.radius+=r,t.ray.intersectsSphere(ga)===!1)return;Df.copy(s).invert(),gh.copy(t.ray).applyMatrix4(Df);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,f=n.attributes.position;if(l!==null){let u=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let p=u,x=d;p<x;p++){let g=l.getX(p);xa.fromBufferAttribute(f,g),Lf(xa,g,c,s,t,e,this)}}else{let u=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let p=u,x=d;p<x;p++)xa.fromBufferAttribute(f,p),Lf(xa,p,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Lf(i,t,e,n,s,r,o){let a=gh.distanceSqToPoint(i);if(a<e){let c=new H;gh.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ls=class extends Xn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},ui=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new zt:new H);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new H,s=[],r=[],o=[],a=new H,c=new Ie;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new H)}r[0]=new H,o[0]=new H;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Un(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Un(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Wa=class extends ui{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new zt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=c-this.aX,d=l-this.aY;c=u*h-d*f+this.aX,l=u*f+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},xh=class extends Wa{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Yh(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,f){let u=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+f)+(c-a)/f;u*=h,d*=h,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var va=new H,cl=new Yh,ll=new Yh,hl=new Yh,_o=class extends ui{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new H){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(va.subVectors(s[0],s[1]).add(s[0]),l=va);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(va.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=va),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),cl.initNonuniformCatmullRom(l.x,f.x,u.x,h.x,p,x,g),ll.initNonuniformCatmullRom(l.y,f.y,u.y,h.y,p,x,g),hl.initNonuniformCatmullRom(l.z,f.z,u.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(cl.initCatmullRom(l.x,f.x,u.x,h.x,this.tension),ll.initCatmullRom(l.y,f.y,u.y,h.y,this.tension),hl.initCatmullRom(l.z,f.z,u.z,h.z,this.tension));return n.set(cl.calc(c),ll.calc(c),hl.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new H().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Uf(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function kx(i,t){let e=1-i;return e*e*t}function Hx(i,t){return 2*(1-i)*i*t}function zx(i,t){return i*i*t}function ro(i,t,e,n){return kx(i,t)+Hx(i,e)+zx(i,n)}function Vx(i,t){let e=1-i;return e*e*e*t}function Gx(i,t){let e=1-i;return 3*e*e*i*t}function Wx(i,t){return 3*(1-i)*i*i*t}function Xx(i,t){return i*i*i*t}function oo(i,t,e,n,s){return Vx(i,t)+Gx(i,e)+Wx(i,n)+Xx(i,s)}var vh=class extends ui{constructor(t=new zt,e=new zt,n=new zt,s=new zt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new zt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(oo(t,s.x,r.x,o.x,a.x),oo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},_h=class extends ui{constructor(t=new H,e=new H,n=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new H){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(oo(t,s.x,r.x,o.x,a.x),oo(t,s.y,r.y,o.y,a.y),oo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Mh=class extends ui{constructor(t=new zt,e=new zt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new zt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new zt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},yh=class extends ui{constructor(t=new H,e=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new H){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new H){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},bh=class extends ui{constructor(t=new zt,e=new zt,n=new zt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new zt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ro(t,s.x,r.x,o.x),ro(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xa=class extends ui{constructor(t=new H,e=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new H){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ro(t,s.x,r.x,o.x),ro(t,s.y,r.y,o.y),ro(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Eh=class extends ui{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new zt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Uf(a,c.x,l.x,h.x,f.x),Uf(a,c.y,l.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new zt().fromArray(s))}return this}},qx=Object.freeze({__proto__:null,ArcCurve:xh,CatmullRomCurve3:_o,CubicBezierCurve:vh,CubicBezierCurve3:_h,EllipseCurve:Wa,LineCurve:Mh,LineCurve3:yh,QuadraticBezierCurve:bh,QuadraticBezierCurve3:Xa,SplineCurve:Eh});var mn=class i extends Ee{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],p=0,x=[],g=n/2,m=0;_(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new oe(f,3)),this.setAttribute("normal",new oe(u,3)),this.setAttribute("uv",new oe(d,2));function _(){let M=new H,T=new H,S=0,C=(e-t)/n;for(let U=0;U<=r;U++){let E=[],b=U/r,F=b*(e-t)+t;for(let X=0;X<=s;X++){let Y=X/s,j=Y*c+a,G=Math.sin(j),$=Math.cos(j);T.x=F*G,T.y=-b*n+g,T.z=F*$,f.push(T.x,T.y,T.z),M.set(G,C,$).normalize(),u.push(M.x,M.y,M.z),d.push(Y,1-b),E.push(p++)}x.push(E)}for(let U=0;U<s;U++)for(let E=0;E<r;E++){let b=x[E][U],F=x[E+1][U],X=x[E+1][U+1],Y=x[E][U+1];(t>0||E!==0)&&(h.push(b,F,Y),S+=3),(e>0||E!==r-1)&&(h.push(F,X,Y),S+=3)}l.addGroup(m,S,0),m+=S}function v(M){let T=p,S=new zt,C=new H,U=0,E=M===!0?t:e,b=M===!0?1:-1;for(let X=1;X<=s;X++)f.push(0,g*b,0),u.push(0,b,0),d.push(.5,.5),p++;let F=p;for(let X=0;X<=s;X++){let j=X/s*c+a,G=Math.cos(j),$=Math.sin(j);C.x=E*$,C.y=g*b,C.z=E*G,f.push(C.x,C.y,C.z),u.push(0,b,0),S.x=G*.5+.5,S.y=$*.5*b+.5,d.push(S.x,S.y),p++}for(let X=0;X<s;X++){let Y=T+X,j=F+X;M===!0?h.push(j,j+1,Y):h.push(j+1,j,Y),U+=3}l.addGroup(m,U,M===!0?1:2),m+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var qa=class i extends Ee{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],f=new H,u=new H,d=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let _=[],v=m/n,M=0;m===0&&o===0?M=.5/e:m===n&&c===Math.PI&&(M=-.5/e);for(let T=0;T<=e;T++){let S=T/e;f.x=-t*Math.cos(s+S*r)*Math.sin(o+v*a),f.y=t*Math.cos(o+v*a),f.z=t*Math.sin(s+S*r)*Math.sin(o+v*a),p.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),g.push(S+M,1-v),_.push(l++)}h.push(_)}for(let m=0;m<n;m++)for(let _=0;_<e;_++){let v=h[m][_+1],M=h[m][_],T=h[m+1][_],S=h[m+1][_+1];(m!==0||o>0)&&d.push(v,M,S),(m!==n-1||c<Math.PI)&&d.push(M,T,S)}this.setIndex(d),this.setAttribute("position",new oe(p,3)),this.setAttribute("normal",new oe(x,3)),this.setAttribute("uv",new oe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ya=class i extends Ee{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new H,f=new H,u=new H;for(let d=0;d<=n;d++)for(let p=0;p<=s;p++){let x=p/s*r,g=d/n*Math.PI*2;f.x=(t+e*Math.cos(g))*Math.cos(x),f.y=(t+e*Math.cos(g))*Math.sin(x),f.z=e*Math.sin(g),a.push(f.x,f.y,f.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),u.subVectors(f,h).normalize(),c.push(u.x,u.y,u.z),l.push(p/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let p=1;p<=s;p++){let x=(s+1)*d+p-1,g=(s+1)*(d-1)+p-1,m=(s+1)*(d-1)+p,_=(s+1)*d+p;o.push(x,g,_),o.push(g,m,_)}this.setIndex(o),this.setAttribute("position",new oe(a,3)),this.setAttribute("normal",new oe(c,3)),this.setAttribute("uv",new oe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Za=class i extends Ee{constructor(t=new Xa(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new H,c=new H,l=new zt,h=new H,f=[],u=[],d=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new oe(f,3)),this.setAttribute("normal",new oe(u,3)),this.setAttribute("uv",new oe(d,2));function x(){for(let v=0;v<e;v++)g(v);g(r===!1?e:0),_(),m()}function g(v){h=t.getPointAt(v/e,h);let M=o.normals[v],T=o.binormals[v];for(let S=0;S<=s;S++){let C=S/s*Math.PI*2,U=Math.sin(C),E=-Math.cos(C);c.x=E*M.x+U*T.x,c.y=E*M.y+U*T.y,c.z=E*M.z+U*T.z,c.normalize(),u.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,f.push(a.x,a.y,a.z)}}function m(){for(let v=1;v<=e;v++)for(let M=1;M<=s;M++){let T=(s+1)*(v-1)+(M-1),S=(s+1)*v+(M-1),C=(s+1)*v+M,U=(s+1)*(v-1)+M;p.push(T,S,U),p.push(S,C,U)}}function _(){for(let v=0;v<=e;v++)for(let M=0;M<=s;M++)l.x=v/e,l.y=M/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new qx[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var $a=class extends pn{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}},Mo=class extends hi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xh,this.normalScale=new zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var fe=class extends hi{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xh,this.normalScale=new zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=Bh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function _a(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Yx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Cr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},wh=class extends Cr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cu,endingEnd:Cu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Iu:r=t,a=2*e-n;break;case Pu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Iu:o=t,c=2*n-e;break;case Pu:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),x=p*p,g=x*p,m=-u*g+2*u*x-u*p,_=(1+u)*g+(-1.5-2*u)*x+(-.5+u)*p+1,v=(-1-d)*g+(1.5+d)*x+.5*p,M=d*g-d*x;for(let T=0;T!==a;++T)r[T]=m*o[h+T]+_*o[l+T]+v*o[c+T]+M*o[f+T];return r}},Sh=class extends Cr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[l+u]*f+o[c+u]*h;return r}},Th=class extends Cr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},fi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=_a(e,this.TimeBufferType),this.values=_a(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:_a(t.times,Array),values:_a(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Th(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Sh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new wh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Sa:e=this.InterpolantFactoryMethodDiscrete;break;case Jl:e=this.InterpolantFactoryMethodLinear;break;case Pc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Sa;case this.InterpolantFactoryMethodLinear:return Jl;case this.InterpolantFactoryMethodSmooth:return Pc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Yx(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Pc,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let f=a*n,u=f-n,d=f+n;for(let p=0;p!==n;++p){let x=e[f+p];if(x!==e[u+p]||x!==e[d+p]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*n,u=o*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};fi.prototype.TimeBufferType=Float32Array;fi.prototype.ValueBufferType=Float32Array;fi.prototype.DefaultInterpolation=Jl;var Us=class extends fi{constructor(t,e,n){super(t,e,n)}};Us.prototype.ValueTypeName="bool";Us.prototype.ValueBufferType=Array;Us.prototype.DefaultInterpolation=Sa;Us.prototype.InterpolantFactoryMethodLinear=void 0;Us.prototype.InterpolantFactoryMethodSmooth=void 0;var Ah=class extends fi{};Ah.prototype.ValueTypeName="color";var Rh=class extends fi{};Rh.prototype.ValueTypeName="number";var Ch=class extends Cr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)Ei.slerpFlat(r,0,o,l-a,o,l,c);return r}},Ja=class extends fi{InterpolantFactoryMethodLinear(t){return new Ch(this.times,this.values,this.getValueSize(),t)}};Ja.prototype.ValueTypeName="quaternion";Ja.prototype.InterpolantFactoryMethodSmooth=void 0;var Ns=class extends fi{constructor(t,e,n){super(t,e,n)}};Ns.prototype.ValueTypeName="string";Ns.prototype.ValueBufferType=Array;Ns.prototype.DefaultInterpolation=Sa;Ns.prototype.InterpolantFactoryMethodLinear=void 0;Ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Ih=class extends fi{};Ih.prototype.ValueTypeName="vector";var Ph=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let d=l[f],p=l[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null}}},Zx=new Ph,Dh=class{constructor(t){this.manager=t!==void 0?t:Zx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Dh.DEFAULT_MATERIAL_NAME="__DEFAULT";var yo=class extends tn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Rt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Ka=class extends yo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Rt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},ul=new Ie,Nf=new H,Ff=new H,ja=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new zt(512,512),this.map=null,this.mapPass=null,this.matrix=new Ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new uo,this._frameExtents=new zt(1,1),this._viewportCount=1,this._viewports=[new Ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Nf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Nf),Ff.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ff),e.updateMatrixWorld(),ul.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ul),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ul)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Bf=new Ie,eo=new H,fl=new H,Lh=class extends ja{constructor(){super(new Nn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new zt(4,2),this._viewportCount=6,this._viewports=[new Ve(2,1,1,1),new Ve(0,1,1,1),new Ve(3,1,1,1),new Ve(1,1,1,1),new Ve(3,0,1,1),new Ve(1,0,1,1)],this._cubeDirections=[new H(1,0,0),new H(-1,0,0),new H(0,0,1),new H(0,0,-1),new H(0,1,0),new H(0,-1,0)],this._cubeUps=[new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,0,1),new H(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),eo.setFromMatrixPosition(t.matrixWorld),n.position.copy(eo),fl.copy(n.position),fl.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(fl),n.updateMatrixWorld(),s.makeTranslation(-eo.x,-eo.y,-eo.z),Bf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bf)}},Qa=class extends yo{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Lh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Uh=class extends ja{constructor(){super(new Na(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},tc=class extends yo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.shadow=new Uh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Zh="\\[\\]\\.:\\/",$x=new RegExp("["+Zh+"]","g"),$h="[^"+Zh+"]",Jx="[^"+Zh.replace("\\.","")+"]",Kx=/((?:WC+[\/:])*)/.source.replace("WC",$h),jx=/(WCOD+)?/.source.replace("WCOD",Jx),Qx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$h),tv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$h),ev=new RegExp("^"+Kx+jx+Qx+tv+"$"),nv=["material","materials","bones","map"],Nh=class{constructor(t,e,n){let s=n||Qe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Qe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace($x,"")}static parseTrackName(t){let e=ev.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);nv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Qe.Composite=Nh;Qe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Qe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Qe.prototype.GetterByBindingType=[Qe.prototype._getValue_direct,Qe.prototype._getValue_array,Qe.prototype._getValue_arrayElement,Qe.prototype._getValue_toArray];Qe.prototype.SetterByBindingTypeAndVersioning=[[Qe.prototype._setValue_direct,Qe.prototype._setValue_direct_setNeedsUpdate,Qe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Qe.prototype._setValue_array,Qe.prototype._setValue_array_setNeedsUpdate,Qe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Qe.prototype._setValue_arrayElement,Qe.prototype._setValue_arrayElement_setNeedsUpdate,Qe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Qe.prototype._setValue_fromArray,Qe.prototype._setValue_fromArray_setNeedsUpdate,Qe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Hv=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Kh=32,iv=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],sv=(i,t)=>(iv[(t&3)*4+(i&3)]+.5)/16;function k(i,t,e=0){let n=i*374761393+t*668265263+e*982451653|0;return n=(n^n>>>13)*1274126177,((n^n>>>16)>>>0)/4294967296}function rv(i,t,e=0){let n=Math.floor(i),s=Math.floor(t),r=i-n,o=t-s,a=r*r*(3-2*r),c=o*o*(3-2*o),l=k(n,s,e),h=k(n+1,s,e),f=k(n,s+1,e),u=k(n+1,s+1,e);return l+(h-l)*a+(f-l)*c+(l-h-f+u)*a*c}var we=(i,t,e=0,n=4)=>{let s=0,r=1,o=.5,a=0;for(let c=0;c<n;c++)s+=rv(i*r,t*r,e+c*17)*o,a+=o,r*=2,o*=.5;return s/a};function Vn(i){return function(){i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var ti=i=>{let t=parseInt(i.slice(1),16);return[t>>16&255,t>>8&255,t&255]},ov=(i,t,e)=>[0,1,2].map(n=>Math.round(i[n]+(t[n]-i[n])*e)),de=class{constructor(t,e){this.w=t,this.h=e,this.c=document.createElement("canvas"),this.c.width=t,this.c.height=e,this.g=this.c.getContext("2d",{willReadFrequently:!0}),this.d=this.g.createImageData(t,e)}set(t,e,n,s=255){if(t|=0,e|=0,t<0||e<0||t>=this.w||e>=this.h)return;let r=(e*this.w+t)*4,o=typeof n=="string"?ti(n):n;this.d.data[r]=o[0],this.d.data[r+1]=o[1],this.d.data[r+2]=o[2],this.d.data[r+3]=s}get(t,e){if(t<0||e<0||t>=this.w||e>=this.h)return null;let n=(e*this.w+t)*4,s=this.d.data;return s[n+3]?[s[n],s[n+1],s[n+2],s[n+3]]:null}rect(t,e,n,s,r){for(let o=0;o<s;o++)for(let a=0;a<n;a++)this.set(t+a,e+o,r)}fill(t){for(let e=0;e<this.h;e++)for(let n=0;n<this.w;n++){let s=t(n,e);s&&this.set(n,e,s)}}ellipse(t,e,n,s,r){for(let o=Math.floor(e-s);o<=e+s;o++)for(let a=Math.floor(t-n);a<=t+n;a++){let c=(a+.5-t)/n,l=(o+.5-e)/s;c*c+l*l<=1&&this.set(a,o,typeof r=="function"?r(a,o,c,l):r)}}poly(t,e){let n=t.map(o=>o[1]),s=Math.floor(Math.min(...n)),r=Math.ceil(Math.max(...n));for(let o=s;o<=r;o++){let a=[],c=o+.5;for(let l=0;l<t.length;l++){let[h,f]=t[l],[u,d]=t[(l+1)%t.length];(f<=c&&d>c||d<=c&&f>c)&&a.push(h+(c-f)/(d-f)*(u-h))}a.sort((l,h)=>l-h);for(let l=0;l+1<a.length;l+=2)for(let h=Math.round(a[l]);h<Math.round(a[l+1]);h++)this.set(h,o,typeof e=="function"?e(h,o):e)}}line(t,e,n,s,r){t|=0,e|=0,n|=0,s|=0;let o=Math.abs(n-t),a=-Math.abs(s-e),c=t<n?1:-1,l=e<s?1:-1,h=o+a;for(;this.set(t,e,r),!(t===n&&e===s);){let f=2*h;f>=a&&(h+=a,t+=c),f<=o&&(h+=o,e+=l)}}outline(t=.32,e=[22,14,30]){let n=new Uint8ClampedArray(this.d.data),s=this.w,r=this.h,o=[];for(let a=0;a<r;a++)for(let c=0;c<s;c++){if(n[(a*s+c)*4+3])continue;let l=null;for(let[h,f]of[[0,1],[0,-1],[1,0],[-1,0]]){let u=c+h,d=a+f;if(u<0||d<0||u>=s||d>=r)continue;let p=(d*s+u)*4;if(n[p+3]>128&&!n.__skip){l=[n[p],n[p+1],n[p+2]];break}}l&&o.push([c,a,ov(e,l,t)])}for(let[a,c,l]of o)this.set(a,c,l)}done(){return this.g.putImageData(this.d,0,0),this.c}};function Kt(i,t={}){let e=new Ls(i);return e.magFilter=Cn,e.minFilter=t.mip?mr:Wn,e.generateMipmaps=!!t.mip,e.colorSpace=t.linear?xi:Rn,t.repeat&&(e.wrapS=e.wrapT=ao,e.repeat.set(t.repeat[0],t.repeat[1])),e.anisotropy=4,e}function ie(i,t=.45){let e=i.map(n=>typeof n=="string"?ti(n):n);return(n,s,r)=>{n=Math.max(0,Math.min(.9999,n))*(e.length-1);let o=Math.floor(n),a=n-o;return a=t>=1?a:Math.max(0,Math.min(1,(a-.5)/t+.5)),e[Math.min(e.length-1,o+(sv(s,r)<a?1:0))]}}function Fs(i,t,e={}){let n=new de(i,t),s=e.pw??6,r=ie(e.cols??["#2b1a14","#4a2c1c","#6b4127","#8a5a35","#a8764a"]),o=e.seed??1;return n.fill((a,c)=>{let l=Math.floor(c/s),h=c%s,f=k(l,0,o)*40|0,u=Math.floor((a+f)/(e.len??40)),d=(a+f)%(e.len??40),p=.55+(k(l,u,o)-.5)*.35+(we(a*.5,l*3+h*.15,o)-.5)*.35;return h===0?p=.08:h===s-1?p-=.18:h===1&&(p+=.1),d===0&&(p=.12),(d===3||d===(e.len??40)-4)&&(h===2||h===s-3)&&e.nails!==!1&&(p=.95),r(p,a,c)}),n.done()}function Bs(i,t,e={}){let n=new de(i,t),s=e.seed??3,r=e.cell??7,o=ie(e.cols??["#1d1c24","#34323d","#4c4955","#67636c","#858089"]);return n.fill((a,c)=>{let l=Math.floor(a/r),h=Math.floor(c/r),f=1e9,u=1e9,d=0;for(let g=-1;g<=1;g++)for(let m=-1;m<=1;m++){let _=l+m,v=h+g,M=(_+.15+k(_,v,s)*.7)*r,T=(v+.15+k(v,_,s+5)*.7)*r,S=Math.hypot(a-M,c-T);S<f?(u=f,f=S,d=k(_,v,s+9)):S<u&&(u=S)}let p=u-f,x=.45+d*.3-f/r*.25+(we(a*.3,c*.3,s)-.5)*.2;return p<1.2?x=.06:p<2.2&&(x-=.15),o(x,a,c)}),n.done()}function rd(i,t,e={}){let n=new de(i,t),s=e.seed??5,r=ie(e.cols??["#15141c","#2a2832","#403d47","#5a5660","#77727a","#96918f"]);return n.fill((o,a)=>{let c=we(o*.06,a*.09,s,5),l=Math.abs(we(o*.03+7,a*.05,s+3,3)-.5),h=.25+c*.75;l<.025&&(h*=.3);let f=Math.sin(a*.35+we(o*.05,a*.02,s+1)*6);return f>.92&&(h-=.2),f<-.9&&(h+=.08),r(h,o,a)}),n.done()}function Os(i,t,e={}){let n=new de(i,t),s=e.seed??7,r=ie(e.wall??["#6f6658","#8d8373","#a89c88","#c2b59d"]),o=ie(e.beam??["#1e1310","#35211a","#4d3223"]),a=e.beams??[];return n.fill((c,l)=>{for(let f of a){if(f.t==="h"&&l>=f.y&&l<f.y+3)return o(l===f.y?.9:.4+k(c,l,s)*.3,c,l);if(f.t==="v"&&c>=f.x&&c<f.x+3)return o(c===f.x?.8:.35+k(c,l,s)*.3,c,l);if(f.t==="d"&&Math.abs(c-f.x-(l-f.y)*f.k)<1.6&&l>=f.y&&l<f.y+f.h)return o(.5,c,l)}let h=.5+(we(c*.15,l*.15,s)-.5)*.6;return k(c,l,s)>.985&&(h-=.35),r(h,c,l)}),n.done()}function sc(i,t,e={}){let n=new de(i,t),s=e.seed??11,r=ie(e.cols??["#1c1418","#3b2226","#5a2f2c","#7a3f33","#94553f"]),o=e.rh??5,a=e.cw??5;return n.fill((c,l)=>{let h=Math.floor(l/o),f=l%o,u=(c+h%2*(a>>1))%a,p=.35+k(Math.floor((c+h%2*(a>>1))/a),h,s)*.35+f/o*.3;if(f===o-1&&(p=.1),u===0&&(p-=.25),e.snow){let x=we(c*.1,l*.2,s)+(f<2?.25:0);if(x>.62)return ti(x>.75?"#e6eef5":"#b9c7d6")}return r(p,c,l)}),n.done()}function od(i,t,e={}){let n=new de(i,t),s=e.seed??13,r=ie(e.grass??["#0f1a14","#1a2b1c","#27402a","#3a5a36","#557a46"]),o=ie(e.dirt??["#1d1611","#33271c","#4d3b28","#6a5236"]),a=e.mask??(()=>1);return n.fill((c,l)=>{let h=a(c/i,l/t)+(we(c*.08,l*.08,s)-.5)*.8,f=we(c*.25,l*.25,s+2);if(h>.5){let d=.3+f*.6;return k(c,l,s)>.93&&(d+=.25),r(d,c,l)}let u=.3+f*.5;return k(c,l,s+1)>.96&&(u+=.3),o(u,c,l)}),n.done()}function av(i,t,e={}){let n=new fe({map:i,alphaTest:.5,side:me,emissiveMap:t||null,emissive:t?new Rt(e.emCol??"#ffffff"):new Rt(0),emissiveIntensity:e.emI??1});e.color&&n.color.set(e.color);let s=new Ds({depthPacking:bo,map:i,alphaTest:.5,side:me}),r=new fo({map:i,alphaTest:.5,side:me});return{m:n,depth:s,dist:r}}function qn(i,t,e,n={}){let s=new jt(t,e);s.translate((.5-(n.ax??.5))*t,e/2-(n.ay??0)*e,0);let r=av(i,n.em,n),o=new St(s,r.m);return o.castShadow=n.shadow??!0,o.receiveShadow=n.receive??!1,o.customDepthMaterial=r.depth,o.customDistanceMaterial=r.dist,o}var Jh={};function ad(i="soft",t=[[0,"rgba(255,255,255,1)"],[1,"rgba(255,255,255,0)"]]){if(Jh[i])return Jh[i];let e=document.createElement("canvas");e.width=e.height=128;let n=e.getContext("2d"),s=n.createRadialGradient(64,64,0,64,64,64);for(let[o,a]of t)s.addColorStop(o,a);n.fillStyle=s,n.fillRect(0,0,128,128);let r=new Ls(e);return r.colorSpace=Rn,Jh[i]=r}function ls(i,t=.5,e="#0a0608"){let n=new St(new jt(i*2,i*1.2),new ue({map:ad("blob",[[0,"rgba(255,255,255,1)"],[.5,"rgba(255,255,255,.5)"],[1,"rgba(255,255,255,0)"]]),color:e,transparent:!0,opacity:t,depthWrite:!1}));return n.rotation.x=-Math.PI/2,n.renderOrder=1,n.material.polygonOffset=!0,n.material.polygonOffsetFactor=-2,n}function Ne(i,t,e=1){let n=new Ha(new mo({map:ad("glow",[[0,"rgba(255,255,255,1)"],[.18,"rgba(255,255,255,.55)"],[.45,"rgba(255,255,255,.12)"],[1,"rgba(255,255,255,0)"]]),color:new Rt(i).multiplyScalar(e),blending:ln,depthWrite:!1,transparent:!0,fog:!1}));return n.scale.set(t,t,1),n}var ks=(i,t=0)=>1+.09*Math.sin(i*13.1+t)+.06*Math.sin(i*23.7+t*2.1)+.05*Math.sin(i*7.3+t*3.3);function cd(i={}){let t={top:{value:new Rt(i.top??"#070b1c")},mid:{value:new Rt(i.mid??"#16254a")},hor:{value:new Rt(i.hor??"#3a5270")},moonDir:{value:(i.moonDir??new H(-.3,.35,-1)).clone().normalize()},moonCol:{value:new Rt(i.moonCol??"#dfe8ff")},moonI:{value:i.moonI??1},k:{value:1}},e=new pn({uniforms:t,side:Fn,depthWrite:!1,fog:!1,vertexShader:"varying vec3 vD; void main(){ vD = normalize((modelMatrix * vec4(position,0.)).xyz); vec4 p = projectionMatrix * viewMatrix * vec4((modelMatrix*vec4(position,1.)).xyz,1.); gl_Position = p.xyww; }",fragmentShader:`varying vec3 vD; uniform vec3 top, mid, hor, moonCol; uniform vec3 moonDir; uniform float moonI, k;
      void main(){ float y = vD.y; vec3 c = y > .18 ? mix(mid, top, smoothstep(.18, .75, y)) : mix(hor, mid, smoothstep(-.02, .18, y));
        float d = max(dot(normalize(vD), moonDir), 0.); c += moonCol * (pow(d, 900.) * 6. + pow(d, 60.) * .25 + pow(d, 8.) * .06) * moonI;
        gl_FragColor = vec4(c * k, 1.); }`}),n=new St(new qa(900,32,16),e);return n.renderOrder=-10,n.frustumCulled=!1,{mesh:n,u:t}}function ld(i=600,t=3,e={}){let n=Vn(t),s=[],r=[];for(let l=0;l<i;l++){let h=n()*Math.PI*2,f=.08+Math.pow(n(),.8)*.9,u=Math.sqrt(1-f*f);s.push(Math.cos(h)*u*800,f*800,Math.sin(h)*u*800),r.push(n()*10,.4+n()*n()*1.6)}let o=new Ee;o.setAttribute("position",new oe(s,3)),o.setAttribute("ph",new oe(r,2));let a=new pn({uniforms:{t:{value:0},k:{value:1},px:{value:e.px??3}},transparent:!0,depthWrite:!1,blending:ln,fog:!1,vertexShader:"attribute vec2 ph; uniform float t, px; varying float vA; void main(){ vec4 p = projectionMatrix * viewMatrix * vec4(position,1.); gl_Position = p.xyww; vA = ph.y * (.65 + .35 * sin(t * (1.5 + ph.x * .3) + ph.x * 7.)); gl_PointSize = px * (ph.y > 1.3 ? 2. : 1.); }",fragmentShader:"varying float vA; uniform float k; void main(){ gl_FragColor = vec4(vec3(.8,.87,1.) * vA * k, 1.); }"}),c=new vo(o,a);return c.frustumCulled=!1,c.renderOrder=-9,c}function rc(i=600,t={}){let n={t:{value:0},ppm:{value:t.ppm??10},deep:{value:new Rt(t.deep??"#050c18")},shallow:{value:new Rt(t.shallow??"#112640")},crest:{value:new Rt(t.crest??"#3a6286")},camPos:{value:new H},lp:{value:[...Array(8)].map(()=>new H)},lc:{value:[...Array(8)].map(()=>new H)},nL:{value:0},fogColor:{value:new Rt},fogDensity:{value:0},calm:{value:0},bright:{value:1}},s=new pn({uniforms:n,vertexShader:"varying vec3 vW; varying float vFog; void main(){ vec4 w = modelMatrix * vec4(position,1.); vW = w.xyz; vec4 mv = viewMatrix * w; vFog = -mv.z; gl_Position = projectionMatrix * mv; }",fragmentShader:`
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
      }`}),r=new St(new jt(i,i),s);return r.rotation.x=-Math.PI/2,r.receiveShadow=!1,{mesh:r,u:n,setLights(o){o.slice(0,8).forEach((a,c)=>{n.lp.value[c].copy(a.p),n.lc.value[c].set(a.c.r*a.i,a.c.g*a.i,a.c.b*a.i)}),n.nL.value=Math.min(8,o.length)}}}function an(i,t,e={}){let n=new Ee,s=new Float32Array(i*3),r=new Float32Array(i),o=new Float32Array(i),a=new Float32Array(i*3);n.setAttribute("position",new Xe(s,3)),n.setAttribute("a",new Xe(r,1)),n.setAttribute("sz",new Xe(o,1)),n.setAttribute("col",new Xe(a,3));let c=new pn({uniforms:{scale:{value:e.scale??1},soft:{value:e.soft??0}},transparent:!0,depthWrite:!1,blending:e.blend??ln,vertexShader:"attribute float a, sz; attribute vec3 col; varying float vA; varying vec3 vC; uniform float scale; void main(){ vec4 mv = modelViewMatrix * vec4(position,1.); gl_Position = projectionMatrix * mv; gl_PointSize = sz * scale * 400. / -mv.z; vA = a; vC = col; }",fragmentShader:"varying float vA; varying vec3 vC; uniform float soft; void main(){ vec2 d = gl_PointCoord - .5; float r = length(d) * 2.; float m = soft > .5 ? pow(max(0., 1. - r), 1.6) : step(max(abs(d.x), abs(d.y)), .5); gl_FragColor = vec4(vC * vA * m, soft > .5 ? m * vA : vA); }"}),l=new vo(n,c);l.frustumCulled=!1;let h={x:0,y:0,z:0,a:0,s:1,r:1,g:1,b:1};return l.userData.update=f=>{for(let u=0;u<i;u++)h.a=1,h.s=1,t(u,f,h),s[u*3]=h.x,s[u*3+1]=h.y,s[u*3+2]=h.z,r[u]=h.a,o[u]=h.s,a[u*3]=h.r,a[u*3+1]=h.g,a[u*3+2]=h.b;n.attributes.position.needsUpdate=n.attributes.a.needsUpdate=n.attributes.sz.needsUpdate=n.attributes.col.needsUpdate=!0},l}function hd(i,t,e={}){let n=new Ee,s=new Float32Array(i*6);n.setAttribute("position",new Xe(s,3));let r=new xo({color:e.color??"#9fb4d0",transparent:!0,opacity:e.opacity??.35,depthWrite:!1,blending:ln}),o=new Ga(n,r);o.frustumCulled=!1;let a=Vn(e.seed??9),c=[...Array(i)].map(()=>[a(),a(),a(),.7+a()*.6]);return o.userData.update=(l,h=[-6,0])=>{let[f,u,d,p,x,g]=t,m=x-u,_=e.speed??22,v=e.len??.9;for(let M=0;M<i;M++){let T=c[M],S=((T[1]*m-l*_*T[3])%m+m)%m,C=u+S,U=(m-S)/(_*T[3]),E=f+((T[0]*(p-f)+h[0]*U)%(p-f)+(p-f))%(p-f),b=d+T[2]*(g-d)+h[1]*U*0,F=h[0]/_*v,X=-v;s.set([E,C,b,E-F,C-X,b],M*6)}n.attributes.position.needsUpdate=!0},o}function cv(i,t,e={}){i=i.index?i.toNonIndexed():i,i.computeVertexNormals();let n=i.attributes.position,s=i.attributes.normal,r=new Float32Array(n.count*2);for(let o=0;o<n.count;o++){let a=n.getX(o),c=n.getY(o),l=n.getZ(o),h=Math.abs(s.getX(o)),f=Math.abs(s.getY(o)),u=Math.abs(s.getZ(o)),d,p;f>=h&&f>=u?(d=e.swap?l:a,p=e.swap?a:l):h>=u?(d=l*Math.sign(s.getX(o)||1),p=c):(d=a*Math.sign(s.getZ(o)||1),p=c),r[o*2]=(d+(e.ou??0))/t,r[o*2+1]=(p+(e.ov??0))/t}return i.setAttribute("uv",new Xe(r,2)),i}function hn(i,t={}){let e=Kt(i,{repeat:[1,1],mip:t.mip??!0}),n=new fe({map:e,color:t.color??"#ffffff"});return t.em&&(n.emissiveMap=Kt(t.em,{repeat:[1,1]}),n.emissive=new Rt(t.emCol??"#ffffff"),n.emissiveIntensity=t.emI??1),n.userData.tile=i.width/Kh,n}function De(i,t,e={}){let n=cv(i,t.userData.tile??4,e),s=new St(n,t);return s.castShadow=e.cast??!0,s.receiveShadow=e.recv??!0,s}var ge=(i,t,e,n,s)=>{let r=new Me(i,t,e);return r.translate(0,t/2,0),De(r,n,s)},ei={};function ud(){return ei.ok||(ei.plank=hn(Fs(96,96,{pw:6,len:48,seed:2})),ei.plankDark=hn(Fs(96,96,{pw:5,len:32,seed:4,cols:["#1a100c","#2e1d14","#452a1b","#5c3a24","#74492b"]})),ei.beam=hn(Fs(48,48,{pw:48,len:96,seed:6,nails:!1,cols:["#1a0f0b","#2a1a12","#3e2618","#533420"]})),ei.wall=hn(Os(96,96,{seed:3,beams:[{t:"h",y:0},{t:"v",x:0},{t:"v",x:48},{t:"d",x:3,y:3,k:1,h:45},{t:"d",x:93,y:3,k:-1,h:45}]})),ei.wall2=hn(Os(96,96,{seed:8,wall:["#5d6068","#767a82","#90949a","#a9acb0"],beams:[{t:"h",y:0},{t:"h",y:48},{t:"v",x:0},{t:"v",x:32},{t:"v",x:64}]})),ei.wall3=hn(Os(96,96,{seed:12,wall:["#6c5646","#8a6f58","#a4886c","#bda283"],beams:[{t:"h",y:0},{t:"v",x:0},{t:"v",x:48}]})),ei.roof=hn(sc(96,96,{seed:1})),ei.roof2=hn(sc(96,96,{seed:5,cols:["#12161c","#1f2a33","#2d3b47","#3e4f5c","#546676"]})),ei.roof3=hn(sc(96,96,{seed:9,cols:["#1a140e","#2e2418","#4a3b25","#645034","#7d6746"]})),ei.ok=!0),ei}function Eo(i=.8){let t=new de(20,20),e=ie(["#2a180e","#4a2e18","#6e4826","#8c6034"]);t.fill((r,o)=>{let a=r<2||o<2||r>17||o>17,c=Math.abs(r-o)<1.5,l=a||c?.75:.45+(k(r>>2,o,5)-.5)*.3;return o%5===0&&!a&&(l-=.2),e(l,r,o)});let n=new fe({map:Kt(t.done())}),s=new St(new Me(i,i,i).translate(0,i/2,0),n);return s.castShadow=s.receiveShadow=!0,s}function ac(i=.35,t=.9){let e=new de(24,24),n=ie(["#24140c","#43281a","#654028","#7f5634"]);e.fill((a,c)=>{if(c===3||c===4||c===19||c===20)return ie(["#1a1a20","#3a3a44","#5a5a66"])(c%2?.3:.8,a,c);let h=.5+(a%4===0?-.25:0)+(k(a>>2,0,3)-.5)*.3;return n(h,a,c)});let s=new mn(i*.92,i*.92,t,12,3),r=s.attributes.position;for(let a=0;a<r.count;a++){let c=r.getY(a)/t,l=1+.09*(1-4*c*c);r.setX(a,r.getX(a)*l),r.setZ(a,r.getZ(a)*l)}s.translate(0,t/2,0),s.computeVertexNormals();let o=new St(s,new fe({map:Kt(e.done())}));return o.castShadow=o.receiveShadow=!0,o}var oc=null;function lv(){if(oc)return oc;let i=16,t=22,e=6,n=new de(i*e,t),s=ie(["#b3260e","#f0561a","#ff9a2a","#ffd35a","#fff6c8"],.3);for(let o=0;o<e;o++)for(let a=0;a<t;a++)for(let c=0;c<i;c++){let l=(c+.5-i/2)/(i/2),h=1-(a+.5)/t,f=Math.sin(h*7+o*1.05)*.12*h+(we(c*.3,a*.25-o*1.4,7)-.5)*.5*h,u=Math.pow(1-h,.7)*(1-h*.15),p=1-Math.abs(l-f)/Math.max(.05,u)-h*.55+(we(c*.5+o,a*.4-o*2,3)-.5)*.5;p>.05&&n.set(o*i+c,a,s(Math.min(.99,p*1.25),c,a))}let r=Kt(n.done());return r.repeat.set(1/e,1),oc={t:r,n:e},oc}function cc(i=.8,t={}){let e=lv(),n=e.t.clone();n.needsUpdate=!0,n.repeat.set(1/e.n,1);let s=new ue({map:n,transparent:!0,alphaTest:.3,depthWrite:!1,color:new Rt(1,1,1).multiplyScalar(t.i??3.2),fog:!1}),r=new jt(i*.73,i);r.translate(0,i/2,0);let o=new St(r,s);return o.renderOrder=3,o.userData.update=(a,c,l=1)=>{n.offset.x=Math.floor(a*10+(t.seed??0))%e.n/e.n,c&&(o.rotation.y=Math.atan2(c.position.x-o.parent.position.x-o.position.x,c.position.z-o.parent.position.z-o.position.z)),o.scale.setScalar(Math.max(.001,l))},o}function wo(i,t,e,n,s={}){let r=Math.round(i*(s.ppm??3)),o=Math.round(t*(s.ppm??3)),a=new de(r,o),c=ti(e);for(let f=0;f<r;f++){let u=o*(1-(.35+.6*we(f*(s.f??.012),0,n,4)));for(let d=Math.floor(u);d<o;d++)a.set(f,d,d-u<2?[c[0]+14,c[1]+16,c[2]+20]:c)}let l=new ue({map:Kt(a.done()),transparent:!0,alphaTest:.5,fog:!0});return new St(new jt(i,t).translate(0,t/2,0),l)}var hv="out vec2 v; void main(){ v = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }",Pr=(i,t,e={})=>new $a({glslVersion:Ta,vertexShader:`precision highp float; in vec3 position; ${hv}`,fragmentShader:`precision highp float; in vec2 v; out vec4 o; ${i}`,uniforms:t,depthTest:!1,depthWrite:!1,...e}),ye=i=>({value:i});function fd(i,t={}){let e={type:Si,depthBuffer:!1},n=new Rr,s=new Tr,r=new St(new Ee().setAttribute("position",new oe([-1,-1,0,3,-1,0,-1,3,0],3)),null);r.frustumCulled=!1,n.add(r);let o=new Sn(4,4,{type:Si,samples:t.samples??4,depthTexture:new Ar(4,4,Wi)}),a=new Sn(4,4,e),c=new Sn(4,4,e),l=[0,1,2,3].map(()=>new Sn(4,4,e)),h=[0,1,2].map(()=>new Sn(4,4,e)),f=new Sn(4,4,e),u=new H,d=Pr(`uniform sampler2D tC, tD; uniform float near, far, B; uniform vec2 org; ivec2 S;
    float Z(vec2 p){ float d = texelFetch(tD, clamp(ivec2(p), ivec2(0), S - 1), 0).x; return near * far / (far - d * (far - near)); } vec4 C(vec2 p){ return texelFetch(tC, clamp(ivec2(p), ivec2(0), S - 1), 0); }
    float bay(ivec2 c){ int x = c.x & 3, y = c.y & 3, q = x ^ y; return float(((q & 1) << 3) | ((y & 1) << 2) | (q & 2) | ((y & 2) >> 1)) / 16. + .03; }
    void main(){ S = textureSize(tC, 0); vec2 p = gl_FragCoord.xy, c = floor((p - org) / B), m = (c + .5) * B + org; vec4 a = C(p), b = C(m); float za = Z(p), zb = Z(m); bool ma = a.a > 8., mb = b.a > 8.;
      if (mb && (ma || za > zb * 1.003)) { vec3 k = b.rgb; float n = 1.; for (int i = 0; i < 4; i++) { vec2 q = m + vec2(i < 2 ? -1. : 1., (i & 1) == 0 ? -1. : 1.) * (B * .5 - .5); vec4 e = C(q); if (e.a > 8.) { k += min(e.rgb, vec3(6.)); n += 1.; } } k /= n;
        float l = pow(max(max(k.r, max(k.g, k.b)), 1e-4), .4545), N = 13., s = (floor(l * N + bay(ivec2(c)) * .8 + .1) + .15) / N; if (l < 1.05) k *= pow(max(s, .02) / l, 2.2);
        float t = zb * 1.035 + .35, up = step(t, Z(m + vec2(0., B))), sd = max(step(t, Z(m - vec2(B, 0.))), step(t, Z(m + vec2(B, 0.)))), dn = step(t, Z(m - vec2(0., B))); k = up > .5 ? k * 1.28 + vec3(.012, .012, .03) : max(sd, dn) > .5 ? k * .5 : k; o = vec4(k, zb); }
      else if (ma && !mb && zb > za) o = vec4(b.rgb, zb); else o = vec4(a.rgb, za); }`,{tC:ye(o.texture),tD:ye(o.depthTexture),near:ye(1),far:ye(100),B:ye(3),org:ye(new zt)}),p={focus:12,aper:60,maxCoc:11,tilt:8,tiltC:.5,tiltW:.13,tiltF:.42},x={bloom:.5,expo:1.12,sat:1,vig:.5,lift:new H(.012,.006,.03),fade:0},g=Pr(`uniform sampler2D tC, tD; uniform float near, far, focus, aper, maxC, tilt, tC0, tW, tF; uniform vec2 px;
    void main(){ float z = texture(tC, v).a; float c = clamp(aper * (1. / focus - 1. / z), -maxC, maxC);
      float dy = v.y - tC0, t = min(maxC, tilt * smoothstep(tW, tW + tF, abs(dy))); if (t > abs(c)) c = dy > 0. ? t : -t; vec3 k = texture(tC, v).rgb; o = vec4(min(k, vec3(14.)), c); }`,{tC:ye(f.texture),tD:ye(o.depthTexture),near:ye(1),far:ye(100),focus:ye(1),aper:ye(1),maxC:ye(1),tilt:ye(0),tC0:ye(.5),tW:ye(.1),tF:ye(.3),px:ye(new zt)}),m=Pr(`uniform sampler2D t; uniform vec2 px; uniform float maxC; const int N = ${t.taps??40};
    void main(){ vec4 c = texture(t, v); float a = abs(c.a); float w0 = 1. / (a * a + 1.); vec3 s = c.rgb * w0; float W = w0, near = 0.; for (int i = 0; i < N; i++) { float r = maxC * sqrt((float(i) + .5) / float(N)), th = float(i) * 2.39996; vec4 q = texture(t, v + vec2(cos(th), sin(th)) * r * px); float b = abs(q.a); if (q.a > c.a) b = min(b, a); float w = smoothstep(r - 1.2, r + .6, b) / (b * b + 1.); s += q.rgb * w; W += w; if (q.a < 0.) near = max(near, smoothstep(r - 1.2, r + .6, b) * -q.a); } o = vec4(s / W, max(a, near)); }`,{t:ye(a.texture),px:ye(new zt),maxC:ye(11)}),_=Pr("uniform sampler2D t; uniform vec2 px; uniform float first; void main(){ vec3 c = texture(t, v).rgb * 4.; for (int i = 0; i < 4; i++) { vec2 d = vec2(i < 2 ? -1. : 1., (i & 1) == 0 ? -1. : 1.); c += texture(t, v + d * px).rgb; } c /= 8.; if (first > .5) { float l = max(c.r, max(c.g, c.b)); c *= smoothstep(.75, 1.5, l); } o = vec4(c, 1.); }",{t:ye(null),px:ye(new zt),first:ye(0)}),v=Pr("uniform sampler2D t, add; uniform vec2 px; void main(){ vec3 c = vec3(0.); for (int i = 0; i < 8; i++) { float a = float(i) * .7854; c += texture(t, v + vec2(cos(a), sin(a)) * px * 1.6).rgb; } o = vec4(c / 8. + texture(add, v).rgb, 1.); }",{t:ye(null),add:ye(null),px:ye(new zt)}),M=Pr(`uniform sampler2D tC, tB, tG; uniform float bloom, expo, sat, vig, fade; uniform vec3 lift; uniform vec2 res;
    vec3 aces(vec3 x){ return clamp(x * (2.51 * x + .03) / (x * (2.43 * x + .59) + .14), 0., 1.); }
    void main(){ vec4 b = texture(tB, v); vec3 c = mix(texture(tC, v).rgb, b.rgb, smoothstep(.35, 1.5, b.a)); c += texture(tG, v).rgb * bloom; c = aces(c * expo * .8 + lift); float l = dot(c, vec3(.3, .59, .11)); c = mix(vec3(l), c, sat);
      vec2 q = (v - .5) * vec2(1., .92); c *= 1. - vig * smoothstep(.22, .86, dot(q, q) * 2.2); c *= 1. - fade; c = mix(c * 12.92, 1.055 * pow(max(c, vec3(0.)), vec3(1. / 2.4)) - .055, step(.0031308, c)); o = vec4(c + (fract(sin(dot(gl_FragCoord.xy, vec2(12.99, 78.2))) * 43758.5) - .5) / 255., 1.); }`,{tC:ye(f.texture),tB:ye(c.texture),tG:ye(h[0].texture),bloom:ye(.5),expo:ye(1),sat:ye(1),vig:ye(.4),fade:ye(0),lift:ye(x.lift),res:ye(new zt)}),T=(S,C)=>{r.material=S,i.setRenderTarget(C),i.render(n,s)};return{lens:p,look:x,size(S,C){o.setSize(S,C),f.setSize(S,C),d.uniforms.B.value=Math.max(2,Math.round(C/(t.rows??300)));let U=S>>1,E=C>>1;a.setSize(U,E),c.setSize(U,E),l.forEach((b,F)=>b.setSize(Math.max(2,U>>F+1),Math.max(2,E>>F+1))),h.forEach((b,F)=>b.setSize(Math.max(2,U>>F+1),Math.max(2,E>>F+1))),m.uniforms.px.value.set(1/U,1/E),g.uniforms.px.value.set(1/S,1/C),this.k=C/900},render(S,C,U){i.setRenderTarget(o),i.clear(),i.render(S,C);let E=g.uniforms,b=this.k/2;E.near.value=C.near,E.far.value=C.far,E.focus.value=p.focus,E.aper.value=p.aper*b,E.maxC.value=m.uniforms.maxC.value=Math.max(1,p.maxCoc*b*2*.75),E.tilt.value=p.tilt*b*1.5,E.tC0.value=p.tiltC,E.tW.value=p.tiltW,E.tF.value=p.tiltF;{let X=d.uniforms,Y=X.B.value;if(X.near.value=C.near,X.far.value=C.far,U){u.copy(U).project(C);let j=(G,$)=>{let ht=Math.round((G*.5+.5)*$);return Number.isFinite(ht)?(ht%Y+Y)%Y:0};X.org.value.set(j(u.x,o.width),j(u.y,o.height))}T(d,f)}T(g,a),T(m,c);let F=c;l.forEach((X,Y)=>{_.uniforms.t.value=F.texture,_.uniforms.px.value.set(1/F.width,1/F.height),_.uniforms.first.value=Y?0:1,T(_,X),F=X});for(let X=2;X>=0;X--)v.uniforms.t.value=F.texture,v.uniforms.add.value=l[X].texture,v.uniforms.px.value.set(1/F.width,1/F.height),T(v,h[X]),F=h[X];for(let X of["bloom","expo","sat","vig","fade"])M.uniforms[X].value=x[X];T(M,null)}}}function Dr(i){if(i.userData.px)return i;i.userData.px=1;let t=i.onBeforeCompile,e=i.customProgramCacheKey();return i.onBeforeCompile=(n,s)=>{t.call(i,n,s),n.fragmentShader=n.fragmentShader.replace("#include <dithering_fragment>",`#include <dithering_fragment>
gl_FragColor.a = 64.;`)},i.customProgramCacheKey=()=>"px"+e,i.needsUpdate=!0,i}var dd=i=>i.traverse(t=>{let e=t.material;t.isMesh&&e&&!Array.isArray(e)&&e.isMeshLambertMaterial&&!e.alphaTest&&!e.transparent&&!t.customDepthMaterial&&Dr(e)});var lc=(i,t,e)=>i+(t-i)*e,Ti=class{constructor(){this.m={},this.w=[]}face(t,e,n,s,r,o=[[0,0],[1,0],[1,1],[0,1]]){let a=this.m[t]??={p:[],u:[]};for(let[c,l]of[[e,0],[n,1],[s,2],[e,0],[s,2],[r,3]])a.p.push(...c),a.u.push(...o[l])}box(t,e,n,s,r,o,a,c=3.2){let l=r/2,h=a/2,f=[e-l,e+l],u=[n,n+o],d=[s-h,s+h],p=(x,g)=>[[0,0],[x/c,0],[x/c,g/c],[0,g/c]];this.face(t,[f[0],u[0],d[1]],[f[1],u[0],d[1]],[f[1],u[1],d[1]],[f[0],u[1],d[1]],p(r,o)),this.face(t,[f[1],u[0],d[0]],[f[0],u[0],d[0]],[f[0],u[1],d[0]],[f[1],u[1],d[0]],p(r,o)),this.face(t,[f[1],u[0],d[1]],[f[1],u[0],d[0]],[f[1],u[1],d[0]],[f[1],u[1],d[1]],p(a,o)),this.face(t,[f[0],u[0],d[0]],[f[0],u[0],d[1]],[f[0],u[1],d[1]],[f[0],u[1],d[0]],p(a,o)),this.face(t,[f[0],u[1],d[1]],[f[1],u[1],d[1]],[f[1],u[1],d[0]],[f[0],u[1],d[0]],p(r,a))}sides(t){for(let[e,[n,s]]of[[1,0],[0,1],[-1,0],[0,-1]].entries())t((r,o,a)=>[r*n+a*s,o,-r*s+a*n],e%2)}walls(t,e,n,s,r,o,a="wall"){this.sides((c,l)=>{let h=(l?r:s)/2,f=(l?s:r)/2,u=(...d)=>{let p=c(...d);return[p[0]+t,p[1],p[2]+n]};this.face(a,u(-h,e,f),u(h,e,f),u(h,e+o,f),u(-h,e+o,f),[[0,0],[h*2/6.4,0],[h*2/6.4,1],[0,1]])})}stone(t,e,n,s,r,o,a,c,l=6){let h=f=>1-(1-f)**1.9;for(let f=0;f<l;f++){let u=f/l,d=(f+1)/l;this.sides((p,x)=>{let g=v=>lc(x?r:s,x?a:o,h(v))/2,m=v=>lc(x?s:r,x?o:a,h(v))/2,_=(v,M)=>{let T=p(v*g(M),e+c*M,m(M));return[T[0]+t,T[1],T[2]+n]};this.face("stone",_(-1,u),_(1,u),_(1,d),_(-1,d),[[-g(u)/9.6,u*c/9.6],[g(u)/9.6,u*c/9.6],[g(d)/9.6,d*c/9.6],[-g(d)/9.6,d*c/9.6]])})}this.box("edge",t,e+c-.3,n,o+.5,.3,a+.5)}roof(t,e,n,s,r,o,a,c,l=.9,h=6,f=10){let u=(d,p)=>e+c*(1-p)**1.7+l*p*p*Math.abs(d)**5;this.sides((d,p)=>{let x=v=>lc(p?r:s,p?a:o,v),g=v=>lc(p?s:r,p?o:a,v),m=(v,M,T=0,S=0)=>{let C=d(v*x(M),u(v,M)+T,g(M)-S);return[C[0]+t,C[1],C[2]+n]},_=(v,M)=>[v*x(M)/3.2,-M*(c+g(1)-g(0))/3.2];for(let v=0;v<f;v++){let M=v/f*2-1,T=(v+1)/f*2-1;for(let S=0;S<h;S++){let C=S/h,U=(S+1)/h;this.face("roof",m(M,U),m(T,U),m(T,C),m(M,C),[_(M,U),_(T,U),_(T,C),_(M,C)])}this.face("eave",m(M,1,-.42),m(T,1,-.42),m(T,1,.06),m(M,1,.06),[[M*x(1)/1.6,0],[T*x(1)/1.6,0],[T*x(1)/1.6,1],[M*x(1)/1.6,1]]),this.face("under",m(M,.12,-c*.72),m(T,.12,-c*.72),m(T,1,-.42),m(M,1,-.42))}for(let v=0;v<h;v++){let M=v/h,T=(v+1)/h,S=.3;for(let C of[-1,1]){let U=(b,F)=>{let X=m(C,b,.28+(b===1?.25:0));return F?[X[0],X[1]-.34,X[2]]:X},E=(b,F)=>{let X=d(C*(x(b)-F),u(C,b)+.02,g(b));return[X[0]+t,X[1],X[2]+n]};C>0?this.face("edge",E(T,S),U(T),U(M),E(M,S)):this.face("edge",U(T),E(T,S),E(M,S),U(M))}}})}gable(t,e,n,s,r,o,a=0,c=!1,l=1){let h=Math.cos(a),f=Math.sin(a),u=(m,_,v)=>[t+m*h+v*f,e+_,n-m*f+v*h],d=7,p=m=>c?r*(.5+.5*Math.cos(Math.PI*Math.min(1,m*1.02))):r*(1-m)**1.28,x=s/2;for(let m=0;m<d;m++){let _=m/d,v=(m+1)/d;for(let M of[-1,1]){let T=M>0?[_,v]:[v,_],[S,C]=T,U=E=>M*E*x*1.16;this.face("roof",u(U(S),p(S)+.3,.55),u(U(C),p(C)+.3,.55),u(U(C),p(C)+.3,-o),u(U(S),p(S)+.3,-o),[[0,S*x/3.2],[0,C*x/3.2],[o/3.2,C*x/3.2],[o/3.2,S*x/3.2]].map(([E,b])=>[b*1,E])),this.face("gold",u(U(S),p(S)+.3-.46*l,.58),u(U(C),p(C)+.3-.46*l,.58),u(U(C),p(C)+.3+.04*l,.58),u(U(S),p(S)+.3+.04*l,.58)),this.face("ink",u(U(S)*.97,p(S)+.3-.92*l,.5),u(U(C)*.97,p(C)+.3-.92*l,.5),u(U(C)*.97,p(C)+.3-.4*l,.5),u(U(S)*.97,p(S)+.3-.4*l,.5)),this.face("gablew",u(U(S)*.95,0,.2),u(U(C)*.95,0,.2),u(U(C)*.95,p(C),.2),u(U(S)*.95,p(S),.2),[[U(S)/3.2,0],[U(C)/3.2,0],[U(C)/3.2,p(C)/3.2],[U(S)/3.2,p(S)/3.2]])}}this.box("edge",...u(0,r+.2,-o/2+.3),Math.abs(f)>.5?o+.7:.42,.42,Math.abs(f)>.5?.42:o+.7);let g=u(0,r*.34,.72);this.box("gold",g[0],g[1],g[2],Math.abs(f)>.5?.1:s*.1,r*.26,Math.abs(f)>.5?s*.1:.1)}window(t,e,n,s,r,o,a){this.w.push([t,e,n,s,r,o,a])}lights(t,e,n,s,r,o,a,c,l,h){this.sides((f,u)=>{let d=u?l:c,p=u?r:s,x=(u?s:r)/2+.06,g=this.si=((this.si??-1)+1)%4;for(let m=0;m<d;m++){let _=(m+.5)/d*p*.86-p*.43;if(h&&!u&&Math.abs(_)<h)continue;let v=f(_,e,x);this.window(v[0]+t,v[1],v[2]+n,o,a,g*Math.PI/2)}})}},jh;function uv(){if(jh)return jh;let i=(r,o,a)=>{let c=new de(r,o);return c.fill(a),c.done()},t=(r,o={})=>Kt(r,{repeat:[1,1],mip:!0,...o}),e=ie(["#0d1030","#1a2250","#2b3a78","#4460a8","#6f8fd0"],.3),n=ie(["#4d4a78","#8481ac","#bdbbd8","#e6e6f4"],.35),s=ie(["#0c0a1a","#17142b","#252142","#3a3560"],.4);return jh={roof:t(i(32,32,(r,o)=>{let a=r%8,c=o%8;return e([.14,.42,.72,.92,.74,.5,.28,.06][a]-(c===0?.32:c===7?-.1:0)+(k(r>>3,o>>3,2)-.5)*.16,r,o)})),wall:t(i(64,48,(r,o)=>{if(o<3)return s(.25,r,o);if(o<23){let a=o<9?.5:0;return r%32<2?s(.7,r,o):n(.86-a*(1-(o-3)/6)-(k(r>>1,o>>1,4)>.86?.14:0),r,o)}return o<25?[214,160,60]:o<27?s(.1,r,o):(o-27)%5===0?s(.02,r,o):r%16===8&&(o-27)%5===2?[150,112,60]:s(.42+.22*((o-27)%5===1)+(k(r>>3,o,5)-.5)*.2,r,o)})),stone:t(Bs(96,96,{seed:31,cell:13,cols:["#15142c","#2c2b4c","#474768","#676789","#8d8dac"]})),gablew:t(i(32,32,(r,o)=>r%5===0||o%8===0?s(.5,r,o):n(.62,r,o))),eave:t(i(16,8,(r,o)=>o>5?[16,14,34]:o>2?Math.hypot(r%8-3.5,o-4)<1.7?[240,186,84]:[92,88,128]:e(.5,r,o))),win:t(i(16,20,(r,o)=>r<1||r>14||o<1||o>18?[40,26,40]:r%4===3||o===9||o===10?[96,60,50]:[255,255,255]))}}var fv=`
  float up = smoothstep(vK, vK + .05, uLv * 1.12); vec3 toC = normalize(cameraPosition - vWq); float rim = pow(1. - abs(dot(normalize(vNq), toC)), 3.);
  outgoingLight += diffuseColor.rgb * (vec3(1., .52, .2) * up * WARM * (1. + .05 * sin(uT * 3. + vK * 40.)) + vec3(.36, .44, 1.) * rim * .5 * (1. - .5 * up));`;function hs(i,{scale:t=1,top:e=48,fog:n=!0,key:s=(o,a)=>a/e,skin:r=null}={}){let o=new se,a=uv(),c={value:0},l={value:0},h=[],f={roof:{map:a.roof,w:.16},wall:{map:a.wall,w:.62},stone:{map:a.stone,w:.22},gablew:{map:a.gablew,w:.6},eave:{map:a.eave,w:.7},edge:{color:"#7c86b8",w:.2},under:{color:"#1b1730",w:1.5},gold:{color:"#f0b448",w:.7,e:.16},ink:{color:"#17132a",w:.4},red:{color:"#b3262f",w:.5,e:.05},...r??{}};for(let[u,d]of Object.entries(i.m)){let p=f[u],x=new Ee;x.setAttribute("position",new oe(d.p,3)),x.setAttribute("uv",new oe(d.u,2)),x.computeVertexNormals();{let _=new Float32Array(d.p.length/3);for(let v=0;v<_.length;v++)_[v]=s(d.p[v*3],d.p[v*3+1],d.p[v*3+2]);x.setAttribute("aV",new Xe(_,1))}let g=new fe({map:p.map??null,color:p.color??"#ffffff",fog:n,side:u==="under"||u==="gold"||u==="ink"?me:bi});p.e&&(g.emissive.set(p.color),g.emissiveIntensity=p.e),g.onBeforeCompile=_=>{_.uniforms.uLv=c,_.uniforms.uT=l,_.vertexShader=_.vertexShader.replace("#include <common>",`#include <common>
attribute float aV; varying float vK; varying vec3 vWq, vNq;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vK = aV; vWq = (modelMatrix * vec4(position, 1.)).xyz; vNq = mat3(modelMatrix) * normal;`),_.fragmentShader=_.fragmentShader.replace("#include <common>",`#include <common>
varying float vK; varying vec3 vWq, vNq; uniform float uLv, uT;`).replace("#include <opaque_fragment>",fv.replace("WARM",p.w.toFixed(2))+`
#include <opaque_fragment>`)},g.customProgramCacheKey=()=>"keep"+u+p.w,h.push(g),Dr(g);let m=new St(x,g);m.frustumCulled=!0,o.add(m)}if(i.w.length){let u=[],d=[],p=[];i.w.forEach(([m,_,v,M,T,S],C)=>{let U=Math.cos(S),E=Math.sin(S),b=(Y,j)=>[m+Y*U,_+j,v-Y*E],F=[b(-M/2,0),b(M/2,0),b(M/2,T),b(-M/2,T)],X=[[0,0],[1,0],[1,1],[0,1]];for(let Y of[0,1,2,0,2,3])u.push(...F[Y]),d.push(...X[Y]),p.push(s(m,_,v)+(k(C,3)-.5)*.05,k(C,7))});let x=new Ee;x.setAttribute("position",new oe(u,3)),x.setAttribute("uv",new oe(d,2)),x.setAttribute("aK",new oe(p,2));let g=new ue({map:a.win,fog:n});g.onBeforeCompile=m=>{m.uniforms.uLv=c,m.uniforms.uT=l,m.vertexShader=m.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aK; varying vec2 vA;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vA = aK;`),m.fragmentShader=m.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vA; uniform float uLv, uT;`).replace("#include <map_fragment>",`#include <map_fragment>
 float k = uLv * 1.12 - vA.x, on = k < 0. ? 0. : k < .05 ? step(.4, fract(k * 60. + vA.y)) : 1.; diffuseColor.rgb *= mix(vec3(.05, .05, .13), mix(vec3(1.9, 1.02, .36), vec3(2., 1.3, .62), vA.y) * (.9 + .1 * sin(uT * (2. + vA.y * 3.) + vA.y * 40.)) * (1. + .8 * smoothstep(.12, 0., k)), on);`)},g.customProgramCacheKey=()=>"keepwin",Dr(g),o.add(new St(x,g))}return o.scale.setScalar(t),o.userData.set=(u,d=0)=>{c.value=u,l.value=d},o}function md(i,t,e,n,s){i.box("gold",t,e,n,.9,.7,.6),i.box("gold",t+s*.35,e+.6,n,.7,.8,.5),i.box("gold",t+s*.15,e+1.3,n,.5,.8,.4),i.box("gold",t-s*.3,e+2,n,.9,.35,.3),i.box("gold",t-s*.1,e+1.7,n,.45,.5,.35)}function hc(i,t,e,n,s,r,o,a,c,l={}){i.walls(t,e,n,s,r,o),i.lights(t,e+o*.53,n,s,r,l.ww??1.05,o*.3,a,c,l.skip);for(let h of[-1,1])for(let f of[-1,1])i.box("ink",t+h*s/2,e,n+f*r/2,.4,o,.4)}var Qh;function dv(){if(Qh)return Qh;let i=new Ti;i.stone(0,0,0,34,28,26.4,20.4,10.4);let t=[[10.4,24.6,18.6,4.9,2.7,2.5],[17.5,20.4,15.2,4.4,2.5,2.4],[24,16.4,12.2,4.1,2.3,2.3],[30.1,12.8,9.6,3.9,2.1,2.2]];t.forEach(([n,s,r,o,a,c],l)=>{hc(i,0,n,0,s,r,o,[9,7,6,5][l],[6,5,4,3][l]);let h=t[l+1]??[36.1,9.6,7.4];i.roof(0,n+o,0,h[1]/2-.1,h[2]/2-.1,s/2+a,r/2+a,c,1)}),i.gable(0,15.1,10.9,9.4,2.9,5,0,!0),i.gable(0,15.1,-10.9,9.4,2.9,5,Math.PI,!0);for(let n of[-1,1])i.gable(n*13.6,15.2,0,7.6,3.4,4.4,n*Math.PI/2),i.gable(n*5.1,21.7,8.9,6.4,3.5,4.4,0),i.gable(n*5.1,21.7,-8.9,6.4,3.5,4.4,Math.PI),i.gable(n*9.3,28,0,5.8,3,3.4,n*Math.PI/2);i.gable(0,27.9,7.2,7.6,3.9,4.2,0),i.gable(0,27.9,-7.2,7.6,3.9,4.2,Math.PI),i.gable(0,33.9,5.7,5.4,1.9,3,0,!0),i.gable(0,33.9,-5.7,5.4,1.9,3,Math.PI,!0);let e=36.1;i.box("ink",0,e-.3,0,12,.3,9.8),i.walls(0,e,0,9.4,7.2,4),i.lights(0,e+1.1,0,9.4,7.2,1.35,2,4,3);for(let n=0;n<=8;n++)for(let s of[-1,1])i.box("red",-5.8+n*1.45,e,s*4.75,.16,1.05,.16),n<7&&i.box("red",s*5.85,e,-4.35+n*1.45,.16,1.05,.16);for(let n of[.5,.95])for(let s of[-1,1])i.box("red",0,e+n,s*4.75,11.9,.13,.13),i.box("red",s*5.85,e+n,0,.13,.13,9.6);i.roof(0,e+4,0,4.6,2.5,7.5,6.2,1.9,1.25);for(let n of[-1,1])i.gable(n*4.5,e+5.6,0,5.4,3.1,4.7,n*Math.PI/2);i.gable(0,e+4.5,5.1,4.2,1.5,3,0,!0),i.box("edge",0,e+8.7,0,9.9,.7,.8);for(let n of[-1,1])md(i,n*4.6,e+9.3,0,-n);for(let n of[-1,1]){let s=n*25.5,r=3;i.stone(s,0,r,15,14,11,10,7),hc(i,s,7,r,10,9,4,4,4),i.roof(s,11,r,3.5,3,7.1,6.6,2,.9),hc(i,s,12.8,r,7.2,6.2,3.6,3,3),i.roof(s,16.4,r,2.4,1.2,5.6,5,1.7,.9),i.gable(s+2.3,17.8,r,2.8,2,2.4,Math.PI/2),i.gable(s-2.3,17.8,r,2.8,2,2.4,-Math.PI/2),i.box("edge",s,19.8,r,5.2,.5,.6),i.gable(s,11.4,r+5.6,4.6,2.3,3,0),i.stone(n*16.4,0,0,10,10,9.6,7,6.4),i.walls(n*16.6,6.4,0,9,5.6,3.4),i.lights(n*16.6,8.1,0,9,5.6,.8,1,4,0),i.roof(n*16.6,9.8,0,4.5,.3,5,4,1.7,.1)}return Qh=i}var pd=47;function gd(i,t={}){let e=hs(dv(),{scale:i/pd,top:pd,...t});return e.userData.h=i,e.userData.set(0),e}function xd(){let i=new Ti,t=new se,e=3.1,n=6;for(let x of[-1,1])i.stone(x*7.2,0,0,8.4,6.6,7.4,5.4,6.6),i.box("red",x*(e+.35),0,1.6,.8,6.6,.8),i.box("ink",x*(e+.35),0,1.6,.95,.7,.95);i.box("red",0,6.05,1.6,8.6,.75,.9),i.box("gold",0,6.25,2.08,1.5,.4,.06),i.box("ink",0,6.6,0,22.4,.5,7),i.walls(0,7.1,0,21,5.4,3.6),i.lights(0,8.9,0,21,5.4,1.15,1.2,9,2),i.roof(0,10.7,0,9,1.1,13,5.4,3,1.3);for(let x of[-1,1])i.gable(x*8.8,12.9,0,3.6,2.2,3,x*Math.PI/2);i.box("edge",0,14.9,0,18.4,.6,.8);for(let x of[-1,1])md(i,x*9,15.3,0,-x);i.gable(0,11.3,4.7,8.6,2.6,4.6,0,!0);for(let x of[-1,1])i.stone(x*40,0,0,58,5,57.4,3.6,3.4,3),i.walls(x*40,3.4,0,56.6,1.6,3),i.roof(x*40,6.4,0,28.3,.15,28.9,2,1.1,.1),i.stone(x*34,0,.4,11,10,9,8,6,4),hc(i,x*34,6,.4,8.2,7,4,4,3),i.roof(x*34,10,.4,3,1.2,6.2,5.6,2.4,1),i.box("edge",x*34,12.3,.4,6.2,.5,.6);let s=hs(i,{top:60,fog:!0});t.add(s);let r=new de(48,96),o=ie(["#22070f","#4b101b","#7c1b26","#a93034"],.4);r.fill((x,g)=>g<3||g>92||x<2||x>45?[22,18,34]:[14,15,47,48,80,81].includes(g)?x%6<3?[240,180,74]:[92,60,40]:x%12===0?o(.05,x,g):o(.62-(k(x>>2,g>>4,3)-.5)*.3,x,g));let a=new fe({map:Kt(r.done()),side:me}),c=new fe({color:"#f0b448",emissive:"#f0b448",emissiveIntensity:.2}),l=x=>{let g=new se,m=new St(new Me(e,n,.3).translate(-x*e/2,n/2,0),a),_=new St(new Ya(.26,.06,6,12),c);return _.position.set(-x*(e-.5),2.6,.22),g.userData.live=1,g.add(m,_),g.position.set(x*e,0,1.3),t.add(g),g},h=l(-1),f=l(1),u=document.createElement("canvas");u.width=62,u.height=60;{let x=u.getContext("2d");for(let g=0;g<60;g++)for(let m=0;m<62;m++){let _=Math.max(Math.abs(m-30.5)/31,(30-g)/34,0),v=Math.max(0,1-Math.floor(_*7)/7),M=v*v;x.fillStyle=`rgb(${40+215*M|0},${18+190*M**1.4|0},${20+120*M**2.2|0})`,x.fillRect(m,g,1,1)}}let d=new St(new jt(e*2,n).translate(0,n/2,0),new ue({map:Kt(u),fog:!1}));d.position.z=-2.4,d.userData.keep=1,t.add(d);for(let x of[-1,1]){let g=new St(new jt(4,n).rotateY(-x*Math.PI/2).translate(x*e,n/2,-.7),new ue({color:"#8a4a22",fog:!1}));t.add(g)}let p=new St(new jt(e*2,4).rotateX(-Math.PI/2).translate(0,.06,-.6),new ue({color:"#d98a3e",fog:!1}));return t.add(p),t.userData.open=x=>{h.rotation.y=x*1.5,f.rotation.y=-x*1.5},t.userData.set=(x,g)=>s.userData.set(x*.4,g),t.userData.inside=d,t.userData.open(0),t}var us=(i,t=0,e=1)=>Math.min(e,Math.max(t,i));var fc=(i,t,e)=>i+(t-i)*e;function pv(i=256,t={}){let e=new de(i,i),n=ie(t.cols??["#241f45","#352d58","#4a3f6c","#625480","#7d6e98","#9c8fb6"],.35),s=a=>(c,l)=>{let h=us((c-i*.82)/(i*.18)),f=us((l-i*.82)/(i*.18)),u=d=>a(c,d)*(1-h)+a(c-i,d)*h;return u(l)*(1-f)+u(l-i)*f},r=s((a,c)=>we(a*.025,c*.025,5,3)),o=s((a,c)=>we(a*.09,c*.09,9,3));e.fill((a,c)=>{let l=r(a,c),h=o(a,c),f=us((l-.47)*7);return n(.3+(h-.5)*.42+f*.13+(k(a,c,2)>.96?.12:0),a,c)});for(let a=0;a<i*i/26;a++){let c=k(a,1)*i|0,l=k(a,2)*i|0,h=r(c,l),f=2+(k(a,3)*4|0);if(k(a,4)>us((h-.4)*5))continue;let u=n(.62+k(a,5)*.36,c,l),d=k(a,6)>.5?1:-1;for(let p=0;p<f;p++)e.set((c+(p>f/2?d:0)+i)%i,(l-p+i)%i,u)}return e.done()}var mv,tu=()=>mv??=(()=>{let i=ie(["#17153a","#29254f","#403a66","#5b5380","#7c739d"],.35),t=new de(96,96);return t.fill((e,n)=>{let s=we(e*.05,n*.12,4,3),r=we(e*.16,n*.05,8,3);return i(.42+(s-.5)*.9-(Math.abs(r-.5)<.035?.32:0)+((n+(s*18|0))%15<2?.2:0),e,n)}),{rock:Kt(t.done(),{repeat:[1,1],mip:!0}),grass:Kt(pv(),{repeat:[1,1],mip:!0})}})(),To=(i={})=>new fe({map:tu().grass,color:i.color??"#ffffff",fog:i.fog??!0});function gv(i,[t,e,n],[s,r,o],a={}){let c={rock:{p:[],u:[]},grass:{p:[],u:[]}},l=_=>fc(t,e,_/n),h=_=>fc(s,r,_/o),f=(_,v)=>{let M=l(_)+(k(_,v,1)-.5)*(a.rough??0),T=h(v)+(k(_,v,2)-.5)*(a.rough??0);return[M,i(M,T),T]},u=new H,d=new H,p=new H,x=new se,g=a.tile??7,m=(_,v,M)=>{if(a.sea!==void 0&&Math.max(_[1],v[1],M[1])<a.sea)return;d.set(v[0]-_[0],v[1]-_[1],v[2]-_[2]),p.set(M[0]-_[0],M[1]-_[1],M[2]-_[2]),u.crossVectors(d,p).normalize();let T=u.y<(a.steep??.62)?c.rock:c.grass,S=Math.abs(u.x)>Math.abs(u.z);for(let C of[_,v,M])T.p.push(...C),T.u.push(...T===c.rock?[(S?C[2]:C[0])/g,C[1]/g]:[C[0]/g,C[2]/g])};for(let _=0;_<n;_++)for(let v=0;v<o;v++){let M=f(_,v),T=f(_,v+1),S=f(_+1,v+1),C=f(_+1,v);m(M,T,S),m(M,S,C)}for(let[_,v]of Object.entries(c)){if(!v.p.length)continue;let M=new Ee;M.setAttribute("position",new oe(v.p,3)),M.setAttribute("uv",new oe(v.u,2)),M.computeVertexNormals();let T=new St(M,new fe({map:(a.skin??tu())[_],fog:a.fog??!0,color:a.color??"#ffffff",emissive:"#ffffff",emissiveMap:(a.skin??tu())[_],emissiveIntensity:a.glow??.12}));T.receiveShadow=!!a.shadow,Dr(T.material),x.add(T)}return x}function Hs({r:i=40,d:t=30,h:e=17,flat:n=.3,seed:s=1,sea:r=0,at:o=[0,0],fog:a,color:c,glow:l,skin:h,n:f=46,shape:u}){let d=u??((x,g)=>{let m=Math.atan2(g/t,x/i),_=Math.hypot((x-o[0]*0)/i,g/t)*(1+.13*Math.sin(m*3+s)+.08*Math.sin(m*7+s*2)+.05*Math.sin(m*13+s)),v=us(1-(_-n)/(1-n)),M=4,T=v*M,S=Math.floor(T),C=T-S,U=(S+us((C-.34)/.5)**.8)/M;return _>1.08?-6:_<n?e+we(x*.1,g*.1,s)*.5:-2.5+(e+2.5)*(U*.78+v*.22)+(we(x*.16+s,g*.16,s)-.5)*3.4*us((1-v)*4)*us(v*4)}),p=gv(d,[-i*1.12,i*1.12,f],[-t*1.12,t*1.12,Math.round(f*.8)],{rough:i/f*.7,sea:r-1,fog:a,color:c,glow:l,skin:h,tile:9});return p.userData.f=d,p.userData.spread=(x,g,m,_=n*1.05,v=.93)=>{let M=[];for(let T=0;M.length<x&&T<x*9;T++){let S=k(T,1,s)*6.283,C=Math.sqrt(fc(_*_,v*v,k(T,2,s))),U=Math.cos(S)*C*i,E=Math.sin(S)*C*t,b=d(U,E),F=1.2,X=Math.hypot(d(U+F,E)-d(U-F,E),d(U,E+F)-d(U,E-F))/(2*F);b<r+1.2||X>2.4||M.push([U,b-.35,E,fc(g,m,k(T,3,s)),k(T,4)>.5])}return M},p}function zs(i,t=[],e={}){let n=new Ti;for(let[r,o,a,c,l,h]of i)n.stone(r,o-1.4,a,c+1.4,l+1.4,c+.7,l+.7,1.5,2),n.walls(r,o,a,c,l,2.6),n.lights(r,o+.8,a,c,l,.95,1.1,Math.max(2,Math.round(c/1.8)),2),h?(n.roof(r,o+2.5,a,c/2-.5,l/2-.5,c/2+1,l/2+1,.9,.25,3,4),n.walls(r,o+3.2,a,c-1.2,l-1.2,2.2),n.lights(r,o+3.9,a,c-1.2,l-1.2,.85,.95,Math.max(2,Math.round(c/2)),2),n.roof(r,o+5.3,a,c*.3,.1,c/2+.4,l/2+.4,2,.4,4,4),n.box("edge",r,o+7.2,a,c*.66,.3,.4)):(n.roof(r,o+2.5,a,c*.34,.1,c/2+1,l/2+1,2.1,.4,4,4),n.box("edge",r,o+4.5,a,c*.74,.3,.4));for(let[r,o,a,c]of t){n.stone(r,o-2,a,9*c,9*c,7.4*c,7.4*c,2,3);let l=o;for(let h=0;h<5;h++){let f=(5.6-h*.7)*c,u=(h?2:2.6)*c;n.walls(r,l,a,f,f,u),n.lights(r,l+u*.35,a,f,f,.7*c,u*.42,3,3),n.roof(r,l+u,a,f/2-.5*c,f/2-.5*c,f/2+1.5*c,f/2+1.5*c,.95*c,.5*c,3,6),l+=u+.75*c}n.box("gold",r,l,a,.3*c,4.2*c,.3*c);for(let h=0;h<4;h++)n.box("gold",r,l+(1+h*.7)*c,a,(1.1-h*.18)*c,.16*c,(1.1-h*.18)*c)}e.more?.(n);let s=hs(n,{top:e.top??60,fog:e.fog??!0,skin:e.skin,...e.key?{key:e.key}:{}});return s.userData.set(1.1,0),s}var So=new fe({color:"#7a3550"}),uc=new fe({color:"#4a2040"}),xv=new fe({color:"#e6cfa0"}),Yi=(i,t,e,n,s,r,o,a,c=0)=>{let l=new St(new Me(s,r,o),a);return l.position.set(t,e+r/2,n),l.rotation.z=c,l.castShadow=l.receiveShadow=!0,i.add(l),l};function vd(i,t){t.forEach(([e,n,s],r)=>{Yi(i,e,n-.2,s,.17,1.25,.17,So),Yi(i,e,n+1.02,s,.21,.07,.21,uc);for(let a of[.38,.78]){let c=Yi(i,e,n+a-.08,s+.03,.24,.2,.22,xv);c.castShadow=!1}let o=t[r+1];if(o)for(let a of[.42,.82]){let c=o[0]-e,l=o[1]-n,h=o[2]-s,f=Math.hypot(c,l,h),u=new St(new Me(f,.1,.09),So);u.position.set(e+c/2,n+a+l/2,s+h/2),u.rotation.set(0,-Math.atan2(h,c),Math.atan2(l,Math.hypot(c,h)),"YXZ"),u.castShadow=!0,i.add(u)}})}function eu(i,t,e,n,s=1,r=1){Yi(i,t,e-.2,n,.26*s,3.9*s,.26*s,So),Yi(i,t+r*.32*s,e+3.05*s,n,2*s,.26*s,.3*s,uc),Yi(i,t+r*.32*s,e+3.32*s,n,2.2*s,.1*s,.4*s,So),Yi(i,t+r*.3*s,e+2.5*s,n,.7*s,.13*s,.13*s,So,r*.78);let o=[t+r*1*s,e+2.35*s,n];Yi(i,o[0],o[1]+.5*s,n,.03,.24*s,.03,uc);let a=new St(new mn(.19*s,.19*s,.62*s,8),eu.m??=new ue({color:new Rt(1.7,1.45,1.15),fog:!1}));a.position.set(o[0],o[1]+.2*s,n),i.add(a);for(let c of[-.15,.53])Yi(i,o[0],o[1]+c*s,n,.3*s,.07*s,.3*s,uc);return[o[0],o[1]+.1*s,n+.5]}var vv,nu=()=>vv??=(()=>{let i=new de(96,40),t=["#2a1030","#3d1838","#5a2444","#74304e"].map(e=>[1,3,5].map(n=>parseInt(e.slice(n,n+2),16)));for(let e=0;e<150;e++){let n=k(e,1)*96,s=10+k(e,2)*29,r=(k(e,3)-.5)*15,o=t[e<60?0:e<110?1:e<138?2:3];for(let a=0;a<s;a++){let c=a/s,l=c<.5?2:1,h=Math.round(n+r*c*c);for(let f=0;f<l;f++)i.set((h+f+96)%96,39-a,o)}}return Kt(i.done())})();var Lr=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),_v=(i,t,e)=>i+(t-i)*e,Mv=()=>{let t=ie(["#1d1946","#3a326e","#5d5196","#8d7dc0","#cdbbe8"],.3),e=new de(128,128),n=(c,l,h)=>{let f=Lr((l-104)/24),u=Lr((h-104)/24),d=p=>c(l,p)*(1-f)+c(l-128,p)*f;return d(h)*(1-u)+d(h-128)*u},s=(c,l)=>n((h,f)=>we(h*.05,f*.1,4,3),c,l),r=(c,l)=>n((h,f)=>we(h*.15,f*.06,9,3),c,l);e.fill((c,l)=>{let h=s(c,l),f=r(c,l),u=(l+(h*26|0))%21;if(h>.64&&u<5)return ie(["#1c3a52","#2b5a62","#47836f","#7db08a"],.4)(.35+(1-u/7)*.5+(k(c,l,3)-.5)*.3,c,l);let p=Math.floor(f*9)/9;return t(.44+(p-.5)*1.5+(h-.5)*.3-(Math.abs(f*9%1-.5)<.09?.26:0)+(u<1?.12:0),c,l)});let o=new de(128,128),a=ie(["#16304c","#1f4759","#2f6664","#4d8a70","#86b888"],.35);o.fill((c,l)=>{let h=s(c,l);return a(.4+(h-.5)*.9+(k(c,l,2)>.95?.16:0),c,l)});for(let c=0;c<900;c++){let l=k(c,1)*128|0,h=k(c,2)*128|0,f=c%6===0?[238,160,196]:c%11===0?[246,214,236]:a(.6+k(c,5)*.4,l,h);for(let u=0;u<(c%6?3:1);u++)o.set(l,(h-u+128)%128,f)}return{rock:Kt(e.done(),{repeat:[1,1],mip:!0}),grass:Kt(o.done(),{repeat:[1,1],mip:!0})}};function yv(){let i=new de(128,28),t=[ie(["#4a1e52","#8c3a78","#d06a9c","#ffb6cc"],.3),ie(["#12243f","#1e4456","#357064","#6fa684"],.3),ie(["#1a2f52","#2a5a68","#4e9080","#a6d3a4"],.3)];for(let e=0;e<2;e++)for(let n=0;n<46;n++){let s=k(n,e,1)*Math.PI,r=Math.sqrt(k(n,e,2))*12,o=16+e*32+Math.cos(s)*r*1.05,a=26-Math.sin(s)*r*.9-1;for(let c=-3;c<=3;c++)for(let l=-3;l<=3;l++)l*l+c*c<8.5&&a+c<28&&i.set(o+l|0,a+c|0,t[e](.55-(c+l*.5)*.13+(12-(26-a))*-.018+(k(o+l|0,a+c|0,4)-.5)*.25,o+l|0,a+c|0))}for(let e=0;e<26;e++){let n=(e/25-.5)*2.5,s=14+k(e,7)*9;for(let r=0;r<s;r++){let o=r/s,a=80+Math.sin(n)*r*.8,c=27-Math.cos(n*(1+o*.7))*r;i.set(a|0,c|0,t[2](.25+o*.6,a|0,c|0)),r%2&&i.set(a+1|0,c|0,t[2](.2+o*.5,a|0,c|0))}}for(let e=0;e<20;e++){let n=101+k(e,8)*22,s=12+k(e,9)*13,r=(k(e,10)-.5)*8;for(let o=0;o<s;o++)i.set(n+r*(o/s)**2|0,27-o|0,o>s-4?[240,190,210]:t[2](.2+o/s*.5,o,e))}return Kt(i.done())}var dc=[[0,18],[.42,18],[.485,11.4],[.64,9],[.71,3.6],[.9,1.4],[.97,-1.2],[1.12,-7]];function bv(i,t){let e=Math.atan2(t/30,i/44),n=Math.hypot(i/44,t/30),s=Math.abs(Math.sin(e*6.5+we(i*.05,t*.05,4)*5)),r=n*(1+.09*Math.sin(e*3+3)+.05*Math.sin(e*7+6))+(we(i*.11,t*.11,7,3)-.5)*.13*Lr((n-.38)*8)+(1-s)**3*.1*Lr((n-.44)*8),o=1;for(;o<dc.length-1&&dc[o][0]<r;)o++;let[a,c]=dc[o-1],[l,h]=dc[o],f=Lr((r-a)/(l-a));return _v(c,h,f)+(we(i*.3,t*.3,11,2)-.5)*1.3*Lr((n-.4)*6)}function _d({small:i,sea:t,grove:e,castleAt:n}){let s=new se,r=Hs({r:44,d:30,h:18,flat:.42,seed:3,sea:t,glow:.36,skin:Mv(),n:72,shape:bv}),o=r.userData.f;s.add(r);let a=[[-27,15.5],[26,12.5],[-18,13.2],[31,4]].map(([x,g],m)=>[x,o(x,g)+.5,g,4.8,3.6,m%2===0]);s.add(zs(a,[[-24,o(-24,4)+.2,4,.72]],{top:40}));let c=(x,g,m)=>!a.some(_=>Math.abs(_[0]-x)<m+2.6&&g>_[2]-2.4&&g-_[2]<m+2.6),l=["#ffffff","#ffdce8","#eec4de","#fff0f4"],h=r.userData.spread(i?74:122,.7,1.22,.44,.97).filter(x=>c(x[0],x[2],1.3)).map((x,g)=>[...x,l[g%4]]).sort((x,g)=>x[2]-g[2]);s.add(e(h,"mt",0,.42));let f=r.userData.spread(i?200:420,.75,1.7,.4,1).filter(x=>c(x[0],x[2],.2)),u=yv();for(let x=0;x<4;x++){let g=f.filter((M,T)=>[0,1,2,1,0,2,3][T%7]===x);if(!g.length)continue;let m=u.clone();m.repeat.set(.25,1),m.offset.set(x/4,0),m.needsUpdate=!0;let _=new wi(new jt(2.6,2.3).translate(0,1.05,0),new fe({map:m,alphaTest:.5,side:me,emissive:"#ffffff",emissiveMap:m,emissiveIntensity:.34}),g.length),v=new tn;g.forEach((M,T)=>{v.position.set(M[0],M[1]+.1,M[2]),v.scale.set(M[3]*(M[4]?1:-1),M[3],1),v.updateMatrix(),_.setMatrixAt(T,v.matrix)}),_.frustumCulled=!1,s.add(_)}let d=an(i?24:50,(x,g,m)=>{let _=f[x*3%f.length];m.x=_[0]+Math.sin(g*.4+x)*1.5,m.y=_[1]+1.2+Math.sin(g*.7+x*2)*.8,m.z=_[2]+1,m.a=Math.max(0,Math.sin(g*1.3+x*1.7))*.9,m.s=.5,m.r=1.2,m.g=1.5,m.b=.7});s.add(d);let p=[[-30,30,30],[2,33,36],[30,30,28],[-8,20,20]].map(([x,g,m],_)=>{let v=Ne("#b79cf0",m,.2);return v.scale.set(m,m*.17,1),v.position.set(x,t+(_===3?9:1.6),g),s.add(v),[v,x,_]});return{G:s,MT:r,update(x){d.userData.update(x),p.forEach(([g,m,_])=>{g.position.x=m+Math.sin(x*.06+_*2)*5})}}}var su={value:0},Md=1/27,iu=176*Md,Ur=160*Md,Ev=(i,t)=>{let e={value:t};return i.onBeforeCompile=n=>{n.uniforms.uWind=su,n.uniforms.uAmp=e,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
      skT = texture2D(map, vMapUv - floor(vec2(n * .62, v * .5) * g + .5) / px); diffuseColor *= skT;`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance *= skT.rgb;")},i.customProgramCacheKey=()=>"sak"+(t>0),i};function yd(i){let t={},e=(s,r,o,a,c,l)=>t[s+r+c+l]??=(()=>{let h=i[s][r].tex??=Kt(i[s][r]);return{m:Ev(new fe({map:h,alphaTest:.5,side:me,color:c,emissive:"#ffffff",emissiveIntensity:a}),o),d:new Ds({depthPacking:bo,map:h,alphaTest:.5,side:me})}})();n.grove=(s,r="grove",o=0,a=.3)=>{let c=new se,l=new tn,h=new Rt;for(let f of["a","b"]){let u=s.filter((x,g)=>(g%2?"b":"a")===f);if(!u.length)continue;let d=e(f,4,.8,a,"#ffffff",r),p=new wi(new jt(iu,Ur).translate(0,Ur/2,0),d.m,u.length);u.forEach((x,g)=>{l.position.set(x[0],x[1],x[2]),l.scale.setScalar(x[3]),l.rotation.y=o+(x[4]?Math.PI:0),l.updateMatrix(),p.setMatrixAt(g,l.matrix),p.setColorAt(g,h.set(x[5]??"#ffffff"))}),p.frustumCulled=!1,c.add(p)}return c};function n(s=1,r=1,o=!1,a=""){let c=new se,l=Math.round(s*100)%2?"b":"a",h=(f,u,d,p,x,g,m,_=0,v=0,M=1)=>{let T=e(l,f,p,x,g,a),S=new St(new jt(iu,Ur).translate(0,Ur/2,0),T.m);S.scale.set(d*M,d,1),S.position.set(_,v-(d-1)*Ur*.55,u),S.castShadow=!!m,m&&(S.customDepthMaterial=T.d),c.add(S)};return o?(h(4,0,1,.8,.34,"#ffffff",!1),h(0,-.7,1.12,.8,.24,"#d9a8cc",!1,.3,.15,-1)):(h(0,-.95,1.12,.8,.2,"#cf9cc4",!1,-.25,.2,-1),h(0,-.45,1,1,.28,"#ffffff",!1),h(1,0,1,0,.16,"#ffffff",!0),h(2,.3,1,1.2,.36,"#ffffff",!0),h(3,.62,1.02,1.5,.4,"#ffffff",!1,.05)),c.scale.set(s*r,s,s),c.userData.crown={h:Ur*s,r:iu*s*.4},c}return n}function bd(i,{near:t,floor:e,amount:n}){let s=Array.from({length:i},()=>({end:-1})),r=Math.random,o="",a=0,c=an(i,(h,f,u)=>{let d=s[h];if(f>=d.end){let m=t(),_=m.length&&m[Math.floor(r()*m.length)];if(!_||h/i>n()){d.end=f+.3+r(),d.c=null,u.a=0,u.y=-99;return}let v=r()*6.283,M=Math.sqrt(r());d.c=_,d.x=_[0]+Math.cos(v)*M*_[4],d.y=_[1]+_[3]*(.42+.42*r()),d.z=_[2]+.7+Math.sin(v)*M*1.1+r()*1.6,d.v=.55+r()*.5,d.w=.35+r()*.75,d.g=e(d.x,d.z);let T=Math.max(.5,(d.y-d.g)/d.v);d.t0=f-(a>0?r()*T:0),d.T=T,d.end=d.t0+T+2.2,d.f=2+r()*2.5,d.o=r()*6,d.k=r()}let p=f-d.t0,x=Math.min(p,d.T);u.x=d.x-d.w*x+Math.sin(x*d.f*.6+d.o)*.28,u.y=Math.max(d.g+.03,d.y-d.v*x+Math.sin(x*d.f+d.o)*.07),u.z=d.z+Math.cos(x*d.f*.5+d.o)*.2;let g=p>d.T;u.a=g?Math.max(0,1-(p-d.T)/2.2):Math.min(1,p*4),u.s=(g?.13:.1+.09*Math.abs(Math.sin(x*d.f*1.3+d.o)))*(u.userScale??1),[u.r,u.g,u.b]=d.k>.6?[1.02,.8,.88]:d.k>.25?[.98,.62,.76]:[.82,.42,.6]},{blend:Mi}),l=c.userData.update;return c.userData.update=(h,f)=>{f!==o&&(o=f,a=1,s.forEach(u=>{u.end=-1})),l(h),a=0},c}var Ao=i=>{let t=new St(new jt(1,1),new ue({map:i.material.map,color:i.material.color,transparent:!0,opacity:i.material.opacity,blending:ln,depthWrite:!1,fog:!1}));return t.scale.copy(i.scale),t},Ed=(i,t,e,n={})=>new St(new jt(t,e).translate(0,e/2,0),new ue({map:i,transparent:!!n.soft,alphaTest:n.soft?.02:.5,fog:n.fog??!0,color:new Rt().setScalar(n.k??1),side:me}));function wd(i){let t=yd(i.trees);function e(s,r={}){let o=new se,a=gd(s,{fog:r.fog??!0}),c=Ne("#ff9a52",s*1.5,.5);return c.position.set(0,s*.5,-s*.42),o.add(c,a),o.userData.keep=a,o.userData.set=(l,h=0)=>{a.userData.set(l,h),c.visible=l>.02,c.material.opacity=l*.55},o.userData.set(0),o.userData.h=s,o}return{sakura:t,great:e,farCastle:s=>e(s),A:i,texOf:Kt}}var Bn=2e3;var Io=[Bn-1.7,.4],Nr=10.2,Ro=(i,t,e)=>new H(i,t,e),Co=(i,t=0,e=1)=>Math.min(e,Math.max(t,i));function pc(i,t){let n=Object.assign(document.createElement("canvas"),{width:96,height:96}),s=n.getContext("2d"),r=["#c9587e","#de7090","#ee8aa0","#f9a8b2","#ffc8c6"],o=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],a=[[30,34,15],[44,46,12],[62,30,10],[66,62,14],[38,70,9],[22,56,6],[54,78,6],[76,46,5]];for(let c=0;c<96;c++)for(let l=0;l<96;l++){let h=l-47.5,f=c-47.5,u=Math.hypot(h,f);if(u>46.5)continue;let d=2.9-(h+f)*.012-Math.max(0,u-38)*.05;for(let[p,x,g]of a)Math.hypot(l-p,c-x)+Math.sin(l*.7+x)*1.1+Math.sin(c*.6+p)*1.1<g&&(d-=.95);s.fillStyle=r[Math.max(0,Math.min(4,Math.floor(d+(o[(c&3)*4+(l&3)]/16-.5)*.55)))],s.fillRect(l,c,1,1)}return new St(new jt(t,t),new ue({map:Kt(n),transparent:!0,alphaTest:.5,fog:!1,color:new Rt(1.05,1,1)}))}function Sd({G:i,P:t,lamp:e,cob:n,stoneM:s,stoneLamp:r,sky:o,small:a}){let{A:c}=t,l=(W,K,I,O)=>(W.position.set(Bn+K,I,O),i.add(W),W),h=new se,f=[];i.add(h,o);let u=.1,d=48,p=l(t.great(d,{fog:!1}),1.2,-.6,-37),x=l(xd(),0,-.05,-12),g=e(Ro(Bn,3,-8.6),"#ffc070",60,{halo:0,range:24}),m=new St(new jt(1,1).rotateX(-Math.PI/2),new ue({map:(()=>{let W=Object.assign(document.createElement("canvas"),{width:48,height:48}),K=W.getContext("2d");for(let I=0;I<48;I++)for(let O=0;O<48;O++){let V=9+I*.3,L=Math.max(0,1-Math.abs(O-23.5)/V)*(1-I/48),D=Math.floor(L*8)/8;K.fillStyle=`rgba(255,196,110,${D})`,K.fillRect(O,I,1,1)}return Kt(W)})(),transparent:!0,blending:ln,depthWrite:!1}));m.scale.set(12,1,17),l(m,0,.09,-1.6),m.visible=!1;let _=De(new jt(130,40).rotateX(-Math.PI/2),To({color:"#8d86b8"}),{cast:!1});{let W=_.geometry.attributes.uv;for(let K=0;K<W.count;K++)W.setXY(K,W.getX(K)*20,W.getY(K)*6)}l(_,0,-.1,-31);let v=De(new jt(130,62).rotateX(-Math.PI/2),n,{cast:!1});l(v,0,0,22);let M=(()=>{let W=s.clone();W.map=s.map.clone(),W.map.wrapS=W.map.wrapT=co,W.map.repeat.set(1,1),W.map.needsUpdate=!0;let K=new jt(4.2,52).rotateX(-Math.PI/2).translate(0,.05,0),I=K.attributes.uv;for(let V=0;V<I.count;V++)I.setXY(V,I.getX(V)*1.4,I.getY(V)*17);let O=new St(K,W);return O.receiveShadow=!0,O})();l(M,0,.01,17);for(let W of[-1,1])l(ge(.24,.14,52,s),W*2.2,0,17);let T=(W,K,I,O,V)=>{let L=t.sakura(I,O,V);l(L,W,0,K),f.push([Bn+W,0,K,L.userData.crown.h,L.userData.crown.r])};for(let[W,K,I,O]of[[-9.8,-5.4,1.21,1],[10.2,-5.2,1.24,-1],[-16.6,-1.6,1.13,-1],[17.2,-1.8,1.16,1]])T(W,K,I,O,!1);for(let[W,K,I,O]of[[-23,3,1.32,1],[23.6,3,1.35,-1],[-29,-4,1.5,-1],[30,-4,1.51,1],[-17,15,1.22,1],[17.4,15.5,1.25,-1],[-28,13,1.42,-1],[29,13,1.43,1],[-36,4,1.6,1],[37,4,1.61,-1]])T(W,K,I,O,!0);for(let[W,K,I]of[[-13,-18,1.5],[14,-18,1.51],[-26,-19,1.7],[27,-19,1.72],[-42,-19,1.9],[43,-19,1.91]])l(t.sakura(I,W<0?1:-1,!0),W,0,K);for(let W of[-1,1])for(let K of[-4.6,3.4,11.4,19.4,27.4]){let I=new se,O=r(I,0,0,0,s);l(I,W*3.1,0,K),e(Ro(Bn+W*3.1+O[0],O[1],K+O[2]),"#ffab50",8,{halo:0,range:8})}let S=c.brazier.width*u,C=c.brazier.height*u,U=[-1,1].map(W=>{let K=Ed(Kt(c.brazier),S,C,{k:.9}),I=cc(2.1,{seed:3+W,i:1.7}),O=e(Ro(Bn+W*3.8,1.9,-7.4),"#ff9a42",26,{halo:4.6,range:15}),V=e(Ro(Bn+W*3.4,2.4,-2.6),"#ffa04c",16,{halo:0,range:12});return l(K,W*3.8,-.05,-8.4),I.userData.live=1,l(I,W*3.8,1.15,-8.3),{f:I,L:O,E:V}}),E=an(a?44:84,(W,K,I)=>{let O=W%2?1:-1,V=(K*.26+k(W,1))%1;I.x=Bn+O*3.8+(k(W,2)-.5)*1.2+Math.sin(K*1.1+W)*V*1.2,I.y=1.5+V*8,I.z=-8+(k(W,3)-.5),I.a=(1-V)*1.3*nt.k,I.s=.13,I.r=1.9,I.g=.85,I.b=.26});h.add(E);let b=an(a?34:70,(W,K,I)=>{let O=(K*(.018+k(W,6)*.014)+k(W,7))%1;I.x=Bn-48+k(W,4)*96+Math.sin(K*.2+W)*1.6,I.y=5+O*46,I.z=-14-k(W,5)*40,I.a=Math.sin(O*Math.PI)*1.15*Co((nt.age-6-k(W,9)*3)/2),I.s=1.1+k(W,8)*1,I.r=1.5,I.g=.78,I.b=.3},{soft:1});h.add(b);let F=1.2,X=d*.83,Y=Ao(Ne("#fff0c8",9,1.5)),j=Ao(Ne("#ffc26a",40,.8)),G=Ao(Ne("#ff9d4a",96,.34));for(let W of[G,j,Y])l(W,F,X,W===Y?-30.6:-46);let $=an(a?60:130,(W,K,I)=>{let O=nt.age-Nr-k(W,3)*.25,V=k(W,1)*6.283,L=7+k(W,2)*17,D=O/2.6;if(O<0||D>1){I.a=0,I.y=-99;return}let z=L*(1-Math.exp(-O*1.5))/1.5;I.x=Bn+F+Math.cos(V)*z,I.y=X+Math.sin(V)*z*.8-O*O*1.5,I.z=-29.5,I.a=(1-D)**1.4*1.6,I.s=.34+k(W,5)*.3,I.r=1.9,I.g=1.15+k(W,6)*.4,I.b=.5});h.add($);let ht=(()=>{let W=Object.assign(document.createElement("canvas"),{width:28,height:104}),K=W.getContext("2d");for(let I=0;I<104;I++)for(let O=0;O<28;O++){if(I>92&&Math.abs(O-13.5)<(I-92)*1.2)continue;let V=O<2||O>25||I<3;K.fillStyle=V?"#f0b448":(O+I*3)%7===0?"#8e1426":(O>>2)%2?"#b41c30":"#a2182b",K.fillRect(O,I,1,1)}for(let I of[26,66])for(let O=0;O<200;O++){let V=O/200*Math.PI,L=I===26?9:6;for(let D=0;D<3;D++)K.fillStyle="#ffd98a",K.fillRect(Math.round(13.5+Math.cos(V)*(L-D)),Math.round(I-Math.sin(V)*(L-D)),1,1)}return K.fillStyle="#ffd98a",K.fillRect(12,25,4,4),K.fillRect(12,65,4,4),Kt(W)})(),it=[[-7,6.5,-8.2,1.5,5.2,0],[7,6.5,-8.2,1.5,5.2,1],[-7.6,15.2,-24.4,2.8,10.4,2],[10,15.2,-24.4,2.8,10.4,3]].map(([W,K,I,O,V,L])=>{let D=new jt(O,V,4,10).translate(0,-V/2,0),z=new St(D,new fe({map:ht,side:me,alphaTest:.5,emissive:"#ffffff",emissiveMap:ht,emissiveIntensity:.22}));return z.userData={live:1,p:D.attributes.position.array.slice(),h:V,i:L},l(z,W,K,I),z}),yt=new Ee;yt.setAttribute("position",new oe([0,0,.3,0,0,-.35,1.25,.1,-.25],3));let Mt=a?9:16,at=new wi(yt,new ue({color:"#0c0920",side:me,fog:!1}),Mt*2);at.frustumCulled=!1,i.add(at);let pt=new tn;pt.rotation.order="YZX";let bt=Array.from({length:7},(W,K)=>{let I=Ao(Ne("#a78be0",1,.17));return I.scale.set(34+k(K,1)*26,7+k(K,2)*5,1),l(I,-36+K*12,5+k(K,3)*5,-21.6+k(K,4)*2),I.userData.x=I.position.x,I}),et=Ro(0,0,0),nt={want:0,k:0,age:0,door:0,crowns:f};return{st:nt,light(W,K){nt.want=W?1:0,K&&(nt.k=nt.door=nt.want,nt.age=W?99:0)},update(W,K,I){o.userData.follow(I),o.userData.lift(Co((I.getWorldDirection(et).y-.11)/.13)*30),nt.k+=Co(nt.want-nt.k,-K,K*.9),nt.age=nt.want?nt.age+K:0;let O=nt.k,V=Co((nt.age-5.6)/4.4),L=O>.02,D=Co((nt.age-Nr)/.35),z=nt.age>Nr?Math.exp(-(nt.age-Nr)*1.3):0;p.userData.set(V,W),x.userData.set(O,W),x.userData.open(nt.door),g.off=nt.door<.02,g.power=22*nt.door,m.visible=nt.door>.01,m.material.opacity=nt.door*.32,x.userData.inside.material.color.setScalar(.35+nt.door*.7),nt.want&&!nt.film?nt.door=Math.min(1,nt.door+K*.5):nt.want||(nt.door=0);for(let A of it){let ut=A.geometry.attributes.position,st=A.userData.p;for(let wt=0;wt<ut.count;wt++){let Et=-st[wt*3+1]/A.userData.h;ut.array[wt*3+2]=Math.sin(W*1.7+A.userData.i*2-Et*4)*.34*Et}ut.needsUpdate=!0}bt.forEach((A,ut)=>{A.position.x=A.userData.x+Math.sin(W*.09+ut*2)*5});for(let A=0;A<Mt;A++){let ut=W*(.17+k(A,1)*.1)+A*1.7,st=14+k(A,2)*16,wt=d*(.74+.36*k(A,3))+Math.sin(W*.6+A)*1.5,Et=Math.sin(W*(6+k(A,4)*3)+A)*.7*(Math.sin(W*.8+A)>-.3?1:.15);for(let Qt of[0,1])pt.position.set(Bn+F+Math.cos(ut)*st,wt,-35+Math.sin(ut)*st*.8),pt.rotation.set(0,-ut-Math.PI/2+Qt*Math.PI*0,0),pt.scale.set(Qt?-1:1,1,1),pt.rotation.z=(Qt?-1:1)*Et,pt.updateMatrix(),at.setMatrixAt(A*2+Qt,pt.matrix)}at.instanceMatrix.needsUpdate=!0,Y.visible=j.visible=G.visible=D>0,Y.material.opacity=D*(.75+.1*Math.sin(W*3)),Y.scale.setScalar(9+9*z),j.material.opacity=D*(.3+.3*z),j.scale.setScalar(40+26*z),G.material.opacity=D*(.3+.4*z),U.forEach(({f:A,L:ut,E:st},wt)=>{A.visible=L,A.userData.update(W,null,.25+.75*O),ut.off=st.off=!L,ut.power=26*O,st.power=16*O,ut.halo.visible=L,ut.halo.scale.setScalar(4.6*(.4+.6*O)*ks(W,wt))}),E.visible=b.visible=L,$.visible=nt.age>Nr-.1&&nt.age<Nr+3.2,L&&(E.userData.update(W),b.userData.update(W)),$.visible&&$.userData.update(W)}}}function ru(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Ee,l=0;for(let h=0;h<i.length;++h){let f=i[h],u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.morphAttributes[d])}if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0,f=[];for(let u=0;u<i.length;++u){let d=i[u].index;for(let p=0;p<d.count;++p)f.push(d.getX(p)+h);h+=i[u].attributes.position.count}c.setIndex(f)}for(let h in r){let f=Td(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][u]);let p=Td(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}return c}function Td(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Xe(o,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let f=c/e;for(let u=0,d=h.count;u<d;u++)for(let p=0;p<e;p++){let x=h.getComponent(u,p);a.setComponent(u+f,p,x)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var Ad={" ":"000000","!":"5F",'"':"070007","#":"147F147F14","%":"2313086462","&":"3649562050","'":"07","(":"1C2241",")":"41221C","*":"2A1C7F1C2A","+":"08083E0808",",":"8060","-":"08080808",".":"6060","/":"2010080402",0:"3E5149453E",1:"00427F40",2:"7249494946",3:"2141494D33",4:"1814127F10",5:"2745454539",6:"3C4A494931",7:"4121110907",8:"3649494936",9:"464949291E",":":"14","<":"08142241","=":"14141414",">":"41221408","?":"0201590906",A:"7C1211127C",B:"7F49494936",C:"3E41414122",D:"7F4141413E",E:"7F494941",F:"7F090901",G:"3E41415173",H:"7F0808087F",I:"417F41",J:"2040413F01",K:"7F08142241",L:"7F404040",M:"7F021C027F",N:"7F0408107F",O:"3E4141413E",P:"7F09090906",Q:"3E4151215E",R:"7F09192946",S:"2649494932",T:"03017F0103",U:"3F4040403F",V:"1F2040201F",W:"3F4038403F",X:"6314081463",Y:"0304780403",Z:"6159494D43","\u25B6":"7F3E1C08","\u2713":"103020180C0603","\u2717":"4163361C366341","\u2665":"0E1F3E7C3E1F0E"},wv={};for(let i in Ad)wv[i]=Ad[i].match(/../g).map(t=>parseInt(t,16));var ou=i=>new Promise((t,e)=>{let n=new Image;n.onload=()=>t(n),n.onerror=e,n.src=i});function au(i="sakura",t=1){let s=new de(168,180),r=Vn(t*77+5),o=ie(["#1b1226","#33203a","#53344c","#7a5260","#a77a76"]),a=ie({sakura:["#6b2a5e","#a8447e","#e0699c","#ff9ec4","#ffd0e2","#fff3f8"],pine:["#10202f","#183b41","#235a4c","#3a7f58","#6aa668","#a6cf86"],gold:["#5a2438","#96403a","#d06a3c","#f39a4a","#ffc878","#ffeebb"]}[i],.55),c=(p,x,g,m,_)=>{for(let v=0;v<m;v++){let M=_*(1-v/m*.45);for(let T=-M;T<=M;T++)s.set(Math.round(p+Math.cos(g+Math.PI/2)*T),Math.round(x+Math.sin(g+Math.PI/2)*T),o(.45+T/M*.4+(k(v>>1,T|0,t)-.5)*.4,v,T|0));p+=Math.cos(g),x+=Math.sin(g),g+=(r()-.5)*.07}return[p,x,g]},l=[],[h,f,u]=c(84,179,-Math.PI/2-.06,70,7);for(let p of[-1,-.45,.25,.85]){let x=c(h,f+8,u+p,40,4);l.push(x)}let d=[[84,46,38],[46,66,31],[124,64,32],[66,36,28],[106,34,27],[30,86,20],[142,84,20],[84,74,30]];for(let[p,x,g]of d.sort((m,_)=>_[1]-m[1]))for(let m=-g;m<=g;m++)for(let _=-g;_<=g;_++){let v=p+_,M=x+m,T=we(v*.12,M*.12,t,3),S=g*(.8+.34*T),C=Math.hypot(_,m*1.12);if(C>S||C>S-3&&k(v,M,t)>.62)continue;let U=Math.sqrt(Math.max(0,1-(C/S)**2)),E=.16+.44*(_/g*.55-m/g*.75)+U*.36+(we(v*.28,M*.28,t+4,2)-.5)*.62;s.set(v,M,a(E,v,M))}for(let p=0;p<60;p++){let x=14+r()*140,g=14+r()*96;s.get(x,g)&&s.rect(x|0,g|0,2,2,a(.97,0,0))}return s.outline(.3,[24,14,44]),Kt(s.done(),{mip:!0})}function Po(i=1,t="#ff9ec4"){let s=new de(64,40),r=ie(["#13222f","#1c3f42","#2c6550","#4c8a5a","#86b56c"]);for(let[o,a,c]of[[18,26,14],[44,27,14],[31,20,16]])for(let l=-c;l<=c;l++)for(let h=-c;h<=c;h++){let f=Math.hypot(h,l),u=o+h,d=a+l;f>c*(.85+.25*k(u>>1,d>>1,i))||d>39||s.set(u,d,k(u,d,i)>.965?ti(t):r(.35+.4*(h/c*.5-l/c*.7)+(k(u>>1,d>>1,3)-.5)*.45,u,d))}return s.outline(.3),Kt(s.done(),{mip:!0})}function Do(i=1){let t=new de(32,22),e=ie(["#1b3342","#2d5f50","#5a8f5c","#a3c878"]),n=Vn(i);for(let s=0;s<15;s++){let r=4+n()*24,o=8+n()*12,a=(n()-.5)*.5;for(let c=0;c<o;c++)t.set(Math.round(r),21-c,e(.2+c/o*.75,r|0,c)),r+=a*c/o;n()>.72&&t.rect(Math.round(r)-1,20-o|0,3,2,n()>.5?"#ff9ec4":"#ffe9a0")}return Kt(t.done(),{mip:!0})}var ds={x:200,px:48,py:0},Te={x:600,run:.345,rise:.1725,n:60};Te.px=Te.run*Te.n;Te.py=Te.rise*Te.n;var Br=i=>Math.sin(i*Math.PI/12)*.6+Math.sin(i*Math.PI/24+1)*.42+.35,gc=i=>Te.rise*((i-Te.x)/Te.run-.5);function Sv(i,t,e){let n=i*32,s=Math.round((e-t)*32),r=new de(n,s),o=ie(["#0c1626","#13263a","#1d3a44","#2c564e","#437656"],.3),a=ie(["#150f1e","#251a28","#3a2a34","#523d40","#6b5350"],.3),c=ie(["#4a1c1c","#7a3520","#a8562a","#cf8038"],.3),l=p=>(x,g)=>{let m=Math.max(0,(x-(i-3)*32)/96);return m?p(x,g)*(1-m)+p(x-n,g)*m:p(x,g)},h=l((p,x)=>we(p*.025,x*.025,21)),f=l((p,x)=>we(p*.22,x*.22,23,3)),u=l((p,x)=>we(p*.06,x*.06,25,3)),d=l((p,x)=>we(p*.5,x*.5,29,2));return r.fill((p,x)=>{let g=p/32-i/2,m=Math.abs(t+x/32-Br(g)),_=1.05+(h(p,x)-.5)*.9,v=f(p,x);return m<_?k(p,x,28)>.988||d(p,x)>.68&&k(p,x,21)>.62?c(k(p>>1,x>>1,3),p,x):a(.32+v*.5-m/_*.15+(k(p,x,22)>.97?.35:0),p,x):k(p,x,31)>.9975?c(k(p,x,4),p,x):o(.2+v*.6+(u(p,x)-.5)*.45+(k(p,x,24)>.94?.2:0),p,x)}),r.done()}function Tv(){let i=new de(96,192),t=ie(["#0d0a1a","#1d1830","#332a48","#4d4060","#6b5a78"]),e=ie(["#0f2430","#1c4040","#2f6450","#58905e"]);return i.fill((n,s)=>{let r=n*Math.PI*2/96,o=Math.sin(r*5+we(n*.05,s*.04,3)*5)*.5+Math.sin(r*11+s*.09)*.3,a=.42+o*.3+(k(n>>1,s>>3,5)-.5)*.3;return Math.abs(o)<.06&&(a=.05),we(Math.cos(r)*3+5,s*.05,8)>.6?e(a*.8+.1,n,s):t(a,n,s)}),i.done()}function Av(){let i=new de(20,18),t=new de(20,18),e=ie(["#1a5a7a","#39b0c8","#a8fff0"],.5);for(let[n,s,r]of[[7,7,5],[14,11,3.4]]){for(let o=s;o<18;o++)i.rect(n-1,o,2,1,"#8fb0b8");for(let o=-r;o<=0;o++)for(let a=-r;a<=r;a++)if(a*a+o*o*1.9<=r*r){let c=e(.55-o/r*.5,n+a,s+o);i.set(n+a,s+o,c),t.set(n+a,s+o,c)}}return[Kt(i.done()),Kt(t.done())]}function Rd(i){i.updateMatrixWorld(!0);let t=new Map,e=[];i.traverse(n=>{if(!n.isMesh||n.isInstancedMesh||n.customDepthMaterial||n.userData.keep)return;let s=n.geometry.index?n.geometry.toNonIndexed():n.geometry.clone();for(let o of Object.keys(s.attributes))["position","normal","uv"].includes(o)||s.deleteAttribute(o);s.applyMatrix4(n.matrixWorld);let r=t.get(n.material)||{l:[],c:n.castShadow};r.l.push(s),t.set(n.material,r),e.push(n)}),e.forEach(n=>n.removeFromParent());for(let[n,s]of t){let r=new St(ru(s.l),n);r.castShadow=s.c,r.receiveShadow=!0,i.add(r)}return i}function xc(i,t){i.updateMatrixWorld(!0);let e=new Ie().copy(i.matrixWorld).invert(),n=new Map,s=new Set(t),r=o=>{if(s.has(o)||o.userData.live)return;for(let u of[...o.children])r(u);let a=o.material,c=o.geometry;if(!o.isMesh||o.isInstancedMesh||o.userData.keep||o.customDepthMaterial||o.renderOrder||o.children.length||!o.visible||Array.isArray(a)||a.isShaderMaterial||a.transparent||!c.attributes.uv||!c.attributes.normal||Object.keys(c.attributes).length>3)return;let l=a.uuid+o.castShadow+o.receiveShadow,h=n.get(l)||{m:a,o,l:[],gone:[]},f=c.index?c.toNonIndexed():c.clone();o.matrixWorld.determinant()<0||(f.applyMatrix4(o.matrixWorld).applyMatrix4(e),h.l.push(f),h.gone.push(o),n.set(l,h))};for(let o of[...i.children])r(o);for(let o of n.values()){if(o.l.length<2)continue;let a=new St(ru(o.l),o.m);a.castShadow=o.o.castShadow,a.receiveShadow=o.o.receiveShadow,o.gone.forEach(c=>c.removeFromParent()),i.add(a)}}function Cd(i,t){return[0,1,2].map(e=>{let n=e?i.clone(!0):i;if(e){let s=[],r=[];i.traverse(o=>s.push(o)),n.traverse(o=>r.push(o)),s.forEach((o,a)=>{r[a].customDepthMaterial=o.customDepthMaterial,r[a].customDistanceMaterial=o.customDistanceMaterial})}return t.add(n),n})}var fs=(i,t,e,n,s=!0)=>{let r=new wi(i,t,e.length),o=new Ie,a=new Ei,c=new Qn,l=new Rt;return e.forEach((h,f)=>{o.compose(new H(h[0],h[1],h[2]),a.setFromEuler(c.set(0,h[6]??0,h[7]??0)),new H(h[3],h[4],h[5])),r.setMatrixAt(f,o),r.setColorAt(f,l.setScalar(n?n(h,f):1))}),r.castShadow=s,r.receiveShadow=!0,r.frustumCulled=!1,r},mc=(i,t,e,n={})=>[new jt(t,e).translate(0,e/2,0),new fe({map:i,alphaTest:.5,side:me,color:n.color??"#ffffff"})];function Vs(i,t,e,n,s,r=1){for(let[c,l,h]of[[.62,.18,0],[.28,.62,.18],[.66,.14,.8],[.82,.16,1.32],[.42,.14,1.48]]){let f=ge(c*r,l*r,c*r,s);f.position.set(t,e+h*r,n),i.add(f)}let o=new St(new Me(.42*r,.38*r,.42*r),Vs.m??=new ue({color:new Rt(1.75,1.05,.45),fog:!1}));o.position.set(t,e+1.13*r,n),i.add(o);let a=Ne("#ffab50",1.9*r,.5);return a.position.set(t,e+1.13*r,n+.3),i.add(a),[t,e+1.15*r,n+.5]}var Id=(i,t,e)=>{let n=i/e*Math.PI*2;return Math.sin(n+t*.21)*.5+Math.sin(n*2-t*.34+1)*.34+Math.sin(n*3+t*.5+2)*.2},Yn=(i,t,e)=>{let n=Math.abs(t),s=Math.min(1,Math.max(0,(n-2.6)/8));return t<0?-.04+Id(i,t,e)*s*1.5+Math.min(.5,s)-Math.max(0,n-17)**1.35*.13:-.42-Math.max(0,n-3)**1.2*.19+Id(i,t,e)*s*1.2};function Rv(i,t,e){let s=[-2.25,-3,-4,-5.2,-6.6,-8.2,-10,-12,-14.5,-17,-20,-24,-29,-35,-43,-54,-70],r=[2.18,2.8,3.6,4.6,5.8,7.4,9.4,12,15,19,24,30,38,48,62],o=f=>{let u=[];for(let d=0;d<46;d++)for(let p=0;p<f.length-1;p++){let x=-i/2+d/46*i,g=x+i/46,m=f[p],_=f[p+1],v=(U,E)=>[U,t(U)+Yn(U,E,i),E],M=v(x,m),T=v(g,m),S=v(g,_),C=v(x,_);u.push(...(m<0?[M,T,C,T,S,C]:[M,C,T,T,C,S]).flat())}return u},a=new Ee;a.setAttribute("position",new oe([...o(s),...o(r)],3));let c=De(a,e,{cast:!1}),l=c.geometry.attributes.normal,h=c.geometry.attributes.position;for(let f=0;f<h.count;f++){let d=(M,T)=>t(M)+Yn(M,T,i),p=h.getX(f),x=h.getZ(f),g=(d(p+.05,x)-d(p-.05,x))/(2*.05),m=(d(p,x+.05)-d(p,x-.05))/(2*.05),_=Math.hypot(g,m,1);l.setXYZ(f,-g/_,1/_,-m/_),c.geometry.attributes.uv.setXY(f,p*3/i,x/7)}return c}var lu=(i,t)=>{let e=Te.rise/Te.run,n=Math.min(1,(Math.abs(t)+Math.max(0,i))/14);return(Math.sin(i*.4+t*.3)*.25+Math.sin(t*.5-i*.2)*.2)*n-.12-Math.max(0,t-3)**1.2*.19-Math.max(0,-t-24)**1.3*.16-Math.max(0,i-38)**1.25*.2-(i<0?-i*e+Math.min(1.1,-i*.5):0)};function Cv(){let i=[],n=(r,o)=>{let a=-24+r/46*92,c=-34+o/46*92;return[a,lu(a,c),c]};for(let r=0;r<46;r++)for(let o=0;o<46;o++){let a=n(r,o),c=n(r+1,o),l=n(r+1,o+1),h=n(r,o+1);i.push(...a,...h,...c,...c,...h,...l)}let s=new Ee;return s.setAttribute("position",new oe(i,3)),s}function Pd({W:i,wetMat:t,stone:e,small:n,P:s}){let r=Vn(77),o=new se,a=new se,c=[],l=[];i.add(o,a);let h=hn(Tv()),f=hn(od(192,192,{seed:6,grass:["#0c1626","#13263a","#1f3f46","#336050","#4f845c"],dirt:["#120d1c","#231a2c","#3a2b3a","#57424a"],mask:()=>.74})),u=[Do(3),Do(8)],d=[Po(2,"#7ad0ff"),Po(5,"#ffd98a")],p=au("pine",3),x=au("pine",7),[g,m]=Av();{let _=new se,v=ds.px,M=()=>(r()-.5)*v,T=[],S=[],C=[],U=-5.5,E=7.5,b=t(new fe({map:Kt(Sv(v,U,E),{mip:!0})})),F=new St(new jt(v,E-U).rotateX(-Math.PI/2),b);F.receiveShadow=!0,F.position.set(0,.01,(U+E)/2),_.add(F),F.userData.keep=1,l.push(F);for(let[G,$]of[[-13.5,17],[11.5,9]]){let ht=De(new jt(v,$).rotateX(-Math.PI/2),f,{cast:!1});ht.position.set(0,0,G),_.add(ht)}let X=(G,$,ht)=>{T.push([G,-.2,$,ht,1,ht,r()*6,(r()-.5)*.05]),S.push([G,-.1,$,ht,1,ht,r()*6])};for(let G=0;G<12;G++)X(-v/2+(G+.5)*v/12+(r()-.5)*1.8,-2.9-r()*1.5,.24+r()*.16);for(let G=0;G<22;G++)X(-v/2+(G+r())*v/22,-6-r()*12,.26+r()*.26);for(let G of[-14,9.5])X(G,6.2,.2);let Y=new mn(.82,1.1,15,10,1).translate(0,7.5,0),j=new mn(1.04,1.85,.95,9,1).translate(0,.47,0);_.add(fs(Y,new fe({map:(()=>{let G=h.map.clone();return G.repeat.set(1,3),G.needsUpdate=!0,G})()}),T,(G,$)=>G[2]>4?.5:1.1+r()*.7),fs(j,new fe({map:h.map}),S,G=>G[2]>4?.5:1.4));for(let G=0;G<15;G++){let $=qn(r()>.5?p:x,5.25,5.63),ht=.7+r()*.75,it=-5.4-r()*11;$.position.set(M(),-.1,it),$.scale.setScalar(ht),$.material.color.setScalar(1.15),_.add($)}for(let G=0;G<13;G++){let $=qn(r()>.5?p:x,7.4,7.9,{shadow:!1});$.position.set(-v/2+(G+r())*v/13,5.1+r()*1.6,-3.6-r()*5),$.material.color.setScalar(.95),_.add($)}for(let G of u){let $=[];for(let ht=0;ht<(n?70:120);ht++){let it=M(),yt=Br(it),Mt=r()>.4?yt-1.35-r()*6.5:yt+1.45+r()*4.2;$.push([it,-.02,Mt,.8+r()*.8,(Mt>0?.55:.8)+r()*.8,1])}_.add(fs(...mc(G,1,.69),$,()=>.7+r()*.5,!1))}for(let G=0;G<16;G++){let $=qn(d[G%2],1.8,1.1);$.position.set(M(),-.03,-2.3-r()*4),$.scale.setScalar(.8+r()*.7),_.add($)}for(let G=0;G<9;G++){let $=qn(g,.62,.56,{em:m,emI:1.5,shadow:!1}),ht=-v/2+(G+.3+r()*.4)*v/9,it=Br(ht)+(G%3===2?1.7:-1.6-r()*.6);$.position.set(ht,0,it),_.add($);let yt=Ne("#4fe0e8",1.3,.3);yt.position.set(ht,.3,it+.1),_.add(yt),G%2===0&&c.push({place:"forest",at:[ht,.4,it+.4],col:"#4fd8e8",power:2.6,range:3.6})}{let G=De(new mn(.42,.46,4.6,10,1).rotateZ(Math.PI/2),h);G.position.set(11.5,.36,-2.5),G.rotation.y=.22,_.add(G)}for(let G of[-13.4,13.9])c.push({place:"forest",at:Vs(_,G,0,-1.95,e),col:"#ffab50",power:9,range:8});for(let G=0;G<6;G++){let $=new mn(.35,1.5,13,18,1,!0),ht=new St($,new pn({transparent:!0,depthWrite:!1,blending:ln,side:me,vertexShader:"varying vec2 u; varying vec3 n, e; void main(){ u = uv; vec4 w = modelMatrix * vec4(position, 1.); n = normalize(mat3(modelMatrix) * normal); e = normalize(cameraPosition - w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:"varying vec2 u; varying vec3 n, e; void main(){ float a = pow(abs(dot(normalize(n), normalize(e))), 2.); gl_FragColor = vec4(vec3(.42, .52, .95) * a * smoothstep(0., .75, u.y) * .085, 1.); }"})),it=-v/2+(G+.5)*v/6+r()*2,yt=[-.6,-2.8,.9][G%3];ht.position.set(it,5.3,yt);{let Mt=ls(2.3,.3,"#7f98ff");Mt.material.blending=ln,Mt.position.set(it+2.55,.04,yt),Mt.scale.set(1.35,1,1),_.add(Mt),Mt.userData.keep=1,l.push(Mt)}ht.rotation.z=-.42,ht.userData.keep=1,_.add(ht),l.push(ht)}for(let G=0;G<10;G++){let $=Ne("#5a6cc4",1,.11);$.position.set(M(),.7+r()*.8,-3-r()*9),$.scale.set(11+r()*6,2.2+r()*1.4,1),_.add($)}o.tiles=Cd(Rd(_),o),o.tiles.forEach(G=>G.traverse($=>{$.userData.keep&&!l.includes($)&&l.push($)}))}{let _=new se,{px:v,py:M,run:T,rise:S,n:C}=Te,U=Math.atan2(S,T),E=Math.hypot(v,M),b=[],F=at=>S*((at+v/2)/T-.5),X=(at,pt,bt,et)=>{let nt=De(new Me(E+.06,.3,at),bt,{cast:!1});nt.rotation.z=U,nt.position.set(0,M/2+et-.1,pt),_.add(nt)},Y=new Mo({map:Kt(Bs(96,96,{seed:14,cell:17,cols:["#2c2946","#4d4a6e","#6d6a8e","#8f8cae","#b5b2cc"]}),{repeat:[1,1],mip:!0}),roughness:.96,metalness:0});Y.userData.tile=3;for(let at=0;at<C;at++)b.push([-v/2+(at+.5)*T,at*S-.25,0,1,1,1]);let j=De(new Me(T+.035,.5,3.7),Y);_.add(fs(j.geometry,Y,b,()=>.72+r()*.4));let G=new Mo({color:"#a9a6cc",roughness:.95});_.add(fs(new Me(.05,.035,3.66),G,b.map(at=>[at[0]-T/2+.01,at[1]+.245,0,1,1,1]),()=>.7+r()*.4,!1)),X(.42,-2.02,e,.16),X(.3,2.02,e,-.04);let $=To();$.userData.tile=3,_.add(Rv(v,F,$));{let at=[];for(let nt=0;nt<=10;nt++){let W=-v/2+nt*v/10;at.push([W,F(W)+Yn(W,-3.7,v)+.02,-3.7])}let pt=new se;vd(pt,at),_.add(pt);for(let nt of[20,50]){let W=-v/2+(nt+.5)*T;c.push({place:"stairs",at:eu(pt,W,F(W)+Yn(W,-3.15,v),-3.15,1,1),col:"#ffe0b0",power:9,range:8})}let bt=[];for(let nt=0;nt<26;nt++){let W=(nt+r())/26*v-v/2,K=4.3+nt%3*1.1+r()*.5;bt.push([W,F(W)+Yn(W,K,v)-.15,K,1,.8+r()*.5,1])}let et=fs(...mc(nu(),3.2,1.35),bt,()=>.8+r()*.3,!1);et.material.emissive=new Rt("#ffffff"),et.material.emissiveMap=nu(),et.material.emissiveIntensity=.35,_.add(et)}for(let at of[6,36]){let pt=-v/2+(at+.5)*T,bt=F(pt);for(let et of[-2.02,2.02])for(let[nt,W,K,I]of[[.34,3.55,0,"r"],[.5,.55,0,"k"]]){let O=ge(nt,W,nt,I==="r"?Fr:cu);O.position.set(pt,bt+K,et),_.add(O)}for(let[et,nt,W,K,I]of[[.28,.3,4.9,2.75,Fr],[.42,.3,5.5,3.5,Fr],[.6,.2,6,3.8,cu]]){let O=ge(et,nt,W,I);O.position.set(pt,bt+K,0),_.add(O)}}for(let at of[13,28,43,58]){let pt=-v/2+(at+.5)*T;c.push({place:"stairs",at:Vs(_,pt,F(pt)-.05,-2.65,e),col:"#ffab50",power:11,range:8})}for(let at of[3,33]){let pt=-v/2+(at+.5)*T;c.push({place:"stairs",at:Vs(_,pt,F(pt)+Yn(pt,3.1,v)-.06,3.1,e,.72),col:"#ffab50",power:8,range:7})}let ht=at=>-v/2+at*v,it=[],yt=(at,pt,bt,et,nt)=>{let W=s.sakura(bt,et,nt,"st"),K=ht(at),I=F(K)+Yn(K,pt,v)-.12;W.position.set(K,I,pt),_.add(W),it.push([K+v/2,I,pt,W.userData.crown.h,W.userData.crown.r])};a.crowns=it;for(let[at,pt,bt,et]of[[.07,-5.2,1.02,1],[.4,-6.6,1.21,-1],[.72,-4.9,.94,1]])yt(at,pt,bt,et,!1);{let at=[];for(let bt=0;bt<(n?46:74);bt++){let et=bt%5<3,nt=k(bt,41),W=(bt*.618%1-.5)*v,K=et?-9.5-nt**1.2*52:15+nt*44,I=.95+k(bt,43)*.65+Math.abs(K)*.006;at.push([W,F(W)+Yn(W,K,v)-.15,K,I,k(bt,44)>.5,["#ffffff","#ffe3ea","#f3cbe0","#e6bfe2"][Math.floor(k(bt,45)*4)]]),et&&K>-26&&it.push([W+v/2,F(W)+Yn(W,K,v),K,5.9*I,2.6*I])}at.sort((bt,et)=>bt[2]-et[2]),_.add(s.sakura.grove(at,"st"));let pt=[];for(let bt=0;bt<60;bt++){let et=(r()-.5)*v,nt=bt%3?-6-r()*26:9+r()*26;pt.push([et,F(et)+Yn(et,nt,v)-.15,nt,1.2+r()*1.4,1+r()*.9,1])}_.add(fs(...mc(d[0],1.8,1.1),pt,()=>.8+r()*.6,!1))}for(let at of u){let pt=[];for(let bt=0;bt<(n?50:90);bt++){let et=r()<.2,nt=(r()-.5)*v;{let W=et?2.5+r()*3.4:-2.5-r()*5.5;pt.push([nt,F(nt)+Yn(nt,W,v)-.1,W,.8+r()*.7,.8+r()*.8,1])}}_.add(fs(...mc(at,1,.69),pt,()=>.75+r()*.45,!1))}for(let at=0;at<9;at++){let pt=ht((at+r())/9),bt=qn(d[at%2],1.8,1.1);{let et=at%3?-3-r()*2.6:4.4+r()*2;bt.position.set(pt,F(pt)+Yn(pt,et,v)-.1,et)}_.add(bt)}for(let at=0;at<5;at++){let pt=ht((at+.5)/5),bt=Ne("#6272c8",1,.12);bt.position.set(pt,F(pt)+1,-7),bt.scale.set(12,4,1),_.add(bt)}Rd(_),a.clip=new ci(new H(-1,0,0),1e6),_.traverse(at=>{if(!at.isMesh&&!at.isSprite)return;let pt=at.material;if(at.isSprite){at.userData.far=1;return}let bt=pt.clone();bt.onBeforeCompile=pt.onBeforeCompile,bt.customProgramCacheKey=pt.customProgramCacheKey,bt.userData=pt.userData,bt.clippingPlanes=[a.clip],at.material=bt}),a.tiles=Cd(_,a),a.summit=new se,a.summit.position.set(Te.x+33,gc(Te.x+33),0);let Mt=De(Cv(),To({color:"#c9c0e0"}),{cast:!1});a.summit.add(Mt),a.castle=s.great(38),a.castle.position.set(25,-.8,-19),a.castle.rotation.y=-.42,a.summit.add(a.castle);{let at=[];for(let pt=0;pt<120&&at.length<74;pt++){let bt=-22+k(pt,61)*88,et=-32+k(pt,62)*88;Math.abs(et)<5&&bt<14||Math.hypot((bt-25)/25,(et+19)/15)<1||Math.abs(et-(bt-8)*-.1)<3&&bt<26&&bt>0||at.push([bt,lu(bt,et)-.15,et,1.15+k(pt,63)*.65,k(pt,64)>.5,["#ffffff","#ffe3ea","#f3cbe0"][pt%3]])}at.sort((pt,bt)=>pt[2]-bt[2]),a.summit.add(s.sakura.grove(at,"top",-.3))}for(let[at,pt]of[[2.5,-3],[2.5,2.6],[6.5,-3.6],[6.5,1.6],[10.5,-4.2],[10.5,.6]])Vs(a.summit,at,lu(at,pt),pt,e,1.25);for(let at of[-2.3,2.3]){let pt=ge(.4,4.6,.4,Fr);pt.position.set(.3,-.1,at),a.summit.add(pt)}for(let[at,pt,bt,et,nt]of[[.34,.36,5.6,3.5,Fr],[.5,.36,6.6,4.45,Fr],[.7,.24,7.2,4.8,cu]]){let W=ge(at,pt,bt,nt);W.position.set(.3,et,0),a.summit.add(W)}a.summit.visible=!1,a.add(a.summit)}return{F:o,S:a,lamps:c,noMirror:l}}var Fr=new fe({color:"#b3262f"}),cu=new fe({color:"#1a1430"});var Ye=1e3,hu=[Ye+7.2,.75],vc=[Ye+11.1,.5],Ai=-1.3,Iv=(i,t,e)=>i+(t-i)*e;var Gs=(i,t,e)=>new H(i,t,e);function Dd({G:i,MM:t,cob:e,stoneM:n,red:s,ink:r,machiya:o,hang:a,lamp:c,strings:l,grow:h,P:f,old:u,moonArt:d,small:p}){let x=(L,D,z=0,A=0,ut=0,st=1)=>(L.position.set(Ye+D,z,A),L.rotation.y=ut,L.scale.setScalar(st),i.add(L),L),g=new se;i.add(g);let m=cd({moonDir:Gs(.2,.17,-1),top:"#15153c",mid:"#332c6e",hor:"#a05a90",moonI:0}),_=ld(700,5);m.mesh.position.x=_.position.x=Ye,g.add(m.mesh,_);{let L=pc(d,84);L.position.set(Ye+76,82,-470),g.add(L);let D=Ne("#ff8fb0",190,.34);D.position.copy(L.position),g.add(D)}let v=hn(rd(96,96,{seed:2,cols:["#1a1830","#2c2846","#403b5c","#565072","#6d6788"]}));x(De(new Me(60,.4,50).translate(-24,-.2,-19),e),0),x(De(new Me(60,3.2,.6).translate(-24,-1.8,5.7),v),0),x(De(new Me(.6,3.2,50).translate(5.7,-1.8,-19),v),0),x(De(new Me(60.4,.22,.7).translate(-24,.02,5.7),n),0);for(let[L,D]of[[37.8,-25.1],[3.5,4.1]])x(De(new Me(.7,.22,L).translate(5.7,.02,D),n),0);x(De(new Me(14,.22,3).translate(12.5,-.11,.5),hn(Fs(96,96,{pw:5,len:96,seed:8,cols:["#2a1520","#4a2a2c","#6d4136","#8d5b44","#a97656"]})),{swap:!0}),0);for(let L=6;L<=19;L+=2.1)for(let D of[-.95,1.95])x(De(new mn(.14,.16,3.4,8),t.beam),L,-1.8,D);for(let L=12.7;L<=19;L+=3.1)x(ge(.16,.7,.16,t.beam),L,0,-.95);x(ge(6.4,.1,.12,t.beam),15.8,.66,-.95);for(let[L,D]of[[13,1.9],[17,1.9],[8,-.9],[14.5,-.9]])x(De(new mn(.12,.15,.4,8),t.plankDark),L,.2,D);for(let[L,D,z,A]of[[-12,6,-5.6,{cloth:"#8a2f52",flag:"#5a3fa0"}],[-4.4,6.2,-5.2,{cloth:"#27506e",low:1,tile:"b",flag:"#8a2f52"}],[-19.6,6.4,-5.8,{tile:"b"}],[-27,6,-5.6,{low:1,cloth:"#8a2f52"}],[-9.4,6.4,-15,{tile:"b"}],[-1.6,6,-16.4,{}],[-17.4,6,-15.6,{cloth:"#27506e"}],[-26,6.4,-15.4,{tile:"b"}]])o(Ye+L,D,{...A,z:z+6.4});for(let[L,D,z,A]of[[1.9,-4.3,.84,1],[-8,-10.5,1.25,-1],[-15.7,-10.7,1.3,1],[-23.2,-10.4,1.25,-1],[2.6,-11,1.2,-1],[-31.8,-4.4,.95,1]])h(Ye+L,D,z,A);for(let[L,D]of[[-25,-14.5],[-14.5,-4],[-4,5]])l(Ye+L,4.5,Ye+D,4.5,-1.5,8);for(let[L,D,z]of[[3.2,-1.8,.85],[3.9,-1.1,.7],[-7.6,-1.7,.8],[-15.4,-2.1,.75]])x(Eo(z),L,0,D,z);x(Eo(.6),3.3,.85,-1.75,.4);for(let[L,D]of[[4.4,2.9],[4.9,3.6],[-9.6,-1.9],[-.6,-1.7]])x(ac(),L,0,D);for(let[L,D,z]of[[-1.4,3.7,3],[18.4,1.75,2.6],[-14,3.7,3]])x(ge(.16,z,.16,t.beam),L,0,D),x(ge(.8,.1,.1,t.beam),L+.3,z-.14,D),a(Ye+L+.6,z-.16,D+.05,"warm",1.35,10);let M=new se,T=new fe({color:"#2f2b40",side:me}),S=new St(new mn(.34,.2,.26,10,1,!0),T);S.position.y=.78,M.add(S);for(let L=0;L<3;L++){let D=L/3*Math.PI*2,z=new St(new mn(.025,.025,.8,5),T);z.position.set(Math.cos(D)*.17,.4,Math.sin(D)*.17),z.rotation.set(Math.sin(D)*.25,0,-Math.cos(D)*.25),M.add(z)}let C=new St(new mn(.3,.3,.05,10),new ue({color:new Rt(1.9,.62,.16),fog:!1})),U=cc(.8,{seed:2,i:1.9});C.position.y=.88,U.position.y=.86,U.userData.live=1,M.add(C,U),x(M,13,0,-.4);let E=c(Gs(Ye+13,1.45,.05),"#ff8c3a",17,{halo:2.6,range:10}),b=an(34,(L,D,z)=>{let A=(D*.5+k(L,1))%1;z.x=Ye+13+(k(L,2)-.5)*.4+Math.sin(D*2+L)*.15*A,z.y=1.1+A*2.2,z.z=-.4+(k(L,3)-.5)*.3,z.a=(1-A)*1.2,z.s=.1,z.r=1.8,z.g=.8,z.b=.25});g.add(b);let F=new se;F.userData.live=1;{let z=Nt=>1.55*(1-Math.abs(Nt)**3.2*(Nt>0?.97:.42)),A=Nt=>.62+(Nt>0?1.75:1.1)*Math.abs(Nt)**3,ut=Nt=>-.75+(Nt>0?1.5:.7)*Math.abs(Nt)**4,st=[],wt=[],Et=(Nt,gt,Ct,Ht)=>{for(let Wt of[Nt,gt,Ct,Nt,Ct,Ht])st.push(...Wt),wt.push(Wt[0]/3,Wt[1]/1.5)};for(let Nt=0;Nt<22;Nt++){let gt=Nt/22*2-1,Ct=(Nt+1)/22*2-1;for(let Ht of[-1,1]){let Wt=(ee,ne)=>[ee*5.4,Iv(ut(ee),A(ee),ne),Ht*z(ee)*(.42+.58*Math.sqrt(ne))];for(let[ee,ne]of[[0,.45],[.45,1]])Ht>0?Et(Wt(gt,ee),Wt(Ct,ee),Wt(Ct,ne),Wt(gt,ne)):Et(Wt(Ct,ee),Wt(gt,ee),Wt(gt,ne),Wt(Ct,ne));let Dt=(ee,ne)=>[ee*5.4,A(ee)+.05,Ht*(z(ee)+.1-ne)]}}let Qt=new Ee;Qt.setAttribute("position",new oe(st,3)),Qt.setAttribute("uv",new oe(wt,2)),Qt.computeVertexNormals();let Bt=new fe({map:Kt(Fs(96,48,{pw:6,len:96,seed:5,cols:["#2f1520","#54262c","#7c3a36","#a35240","#c97a52"]}),{repeat:[1,1]}),side:me});F.add(De(Qt,Bt));for(let Nt of[-1,1])for(let gt=0;gt<16;gt++){let Ct=gt/16*2-1,Ht=(gt+1)/16*2-1,Wt=Gs(Ct*5.4,A(Ct),Nt*z(Ct)),Dt=Gs(Ht*5.4,A(Ht),Nt*z(Ht)),ee=new St(new Me(Wt.distanceTo(Dt)+.06,.16,.2),s);ee.position.copy(Wt).add(Dt).multiplyScalar(.5),ee.lookAt(ee.position.clone().add(Dt.clone().sub(Wt).cross(Gs(0,1,0)))),F.add(ee)}let N=De(new Me(8,.1,2.5),t.plank);N.position.y=.42,F.add(N);let w=new Ti;for(let Nt of[-4,-.9])for(let gt of[-.95,.95])w.box("red",Nt,.45,gt,.14,1.75,.14);w.box("ink",-2.45,.45,0,3,.55,1.8),w.lights(-2.45,1.08,0,3.1,1.85,.62,.82,4,2),w.roof(-2.45,2.15,0,1.3,.1,2.15,1.5,.85,.25,4,6),w.box("edge",-2.45,2.98,0,2.9,.16,.22);let tt=hs(w,{top:8});tt.userData.set(1.1,0),F.add(tt),F.add(De(new mn(.09,.14,8.6,8).translate(1.1,4.6,0),t.beam));for(let Nt of[3,8.3])F.add(De(new mn(.07,.07,4.9,6).rotateX(Math.PI/2).translate(1.2,Nt,0),t.beam));let ft=new de(72,80),xt=ie(["#8d7f9c","#c3b2bd","#efe0d2","#fff6e6"],.3);ft.fill((Nt,gt)=>{let Ct=Nt%12===0,Ht=Math.hypot(Nt-36,gt-38);return Ht<17&&Ht>11&&gt<42||Ht<4?[200,48,62]:xt(.62-(Ct?.3:0)-(gt%20===0?.16:0)+Math.sin(Nt*.09)*.16+(k(Nt>>1,gt>>1,3)-.5)*.12,Nt,gt)});let dt=Kt(ft.done()),kt=new jt(4.6,5.2,8,6).rotateY(Math.PI/2),Pt=kt.attributes.position;for(let Nt=0;Nt<Pt.count;Nt++)Pt.setX(Nt,1.25+.75*Math.cos(Pt.getZ(Nt)/4.6*Math.PI)*Math.cos(Pt.getY(Nt)/5.2*Math.PI));kt.translate(0,5.65,0),kt.computeVertexNormals();let Ot=new St(kt,new fe({map:dt,side:me,emissive:"#ffffff",emissiveMap:dt,emissiveIntensity:.26}));Ot.castShadow=!0,F.add(Ot),xc(F,[])}x(F,17.6,Ai+.5,6.7,-.16);for(let[L,D,z]of[[13.9,1.55,9.2],[21.9,1.9,4]])a(Ye+L,D,z,"red",1.1,9);{let L=new se;for(let D of[-1,1]){let z=ge(.62,7.4,.62,s);z.position.set(D*2.9,0,0);let A=ge(.9,1.1,.9,r);A.position.set(D*2.9,0,0),L.add(z,A)}for(let[D,z,A,ut,st]of[[8.2,.5,.5,5.2,s],[.5,.9,.4,5.7,s],[9.4,.5,.74,6.7,s],[10.2,.36,1.1,7.15,r]]){let wt=ge(D,z,A,st);wt.position.y=ut,L.add(wt)}x(L,27,Ai-.5,-21,-.3)}let X=_d({small:p,sea:Ai,grove:f.sakura.grove});x(X.G,60,0,-80);let Y=(L,D,z)=>L.map(A=>[A[0]+D,A[1],A[2]+z,A[3],A[4],["#ffffff","#ffdce8","#eec4de"][Math.floor(k(A[0]|0,A[2]|0)*3)]]).sort((A,ut)=>A[2]-ut[2]),j=f.farCastle(21);x(j,60,17.2,-81,-.3);let G=Gs(Ye+60,38,-76),$=Ne("#ffb458",20,1);$.position.copy(G),g.add($);let ht=Hs({r:46,d:26,h:13,flat:.2,seed:9,sea:Ai,color:"#d6c8ec",glow:.26,n:34});x(ht,142,0,-128),x(f.sakura.grove(ht.userData.spread(p?26:44,1.3,1.9,.1,.9),"m2",0,.32),142,0,-128),x(zs([],[[0,12.6,0,1.2]]),142,0,-128);let it=Hs({r:56,d:32,h:17,flat:.16,seed:5,sea:Ai,color:"#f0e4ff",glow:.26,n:44});x(it,-50,-1,-55);{let L=it.userData.spread(220,0,1,.1,.92).filter(A=>A[2]>-14),D=[],z=[];for(let A of L)D.length<(p?20:34)&&!D.some(ut=>Math.abs(ut[0]-A[0])<7.6&&Math.abs(ut[2]-A[2])<5.4)?D.push([A[0],A[1]+.6,A[2],4.6+A[3]*1.8,3.8,A[4]]):z.push([A[0],A[1],A[2],.8+A[3]*.5,A[4]]);x(zs(D,[[4,17.2,-2,1.05]],{top:40}),-50,-1,-55),x(f.sakura.grove(Y(z.filter(A=>!D.some(ut=>Math.abs(ut[0]-A[0])<3.6&&A[2]>ut[2]&&A[2]-ut[2]<5)),0,0),"th",0,.36),-50,-1,-55)}let yt=Gs(Ye+60,60,-240);for(let[L,D,z,A,ut,st]of[[700,-640,5200,118,"#352a6e",11],[700,-600,5200,74,"#2a2260",7]])x(wo(z,A,ut,st,{ppm:1}),L,Ai-2,D);for(let[L,D,z,A,ut]of[[890,-330,134,"#352a6e",23],[860,-322,92,"#2a2260",29]])x(wo(860,z,A,ut,{ppm:1}),L,Ai-14,D,-1.17);let Mt=[];{let L=new de(28,30),D=ie(["#0d0b20","#1a1734","#2b2750"]),z=ie(["#6a5c96","#9a88c4","#cbb8e6"]);L.poly([[2,22],[26,22],[22,28],[6,28]],(ut,st)=>D(.5,ut,st)),L.rect(13,2,1,20,[24,20,44]),L.poly([[14,3],[24,7],[24,19],[14,20]],(ut,st)=>z(.5+(ut-14)*.03,ut,st)),L.poly([[12,5],[5,10],[5,19],[12,20]],(ut,st)=>z(.35,ut,st));let A=Kt(L.done());[[27,-40,1],[112,-58,1.5],[20,-126,1.5],[126,-88,1.5],[-6,-150,1.4],[98,-156,1.3]].forEach(([ut,st,wt],Et)=>{let Qt=new St(new jt(7*wt,7.5*wt).translate(0,3.2*wt,0),new ue({map:A,transparent:!0,alphaTest:.5,color:"#7a72a8"})),Bt=Ne("#ffc070",3.4*wt,1.5);Bt.material.depthTest=!1,Bt.renderOrder=5,g.add(Qt,Bt),Mt.push({m:Qt,g:Bt,x:ut,z:st,s:wt,i:Et,on:0})})}let at=rc(1400,{ppm:13,deep:"#1a1a52",shallow:"#2f2f80",crest:"#7d72c8"});at.mesh.position.set(Ye,Ai,0),g.add(at.mesh),at.u.fogColor.value.set("#1f1d52"),at.u.fogDensity.value=.0032;let pt=[0,1,2].map(L=>{let D=new de(40,96),z=20;for(let ut=0;ut<96;ut++){z+=Math.round((k(ut>>1,L,3)-.5)*5),z=Math.max(6,Math.min(33,z));for(let st=0;st<(ut<60?2:1);st++)D.set(z+st,ut,[255,246,255]);if(k(ut,L,5)>.9)for(let st=0,wt=z,Et=k(ut,L,6)>.5?1:-1;st<14;st++)wt+=Et*(k(st,ut,7)>.45?1:0),ut+st<96&&D.set(wt,ut+st,[206,170,255])}let A=new St(new jt(64,150),new ue({map:Kt(D.done()),transparent:!0,fog:!1,depthWrite:!1,blending:ln,color:new Rt(1.5,1.2,1.9)}));return A.position.set(Ye+[235,330,150][L],118,-760),A.visible=!1,A.renderOrder=-6,g.add(A),A}),bt=Ne("#a06cff",420,0);bt.position.set(Ye+235,90,-758),bt.renderOrder=-7,g.add(bt);let et=an(p?26:54,(L,D,z)=>{let A=(D*(.035+k(L,4)*.04)+k(L,1))%1;z.x=Ye-26+k(L,2)*44+Math.sin(D*.5+L)*.8,z.y=.3+A*7,z.z=-8+k(L,3)*13,z.a=Math.sin(A*Math.PI)*(.7+.5*Math.sin(D*3+L*2)),z.s=.13,z.r=1.1,z.g=.7,z.b=1.9});g.add(et);let nt=Kt(u);nt.repeat.set(1/8,1/3);let W=qn(nt,3.5,3.5,{ay:4.5/112}),K=new se;W.material.onBeforeCompile=L=>{L.fragmentShader=L.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight = min(max(outgoingLight, diffuseColor.rgb * .24), diffuseColor.rgb * .95);
#include <opaque_fragment>`)},W.scale.x=-1,K.add(W),K.position.set(vc[0],0,vc[1]),i.add(K);let I=ls(.72,.6);I.position.set(vc[0],.03,vc[1]+.05),i.add(I);let O={lit:1,want:1,k:1,out:0,mood:"idle"},V=L=>new Rt(L);return{st:O,sea0:g,S2:at,stars:_,light(L,D){O.want!==(L?1:0)&&(O.want=L?1:0,O.out=L?0:.001,D&&(O.lit=O.want,O.out=0))},say(L){O.mood=L},big(L){K.scale.setScalar(L)},at(L,D,z=-1){K.position.set(L,0,D),I.position.set(L,.03,D+.05),W.scale.x=z},update(L,D,z,A){if(O.want)O.lit=Math.min(1.25,O.lit+D*.9);else if(O.out){O.out+=D;let st=O.out/1.1;O.lit=st>1?0:(st<.25?.3:st<.4?1:st<.62?.15:st<.72?.7:.05)*(1-st*.6),st>1&&(O.out=0)}else O.out||(O.lit=Math.max(0,O.lit-D));K.rotation.y=Math.atan2(z.matrixWorld.elements[8],z.matrixWorld.elements[10]);let ut=O.lit;nt.offset.set(Math.floor(L*(O.mood==="idle"?5:6))%8/8,1-({idle:0,talk:1,wave:2}[O.mood]+1)/3),_.material.uniforms.t.value=L,U.userData.update(L),U.rotation.y=0,b.userData.update(L),et.userData.update(L);{let wt=Math.floor(L/9.5),Et=L-wt*9.5-3-k(wt,2)*4,Qt=Math.floor(k(wt,4)*3),Bt=Et>0&&Et<.5?Et<.07?1:Et<.13?.15:Et<.2?.9:1-(Et-.2)/.3:0;pt.forEach((N,w)=>{N.visible=w===Qt&&Bt>.1,N.material.opacity=Bt}),bt.position.x=pt[Qt].position.x,bt.material.opacity=Bt*.55,bt.visible=Bt>.02}F.position.y=Ai+.5+Math.sin(L*.8)*.06,F.rotation.x=Math.sin(L*.7)*.012,$.visible=ut>.02,$.material.opacity=Math.min(1,ut),$.scale.setScalar(20*(.45+.55*ut)*ks(L,3)),$.visible=!1,j.userData.set(ut,L),X.update(L),Mt.forEach(st=>{let wt=O.want?Math.max(0,(O.home=O.home||0)-st.i*.7):0;st.on+=((wt>0?1:0)-st.on)*Math.min(1,D*2);let Et=14-st.x,Qt=-26-st.z,Bt=Math.hypot(Et,Qt),N=Math.min(wt*.9,Bt*.62),w=Ye+st.x+Et/Bt*N,tt=st.z+Qt/Bt*N,ft=Ai+Math.sin(L*.8+st.i)*.15;st.m.position.set(w,ft,tt),st.g.position.set(w-2*st.s,ft+2.5*st.s,tt+.1),st.g.material.opacity=st.on*1.5,st.m.lookAt(z.position.x,ft,z.position.z)}),O.want?O.home=(O.home||0)+D:O.home=0,at.u.t.value=L,at.u.camPos.value.copy(z.position),at.setLights([{p:yt,c:V("#ff9ab4"),i:1.25},{p:G,c:V("#ffae58"),i:Math.min(1.2,ut)},{p:E.pos,c:V("#ff8c3a"),i:.8*ks(L,1)},...A.slice(0,2).map(st=>({p:st.pos,c:st.col,i:.5})),...Mt.slice(0,3).map(st=>({p:st.g.position,c:V("#ffc070"),i:st.on*.6}))])}}}function Ld({y:i,z0:t,z1:e,w:n,moon:s}){let r={t:{value:0},cam:{value:new H},moon:{value:s},y:{value:i},shore:{value:t},lit:{value:1}},o=new pn({uniforms:r,vertexShader:"varying vec3 vW; void main(){ vec4 p = modelMatrix * vec4(position, 1.); vW = vec3(position.x, p.y, p.z); gl_Position = projectionMatrix * viewMatrix * p; }",fragmentShader:`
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
    }`}),a=new St(new jt(n,t-e).rotateX(-Math.PI/2),o);return a.position.set(0,i,(t+e)/2),a.frustumCulled=!1,{mesh:a,u:r}}var Ud=24,uu;function fu(){if(uu)return uu;let i=(f,u,d)=>{let p=new de(f,u);return p.fill(d),Kt(p.done(),{repeat:[1,1],mip:!0})},t=f=>ie(f,.3),e=t(["#120d2c","#251c50","#43377f","#6a5bb4","#a495e6"]),n=t(["#0d1530","#1a2a58","#2d4a86","#4a77b4","#86b7e2"]),s=ie(["#544a72","#8a80a8","#bdb4d0","#e4dcea","#f6f0f2"],.35),r=ie(["#130b18","#25142a","#3d2238","#5c3548","#7f4c58"],.4),o=ie(["#1e1020","#3a2030","#5e3440","#86504e","#ae7460"],.4),a=ie(["#1c1a34","#36335a","#56527c","#7c78a0"],.4),c=f=>i(64,60,(u,d)=>{let p=u%8,x=d%10,g=[.1,.34,.62,.88,.96,.72,.44,.18][p];return f(g*(x>7?.55:x<2?1.12:1)-(p===0?.1:0)+(k(u>>3,d/10|0,2)-.5)*.2,u,d)}),l=(f,u)=>r(.62+(k(f>>1,u>>3,6)-.5)*.3,f,u),h=(f,u,d)=>s(d-(k(f>>1,u>>1,4)>.9?.12:0)-(k(f>>4,u>>3,8)>.7?.05:0),f,u);return uu={roof:{map:c(e),w:.1},roofb:{map:c(n),w:.1},low:{map:i(96,66,(f,u)=>u<4?u===3?[226,172,84]:l(f,u):f%48<4||u===4||u>34&&u<38?l(f,u):u<35?h(f,u,.9-Math.max(0,11-u)*.045):u>62?a(.5,f,u):f%4===0?r(.06,f,u):r(.44+(k(f>>2,u>>4,5)-.5)*.34-(u-38)*.006,f,u)),w:.16},up:{map:i(96,50,(f,u)=>u<3||u>46||f%32<3||u>33&&u<36?l(f,u):h(f,u,.88-Math.max(0,13-u)*.05-(u>35?.12:0))),w:.16},gablew:{map:i(48,48,(f,u)=>f%12<2||u%16<2?l(f,u):h(f,u,.74)),w:.14},eave:{map:i(32,10,(f,u)=>{let d=Math.hypot(f%8-3.5,u-3.5);return u>6?f%4<2?[58,32,48]:[20,13,30]:d<1.6?[246,200,110]:d<3.4?[150,134,206]:[44,34,84]}),w:.3},edge:{color:"#8f80d4",w:.08},wood:{color:"#4a2a40",w:.22},deck:{map:i(48,24,(f,u)=>u%6===0?o(.05,f,u):o(.6+(k(f>>3,u/6|0,3)-.5)*.4,f,u)),w:.1},red:{color:"#a8324a",w:.25,e:.06},plinth:{map:i(48,24,(f,u)=>u%8===0||(f+(u>>3)*7)%16===0?a(.08,f,u):a(.6+(k(f>>4,u>>3,7)-.5)*.5,f,u)),w:.1},under:{color:"#2a1a34",w:.95},gold:{color:"#ecb65a",w:.4,e:.2},ink:{color:"#1b1230",w:.2}}}function Nd(i,t,e,n,s,r,o,a){i.sides((c,l)=>{let h=(l?o:r)/2,f=(l?r:o)/2,u=(p,x)=>{let g=c(p,x,f);return[g[0]+e,g[1],g[2]+s]},d=Math.max(1,Math.round(h*2/2))*(t==="up"?2/3:1)/2;i.face(t,u(-h,n),u(h,n),u(h,n+a),u(-h,n+a),[[0,0],[d,0],[d,1],[0,1]])})}var Fd=(i,t,e)=>{let n=i.m.roof;i.m.roof=i.m[e]?i.m[e]:void 0,i.m.roof||delete i.m.roof,t(),i.m[e]=i.m.roof,n?i.m.roof=n:delete i.m.roof};function Bd(i,t,e,n,s){i.box("edge",t,e-.02,n,.3,.42,.52),i.box("gold",t+s*.2,e+.2,n,.16,.34,.3),i.box("gold",t+s*.3,e+.5,n,.14,.26,.2)}function Od(i,t,e,n,s={}){let o=e+2,a=s.seed??Math.abs(Math.round(t*7))%97,c=t-n*.22,l=t+n*.23,h={door:c,win:l,F:o,y2:0,z2:0},f=()=>{i.box("plinth",t,0,e,n+.24,.26,4+.34,2),Nd(i,"low",t,0,e,n,4,2.75);for(let u of[-1,1])i.box("wood",t+u*n/2,0,o,.2,2.75,.2),i.box("wood",c+u*.92,0,o+.06,.15,2.45,.16);i.box("wood",c,2.32,o+.08,2.1,.2,.18),i.box("deck",l,.26,o+.42,n*.5,.14,.9,2);for(let u of[-1,0,1])i.box("wood",l+u*n*.22,0,o+.74,.12,.28,.12);i.box("plinth",c,0,o+.42,1.7,.16,.7,2);for(let u of[-1,1])i.box("wood",t+u*(n/2-.06),0,o+.98,.15,2.72,.15),i.box("plinth",t+u*(n/2-.06),0,o+.98,.3,.16,.3,2);if(i.box("wood",t,2.62,o+.98,n+.1,.15,.15),s.low){i.roof(t,2.86,e,n*.3,.12,n/2+.42,4/2+1.34,2.35,.62,6,10);let u=5.16;i.box("edge",t,u,e,n*.6+.3,.3,.36),i.box("gold",t,u+.28,e,n*.6,.07,.2);for(let d of[-1,1])Bd(i,t+d*n*.3,u+.1,e,d),i.gable(t+d*n*.29,3.98,e,1.9,1.15,1,d*Math.PI/2,!1,.4);a%2?i.gable(c,3.02,o+.98,2.7,.95,1.6,0,!0,.4):i.gable(l,3.3,o+.42,2.9,1.35,1.9,0,!1,.4)}else{let u=n-.9,d=3,p=3.62,x=2.08,g=e-.1+d/2;h.y2=p,h.z2=g,h.w2=u,i.roof(t,2.86,e-.05,u/2-.05,d/2-.05,n/2+.36,4/2+1.32,.92,.44,4,10),Nd(i,"up",t,p-.1,e-.1,u,d,x+.1);for(let _ of[-1,1])i.box("wood",t+_*u/2,p-.1,g,.17,x+.1,.17);i.box("deck",t,p+.02,g+.28,u*.94,.1,.56,2);for(let _=0;_<=8;_++)i.box(s.rail??"red",t-u*.46+_*u*.115,p+.1,g+.5,.08,.52,.08);for(let _ of[.3,.58])i.box(s.rail??"red",t,p+_,g+.5,u*.96,.08,.1);i.roof(t,p+x-.02,e-.1,u*.3,.12,u/2+.7,d/2+1,2.05,.66,6,10);let m=p+x+1.98;i.box("edge",t,m,e-.1,u*.6+.3,.3,.36),i.box("gold",t,m+.28,e-.1,u*.6,.07,.2);for(let _ of[-1,1])Bd(i,t+_*u*.3,m+.1,e-.1,_),i.gable(t+_*u*.3,p+x+.95,e-.1,1.8,1.05,1,_*Math.PI/2,!1,.4);a%3&&i.gable(t,p+x+.22,g+.62,2.6,.92,1.5,0,!0,.4),a%2&&i.gable(c,3,o+1,2.5,.72,1.3,0,!0,.4)}};return s.tile==="b"?Fd(i,f,"roofb"):Fd(i,f,"roofa"),h}function kd(i){let t=fu(),e=hs(i,{top:60,skin:{...t,roofa:t.roof}});return e.userData.set(1.1,0),e.traverse(n=>{n.isMesh&&(n.castShadow=n.receiveShadow=!0)}),e}var du=()=>new Ti,Pv=(i,t,e,n)=>new St(new jt(e,n),new fe({map:Kt(i.done()),emissiveMap:Kt(t.done()),emissive:new Rt("#ffffff"),emissiveIntensity:.5,alphaTest:.5})),Dv=ie(["#a8502a","#e2903e","#ffc56e","#ffe4a6","#fff4d2"],.5),_c=ie(["#160c18","#321c2c","#583446"],.4);function Lo(i,t,e,n=!1){let s=Math.round(i*Ud),r=Math.round(t*Ud),o=new de(s,r),a=new de(s,r),c=(s-1)/2,l=(r-1)/2,h=Math.min(s,r)/2,f=[[.2,1,.9,.25],[.45,.6,.7,.1],[.55,.42,.3,.2]];return o.fill((u,d)=>{let p=Math.hypot(u-c,d-l);if(n){if(p>h)return null;if(p>h-2.4)return p>h-1?[226,172,84]:_c(.5,u,d)}else if(u<2||d<2||u>s-3||d>r-3)return _c(.75,u,d);if(n){let g=u/s,m=d/r,_=Math.abs(m-(.78-g*.5+Math.sin(g*7)*.06))<.025||g>.4&&Math.abs(m-(.2+(g-.4)*.55))<.02,v=k(u>>1,d>>1,e)>.87&&Math.abs(m-(.72-g*.45))<.16;if(_)return _c(.35,u,d);if(v)return[206,104,132]}else if(u%8===0||d%10===0)return _c(.3,u,d);let x=Dv(.62+(1-d/r)*.22-Math.abs(u/s-.5)*.34+(k(u>>2,d>>2,e)-.5)*.1,u,d);return a.set(u,d,x),x}),Pv(o,a,i,t)}function Hd(i){let t=new de(44,17),e=ti(i);return t.fill((n,s)=>{if(s<2)return[38,22,36];if(n%15===14&&s>3||s>15&&(n+s)%3)return null;let r=Math.hypot(n%15-7,s-10);if(r<5.2&&r>3.4&&s<11||r<1.4)return[246,232,226];let o=.84+.28*k(n>>1,s>>2,4)-s*.012+(n%15<3?-.12:0);return e.map(a=>Math.min(255,a*o))}),Kt(t.done())}var Lv={};function pu(i,t,e,n,s,r=3.6){let o=Lv[s]??=(()=>{let u=new de(16,62),d=ti(s);return u.fill((p,x)=>{if(x<1)return[38,22,36];if(x>56&&Math.abs(p-7.5)<(x-56)*1.3)return null;if(p<1||p>14)return[236,182,90];let g=Math.hypot(p-7.5,x-14);if(g<5.4&&g>3.4&&x<15||g<1.5)return[250,238,230];if(x>27&&x<52&&Math.abs(p-7.5)<3&&k(p>>1,x>>1,9)>.42&&(x-27)%9<7)return[226,214,236];let m=.86+.24*k(p>>1,x>>3,3)-(p>10?.1:0);return d.map(_=>Math.min(255,_*m))}),new fe({map:Kt(u.done()),side:me,alphaTest:.5,emissive:s,emissiveIntensity:.12})})(),a=pu.w??=new fe({color:"#3a2034"}),c=new St(new Me(.09,r+.5,.09).translate(0,(r+.5)/2,0),a),l=new St(new Me(.95,.07,.07),a),h=new St(new jt(.78,r-.7).translate(0,-(r-.7)/2,0),o),f=new se;return l.position.set(.4,r+.3,0),h.position.set(.46,r+.28,.02),h.castShadow=c.castShadow=!0,h.userData.keep=1,f.add(c,l,h),f.position.set(t,e,n),f.userData.flag=h,i.add(f),f}var An=2600,Uo=[An-1.1,.35],ve=-34;function zd({G:i,MM:t,P:e,sky:n,hang:s,lamp:r,red:o,ink:a,small:c}){let l=(I,O,V,L)=>(I.position.set(An+O,V,L),i.add(I),I),h=Vn(41),f=[];i.add(n),l(De(new Me(44,.3,7).translate(0,-.15,0),t.plank,{cast:!1}),0,0,1.6),l(ge(44,.5,.3,a),0,-.55,-1.95);for(let I=-20.4;I<21;I+=2.4){l(ge(.2,1.12,.2,o),I,0,-1.6);let O=l(ge(.26,.1,.26,a),I,1.1,-1.6);O.castShadow=!1}for(let[I,O,V]of[[.34,.1,.1],[.68,.1,.1],[1,.14,.2]])l(ge(44,O,V,o),0,I,-1.6);for(let I of[-12.8,-5.9,14.2])l(ge(.42,7.6,.42,o),I,0,-1.6),l(ge(.6,.3,.6,a),I,0,-1.6);{let I=l(De(new Me(46,.22,3.4),t.roof2),0,8,-1.5);I.rotation.x=.34,l(ge(46,.34,.3,o),0,7.35,-1.6);for(let O=-20;O<21;O+=1.2)l(ge(.16,.16,2.6,a),O,7.65,-2)}for(let[I,O]of[[-9.4,"warm"],[-3.9,"red"],[3.9,"warm"],[9.4,"red"]])s(An+I,7.2,-1.5,O,1.35,10);let u=(I,O,V)=>{let L=Object.assign(document.createElement("canvas"),{width:I,height:O}),D=L.getContext("2d");return V(D,I,O),Kt(L,{repeat:[1,1]})},d=I=>Math.sin(I*.03)*9,p=9,x=-98,g=-156,m=-204,_=I=>-34+Math.sin(I*.045)*10,v=(I,O,V)=>.04+Math.min(1,Math.hypot(I*.55,V+34)/185)*.92,M=new St(new jt(560,210).rotateX(-Math.PI/2),new ue({color:"#ffffff",fog:!0,map:u(560,210,(I,O,V)=>{for(let L=0;L<V;L++)for(let D=0;D<O;D++){let z=k(D>>1,L>>1,3)*.5+k(D>>3,L>>2,5)*.5,A=D-280,ut=m+L,st=Math.abs(A)<150,wt=st&&(Math.abs((ut+400)%13-6.5)>5||Math.abs((A-p+400)%21-10.5)>9.2);I.fillStyle=wt?z>.5?"#5f4a72":"#503e66":st?z>.55?"#33305c":"#2a2850":z>.6?"#28335c":z>.35?"#212a52":"#1a2146",I.fillRect(D,L,1,1)}})}));l(M,0,ve,m+105);let T=new St(new jt(10.5,176).rotateX(-Math.PI/2),new ue({fog:!0,map:u(42,704,(I,O,V)=>{for(let L=0;L<V;L++)for(let D=0;D<O;D++){let z=D<3||D>O-4,A=L%10===0||(D+(L/10|0)*6)%13===0,ut=k(D/13|0,L/10|0,4),st=Math.exp(-(((L%52-26)/13)**2))*(Math.abs(D-20.5)/21)**1.4;I.fillStyle=z?"#a94e63":A?"#5b4470":`rgb(${118+ut*26+st*96|0},${92+ut*22+st*56|0},${134+ut*20-st*18|0})`,I.fillRect(D,L,1,1)}})}));l(T,p,ve+.14,m+88);let S=Ld({y:ve-.6,z0:m,z1:-775,w:1700,moon:-.262});S.mesh.position.x=An,i.add(S.mesh);let C=[],U=[],E=[[52,ve,-78,1.9],[-66,ve,-122,1.7],[42,ve,-128,2.2],[-62,ve,-178,1.5]],b=(I,O)=>E.some(V=>Math.hypot(V[0]-I,V[2]-O)<6.4*V[3]),F=(I,O,V,L,D)=>{Math.abs(I-p)<6+V/2||Math.abs(I-_(O))<5.6+V/2||b(I,O)||Math.abs(O-x)<5.5+L/2||Math.abs(O-g)<5.5+L/2||C.push([I,ve,O,V,L,D])};for(let I of[-52,-69,-85])for(let O=-6;O<=6;O++){let V=p+O*14.2+Math.sign(O)*-2;!O||Math.abs(V)>78||c&&O%3===0||(F(V,I+(k(O,I,1)-.5)*2,9.4+k(O,I,2)*1.8,6.4,k(O,I,3)>.3),k(O,I,4)>.35&&U.push([V+7,ve-.3,I+3.4,1+k(O,I,5)*.5,O%2]))}for(let I=0;I<3;I++)for(let O=-11;O<=11;O++){let V=-111-I*13,L=p+O*9.6+(k(O,I,2)-.5)*1.6;if(!(Math.abs(L)>104||c&&k(O,I,9)<.3)){if(k(O,I,3)<.12){U.push([L,ve-.3,V,1.1+k(O,I,4)*.5,O%2]);continue}F(L,V,6+k(O,I,6)*2,5,k(O,I,8)>.4)}}for(let I=0;I<2;I++)for(let O=-8;O<=8;O++){let V=-171-I*15,L=p+O*15.4+(k(O,I,12)-.5)*3;c&&k(O,I,19)<.3||F(L,V,9+k(O,I,16)*3.4,5.2,k(O,I,18)>.72)}let Y=zs(C,E,{key:v,more:I=>{let O=(L,D,z=1)=>{I.stone(L,ve-1,D,11*z,10*z,8.6*z,7.6*z,7*z,4);let A=ve-1+7*z;I.walls(L,A,D,7.8*z,6.8*z,3.4*z),I.lights(L,A+1.3*z,D,7.8*z,6.8*z,1*z,1.2*z,3,3),I.roof(L,A+3.4*z,D,2.8*z,2.3*z,5.4*z,4.9*z,1.5*z,.7*z,3,6),A+=4.7*z,I.walls(L,A,D,5.8*z,4.8*z,2.8*z),I.lights(L,A+1*z,D,5.8*z,4.8*z,.9*z,1.1*z,3,2),I.roof(L,A+2.8*z,D,1.9*z,.15,4.4*z,3.8*z,2.2*z,.8*z,4,6),I.box("gold",L,A+5.1*z,D,3.6*z,.4*z,.5*z)},V=(L,D)=>{let z=ve;for(let A of[-1,1])I.stone(p+A*10*D,z-1,L,9.5*D,9*D,8*D,7*D,7.4*D,4),I.box("red",p+A*5.2*D,z,L+3*D,1*D,7*D,1*D);I.box("red",p,z+6.2*D,L+3*D,12*D,.9*D,1.1*D),I.box("gold",p,z+6.4*D,L+3.7*D,2.4*D,.6*D,.1),I.walls(p,z+6.6*D,L,25*D,6.4*D,3.8*D),I.lights(p,z+8*D,L,25*D,6.4*D,1.1*D,1.3*D,10,2),I.roof(p,z+10.4*D,L,10.5*D,2.4*D,15*D,6*D,1.9*D,1.1*D,4,8),I.walls(p,z+12*D,L,19*D,5*D,3.2*D),I.lights(p,z+13.2*D,L,19*D,5*D,1*D,1.2*D,8,2),I.roof(p,z+15.2*D,L,7.4*D,.3,12*D,5*D,3*D,1.4*D,5,8),I.box("gold",p,z+18.1*D,L,14.8*D,.55*D,.7*D);for(let A of[-1,1])I.box("gold",p+A*7.2*D,z+18.4*D,L,.9*D,1.7*D,.7*D);I.gable(p,z+10.9*D,L+5*D,8.6*D,2.6*D,4*D,0,!0,.8)};for(let[L,D,z]of[[x,112,1],[g,126,1.15]]){let A=_(L),ut=(st,wt)=>{let Et=wt-st,Qt=(st+wt)/2;I.stone(Qt,ve-1,L,Et,5.4,Et,3.8,5.4,2),I.walls(Qt,ve+4.4,L,Et,2,2.4),I.roof(Qt,ve+6.8,L,Et/2,.15,Et/2,2.3,1.2,0,2,Math.max(2,Et/12|0))};ut(-D,A-7),ut(A+7,p-12*z),ut(p+12*z,D),V(L,z);for(let st of[-D,A-11,A+11,44,78,D])O(st,L,z*(Math.abs(st)===D?1.15:.95));c||O(-72,L,z*.95)}for(let[L,D,z]of[[-46,1,0],[-126,1.1,0],[-188,1.3,0],[m-24,2.5,-3]]){let A=6.2*D,ut=ve+z;for(let st of[-1,1])I.box("red",p+st*A,ut,L,1.1*D,11*D,1.1*D),I.box("ink",p+st*A,ut,L,1.5*D,1.4*D,1.5*D);I.box("red",p,ut+7.8*D,L,15*D,.9*D,.8*D),I.box("red",p,ut+8.7*D,L,.9*D,1.5*D,.7*D),I.box("red",p,ut+10.2*D,L,17*D,.9*D,1.2*D),I.box("ink",p,ut+11.1*D,L,18.6*D,.7*D,1.7*D);for(let st of[-1,1])I.box("ink",p+st*9*D,ut+11.6*D,L,1.4*D,.6*D,1.7*D)}for(let L=-50;L>-200;L-=13)if(Math.abs(L-x)>8&&Math.abs(L-g)>9)for(let D of[-1,1])I.box("ink",p+D*6.1,ve,L,.22,7.4,.22),I.box(L%2?"vio":"red",p+D*6.1+.75,ve+2.2,L,1.3,4.9,.12),I.box("gold",p+D*6.1+.6,ve+7.1,L,1.8,.16,.2);for(let L of[-96,-62,-8,36,66,98]){I.box("ink",L,ve-1,m-11,3.4,1.5,24);for(let D of[-1,1])for(let z=0;z<3;z++)I.box("red",L+D*1.5,ve-2,m-4-z*9,.4,3.8,.4)}},skin:{roof:fu().roof,edge:{color:"#8f86cc",w:.2},vio:{color:"#6a48c8",w:.5,e:.2}}});l(Y,0,0,0);for(let I=0;I<64;I++){let O=I%2?1:-1;U.push([O*(92+k(I,21)*56),ve-.3,-44-k(I,22)*155,1.2+k(I,23)*.8,k(I,24)>.5,"#f0d0e4"])}for(let I=-56;I>-92;I-=9)for(let O of[-1,1])U.push([p+O*9.4,ve-.3,I,.8,O>0]);U.sort((I,O)=>I[2]-O[2]),l(e.sakura.grove(U.filter(I=>Math.abs(I[2]-x)>6&&Math.abs(I[2]-g)>6),"low",0,.34),0,0,0);{let I=[],O=[];for(let z=0;z<69;z++){let A=-26-z*2.6,ut=A-2.6,st=4.2;for(let[wt,Et,Qt]of[[_(A)-st,A,0],[_(A)+st,A,1],[_(ut)+st,ut,1],[_(A)-st,A,0],[_(ut)+st,ut,1],[_(ut)-st,ut,0]])I.push(wt,ve+.12,Et),O.push(Qt,-Et/14)}let V=new Ee;V.setAttribute("position",new oe(I,3)),V.setAttribute("uv",new oe(O,2));let L=u(28,48,(z,A,ut)=>{for(let st=0;st<ut;st++)for(let wt=0;wt<A;wt++){let Et=k(wt>>2,st,4);z.fillStyle=wt<2||wt>A-3?"#3b2f5c":Et>.9?"#ffb7a8":Et>.74?"#a06ab0":Et>.4?"#4b448f":"#3a3780",z.fillRect(wt,st,1,1)}}),D=new St(V,new ue({side:me,map:L}));D.userData.keep=1,l(D,0,0,0),i.userData.river=L;for(let z of[-62,-84,-118,-138,-180]){let A=l(ge(11,.5,2.4,o),_(z),ve+.7,z);for(let ut of[-1,1])l(ge(11,.16,.16,o),_(z),ve+1.9,z+ut);A.castShadow=!1}}for(let[I,O,V,L,D]of[[-178,-160,62,36,4],[182,-170,66,34,7],[-190,-80,50,26,2],[184,-84,52,28,6]]){let z=Hs({r:V,d:V*.7,h:L,flat:.16,seed:D,sea:-2,color:"#cdbce6",glow:.2,n:26});l(z,I,ve,O),l(e.sakura.grove(z.userData.spread(c?24:46,1.5,2.3,.1,.9).map(A=>[...A,"#e8c4de"]),"low",0,.34),I,ve,O)}let j=[[-166,ve+33,-160,24,.35],[170,ve+31,-168,26,-.35]].map(([I,O,V,L,D])=>{let z=e.farCastle(L);return z.rotation.y=D,l(z,I,O,V),z}),G=[];{let I=document.createElement("canvas");I.width=34,I.height=36;let O=I.getContext("2d"),V=(D,z,A,ut,st)=>{O.fillStyle=D,O.fillRect(z,A,ut,st)};V("#1a1230",3,28,28,3),V("#2c1c3e",5,31,24,3),V("#120c24",8,34,18,2),V("#a8324a",3,27,28,1),V("#1a1230",17,2,1,26);for(let D=0;D<21;D++){let z=20-(D<3?3-D:0);V(D%5===4?"#8c78b4":"#c9b8e2",8+(D<3?1:0),5+D,z,1),V("#e9def4",9,5+D,4,1)}V("#6a48c8",15,10,6,2),V("#6a48c8",13,12,2,5),V("#6a48c8",21,12,2,5);let L=Kt(I);for(let[D,z,A]of[[-34,-238,1.2],[58,-234,1.2],[96,-268,1.3],[-104,-276,1.4],[-12,-300,1.4],[44,-350,1.7],[-170,-390,1.9],[130,-410,1.9],[-20,-480,2.2]]){let ut=new St(new jt(10*A,10.6*A).translate(0,4.9*A,0),new ue({map:L,alphaTest:.5,fog:!0})),st=Ne("#ffc070",7*A,.8);l(ut,D,ve-.4,z),l(st,D-3*A,ve+2.4*A,z+.5),ut.userData.live=1,G.push([ut,st,D,A])}}for(let[I,O,V,L,D]of[[-15,-7.4,-8,1.5,1],[17.5,-7.2,-9,1.52,-1],[-25,-9,-14,1.8,-1],[27,-9.4,-15,1.81,1]]){let z=e.sakura(L,D,L>1.55,"hi");l(z,I,O,V),f.push([An+I,O,V,z.userData.crown.h,z.userData.crown.r])}let $=50,ht=c?40:90,it=an($+ht,(I,O,V)=>{if(I<$){let st=-44-(I>>1)*6.4,wt=Math.min(1,Math.max(0,(K.lv*1.15-v(p,0,st))*14));V.x=An+p+(I%2?5.2:-5.2),V.z=st,V.y=ve+2.2,V.a=wt*1.15,V.s=5.4,V.r=1.7,V.g=1,V.b=.5;return}let L=I%2?1:-1,D=(k(I,31)+L*O*(.004+k(I,32)*.004)+50)%1,z=-42-D*160,A=Math.min(1,Math.max(0,(K.lv*1.15-v(p,0,z))*14));V.x=An+p+(k(I,33)-.5)*7.4,V.z=z,V.y=ve+1+Math.abs(Math.sin(O*4+I))*.12,V.a=A,V.s=2.6;let ut=I%5;V.r=ut?1.7:1.2,V.g=ut?.72:.8,V.b=ut?.3:1.9},{soft:1});i.add(it);let yt=C.flatMap(([I,O,V,L,D],z)=>[[I+L*.42,V+D/2+1.1,z],[I-L*.5,V+D/2+2.4,z+.5]]).filter((I,O)=>!c||O%3),Mt=an(yt.length,(I,O,V)=>{let[L,D,z]=yt[I],A=Math.min(1,Math.max(0,(K.lv*1.15-v(L,0,D))*14));V.x=An+L,V.z=D,V.y=ve+1.9,V.a=A*(.95+.18*Math.sin(O*2.4+z*3))*(1+(1-A)*2),V.s=7.5,V.r=1.7,V.g=.8,V.b=.28},{soft:1});i.add(Mt);let at=an(14,(I,O,V)=>{let L=-40-(k(I,1)+O*.0035)%1*162;V.x=An+_(L)+(k(I,2)-.5)*3,V.z=L,V.y=ve+1,V.a=1,V.s=3.4,V.r=1.7,V.g=.8,V.b=.35},{soft:1});i.add(at);let pt=an(c?36:74,(I,O,V)=>{let L=(O*(.012+k(I,6)*.012)+k(I,7))%1,D=-26-k(I,5)*120;V.x=An-D*-0+(k(I,4)-.5)*(50-D*1.1)+Math.sin(O*.2+I)*1.8,V.y=-30+L*72,V.z=D,V.a=Math.sin(L*Math.PI)*1.15,V.s=1+k(I,8)*.9,V.r=1.5,V.g=.78,V.b=.3},{soft:1});i.add(pt);for(let[I,O,V]of[[-40,-110,60],[30,-100,66],[80,-130,60],[-90,-130,60]]){let L=Ne("#ffa85a",V,.16);l(L,I,ve+6,O),L.scale.y=V*.3}let bt=c?5:8,et=c?44:64,nt=[[1.9,.55,.75],[1.9,1.3,.5],[.7,1.5,1.9],[1.5,.8,1.9],[.8,1.9,1.1]],W=an(bt*et,(I,O,V)=>{let L=I/et|0,D=I%et,z=3.4+k(L,1)*1.6,A=K.fire>0?K.fire-L*.52:-1;if(A<0){V.a=0,V.y=-99;return}let ut=Math.floor(A/z),st=A-ut*z,wt=(k(L,ut,3)-.5)*150,Et=16+k(L,ut,4)*24,Qt=-150-k(L,ut,5)*50,Bt=nt[Math.floor(k(L,ut,6)*5)];if(st<.9){let xt=1-(1-st/.9)**2;V.x=An+wt,V.y=ve+(Et-ve)*xt-D%8*.8,V.z=Qt,V.a=D<8?1-D/8:0,V.s=1.2,V.r=1.8,V.g=1.2,V.b=.6;return}let N=st-.9,w=D/et*6.283*5,tt=Math.acos(1-2*((D+.5)/et)),ft=(19+D%2*6)*(1-Math.exp(-N*2.1));V.x=An+wt+Math.cos(w)*Math.sin(tt)*ft,V.y=Et+Math.cos(tt)*ft-N*N*2.4,V.z=Qt+Math.sin(w)*Math.sin(tt)*ft*.5,V.a=Math.max(0,1-N/2.1)*(N>1.1?.5+.5*Math.sin(O*30+D):1)*1.4,V.s=1.9*(1-N*.22),[V.r,V.g,V.b]=Bt},{soft:0});W.frustumCulled=!1,i.add(W);let K={lv:1,fire:0};return{crowns:f,st:K,update(I,O,V=0){K.fire+=V,Y.userData.set(K.lv*1.15,I),W.userData.update(I);for(let L of[it,Mt,at,pt,W])L.material.uniforms.scale.value=K.scale??1;n.userData.follow(O,4),S.u.t.value=I,S.u.cam.value.copy(O.position),S.u.cam.value.x-=An,i.userData.river.offset.y=-I*.05,j.forEach((L,D)=>L.userData.set(Math.max(0,K.lv*1.3-.3),I)),G.forEach(([L,D,z,A],ut)=>{let st=z+Math.sin(I*.02+ut)*6,wt=Math.sin(I*.7+ut*2)*.25;L.position.x=An+st,L.position.y=ve-.4+wt,L.rotation.z=Math.sin(I*.6+ut)*.025,D.position.x=An+st-3*A});for(let L of[it,Mt,at,pt])L.userData.update(I)}}}var en=.82,ms=2.35,No=224,ps=168,ae=112,re=148,mu=1/32,ii=Math.PI*2,Le=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Uv=i=>i*i*(3-2*i),qe=i=>1-(1-Le(i))**3,Gd=i=>i<en?1+Math.min(6,Math.floor(i/en*7)):i<en+.07?8:i<ms-.3?9+Math.floor((i-en)*9)%5:i<ms-.12?14:15,Wd={beam:"#8dffb0",winky:"#ff7a3a",nova:"#7fe8ff",shades:"#c78bff",locked:"#9fe4ff",zen:"#ff4a3a"},Vd={beam:["#1f7a52","#43d98a","#b8ffc8","#ffe07a","#fffbe0"],winky:["#7a1220","#d92f2a","#ff7a2e","#ffc24a","#fff3c0"],nova:["#0e4a6a","#1f9ab8","#6fe6ee","#d6ffff","#ffffff"],shades:["#2c1656","#5a2fa8","#a862ff","#e0b0ff","#ffffff"],locked:["#1f4fa8","#3f9cf0","#8fdcff","#d8f8ff","#ffffff"],zen:["#5a0a14","#b81622","#ff3a2a","#ff9a4a","#fff0b8"]},gu=i=>{let t=(u,d,p,x=1,g=1)=>{i.fillStyle=p,i.fillRect(Math.round(u),Math.round(d),x,g)},e=(u,d,p,x,g,m=1)=>{let _=Math.max(1,Math.ceil(Math.max(Math.abs(p-u),Math.abs(x-d))));for(let v=0;v<=_;v++)t(u+(p-u)*v/_-(m>>1),d+(x-d)*v/_-(m>>1),g,m,m)};return{px:t,line:e,moon:(u,d,p,x,g,m,_,v=1,M=0)=>{let T=Math.ceil(Math.abs(m-g)*p);for(let S=0;S<=T;S++){let C=S/T,U=g+(m-g)*C,E=x*Math.sin(Math.PI*C)**.8;for(let b=0;b<E;b++){let F=b/Math.max(1,E);M&&k(S>>2,b>>1,7)<M*(.4+F)||t(u+Math.cos(U)*(p-b),d+Math.sin(U)*(p-b)*v,_[F<.16?4:F<.34?3:F<.62?2:F<.84?1:0])}}},ring:(u,d,p,x,g,m=.3,_=0)=>{let v=Math.ceil(ii*p);for(let M=0;M<v;M++){let T=M/v*ii;for(let S=0;S<x;S++)k(M>>2,S,3)>=_&&t(u+Math.cos(T)*(p-S),d+Math.sin(T)*(p-S)*m,g[Math.max(0,4-S)])}},disc:(u,d,p,x,g=0)=>{for(let m=-p;m<=p;m++){let _=Math.sqrt(Math.max(0,p*p-m*m));if(!g)t(u-_,d+m,x,Math.max(1,Math.round(_*2)),1);else for(let v=-_;v<=_;v++)(Math.round(u+v)+Math.round(d+m)&1||g<.5&&k(Math.round(v),Math.round(m))>g)&&t(u+v,d+m,x)}},flame:(u,d,p,x,g,m,_)=>{for(let v=0;v<x;v++){let M=v/x,T=p*(1-M)**.8*(.75+.25*Math.sin(M*7-g*13+m)),S=Math.sin(M*4.5-g*9+m)*4.5*M;for(let[C,U]of[[1,1],[.72,2],[.42,3],[.2,4]]){let E=T*C*(1-M*(C<.5?.9:.2));E>.4&&t(u+S-E,d-v,_[U],Math.max(1,Math.round(E*2)),1)}}},bolt:(u,d,p,x,g,m,_=3)=>{let v=u,M=d,T=9;for(let S=1;S<=T;S++){let C=S/T,U=u+(p-u)*C+(S<T?(k(S,g,1)-.5)*26:0),E=d+(x-d)*C;e(v,M,U,E,m[2],_+2),e(v,M,U,E,m[4],_-1),S%3===0&&e(U,E,U+(k(S,g,5)-.5)*38,E+14,m[3],1),v=U,M=E}},shard:(u,d,p,x,g,m)=>{let _=Math.cos(p),v=Math.sin(p);for(let M=0;M<x;M++){let T=M/x,S=g*(T<.7?.75+T*.36:(1-T)/.3);for(let C=-Math.ceil(S);C<=S;C++)t(u+_*M-v*C,d+v*M+_*C,m[Math.abs(C)>=S-.9?4:C<-S*.2?3:C<S*.35?2:1],1,1)}},star:(u,d,p,x)=>{t(u-p,d,x,p*2+1,1),t(u,d-p,x,1,p*2+1)},flake:(u,d,p,x,g,m=2)=>{for(let _=0;_<6;_++){let v=x+_/6*ii,M=Math.cos(v),T=Math.sin(v);e(u,d,u+M*p,d+T*p,g[3],m);for(let S of[.45,.7])for(let C of[-1,1])e(u+M*p*S,d+T*p*S,u+M*p*S+Math.cos(v+C*.9)*p*.28,d+T*p*S+Math.sin(v+C*.9)*p*.28,g[2],m)}},blade:(u,d,p,x)=>{for(let g=0;g<4;g++){let m=x+g*ii/4,_=Math.cos(m),v=Math.sin(m);for(let M=0;M<p;M++){let T=(1-M/p)*p*.42;e(u+_*M,d+v*M,u+_*M-v*T,d+v*M+_*T,M>p*.7?"#ffffff":g%2?"#c9b6ff":"#8f7ad8",1)}}t(u-1,d-1,"#1a0f33",3,3)}}},Nv={beam(i,t,e,n,s){let r=Le(e/en),o=e-en;if(o<0){for(let h=0;h<26;h++){let f=(k(h,1)+n*1.5)%1,u=k(h,2)*ii+n*5+f*4,d=(1-f)*(74+20*k(h,3))+7;for(let p=0;p<9;p++){let x=u-p*.045;(Math.sin(x)>0?t:i).px(ae+Math.cos(x)*d,re-34+Math.sin(x)*d*.42-(1-f)*12,s[p<2?4:p<5?2:1],2,r>.5?2:1)}}i.moon(ae-6,re-26,22+r*16,6*r,2+n*6,5+n*6,s);return}let a=qe(o/.25),l=(1-Le((o-.85)/.55))*(13+3*Math.sin(n*40))*a;for(let h=0;h<re;h++){let f=l*(.72+.28*Math.sin(h*.15-n*26))*(.7+.5*h/re);f>.5&&(i.px(ae-3-f*1.8,h,s[1],Math.round(f*3.6),1),i.px(ae-3-f,h,s[3],Math.round(f*2),1),i.px(ae-3-f*.45,h,s[4],Math.max(1,Math.round(f*.9)),1))}for(let h=0;h<3;h++){let f=Le((o-h*.13)/.75);f>0&&f<1&&(h===1?t:i).moon(ae,re-42,26+qe(f)*82,17*(1-f*.7),-.5+h*2.15+f*2.6,1.9+h*2.15+f*2.6,s,.74,f*.7)}i.ring(ae,re-2,14+qe(o/.6)*92,4,s,.22,Le(o/.8));for(let h=0;h<34;h++){let f=k(h,4)*ii,u=40+k(h,5)*80,d=Le(o/(.9+k(h,6)*.5));d<1&&t.px(ae+Math.cos(f)*u*qe(d),re-38+Math.sin(f)*u*.66*qe(d)+d*d*24,s[2+h%3],h%4?2:3,2)}},winky(i,t,e,n,s){let r=Le(e/en),o=e-en,a=Le((o-.8)/.6),c=Math.round(Uv(r)*50*(1-a*.3));a<1&&(i.disc(ae,re-62,c+5,s[0],.5+a*.4),a<.55?(i.disc(ae,re-62,c,s[1]),i.disc(ae-c*.18|0,re-62-c*.14|0,Math.round(c*.74),"#f0402e")):i.disc(ae,re-62,c,s[1],.8));for(let l=0;l<13;l++){let h=ae+(l-6)*9*(.6+r*.5),f=(.35+.65*k(l,2))*(1-Math.abs(l-6)/9)*62*r*(o<0?.8:1.15)*(1-a);f>4&&(l%3?i:t).flame(h,re+1,6+3*k(l,3),f*(l%3?1:.42),n,l*2,s)}if(o>0){let l=Le(o/.62);if(l<1){let f=ae+8+l*l*62;t.moon(f-22,re-40,40+qe(l)*30,24*(1-l*.55),-1.45,1.45,s,1.05,l*.75),t.moon(f-44,re-40,36+qe(l)*22,12*(1-l),-1.2,1.2,s,1,.3+l*.6);for(let u=0;u<6;u++)t.px(ae,re-68+u*11,s[3+u%2],Math.round(100*qe(l)),1)}let h=Le(o/.5);h<1&&t.ring(ae,re-1,12+qe(h)*88,3,s,.2,h)}for(let l=0;l<40;l++){let h=(k(l,7)+n*(.6+k(l,8)*.6))%1;k(l,9)<r*(1-a)&&t.px(ae+(k(l,6)-.5)*150+Math.sin(n*4+l)*4,re-h*130,s[2+l%3],h<.5?2:1,h<.5?2:1)}},nova(i,t,e,n,s){let r=Le(e/en),o=e-en;if(o<0){for(let h=0;h<3;h++)for(let f=0;f<90*r;f++){let u=n*(4+h)+h*2.1+f*.035,d=26+h*13+Math.sin(f*.2+n*8)*2,p=re-4-h*9-Math.sin(f*.11)*3;(Math.sin(u)>0?t:i).px(ae+Math.cos(u)*d*(1.4-.3*r),p+Math.sin(u)*d*.26,s[f>70*r?4:f>40*r?2:1],2,f>50?3:2)}r>.82&&t.star(ae-14,re-24,Math.round((r-.82)*60),"#ffffff");return}let a=Le(o/.16),c=Le((o-.22)/.3);if(c<1){let h=Math.round(9*(1-c));t.px(ae-108*qe(a),re-39-(h>>1)-2,s[2],Math.round(216*qe(a)),h+4),t.px(ae-111*qe(a),re-39-(h>>1),s[4],Math.round(222*qe(a)),Math.max(1,h))}let l=Le((o-.12)/1.1);if(l>0&&l<1)for(let h of[-1,1]){let f=Math.sin(Math.PI*l)**.6,u=58*f,d=ae+h*(30+qe(l)*44),p=re-u*.72;for(let g=0;g<3;g++){let m=h>0?-2.5:-.64,_=h>0?1.5:-4.64;i.moon(d+h*g*2,p,u-g*9,(24-g*6)*f,m,_,s,1,l*.5)}for(let g=0;g<26;g++){let m=(h>0?-2.6:-.54)+(k(g,Math.floor(n*14))-.5)*1.1;t.disc(d+Math.cos(m)*u*(1+k(g,4)*.22),p+Math.sin(m)*u*(1+k(g,5)*.22),1+g%3,s[3+g%2])}let x=20*f;for(let g=0;g<74;g++){let m=g/73,_=x*(1-m)**.5+3*Math.sin(g*.3+n*12)*f,v=ae+h*(22+g);for(let M=0;M<_;M+=2){let T=M/_;(T>.9||k(g>>1,(M>>1)+Math.floor(n*14),3)>.12)&&i.px(v+h*T**3*13,re-M,s[T>.88?4:T>.72||(g+M+Math.floor(n*26))%13<3?3:T>.4?2:1],1,2)}k(g,Math.floor(n*16))>.55&&t.px(v+h*(13+k(g,5)*14),re-_-k(g,6)*15,s[4],2,2)}}for(let h=0;h<24;h++){let f=Le(o/(1+k(h,1)*.5));f<1&&t.px(ae+(k(h,2)-.5)*190+f*14,re-100+k(h,3)*40+f*70,h%2?"#ffb3c6":"#ffdfe0",3,2)}},shades(i,t,e,n,s,r){let o=Le(e/en),a=e-en,c=Le((a-.9)/.5);for(let l=0;l<22;l++){let h=(k(l,1)+n*.9)%1,f=(3+9*Math.sin(Math.PI*h))*(a<0?o:1-c);f>1&&(l%3?i:t).disc(ae+(k(l,2)-.5)*(60+70*Le(a*2)),re-3-h*(l%3?34:12),Math.round(f),s[l%3?1:0],l%2?0:.8)}for(let l=0;l<20;l++){let h=(k(l,4)+n*1.2)%1,f=k(l,5)*ii+n*7,u=16+40*h;k(l,6)<o*(1-c)&&(Math.sin(f)>0?t:i).px(ae+Math.cos(f)*u,re-8-h*96+Math.sin(f)*u*.24,l%2?"#c8f06a":s[3],4,2)}if(r.clones=a>0?[Le(a/.18),1-c]:[0,0],a>0){for(let l=0;l<9;l++){let h=Le((a-.04*l)/.6);if(h>0&&h<1){let f=l/9*ii+.3,u=18+qe(h)*96;t.line(ae+Math.cos(f)*u*.72,re-44+Math.sin(f)*u*.46,ae+Math.cos(f)*u,re-44+Math.sin(f)*u*.62,s[2],1),t.blade(ae+Math.cos(f)*u,re-44+Math.sin(f)*u*.62,8,n*22+l)}}for(let l=0;l<5;l++){let h=Le((a-.3-l*.09)/.22);if(h>0&&h<1){let f=l%2?1:-1,u=re-72+l*13;t.line(ae-92*qe(h*1.6),u+f*18,ae+92*qe(h*1.6),u-f*18,s[4],h<.5?3:1),t.line(ae-80*h,u+f*16+2,ae+80*h,u-f*16+2,s[2],1)}}}},locked(i,t,e,n,s){let r=Le(e/en),o=e-en,a=Le((o-.95)/.5);for(let l=0;l<34;l++){let h=(k(l,1)+n*1.1)%1,f=k(l,2)*ii+h,u=(1-h)*88+6;o<0&&t[l%5?"px":"star"](ae+Math.cos(f)*u,re-40+Math.sin(f)*u*.7,l%5?s[3]:3,l%5?2:s[4],2)}let c=o<0?r*30:30+qe(o/.3)*34;if(a<1&&(i.flake(ae,re-60,c*(1-a*.2),n*.7,a>.5?[s[0],s[0],s[1],s[1]]:s,o>0&&a<.3?3:2),o>0&&i.ring(ae,re-60,c*1.12,2,s,1,.2+a*.7)),o>0){[[-20,-1.9,62],[-38,-2.1,82],[-56,-2.3,58],[-74,-2.5,38],[24,-1.24,58],[42,-1.04,84],[60,-.84,60],[78,-.64,38],[-30,-1.72,34],[34,-1.4,34]].forEach(([h,f,u],d)=>{let p=qe((o-Math.abs(h)*.0022)/.16)*(1-a**2);p>.05&&(d>7?t:i).shard(ae+h,re+2,f,u*p,5+u*.06,s)});for(let h=0;h<34;h++){let f=(k(h,3)+o*.7)%1;a<.8&&t.px(ae+(k(h,4)-.5)*200,re-120+f*116,s[3+h%2],h%3?1:2,h%3?1:2)}let l=Le(o/.5);l<1&&t.ring(ae,re-1,14+qe(l)*90,4,s,.2,l)}},zen(i,t,e,n,s){let r=Le(e/en),o=e-en,a=Le((o-.85)/.55);for(let c=0;c<15;c++){let l=ae+(c-7)*7,h=(.4+.6*k(c,2))*(1-Math.abs(c-7)/11)*78*r*(o<0?.7:1.2)*(1-a);h>4&&(c%4?i:t).flame(l,re+1,6,h*(c%4?1:.32),n,c*3,s)}for(let c=0;c<8;c++){let l=ae,h=re,f=c<4?-1:1,u=Math.floor(9*(o<0?r*.6:1));for(let d=0;d<u;d++){let p=l+f*(6+k(c,d)*6),x=h+(k(c,d,4)-.5)*5+(c%4-1.5)*.9;a<1&&t.line(l,h,p,Math.min(ps-3,x),s[a>.5?1:3],2),l=p,h=x}}for(let c=0;c<16;c++){let l=o<0?r*22*k(c,6):qe(o/.4)*(40+60*k(c,6))-o*o*46,h=ae+(k(c,5)-.5)*(110+60*Le(o)),f=3+Math.floor(k(c,7)*6);l>1&&(t.px(h,re-l-f,"#6a3a44",f,f),t.px(h,re-l-f,"#c9705a",f,1),t.px(h,re-l-f,"#9a4c4c",1,f))}if(o>0){for(let c=0;c<5;c++){let l=c*.13,h=o-l;if(h>0&&h<.2){let f=ae+[0,-58,62,-30,86][c];(c%2?t:i).bolt(f+16,0,f,re,c*7+Math.floor(n*24),s,c?3:5),t.disc(f,re-2,9,s[4])}}for(let c of[0,.16]){let l=Le((o-c)/.55);l>0&&l<1&&t.ring(ae,re-2,14+qe(l)*94,6,s,.24,l)}}}},Fv=(i,t,e,n)=>{if(e==="locked"){for(let s=0;s<5;s++)i.shard(ae+26+s*8,re+2,-1.9+s*.22,50*Math.sin(Math.PI*t)*(1-Math.abs(s-2)*.2),5,n);return}if(e==="zen"){i.ring(ae+34,re-2,6+qe(t)*40,5,n,.28,t*.8);for(let s=0;s<8;s++)i.px(ae+34+(k(s,1)-.5)*90*qe(t),re-6-40*Math.sin(Math.PI*t)*k(s,2),n[2+s%3],3,3)}i.moon(ae+12,re-32,38+9*t,15*(1-t*.6),-1.7+t*.5,1.1+t*.7,n,e==="nova"?.45:1,t*.8),e==="shades"&&i.moon(ae+12,re-32,36+9*t,10*(1-t),1.5-t,4-t,n,.8,t*.8)};function Xd(i){let t=(p,x,g={})=>{let m=Object.assign(document.createElement("canvas"),{width:p,height:x}),_=new Ls(m);return _.magFilter=Cn,_.minFilter=Wn,_.generateMipmaps=!1,_.colorSpace=Rn,{c:m,g:m.getContext("2d"),t:_,m:new ue({map:_,transparent:!0,depthWrite:!1,fog:!1,side:me,color:new Rt().setScalar(g.k??1.35)})}},e=new se,n=t(No,ps,{k:1.15}),s=t(No,ps,{k:1.5}),r=t(96,96,{k:1.3}),o=new jt(No*mu,ps*mu).translate(0,(ps/2-(ps-re))*mu,0),a=new St(o,n.m),c=new St(o,s.m),l=new St(new jt(1,1).rotateX(-Math.PI/2),r.m);r.m.blending=ln,a.position.z=-.42,c.position.z=.5,a.renderOrder=6,c.renderOrder=9,l.renderOrder=5,e.add(a,c,l),e.visible=!1;let h=-1,f="",u=[-1.55,-.8,.8,1.55].map(p=>{let x=new St(i[0].fig.geometry,new ue({transparent:!0,alphaTest:.1,side:me,color:"#8a5cff",fog:!1,depthWrite:!1}));return x.position.set(p,0,-.15-Math.abs(p)*.1),x.renderOrder=7,x.visible=!1,e.add(x),x}),d=p=>{let x=r.g,g=gu(x),m=Vd[p];x.clearRect(0,0,96,96),g.ring(48,48,46,2,m,1),g.ring(48,48,34,1,m,1);for(let _=0;_<12;_++){let v=_/12*ii;g.line(48+Math.cos(v)*36,48+Math.sin(v)*36,48+Math.cos(v)*44,48+Math.sin(v)*44,m[3],_%3?1:3)}if(p==="locked")g.flake(48,48,32,0,m);else{let _={beam:3,winky:8,nova:2,shades:4,zen:5}[p];for(let v=0;v<_;v++){let M=v/_*ii,T=M+ii/_*(_>4?2:1);_===2?g.moon(48+Math.cos(M)*16,48,16,5,M,M+Math.PI,m):g.line(48+Math.cos(M)*32,48+Math.sin(M)*32,48+Math.cos(T)*32,48+Math.sin(T)*32,m[2],2)}}r.t.needsUpdate=!0};return{G:e,draw(p,x,g,m,_){if(!x){e.visible=!1,f="";return}let v=p.c.id,M=Vd[v];e.visible=!0,e.position.set(p.x,_,p.z),c.scale.x=a.scale.x=p.dir,f!==v+x&&(f=v+x,h=-1,x==="power"&&d(v));let T=Math.floor(g*24);if(T!==h){h=T;let U=gu(n.g),E=gu(s.g);n.g.clearRect(0,0,No,ps),s.g.clearRect(0,0,No,ps),p.clones=[0,0],x==="power"?Nv[v](U,E,g,m,M,p):Fv(E,Le(g),v,M),n.t.needsUpdate=s.t.needsUpdate=!0}if(l.visible=x==="power",l.visible){let U=qe(g/.35)*(1-Le((g-ms+.35)/.3));l.position.set(0,.07,.1),l.scale.setScalar(Math.max(.01,U*(g>en?5.4:4.2))),l.rotation.y=m*1.6}let[S,C]=p.clones??[0,0];u.forEach((U,E)=>{U.visible=x==="power"&&S>0&&C>.02,U.visible&&(U.material.map=p.t,U.position.x=[-1.7,-.85,.85,1.7][E]*qe(S),U.position.y=p.fig.position.y,U.scale.x=E%2?1:-1,U.material.opacity=C*.8)})}}}var Bv=(i,t,e)=>i+(t-i)*e,qd=i=>[1,3,5].map(t=>parseInt(i.slice(t,t+2),16)),Zi=300;function Yd({W:i=1200,H:t=430,seed:e=3,stops:n=[[0,"#15153c"],[.34,"#252358"],[.62,"#403578"],[.8,"#67458c"],[.92,"#985694"],[1,"#c06c94"]]}={}){let s=Object.assign(document.createElement("canvas"),{width:i,height:t}),r=s.getContext("2d"),o=Vn(e),a=u=>`rgb(${u.map(Math.round)})`,c=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],l=u=>{let d=1;for(;d<n.length-1&&u>n[d][0];)d++;let[p,x]=n[d-1],[g,m]=n[d],_=Math.max(0,Math.min(1,(u-p)/(g-p))),v=qd(x),M=qd(m);return v.map((T,S)=>Bv(T,M[S],_))},h=34,f=Array.from({length:h+1},(u,d)=>a(l(d/h)));for(let u=0;u<Zi+40;u++){let d=Math.min(1,u/Zi)*h,p=Math.floor(d),x=d-p;if(r.fillStyle=f[Math.min(h,p)],r.fillRect(0,u,i,1),x>.72){r.fillStyle=f[Math.min(h,p+1)];for(let g=0;g<i;g++)c[(u&3)*4+(g&3)]/16<(x-.72)*2.6&&r.fillRect(g,u,1,1)}}for(let u=0;u<i*.32;u++){let d=o()*i|0,p=o()**1.4*Zi*.8|0,x=o();r.fillStyle=x>.93?"#fff3d6":x>.7?"#c9c0f0":"#7d74c0",r.fillRect(d,p,1,1),x>.975&&(r.fillStyle="#a79de0",r.fillRect(d-1,p,3,1),r.fillRect(d,p-1,1,3),r.fillStyle="#fff",r.fillRect(d,p,1,1))}for(let u=0;u<i/40;u++){let d=o()*i,p=Zi*(.34+o()*.58),x=50+o()*130,g=p/Zi,m=l(g+.1),_=l(Math.max(0,g-.13));for(let v=0;v<5;v++){let M=x*[.42,.78,1,.7,.34][v],T=(o()-.5)*22;r.fillStyle=a(v<2?m:v===2?l(g+.05):_),r.fillRect(Math.round(d+T-M/2),Math.round(p+v),Math.round(M),1)}}for(let[u,d,p,x,g,m]of[[-14,26,.011,0,"#6d4a86","#a0669c"],[6,20,.018,2,"#4c3a74","#74528c"],[26,15,.028,4,"#372f60","#54457c"],[46,9,.046,1,"#28244e","#3a3364"]])for(let _=0;_<i;_++){let v=_/i*Math.PI*2,M=Zi+u-d*(Math.sin(_*p+x)+.55*Math.sin(_*p*2.3+x*3)+.3*Math.abs(Math.sin(_*p*5.1+x))+.12*k(_>>1,u))|0;r.fillStyle=g,r.fillRect(_,M,1,t),r.fillStyle=m,r.fillRect(_,M,1,1),k(_,M,4)>.5&&r.fillRect(_,M+1,1,1)}{let u=r.createLinearGradient(0,Zi+10,0,t);u.addColorStop(0,"rgba(27,24,72,0)"),u.addColorStop(1,"rgba(24,22,66,1)"),r.fillStyle=u,r.fillRect(0,Zi+10,i,t)}return s}function Mc(i,{dist:t=230,px:e=.62,turn:n=0,moon:s,moonAt:r=[0,0],moonSize:o=34}){let a=new se,c=i.width*e,l=i.height*e,h=new St(new jt(c,l).translate(0,Zi*e-l/2,0),new ue({map:Kt(i),fog:!1,depthWrite:!1}));if(h.renderOrder=-9,a.add(h),s){let u=s(o),d=Ne("#ff8fae",o*2.3,.3),p=Ne("#c98ae0",o*4,.16);u.renderOrder=-7,u.material.depthWrite=!1;for(let x of[d,p])x.renderOrder=-8;u.position.set(r[0],r[1],1),d.position.set(r[0],r[1],.6),p.position.set(r[0],r[1],.4),a.add(p,d,u),a.userData.lift=x=>{for(let g of[d,p,u])g.position.y=r[1]+x}}let f=new H(Math.sin(n),0,-Math.cos(n));return a.rotation.y=-n,a.userData.follow=(u,d=6)=>{a.position.set(u.position.x+f.x*t,u.position.y-d,u.position.z+f.z*t)},a.userData.tint=h.material.color,a}var gs=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Fe=(i,t,e)=>i+(t-i)*e,Zn=(i,t,e)=>new H(i,t,e),$i=1/32,yc=[{id:"beam",n:"Kai",r:"Swordsman",st:"sword-stand",hit:"sword-hit",flip:1,h:[40,36],p:[58,31],col:"#ffb950",z:1.1},{id:"winky",n:"Daigo",r:"Samurai",st:"samurai-stand",hit:"samurai-hit",h:[47,38],p:[59,30],col:"#ff9a48",z:.1},{id:"nova",n:"Jiro",r:"Ronin",st:"ronin-stand",hit:"ronin-hit",h:[41,40],p:[59,31],col:"#ffb050",z:1.7},{id:"shades",n:"Rin",r:"Ninja",st:"ninja-stand",hit:"ninja-hit",h:[48,35],p:[60,29],col:"#d9f07a",z:.3},{id:"locked",n:"Yuki",r:"Ice mage",st:"ice-stand",hit:"ice-hit",h:[54,25],p:[65,21],col:"#86d4ff",z:1.4},{id:"zen",n:"Goro",r:"Oni",st:"oni-stand",hit:"oni-hit",h:[47,39],p:[61,30],col:"#ff7a3a",z:.2}];function Fo(i){let t=new de(12,20),e=ie(i,.5);return t.fill((n,s)=>{if(s-=3,s<0)return n===5||n===6?ti("#1d110d"):null;if(s<2||s>14)return n>2&&n<9?ti("#1d110d"):null;let r=Math.abs(n-5.5)/5.5;return r>(s===2||s===14?.82:1.02)?null:e(1-r*.62-(s%4===0?.26:0)-Math.abs(s-8)*.025,n,s)}),Kt(t.done())}function Ov(i,t=62,e=223,n=92,s=!1){let a=760-e>>1,c=(v,M)=>Object.assign(document.createElement("canvas"),{width:v,height:M}),l=c(760,n+130),h=l.getContext("2d"),f=c(320,200).getContext("2d",{willReadFrequently:!0});f.drawImage(i,0,0);let u=f.getImageData(0,0,320,200),d=u.data;if(!s){for(let v=0;v<92;v++)for(let M=155;M<262;M++){if(Math.hypot(M-208,v-40)>53)continue;let T=(v*320+M)*4,S=(d[T]*.4+d[T+1]*.45+d[T+2]*.15)/255;S<.5||d[T+1]<d[T]*.72||(d[T]=Math.min(255,60+205*S),d[T+1]=178*S,d[T+2]=30+178*S)}f.putImageData(u,0,0),i=f.canvas}let p=(v,M)=>{let T=(M*320+v)*4;return[d[T],d[T+1],d[T+2]]},x=p(s?300:20,2);for(let v=0;v<n+130;v++)if(v<130){let M=Math.pow(v/130,.8);h.fillStyle=`rgb(${[Fe(.42,1,M)*x[0],Fe(.42,1,M)*x[1],Fe(.55,1,M)*x[2]].map(Math.round)})`,h.fillRect(0,v,760,1)}else{let M=(v-130)/n;h.fillStyle=`rgb(${[Fe(x[0],74,M),Fe(x[1],52,M),Fe(x[2],128,M)].map(Math.round)})`,h.fillRect(0,v,760,1)}for(let[v,M,T,S,C,U]of[[40,11,.021,0,"#5a3f92","#7a58b0"],[56,9,.034,2,"#42306f","#5a4590"],[70,7,.05,4,"#2b2152","#3b2f6c"]])for(let E=0;E<760;E++){let b=130+v-M*(Math.sin(E*T+S)+.5*Math.sin(E*T*2.7+S*2)+.2*Math.sin(E*T*8))|0;h.fillStyle=C,h.fillRect(E,b,1,400),h.fillStyle=U,h.fillRect(E,b,1,1)}if(!s){let v=p(208,1);for(let M=0;M<14;M++){let T=Math.sqrt(Math.max(0,2601-(41+M)**2))|0;h.fillStyle=`rgb(${v})`,h.fillRect(a+208-t-T,129-M,T*2,1)}}{let v=c(e,n),M=v.getContext("2d");M.drawImage(i,t,0,e,n,0,0,e,n);let T=M.getImageData(0,0,e,n);for(let S=0;S<n;S++)for(let C=0;C<e;C++)Math.min(C,e-1-C)/34<k(C,S,3)*.8+(S>40&&C>175?.25:0)*k(C,S,9)&&(T.data[(S*e+C)*4+3]=0);M.putImageData(T,0,0),h.drawImage(v,a,130)}let g=Vn(5);for(let v=0;v<26;v++){let M=g()*760|0,T=g()*156|0,S=g();T>126&&M>a&&M<a+e||(h.fillStyle=S>.8?"#cfc4ee":"#6d64ad",h.fillRect(M,T,2,2))}for(let[v,M,T]of[[150,118,70],[560,104,90],[610,150,80],[90,160,90],[330,88,60]])for(let[S,C,U]of[[1,0,"#4b3c7e"],[.7,-1,"#6a54a0"],[.55,1,"#3a2f68"]])h.fillStyle=U,h.fillRect(v-T*S/2|0,M+C,T*S|0,1);let m=.142,_=new St(new jt(760*m,(n+130)*m),new ue({map:Kt(l),fog:!1,depthWrite:!1}));return _.position.set(-4.4,6.2+(n+130)*m/2,-60),_.renderOrder=-5,_}var kv=`
  vec2 g = floor(vWp.xz * 32.) / 32.; float pud = smoothstep(.5 - wet * .22, .62 - wet * .18, nn(g * vec2(.45, .8) + 3.) * .7 + nn(g * 2.1) * .3);
  vec2 off = (vec2(nn(g * 7. + t * .6), nn(g * 7. - t * .5 + 9.)) - .5) * mix(.016, .005, pud); float ring = 0.;
  for (int k = 0; k < 2; k++) { vec2 cs = vWp.xz * (1.6 + float(k)) + float(k) * 7.3, id = floor(cs), f = fract(cs) - .5; float h = hh(id), sp0 = t * (1.1 + h * .6) + h * 9., ph = fract(sp0), d = length(f + (vec2(hh(id + 3.), hh(id + 5.)) - .5) * .4);
    float w = smoothstep(.06, 0., abs(d - ph * .42)) * (1. - ph) * step(.35, hh(id + floor(sp0))); ring += w; off += normalize(f + 1e-3) * w * .012 * drops; } ring *= drops;
  vec2 uvR = gl_FragCoord.xy / res + off * vec2(1., 1.6); vec3 rf = vec3(0.); float sp = mix(.030, .006, pud);
  for (int i = 0; i < 7; i++) rf += min(texture2D(tR, uvR + vec2(0., (float(i) - 3.) / 3. * sp)).rgb, vec3(3.5)); rf /= 7.;
  vec3 vd = normalize(cameraPosition - vWp); float fr = .34 + .66 * pow(1. - max(vd.y, 0.), 2.6), am = mix(.22, .9, pud) * wet;
  outgoingLight = outgoingLight * (1. - .42 * wet) + rf * fr * am + ring * vec3(.16, .2, .32);
  #include <opaque_fragment>`,xu=!1;async function V_({canvas:i,art:t="../app/companions/",scenes:e="../art/world/",moves:n="art/",rev:s="",still:r,onFollow:o=()=>{},onCatch:a=()=>{},onRain:c=()=>{},onPlace:l=()=>{},onLamp:h=()=>{},onFilm:f=()=>{},onPower:u=()=>{}}){let d=Math.min(innerWidth,innerHeight)<600,p=new Ba({canvas:i,antialias:!1,powerPreference:"high-performance",stencil:!1}),x=P=>[0,1,2,3].map(J=>`sak-${P}-${J}`).concat("sak-"+P),g=["great","great-lit","gate","gate-lit","brazier",...x("a"),...x("b")],m=Promise.all(g.map(P=>ou(n+P+".png"+s))),_=await(await fetch(n+"moves.json"+s)).json(),[v,M,T,S,C,...U]=await Promise.all([e+"town.png",n+"foes.png"+s,n+"baba.png"+s,e+"kai.png",n+"foes-glow.png"+s,...yc.map(P=>n+P.n.toLowerCase()+".png"+s)].map(ou));p.shadowMap.enabled=!0,p.shadowMap.type=Fh,p.shadowMap.autoUpdate=!1,p.toneMapping=yi,p.outputColorSpace=cs;let E=new Rr,b=new se,F=fd(p,{samples:0,taps:d?16:24}),X=new Nn(34,1,1,1e3);E.add(b),E.fog=new Oa("#1c1a48",.011),E.background=new Rt("#17173c");let Y=ud(),j=Vn(12),G=(P,J,y=0,Q=0,lt=0,Tt=1)=>(P.position.set(J,y,Q),P.rotation.y=lt,P.scale.setScalar(Tt),b.add(P),P),$=(P,J)=>[{t:"h",y:0},{t:"h",y:P},...Array.from({length:192/J},(y,Q)=>({t:"v",x:Q*J}))],ht=["#120b12","#20131a","#36211f"];Y.night=hn(Os(192,96,{seed:21,wall:["#2a1d2a","#3c2a35","#523a42","#6b4d4c"],beam:ht,beams:$(62,32)})),Y.night2=hn(Os(192,96,{seed:4,wall:["#6d6478","#8b8092","#a99ca8","#c4b6b9"],beam:ht,beams:$(58,48)}));let it=new fe({color:"#b3262f"}),yt=new fe({color:"#1a1430"}),Mt=hn(Bs(96,96,{seed:8,cell:14,cols:["#2a2540","#4c4566","#6f6787","#9089a2","#b0a8ba"]})),[at,pt,bt,et,nt,...W]=await m,K=wd({great:at,greatLit:pt,gate:bt,gateLit:et,brazier:nt,trees:{a:W.slice(0,5),b:W.slice(5)}}),I={town:[],harbour:[],stairs:[],castle:[],top:[],forest:[]},O=Ov(v);b.add(O);for(let[P,J,y,Q,lt,Tt]of[[-34,-44,46,9,"#2c2358",3],[36,-44,46,10,"#2c2358",8],[-26,-30,30,6,"#1d1842",5],[27,-30,32,6.4,"#1d1842",9]])G(wo(y,Q,lt,Tt,{ppm:5,f:.03}),P,0,J);let V={tR:{value:null},res:{value:new zt(1,1)},wet:{value:0},t:{value:0},drops:{value:0}},L=hn(Bs(192,192,{seed:3,cell:9,cols:["#15122a","#2b2644","#443d5e","#5f5777","#7d7491"]})),D=P=>(P.onBeforeCompile=J=>{Object.assign(J.uniforms,V),J.vertexShader=J.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWp = (modelMatrix * vec4(transformed, 1.)).xyz;`),J.fragmentShader=J.fragmentShader.replace("#include <common>",`#include <common>
      varying vec3 vWp; uniform sampler2D tR; uniform vec2 res; uniform float wet, t, drops;
      float hh(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); } float nn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(hh(i),hh(i+vec2(1,0)),f.x), mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x), f.y); }`).replace("#include <opaque_fragment>",kv)},P);D(L);let z=De(new jt(74,9.4).rotateX(-Math.PI/2),L,{cast:!1});z.position.set(0,0,.3),b.add(z);let A=De(new jt(74,12).rotateX(-Math.PI/2),Mt,{cast:!1});A.position.set(0,-.02,-10),b.add(A);let ut=G(ge(74,1.4,.5,Mt),0,-1.28,5.1);for(let P=-30;P<=30;P+=3.1)G(ge(.34,.62,.34,Mt),P,.1,5.1);G(ge(62,.06,.06,Y.beam,{cast:!1}),0,.56,5.1);let st=rc(80,{deep:"#0b1030",shallow:"#16204e",crest:"#4a5da6",ppm:14});st.mesh.position.set(0,-1.05,45.2),E.add(st.mesh),st.u.fogColor.value.set("#1c1a48"),st.u.fogDensity.value=.006;let wt="town",Et=[],Qt=[],Bt={warm:Fo(["#8a2f14","#dd6a22","#ffb04a","#ffe9ac","#fffbe6"]),red:Fo(["#6d1220","#b62b2a","#ef5a35","#ffa55c","#ffe2ac"]),ice:Fo(["#1c4a86","#3f8fd0","#86d4ff","#d4f4ff","#ffffff"]),leaf:Fo(["#4a6a22","#8cb53a","#cfea6e","#f4ffb8","#ffffff"]),vio:Fo(["#3c2188","#7a4fd6","#b78cff","#e6d2ff","#ffffff"])},N=(P="warm",J=1,y=1.2)=>{let Q=new St(new jt(12*$i*J,20*$i*J).translate(0,-10*$i*J,0),new ue({map:Bt[P],alphaTest:.5,side:me,fog:!1,color:new Rt(y,y,y)}));return Q.renderOrder=2,Q},w=(P,J,y,Q={})=>{let lt={pos:P,col:new Rt(J),power:y,range:Q.range??9,seed:Et.length*2.3,halo:null,place:Q.place??wt};return Q.halo!==0&&(lt.halo=Ne(J,Q.halo??2,.5),lt.halo.position.copy(P),b.add(lt.halo)),Et.push(lt),lt},tt=(P,J,y,Q="warm",lt=1.25,Tt=9)=>{let qt=N(Q,lt);qt.position.set(P,J,y),qt.userData.sw=P*1.7,b.add(qt),Qt.push(qt),w(Zn(P,J-.35*lt,y+.35),Q==="red"?"#ff7a40":Q==="vio"?"#a87bff":"#ffb35a",Tt,{halo:1.9*lt})},ft=du(),xt=[],dt=()=>{b.add(kd(ft)),ft=du()},kt=(P,J,y={})=>{let Q=-6.4+(y.z??0),lt=Od(ft,P,Q,J,y),Tt=lt.F+.03,qt=y.k??"warm";if(G(Lo(1.6,1.98,P),lt.door,.34,Tt).position.y+=.99,G(Lo(1.9,1.2,P+3),lt.win,1.5,Tt),G(new St(new jt(1.8,.7),new fe({map:Hd(y.cloth??"#5a3fa0"),side:me,alphaTest:.5})),lt.door,2.02,Tt+.16),lt.y2)if(Math.round(Math.abs(P))%2)G(Lo(1.5,1.5,P,!0),P,lt.y2+1.12,lt.z2+.04);else for(let ke of[-.25,.25])G(Lo(1.4,1.05,P+ke*9),P+ke*lt.w2,lt.y2+1.2,lt.z2+.03);w(Zn(lt.win,1.5,Tt+.9),"#ff9d45",6,{halo:0,range:6}),tt(lt.win+1.4,2.5,Tt+.98,qt,1.3,8),tt(lt.door-1.05,2.5,Tt+.98,qt==="vio"?"warm":"vio",1.1,5),y.flag&&xt.push(pu(b,P+J/2+.1,0,lt.F+1.5,y.flag))};kt(-23.2,6.6,{low:1,cloth:"#27506e",tile:"b"}),kt(-16.2,6.2,{cloth:"#8a2f52",flag:"#5a3fa0"}),kt(-9.2,6.6,{low:1,tile:"b",flag:"#8a2f52"}),kt(10.2,6.6,{cloth:"#8a2f52",low:1,flag:"#5a3fa0"}),kt(17.3,6.4,{cloth:"#27506e",tile:"b"}),kt(24.3,6.8,{low:1}),dt();{for(let y of[-1,1])G(ge(.42,4.3,.42,it),.6+y*1.75,0,-5.2),G(ge(.62,.55,.62,yt),.6+y*1.75,0,-5.2);G(ge(5.1,.34,.36,it),.6,3.25,-5.2),G(ge(.34,.55,.3,it),.6,3.58,-5.2),G(ge(5.7,.32,.5,it),.6,4.12,-5.2),G(ge(6.2,.24,.74,yt),.6,4.42,-5.2);for(let y=0;y<9;y++)G(ge(4.2,.22*(y+1),.55,Mt),.6,0,-6.6-y*.52);for(let y of[-1,1])for(let[Q,lt]of[[-4.3,0],[-9.4,1.3]]){let Tt=new se;for(let[ke,be,Je]of[[.62,.18,0],[.28,.72,.18],[.66,.14,.9],[.8,.16,1.42],[.42,.14,1.58]]){let Yt=ge(ke,be,ke,Mt);Yt.position.y=Je,Tt.add(Yt)}let qt=new St(new Me(.42,.38,.42),new ue({color:new Rt(1.9,1.15,.5),fog:!1}));qt.position.y=1.23,Tt.add(qt),G(Tt,.6+y*2.75,lt,Q),w(Zn(.6+y*2.75,lt+1.25,Q+.55),"#ffab50",lt?5:8,{halo:1.9})}}let Pt=new Set,Ot=new fe({color:"#c9a06a",emissive:"#6a4a34",emissiveIntensity:.5}),Nt=(P,J,y,Q,lt,Tt)=>{let qt=[];for(let be=0;be<=Tt;be++){let Je=be/Tt,Yt=Fe(P,y,Je),Ke=Fe(J,Q,Je)-Math.sin(Math.PI*Je)*.75;if(qt.push(Zn(Yt,Ke,lt)),be&&be<Tt){let je=N(be%3===0?"vio":be%3===1?"warm":"red",.95,1.15);je.position.set(Yt,Ke,lt),je.userData.sw=be,Qt.push(je),b.add(je);let sn=Ne("#ff9d48",1.15,.32);sn.position.set(Yt,Ke-.25,lt+.05),b.add(sn),be%3===1&&w(Zn(Yt,Ke-.3,lt+.4),"#ff9f4c",4.5,{halo:0,range:7})}}let ke=new St(new Za(new _o(qt),48,.035,5),Ot);ke.castShadow=!0,b.add(ke);for(let[be,[Je,Yt]]of[[P,J],[y,Q]].entries()){let Ke=`${Je.toFixed(1)},${lt}`;if(Pt.has(Ke))continue;Pt.add(Ke);let je=new se,sn=(Pe,We,xn,_t,Zt,rn)=>{let on=ge(Pe,We,xn,_t);on.position.set(Zt,rn,0),je.add(on)};sn(.5,.4,.5,Mt,0,0),sn(.2,Yt+.35,.2,Y.beam,0,0),sn(1.3,.13,.15,it,0,Yt-.06),sn(.34,.12,.34,Y.beam,0,Yt+.35),sn(.14,.3,.14,it,0,Yt+.45);for(let Pe of[-1,1])sn(.07,.16,.2,Ot,Pe*.5,Yt-.08);G(je,Je,0,lt)}};for(let P of[[-15.4,4.4,-6,4.3,-2,8],[7,4.3,16.4,4.4,-2,8],[-27,4.3,-16.2,4.5,-2,8],[17.2,4.4,28,4.3,-2,8]])Nt(...P);let gt=(P,J,y,Q=1,lt=!1)=>{let Tt=K.sakura(y,Q,lt);Tt.position.set(P,0,J),b.add(Tt),I[wt].push([P,0,J,Tt.userData.crown.h,Tt.userData.crown.r]),G(ls(1.3*y,.5),P,.03,J+.1).rotation.x=-Math.PI/2};gt(-3.25,-3.7,.8,1),gt(4.35,-3.7,.8,-1);for(let[P,J,y,Q]of[[-13,-11.4,1.35,1],[-20.2,-11.6,1.4,-1],[13.8,-11.4,1.35,-1],[21,-11.8,1.4,1],[-28.6,-4,1.1,-1],[29.4,-4,1.1,1]])gt(P,J,y,Q,J<-8);for(let[P,J,y]of[[-2.6,-3.6,1],[4.3,-3.6,2],[-11.9,-3.7,3],[12.7,-3.7,4]])G(qn(Po(y),1.8,1.1),P,0,J);for(let[P,J,y]of[[-6.2,-3.4,.72],[-5.6,-3.2,.5],[11.6,-3.4,.7],[18.4,-3.3,.75]])G(Eo(y),P,0,J,y);for(let[P,J]of[[7.1,-3.5],[-13.2,-3.4],[-12.6,-3.1]])G(ac(),P,0,J);G(ge(1.9,.12,.5,Y.plank),9,.45,-3.2);for(let P of[-.75,.75])G(ge(.12,.45,.42,Y.beam),9+P,0,-3.2);for(let P of[-24,-17.8,-11.6,-5.4,.8,7,13.2,19.4]){let J=new St(new Me(.26,.26,.26),new ue({color:new Rt(1.6,.95,.4),fog:!1}));G(J,P,.85,5.1),G(ge(.42,.08,.42,Mt),P,.98,5.1),w(Zn(P,.9,5.35),"#ffa84a",6,{halo:1.5,range:6})}for(let P=-26;P<27;P+=2.3)G(qn(Do(P|0),.9,.62,{shadow:!1}),P+j(),-.02,4.72);let Ct=new se,Ht=new se;[...b.children].filter(P=>P!==O).forEach(P=>Ct.add(P)),b.add(Ct),wt="harbour";let Wt=b.children.length,Dt=Dd({G:Ht,MM:Y,cob:L,stoneM:Mt,red:it,ink:yt,machiya:kt,hang:tt,lamp:w,strings:Nt,grow:gt,P:K,old:T,moonArt:S,small:d});dt(),[...b.children].slice(Wt).forEach(P=>Ht.add(P)),b.add(Ht),wt="any";let ee=Yd(),ne=P=>pc(S,P),Ue=(P,J)=>{wt=P;let y=b.children.length,Q=new se,lt=J(Q);return[...b.children].slice(y).forEach(Tt=>Q.add(Tt)),b.add(Q),wt="any",I[P]=lt.crowns??lt.st.crowns,[Q,lt]},[q,At]=Ue("castle",P=>Sd({G:P,P:K,lamp:w,cob:L,stoneM:Mt,stoneLamp:Vs,sky:Mc(ee,{moon:ne,moonAt:[3,84],moonSize:100}),small:d})),[ct,mt]=Ue("top",P=>zd({G:P,MM:Y,P:K,sky:Mc(ee,{moon:ne,moonAt:[-58,40],moonSize:30}),hang:tt,lamp:w,red:it,ink:yt,small:d})),Lt=Mc(ee,{turn:.5,moon:ne,moonAt:[24,78],moonSize:88});b.add(Lt),p.localClippingEnabled=!0;let It=Pd({W:b,wetMat:D,stone:Mt,small:d,P:K});for(let P of It.lamps){let J=P.place==="forest"?ds:Te;Object.assign(w(Zn(0,0,0),P.col,P.power,{halo:0,range:P.range,place:P.place}),{base:Zn(P.at[0]+(J===Te?Te.px/2:0)+J.x,P.at[1],P.at[2]),o:J})}let he={town:["#1c1a48",.01,.021],forest:["#141d44",.03,.038],stairs:["#1a2050",.016,.02],harbour:["#1f1d52",.0055,.012],castle:["#1f1d52",.0035,.01],top:["#2a2460",.0042,.01]},Ze={town:[[1.5,5.3,11.6,.5,1.25,0,32],[1,6,13.4,.2,1.5,0,41]],forest:[[.7,6.3,12.6,0,.9,0,30],[.6,7.2,14.6,0,1.3,0,40]],stairs:[[-3.5,6.3,10.3,.95,.9,0,30],[-3.1,7,12.4,.5,1.1,0,40]]},Mn=[[-26,8,60,20.5,15,-6,39],[-12,9,88,22,12,-6,50]],Ae={wide:[[-17,13.5,38,16,6.4,-22,36],[-8,13,36,25,9,-30,62]],pier:[[9.6,5.5,11.6,9.1,1,.1,30],[9.4,6.4,14.4,9.1,1.25,0,39]],near:[[.6,2.1,17.5,.5,9.1,-12,52],[.2,2.4,21,.4,10.4,-12,58]],reveal:[[0,9,47,0,16.5,-20,42],[0,8,60,0,12,-20,56]],top:[[1.5,5,9,1.3,.7,-12,46],[-.3,5.4,11.4,-.4,-.9,-12,56]]},yn=11.9,$n=[2.2,4.4],Ri=[2.6,7],Or={castle:[[0,[[0,1.75,8.4,0,1.75,-4,40],[0,1.75,11.4,0,1.9,-4,48]]],[.78,[[0,1.05,5.6,0,1.5,-4,40],[0,1.05,7.4,0,1.7,-4,48]]],[2.1,[[.5,1.25,6.3,0,1.75,-6,42],[.3,1.25,8.4,0,2,-6,50]]],[3.6,[[0,2.1,8.2,0,2.9,-12,42],[0,2.3,10.8,0,3.3,-12,54]]],[5.6,[[0,2.5,3.2,0,3.1,-12,40],[0,2.7,5,0,3.4,-12,52]]],[7.2,[[5,8.5,6.5,.8,12,-30,46],[3,8.5,9,.8,12.5,-30,58]]],[8.9,[[16.5,25,3,.8,25,-37,44],[12,25,9,1,25,-37,56]]],[10.5,[[11.5,41,-8,1,38,-37,38],[8.5,41,-3,1,38,-37,50]]],[yn,[[2,39.4,-24,1.2,38.6,-37,32],[2,39.4,-22,1.2,38.6,-37,42]]]],top:[[yn,[[-1.1,2.2,9.6,-1.1,2.1,-8,40],[-1.1,2.4,11.5,-1.1,2.3,-8,52]]],[14.2,[[-.6,3.3,7.6,-.8,1.7,-12,44],[-.9,3.4,9.4,-.9,1.8,-12,56]]],[16.4,[[2.4,3.6,-3.4,.8,-9,-60,52],[.6,3.6,-3.4,0,-8,-60,64]]],[18.6,[[1,4.2,-5.4,-2,-9,-72,54],[0,4.4,-5.4,-1,-8,-72,66]]],[22.6,"end"]]},Ci=22.8,ce=null,Ws=!1,Bo=(P,J)=>{let y=Or[B]??Or.top,Q=1;for(;Q<y.length-1&&P>y[Q][0];)Q++;let lt=We=>Math.max(0,Math.min(y.length-1,We)),Tt=We=>{let xn=y[lt(We)][1];return xn===null?ce.from:xn==="end"?Ae.top[J]:xn[J]},qt=We=>y[lt(We)][0],ke=Tt(Q-1),be=Tt(Q),Je=Tt(Q-2),Yt=Tt(Q+1),Ke=qt(Q)-qt(Q-1),je=gs((P-qt(Q-1))/Ke),sn=je*je,Pe=sn*je;return ke.map((We,xn)=>{let _t=Q===1?0:(be[xn]-Je[xn])/(qt(Q)-qt(Q-2))*Ke,Zt=Q===y.length-1?0:(Yt[xn]-We)/(qt(Q+1)-qt(Q-1))*Ke;return(2*Pe-3*sn+1)*We+(Pe-2*sn+je)*_t+(3*sn-2*Pe)*be[xn]+(Pe-sn)*Zt})},Xs=[[1,4.6,19.5,0,3.1,-1,32],[.6,5.2,29.5,0,3.6,-1,45]],Ji=1,xs="",gn="wide",In=null,Ii=1,Pi=0,kr=!1,R=!1,B="town",rt=9,ot=[0,0],Z=[0,0],vt=!1,Ft=[-3.6,-2.1,-.7,1.9,3.3,4.8],$t=[3.4,5.2,7,9,12.4,14.4],Vt=P=>B==="stairs"?gc(P):0,le=[...Qt,z,A,ut,st.mesh,O];for(let P of[Ct,Ht,q,ct])xc(P,le),dd(P);let pe=P=>{P.onBeforeCompile=J=>{J.fragmentShader=J.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight = min(max(outgoingLight, diffuseColor.rgb * .16), diffuseColor.rgb * 1.25);
#include <opaque_fragment>`)}},[Jt,Se]=_.frame,Be=Object.fromEntries(_.rows.map((P,J)=>[P,J])),Oe={idle:6.5,look:3.4},bn={beam:15,winky:12,nova:11,shades:17,locked:8.5,zen:12},Re={beam:.95,winky:.74,nova:.7,shades:.98,locked:.6,zen:.82},te={winky:[9,.7],zen:[9,1.8]},Pn=17,Xt=yc.map((P,J)=>{let y=Kt(U[J]);y.repeat.set(1/8,1/_.rows.length);let Q=new se,lt=new se,Tt=qn(y,Jt*$i,Se*$i,{ay:_.foot[1]/Se});pe(Tt.material),lt.add(Tt);let qt=new St(new Me(.38,.05,.05),new fe({color:"#8f5a34"})),ke=N(P.id==="locked"?"ice":P.id==="shades"?"leaf":P.id==="zen"||P.id==="winky"?"red":"warm",.95,1.35),be=new se;be.add(qt,ke),lt.add(be),Q.add(lt),b.add(Q);let Je=ls(.75,.62);b.add(Je);let Yt=J?-13.5+J*5.4+(J>2?.4:0):-14.4,Ke=w(Zn(0,0,0),P.col,19,{halo:2.5,range:8.5}),je=J%2?-1:1;return Ke.own=J,Ke.place="any",{c:P,g:Q,body:lt,fig:Tt,n:sn=>_.n?.[sn]?.[P.n.toLowerCase()]??8,t:y,arm:be,pole:qt,L:ke,sh:Je,q:Ke,hooks:_.hooks[P.n.toLowerCase()],lx:1,ly:1,sw:0,x:Yt,x0:Yt,z:P.z,dir:je,face:je,pause:J*.7,act:0,foe:null,t0:J*1.3,step:J*.21,mood:"idle",since:0,vx:0}});function $e(P,J,y){P.t.offset.set(y%8/8,1-(Be[J]+(y>>3)+1)/_.rows.length);let Q=P.hooks[J][y];P.pole.visible=!1,P.lx=Q[0]*$i,P.ly=Q[1]*$i,P.L.position.set(P.lx,P.ly,.08)}let Di=Xd(Xt);b.add(Di.G);let nn=[[-10.7,-1.7],[-5.1,.9],[.9,-2.2],[6.2,.8],[11.9,-1.5],[ds.x+9,-1.1],[ds.x+19,-2.4]].map(([P,J],y)=>{let Q=y%3,lt=Kt(M),Tt=Kt(C);for(let Ke of[lt,Tt])Ke.repeat.set(1/12,1/3);let qt=qn(lt,80*$i,80*$i,{ay:6/80}),ke=new se;qt.material.emissiveMap=lt,qt.material.emissive.set("#8f86ff"),qt.material.emissiveIntensity=.16,pe(qt.material),ke.add(qt);let be=new St(qt.geometry,new ue({map:Tt,blending:ln,transparent:!0,depthWrite:!1,fog:!1,color:new Rt(1.1,1.1,1.1)})),Je=Ne(["#5fd0ff","#8f9cff","#ffb648"][Q],[1.5,1.1,1.7][Q],.42);be.position.z=.02,Je.position.set([.52,.55,0][Q],[.86,1,1.35][Q],.1),ke.add(be,Je),ke.position.set(P,0,J),b.add(ke);let Yt=ls(.7,.55);return b.add(Yt),{g:ke,t:lt,e:Tt,y:Q,face:1,sh:Yt,q:w(Zn(P,.9,J+.6),["#6ad4ff","#a6b2ff","#ffbe5c"][Q],3,{halo:0,range:3.4,place:y>4?"forest":"town"}),x:P,z:J,i:y,gone:0,k:1,place:y>4?"forest":"town"}}),Ge={v:0,want:0},Gt={x:Xt[0].x+1,y:0},cn=[],di=an(150,(P,J,y)=>{let Q=cn[P];if(!Q||Q.n<=0){y.a=0,y.y=-9;return}y.x=Q.x,y.y=Q.y,y.z=Q.z,y.a=Math.min(1,Q.n*1.6),y.s=.24,[y.r,y.g,y.b]=Q.c});E.add(di);let un=an(d?20:40,(P,J,y)=>{let Q=k(P,1),lt=k(P,2),Tt=k(P,3),qt=J*(.35+lt*.3)+Q*40;y.x=Gt.x+((Q*30-qt*.9)%30+30)%30-15+Math.sin(J*1.4+P)*.25,y.y=Gt.y+6-(qt*.55+Tt*6)%6.4,y.z=-4+Tt*9,y.s=.13+.08*Math.abs(Math.sin(J*2.6+P)),y.a=(1-Ge.v*.7)*(B==="forest"?.3:B==="castle"&&ce||B==="top"&&y.z>2.4?0:.8),[y.r,y.g,y.b]=k(P,5)>.5?[.92,.46,.64]:[.98,.68,.8]},{blend:Mi});E.add(un);let On=bd(d?150:320,{near:()=>{let P=E.userData.e>.01?60:B==="castle"?40:17;if(B==="forest")return[];if(B!=="stairs")return I[B].filter(Q=>Math.abs(Q[0]-Gt.x)<P);let J=Math.floor((Gt.x-Te.x)/Te.px),y=[];for(let Q=J-1;Q<J+3;Q++)for(let lt of It.S.crowns){let Tt=lt[0]+Te.x+Q*Te.px;Math.abs(Tt-Gt.x)<P&&y.push([Tt,lt[1]+Q*Te.py,lt[2],lt[3],lt[4]])}return y},amount:()=>1-Ge.v*.6,floor:(P,J)=>B==="stairs"?gc(P)+(Math.abs(J)<2?0:Yn(P-Te.x-Te.px/2,J,Te.px)):B==="harbour"?0:B==="top"?-12:0});E.add(On);let pi=hd(d?520:1100,[-17,0,-7,17,10,9],{color:"#a9bdf0",opacity:.3,speed:17,len:.62});E.add(pi);let Hr=an(d?90:170,(P,J,y)=>{let Q=J/(.42+k(P,4)*.2)+k(P,9)*7,lt=Math.floor(Q),Tt=Q%1;y.x=Gt.x+(k(lt,P,1)-.5)*26+(k(lt,P,3)-.5)*Tt*.3;let qt=B==="stairs";y.z=qt?-1.8+k(lt,P,2)*3.6:-3.8+k(lt,P,2)*8.6,y.y=(qt?Te.rise*Math.floor((y.x-Te.x)/Te.run):0)+.03+Math.sin(Tt*Math.PI)*.14,y.a=(1-Tt)*Ge.v,y.s=.13,y.r=.5,y.g=.62,y.b=.95});E.add(Hr);let vs=an(d?26:44,(P,J,y)=>{let Q=k(P,21),lt=k(P,22),Tt=k(P,23);y.x=Gt.x+((Q*30-Gt.x+Math.sin(J*.3+P)*1.2)%30+30)%30-15,y.y=.5+lt*2.6+Math.sin(J*.7+P*2)*.3,y.z=-6+Tt*8.5,y.s=.16,y.a=Math.max(0,Math.sin(J*(1+lt)+P*1.7))*1.5*(1-Ge.v),y.r=.95,y.g=1,y.b=.42});vs.visible=!1,E.add(vs);let vu=new Ka("#7f8ee0","#2c2350",1.15),Gn=new tc("#9db4ff",.95);b.add(vu,Gn,Gn.target),Gn.castShadow=!0,Gn.shadow.mapSize.setScalar(d?1024:2048),Gn.shadow.bias=-6e-4,Gn.shadow.normalBias=.05,Gn.shadow.radius=2.4,Object.assign(Gn.shadow.camera,{left:-17,right:17,top:14,bottom:-12,near:2,far:60});let zr=Array.from({length:d?6:9},()=>{let P=new Qa("#fff",0,9,1.7);return b.add(P),P}),Oo=new Sn(4,4,{type:Si}),ko=Zn(0,0,0),bc=Zn(0,0,0),qs=Zn(0,0,0),Jn=()=>r?.matches,Ho=.016,_u=1,_s=1,Ms=1,Ys=1,Zs=!1,Zd=0,Vr=0,En=0,Ui=0,zo=0,Ec=0,mi=0,Mu=!1,Gr=0;function wc(){let P=()=>{for(let Tt of[un,On,Hr,di,vs])Tt.material.uniforms.scale.value=i.height/810},J=i.parentElement.getBoundingClientRect();_s=Math.max(2,J.width),Ms=Math.max(2,J.height),Zs=_s/Ms<.9;let y=Math.min(devicePixelRatio||1,1.5)*Ys,Q=Math.round(_s*y),lt=Math.round(Ms*y);p.setPixelRatio(1),p.setSize(Q,lt,!1),F.size(Q,lt),Oo.setSize(Q>>1,lt>>1),V.res.value.set(Q,lt),X.aspect=_s/Ms,P()}function $d(P,J,y){J.gone=y,mi=1;let Q=new Rt(P.c.col);for(let lt=0;lt<60;lt++)cn.unshift({x:J.x+(j()-.5)*.8,y:Vt(J.x)+.2+j()*1.35,z:J.z+.1,vx:P.dir*(.4+j()*1.8),vy:.2+j()*1.2,n:.5+j()*.7,c:j()>.5?[Q.r*1.3,Q.g*1.3,Q.b*1.3]:[.32,.22,.75]});cn.length=Math.min(cn.length,150),a(P.c,B)}function yu(P,J){for(let y=0;y<16+14*J;y++)cn.unshift({x:P.x+(j()-.5)*1.1,y:Vt(P.x)+.05,z:P.z+.15,vx:(j()-.5)*4.6*J**.5,vy:.3+j()*1.1*J,n:.35+j()*.5,c:j()>.5?[.62,.5,.42]:[.38,.32,.5]});cn.length=Math.min(cn.length,150)}function Jd(P,J){if(B==="stairs"){P.act=3,P.since=0,P.hit=0;return}let y=nn.filter(Q=>Q.place===B&&!Q.gone&&Q.k>.9&&!Xt.some(lt=>lt.foe===Q)&&Math.abs(Q.x-P.x)<5.5).sort((Q,lt)=>Math.abs(Q.x-P.x)-Math.abs(lt.x-P.x))[0];y||(y=nn.filter(Q=>Q.place===B&&!Xt.some(lt=>lt.foe===Q)).sort((Q,lt)=>Math.abs(lt.x-P.x)-Math.abs(Q.x-P.x))[0],y.x=P.x+P.dir*3.6,y.z=.1,y.gone=0,y.k=1),P.turn=P.look=0,P.dir=Math.sign(y.x-P.x)||1,P.act=1,P.foe=y,y.seen=J}let Vo=()=>B==="harbour"||B==="castle"||B==="top",bu=()=>B==="castle"?Bn:B==="top"?An:Ye,Ki=0;function Kd(P,J){Ki=Math.max(0,Ki-J);for(let y of Xt){let Q=Xt[En]===y,lt=!Go&&(B==="town"&&!R||Q||vt);if(y.g.visible!==lt&&(y.g.visible=y.sh.visible=lt),lt||(y.q.off=!0),!lt){y.q.halo.visible=!1;continue}let Tt=0;y.since+=J;let qt=ce&&Q?B==="castle"?gs((ce.t-Ri[0])/(Ri[1]-Ri[0])):B==="top"?gs((ce.t-yn)/2.1):0:0,ke=qt>0&&(B==="castle"||qt<1);if(qt>0){let Pe=B==="castle"?qt*(.55+.45*qt):1-(1-qt)**1.7;if(y.act=0,B==="castle"){let We=ce.t-Ri[0],xn=We-.3*(1-Math.exp(-We/.3));y.gone=xn*2.75,y.z=Io[1]-y.gone,y.x=Bn}else y.z=Fe(5.4,Uo[1],Pe),y.gone=5.4-y.z}let be=Pe=>{y.mood!==Pe&&(y.mood=Pe,y.since=0)};if(!y.act&&y.want>0&&(y.want--,Jd(y,P)),y.act===1){let Pe=y.foe,We=Pe.x-y.dir*1.25-y.x;Math.abs(We)<.06?(y.act=2,y.since=0):(Tt=Math.sign(We)*Math.min(Math.abs(We)/Math.max(J,.001),4.2),y.z+=(Pe.z-y.z)*Math.min(1,J*5))}else if(y.act===2)y.since>8/Pn&&!y.foe.gone&&$d(y,y.foe,P),y.since>16/Pn&&(y.act=3,y.foe=null,y.since=0);else if(y.act===3){let Pe=te[y.c.id];Pe&&!y.hit&&y.since*bn[y.c.id]>=Pe[0]&&(y.hit=1,mi=Math.max(mi,Pe[1]),yu(y,Pe[1])),y.since>16/bn[y.c.id]&&(y.act=0,y.pause=vt?1+j()*3:.5,y.hit=0,be("idle"))}else if(y.act===4)y.since>en&&!y.hit&&(y.hit=1,mi=Math.max(mi,1.8),yu(y,1.6),u(y.c,1)),y.since>ms&&(y.act=0,y.pause=.6,y.hit=0,be("idle"));else{vt&&y.pause<=0&&!Jn()&&(y.act=3,y.since=0,y.hit=0,y.pause=1.2+j()*3.4,y.dir=B==="harbour"?1:Math.sign(.6-y.x)||1);let Pe=vt?null:nn.find(We=>We.place===B&&!We.gone&&We.k>.9&&!Xt.some(xn=>xn.foe===We)&&Math.abs(We.x-y.x)<3.1&&Math.sign(We.x-y.x)===y.dir);Pe&&y.pause<=0&&!Jn()?(y.act=1,y.foe=Pe,Pe.seen=P):y.pause>0?(y.pause-=J,y.pause<=0&&(y.look=0,y.turn&&(y.dir*=-1,y.turn=0))):Vo()?y.dir=1:!Jn()&&B==="stairs"?Tt=.82:!Jn()&&B==="forest"?(Tt=Re[y.c.id]*1.08,rt-=J,rt<0&&(rt=9+j()*5,y.pause=2.35,y.look=1,Tt=0,be("look")),y.z+=(Br(y.x-ds.x)+.1-y.z)*Math.min(1,J*1.6)):Jn()||(Tt=y.dir*Re[y.c.id],R&&(rt-=J),(y.x-(R?0:y.x0))*y.dir>(R?14:1.7)?(y.pause=2.35,y.turn=1,Tt=0,be("look")):R&&rt<0&&(rt=8+j()*5,y.pause=2.35,y.look=1,Tt=0,be("look")),y.z+=(y.c.z-y.z)*J)}y.vx+=(Tt-y.vx)*Math.min(1,J*9),y.act!==2&&y.act!==4&&(y.x+=(Math.abs(Tt)<.01&&Math.abs(y.vx)<.08?0:y.vx)*J);let Je=Math.abs(y.vx),Yt=y.act===1&&Je>1.7;if(y.step+=Je*J/(Yt?1.78:_.stride[y.c.n.toLowerCase()]),ke)$e(y,"away",Math.floor(y.gone/2.05*8)%8);else if(ce&&Q&&B==="castle"&&ce.t>Ri[0]-.3)$e(y,"turn",ce.t>Ri[0]-.1?3:2);else if(y.act===2)$e(y,"attack",Math.min(15,Math.floor(y.since*Pn)));else if(y.act===4)$e(y,"power",Gd(y.since));else if(y.act===3)$e(y,"jump",Math.min(15,Math.floor(y.since*bn[y.c.id])));else if(B==="stairs"){let Pe=(y.x-Te.x)/(2*Te.run);$e(y,"climb",Math.floor((Pe-Math.floor(Pe))*y.n("climb")))}else Je>.12?$e(y,Yt?"run":"walk",Math.floor((y.step%1+1)%1*(Yt?8:y.n("walk")))):Ki>0&&y===Xt[En]?$e(y,"turn",Ki>3.7?2:Ki>3.45?3:Ki>.5?4:Ki>.25?3:2):B==="top"&&!vt?$e(y,"turn",4):xu&&y===Xt[En]?$e(y,"talk",Math.floor(P*6)%8):(y.turn||y.look)&&y.pause>0?$e(y,"look",Math.min(7,Math.floor((2.35-y.pause)*Oe.look))):$e(y,"idle",Math.floor((P+y.t0)*Oe.idle)%8);y.face+=(y.dir-y.face)*Math.min(1,J*13);let Ke=B!=="harbour"||kr||vt;y.L.visible=!0,y.L.material.color.setScalar(Ke?1.35:.22),y.q.off=!Ke,y.body.scale.x=Math.abs(y.face)<.18?.18*Math.sign(y.dir):y.face;let je=Vt(y.x),sn=B==="stairs"?.06:0;y.gy=je,y.g.position.set(y.x,je+sn+0,y.z),y.body.rotation.z=0,y.sh.position.set(y.x,je+(B==="stairs"?.1:.035),y.z+.05),y.sh.visible=B!=="stairs",y.sw+=(-y.vx*y.dir*.16+Math.sin(P*2.3+y.t0)*.07+(Je>.12?Math.sin(y.step*Math.PI*4)*.13:0)-y.sw)*Math.min(1,J*7),y.L.rotation.z=y.sw,y.q.pos.x+=(y.x+y.dir*y.lx-y.q.pos.x)*Math.min(1,J*16),y.q.pos.y=je+y.ly-.32,y.q.pos.z=y.z+.55,Math.abs(y.q.pos.x-y.x)>3&&(y.q.pos.x=y.x),y.q.halo.position.set(y.x+y.face*y.lx,je+y.ly-.34,y.z+.12),y.q.halo.visible=Ke}{let y=Xt.find(Q=>Q.act===4&&Q.g.visible)||Xt.find(Q=>Q.act===2&&Q.g.visible&&Q.since>6/Pn&&Q.since<13/Pn);Di.draw(y,y&&(y.act===4?"power":"attack"),y&&(y.act===4?y.since:(y.since*Pn-6)/7),P,y&&y.gy)}for(let y of nn){if(y.place!==B||vt||Go){y.g.visible=y.sh.visible=!1,y.q.off=!0;continue}if(B==="forest")(y.gone&&P>y.gone+2.5||y.x<Gt.x-13)&&(y.x=Math.max(Gt.x+12,...nn.filter(lt=>lt!==y&&lt.place==="forest").map(lt=>lt.x+7))+j()*6,y.z=j()>.5?-1.05:-.5,y.gone=0,y.k=1,y.seen=0);else if(y.gone&&P>y.gone+5){let lt=Tt=>Math.min(...Xt.filter(qt=>qt.g.visible).map(qt=>Math.abs(qt.x-Tt)),...nn.filter(qt=>qt!==y&&!qt.gone&&qt.place==="town").map(qt=>Math.abs(qt.x-Tt)));y.x=[-11.5,-6.4,-1.2,3.8,8.9,14].sort((Tt,qt)=>lt(qt)-lt(Tt))[0]+(j()-.5),y.z=[-1.9,.9,-.6][Math.floor(j()*3)],y.gone=0,y.k=0,y.seen=0}y.k=y.gone?0:Math.min(1,y.k+J*.8),y.g.visible=y.sh.visible=!y.gone;let Q=y.seen&&!y.gone&&P-y.seen<2?Math.sin(P*46)*.035:0;y.g.position.set(y.x+Q,(1-y.k)*-1.7,y.z),y.sh.position.set(y.x,.03,y.z+.05);{let lt=y.seen&&!y.gone,Tt=lt?8+Math.floor(P*9)%4:Math.floor(P*6+y.i*2.7)%8,qt=Xt[En];(lt||y.gone===0&&Math.abs(qt.x-y.x)>1)&&(y.face=lt?Math.sign(qt.x-y.x)||1:y.i%2?-1:1),y.g.scale.x=y.face;for(let ke of[y.t,y.e])ke.offset.set(Tt/12,1-(y.y+1)/3)}y.q.pos.set(y.x+y.face*.5,.9,y.z+.6),y.q.off=!!y.gone||y.k<.8}for(let y of cn)y.n-=J,y.x+=y.vx*J,y.y+=y.vy*J,y.vx*=1-J*1.4}let Sc=[z,A,ut,st.mesh,pi,Hr,un,On,di,vs,...It.noMirror];function jd(){let P=Sc.map(y=>y.visible),J=Gn.shadow.intensity;Sc.forEach(y=>{y.visible=!1}),b.scale.y=-1,Gn.shadow.intensity=0,V.tR.value=null,p.shadowMap.needsUpdate=!1,p.setRenderTarget(Oo),p.clear(),p.render(E,X),b.scale.y=1,b.updateMatrixWorld(!0),Gn.shadow.intensity=J,Sc.forEach((y,Q)=>{y.visible=P[Q]}),V.tR.value=Oo.texture}let Wr=null,si=0,Go=/[?&]bare\b/.test(location.search),Tc=Vo,Qd=()=>Tc()&&si<.3&&!(ce&&(B==="castle"?ce.t<6.4:ce.t<15))&&(ce||gn!=="pier"&&gn!=="near"&&gn!=="top");function Eu(P){let J=Vr?(P-Vr)/1e3:.016,y=Math.min(.1,J),Q=Zd+=y,lt=Xt[En],Tt=Jn();Vr=P,ce&&B==="castle"&&ce.t>=yn&&tp();{let _t=ce?ce.t:99;if(At.st.film=!!ce,ce&&B==="castle"){let Zt=gs((_t-$n[0])/($n[1]-$n[0]));At.st.door=Zt*Zt*(3-2*Zt)}mt.st.lv=gs((_t-13.6)/4.2),ce&&_t<15.2&&(mt.st.fire=0)}Ge.v=Tt?Ge.want:Ge.v+gs(Ge.want-Ge.v,-y*.5,y*.3),Gr=Tt?Ge.want:gs(Gr+(Ge.want?y*.4:-y*.5)),Kd(Q,Tt?0:y),Gt.x+=((Tc()?B==="harbour"?Ye+8.4:bu():vt?.6:lt.x+lt.dir*.9)-Gt.x)*(Tt?1:1-Math.exp(-y*1.7)),mi=Math.max(0,mi-y*4),Gt.y+=(Vt(Gt.x)-Gt.y)*(Tt||Math.abs(Vt(Gt.x)-Gt.y)>4?1:1-Math.exp(-y*6));let qt=Zs?1:0,ke=Vo(),be=ke?Ae[gn][qt]:(vt?Xs:Ze[B])[qt],Je=ke?0:Gt.y,Yt={p:[be[0],be[1]+Je,be[2]],l:[be[3],be[4]+Je,be[5]],fov:be[6]},Ke=B!=="town",je=()=>(j()-.5)*.07*mi;if(B==="stairs"&&Pi>0){!Tt&&!Ws&&(Pi=Math.max(0,Pi-Math.min(.12,J)/3.7));let _t=gs(Pi/.84),Zt=Tt?0:_t*_t*(3-2*_t),rn=Mn[qt];Yt.p=Yt.p.map((on,fn)=>Fe(on,rn[fn]+(fn===1?Gt.y:0),Zt)),Yt.l=Yt.l.map((on,fn)=>Fe(on,rn[3+fn]+(fn===1?Gt.y:0),Zt)),Yt.fov=Fe(Yt.fov,rn[6],Zt),E.userData.e=Zt}else E.userData.e=0;if(ke&&In){Ii=Math.min(1,Ii+y/(B==="castle"?4:2.3));let _t=Ii*Ii*(3-2*Ii);Yt.p=Yt.p.map((Zt,rn)=>Fe(In[rn],Zt,_t)),Yt.l=Yt.l.map((Zt,rn)=>Fe(In[3+rn],Zt,_t)),Yt.fov=Fe(In[6],Yt.fov,_t),Ii>=1&&(In=null)}let sn=ke?bu():Gt.x;if(ce){Ws||(ce.t+=y);let _t=Bo(ce.t,qt);Yt.p=_t.slice(0,3),Yt.l=_t.slice(3,6),Yt.fov=_t[6],ce.t>=Ci&&(ce=null,In=null,f(!1))}if(Wr&&(Yt.p=Wr.slice(0,3),Yt.l=Wr.slice(3,6),Yt.fov=Wr[6]),Yt.now=[...Yt.p,...Yt.l,Yt.fov],E.userData.now=Yt.now,!Tt&&!ce?(si+=((lt.act===4&&lt.since<ms-.35&&!vt?1:0)-si)*(1-Math.exp(-y*(lt.act===4?5.5:2.6))),si<.002&&(si=0)):si=0,si){let _t=lt.act===4?lt.since:ms,Zt=_t<en?_t/en:1+Math.min(.5,(_t-en)*.3),rn=si*si*(3-2*si),on=lt.x-sn,fn=Vt(lt.x),kn=Zs?11.6:9.2,$s=[on+Math.sin(_t*1.1)*.5,fn+1.7-Zt*.45,lt.z+kn-Zt*1.8,on,fn+1.75,lt.z-3,Zs?46:38];Yt.p=Yt.p.map((Rc,Cc)=>Fe(Rc,$s[Cc],rn)),Yt.l=Yt.l.map((Rc,Cc)=>Fe(Rc,$s[3+Cc],rn)),Yt.fov=Fe(Yt.fov,$s[6],rn)}let Pe=ce?.04:.25*(1-si);ko.set(sn+Yt.p[0]+Math.sin(Q*.23)*Pe,Yt.p[1]+Math.sin(Q*.31)*.08,Yt.p[2]),bc.set(sn+Yt.l[0]+je(),Yt.l[1]+je(),Yt.l[2]);let We=Tt?1:1-Math.exp(-y*3.2);ot[0]+=(Z[0]-ot[0])*We,ot[1]+=(Z[1]-ot[1])*We,X.fov=Yt.fov,X.position.copy(ko),X.lookAt(bc),X.setViewOffset(_s,Ms,-ot[0]*_s,ot[1]*Ms,_s,Ms),X.updateMatrixWorld(),X.getWorldDirection(qs);{let _t=Math.atan2(-qs.x,-qs.z),Zt=Math.cos(_t),rn=Math.sin(_t);E.userData.yaw=_t;let on=B==="harbour"&&gn==="wide"?1.55:B==="castle"&&gn==="reveal"&&!ce?1.35:1;Ji=Tt||Math.abs(on-Ji)<.01||xs!==B?on:Ji+(on-Ji)*(1-Math.exp(-y*2.6)),xs=B;let fn=Ji;Dt.big(fn);for(let kn of Xt){kn.g.rotation.y=_t,kn.g.scale.setScalar(fn);let $s=kn.face*kn.lx*fn;fn>1&&(kn.q.halo.position.y=kn.gy+(kn.ly-.34)*fn),kn.q.halo.position.x=kn.x+$s*Zt+.12*rn,kn.q.halo.position.z=kn.z-$s*rn+.12*Zt}for(let kn of nn)kn.g.rotation.y=_t}O.position.x=Ke?Gt.x-5:-4.4+Gt.x*.9,O.position.y=O.userData.y+Gt.y,O.position.z=-60,O.scale.setScalar(1),O.material.color.setScalar(Fe(1.12,.72,Ge.v)),E.fog.color.set(he[B][0]),E.fog.density=Fe(he[B][1],he[B][2],Ge.v),vu.intensity=Fe(.82,.7,Ge.v)*(B==="castle"?1.35:B==="forest"?1.75:B==="stairs"?1.35:1),Gn.position.set(Gt.x-9,17+Gt.y,13),Gn.target.position.set(Gt.x,Gt.y,-1),Gn.intensity=Fe(.85,.5,Ge.v)*(B==="forest"||B==="stairs"?1.5:1);for(let _t of Qt)_t.rotation.z=Math.sin(Q*1.5+_t.userData.sw)*Fe(.05,.13,Ge.v);su.value=Tt?0:Q;{let _t=E.userData.e,Zt=B==="stairs"&&_t>.01;It.S.summit.visible=Zt,It.S.clip.constant=Zt?Te.x+33.2:1e6,Lt.visible=B==="stairs",Lt.visible&&Lt.userData.follow(X,Fe(16,5,_t)),Zt&&(E.fog.density*=Fe(1,.3,_t)),On.userData.big=un.material.uniforms.scale.value=i.height/810,On.material.uniforms.scale.value=i.height/810*(1+_t*1.5+(B==="castle"&&gn==="reveal"?.7:0))}O.visible=B==="town"||B==="forest",B==="harbour"?Dt.update(Q,Tt?0:y,X,Et.filter(_t=>_t.place==="harbour").slice(0,3)):B==="castle"?At.update(Q,Tt?0:y,X):B==="top"&&(mt.st.scale=i.height/810,mt.update(Q,X,Tt?0:y)),X.getWorldDirection(qs);{let _t=E.userData.e,Zt=Qd();Object.assign(F.lens,{focus:Zt?46:Fe(Math.max(3,Zn(lt.x,Gt.y+1,lt.z).sub(ko).dot(qs)),74,_t),aper:Zt?40:B==="top"?26:B==="castle"?30:Fe(105,34,_t),maxCoc:9,tilt:Zt?1.2:B==="top"||B==="castle"?1.4:Fe(6,1.2,_t),tiltC:(Zs?.42:.4)+ot[1],tiltW:Fe(.17,.4,_t)})}if(Object.assign(F.look,{bloom:.42,expo:1.2+(ce?2.6*Math.exp(-Math.abs(ce.t-yn)*(ce.t<yn?5:2.4)):0),vig:.6,sat:1.1}),Ke&&!Tc()){let _t=B==="forest"?ds:Te,Zt=B==="forest"?It.F:It.S,rn=Math.round((Gt.x-_t.x-(B==="stairs"?_t.px/2:0))/_t.px);Zt.tiles.forEach((on,fn)=>on.position.set(_t.x+(B==="stairs"?_t.px/2:0)+(rn+fn-1)*_t.px,(rn+fn-1)*_t.py,0));for(let on of Et)if(on.base&&on.o===_t){let fn=Math.round((Gt.x-on.base.x)/_t.px);on.pos.set(on.base.x+fn*_t.px,on.base.y+fn*_t.py,on.base.z)}}for(let _t of Et){if(_t.f=Tt?1:ks(Q*.6,_t.seed),_t.own!==void 0){let Zt=Xt[_t.own],rn=Zt.act===4?Zt.since<en?1+Zt.since*1.4:1+3.4*Math.exp(-(Zt.since-en)*2.2):1;_t.f*=rn,_t.col.set(Zt.act===4&&Zt.since>.12&&Zt.since<ms-.3?Wd[Zt.c.id]:Zt.c.col)}_t.halo&&_t.own===void 0&&(_t.halo.material.opacity=_t.f*.8),_t.score=_t.off||_t.place!=="any"&&_t.place!==B?0:_t.power*(_t.own===En?60:_t.own!==void 0?3:1)/(6+(_t.pos.x-Gt.x)**2+(_t.pos.z-.5)**2*.5)}let xn=Et.filter(_t=>_t.score>0).sort((_t,Zt)=>Zt.score-_t.score).slice(0,zr.length);for(let _t of zr){let Zt=_t.userData.q;Zt&&!xn.includes(Zt)&&(_t.userData.k-=y*4,_t.userData.k<=0&&(_t.userData.q=null))}for(let _t of xn)if(!zr.some(Zt=>Zt.userData.q===_t)){let Zt=zr.find(rn=>!rn.userData.q);Zt&&(Zt.userData.q=_t,Zt.userData.k=0)}for(let _t of zr){let Zt=_t.userData.q;if(!Zt){_t.intensity=0;continue}xn.includes(Zt)&&(_t.userData.k=Math.min(1,_t.userData.k+y*3)),_t.position.copy(Zt.pos),_t.color.copy(Zt.col),_t.distance=Zt.range,_t.intensity=Zt.off?0:Zt.power*Zt.f*_t.userData.k}st.u.t.value=Q,st.u.camPos.value.copy(ko),st.setLights(xn.slice(0,7).map(_t=>({p:_t.pos,c:_t.col,i:Math.min(1,_t.power*.07)}))),un.userData.update(Q),On.userData.update(Q,B),di.userData.update(Q),pi.visible=Hr.visible=Ge.v>.02,pi.position.set(Gt.x,Gt.y-1.5,0),vs.visible=B==="forest",vs.visible&&vs.userData.update(Q),pi.material.opacity=.34*Ge.v,pi.visible&&(pi.userData.update(Tt?3:Q,[-3.2,0]),Hr.userData.update(Q)),V.t.value=Q,V.wet.value=Gr,V.drops.value=Ge.v,Gr>.02&&(B==="town"||B==="forest")?jd():V.tR.value=Oo.texture,p.shadowMap.needsUpdate=Ui<3||Ui%2===0,F.render(E,X,qs.set(Math.round(bc.x/14)*14,0,-6)),Ui++,Ui>60&&Ui<1500&&!i.dataset.fixed&&(J<.25&&(Ho+=(J-Ho)*.06),zo=Math.max(0,zo+(J>.021&&J<.25?1:-.5)),zo>45&&Ys>.75&&(Ys<1&&Ho>_u*.94?(Ys=1,i.dataset.fixed=1):(_u=Ho,Ys*=.88),zo=0,wc())),Ui===2&&(document.documentElement.dataset.world="ready")}O.userData.y=O.position.y,It.F.visible=It.S.visible=Ht.visible=q.visible=ct.visible=Lt.visible=!1;function tp(){let P=ce;ce=null,Ac("top"),ce=P,In=null,Xt[En].z=5.4}function Ac(P,J=!1){let y=Xt[En];vt=J,B=P,Ct.visible=st.mesh.visible=P==="town",Ht.visible=P==="harbour",q.visible=P==="castle",ct.visible=P==="top",ce&&(ce=null,f(!1)),P==="top"?gn="top":P==="castle"?gn!=="reveal"&&(gn="near"):P==="harbour"&&gn!=="pier"&&(gn="wide"),Pi=P==="stairs"&&!Jn()?1:0,In=null,It.F.visible=P==="forest",It.S.visible=P==="stairs",cn.length=0,rt=7;for(let Q of Xt)Q.act=0,Q.foe=null,Q.pause=0,Q.turn=Q.look=0,Q.want=0,Q.x=R&&!vt&&P==="town"?-9:vt?P==="harbour"?Ye+$t[Xt.indexOf(Q)]:Ft[Xt.indexOf(Q)]:Q.x0,vt&&(Q.dir=Q.face=P==="harbour"?1:Math.sign(.6-Q.x),Q.pause=.4+j()*2),Q.z=vt&&P==="harbour"?.3+Xt.indexOf(Q)%2*.7:Q.c.z,Q.vx=0;if(P!=="town"&&!vt){y.x=P==="top"?Uo[0]:P==="castle"?Io[0]:P==="harbour"?hu[0]:P==="forest"?ds.x:Te.x+10*Te.run,y.z=P==="top"?Uo[1]:P==="castle"?Io[1]:P==="harbour"?hu[1]:P==="forest"?Br(0)+.1:.15,y.dir=y.face=1,P==="stairs"&&!Jn()&&(y.vx=.82);let Q=0;for(let lt of nn)lt.place===P&&(lt.x=y.x+9+Q++*11,lt.gone=0,lt.k=1,lt.seen=0)}Gt.x=P==="top"?An:P==="castle"?Bn:P==="harbour"?Ye+8.4:vt?.6:y.x+y.dir*.9,Gt.y=Vt(Gt.x),Ui=Math.min(Ui,2),l(P)}try{await p.compileAsync(E,X)}catch{}xu=!1;let wu=!1;un.visible=!Go;let Su=P=>{Mu||(!document.hidden&&!wu&&Eu(P),Ec=requestAnimationFrame(Su))};return wc(),new ResizeObserver(wc).observe(i.parentElement),Ec=requestAnimationFrame(Su),o(yc[0]),{port(P,J){P!==gn&&(Vo()&&!J&&!Jn()&&E.userData.now?(In=E.userData.now,Ii=0):In=null,gn=P,Dt.say("idle"))},freeze(P){wu=P},step(P=.05){for(let J=Math.max(1,Math.round(P/.04));J--;)Vr=1,Eu(1+P*1e3/Math.max(1,Math.round(P/.04)));Vr=0},scene:E,lens(P){Wr=P},bare(P){Go=P,un.visible=!P},alone(P){R=P},chat(P){xu=!!P},fire(P,J){if(P&&!At.st.want&&!J){mi=.5;let y=Xt[En];y.act=3,y.since=0,y.hit=1}At.light(P,J)},cine(){if(Jn()||B!=="castle")return this.fire(!0,!0),gn="reveal",In=null,f(!1),!1;this.power();{let P=Xt[En];P.x=Bn,P.z=Io[1],P.vx=0,P.dir=P.face=1}return At.light(!1,!0),At.light(!0),ce={t:0,from:E.userData.now??Ae.near[Zs?1:0]},In=null,f(!0),!0},skip(){ce&&(At.light(!0,!0),ce=null,B!=="top"&&Ac("top"),In=null,Xt[En].z=Uo[1],f(!1))},get filming(){return!!ce},hold(P){Ws=P,P&&B==="stairs"&&(Pi=1)},seek(P){ce&&(ce.t=P,At.st.age=P,At.st.k=Math.min(1,P),mt.st.fire=Math.max(0,P-15.2))},light(P,J){Dt.light(P,J)},old(P){Dt.say(P)},gaze(P=4){Ki=P},take(P=!0){if(kr!==P&&(kr=P,P)){let J=Xt[En];mi=.25;for(let y=0;y<26;y++)cn.unshift({x:J.x+J.lx,y:J.ly-.3,z:J.z+.2,vx:(j()-.5)*2.4,vy:j()*2,n:.4+j()*.5,c:[1.6,1.1,.45]});Dt.say("wave"),h()}},frame(P,J,y){Z=[P,J],y&&(ot=[P,J])},hunt(){let P=Xt[En];Jn()||(P.want=Math.min(4,(P.want||0)+1))},go:Ac,follow(P){let J=Xt[En],y=Xt[P];En=P,(B!=="town"||R)&&J!==y&&(Object.assign(y,{x:J.x,z:J.z,dir:1,face:1,vx:J.vx,act:0,foe:null,pause:0,turn:0,look:0}),J.act=0,J.foe=null),o(yc[P])},jump(P=En){let J=Xt[P];J.act===1||J.act===2||Jn()||(J.act=3,J.since=0,J.hit=0)},power(P=En){let J=Xt[P];return Jn()||!J.g.visible&&!R?!1:(Object.assign(J,{act:4,since:0,hit:0,foe:null,turn:0,look:0,vx:0}),u(J.c,0),!0)},rain(P){Ge.want=P?1:0,c(!!P)},stop(){Mu=!0,cancelAnimationFrame(Ec)},get state(){return{place:B,port:gn,far:+Pi.toFixed(2),lh:+Dt.st.lit.toFixed(2),fire:+At.st.k.toFixed(2),view:[+Gt.x.toFixed(1),+Gt.y.toFixed(1)],calls:p.info.render.calls,follow:En,rain:+Ge.v.toFixed(2),wet:+Gr.toFixed(2),frames:Ui,dpr:+Ys.toFixed(2),x:Xt.map(P=>+P.x.toFixed(1)),gone:nn.filter(P=>P.gone).length,moods:Xt.map(P=>P.act?["","run","attack","cheer","power"][P.act]:Math.abs(P.vx)>.12?"walk":P.turn?"look":"idle").join()}}}}export{yc as CAST,V_ as createNight};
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
