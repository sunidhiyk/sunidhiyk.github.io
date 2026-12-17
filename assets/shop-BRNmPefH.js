import{U as kt,c as Ca,N as Yt,S as _i,C as lt,R as Pa,e as ft,w as nt,V as Lt,l as Ci,M as yt,F as La,a as Gr,W as Pi,b as Wt,d as ut,L as an,H as $t,D as qt,B as wt,f as Pn,g as We,p as wa,h as Li,i as Da,j as Ua,A as Mn,O as Ia,k as Na,m as ya,n as Oa,o as Fa,q as Ba,r as Ga,s as Ha,t as Va,u as ka,v as Wa,x as za,y as Xa,z as qa,Z as Ya,E as Ka,G as li,I as $a,J as Zn,K as Ot,P as Fn,Q as Za,T as on,X as Qa,Y as Ja,_ as Hr,$ as ja,a0 as Vr,a1 as eo,a2 as kr,a3 as to,a4 as no,a5 as io,a6 as pn,a7 as Rt,a8 as gi,a9 as vi,aa as Ft,ab as Hn,ac as ro,ad as un,ae as Rn,af as hn,ag as Ln,ah as Jt,ai as wn,aj as Wr,ak as ln,al as wi,am as ao,an as oo,ao as sn,ap as mn,aq as st,ar as so,as as Vn,at as lo,au as Qn,av as jt,aw as co,ax as fo,ay as uo,az as dn,aA as Qe,aB as po,aC as zr,aD as Xr,aE as qr,aF as Xn,aG as Yr,aH as Kr,aI as ho,aJ as mo,aK as _o,aL as go,aM as vo,aN as So,aO as Eo,aP as Mo,aQ as Di,aR as xo,aS as kn,aT as To,aU as Ui,aV as Ii,aW as ci,aX as Ao,aY as Ni,aZ as Ro,a_ as _n,a$ as fi,b0 as Si,b1 as $r,b2 as Zr,b3 as di,b4 as Qr,b5 as bo,b6 as Co,b7 as Po,b8 as Lo,b9 as Jr,ba as wo,bb as Do,bc as Uo,bd as Jn,be as jn,bf as ei,bg as ti,bh as yi,bi as Oi,bj as Fi,bk as Bi,bl as Gi,bm as Hi,bn as Vi,bo as ki,bp as Wi,bq as ui,br as zi,bs as Xi,bt as qi,bu as Yi,bv as Ki,bw as $i,bx as Zi,by as Qi,bz as Ji,bA as ji,bB as er,bC as tr,bD as nr,bE as ir,bF as rr,bG as ar,bH as or,bI as sr,bJ as lr,bK as cr,bL as pi,bM as fr,bN as jr,bO as dr,bP as ea,bQ as Io,bR as No,bS as ur,bT as Pt,bU as yo,bV as ta,bW as na,bX as ia,bY as ra,bZ as aa,b_ as oa,b$ as sa,c0 as ni,c1 as ii,c2 as la,c3 as qn,c4 as Dn,c5 as Oo,c6 as Fo,c7 as Bo,c8 as Go,c9 as Ho,ca as Vo,cb as ko,cc as Wo,cd as zo,ce as Xo,cf as bn,cg as qo,ch as Yo,ci as ca,cj as hi,ck as fa,cl as Ko,cm as $o,cn as Zo,co as Qo,cp as fn,cq as Jo,cr as jo,cs as es,ct as ts,cu as ns,cv as is,cw as rs,cx as as,cy as os,cz as ss}from"./three-core-ejLU5F2j.js";import{f as ls,p as _t,a as cs,c as fs,e as mt,i as Wn,b as ds}from"./index-CURibLJA.js";/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function da(){let e=null,n=!1,t=null,i=null;function l(a,d){i=e.requestAnimationFrame(l),t(a,d)}return{start:function(){n!==!0&&t!==null&&e!==null&&(i=e.requestAnimationFrame(l),n=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(i),n=!1},setAnimationLoop:function(a){t=a},setContext:function(a){e=a}}}function us(e){const n=new WeakMap;function t(M,N){const p=M.array,w=M.usage,L=p.byteLength,g=e.createBuffer();e.bindBuffer(N,g),e.bufferData(N,p,w),M.onUploadCallback();let E;if(p instanceof Float32Array)E=e.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)E=e.HALF_FLOAT;else if(p instanceof Uint16Array)M.isFloat16BufferAttribute?E=e.HALF_FLOAT:E=e.UNSIGNED_SHORT;else if(p instanceof Int16Array)E=e.SHORT;else if(p instanceof Uint32Array)E=e.UNSIGNED_INT;else if(p instanceof Int32Array)E=e.INT;else if(p instanceof Int8Array)E=e.BYTE;else if(p instanceof Uint8Array)E=e.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)E=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:g,type:E,bytesPerElement:p.BYTES_PER_ELEMENT,version:M.version,size:L}}function i(M,N,p){const w=N.array,L=N.updateRanges;if(e.bindBuffer(p,M),L.length===0)e.bufferSubData(p,0,w);else{L.sort((E,R)=>E.start-R.start);let g=0;for(let E=1;E<L.length;E++){const R=L[g],y=L[E];y.start<=R.start+R.count+1?R.count=Math.max(R.count,y.start+y.count-R.start):(++g,L[g]=y)}L.length=g+1;for(let E=0,R=L.length;E<R;E++){const y=L[E];e.bufferSubData(p,y.start*w.BYTES_PER_ELEMENT,w,y.start,y.count)}N.clearUpdateRanges()}N.onUploadCallback()}function l(M){return M.isInterleavedBufferAttribute&&(M=M.data),n.get(M)}function a(M){M.isInterleavedBufferAttribute&&(M=M.data);const N=n.get(M);N&&(e.deleteBuffer(N.buffer),n.delete(M))}function d(M,N){if(M.isInterleavedBufferAttribute&&(M=M.data),M.isGLBufferAttribute){const w=n.get(M);(!w||w.version<M.version)&&n.set(M,{buffer:M.buffer,type:M.type,bytesPerElement:M.elementSize,version:M.version});return}const p=n.get(M);if(p===void 0)n.set(M,t(M,N));else if(p.version<M.version){if(p.size!==M.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(p.buffer,M,N),p.version=M.version}}return{get:l,remove:a,update:d}}var ps=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hs=`#ifdef USE_ALPHAHASH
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
#endif`,ms=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_s=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gs=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vs=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ss=`#ifdef USE_AOMAP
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
#endif`,Es=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ms=`#ifdef USE_BATCHING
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
#endif`,xs=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ts=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,As=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Rs=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bs=`#ifdef USE_IRIDESCENCE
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
#endif`,Cs=`#ifdef USE_BUMPMAP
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
#endif`,Ps=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ls=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ws=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ds=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Us=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Is=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ns=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ys=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Os=`#define PI 3.141592653589793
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
} // validated`,Fs=`vec3 transformedNormal = objectNormal;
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
#endif`,Bs=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gs=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hs=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vs=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ks="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ws=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zs=`#ifdef USE_ENVMAP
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
#endif`,Xs=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,qs=`#ifdef USE_ENVMAP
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
#endif`,Ys=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ks=`#ifdef USE_ENVMAP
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
#endif`,$s=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zs=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qs=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Js=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,js=`#ifdef USE_GRADIENTMAP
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
}`,el=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tl=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,nl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,il=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,rl=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,al=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ol=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sl=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ll=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cl=`PhysicalMaterial material;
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
#endif`,fl=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,dl=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,ul=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,pl=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hl=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,ml=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_l=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gl=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vl=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sl=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,El=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ml=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xl=`#if defined( USE_POINTS_UV )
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
#endif`,Tl=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Al=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Rl=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bl=`#if defined( USE_MORPHCOLORS )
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
#endif`,Cl=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pl=`#ifdef USE_MORPHTARGETS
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
#endif`,Ll=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wl=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Dl=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ul=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Il=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nl=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,yl=`#ifdef USE_NORMALMAP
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
#endif`,Ol=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Fl=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bl=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gl=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hl=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vl=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,kl=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wl=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zl=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xl=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ql=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yl=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Kl=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,$l=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zl=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ql=`float getShadowMask() {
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
}`,Jl=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jl=`#ifdef USE_SKINNING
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
#endif`,ec=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tc=`#ifdef USE_SKINNING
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
#endif`,nc=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ic=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rc=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ac=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,oc=`#ifdef USE_TRANSMISSION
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
#endif`,sc=`#ifdef USE_TRANSMISSION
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
#endif`,lc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dc=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const uc=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,pc=`uniform sampler2D t2D;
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
}`,hc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mc=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_c=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gc=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vc=`#include <common>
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
}`,Sc=`#if DEPTH_PACKING == 3200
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
}`,Ec=`#define DISTANCE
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
}`,Mc=`#define DISTANCE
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
}`,xc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Tc=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ac=`uniform float scale;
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
}`,Rc=`uniform vec3 diffuse;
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
}`,bc=`#include <common>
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
}`,Cc=`uniform vec3 diffuse;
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
}`,Pc=`#define LAMBERT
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
}`,Lc=`#define LAMBERT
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
}`,wc=`#define MATCAP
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
}`,Dc=`#define MATCAP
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
}`,Uc=`#define NORMAL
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
}`,Ic=`#define NORMAL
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
}`,Nc=`#define PHONG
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
}`,yc=`#define PHONG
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
}`,Oc=`#define STANDARD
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
}`,Fc=`#define STANDARD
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
}`,Bc=`#define TOON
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
}`,Gc=`#define TOON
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
}`,Hc=`uniform float size;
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
}`,Vc=`uniform vec3 diffuse;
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
}`,kc=`#include <common>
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
}`,Wc=`uniform vec3 color;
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
}`,zc=`uniform float rotation;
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
}`,Xc=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:ps,alphahash_pars_fragment:hs,alphamap_fragment:ms,alphamap_pars_fragment:_s,alphatest_fragment:gs,alphatest_pars_fragment:vs,aomap_fragment:Ss,aomap_pars_fragment:Es,batching_pars_vertex:Ms,batching_vertex:xs,begin_vertex:Ts,beginnormal_vertex:As,bsdfs:Rs,iridescence_fragment:bs,bumpmap_pars_fragment:Cs,clipping_planes_fragment:Ps,clipping_planes_pars_fragment:Ls,clipping_planes_pars_vertex:ws,clipping_planes_vertex:Ds,color_fragment:Us,color_pars_fragment:Is,color_pars_vertex:Ns,color_vertex:ys,common:Os,defaultnormal_vertex:Fs,displacementmap_pars_vertex:Bs,displacementmap_vertex:Gs,emissivemap_fragment:Hs,emissivemap_pars_fragment:Vs,colorspace_fragment:ks,colorspace_pars_fragment:Ws,envmap_fragment:zs,envmap_common_pars_fragment:Xs,envmap_pars_fragment:qs,envmap_pars_vertex:Ys,envmap_physical_pars_fragment:rl,envmap_vertex:Ks,fog_vertex:$s,fog_pars_vertex:Zs,fog_fragment:Qs,fog_pars_fragment:Js,gradientmap_pars_fragment:js,lightmap_pars_fragment:el,lights_lambert_fragment:tl,lights_lambert_pars_fragment:nl,lights_pars_begin:il,lights_toon_fragment:al,lights_toon_pars_fragment:ol,lights_phong_fragment:sl,lights_phong_pars_fragment:ll,lights_physical_fragment:cl,lights_physical_pars_fragment:fl,lights_fragment_begin:dl,lights_fragment_maps:ul,lights_fragment_end:pl,lightprobes_pars_fragment:hl,logdepthbuf_fragment:ml,logdepthbuf_pars_fragment:_l,logdepthbuf_pars_vertex:gl,logdepthbuf_vertex:vl,map_fragment:Sl,map_pars_fragment:El,map_particle_fragment:Ml,map_particle_pars_fragment:xl,metalnessmap_fragment:Tl,metalnessmap_pars_fragment:Al,morphinstance_vertex:Rl,morphcolor_vertex:bl,morphnormal_vertex:Cl,morphtarget_pars_vertex:Pl,morphtarget_vertex:Ll,normal_fragment_begin:wl,normal_fragment_maps:Dl,normal_pars_fragment:Ul,normal_pars_vertex:Il,normal_vertex:Nl,normalmap_pars_fragment:yl,clearcoat_normal_fragment_begin:Ol,clearcoat_normal_fragment_maps:Fl,clearcoat_pars_fragment:Bl,iridescence_pars_fragment:Gl,opaque_fragment:Hl,packing:Vl,premultiplied_alpha_fragment:kl,project_vertex:Wl,dithering_fragment:zl,dithering_pars_fragment:Xl,roughnessmap_fragment:ql,roughnessmap_pars_fragment:Yl,shadowmap_pars_fragment:Kl,shadowmap_pars_vertex:$l,shadowmap_vertex:Zl,shadowmask_pars_fragment:Ql,skinbase_vertex:Jl,skinning_pars_vertex:jl,skinning_vertex:ec,skinnormal_vertex:tc,specularmap_fragment:nc,specularmap_pars_fragment:ic,tonemapping_fragment:rc,tonemapping_pars_fragment:ac,transmission_fragment:oc,transmission_pars_fragment:sc,uv_pars_fragment:lc,uv_pars_vertex:cc,uv_vertex:fc,worldpos_vertex:dc,background_vert:uc,background_frag:pc,backgroundCube_vert:hc,backgroundCube_frag:mc,cube_vert:_c,cube_frag:gc,depth_vert:vc,depth_frag:Sc,distance_vert:Ec,distance_frag:Mc,equirect_vert:xc,equirect_frag:Tc,linedashed_vert:Ac,linedashed_frag:Rc,meshbasic_vert:bc,meshbasic_frag:Cc,meshlambert_vert:Pc,meshlambert_frag:Lc,meshmatcap_vert:wc,meshmatcap_frag:Dc,meshnormal_vert:Uc,meshnormal_frag:Ic,meshphong_vert:Nc,meshphong_frag:yc,meshphysical_vert:Oc,meshphysical_frag:Fc,meshtoon_vert:Bc,meshtoon_frag:Gc,points_vert:Hc,points_frag:Vc,shadow_vert:kc,shadow_frag:Wc,sprite_vert:zc,sprite_frag:Xc},be={common:{diffuse:{value:new lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new Rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new lt(16777215)},opacity:{value:1},center:{value:new Rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},Vt={basic:{uniforms:Pt([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:Pt([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new lt(0)},envMapIntensity:{value:1}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:Pt([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new lt(0)},specular:{value:new lt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:Pt([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:Pt([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new lt(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:Pt([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:Pt([be.points,be.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:Pt([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:Pt([be.common,be.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:Pt([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:Pt([be.sprite,be.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distance:{uniforms:Pt([be.common,be.displacementmap,{referencePosition:{value:new We},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distance_vert,fragmentShader:Ke.distance_frag},shadow:{uniforms:Pt([be.lights,be.fog,{color:{value:new lt(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};Vt.physical={uniforms:Pt([Vt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new Rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new Rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new lt(0)},specularColor:{value:new lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new Rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};const Bn={r:0,b:0,g:0},qc=new yt,ua=new Qe;ua.set(-1,0,0,0,1,0,0,0,1);function Yc(e,n,t,i,l,a){const d=new lt(0);let M=l===!0?0:1,N,p,w=null,L=0,g=null;function E(o){let S=o.isScene===!0?o.background:null;if(S&&S.isTexture){const _=o.backgroundBlurriness>0;S=n.get(S,_)}return S}function R(o){let S=!1;const _=E(o);_===null?u(d,M):_&&_.isColor&&(u(_,1),S=!0);const x=e.xr.getEnvironmentBlendMode();x==="additive"?t.buffers.color.setClear(0,0,0,1,a):x==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(e.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function y(o,S){const _=E(S);_&&_.isCubeTexture?(p===void 0&&(p=new Ft(new _n(1,1,1),new pn({name:"BackgroundCubeMaterial",uniforms:fi(Vt.backgroundCube.uniforms),vertexShader:Vt.backgroundCube.vertexShader,fragmentShader:Vt.backgroundCube.fragmentShader,side:wt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(x,h,r){this.matrixWorld.copyPosition(r.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(p)),p.material.uniforms.envMap.value=_,p.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(qc.makeRotationFromEuler(S.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&p.material.uniforms.backgroundRotation.value.premultiply(ua),p.material.toneMapped=ut.getTransfer(_.colorSpace)!==st,(w!==_||L!==_.version||g!==e.toneMapping)&&(p.material.needsUpdate=!0,w=_,L=_.version,g=e.toneMapping),p.layers.enableAll(),o.unshift(p,p.geometry,p.material,0,0,null)):_&&_.isTexture&&(N===void 0&&(N=new Ft(new Si(2,2),new pn({name:"BackgroundMaterial",uniforms:fi(Vt.background.uniforms),vertexShader:Vt.background.vertexShader,fragmentShader:Vt.background.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),N.geometry.deleteAttribute("normal"),Object.defineProperty(N.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(N)),N.material.uniforms.t2D.value=_,N.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,N.material.toneMapped=ut.getTransfer(_.colorSpace)!==st,_.matrixAutoUpdate===!0&&_.updateMatrix(),N.material.uniforms.uvTransform.value.copy(_.matrix),(w!==_||L!==_.version||g!==e.toneMapping)&&(N.material.needsUpdate=!0,w=_,L=_.version,g=e.toneMapping),N.layers.enableAll(),o.unshift(N,N.geometry,N.material,0,0,null))}function u(o,S){o.getRGB(Bn,$r(e)),t.buffers.color.setClear(Bn.r,Bn.g,Bn.b,S,a)}function f(){p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),N!==void 0&&(N.geometry.dispose(),N.material.dispose(),N=void 0)}return{getClearColor:function(){return d},setClearColor:function(o,S=1){d.set(o),M=S,u(d,M)},getClearAlpha:function(){return M},setClearAlpha:function(o){M=o,u(d,M)},render:R,addToRenderList:y,dispose:f}}function Kc(e,n){const t=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},l=g(null);let a=l,d=!1;function M(F,Z,ee,U,te){let j=!1;const K=L(F,U,ee,Z);a!==K&&(a=K,p(a.object)),j=E(F,U,ee,te),j&&R(F,U,ee,te),te!==null&&n.update(te,e.ELEMENT_ARRAY_BUFFER),(j||d)&&(d=!1,_(F,Z,ee,U),te!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(te).buffer))}function N(){return e.createVertexArray()}function p(F){return e.bindVertexArray(F)}function w(F){return e.deleteVertexArray(F)}function L(F,Z,ee,U){const te=U.wireframe===!0;let j=i[Z.id];j===void 0&&(j={},i[Z.id]=j);const K=F.isInstancedMesh===!0?F.id:0;let se=j[K];se===void 0&&(se={},j[K]=se);let Q=se[ee.id];Q===void 0&&(Q={},se[ee.id]=Q);let re=Q[te];return re===void 0&&(re=g(N()),Q[te]=re),re}function g(F){const Z=[],ee=[],U=[];for(let te=0;te<t;te++)Z[te]=0,ee[te]=0,U[te]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Z,enabledAttributes:ee,attributeDivisors:U,object:F,attributes:{},index:null}}function E(F,Z,ee,U){const te=a.attributes,j=Z.attributes;let K=0;const se=ee.getAttributes();for(const Q in se)if(se[Q].location>=0){const J=te[Q];let C=j[Q];if(C===void 0&&(Q==="instanceMatrix"&&F.instanceMatrix&&(C=F.instanceMatrix),Q==="instanceColor"&&F.instanceColor&&(C=F.instanceColor)),J===void 0||J.attribute!==C||C&&J.data!==C.data)return!0;K++}return a.attributesNum!==K||a.index!==U}function R(F,Z,ee,U){const te={},j=Z.attributes;let K=0;const se=ee.getAttributes();for(const Q in se)if(se[Q].location>=0){let J=j[Q];J===void 0&&(Q==="instanceMatrix"&&F.instanceMatrix&&(J=F.instanceMatrix),Q==="instanceColor"&&F.instanceColor&&(J=F.instanceColor));const C={};C.attribute=J,J&&J.data&&(C.data=J.data),te[Q]=C,K++}a.attributes=te,a.attributesNum=K,a.index=U}function y(){const F=a.newAttributes;for(let Z=0,ee=F.length;Z<ee;Z++)F[Z]=0}function u(F){f(F,0)}function f(F,Z){const ee=a.newAttributes,U=a.enabledAttributes,te=a.attributeDivisors;ee[F]=1,U[F]===0&&(e.enableVertexAttribArray(F),U[F]=1),te[F]!==Z&&(e.vertexAttribDivisor(F,Z),te[F]=Z)}function o(){const F=a.newAttributes,Z=a.enabledAttributes;for(let ee=0,U=Z.length;ee<U;ee++)Z[ee]!==F[ee]&&(e.disableVertexAttribArray(ee),Z[ee]=0)}function S(F,Z,ee,U,te,j,K){K===!0?e.vertexAttribIPointer(F,Z,ee,te,j):e.vertexAttribPointer(F,Z,ee,U,te,j)}function _(F,Z,ee,U){y();const te=U.attributes,j=ee.getAttributes(),K=Z.defaultAttributeValues;for(const se in j){const Q=j[se];if(Q.location>=0){let re=te[se];if(re===void 0&&(se==="instanceMatrix"&&F.instanceMatrix&&(re=F.instanceMatrix),se==="instanceColor"&&F.instanceColor&&(re=F.instanceColor)),re!==void 0){const J=re.normalized,C=re.itemSize,I=n.get(re);if(I===void 0)continue;const T=I.buffer,W=I.type,k=I.bytesPerElement,ue=W===e.INT||W===e.UNSIGNED_INT||re.gpuType===Jr;if(re.isInterleavedBufferAttribute){const le=re.data,Re=le.isInterleavedBuffer===!0?le.stride:le.itemSize,we=re.offset;if(le.isInstancedInterleavedBuffer||le.isInstancedBufferAttribute){for(let Le=0;Le<Q.locationSize;Le++)f(Q.location+Le,le.meshPerAttribute);F.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Le=0;Le<Q.locationSize;Le++)u(Q.location+Le);e.bindBuffer(e.ARRAY_BUFFER,T);for(let Le=0;Le<Q.locationSize;Le++)S(Q.location+Le,C/Q.locationSize,W,J,Re*k,(we+C/Q.locationSize*Le)*k,ue)}else{if(re.isInstancedBufferAttribute){for(let le=0;le<Q.locationSize;le++)f(Q.location+le,re.meshPerAttribute);F.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let le=0;le<Q.locationSize;le++)u(Q.location+le);e.bindBuffer(e.ARRAY_BUFFER,T);for(let le=0;le<Q.locationSize;le++)S(Q.location+le,C/Q.locationSize,W,J,C*k,C/Q.locationSize*le*k,ue)}}else if(K!==void 0){const J=K[se];if(J!==void 0)switch(J.length){case 2:e.vertexAttrib2fv(Q.location,J);break;case 3:e.vertexAttrib3fv(Q.location,J);break;case 4:e.vertexAttrib4fv(Q.location,J);break;default:e.vertexAttrib1fv(Q.location,J)}}}}o()}function x(){z();for(const F in i){const Z=i[F];for(const ee in Z){const U=Z[ee];for(const te in U){const j=U[te];for(const K in j)w(j[K].object),delete j[K];delete U[te]}}delete i[F]}}function h(F){if(i[F.id]===void 0)return;const Z=i[F.id];for(const ee in Z){const U=Z[ee];for(const te in U){const j=U[te];for(const K in j)w(j[K].object),delete j[K];delete U[te]}}delete i[F.id]}function r(F){for(const Z in i){const ee=i[Z];for(const U in ee){const te=ee[U];if(te[F.id]===void 0)continue;const j=te[F.id];for(const K in j)w(j[K].object),delete j[K];delete te[F.id]}}}function v(F){for(const Z in i){const ee=i[Z],U=F.isInstancedMesh===!0?F.id:0,te=ee[U];if(te!==void 0){for(const j in te){const K=te[j];for(const se in K)w(K[se].object),delete K[se];delete te[j]}delete ee[U],Object.keys(ee).length===0&&delete i[Z]}}}function z(){O(),d=!0,a!==l&&(a=l,p(a.object))}function O(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:M,reset:z,resetDefaultState:O,dispose:x,releaseStatesOfGeometry:h,releaseStatesOfObject:v,releaseStatesOfProgram:r,initAttributes:y,enableAttribute:u,disableUnusedAttributes:o}}function $c(e,n,t){let i;function l(N){i=N}function a(N,p){e.drawArrays(i,N,p),t.update(p,i,1)}function d(N,p,w){w!==0&&(e.drawArraysInstanced(i,N,p,w),t.update(p,i,w))}function M(N,p,w){if(w===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,N,0,p,0,w);let g=0;for(let E=0;E<w;E++)g+=p[E];t.update(g,i,1)}this.setMode=l,this.render=a,this.renderInstances=d,this.renderMultiDraw=M}function Zc(e,n,t,i){let l;function a(){if(l!==void 0)return l;if(n.has("EXT_texture_filter_anisotropic")===!0){const r=n.get("EXT_texture_filter_anisotropic");l=e.getParameter(r.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function d(r){return!(r!==jt&&i.convert(r)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function M(r){const v=r===$t&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(r!==kt&&r!==Jt&&!v&&i.convert(r)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function N(r){if(r==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";r="mediump"}return r==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=t.precision!==void 0?t.precision:"highp";const w=N(p);w!==p&&(nt("WebGLRenderer:",p,"not supported, using",w,"instead."),p=w);const L=t.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),g=t.logarithmicDepthBuffer===!0&&L===!1;t.reversedDepthBuffer===!0&&L===!1&&nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&L===!0&&nt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const E=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),R=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=e.getParameter(e.MAX_TEXTURE_SIZE),u=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),f=e.getParameter(e.MAX_VERTEX_ATTRIBS),o=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),S=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),h=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:N,textureFormatReadable:d,textureTypeReadable:M,precision:p,logarithmicDepthBuffer:g,reversedDepthBuffer:L,maxTextures:E,maxVertexTextures:R,maxTextureSize:y,maxCubemapSize:u,maxAttributes:f,maxVertexUniforms:o,maxVaryings:S,maxFragmentUniforms:_,maxSamples:x,samples:h}}function Qc(e){const n=this;let t=null,i=0,l=!1,a=!1;const d=new po,M=new Qe,N={value:null,needsUpdate:!1};this.uniform=N,this.numPlanes=0,this.numIntersection=0,this.init=function(L,g){const E=L.length!==0||g||i!==0||l;return l=g,i=L.length,E},this.beginShadows=function(){a=!0,w(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(L,g){t=w(L,g,0)},this.setState=function(L,g,E){const R=L.clippingPlanes,y=L.clipIntersection,u=L.clipShadows,f=e.get(L);if(!l||R===null||R.length===0||a&&!u)a?w(null):p();else{const o=a?0:i,S=o*4;let _=f.clippingState||null;N.value=_,_=w(R,g,S,E);for(let x=0;x!==S;++x)_[x]=t[x];f.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=o}};function p(){N.value!==t&&(N.value=t,N.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0}function w(L,g,E,R){const y=L!==null?L.length:0;let u=null;if(y!==0){if(u=N.value,R!==!0||u===null){const f=E+y*4,o=g.matrixWorldInverse;M.getNormalMatrix(o),(u===null||u.length<f)&&(u=new Float32Array(f));for(let S=0,_=E;S!==y;++S,_+=4)d.copy(L[S]).applyMatrix4(o,M),d.normal.toArray(u,_),u[_+3]=d.constant}N.value=u,N.needsUpdate=!0}return n.numPlanes=y,n.numIntersection=0,u}}class Ei extends Wt{constructor(n=1,t={}){super(n,n,t),this.isWebGLCubeRenderTarget=!0;const i={width:n,height:n,depth:1},l=[i,i,i,i,i,i];this.texture=new Zr(l),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(n,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new _n(5,5,5),a=new pn({name:"CubemapFromEquirect",uniforms:fi(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:wt,blending:un});a.uniforms.tEquirect.value=t;const d=new Ft(l,a),M=t.minFilter;return t.minFilter===an&&(t.minFilter=Ot),new di(1,10,this).update(n,d),t.minFilter=M,d.geometry.dispose(),d.material.dispose(),this}clear(n,t=!0,i=!0,l=!0){const a=n.getRenderTarget();for(let d=0;d<6;d++)n.setRenderTarget(this,d),n.clear(t,i,l);n.setRenderTarget(a)}}const pr=256,Jc=3,jc=20,pa=256,ha=16,ef=3,tf=new We,nf=new lt;class Yn{constructor(n){this._renderer=n,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new di(1,10,null),this._boxMesh=new Ft(new _n(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(n,t=0,i=.1,l=100,a={}){const{size:d=256,position:M=tf}=a,N=this._renderer;this._setSize(d);const p=this._allocateTarget(),w=this._getSourceTarget(!0);t>0&&(w.texture.mipmapsAutoUpdate=!1);const L=N.autoClear,g=N.autoClearColor,E=N.autoClearDepth,R=N.autoClearStencil,y=n.background;N.autoClear=!0,N.autoClearColor=!0,N.autoClearDepth=!0,N.autoClearStencil=!0,y===null&&(n.background=N.getClearColor(nf));const u=new di(i,l,w);return u.position.copy(M),u.update(N,n),N.autoClear=L,N.autoClearColor=g,N.autoClearDepth=E,N.autoClearStencil=R,n.background=y,t>0&&(w.texture.mipmapsAutoUpdate=!0,this._blur(p,t)),this._applyPMREM(p),p}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_r(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mr(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(n,t){return t>0?1-Math.sqrt(1-n/t):0}_setSize(n){this._cubeSize=Math.max(pr,Oo(n))}_fromTexture(n,t){n.mapping===qn||n.mapping===Dn?this._setSize(n.image.length===0?pr:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(n),this._applyPMREM(i),i}_allocateTarget(){const n=this._cubeSize,t=hr(n,!1,!1),i=Math.log2(n)-Jc;for(let l=0;l<=i;l++)t.texture.mipmaps.push({width:n>>l,height:n>>l});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(n=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||n&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=hr(t,!0,n)),this._sourceTarget}_compileMaterial(n){this._boxMesh.material=n,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(n,t,i){const l=this._boxMesh,a=this._cubeCamera;l.material=i,a.renderTarget=n,a.activeMipmapLevel=t;const d=n.width>>t;n.viewport.set(0,0,d,d),a.update(this._renderer,l),n.viewport.set(0,0,n.width,n.height)}_textureToCubemap(n){let t;n.mapping===qn||n.mapping===Dn?(this._cubemapMaterial===null&&(this._cubemapMaterial=_r()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=mr()),t=this._equirectMaterial),t.uniforms.envMap.value=n,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(n){this._ggxMaterial===null&&(this._ggxMaterial=rf(),this._integrationMaterial=af());const t=this._cubeSize,i=n.texture.mipmaps.length-1,l=this._ggxMaterial.uniforms;l.envMap.value=this._sourceTarget.texture;const a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/ha);for(let d=0;d<=i;d++){const M=Yn.lodToRoughness(d,i);if(d>i-ef)a.roughness.value=M,this._renderCube(n,d,this._integrationMaterial);else{const N=M>0?Math.log2(t)+.5*Math.log2(6/(pa*Math.pow(M,4)))+.5:0;l.roughness.value=M,l.lodBias.value=N,this._renderCube(n,d,this._ggxMaterial)}}}_blur(n,t){this._blurMaterial===null&&(this._blurMaterial=of());const i=this._blurMaterial,l=i.uniforms,a=this._sourceTarget;l.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,l.envMap.value=a.texture,this._renderCube(n,0,i),l.envMap.value=n.texture,this._renderCube(a,0,i)}}function hr(e,n,t){return new Ei(e,{minFilter:an,generateMipmaps:n,type:$t,colorSpace:la,depthBuffer:t})}function Un(e,n,t){return new pn({name:e,uniforms:n,vertexShader:Ke.cube_vert,fragmentShader:t,side:wt,blending:un,depthTest:!1,depthWrite:!1})}function rf(){return Un("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${pa}u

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
	`)}function af(){return Un("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ha}},`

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
	`)}function of(){return Un("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${jc}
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
	`)}function mr(){return Un("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function _r(){return Un("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function sf(e){let n=new WeakMap,t=new WeakMap,i=null;function l(g,E=!1){return g==null?null:E?d(g):a(g)}function a(g){if(g&&g.isTexture){const E=g.mapping;if(E===ni||E===ii)if(n.has(g)){const R=n.get(g).texture;return M(R,g.mapping)}else{const R=g.image;if(R&&R.height>0){const y=new Ei(R.height);return y.fromEquirectangularTexture(e,g),n.set(g,y),g.addEventListener("dispose",p),M(y.texture,g.mapping)}else return null}}return g}function d(g){if(g&&g.isTexture&&g.isPMREMTexture!==!0){const E=g.mapping,R=E===ni||E===ii,y=E===qn||E===Dn;if(R||y){let u=t.get(g);const f=u!==void 0?u.texture.pmremVersion:0;if(g.isRenderTargetTexture&&g.pmremVersion!==f)return i===null&&(i=new Yn(e)),u=R?i.fromEquirectangular(g,u):i.fromCubemap(g,u),u.texture.pmremVersion=g.pmremVersion,t.set(g,u),u.texture;if(u!==void 0)return u.texture;{const o=g.image;return R&&o&&o.height>0||y&&o&&N(o)?(i===null&&(i=new Yn(e)),u=R?i.fromEquirectangular(g):i.fromCubemap(g),u.texture.pmremVersion=g.pmremVersion,t.set(g,u),g.addEventListener("dispose",w),u.texture):null}}}return g}function M(g,E){return E===ni?g.mapping=qn:E===ii&&(g.mapping=Dn),g}function N(g){let E=0;const R=6;for(let y=0;y<R;y++)g[y]!==void 0&&E++;return E===R}function p(g){const E=g.target;E.removeEventListener("dispose",p);const R=n.get(E);R!==void 0&&(n.delete(E),R.dispose())}function w(g){const E=g.target;E.removeEventListener("dispose",w);const R=t.get(E);R!==void 0&&(t.delete(E),R.dispose())}function L(){n=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:l,dispose:L}}function lf(e){const n={};function t(i){if(n[i]!==void 0)return n[i];const l=e.getExtension(i);return n[i]=l,l}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const l=t(i);return l===null&&uo("WebGLRenderer: "+i+" extension not supported."),l}}}function cf(e,n,t,i){const l={},a=new WeakMap,d=new FinalizationRegistry(R=>delete l[R]);function M(R){N(R.target)}function N(R){R.index!==null&&n.remove(R.index);for(const u in R.attributes)n.remove(R.attributes[u]);R.removeEventListener("dispose",M),delete l[R.id],d.unregister(R);const y=a.get(R);y&&(n.remove(y),a.delete(R)),i.releaseStatesOfGeometry(R),R.isInstancedBufferGeometry===!0&&delete R._maxInstanceCount,t.memory.geometries--}function p(R,y){return l[y.id]!==void 0||(y.addEventListener("dispose",M),l[y.id]=new WeakRef(y),d.register(y,y.id,y),t.memory.geometries++),y}function w(R){const y=R.attributes;for(const u in y)n.update(y[u],e.ARRAY_BUFFER)}function L(R){const y=R.index,u=R.attributes.position;let f=0;if(u===void 0)return;const o=y!==null?y.array.length:u.array.length/3-1,S=u.count>=65535?Io:No,_=new S(Math.ceil(o/3)*6,1),x=_.array;if(y!==null){const r=y.array;f=y.version;for(let v=0,z=0;v<o;v+=3){const O=r[v+0],F=r[v+1],Z=r[v+2];x[z++]=O,x[z++]=F,x[z++]=F,x[z++]=Z,x[z++]=Z,x[z++]=O}}else{f=u.version;for(let r=0,v=0;r<o;r+=3){const z=r+0,O=r+1,F=r+2;x[v++]=z,x[v++]=O,x[v++]=O,x[v++]=F,x[v++]=F,x[v++]=z}}_.version=f;const h=a.get(R);h&&n.remove(h),a.set(R,_)}function g(R){const y=a.get(R);if(y){const u=R.index;u!==null&&y.version<u.version&&L(R)}else L(R);return a.get(R)}function E(){for(const R in l){const y=l[R].deref();y!==void 0&&N(y)}}return{get:p,update:w,getWireframeAttribute:g,dispose:E}}function ff(e,n,t){let i;function l(L){i=L}let a,d;function M(L){a=L.type,d=L.bytesPerElement}function N(L,g){e.drawElements(i,g,a,L*d),t.update(g,i,1)}function p(L,g,E){E!==0&&(e.drawElementsInstanced(i,g,a,L*d,E),t.update(g,i,E))}function w(L,g,E){if(E===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,g,0,a,L,0,E);let y=0;for(let u=0;u<E;u++)y+=g[u];t.update(y,i,1)}this.setMode=l,this.setIndex=M,this.render=N,this.renderInstances=p,this.renderMultiDraw=w}function df(e){const n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,d,M){switch(t.calls++,d){case e.TRIANGLES:t.triangles+=M*(a/3);break;case e.LINES:t.lines+=M*(a/2);break;case e.LINE_STRIP:t.lines+=M*(a-1);break;case e.LINE_LOOP:t.lines+=M*a;break;case e.POINTS:t.points+=M*a;break;default:ft("WebGLInfo: Unknown draw mode:",d);break}}function l(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:l,update:i}}function uf(e,n,t){const i=new WeakMap,l=new Lt;function a(d,M,N){const p=d.morphTargetInfluences,w=M.morphAttributes.position||M.morphAttributes.normal||M.morphAttributes.color,L=w!==void 0?w.length:0;let g=i.get(M);if(g===void 0||g.count!==L){let z=function(){r.dispose(),i.delete(M),M.removeEventListener("dispose",z)};g!==void 0&&g.texture.dispose();const E=M.morphAttributes.position!==void 0,R=M.morphAttributes.normal!==void 0,y=M.morphAttributes.color!==void 0,u=M.morphAttributes.position||[],f=M.morphAttributes.normal||[],o=M.morphAttributes.color||[];let S=0;E===!0&&(S=1),R===!0&&(S=2),y===!0&&(S=3);let _=M.attributes.position.count*S,x=1;_>n.maxTextureSize&&(x=Math.ceil(_/n.maxTextureSize),_=n.maxTextureSize);const h=new Float32Array(_*x*4*L),r=new jr(h,_,x,L);r.type=Jt,r.needsUpdate=!0;const v=S*4;for(let O=0;O<L;O++){const F=u[O],Z=f[O],ee=o[O],U=_*x*4*O;for(let te=0;te<F.count;te++){const j=te*v;E===!0&&(l.fromBufferAttribute(F,te),h[U+j+0]=l.x,h[U+j+1]=l.y,h[U+j+2]=l.z,h[U+j+3]=0),R===!0&&(l.fromBufferAttribute(Z,te),h[U+j+4]=l.x,h[U+j+5]=l.y,h[U+j+6]=l.z,h[U+j+7]=0),y===!0&&(l.fromBufferAttribute(ee,te),h[U+j+8]=l.x,h[U+j+9]=l.y,h[U+j+10]=l.z,h[U+j+11]=ee.itemSize===4?l.w:1)}}g={count:L,texture:r,size:new Rt(_,x)},i.set(M,g),M.addEventListener("dispose",z)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)N.getUniforms().setValue(e,"morphTexture",d.morphTexture,t);else{let E=0;for(let y=0;y<p.length;y++)E+=p[y];const R=M.morphTargetsRelative?1:1-E;N.getUniforms().setValue(e,"morphTargetBaseInfluence",R),N.getUniforms().setValue(e,"morphTargetInfluences",p)}N.getUniforms().setValue(e,"morphTargetsTexture",g.texture,t),N.getUniforms().setValue(e,"morphTargetsTextureSize",g.size)}return{update:a}}function pf(e,n,t,i,l){let a=new WeakMap;function d(p){const w=l.render.frame,L=p.geometry,g=n.get(p,L);if(a.get(g)!==w&&(n.update(g),a.set(g,w)),p.isInstancedMesh&&(p.hasEventListener("dispose",N)===!1&&p.addEventListener("dispose",N),a.get(p)!==w&&(t.update(p.instanceMatrix,e.ARRAY_BUFFER),p.instanceColor!==null&&t.update(p.instanceColor,e.ARRAY_BUFFER),a.set(p,w))),p.isSkinnedMesh){const E=p.skeleton;a.get(E)!==w&&(E.update(),a.set(E,w))}return g}function M(){a=new WeakMap}function N(p){const w=p.target;w.removeEventListener("dispose",N),i.releaseStatesOfObject(w),t.remove(w.instanceMatrix),w.instanceColor!==null&&t.remove(w.instanceColor)}return{update:d,dispose:M}}const hf={[sa]:"LINEAR_TONE_MAPPING",[oa]:"REINHARD_TONE_MAPPING",[aa]:"CINEON_TONE_MAPPING",[ra]:"ACES_FILMIC_TONE_MAPPING",[ia]:"AGX_TONE_MAPPING",[na]:"NEUTRAL_TONE_MAPPING",[ta]:"CUSTOM_TONE_MAPPING"};function mf(e,n,t,i,l,a){const d=new Wt(n,t,{type:e,depthBuffer:l,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let M=null,N=null,p=null;const w=new gi;w.setAttribute("position",new wi([-1,3,0,-1,-1,0,3,-1,0],3)),w.setAttribute("uv",new wi([0,2,0,0,2,0],2));const L=new ao({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),g=new Ft(w,L),E=new oo(-1,1,1,-1,0,1);let R=null,y=null,u=!1,f,o=null,S=[],_=!1;this.setSize=function(x,h){d.setSize(x,h),M!==null&&M.setSize(x,h),N!==null&&N.setSize(x,h);for(let r=0;r<S.length;r++){const v=S[r];v.setSize&&v.setSize(x,h)}},this.setEffects=function(x){S=x,_=S.length>0&&S[0].isRenderPass===!0;const h=d.width,r=d.height;S.length>0&&M===null&&(M=new Wt(h,r,{type:$t,depthBuffer:!1,stencilBuffer:!1}),N=new Wt(h,r,{type:$t,depthBuffer:!1,stencilBuffer:!1}));const v=l===!0&&S.some(z=>z.needsDepthTexture===!0);v!==(d.depthTexture!==null)&&(v===!0&&p===null&&(p=new Ln(h,r),a===!0&&(p.format=sn,p.type=mn)),d.dispose(),d.depthTexture=v?p:null,d.resolveDepthBuffer=v,d.storeMultisampledDepthBuffer=v);for(let z=0;z<S.length;z++){const O=S[z];O.setSize&&O.setSize(h,r),v&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(p)}},this.begin=function(x,h){if(u||x.toneMapping===Yt&&S.length===0)return!1;if(o=h,h!==null){const r=h.width,v=h.height;(d.width!==r||d.height!==v)&&this.setSize(r,v)}return _===!1&&x.setRenderTarget(d),f=x.toneMapping,x.toneMapping=Yt,!0},this.hasRenderPass=function(){return _},this.end=function(x,h){x.toneMapping=f,u=!0;let r=d,v=M;for(let z=0;z<S.length;z++){const O=S[z];O.enabled!==!1&&(O.render(x,v,r,h),O.needsSwap!==!1&&(r=v,v=v===M?N:M))}if(R!==x.outputColorSpace||y!==x.toneMapping){R=x.outputColorSpace,y=x.toneMapping,L.defines={},ut.getTransfer(R)===st&&(L.defines.SRGB_TRANSFER="");const z=hf[y];z&&(L.defines[z]=""),L.needsUpdate=!0}L.uniforms.tDiffuse.value=r.texture,x.setRenderTarget(o),x.render(g,E),o=null,u=!1},this.isCompositing=function(){return u},this.dispose=function(){d.dispose(),M!==null&&M.dispose(),N!==null&&N.dispose(),w.dispose(),L.dispose()}}const ma=new ko,_a=new Ln(1,1),ga=new Wr(1),va=new jr,Sa=new Vo,Ea=new Zr,gr=[],vr=[],Sr=new Float32Array(16),Er=new Float32Array(9),Mr=new Float32Array(4);function gn(e,n,t){const i=e[0];if(i<=0||i>0)return e;const l=n*t;let a=gr[l];if(a===void 0&&(a=new Float32Array(l),gr[l]=a),n!==0){i.toArray(a,0);for(let d=1,M=0;d!==n;++d)M+=t,e[d].toArray(a,M)}return a}function vt(e,n){if(e.length!==n.length)return!1;for(let t=0,i=e.length;t<i;t++)if(e[t]!==n[t])return!1;return!0}function St(e,n){for(let t=0,i=n.length;t<i;t++)e[t]=n[t]}function Kn(e,n){let t=vr[n];t===void 0&&(t=new Int32Array(n),vr[n]=t);for(let i=0;i!==n;++i)t[i]=e.allocateTextureUnit();return t}function _f(e,n){const t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function gf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(vt(t,n))return;e.uniform2fv(this.addr,n),St(t,n)}}function vf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(vt(t,n))return;e.uniform3fv(this.addr,n),St(t,n)}}function Sf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(vt(t,n))return;e.uniform4fv(this.addr,n),St(t,n)}}function Ef(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(vt(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),St(t,n)}else{if(vt(t,i))return;Mr.set(i),e.uniformMatrix2fv(this.addr,!1,Mr),St(t,i)}}function Mf(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(vt(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),St(t,n)}else{if(vt(t,i))return;Er.set(i),e.uniformMatrix3fv(this.addr,!1,Er),St(t,i)}}function xf(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(vt(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),St(t,n)}else{if(vt(t,i))return;Sr.set(i),e.uniformMatrix4fv(this.addr,!1,Sr),St(t,i)}}function Tf(e,n){const t=this.cache;t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function Af(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(vt(t,n))return;e.uniform2iv(this.addr,n),St(t,n)}}function Rf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(vt(t,n))return;e.uniform3iv(this.addr,n),St(t,n)}}function bf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(vt(t,n))return;e.uniform4iv(this.addr,n),St(t,n)}}function Cf(e,n){const t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function Pf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(vt(t,n))return;e.uniform2uiv(this.addr,n),St(t,n)}}function Lf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(vt(t,n))return;e.uniform3uiv(this.addr,n),St(t,n)}}function wf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(vt(t,n))return;e.uniform4uiv(this.addr,n),St(t,n)}}function $n(e){return e.version===0&&(e.compareFunction=kr,e.needsUpdate=!0),e}function Df(e,n,t){const i=this.cache,l=t.allocateTextureUnit();i[0]!==l&&(e.uniform1i(this.addr,l),i[0]=l);let a;this.type===e.SAMPLER_2D_SHADOW?a=$n(_a):a=ma,t.setTexture2D(n||a,l)}function Uf(e,n,t){const i=this.cache,l=t.allocateTextureUnit();i[0]!==l&&(e.uniform1i(this.addr,l),i[0]=l),t.setTexture3D(n||Sa,l)}function If(e,n,t){const i=this.cache,l=t.allocateTextureUnit();i[0]!==l&&(e.uniform1i(this.addr,l),i[0]=l);let a;this.type===e.SAMPLER_CUBE_SHADOW?a=$n(ga):a=Ea,t.setTextureCube(n||a,l)}function Nf(e,n,t){const i=this.cache,l=t.allocateTextureUnit();i[0]!==l&&(e.uniform1i(this.addr,l),i[0]=l),t.setTexture2DArray(n||va,l)}function yf(e){switch(e){case 5126:return _f;case 35664:return gf;case 35665:return vf;case 35666:return Sf;case 35674:return Ef;case 35675:return Mf;case 35676:return xf;case 5124:case 35670:return Tf;case 35667:case 35671:return Af;case 35668:case 35672:return Rf;case 35669:case 35673:return bf;case 5125:return Cf;case 36294:return Pf;case 36295:return Lf;case 36296:return wf;case 35678:case 36198:case 36298:case 36306:case 35682:return Df;case 35679:case 36299:case 36307:return Uf;case 35680:case 36300:case 36308:case 36293:return If;case 36289:case 36303:case 36311:case 36292:return Nf}}function Of(e,n){e.uniform1fv(this.addr,n)}function Ff(e,n){const t=gn(n,this.size,2);e.uniform2fv(this.addr,t)}function Bf(e,n){const t=gn(n,this.size,3);e.uniform3fv(this.addr,t)}function Gf(e,n){const t=gn(n,this.size,4);e.uniform4fv(this.addr,t)}function Hf(e,n){const t=gn(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function Vf(e,n){const t=gn(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function kf(e,n){const t=gn(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function Wf(e,n){e.uniform1iv(this.addr,n)}function zf(e,n){e.uniform2iv(this.addr,n)}function Xf(e,n){e.uniform3iv(this.addr,n)}function qf(e,n){e.uniform4iv(this.addr,n)}function Yf(e,n){e.uniform1uiv(this.addr,n)}function Kf(e,n){e.uniform2uiv(this.addr,n)}function $f(e,n){e.uniform3uiv(this.addr,n)}function Zf(e,n){e.uniform4uiv(this.addr,n)}function Qf(e,n,t){const i=this.cache,l=n.length,a=Kn(t,l);vt(i,a)||(e.uniform1iv(this.addr,a),St(i,a));let d;this.type===e.SAMPLER_2D_SHADOW?d=$n(_a):d=ma;for(let M=0;M!==l;++M)t.setTexture2D(n[M]||d,a[M])}function Jf(e,n,t){const i=this.cache,l=n.length,a=Kn(t,l);vt(i,a)||(e.uniform1iv(this.addr,a),St(i,a));for(let d=0;d!==l;++d)t.setTexture3D(n[d]||Sa,a[d])}function jf(e,n,t){const i=this.cache,l=n.length,a=Kn(t,l);vt(i,a)||(e.uniform1iv(this.addr,a),St(i,a));let d;this.type===e.SAMPLER_CUBE_SHADOW?d=$n(ga):d=Ea;for(let M=0;M!==l;++M)t.setTextureCube(n[M]||d,a[M])}function ed(e,n,t){const i=this.cache,l=n.length,a=Kn(t,l);vt(i,a)||(e.uniform1iv(this.addr,a),St(i,a));for(let d=0;d!==l;++d)t.setTexture2DArray(n[d]||va,a[d])}function td(e){switch(e){case 5126:return Of;case 35664:return Ff;case 35665:return Bf;case 35666:return Gf;case 35674:return Hf;case 35675:return Vf;case 35676:return kf;case 5124:case 35670:return Wf;case 35667:case 35671:return zf;case 35668:case 35672:return Xf;case 35669:case 35673:return qf;case 5125:return Yf;case 36294:return Kf;case 36295:return $f;case 36296:return Zf;case 35678:case 36198:case 36298:case 36306:case 35682:return Qf;case 35679:case 36299:case 36307:return Jf;case 35680:case 36300:case 36308:case 36293:return jf;case 36289:case 36303:case 36311:case 36292:return ed}}class nd{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.setValue=yf(t.type)}}class id{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=td(t.type)}}class rd{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,i){const l=this.seq;for(let a=0,d=l.length;a!==d;++a){const M=l[a];M.setValue(n,t[M.id],i)}}}const ri=/(\w+)(\])?(\[|\.)?/g;function xr(e,n){e.seq.push(n),e.map[n.id]=n}function ad(e,n,t){const i=e.name,l=i.length;for(ri.lastIndex=0;;){const a=ri.exec(i),d=ri.lastIndex;let M=a[1];const N=a[2]==="]",p=a[3];if(N&&(M=M|0),p===void 0||p==="["&&d+2===l){xr(t,p===void 0?new nd(M,e,n):new id(M,e,n));break}else{let L=t.map[M];L===void 0&&(L=new rd(M),xr(t,L)),t=L}}}class zn{constructor(n,t){this.seq=[],this.map={};const i=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let d=0;d<i;++d){const M=n.getActiveUniform(t,d),N=n.getUniformLocation(t,M.name);ad(M,N,this)}const l=[],a=[];for(const d of this.seq)d.type===n.SAMPLER_2D_SHADOW||d.type===n.SAMPLER_CUBE_SHADOW||d.type===n.SAMPLER_2D_ARRAY_SHADOW?l.push(d):a.push(d);l.length>0&&(this.seq=l.concat(a))}setValue(n,t,i,l){const a=this.map[t];a!==void 0&&a.setValue(n,i,l)}setOptional(n,t,i){const l=t[i];l!==void 0&&this.setValue(n,i,l)}static upload(n,t,i,l){for(let a=0,d=t.length;a!==d;++a){const M=t[a],N=i[M.id];N.needsUpdate!==!1&&M.setValue(n,N.value,l)}}static seqWithValue(n,t){const i=[];for(let l=0,a=n.length;l!==a;++l){const d=n[l];d.id in t&&i.push(d)}return i}}function Tr(e,n,t){const i=e.createShader(n);return e.shaderSource(i,t),e.compileShader(i),i}const od=37297;let sd=0;function ld(e,n){const t=e.split(`
`),i=[],l=Math.max(n-6,0),a=Math.min(n+6,t.length);for(let d=l;d<a;d++){const M=d+1;i.push(`${M===n?">":" "} ${M}: ${t[d]}`)}return i.join(`
`)}const Ar=new Qe;function cd(e){ut._getMatrix(Ar,ut.workingColorSpace,e);const n=`mat3( ${Ar.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(e)){case ea:return[n,"LinearTransferOETF"];case st:return[n,"sRGBTransferOETF"];default:return nt("WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function Rr(e,n,t){const i=e.getShaderParameter(n,e.COMPILE_STATUS),a=(e.getShaderInfoLog(n)||"").trim();if(i&&a==="")return"";const d=/ERROR: 0:(\d+)/.exec(a);if(d){const M=parseInt(d[1]);return t.toUpperCase()+`

`+a+`

`+ld(e.getShaderSource(n),M)}else return a}function fd(e,n){const t=cd(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const dd={[sa]:"Linear",[oa]:"Reinhard",[aa]:"Cineon",[ra]:"ACESFilmic",[ia]:"AgX",[na]:"Neutral",[ta]:"Custom"};function ud(e,n){const t=dd[n];return t===void 0?(nt("WebGLProgram: Unsupported toneMapping:",n),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Gn=new We;function pd(){ut.getLuminanceCoefficients(Gn);const e=Gn.x.toFixed(4),n=Gn.y.toFixed(4),t=Gn.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function hd(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Cn).join(`
`)}function md(e){const n=[];for(const t in e){const i=e[t];i!==!1&&n.push("#define "+t+" "+i)}return n.join(`
`)}function _d(e,n){const t={},i=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let l=0;l<i;l++){const a=e.getActiveAttrib(n,l),d=a.name;let M=1;a.type===e.FLOAT_MAT2&&(M=2),a.type===e.FLOAT_MAT3&&(M=3),a.type===e.FLOAT_MAT4&&(M=4),t[d]={type:a.type,location:e.getAttribLocation(n,d),locationSize:M}}return t}function Cn(e){return e!==""}function br(e,n){const t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,n.numSunLights).replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,n.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,n.numLightProbeGrids)}function Cr(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const gd=/^[ \t]*#include +<([\w\d./]+)>/gm;function mi(e){return e.replace(gd,vd)}function vd(e,n){const t=Ke[n];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+n+">");return mi(t)}const Sd=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pr(e){return e.replace(Sd,Ed)}function Ed(e,n,t,i){let l="";for(let a=parseInt(n);a<parseInt(t);a++)l+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return l}function Lr(e){let n=`precision ${e.precision} float;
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
	`;return e.precision==="highp"?n+=`
#define HIGH_PRECISION`:e.precision==="mediump"?n+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(n+=`
#define LOW_PRECISION`),n}const Md={[Hn]:"SHADOWMAP_TYPE_PCF",[Rn]:"SHADOWMAP_TYPE_VSM"};function xd(e){return Md[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Td={[Dn]:"ENVMAP_MODE_REFRACTION"};function Ad(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":Td[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Rd={[Ho]:"ENVMAP_BLENDING_MULTIPLY",[Go]:"ENVMAP_BLENDING_MIX",[Bo]:"ENVMAP_BLENDING_ADD"};function bd(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":Rd[e.combine]||"ENVMAP_BLENDING_NONE"}function Cd(e,n,t,i){const l=e.getContext(),a=t.defines;let d=t.vertexShader,M=t.fragmentShader;const N=xd(t),p=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",w=Ad(t),L=bd(t),g=hd(t),E=md(a),R=l.createProgram();let y,u,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(Cn).join(`
`),y.length>0&&(y+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(Cn).join(`
`),u.length>0&&(u+=`
`)):(y=[Lr(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+w:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+N:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Cn).join(`
`),u=[Lr(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.envMap?"#define "+w:"",t.envMap?"#define "+L:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+N:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Yt?"#define TONE_MAPPING":"",t.toneMapping!==Yt?Ke.tonemapping_pars_fragment:"",t.toneMapping!==Yt?ud("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,fd("linearToOutputTexel",t.outputColorSpace),pd(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Cn).join(`
`)),d=mi(d),d=br(d,t),d=Cr(d,t),M=mi(M),M=br(M,t),M=Cr(M,t),d=Pr(d),M=Pr(M),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,y=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,u=["#define varying in",t.glslVersion===ur?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ur?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);const o=f+y+d,S=f+u+M,_=Tr(l,l.VERTEX_SHADER,o),x=Tr(l,l.FRAGMENT_SHADER,S);l.attachShader(R,_),l.attachShader(R,x),t.index0AttributeName!==void 0?l.bindAttribLocation(R,0,t.index0AttributeName):t.hasPositionAttribute===!0&&l.bindAttribLocation(R,0,"position"),l.linkProgram(R);function h(O){if(e.debug.checkShaderErrors){const F=l.getProgramInfoLog(R)||"",Z=l.getShaderInfoLog(_)||"",ee=l.getShaderInfoLog(x)||"",U=F.trim(),te=Z.trim(),j=ee.trim();let K=!0,se=!0;if(l.getProgramParameter(R,l.LINK_STATUS)===!1)if(K=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(l,R,_,x);else{const Q=Rr(l,_,"vertex"),re=Rr(l,x,"fragment");ft("WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(R,l.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+U+`
`+Q+`
`+re)}else U!==""?nt("WebGLProgram: Program Info Log:",U):(te===""||j==="")&&(se=!1);se&&(O.diagnostics={runnable:K,programLog:U,vertexShader:{log:te,prefix:y},fragmentShader:{log:j,prefix:u}})}l.deleteShader(_),l.deleteShader(x),r=new zn(l,R),v=_d(l,R)}let r;this.getUniforms=function(){return r===void 0&&h(this),r};let v;this.getAttributes=function(){return v===void 0&&h(this),v};let z=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=l.getProgramParameter(R,od)),z},this.destroy=function(){i.releaseStatesOfProgram(this),l.deleteProgram(R),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=sd++,this.cacheKey=n,this.usedTimes=1,this.program=R,this.vertexShader=_,this.fragmentShader=x,this}let Pd=0;class Ld{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n,t,i){const l=this._getShaderCacheForMaterial(n);return l.has(t)===!1&&(l.add(t),t.usedTimes++),l.has(i)===!1&&(l.add(i),i.usedTimes++),this}remove(n){const t=this.materialCache.get(n);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(n),this}getVertexShaderStage(n){return this._getShaderStage(n.vertexShader)}getFragmentShaderStage(n){return this._getShaderStage(n.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const t=this.materialCache;let i=t.get(n);return i===void 0&&(i=new Set,t.set(n,i)),i}_getShaderStage(n){const t=this.shaderCache;let i=t.get(n);return i===void 0&&(i=new wd(n),t.set(n,i)),i}}class wd{constructor(n){this.id=Pd++,this.code=n,this.usedTimes=0}}function Dd(e){return e===hn||e===ui||e===pi}function Ud(e,n,t,i,l,a){const d=new yo,M=new Ld,N=new Set,p=[],w=new Map,L=i.logarithmicDepthBuffer,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(r){return N.add(r),r===0?"uv":`uv${r}`}function R(r,v,z,O,F,Z){const ee=O.fog,U=F.geometry,te=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?O.environment:null,j=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,K=n.get(r.envMap||te,j),se=g[r.type];let Q=i.precision;r.precision!==null&&(Q=i.getMaxPrecision(r.precision),Q!==r.precision&&nt("WebGLProgram.getParameters:",r.precision,"not supported, using",Q,"instead."));const re=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,J=re!==void 0?re.length:0;let C=0;U.morphAttributes.position!==void 0&&(C=1),U.morphAttributes.normal!==void 0&&(C=2),U.morphAttributes.color!==void 0&&(C=3);let I,T,W,k;if(se){const Te=Vt[se];I=Te.vertexShader,T=Te.fragmentShader}else{I=r.vertexShader,T=r.fragmentShader;const Te=M.getVertexShaderStage(r),je=M.getFragmentShaderStage(r);M.update(r,Te,je),W=Te.id,k=je.id}const ue=e.getRenderTarget(),le=e.state.buffers.depth.getReversed(),Re=F.isInstancedMesh===!0,we=F.isBatchedMesh===!0,Le=!!r.map,Ve=!!r.matcap,qe=!!K,xe=qe&&K.isPMREMTexture===!0,Ye=!!r.aoMap,rt=!!r.lightMap,ct=!!r.bumpMap&&r.wireframe===!1,X=!!r.normalMap,ie=!!r.displacementMap,ce=!!r.emissiveMap,Se=!!r.metalnessMap,ve=!!r.roughnessMap,Ue=r.anisotropy>0,b=r.clearcoat>0,Ae=r.diffuseRoughness>0,Oe=r.dispersion>0,Fe=r.retroreflectivity>0,ae=r.iridescence>0,tt=r.sheen>0,Be=r.transmission>0,He=Ue&&!!r.anisotropyMap,m=b&&!!r.clearcoatMap,s=b&&!!r.clearcoatNormalMap,G=b&&!!r.clearcoatRoughnessMap,fe=Ae&&!!r.diffuseRoughnessMap,ne=ae&&!!r.iridescenceMap,ge=ae&&!!r.iridescenceThicknessMap,me=tt&&!!r.sheenColorMap,P=tt&&!!r.sheenRoughnessMap,B=!!r.specularMap,oe=!!r.specularColorMap,A=!!r.specularIntensityMap,$=Be&&!!r.transmissionMap,Y=Be&&!!r.thicknessMap,_e=!!r.gradientMap,pe=!!r.alphaMap,he=r.alphaTest>0,Ce=!!r.alphaHash,ke=!!r.extensions;let de=Yt;r.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(de=e.toneMapping);const Ge=xe?K.isCompressedCubeTexture?K.image[0].mipmaps:K.mipmaps:null,ze={shaderID:se,shaderType:r.type,shaderName:r.name,vertexShader:I,fragmentShader:T,defines:r.defines,customVertexShaderID:W,customFragmentShaderID:k,isRawShaderMaterial:r.isRawShaderMaterial===!0,glslVersion:r.glslVersion,precision:Q,batching:we,batchingColor:we&&F._colorsTexture!==null,instancing:Re,instancingColor:Re&&F.instanceColor!==null,instancingMorph:Re&&F.morphTexture!==null,outputColorSpace:ue===null?e.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:ut.workingColorSpace,alphaToCoverage:!!r.alphaToCoverage,map:Le,matcap:Ve,envMap:qe,envMapMode:qe&&K.mapping,envMapPMREM:xe,envMapMaxLod:xe?Ge.length-1:null,envMapSize:xe?Ge[0].width:null,aoMap:Ye,lightMap:rt,bumpMap:ct,normalMap:X,displacementMap:ie,emissiveMap:ce,normalMapObjectSpace:X&&r.normalMapType===Ro,normalMapTangentSpace:X&&r.normalMapType===Ni,packedNormalMap:X&&r.normalMapType===Ni&&Dd(r.normalMap.format),metalnessMap:Se,roughnessMap:ve,anisotropy:Ue,anisotropyMap:He,clearcoat:b,clearcoatMap:m,clearcoatNormalMap:s,clearcoatRoughnessMap:G,diffuseRoughness:Ae,diffuseRoughnessMap:fe,dispersion:Oe,retroreflection:Fe,iridescence:ae,iridescenceMap:ne,iridescenceThicknessMap:ge,sheen:tt,sheenColorMap:me,sheenRoughnessMap:P,specularMap:B,specularColorMap:oe,specularIntensityMap:A,transmission:Be,transmissionMap:$,thicknessMap:Y,gradientMap:_e,opaque:r.transparent===!1&&r.blending===kn&&r.alphaToCoverage===!1,alphaMap:pe,alphaTest:he,alphaHash:Ce,combine:r.combine,mapUv:Le&&E(r.map.channel),aoMapUv:Ye&&E(r.aoMap.channel),lightMapUv:rt&&E(r.lightMap.channel),bumpMapUv:ct&&E(r.bumpMap.channel),normalMapUv:X&&E(r.normalMap.channel),displacementMapUv:ie&&E(r.displacementMap.channel),emissiveMapUv:ce&&E(r.emissiveMap.channel),metalnessMapUv:Se&&E(r.metalnessMap.channel),roughnessMapUv:ve&&E(r.roughnessMap.channel),anisotropyMapUv:He&&E(r.anisotropyMap.channel),clearcoatMapUv:m&&E(r.clearcoatMap.channel),clearcoatNormalMapUv:s&&E(r.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&E(r.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:fe&&E(r.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&E(r.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&E(r.iridescenceThicknessMap.channel),sheenColorMapUv:me&&E(r.sheenColorMap.channel),sheenRoughnessMapUv:P&&E(r.sheenRoughnessMap.channel),specularMapUv:B&&E(r.specularMap.channel),specularColorMapUv:oe&&E(r.specularColorMap.channel),specularIntensityMapUv:A&&E(r.specularIntensityMap.channel),transmissionMapUv:$&&E(r.transmissionMap.channel),thicknessMapUv:Y&&E(r.thicknessMap.channel),alphaMapUv:pe&&E(r.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(X||Ue),vertexNormals:!!U.attributes.normal,vertexColors:r.vertexColors,vertexAlphas:r.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!U.attributes.uv&&(Le||pe),fog:!!ee,useFog:r.fog===!0,fogExp2:!!ee&&ee.isFogExp2,flatShading:r.wireframe===!1&&(r.flatShading===!0||U.attributes.normal===void 0&&X===!1&&(r.isMeshLambertMaterial||r.isMeshPhongMaterial||r.isMeshStandardMaterial||r.isMeshPhysicalMaterial)),sizeAttenuation:r.sizeAttenuation===!0,logarithmicDepthBuffer:L,reversedDepthBuffer:le,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:C,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numLightProbeGrids:Z.filter(Te=>Te.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:r.dithering,shadowMapEnabled:e.shadowMap.enabled&&z.length>0,shadowMapType:e.shadowMap.type,toneMapping:de,decodeVideoTexture:Le&&r.map.isVideoTexture===!0&&ut.getTransfer(r.map.colorSpace)===st,decodeVideoTextureEmissive:ce&&r.emissiveMap.isVideoTexture===!0&&ut.getTransfer(r.emissiveMap.colorSpace)===st,premultipliedAlpha:r.premultipliedAlpha,doubleSided:r.side===qt,flipSided:r.side===wt,useDepthPacking:r.depthPacking>=0,depthPacking:r.depthPacking||0,index0AttributeName:r.index0AttributeName,extensionClipCullDistance:ke&&r.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&r.extensions.multiDraw===!0||we)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:r.customProgramCacheKey()};return ze.vertexUv1s=N.has(1),ze.vertexUv2s=N.has(2),ze.vertexUv3s=N.has(3),N.clear(),ze}function y(r){const v=[];if(r.shaderID?v.push(r.shaderID):(v.push(r.customVertexShaderID),v.push(r.customFragmentShaderID)),r.defines!==void 0)for(const z in r.defines)v.push(z),v.push(r.defines[z]);return r.isRawShaderMaterial===!1&&(u(v,r),f(v,r),v.push(e.outputColorSpace)),v.push(r.customProgramCacheKey),v.join()}function u(r,v){r.push(v.precision),r.push(v.outputColorSpace),r.push(v.envMapMode),r.push(v.envMapPMREM),r.push(v.envMapMaxLod),r.push(v.envMapSize),r.push(v.mapUv),r.push(v.alphaMapUv),r.push(v.lightMapUv),r.push(v.aoMapUv),r.push(v.bumpMapUv),r.push(v.normalMapUv),r.push(v.displacementMapUv),r.push(v.emissiveMapUv),r.push(v.metalnessMapUv),r.push(v.roughnessMapUv),r.push(v.anisotropyMapUv),r.push(v.clearcoatMapUv),r.push(v.clearcoatNormalMapUv),r.push(v.clearcoatRoughnessMapUv),r.push(v.diffuseRoughnessMapUv),r.push(v.iridescenceMapUv),r.push(v.iridescenceThicknessMapUv),r.push(v.sheenColorMapUv),r.push(v.sheenRoughnessMapUv),r.push(v.specularMapUv),r.push(v.specularColorMapUv),r.push(v.specularIntensityMapUv),r.push(v.transmissionMapUv),r.push(v.thicknessMapUv),r.push(v.combine),r.push(v.fogExp2),r.push(v.sizeAttenuation),r.push(v.morphTargetsCount),r.push(v.numSunLights),r.push(v.numDirLights),r.push(v.numPointLights),r.push(v.numSpotLights),r.push(v.numSpotLightMaps),r.push(v.numHemiLights),r.push(v.numRectAreaLights),r.push(v.numSunLightShadows),r.push(v.numDirLightShadows),r.push(v.numPointLightShadows),r.push(v.numSpotLightShadows),r.push(v.numSpotLightShadowsWithMaps),r.push(v.numLightProbes),r.push(v.numLightProbeGrids),r.push(v.shadowMapType),r.push(v.toneMapping),r.push(v.numClippingPlanes),r.push(v.numClipIntersection),r.push(v.depthPacking)}function f(r,v){d.disableAll(),v.instancing&&d.enable(0),v.instancingColor&&d.enable(1),v.instancingMorph&&d.enable(2),v.matcap&&d.enable(3),v.envMap&&d.enable(4),v.normalMapObjectSpace&&d.enable(5),v.normalMapTangentSpace&&d.enable(6),v.clearcoat&&d.enable(7),v.iridescence&&d.enable(8),v.alphaTest&&d.enable(9),v.vertexColors&&d.enable(10),v.vertexAlphas&&d.enable(11),v.vertexUv1s&&d.enable(12),v.vertexUv2s&&d.enable(13),v.vertexUv3s&&d.enable(14),v.vertexTangents&&d.enable(15),v.anisotropy&&d.enable(16),v.alphaHash&&d.enable(17),v.batching&&d.enable(18),v.dispersion&&d.enable(19),v.retroreflection&&d.enable(24),v.diffuseRoughness&&d.enable(25),v.batchingColor&&d.enable(20),v.gradientMap&&d.enable(21),v.packedNormalMap&&d.enable(22),v.vertexNormals&&d.enable(23),r.push(d.mask),d.disableAll(),v.fog&&d.enable(0),v.useFog&&d.enable(1),v.flatShading&&d.enable(2),v.logarithmicDepthBuffer&&d.enable(3),v.reversedDepthBuffer&&d.enable(4),v.skinning&&d.enable(5),v.morphTargets&&d.enable(6),v.morphNormals&&d.enable(7),v.morphColors&&d.enable(8),v.premultipliedAlpha&&d.enable(9),v.shadowMapEnabled&&d.enable(10),v.doubleSided&&d.enable(11),v.flipSided&&d.enable(12),v.useDepthPacking&&d.enable(13),v.dithering&&d.enable(14),v.transmission&&d.enable(15),v.sheen&&d.enable(16),v.opaque&&d.enable(17),v.pointsUvs&&d.enable(18),v.decodeVideoTexture&&d.enable(19),v.decodeVideoTextureEmissive&&d.enable(20),v.alphaToCoverage&&d.enable(21),v.numLightProbeGrids>0&&d.enable(22),v.hasPositionAttribute&&d.enable(23),r.push(d.mask)}function o(r){const v=g[r.type];let z;if(v){const O=Vt[v];z=Ao.clone(O.uniforms)}else z=r.uniforms;return z}function S(r,v){let z=w.get(v);return z!==void 0?++z.usedTimes:(z=new Cd(e,v,r,l),p.push(z),w.set(v,z)),z}function _(r){if(--r.usedTimes===0){const v=p.indexOf(r);p[v]=p[p.length-1],p.pop(),w.delete(r.cacheKey),r.destroy()}}function x(r){M.remove(r)}function h(){M.dispose()}return{getParameters:R,getProgramCacheKey:y,getUniforms:o,acquireProgram:S,releaseProgram:_,releaseShaderCache:x,programs:p,dispose:h}}function Id(){let e=new WeakMap;function n(d){return e.has(d)}function t(d){let M=e.get(d);return M===void 0&&(M={},e.set(d,M)),M}function i(d){e.delete(d)}function l(d,M,N){e.get(d)[M]=N}function a(){e=new WeakMap}return{has:n,get:t,remove:i,update:l,dispose:a}}function Nd(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.materialVariant!==n.materialVariant?e.materialVariant-n.materialVariant:e.z!==n.z?e.z-n.z:e.id-n.id}function wr(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function Dr(){const e=[];let n=0;const t=[],i=[],l=[];function a(){n=0,t.length=0,i.length=0,l.length=0}function d(g){let E=0;return g.isInstancedMesh&&(E+=2),g.isSkinnedMesh&&(E+=1),E}function M(g,E,R,y,u,f){let o=e[n];return o===void 0?(o={id:g.id,object:g,geometry:E,material:R,materialVariant:d(g),groupOrder:y,renderOrder:g.renderOrder,z:u,group:f},e[n]=o):(o.id=g.id,o.object=g,o.geometry=E,o.material=R,o.materialVariant=d(g),o.groupOrder=y,o.renderOrder=g.renderOrder,o.z=u,o.group=f),n++,o}function N(g,E,R,y,u,f,o){o.reversedDepth===!0&&(u=-u);const S=M(g,E,R,y,u,f);R.transmission>0?i.push(S):R.transparent===!0?l.push(S):t.push(S)}function p(g,E,R,y,u,f){const o=M(g,E,R,y,u,f);R.transmission>0?i.unshift(o):R.transparent===!0?l.unshift(o):t.unshift(o)}function w(g,E){t.length>1&&t.sort(g||Nd),i.length>1&&i.sort(E||wr),l.length>1&&l.sort(E||wr)}function L(){for(let g=n,E=e.length;g<E;g++){const R=e[g];if(R.id===null)break;R.id=null,R.object=null,R.geometry=null,R.material=null,R.group=null}}return{opaque:t,transmissive:i,transparent:l,init:a,push:N,unshift:p,finish:L,sort:w}}function yd(){let e=new WeakMap;function n(i,l){const a=e.get(i);let d;return a===void 0?(d=new Dr,e.set(i,[d])):l>=a.length?(d=new Dr,a.push(d)):d=a[l],d}function t(){e=new WeakMap}return{get:n,dispose:t}}function Od(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={direction:new We,color:new lt};break;case"SpotLight":t={position:new We,direction:new We,color:new lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new We,color:new lt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new We,skyColor:new lt,groundColor:new lt};break;case"RectAreaLight":t={color:new lt,position:new We,halfWidth:new We,halfHeight:new We};break}return e[n.id]=t,t}}}function Fd(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}let Bd=0;function Gd(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function Hd(e){const n=new Od,t=Fd(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)i.probe.push(new We);const l=new We,a=new yt,d=new yt;function M(p){let w=0,L=0,g=0;for(let Z=0;Z<9;Z++)i.probe[Z].set(0,0,0);let E=0,R=0,y=0,u=0,f=0,o=0,S=0,_=0,x=0,h=0,r=0,v=0,z=0,O=0;p.sort(Gd);for(let Z=0,ee=p.length;Z<ee;Z++){const U=p[Z],te=U.color,j=U.intensity,K=U.distance;let se=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===hn?se=U.shadow.map.texture:se=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)w+=te.r*j,L+=te.g*j,g+=te.b*j;else if(U.isLightProbe){for(let Q=0;Q<9;Q++)i.probe[Q].addScaledVector(U.sh.coefficients[Q],j);O++}else if(U.isSunLight){const Q=n.get(U);if(Q.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const re=U.shadow,J=t.get(U);J.shadowIntensity=re.intensity,J.shadowBias=re.bias,J.shadowNormalBias=re.normalBias,J.shadowRadius=re.radius,J.shadowMapSize.copy(re.mapSize).multiply(re.getFrameExtents()),i.sunShadow[R]=J,i.sunShadowMap[R]=se;const C=re.getViewportCount();for(let I=0;I<C;I++)i.sunShadowMatrix[y+I]=re.getMatrix(I),i.sunShadowCascade[y+I]=re._cascadeData[I];y+=C,R++}i.sun[E]=Q,E++}else if(U.isDirectionalLight){const Q=n.get(U);if(Q.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const re=U.shadow,J=t.get(U);J.shadowIntensity=re.intensity,J.shadowBias=re.bias,J.shadowNormalBias=re.normalBias,J.shadowRadius=re.radius,J.shadowMapSize=re.mapSize,i.directionalShadow[u]=J,i.directionalShadowMap[u]=se,i.directionalShadowMatrix[u]=U.shadow.matrix,x++}i.directional[u]=Q,u++}else if(U.isSpotLight){const Q=n.get(U);Q.position.setFromMatrixPosition(U.matrixWorld),Q.color.copy(te).multiplyScalar(j),Q.distance=K,Q.coneCos=Math.cos(U.angle),Q.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),Q.decay=U.decay,i.spot[o]=Q;const re=U.shadow;if(U.map&&(i.spotLightMap[v]=U.map,v++,re.updateMatrices(U),U.castShadow&&z++),i.spotLightMatrix[o]=re.matrix,U.castShadow){const J=t.get(U);J.shadowIntensity=re.intensity,J.shadowBias=re.bias,J.shadowNormalBias=re.normalBias,J.shadowRadius=re.radius,J.shadowMapSize=re.mapSize,i.spotShadow[o]=J,i.spotShadowMap[o]=se,r++}o++}else if(U.isRectAreaLight){const Q=n.get(U);Q.color.copy(te).multiplyScalar(j),Q.halfWidth.set(U.width*.5,0,0),Q.halfHeight.set(0,U.height*.5,0),i.rectArea[S]=Q,S++}else if(U.isPointLight){const Q=n.get(U);if(Q.color.copy(U.color).multiplyScalar(U.intensity),Q.distance=U.distance,Q.decay=U.decay,U.castShadow){const re=U.shadow,J=t.get(U);J.shadowIntensity=re.intensity,J.shadowBias=re.bias,J.shadowNormalBias=re.normalBias,J.shadowRadius=re.radius,J.shadowMapSize=re.mapSize,J.shadowCameraNear=re.camera.near,J.shadowCameraFar=re.camera.far,i.pointShadow[f]=J,i.pointShadowMap[f]=se,i.pointShadowMatrix[f]=U.shadow.matrix,h++}i.point[f]=Q,f++}else if(U.isHemisphereLight){const Q=n.get(U);Q.skyColor.copy(U.color).multiplyScalar(j),Q.groundColor.copy(U.groundColor).multiplyScalar(j),i.hemi[_]=Q,_++}}S>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=be.LTC_FLOAT_1,i.rectAreaLTC2=be.LTC_FLOAT_2):(i.rectAreaLTC1=be.LTC_HALF_1,i.rectAreaLTC2=be.LTC_HALF_2)),i.ambient[0]=w,i.ambient[1]=L,i.ambient[2]=g;const F=i.hash;(F.sunLength!==E||F.directionalLength!==u||F.pointLength!==f||F.spotLength!==o||F.rectAreaLength!==S||F.hemiLength!==_||F.numSunShadows!==R||F.numDirectionalShadows!==x||F.numPointShadows!==h||F.numSpotShadows!==r||F.numSpotMaps!==v||F.numLightProbes!==O)&&(i.sun.length=E,i.directional.length=u,i.spot.length=o,i.rectArea.length=S,i.point.length=f,i.hemi.length=_,i.sunShadow.length=R,i.sunShadowMap.length=R,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.directionalShadowMatrix.length=x,i.pointShadow.length=h,i.pointShadowMap.length=h,i.pointShadowMatrix.length=h,i.spotShadow.length=r,i.spotShadowMap.length=r,i.spotLightMatrix.length=r+v-z,i.spotLightMap.length=v,i.numSpotLightShadowsWithMaps=z,i.numLightProbes=O,F.sunLength=E,F.directionalLength=u,F.pointLength=f,F.spotLength=o,F.rectAreaLength=S,F.hemiLength=_,F.numSunShadows=R,F.numDirectionalShadows=x,F.numPointShadows=h,F.numSpotShadows=r,F.numSpotMaps=v,F.numLightProbes=O,i.version=Bd++)}function N(p,w){let L=0,g=0,E=0,R=0,y=0,u=0;const f=w.matrixWorldInverse;for(let o=0,S=p.length;o<S;o++){const _=p[o];if(_.isSunLight){const x=i.sun[L];x.direction.setFromMatrixPosition(_.matrixWorld),x.direction.transformDirection(f),L++}else if(_.isDirectionalLight){const x=i.directional[g];x.direction.setFromMatrixPosition(_.matrixWorld),l.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(l),x.direction.transformDirection(f),g++}else if(_.isSpotLight){const x=i.spot[R];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(f),x.direction.setFromMatrixPosition(_.matrixWorld),l.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(l),x.direction.transformDirection(f),R++}else if(_.isRectAreaLight){const x=i.rectArea[y];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(f),d.identity(),a.copy(_.matrixWorld),a.premultiply(f),d.extractRotation(a),x.halfWidth.set(_.width*.5,0,0),x.halfHeight.set(0,_.height*.5,0),x.halfWidth.applyMatrix4(d),x.halfHeight.applyMatrix4(d),y++}else if(_.isPointLight){const x=i.point[E];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(f),E++}else if(_.isHemisphereLight){const x=i.hemi[u];x.direction.setFromMatrixPosition(_.matrixWorld),x.direction.transformDirection(f),u++}}}return{setup:M,setupView:N,state:i}}function Ur(e){const n=new Hd(e),t=[],i=[],l=[];function a(L){w.camera=L,t.length=0,i.length=0,l.length=0}function d(L){L.isLightProbeGrid?l.push(L):t.push(L)}function M(L){i.push(L)}function N(){n.setup(t),l.sort((L,g)=>L.priority-g.priority||L.id-g.id)}function p(L){n.setupView(t,L)}const w={lightsArray:t,shadowsArray:i,lightProbeGridArray:l,camera:null,lights:n,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:w,setupLights:N,setupLightsView:p,pushLight:d,pushShadow:M}}function Vd(e){let n=new WeakMap;function t(l,a=0){const d=n.get(l);let M;return d===void 0?(M=new Ur(e),n.set(l,[M])):a>=d.length?(M=new Ur(e),d.push(M)):M=d[a],M}function i(){n=new WeakMap}return{get:t,dispose:i}}const kd=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Wd=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,zd=[new We(1,0,0),new We(-1,0,0),new We(0,1,0),new We(0,-1,0),new We(0,0,1),new We(0,0,-1)],Xd=[new We(0,-1,0),new We(0,-1,0),new We(0,0,1),new We(0,0,-1),new We(0,-1,0),new We(0,-1,0)],Ir=new yt,xn=new We,ai=new We;function qd(e,n,t){let i=new Gr;const l=new Rt,a=new Rt,d=new Lt,M=new no,N=new io,p={},w=t.maxTextureSize,L={[Pn]:wt,[wt]:Pn,[qt]:qt},g=new pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Rt},radius:{value:4}},vertexShader:kd,fragmentShader:Wd}),E=g.clone();E.defines.HORIZONTAL_PASS=1;const R=new gi;R.setAttribute("position",new vi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new Ft(R,g),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hn;let f=this.type;this.render=function(h,r,v){if(u.enabled===!1||u.autoUpdate===!1&&u.needsUpdate===!1||h.length===0)return;this.type===ro&&(nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Hn);const z=e.getRenderTarget(),O=e.getActiveCubeFace(),F=e.getActiveMipmapLevel(),Z=e.state;Z.setBlending(un),Z.buffers.depth.getReversed()===!0?Z.buffers.color.setClear(0,0,0,0):Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);const ee=f!==this.type;ee&&r.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(te=>te.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,te=h.length;U<te;U++){const j=h[U],K=j.shadow;if(K===void 0){nt("WebGLShadowMap:",j,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;l.copy(K.mapSize);const se=K.getFrameExtents();l.multiply(se),a.copy(K.mapSize),(l.x>w||l.y>w)&&(l.x>w&&(a.x=Math.floor(w/se.x),l.x=a.x*se.x,K.mapSize.x=a.x),l.y>w&&(a.y=Math.floor(w/se.y),l.y=a.y*se.y,K.mapSize.y=a.y));const Q=e.state.buffers.depth.getReversed();if(K.camera._reversedDepth=Q,K.map===null||ee===!0){if(K.map!==null&&(K.map.depthTexture!==null&&(K.map.depthTexture.dispose(),K.map.depthTexture=null),K.map.dispose()),this.type===Rn){if(j.isPointLight){nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}K.map=new Wt(l.x,l.y,{format:hn,type:$t,minFilter:Ot,magFilter:Ot,generateMipmaps:!1}),K.map.texture.name=j.name+".shadowMap",K.map.depthTexture=new Ln(l.x,l.y,Jt),K.map.depthTexture.name=j.name+".shadowMapDepth",K.map.depthTexture.format=wn,K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=on,K.map.depthTexture.magFilter=on}else j.isPointLight?(K.map=new Ei(l.x),K.map.depthTexture=new Wr(l.x,ln)):(K.map=new Wt(l.x,l.y),K.map.depthTexture=new Ln(l.x,l.y,ln)),K.map.depthTexture.name=j.name+".shadowMap",K.map.depthTexture.format=wn,this.type===Hn?(K.map.depthTexture.compareFunction=Q?Hr:Vr,K.map.depthTexture.minFilter=Ot,K.map.depthTexture.magFilter=Ot):(K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=on,K.map.depthTexture.magFilter=on);K.camera.updateProjectionMatrix()}K.map.isWebGLCubeRenderTarget!==!0&&(K.map.width!==l.x||K.map.height!==l.y)&&K.map.setSize(l.x,l.y);const re=K.map.isWebGLCubeRenderTarget?6:K.getViewportCount();j.isPointLight!==!0&&K.updateMatrices(j,v);const J=(K.camera.layers.mask&4294967294)!==0?K.camera.layers:v.layers;for(let C=0;C<re;C++){const I=K.getCamera(C);if(j.isPointLight){const T=K.camera,W=K.matrix,k=j.distance||T.far;k!==T.far&&(T.far=k,T.updateProjectionMatrix()),xn.setFromMatrixPosition(j.matrixWorld),T.position.copy(xn),ai.copy(T.position),ai.add(zd[C]),T.up.copy(Xd[C]),T.lookAt(ai),T.updateMatrixWorld(),W.makeTranslation(-xn.x,-xn.y,-xn.z),Ir.multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse),K._frustum.setFromProjectionMatrix(Ir,T.coordinateSystem,T.reversedDepth)}if(K.map.isWebGLCubeRenderTarget)e.setRenderTarget(K.map,C),e.clear();else{C===0&&(e.setRenderTarget(K.map),e.clear());const T=K.getViewport(C);d.set(a.x*T.x,a.y*T.y,a.x*T.z,a.y*T.w),Z.viewport(d)}i=K.getFrustum(C),_(r,v,I,j,J,this.type)}K.isPointLightShadow!==!0&&this.type===Rn&&o(K,v),K.needsUpdate=!1}f=this.type,u.needsUpdate=!1,e.setRenderTarget(z,O,F)};function o(h,r){const v=n.update(y);g.defines.VSM_SAMPLES!==h.blurSamples&&(g.defines.VSM_SAMPLES=h.blurSamples,E.defines.VSM_SAMPLES=h.blurSamples,g.needsUpdate=!0,E.needsUpdate=!0),h.mapPass===null?h.mapPass=new Wt(l.x,l.y,{format:hn,type:$t}):(h.mapPass.width!==h.map.width||h.mapPass.height!==h.map.height)&&h.mapPass.setSize(h.map.width,h.map.height),g.uniforms.shadow_pass.value=h.map.depthTexture,g.uniforms.resolution.value.set(h.map.width,h.map.height),g.uniforms.radius.value=h.radius,e.setRenderTarget(h.mapPass),e.clear(),e.renderBufferDirect(r,null,v,g,y,null),E.uniforms.shadow_pass.value=h.mapPass.texture,E.uniforms.resolution.value.set(h.map.width,h.map.height),E.uniforms.radius.value=h.radius,e.setRenderTarget(h.map),e.clear(),e.renderBufferDirect(r,null,v,E,y,null)}function S(h,r,v,z){let O=null;const F=v.isPointLight===!0?h.customDistanceMaterial:h.customDepthMaterial;if(F!==void 0)O=F;else if(O=v.isPointLight===!0?N:M,e.localClippingEnabled&&r.clipShadows===!0&&Array.isArray(r.clippingPlanes)&&r.clippingPlanes.length!==0||r.displacementMap&&r.displacementScale!==0||r.alphaMap&&r.alphaTest>0||r.map&&r.alphaTest>0||r.alphaToCoverage===!0){const Z=O.uuid,ee=r.uuid;let U=p[Z];U===void 0&&(U={},p[Z]=U);let te=U[ee];te===void 0&&(te=O.clone(),U[ee]=te,r.addEventListener("dispose",x)),O=te}if(O.visible=r.visible,O.wireframe=r.wireframe,z===Rn?O.side=r.shadowSide!==null?r.shadowSide:r.side:O.side=r.shadowSide!==null?r.shadowSide:L[r.side],O.alphaMap=r.alphaMap,O.alphaTest=r.alphaToCoverage===!0?.5:r.alphaTest,O.map=r.map,O.clipShadows=r.clipShadows,O.clippingPlanes=r.clippingPlanes,O.clipIntersection=r.clipIntersection,O.displacementMap=r.displacementMap,O.displacementScale=r.displacementScale,O.displacementBias=r.displacementBias,O.wireframeLinewidth=r.wireframeLinewidth,O.linewidth=r.linewidth,v.isPointLight===!0&&O.isMeshDistanceMaterial===!0){const Z=e.properties.get(O);Z.light=v}return O}function _(h,r,v,z,O,F){if(h.visible===!1)return;if(h.layers.test(O)&&(h.isMesh||h.isLine||h.isPoints)&&(h.castShadow||h.receiveShadow&&F===Rn)&&(!h.frustumCulled||h.intersectsFrustum(i))){h.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,h.matrixWorld);const U=n.update(h),te=h.material;if(Array.isArray(te)){const j=U.groups;for(let K=0,se=j.length;K<se;K++){const Q=j[K],re=te[Q.materialIndex];if(re&&re.visible){const J=S(h,re,z,F);h.onBeforeShadow(e,h,r,v,U,J,Q),e.renderBufferDirect(v,null,U,J,h,Q),h.onAfterShadow(e,h,r,v,U,J,Q)}}}else if(te.visible){const j=S(h,te,z,F);h.onBeforeShadow(e,h,r,v,U,j,null),e.renderBufferDirect(v,null,U,j,h,null),h.onAfterShadow(e,h,r,v,U,j,null)}}const ee=h.children;for(let U=0,te=ee.length;U<te;U++)_(ee[U],r,v,z,O,F)}function x(h){h.target.removeEventListener("dispose",x);for(const v in p){const z=p[v],O=h.target.uuid;O in z&&(z[O].dispose(),delete z[O])}}}function Yd(e,n){function t(){let A=!1;const $=new Lt;let Y=null;const _e=new Lt(0,0,0,0);return{setMask:function(pe){Y!==pe&&!A&&(e.colorMask(pe,pe,pe,pe),Y=pe)},setLocked:function(pe){A=pe},setClear:function(pe,he,Ce,ke,de){de===!0&&(pe*=ke,he*=ke,Ce*=ke),$.set(pe,he,Ce,ke),_e.equals($)===!1&&(e.clearColor(pe,he,Ce,ke),_e.copy($))},reset:function(){A=!1,Y=null,_e.set(-1,0,0,0)}}}function i(){let A=!1,$=!1,Y=null,_e=null,pe=null;return{setReversed:function(he){if($!==he){const Ce=n.get("EXT_clip_control");he?Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.ZERO_TO_ONE_EXT):Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.NEGATIVE_ONE_TO_ONE_EXT),$=he;const ke=pe;pe=null,this.setClear(ke)}},getReversed:function(){return $},setTest:function(he){he?le(e.DEPTH_TEST):Re(e.DEPTH_TEST)},setMask:function(he){Y!==he&&!A&&(e.depthMask(he),Y=he)},setFunc:function(he){if($&&(he=Wo[he]),_e!==he){switch(he){case Eo:e.depthFunc(e.NEVER);break;case So:e.depthFunc(e.ALWAYS);break;case vo:e.depthFunc(e.LESS);break;case Li:e.depthFunc(e.LEQUAL);break;case go:e.depthFunc(e.EQUAL);break;case _o:e.depthFunc(e.GEQUAL);break;case mo:e.depthFunc(e.GREATER);break;case ho:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}_e=he}},setLocked:function(he){A=he},setClear:function(he){pe!==he&&(pe=he,$&&(he=1-he),e.clearDepth(he))},reset:function(){A=!1,Y=null,_e=null,pe=null,$=!1}}}function l(){let A=!1,$=null,Y=null,_e=null,pe=null,he=null,Ce=null,ke=null,de=null;return{setTest:function(Ge){A||(Ge?le(e.STENCIL_TEST):Re(e.STENCIL_TEST))},setMask:function(Ge){$!==Ge&&!A&&(e.stencilMask(Ge),$=Ge)},setFunc:function(Ge,ze,Te){(Y!==Ge||_e!==ze||pe!==Te)&&(e.stencilFunc(Ge,ze,Te),Y=Ge,_e=ze,pe=Te)},setOp:function(Ge,ze,Te){(he!==Ge||Ce!==ze||ke!==Te)&&(e.stencilOp(Ge,ze,Te),he=Ge,Ce=ze,ke=Te)},setLocked:function(Ge){A=Ge},setClear:function(Ge){de!==Ge&&(e.clearStencil(Ge),de=Ge)},reset:function(){A=!1,$=null,Y=null,_e=null,pe=null,he=null,Ce=null,ke=null,de=null}}}const a=new t,d=new i,M=new l;let N={};const p=new WeakMap;let w={},L={},g={},E=new WeakMap,R=[],y=null,u=!1,f=null,o=null,S=null,_=null,x=null,h=null,r=null,v=new lt(0,0,0),z=0,O=!1,F=null,Z=null,ee=null,U=null,te=null;const j=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let K=!1,se=0;const Q=e.getParameter(e.VERSION);Q.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(Q)[1]),K=se>=1):Q.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),K=se>=2);let re=null,J={};const C=e.getParameter(e.SCISSOR_BOX),I=e.getParameter(e.VIEWPORT),T=new Lt().fromArray(C),W=new Lt().fromArray(I);function k(A,$,Y,_e){const pe=new Uint8Array(4),he=e.createTexture();e.bindTexture(A,he),e.texParameteri(A,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(A,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Ce=0;Ce<Y;Ce++)A===e.TEXTURE_3D||A===e.TEXTURE_2D_ARRAY?e.texImage3D($,0,e.RGBA,1,1,_e,0,e.RGBA,e.UNSIGNED_BYTE,pe):e.texImage2D($+Ce,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,pe);return he}const ue={};ue[e.TEXTURE_2D]=k(e.TEXTURE_2D,e.TEXTURE_2D,1),ue[e.TEXTURE_CUBE_MAP]=k(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[e.TEXTURE_2D_ARRAY]=k(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ue[e.TEXTURE_3D]=k(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),d.setClear(1),M.setClear(0),le(e.DEPTH_TEST),d.setFunc(Li),ct(!1),X(Di),le(e.CULL_FACE),Ye(un);function le(A){w[A]!==!0&&(e.enable(A),w[A]=!0)}function Re(A){w[A]!==!1&&(e.disable(A),w[A]=!1)}function we(A,$){return g[A]!==$?(e.bindFramebuffer(A,$),g[A]=$,A===e.DRAW_FRAMEBUFFER&&(g[e.FRAMEBUFFER]=$),A===e.FRAMEBUFFER&&(g[e.DRAW_FRAMEBUFFER]=$),!0):!1}function Le(A,$){let Y=R,_e=!1;if(A){Y=E.get($),Y===void 0&&(Y=[],E.set($,Y));const pe=A.textures;if(Y.length!==pe.length||Y[0]!==e.COLOR_ATTACHMENT0){for(let he=0,Ce=pe.length;he<Ce;he++)Y[he]=e.COLOR_ATTACHMENT0+he;Y.length=pe.length,_e=!0}}else Y[0]!==e.BACK&&(Y[0]=e.BACK,_e=!0);_e&&e.drawBuffers(Y)}function Ve(A){return y!==A?(e.useProgram(A),y=A,!0):!1}const qe={[Mn]:e.FUNC_ADD,[Ua]:e.FUNC_SUBTRACT,[Da]:e.FUNC_REVERSE_SUBTRACT};qe[zo]=e.MIN,qe[Xo]=e.MAX;const xe={[Ya]:e.ZERO,[qa]:e.ONE,[Xa]:e.SRC_COLOR,[za]:e.SRC_ALPHA,[Wa]:e.SRC_ALPHA_SATURATE,[ka]:e.DST_COLOR,[Va]:e.DST_ALPHA,[Ha]:e.ONE_MINUS_SRC_COLOR,[Ga]:e.ONE_MINUS_SRC_ALPHA,[Ba]:e.ONE_MINUS_DST_COLOR,[Fa]:e.ONE_MINUS_DST_ALPHA,[Oa]:e.CONSTANT_COLOR,[ya]:e.ONE_MINUS_CONSTANT_COLOR,[Na]:e.CONSTANT_ALPHA,[Ia]:e.ONE_MINUS_CONSTANT_ALPHA};function Ye(A,$,Y,_e,pe,he,Ce,ke,de,Ge){if(A===un){u===!0&&(Re(e.BLEND),u=!1);return}if(u===!1&&(le(e.BLEND),u=!0),A!==To){if(A!==f||Ge!==O){if((o!==Mn||x!==Mn)&&(e.blendEquation(e.FUNC_ADD),o=Mn,x=Mn),Ge)switch(A){case kn:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case ci:e.blendFunc(e.ONE,e.ONE);break;case Ii:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Ui:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:ft("WebGLState: Invalid blending: ",A);break}else switch(A){case kn:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case ci:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Ii:ft("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ui:ft("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ft("WebGLState: Invalid blending: ",A);break}S=null,_=null,h=null,r=null,v.set(0,0,0),z=0,f=A,O=Ge}return}pe=pe||$,he=he||Y,Ce=Ce||_e,($!==o||pe!==x)&&(e.blendEquationSeparate(qe[$],qe[pe]),o=$,x=pe),(Y!==S||_e!==_||he!==h||Ce!==r)&&(e.blendFuncSeparate(xe[Y],xe[_e],xe[he],xe[Ce]),S=Y,_=_e,h=he,r=Ce),(ke.equals(v)===!1||de!==z)&&(e.blendColor(ke.r,ke.g,ke.b,de),v.copy(ke),z=de),f=A,O=!1}function rt(A,$){A.side===qt?Re(e.CULL_FACE):le(e.CULL_FACE);let Y=A.side===wt;$&&(Y=!Y),ct(Y),A.blending===kn&&A.transparent===!1?Ye(un):Ye(A.blending,A.blendEquation,A.blendSrc,A.blendDst,A.blendEquationAlpha,A.blendSrcAlpha,A.blendDstAlpha,A.blendColor,A.blendAlpha,A.premultipliedAlpha),d.setFunc(A.depthFunc),d.setTest(A.depthTest),d.setMask(A.depthWrite),a.setMask(A.colorWrite);const _e=A.stencilWrite;M.setTest(_e),_e&&(M.setMask(A.stencilWriteMask),M.setFunc(A.stencilFunc,A.stencilRef,A.stencilFuncMask),M.setOp(A.stencilFail,A.stencilZFail,A.stencilZPass)),ce(A.polygonOffset,A.polygonOffsetFactor,A.polygonOffsetUnits),A.alphaToCoverage===!0?le(e.SAMPLE_ALPHA_TO_COVERAGE):Re(e.SAMPLE_ALPHA_TO_COVERAGE)}function ct(A){F!==A&&(A?e.frontFace(e.CW):e.frontFace(e.CCW),F=A)}function X(A){A!==Mo?(le(e.CULL_FACE),A!==Z&&(A===Di?e.cullFace(e.BACK):A===xo?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Re(e.CULL_FACE),Z=A}function ie(A){A!==ee&&(K&&e.lineWidth(A),ee=A)}function ce(A,$,Y){A?(le(e.POLYGON_OFFSET_FILL),(U!==$||te!==Y)&&(U=$,te=Y,d.getReversed()&&($=-$,Y=-Y),e.polygonOffset($,Y))):Re(e.POLYGON_OFFSET_FILL)}function Se(A){A?le(e.SCISSOR_TEST):Re(e.SCISSOR_TEST)}function ve(A){A===void 0&&(A=e.TEXTURE0+j-1),re!==A&&(e.activeTexture(A),re=A)}function Ue(A,$,Y){Y===void 0&&(re===null?Y=e.TEXTURE0+j-1:Y=re);let _e=J[Y];_e===void 0&&(_e={type:void 0,texture:void 0},J[Y]=_e),(_e.type!==A||_e.texture!==$)&&(re!==Y&&(e.activeTexture(Y),re=Y),e.bindTexture(A,$||ue[A]),_e.type=A,_e.texture=$)}function b(){const A=J[re];A!==void 0&&A.type!==void 0&&(e.bindTexture(A.type,null),A.type=void 0,A.texture=void 0)}function Ae(){try{e.compressedTexImage2D(...arguments)}catch(A){ft("WebGLState:",A)}}function Oe(){try{e.compressedTexImage3D(...arguments)}catch(A){ft("WebGLState:",A)}}function Fe(){try{e.texSubImage2D(...arguments)}catch(A){ft("WebGLState:",A)}}function ae(){try{e.texSubImage3D(...arguments)}catch(A){ft("WebGLState:",A)}}function tt(){try{e.compressedTexSubImage2D(...arguments)}catch(A){ft("WebGLState:",A)}}function Be(){try{e.compressedTexSubImage3D(...arguments)}catch(A){ft("WebGLState:",A)}}function He(){try{e.texStorage2D(...arguments)}catch(A){ft("WebGLState:",A)}}function m(){try{e.texStorage3D(...arguments)}catch(A){ft("WebGLState:",A)}}function s(){try{e.texImage2D(...arguments)}catch(A){ft("WebGLState:",A)}}function G(){try{e.texImage3D(...arguments)}catch(A){ft("WebGLState:",A)}}function fe(A){return L[A]!==void 0?L[A]:e.getParameter(A)}function ne(A,$){L[A]!==$&&(e.pixelStorei(A,$),L[A]=$)}function ge(A){T.equals(A)===!1&&(e.scissor(A.x,A.y,A.z,A.w),T.copy(A))}function me(A){W.equals(A)===!1&&(e.viewport(A.x,A.y,A.z,A.w),W.copy(A))}function P(A,$){let Y=p.get($);Y===void 0&&(Y=new WeakMap,p.set($,Y));let _e=Y.get(A);_e===void 0&&(_e=e.getUniformBlockIndex($,A.name),e.uniformBlockBinding($,_e,_e),Y.set(A,_e))}function B(A,$,Y){const pe=p.get($).get(A);N[pe]!==Y&&(e.bindBufferBase(e.UNIFORM_BUFFER,pe,Y),N[pe]=Y)}function oe(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),d.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),w={},L={},re=null,J={},g={},N={},E=new WeakMap,R=[],y=null,u=!1,f=null,o=null,S=null,_=null,x=null,h=null,r=null,v=new lt(0,0,0),z=0,O=!1,F=null,Z=null,ee=null,U=null,te=null,T.set(0,0,e.canvas.width,e.canvas.height),W.set(0,0,e.canvas.width,e.canvas.height),a.reset(),d.reset(),M.reset()}return{buffers:{color:a,depth:d,stencil:M},enable:le,disable:Re,bindFramebuffer:we,drawBuffers:Le,useProgram:Ve,setBlending:Ye,setMaterial:rt,setFlipSided:ct,setCullFace:X,setLineWidth:ie,setPolygonOffset:ce,setScissorTest:Se,activeTexture:ve,bindTexture:Ue,unbindTexture:b,compressedTexImage2D:Ae,compressedTexImage3D:Oe,texImage2D:s,texImage3D:G,pixelStorei:ne,getParameter:fe,updateUBOMapping:P,uniformBlockBinding:B,texStorage2D:He,texStorage3D:m,texSubImage2D:Fe,texSubImage3D:ae,compressedTexSubImage2D:tt,compressedTexSubImage3D:Be,scissor:ge,viewport:me,reset:oe}}function Kd(e,n,t,i,l,a,d){const M=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,N=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new Rt,w=new WeakMap,L=new Set;let g;const E=new WeakMap,R=new Set,y=new FinalizationRegistry(m=>R.delete(m));let u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(m,s){return u?new OffscreenCanvas(m,s):Fo("canvas")}function o(m,s,G){let fe=1;const ne=He(m);if((ne.width>G||ne.height>G)&&(fe=G/Math.max(ne.width,ne.height)),fe<1)if(typeof HTMLImageElement<"u"&&m instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&m instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&m instanceof ImageBitmap||typeof VideoFrame<"u"&&m instanceof VideoFrame){const ge=Math.floor(fe*ne.width),me=Math.floor(fe*ne.height);g===void 0&&(g=f(ge,me));const P=s?f(ge,me):g;return P.width=ge,P.height=me,P.getContext("2d").drawImage(m,0,0,ge,me),nt("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+ge+"x"+me+")."),P}else return"data"in m&&nt("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),m;return m}function S(m){return m.generateMipmaps}function _(m){e.generateMipmap(m)}function x(m){return m.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:m.isWebGL3DRenderTarget?e.TEXTURE_3D:m.isWebGLArrayRenderTarget||m.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function h(m,s,G,fe,ne,ge=!1){if(m!==null){if(e[m]!==void 0)return e[m];nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+m+"'")}let me;fe&&(me=n.get("EXT_texture_norm16"),me||nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let P=s;if(s===e.RED&&(G===e.FLOAT&&(P=e.R32F),G===e.HALF_FLOAT&&(P=e.R16F),G===e.UNSIGNED_BYTE&&(P=e.R8),G===e.UNSIGNED_SHORT&&me&&(P=me.R16_EXT),G===e.SHORT&&me&&(P=me.R16_SNORM_EXT)),s===e.RED_INTEGER&&(G===e.UNSIGNED_BYTE&&(P=e.R8UI),G===e.UNSIGNED_SHORT&&(P=e.R16UI),G===e.UNSIGNED_INT&&(P=e.R32UI),G===e.BYTE&&(P=e.R8I),G===e.SHORT&&(P=e.R16I),G===e.INT&&(P=e.R32I)),s===e.RG&&(G===e.FLOAT&&(P=e.RG32F),G===e.HALF_FLOAT&&(P=e.RG16F),G===e.UNSIGNED_BYTE&&(P=e.RG8),G===e.UNSIGNED_SHORT&&me&&(P=me.RG16_EXT),G===e.SHORT&&me&&(P=me.RG16_SNORM_EXT)),s===e.RG_INTEGER&&(G===e.UNSIGNED_BYTE&&(P=e.RG8UI),G===e.UNSIGNED_SHORT&&(P=e.RG16UI),G===e.UNSIGNED_INT&&(P=e.RG32UI),G===e.BYTE&&(P=e.RG8I),G===e.SHORT&&(P=e.RG16I),G===e.INT&&(P=e.RG32I)),s===e.RGB_INTEGER&&(G===e.UNSIGNED_BYTE&&(P=e.RGB8UI),G===e.UNSIGNED_SHORT&&(P=e.RGB16UI),G===e.UNSIGNED_INT&&(P=e.RGB32UI),G===e.BYTE&&(P=e.RGB8I),G===e.SHORT&&(P=e.RGB16I),G===e.INT&&(P=e.RGB32I)),s===e.RGBA_INTEGER&&(G===e.UNSIGNED_BYTE&&(P=e.RGBA8UI),G===e.UNSIGNED_SHORT&&(P=e.RGBA16UI),G===e.UNSIGNED_INT&&(P=e.RGBA32UI),G===e.BYTE&&(P=e.RGBA8I),G===e.SHORT&&(P=e.RGBA16I),G===e.INT&&(P=e.RGBA32I)),s===e.RGB&&(G===e.UNSIGNED_SHORT&&me&&(P=me.RGB16_EXT),G===e.SHORT&&me&&(P=me.RGB16_SNORM_EXT),G===e.UNSIGNED_INT_5_9_9_9_REV&&(P=e.RGB9_E5),G===e.UNSIGNED_INT_10F_11F_11F_REV&&(P=e.R11F_G11F_B10F)),s===e.RGBA){const B=ge?ea:ut.getTransfer(ne);G===e.FLOAT&&(P=e.RGBA32F),G===e.HALF_FLOAT&&(P=e.RGBA16F),G===e.UNSIGNED_BYTE&&(P=B===st?e.SRGB8_ALPHA8:e.RGBA8),G===e.UNSIGNED_SHORT&&me&&(P=me.RGBA16_EXT),G===e.SHORT&&me&&(P=me.RGBA16_SNORM_EXT),G===e.UNSIGNED_SHORT_4_4_4_4&&(P=e.RGBA4),G===e.UNSIGNED_SHORT_5_5_5_1&&(P=e.RGB5_A1)}return(P===e.R16F||P===e.R32F||P===e.RG16F||P===e.RG32F||P===e.RGBA16F||P===e.RGBA32F)&&n.get("EXT_color_buffer_float"),P}function r(m,s){let G;return m?s===null||s===ln||s===mn?G=e.DEPTH24_STENCIL8:s===Jt?G=e.DEPTH32F_STENCIL8:s===Xn&&(G=e.DEPTH24_STENCIL8,nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):s===null||s===ln||s===mn?G=e.DEPTH_COMPONENT24:s===Jt?G=e.DEPTH_COMPONENT32F:s===Xn&&(G=e.DEPTH_COMPONENT16),G}function v(m,s){return S(m)===!0||m.isFramebufferTexture&&m.minFilter!==on&&m.minFilter!==Ot?Math.log2(Math.max(s.width,s.height))+1:m.mipmaps.length>0?m.mipmaps.length:m.isCompressedTexture&&Array.isArray(m.image)?s.mipmaps.length:1}function z(m){const s=new WeakRef(m);i.get(m).__ref=s,R.add(s),y.register(m,s,s)}function O(m){const s=i.get(m).__ref;s!==void 0&&(R.delete(s),y.unregister(s))}function F(m){ee(m.target)}function Z(m){U(m.target)}function ee(m){m.removeEventListener("dispose",F),O(m),j(m),m.isVideoTexture&&w.delete(m),m.isHTMLTexture&&L.delete(m)}function U(m){m.removeEventListener("dispose",Z),O(m),se(m)}function te(){for(const m of R){const s=m.deref();s!==void 0&&(s.isRenderTarget===!0?U(s):ee(s))}R.clear(),L.clear()}function j(m){const s=i.get(m);if(s.__webglInit===void 0)return;const G=m.source,fe=E.get(G);if(fe){const ne=fe[s.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&K(m),Object.keys(fe).length===0&&E.delete(G)}i.remove(m)}function K(m){const s=i.get(m);e.deleteTexture(s.__webglTexture);const G=m.source,fe=E.get(G);delete fe[s.__cacheKey],d.memory.textures--}function se(m){const s=i.get(m);s.__depthDisposeCallback&&s.__depthDisposeCallback();const G=m.depthTexture;if(G&&G.renderTarget===m&&ee(G),m.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(s.__webglFramebuffer[ne]))for(let ge=0;ge<s.__webglFramebuffer[ne].length;ge++)e.deleteFramebuffer(s.__webglFramebuffer[ne][ge]);else e.deleteFramebuffer(s.__webglFramebuffer[ne]);s.__webglDepthbuffer&&e.deleteRenderbuffer(s.__webglDepthbuffer[ne])}else{if(Array.isArray(s.__webglFramebuffer))for(let ne=0;ne<s.__webglFramebuffer.length;ne++)e.deleteFramebuffer(s.__webglFramebuffer[ne]);else e.deleteFramebuffer(s.__webglFramebuffer);if(s.__webglDepthbuffer&&e.deleteRenderbuffer(s.__webglDepthbuffer),s.__webglMultisampledFramebuffer&&e.deleteFramebuffer(s.__webglMultisampledFramebuffer),s.__webglColorRenderbuffer)for(let ne=0;ne<s.__webglColorRenderbuffer.length;ne++)s.__webglColorRenderbuffer[ne]&&e.deleteRenderbuffer(s.__webglColorRenderbuffer[ne]);s.__webglDepthRenderbuffer&&e.deleteRenderbuffer(s.__webglDepthRenderbuffer)}const fe=m.textures;for(let ne=0,ge=fe.length;ne<ge;ne++){const me=i.get(fe[ne]);me.__webglTexture&&(e.deleteTexture(me.__webglTexture),d.memory.textures--),i.remove(fe[ne])}i.remove(m)}let Q=0;function re(){Q=0}function J(){return Q}function C(m){Q=m}function I(){const m=Q;return m>=l.maxTextures&&nt("WebGLTextures: Trying to use "+(m+1)+" texture units while this GPU supports only "+l.maxTextures),Q+=1,m}function T(m){const s=[];return s.push(m.wrapS),s.push(m.wrapT),s.push(m.wrapR||0),s.push(m.magFilter),s.push(m.minFilter),s.push(m.anisotropy),s.push(m.internalFormat),s.push(m.format),s.push(m.type),s.push(m.generateMipmaps),s.push(m.mipmapsAutoUpdate),s.push(m.premultiplyAlpha),s.push(m.flipY),s.push(m.unpackAlignment),s.push(m.colorSpace),s.join()}function W(m,s){const G=i.get(m);if(m.isVideoTexture&&tt(m),m.isRenderTargetTexture===!1&&m.isExternalTexture!==!0&&m.version>0&&G.__version!==m.version){const fe=m.image;if(fe===null)nt("WebGLRenderer: Texture marked for update but no image data found.");else if(fe.complete===!1)nt("WebGLRenderer: Texture marked for update but image is incomplete");else{rt(G,m,s);return}}else m.isExternalTexture&&(G.__webglTexture=m.sourceTexture?m.sourceTexture:null);t.bindTexture(e.TEXTURE_2D,G.__webglTexture,e.TEXTURE0+s)}function k(m,s){const G=i.get(m);if(m.isRenderTargetTexture===!1&&m.version>0&&G.__version!==m.version){rt(G,m,s);return}else m.isExternalTexture&&(G.__webglTexture=m.sourceTexture?m.sourceTexture:null);t.bindTexture(e.TEXTURE_2D_ARRAY,G.__webglTexture,e.TEXTURE0+s)}function ue(m,s){const G=i.get(m);if(m.isRenderTargetTexture===!1&&m.version>0&&G.__version!==m.version){rt(G,m,s);return}t.bindTexture(e.TEXTURE_3D,G.__webglTexture,e.TEXTURE0+s)}function le(m,s){const G=i.get(m);if(m.version>0&&G.__version!==m.version){ct(G,m,s);return}t.bindTexture(e.TEXTURE_CUBE_MAP,G.__webglTexture,e.TEXTURE0+s)}const Re={[$a]:e.REPEAT,[li]:e.CLAMP_TO_EDGE,[Ka]:e.MIRRORED_REPEAT},we={[on]:e.NEAREST,[Za]:e.NEAREST_MIPMAP_NEAREST,[Fn]:e.NEAREST_MIPMAP_LINEAR,[Ot]:e.LINEAR,[Zn]:e.LINEAR_MIPMAP_NEAREST,[an]:e.LINEAR_MIPMAP_LINEAR},Le={[to]:e.NEVER,[kr]:e.ALWAYS,[eo]:e.LESS,[Vr]:e.LEQUAL,[ja]:e.EQUAL,[Hr]:e.GEQUAL,[Ja]:e.GREATER,[Qa]:e.NOTEQUAL};function Ve(m,s){if(s.type===Jt&&n.has("OES_texture_float_linear")===!1&&(s.magFilter===Ot||s.magFilter===Zn||s.magFilter===Fn||s.magFilter===an||s.minFilter===Ot||s.minFilter===Zn||s.minFilter===Fn||s.minFilter===an)&&nt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(m,e.TEXTURE_WRAP_S,Re[s.wrapS]),e.texParameteri(m,e.TEXTURE_WRAP_T,Re[s.wrapT]),(m===e.TEXTURE_3D||m===e.TEXTURE_2D_ARRAY)&&e.texParameteri(m,e.TEXTURE_WRAP_R,Re[s.wrapR]),e.texParameteri(m,e.TEXTURE_MAG_FILTER,we[s.magFilter]),e.texParameteri(m,e.TEXTURE_MIN_FILTER,we[s.minFilter]),s.compareFunction&&(e.texParameteri(m,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(m,e.TEXTURE_COMPARE_FUNC,Le[s.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(s.magFilter===on||s.minFilter!==Fn&&s.minFilter!==an||s.type===Jt&&n.has("OES_texture_float_linear")===!1)return;if(s.anisotropy>1||i.get(s).__currentAnisotropy){const G=n.get("EXT_texture_filter_anisotropic");e.texParameterf(m,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(s.anisotropy,l.getMaxAnisotropy())),i.get(s).__currentAnisotropy=s.anisotropy}}}function qe(m,s){let G=!1;m.__webglInit===void 0&&(m.__webglInit=!0,s.addEventListener("dispose",F),z(s));const fe=s.source;let ne=E.get(fe);ne===void 0&&(ne={},E.set(fe,ne));const ge=T(s);if(ge!==m.__cacheKey){ne[ge]===void 0&&(ne[ge]={texture:e.createTexture(),usedTimes:0},d.memory.textures++,G=!0),ne[ge].usedTimes++;const me=ne[m.__cacheKey];me!==void 0&&(ne[m.__cacheKey].usedTimes--,me.usedTimes===0&&K(s)),m.__cacheKey=ge,m.__webglTexture=ne[ge].texture}return G}function xe(m,s,G){return Math.floor(Math.floor(m/G)/s)}function Ye(m,s,G,fe){const ge=m.updateRanges;if(ge.length===0)t.texSubImage2D(e.TEXTURE_2D,0,0,0,s.width,s.height,G,fe,s.data);else{ge.sort((A,$)=>A.start-$.start);let me=0;for(let A=1;A<ge.length;A++){const $=ge[me],Y=ge[A],_e=$.start+$.count,pe=xe(Y.start,s.width,4),he=xe($.start,s.width,4);Y.start<=_e+1&&pe===he&&xe(Y.start+Y.count-1,s.width,4)===pe?$.count=Math.max($.count,Y.start+Y.count-$.start):(++me,ge[me]=Y)}ge.length=me+1;const P=t.getParameter(e.UNPACK_ROW_LENGTH),B=t.getParameter(e.UNPACK_SKIP_PIXELS),oe=t.getParameter(e.UNPACK_SKIP_ROWS);t.pixelStorei(e.UNPACK_ROW_LENGTH,s.width);for(let A=0,$=ge.length;A<$;A++){const Y=ge[A],_e=Math.floor(Y.start/4),pe=Math.ceil(Y.count/4),he=_e%s.width,Ce=Math.floor(_e/s.width),ke=pe,de=1;t.pixelStorei(e.UNPACK_SKIP_PIXELS,he),t.pixelStorei(e.UNPACK_SKIP_ROWS,Ce),t.texSubImage2D(e.TEXTURE_2D,0,he,Ce,ke,de,G,fe,s.data)}m.clearUpdateRanges(),t.pixelStorei(e.UNPACK_ROW_LENGTH,P),t.pixelStorei(e.UNPACK_SKIP_PIXELS,B),t.pixelStorei(e.UNPACK_SKIP_ROWS,oe)}}function rt(m,s,G){let fe=e.TEXTURE_2D;(s.isDataArrayTexture||s.isCompressedArrayTexture)&&(fe=e.TEXTURE_2D_ARRAY),s.isData3DTexture&&(fe=e.TEXTURE_3D);const ne=qe(m,s),ge=s.source;t.bindTexture(fe,m.__webglTexture,e.TEXTURE0+G);const me=i.get(ge);if(ge.version!==me.__version||ne===!0){if(t.activeTexture(e.TEXTURE0+G),(typeof ImageBitmap<"u"&&s.image instanceof ImageBitmap)===!1){const de=ut.getPrimaries(ut.workingColorSpace),Ge=s.colorSpace===dn?null:ut.getPrimaries(s.colorSpace),ze=s.colorSpace===dn||de===Ge?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,s.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,s.premultiplyAlpha),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze)}t.pixelStorei(e.UNPACK_ALIGNMENT,s.unpackAlignment);let B=o(s.image,!1,l.maxTextureSize);B=Be(s,B);const oe=a.convert(s.format,s.colorSpace),A=a.convert(s.type);let $=h(s.internalFormat,oe,A,s.normalized,s.colorSpace,s.isVideoTexture);Ve(fe,s);let Y;const _e=s.mipmaps,pe=s.isVideoTexture!==!0,he=me.__version===void 0||ne===!0,Ce=ge.dataReady,ke=v(s,B);if(s.isDepthTexture)$=r(s.format===sn,s.type),he&&(pe?t.texStorage2D(e.TEXTURE_2D,1,$,B.width,B.height):t.texImage2D(e.TEXTURE_2D,0,$,B.width,B.height,0,oe,A,null));else if(s.isDataTexture)if(_e.length>0){pe&&he&&t.texStorage2D(e.TEXTURE_2D,ke,$,_e[0].width,_e[0].height);for(let de=0,Ge=_e.length;de<Ge;de++)Y=_e[de],pe?Ce&&t.texSubImage2D(e.TEXTURE_2D,de,0,0,Y.width,Y.height,oe,A,Y.data):t.texImage2D(e.TEXTURE_2D,de,$,Y.width,Y.height,0,oe,A,Y.data);s.generateMipmaps=!1}else pe?(he&&t.texStorage2D(e.TEXTURE_2D,ke,$,B.width,B.height),Ce&&Ye(s,B,oe,A)):t.texImage2D(e.TEXTURE_2D,0,$,B.width,B.height,0,oe,A,B.data);else if(s.isCompressedTexture)if(s.isCompressedArrayTexture){pe&&he&&t.texStorage3D(e.TEXTURE_2D_ARRAY,ke,$,_e[0].width,_e[0].height,B.depth);for(let de=0,Ge=_e.length;de<Ge;de++)if(Y=_e[de],s.format!==jt)if(oe!==null)if(pe){if(Ce)if(s.layerUpdates.size>0){const ze=dr(Y.width,Y.height,s.format,s.type);for(const Te of s.layerUpdates){const je=Y.data.subarray(Te*ze/Y.data.BYTES_PER_ELEMENT,(Te+1)*ze/Y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,de,0,0,Te,Y.width,Y.height,1,oe,je)}}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,de,0,0,0,Y.width,Y.height,B.depth,oe,Y.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,de,$,Y.width,Y.height,B.depth,0,Y.data,0,0);else nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pe?Ce&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,de,0,0,0,Y.width,Y.height,B.depth,oe,A,Y.data):t.texImage3D(e.TEXTURE_2D_ARRAY,de,$,Y.width,Y.height,B.depth,0,oe,A,Y.data);s.layerUpdates.size>0&&s.clearLayerUpdates()}else{pe&&he&&t.texStorage2D(e.TEXTURE_2D,ke,$,_e[0].width,_e[0].height);for(let de=0,Ge=_e.length;de<Ge;de++)Y=_e[de],s.format!==jt?oe!==null?pe?Ce&&t.compressedTexSubImage2D(e.TEXTURE_2D,de,0,0,Y.width,Y.height,oe,Y.data):t.compressedTexImage2D(e.TEXTURE_2D,de,$,Y.width,Y.height,0,Y.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pe?Ce&&t.texSubImage2D(e.TEXTURE_2D,de,0,0,Y.width,Y.height,oe,A,Y.data):t.texImage2D(e.TEXTURE_2D,de,$,Y.width,Y.height,0,oe,A,Y.data)}else if(s.isDataArrayTexture)if(pe){if(he&&t.texStorage3D(e.TEXTURE_2D_ARRAY,ke,$,B.width,B.height,B.depth),Ce)if(s.layerUpdates.size>0){const de=dr(B.width,B.height,s.format,s.type);for(const Ge of s.layerUpdates){const ze=B.data.subarray(Ge*de/B.data.BYTES_PER_ELEMENT,(Ge+1)*de/B.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Ge,B.width,B.height,1,oe,A,ze)}s.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,B.width,B.height,B.depth,oe,A,B.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,$,B.width,B.height,B.depth,0,oe,A,B.data);else if(s.isData3DTexture)pe?(he&&t.texStorage3D(e.TEXTURE_3D,ke,$,B.width,B.height,B.depth),Ce&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,B.width,B.height,B.depth,oe,A,B.data)):t.texImage3D(e.TEXTURE_3D,0,$,B.width,B.height,B.depth,0,oe,A,B.data);else if(s.isFramebufferTexture){if(he)if(pe)t.texStorage2D(e.TEXTURE_2D,ke,$,B.width,B.height);else{let de=B.width,Ge=B.height;for(let ze=0;ze<ke;ze++)t.texImage2D(e.TEXTURE_2D,ze,$,de,Ge,0,oe,A,null),de>>=1,Ge>>=1}}else if(s.isHTMLTexture){if("texElementImage2D"in e){const de=e.canvas;if(de.hasAttribute("layoutsubtree")||de.setAttribute("layoutsubtree","true"),B.parentNode!==de){de.appendChild(B),L.add(s),de.onpaint=Ge=>{const ze=Ge.changedElements;for(const Te of L)ze.includes(Te.image)&&(Te.needsUpdate=!0)},de.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,B);else{const ze=e.RGBA,Te=e.RGBA,je=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,ze,Te,je,B)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_e.length>0){if(pe&&he){const de=He(_e[0]);t.texStorage2D(e.TEXTURE_2D,ke,$,de.width,de.height)}for(let de=0,Ge=_e.length;de<Ge;de++)Y=_e[de],pe?Ce&&t.texSubImage2D(e.TEXTURE_2D,de,0,0,oe,A,Y):t.texImage2D(e.TEXTURE_2D,de,$,oe,A,Y);s.generateMipmaps=!1}else if(pe){if(he){const de=He(B);t.texStorage2D(e.TEXTURE_2D,ke,$,de.width,de.height)}Ce&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,oe,A,B)}else t.texImage2D(e.TEXTURE_2D,0,$,oe,A,B);S(s)&&s.mipmapsAutoUpdate===!0&&_(fe),me.__version=ge.version,s.onUpdate&&s.onUpdate(s)}m.__version=s.version}function ct(m,s,G){if(s.image.length!==6)return;const fe=qe(m,s),ne=s.source;t.bindTexture(e.TEXTURE_CUBE_MAP,m.__webglTexture,e.TEXTURE0+G);const ge=i.get(ne);if(ne.version!==ge.__version||fe===!0){t.activeTexture(e.TEXTURE0+G);const me=ut.getPrimaries(ut.workingColorSpace),P=s.colorSpace===dn?null:ut.getPrimaries(s.colorSpace),B=s.colorSpace===dn||me===P?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,s.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,s.premultiplyAlpha),t.pixelStorei(e.UNPACK_ALIGNMENT,s.unpackAlignment),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,B);const oe=s.isCompressedTexture||s.image[0].isCompressedTexture,A=s.image[0]&&s.image[0].isDataTexture,$=[];for(let Te=0;Te<6;Te++)!oe&&!A?$[Te]=o(s.image[Te],!0,l.maxCubemapSize):$[Te]=A?s.image[Te].image:s.image[Te],$[Te]=Be(s,$[Te]);const Y=$[0],_e=a.convert(s.format,s.colorSpace),pe=a.convert(s.type);let he=h(s.internalFormat,_e,pe,s.normalized,s.colorSpace);const Ce=s.isVideoTexture!==!0,ke=ge.__version===void 0||fe===!0,de=ne.dataReady;let Ge=v(s,Y);Ve(e.TEXTURE_CUBE_MAP,s);let ze;if(s.isDepthTexture){if(he=r(s.format===sn,s.type),ke)if(Ce)t.texStorage2D(e.TEXTURE_CUBE_MAP,1,he,Y.width,Y.height);else for(let Te=0;Te<6;Te++)t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,he,Y.width,Y.height,0,_e,pe,null)}else if(oe){Ce&&ke&&t.texStorage2D(e.TEXTURE_CUBE_MAP,Ge,he,Y.width,Y.height);for(let Te=0;Te<6;Te++){ze=$[Te].mipmaps;for(let je=0;je<ze.length;je++){const pt=ze[je];s.format!==jt?_e!==null?Ce?de&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,je,0,0,pt.width,pt.height,_e,pt.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,je,he,pt.width,pt.height,0,pt.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ce?de&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,je,0,0,pt.width,pt.height,_e,pe,pt.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,je,he,pt.width,pt.height,0,_e,pe,pt.data)}}}else{if(ze=s.mipmaps,Ce&&ke){ze.length>0&&Ge++;const Te=He($[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,Ge,he,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if(A){Ce?de&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,$[Te].width,$[Te].height,_e,pe,$[Te].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,he,$[Te].width,$[Te].height,0,_e,pe,$[Te].data);for(let je=0;je<ze.length;je++){const Bt=ze[je].image[Te].image;Ce?de&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,je+1,0,0,Bt.width,Bt.height,_e,pe,Bt.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,je+1,he,Bt.width,Bt.height,0,_e,pe,Bt.data)}}else{Ce?de&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,_e,pe,$[Te]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,he,_e,pe,$[Te]);for(let je=0;je<ze.length;je++){const pt=ze[je];Ce?de&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,je+1,0,0,_e,pe,pt.image[Te]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,je+1,he,_e,pe,pt.image[Te])}}}S(s)&&s.mipmapsAutoUpdate===!0&&_(e.TEXTURE_CUBE_MAP),ge.__version=ne.version,s.onUpdate&&s.onUpdate(s)}m.__version=s.version}function X(m,s,G,fe,ne,ge){const me=a.convert(G.format,G.colorSpace),P=a.convert(G.type),B=h(G.internalFormat,me,P,G.normalized,G.colorSpace),oe=i.get(s),A=i.get(G);if(A.__renderTarget=s,!oe.__hasExternalTextures){const $=Math.max(1,s.width>>ge),Y=Math.max(1,s.height>>ge);ne===e.TEXTURE_3D||ne===e.TEXTURE_2D_ARRAY?t.texImage3D(ne,ge,B,$,Y,s.depth,0,me,P,null):t.texImage2D(ne,ge,B,$,Y,0,me,P,null)}t.bindFramebuffer(e.FRAMEBUFFER,m),ae(s)?M.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,fe,ne,A.__webglTexture,0,Fe(s)):(ne===e.TEXTURE_2D||ne>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,fe,ne,A.__webglTexture,ge),t.bindFramebuffer(e.FRAMEBUFFER,null)}function ie(m,s,G){if(e.bindRenderbuffer(e.RENDERBUFFER,m),s.depthBuffer){const fe=s.depthTexture,ne=fe&&fe.isDepthTexture?fe.type:null,ge=r(s.stencilBuffer,ne),me=s.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ae(s)?M.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Fe(s),ge,s.width,s.height):G?e.renderbufferStorageMultisample(e.RENDERBUFFER,Fe(s),ge,s.width,s.height):e.renderbufferStorage(e.RENDERBUFFER,ge,s.width,s.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,me,e.RENDERBUFFER,m)}else{const fe=s.textures;for(let ne=0;ne<fe.length;ne++){const ge=fe[ne],me=a.convert(ge.format,ge.colorSpace),P=a.convert(ge.type),B=h(ge.internalFormat,me,P,ge.normalized,ge.colorSpace);ae(s)?M.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Fe(s),B,s.width,s.height):G?e.renderbufferStorageMultisample(e.RENDERBUFFER,Fe(s),B,s.width,s.height):e.renderbufferStorage(e.RENDERBUFFER,B,s.width,s.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ce(m,s,G){const fe=s.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(e.FRAMEBUFFER,m),!(s.depthTexture&&s.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ne=i.get(s.depthTexture);ne.__renderTarget=s;const ge=fe?s.depthTexture.image[0]:s.depthTexture.image;(!ne.__webglTexture||ge.width!==s.width||ge.height!==s.height)&&(ge.width=s.width,ge.height=s.height,s.depthTexture.needsUpdate=!0),fe?le(s.depthTexture,0):W(s.depthTexture,0);const me=ne.__webglTexture,P=Fe(s),B=fe?e.TEXTURE_CUBE_MAP_POSITIVE_X+G:e.TEXTURE_2D,oe=s.depthTexture.format===sn?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(s.depthTexture.format===wn)ae(s)?M.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,oe,B,me,0,P):e.framebufferTexture2D(e.FRAMEBUFFER,oe,B,me,0);else if(s.depthTexture.format===sn)ae(s)?M.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,oe,B,me,0,P):e.framebufferTexture2D(e.FRAMEBUFFER,oe,B,me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Se(m){const s=i.get(m),G=m.isWebGLCubeRenderTarget===!0;if(s.__boundDepthTexture!==m.depthTexture){const fe=m.depthTexture;if(s.__depthDisposeCallback&&s.__depthDisposeCallback(),fe){const ne=()=>{delete s.__boundDepthTexture,delete s.__depthDisposeCallback,fe.removeEventListener("dispose",ne)};fe.addEventListener("dispose",ne),s.__depthDisposeCallback=ne}s.__boundDepthTexture=fe}if(m.depthTexture&&!s.__autoAllocateDepthBuffer)if(G)for(let fe=0;fe<6;fe++)ce(s.__webglFramebuffer[fe],m,fe);else m.texture.mipmaps.length>0?ce(s.__webglFramebuffer[0],m,0):ce(s.__webglFramebuffer,m,0);else if(G){s.__webglDepthbuffer=[];for(let fe=0;fe<6;fe++)if(t.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer[fe]),s.__webglDepthbuffer[fe]===void 0)s.__webglDepthbuffer[fe]=e.createRenderbuffer(),ie(s.__webglDepthbuffer[fe],m,!1);else{const ne=m.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ge=s.__webglDepthbuffer[fe];e.bindRenderbuffer(e.RENDERBUFFER,ge),e.framebufferRenderbuffer(e.FRAMEBUFFER,ne,e.RENDERBUFFER,ge)}}else if(m.texture.mipmaps.length>0?t.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),s.__webglDepthbuffer===void 0)s.__webglDepthbuffer=e.createRenderbuffer(),ie(s.__webglDepthbuffer,m,!1);else{const ne=m.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ge=s.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,ge),e.framebufferRenderbuffer(e.FRAMEBUFFER,ne,e.RENDERBUFFER,ge)}t.bindFramebuffer(e.FRAMEBUFFER,null)}function ve(m,s,G){const fe=i.get(m);s!==void 0&&X(fe.__webglFramebuffer,m,m.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),G!==void 0&&Se(m)}function Ue(m){const s=m.texture,G=i.get(m),fe=i.get(s);m.addEventListener("dispose",Z),z(m);const ne=m.textures,ge=m.isWebGLCubeRenderTarget===!0,me=ne.length>1;if(me||(fe.__webglTexture===void 0&&(fe.__webglTexture=e.createTexture()),fe.__version=s.version,d.memory.textures++),ge){G.__webglFramebuffer=[];for(let P=0;P<6;P++)if(s.mipmaps.length>0){G.__webglFramebuffer[P]=[];for(let B=0;B<s.mipmaps.length;B++)G.__webglFramebuffer[P][B]=e.createFramebuffer()}else G.__webglFramebuffer[P]=e.createFramebuffer()}else{if(s.mipmaps.length>0){G.__webglFramebuffer=[];for(let P=0;P<s.mipmaps.length;P++)G.__webglFramebuffer[P]=e.createFramebuffer()}else G.__webglFramebuffer=e.createFramebuffer();if(me)for(let P=0,B=ne.length;P<B;P++){const oe=i.get(ne[P]);oe.__webglTexture===void 0&&(oe.__webglTexture=e.createTexture(),d.memory.textures++)}if(m.samples>0&&ae(m)===!1){G.__webglMultisampledFramebuffer=e.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let P=0;P<ne.length;P++){const B=ne[P];G.__webglColorRenderbuffer[P]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,G.__webglColorRenderbuffer[P]);const oe=a.convert(B.format,B.colorSpace),A=a.convert(B.type),$=h(B.internalFormat,oe,A,B.normalized,B.colorSpace,m.isXRRenderTarget===!0),Y=Fe(m);e.renderbufferStorageMultisample(e.RENDERBUFFER,Y,$,m.width,m.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+P,e.RENDERBUFFER,G.__webglColorRenderbuffer[P])}e.bindRenderbuffer(e.RENDERBUFFER,null),m.depthBuffer&&(G.__webglDepthRenderbuffer=e.createRenderbuffer(),ie(G.__webglDepthRenderbuffer,m,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(ge){t.bindTexture(e.TEXTURE_CUBE_MAP,fe.__webglTexture),Ve(e.TEXTURE_CUBE_MAP,s);for(let P=0;P<6;P++)if(s.mipmaps.length>0)for(let B=0;B<s.mipmaps.length;B++)X(G.__webglFramebuffer[P][B],m,s,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+P,B);else X(G.__webglFramebuffer[P],m,s,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+P,0);S(s)?_(e.TEXTURE_CUBE_MAP):s.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,s.mipmaps.length-1),t.unbindTexture()}else if(me){for(let P=0,B=ne.length;P<B;P++){const oe=ne[P],A=i.get(oe);let $=e.TEXTURE_2D;(m.isWebGL3DRenderTarget||m.isWebGLArrayRenderTarget)&&($=m.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture($,A.__webglTexture),Ve($,oe),X(G.__webglFramebuffer,m,oe,e.COLOR_ATTACHMENT0+P,$,0),S(oe)&&_($)}t.unbindTexture()}else{let P=e.TEXTURE_2D;if((m.isWebGL3DRenderTarget||m.isWebGLArrayRenderTarget)&&(P=m.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(P,fe.__webglTexture),Ve(P,s),s.mipmaps.length>0)for(let B=0;B<s.mipmaps.length;B++)X(G.__webglFramebuffer[B],m,s,e.COLOR_ATTACHMENT0,P,B);else X(G.__webglFramebuffer,m,s,e.COLOR_ATTACHMENT0,P,0);S(s)?_(P):s.mipmaps.length>0&&e.texParameteri(P,e.TEXTURE_MAX_LEVEL,s.mipmaps.length-1),t.unbindTexture()}m.depthBuffer&&Se(m)}function b(m){const s=m.textures;for(let G=0,fe=s.length;G<fe;G++){const ne=s[G];if(S(ne)&&ne.mipmapsAutoUpdate===!0){const ge=x(m),me=i.get(ne).__webglTexture;t.bindTexture(ge,me),_(ge),t.unbindTexture()}}}const Ae=[];function Oe(m){if(m.samples>0){if(ae(m)===!1){const s=m.textures,G=m.width,fe=m.height;let ne=e.COLOR_BUFFER_BIT;const ge=m.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,me=i.get(m),P=s.length>1;if(P)for(let oe=0;oe<s.length;oe++)t.bindFramebuffer(e.FRAMEBUFFER,me.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+oe,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,me.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+oe,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer),m.texture.mipmaps.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let oe=0;oe<s.length;oe++){if(m.resolveDepthBuffer&&(m.depthBuffer&&(ne|=e.DEPTH_BUFFER_BIT),m.stencilBuffer&&m.resolveStencilBuffer&&(ne|=e.STENCIL_BUFFER_BIT)),P){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,me.__webglColorRenderbuffer[oe]);const A=i.get(s[oe]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,A,0)}e.blitFramebuffer(0,0,G,fe,0,0,G,fe,ne,e.NEAREST),N===!0&&(Ae.length=0,Ae.push(e.COLOR_ATTACHMENT0+oe),m.depthBuffer&&m.storeMultisampledDepthBuffer===!1&&Ae.push(ge),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ae))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),P)for(let oe=0;oe<s.length;oe++){t.bindFramebuffer(e.FRAMEBUFFER,me.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+oe,e.RENDERBUFFER,me.__webglColorRenderbuffer[oe]);const A=i.get(s[oe]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,me.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+oe,e.TEXTURE_2D,A,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(m.depthBuffer&&m.storeMultisampledDepthBuffer===!1&&N){const s=m.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[s])}}}function Fe(m){return Math.min(l.maxSamples,m.samples)}function ae(m){const s=i.get(m);return m.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&s.__useRenderToTexture!==!1}function tt(m){const s=d.render.frame;w.get(m)!==s&&(w.set(m,s),m.update())}function Be(m,s){const G=m.colorSpace,fe=m.format,ne=m.type;return m.isCompressedTexture===!0||m.isVideoTexture===!0||G!==la&&G!==dn&&(ut.getTransfer(G)===st?(fe!==jt||ne!==kt)&&nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ft("WebGLTextures: Unsupported texture color space:",G)),s}function He(m){return typeof HTMLImageElement<"u"&&m instanceof HTMLImageElement?(p.width=m.naturalWidth||m.width,p.height=m.naturalHeight||m.height):typeof VideoFrame<"u"&&m instanceof VideoFrame?(p.width=m.displayWidth,p.height=m.displayHeight):(p.width=m.width,p.height=m.height),p}this.allocateTextureUnit=I,this.resetTextureUnits=re,this.getTextureUnits=J,this.setTextureUnits=C,this.setTexture2D=W,this.setTexture2DArray=k,this.setTexture3D=ue,this.setTextureCube=le,this.rebindTextures=ve,this.setupRenderTarget=Ue,this.updateRenderTargetMipmap=b,this.updateMultisampleRenderTarget=Oe,this.setupDepthRenderbuffer=Se,this.setupFrameBufferTexture=X,this.useMultisampledRTT=ae,this.dispose=te}function $d(e,n){function t(i,l=dn){let a;const d=ut.getTransfer(l);if(i===kt)return e.UNSIGNED_BYTE;if(i===Yr)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Kr)return e.UNSIGNED_SHORT_5_5_5_1;if(i===bo)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Co)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===Po)return e.BYTE;if(i===Lo)return e.SHORT;if(i===Xn)return e.UNSIGNED_SHORT;if(i===Jr)return e.INT;if(i===ln)return e.UNSIGNED_INT;if(i===Jt)return e.FLOAT;if(i===$t)return e.HALF_FLOAT;if(i===wo)return e.ALPHA;if(i===Do)return e.RGB;if(i===jt)return e.RGBA;if(i===wn)return e.DEPTH_COMPONENT;if(i===sn)return e.DEPTH_STENCIL;if(i===Uo)return e.RED;if(i===qr)return e.RED_INTEGER;if(i===hn)return e.RG;if(i===Xr)return e.RG_INTEGER;if(i===zr)return e.RGBA_INTEGER;if(i===Jn||i===jn||i===ei||i===ti)if(d===st)if(a=n.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===Jn)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===jn)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ei)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ti)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=n.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===Jn)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===jn)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ei)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ti)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===yi||i===Oi||i===Fi||i===Bi)if(a=n.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===yi)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Oi)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Fi)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Bi)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Gi||i===Hi||i===Vi||i===ki||i===Wi||i===ui||i===zi)if(a=n.get("WEBGL_compressed_texture_etc"),a!==null){if(i===Gi||i===Hi)return d===st?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===Vi)return d===st?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===ki)return a.COMPRESSED_R11_EAC;if(i===Wi)return a.COMPRESSED_SIGNED_R11_EAC;if(i===ui)return a.COMPRESSED_RG11_EAC;if(i===zi)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Xi||i===qi||i===Yi||i===Ki||i===$i||i===Zi||i===Qi||i===Ji||i===ji||i===er||i===tr||i===nr||i===ir||i===rr)if(a=n.get("WEBGL_compressed_texture_astc"),a!==null){if(i===Xi)return d===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===qi)return d===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Yi)return d===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ki)return d===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===$i)return d===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Zi)return d===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Qi)return d===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ji)return d===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ji)return d===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===er)return d===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===tr)return d===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===nr)return d===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ir)return d===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===rr)return d===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ar||i===or||i===sr)if(a=n.get("EXT_texture_compression_bptc"),a!==null){if(i===ar)return d===st?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===or)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===sr)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===lr||i===cr||i===pi||i===fr)if(a=n.get("EXT_texture_compression_rgtc"),a!==null){if(i===lr)return a.COMPRESSED_RED_RGTC1_EXT;if(i===cr)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===pi)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===fr)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===mn?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:t}}const Zd=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qd=`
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

}`;class Jd{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t){if(this.texture===null){const i=new Qr(n.texture);(n.depthNear!==t.depthNear||n.depthFar!==t.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=i}}getMesh(n){if(this.texture!==null&&this.mesh===null){const t=n.cameras[0].viewport,i=new pn({vertexShader:Zd,fragmentShader:Qd,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ft(new Si(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class jd extends so{constructor(n,t){super();const i=this;let l=null,a=1,d=null,M="local-floor",N=1,p=null,w=null,L=null,g=null,E=null,R=null;const y=typeof XRWebGLBinding<"u",u=new Jd,f={},o=t.getContextAttributes();let S=null,_=null;const x=[],h=[],r=new Rt;let v=null,z=null;const O=new Vn;O.viewport=new Lt;const F=new Vn;F.viewport=new Lt;const Z=[O,F],ee=new lo;let U=null,te=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(T){let W=x[T];return W===void 0&&(W=new Qn,x[T]=W),W.getTargetRaySpace()},this.getControllerGrip=function(T){let W=x[T];return W===void 0&&(W=new Qn,x[T]=W),W.getGripSpace()},this.getHand=function(T){let W=x[T];return W===void 0&&(W=new Qn,x[T]=W),W.getHandSpace()};function j(T){const W=h.indexOf(T.inputSource);if(W===-1)return;const k=x[W];k!==void 0&&(k.update(T.inputSource,T.frame,p||d),k.dispatchEvent({type:T.type,data:T.inputSource}))}function K(){l.removeEventListener("select",j),l.removeEventListener("selectstart",j),l.removeEventListener("selectend",j),l.removeEventListener("squeeze",j),l.removeEventListener("squeezestart",j),l.removeEventListener("squeezeend",j),l.removeEventListener("end",K),l.removeEventListener("inputsourceschange",se);for(let T=0;T<x.length;T++){const W=h[T];W!==null&&(h[T]=null,x[T].disconnect(W))}U=null,te=null,u.reset();for(const T in f)delete f[T];if(n.setRenderTarget(S),E=null,g=null,L=null,l=null,_=null,I.stop(),i.isPresenting=!1,n.setPixelRatio(v),n.setSize(r.width,r.height,!1),z!==null){const T=z.camera;T.fov=z.fov,T.zoom=z.zoom,T.updateProjectionMatrix(),z=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(T){a=T,i.isPresenting===!0&&nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(T){M=T,i.isPresenting===!0&&nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||d},this.setReferenceSpace=function(T){p=T},this.getBaseLayer=function(){return g!==null?g:E},this.getBinding=function(){return L===null&&y&&(L=new XRWebGLBinding(l,t)),L},this.getFrame=function(){return R},this.getSession=function(){return l},this.setSession=async function(T){if(l=T,l!==null){if(S=n.getRenderTarget(),l.addEventListener("select",j),l.addEventListener("selectstart",j),l.addEventListener("selectend",j),l.addEventListener("squeeze",j),l.addEventListener("squeezestart",j),l.addEventListener("squeezeend",j),l.addEventListener("end",K),l.addEventListener("inputsourceschange",se),o.xrCompatible!==!0&&await t.makeXRCompatible(),v=n.getPixelRatio(),n.getSize(r),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let k=null,ue=null,le=null;o.depth&&(le=o.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,k=o.stencil?sn:wn,ue=o.stencil?mn:ln);const Re={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:a};L=this.getBinding(),g=L.createProjectionLayer(Re),l.updateRenderState({layers:[g]}),n.setPixelRatio(1),n.setSize(g.textureWidth,g.textureHeight,!1),_=new Wt(g.textureWidth,g.textureHeight,{format:jt,type:kt,depthTexture:new Ln(g.textureWidth,g.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,k),stencilBuffer:o.stencil,colorSpace:n.outputColorSpace,samples:o.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}else{const k={antialias:o.antialias,alpha:!0,depth:o.depth,stencil:o.stencil,framebufferScaleFactor:a};E=new XRWebGLLayer(l,t,k),l.updateRenderState({baseLayer:E}),n.setPixelRatio(1),n.setSize(E.framebufferWidth,E.framebufferHeight,!1),_=new Wt(E.framebufferWidth,E.framebufferHeight,{format:jt,type:kt,colorSpace:n.outputColorSpace,stencilBuffer:o.stencil,resolveDepthBuffer:E.ignoreDepthValues===!1,resolveStencilBuffer:E.ignoreDepthValues===!1,storeMultisampledDepthBuffer:E.ignoreDepthValues===!1,storeMultisampledStencilBuffer:E.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(N),p=null,d=await l.requestReferenceSpace(M),I.setContext(l),I.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return u.getDepthTexture()};function se(T){for(let W=0;W<T.removed.length;W++){const k=T.removed[W],ue=h.indexOf(k);ue>=0&&(h[ue]=null,x[ue].disconnect(k))}for(let W=0;W<T.added.length;W++){const k=T.added[W];let ue=h.indexOf(k);if(ue===-1){for(let Re=0;Re<x.length;Re++)if(Re>=h.length){h.push(k),ue=Re;break}else if(h[Re]===null){h[Re]=k,ue=Re;break}if(ue===-1)break}const le=x[ue];le&&le.connect(k)}}function Q(T,W){W===null?T.matrixWorld.copy(T.matrix):T.matrixWorld.multiplyMatrices(W.matrixWorld,T.matrix),T.matrixWorldInverse.copy(T.matrixWorld).invert()}this.updateCamera=function(T){if(l===null)return;let W=T.near,k=T.far;u.texture!==null&&(u.depthNear>0&&(W=u.depthNear),u.depthFar>0&&(k=u.depthFar)),ee.near=F.near=O.near=W,ee.far=F.far=O.far=k,(U!==ee.near||te!==ee.far)&&(l.updateRenderState({depthNear:ee.near,depthFar:ee.far}),U=ee.near,te=ee.far),ee.layers.mask=T.layers.mask|6,O.layers.mask=ee.layers.mask&-5,F.layers.mask=ee.layers.mask&-3;const ue=T.parent,le=ee.cameras;Q(ee,ue);for(let Re=0;Re<le.length;Re++)Q(le[Re],ue);ee.projectionMatrix.copy(O.projectionMatrix),ee.projectionMatrixInverse.copy(O.projectionMatrixInverse),z===null&&T.isPerspectiveCamera&&(z={camera:T,fov:T.fov,zoom:T.zoom}),re(T,ee,ue)};function re(T,W,k){k===null?T.matrix.copy(W.matrixWorld):(T.matrix.copy(k.matrixWorld),T.matrix.invert(),T.matrix.multiply(W.matrixWorld)),T.matrix.decompose(T.position,T.quaternion,T.scale),T.updateMatrixWorld(!0),T.projectionMatrix.copy(W.projectionMatrix),T.projectionMatrixInverse.copy(W.projectionMatrixInverse),T.isPerspectiveCamera&&(T.fov=co*2*Math.atan(1/T.projectionMatrix.elements[5]),T.zoom=1)}this.getCamera=function(){return ee},this.getFoveation=function(){if(!(g===null&&E===null))return N},this.setFoveation=function(T){N=T,g!==null&&(g.fixedFoveation=T),E!==null&&E.fixedFoveation!==void 0&&(E.fixedFoveation=T)},this.hasDepthSensing=function(){return u.texture!==null},this.getDepthSensingMesh=function(){return u.getMesh(ee)},this.getCameraTexture=function(T){return f[T]};let J=null;function C(T,W){if(w=W.getViewerPose(p||d),R=W,w!==null){const k=w.views;E!==null&&(n.setRenderTargetFramebuffer(_,E.framebuffer),n.setRenderTarget(_));let ue=!1;k.length!==ee.cameras.length&&(ee.cameras.length=0,ue=!0);for(let Le=0;Le<k.length;Le++){const Ve=k[Le];let qe=null;if(E!==null)qe=E.getViewport(Ve);else{const Ye=L.getViewSubImage(g,Ve);qe=Ye.viewport,Le===0&&(n.setRenderTargetTextures(_,Ye.colorTexture,Ye.depthStencilTexture),n.setRenderTarget(_))}let xe=Z[Le];xe===void 0&&(xe=new Vn,xe.layers.enable(Le),xe.viewport=new Lt,Z[Le]=xe),xe.matrix.fromArray(Ve.transform.matrix),xe.matrix.decompose(xe.position,xe.quaternion,xe.scale),xe.projectionMatrix.fromArray(Ve.projectionMatrix),xe.projectionMatrixInverse.copy(xe.projectionMatrix).invert(),xe.viewport.set(qe.x,qe.y,qe.width,qe.height),Le===0&&(ee.matrix.copy(xe.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale)),ue===!0&&ee.cameras.push(xe)}const le=l.enabledFeatures;if(le&&le.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&y){L=i.getBinding();const Le=L.getDepthInformation(k[0]);Le&&Le.isValid&&Le.texture&&u.init(Le,l.renderState)}if(le&&le.includes("camera-access")&&y){n.state.unbindTexture(),L=i.getBinding();for(let Le=0;Le<k.length;Le++){const Ve=k[Le].camera;if(Ve){let qe=f[Ve];qe||(qe=new Qr,f[Ve]=qe);const xe=L.getCameraImage(Ve);qe.sourceTexture=xe}}}}for(let k=0;k<x.length;k++){const ue=h[k],le=x[k];ue!==null&&le!==void 0&&le.update(ue,W,p||d)}J&&J(T,W),W.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:W}),R=null}const I=new da;I.setAnimationLoop(C),this.setAnimationLoop=function(T){J=T},this.dispose=function(){}}}const eu=new yt,Ma=new Qe;Ma.set(-1,0,0,0,1,0,0,0,1);function tu(e,n){function t(u,f){u.matrixAutoUpdate===!0&&u.updateMatrix(),f.value.copy(u.matrix)}function i(u,f){f.color.getRGB(u.fogColor.value,$r(e)),f.isFog?(u.fogNear.value=f.near,u.fogFar.value=f.far):f.isFogExp2&&(u.fogDensity.value=f.density)}function l(u,f,o,S,_){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?a(u,f):f.isMeshLambertMaterial?(a(u,f),f.envMap&&(u.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(a(u,f),L(u,f)):f.isMeshPhongMaterial?(a(u,f),w(u,f),f.envMap&&(u.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(a(u,f),g(u,f),f.isMeshPhysicalMaterial&&E(u,f,_)):f.isMeshMatcapMaterial?(a(u,f),R(u,f)):f.isMeshDepthMaterial?a(u,f):f.isMeshDistanceMaterial?(a(u,f),y(u,f)):f.isMeshNormalMaterial?a(u,f):f.isLineBasicMaterial?(d(u,f),f.isLineDashedMaterial&&M(u,f)):f.isPointsMaterial?N(u,f,o,S):f.isSpriteMaterial?p(u,f):f.isShadowMaterial?(u.color.value.copy(f.color),u.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function a(u,f){u.opacity.value=f.opacity,f.color&&u.diffuse.value.copy(f.color),f.emissive&&u.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(u.map.value=f.map,t(f.map,u.mapTransform)),f.alphaMap&&(u.alphaMap.value=f.alphaMap,t(f.alphaMap,u.alphaMapTransform)),f.bumpMap&&(u.bumpMap.value=f.bumpMap,t(f.bumpMap,u.bumpMapTransform),u.bumpScale.value=f.bumpScale,f.side===wt&&(u.bumpScale.value*=-1)),f.normalMap&&(u.normalMap.value=f.normalMap,t(f.normalMap,u.normalMapTransform),u.normalScale.value.copy(f.normalScale),f.side===wt&&u.normalScale.value.negate()),f.displacementMap&&(u.displacementMap.value=f.displacementMap,t(f.displacementMap,u.displacementMapTransform),u.displacementScale.value=f.displacementScale,u.displacementBias.value=f.displacementBias),f.emissiveMap&&(u.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,u.emissiveMapTransform)),f.specularMap&&(u.specularMap.value=f.specularMap,t(f.specularMap,u.specularMapTransform)),f.alphaTest>0&&(u.alphaTest.value=f.alphaTest);const o=n.get(f),S=o.envMap,_=o.envMapRotation;S&&(u.envMap.value=S,u.envMapRotation.value.setFromMatrix4(eu.makeRotationFromEuler(_)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&u.envMapRotation.value.premultiply(Ma),u.reflectivity.value=f.reflectivity,u.ior.value=f.ior,u.refractionRatio.value=f.refractionRatio),f.lightMap&&(u.lightMap.value=f.lightMap,u.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,u.lightMapTransform)),f.aoMap&&(u.aoMap.value=f.aoMap,u.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,u.aoMapTransform))}function d(u,f){u.diffuse.value.copy(f.color),u.opacity.value=f.opacity,f.map&&(u.map.value=f.map,t(f.map,u.mapTransform))}function M(u,f){u.dashSize.value=f.dashSize,u.totalSize.value=f.dashSize+f.gapSize,u.scale.value=f.scale}function N(u,f,o,S){u.diffuse.value.copy(f.color),u.opacity.value=f.opacity,u.size.value=f.size*o,u.scale.value=S*.5,f.map&&(u.map.value=f.map,t(f.map,u.uvTransform)),f.alphaMap&&(u.alphaMap.value=f.alphaMap,t(f.alphaMap,u.alphaMapTransform)),f.alphaTest>0&&(u.alphaTest.value=f.alphaTest)}function p(u,f){u.diffuse.value.copy(f.color),u.opacity.value=f.opacity,u.rotation.value=f.rotation,f.map&&(u.map.value=f.map,t(f.map,u.mapTransform)),f.alphaMap&&(u.alphaMap.value=f.alphaMap,t(f.alphaMap,u.alphaMapTransform)),f.alphaTest>0&&(u.alphaTest.value=f.alphaTest)}function w(u,f){u.specular.value.copy(f.specular),u.shininess.value=Math.max(f.shininess,1e-4)}function L(u,f){f.gradientMap&&(u.gradientMap.value=f.gradientMap)}function g(u,f){u.metalness.value=f.metalness,f.metalnessMap&&(u.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,u.metalnessMapTransform)),u.roughness.value=f.roughness,f.roughnessMap&&(u.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,u.roughnessMapTransform)),f.envMap&&(u.envMapIntensity.value=f.envMapIntensity)}function E(u,f,o){u.ior.value=f.ior,f.diffuseRoughness>0&&(u.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(u.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,u.diffuseRoughnessMapTransform))),f.sheen>0&&(u.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),u.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(u.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,u.sheenColorMapTransform)),f.sheenRoughnessMap&&(u.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,u.sheenRoughnessMapTransform))),f.clearcoat>0&&(u.clearcoat.value=f.clearcoat,u.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(u.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,u.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(u.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,u.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(u.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,u.clearcoatNormalMapTransform),u.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===wt&&u.clearcoatNormalScale.value.negate())),f.dispersion>0&&(u.dispersion.value=f.dispersion),f.retroreflectivity>0&&(u.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(u.iridescence.value=f.iridescence,u.iridescenceIOR.value=f.iridescenceIOR,u.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,u.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(u.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,u.iridescenceMapTransform)),f.iridescenceThicknessMap&&(u.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,u.iridescenceThicknessMapTransform))),f.transmission>0&&(u.transmission.value=f.transmission,u.transmissionSamplerMap.value=o.texture,u.transmissionSamplerSize.value.set(o.width,o.height),f.transmissionMap&&(u.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,u.transmissionMapTransform)),u.thickness.value=f.thickness,f.thicknessMap&&(u.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,u.thicknessMapTransform)),u.attenuationDistance.value=f.attenuationDistance,u.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(u.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(u.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,u.anisotropyMapTransform))),u.specularIntensity.value=f.specularIntensity,u.specularColor.value.copy(f.specularColor),f.specularColorMap&&(u.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,u.specularColorMapTransform)),f.specularIntensityMap&&(u.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,u.specularIntensityMapTransform))}function R(u,f){f.matcap&&(u.matcap.value=f.matcap)}function y(u,f){const o=n.get(f).light;u.referencePosition.value.setFromMatrixPosition(o.matrixWorld),u.nearDistance.value=o.shadow.camera.near,u.farDistance.value=o.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:l}}function nu(e,n,t,i){let l={},a={};function d(o,S){const _=S.program;i.uniformBlockBinding(o,_,l[o.id])}function M(o,S){let _=l[o.id];_===void 0&&(R(o),_=N(o),l[o.id]=_,o.addEventListener("dispose",u));const x=S.program;i.updateUBOMapping(o,x);const h=n.render.frame;a[o.id]!==h&&(p(o),a[o.id]=h)}function N(o){const S=e.createBuffer(),_=o.__size,x=o.usage;return e.bindBuffer(e.UNIFORM_BUFFER,S),e.bufferData(e.UNIFORM_BUFFER,_,x),e.bindBuffer(e.UNIFORM_BUFFER,null),S}function p(o){const S=l[o.id],_=o.uniforms,x=o.__cache;e.bindBuffer(e.UNIFORM_BUFFER,S);for(let h=0,r=_.length;h<r;h++){const v=_[h];if(Array.isArray(v))for(let z=0,O=v.length;z<O;z++)w(v[z],h,z,x);else w(v,h,0,x)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function w(o,S,_,x){if(g(o,S,_,x)===!0){const h=o.__offset,r=o.value;if(Array.isArray(r)){let v=0;for(let z=0;z<r.length;z++){const O=r[z],F=y(O,!0);L(O,o.__data,v),v+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else L(r,o.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,h,o.__data)}}function L(o,S,_){typeof o=="number"||typeof o=="boolean"?S[_]=o:o.isMatrix3?(S[_]=o.elements[0],S[_+1]=o.elements[1],S[_+2]=o.elements[2],S[_+3]=0,S[_+4]=o.elements[3],S[_+5]=o.elements[4],S[_+6]=o.elements[5],S[_+7]=0,S[_+8]=o.elements[6],S[_+9]=o.elements[7],S[_+10]=o.elements[8],S[_+11]=0):ArrayBuffer.isView(o)?S.set(o.subarray(0,S.length-_),_):o.toArray(S,_)}function g(o,S,_,x){const h=o.value,r=S+"_"+_;if(Array.isArray(h)){x[r]===void 0&&(x[r]=[]);const v=x[r];let z=!1;for(let O=0;O<h.length;O++)E(h[O],v,O)===!0&&(z=!0);return z}return E(h,x,r)}function E(o,S,_){if(S[_]===void 0)return typeof o=="number"||typeof o=="boolean"?S[_]=o:ArrayBuffer.isView(o)?S[_]=o.slice():S[_]=o.clone(),!0;{const x=S[_];if(typeof o=="number"||typeof o=="boolean"){if(x!==o)return S[_]=o,!0}else{if(ArrayBuffer.isView(o))return!0;if(x.equals(o)===!1)return x.copy(o),!0}}return!1}function R(o){const S=o.uniforms;let _=0;const x=16;for(let r=0,v=S.length;r<v;r++){const z=Array.isArray(S[r])?S[r]:[S[r]];for(let O=0,F=z.length;O<F;O++){const Z=z[O],ee=Array.isArray(Z.value)?Z.value:[Z.value],U=Array.isArray(S[r])||Array.isArray(Z.value);let te=_;for(let K=0,se=ee.length;K<se;K++){const Q=ee[K],re=y(Q,U),J=_%x,C=J%re.boundary,I=J+C;_+=C,I!==0&&x-I<re.storage&&(_+=x-I),K===0&&(te=_),_+=re.storage}const j=Z.type==="int"?Int32Array:Z.type==="uint"?Uint32Array:Float32Array;Z.__data=new j((_-te)/Float32Array.BYTES_PER_ELEMENT),Z.__offset=te}}const h=_%x;return h>0&&(_+=x-h),o.__size=_,o.__cache={},this}function y(o,S){const _={boundary:0,storage:0};return typeof o=="number"||typeof o=="boolean"?(_.boundary=4,_.storage=4):o.isVector2?(_.boundary=8,_.storage=8):o.isVector3||o.isColor?(_.boundary=16,_.storage=12):o.isVector4?(_.boundary=16,_.storage=16):o.isMatrix3?(_.boundary=16,_.storage=48):o.isMatrix4?(_.boundary=16,_.storage=64):o.isTexture?nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(o)?(_.boundary=16,_.storage=o.byteLength):nt("WebGLRenderer: Unsupported uniform value type.",o),S===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function u(o){const S=o.target;S.removeEventListener("dispose",u),e.deleteBuffer(l[S.id]),delete l[S.id],delete a[S.id]}function f(){for(const o in l)e.deleteBuffer(l[o]);l={},a={}}return{bind:d,update:M,dispose:f}}const iu=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Gt=null;function ru(){return Gt===null&&(Gt=new fo(iu,16,16,hn,$t),Gt.name="DFG_LUT",Gt.minFilter=Ot,Gt.magFilter=Ot,Gt.wrapS=li,Gt.wrapT=li,Gt.generateMipmaps=!1,Gt.needsUpdate=!0),Gt}class au{constructor(n={}){const{canvas:t=Ca(),context:i=null,depth:l=!0,stencil:a=!1,alpha:d=!1,antialias:M=!1,premultipliedAlpha:N=!0,preserveDrawingBuffer:p=!1,powerPreference:w="default",failIfMajorPerformanceCaveat:L=!1,reversedDepthBuffer:g=!1,outputBufferType:E=kt}=n;this.isWebGLRenderer=!0;let R;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");R=i.getContextAttributes().alpha}else R=d;const y=E,u=new Set([zr,Xr,qr]),f=new Set([kt,ln,Xn,mn,Yr,Kr]),o=new Uint32Array(4),S=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]};let x=null,h=null;const r=[],v=[];let z=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yt,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const O=this;let F=!1,Z=null,ee=null,U=null,te=null;this._outputColorSpace=_i;let j=0,K=0,se=null,Q=-1,re=null;const J=new Lt,C=new Lt;let I=null;const T=new lt(0);let W=0,k=t.width,ue=t.height,le=1,Re=null,we=null;const Le=new Lt(0,0,k,ue),Ve=new Lt(0,0,k,ue);let qe=!1;const xe=new Gr,Ye=new La;let rt=!1,ct=!1;const X=new yt,ie=new We,ce=new Lt,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ve=!1;function Ue(){return se===null?le:1}let b=i;function Ae(c,D){return t.getContext(c,D)}let Oe,Fe,ae,tt,Be,He,m,s,G,fe,ne,ge,me,P,B,oe,A,$,Y,_e,pe,he,Ce;try{const c={alpha:!0,depth:l,stencil:a,antialias:M,premultipliedAlpha:N,preserveDrawingBuffer:p,powerPreference:w,failIfMajorPerformanceCaveat:L};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Pa}`),t.addEventListener("webglcontextlost",Ge,!1),t.addEventListener("webglcontextrestored",ze,!1),t.addEventListener("webglcontextcreationerror",Te,!1),b===null){const D="webgl2";if(b=Ae(D,c),b===null)throw Ae(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ke()}catch(c){throw t.removeEventListener("webglcontextlost",Ge,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),ft("WebGLRenderer: "+c.message),c}function ke(){Oe=new lf(b),Oe.init(),pe=new $d(b,Oe),Fe=new Zc(b,Oe,n,pe),ae=new Yd(b,Oe),Fe.reversedDepthBuffer&&g&&ae.buffers.depth.setReversed(!0),ee=b.createFramebuffer(),U=b.createFramebuffer(),te=b.createFramebuffer(),tt=new df(b),Be=new Id,He=new Kd(b,Oe,ae,Be,Fe,pe,tt),m=new sf(O),s=new us(b),he=new Kc(b,s),G=new cf(b,s,tt,he),fe=new pf(b,G,s,he,tt),$=new uf(b,Fe,He),B=new Qc(Be),ne=new Ud(O,m,Oe,Fe,he,B),ge=new tu(O,Be),me=new yd,P=new Vd(Oe),A=new Yc(O,m,ae,fe,R,N),oe=new qd(O,fe,Fe),Ce=new nu(b,tt,Fe,ae),Y=new $c(b,Oe,tt),_e=new ff(b,Oe,tt),tt.programs=ne.programs,O.capabilities=Fe,O.extensions=Oe,O.properties=Be,O.renderLists=me,O.shadowMap=oe,O.state=ae,O.info=tt}y!==kt&&(z=new mf(y,t.width,t.height,M,l,a));const de=new jd(O,b);this.xr=de,this.getContext=function(){return b},this.getContextAttributes=function(){return b.getContextAttributes()},this.forceContextLoss=function(){const c=Oe.get("WEBGL_lose_context");c&&c.loseContext()},this.forceContextRestore=function(){const c=Oe.get("WEBGL_lose_context");c&&c.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(c){c!==void 0&&(le=c,this.setSize(k,ue,!1))},this.getSize=function(c){return c.set(k,ue)},this.setSize=function(c,D,q=!0){if(de.isPresenting){nt("WebGLRenderer: Can't change size while VR device is presenting.");return}k=c,ue=D,t.width=Math.floor(c*le),t.height=Math.floor(D*le),q===!0&&(t.style.width=c+"px",t.style.height=D+"px"),z!==null&&z.setSize(t.width,t.height),this.setViewport(0,0,c,D)},this.getDrawingBufferSize=function(c){return c.set(k*le,ue*le).floor()},this.setDrawingBufferSize=function(c,D,q){k=c,ue=D,le=q,t.width=Math.floor(c*q),t.height=Math.floor(D*q),this.setViewport(0,0,c,D)},this.setEffects=function(c){if(y===kt){ft("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(c){for(let D=0;D<c.length;D++)if(c[D].isOutputPass===!0){nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}z.setEffects(c||[])},this.getCurrentViewport=function(c){return c.copy(J)},this.getViewport=function(c){return c.copy(Le)},this.setViewport=function(c,D,q,H){c.isVector4?Le.set(c.x,c.y,c.z,c.w):Le.set(c,D,q,H),ae.viewport(J.copy(Le).multiplyScalar(Ue()).round())},this.getScissor=function(c){return c.copy(Ve)},this.setScissor=function(c,D,q,H){c.isVector4?Ve.set(c.x,c.y,c.z,c.w):Ve.set(c,D,q,H),ae.scissor(C.copy(Ve).multiplyScalar(Ue()).round())},this.getScissorTest=function(){return qe},this.setScissorTest=function(c){ae.setScissorTest(qe=c)},this.setOpaqueSort=function(c){Re=c},this.setTransparentSort=function(c){we=c},this.getClearColor=function(c){return c.copy(A.getClearColor())},this.setClearColor=function(){A.setClearColor(...arguments)},this.getClearAlpha=function(){return A.getClearAlpha()},this.setClearAlpha=function(){A.setClearAlpha(...arguments)},this.clear=function(c=!0,D=!0,q=!0){let H=0;if(c){let V=!1;if(se!==null){const Me=se.texture.format;V=u.has(Me)}if(V){const Me=se.texture.type,De=f.has(Me),Ee=A.getClearColor(),Pe=A.getClearAlpha(),ye=Ee.r,Xe=Ee.g,$e=Ee.b;De?(o[0]=ye,o[1]=Xe,o[2]=$e,o[3]=Pe,b.clearBufferuiv(b.COLOR,0,o)):(S[0]=ye,S[1]=Xe,S[2]=$e,S[3]=Pe,b.clearBufferiv(b.COLOR,0,S))}else H|=b.COLOR_BUFFER_BIT}D&&(H|=b.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(H|=b.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&b.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(c){c.setRenderer(this),Z=c},this.dispose=function(){t.removeEventListener("webglcontextlost",Ge,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),A.dispose(),me.dispose(),P.dispose(),He.dispose(),Be.dispose(),m.dispose(),fe.dispose(),G.dispose(),he.dispose(),Ce.dispose(),ne.dispose(),de.dispose(),de.removeEventListener("sessionstart",vn),de.removeEventListener("sessionend",zt),bt.stop()};function Ge(c){c.preventDefault(),Ci("WebGLRenderer: Context Lost."),F=!0}function ze(){Ci("WebGLRenderer: Context Restored."),F=!1;const c=tt.autoReset,D=oe.enabled,q=oe.autoUpdate,H=oe.needsUpdate,V=oe.type;ke(),tt.autoReset=c,oe.enabled=D,oe.autoUpdate=q,oe.needsUpdate=H,oe.type=V}function Te(c){ft("WebGLRenderer: A WebGL context could not be created. Reason: ",c.statusMessage)}function je(c){const D=c.target;D.removeEventListener("dispose",je),pt(D)}function pt(c){Bt(c),Be.remove(c)}function Bt(c){const D=Be.get(c).programs;D!==void 0&&(D.forEach(function(q){ne.releaseProgram(q)}),c.isShaderMaterial&&ne.releaseShaderCache(c))}this.renderBufferDirect=function(c,D,q,H,V,Me){D===null&&(D=Se);const De=V.isMesh&&V.matrixWorld.determinantAffine()<0,Ee=Aa(c,D,q,H,V);ae.setMaterial(H,De);let Pe=q.index,ye=1;if(H.wireframe===!0){if(Pe=G.getWireframeAttribute(q),Pe===void 0)return;ye=2}const Xe=q.drawRange,$e=q.attributes.position;let Ie=Xe.start*ye,Ze=(Xe.start+Xe.count)*ye;Me!==null&&(Ie=Math.max(Ie,Me.start*ye),Ze=Math.min(Ze,(Me.start+Me.count)*ye)),Pe!==null?(Ie=Math.max(Ie,0),Ze=Math.min(Ze,Pe.count)):$e!=null&&(Ie=Math.max(Ie,0),Ze=Math.min(Ze,$e.count));const ht=Ze-Ie;if(ht<0||ht===1/0)return;he.setup(V,H,Ee,q,Pe);let ot,at=Y;if(Pe!==null&&(ot=s.get(Pe),at=_e,at.setIndex(ot)),V.isMesh)H.wireframe===!0?(ae.setLineWidth(H.wireframeLinewidth*Ue()),at.setMode(b.LINES)):at.setMode(b.TRIANGLES);else if(V.isLine){let Tt=H.linewidth;Tt===void 0&&(Tt=1),ae.setLineWidth(Tt*Ue()),V.isLineSegments?at.setMode(b.LINES):V.isLineLoop?at.setMode(b.LINE_LOOP):at.setMode(b.LINE_STRIP)}else V.isPoints?at.setMode(b.POINTS):V.isSprite&&at.setMode(b.TRIANGLES);if(V.isBatchedMesh)if(Oe.get("WEBGL_multi_draw"))at.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const Tt=V._multiDrawStarts,Ne=V._multiDrawCounts,Ct=V._multiDrawCount,et=Pe?s.get(Pe).bytesPerElement:1,tn=Be.get(H).currentProgram.getUniforms();for(let At=0;At<Ct;At++)tn.setValue(b,"_gl_DrawID",At),at.render(Tt[At]/et,Ne[At])}else if(V.isInstancedMesh)at.renderInstances(Ie,ht,V.count);else if(q.isInstancedBufferGeometry){const Tt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Ne=Math.min(q.instanceCount,Tt);at.renderInstances(Ie,ht,Ne)}else at.render(Ie,ht)};function cn(c,D,q,H){Z!==null&&c.isNodeMaterial&&Z.setObject(H,c),rt===!0&&B.setState(c,q,!1),c.transparent===!0&&c.side===qt&&c.forceSinglePass===!1?(c.side=wt,c.needsUpdate=!0,En(c,D,H),c.side=Pn,c.needsUpdate=!0,En(c,D,H),c.side=qt):En(c,D,H)}this.compile=function(c,D,q=null){q===null&&(q=c),Z!==null&&Z.renderStart(c,D,q),h=P.get(q),h.init(D),v.push(h),q.traverseVisible(function(V){V.isLight&&V.layers.test(D.layers)&&(h.pushLight(V),V.castShadow&&h.pushShadow(V))}),c!==q&&c.traverseVisible(function(V){V.isLight&&V.layers.test(D.layers)&&(h.pushLight(V),V.castShadow&&h.pushShadow(V))}),h.setupLights(),Z!==null&&Z.updateLights(h.state.lightsArray),ct=this.localClippingEnabled,rt=B.init(this.clippingPlanes,ct),rt===!0&&B.setGlobalState(this.clippingPlanes,D),Z!==null&&oe.render(h.state.shadowsArray,q,D);const H=new Set;return c.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const Me=V.material;if(Me)if(Array.isArray(Me))for(let De=0;De<Me.length;De++){const Ee=Me[De];cn(Ee,q,D,V),H.add(Ee)}else cn(Me,q,D,V),H.add(Me)}),h=v.pop(),Z!==null&&Z.renderEnd(),H},this.compileAsync=function(c,D,q=null){const H=this.compile(c,D,q);return new Promise(V=>{function Me(){if(H.forEach(function(De){const Pe=Be.get(De).currentProgram;(Pe===void 0||Pe.isReady())&&H.delete(De)}),H.size===0){V(c);return}setTimeout(Me,10)}Oe.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let en=null;function In(c){en&&en(c)}function vn(){bt.stop()}function zt(){bt.start()}const bt=new da;bt.setAnimationLoop(In),typeof self<"u"&&bt.setContext(self),this.setAnimationLoop=function(c){en=c,de.setAnimationLoop(c),c===null?bt.stop():bt.start()},de.addEventListener("sessionstart",vn),de.addEventListener("sessionend",zt),this.render=function(c,D){if(D!==void 0&&D.isCamera!==!0){ft("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;Z!==null&&Z.renderStart(c,D);const q=de.enabled===!0&&de.isPresenting===!0,H=z!==null&&(se===null||q)&&z.begin(O,se);if(c.matrixWorldAutoUpdate===!0&&c.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(z===null||z.isCompositing()===!1)&&(de.cameraAutoUpdate===!0&&de.updateCamera(D),D=de.getCamera()),c.isScene===!0&&c.onBeforeRender(O,c,D,se),h=P.get(c,v.length),h.init(D),h.state.textureUnits=He.getTextureUnits(),v.push(h),X.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?Ye.setFromArrayCamera(D):xe.setFromProjectionMatrix(X,Pi,D.reversedDepth),ct=this.localClippingEnabled,rt=B.init(this.clippingPlanes,ct),x=me.get(c,r.length),x.init(),r.push(x),this.info.render.frame++,de.enabled===!0&&de.isPresenting===!0){const De=O.xr.getDepthSensingMesh();De!==null&&Zt(De,D,-1/0,O.sortObjects)}Zt(c,D,0,O.sortObjects),x.finish(),Z!==null&&Z.updateLights(h.state.lightsArray),O.sortObjects===!0&&x.sort(Re,we),ve=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,ve&&A.addToRenderList(x,c),this.info.autoReset===!0&&this.info.reset(),rt===!0&&B.beginShadows();const V=h.state.shadowsArray;if(oe.render(V,c,D),rt===!0&&B.endShadows(),(H&&z.hasRenderPass())===!1){const De=x.opaque,Ee=x.transmissive;if(h.setupLights(),D.isArrayCamera){const Pe=D.cameras;if(Ee.length>0)for(let ye=0,Xe=Pe.length;ye<Xe;ye++){const $e=Pe[ye];Sn(De,Ee,c,$e)}ve&&A.render(c);for(let ye=0,Xe=Pe.length;ye<Xe;ye++){const $e=Pe[ye];Nn(x,c,$e,$e.viewport)}}else Ee.length>0&&Sn(De,Ee,c,D),ve&&A.render(c),Nn(x,c,D)}se!==null&&K===0&&(He.updateMultisampleRenderTarget(se),He.updateRenderTargetMipmap(se)),H&&z.end(O),c.isScene===!0&&c.onAfterRender(O,c,D),he.resetDefaultState(),Q=-1,re=null,v.pop(),v.length>0?(h=v[v.length-1],He.setTextureUnits(h.state.textureUnits),rt===!0&&B.setGlobalState(O.clippingPlanes,h.state.camera)):h=null,r.pop(),r.length>0?x=r[r.length-1]:x=null,Z!==null&&Z.renderEnd()};function Zt(c,D,q,H){if(c.visible===!1)return;if(c.layers.test(D.layers)){if(c.isGroup)q=c.renderOrder;else if(c.isLOD)c.autoUpdate===!0&&c.update(D);else if(c.isLight)h.pushLight(c),c.castShadow&&h.pushShadow(c);else if(c.isSprite){const De=D.isArrayCamera?Ye:xe;if(!c.frustumCulled||c.intersectsFrustum(De)){H&&ce.setFromMatrixPosition(c.matrixWorld).applyMatrix4(X);const Ee=fe.update(c),Pe=c.material;Pe.visible&&x.push(c,Ee,Pe,q,ce.z,null,D)}}else if(c.isMesh||c.isLine||c.isPoints){const De=D.isArrayCamera?Ye:xe;if(!c.frustumCulled||c.intersectsFrustum(De)){const Ee=fe.update(c),Pe=c.material;if(H&&(c.boundingSphere!==void 0?(c.boundingSphere===null&&c.computeBoundingSphere(),ce.copy(c.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),ce.copy(Ee.boundingSphere.center)),ce.applyMatrix4(c.matrixWorld).applyMatrix4(X)),Array.isArray(Pe)){const ye=Ee.groups;for(let Xe=0,$e=ye.length;Xe<$e;Xe++){const Ie=ye[Xe],Ze=Pe[Ie.materialIndex];Ze&&Ze.visible&&x.push(c,Ee,Ze,q,ce.z,Ie,D)}}else Pe.visible&&x.push(c,Ee,Pe,q,ce.z,null,D)}}}const Me=c.children;for(let De=0,Ee=Me.length;De<Ee;De++)Zt(Me[De],D,q,H)}function Nn(c,D,q,H){const{opaque:V,transmissive:Me,transparent:De}=c;h.setupLightsView(q),rt===!0&&B.setGlobalState(O.clippingPlanes,q),H&&ae.viewport(J.copy(H)),V.length>0&&yn(V,D,q),Me.length>0&&yn(Me,D,q),De.length>0&&yn(De,D,q),ae.buffers.depth.setTest(!0),ae.buffers.depth.setMask(!0),ae.buffers.color.setMask(!0),ae.setPolygonOffset(!1)}function Sn(c,D,q,H){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(h.state.transmissionRenderTarget[H.id]===void 0){const Ie=Oe.has("EXT_color_buffer_half_float")||Oe.has("EXT_color_buffer_float");h.state.transmissionRenderTarget[H.id]=new Wt(1,1,{generateMipmaps:!0,type:Ie?$t:kt,minFilter:an,samples:Math.max(4,Fe.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ut.workingColorSpace})}const Me=h.state.transmissionRenderTarget[H.id],De=H.viewport||J;Me.setSize(De.z*O.transmissionResolutionScale,De.w*O.transmissionResolutionScale);const Ee=O.getRenderTarget(),Pe=O.getActiveCubeFace(),ye=O.getActiveMipmapLevel();O.setRenderTarget(Me),O.getClearColor(T),W=O.getClearAlpha(),W<1&&O.setClearColor(16777215,.5),O.clear(),ve&&A.render(q);const Xe=O.toneMapping;O.toneMapping=Yt;const $e=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),h.setupLightsView(H),rt===!0&&B.setGlobalState(O.clippingPlanes,H),yn(c,q,H),He.updateMultisampleRenderTarget(Me),He.updateRenderTargetMipmap(Me),Oe.has("WEBGL_multisampled_render_to_texture")===!1){let Ie=!1;for(let Ze=0,ht=D.length;Ze<ht;Ze++){const ot=D[Ze],{object:at,geometry:Tt,material:Ne,group:Ct}=ot;if(Ne.side===qt&&at.layers.test(H.layers)){const et=Ne.side;Ne.side=wt,Ne.needsUpdate=!0,Mi(at,q,H,Tt,Ne,Ct),Ne.side=et,Ne.needsUpdate=!0,Ie=!0}}Ie===!0&&(He.updateMultisampleRenderTarget(Me),He.updateRenderTargetMipmap(Me))}O.setRenderTarget(Ee,Pe,ye),O.setClearColor(T,W),$e!==void 0&&(H.viewport=$e),O.toneMapping=Xe}function yn(c,D,q){const H=D.isScene===!0?D.overrideMaterial:null;for(let V=0,Me=c.length;V<Me;V++){const De=c[V],{object:Ee,geometry:Pe,group:ye}=De;let Xe=De.material;Xe.allowOverride===!0&&H!==null&&(Xe=H),Ee.layers.test(q.layers)&&Mi(Ee,D,q,Pe,Xe,ye)}}function Mi(c,D,q,H,V,Me){Z!==null&&V.isNodeMaterial&&Z.setObject(c,V),c.onBeforeRender(O,D,q,H,V,Me),c.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,c.matrixWorld),c.normalMatrix.getNormalMatrix(c.modelViewMatrix),V.onBeforeRender(O,D,q,H,c,Me),V.transparent===!0&&V.side===qt&&V.forceSinglePass===!1?(V.side=wt,V.needsUpdate=!0,O.renderBufferDirect(q,D,H,V,c,Me),V.side=Pn,V.needsUpdate=!0,O.renderBufferDirect(q,D,H,V,c,Me),V.side=qt):O.renderBufferDirect(q,D,H,V,c,Me),c.onAfterRender(O,D,q,H,V,Me)}function xi(c){let D=0;for(const q of c)q.texture!==null&&D++;return D}function En(c,D,q){D.isScene!==!0&&(D=Se);const H=Be.get(c),V=h.state.lights,Me=h.state.shadowsArray,De=V.state.version,Ee=ne.getParameters(c,V.state,Me,D,q,h.state.lightProbeGridArray),Pe=ne.getProgramCacheKey(Ee);let ye=H.programs;H.environment=c.isMeshStandardMaterial||c.isMeshLambertMaterial||c.isMeshPhongMaterial?D.environment:null,H.fog=D.fog;const Xe=c.isMeshStandardMaterial||c.isMeshLambertMaterial&&!c.envMap||c.isMeshPhongMaterial&&!c.envMap;H.envMap=m.get(c.envMap||H.environment,Xe),H.envMapRotation=H.environment!==null&&c.envMap===null?D.environmentRotation:c.envMapRotation,ye===void 0&&(c.addEventListener("dispose",je),ye=new Map,H.programs=ye,H.programVariants=new Map);let $e=ye.get(Pe);if($e!==void 0){if(H.currentProgram===$e&&H.lightsStateVersion===De)return Ai(c,Ee),$e}else Ee.uniforms=ne.getUniforms(c),Z!==null&&c.isNodeMaterial&&Z.build(c,q,Ee),c.onBeforeCompile(Ee,O),$e=ne.acquireProgram(Ee,Pe),ye.set(Pe,$e),H.uniforms=Ee.uniforms;const Ie=H.uniforms;return(!c.isShaderMaterial&&!c.isRawShaderMaterial||c.clipping===!0)&&(Ie.clippingPlanes=B.uniform),Ai(c,Ee),H.needsLights=ba(c),H.lightsStateVersion=De,H.needsLights&&(Ie.ambientLightColor.value=V.state.ambient,Ie.lightProbe.value=V.state.probe,Ie.sunLights.value=V.state.sun,Ie.sunLightShadows.value=V.state.sunShadow,Ie.directionalLights.value=V.state.directional,Ie.directionalLightShadows.value=V.state.directionalShadow,Ie.spotLights.value=V.state.spot,Ie.spotLightShadows.value=V.state.spotShadow,Ie.rectAreaLights.value=V.state.rectArea,Ie.ltc_1.value=V.state.rectAreaLTC1,Ie.ltc_2.value=V.state.rectAreaLTC2,Ie.pointLights.value=V.state.point,Ie.pointLightShadows.value=V.state.pointShadow,Ie.hemisphereLights.value=V.state.hemi,Ie.sunShadowMatrix.value=V.state.sunShadowMatrix,Ie.sunShadowCascade.value=V.state.sunShadowCascade,Ie.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ie.spotLightMatrix.value=V.state.spotLightMatrix,Ie.spotLightMap.value=V.state.spotLightMap,Ie.pointShadowMatrix.value=V.state.pointShadowMatrix),H.numLightProbeGrids=xi(h.state.lightProbeGridArray),H.currentProgram=$e,H.uniformsList=null,$e}function Ta(c,D,q,H,V){const Me=Be.get(c),De=Me.currentProgram.id+","+H+","+V;let Ee=Me.programVariants.get(De);return Ee===void 0?(Ee=En(c,D,q),Me.programVariants.set(De,Ee)):(Me.currentProgram=Ee,Me.uniformsList=null,Me.outputColorSpace=H,Me.toneMapping=V),Ee}function Ti(c){if(c.uniformsList===null){const D=c.currentProgram.getUniforms();c.uniformsList=zn.seqWithValue(D.seq,c.uniforms)}return c.uniformsList}function Ai(c,D){const q=Be.get(c);q.outputColorSpace=D.outputColorSpace,q.batching=D.batching,q.batchingColor=D.batchingColor,q.instancing=D.instancing,q.instancingColor=D.instancingColor,q.instancingMorph=D.instancingMorph,q.skinning=D.skinning,q.morphTargets=D.morphTargets,q.morphNormals=D.morphNormals,q.morphColors=D.morphColors,q.morphTargetsCount=D.morphTargetsCount,q.numClippingPlanes=D.numClippingPlanes,q.numIntersection=D.numClipIntersection,q.vertexAlphas=D.vertexAlphas,q.vertexTangents=D.vertexTangents,q.toneMapping=D.toneMapping}function Aa(c,D,q,H,V){D.isScene!==!0&&(D=Se),He.resetTextureUnits();const Me=D.fog,De=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?D.environment:null,Ee=se===null?O.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:ut.workingColorSpace,Pe=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,ye=m.get(H.envMap||De,Pe),Xe=H.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,$e=!!q.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ie=!!q.morphAttributes.position,Ze=!!q.morphAttributes.normal,ht=!!q.morphAttributes.color;let ot=Yt;H.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(ot=O.toneMapping);const at=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Tt=at!==void 0?at.length:0,Ne=Be.get(H),Ct=h.state.lights;if(rt===!0&&(ct===!0||c!==re)){const dt=c===re&&H.id===Q;B.setState(H,c,dt)}let et=!1,tn=!1;H.version===Ne.__version?Ne.needsLights&&Ne.lightsStateVersion!==Ct.state.version||V.isBatchedMesh&&Ne.batching===!1||!V.isBatchedMesh&&Ne.batching===!0||V.isBatchedMesh&&Ne.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Ne.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Ne.instancing===!1||!V.isInstancedMesh&&Ne.instancing===!0||V.isSkinnedMesh&&Ne.skinning===!1||!V.isSkinnedMesh&&Ne.skinning===!0||V.isInstancedMesh&&Ne.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Ne.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Ne.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Ne.instancingMorph===!1&&V.morphTexture!==null||Ne.envMap!==ye||H.fog===!0&&Ne.fog!==Me||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==B.numPlanes||Ne.numIntersection!==B.numIntersection)||Ne.vertexAlphas!==Xe||Ne.vertexTangents!==$e||Ne.morphTargets!==Ie||Ne.morphNormals!==Ze||Ne.morphColors!==ht||Ne.morphTargetsCount!==Tt||Ne.numLightProbeGrids!==xi(h.state.lightProbeGridArray)?et=!0:(Ne.outputColorSpace!==Ee||Ne.toneMapping!==ot)&&(tn=!0):(et=!0,Ne.__version=H.version);let At=Ne.currentProgram;(et===!0||tn===!0)&&(At=tn===!0?Ta(H,D,V,Ee,ot):En(H,D,V),Z&&H.isNodeMaterial&&Z.onUpdateProgram(H,At,Ne));let On=!1,Qt=!1,nn=!1;const Je=At.getUniforms(),Mt=Ne.uniforms;if(ae.useProgram(At.program)&&(On=!0,Qt=!0,nn=!0),H.id!==Q&&(Q=H.id,Qt=!0),On||re!==c){ae.buffers.depth.getReversed()&&c.reversedDepth!==!0&&(c._reversedDepth=!0,c.updateProjectionMatrix()),Je.setValue(b,"projectionMatrix",c.projectionMatrix),Je.setValue(b,"viewMatrix",c.matrixWorldInverse);const Et=Je.map.cameraPosition;Et!==void 0&&Et.setValue(b,ie.setFromMatrixPosition(c.matrixWorld)),Fe.logarithmicDepthBuffer&&Je.setValue(b,"logDepthBufFC",2/(Math.log(c.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Je.setValue(b,"isOrthographic",c.isOrthographicCamera===!0),re!==c&&(re=c,Qt=!0,nn=!0)}if(Ne.needsLights&&(Ct.state.sunShadowMap.length>0&&Je.setValue(b,"sunShadowMap",Ct.state.sunShadowMap,He),Ct.state.directionalShadowMap.length>0&&Je.setValue(b,"directionalShadowMap",Ct.state.directionalShadowMap,He),Ct.state.spotShadowMap.length>0&&Je.setValue(b,"spotShadowMap",Ct.state.spotShadowMap,He),Ct.state.pointShadowMap.length>0&&Je.setValue(b,"pointShadowMap",Ct.state.pointShadowMap,He)),V.isSkinnedMesh){Je.setOptional(b,V,"bindMatrix"),Je.setOptional(b,V,"bindMatrixInverse");const dt=V.skeleton;dt&&(dt.boneTexture===null&&dt.computeBoneTexture(),Je.setValue(b,"boneTexture",dt.boneTexture,He))}V.isBatchedMesh&&(Je.setOptional(b,V,"batchingTexture"),Je.setValue(b,"batchingTexture",V._matricesTexture,He),Je.setOptional(b,V,"batchingIdTexture"),Je.setValue(b,"batchingIdTexture",V._indirectTexture,He),Je.setOptional(b,V,"batchingColorTexture"),V._colorsTexture!==null&&Je.setValue(b,"batchingColorTexture",V._colorsTexture,He));const Ut=q.morphAttributes;if((Ut.position!==void 0||Ut.normal!==void 0||Ut.color!==void 0)&&$.update(V,q,At),(Qt||Ne.receiveShadow!==V.receiveShadow)&&(Ne.receiveShadow=V.receiveShadow,Je.setValue(b,"receiveShadow",V.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&D.environment!==null&&(Mt.envMapIntensity.value=D.environmentIntensity),Mt.dfgLUT!==void 0&&(Mt.dfgLUT.value=ru()),Qt){if(Je.setValue(b,"toneMappingExposure",O.toneMappingExposure),Ne.needsLights&&Ra(Mt,nn),Me&&H.fog===!0&&ge.refreshFogUniforms(Mt,Me),ge.refreshMaterialUniforms(Mt,H,le,ue,h.state.transmissionRenderTarget[c.id]),Ne.needsLights&&Ne.numLightProbeGrids>0){const dt=_;let Et=0;for(const Xt of h.state.lightProbeGridArray)Xt.texture!==null&&(dt.textures[Et]=Xt.texture,dt.min[Et]=Xt.boundingBox.min,dt.max[Et]=Xt.boundingBox.max,dt.resolution[Et]=Xt.resolution,Et++);for(const Xt in dt)dt[Xt].length=Et;Mt.probesSH.value=dt.textures,Mt.probesMin.value=dt.min,Mt.probesMax.value=dt.max,Mt.probesResolution.value=dt.resolution}zn.upload(b,Ti(Ne),Mt,He)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(zn.upload(b,Ti(Ne),Mt,He),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Je.setValue(b,"center",V.center),Je.setValue(b,"modelViewMatrix",V.modelViewMatrix),Je.setValue(b,"normalMatrix",V.normalMatrix),Je.setValue(b,"modelMatrix",V.matrixWorld),H.uniformsGroups!==void 0){const dt=H.uniformsGroups;for(let Et=0,Xt=dt.length;Et<Xt;Et++){const bi=dt[Et];Ce.update(bi,At),Ce.bind(bi,At)}}return At}function Ra(c,D){c.ambientLightColor.needsUpdate=D,c.lightProbe.needsUpdate=D,c.sunLights.needsUpdate=D,c.sunLightShadows.needsUpdate=D,c.directionalLights.needsUpdate=D,c.directionalLightShadows.needsUpdate=D,c.pointLights.needsUpdate=D,c.pointLightShadows.needsUpdate=D,c.spotLights.needsUpdate=D,c.spotLightShadows.needsUpdate=D,c.rectAreaLights.needsUpdate=D,c.hemisphereLights.needsUpdate=D}function ba(c){return c.isMeshLambertMaterial||c.isMeshToonMaterial||c.isMeshPhongMaterial||c.isMeshStandardMaterial||c.isShadowMaterial||c.isShaderMaterial&&c.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return K},this.getRenderTarget=function(){return se},this.setRenderTargetTextures=function(c,D,q){const H=Be.get(c);H.__autoAllocateDepthBuffer=c.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Be.get(c.texture).__webglTexture=D,Be.get(c.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:q,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(c,D){const q=Be.get(c);q.__webglFramebuffer=D,q.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(c,D=0,q=0){se=c,j=D,K=q;let H=null,V=!1,Me=!1;if(c){const Ee=Be.get(c);if(Ee.__useDefaultFramebuffer!==void 0){ae.bindFramebuffer(b.FRAMEBUFFER,Ee.__webglFramebuffer),J.copy(c.viewport),C.copy(c.scissor),I=c.scissorTest,ae.viewport(J),ae.scissor(C),ae.setScissorTest(I),Q=-1;return}else if(Ee.__webglFramebuffer===void 0)He.setupRenderTarget(c);else if(Ee.__hasExternalTextures)He.rebindTextures(c,Be.get(c.texture).__webglTexture,Be.get(c.depthTexture).__webglTexture);else if(c.depthBuffer){const Xe=c.depthTexture;if(Ee.__boundDepthTexture!==Xe){if(Xe!==null&&Be.has(Xe)&&(c.width!==Xe.image.width||c.height!==Xe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");He.setupDepthRenderbuffer(c)}}const Pe=c.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(Me=!0);const ye=Be.get(c).__webglFramebuffer;c.isWebGLCubeRenderTarget?(Array.isArray(ye[D])?H=ye[D][q]:H=ye[D],V=!0):c.samples>0&&He.useMultisampledRTT(c)===!1?H=Be.get(c).__webglMultisampledFramebuffer:Array.isArray(ye)?H=ye[q]:H=ye,J.copy(c.viewport),C.copy(c.scissor),I=c.scissorTest}else J.copy(Le).multiplyScalar(le).floor(),C.copy(Ve).multiplyScalar(le).floor(),I=qe;if(q!==0&&(H=ee),ae.bindFramebuffer(b.FRAMEBUFFER,H)&&ae.drawBuffers(c,H),ae.viewport(J),ae.scissor(C),ae.setScissorTest(I),V){const Ee=Be.get(c.texture);b.framebufferTexture2D(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_CUBE_MAP_POSITIVE_X+D,Ee.__webglTexture,q)}else if(Me){const Ee=D;for(let Pe=0;Pe<c.textures.length;Pe++){const ye=Be.get(c.textures[Pe]);b.framebufferTextureLayer(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0+Pe,ye.__webglTexture,q,Ee)}}else if(c!==null&&q!==0){const Ee=Be.get(c.texture);b.framebufferTexture2D(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,Ee.__webglTexture,q)}Q=-1};function Ri(c){const D=Be.get(c);return(D.__readFormat!==c.format||D.__readType!==c.type)&&(D.__readFormat=c.format,D.__readType=c.type,D.__formatReadable=Fe.textureFormatReadable(c.format),D.__typeReadable=Fe.textureTypeReadable(c.type)),D}this.readRenderTargetPixels=function(c,D,q,H,V,Me,De,Ee=0){if(!(c&&c.isWebGLRenderTarget)){ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=Be.get(c).__webglFramebuffer;if(c.isWebGLCubeRenderTarget&&De!==void 0&&(Pe=Pe[De],Array.isArray(Pe)&&(Pe=Pe[0])),Pe){ae.bindFramebuffer(b.FRAMEBUFFER,Pe);try{const ye=c.textures[Ee],Xe=ye.format,$e=ye.type;c.textures.length>1&&b.readBuffer(b.COLOR_ATTACHMENT0+Ee);const Ie=Ri(ye);if(Ie.__formatReadable===!1){ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ie.__typeReadable===!1){ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=c.width-H&&q>=0&&q<=c.height-V&&b.readPixels(D,q,H,V,pe.convert(Xe),pe.convert($e),Me)}finally{const ye=se!==null?Be.get(se).__webglFramebuffer:null;ae.bindFramebuffer(b.FRAMEBUFFER,ye)}}},this.readRenderTargetPixelsAsync=async function(c,D,q,H,V,Me,De,Ee=0){if(!(c&&c.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=Be.get(c).__webglFramebuffer;if(c.isWebGLCubeRenderTarget&&De!==void 0&&(Pe=Pe[De],Array.isArray(Pe)&&(Pe=Pe[0])),Pe)if(D>=0&&D<=c.width-H&&q>=0&&q<=c.height-V){ae.bindFramebuffer(b.FRAMEBUFFER,Pe);const ye=c.textures[Ee],Xe=ye.format,$e=ye.type;c.textures.length>1&&b.readBuffer(b.COLOR_ATTACHMENT0+Ee);const Ie=Ri(ye);if(Ie.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ie.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ze=b.createBuffer();b.bindBuffer(b.PIXEL_PACK_BUFFER,Ze),b.bufferData(b.PIXEL_PACK_BUFFER,Me.byteLength,b.STREAM_READ),b.readPixels(D,q,H,V,pe.convert(Xe),pe.convert($e),0),b.bindBuffer(b.PIXEL_PACK_BUFFER,null);const ht=se!==null?Be.get(se).__webglFramebuffer:null;ae.bindFramebuffer(b.FRAMEBUFFER,ht);const ot=b.fenceSync(b.SYNC_GPU_COMMANDS_COMPLETE,0);return b.flush(),await wa(b,ot,4),b.bindBuffer(b.PIXEL_PACK_BUFFER,Ze),b.getBufferSubData(b.PIXEL_PACK_BUFFER,0,Me),b.bindBuffer(b.PIXEL_PACK_BUFFER,null),b.deleteBuffer(Ze),b.deleteSync(ot),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(c,D=null,q=0){const H=Math.pow(2,-q),V=Math.floor(c.image.width*H),Me=Math.floor(c.image.height*H),De=D!==null?D.x:0,Ee=D!==null?D.y:0;He.setTexture2D(c,0),b.copyTexSubImage2D(b.TEXTURE_2D,q,0,0,De,Ee,V,Me),ae.unbindTexture()},this.copyTextureToTexture=function(c,D,q=null,H=null,V=0,Me=0){let De,Ee,Pe,ye,Xe,$e,Ie,Ze,ht;const ot=c.isCompressedTexture?c.mipmaps[Me]:c.image;if(q!==null)De=q.max.x-q.min.x,Ee=q.max.y-q.min.y,Pe=q.isBox3?q.max.z-q.min.z:1,ye=q.min.x,Xe=q.min.y,$e=q.isBox3?q.min.z:0;else{const Je=Math.pow(2,-V);De=Math.floor(ot.width*Je),Ee=Math.floor(ot.height*Je),c.isDataArrayTexture?Pe=ot.depth:c.isData3DTexture?Pe=Math.floor(ot.depth*Je):Pe=1,ye=0,Xe=0,$e=0}H!==null?(Ie=H.x,Ze=H.y,ht=H.z):(Ie=0,Ze=0,ht=0);const at=pe.convert(D.format),Tt=pe.convert(D.type);let Ne;D.isData3DTexture?(He.setTexture3D(D,0),Ne=b.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(He.setTexture2DArray(D,0),Ne=b.TEXTURE_2D_ARRAY):(He.setTexture2D(D,0),Ne=b.TEXTURE_2D),ae.activeTexture(b.TEXTURE0),ae.pixelStorei(b.UNPACK_FLIP_Y_WEBGL,D.flipY),ae.pixelStorei(b.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),ae.pixelStorei(b.UNPACK_ALIGNMENT,D.unpackAlignment);const Ct=ae.getParameter(b.UNPACK_ROW_LENGTH),et=ae.getParameter(b.UNPACK_IMAGE_HEIGHT),tn=ae.getParameter(b.UNPACK_SKIP_PIXELS),At=ae.getParameter(b.UNPACK_SKIP_ROWS),On=ae.getParameter(b.UNPACK_SKIP_IMAGES);ae.pixelStorei(b.UNPACK_ROW_LENGTH,ot.width),ae.pixelStorei(b.UNPACK_IMAGE_HEIGHT,ot.height),ae.pixelStorei(b.UNPACK_SKIP_PIXELS,ye),ae.pixelStorei(b.UNPACK_SKIP_ROWS,Xe),ae.pixelStorei(b.UNPACK_SKIP_IMAGES,$e);const Qt=c.isDataArrayTexture||c.isData3DTexture,nn=D.isDataArrayTexture||D.isData3DTexture;if(c.isDepthTexture){const Je=Be.get(c),Mt=Be.get(D),Ut=Be.get(Je.__renderTarget),dt=Be.get(Mt.__renderTarget);ae.bindFramebuffer(b.READ_FRAMEBUFFER,Ut.__webglFramebuffer),ae.bindFramebuffer(b.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let Et=0;Et<Pe;Et++)Qt&&(b.framebufferTextureLayer(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,Be.get(c).__webglTexture,V,$e+Et),b.framebufferTextureLayer(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,Be.get(D).__webglTexture,Me,ht+Et)),b.blitFramebuffer(ye,Xe,ye+De,Xe+Ee,Ie,Ze,Ie+De,Ze+Ee,b.DEPTH_BUFFER_BIT,b.NEAREST);ae.bindFramebuffer(b.READ_FRAMEBUFFER,null),ae.bindFramebuffer(b.DRAW_FRAMEBUFFER,null)}else if(V!==0||c.isRenderTargetTexture||Be.has(c)){const Je=Be.get(c),Mt=Be.get(D);ae.bindFramebuffer(b.READ_FRAMEBUFFER,U),ae.bindFramebuffer(b.DRAW_FRAMEBUFFER,te);for(let Ut=0;Ut<Pe;Ut++)Qt?b.framebufferTextureLayer(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,Je.__webglTexture,V,$e+Ut):b.framebufferTexture2D(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,Je.__webglTexture,V),nn?b.framebufferTextureLayer(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,Mt.__webglTexture,Me,ht+Ut):b.framebufferTexture2D(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,Mt.__webglTexture,Me),V!==0?b.blitFramebuffer(ye,Xe,ye+De,Xe+Ee,Ie,Ze,Ie+De,Ze+Ee,b.COLOR_BUFFER_BIT,b.NEAREST):nn?b.copyTexSubImage3D(Ne,Me,Ie,Ze,ht+Ut,ye,Xe,De,Ee):b.copyTexSubImage2D(Ne,Me,Ie,Ze,ye,Xe,De,Ee);ae.bindFramebuffer(b.READ_FRAMEBUFFER,null),ae.bindFramebuffer(b.DRAW_FRAMEBUFFER,null)}else nn?c.isDataTexture||c.isData3DTexture?b.texSubImage3D(Ne,Me,Ie,Ze,ht,De,Ee,Pe,at,Tt,ot.data):D.isCompressedArrayTexture?b.compressedTexSubImage3D(Ne,Me,Ie,Ze,ht,De,Ee,Pe,at,ot.data):b.texSubImage3D(Ne,Me,Ie,Ze,ht,De,Ee,Pe,at,Tt,ot):c.isDataTexture?b.texSubImage2D(b.TEXTURE_2D,Me,Ie,Ze,De,Ee,at,Tt,ot.data):c.isCompressedTexture?b.compressedTexSubImage2D(b.TEXTURE_2D,Me,Ie,Ze,ot.width,ot.height,at,ot.data):b.texSubImage2D(b.TEXTURE_2D,Me,Ie,Ze,De,Ee,at,Tt,ot);ae.pixelStorei(b.UNPACK_ROW_LENGTH,Ct),ae.pixelStorei(b.UNPACK_IMAGE_HEIGHT,et),ae.pixelStorei(b.UNPACK_SKIP_PIXELS,tn),ae.pixelStorei(b.UNPACK_SKIP_ROWS,At),ae.pixelStorei(b.UNPACK_SKIP_IMAGES,On),Me===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&b.generateMipmap(Ne),ae.unbindTexture()},this.initRenderTarget=function(c){Be.get(c).__webglFramebuffer===void 0&&He.setupRenderTarget(c)},this.initTexture=function(c){c.isCubeTexture?He.setTextureCube(c,0):c.isData3DTexture?He.setTexture3D(c,0):c.isDataArrayTexture||c.isCompressedArrayTexture?He.setTexture2DArray(c,0):He.setTexture2D(c,0),ae.unbindTexture()},this.resetState=function(){j=0,K=0,se=null,ae.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(n),t.unpackColorSpace=ut._getUnpackColorSpace()}}const oi=_t.projects,Nr={work:"Work · Record bins",featured:"Featured project",about:"About · Liner notes",resume:"Résumé",guide:"How to explore",contact:"Contact · Business card"};function yr(e,n,t,i){var S;const l=e.classList.contains("liner-notes"),a=t&&((S=n.video)!=null&&S.src)&&n.video.captions?n.video:null,d=n.screens.length+(a?1:0),M=ds(n),N=mt(n.name);e.innerHTML=`<div class="tuner">
    <div class="channel"><h2>${N}</h2><span>${n.placeholder?"Placeholder · ":""}${t?"Featured":"Case study"}</span></div>
    <div class="program" tabindex="0" aria-label="${N} ${t?"walkthrough":"case study"}"></div>
    <div class="transport">
      <button data-prev aria-label="Previous slide">${Wn("back")}</button>
      <output></output>
      <button data-next aria-label="Next slide">${Wn("arrow")}</button>
      ${t?`<a href="#case/${n.id}">Full case study ${Wn("arrow")}</a>`:"<button data-switch>View slides</button>"}
    </div>
  </div>`;const p=e.querySelector(".program"),w=e.querySelector("output"),L=document.createElement("div");L.className="track-position",L.setAttribute("aria-hidden","true"),p.after(L);function g(){const _=p.clientHeight,x=p.scrollHeight;L.hidden=_>=x,L.hidden||(L.style.setProperty("--position",p.scrollTop/x*100+"%"),L.style.setProperty("--portion",_/x*100+"%"))}p.addEventListener("scroll",g);const E=new ResizeObserver(g);E.observe(p);const R=e.querySelector("[data-switch]");let y=!t,u=i;function f(){var _;if((_=p.querySelector("video"))==null||_.pause(),y)p.innerHTML=`<article class="track-notes">
        ${l?"":`<img src="${mt(n.sleeve)}" alt="${mt(n.alt)}">
        <div class="track-meta">${mt(n.category)} · ${mt(n.year)}</div>`}
        <p class="synopsis">${mt(n.intro)}</p>
        ${l&&M?`<div class="profiles">${M}</div>`:""}
        <h3>The problem</h3><p>${mt(n.problem)}</p>
        <h3>My role</h3><p>${mt(n.role)}</p>
        <h3>Tools</h3><p>${n.tools.map(mt).join(" · ")}</p>
        <h3>Outcome</h3><p>${mt(n.outcome)}</p>
        ${!l&&M?`<div class="profiles">${M}</div>`:""}
      </article>`;else if(u<n.screens.length){const x=n.screens[u];p.innerHTML=`<figure><img src="${mt(x.src)}" alt="${mt(x.alt)}"><figcaption>${mt(x.step)}</figcaption></figure>`}else p.innerHTML=`<video controls playsinline preload="none" aria-label="${N} walkthrough" src="${mt(a.src)}">
        <track kind="captions" srclang="${mt(a.language||"en")}" label="${mt(a.label||"English")}" src="${mt(a.captions)}" default></video>`;w.textContent=y?"Notes":`${u+1} / ${d}`,R&&(R.textContent=y?"View slides":"Case notes"),p.scrollTop=0,g()}function o(_){u=y?_>0?0:d-1:(u+_+d)%d,y=!1,f()}return R&&(R.onclick=()=>{y=!y,f()}),e.querySelector("[data-prev]").onclick=()=>o(-1),e.querySelector("[data-next]").onclick=()=>o(1),e.addEventListener("keydown",_=>{_.target.tagName==="VIDEO"||!["ArrowLeft","ArrowRight"].includes(_.key)||(_.preventDefault(),o(_.key==="ArrowLeft"?-1:1))}),f(),{step:o,stop(){return E.disconnect(),u}}}function ou({prints:e,sleeves:n},t,i){const l=document.querySelector("#displays"),a=document.querySelector(".rack-tools"),d=new We,M=new We,N=new We,p=e.rack.anchor,w=new We(1,0,0).applyQuaternion(p.quaternion),L=new We(0,1,0).applyQuaternion(p.quaternion),g=new We(0,0,1).applyQuaternion(p.quaternion),{anchor:E,width:R}=e.insert,y=new yt,u=new yt,f=new yt,o=new yt,S=[],_=matchMedia("(hover:hover)");let x,h=0,r="",v,z,O=4,F=!1,Z=R,ee=0;function U(J,C,I){const T=document.createElement(C);return T.className="imprint "+I,l.appendChild(T),S.push({el:T,...e[J]}),T}function te(J,C){const I=oi[J],T=U("lp"+J,C?"a":"div",C?"jacket":"jacket selected-cover");if(C){T.href="#case/"+I.id,T.draggable=!1,T.setAttribute("aria-label",I.name+" · "+I.category+" · Open case study");for(const W of["pointerenter","pointerleave","focus","blur"])T.addEventListener(W,i)}else T.setAttribute("aria-hidden","true");T.innerHTML='<span class="sticker">'+fs(J)+"</span><div><strong>"+mt(I.label||I.name)+"</strong>"+(C?Wn("up"):"")+"<small>"+mt(I.category)+(C?"":" · "+mt(I.year))+"</small></div>"}l.addEventListener("keydown",J=>{if(J.altKey||J.ctrlKey||J.metaKey||(x&&J.target===l&&["ArrowLeft","ArrowRight"].includes(J.key)&&(J.preventDefault(),x.step(J.key==="ArrowLeft"?-1:1)),r!=="work"))return;const C={ArrowLeft:-1,ArrowRight:1,ArrowUp:-O,ArrowDown:O}[J.key];if(!C)return;J.preventDefault();const I=[...l.querySelectorAll(".jacket")],T=I.indexOf(document.activeElement),W=T<0?C>0?0:I.length-1:(T+C+I.length)%I.length;I[W].focus({preventScroll:!0})});function j(J,C){if(x){const T=x.stop();r==="featured"&&(h=T),x=null}l.replaceChildren(),S.length=0,ee=0,E.visible=!1,r=J,l.classList.remove("aligned"),l.dataset.page=r,a.hidden=r!=="work";const I=r==="featured"?ls:oi.find(T=>r==="case/"+T.id);z=I&&r!=="featured"&&C!=="featured"?n[oi.indexOf(I)]:null;for(const{sleeve:T,slot:W,rest:k,goal:ue}of n)T.visible=W<4||r==="work"||!!z,ue.copy(k);if(r)if(v=e[z||r==="work"?"rack":I?"tv":r==="contact"?"card":"wall"],l.setAttribute("aria-label",Nr[r]||(I==null?void 0:I.name)+" case study"),r==="work")n.forEach(({slot:T})=>te(T,!0));else if(z)te(z.slot,!1),x=yr(U("insert","div","liner-notes"),I,!1,0);else if(I)x=yr(U("tv","div","monitor"),I,r==="featured",r==="featured"?h:0);else{const T=U(r==="contact"?"card":"wall","div",r==="contact"?"stationery":"print-sheet");T.innerHTML=cs[r](),T.tabIndex=0,T.setAttribute("role","region"),T.setAttribute("aria-label",Nr[r])}}function K(J,C,I,T){O=Math.min(n.length,J<500||J/C<1.12?2:4);const W=Math.ceil(n.length/O),k=O===4?.768:.735,ue=W>1?.14:0;for(const{goal:Re,slot:we}of n){const Le=Math.floor(we/O),Ve=Math.min(O,n.length-Le*O);Re.copy(p.position).addScaledVector(w,(we%O-(Ve-1)/2)*k).addScaledVector(L,(W-1-Le)*k).addScaledVector(g,ue)}F=I>J*.96;const le=F?Math.min(J*.88,I/1.86):Math.min(J*.444,I);return z?(Z=F?R*Math.min(1.18,I/le-1.02):R,E.scale.y=Z/R,z.goal.addScaledVector(g,.49).addScaledVector(L,.055),T.copy(z.goal),F?T.addScaledVector(L,-(Z+.012)/2):T.addScaledVector(w,(R+.012)/2),le/R):(T.copy(p.position).addScaledVector(L,(W-1)*k/2).addScaledVector(g,ue),Math.min(J*.88/(R+(O-1)*k),I/(R+(W-1)*k+.11),le/1.5/R))}function se(J,C,I,T){const{anchor:W,width:k,height:ue}=v,le=v===e.rack,Re=le?z?1.28:2.74:v===e.card?.84:1.61,we=C<=580?130:Math.min(235,Math.max(168,C*.26)),Le=v===e.card?.76:v===e.tv?.9:1,Ve=Math.max(158,(C-we)*(C>580&&J>640?Le:1));T.copy(W.position);const qe=le?K(J,C,Math.max(148,C-(C<=580?134:we)),T):Math.min(J*(J<600?.9:.81)/k,Ve/ue);I.copy(T).addScaledVector(d.set(0,0,1).applyQuaternion(W.quaternion),Re);for(const xe of S)xe.w=Math.round(xe.width*qe),xe.h=Math.round((xe.anchor===E?Z:xe.height)*qe),xe.el.style.width=xe.w+"px",xe.el.style.height=xe.h+"px",xe.local=new yt().makeScale(xe.width/xe.w,-xe.height/xe.h,1).multiply(o.makeTranslation(-xe.w/2,-xe.h/2,0));return bn.radToDeg(2*Math.atan(C/(2*Re*qe)))}function Q(J,C){if(!C){E.visible=!1;return}ee=t.matches?1:Math.min(1,ee+J/.34);const I=-Math.PI*.49*(1-ee)**3,T=F?Z:R;E.visible=!0,E.quaternion.copy(p.quaternion),F?E.rotateX(I):E.rotateY(I),F?N.set(0,-1,0):N.set(1,0,0),N.applyQuaternion(E.quaternion),E.position.copy(z.sleeve.position).addScaledVector(F?L:w,(F?-1:1)*(R/2+.012)).addScaledVector(N,T/2)}function re(J,C,I,T,W){const k=t.matches?1:1-Math.exp(-T*13);for(const{sleeve:ue,slot:le,goal:Re}of n){const we=r==="work"?S[le].el:null,Le=we&&(we.matches(":focus-visible")||_.matches&&we.matches(":hover"));M.copy(Re),Le&&M.addScaledVector(L,.038).addScaledVector(g,.03),ue.position.lerp(M,k)}if(r){z&&(W=W&&z.sleeve.position.distanceTo(z.goal)<.012,Q(T,W)),l.classList.toggle("aligned",W),y.set(C/2,0,0,C/2,0,-I/2,0,I/2,0,0,1,0,0,0,0,1),u.copy(y).multiply(J.projectionMatrix).multiply(J.matrixWorldInverse);for(const{el:ue,anchor:le,local:Re}of S){le.updateWorldMatrix(!0,!1),f.copy(u).multiply(le.matrixWorld).multiply(Re);const we=f.elements;we[15]<=0||(f.multiplyScalar(1/we[15]),we[2]=we[6]=we[14]=0,we[10]=1,ue.style.transform=Math.abs(we[0]-1)+Math.abs(we[5]-1)+Math.abs(we[1])+Math.abs(we[4])<.006?`translate(${Math.round(we[12])}px,${Math.round(we[13])}px)`:`matrix3d(${we.join(",")})`)}}}return{show:j,fit:se,update:re,get zoomed(){return!!z}}}function su(e,n=!1){const t=e[0].index!==null,i=new Set(Object.keys(e[0].attributes)),l=new Set(Object.keys(e[0].morphAttributes)),a={},d={},M=e[0].morphTargetsRelative,N=new gi;N.morphTargetsRelative=M;let p=0;for(let w=0;w<e.length;++w){const L=e[w];let g=0,E=0;if(t!==(L.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+w+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const R in L.attributes){if(!i.has(R))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+w+'. All geometries must have compatible attributes; make sure "'+R+'" attribute exists among all geometries, or in none of them.'),null;a[R]===void 0&&(a[R]=[]),a[R].push(L.attributes[R]),g++}if(g!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+w+". Make sure all geometries have the same number of attributes."),null;if(M!==L.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+w+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const R in L.morphAttributes){if(!l.has(R))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+w+".  .morphAttributes must be consistent throughout all geometries."),null;if(L.morphAttributes[R].length!==e[0].morphAttributes[R].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+w+'. All geometries must have the same number of morph targets for the "'+R+'" morph attribute.'),null;d[R]===void 0&&(d[R]=[]),d[R].push(L.morphAttributes[R]),E++}if(E!==l.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+w+". Make sure all geometries have the same number of morph attributes."),null;if(n){let R;if(t)R=L.index.count;else if(L.attributes.position!==void 0)R=L.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+w+". The geometry must have either an index or a position attribute"),null;N.addGroup(p,R,w),p+=R}}if(t){let w=0;const L=[];for(let g=0;g<e.length;++g){const E=e[g].index;for(let R=0;R<E.count;++R)L.push(E.getX(R)+w);w+=e[g].attributes.position.count}N.setIndex(L)}for(const w in a){const L=Or(a[w]);if(!L)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+w+" attribute."),null;N.setAttribute(w,L)}for(const w in d){const L=d[w][0].length;if(L!==0){N.morphAttributes=N.morphAttributes||{},N.morphAttributes[w]=[];for(let g=0;g<L;++g){const E=[];for(let y=0;y<d[w].length;++y)E.push(d[w][y][g]);const R=Or(E);if(!R)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+w+" morphAttribute."),null;N.morphAttributes[w].push(R)}}}return N}function Or(e){let n,t,i,l=-1,a=0;for(let p=0;p<e.length;++p){const w=e[p];if(n===void 0&&(n=w.array.constructor),n!==w.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=w.itemSize),t!==w.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=w.normalized),i!==w.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(l===-1&&(l=w.gpuType),l!==w.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=w.count*t}const d=new n(a),M=new vi(d,t,i);let N=0;for(let p=0;p<e.length;++p){const w=e[p];if(w.isInterleavedBufferAttribute){const L=N/t;for(let g=0,E=w.count;g<E;g++)for(let R=0;R<t;R++){const y=w.getComponent(g,R);M.setComponent(g+L,R,y)}}else d.set(w.array,N);N+=w.count*t}return l!==void 0&&(M.gpuType=l),M}let si=149;function it(){return si=si*16807%2147483647,si/2147483647}const Kt=e=>e[Math.floor(it()*e.length)];function gt(e,n,t){const i=document.createElement("canvas");i.width=e,i.height=n;const l=i.getContext("2d");t(l,e,n);const a=new Yo(i);return a.colorSpace=_i,a.anisotropy=4,a}function rn(e,n,t,i){const l=e.getImageData(0,0,n,t),a=l.data;for(let d=0;d<a.length;d+=4){const M=(it()-.5)*i;for(let N=0;N<3;N++)a[d+N]+=M}e.putImageData(l,0,0)}function lu(e,n,t){for(let i=0;i<450;i++){const l=it()*t,a=it()*n,d=it()*3;e.lineWidth=d,e.strokeStyle=Kt(["#4e1c0933","#541e1118","#fff0cd22","#1e0a0612"]),e.beginPath(),e.moveTo(a-n*.6,l),e.bezierCurveTo(a,l+it()*15-8,a+n*.2,l+it()*12-6,a+n*.5,l+it()*4),e.stroke()}}const cu=["#e4b17b","#a03e27","#e7d4b3","#482739","#374751","#bb6042","#97805b","#e19b55","#1e1316","#c2aa78"];function Fr(e,n,t,i=!1){const l=e.createLinearGradient(0,0,0,t);l.addColorStop(0,i?"#250c06d5":"#220e0730"),l.addColorStop(.17,i?"#40191340":"#0000"),l.addColorStop(.8,"#0000"),l.addColorStop(1,"#1b0704b5"),e.fillStyle=l,e.fillRect(0,0,n,t)}function xa(e,n,t,i,l,a){const d=_t.store.name.toUpperCase();if(!d.trim())return;e.save(),e.font="300px Monoton",e.textAlign="center",e.textBaseline="middle";const M=e.measureText(d),N=i/(M.actualBoundingBoxLeft+M.actualBoundingBoxRight),p=Math.min(l/(M.actualBoundingBoxAscent+M.actualBoundingBoxDescent),N*1.13);e.translate(n,t),e.scale(Math.min(N,p*1.15),p);const w=(M.actualBoundingBoxLeft-M.actualBoundingBoxRight)/2,L=(M.actualBoundingBoxAscent-M.actualBoundingBoxDescent)/2;for(const g of a)e.shadowBlur=g,e.fillText(d,w,L);e.restore()}async function fu(e){let n=0;const t=new qo,i=async o=>{const S=await t.loadAsync(o);return e(25+Math.round(42*++n/(_t.projects.length+1)),"Stocking the shelves…"),S.colorSpace=_i,S.anisotropy=4,S},[l,a]=await Promise.all([i(_t.store.sleeveAtlas),Promise.all(_t.projects.map(o=>i(o.sleeve))),document.fonts.load("300px Monoton"),document.fonts.load("120px Script"),document.fonts.load("bold 36px DM")]),d=gt(512,256,(o,S,_)=>{o.fillStyle="#b46b46",o.fillRect(0,0,S,_),lu(o,S,_),rn(o,S,_,18)}),M=gt(512,512,(o,S,_)=>{o.fillStyle="#b88365",o.fillRect(0,0,S,_),Fr(o,S,_,!0),rn(o,S,_,30)}),N=gt(768,256,(o,S,_)=>{o.fillStyle="#24181a",o.fillRect(0,0,S,_);for(let x=0;x<S;){const h=3+it()*7,r=it()*12+14;o.fillStyle=Kt(cu),o.fillRect(x,r,h-.7,_-r),o.fillStyle="#ffffda4a",o.fillRect(x+1,r,1.1,_);const v=Kt(["#20100b","#ffdfa3"]);o.fillStyle=v;for(let z=0;z<28;z++)o.fillRect(x+h*.22,25+z*4,h*.5,it()*3);it()>.42&&o.fillRect(x,174+it()*40,h-1,it()*13),x+=h}Fr(o,S,_,!0),rn(o,S,_,18)}),p=gt(768,512,(o,S,_)=>{o.fillStyle="#903434",o.fillRect(0,0,S,_);for(let x=0;x<6;x++){o.strokeStyle=["#dfb170","#431e21","#ebbf77","#522025","#f19654","#63272b"][x],o.lineWidth=[13,9,4,24,3,6][x];const h=[6,14,24,40,57,64][x];o.strokeRect(h,h,S-2*h,_-2*h)}for(let x=0;x<=_;x+=32)for(let h=0;h<=S;h+=32){const r=Math.min(h,S-h,x,_-x);r<29||r>46&&r<80||(o.save(),o.translate(h,x),o.rotate(Math.PI/4),o.fillStyle=r<50?"#eda965":(h+x)%64===0?"#c9724d":"#702727",o.fillRect(-5,-5,10,10),o.restore())}for(const x of[196,384,572]){o.save(),o.translate(x,256),o.scale(1,1.6),o.rotate(Math.PI/4);for(let h=0;h<6;h++){const r=[66,61,56,51,33,24][h];o.fillStyle=["#e3a25d","#392534","#e4b173","#462330","#f9bb76","#a03624"][h],o.fillRect(-r,-r,r*2,r*2)}o.restore()}rn(o,S,_,85)}),w=gt(128,128,(o,S,_)=>{const x=o.createRadialGradient(64,64,0,64,64,64);for(const[h,r]of[[0,1],[.1,.7],[.3,.32],[.63,.09],[1,0]])x.addColorStop(h,`rgba(255,255,255,${r})`);o.fillStyle=x,o.fillRect(0,0,S,_)}),L=gt(256,256,(o,S,_)=>{const x=o.createRadialGradient(128,128,0,128,128,128);x.addColorStop(0,"#fff"),x.addColorStop(.52,"#fffc"),x.addColorStop(1,"#fff0"),o.fillStyle=x,o.fillRect(0,0,S,_)}),g=gt(512,512,o=>{o.fillStyle="#181418",o.fillRect(0,0,512,512),o.translate(256,256);for(let _=91;_<=254;_+=2)o.strokeStyle=Kt(["#352d34","#514044","#211b1e"]),o.beginPath(),o.arc(0,0,_,0,Math.PI*2),o.stroke();const S=o.createConicGradient(0,0,0,0);for(let _=0;_<2;_++)S.addColorStop(.5*_,"#00000015"),S.addColorStop(.5*_+.18,"#ffffff00"),S.addColorStop(.5*_+.22,"#fff5d547"),S.addColorStop(.5*_+.26,"#ffffff00");o.fillStyle=S,o.fillRect(-256,-256,512,512),o.fillStyle="#e66a38",o.beginPath(),o.arc(0,0,85,0,Math.PI*2),o.fill(),o.fillStyle="#fff1cb",o.font="28px Monoton",o.textAlign="center",o.fillText(_t.store.name.toUpperCase(),0,-20,128),o.font="bold 15px DM",o.fillText(_t.store.type.toUpperCase(),0,45,130)}),E=gt(1024,512,o=>{o.textAlign="center",o.shadowColor="#ff4021",o.fillStyle="#ffe0ad",o.translate(512,293),o.rotate(-.063);const S=[92,62,26,12,5];xa(o,0,-88,720,216,S);for(const _ of S)o.shadowBlur=_,o.font="bold 54px DM",o.fillText(_t.store.type.toUpperCase().split("").join("  "),0,99)}),R=gt(512,684,(o,S,_)=>{o.fillStyle="#f4d3a0",o.fillRect(0,0,S,_),o.fillStyle="#822828",o.font="bold 80px Georgia",o.fillText("Liner",45,99),o.fillText("Notes",45,168),o.drawImage(g.image,330,58,136,136),o.fillRect(45,213,421,5),o.fillStyle="#3d2321",o.font="80px Script",o.fillText(_t.name,45,313,420),o.font="bold 23px DM",o.fillText(_t.role,45,376,420),o.font="21px DM";let x="",h=441;for(const r of _t.about.bio.split(" ")){if(o.measureText(x+r).width>415&&(o.fillText(x,45,h),x="",h+=30),h>615)break;x+=r+" "}o.fillText(x,45,h),rn(o,S,_,22)}),y=gt(640,396,(o,S,_)=>{o.fillStyle="#732b32",o.fillRect(0,0,S,_),o.strokeStyle="#e7af7e",o.lineWidth=3,o.strokeRect(10,10,S-20,_-20),o.fillStyle="#ffe3ba",o.font="bold 74px Georgia",o.fillText(_t.name,40,92,408),o.font="24px DM",o.fillText(_t.role,40,132,416);for(const x of[44,15])o.beginPath(),o.arc(538,87,x,0,Math.PI*2),o.lineWidth=8,o.stroke();o.fillRect(40,238,560,1),o.font="bold 30px DM",o.fillText(_t.contact.email,40,292,552),o.font="21px DM",o.fillText(_t.contact.placeholder?"Placeholder contact details":"GitHub      LinkedIn",40,345)}),u=gt(320,82,(o,S,_)=>{o.fillStyle="#241616",o.fillRect(0,0,S,_),o.fillStyle="#f6b579",o.font="bold 47px DM",o.textAlign="center",o.fillText(_t.store.name.toUpperCase()+"   •   HI-FI",160,58,295)});return{atlas:l,projects:a,plaster:M,wood:d,spines:N,linen:p,disc:g,notes:R,neon:E,shade:L,glow:w,label:o=>gt(256,74,(S,_,x)=>{S.fillStyle="#ffdfa3",S.fillRect(0,0,_,x),S.strokeStyle="#673320",S.lineWidth=2,S.strokeRect(5,5,_-10,x-10),S.fillStyle="#471d16",S.textAlign="center",S.font="bold 38px DM",S.fillText(o,128,50,215)}),card:y,badge:u}}function Br(e,n,t,i,l,a,d,M){e.textAlign="center",e.textBaseline="middle",e.font=l,e.shadowColor=a,e.fillStyle=d;for(const N of[76,44,24,10,2])e.shadowBlur=N,e.fillText(n,t,i,M);e.shadowBlur=0}function Ht(e,n,t,i,l,a){e.save(),e.translate(n,t),e.scale(i,l);const d=e.createRadialGradient(0,0,0,0,0,1);d.addColorStop(0,a),d.addColorStop(.35,a+"85"),d.addColorStop(1,a+"00"),e.fillStyle=d,e.fillRect(-1,-1,2,2),e.restore()}function du(){const{role:e,store:n}=_t,t=gt(2048,384,(p,w,L)=>{p.fillStyle="#351526",p.fillRect(0,0,w,L);for(let g=0;g<L;g+=8)p.fillStyle="#140f1d70",p.fillRect(0,g,w,3);Ht(p,545,190,740,275,"#ad2338"),Ht(p,1410,190,730,170,"#93203e"),p.lineWidth=8,p.strokeStyle="#ff9575",p.shadowColor="#ff3647",p.shadowBlur=18,p.beginPath(),p.roundRect(19,18,w-38,L-36,27),p.stroke(),p.shadowColor="#ff2638",p.fillStyle="#ffdbad",xa(p,551,194,928,236,[76,44,24,10,2]),Br(p,n.type.toUpperCase().split("").join(" "),1510,205,"bold 158px DM","#ff3e3d","#ffe1aa",878)}),i=gt(1024,600,(p,w,L)=>{const g=p.createLinearGradient(0,0,w,L);g.addColorStop(0,"#17253b88"),g.addColorStop(.32,"#291625b8"),g.addColorStop(.34,"#42243fc2"),g.addColorStop(.4,"#392840be"),g.addColorStop(.4,"#1e1020cf"),g.addColorStop(.88,"#4719349e"),g.addColorStop(1,"#443664b0"),p.fillStyle=g,p.fillRect(0,0,w,L),p.textAlign="center",p.textBaseline="middle",p.shadowColor="#1b0e1a",p.shadowBlur=12,p.fillStyle="#fff4d5";const E=e.split(/ (?=& )/);p.font="bold 116px DM",E.forEach((R,y)=>p.fillText(R,w/2,282+(y-(E.length-1)/2)*140,930)),p.strokeStyle="#ffdfa7",p.lineWidth=5,p.beginPath(),p.moveTo(185,475),p.lineTo(462,475),p.moveTo(561,475),p.lineTo(840,475),p.stroke(),p.font="55px Georgia",p.fillText("✦",512,477)}),l=gt(512,224,(p,w,L)=>{p.fillStyle="#201020",p.fillRect(0,0,w,L),p.strokeStyle="#20f8ff",p.shadowColor="#15eaff",p.shadowBlur=25,p.lineWidth=8,p.beginPath(),p.roundRect(14,14,w-28,L-28,31),p.stroke(),Br(p,"OPEN",w/2,117,"bold 142px DM","#ff2075","#ffbcac",425)}),a=gt(1024,768,(p,w,L)=>{p.fillStyle="#241929",p.fillRect(0,0,w,L);for(let g=0;g<16;g++)for(let E=-1;E<8;E++){const R=E*128+g%2*64,y=g*48;p.fillStyle=`hsl(${343+it()*20},${25+it()*14}%,${23+it()*13}%)`,p.fillRect(R+2,y+2,124,44),p.fillStyle="#ffaeac25",p.fillRect(R+2,y+2,124,3),p.fillStyle="#0f082552",p.fillRect(R+2,y+41,124,5)}rn(p,w,L,23)}),d=gt(1536,1536,(p,w,L)=>{p.fillStyle="#090818",p.fillRect(0,0,w,L),p.globalCompositeOperation="lighter",Ht(p,740,800,683,646,"#191633"),Ht(p,990,748,448,406,"#06485a"),Ht(p,552,892,451,425,"#442164"),Ht(p,612,1030,310,272,"#541538"),Ht(p,803,956,288,241,"#b12b1b"),Ht(p,797,977,202,110,"#a9501d"),Ht(p,760,1112,375,401,"#28122e"),p.globalCompositeOperation="source-over",Ht(p,767,786,254,231,"#060412");const g=p.getImageData(0,0,w,L);for(let E=0;E<g.data.length;E+=4){const R=(it()-.5)*Math.min(10,(g.data[E+2]-24)/3);for(let y=0;y<3;y++)g.data[E+y]+=R}p.putImageData(g,0,0)}),M=gt(384,512,(p,w,L)=>{p.fillStyle="#1a1821",p.fillRect(0,0,w,L),p.textAlign="center",p.font="84px Script",p.fillStyle="#fff2d8",p.fillText("Now",190,88),p.fillText("spinning",190,162),p.strokeStyle="#fff2d8",p.lineWidth=6,p.beginPath(),p.arc(192,305,103,0,Math.PI*2),p.stroke();for(const g of[72,85])p.beginPath(),p.arc(192,305,g,3.31,4.45),p.stroke(),p.beginPath(),p.arc(192,305,g,.15,1.34),p.stroke();p.fillStyle="#ff977a",p.beginPath(),p.arc(192,305,35,0,Math.PI*2),p.fill(),p.font="bold 38px DM",p.fillText("FEATURED  →",192,478),rn(p,w,L,23)});return{marquee:t,glass:i,open:l,brick:a,asphalt:d,chalk:M,pointer:(p,w)=>gt(640,144,(L,g,E)=>{L.fillStyle=w,L.fillRect(0,0,g,E),L.fillStyle="#1b1222",L.font="900 108px DM",L.textAlign="center",L.textBaseline="middle",L.fillText(p,g/2,78,g-42)})}}const Tn=Math.PI,An="#943349",It="#542237",Dt="#2d334b",xt="#191d31",Nt="#d59a57";function uu(e,n,t){const{tx:i,group:l,box:a,board:d,flat:M,cyl:N,ball:p,ring:w,ground:L,shadow:g,halo:E,plant:R,cover:y,piece:u}=t,f=du(),o=[],S=[],_=[],x=[],h=l(e,0,0,7.25);for(const[C,I,T,W,k,ue]of[[-3.7,3.66,10.5,"#ff7962",17,8.5],[8.17,4.68,5.75,"#5bdafa",25,10]]){const le=new ca(W,k,ue,1.6);le.position.set(C,I,T),n.add(le)}const r=(C,I,T,W,k,ue,le,Re)=>a(C,I,T,W,k,ue,le,Re,null,!1),v=(C,I,T,W,k,ue,le,Re=!1)=>M(C,I,T,W,k,ue,le,"#fff",!1,Re),z=(C,I,T,W,k,ue=!0)=>{const le=new We(...I),Re=new We(...T),we=Re.clone().lerp(le,.5),Le=N(C,we.x,we.y,we.z,W,W,le.distanceTo(Re),k,ue,10);return Le.quaternion.setFromUnitVectors(new We(0,1,0),Re.sub(le).normalize()),Le};function O(C,I,T,W,k,ue,le,Re){const we=new Ft(new _n(ue,le,Re));we.position.set(T,W,k),we.visible=!1,we.userData.id=I,C.add(we),o.push(we)}function F(C,I,T=.024){const W=new Ko(I.map(k=>new We(...k)));return u(C,new $o(W,30,T,6,!1),xt,0,0,0),W}function Z(C,I,T,W,k=1){N(C,I,T+.13*k,W,.048*k,.062*k,.12*k,xt),p(C,I,T,W,.088*k,"#fff4c2",!1).scale.y=1.2,E(C,I,T,W+.015,k*1.07,k*1.07,"#ff892e",.92)}function ee(C,I,T,W,k,ue){d(C,I,T,W,k+.14,k+.14,.084,It),a(C,I,T,W+.046,k+.063,k+.063,.026,"#f5d4a2"),y(C,I,T,W+.062,k,ue)}L(v(e,0,-.52,1.8,50,50,f.asphalt)),g(e,0,-.501,2,23,23),g(e,0,-.492,2,19,19),a(h,0,-.39,-4.28,13.38,.266,14.46,"#2b2738");for(let C=0;C<10;C++)for(let I=0;I<11;I++){const T=(C-4.5)*1.34,W=(I-5)*1.32-4.28;Math.abs(T)<5&&W<-.5&&W>-10.3||a(h,T,-.222,W,1.329,.113,1.304,Kt(["#50465d","#534359","#655366","#55485c"]))}a(h,0,-.16,-5.3,11.34,.23,10.83,xt);for(let C=0;C<11;C++)a(h,C-5,-.252,2.95,.978,.351,.23,"#847488");a(h,0,-.105,.34,3.82,.202,.9,It),r(h,0,-.033,.793,3.66,.024,.025,"#ffae5f");for(const C of[-1,1]){const I=C*3.46;a(h,I,.53,0,3.95,1.14,.28,An);for(let T=-5;T<=5;T++)a(h,I+T*.349,.51,.153,.342,.82,.092,It);a(h,I,1.08,.078,4,.135,.51,"#ad5742"),a(h,I,1.016,.338,3.91,.042,.023,Nt),a(h,I,.053,.108,4.17,.161,.26,Dt);for(const T of[C*1.496,C*5.446])a(h,T,2.1,0,.25,4.35,.39,It),a(h,T,2.1,.203,.053,4.18,.05,Nt);a(h,I,3.88,.07,4,.14,.285,It),a(h,I,4.144,.008,4,.397,.195,An);for(let T=0;T<3;T++){const W=l(h,I+(T-1)*1.098,1.679,-.247);W.rotation.x=-.12,a(W,0,0,0,1.031,1.031,.074,xt),y(W,0,0,.041,1.021,[4,11,14][T],C<0)}r(h,I,3.772,-.12,3.698,.055,.071,"#ffbc6a"),E(h,I,3.62,-.31,5.42,2.8,"#ff712b",.72),g(h,I,-.148,.28,6.5,1.6),a(h,I,1.007,-.314,3.886,.205,.999,It)}v(h,-3.458,2.398,.211,3.71,2.302,f.glass,!0),a(h,3.43,2.5,.015,.087,2.677,.192,It);for(const C of[3.78,4.95])z(h,[C,3.91,.183],[4.35,3.366,.21],.017,Nt);a(h,4.35,3.027,.18,1.62,.796,.115,xt),v(h,4.35,3.027,.244,1.55,.742,f.open),E(h,4.35,3,.35,2.46,1.6,"#fa166a",.38);for(let C=0;C<4;C++)a(h,(C-1.5)*.731,4.063,.065,.686,.414,.16,Nt);a(h,0,3.747,.15,2.955,.21,.19,It);for(const C of[-1,1]){const I=l(n,1.356*C,0,7.39);for(const T of[0,-1.295*C])a(I,T,1.79,0,.128,3.575,.148,An);for(const T of[.075,.918,3.524])a(I,-.644*C,T,0,1.23,.15,.145,An);a(I,-.644*C,.515,0,1.19,.719,.108,It),a(I,-.644*C,.515,.068,1.059,.521,.065,An);for(const T of[1.21,1.87])a(I,-C*1.16,T,.105,.108,.069,.206,Nt);N(I,-C*1.16,1.54,.209,.036,.036,.75,Nt),I.rotation.y=-C*.25,_.push(I)}for(let C=0;C<19;C++){const I=(C-9)*.602,T=C%2?"#b52d45":"#8f233b";a(h,I,4.227,.692,.603,.087,1.61,T).rotation.x=.465,a(h,I,3.779,1.413,.601,.229,.08,T),a(h,I,3.664,1.427,.599,.039,.088,"#ffd395"),a(h,I-.289,4.27,.717,.023,.031,1.63,"#ffaf7b").rotation.x=.465}for(const C of[-1,1])z(h,[C*5.48,3.36,.11],[C*5.48,3.82,1.33],.043,Nt);for(let C=0;C<2;C++){const I=(C-1)*5.56,T=F(h,[[I,3.712,1.43],[I+2.78,3.539,1.48],[I+5.56,3.712,1.43]],.018);for(let W=0;W<7;W++){const k=T.getPoint((W+.5)/7);Z(h,k.x,k.y-.11,k.z,.82)}}a(h,0,5.574,-5.26,11.24,1.82,10.72,It),a(h,0,5.584,.25,11.608,2.055,.51,Dt),a(h,0,5.584,.535,11.392,1.922,.124,Nt),v(h,0,5.584,.625,11.284,1.836,f.marquee),E(h,-2.532,5.65,1.287,7,3.7,"#ff3c29",.43),E(h,2.861,5.58,1.277,6,3.2,"#ff2350",.42);for(const C of[4.56,6.62])a(h,0,C,-5.232,11.75,.157,11.68,xt);r(h,0,6.719,.573,11.43,.04,.04,"#fa7180"),a(h,0,6.754,-5.25,11.55,.162,11.35,Dt);for(const C of[-1,1]){const I=l(h,5.593*C,0,-5.261,C*Tn/2);a(I,0,3.21,0,10.694,6.57,.088,"#ffecef",f.brick);for(const T of[.09,1.064,4.544,6.336])a(I,0,T,.111,10.835,.158,.251,Dt);for(let T=0;T<3;T++)ee(I,-C*3.49+T*C*2.234,2.88,.135,2.015,[7,4,6][T]);for(let T=0;T<2;T++){N(I,3.868*C+T*.312,3.224,.215,.087,.087,6.536,"#64708b");for(const W of[.56,2.034,4.039,5.754])N(I,3.868*C+T*.312,W,.212,.126,.126,.119,xt)}a(I,0,4.782,.23,10.981,.161,.432,xt),r(I,0,4.675,.349,10.819,.065,.087,"#5bebe8");for(const T of[-3,0,3])E(I,T,4.51,.42,4.6,1.68,"#22e7ff",.41);for(let T=0;T<5;T++){a(I,C*(T*2.047-4.1),5.594,.068,1.849,1.162,.18,xt);for(let W=0;W<4;W++)a(I,C*(T*2.047-4.1),5.246+W*.23,.179,1.665,.128,.13,"#46506b")}}const U=l(h,0,0,-10.672,Tn);a(U,0,3.236,0,11.28,6.68,.093,"#ffecef",f.brick),a(U,-3.418,1.866,.145,2.343,3.901,.227,xt),a(U,-3.418,1.788,.272,2.062,3.635,.155,"#485076");for(let C=0;C<8;C++)a(U,-3.418,2+C*.124,.374,1.753,.081,.098,Dt);for(let C=0;C<2;C++)for(let I=0;I<3;I++)ee(U,I*2.083-.766,1.555+C*2.146,.184,1.85,C*3+I+8);for(const C of[-4.6,-2.32,4.67])N(U,C,3.28,.464,.074,.074,6.59,Dt);a(U,0,5.612,.24,9.013,1.619,.26,xt),v(U,0,5.612,.388,8.899,1.533,f.marquee);for(const C of[-3.417,2.34])Z(U,C,4.53,.422,1.8);function te(C,I,T,W=1){const k=l(h,C,I,T);k.scale.setScalar(W),a(k,0,.798,0,2.723,1.606,1.374,"#81839c"),a(k,0,.801,.705,2.537,1.389,.072,Dt),N(k,-.512,.793,.765,.599,.599,.082,xt).rotation.x=Tn/2;for(let ue=0;ue<6;ue++){const le=l(k,-.512,.793,.82);le.rotation.z=ue*Tn/3,a(le,.305,0,0,.464,.222,.033,"#596081")}for(let ue=0;ue<5;ue++)w(k,-.512,.793,.85,.105+ue*.119,.017,"#85849b");for(let ue=0;ue<9;ue++)a(k,.73,.258+ue*.139,.791,.79,.084,.123,"#83859d");for(const ue of[-1,1])a(k,ue*1.102,.048,0,.233,.161,1.611,xt)}te(-2.079,6.872,-2.452,1.04),te(-4.396,6.87,-2.2,.625),te(-3.925,-.162,1.228,.59);for(const[C,I,T]of[[-4.661,10.384,-4.09],[4.654,9.169,-4.95],[-1.454,8.872,-7.84]]){N(h,C,(I+6.8)/2,T,.049,.078,I-6.8,Dt);for(let W=0;W<3;W++)a(h,C,I-.341-.37*W,T,.876+W*.43,.058,.058,Dt);p(h,C,I,T,.07,"#ff677a",!1),E(h,C,I,T,.684,.718,"#ff3672",.87)}for(let C=0;C<3;C++)F(h,[[-4.67,10.083-C*.38,-4.09],[-1.588,8.156-C*.22,-5.45],[1.434,7.756-C*.22,-5.01],[4.65,8.825-C*.09,-4.95]],.035);const j=l(h,2.456,8.279,-.777,.175);for(const C of[-.996,.996])a(j,C,-.815,0,.113,1.954,.27,xt);N(j,0,0,0,1.821,1.821,.366,xt).rotation.x=Tn/2,u(j,new hi(1.804,.065,10,96),"#6dffff",0,0,.219,null,!1),u(j,new hi(1.69,.026,8,96),"#ff986c",0,0,.23,null,!1),E(j,0,0,-.3,7.66,7.66,"#21caff",.57);const K=u(n,new fa(1.652,96),"#ffffff",2.499,8.279,6.717,i.disc,!1);K.rotation.y=.175,O(n,"featured",2.456,8.279,6.47,3.472,3.462,.5);for(let C=0;C<9;C++){const I=[.43,.744,1.197,1.734,.951,1.311,.666,.973,.53][C],T=r(n,-.461-.281*C,6.843+I*.5,7.262,.132,1,.133,C%2?"#ff667e":"#ffa674");x.push({bar:T,h:I})}R(h,-5.247,-.147,1.871,1.589),R(h,5.158,-.149,1.174,1.496),R(h,5.811,-.149,1.766,.876);for(const C of[-1,1]){R(h,C*5.088,6.884,-.986,.696);for(let I=0;I<3;I++){const T=5+Math.floor(it()*10);for(let W=0;W<T;W++){const k=p(h,C*(5.66+.135*I),6.917-W*.158,.69+Math.sin(W*1.75)*.102,.166,Kt(["#78b451","#397558","#569451"]));k.scale.set(.77,1.16,.342),k.rotation.z=(W%2?.613:-.63)*C}}}const se=l(h,3.29,.921,2.236,-.158);for(const C of[-1,1]){const I=l(se,0,0,C*.294);I.rotation.x=-C*.246,d(I,0,0,0,1.647,1.896,.092);for(const T of[-.761,.761])d(I,T,-.079,0,.134,2.152,.151);C===1&&v(I,0,0,.055,1.378,1.732,f.chalk)}g(h,3.292,-.149,2.222,3.88,2.42),O(n,"featured",3.29,1,9.49,1.746,2.292,1.156),O(n,"store",0,3.22,1.917,11.331,6.861,10.823);const Q=l(n,-7.288,-.52,10.041,.549);g(Q,0,.036,0,3.9,3);for(let C=0;C<3;C++)a(Q,0,.112+C*.148,0,1.183-C*.213,.193,1.181-C*.21,xt);N(Q,0,3.742,0,.11,.16,6.731,Dt);for(const C of[.47,.66,1.611,5.92,6.438,7.22])N(Q,0,C,0,.19,.19,.151,Nt);z(Q,[-1.348,6.777,0],[1.348,6.777,0],.091,Dt);for(const C of[-1,1])z(Q,[0,6.195,0],[C*.661,6.78,0],.055,Nt),N(Q,C*1.168,6.528,0,.067,.067,.547,Dt),N(Q,C*1.168,6.213,0,.171,.606,.351,It),N(Q,C*1.168,6.031,0,.633,.633,.067,Nt),p(Q,C*1.168,5.923,0,.391,"#fff6cc",!1),E(Q,C*1.168,5.853,.317,3.31,3.31,C===1?"#ffaa51":"#ff4d78",1);const re=F(e,[[-7.288,6.534,10.041],[-7.318,6.318,7.214],[-6.309,7.212,5.09],[-4.661,9.347,3.16]],.036);for(let C=2;C<10;C++){const I=re.getPoint(C*.095);Z(e,I.x,I.y-.14,I.z,.988)}const J=[["work","Work","#ff8091"],["featured","Featured","#ffba66"],["about","About","#6de6ed"],["contact","Contact","#d6a7ff"]];for(const[C,[I,T,W]]of J.entries()){let le=function(Re,we,Le,Ve){const qe=new Zo,xe=[[-1.555,-.461],[1.36,-.461],[1.849,0],[1.36,.461],[-1.555,.461]];for(const[Ye,[rt,ct]]of xe.entries())qe[Ye?"lineTo":"moveTo"](k*rt*Re,ct*Re);return qe.closePath(),u(ue,new Qo(qe,{depth:.116,bevelSegments:1,bevelSize:.032,bevelThickness:.029}),Le,0,0,we,null,Ve)};const k=C%2?-1:1,ue=l(Q,.124*k,4.731-1.153*C,.31);ue.rotation.z=k*.035,le(1,0,xt,!0),le(.9,.107,W,!1),v(ue,-k*.049,0,.272,2.56,.69,f.pointer(T,W)),O(ue,I,0,0,.121,3.392,.936,.432),E(ue,0,0,-.079,4.89,1.993,W,.32),S.push({id:I,sign:ue})}return{targets:o,signs:S,doors:_,record:K,meters:x}}async function pu(e,n){const t=await fu(n);n(72,"Setting up the listening station…");const i=new fn,l=new fn,a=[],d={};function M(X,ie,ce,Se,ve,Ue,b){const Ae=new fn;return ie.updateWorldMatrix(!0,!1),Ae.position.set(ce,Se,ve).applyMatrix4(ie.matrixWorld),ie.getWorldQuaternion(Ae.quaternion),l.add(Ae),d[X]={anchor:Ae,width:Ue,height:b},Ae}e.add(l);const N=new Map,p="#ffdbad",w="#c48669",L="#814138",g="#c58a42",E="#21191d",R=(X,ie,ce,Se,ve)=>(ie.position.set(ce,Se,ve),X.add(ie),ie),y=(X,ie,ce,Se,ve=0)=>{const Ue=R(X,new fn,ie,ce,Se);return Ue.rotation.y=ve,Ue};function u(X,ie=!0,ce=!1){const Se=[X==null?void 0:X.id,ie,ce].join("-");if(!N.has(Se)){const ve=ie?is:rs;N.set(Se,new ve({map:X||null,vertexColors:!0,transparent:ce,depthWrite:!ce}))}return N.get(Se)}function f(X,ie,ce,Se,ve,Ue,b,Ae=!0,Oe=!1){const Fe=new lt(ce),ae=new Float32Array(ie.attributes.position.count*3);for(let tt=0;tt<ae.length;tt+=3)Fe.toArray(ae,tt);return ie.setAttribute("color",new vi(ae,3)),R(X,new Ft(ie,u(b,Ae,Oe)),Se,ve,Ue)}const o=(X,ie,ce,Se,ve,Ue,b,Ae,Oe,Fe)=>f(X,new _n(ve,Ue,b),Ae,ie,ce,Se,Oe,Fe),S=(X,ie,ce,Se,ve,Ue,b,Ae=p)=>o(X,ie,ce,Se,ve,Ue,b,Ae,t.wood),_=(X,ie,ce,Se,ve,Ue,b,Ae="#fff",Oe=!0,Fe=!1)=>f(X,new Si(ve,Ue),Ae,ie,ce,Se,b,Oe,Fe),x=(X,ie,ce,Se,ve,Ue,b,Ae,Oe=!0,Fe=32)=>f(X,new ts(ve,Ue,b,Fe),Ae,ie,ce,Se,null,Oe),h=(X,ie,ce,Se,ve,Ue,b=!0,Ae=16)=>f(X,new ns(ve,Ae,Math.ceil(Ae*.625)),Ue,ie,ce,Se,null,b),r=(X,ie,ce,Se,ve,Ue,b)=>f(X,new hi(ve,Ue,6,36),b,ie,ce,Se),v=X=>(X.rotation.x=-Math.PI/2,X);function z(X,ie,ce,Se,ve,Ue,b=!1){const Ae=_(X,ie,ce,Se,ve,Ue,t.shade,"#1d0906",!1,!0);Ae.material.opacity=.63,b||v(Ae)}function O(X,ie,ce,Se,ve,Ue,b="#ff882b",Ae=.47){const Oe=new jo(new es({map:t.glow,color:b,blending:ci,opacity:Ae,depthWrite:!1}));R(X,Oe,ie,ce,Se),Oe.scale.set(ve,Ue,1)}const F=(X,ie,ce,Se,ve,Ue,b)=>R(X,new ca(ve,Ue,b,1.6),ie,ce,Se);function Z(X,ie,ce,Se,ve,Ue,b,Ae){const Oe=R(ie,new Ft(new _n(Ue,b,Ae)),ce,Se,ve);Oe.userData.id=X,a.push(Oe)}function ee(X,ie,ce,Se,ve,Ue,b=!1){const Ae=b?t.projects[Ue%t.projects.length]:t.atlas,Oe=_(X,ie,ce,Se,ve,ve,Ae);if(!b){const Fe=Oe.geometry.attributes.uv;for(let ae=0;ae<4;ae++)Fe.setXY(ae,(Ue%4+.01+Fe.getX(ae)*.98)/4,(3-Math.floor(Ue/4)+.01+Fe.getY(ae)*.98)/4)}return Oe}function U(X,ie,ce,Se,ve,Ue,b,Ae){const Oe=y(X,ie,ce,Se);S(Oe,0,b*.37,-.25,ve,b*.74+.12,.09,L);for(let Fe=0;Fe<=b&&(S(Oe,0,Fe*.74,-.01,ve,.064,.5),S(Oe,0,Fe*.74-.048,.194,ve,.068,.09,w),o(Oe,0,Fe*.74+.018,.238,ve,.011,.023,g),Fe!==b);Fe++)if(Fe)for(let ae=0;ae<Ue;ae++){const tt=ve/Ue,Be=(ae+.5)*tt-ve/2,He=Math.min(.652,tt-.028),m=y(Oe,Be,Fe*.74+.041+He*.5,.09);m.rotation.x=-.15,o(m,0,0,0,He,He,.025,E),ee(m,0,0,.014,He,(Ae+Fe*3+ae)%16)}else{for(let ae=0;ae<3;ae++)_(Oe,(ae-1)*ve/3,.36,.095,ve/3,.69,t.spines);for(let ae=1;ae<3;ae++)S(Oe,(ae/3-.5)*ve,.36,.08,.065,.73,.29)}for(const Fe of[-1,1])S(Oe,Fe*ve/2,b*.37,-.02,.064,b*.74+.13,.51,w)}function te(X,ie,ce,Se,ve){const Ue=y(X,ie,ce,Se);Ue.scale.setScalar(ve),z(Ue,0,.012,0,.89,.78),x(Ue,0,.225,0,.275,.205,.45,"#a6472c"),x(Ue,0,.415,0,.297,.29,.084,"#d97946"),x(Ue,0,.462,0,.265,.265,.015,"#332320");for(let b=0;b<28;b++){const Ae=y(Ue,0,.45,0,it()*6.28),Oe=.36+it()*.57,Fe=(.9-Oe)*1.6+it()*.58;Ae.rotation.order="YXZ",Ae.rotation.x=Fe,x(Ae,0,Oe*.37,0,.007,.012,Oe*.78,"#686b27",!0,6);const ae=h(Ae,0,Oe*.92,0,.148,Kt(["#5a8c40","#295a33","#93a439","#334824","#487538"]),!0,9);ae.scale.set(.43+it()*.38,1.1+it()*.91,.15),ae.rotation.x=.25+it()*.65}}function j(X,ie,ce){const Se=y(i,X,ie,ce);x(Se,0,(4.8-ie)*.5,0,.013,.013,4.8-ie,E),x(Se,0,.18,0,.07,.076,.2,g),x(Se,0,.1,0,.135,.37,.23,"#5d2d24"),x(Se,0,-.02,0,.38,.38,.045,g),x(Se,0,-.046,0,.35,.35,.01,"#ffdda1",!1),h(Se,0,-.073,0,.089,"#fff5be",!1),O(Se,0,-.16,.15,1.9,1.6,"#ff9b37",.75),F(Se,0,-.18,0,"#ffb865",6.1,5.4)}e.background=new lt("#090818"),e.add(new Jo("#e5c6dc","#967197",1.06)),F(i,0,2.9,3.7,"#ffd7b9",5.5,7),o(i,0,2.4,-3.26,11,4.8,.3,"#dbbfb6",t.plaster),o(i,0,4.89,1.93,11,.19,10.6,"#956c62",t.wood);for(let X=0;X<35;X++)for(let ie=-1;ie<=1;ie++)S(i,ie*3.66,-.09,X*.302-3.1,3.656,.175,.298,Kt([w,"#ce9379","#b77d5d","#e7b48b"]));v(_(i,-.29,.003,1.45,5,3.56,t.linen));for(let X=-1;X<7;X+=2)S(i,0,4.685,X,11,.22,.16,L);for(const X of[-1,1]){o(i,X*5.46,2.4,1.9,.21,4.8,10.6,"#9f7566",t.plaster);const ie=y(i,5.34*X,0,1.2,-X*Math.PI/2);U(ie,0,.23,.28,7.8,11,4,X===1?0:4);for(let ce=-4;ce<=4;ce++)S(ie,ce,4.02,.05,.062,1.56,.05,w);for(const ce of[-3.8,3.8])te(ie,ce,.01,1.05,1.6);S(i,X*4.91,2.4,-2.94,.24,4.8,.22,L),S(i,X*2.6,4.01,-2.98,5.35,.18,.3,w)}U(i,-3.23,.23,-2.8,3.58,5,4,6),U(i,4.2,.23,-2.8,1.92,3,4,2),U(i,.97,.13,-2.8,4.54,6,1,3);for(let X=0;X<20;X++)S(i,-1.32+X*.225,2.48,-3.05,.216,3.1,.109,X%2?w:"#b06d61");for(const X of[-4.42,-1.88,4.12])te(i,X,3.24,-2.86,.71);te(i,-4.29,0,-1.47,1.8),te(i,4,0,-1.27,1.46),F(i,-2.38,2.43,-1.86,"#ffb577",2.14,3.42),j(-2.9,3.27,-.2),j(3.21,3.32,-.44),_(i,-.21,3.1,-2.97,3,1.5,t.neon,"#fff",!1,!0),O(i,-.22,3,-2.83,4.5,2.61,"#ff330e",.55),F(i,-.15,2.6,-2.1,"#ff6427",3.5,3.2);const K=y(i,2.03,2.42,-2.91);z(K,0,-.07,-.076,2.7,2.97,!0),S(K,0,0,0,1.55,2.04,.087,"#6c3b32"),o(K,0,0,.041,1.47,1.96,.03,g),_(K,0,0,.059,1.402,1.885,t.notes),M("wall",K,0,0,.061,1.406,1.89),Z("about",K,0,0,0,1.56,2.05,.2),o(K,0,1.14,.18,.076,.08,.34,g),o(K,0,1.11,.34,.88,.1,.13,g),o(K,0,1.053,.34,.83,.02,.09,"#fff1bb",null,!1),F(K,0,.65,.61,"#ffbc6f",1.65,2.5);const se=y(i,-.48,0,-1.62);z(se,0,.012,0,4.9,2.4),S(se,0,.53,0,2.76,1.04,.84,w),S(se,0,1.084,0,2.92,.1,.96),o(se,0,.59,.427,2.61,.84,.026,E),_(se,0,.439,.45,2.54,.56,t.spines),S(se,0,.727,.46,2.68,.048,.11),o(se,0,.866,.5,2.19,.22,.12,"#b5a49a"),o(se,-.18,.883,.566,1.02,.1,.02,"#2f2824");for(let X=0;X<19;X++)o(se,-.63+X*.05,.887,.58,.008,.04,.01,"#ffbd54",null,!1);for(const X of[-.94,.55,.74,.93])x(se,X,.878,.58,.069,.069,.066,"#403133").rotation.x=Math.PI/2;for(const X of[-1,1]){const ie=y(se,1.077*X,1.161,-.028,-X*.24);z(ie,0,-.019,0,1.14,1),S(ie,0,.465,0,.61,.93,.57),o(ie,0,.466,.29,.552,.879,.025,"#563325");for(const[ce,Se]of[[.339,.221],[.709,.103]])x(ie,0,ce,.32,Se,Se,.069,E).rotation.x=Math.PI/2,r(ie,0,ce,.352,Se*.959,.011,g),r(ie,0,ce,.362,Se*.797,.016,"#43332e"),h(ie,0,ce,.37,Se*.371,"#382b28").scale.z=.48}const Q=Math.max(0,_t.projects.findIndex(X=>X.id===_t.featured)),re=y(se,0,2.023,-.553);S(re,0,0,-.18,1.492,1.145,.41,p),o(re,0,0,.043,1.433,1.081,.072,E),o(re,0,.045,.082,1.349,.949,.029,"#131d20"),ee(re,0,.045,.101,.917,Q,!0);for(const X of[-1,1])for(let ie=0;ie<10;ie++)o(re,.563*X,-.294+ie*.074,.102,.137,.024,.003,"#655042");S(re,0,-.61,-.125,1.5,.098,.574,w),_(re,0,-.474,.103,.24,.062,t.badge,"#fff",!1);for(const X of[-1,1])o(re,.248*X,-.476,.093,.183,.005,.018,g);for(let X=0;X<3;X++)x(re,.465+X*.09,-.477,.101,.03,.03,.043,X===2?"#ffa555":g,X!==2).rotation.x=Math.PI/2;M("tv",re,0,.045,.106,1.325,.936),o(se,0,1.208,.02,1.35,.14,.826,E),o(se,0,1.279,.02,1.318,.035,.793,"#c7b6a0"),x(se,-.13,1.329,.022,.371,.371,.079,E);const J=f(l,new fa(.366,64),"#fff",-.61,1.372,-1.598,t.disc);v(J),x(se,-.13,1.386,.022,.015,.015,.04,g),x(se,.467,1.355,-.231,.093,.093,.136,E);const C=y(se,.467,1.441,-.231,-.49);o(C,0,0,.22,.027,.03,.519,"#e3d6c1"),o(C,0,-.025,.493,.092,.07,.12,"#482d27"),x(se,-.556,1.322,.308,.043,.043,.052,"#aa3722"),Z("featured",se,0,1.37,-.157,2.91,2.5,1.26),O(se,0,1.96,-.18,2.3,1.55,"#ff7827",.18),F(se,0,1.96,.35,"#ffbd77",.95,1.62);const I=y(i,-2.163,0,.964,.19);z(I,0,.014,0,5.35,2.83),S(I,0,.508,0,3.08,.94,1.27,w),S(I,0,.496,.632,2.99,.76,.04,L),S(I,0,.884,0,3.16,.081,1.364),S(I,0,1.024,.606,3.14,.316,.062),S(I,0,1.173,.641,3.15,.042,.074,w),S(I,0,1.19,-.606,3.14,.592,.065,w);const T=["#ffdc9e","#733425","#aa7748","#98341e","#364d59","#ffecc2","#b1573c"],W=M("rack",I,0,1.585,.47,3.16,.93);W.rotateX(-.19);const k=.653,ue=t.projects.map((X,ie)=>{const ce=M("lp"+ie,I,(ie%4-1.5)*.768,1.36,.47,k,k);return ce.rotateX(-.19),o(ce,0,0,-.018,.665,.665,.033,"#ffd699"),ee(ce,0,0,0,k,ie,!0),ce.visible=ie<4,{sleeve:ce,slot:ie,rest:ce.position.clone(),goal:ce.position.clone()}}),le=M("insert",W,0,0,0,k,k);o(le,0,0,-.013,.664,.664,.024,"#f7dfb1"),le.visible=!1;for(let X=0;X<=4;X++){const ie=(X-2)*.768;if(S(I,ie,1.047,0,.043,.31,1.237),S(I,ie,.475,.688,.052,.82,.085,w),X===4)break;_(I,ie+.384,.492,.681,.714,.704,t.spines);for(let ce=1;ce<27;ce++){const Se=y(I,ie+.38+it()*.012,1.275+ce*.011+it()*.03,.437-ce*.036);Se.rotation.x=-.21-it()*.074,Se.rotation.z=(it()-.5)*.06,o(Se,0,0,0,.66,.65,.027,Kt(T)),ce===1&&ee(Se,0,0,.014,.648,4+X),(ce===13||ce===25)&&_(Se,0,.364,.019,.36,.108,t.label(ce===13?["JAZZ","INDIE","SOUL","POP"][X]:["A – E","F – L","M – R","S – Z"][X]))}_(I,ie+.389,1.03,.643,.357,.098,t.label(["₹ 690","₹ 520","₹ 750","₹ 480"][X]))}Z("work",I,0,.97,0,3.199,1.914,1.37),te(i,-3.89,.01,.93,1.3);const Re=y(i,2.462,0,.498,-.28);z(Re,0,.014,0,4.69,2.64),S(Re,0,.557,0,2.26,1.101,1.07,w);for(let X=0;X<15;X++)S(Re,(X-7)*.15,.613,.539,.143,1.04,.062,X%2?w:"#d29c83");S(Re,0,.097,0,2.37,.138,1.155,L),S(Re,0,1.114,0,2.43,.158,1.22,L),S(Re,0,1.194,0,2.494,.082,1.279),o(Re,0,1.104,.617,2.395,.022,.035,g);const we=y(Re,.63,1.235,-.115,-.17);z(we,0,.008,0,1.35,1),o(we,0,.097,0,.723,.192,.608,"#573632"),o(we,0,.1,.313,.633,.082,.02,E),o(we,0,.238,0,.68,.147,.55,"#b5aa8f"),o(we,0,.404,-.145,.644,.35,.286,"#c9b799"),o(we,0,.45,.005,.496,.158,.03,"#34312c"),_(we,0,.452,.026,.402,.109,t.label(_t.store.name.toUpperCase()));for(let X=0;X<7;X++)for(let ie=0;ie<3;ie++)o(we,(X-3)*.078,.321,.066+.074*ie,.063,.028,.058,X===6?"#9c4230":E);x(we,0,.583,-.144,.068,.068,.319,"#e6d9bc").rotation.z=Math.PI/2;const Le=y(Re,-.082,1.517,.346,-.09);Le.rotateX(-.18),S(Le,0,0,0,.877,.569,.08);for(let X=0;X<4;X++)o(Le,0,0,.047+.009*X,.839,.519,.008,X%2?"#fcdaa5":w);_(Le,0,0,.081,.826,.502,t.card,"#fff",!1),M("card",Le,0,0,.083,.833,.515),te(Re,.976,1.237,.286,.41);const Ve=y(Re,-.72,1.237,-.08);z(Ve,0,.01,0,.88,.65),x(Ve,0,.038,0,.151,.197,.075,g),x(Ve,0,.352,0,.022,.033,.6,g),h(Ve,0,.19,0,.066,g),x(Ve,0,.655,0,.158,.302,.269,"#ff9f42",!1),x(Ve,0,.52,0,.304,.304,.02,"#ffe498",!1),h(Ve,0,.812,0,.037,g),F(Ve,0,.418,0,"#ffac45",1.43,1.98),O(Ve,0,.568,.22,1.3,1.11,"#ff9223",.61),Z("contact",Re,0,1,0,2.48,2.01,1.29),te(i,3.84,0,1.658,1.34);const qe=y(l,-.38,3.955,-.833);x(i,-.38,4.424,-.833,.035,.035,.76,E),x(i,-.38,4.072,-.833,.13,.169,.184,g),x(i,-.38,3.97,-.833,.211,.197,.126,E);for(let X=0;X<5;X++){const ie=y(qe,0,0,0,X*Math.PI*.4);S(ie,.825,0,0,1.32,.041,.3,"#bb8358").rotation.x=.19,o(ie,.213,0,0,.339,.062,.094,g)}const xe=new fn;e.add(xe);const Ye=new fn,rt=uu(Ye,xe,{tx:t,group:y,box:o,board:S,flat:_,cyl:x,ball:h,ring:r,ground:v,shadow:z,halo:O,plant:te,cover:ee,piece:f});return ct(i,e),ct(Ye,xe),n(89,"Switching on the neon…"),{fan:qe,spinning:J,targets:a,street:xe,exterior:rt,prints:d,sleeves:ue};function ct(X,ie){X.updateMatrixWorld(!0);const ce=new Map,Se=[];X.traverse(ve=>{if(ve.isLight||ve.isSprite||ve.userData.id)Se.push(ve);else if(ve.isMesh){const Ue=ce.get(ve.material)||[];Ue.push(ve.geometry.applyMatrix4(ve.matrixWorld)),ce.set(ve.material,Ue)}});for(const ve of Se)ve.userData.id?(ve.matrixWorld.decompose(ve.position,ve.quaternion,ve.scale),ve.removeFromParent(),ve.updateMatrixWorld()):ie.attach(ve);for(const[ve,Ue]of ce){const b=su(Ue);ie.add(new Ft(b,ve)),Ue.forEach(Ae=>Ae.dispose())}}}const hu={work:{spot:[-2.05,1.32,1.125]},featured:{spot:[-.49,1.56,-1.28]},about:{spot:[2.05,2.45,-2.71]},contact:{spot:[2.54,1.624,.47]}};async function gu(e,n,t,i,l,a,d){const M=new au({canvas:e,context:n,antialias:!0,alpha:!1});M.debug.onShaderError=()=>{throw new Error("3D shader compilation failed")};const N=new as,p=await pu(N,a),{spinning:w,fan:L,targets:g,street:E,exterior:R}=p,y=ou(p,t,Fe);let u=!1;a(94,"Lighting up the street…");const{clamp:f,lerp:o,smoothstep:S}=bn,_=e.parentElement,x=new os("#391921",.026),h=[...document.querySelectorAll(".street-label")];let r=!0,v=.354,z=.178,O=1,F=0,Z=0,ee=0,U=0,te="",j=0,K=0;const se=document.querySelector(".sound"),Q=new We,re=new We,J=new We,C=new We,I=new Map,T=P=>S(P,0,1),W=P=>Math.atan2(Math.sin(P),Math.cos(P)),k=new Vn(54,1,.048,420),ue=new ss,le=new Rt,Re=[...document.querySelectorAll(".spot")].map(P=>({element:P,pos:new We(...hu[P.dataset.id].spot)})),we=new We,Le=new We,Ve=new We,qe=new We;let xe,Ye,rt=0,ct=0,X,ie=54,ce=!1,Se=!0,ve=0,Ue=0,b=0,Ae,Oe=!0;function Fe(){if(!ce)return;const P=xe<Ye;if(r&&F>0){Se=!0,me();return}if(X)ie=y.fit(xe,Ye,Le,Ve);else{const B=xe/Ye,oe=P?6.21:6.56;we.set(P?-.08:-.24,P?1.55:1.69,-.51);const A=(P?.099:.327)+rt;Le.set(we.x+Math.sin(A)*oe,(P?3.45:2.8)+ct*1.65,we.z+Math.cos(A)*oe),Ve.copy(we),Ve.y-=ct*.77,ie=P?bn.clamp(103-39*B,65,90):bn.clamp(bn.radToDeg(2*Math.atan(4.32/((oe-.8)*B))),50,67)}Se=!0,me()}function ae(){if(ce&&(xe=e.clientWidth,Ye=e.clientHeight,!(!xe||!Ye))){if(M.setPixelRatio(Math.min(devicePixelRatio,1.6,Math.sqrt(21e5/(xe*Ye)))),M.setSize(xe,Ye,!1),k.aspect=xe/Ye,!r)for(const P of Re)P.width=P.element.offsetWidth,P.height=P.element.offsetHeight;Fe()}}function tt(P,B){r?(v=W(v+P),z=f(z+B,.02,.68)):(rt=f(rt+P,-.72,.466),ct=f(ct+B,-.44,.71)),Fe()}function Be(P){var B;return le.set(P.clientX/xe*2-1,1-2*P.clientY/Ye),ue.setFromCamera(le,k),(B=ue.intersectObjects(r?R.targets:g,!1)[0])==null?void 0:B.object.userData.id}e.addEventListener("pointerdown",P=>{if(P.button===0){if(I.set(P.pointerId,new Rt(P.clientX,P.clientY)),e.setPointerCapture(P.pointerId),I.size>1){Ae&&(Ae.active=!0);return}Ae={id:P.pointerId,x:P.clientX,y:P.clientY,startX:P.clientX,startY:P.clientY,active:!1}}}),e.addEventListener("pointermove",P=>{var B,oe;if(r&&I.size===2){const[A,$]=[...I.values()],Y=A.distanceTo($);(B=I.get(P.pointerId))==null||B.set(P.clientX,P.clientY),O=f(O*A.distanceTo($)/Math.max(1,Y),.74,1.64),Ae&&(Ae.x=P.clientX,Ae.y=P.clientY),Fe();return}if((oe=I.get(P.pointerId))==null||oe.set(P.clientX,P.clientY),!Ae){if(_.classList.contains("travelling"))return;te=Be(P)||"",e.style.cursor=te?"pointer":"grab",r&&!t.matches&&(U=(P.clientX/xe-.5)*.103),me();return}P.pointerId===Ae.id&&(!Ae.active&&Math.hypot(P.clientX-Ae.startX,P.clientY-Ae.startY)<5||(Ae.active=!0,e.style.cursor="grabbing",tt(-(P.clientX-Ae.x)*(r?5.4:1.65)/xe,(P.clientY-Ae.y)*(r?.96:1.43)/Ye),Ae.x=P.clientX,Ae.y=P.clientY))}),e.addEventListener("pointerup",P=>{if(I.delete(P.pointerId),P.pointerId!==(Ae==null?void 0:Ae.id))return;const B=!Ae.active&&Be(P);Ae=null,e.style.cursor="",B&&!_.classList.contains("travelling")&&i(B)}),e.addEventListener("lostpointercapture",P=>{I.delete(P.pointerId),P.pointerId===(Ae==null?void 0:Ae.id)&&(Ae=null),e.style.cursor=""}),e.addEventListener("pointerleave",()=>{te="",U=0,me()}),e.addEventListener("wheel",P=>{r&&(P.preventDefault(),O=f(O*Math.exp(-P.deltaY*.001),.74,1.64),Fe())},{passive:!1}),h.forEach(P=>{P.onfocus=()=>{te=P.dataset.sign,v=.354,O=1,z=.178,Fe()},P.onblur=()=>{te="",me()}}),e.addEventListener("keydown",P=>{if(r&&["Home","-","=","+"].includes(P.key)){P.key==="Home"?(v=.354,z=.178,O=1):O=f(O+(P.key==="-"?-.11:.11),.74,1.64),P.preventDefault(),Fe();return}const B={ArrowLeft:[.115,0],ArrowRight:[-.115,0],ArrowUp:[0,-.1],ArrowDown:[0,.1],Home:[-rt,-ct]}[P.key];B&&(P.preventDefault(),tt(...B))});function He(){const P=[];for(const B of Re){qe.copy(B.pos).project(k);const oe=f((qe.x+1)*xe*.5-B.width*.5,10,xe-B.width-10),A=Math.min(124,Ye*.17),$=Ye-B.height-Math.min(118,Ye*.2),Y=f((1-qe.y)*Ye*.5-B.height*.5,A,$),_e=P.filter(Ce=>oe<Ce.x+Ce.width+8&&oe+B.width+8>Ce.x),he=[Y,A,$,..._e.flatMap(Ce=>[Ce.y-B.height-10,Ce.y+Ce.height+10])].sort((Ce,ke)=>Math.abs(Ce-Y)-Math.abs(ke-Y)).find(Ce=>Ce>=A&&Ce<=$&&_e.every(ke=>Ce+B.height+8<=ke.y||Ce>=ke.y+ke.height+8))??Y;P.push({x:oe,y:he,width:B.width,height:B.height}),B.element.style.transform=`translate3d(${Math.round(oe)}px,${Math.round(he)}px,0)`}}const m=new We;let s=v,G=z,fe=O;function ne(P){const B=Oe||t.matches?1:1-Math.exp(-P*(y.zoomed?6.6:10.5)),oe=r?0:1;F=t.matches?oe:F+f(oe-F,-P/1.54,P/1.54),Math.abs(F-oe)<.001&&(F=oe);const A=F!==oe;_.classList.toggle("travelling",A);const $=F<1;E.visible=$,N.fog=$?null:x;const Y=$?1:B;k.position.lerp(Le,Y),m.lerp(Ve,Y),k.fov+=(ie-k.fov)*Y;let _e=k.fov,pe=0;if($){ee+=(U-ee)*B,s+=W(v-s)*B,G+=(z-G)*B,fe+=(O-fe)*B;const he=xe/Ye,Ce=he<.81,ke=t.matches?0:ee+Math.sin(Z*.48)*.025,de=T(F/.47),Ge=T(F/.83),ze=T((F-.57)/.43),Te=S(F,.08,.54),je=W(s+ke)*(1-de),pt=o(4.14,2.05,de),Bt=Math.max(38.5,43.1/he)/fe,cn=o(Bt+j*4.5,4.25,Ge),en=(G+.043*j)*(1-de),In=-(1-de)*(1.36+.5*(1-S(he,.75,1.35)));Q.set(In+cn*Math.sin(je)*Math.cos(en),pt+cn*Math.sin(en),2.72+cn*Math.cos(je)*Math.cos(en)),re.set(In,pt,o(2.72,-1,de)),C.copy(Q).lerp(Le,ze),J.copy(re).lerp(Ve,ze),k.position.copy(C),k.lookAt(J),pe=o(Ce?.081:.069,0,de),_e=o(29.5,ie,S(F,.28,1)),K=o(K,te==="store"&&!t.matches?.38:0,B),R.doors.forEach((zt,bt)=>{zt.rotation.y=(bt===0?1:-1)*(.16+K*(1-Te)+Te*1.44)}),R.record.rotation.z=-Z*.54;const vn=se.getAttribute("aria-pressed")==="true";R.meters.forEach(({bar:zt,h:bt},Zt)=>{const Nn=Math.sin(Z*(vn?6:2.4)+Zt*1.35),Sn=bt*(t.matches?1:1+(vn?.36:.1)*Nn);zt.scale.y=Sn,zt.position.y=6.843+Sn/2});for(const{id:zt,sign:bt}of R.signs){const Zt=te===zt;bt.scale.setScalar(o(bt.scale.x,Zt?1.135:1,B)),bt.position.z=Zt?.57:.31}j*=Math.exp(-P*3.7)}else k.lookAt(m);k.fov=_e,k.setViewOffset(xe,Ye,0,pe*Ye,xe,Ye),k.updateMatrixWorld(),!X&&!r&&He(),Se=A||!$&&B!==1&&(k.position.distanceTo(Le)>.001||m.distanceTo(Ve)>.001||Math.abs(k.fov-ie)>.015),!Se&&!$&&(k.position.copy(Le),k.lookAt(Ve),k.fov=ie,k.updateProjectionMatrix(),k.updateMatrixWorld()),Oe=!1}function ge(P){if(ve=0,!ce||document.hidden)return;if(!Se&&P-b<32){me();return}const B=Math.min(.2,Math.max(0,(P-Ue)/1e3));Ue=b=P;try{t.matches||(Z+=B),(Se||r)&&ne(B),t.matches||(L.rotation.y+=B*.56,w.rotation.z-=B*1.42);const oe=F>.94&&k.position.distanceTo(Le)<(y.zoomed?.12:.49)&&Math.abs(k.fov-ie)<8;y.update(k,xe,Ye,B,oe),M.render(N,k),u||(u=!0,d()),(Se||!t.matches)&&me()}catch(oe){ce=!1,l(oe)}}function me(){!ve&&ce&&!document.hidden&&(ve=requestAnimationFrame(ge))}return window.addEventListener("resize",ae),t.addEventListener("change",Fe),document.addEventListener("visibilitychange",me),{show(P,B,oe){const A=P==="home"&&!B;ce||(Oe=!0,Ue=performance.now(),F=A?0:1,j=t.matches?0:1),A&&ce&&F===1&&(Le.copy(k.position),Ve.copy(m),ie=k.fov),ce=!0,te="",X=B,r=A,y.show(B,oe),e.tabIndex=B?-1:0,e.setAttribute("aria-hidden",String(!!B)),e.setAttribute("aria-label",A?"Street view. Drag or use arrow keys to rotate. Tab to visit a sign.":"Shop interior. Drag or use arrow keys to look around. Tab to explore the objects."),ae()},stop(){ce=!1,y.show(""),cancelAnimationFrame(ve),ve=0,Ae=null,I.clear()}}}export{gu as createShop};
