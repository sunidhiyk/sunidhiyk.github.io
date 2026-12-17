import{U as Wt,c as Ca,N as $t,S as vi,C as lt,R as Pa,e as ct,w as it,V as Pt,l as Ci,M as yt,F as La,a as Gr,W as Pi,b as zt,d as pt,L as an,H as Qt,D as Kt,B as wt,f as Dn,g as ze,p as wa,h as Li,i as Da,j as Ua,A as Rn,O as Ia,k as Na,m as ya,n as Oa,o as Fa,q as Ba,r as Ga,s as Ha,t as Va,u as ka,v as Wa,x as za,y as Xa,z as qa,Z as Ya,E as Ka,G as fi,I as $a,J as Jn,K as Ot,P as Bn,Q as Za,T as on,X as Qa,Y as Ja,_ as Hr,$ as ja,a0 as Vr,a1 as eo,a2 as kr,a3 as to,a4 as no,a5 as io,a6 as gn,a7 as Rt,a8 as Si,a9 as Ei,aa as Ft,ab as Vn,ac as ro,ad as _n,ae as Ln,af as vn,ag as Un,ah as jt,ai as In,aj as Wr,ak as ln,al as wi,am as ao,an as oo,ao as sn,ap as Sn,aq as st,ar as so,as as kn,at as lo,au as jn,av as en,aw as co,ax as fo,ay as uo,az as hn,aA as Je,aB as po,aC as zr,aD as Xr,aE as qr,aF as qn,aG as Yr,aH as Kr,aI as ho,aJ as mo,aK as _o,aL as go,aM as vo,aN as So,aO as Eo,aP as Mo,aQ as Di,aR as xo,aS as Wn,aT as To,aU as Ui,aV as Ii,aW as di,aX as Ao,aY as Ni,aZ as Ro,a_ as En,a$ as ui,b0 as Mi,b1 as $r,b2 as Zr,b3 as pi,b4 as Qr,b5 as bo,b6 as Co,b7 as Po,b8 as Lo,b9 as Jr,ba as wo,bb as Do,bc as Uo,bd as ei,be as ti,bf as ni,bg as ii,bh as yi,bi as Oi,bj as Fi,bk as Bi,bl as Gi,bm as Hi,bn as Vi,bo as ki,bp as Wi,bq as hi,br as zi,bs as Xi,bt as qi,bu as Yi,bv as Ki,bw as $i,bx as Zi,by as Qi,bz as Ji,bA as ji,bB as er,bC as tr,bD as nr,bE as ir,bF as rr,bG as ar,bH as or,bI as sr,bJ as lr,bK as cr,bL as mi,bM as fr,bN as jr,bO as dr,bP as ea,bQ as Io,bR as No,bS as ur,bT as Ct,bU as yo,bV as ta,bW as na,bX as ia,bY as ra,bZ as aa,b_ as oa,b$ as sa,c0 as ri,c1 as ai,c2 as la,c3 as Yn,c4 as Nn,c5 as Oo,c6 as Fo,c7 as Bo,c8 as Go,c9 as Ho,ca as Vo,cb as ko,cc as Wo,cd as zo,ce as Xo,cf as mn,cg as qo,ch as Yo,ci as ca,cj as _i,ck as fa,cl as Ko,cm as $o,cn as Zo,co as Qo,cp as pn,cq as Jo,cr as jo,cs as es,ct as ts,cu as ns,cv as is,cw as rs,cx as as,cy as os,cz as ss}from"./three-core-ejLU5F2j.js";import{f as ls,p as ut,a as cs,c as fs,e as _t,i as zn,b as ds}from"./index-CPxuL5Sk.js";/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function da(){let e=null,n=!1,t=null,i=null;function s(a,u){i=e.requestAnimationFrame(s),t(a,u)}return{start:function(){n!==!0&&t!==null&&e!==null&&(i=e.requestAnimationFrame(s),n=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(i),n=!1},setAnimationLoop:function(a){t=a},setContext:function(a){e=a}}}function us(e){const n=new WeakMap;function t(S,N){const m=S.array,w=S.usage,C=m.byteLength,g=e.createBuffer();e.bindBuffer(N,g),e.bufferData(N,m,w),S.onUploadCallback();let E;if(m instanceof Float32Array)E=e.FLOAT;else if(typeof Float16Array<"u"&&m instanceof Float16Array)E=e.HALF_FLOAT;else if(m instanceof Uint16Array)S.isFloat16BufferAttribute?E=e.HALF_FLOAT:E=e.UNSIGNED_SHORT;else if(m instanceof Int16Array)E=e.SHORT;else if(m instanceof Uint32Array)E=e.UNSIGNED_INT;else if(m instanceof Int32Array)E=e.INT;else if(m instanceof Int8Array)E=e.BYTE;else if(m instanceof Uint8Array)E=e.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)E=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:g,type:E,bytesPerElement:m.BYTES_PER_ELEMENT,version:S.version,size:C}}function i(S,N,m){const w=N.array,C=N.updateRanges;if(e.bindBuffer(m,S),C.length===0)e.bufferSubData(m,0,w);else{C.sort((E,A)=>E.start-A.start);let g=0;for(let E=1;E<C.length;E++){const A=C[g],y=C[E];y.start<=A.start+A.count+1?A.count=Math.max(A.count,y.start+y.count-A.start):(++g,C[g]=y)}C.length=g+1;for(let E=0,A=C.length;E<A;E++){const y=C[E];e.bufferSubData(m,y.start*w.BYTES_PER_ELEMENT,w,y.start,y.count)}N.clearUpdateRanges()}N.onUploadCallback()}function s(S){return S.isInterleavedBufferAttribute&&(S=S.data),n.get(S)}function a(S){S.isInterleavedBufferAttribute&&(S=S.data);const N=n.get(S);N&&(e.deleteBuffer(N.buffer),n.delete(S))}function u(S,N){if(S.isInterleavedBufferAttribute&&(S=S.data),S.isGLBufferAttribute){const w=n.get(S);(!w||w.version<S.version)&&n.set(S,{buffer:S.buffer,type:S.type,bytesPerElement:S.elementSize,version:S.version});return}const m=n.get(S);if(m===void 0)n.set(S,t(S,N));else if(m.version<S.version){if(m.size!==S.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(m.buffer,S,N),m.version=S.version}}return{get:s,remove:a,update:u}}var ps=`#ifdef USE_ALPHAHASH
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
}`,$e={alphahash_fragment:ps,alphahash_pars_fragment:hs,alphamap_fragment:ms,alphamap_pars_fragment:_s,alphatest_fragment:gs,alphatest_pars_fragment:vs,aomap_fragment:Ss,aomap_pars_fragment:Es,batching_pars_vertex:Ms,batching_vertex:xs,begin_vertex:Ts,beginnormal_vertex:As,bsdfs:Rs,iridescence_fragment:bs,bumpmap_pars_fragment:Cs,clipping_planes_fragment:Ps,clipping_planes_pars_fragment:Ls,clipping_planes_pars_vertex:ws,clipping_planes_vertex:Ds,color_fragment:Us,color_pars_fragment:Is,color_pars_vertex:Ns,color_vertex:ys,common:Os,defaultnormal_vertex:Fs,displacementmap_pars_vertex:Bs,displacementmap_vertex:Gs,emissivemap_fragment:Hs,emissivemap_pars_fragment:Vs,colorspace_fragment:ks,colorspace_pars_fragment:Ws,envmap_fragment:zs,envmap_common_pars_fragment:Xs,envmap_pars_fragment:qs,envmap_pars_vertex:Ys,envmap_physical_pars_fragment:rl,envmap_vertex:Ks,fog_vertex:$s,fog_pars_vertex:Zs,fog_fragment:Qs,fog_pars_fragment:Js,gradientmap_pars_fragment:js,lightmap_pars_fragment:el,lights_lambert_fragment:tl,lights_lambert_pars_fragment:nl,lights_pars_begin:il,lights_toon_fragment:al,lights_toon_pars_fragment:ol,lights_phong_fragment:sl,lights_phong_pars_fragment:ll,lights_physical_fragment:cl,lights_physical_pars_fragment:fl,lights_fragment_begin:dl,lights_fragment_maps:ul,lights_fragment_end:pl,lightprobes_pars_fragment:hl,logdepthbuf_fragment:ml,logdepthbuf_pars_fragment:_l,logdepthbuf_pars_vertex:gl,logdepthbuf_vertex:vl,map_fragment:Sl,map_pars_fragment:El,map_particle_fragment:Ml,map_particle_pars_fragment:xl,metalnessmap_fragment:Tl,metalnessmap_pars_fragment:Al,morphinstance_vertex:Rl,morphcolor_vertex:bl,morphnormal_vertex:Cl,morphtarget_pars_vertex:Pl,morphtarget_vertex:Ll,normal_fragment_begin:wl,normal_fragment_maps:Dl,normal_pars_fragment:Ul,normal_pars_vertex:Il,normal_vertex:Nl,normalmap_pars_fragment:yl,clearcoat_normal_fragment_begin:Ol,clearcoat_normal_fragment_maps:Fl,clearcoat_pars_fragment:Bl,iridescence_pars_fragment:Gl,opaque_fragment:Hl,packing:Vl,premultiplied_alpha_fragment:kl,project_vertex:Wl,dithering_fragment:zl,dithering_pars_fragment:Xl,roughnessmap_fragment:ql,roughnessmap_pars_fragment:Yl,shadowmap_pars_fragment:Kl,shadowmap_pars_vertex:$l,shadowmap_vertex:Zl,shadowmask_pars_fragment:Ql,skinbase_vertex:Jl,skinning_pars_vertex:jl,skinning_vertex:ec,skinnormal_vertex:tc,specularmap_fragment:nc,specularmap_pars_fragment:ic,tonemapping_fragment:rc,tonemapping_pars_fragment:ac,transmission_fragment:oc,transmission_pars_fragment:sc,uv_pars_fragment:lc,uv_pars_vertex:cc,uv_vertex:fc,worldpos_vertex:dc,background_vert:uc,background_frag:pc,backgroundCube_vert:hc,backgroundCube_frag:mc,cube_vert:_c,cube_frag:gc,depth_vert:vc,depth_frag:Sc,distance_vert:Ec,distance_frag:Mc,equirect_vert:xc,equirect_frag:Tc,linedashed_vert:Ac,linedashed_frag:Rc,meshbasic_vert:bc,meshbasic_frag:Cc,meshlambert_vert:Pc,meshlambert_frag:Lc,meshmatcap_vert:wc,meshmatcap_frag:Dc,meshnormal_vert:Uc,meshnormal_frag:Ic,meshphong_vert:Nc,meshphong_frag:yc,meshphysical_vert:Oc,meshphysical_frag:Fc,meshtoon_vert:Bc,meshtoon_frag:Gc,points_vert:Hc,points_frag:Vc,shadow_vert:kc,shadow_frag:Wc,sprite_vert:zc,sprite_frag:Xc},Ae={common:{diffuse:{value:new lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new Rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new lt(16777215)},opacity:{value:1},center:{value:new Rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},kt={basic:{uniforms:Ct([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:Ct([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new lt(0)},envMapIntensity:{value:1}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:Ct([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new lt(0)},specular:{value:new lt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:Ct([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:Ct([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new lt(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:Ct([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:Ct([Ae.points,Ae.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:Ct([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:Ct([Ae.common,Ae.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:Ct([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:Ct([Ae.sprite,Ae.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distance:{uniforms:Ct([Ae.common,Ae.displacementmap,{referencePosition:{value:new ze},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distance_vert,fragmentShader:$e.distance_frag},shadow:{uniforms:Ct([Ae.lights,Ae.fog,{color:{value:new lt(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};kt.physical={uniforms:Ct([kt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new Rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new Rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new lt(0)},specularColor:{value:new lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new Rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};const Gn={r:0,b:0,g:0},qc=new yt,ua=new Je;ua.set(-1,0,0,0,1,0,0,0,1);function Yc(e,n,t,i,s,a){const u=new lt(0);let S=s===!0?0:1,N,m,w=null,C=0,g=null;function E(v){let D=v.isScene===!0?v.background:null;if(D&&D.isTexture){const R=v.backgroundBlurriness>0;D=n.get(D,R)}return D}function A(v){let D=!1;const R=E(v);R===null?p(u,S):R&&R.isColor&&(p(R,1),D=!0);const l=e.xr.getEnvironmentBlendMode();l==="additive"?t.buffers.color.setClear(0,0,0,1,a):l==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(e.autoClear||D)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function y(v,D){const R=E(D);R&&R.isCubeTexture?(m===void 0&&(m=new Ft(new En(1,1,1),new gn({name:"BackgroundCubeMaterial",uniforms:ui(kt.backgroundCube.uniforms),vertexShader:kt.backgroundCube.vertexShader,fragmentShader:kt.backgroundCube.fragmentShader,side:wt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(l,d,r){this.matrixWorld.copyPosition(r.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(m)),m.material.uniforms.envMap.value=R,m.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,m.material.uniforms.backgroundRotation.value.setFromMatrix4(qc.makeRotationFromEuler(D.backgroundRotation)).transpose(),R.isRenderTargetTexture===!1&&m.material.uniforms.backgroundRotation.value.premultiply(ua),m.material.toneMapped=pt.getTransfer(R.colorSpace)!==st,(w!==R||C!==R.version||g!==e.toneMapping)&&(m.material.needsUpdate=!0,w=R,C=R.version,g=e.toneMapping),m.layers.enableAll(),v.unshift(m,m.geometry,m.material,0,0,null)):R&&R.isTexture&&(N===void 0&&(N=new Ft(new Mi(2,2),new gn({name:"BackgroundMaterial",uniforms:ui(kt.background.uniforms),vertexShader:kt.background.vertexShader,fragmentShader:kt.background.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),N.geometry.deleteAttribute("normal"),Object.defineProperty(N.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(N)),N.material.uniforms.t2D.value=R,N.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,N.material.toneMapped=pt.getTransfer(R.colorSpace)!==st,R.matrixAutoUpdate===!0&&R.updateMatrix(),N.material.uniforms.uvTransform.value.copy(R.matrix),(w!==R||C!==R.version||g!==e.toneMapping)&&(N.material.needsUpdate=!0,w=R,C=R.version,g=e.toneMapping),N.layers.enableAll(),v.unshift(N,N.geometry,N.material,0,0,null))}function p(v,D){v.getRGB(Gn,$r(e)),t.buffers.color.setClear(Gn.r,Gn.g,Gn.b,D,a)}function f(){m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0),N!==void 0&&(N.geometry.dispose(),N.material.dispose(),N=void 0)}return{getClearColor:function(){return u},setClearColor:function(v,D=1){u.set(v),S=D,p(u,S)},getClearAlpha:function(){return S},setClearAlpha:function(v){S=v,p(u,S)},render:A,addToRenderList:y,dispose:f}}function Kc(e,n){const t=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=g(null);let a=s,u=!1;function S(O,q,ie,I,re){let te=!1;const K=C(O,I,ie,q);a!==K&&(a=K,m(a.object)),te=E(O,I,ie,re),te&&A(O,I,ie,re),re!==null&&n.update(re,e.ELEMENT_ARRAY_BUFFER),(te||u)&&(u=!1,R(O,q,ie,I),re!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(re).buffer))}function N(){return e.createVertexArray()}function m(O){return e.bindVertexArray(O)}function w(O){return e.deleteVertexArray(O)}function C(O,q,ie,I){const re=I.wireframe===!0;let te=i[q.id];te===void 0&&(te={},i[q.id]=te);const K=O.isInstancedMesh===!0?O.id:0;let le=te[K];le===void 0&&(le={},te[K]=le);let W=le[ie.id];W===void 0&&(W={},le[ie.id]=W);let de=W[re];return de===void 0&&(de=g(N()),W[re]=de),de}function g(O){const q=[],ie=[],I=[];for(let re=0;re<t;re++)q[re]=0,ie[re]=0,I[re]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:q,enabledAttributes:ie,attributeDivisors:I,object:O,attributes:{},index:null}}function E(O,q,ie,I){const re=a.attributes,te=q.attributes;let K=0;const le=ie.getAttributes();for(const W in le)if(le[W].location>=0){const Z=re[W];let b=te[W];if(b===void 0&&(W==="instanceMatrix"&&O.instanceMatrix&&(b=O.instanceMatrix),W==="instanceColor"&&O.instanceColor&&(b=O.instanceColor)),Z===void 0||Z.attribute!==b||b&&Z.data!==b.data)return!0;K++}return a.attributesNum!==K||a.index!==I}function A(O,q,ie,I){const re={},te=q.attributes;let K=0;const le=ie.getAttributes();for(const W in le)if(le[W].location>=0){let Z=te[W];Z===void 0&&(W==="instanceMatrix"&&O.instanceMatrix&&(Z=O.instanceMatrix),W==="instanceColor"&&O.instanceColor&&(Z=O.instanceColor));const b={};b.attribute=Z,Z&&Z.data&&(b.data=Z.data),re[W]=b,K++}a.attributes=re,a.attributesNum=K,a.index=I}function y(){const O=a.newAttributes;for(let q=0,ie=O.length;q<ie;q++)O[q]=0}function p(O){f(O,0)}function f(O,q){const ie=a.newAttributes,I=a.enabledAttributes,re=a.attributeDivisors;ie[O]=1,I[O]===0&&(e.enableVertexAttribArray(O),I[O]=1),re[O]!==q&&(e.vertexAttribDivisor(O,q),re[O]=q)}function v(){const O=a.newAttributes,q=a.enabledAttributes;for(let ie=0,I=q.length;ie<I;ie++)q[ie]!==O[ie]&&(e.disableVertexAttribArray(ie),q[ie]=0)}function D(O,q,ie,I,re,te,K){K===!0?e.vertexAttribIPointer(O,q,ie,re,te):e.vertexAttribPointer(O,q,ie,I,re,te)}function R(O,q,ie,I){y();const re=I.attributes,te=ie.getAttributes(),K=q.defaultAttributeValues;for(const le in te){const W=te[le];if(W.location>=0){let de=re[le];if(de===void 0&&(le==="instanceMatrix"&&O.instanceMatrix&&(de=O.instanceMatrix),le==="instanceColor"&&O.instanceColor&&(de=O.instanceColor)),de!==void 0){const Z=de.normalized,b=de.itemSize,F=n.get(de);if(F===void 0)continue;const M=F.buffer,V=F.type,j=F.bytesPerElement,ee=V===e.INT||V===e.UNSIGNED_INT||de.gpuType===Jr;if(de.isInterleavedBufferAttribute){const se=de.data,Pe=se.isInterleavedBuffer===!0?se.stride:se.itemSize,Ce=de.offset;if(se.isInstancedInterleavedBuffer||se.isInstancedBufferAttribute){for(let be=0;be<W.locationSize;be++)f(W.location+be,se.meshPerAttribute);O.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let be=0;be<W.locationSize;be++)p(W.location+be);e.bindBuffer(e.ARRAY_BUFFER,M);for(let be=0;be<W.locationSize;be++)D(W.location+be,b/W.locationSize,V,Z,Pe*j,(Ce+b/W.locationSize*be)*j,ee)}else{if(de.isInstancedBufferAttribute){for(let se=0;se<W.locationSize;se++)f(W.location+se,de.meshPerAttribute);O.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let se=0;se<W.locationSize;se++)p(W.location+se);e.bindBuffer(e.ARRAY_BUFFER,M);for(let se=0;se<W.locationSize;se++)D(W.location+se,b/W.locationSize,V,Z,b*j,b/W.locationSize*se*j,ee)}}else if(K!==void 0){const Z=K[le];if(Z!==void 0)switch(Z.length){case 2:e.vertexAttrib2fv(W.location,Z);break;case 3:e.vertexAttrib3fv(W.location,Z);break;case 4:e.vertexAttrib4fv(W.location,Z);break;default:e.vertexAttrib1fv(W.location,Z)}}}}v()}function l(){B();for(const O in i){const q=i[O];for(const ie in q){const I=q[ie];for(const re in I){const te=I[re];for(const K in te)w(te[K].object),delete te[K];delete I[re]}}delete i[O]}}function d(O){if(i[O.id]===void 0)return;const q=i[O.id];for(const ie in q){const I=q[ie];for(const re in I){const te=I[re];for(const K in te)w(te[K].object),delete te[K];delete I[re]}}delete i[O.id]}function r(O){for(const q in i){const ie=i[q];for(const I in ie){const re=ie[I];if(re[O.id]===void 0)continue;const te=re[O.id];for(const K in te)w(te[K].object),delete te[K];delete re[O.id]}}}function h(O){for(const q in i){const ie=i[q],I=O.isInstancedMesh===!0?O.id:0,re=ie[I];if(re!==void 0){for(const te in re){const K=re[te];for(const le in K)w(K[le].object),delete K[le];delete re[te]}delete ie[I],Object.keys(ie).length===0&&delete i[q]}}}function B(){L(),u=!0,a!==s&&(a=s,m(a.object))}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:S,reset:B,resetDefaultState:L,dispose:l,releaseStatesOfGeometry:d,releaseStatesOfObject:h,releaseStatesOfProgram:r,initAttributes:y,enableAttribute:p,disableUnusedAttributes:v}}function $c(e,n,t){let i;function s(N){i=N}function a(N,m){e.drawArrays(i,N,m),t.update(m,i,1)}function u(N,m,w){w!==0&&(e.drawArraysInstanced(i,N,m,w),t.update(m,i,w))}function S(N,m,w){if(w===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,N,0,m,0,w);let g=0;for(let E=0;E<w;E++)g+=m[E];t.update(g,i,1)}this.setMode=s,this.render=a,this.renderInstances=u,this.renderMultiDraw=S}function Zc(e,n,t,i){let s;function a(){if(s!==void 0)return s;if(n.has("EXT_texture_filter_anisotropic")===!0){const r=n.get("EXT_texture_filter_anisotropic");s=e.getParameter(r.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function u(r){return!(r!==en&&i.convert(r)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function S(r){const h=r===Qt&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(r!==Wt&&r!==jt&&!h&&i.convert(r)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function N(r){if(r==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";r="mediump"}return r==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=t.precision!==void 0?t.precision:"highp";const w=N(m);w!==m&&(it("WebGLRenderer:",m,"not supported, using",w,"instead."),m=w);const C=t.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),g=t.logarithmicDepthBuffer===!0&&C===!1;t.reversedDepthBuffer===!0&&C===!1&&it("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&C===!0&&it("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const E=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),A=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),f=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),D=e.getParameter(e.MAX_VARYING_VECTORS),R=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),l=e.getParameter(e.MAX_SAMPLES),d=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:N,textureFormatReadable:u,textureTypeReadable:S,precision:m,logarithmicDepthBuffer:g,reversedDepthBuffer:C,maxTextures:E,maxVertexTextures:A,maxTextureSize:y,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:v,maxVaryings:D,maxFragmentUniforms:R,maxSamples:l,samples:d}}function Qc(e){const n=this;let t=null,i=0,s=!1,a=!1;const u=new po,S=new Je,N={value:null,needsUpdate:!1};this.uniform=N,this.numPlanes=0,this.numIntersection=0,this.init=function(C,g){const E=C.length!==0||g||i!==0||s;return s=g,i=C.length,E},this.beginShadows=function(){a=!0,w(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(C,g){t=w(C,g,0)},this.setState=function(C,g,E){const A=C.clippingPlanes,y=C.clipIntersection,p=C.clipShadows,f=e.get(C);if(!s||A===null||A.length===0||a&&!p)a?w(null):m();else{const v=a?0:i,D=v*4;let R=f.clippingState||null;N.value=R,R=w(A,g,D,E);for(let l=0;l!==D;++l)R[l]=t[l];f.clippingState=R,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function m(){N.value!==t&&(N.value=t,N.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0}function w(C,g,E,A){const y=C!==null?C.length:0;let p=null;if(y!==0){if(p=N.value,A!==!0||p===null){const f=E+y*4,v=g.matrixWorldInverse;S.getNormalMatrix(v),(p===null||p.length<f)&&(p=new Float32Array(f));for(let D=0,R=E;D!==y;++D,R+=4)u.copy(C[D]).applyMatrix4(v,S),u.normal.toArray(p,R),p[R+3]=u.constant}N.value=p,N.needsUpdate=!0}return n.numPlanes=y,n.numIntersection=0,p}}class xi extends zt{constructor(n=1,t={}){super(n,n,t),this.isWebGLCubeRenderTarget=!0;const i={width:n,height:n,depth:1},s=[i,i,i,i,i,i];this.texture=new Zr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(n,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new En(5,5,5),a=new gn({name:"CubemapFromEquirect",uniforms:ui(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:wt,blending:_n});a.uniforms.tEquirect.value=t;const u=new Ft(s,a),S=t.minFilter;return t.minFilter===an&&(t.minFilter=Ot),new pi(1,10,this).update(n,u),t.minFilter=S,u.geometry.dispose(),u.material.dispose(),this}clear(n,t=!0,i=!0,s=!0){const a=n.getRenderTarget();for(let u=0;u<6;u++)n.setRenderTarget(this,u),n.clear(t,i,s);n.setRenderTarget(a)}}const pr=256,Jc=3,jc=20,pa=256,ha=16,ef=3,tf=new ze,nf=new lt;class Kn{constructor(n){this._renderer=n,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new pi(1,10,null),this._boxMesh=new Ft(new En(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(n,t=0,i=.1,s=100,a={}){const{size:u=256,position:S=tf}=a,N=this._renderer;this._setSize(u);const m=this._allocateTarget(),w=this._getSourceTarget(!0);t>0&&(w.texture.mipmapsAutoUpdate=!1);const C=N.autoClear,g=N.autoClearColor,E=N.autoClearDepth,A=N.autoClearStencil,y=n.background;N.autoClear=!0,N.autoClearColor=!0,N.autoClearDepth=!0,N.autoClearStencil=!0,y===null&&(n.background=N.getClearColor(nf));const p=new pi(i,s,w);return p.position.copy(S),p.update(N,n),N.autoClear=C,N.autoClearColor=g,N.autoClearDepth=E,N.autoClearStencil=A,n.background=y,t>0&&(w.texture.mipmapsAutoUpdate=!0,this._blur(m,t)),this._applyPMREM(m),m}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_r(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mr(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(n,t){return t>0?1-Math.sqrt(1-n/t):0}_setSize(n){this._cubeSize=Math.max(pr,Oo(n))}_fromTexture(n,t){n.mapping===Yn||n.mapping===Nn?this._setSize(n.image.length===0?pr:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(n),this._applyPMREM(i),i}_allocateTarget(){const n=this._cubeSize,t=hr(n,!1,!1),i=Math.log2(n)-Jc;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:n>>s,height:n>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(n=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||n&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=hr(t,!0,n)),this._sourceTarget}_compileMaterial(n){this._boxMesh.material=n,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(n,t,i){const s=this._boxMesh,a=this._cubeCamera;s.material=i,a.renderTarget=n,a.activeMipmapLevel=t;const u=n.width>>t;n.viewport.set(0,0,u,u),a.update(this._renderer,s),n.viewport.set(0,0,n.width,n.height)}_textureToCubemap(n){let t;n.mapping===Yn||n.mapping===Nn?(this._cubemapMaterial===null&&(this._cubemapMaterial=_r()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=mr()),t=this._equirectMaterial),t.uniforms.envMap.value=n,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(n){this._ggxMaterial===null&&(this._ggxMaterial=rf(),this._integrationMaterial=af());const t=this._cubeSize,i=n.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/ha);for(let u=0;u<=i;u++){const S=Kn.lodToRoughness(u,i);if(u>i-ef)a.roughness.value=S,this._renderCube(n,u,this._integrationMaterial);else{const N=S>0?Math.log2(t)+.5*Math.log2(6/(pa*Math.pow(S,4)))+.5:0;s.roughness.value=S,s.lodBias.value=N,this._renderCube(n,u,this._ggxMaterial)}}}_blur(n,t){this._blurMaterial===null&&(this._blurMaterial=of());const i=this._blurMaterial,s=i.uniforms,a=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=a.texture,this._renderCube(n,0,i),s.envMap.value=n.texture,this._renderCube(a,0,i)}}function hr(e,n,t){return new xi(e,{minFilter:an,generateMipmaps:n,type:Qt,colorSpace:la,depthBuffer:t})}function yn(e,n,t){return new gn({name:e,uniforms:n,vertexShader:$e.cube_vert,fragmentShader:t,side:wt,blending:_n,depthTest:!1,depthWrite:!1})}function rf(){return yn("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function af(){return yn("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ha}},`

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
	`)}function of(){return yn("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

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
	`)}function mr(){return yn("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function _r(){return yn("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function sf(e){let n=new WeakMap,t=new WeakMap,i=null;function s(g,E=!1){return g==null?null:E?u(g):a(g)}function a(g){if(g&&g.isTexture){const E=g.mapping;if(E===ri||E===ai)if(n.has(g)){const A=n.get(g).texture;return S(A,g.mapping)}else{const A=g.image;if(A&&A.height>0){const y=new xi(A.height);return y.fromEquirectangularTexture(e,g),n.set(g,y),g.addEventListener("dispose",m),S(y.texture,g.mapping)}else return null}}return g}function u(g){if(g&&g.isTexture&&g.isPMREMTexture!==!0){const E=g.mapping,A=E===ri||E===ai,y=E===Yn||E===Nn;if(A||y){let p=t.get(g);const f=p!==void 0?p.texture.pmremVersion:0;if(g.isRenderTargetTexture&&g.pmremVersion!==f)return i===null&&(i=new Kn(e)),p=A?i.fromEquirectangular(g,p):i.fromCubemap(g,p),p.texture.pmremVersion=g.pmremVersion,t.set(g,p),p.texture;if(p!==void 0)return p.texture;{const v=g.image;return A&&v&&v.height>0||y&&v&&N(v)?(i===null&&(i=new Kn(e)),p=A?i.fromEquirectangular(g):i.fromCubemap(g),p.texture.pmremVersion=g.pmremVersion,t.set(g,p),g.addEventListener("dispose",w),p.texture):null}}}return g}function S(g,E){return E===ri?g.mapping=Yn:E===ai&&(g.mapping=Nn),g}function N(g){let E=0;const A=6;for(let y=0;y<A;y++)g[y]!==void 0&&E++;return E===A}function m(g){const E=g.target;E.removeEventListener("dispose",m);const A=n.get(E);A!==void 0&&(n.delete(E),A.dispose())}function w(g){const E=g.target;E.removeEventListener("dispose",w);const A=t.get(E);A!==void 0&&(t.delete(E),A.dispose())}function C(){n=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:C}}function lf(e){const n={};function t(i){if(n[i]!==void 0)return n[i];const s=e.getExtension(i);return n[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&uo("WebGLRenderer: "+i+" extension not supported."),s}}}function cf(e,n,t,i){const s={},a=new WeakMap,u=new FinalizationRegistry(A=>delete s[A]);function S(A){N(A.target)}function N(A){A.index!==null&&n.remove(A.index);for(const p in A.attributes)n.remove(A.attributes[p]);A.removeEventListener("dispose",S),delete s[A.id],u.unregister(A);const y=a.get(A);y&&(n.remove(y),a.delete(A)),i.releaseStatesOfGeometry(A),A.isInstancedBufferGeometry===!0&&delete A._maxInstanceCount,t.memory.geometries--}function m(A,y){return s[y.id]!==void 0||(y.addEventListener("dispose",S),s[y.id]=new WeakRef(y),u.register(y,y.id,y),t.memory.geometries++),y}function w(A){const y=A.attributes;for(const p in y)n.update(y[p],e.ARRAY_BUFFER)}function C(A){const y=A.index,p=A.attributes.position;let f=0;if(p===void 0)return;const v=y!==null?y.array.length:p.array.length/3-1,D=p.count>=65535?Io:No,R=new D(Math.ceil(v/3)*6,1),l=R.array;if(y!==null){const r=y.array;f=y.version;for(let h=0,B=0;h<v;h+=3){const L=r[h+0],O=r[h+1],q=r[h+2];l[B++]=L,l[B++]=O,l[B++]=O,l[B++]=q,l[B++]=q,l[B++]=L}}else{f=p.version;for(let r=0,h=0;r<v;r+=3){const B=r+0,L=r+1,O=r+2;l[h++]=B,l[h++]=L,l[h++]=L,l[h++]=O,l[h++]=O,l[h++]=B}}R.version=f;const d=a.get(A);d&&n.remove(d),a.set(A,R)}function g(A){const y=a.get(A);if(y){const p=A.index;p!==null&&y.version<p.version&&C(A)}else C(A);return a.get(A)}function E(){for(const A in s){const y=s[A].deref();y!==void 0&&N(y)}}return{get:m,update:w,getWireframeAttribute:g,dispose:E}}function ff(e,n,t){let i;function s(C){i=C}let a,u;function S(C){a=C.type,u=C.bytesPerElement}function N(C,g){e.drawElements(i,g,a,C*u),t.update(g,i,1)}function m(C,g,E){E!==0&&(e.drawElementsInstanced(i,g,a,C*u,E),t.update(g,i,E))}function w(C,g,E){if(E===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,g,0,a,C,0,E);let y=0;for(let p=0;p<E;p++)y+=g[p];t.update(y,i,1)}this.setMode=s,this.setIndex=S,this.render=N,this.renderInstances=m,this.renderMultiDraw=w}function df(e){const n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,u,S){switch(t.calls++,u){case e.TRIANGLES:t.triangles+=S*(a/3);break;case e.LINES:t.lines+=S*(a/2);break;case e.LINE_STRIP:t.lines+=S*(a-1);break;case e.LINE_LOOP:t.lines+=S*a;break;case e.POINTS:t.points+=S*a;break;default:ct("WebGLInfo: Unknown draw mode:",u);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:s,update:i}}function uf(e,n,t){const i=new WeakMap,s=new Pt;function a(u,S,N){const m=u.morphTargetInfluences,w=S.morphAttributes.position||S.morphAttributes.normal||S.morphAttributes.color,C=w!==void 0?w.length:0;let g=i.get(S);if(g===void 0||g.count!==C){let B=function(){r.dispose(),i.delete(S),S.removeEventListener("dispose",B)};g!==void 0&&g.texture.dispose();const E=S.morphAttributes.position!==void 0,A=S.morphAttributes.normal!==void 0,y=S.morphAttributes.color!==void 0,p=S.morphAttributes.position||[],f=S.morphAttributes.normal||[],v=S.morphAttributes.color||[];let D=0;E===!0&&(D=1),A===!0&&(D=2),y===!0&&(D=3);let R=S.attributes.position.count*D,l=1;R>n.maxTextureSize&&(l=Math.ceil(R/n.maxTextureSize),R=n.maxTextureSize);const d=new Float32Array(R*l*4*C),r=new jr(d,R,l,C);r.type=jt,r.needsUpdate=!0;const h=D*4;for(let L=0;L<C;L++){const O=p[L],q=f[L],ie=v[L],I=R*l*4*L;for(let re=0;re<O.count;re++){const te=re*h;E===!0&&(s.fromBufferAttribute(O,re),d[I+te+0]=s.x,d[I+te+1]=s.y,d[I+te+2]=s.z,d[I+te+3]=0),A===!0&&(s.fromBufferAttribute(q,re),d[I+te+4]=s.x,d[I+te+5]=s.y,d[I+te+6]=s.z,d[I+te+7]=0),y===!0&&(s.fromBufferAttribute(ie,re),d[I+te+8]=s.x,d[I+te+9]=s.y,d[I+te+10]=s.z,d[I+te+11]=ie.itemSize===4?s.w:1)}}g={count:C,texture:r,size:new Rt(R,l)},i.set(S,g),S.addEventListener("dispose",B)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)N.getUniforms().setValue(e,"morphTexture",u.morphTexture,t);else{let E=0;for(let y=0;y<m.length;y++)E+=m[y];const A=S.morphTargetsRelative?1:1-E;N.getUniforms().setValue(e,"morphTargetBaseInfluence",A),N.getUniforms().setValue(e,"morphTargetInfluences",m)}N.getUniforms().setValue(e,"morphTargetsTexture",g.texture,t),N.getUniforms().setValue(e,"morphTargetsTextureSize",g.size)}return{update:a}}function pf(e,n,t,i,s){let a=new WeakMap;function u(m){const w=s.render.frame,C=m.geometry,g=n.get(m,C);if(a.get(g)!==w&&(n.update(g),a.set(g,w)),m.isInstancedMesh&&(m.hasEventListener("dispose",N)===!1&&m.addEventListener("dispose",N),a.get(m)!==w&&(t.update(m.instanceMatrix,e.ARRAY_BUFFER),m.instanceColor!==null&&t.update(m.instanceColor,e.ARRAY_BUFFER),a.set(m,w))),m.isSkinnedMesh){const E=m.skeleton;a.get(E)!==w&&(E.update(),a.set(E,w))}return g}function S(){a=new WeakMap}function N(m){const w=m.target;w.removeEventListener("dispose",N),i.releaseStatesOfObject(w),t.remove(w.instanceMatrix),w.instanceColor!==null&&t.remove(w.instanceColor)}return{update:u,dispose:S}}const hf={[sa]:"LINEAR_TONE_MAPPING",[oa]:"REINHARD_TONE_MAPPING",[aa]:"CINEON_TONE_MAPPING",[ra]:"ACES_FILMIC_TONE_MAPPING",[ia]:"AGX_TONE_MAPPING",[na]:"NEUTRAL_TONE_MAPPING",[ta]:"CUSTOM_TONE_MAPPING"};function mf(e,n,t,i,s,a){const u=new zt(n,t,{type:e,depthBuffer:s,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let S=null,N=null,m=null;const w=new Si;w.setAttribute("position",new wi([-1,3,0,-1,-1,0,3,-1,0],3)),w.setAttribute("uv",new wi([0,2,0,0,2,0],2));const C=new ao({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),g=new Ft(w,C),E=new oo(-1,1,1,-1,0,1);let A=null,y=null,p=!1,f,v=null,D=[],R=!1;this.setSize=function(l,d){u.setSize(l,d),S!==null&&S.setSize(l,d),N!==null&&N.setSize(l,d);for(let r=0;r<D.length;r++){const h=D[r];h.setSize&&h.setSize(l,d)}},this.setEffects=function(l){D=l,R=D.length>0&&D[0].isRenderPass===!0;const d=u.width,r=u.height;D.length>0&&S===null&&(S=new zt(d,r,{type:Qt,depthBuffer:!1,stencilBuffer:!1}),N=new zt(d,r,{type:Qt,depthBuffer:!1,stencilBuffer:!1}));const h=s===!0&&D.some(B=>B.needsDepthTexture===!0);h!==(u.depthTexture!==null)&&(h===!0&&m===null&&(m=new Un(d,r),a===!0&&(m.format=sn,m.type=Sn)),u.dispose(),u.depthTexture=h?m:null,u.resolveDepthBuffer=h,u.storeMultisampledDepthBuffer=h);for(let B=0;B<D.length;B++){const L=D[B];L.setSize&&L.setSize(d,r),h&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(m)}},this.begin=function(l,d){if(p||l.toneMapping===$t&&D.length===0)return!1;if(v=d,d!==null){const r=d.width,h=d.height;(u.width!==r||u.height!==h)&&this.setSize(r,h)}return R===!1&&l.setRenderTarget(u),f=l.toneMapping,l.toneMapping=$t,!0},this.hasRenderPass=function(){return R},this.end=function(l,d){l.toneMapping=f,p=!0;let r=u,h=S;for(let B=0;B<D.length;B++){const L=D[B];L.enabled!==!1&&(L.render(l,h,r,d),L.needsSwap!==!1&&(r=h,h=h===S?N:S))}if(A!==l.outputColorSpace||y!==l.toneMapping){A=l.outputColorSpace,y=l.toneMapping,C.defines={},pt.getTransfer(A)===st&&(C.defines.SRGB_TRANSFER="");const B=hf[y];B&&(C.defines[B]=""),C.needsUpdate=!0}C.uniforms.tDiffuse.value=r.texture,l.setRenderTarget(v),l.render(g,E),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){u.dispose(),S!==null&&S.dispose(),N!==null&&N.dispose(),w.dispose(),C.dispose()}}const ma=new ko,_a=new Un(1,1),ga=new Wr(1),va=new jr,Sa=new Vo,Ea=new Zr,gr=[],vr=[],Sr=new Float32Array(16),Er=new Float32Array(9),Mr=new Float32Array(4);function Mn(e,n,t){const i=e[0];if(i<=0||i>0)return e;const s=n*t;let a=gr[s];if(a===void 0&&(a=new Float32Array(s),gr[s]=a),n!==0){i.toArray(a,0);for(let u=1,S=0;u!==n;++u)S+=t,e[u].toArray(a,S)}return a}function vt(e,n){if(e.length!==n.length)return!1;for(let t=0,i=e.length;t<i;t++)if(e[t]!==n[t])return!1;return!0}function St(e,n){for(let t=0,i=n.length;t<i;t++)e[t]=n[t]}function $n(e,n){let t=vr[n];t===void 0&&(t=new Int32Array(n),vr[n]=t);for(let i=0;i!==n;++i)t[i]=e.allocateTextureUnit();return t}function _f(e,n){const t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function gf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(vt(t,n))return;e.uniform2fv(this.addr,n),St(t,n)}}function vf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(vt(t,n))return;e.uniform3fv(this.addr,n),St(t,n)}}function Sf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(vt(t,n))return;e.uniform4fv(this.addr,n),St(t,n)}}function Ef(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(vt(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),St(t,n)}else{if(vt(t,i))return;Mr.set(i),e.uniformMatrix2fv(this.addr,!1,Mr),St(t,i)}}function Mf(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(vt(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),St(t,n)}else{if(vt(t,i))return;Er.set(i),e.uniformMatrix3fv(this.addr,!1,Er),St(t,i)}}function xf(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(vt(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),St(t,n)}else{if(vt(t,i))return;Sr.set(i),e.uniformMatrix4fv(this.addr,!1,Sr),St(t,i)}}function Tf(e,n){const t=this.cache;t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function Af(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(vt(t,n))return;e.uniform2iv(this.addr,n),St(t,n)}}function Rf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(vt(t,n))return;e.uniform3iv(this.addr,n),St(t,n)}}function bf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(vt(t,n))return;e.uniform4iv(this.addr,n),St(t,n)}}function Cf(e,n){const t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function Pf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(vt(t,n))return;e.uniform2uiv(this.addr,n),St(t,n)}}function Lf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(vt(t,n))return;e.uniform3uiv(this.addr,n),St(t,n)}}function wf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(vt(t,n))return;e.uniform4uiv(this.addr,n),St(t,n)}}function Zn(e){return e.version===0&&(e.compareFunction=kr,e.needsUpdate=!0),e}function Df(e,n,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let a;this.type===e.SAMPLER_2D_SHADOW?a=Zn(_a):a=ma,t.setTexture2D(n||a,s)}function Uf(e,n,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(n||Sa,s)}function If(e,n,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let a;this.type===e.SAMPLER_CUBE_SHADOW?a=Zn(ga):a=Ea,t.setTextureCube(n||a,s)}function Nf(e,n,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(n||va,s)}function yf(e){switch(e){case 5126:return _f;case 35664:return gf;case 35665:return vf;case 35666:return Sf;case 35674:return Ef;case 35675:return Mf;case 35676:return xf;case 5124:case 35670:return Tf;case 35667:case 35671:return Af;case 35668:case 35672:return Rf;case 35669:case 35673:return bf;case 5125:return Cf;case 36294:return Pf;case 36295:return Lf;case 36296:return wf;case 35678:case 36198:case 36298:case 36306:case 35682:return Df;case 35679:case 36299:case 36307:return Uf;case 35680:case 36300:case 36308:case 36293:return If;case 36289:case 36303:case 36311:case 36292:return Nf}}function Of(e,n){e.uniform1fv(this.addr,n)}function Ff(e,n){const t=Mn(n,this.size,2);e.uniform2fv(this.addr,t)}function Bf(e,n){const t=Mn(n,this.size,3);e.uniform3fv(this.addr,t)}function Gf(e,n){const t=Mn(n,this.size,4);e.uniform4fv(this.addr,t)}function Hf(e,n){const t=Mn(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function Vf(e,n){const t=Mn(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function kf(e,n){const t=Mn(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function Wf(e,n){e.uniform1iv(this.addr,n)}function zf(e,n){e.uniform2iv(this.addr,n)}function Xf(e,n){e.uniform3iv(this.addr,n)}function qf(e,n){e.uniform4iv(this.addr,n)}function Yf(e,n){e.uniform1uiv(this.addr,n)}function Kf(e,n){e.uniform2uiv(this.addr,n)}function $f(e,n){e.uniform3uiv(this.addr,n)}function Zf(e,n){e.uniform4uiv(this.addr,n)}function Qf(e,n,t){const i=this.cache,s=n.length,a=$n(t,s);vt(i,a)||(e.uniform1iv(this.addr,a),St(i,a));let u;this.type===e.SAMPLER_2D_SHADOW?u=Zn(_a):u=ma;for(let S=0;S!==s;++S)t.setTexture2D(n[S]||u,a[S])}function Jf(e,n,t){const i=this.cache,s=n.length,a=$n(t,s);vt(i,a)||(e.uniform1iv(this.addr,a),St(i,a));for(let u=0;u!==s;++u)t.setTexture3D(n[u]||Sa,a[u])}function jf(e,n,t){const i=this.cache,s=n.length,a=$n(t,s);vt(i,a)||(e.uniform1iv(this.addr,a),St(i,a));let u;this.type===e.SAMPLER_CUBE_SHADOW?u=Zn(ga):u=Ea;for(let S=0;S!==s;++S)t.setTextureCube(n[S]||u,a[S])}function ed(e,n,t){const i=this.cache,s=n.length,a=$n(t,s);vt(i,a)||(e.uniform1iv(this.addr,a),St(i,a));for(let u=0;u!==s;++u)t.setTexture2DArray(n[u]||va,a[u])}function td(e){switch(e){case 5126:return Of;case 35664:return Ff;case 35665:return Bf;case 35666:return Gf;case 35674:return Hf;case 35675:return Vf;case 35676:return kf;case 5124:case 35670:return Wf;case 35667:case 35671:return zf;case 35668:case 35672:return Xf;case 35669:case 35673:return qf;case 5125:return Yf;case 36294:return Kf;case 36295:return $f;case 36296:return Zf;case 35678:case 36198:case 36298:case 36306:case 35682:return Qf;case 35679:case 36299:case 36307:return Jf;case 35680:case 36300:case 36308:case 36293:return jf;case 36289:case 36303:case 36311:case 36292:return ed}}class nd{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.setValue=yf(t.type)}}class id{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=td(t.type)}}class rd{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,i){const s=this.seq;for(let a=0,u=s.length;a!==u;++a){const S=s[a];S.setValue(n,t[S.id],i)}}}const oi=/(\w+)(\])?(\[|\.)?/g;function xr(e,n){e.seq.push(n),e.map[n.id]=n}function ad(e,n,t){const i=e.name,s=i.length;for(oi.lastIndex=0;;){const a=oi.exec(i),u=oi.lastIndex;let S=a[1];const N=a[2]==="]",m=a[3];if(N&&(S=S|0),m===void 0||m==="["&&u+2===s){xr(t,m===void 0?new nd(S,e,n):new id(S,e,n));break}else{let C=t.map[S];C===void 0&&(C=new rd(S),xr(t,C)),t=C}}}class Xn{constructor(n,t){this.seq=[],this.map={};const i=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let u=0;u<i;++u){const S=n.getActiveUniform(t,u),N=n.getUniformLocation(t,S.name);ad(S,N,this)}const s=[],a=[];for(const u of this.seq)u.type===n.SAMPLER_2D_SHADOW||u.type===n.SAMPLER_CUBE_SHADOW||u.type===n.SAMPLER_2D_ARRAY_SHADOW?s.push(u):a.push(u);s.length>0&&(this.seq=s.concat(a))}setValue(n,t,i,s){const a=this.map[t];a!==void 0&&a.setValue(n,i,s)}setOptional(n,t,i){const s=t[i];s!==void 0&&this.setValue(n,i,s)}static upload(n,t,i,s){for(let a=0,u=t.length;a!==u;++a){const S=t[a],N=i[S.id];N.needsUpdate!==!1&&S.setValue(n,N.value,s)}}static seqWithValue(n,t){const i=[];for(let s=0,a=n.length;s!==a;++s){const u=n[s];u.id in t&&i.push(u)}return i}}function Tr(e,n,t){const i=e.createShader(n);return e.shaderSource(i,t),e.compileShader(i),i}const od=37297;let sd=0;function ld(e,n){const t=e.split(`
`),i=[],s=Math.max(n-6,0),a=Math.min(n+6,t.length);for(let u=s;u<a;u++){const S=u+1;i.push(`${S===n?">":" "} ${S}: ${t[u]}`)}return i.join(`
`)}const Ar=new Je;function cd(e){pt._getMatrix(Ar,pt.workingColorSpace,e);const n=`mat3( ${Ar.elements.map(t=>t.toFixed(4))} )`;switch(pt.getTransfer(e)){case ea:return[n,"LinearTransferOETF"];case st:return[n,"sRGBTransferOETF"];default:return it("WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function Rr(e,n,t){const i=e.getShaderParameter(n,e.COMPILE_STATUS),a=(e.getShaderInfoLog(n)||"").trim();if(i&&a==="")return"";const u=/ERROR: 0:(\d+)/.exec(a);if(u){const S=parseInt(u[1]);return t.toUpperCase()+`

`+a+`

`+ld(e.getShaderSource(n),S)}else return a}function fd(e,n){const t=cd(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const dd={[sa]:"Linear",[oa]:"Reinhard",[aa]:"Cineon",[ra]:"ACESFilmic",[ia]:"AgX",[na]:"Neutral",[ta]:"Custom"};function ud(e,n){const t=dd[n];return t===void 0?(it("WebGLProgram: Unsupported toneMapping:",n),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Hn=new ze;function pd(){pt.getLuminanceCoefficients(Hn);const e=Hn.x.toFixed(4),n=Hn.y.toFixed(4),t=Hn.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function hd(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wn).join(`
`)}function md(e){const n=[];for(const t in e){const i=e[t];i!==!1&&n.push("#define "+t+" "+i)}return n.join(`
`)}function _d(e,n){const t={},i=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const a=e.getActiveAttrib(n,s),u=a.name;let S=1;a.type===e.FLOAT_MAT2&&(S=2),a.type===e.FLOAT_MAT3&&(S=3),a.type===e.FLOAT_MAT4&&(S=4),t[u]={type:a.type,location:e.getAttribLocation(n,u),locationSize:S}}return t}function wn(e){return e!==""}function br(e,n){const t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,n.numSunLights).replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,n.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,n.numLightProbeGrids)}function Cr(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const gd=/^[ \t]*#include +<([\w\d./]+)>/gm;function gi(e){return e.replace(gd,vd)}function vd(e,n){const t=$e[n];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+n+">");return gi(t)}const Sd=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pr(e){return e.replace(Sd,Ed)}function Ed(e,n,t,i){let s="";for(let a=parseInt(n);a<parseInt(t);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function Lr(e){let n=`precision ${e.precision} float;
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
#define LOW_PRECISION`),n}const Md={[Vn]:"SHADOWMAP_TYPE_PCF",[Ln]:"SHADOWMAP_TYPE_VSM"};function xd(e){return Md[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Td={[Nn]:"ENVMAP_MODE_REFRACTION"};function Ad(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":Td[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Rd={[Ho]:"ENVMAP_BLENDING_MULTIPLY",[Go]:"ENVMAP_BLENDING_MIX",[Bo]:"ENVMAP_BLENDING_ADD"};function bd(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":Rd[e.combine]||"ENVMAP_BLENDING_NONE"}function Cd(e,n,t,i){const s=e.getContext(),a=t.defines;let u=t.vertexShader,S=t.fragmentShader;const N=xd(t),m=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",w=Ad(t),C=bd(t),g=hd(t),E=md(a),A=s.createProgram();let y,p,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(wn).join(`
`),y.length>0&&(y+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(wn).join(`
`),p.length>0&&(p+=`
`)):(y=[Lr(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+w:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+N:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wn).join(`
`),p=[Lr(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+m:"",t.envMap?"#define "+w:"",t.envMap?"#define "+C:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+N:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==$t?"#define TONE_MAPPING":"",t.toneMapping!==$t?$e.tonemapping_pars_fragment:"",t.toneMapping!==$t?ud("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,fd("linearToOutputTexel",t.outputColorSpace),pd(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(wn).join(`
`)),u=gi(u),u=br(u,t),u=Cr(u,t),S=gi(S),S=br(S,t),S=Cr(S,t),u=Pr(u),S=Pr(S),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,y=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",t.glslVersion===ur?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ur?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const v=f+y+u,D=f+p+S,R=Tr(s,s.VERTEX_SHADER,v),l=Tr(s,s.FRAGMENT_SHADER,D);s.attachShader(A,R),s.attachShader(A,l),t.index0AttributeName!==void 0?s.bindAttribLocation(A,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(A,0,"position"),s.linkProgram(A);function d(L){if(e.debug.checkShaderErrors){const O=s.getProgramInfoLog(A)||"",q=s.getShaderInfoLog(R)||"",ie=s.getShaderInfoLog(l)||"",I=O.trim(),re=q.trim(),te=ie.trim();let K=!0,le=!0;if(s.getProgramParameter(A,s.LINK_STATUS)===!1)if(K=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(s,A,R,l);else{const W=Rr(s,R,"vertex"),de=Rr(s,l,"fragment");ct("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(A,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+I+`
`+W+`
`+de)}else I!==""?it("WebGLProgram: Program Info Log:",I):(re===""||te==="")&&(le=!1);le&&(L.diagnostics={runnable:K,programLog:I,vertexShader:{log:re,prefix:y},fragmentShader:{log:te,prefix:p}})}s.deleteShader(R),s.deleteShader(l),r=new Xn(s,A),h=_d(s,A)}let r;this.getUniforms=function(){return r===void 0&&d(this),r};let h;this.getAttributes=function(){return h===void 0&&d(this),h};let B=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=s.getProgramParameter(A,od)),B},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(A),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=sd++,this.cacheKey=n,this.usedTimes=1,this.program=A,this.vertexShader=R,this.fragmentShader=l,this}let Pd=0;class Ld{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n,t,i){const s=this._getShaderCacheForMaterial(n);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(n){const t=this.materialCache.get(n);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(n),this}getVertexShaderStage(n){return this._getShaderStage(n.vertexShader)}getFragmentShaderStage(n){return this._getShaderStage(n.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const t=this.materialCache;let i=t.get(n);return i===void 0&&(i=new Set,t.set(n,i)),i}_getShaderStage(n){const t=this.shaderCache;let i=t.get(n);return i===void 0&&(i=new wd(n),t.set(n,i)),i}}class wd{constructor(n){this.id=Pd++,this.code=n,this.usedTimes=0}}function Dd(e){return e===vn||e===hi||e===mi}function Ud(e,n,t,i,s,a){const u=new yo,S=new Ld,N=new Set,m=[],w=new Map,C=i.logarithmicDepthBuffer,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(r){return N.add(r),r===0?"uv":`uv${r}`}function A(r,h,B,L,O,q){const ie=L.fog,I=O.geometry,re=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?L.environment:null,te=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,K=n.get(r.envMap||re,te),le=g[r.type];let W=i.precision;r.precision!==null&&(W=i.getMaxPrecision(r.precision),W!==r.precision&&it("WebGLProgram.getParameters:",r.precision,"not supported, using",W,"instead."));const de=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,Z=de!==void 0?de.length:0;let b=0;I.morphAttributes.position!==void 0&&(b=1),I.morphAttributes.normal!==void 0&&(b=2),I.morphAttributes.color!==void 0&&(b=3);let F,M,V,j;if(le){const Te=kt[le];F=Te.vertexShader,M=Te.fragmentShader}else{F=r.vertexShader,M=r.fragmentShader;const Te=S.getVertexShaderStage(r),tt=S.getFragmentShaderStage(r);S.update(r,Te,tt),V=Te.id,j=tt.id}const ee=e.getRenderTarget(),se=e.state.buffers.depth.getReversed(),Pe=O.isInstancedMesh===!0,Ce=O.isBatchedMesh===!0,be=!!r.map,Xe=!!r.matcap,Ge=!!K,Ie=Ge&&K.isPMREMTexture===!0,Ke=!!r.aoMap,qe=!!r.lightMap,ft=!!r.bumpMap&&r.wireframe===!1,et=!!r.normalMap,J=!!r.displacementMap,ae=!!r.emissiveMap,pe=!!r.metalnessMap,Ee=!!r.roughnessMap,ve=r.anisotropy>0,T=r.clearcoat>0,He=r.diffuseRoughness>0,me=r.dispersion>0,Oe=r.retroreflectivity>0,oe=r.iridescence>0,ke=r.sheen>0,Ne=r.transmission>0,Ve=ve&&!!r.anisotropyMap,_=T&&!!r.clearcoatMap,o=T&&!!r.clearcoatNormalMap,G=T&&!!r.clearcoatRoughnessMap,fe=He&&!!r.diffuseRoughnessMap,ne=oe&&!!r.iridescenceMap,ge=oe&&!!r.iridescenceThicknessMap,Se=ke&&!!r.sheenColorMap,$=ke&&!!r.sheenRoughnessMap,P=!!r.specularMap,Q=!!r.specularColorMap,x=!!r.specularIntensityMap,Y=Ne&&!!r.transmissionMap,z=Ne&&!!r.thicknessMap,he=!!r.gradientMap,ue=!!r.alphaMap,_e=r.alphaTest>0,we=!!r.alphaHash,Fe=!!r.extensions;let ce=$t;r.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(ce=e.toneMapping);const Be=Ie?K.isCompressedCubeTexture?K.image[0].mipmaps:K.mipmaps:null,We={shaderID:le,shaderType:r.type,shaderName:r.name,vertexShader:F,fragmentShader:M,defines:r.defines,customVertexShaderID:V,customFragmentShaderID:j,isRawShaderMaterial:r.isRawShaderMaterial===!0,glslVersion:r.glslVersion,precision:W,batching:Ce,batchingColor:Ce&&O._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&O.instanceColor!==null,instancingMorph:Pe&&O.morphTexture!==null,outputColorSpace:ee===null?e.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:pt.workingColorSpace,alphaToCoverage:!!r.alphaToCoverage,map:be,matcap:Xe,envMap:Ge,envMapMode:Ge&&K.mapping,envMapPMREM:Ie,envMapMaxLod:Ie?Be.length-1:null,envMapSize:Ie?Be[0].width:null,aoMap:Ke,lightMap:qe,bumpMap:ft,normalMap:et,displacementMap:J,emissiveMap:ae,normalMapObjectSpace:et&&r.normalMapType===Ro,normalMapTangentSpace:et&&r.normalMapType===Ni,packedNormalMap:et&&r.normalMapType===Ni&&Dd(r.normalMap.format),metalnessMap:pe,roughnessMap:Ee,anisotropy:ve,anisotropyMap:Ve,clearcoat:T,clearcoatMap:_,clearcoatNormalMap:o,clearcoatRoughnessMap:G,diffuseRoughness:He,diffuseRoughnessMap:fe,dispersion:me,retroreflection:Oe,iridescence:oe,iridescenceMap:ne,iridescenceThicknessMap:ge,sheen:ke,sheenColorMap:Se,sheenRoughnessMap:$,specularMap:P,specularColorMap:Q,specularIntensityMap:x,transmission:Ne,transmissionMap:Y,thicknessMap:z,gradientMap:he,opaque:r.transparent===!1&&r.blending===Wn&&r.alphaToCoverage===!1,alphaMap:ue,alphaTest:_e,alphaHash:we,combine:r.combine,mapUv:be&&E(r.map.channel),aoMapUv:Ke&&E(r.aoMap.channel),lightMapUv:qe&&E(r.lightMap.channel),bumpMapUv:ft&&E(r.bumpMap.channel),normalMapUv:et&&E(r.normalMap.channel),displacementMapUv:J&&E(r.displacementMap.channel),emissiveMapUv:ae&&E(r.emissiveMap.channel),metalnessMapUv:pe&&E(r.metalnessMap.channel),roughnessMapUv:Ee&&E(r.roughnessMap.channel),anisotropyMapUv:Ve&&E(r.anisotropyMap.channel),clearcoatMapUv:_&&E(r.clearcoatMap.channel),clearcoatNormalMapUv:o&&E(r.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&E(r.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:fe&&E(r.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&E(r.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&E(r.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&E(r.sheenColorMap.channel),sheenRoughnessMapUv:$&&E(r.sheenRoughnessMap.channel),specularMapUv:P&&E(r.specularMap.channel),specularColorMapUv:Q&&E(r.specularColorMap.channel),specularIntensityMapUv:x&&E(r.specularIntensityMap.channel),transmissionMapUv:Y&&E(r.transmissionMap.channel),thicknessMapUv:z&&E(r.thicknessMap.channel),alphaMapUv:ue&&E(r.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(et||ve),vertexNormals:!!I.attributes.normal,vertexColors:r.vertexColors,vertexAlphas:r.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!I.attributes.uv&&(be||ue),fog:!!ie,useFog:r.fog===!0,fogExp2:!!ie&&ie.isFogExp2,flatShading:r.wireframe===!1&&(r.flatShading===!0||I.attributes.normal===void 0&&et===!1&&(r.isMeshLambertMaterial||r.isMeshPhongMaterial||r.isMeshStandardMaterial||r.isMeshPhysicalMaterial)),sizeAttenuation:r.sizeAttenuation===!0,logarithmicDepthBuffer:C,reversedDepthBuffer:se,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:b,numSunLights:h.sun.length,numDirLights:h.directional.length,numPointLights:h.point.length,numSpotLights:h.spot.length,numSpotLightMaps:h.spotLightMap.length,numRectAreaLights:h.rectArea.length,numHemiLights:h.hemi.length,numSunLightShadows:h.sunShadowMap.length,numDirLightShadows:h.directionalShadowMap.length,numPointLightShadows:h.pointShadowMap.length,numSpotLightShadows:h.spotShadowMap.length,numSpotLightShadowsWithMaps:h.numSpotLightShadowsWithMaps,numLightProbes:h.numLightProbes,numLightProbeGrids:q.filter(Te=>Te.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:r.dithering,shadowMapEnabled:e.shadowMap.enabled&&B.length>0,shadowMapType:e.shadowMap.type,toneMapping:ce,decodeVideoTexture:be&&r.map.isVideoTexture===!0&&pt.getTransfer(r.map.colorSpace)===st,decodeVideoTextureEmissive:ae&&r.emissiveMap.isVideoTexture===!0&&pt.getTransfer(r.emissiveMap.colorSpace)===st,premultipliedAlpha:r.premultipliedAlpha,doubleSided:r.side===Kt,flipSided:r.side===wt,useDepthPacking:r.depthPacking>=0,depthPacking:r.depthPacking||0,index0AttributeName:r.index0AttributeName,extensionClipCullDistance:Fe&&r.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Fe&&r.extensions.multiDraw===!0||Ce)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:r.customProgramCacheKey()};return We.vertexUv1s=N.has(1),We.vertexUv2s=N.has(2),We.vertexUv3s=N.has(3),N.clear(),We}function y(r){const h=[];if(r.shaderID?h.push(r.shaderID):(h.push(r.customVertexShaderID),h.push(r.customFragmentShaderID)),r.defines!==void 0)for(const B in r.defines)h.push(B),h.push(r.defines[B]);return r.isRawShaderMaterial===!1&&(p(h,r),f(h,r),h.push(e.outputColorSpace)),h.push(r.customProgramCacheKey),h.join()}function p(r,h){r.push(h.precision),r.push(h.outputColorSpace),r.push(h.envMapMode),r.push(h.envMapPMREM),r.push(h.envMapMaxLod),r.push(h.envMapSize),r.push(h.mapUv),r.push(h.alphaMapUv),r.push(h.lightMapUv),r.push(h.aoMapUv),r.push(h.bumpMapUv),r.push(h.normalMapUv),r.push(h.displacementMapUv),r.push(h.emissiveMapUv),r.push(h.metalnessMapUv),r.push(h.roughnessMapUv),r.push(h.anisotropyMapUv),r.push(h.clearcoatMapUv),r.push(h.clearcoatNormalMapUv),r.push(h.clearcoatRoughnessMapUv),r.push(h.diffuseRoughnessMapUv),r.push(h.iridescenceMapUv),r.push(h.iridescenceThicknessMapUv),r.push(h.sheenColorMapUv),r.push(h.sheenRoughnessMapUv),r.push(h.specularMapUv),r.push(h.specularColorMapUv),r.push(h.specularIntensityMapUv),r.push(h.transmissionMapUv),r.push(h.thicknessMapUv),r.push(h.combine),r.push(h.fogExp2),r.push(h.sizeAttenuation),r.push(h.morphTargetsCount),r.push(h.numSunLights),r.push(h.numDirLights),r.push(h.numPointLights),r.push(h.numSpotLights),r.push(h.numSpotLightMaps),r.push(h.numHemiLights),r.push(h.numRectAreaLights),r.push(h.numSunLightShadows),r.push(h.numDirLightShadows),r.push(h.numPointLightShadows),r.push(h.numSpotLightShadows),r.push(h.numSpotLightShadowsWithMaps),r.push(h.numLightProbes),r.push(h.numLightProbeGrids),r.push(h.shadowMapType),r.push(h.toneMapping),r.push(h.numClippingPlanes),r.push(h.numClipIntersection),r.push(h.depthPacking)}function f(r,h){u.disableAll(),h.instancing&&u.enable(0),h.instancingColor&&u.enable(1),h.instancingMorph&&u.enable(2),h.matcap&&u.enable(3),h.envMap&&u.enable(4),h.normalMapObjectSpace&&u.enable(5),h.normalMapTangentSpace&&u.enable(6),h.clearcoat&&u.enable(7),h.iridescence&&u.enable(8),h.alphaTest&&u.enable(9),h.vertexColors&&u.enable(10),h.vertexAlphas&&u.enable(11),h.vertexUv1s&&u.enable(12),h.vertexUv2s&&u.enable(13),h.vertexUv3s&&u.enable(14),h.vertexTangents&&u.enable(15),h.anisotropy&&u.enable(16),h.alphaHash&&u.enable(17),h.batching&&u.enable(18),h.dispersion&&u.enable(19),h.retroreflection&&u.enable(24),h.diffuseRoughness&&u.enable(25),h.batchingColor&&u.enable(20),h.gradientMap&&u.enable(21),h.packedNormalMap&&u.enable(22),h.vertexNormals&&u.enable(23),r.push(u.mask),u.disableAll(),h.fog&&u.enable(0),h.useFog&&u.enable(1),h.flatShading&&u.enable(2),h.logarithmicDepthBuffer&&u.enable(3),h.reversedDepthBuffer&&u.enable(4),h.skinning&&u.enable(5),h.morphTargets&&u.enable(6),h.morphNormals&&u.enable(7),h.morphColors&&u.enable(8),h.premultipliedAlpha&&u.enable(9),h.shadowMapEnabled&&u.enable(10),h.doubleSided&&u.enable(11),h.flipSided&&u.enable(12),h.useDepthPacking&&u.enable(13),h.dithering&&u.enable(14),h.transmission&&u.enable(15),h.sheen&&u.enable(16),h.opaque&&u.enable(17),h.pointsUvs&&u.enable(18),h.decodeVideoTexture&&u.enable(19),h.decodeVideoTextureEmissive&&u.enable(20),h.alphaToCoverage&&u.enable(21),h.numLightProbeGrids>0&&u.enable(22),h.hasPositionAttribute&&u.enable(23),r.push(u.mask)}function v(r){const h=g[r.type];let B;if(h){const L=kt[h];B=Ao.clone(L.uniforms)}else B=r.uniforms;return B}function D(r,h){let B=w.get(h);return B!==void 0?++B.usedTimes:(B=new Cd(e,h,r,s),m.push(B),w.set(h,B)),B}function R(r){if(--r.usedTimes===0){const h=m.indexOf(r);m[h]=m[m.length-1],m.pop(),w.delete(r.cacheKey),r.destroy()}}function l(r){S.remove(r)}function d(){S.dispose()}return{getParameters:A,getProgramCacheKey:y,getUniforms:v,acquireProgram:D,releaseProgram:R,releaseShaderCache:l,programs:m,dispose:d}}function Id(){let e=new WeakMap;function n(u){return e.has(u)}function t(u){let S=e.get(u);return S===void 0&&(S={},e.set(u,S)),S}function i(u){e.delete(u)}function s(u,S,N){e.get(u)[S]=N}function a(){e=new WeakMap}return{has:n,get:t,remove:i,update:s,dispose:a}}function Nd(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.materialVariant!==n.materialVariant?e.materialVariant-n.materialVariant:e.z!==n.z?e.z-n.z:e.id-n.id}function wr(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function Dr(){const e=[];let n=0;const t=[],i=[],s=[];function a(){n=0,t.length=0,i.length=0,s.length=0}function u(g){let E=0;return g.isInstancedMesh&&(E+=2),g.isSkinnedMesh&&(E+=1),E}function S(g,E,A,y,p,f){let v=e[n];return v===void 0?(v={id:g.id,object:g,geometry:E,material:A,materialVariant:u(g),groupOrder:y,renderOrder:g.renderOrder,z:p,group:f},e[n]=v):(v.id=g.id,v.object=g,v.geometry=E,v.material=A,v.materialVariant=u(g),v.groupOrder=y,v.renderOrder=g.renderOrder,v.z=p,v.group=f),n++,v}function N(g,E,A,y,p,f,v){v.reversedDepth===!0&&(p=-p);const D=S(g,E,A,y,p,f);A.transmission>0?i.push(D):A.transparent===!0?s.push(D):t.push(D)}function m(g,E,A,y,p,f){const v=S(g,E,A,y,p,f);A.transmission>0?i.unshift(v):A.transparent===!0?s.unshift(v):t.unshift(v)}function w(g,E){t.length>1&&t.sort(g||Nd),i.length>1&&i.sort(E||wr),s.length>1&&s.sort(E||wr)}function C(){for(let g=n,E=e.length;g<E;g++){const A=e[g];if(A.id===null)break;A.id=null,A.object=null,A.geometry=null,A.material=null,A.group=null}}return{opaque:t,transmissive:i,transparent:s,init:a,push:N,unshift:m,finish:C,sort:w}}function yd(){let e=new WeakMap;function n(i,s){const a=e.get(i);let u;return a===void 0?(u=new Dr,e.set(i,[u])):s>=a.length?(u=new Dr,a.push(u)):u=a[s],u}function t(){e=new WeakMap}return{get:n,dispose:t}}function Od(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={direction:new ze,color:new lt};break;case"SpotLight":t={position:new ze,direction:new ze,color:new lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ze,color:new lt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ze,skyColor:new lt,groundColor:new lt};break;case"RectAreaLight":t={color:new lt,position:new ze,halfWidth:new ze,halfHeight:new ze};break}return e[n.id]=t,t}}}function Fd(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}let Bd=0;function Gd(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function Hd(e){const n=new Od,t=Fd(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)i.probe.push(new ze);const s=new ze,a=new yt,u=new yt;function S(m){let w=0,C=0,g=0;for(let q=0;q<9;q++)i.probe[q].set(0,0,0);let E=0,A=0,y=0,p=0,f=0,v=0,D=0,R=0,l=0,d=0,r=0,h=0,B=0,L=0;m.sort(Gd);for(let q=0,ie=m.length;q<ie;q++){const I=m[q],re=I.color,te=I.intensity,K=I.distance;let le=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===vn?le=I.shadow.map.texture:le=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)w+=re.r*te,C+=re.g*te,g+=re.b*te;else if(I.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(I.sh.coefficients[W],te);L++}else if(I.isSunLight){const W=n.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const de=I.shadow,Z=t.get(I);Z.shadowIntensity=de.intensity,Z.shadowBias=de.bias,Z.shadowNormalBias=de.normalBias,Z.shadowRadius=de.radius,Z.shadowMapSize.copy(de.mapSize).multiply(de.getFrameExtents()),i.sunShadow[A]=Z,i.sunShadowMap[A]=le;const b=de.getViewportCount();for(let F=0;F<b;F++)i.sunShadowMatrix[y+F]=de.getMatrix(F),i.sunShadowCascade[y+F]=de._cascadeData[F];y+=b,A++}i.sun[E]=W,E++}else if(I.isDirectionalLight){const W=n.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const de=I.shadow,Z=t.get(I);Z.shadowIntensity=de.intensity,Z.shadowBias=de.bias,Z.shadowNormalBias=de.normalBias,Z.shadowRadius=de.radius,Z.shadowMapSize=de.mapSize,i.directionalShadow[p]=Z,i.directionalShadowMap[p]=le,i.directionalShadowMatrix[p]=I.shadow.matrix,l++}i.directional[p]=W,p++}else if(I.isSpotLight){const W=n.get(I);W.position.setFromMatrixPosition(I.matrixWorld),W.color.copy(re).multiplyScalar(te),W.distance=K,W.coneCos=Math.cos(I.angle),W.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),W.decay=I.decay,i.spot[v]=W;const de=I.shadow;if(I.map&&(i.spotLightMap[h]=I.map,h++,de.updateMatrices(I),I.castShadow&&B++),i.spotLightMatrix[v]=de.matrix,I.castShadow){const Z=t.get(I);Z.shadowIntensity=de.intensity,Z.shadowBias=de.bias,Z.shadowNormalBias=de.normalBias,Z.shadowRadius=de.radius,Z.shadowMapSize=de.mapSize,i.spotShadow[v]=Z,i.spotShadowMap[v]=le,r++}v++}else if(I.isRectAreaLight){const W=n.get(I);W.color.copy(re).multiplyScalar(te),W.halfWidth.set(I.width*.5,0,0),W.halfHeight.set(0,I.height*.5,0),i.rectArea[D]=W,D++}else if(I.isPointLight){const W=n.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),W.distance=I.distance,W.decay=I.decay,I.castShadow){const de=I.shadow,Z=t.get(I);Z.shadowIntensity=de.intensity,Z.shadowBias=de.bias,Z.shadowNormalBias=de.normalBias,Z.shadowRadius=de.radius,Z.shadowMapSize=de.mapSize,Z.shadowCameraNear=de.camera.near,Z.shadowCameraFar=de.camera.far,i.pointShadow[f]=Z,i.pointShadowMap[f]=le,i.pointShadowMatrix[f]=I.shadow.matrix,d++}i.point[f]=W,f++}else if(I.isHemisphereLight){const W=n.get(I);W.skyColor.copy(I.color).multiplyScalar(te),W.groundColor.copy(I.groundColor).multiplyScalar(te),i.hemi[R]=W,R++}}D>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ae.LTC_FLOAT_1,i.rectAreaLTC2=Ae.LTC_FLOAT_2):(i.rectAreaLTC1=Ae.LTC_HALF_1,i.rectAreaLTC2=Ae.LTC_HALF_2)),i.ambient[0]=w,i.ambient[1]=C,i.ambient[2]=g;const O=i.hash;(O.sunLength!==E||O.directionalLength!==p||O.pointLength!==f||O.spotLength!==v||O.rectAreaLength!==D||O.hemiLength!==R||O.numSunShadows!==A||O.numDirectionalShadows!==l||O.numPointShadows!==d||O.numSpotShadows!==r||O.numSpotMaps!==h||O.numLightProbes!==L)&&(i.sun.length=E,i.directional.length=p,i.spot.length=v,i.rectArea.length=D,i.point.length=f,i.hemi.length=R,i.sunShadow.length=A,i.sunShadowMap.length=A,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=l,i.directionalShadowMap.length=l,i.directionalShadowMatrix.length=l,i.pointShadow.length=d,i.pointShadowMap.length=d,i.pointShadowMatrix.length=d,i.spotShadow.length=r,i.spotShadowMap.length=r,i.spotLightMatrix.length=r+h-B,i.spotLightMap.length=h,i.numSpotLightShadowsWithMaps=B,i.numLightProbes=L,O.sunLength=E,O.directionalLength=p,O.pointLength=f,O.spotLength=v,O.rectAreaLength=D,O.hemiLength=R,O.numSunShadows=A,O.numDirectionalShadows=l,O.numPointShadows=d,O.numSpotShadows=r,O.numSpotMaps=h,O.numLightProbes=L,i.version=Bd++)}function N(m,w){let C=0,g=0,E=0,A=0,y=0,p=0;const f=w.matrixWorldInverse;for(let v=0,D=m.length;v<D;v++){const R=m[v];if(R.isSunLight){const l=i.sun[C];l.direction.setFromMatrixPosition(R.matrixWorld),l.direction.transformDirection(f),C++}else if(R.isDirectionalLight){const l=i.directional[g];l.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),l.direction.sub(s),l.direction.transformDirection(f),g++}else if(R.isSpotLight){const l=i.spot[A];l.position.setFromMatrixPosition(R.matrixWorld),l.position.applyMatrix4(f),l.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),l.direction.sub(s),l.direction.transformDirection(f),A++}else if(R.isRectAreaLight){const l=i.rectArea[y];l.position.setFromMatrixPosition(R.matrixWorld),l.position.applyMatrix4(f),u.identity(),a.copy(R.matrixWorld),a.premultiply(f),u.extractRotation(a),l.halfWidth.set(R.width*.5,0,0),l.halfHeight.set(0,R.height*.5,0),l.halfWidth.applyMatrix4(u),l.halfHeight.applyMatrix4(u),y++}else if(R.isPointLight){const l=i.point[E];l.position.setFromMatrixPosition(R.matrixWorld),l.position.applyMatrix4(f),E++}else if(R.isHemisphereLight){const l=i.hemi[p];l.direction.setFromMatrixPosition(R.matrixWorld),l.direction.transformDirection(f),p++}}}return{setup:S,setupView:N,state:i}}function Ur(e){const n=new Hd(e),t=[],i=[],s=[];function a(C){w.camera=C,t.length=0,i.length=0,s.length=0}function u(C){C.isLightProbeGrid?s.push(C):t.push(C)}function S(C){i.push(C)}function N(){n.setup(t),s.sort((C,g)=>C.priority-g.priority||C.id-g.id)}function m(C){n.setupView(t,C)}const w={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:n,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:w,setupLights:N,setupLightsView:m,pushLight:u,pushShadow:S}}function Vd(e){let n=new WeakMap;function t(s,a=0){const u=n.get(s);let S;return u===void 0?(S=new Ur(e),n.set(s,[S])):a>=u.length?(S=new Ur(e),u.push(S)):S=u[a],S}function i(){n=new WeakMap}return{get:t,dispose:i}}const kd=`void main() {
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
}`,zd=[new ze(1,0,0),new ze(-1,0,0),new ze(0,1,0),new ze(0,-1,0),new ze(0,0,1),new ze(0,0,-1)],Xd=[new ze(0,-1,0),new ze(0,-1,0),new ze(0,0,1),new ze(0,0,-1),new ze(0,-1,0),new ze(0,-1,0)],Ir=new yt,bn=new ze,si=new ze;function qd(e,n,t){let i=new Gr;const s=new Rt,a=new Rt,u=new Pt,S=new no,N=new io,m={},w=t.maxTextureSize,C={[Dn]:wt,[wt]:Dn,[Kt]:Kt},g=new gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Rt},radius:{value:4}},vertexShader:kd,fragmentShader:Wd}),E=g.clone();E.defines.HORIZONTAL_PASS=1;const A=new Si;A.setAttribute("position",new Ei(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new Ft(A,g),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vn;let f=this.type;this.render=function(d,r,h){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||d.length===0)return;this.type===ro&&(it("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Vn);const B=e.getRenderTarget(),L=e.getActiveCubeFace(),O=e.getActiveMipmapLevel(),q=e.state;q.setBlending(_n),q.buffers.depth.getReversed()===!0?q.buffers.color.setClear(0,0,0,0):q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);const ie=f!==this.type;ie&&r.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(re=>re.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,re=d.length;I<re;I++){const te=d[I],K=te.shadow;if(K===void 0){it("WebGLShadowMap:",te,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);const le=K.getFrameExtents();s.multiply(le),a.copy(K.mapSize),(s.x>w||s.y>w)&&(s.x>w&&(a.x=Math.floor(w/le.x),s.x=a.x*le.x,K.mapSize.x=a.x),s.y>w&&(a.y=Math.floor(w/le.y),s.y=a.y*le.y,K.mapSize.y=a.y));const W=e.state.buffers.depth.getReversed();if(K.camera._reversedDepth=W,K.map===null||ie===!0){if(K.map!==null&&(K.map.depthTexture!==null&&(K.map.depthTexture.dispose(),K.map.depthTexture=null),K.map.dispose()),this.type===Ln){if(te.isPointLight){it("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}K.map=new zt(s.x,s.y,{format:vn,type:Qt,minFilter:Ot,magFilter:Ot,generateMipmaps:!1}),K.map.texture.name=te.name+".shadowMap",K.map.depthTexture=new Un(s.x,s.y,jt),K.map.depthTexture.name=te.name+".shadowMapDepth",K.map.depthTexture.format=In,K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=on,K.map.depthTexture.magFilter=on}else te.isPointLight?(K.map=new xi(s.x),K.map.depthTexture=new Wr(s.x,ln)):(K.map=new zt(s.x,s.y),K.map.depthTexture=new Un(s.x,s.y,ln)),K.map.depthTexture.name=te.name+".shadowMap",K.map.depthTexture.format=In,this.type===Vn?(K.map.depthTexture.compareFunction=W?Hr:Vr,K.map.depthTexture.minFilter=Ot,K.map.depthTexture.magFilter=Ot):(K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=on,K.map.depthTexture.magFilter=on);K.camera.updateProjectionMatrix()}K.map.isWebGLCubeRenderTarget!==!0&&(K.map.width!==s.x||K.map.height!==s.y)&&K.map.setSize(s.x,s.y);const de=K.map.isWebGLCubeRenderTarget?6:K.getViewportCount();te.isPointLight!==!0&&K.updateMatrices(te,h);const Z=(K.camera.layers.mask&4294967294)!==0?K.camera.layers:h.layers;for(let b=0;b<de;b++){const F=K.getCamera(b);if(te.isPointLight){const M=K.camera,V=K.matrix,j=te.distance||M.far;j!==M.far&&(M.far=j,M.updateProjectionMatrix()),bn.setFromMatrixPosition(te.matrixWorld),M.position.copy(bn),si.copy(M.position),si.add(zd[b]),M.up.copy(Xd[b]),M.lookAt(si),M.updateMatrixWorld(),V.makeTranslation(-bn.x,-bn.y,-bn.z),Ir.multiplyMatrices(M.projectionMatrix,M.matrixWorldInverse),K._frustum.setFromProjectionMatrix(Ir,M.coordinateSystem,M.reversedDepth)}if(K.map.isWebGLCubeRenderTarget)e.setRenderTarget(K.map,b),e.clear();else{b===0&&(e.setRenderTarget(K.map),e.clear());const M=K.getViewport(b);u.set(a.x*M.x,a.y*M.y,a.x*M.z,a.y*M.w),q.viewport(u)}i=K.getFrustum(b),R(r,h,F,te,Z,this.type)}K.isPointLightShadow!==!0&&this.type===Ln&&v(K,h),K.needsUpdate=!1}f=this.type,p.needsUpdate=!1,e.setRenderTarget(B,L,O)};function v(d,r){const h=n.update(y);g.defines.VSM_SAMPLES!==d.blurSamples&&(g.defines.VSM_SAMPLES=d.blurSamples,E.defines.VSM_SAMPLES=d.blurSamples,g.needsUpdate=!0,E.needsUpdate=!0),d.mapPass===null?d.mapPass=new zt(s.x,s.y,{format:vn,type:Qt}):(d.mapPass.width!==d.map.width||d.mapPass.height!==d.map.height)&&d.mapPass.setSize(d.map.width,d.map.height),g.uniforms.shadow_pass.value=d.map.depthTexture,g.uniforms.resolution.value.set(d.map.width,d.map.height),g.uniforms.radius.value=d.radius,e.setRenderTarget(d.mapPass),e.clear(),e.renderBufferDirect(r,null,h,g,y,null),E.uniforms.shadow_pass.value=d.mapPass.texture,E.uniforms.resolution.value.set(d.map.width,d.map.height),E.uniforms.radius.value=d.radius,e.setRenderTarget(d.map),e.clear(),e.renderBufferDirect(r,null,h,E,y,null)}function D(d,r,h,B){let L=null;const O=h.isPointLight===!0?d.customDistanceMaterial:d.customDepthMaterial;if(O!==void 0)L=O;else if(L=h.isPointLight===!0?N:S,e.localClippingEnabled&&r.clipShadows===!0&&Array.isArray(r.clippingPlanes)&&r.clippingPlanes.length!==0||r.displacementMap&&r.displacementScale!==0||r.alphaMap&&r.alphaTest>0||r.map&&r.alphaTest>0||r.alphaToCoverage===!0){const q=L.uuid,ie=r.uuid;let I=m[q];I===void 0&&(I={},m[q]=I);let re=I[ie];re===void 0&&(re=L.clone(),I[ie]=re,r.addEventListener("dispose",l)),L=re}if(L.visible=r.visible,L.wireframe=r.wireframe,B===Ln?L.side=r.shadowSide!==null?r.shadowSide:r.side:L.side=r.shadowSide!==null?r.shadowSide:C[r.side],L.alphaMap=r.alphaMap,L.alphaTest=r.alphaToCoverage===!0?.5:r.alphaTest,L.map=r.map,L.clipShadows=r.clipShadows,L.clippingPlanes=r.clippingPlanes,L.clipIntersection=r.clipIntersection,L.displacementMap=r.displacementMap,L.displacementScale=r.displacementScale,L.displacementBias=r.displacementBias,L.wireframeLinewidth=r.wireframeLinewidth,L.linewidth=r.linewidth,h.isPointLight===!0&&L.isMeshDistanceMaterial===!0){const q=e.properties.get(L);q.light=h}return L}function R(d,r,h,B,L,O){if(d.visible===!1)return;if(d.layers.test(L)&&(d.isMesh||d.isLine||d.isPoints)&&(d.castShadow||d.receiveShadow&&O===Ln)&&(!d.frustumCulled||d.intersectsFrustum(i))){d.modelViewMatrix.multiplyMatrices(h.matrixWorldInverse,d.matrixWorld);const I=n.update(d),re=d.material;if(Array.isArray(re)){const te=I.groups;for(let K=0,le=te.length;K<le;K++){const W=te[K],de=re[W.materialIndex];if(de&&de.visible){const Z=D(d,de,B,O);d.onBeforeShadow(e,d,r,h,I,Z,W),e.renderBufferDirect(h,null,I,Z,d,W),d.onAfterShadow(e,d,r,h,I,Z,W)}}}else if(re.visible){const te=D(d,re,B,O);d.onBeforeShadow(e,d,r,h,I,te,null),e.renderBufferDirect(h,null,I,te,d,null),d.onAfterShadow(e,d,r,h,I,te,null)}}const ie=d.children;for(let I=0,re=ie.length;I<re;I++)R(ie[I],r,h,B,L,O)}function l(d){d.target.removeEventListener("dispose",l);for(const h in m){const B=m[h],L=d.target.uuid;L in B&&(B[L].dispose(),delete B[L])}}}function Yd(e,n){function t(){let x=!1;const Y=new Pt;let z=null;const he=new Pt(0,0,0,0);return{setMask:function(ue){z!==ue&&!x&&(e.colorMask(ue,ue,ue,ue),z=ue)},setLocked:function(ue){x=ue},setClear:function(ue,_e,we,Fe,ce){ce===!0&&(ue*=Fe,_e*=Fe,we*=Fe),Y.set(ue,_e,we,Fe),he.equals(Y)===!1&&(e.clearColor(ue,_e,we,Fe),he.copy(Y))},reset:function(){x=!1,z=null,he.set(-1,0,0,0)}}}function i(){let x=!1,Y=!1,z=null,he=null,ue=null;return{setReversed:function(_e){if(Y!==_e){const we=n.get("EXT_clip_control");_e?we.clipControlEXT(we.LOWER_LEFT_EXT,we.ZERO_TO_ONE_EXT):we.clipControlEXT(we.LOWER_LEFT_EXT,we.NEGATIVE_ONE_TO_ONE_EXT),Y=_e;const Fe=ue;ue=null,this.setClear(Fe)}},getReversed:function(){return Y},setTest:function(_e){_e?se(e.DEPTH_TEST):Pe(e.DEPTH_TEST)},setMask:function(_e){z!==_e&&!x&&(e.depthMask(_e),z=_e)},setFunc:function(_e){if(Y&&(_e=Wo[_e]),he!==_e){switch(_e){case Eo:e.depthFunc(e.NEVER);break;case So:e.depthFunc(e.ALWAYS);break;case vo:e.depthFunc(e.LESS);break;case Li:e.depthFunc(e.LEQUAL);break;case go:e.depthFunc(e.EQUAL);break;case _o:e.depthFunc(e.GEQUAL);break;case mo:e.depthFunc(e.GREATER);break;case ho:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}he=_e}},setLocked:function(_e){x=_e},setClear:function(_e){ue!==_e&&(ue=_e,Y&&(_e=1-_e),e.clearDepth(_e))},reset:function(){x=!1,z=null,he=null,ue=null,Y=!1}}}function s(){let x=!1,Y=null,z=null,he=null,ue=null,_e=null,we=null,Fe=null,ce=null;return{setTest:function(Be){x||(Be?se(e.STENCIL_TEST):Pe(e.STENCIL_TEST))},setMask:function(Be){Y!==Be&&!x&&(e.stencilMask(Be),Y=Be)},setFunc:function(Be,We,Te){(z!==Be||he!==We||ue!==Te)&&(e.stencilFunc(Be,We,Te),z=Be,he=We,ue=Te)},setOp:function(Be,We,Te){(_e!==Be||we!==We||Fe!==Te)&&(e.stencilOp(Be,We,Te),_e=Be,we=We,Fe=Te)},setLocked:function(Be){x=Be},setClear:function(Be){ce!==Be&&(e.clearStencil(Be),ce=Be)},reset:function(){x=!1,Y=null,z=null,he=null,ue=null,_e=null,we=null,Fe=null,ce=null}}}const a=new t,u=new i,S=new s;let N={};const m=new WeakMap;let w={},C={},g={},E=new WeakMap,A=[],y=null,p=!1,f=null,v=null,D=null,R=null,l=null,d=null,r=null,h=new lt(0,0,0),B=0,L=!1,O=null,q=null,ie=null,I=null,re=null;const te=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let K=!1,le=0;const W=e.getParameter(e.VERSION);W.indexOf("WebGL")!==-1?(le=parseFloat(/^WebGL (\d)/.exec(W)[1]),K=le>=1):W.indexOf("OpenGL ES")!==-1&&(le=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),K=le>=2);let de=null,Z={};const b=e.getParameter(e.SCISSOR_BOX),F=e.getParameter(e.VIEWPORT),M=new Pt().fromArray(b),V=new Pt().fromArray(F);function j(x,Y,z,he){const ue=new Uint8Array(4),_e=e.createTexture();e.bindTexture(x,_e),e.texParameteri(x,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(x,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let we=0;we<z;we++)x===e.TEXTURE_3D||x===e.TEXTURE_2D_ARRAY?e.texImage3D(Y,0,e.RGBA,1,1,he,0,e.RGBA,e.UNSIGNED_BYTE,ue):e.texImage2D(Y+we,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ue);return _e}const ee={};ee[e.TEXTURE_2D]=j(e.TEXTURE_2D,e.TEXTURE_2D,1),ee[e.TEXTURE_CUBE_MAP]=j(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ee[e.TEXTURE_2D_ARRAY]=j(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ee[e.TEXTURE_3D]=j(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),u.setClear(1),S.setClear(0),se(e.DEPTH_TEST),u.setFunc(Li),ft(!1),et(Di),se(e.CULL_FACE),Ke(_n);function se(x){w[x]!==!0&&(e.enable(x),w[x]=!0)}function Pe(x){w[x]!==!1&&(e.disable(x),w[x]=!1)}function Ce(x,Y){return g[x]!==Y?(e.bindFramebuffer(x,Y),g[x]=Y,x===e.DRAW_FRAMEBUFFER&&(g[e.FRAMEBUFFER]=Y),x===e.FRAMEBUFFER&&(g[e.DRAW_FRAMEBUFFER]=Y),!0):!1}function be(x,Y){let z=A,he=!1;if(x){z=E.get(Y),z===void 0&&(z=[],E.set(Y,z));const ue=x.textures;if(z.length!==ue.length||z[0]!==e.COLOR_ATTACHMENT0){for(let _e=0,we=ue.length;_e<we;_e++)z[_e]=e.COLOR_ATTACHMENT0+_e;z.length=ue.length,he=!0}}else z[0]!==e.BACK&&(z[0]=e.BACK,he=!0);he&&e.drawBuffers(z)}function Xe(x){return y!==x?(e.useProgram(x),y=x,!0):!1}const Ge={[Rn]:e.FUNC_ADD,[Ua]:e.FUNC_SUBTRACT,[Da]:e.FUNC_REVERSE_SUBTRACT};Ge[zo]=e.MIN,Ge[Xo]=e.MAX;const Ie={[Ya]:e.ZERO,[qa]:e.ONE,[Xa]:e.SRC_COLOR,[za]:e.SRC_ALPHA,[Wa]:e.SRC_ALPHA_SATURATE,[ka]:e.DST_COLOR,[Va]:e.DST_ALPHA,[Ha]:e.ONE_MINUS_SRC_COLOR,[Ga]:e.ONE_MINUS_SRC_ALPHA,[Ba]:e.ONE_MINUS_DST_COLOR,[Fa]:e.ONE_MINUS_DST_ALPHA,[Oa]:e.CONSTANT_COLOR,[ya]:e.ONE_MINUS_CONSTANT_COLOR,[Na]:e.CONSTANT_ALPHA,[Ia]:e.ONE_MINUS_CONSTANT_ALPHA};function Ke(x,Y,z,he,ue,_e,we,Fe,ce,Be){if(x===_n){p===!0&&(Pe(e.BLEND),p=!1);return}if(p===!1&&(se(e.BLEND),p=!0),x!==To){if(x!==f||Be!==L){if((v!==Rn||l!==Rn)&&(e.blendEquation(e.FUNC_ADD),v=Rn,l=Rn),Be)switch(x){case Wn:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case di:e.blendFunc(e.ONE,e.ONE);break;case Ii:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Ui:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:ct("WebGLState: Invalid blending: ",x);break}else switch(x){case Wn:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case di:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Ii:ct("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ui:ct("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ct("WebGLState: Invalid blending: ",x);break}D=null,R=null,d=null,r=null,h.set(0,0,0),B=0,f=x,L=Be}return}ue=ue||Y,_e=_e||z,we=we||he,(Y!==v||ue!==l)&&(e.blendEquationSeparate(Ge[Y],Ge[ue]),v=Y,l=ue),(z!==D||he!==R||_e!==d||we!==r)&&(e.blendFuncSeparate(Ie[z],Ie[he],Ie[_e],Ie[we]),D=z,R=he,d=_e,r=we),(Fe.equals(h)===!1||ce!==B)&&(e.blendColor(Fe.r,Fe.g,Fe.b,ce),h.copy(Fe),B=ce),f=x,L=!1}function qe(x,Y){x.side===Kt?Pe(e.CULL_FACE):se(e.CULL_FACE);let z=x.side===wt;Y&&(z=!z),ft(z),x.blending===Wn&&x.transparent===!1?Ke(_n):Ke(x.blending,x.blendEquation,x.blendSrc,x.blendDst,x.blendEquationAlpha,x.blendSrcAlpha,x.blendDstAlpha,x.blendColor,x.blendAlpha,x.premultipliedAlpha),u.setFunc(x.depthFunc),u.setTest(x.depthTest),u.setMask(x.depthWrite),a.setMask(x.colorWrite);const he=x.stencilWrite;S.setTest(he),he&&(S.setMask(x.stencilWriteMask),S.setFunc(x.stencilFunc,x.stencilRef,x.stencilFuncMask),S.setOp(x.stencilFail,x.stencilZFail,x.stencilZPass)),ae(x.polygonOffset,x.polygonOffsetFactor,x.polygonOffsetUnits),x.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):Pe(e.SAMPLE_ALPHA_TO_COVERAGE)}function ft(x){O!==x&&(x?e.frontFace(e.CW):e.frontFace(e.CCW),O=x)}function et(x){x!==Mo?(se(e.CULL_FACE),x!==q&&(x===Di?e.cullFace(e.BACK):x===xo?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Pe(e.CULL_FACE),q=x}function J(x){x!==ie&&(K&&e.lineWidth(x),ie=x)}function ae(x,Y,z){x?(se(e.POLYGON_OFFSET_FILL),(I!==Y||re!==z)&&(I=Y,re=z,u.getReversed()&&(Y=-Y,z=-z),e.polygonOffset(Y,z))):Pe(e.POLYGON_OFFSET_FILL)}function pe(x){x?se(e.SCISSOR_TEST):Pe(e.SCISSOR_TEST)}function Ee(x){x===void 0&&(x=e.TEXTURE0+te-1),de!==x&&(e.activeTexture(x),de=x)}function ve(x,Y,z){z===void 0&&(de===null?z=e.TEXTURE0+te-1:z=de);let he=Z[z];he===void 0&&(he={type:void 0,texture:void 0},Z[z]=he),(he.type!==x||he.texture!==Y)&&(de!==z&&(e.activeTexture(z),de=z),e.bindTexture(x,Y||ee[x]),he.type=x,he.texture=Y)}function T(){const x=Z[de];x!==void 0&&x.type!==void 0&&(e.bindTexture(x.type,null),x.type=void 0,x.texture=void 0)}function He(){try{e.compressedTexImage2D(...arguments)}catch(x){ct("WebGLState:",x)}}function me(){try{e.compressedTexImage3D(...arguments)}catch(x){ct("WebGLState:",x)}}function Oe(){try{e.texSubImage2D(...arguments)}catch(x){ct("WebGLState:",x)}}function oe(){try{e.texSubImage3D(...arguments)}catch(x){ct("WebGLState:",x)}}function ke(){try{e.compressedTexSubImage2D(...arguments)}catch(x){ct("WebGLState:",x)}}function Ne(){try{e.compressedTexSubImage3D(...arguments)}catch(x){ct("WebGLState:",x)}}function Ve(){try{e.texStorage2D(...arguments)}catch(x){ct("WebGLState:",x)}}function _(){try{e.texStorage3D(...arguments)}catch(x){ct("WebGLState:",x)}}function o(){try{e.texImage2D(...arguments)}catch(x){ct("WebGLState:",x)}}function G(){try{e.texImage3D(...arguments)}catch(x){ct("WebGLState:",x)}}function fe(x){return C[x]!==void 0?C[x]:e.getParameter(x)}function ne(x,Y){C[x]!==Y&&(e.pixelStorei(x,Y),C[x]=Y)}function ge(x){M.equals(x)===!1&&(e.scissor(x.x,x.y,x.z,x.w),M.copy(x))}function Se(x){V.equals(x)===!1&&(e.viewport(x.x,x.y,x.z,x.w),V.copy(x))}function $(x,Y){let z=m.get(Y);z===void 0&&(z=new WeakMap,m.set(Y,z));let he=z.get(x);he===void 0&&(he=e.getUniformBlockIndex(Y,x.name),e.uniformBlockBinding(Y,he,he),z.set(x,he))}function P(x,Y,z){const ue=m.get(Y).get(x);N[ue]!==z&&(e.bindBufferBase(e.UNIFORM_BUFFER,ue,z),N[ue]=z)}function Q(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),u.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),w={},C={},de=null,Z={},g={},N={},E=new WeakMap,A=[],y=null,p=!1,f=null,v=null,D=null,R=null,l=null,d=null,r=null,h=new lt(0,0,0),B=0,L=!1,O=null,q=null,ie=null,I=null,re=null,M.set(0,0,e.canvas.width,e.canvas.height),V.set(0,0,e.canvas.width,e.canvas.height),a.reset(),u.reset(),S.reset()}return{buffers:{color:a,depth:u,stencil:S},enable:se,disable:Pe,bindFramebuffer:Ce,drawBuffers:be,useProgram:Xe,setBlending:Ke,setMaterial:qe,setFlipSided:ft,setCullFace:et,setLineWidth:J,setPolygonOffset:ae,setScissorTest:pe,activeTexture:Ee,bindTexture:ve,unbindTexture:T,compressedTexImage2D:He,compressedTexImage3D:me,texImage2D:o,texImage3D:G,pixelStorei:ne,getParameter:fe,updateUBOMapping:$,uniformBlockBinding:P,texStorage2D:Ve,texStorage3D:_,texSubImage2D:Oe,texSubImage3D:oe,compressedTexSubImage2D:ke,compressedTexSubImage3D:Ne,scissor:ge,viewport:Se,reset:Q}}function Kd(e,n,t,i,s,a,u){const S=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,N=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new Rt,w=new WeakMap,C=new Set;let g;const E=new WeakMap,A=new Set,y=new FinalizationRegistry(_=>A.delete(_));let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(_,o){return p?new OffscreenCanvas(_,o):Fo("canvas")}function v(_,o,G){let fe=1;const ne=Ve(_);if((ne.width>G||ne.height>G)&&(fe=G/Math.max(ne.width,ne.height)),fe<1)if(typeof HTMLImageElement<"u"&&_ instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&_ instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&_ instanceof ImageBitmap||typeof VideoFrame<"u"&&_ instanceof VideoFrame){const ge=Math.floor(fe*ne.width),Se=Math.floor(fe*ne.height);g===void 0&&(g=f(ge,Se));const $=o?f(ge,Se):g;return $.width=ge,$.height=Se,$.getContext("2d").drawImage(_,0,0,ge,Se),it("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+ge+"x"+Se+")."),$}else return"data"in _&&it("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),_;return _}function D(_){return _.generateMipmaps}function R(_){e.generateMipmap(_)}function l(_){return _.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:_.isWebGL3DRenderTarget?e.TEXTURE_3D:_.isWebGLArrayRenderTarget||_.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function d(_,o,G,fe,ne,ge=!1){if(_!==null){if(e[_]!==void 0)return e[_];it("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+_+"'")}let Se;fe&&(Se=n.get("EXT_texture_norm16"),Se||it("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=o;if(o===e.RED&&(G===e.FLOAT&&($=e.R32F),G===e.HALF_FLOAT&&($=e.R16F),G===e.UNSIGNED_BYTE&&($=e.R8),G===e.UNSIGNED_SHORT&&Se&&($=Se.R16_EXT),G===e.SHORT&&Se&&($=Se.R16_SNORM_EXT)),o===e.RED_INTEGER&&(G===e.UNSIGNED_BYTE&&($=e.R8UI),G===e.UNSIGNED_SHORT&&($=e.R16UI),G===e.UNSIGNED_INT&&($=e.R32UI),G===e.BYTE&&($=e.R8I),G===e.SHORT&&($=e.R16I),G===e.INT&&($=e.R32I)),o===e.RG&&(G===e.FLOAT&&($=e.RG32F),G===e.HALF_FLOAT&&($=e.RG16F),G===e.UNSIGNED_BYTE&&($=e.RG8),G===e.UNSIGNED_SHORT&&Se&&($=Se.RG16_EXT),G===e.SHORT&&Se&&($=Se.RG16_SNORM_EXT)),o===e.RG_INTEGER&&(G===e.UNSIGNED_BYTE&&($=e.RG8UI),G===e.UNSIGNED_SHORT&&($=e.RG16UI),G===e.UNSIGNED_INT&&($=e.RG32UI),G===e.BYTE&&($=e.RG8I),G===e.SHORT&&($=e.RG16I),G===e.INT&&($=e.RG32I)),o===e.RGB_INTEGER&&(G===e.UNSIGNED_BYTE&&($=e.RGB8UI),G===e.UNSIGNED_SHORT&&($=e.RGB16UI),G===e.UNSIGNED_INT&&($=e.RGB32UI),G===e.BYTE&&($=e.RGB8I),G===e.SHORT&&($=e.RGB16I),G===e.INT&&($=e.RGB32I)),o===e.RGBA_INTEGER&&(G===e.UNSIGNED_BYTE&&($=e.RGBA8UI),G===e.UNSIGNED_SHORT&&($=e.RGBA16UI),G===e.UNSIGNED_INT&&($=e.RGBA32UI),G===e.BYTE&&($=e.RGBA8I),G===e.SHORT&&($=e.RGBA16I),G===e.INT&&($=e.RGBA32I)),o===e.RGB&&(G===e.UNSIGNED_SHORT&&Se&&($=Se.RGB16_EXT),G===e.SHORT&&Se&&($=Se.RGB16_SNORM_EXT),G===e.UNSIGNED_INT_5_9_9_9_REV&&($=e.RGB9_E5),G===e.UNSIGNED_INT_10F_11F_11F_REV&&($=e.R11F_G11F_B10F)),o===e.RGBA){const P=ge?ea:pt.getTransfer(ne);G===e.FLOAT&&($=e.RGBA32F),G===e.HALF_FLOAT&&($=e.RGBA16F),G===e.UNSIGNED_BYTE&&($=P===st?e.SRGB8_ALPHA8:e.RGBA8),G===e.UNSIGNED_SHORT&&Se&&($=Se.RGBA16_EXT),G===e.SHORT&&Se&&($=Se.RGBA16_SNORM_EXT),G===e.UNSIGNED_SHORT_4_4_4_4&&($=e.RGBA4),G===e.UNSIGNED_SHORT_5_5_5_1&&($=e.RGB5_A1)}return($===e.R16F||$===e.R32F||$===e.RG16F||$===e.RG32F||$===e.RGBA16F||$===e.RGBA32F)&&n.get("EXT_color_buffer_float"),$}function r(_,o){let G;return _?o===null||o===ln||o===Sn?G=e.DEPTH24_STENCIL8:o===jt?G=e.DEPTH32F_STENCIL8:o===qn&&(G=e.DEPTH24_STENCIL8,it("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):o===null||o===ln||o===Sn?G=e.DEPTH_COMPONENT24:o===jt?G=e.DEPTH_COMPONENT32F:o===qn&&(G=e.DEPTH_COMPONENT16),G}function h(_,o){return D(_)===!0||_.isFramebufferTexture&&_.minFilter!==on&&_.minFilter!==Ot?Math.log2(Math.max(o.width,o.height))+1:_.mipmaps.length>0?_.mipmaps.length:_.isCompressedTexture&&Array.isArray(_.image)?o.mipmaps.length:1}function B(_){const o=new WeakRef(_);i.get(_).__ref=o,A.add(o),y.register(_,o,o)}function L(_){const o=i.get(_).__ref;o!==void 0&&(A.delete(o),y.unregister(o))}function O(_){ie(_.target)}function q(_){I(_.target)}function ie(_){_.removeEventListener("dispose",O),L(_),te(_),_.isVideoTexture&&w.delete(_),_.isHTMLTexture&&C.delete(_)}function I(_){_.removeEventListener("dispose",q),L(_),le(_)}function re(){for(const _ of A){const o=_.deref();o!==void 0&&(o.isRenderTarget===!0?I(o):ie(o))}A.clear(),C.clear()}function te(_){const o=i.get(_);if(o.__webglInit===void 0)return;const G=_.source,fe=E.get(G);if(fe){const ne=fe[o.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&K(_),Object.keys(fe).length===0&&E.delete(G)}i.remove(_)}function K(_){const o=i.get(_);e.deleteTexture(o.__webglTexture);const G=_.source,fe=E.get(G);delete fe[o.__cacheKey],u.memory.textures--}function le(_){const o=i.get(_);o.__depthDisposeCallback&&o.__depthDisposeCallback();const G=_.depthTexture;if(G&&G.renderTarget===_&&ie(G),_.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(o.__webglFramebuffer[ne]))for(let ge=0;ge<o.__webglFramebuffer[ne].length;ge++)e.deleteFramebuffer(o.__webglFramebuffer[ne][ge]);else e.deleteFramebuffer(o.__webglFramebuffer[ne]);o.__webglDepthbuffer&&e.deleteRenderbuffer(o.__webglDepthbuffer[ne])}else{if(Array.isArray(o.__webglFramebuffer))for(let ne=0;ne<o.__webglFramebuffer.length;ne++)e.deleteFramebuffer(o.__webglFramebuffer[ne]);else e.deleteFramebuffer(o.__webglFramebuffer);if(o.__webglDepthbuffer&&e.deleteRenderbuffer(o.__webglDepthbuffer),o.__webglMultisampledFramebuffer&&e.deleteFramebuffer(o.__webglMultisampledFramebuffer),o.__webglColorRenderbuffer)for(let ne=0;ne<o.__webglColorRenderbuffer.length;ne++)o.__webglColorRenderbuffer[ne]&&e.deleteRenderbuffer(o.__webglColorRenderbuffer[ne]);o.__webglDepthRenderbuffer&&e.deleteRenderbuffer(o.__webglDepthRenderbuffer)}const fe=_.textures;for(let ne=0,ge=fe.length;ne<ge;ne++){const Se=i.get(fe[ne]);Se.__webglTexture&&(e.deleteTexture(Se.__webglTexture),u.memory.textures--),i.remove(fe[ne])}i.remove(_)}let W=0;function de(){W=0}function Z(){return W}function b(_){W=_}function F(){const _=W;return _>=s.maxTextures&&it("WebGLTextures: Trying to use "+(_+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,_}function M(_){const o=[];return o.push(_.wrapS),o.push(_.wrapT),o.push(_.wrapR||0),o.push(_.magFilter),o.push(_.minFilter),o.push(_.anisotropy),o.push(_.internalFormat),o.push(_.format),o.push(_.type),o.push(_.generateMipmaps),o.push(_.mipmapsAutoUpdate),o.push(_.premultiplyAlpha),o.push(_.flipY),o.push(_.unpackAlignment),o.push(_.colorSpace),o.join()}function V(_,o){const G=i.get(_);if(_.isVideoTexture&&ke(_),_.isRenderTargetTexture===!1&&_.isExternalTexture!==!0&&_.version>0&&G.__version!==_.version){const fe=_.image;if(fe===null)it("WebGLRenderer: Texture marked for update but no image data found.");else if(fe.complete===!1)it("WebGLRenderer: Texture marked for update but image is incomplete");else{qe(G,_,o);return}}else _.isExternalTexture&&(G.__webglTexture=_.sourceTexture?_.sourceTexture:null);t.bindTexture(e.TEXTURE_2D,G.__webglTexture,e.TEXTURE0+o)}function j(_,o){const G=i.get(_);if(_.isRenderTargetTexture===!1&&_.version>0&&G.__version!==_.version){qe(G,_,o);return}else _.isExternalTexture&&(G.__webglTexture=_.sourceTexture?_.sourceTexture:null);t.bindTexture(e.TEXTURE_2D_ARRAY,G.__webglTexture,e.TEXTURE0+o)}function ee(_,o){const G=i.get(_);if(_.isRenderTargetTexture===!1&&_.version>0&&G.__version!==_.version){qe(G,_,o);return}t.bindTexture(e.TEXTURE_3D,G.__webglTexture,e.TEXTURE0+o)}function se(_,o){const G=i.get(_);if(_.version>0&&G.__version!==_.version){ft(G,_,o);return}t.bindTexture(e.TEXTURE_CUBE_MAP,G.__webglTexture,e.TEXTURE0+o)}const Pe={[$a]:e.REPEAT,[fi]:e.CLAMP_TO_EDGE,[Ka]:e.MIRRORED_REPEAT},Ce={[on]:e.NEAREST,[Za]:e.NEAREST_MIPMAP_NEAREST,[Bn]:e.NEAREST_MIPMAP_LINEAR,[Ot]:e.LINEAR,[Jn]:e.LINEAR_MIPMAP_NEAREST,[an]:e.LINEAR_MIPMAP_LINEAR},be={[to]:e.NEVER,[kr]:e.ALWAYS,[eo]:e.LESS,[Vr]:e.LEQUAL,[ja]:e.EQUAL,[Hr]:e.GEQUAL,[Ja]:e.GREATER,[Qa]:e.NOTEQUAL};function Xe(_,o){if(o.type===jt&&n.has("OES_texture_float_linear")===!1&&(o.magFilter===Ot||o.magFilter===Jn||o.magFilter===Bn||o.magFilter===an||o.minFilter===Ot||o.minFilter===Jn||o.minFilter===Bn||o.minFilter===an)&&it("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(_,e.TEXTURE_WRAP_S,Pe[o.wrapS]),e.texParameteri(_,e.TEXTURE_WRAP_T,Pe[o.wrapT]),(_===e.TEXTURE_3D||_===e.TEXTURE_2D_ARRAY)&&e.texParameteri(_,e.TEXTURE_WRAP_R,Pe[o.wrapR]),e.texParameteri(_,e.TEXTURE_MAG_FILTER,Ce[o.magFilter]),e.texParameteri(_,e.TEXTURE_MIN_FILTER,Ce[o.minFilter]),o.compareFunction&&(e.texParameteri(_,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(_,e.TEXTURE_COMPARE_FUNC,be[o.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(o.magFilter===on||o.minFilter!==Bn&&o.minFilter!==an||o.type===jt&&n.has("OES_texture_float_linear")===!1)return;if(o.anisotropy>1||i.get(o).__currentAnisotropy){const G=n.get("EXT_texture_filter_anisotropic");e.texParameterf(_,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(o.anisotropy,s.getMaxAnisotropy())),i.get(o).__currentAnisotropy=o.anisotropy}}}function Ge(_,o){let G=!1;_.__webglInit===void 0&&(_.__webglInit=!0,o.addEventListener("dispose",O),B(o));const fe=o.source;let ne=E.get(fe);ne===void 0&&(ne={},E.set(fe,ne));const ge=M(o);if(ge!==_.__cacheKey){ne[ge]===void 0&&(ne[ge]={texture:e.createTexture(),usedTimes:0},u.memory.textures++,G=!0),ne[ge].usedTimes++;const Se=ne[_.__cacheKey];Se!==void 0&&(ne[_.__cacheKey].usedTimes--,Se.usedTimes===0&&K(o)),_.__cacheKey=ge,_.__webglTexture=ne[ge].texture}return G}function Ie(_,o,G){return Math.floor(Math.floor(_/G)/o)}function Ke(_,o,G,fe){const ge=_.updateRanges;if(ge.length===0)t.texSubImage2D(e.TEXTURE_2D,0,0,0,o.width,o.height,G,fe,o.data);else{ge.sort((x,Y)=>x.start-Y.start);let Se=0;for(let x=1;x<ge.length;x++){const Y=ge[Se],z=ge[x],he=Y.start+Y.count,ue=Ie(z.start,o.width,4),_e=Ie(Y.start,o.width,4);z.start<=he+1&&ue===_e&&Ie(z.start+z.count-1,o.width,4)===ue?Y.count=Math.max(Y.count,z.start+z.count-Y.start):(++Se,ge[Se]=z)}ge.length=Se+1;const $=t.getParameter(e.UNPACK_ROW_LENGTH),P=t.getParameter(e.UNPACK_SKIP_PIXELS),Q=t.getParameter(e.UNPACK_SKIP_ROWS);t.pixelStorei(e.UNPACK_ROW_LENGTH,o.width);for(let x=0,Y=ge.length;x<Y;x++){const z=ge[x],he=Math.floor(z.start/4),ue=Math.ceil(z.count/4),_e=he%o.width,we=Math.floor(he/o.width),Fe=ue,ce=1;t.pixelStorei(e.UNPACK_SKIP_PIXELS,_e),t.pixelStorei(e.UNPACK_SKIP_ROWS,we),t.texSubImage2D(e.TEXTURE_2D,0,_e,we,Fe,ce,G,fe,o.data)}_.clearUpdateRanges(),t.pixelStorei(e.UNPACK_ROW_LENGTH,$),t.pixelStorei(e.UNPACK_SKIP_PIXELS,P),t.pixelStorei(e.UNPACK_SKIP_ROWS,Q)}}function qe(_,o,G){let fe=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(fe=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(fe=e.TEXTURE_3D);const ne=Ge(_,o),ge=o.source;t.bindTexture(fe,_.__webglTexture,e.TEXTURE0+G);const Se=i.get(ge);if(ge.version!==Se.__version||ne===!0){if(t.activeTexture(e.TEXTURE0+G),(typeof ImageBitmap<"u"&&o.image instanceof ImageBitmap)===!1){const ce=pt.getPrimaries(pt.workingColorSpace),Be=o.colorSpace===hn?null:pt.getPrimaries(o.colorSpace),We=o.colorSpace===hn||ce===Be?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,We)}t.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let P=v(o.image,!1,s.maxTextureSize);P=Ne(o,P);const Q=a.convert(o.format,o.colorSpace),x=a.convert(o.type);let Y=d(o.internalFormat,Q,x,o.normalized,o.colorSpace,o.isVideoTexture);Xe(fe,o);let z;const he=o.mipmaps,ue=o.isVideoTexture!==!0,_e=Se.__version===void 0||ne===!0,we=ge.dataReady,Fe=h(o,P);if(o.isDepthTexture)Y=r(o.format===sn,o.type),_e&&(ue?t.texStorage2D(e.TEXTURE_2D,1,Y,P.width,P.height):t.texImage2D(e.TEXTURE_2D,0,Y,P.width,P.height,0,Q,x,null));else if(o.isDataTexture)if(he.length>0){ue&&_e&&t.texStorage2D(e.TEXTURE_2D,Fe,Y,he[0].width,he[0].height);for(let ce=0,Be=he.length;ce<Be;ce++)z=he[ce],ue?we&&t.texSubImage2D(e.TEXTURE_2D,ce,0,0,z.width,z.height,Q,x,z.data):t.texImage2D(e.TEXTURE_2D,ce,Y,z.width,z.height,0,Q,x,z.data);o.generateMipmaps=!1}else ue?(_e&&t.texStorage2D(e.TEXTURE_2D,Fe,Y,P.width,P.height),we&&Ke(o,P,Q,x)):t.texImage2D(e.TEXTURE_2D,0,Y,P.width,P.height,0,Q,x,P.data);else if(o.isCompressedTexture)if(o.isCompressedArrayTexture){ue&&_e&&t.texStorage3D(e.TEXTURE_2D_ARRAY,Fe,Y,he[0].width,he[0].height,P.depth);for(let ce=0,Be=he.length;ce<Be;ce++)if(z=he[ce],o.format!==en)if(Q!==null)if(ue){if(we)if(o.layerUpdates.size>0){const We=dr(z.width,z.height,o.format,o.type);for(const Te of o.layerUpdates){const tt=z.data.subarray(Te*We/z.data.BYTES_PER_ELEMENT,(Te+1)*We/z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ce,0,0,Te,z.width,z.height,1,Q,tt)}}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ce,0,0,0,z.width,z.height,P.depth,Q,z.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,ce,Y,z.width,z.height,P.depth,0,z.data,0,0);else it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ue?we&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,ce,0,0,0,z.width,z.height,P.depth,Q,x,z.data):t.texImage3D(e.TEXTURE_2D_ARRAY,ce,Y,z.width,z.height,P.depth,0,Q,x,z.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{ue&&_e&&t.texStorage2D(e.TEXTURE_2D,Fe,Y,he[0].width,he[0].height);for(let ce=0,Be=he.length;ce<Be;ce++)z=he[ce],o.format!==en?Q!==null?ue?we&&t.compressedTexSubImage2D(e.TEXTURE_2D,ce,0,0,z.width,z.height,Q,z.data):t.compressedTexImage2D(e.TEXTURE_2D,ce,Y,z.width,z.height,0,z.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?we&&t.texSubImage2D(e.TEXTURE_2D,ce,0,0,z.width,z.height,Q,x,z.data):t.texImage2D(e.TEXTURE_2D,ce,Y,z.width,z.height,0,Q,x,z.data)}else if(o.isDataArrayTexture)if(ue){if(_e&&t.texStorage3D(e.TEXTURE_2D_ARRAY,Fe,Y,P.width,P.height,P.depth),we)if(o.layerUpdates.size>0){const ce=dr(P.width,P.height,o.format,o.type);for(const Be of o.layerUpdates){const We=P.data.subarray(Be*ce/P.data.BYTES_PER_ELEMENT,(Be+1)*ce/P.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Be,P.width,P.height,1,Q,x,We)}o.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,P.width,P.height,P.depth,Q,x,P.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,Y,P.width,P.height,P.depth,0,Q,x,P.data);else if(o.isData3DTexture)ue?(_e&&t.texStorage3D(e.TEXTURE_3D,Fe,Y,P.width,P.height,P.depth),we&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,P.width,P.height,P.depth,Q,x,P.data)):t.texImage3D(e.TEXTURE_3D,0,Y,P.width,P.height,P.depth,0,Q,x,P.data);else if(o.isFramebufferTexture){if(_e)if(ue)t.texStorage2D(e.TEXTURE_2D,Fe,Y,P.width,P.height);else{let ce=P.width,Be=P.height;for(let We=0;We<Fe;We++)t.texImage2D(e.TEXTURE_2D,We,Y,ce,Be,0,Q,x,null),ce>>=1,Be>>=1}}else if(o.isHTMLTexture){if("texElementImage2D"in e){const ce=e.canvas;if(ce.hasAttribute("layoutsubtree")||ce.setAttribute("layoutsubtree","true"),P.parentNode!==ce){ce.appendChild(P),C.add(o),ce.onpaint=Be=>{const We=Be.changedElements;for(const Te of C)We.includes(Te.image)&&(Te.needsUpdate=!0)},ce.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,P);else{const We=e.RGBA,Te=e.RGBA,tt=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,We,Te,tt,P)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(he.length>0){if(ue&&_e){const ce=Ve(he[0]);t.texStorage2D(e.TEXTURE_2D,Fe,Y,ce.width,ce.height)}for(let ce=0,Be=he.length;ce<Be;ce++)z=he[ce],ue?we&&t.texSubImage2D(e.TEXTURE_2D,ce,0,0,Q,x,z):t.texImage2D(e.TEXTURE_2D,ce,Y,Q,x,z);o.generateMipmaps=!1}else if(ue){if(_e){const ce=Ve(P);t.texStorage2D(e.TEXTURE_2D,Fe,Y,ce.width,ce.height)}we&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,Q,x,P)}else t.texImage2D(e.TEXTURE_2D,0,Y,Q,x,P);D(o)&&o.mipmapsAutoUpdate===!0&&R(fe),Se.__version=ge.version,o.onUpdate&&o.onUpdate(o)}_.__version=o.version}function ft(_,o,G){if(o.image.length!==6)return;const fe=Ge(_,o),ne=o.source;t.bindTexture(e.TEXTURE_CUBE_MAP,_.__webglTexture,e.TEXTURE0+G);const ge=i.get(ne);if(ne.version!==ge.__version||fe===!0){t.activeTexture(e.TEXTURE0+G);const Se=pt.getPrimaries(pt.workingColorSpace),$=o.colorSpace===hn?null:pt.getPrimaries(o.colorSpace),P=o.colorSpace===hn||Se===$?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),t.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,P);const Q=o.isCompressedTexture||o.image[0].isCompressedTexture,x=o.image[0]&&o.image[0].isDataTexture,Y=[];for(let Te=0;Te<6;Te++)!Q&&!x?Y[Te]=v(o.image[Te],!0,s.maxCubemapSize):Y[Te]=x?o.image[Te].image:o.image[Te],Y[Te]=Ne(o,Y[Te]);const z=Y[0],he=a.convert(o.format,o.colorSpace),ue=a.convert(o.type);let _e=d(o.internalFormat,he,ue,o.normalized,o.colorSpace);const we=o.isVideoTexture!==!0,Fe=ge.__version===void 0||fe===!0,ce=ne.dataReady;let Be=h(o,z);Xe(e.TEXTURE_CUBE_MAP,o);let We;if(o.isDepthTexture){if(_e=r(o.format===sn,o.type),Fe)if(we)t.texStorage2D(e.TEXTURE_CUBE_MAP,1,_e,z.width,z.height);else for(let Te=0;Te<6;Te++)t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,_e,z.width,z.height,0,he,ue,null)}else if(Q){we&&Fe&&t.texStorage2D(e.TEXTURE_CUBE_MAP,Be,_e,z.width,z.height);for(let Te=0;Te<6;Te++){We=Y[Te].mipmaps;for(let tt=0;tt<We.length;tt++){const ht=We[tt];o.format!==en?he!==null?we?ce&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,tt,0,0,ht.width,ht.height,he,ht.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,tt,_e,ht.width,ht.height,0,ht.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):we?ce&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,tt,0,0,ht.width,ht.height,he,ue,ht.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,tt,_e,ht.width,ht.height,0,he,ue,ht.data)}}}else{if(We=o.mipmaps,we&&Fe){We.length>0&&Be++;const Te=Ve(Y[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,Be,_e,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if(x){we?ce&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,Y[Te].width,Y[Te].height,he,ue,Y[Te].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,_e,Y[Te].width,Y[Te].height,0,he,ue,Y[Te].data);for(let tt=0;tt<We.length;tt++){const Lt=We[tt].image[Te].image;we?ce&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,tt+1,0,0,Lt.width,Lt.height,he,ue,Lt.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,tt+1,_e,Lt.width,Lt.height,0,he,ue,Lt.data)}}else{we?ce&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,he,ue,Y[Te]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,_e,he,ue,Y[Te]);for(let tt=0;tt<We.length;tt++){const ht=We[tt];we?ce&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,tt+1,0,0,he,ue,ht.image[Te]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Te,tt+1,_e,he,ue,ht.image[Te])}}}D(o)&&o.mipmapsAutoUpdate===!0&&R(e.TEXTURE_CUBE_MAP),ge.__version=ne.version,o.onUpdate&&o.onUpdate(o)}_.__version=o.version}function et(_,o,G,fe,ne,ge){const Se=a.convert(G.format,G.colorSpace),$=a.convert(G.type),P=d(G.internalFormat,Se,$,G.normalized,G.colorSpace),Q=i.get(o),x=i.get(G);if(x.__renderTarget=o,!Q.__hasExternalTextures){const Y=Math.max(1,o.width>>ge),z=Math.max(1,o.height>>ge);ne===e.TEXTURE_3D||ne===e.TEXTURE_2D_ARRAY?t.texImage3D(ne,ge,P,Y,z,o.depth,0,Se,$,null):t.texImage2D(ne,ge,P,Y,z,0,Se,$,null)}t.bindFramebuffer(e.FRAMEBUFFER,_),oe(o)?S.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,fe,ne,x.__webglTexture,0,Oe(o)):(ne===e.TEXTURE_2D||ne>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,fe,ne,x.__webglTexture,ge),t.bindFramebuffer(e.FRAMEBUFFER,null)}function J(_,o,G){if(e.bindRenderbuffer(e.RENDERBUFFER,_),o.depthBuffer){const fe=o.depthTexture,ne=fe&&fe.isDepthTexture?fe.type:null,ge=r(o.stencilBuffer,ne),Se=o.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;oe(o)?S.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Oe(o),ge,o.width,o.height):G?e.renderbufferStorageMultisample(e.RENDERBUFFER,Oe(o),ge,o.width,o.height):e.renderbufferStorage(e.RENDERBUFFER,ge,o.width,o.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,Se,e.RENDERBUFFER,_)}else{const fe=o.textures;for(let ne=0;ne<fe.length;ne++){const ge=fe[ne],Se=a.convert(ge.format,ge.colorSpace),$=a.convert(ge.type),P=d(ge.internalFormat,Se,$,ge.normalized,ge.colorSpace);oe(o)?S.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Oe(o),P,o.width,o.height):G?e.renderbufferStorageMultisample(e.RENDERBUFFER,Oe(o),P,o.width,o.height):e.renderbufferStorage(e.RENDERBUFFER,P,o.width,o.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ae(_,o,G){const fe=o.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(e.FRAMEBUFFER,_),!(o.depthTexture&&o.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ne=i.get(o.depthTexture);ne.__renderTarget=o;const ge=fe?o.depthTexture.image[0]:o.depthTexture.image;(!ne.__webglTexture||ge.width!==o.width||ge.height!==o.height)&&(ge.width=o.width,ge.height=o.height,o.depthTexture.needsUpdate=!0),fe?se(o.depthTexture,0):V(o.depthTexture,0);const Se=ne.__webglTexture,$=Oe(o),P=fe?e.TEXTURE_CUBE_MAP_POSITIVE_X+G:e.TEXTURE_2D,Q=o.depthTexture.format===sn?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(o.depthTexture.format===In)oe(o)?S.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Q,P,Se,0,$):e.framebufferTexture2D(e.FRAMEBUFFER,Q,P,Se,0);else if(o.depthTexture.format===sn)oe(o)?S.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Q,P,Se,0,$):e.framebufferTexture2D(e.FRAMEBUFFER,Q,P,Se,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function pe(_){const o=i.get(_),G=_.isWebGLCubeRenderTarget===!0;if(o.__boundDepthTexture!==_.depthTexture){const fe=_.depthTexture;if(o.__depthDisposeCallback&&o.__depthDisposeCallback(),fe){const ne=()=>{delete o.__boundDepthTexture,delete o.__depthDisposeCallback,fe.removeEventListener("dispose",ne)};fe.addEventListener("dispose",ne),o.__depthDisposeCallback=ne}o.__boundDepthTexture=fe}if(_.depthTexture&&!o.__autoAllocateDepthBuffer)if(G)for(let fe=0;fe<6;fe++)ae(o.__webglFramebuffer[fe],_,fe);else _.texture.mipmaps.length>0?ae(o.__webglFramebuffer[0],_,0):ae(o.__webglFramebuffer,_,0);else if(G){o.__webglDepthbuffer=[];for(let fe=0;fe<6;fe++)if(t.bindFramebuffer(e.FRAMEBUFFER,o.__webglFramebuffer[fe]),o.__webglDepthbuffer[fe]===void 0)o.__webglDepthbuffer[fe]=e.createRenderbuffer(),J(o.__webglDepthbuffer[fe],_,!1);else{const ne=_.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ge=o.__webglDepthbuffer[fe];e.bindRenderbuffer(e.RENDERBUFFER,ge),e.framebufferRenderbuffer(e.FRAMEBUFFER,ne,e.RENDERBUFFER,ge)}}else if(_.texture.mipmaps.length>0?t.bindFramebuffer(e.FRAMEBUFFER,o.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,o.__webglFramebuffer),o.__webglDepthbuffer===void 0)o.__webglDepthbuffer=e.createRenderbuffer(),J(o.__webglDepthbuffer,_,!1);else{const ne=_.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ge=o.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,ge),e.framebufferRenderbuffer(e.FRAMEBUFFER,ne,e.RENDERBUFFER,ge)}t.bindFramebuffer(e.FRAMEBUFFER,null)}function Ee(_,o,G){const fe=i.get(_);o!==void 0&&et(fe.__webglFramebuffer,_,_.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),G!==void 0&&pe(_)}function ve(_){const o=_.texture,G=i.get(_),fe=i.get(o);_.addEventListener("dispose",q),B(_);const ne=_.textures,ge=_.isWebGLCubeRenderTarget===!0,Se=ne.length>1;if(Se||(fe.__webglTexture===void 0&&(fe.__webglTexture=e.createTexture()),fe.__version=o.version,u.memory.textures++),ge){G.__webglFramebuffer=[];for(let $=0;$<6;$++)if(o.mipmaps.length>0){G.__webglFramebuffer[$]=[];for(let P=0;P<o.mipmaps.length;P++)G.__webglFramebuffer[$][P]=e.createFramebuffer()}else G.__webglFramebuffer[$]=e.createFramebuffer()}else{if(o.mipmaps.length>0){G.__webglFramebuffer=[];for(let $=0;$<o.mipmaps.length;$++)G.__webglFramebuffer[$]=e.createFramebuffer()}else G.__webglFramebuffer=e.createFramebuffer();if(Se)for(let $=0,P=ne.length;$<P;$++){const Q=i.get(ne[$]);Q.__webglTexture===void 0&&(Q.__webglTexture=e.createTexture(),u.memory.textures++)}if(_.samples>0&&oe(_)===!1){G.__webglMultisampledFramebuffer=e.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let $=0;$<ne.length;$++){const P=ne[$];G.__webglColorRenderbuffer[$]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,G.__webglColorRenderbuffer[$]);const Q=a.convert(P.format,P.colorSpace),x=a.convert(P.type),Y=d(P.internalFormat,Q,x,P.normalized,P.colorSpace,_.isXRRenderTarget===!0),z=Oe(_);e.renderbufferStorageMultisample(e.RENDERBUFFER,z,Y,_.width,_.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+$,e.RENDERBUFFER,G.__webglColorRenderbuffer[$])}e.bindRenderbuffer(e.RENDERBUFFER,null),_.depthBuffer&&(G.__webglDepthRenderbuffer=e.createRenderbuffer(),J(G.__webglDepthRenderbuffer,_,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(ge){t.bindTexture(e.TEXTURE_CUBE_MAP,fe.__webglTexture),Xe(e.TEXTURE_CUBE_MAP,o);for(let $=0;$<6;$++)if(o.mipmaps.length>0)for(let P=0;P<o.mipmaps.length;P++)et(G.__webglFramebuffer[$][P],_,o,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+$,P);else et(G.__webglFramebuffer[$],_,o,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);D(o)?R(e.TEXTURE_CUBE_MAP):o.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,o.mipmaps.length-1),t.unbindTexture()}else if(Se){for(let $=0,P=ne.length;$<P;$++){const Q=ne[$],x=i.get(Q);let Y=e.TEXTURE_2D;(_.isWebGL3DRenderTarget||_.isWebGLArrayRenderTarget)&&(Y=_.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(Y,x.__webglTexture),Xe(Y,Q),et(G.__webglFramebuffer,_,Q,e.COLOR_ATTACHMENT0+$,Y,0),D(Q)&&R(Y)}t.unbindTexture()}else{let $=e.TEXTURE_2D;if((_.isWebGL3DRenderTarget||_.isWebGLArrayRenderTarget)&&($=_.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture($,fe.__webglTexture),Xe($,o),o.mipmaps.length>0)for(let P=0;P<o.mipmaps.length;P++)et(G.__webglFramebuffer[P],_,o,e.COLOR_ATTACHMENT0,$,P);else et(G.__webglFramebuffer,_,o,e.COLOR_ATTACHMENT0,$,0);D(o)?R($):o.mipmaps.length>0&&e.texParameteri($,e.TEXTURE_MAX_LEVEL,o.mipmaps.length-1),t.unbindTexture()}_.depthBuffer&&pe(_)}function T(_){const o=_.textures;for(let G=0,fe=o.length;G<fe;G++){const ne=o[G];if(D(ne)&&ne.mipmapsAutoUpdate===!0){const ge=l(_),Se=i.get(ne).__webglTexture;t.bindTexture(ge,Se),R(ge),t.unbindTexture()}}}const He=[];function me(_){if(_.samples>0){if(oe(_)===!1){const o=_.textures,G=_.width,fe=_.height;let ne=e.COLOR_BUFFER_BIT;const ge=_.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Se=i.get(_),$=o.length>1;if($)for(let Q=0;Q<o.length;Q++)t.bindFramebuffer(e.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Q,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,Se.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Q,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer),_.texture.mipmaps.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,Se.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let Q=0;Q<o.length;Q++){if(_.resolveDepthBuffer&&(_.depthBuffer&&(ne|=e.DEPTH_BUFFER_BIT),_.stencilBuffer&&_.resolveStencilBuffer&&(ne|=e.STENCIL_BUFFER_BIT)),$){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Se.__webglColorRenderbuffer[Q]);const x=i.get(o[Q]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,x,0)}e.blitFramebuffer(0,0,G,fe,0,0,G,fe,ne,e.NEAREST),N===!0&&(He.length=0,He.push(e.COLOR_ATTACHMENT0+Q),_.depthBuffer&&_.storeMultisampledDepthBuffer===!1&&He.push(ge),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,He))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),$)for(let Q=0;Q<o.length;Q++){t.bindFramebuffer(e.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Q,e.RENDERBUFFER,Se.__webglColorRenderbuffer[Q]);const x=i.get(o[Q]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,Se.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Q,e.TEXTURE_2D,x,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(_.depthBuffer&&_.storeMultisampledDepthBuffer===!1&&N){const o=_.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[o])}}}function Oe(_){return Math.min(s.maxSamples,_.samples)}function oe(_){const o=i.get(_);return _.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&o.__useRenderToTexture!==!1}function ke(_){const o=u.render.frame;w.get(_)!==o&&(w.set(_,o),_.update())}function Ne(_,o){const G=_.colorSpace,fe=_.format,ne=_.type;return _.isCompressedTexture===!0||_.isVideoTexture===!0||G!==la&&G!==hn&&(pt.getTransfer(G)===st?(fe!==en||ne!==Wt)&&it("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ct("WebGLTextures: Unsupported texture color space:",G)),o}function Ve(_){return typeof HTMLImageElement<"u"&&_ instanceof HTMLImageElement?(m.width=_.naturalWidth||_.width,m.height=_.naturalHeight||_.height):typeof VideoFrame<"u"&&_ instanceof VideoFrame?(m.width=_.displayWidth,m.height=_.displayHeight):(m.width=_.width,m.height=_.height),m}this.allocateTextureUnit=F,this.resetTextureUnits=de,this.getTextureUnits=Z,this.setTextureUnits=b,this.setTexture2D=V,this.setTexture2DArray=j,this.setTexture3D=ee,this.setTextureCube=se,this.rebindTextures=Ee,this.setupRenderTarget=ve,this.updateRenderTargetMipmap=T,this.updateMultisampleRenderTarget=me,this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=et,this.useMultisampledRTT=oe,this.dispose=re}function $d(e,n){function t(i,s=hn){let a;const u=pt.getTransfer(s);if(i===Wt)return e.UNSIGNED_BYTE;if(i===Yr)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Kr)return e.UNSIGNED_SHORT_5_5_5_1;if(i===bo)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Co)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===Po)return e.BYTE;if(i===Lo)return e.SHORT;if(i===qn)return e.UNSIGNED_SHORT;if(i===Jr)return e.INT;if(i===ln)return e.UNSIGNED_INT;if(i===jt)return e.FLOAT;if(i===Qt)return e.HALF_FLOAT;if(i===wo)return e.ALPHA;if(i===Do)return e.RGB;if(i===en)return e.RGBA;if(i===In)return e.DEPTH_COMPONENT;if(i===sn)return e.DEPTH_STENCIL;if(i===Uo)return e.RED;if(i===qr)return e.RED_INTEGER;if(i===vn)return e.RG;if(i===Xr)return e.RG_INTEGER;if(i===zr)return e.RGBA_INTEGER;if(i===ei||i===ti||i===ni||i===ii)if(u===st)if(a=n.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===ei)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ti)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ni)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ii)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=n.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===ei)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ti)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ni)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ii)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===yi||i===Oi||i===Fi||i===Bi)if(a=n.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===yi)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Oi)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Fi)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Bi)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Gi||i===Hi||i===Vi||i===ki||i===Wi||i===hi||i===zi)if(a=n.get("WEBGL_compressed_texture_etc"),a!==null){if(i===Gi||i===Hi)return u===st?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===Vi)return u===st?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===ki)return a.COMPRESSED_R11_EAC;if(i===Wi)return a.COMPRESSED_SIGNED_R11_EAC;if(i===hi)return a.COMPRESSED_RG11_EAC;if(i===zi)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Xi||i===qi||i===Yi||i===Ki||i===$i||i===Zi||i===Qi||i===Ji||i===ji||i===er||i===tr||i===nr||i===ir||i===rr)if(a=n.get("WEBGL_compressed_texture_astc"),a!==null){if(i===Xi)return u===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===qi)return u===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Yi)return u===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ki)return u===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===$i)return u===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Zi)return u===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Qi)return u===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ji)return u===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ji)return u===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===er)return u===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===tr)return u===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===nr)return u===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ir)return u===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===rr)return u===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ar||i===or||i===sr)if(a=n.get("EXT_texture_compression_bptc"),a!==null){if(i===ar)return u===st?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===or)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===sr)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===lr||i===cr||i===mi||i===fr)if(a=n.get("EXT_texture_compression_rgtc"),a!==null){if(i===lr)return a.COMPRESSED_RED_RGTC1_EXT;if(i===cr)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===mi)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===fr)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Sn?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:t}}const Zd=`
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

}`;class Jd{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t){if(this.texture===null){const i=new Qr(n.texture);(n.depthNear!==t.depthNear||n.depthFar!==t.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=i}}getMesh(n){if(this.texture!==null&&this.mesh===null){const t=n.cameras[0].viewport,i=new gn({vertexShader:Zd,fragmentShader:Qd,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ft(new Mi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class jd extends so{constructor(n,t){super();const i=this;let s=null,a=1,u=null,S="local-floor",N=1,m=null,w=null,C=null,g=null,E=null,A=null;const y=typeof XRWebGLBinding<"u",p=new Jd,f={},v=t.getContextAttributes();let D=null,R=null;const l=[],d=[],r=new Rt;let h=null,B=null;const L=new kn;L.viewport=new Pt;const O=new kn;O.viewport=new Pt;const q=[L,O],ie=new lo;let I=null,re=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(M){let V=l[M];return V===void 0&&(V=new jn,l[M]=V),V.getTargetRaySpace()},this.getControllerGrip=function(M){let V=l[M];return V===void 0&&(V=new jn,l[M]=V),V.getGripSpace()},this.getHand=function(M){let V=l[M];return V===void 0&&(V=new jn,l[M]=V),V.getHandSpace()};function te(M){const V=d.indexOf(M.inputSource);if(V===-1)return;const j=l[V];j!==void 0&&(j.update(M.inputSource,M.frame,m||u),j.dispatchEvent({type:M.type,data:M.inputSource}))}function K(){s.removeEventListener("select",te),s.removeEventListener("selectstart",te),s.removeEventListener("selectend",te),s.removeEventListener("squeeze",te),s.removeEventListener("squeezestart",te),s.removeEventListener("squeezeend",te),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",le);for(let M=0;M<l.length;M++){const V=d[M];V!==null&&(d[M]=null,l[M].disconnect(V))}I=null,re=null,p.reset();for(const M in f)delete f[M];if(n.setRenderTarget(D),E=null,g=null,C=null,s=null,R=null,F.stop(),i.isPresenting=!1,n.setPixelRatio(h),n.setSize(r.width,r.height,!1),B!==null){const M=B.camera;M.fov=B.fov,M.zoom=B.zoom,M.updateProjectionMatrix(),B=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(M){a=M,i.isPresenting===!0&&it("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(M){S=M,i.isPresenting===!0&&it("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||u},this.setReferenceSpace=function(M){m=M},this.getBaseLayer=function(){return g!==null?g:E},this.getBinding=function(){return C===null&&y&&(C=new XRWebGLBinding(s,t)),C},this.getFrame=function(){return A},this.getSession=function(){return s},this.setSession=async function(M){if(s=M,s!==null){if(D=n.getRenderTarget(),s.addEventListener("select",te),s.addEventListener("selectstart",te),s.addEventListener("selectend",te),s.addEventListener("squeeze",te),s.addEventListener("squeezestart",te),s.addEventListener("squeezeend",te),s.addEventListener("end",K),s.addEventListener("inputsourceschange",le),v.xrCompatible!==!0&&await t.makeXRCompatible(),h=n.getPixelRatio(),n.getSize(r),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let j=null,ee=null,se=null;v.depth&&(se=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,j=v.stencil?sn:In,ee=v.stencil?Sn:ln);const Pe={colorFormat:t.RGBA8,depthFormat:se,scaleFactor:a};C=this.getBinding(),g=C.createProjectionLayer(Pe),s.updateRenderState({layers:[g]}),n.setPixelRatio(1),n.setSize(g.textureWidth,g.textureHeight,!1),R=new zt(g.textureWidth,g.textureHeight,{format:en,type:Wt,depthTexture:new Un(g.textureWidth,g.textureHeight,ee,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:v.stencil,colorSpace:n.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}else{const j={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:a};E=new XRWebGLLayer(s,t,j),s.updateRenderState({baseLayer:E}),n.setPixelRatio(1),n.setSize(E.framebufferWidth,E.framebufferHeight,!1),R=new zt(E.framebufferWidth,E.framebufferHeight,{format:en,type:Wt,colorSpace:n.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:E.ignoreDepthValues===!1,resolveStencilBuffer:E.ignoreDepthValues===!1,storeMultisampledDepthBuffer:E.ignoreDepthValues===!1,storeMultisampledStencilBuffer:E.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(N),m=null,u=await s.requestReferenceSpace(S),F.setContext(s),F.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function le(M){for(let V=0;V<M.removed.length;V++){const j=M.removed[V],ee=d.indexOf(j);ee>=0&&(d[ee]=null,l[ee].disconnect(j))}for(let V=0;V<M.added.length;V++){const j=M.added[V];let ee=d.indexOf(j);if(ee===-1){for(let Pe=0;Pe<l.length;Pe++)if(Pe>=d.length){d.push(j),ee=Pe;break}else if(d[Pe]===null){d[Pe]=j,ee=Pe;break}if(ee===-1)break}const se=l[ee];se&&se.connect(j)}}function W(M,V){V===null?M.matrixWorld.copy(M.matrix):M.matrixWorld.multiplyMatrices(V.matrixWorld,M.matrix),M.matrixWorldInverse.copy(M.matrixWorld).invert()}this.updateCamera=function(M){if(s===null)return;let V=M.near,j=M.far;p.texture!==null&&(p.depthNear>0&&(V=p.depthNear),p.depthFar>0&&(j=p.depthFar)),ie.near=O.near=L.near=V,ie.far=O.far=L.far=j,(I!==ie.near||re!==ie.far)&&(s.updateRenderState({depthNear:ie.near,depthFar:ie.far}),I=ie.near,re=ie.far),ie.layers.mask=M.layers.mask|6,L.layers.mask=ie.layers.mask&-5,O.layers.mask=ie.layers.mask&-3;const ee=M.parent,se=ie.cameras;W(ie,ee);for(let Pe=0;Pe<se.length;Pe++)W(se[Pe],ee);ie.projectionMatrix.copy(L.projectionMatrix),ie.projectionMatrixInverse.copy(L.projectionMatrixInverse),B===null&&M.isPerspectiveCamera&&(B={camera:M,fov:M.fov,zoom:M.zoom}),de(M,ie,ee)};function de(M,V,j){j===null?M.matrix.copy(V.matrixWorld):(M.matrix.copy(j.matrixWorld),M.matrix.invert(),M.matrix.multiply(V.matrixWorld)),M.matrix.decompose(M.position,M.quaternion,M.scale),M.updateMatrixWorld(!0),M.projectionMatrix.copy(V.projectionMatrix),M.projectionMatrixInverse.copy(V.projectionMatrixInverse),M.isPerspectiveCamera&&(M.fov=co*2*Math.atan(1/M.projectionMatrix.elements[5]),M.zoom=1)}this.getCamera=function(){return ie},this.getFoveation=function(){if(!(g===null&&E===null))return N},this.setFoveation=function(M){N=M,g!==null&&(g.fixedFoveation=M),E!==null&&E.fixedFoveation!==void 0&&(E.fixedFoveation=M)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(ie)},this.getCameraTexture=function(M){return f[M]};let Z=null;function b(M,V){if(w=V.getViewerPose(m||u),A=V,w!==null){const j=w.views;E!==null&&(n.setRenderTargetFramebuffer(R,E.framebuffer),n.setRenderTarget(R));let ee=!1;j.length!==ie.cameras.length&&(ie.cameras.length=0,ee=!0);for(let be=0;be<j.length;be++){const Xe=j[be];let Ge=null;if(E!==null)Ge=E.getViewport(Xe);else{const Ke=C.getViewSubImage(g,Xe);Ge=Ke.viewport,be===0&&(n.setRenderTargetTextures(R,Ke.colorTexture,Ke.depthStencilTexture),n.setRenderTarget(R))}let Ie=q[be];Ie===void 0&&(Ie=new kn,Ie.layers.enable(be),Ie.viewport=new Pt,q[be]=Ie),Ie.matrix.fromArray(Xe.transform.matrix),Ie.matrix.decompose(Ie.position,Ie.quaternion,Ie.scale),Ie.projectionMatrix.fromArray(Xe.projectionMatrix),Ie.projectionMatrixInverse.copy(Ie.projectionMatrix).invert(),Ie.viewport.set(Ge.x,Ge.y,Ge.width,Ge.height),be===0&&(ie.matrix.copy(Ie.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale)),ee===!0&&ie.cameras.push(Ie)}const se=s.enabledFeatures;if(se&&se.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){C=i.getBinding();const be=C.getDepthInformation(j[0]);be&&be.isValid&&be.texture&&p.init(be,s.renderState)}if(se&&se.includes("camera-access")&&y){n.state.unbindTexture(),C=i.getBinding();for(let be=0;be<j.length;be++){const Xe=j[be].camera;if(Xe){let Ge=f[Xe];Ge||(Ge=new Qr,f[Xe]=Ge);const Ie=C.getCameraImage(Xe);Ge.sourceTexture=Ie}}}}for(let j=0;j<l.length;j++){const ee=d[j],se=l[j];ee!==null&&se!==void 0&&se.update(ee,V,m||u)}Z&&Z(M,V),V.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:V}),A=null}const F=new da;F.setAnimationLoop(b),this.setAnimationLoop=function(M){Z=M},this.dispose=function(){}}}const eu=new yt,Ma=new Je;Ma.set(-1,0,0,0,1,0,0,0,1);function tu(e,n){function t(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function i(p,f){f.color.getRGB(p.fogColor.value,$r(e)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function s(p,f,v,D,R){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?a(p,f):f.isMeshLambertMaterial?(a(p,f),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(a(p,f),C(p,f)):f.isMeshPhongMaterial?(a(p,f),w(p,f),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(a(p,f),g(p,f),f.isMeshPhysicalMaterial&&E(p,f,R)):f.isMeshMatcapMaterial?(a(p,f),A(p,f)):f.isMeshDepthMaterial?a(p,f):f.isMeshDistanceMaterial?(a(p,f),y(p,f)):f.isMeshNormalMaterial?a(p,f):f.isLineBasicMaterial?(u(p,f),f.isLineDashedMaterial&&S(p,f)):f.isPointsMaterial?N(p,f,v,D):f.isSpriteMaterial?m(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function a(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,t(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===wt&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,t(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===wt&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,t(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,t(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);const v=n.get(f),D=v.envMap,R=v.envMapRotation;D&&(p.envMap.value=D,p.envMapRotation.value.setFromMatrix4(eu.makeRotationFromEuler(R)).transpose(),D.isCubeTexture&&D.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Ma),p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,p.aoMapTransform))}function u(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform))}function S(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function N(p,f,v,D){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*v,p.scale.value=D*.5,f.map&&(p.map.value=f.map,t(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function m(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function w(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function C(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function g(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function E(p,f,v){p.ior.value=f.ior,f.diffuseRoughness>0&&(p.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===wt&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.retroreflectivity>0&&(p.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,p.specularIntensityMapTransform))}function A(p,f){f.matcap&&(p.matcap.value=f.matcap)}function y(p,f){const v=n.get(f).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function nu(e,n,t,i){let s={},a={};function u(v,D){const R=D.program;i.uniformBlockBinding(v,R,s[v.id])}function S(v,D){let R=s[v.id];R===void 0&&(A(v),R=N(v),s[v.id]=R,v.addEventListener("dispose",p));const l=D.program;i.updateUBOMapping(v,l);const d=n.render.frame;a[v.id]!==d&&(m(v),a[v.id]=d)}function N(v){const D=e.createBuffer(),R=v.__size,l=v.usage;return e.bindBuffer(e.UNIFORM_BUFFER,D),e.bufferData(e.UNIFORM_BUFFER,R,l),e.bindBuffer(e.UNIFORM_BUFFER,null),D}function m(v){const D=s[v.id],R=v.uniforms,l=v.__cache;e.bindBuffer(e.UNIFORM_BUFFER,D);for(let d=0,r=R.length;d<r;d++){const h=R[d];if(Array.isArray(h))for(let B=0,L=h.length;B<L;B++)w(h[B],d,B,l);else w(h,d,0,l)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function w(v,D,R,l){if(g(v,D,R,l)===!0){const d=v.__offset,r=v.value;if(Array.isArray(r)){let h=0;for(let B=0;B<r.length;B++){const L=r[B],O=y(L,!0);C(L,v.__data,h),h+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else C(r,v.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,d,v.__data)}}function C(v,D,R){typeof v=="number"||typeof v=="boolean"?D[R]=v:v.isMatrix3?(D[R]=v.elements[0],D[R+1]=v.elements[1],D[R+2]=v.elements[2],D[R+3]=0,D[R+4]=v.elements[3],D[R+5]=v.elements[4],D[R+6]=v.elements[5],D[R+7]=0,D[R+8]=v.elements[6],D[R+9]=v.elements[7],D[R+10]=v.elements[8],D[R+11]=0):ArrayBuffer.isView(v)?D.set(v.subarray(0,D.length-R),R):v.toArray(D,R)}function g(v,D,R,l){const d=v.value,r=D+"_"+R;if(Array.isArray(d)){l[r]===void 0&&(l[r]=[]);const h=l[r];let B=!1;for(let L=0;L<d.length;L++)E(d[L],h,L)===!0&&(B=!0);return B}return E(d,l,r)}function E(v,D,R){if(D[R]===void 0)return typeof v=="number"||typeof v=="boolean"?D[R]=v:ArrayBuffer.isView(v)?D[R]=v.slice():D[R]=v.clone(),!0;{const l=D[R];if(typeof v=="number"||typeof v=="boolean"){if(l!==v)return D[R]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(l.equals(v)===!1)return l.copy(v),!0}}return!1}function A(v){const D=v.uniforms;let R=0;const l=16;for(let r=0,h=D.length;r<h;r++){const B=Array.isArray(D[r])?D[r]:[D[r]];for(let L=0,O=B.length;L<O;L++){const q=B[L],ie=Array.isArray(q.value)?q.value:[q.value],I=Array.isArray(D[r])||Array.isArray(q.value);let re=R;for(let K=0,le=ie.length;K<le;K++){const W=ie[K],de=y(W,I),Z=R%l,b=Z%de.boundary,F=Z+b;R+=b,F!==0&&l-F<de.storage&&(R+=l-F),K===0&&(re=R),R+=de.storage}const te=q.type==="int"?Int32Array:q.type==="uint"?Uint32Array:Float32Array;q.__data=new te((R-re)/Float32Array.BYTES_PER_ELEMENT),q.__offset=re}}const d=R%l;return d>0&&(R+=l-d),v.__size=R,v.__cache={},this}function y(v,D){const R={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(R.boundary=4,R.storage=4):v.isVector2?(R.boundary=8,R.storage=8):v.isVector3||v.isColor?(R.boundary=16,R.storage=12):v.isVector4?(R.boundary=16,R.storage=16):v.isMatrix3?(R.boundary=16,R.storage=48):v.isMatrix4?(R.boundary=16,R.storage=64):v.isTexture?it("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(R.boundary=16,R.storage=v.byteLength):it("WebGLRenderer: Unsupported uniform value type.",v),D===!0&&(R.boundary=16,R.storage=Math.ceil(R.storage/16)*16),R}function p(v){const D=v.target;D.removeEventListener("dispose",p),e.deleteBuffer(s[D.id]),delete s[D.id],delete a[D.id]}function f(){for(const v in s)e.deleteBuffer(s[v]);s={},a={}}return{bind:u,update:S,dispose:f}}const iu=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ht=null;function ru(){return Ht===null&&(Ht=new fo(iu,16,16,vn,Qt),Ht.name="DFG_LUT",Ht.minFilter=Ot,Ht.magFilter=Ot,Ht.wrapS=fi,Ht.wrapT=fi,Ht.generateMipmaps=!1,Ht.needsUpdate=!0),Ht}class au{constructor(n={}){const{canvas:t=Ca(),context:i=null,depth:s=!0,stencil:a=!1,alpha:u=!1,antialias:S=!1,premultipliedAlpha:N=!0,preserveDrawingBuffer:m=!1,powerPreference:w="default",failIfMajorPerformanceCaveat:C=!1,reversedDepthBuffer:g=!1,outputBufferType:E=Wt}=n;this.isWebGLRenderer=!0;let A;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");A=i.getContextAttributes().alpha}else A=u;const y=E,p=new Set([zr,Xr,qr]),f=new Set([Wt,ln,qn,Sn,Yr,Kr]),v=new Uint32Array(4),D=new Int32Array(4),R={textures:[],min:[],max:[],resolution:[]};let l=null,d=null;const r=[],h=[];let B=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$t,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const L=this;let O=!1,q=null,ie=null,I=null,re=null;this._outputColorSpace=vi;let te=0,K=0,le=null,W=-1,de=null;const Z=new Pt,b=new Pt;let F=null;const M=new lt(0);let V=0,j=t.width,ee=t.height,se=1,Pe=null,Ce=null;const be=new Pt(0,0,j,ee),Xe=new Pt(0,0,j,ee);let Ge=!1;const Ie=new Gr,Ke=new La;let qe=!1,ft=!1;const et=new yt,J=new ze,ae=new Pt,pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ee=!1;function ve(){return le===null?se:1}let T=i;function He(c,U){return t.getContext(c,U)}let me,Oe,oe,ke,Ne,Ve,_,o,G,fe,ne,ge,Se,$,P,Q,x,Y,z,he,ue,_e,we;try{const c={alpha:!0,depth:s,stencil:a,antialias:S,premultipliedAlpha:N,preserveDrawingBuffer:m,powerPreference:w,failIfMajorPerformanceCaveat:C};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Pa}`),t.addEventListener("webglcontextlost",Be,!1),t.addEventListener("webglcontextrestored",We,!1),t.addEventListener("webglcontextcreationerror",Te,!1),T===null){const U="webgl2";if(T=He(U,c),T===null)throw He(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Fe()}catch(c){throw t.removeEventListener("webglcontextlost",Be,!1),t.removeEventListener("webglcontextrestored",We,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),ct("WebGLRenderer: "+c.message),c}function Fe(){me=new lf(T),me.init(),ue=new $d(T,me),Oe=new Zc(T,me,n,ue),oe=new Yd(T,me),Oe.reversedDepthBuffer&&g&&oe.buffers.depth.setReversed(!0),ie=T.createFramebuffer(),I=T.createFramebuffer(),re=T.createFramebuffer(),ke=new df(T),Ne=new Id,Ve=new Kd(T,me,oe,Ne,Oe,ue,ke),_=new sf(L),o=new us(T),_e=new Kc(T,o),G=new cf(T,o,ke,_e),fe=new pf(T,G,o,_e,ke),Y=new uf(T,Oe,Ve),P=new Qc(Ne),ne=new Ud(L,_,me,Oe,_e,P),ge=new tu(L,Ne),Se=new yd,$=new Vd(me),x=new Yc(L,_,oe,fe,A,N),Q=new qd(L,fe,Oe),we=new nu(T,ke,Oe,oe),z=new $c(T,me,ke),he=new ff(T,me,ke),ke.programs=ne.programs,L.capabilities=Oe,L.extensions=me,L.properties=Ne,L.renderLists=Se,L.shadowMap=Q,L.state=oe,L.info=ke}y!==Wt&&(B=new mf(y,t.width,t.height,S,s,a));const ce=new jd(L,T);this.xr=ce,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){const c=me.get("WEBGL_lose_context");c&&c.loseContext()},this.forceContextRestore=function(){const c=me.get("WEBGL_lose_context");c&&c.restoreContext()},this.getPixelRatio=function(){return se},this.setPixelRatio=function(c){c!==void 0&&(se=c,this.setSize(j,ee,!1))},this.getSize=function(c){return c.set(j,ee)},this.setSize=function(c,U,X=!0){if(ce.isPresenting){it("WebGLRenderer: Can't change size while VR device is presenting.");return}j=c,ee=U,t.width=Math.floor(c*se),t.height=Math.floor(U*se),X===!0&&(t.style.width=c+"px",t.style.height=U+"px"),B!==null&&B.setSize(t.width,t.height),this.setViewport(0,0,c,U)},this.getDrawingBufferSize=function(c){return c.set(j*se,ee*se).floor()},this.setDrawingBufferSize=function(c,U,X){j=c,ee=U,se=X,t.width=Math.floor(c*X),t.height=Math.floor(U*X),this.setViewport(0,0,c,U)},this.setEffects=function(c){if(y===Wt){ct("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(c){for(let U=0;U<c.length;U++)if(c[U].isOutputPass===!0){it("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(c||[])},this.getCurrentViewport=function(c){return c.copy(Z)},this.getViewport=function(c){return c.copy(be)},this.setViewport=function(c,U,X,H){c.isVector4?be.set(c.x,c.y,c.z,c.w):be.set(c,U,X,H),oe.viewport(Z.copy(be).multiplyScalar(ve()).round())},this.getScissor=function(c){return c.copy(Xe)},this.setScissor=function(c,U,X,H){c.isVector4?Xe.set(c.x,c.y,c.z,c.w):Xe.set(c,U,X,H),oe.scissor(b.copy(Xe).multiplyScalar(ve()).round())},this.getScissorTest=function(){return Ge},this.setScissorTest=function(c){oe.setScissorTest(Ge=c)},this.setOpaqueSort=function(c){Pe=c},this.setTransparentSort=function(c){Ce=c},this.getClearColor=function(c){return c.copy(x.getClearColor())},this.setClearColor=function(){x.setClearColor(...arguments)},this.getClearAlpha=function(){return x.getClearAlpha()},this.setClearAlpha=function(){x.setClearAlpha(...arguments)},this.clear=function(c=!0,U=!0,X=!0){let H=0;if(c){let k=!1;if(le!==null){const xe=le.texture.format;k=p.has(xe)}if(k){const xe=le.texture.type,Le=f.has(xe),Me=x.getClearColor(),Re=x.getClearAlpha(),ye=Me.r,Ye=Me.g,Ze=Me.b;Le?(v[0]=ye,v[1]=Ye,v[2]=Ze,v[3]=Re,T.clearBufferuiv(T.COLOR,0,v)):(D[0]=ye,D[1]=Ye,D[2]=Ze,D[3]=Re,T.clearBufferiv(T.COLOR,0,D))}else H|=T.COLOR_BUFFER_BIT}U&&(H|=T.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(H|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&T.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(c){c.setRenderer(this),q=c},this.dispose=function(){t.removeEventListener("webglcontextlost",Be,!1),t.removeEventListener("webglcontextrestored",We,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),x.dispose(),Se.dispose(),$.dispose(),Ve.dispose(),Ne.dispose(),_.dispose(),fe.dispose(),G.dispose(),_e.dispose(),we.dispose(),ne.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",fn),ce.removeEventListener("sessionend",dn),Bt.stop()};function Be(c){c.preventDefault(),Ci("WebGLRenderer: Context Lost."),O=!0}function We(){Ci("WebGLRenderer: Context Restored."),O=!1;const c=ke.autoReset,U=Q.enabled,X=Q.autoUpdate,H=Q.needsUpdate,k=Q.type;Fe(),ke.autoReset=c,Q.enabled=U,Q.autoUpdate=X,Q.needsUpdate=H,Q.type=k}function Te(c){ct("WebGLRenderer: A WebGL context could not be created. Reason: ",c.statusMessage)}function tt(c){const U=c.target;U.removeEventListener("dispose",tt),ht(U)}function ht(c){Lt(c),Ne.remove(c)}function Lt(c){const U=Ne.get(c).programs;U!==void 0&&(U.forEach(function(X){ne.releaseProgram(X)}),c.isShaderMaterial&&ne.releaseShaderCache(c))}this.renderBufferDirect=function(c,U,X,H,k,xe){U===null&&(U=pe);const Le=k.isMesh&&k.matrixWorld.determinantAffine()<0,Me=Aa(c,U,X,H,k);oe.setMaterial(H,Le);let Re=X.index,ye=1;if(H.wireframe===!0){if(Re=G.getWireframeAttribute(X),Re===void 0)return;ye=2}const Ye=X.drawRange,Ze=X.attributes.position;let De=Ye.start*ye,Qe=(Ye.start+Ye.count)*ye;xe!==null&&(De=Math.max(De,xe.start*ye),Qe=Math.min(Qe,(xe.start+xe.count)*ye)),Re!==null?(De=Math.max(De,0),Qe=Math.min(Qe,Re.count)):Ze!=null&&(De=Math.max(De,0),Qe=Math.min(Qe,Ze.count));const mt=Qe-De;if(mt<0||mt===1/0)return;_e.setup(k,H,Me,X,Re);let ot,at=z;if(Re!==null&&(ot=o.get(Re),at=he,at.setIndex(ot)),k.isMesh)H.wireframe===!0?(oe.setLineWidth(H.wireframeLinewidth*ve()),at.setMode(T.LINES)):at.setMode(T.TRIANGLES);else if(k.isLine){let Tt=H.linewidth;Tt===void 0&&(Tt=1),oe.setLineWidth(Tt*ve()),k.isLineSegments?at.setMode(T.LINES):k.isLineLoop?at.setMode(T.LINE_LOOP):at.setMode(T.LINE_STRIP)}else k.isPoints?at.setMode(T.POINTS):k.isSprite&&at.setMode(T.TRIANGLES);if(k.isBatchedMesh)if(me.get("WEBGL_multi_draw"))at.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const Tt=k._multiDrawStarts,Ue=k._multiDrawCounts,bt=k._multiDrawCount,nt=Re?o.get(Re).bytesPerElement:1,tn=Ne.get(H).currentProgram.getUniforms();for(let At=0;At<bt;At++)tn.setValue(T,"_gl_DrawID",At),at.render(Tt[At]/nt,Ue[At])}else if(k.isInstancedMesh)at.renderInstances(De,mt,k.count);else if(X.isInstancedBufferGeometry){const Tt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Ue=Math.min(X.instanceCount,Tt);at.renderInstances(De,mt,Ue)}else at.render(De,mt)};function xn(c,U,X,H){q!==null&&c.isNodeMaterial&&q.setObject(H,c),qe===!0&&P.setState(c,X,!1),c.transparent===!0&&c.side===Kt&&c.forceSinglePass===!1?(c.side=wt,c.needsUpdate=!0,An(c,U,H),c.side=Dn,c.needsUpdate=!0,An(c,U,H),c.side=Kt):An(c,U,H)}this.compile=function(c,U,X=null){X===null&&(X=c),q!==null&&q.renderStart(c,U,X),d=$.get(X),d.init(U),h.push(d),X.traverseVisible(function(k){k.isLight&&k.layers.test(U.layers)&&(d.pushLight(k),k.castShadow&&d.pushShadow(k))}),c!==X&&c.traverseVisible(function(k){k.isLight&&k.layers.test(U.layers)&&(d.pushLight(k),k.castShadow&&d.pushShadow(k))}),d.setupLights(),q!==null&&q.updateLights(d.state.lightsArray),ft=this.localClippingEnabled,qe=P.init(this.clippingPlanes,ft),qe===!0&&P.setGlobalState(this.clippingPlanes,U),q!==null&&Q.render(d.state.shadowsArray,X,U);const H=new Set;return c.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const xe=k.material;if(xe)if(Array.isArray(xe))for(let Le=0;Le<xe.length;Le++){const Me=xe[Le];xn(Me,X,U,k),H.add(Me)}else xn(xe,X,U,k),H.add(xe)}),d=h.pop(),q!==null&&q.renderEnd(),H},this.compileAsync=function(c,U,X=null){const H=this.compile(c,U,X);return new Promise(k=>{function xe(){if(H.forEach(function(Le){const Re=Ne.get(Le).currentProgram;(Re===void 0||Re.isReady())&&H.delete(Le)}),H.size===0){k(c);return}setTimeout(xe,10)}me.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let cn=null;function Qn(c){cn&&cn(c)}function fn(){Bt.stop()}function dn(){Bt.start()}const Bt=new da;Bt.setAnimationLoop(Qn),typeof self<"u"&&Bt.setContext(self),this.setAnimationLoop=function(c){cn=c,ce.setAnimationLoop(c),c===null?Bt.stop():Bt.start()},ce.addEventListener("sessionstart",fn),ce.addEventListener("sessionend",dn),this.render=function(c,U){if(U!==void 0&&U.isCamera!==!0){ct("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;q!==null&&q.renderStart(c,U);const X=ce.enabled===!0&&ce.isPresenting===!0,H=B!==null&&(le===null||X)&&B.begin(L,le);if(c.matrixWorldAutoUpdate===!0&&c.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(B===null||B.isCompositing()===!1)&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(U),U=ce.getCamera()),c.isScene===!0&&c.onBeforeRender(L,c,U,le),d=$.get(c,h.length),d.init(U),d.state.textureUnits=Ve.getTextureUnits(),h.push(d),et.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?Ke.setFromArrayCamera(U):Ie.setFromProjectionMatrix(et,Pi,U.reversedDepth),ft=this.localClippingEnabled,qe=P.init(this.clippingPlanes,ft),l=Se.get(c,r.length),l.init(),r.push(l),this.info.render.frame++,ce.enabled===!0&&ce.isPresenting===!0){const Le=L.xr.getDepthSensingMesh();Le!==null&&un(Le,U,-1/0,L.sortObjects)}un(c,U,0,L.sortObjects),l.finish(),q!==null&&q.updateLights(d.state.lightsArray),L.sortObjects===!0&&l.sort(Pe,Ce),Ee=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,Ee&&x.addToRenderList(l,c),this.info.autoReset===!0&&this.info.reset(),qe===!0&&P.beginShadows();const k=d.state.shadowsArray;if(Q.render(k,c,U),qe===!0&&P.endShadows(),(H&&B.hasRenderPass())===!1){const Le=l.opaque,Me=l.transmissive;if(d.setupLights(),U.isArrayCamera){const Re=U.cameras;if(Me.length>0)for(let ye=0,Ye=Re.length;ye<Ye;ye++){const Ze=Re[ye];Gt(Le,Me,c,Ze)}Ee&&x.render(c);for(let ye=0,Ye=Re.length;ye<Ye;ye++){const Ze=Re[ye];Xt(l,c,Ze,Ze.viewport)}}else Me.length>0&&Gt(Le,Me,c,U),Ee&&x.render(c),Xt(l,c,U)}le!==null&&K===0&&(Ve.updateMultisampleRenderTarget(le),Ve.updateRenderTargetMipmap(le)),H&&B.end(L),c.isScene===!0&&c.onAfterRender(L,c,U),_e.resetDefaultState(),W=-1,de=null,h.pop(),h.length>0?(d=h[h.length-1],Ve.setTextureUnits(d.state.textureUnits),qe===!0&&P.setGlobalState(L.clippingPlanes,d.state.camera)):d=null,r.pop(),r.length>0?l=r[r.length-1]:l=null,q!==null&&q.renderEnd()};function un(c,U,X,H){if(c.visible===!1)return;if(c.layers.test(U.layers)){if(c.isGroup)X=c.renderOrder;else if(c.isLOD)c.autoUpdate===!0&&c.update(U);else if(c.isLight)d.pushLight(c),c.castShadow&&d.pushShadow(c);else if(c.isSprite){const Le=U.isArrayCamera?Ke:Ie;if(!c.frustumCulled||c.intersectsFrustum(Le)){H&&ae.setFromMatrixPosition(c.matrixWorld).applyMatrix4(et);const Me=fe.update(c),Re=c.material;Re.visible&&l.push(c,Me,Re,X,ae.z,null,U)}}else if(c.isMesh||c.isLine||c.isPoints){const Le=U.isArrayCamera?Ke:Ie;if(!c.frustumCulled||c.intersectsFrustum(Le)){const Me=fe.update(c),Re=c.material;if(H&&(c.boundingSphere!==void 0?(c.boundingSphere===null&&c.computeBoundingSphere(),ae.copy(c.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),ae.copy(Me.boundingSphere.center)),ae.applyMatrix4(c.matrixWorld).applyMatrix4(et)),Array.isArray(Re)){const ye=Me.groups;for(let Ye=0,Ze=ye.length;Ye<Ze;Ye++){const De=ye[Ye],Qe=Re[De.materialIndex];Qe&&Qe.visible&&l.push(c,Me,Qe,X,ae.z,De,U)}}else Re.visible&&l.push(c,Me,Re,X,ae.z,null,U)}}}const xe=c.children;for(let Le=0,Me=xe.length;Le<Me;Le++)un(xe[Le],U,X,H)}function Xt(c,U,X,H){const{opaque:k,transmissive:xe,transparent:Le}=c;d.setupLightsView(X),qe===!0&&P.setGlobalState(L.clippingPlanes,X),H&&oe.viewport(Z.copy(H)),k.length>0&&qt(k,U,X),xe.length>0&&qt(xe,U,X),Le.length>0&&qt(Le,U,X),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function Gt(c,U,X,H){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(d.state.transmissionRenderTarget[H.id]===void 0){const De=me.has("EXT_color_buffer_half_float")||me.has("EXT_color_buffer_float");d.state.transmissionRenderTarget[H.id]=new zt(1,1,{generateMipmaps:!0,type:De?Qt:Wt,minFilter:an,samples:Math.max(4,Oe.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pt.workingColorSpace})}const xe=d.state.transmissionRenderTarget[H.id],Le=H.viewport||Z;xe.setSize(Le.z*L.transmissionResolutionScale,Le.w*L.transmissionResolutionScale);const Me=L.getRenderTarget(),Re=L.getActiveCubeFace(),ye=L.getActiveMipmapLevel();L.setRenderTarget(xe),L.getClearColor(M),V=L.getClearAlpha(),V<1&&L.setClearColor(16777215,.5),L.clear(),Ee&&x.render(X);const Ye=L.toneMapping;L.toneMapping=$t;const Ze=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),d.setupLightsView(H),qe===!0&&P.setGlobalState(L.clippingPlanes,H),qt(c,X,H),Ve.updateMultisampleRenderTarget(xe),Ve.updateRenderTargetMipmap(xe),me.has("WEBGL_multisampled_render_to_texture")===!1){let De=!1;for(let Qe=0,mt=U.length;Qe<mt;Qe++){const ot=U[Qe],{object:at,geometry:Tt,material:Ue,group:bt}=ot;if(Ue.side===Kt&&at.layers.test(H.layers)){const nt=Ue.side;Ue.side=wt,Ue.needsUpdate=!0,On(at,X,H,Tt,Ue,bt),Ue.side=nt,Ue.needsUpdate=!0,De=!0}}De===!0&&(Ve.updateMultisampleRenderTarget(xe),Ve.updateRenderTargetMipmap(xe))}L.setRenderTarget(Me,Re,ye),L.setClearColor(M,V),Ze!==void 0&&(H.viewport=Ze),L.toneMapping=Ye}function qt(c,U,X){const H=U.isScene===!0?U.overrideMaterial:null;for(let k=0,xe=c.length;k<xe;k++){const Le=c[k],{object:Me,geometry:Re,group:ye}=Le;let Ye=Le.material;Ye.allowOverride===!0&&H!==null&&(Ye=H),Me.layers.test(X.layers)&&On(Me,U,X,Re,Ye,ye)}}function On(c,U,X,H,k,xe){q!==null&&k.isNodeMaterial&&q.setObject(c,k),c.onBeforeRender(L,U,X,H,k,xe),c.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,c.matrixWorld),c.normalMatrix.getNormalMatrix(c.modelViewMatrix),k.onBeforeRender(L,U,X,H,c,xe),k.transparent===!0&&k.side===Kt&&k.forceSinglePass===!1?(k.side=wt,k.needsUpdate=!0,L.renderBufferDirect(X,U,H,k,c,xe),k.side=Dn,k.needsUpdate=!0,L.renderBufferDirect(X,U,H,k,c,xe),k.side=Kt):L.renderBufferDirect(X,U,H,k,c,xe),c.onAfterRender(L,U,X,H,k,xe)}function Tn(c){let U=0;for(const X of c)X.texture!==null&&U++;return U}function An(c,U,X){U.isScene!==!0&&(U=pe);const H=Ne.get(c),k=d.state.lights,xe=d.state.shadowsArray,Le=k.state.version,Me=ne.getParameters(c,k.state,xe,U,X,d.state.lightProbeGridArray),Re=ne.getProgramCacheKey(Me);let ye=H.programs;H.environment=c.isMeshStandardMaterial||c.isMeshLambertMaterial||c.isMeshPhongMaterial?U.environment:null,H.fog=U.fog;const Ye=c.isMeshStandardMaterial||c.isMeshLambertMaterial&&!c.envMap||c.isMeshPhongMaterial&&!c.envMap;H.envMap=_.get(c.envMap||H.environment,Ye),H.envMapRotation=H.environment!==null&&c.envMap===null?U.environmentRotation:c.envMapRotation,ye===void 0&&(c.addEventListener("dispose",tt),ye=new Map,H.programs=ye,H.programVariants=new Map);let Ze=ye.get(Re);if(Ze!==void 0){if(H.currentProgram===Ze&&H.lightsStateVersion===Le)return Ai(c,Me),Ze}else Me.uniforms=ne.getUniforms(c),q!==null&&c.isNodeMaterial&&q.build(c,X,Me),c.onBeforeCompile(Me,L),Ze=ne.acquireProgram(Me,Re),ye.set(Re,Ze),H.uniforms=Me.uniforms;const De=H.uniforms;return(!c.isShaderMaterial&&!c.isRawShaderMaterial||c.clipping===!0)&&(De.clippingPlanes=P.uniform),Ai(c,Me),H.needsLights=ba(c),H.lightsStateVersion=Le,H.needsLights&&(De.ambientLightColor.value=k.state.ambient,De.lightProbe.value=k.state.probe,De.sunLights.value=k.state.sun,De.sunLightShadows.value=k.state.sunShadow,De.directionalLights.value=k.state.directional,De.directionalLightShadows.value=k.state.directionalShadow,De.spotLights.value=k.state.spot,De.spotLightShadows.value=k.state.spotShadow,De.rectAreaLights.value=k.state.rectArea,De.ltc_1.value=k.state.rectAreaLTC1,De.ltc_2.value=k.state.rectAreaLTC2,De.pointLights.value=k.state.point,De.pointLightShadows.value=k.state.pointShadow,De.hemisphereLights.value=k.state.hemi,De.sunShadowMatrix.value=k.state.sunShadowMatrix,De.sunShadowCascade.value=k.state.sunShadowCascade,De.directionalShadowMatrix.value=k.state.directionalShadowMatrix,De.spotLightMatrix.value=k.state.spotLightMatrix,De.spotLightMap.value=k.state.spotLightMap,De.pointShadowMatrix.value=k.state.pointShadowMatrix),H.numLightProbeGrids=Tn(d.state.lightProbeGridArray),H.currentProgram=Ze,H.uniformsList=null,Ze}function Ta(c,U,X,H,k){const xe=Ne.get(c),Le=xe.currentProgram.id+","+H+","+k;let Me=xe.programVariants.get(Le);return Me===void 0?(Me=An(c,U,X),xe.programVariants.set(Le,Me)):(xe.currentProgram=Me,xe.uniformsList=null,xe.outputColorSpace=H,xe.toneMapping=k),Me}function Ti(c){if(c.uniformsList===null){const U=c.currentProgram.getUniforms();c.uniformsList=Xn.seqWithValue(U.seq,c.uniforms)}return c.uniformsList}function Ai(c,U){const X=Ne.get(c);X.outputColorSpace=U.outputColorSpace,X.batching=U.batching,X.batchingColor=U.batchingColor,X.instancing=U.instancing,X.instancingColor=U.instancingColor,X.instancingMorph=U.instancingMorph,X.skinning=U.skinning,X.morphTargets=U.morphTargets,X.morphNormals=U.morphNormals,X.morphColors=U.morphColors,X.morphTargetsCount=U.morphTargetsCount,X.numClippingPlanes=U.numClippingPlanes,X.numIntersection=U.numClipIntersection,X.vertexAlphas=U.vertexAlphas,X.vertexTangents=U.vertexTangents,X.toneMapping=U.toneMapping}function Aa(c,U,X,H,k){U.isScene!==!0&&(U=pe),Ve.resetTextureUnits();const xe=U.fog,Le=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?U.environment:null,Me=le===null?L.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:pt.workingColorSpace,Re=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,ye=_.get(H.envMap||Le,Re),Ye=H.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Ze=!!X.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),De=!!X.morphAttributes.position,Qe=!!X.morphAttributes.normal,mt=!!X.morphAttributes.color;let ot=$t;H.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(ot=L.toneMapping);const at=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Tt=at!==void 0?at.length:0,Ue=Ne.get(H),bt=d.state.lights;if(qe===!0&&(ft===!0||c!==de)){const dt=c===de&&H.id===W;P.setState(H,c,dt)}let nt=!1,tn=!1;H.version===Ue.__version?Ue.needsLights&&Ue.lightsStateVersion!==bt.state.version||k.isBatchedMesh&&Ue.batching===!1||!k.isBatchedMesh&&Ue.batching===!0||k.isBatchedMesh&&Ue.batchingColor===!0&&k._colorsTexture===null||k.isBatchedMesh&&Ue.batchingColor===!1&&k._colorsTexture!==null||k.isInstancedMesh&&Ue.instancing===!1||!k.isInstancedMesh&&Ue.instancing===!0||k.isSkinnedMesh&&Ue.skinning===!1||!k.isSkinnedMesh&&Ue.skinning===!0||k.isInstancedMesh&&Ue.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Ue.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Ue.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Ue.instancingMorph===!1&&k.morphTexture!==null||Ue.envMap!==ye||H.fog===!0&&Ue.fog!==xe||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==P.numPlanes||Ue.numIntersection!==P.numIntersection)||Ue.vertexAlphas!==Ye||Ue.vertexTangents!==Ze||Ue.morphTargets!==De||Ue.morphNormals!==Qe||Ue.morphColors!==mt||Ue.morphTargetsCount!==Tt||Ue.numLightProbeGrids!==Tn(d.state.lightProbeGridArray)?nt=!0:(Ue.outputColorSpace!==Me||Ue.toneMapping!==ot)&&(tn=!0):(nt=!0,Ue.__version=H.version);let At=Ue.currentProgram;(nt===!0||tn===!0)&&(At=tn===!0?Ta(H,U,k,Me,ot):An(H,U,k),q&&H.isNodeMaterial&&q.onUpdateProgram(H,At,Ue));let Fn=!1,Jt=!1,nn=!1;const je=At.getUniforms(),Mt=Ue.uniforms;if(oe.useProgram(At.program)&&(Fn=!0,Jt=!0,nn=!0),H.id!==W&&(W=H.id,Jt=!0),Fn||de!==c){oe.buffers.depth.getReversed()&&c.reversedDepth!==!0&&(c._reversedDepth=!0,c.updateProjectionMatrix()),je.setValue(T,"projectionMatrix",c.projectionMatrix),je.setValue(T,"viewMatrix",c.matrixWorldInverse);const Et=je.map.cameraPosition;Et!==void 0&&Et.setValue(T,J.setFromMatrixPosition(c.matrixWorld)),Oe.logarithmicDepthBuffer&&je.setValue(T,"logDepthBufFC",2/(Math.log(c.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&je.setValue(T,"isOrthographic",c.isOrthographicCamera===!0),de!==c&&(de=c,Jt=!0,nn=!0)}if(Ue.needsLights&&(bt.state.sunShadowMap.length>0&&je.setValue(T,"sunShadowMap",bt.state.sunShadowMap,Ve),bt.state.directionalShadowMap.length>0&&je.setValue(T,"directionalShadowMap",bt.state.directionalShadowMap,Ve),bt.state.spotShadowMap.length>0&&je.setValue(T,"spotShadowMap",bt.state.spotShadowMap,Ve),bt.state.pointShadowMap.length>0&&je.setValue(T,"pointShadowMap",bt.state.pointShadowMap,Ve)),k.isSkinnedMesh){je.setOptional(T,k,"bindMatrix"),je.setOptional(T,k,"bindMatrixInverse");const dt=k.skeleton;dt&&(dt.boneTexture===null&&dt.computeBoneTexture(),je.setValue(T,"boneTexture",dt.boneTexture,Ve))}k.isBatchedMesh&&(je.setOptional(T,k,"batchingTexture"),je.setValue(T,"batchingTexture",k._matricesTexture,Ve),je.setOptional(T,k,"batchingIdTexture"),je.setValue(T,"batchingIdTexture",k._indirectTexture,Ve),je.setOptional(T,k,"batchingColorTexture"),k._colorsTexture!==null&&je.setValue(T,"batchingColorTexture",k._colorsTexture,Ve));const Ut=X.morphAttributes;if((Ut.position!==void 0||Ut.normal!==void 0||Ut.color!==void 0)&&Y.update(k,X,At),(Jt||Ue.receiveShadow!==k.receiveShadow)&&(Ue.receiveShadow=k.receiveShadow,je.setValue(T,"receiveShadow",k.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&U.environment!==null&&(Mt.envMapIntensity.value=U.environmentIntensity),Mt.dfgLUT!==void 0&&(Mt.dfgLUT.value=ru()),Jt){if(je.setValue(T,"toneMappingExposure",L.toneMappingExposure),Ue.needsLights&&Ra(Mt,nn),xe&&H.fog===!0&&ge.refreshFogUniforms(Mt,xe),ge.refreshMaterialUniforms(Mt,H,se,ee,d.state.transmissionRenderTarget[c.id]),Ue.needsLights&&Ue.numLightProbeGrids>0){const dt=R;let Et=0;for(const Yt of d.state.lightProbeGridArray)Yt.texture!==null&&(dt.textures[Et]=Yt.texture,dt.min[Et]=Yt.boundingBox.min,dt.max[Et]=Yt.boundingBox.max,dt.resolution[Et]=Yt.resolution,Et++);for(const Yt in dt)dt[Yt].length=Et;Mt.probesSH.value=dt.textures,Mt.probesMin.value=dt.min,Mt.probesMax.value=dt.max,Mt.probesResolution.value=dt.resolution}Xn.upload(T,Ti(Ue),Mt,Ve)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Xn.upload(T,Ti(Ue),Mt,Ve),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&je.setValue(T,"center",k.center),je.setValue(T,"modelViewMatrix",k.modelViewMatrix),je.setValue(T,"normalMatrix",k.normalMatrix),je.setValue(T,"modelMatrix",k.matrixWorld),H.uniformsGroups!==void 0){const dt=H.uniformsGroups;for(let Et=0,Yt=dt.length;Et<Yt;Et++){const bi=dt[Et];we.update(bi,At),we.bind(bi,At)}}return At}function Ra(c,U){c.ambientLightColor.needsUpdate=U,c.lightProbe.needsUpdate=U,c.sunLights.needsUpdate=U,c.sunLightShadows.needsUpdate=U,c.directionalLights.needsUpdate=U,c.directionalLightShadows.needsUpdate=U,c.pointLights.needsUpdate=U,c.pointLightShadows.needsUpdate=U,c.spotLights.needsUpdate=U,c.spotLightShadows.needsUpdate=U,c.rectAreaLights.needsUpdate=U,c.hemisphereLights.needsUpdate=U}function ba(c){return c.isMeshLambertMaterial||c.isMeshToonMaterial||c.isMeshPhongMaterial||c.isMeshStandardMaterial||c.isShadowMaterial||c.isShaderMaterial&&c.lights===!0}this.getActiveCubeFace=function(){return te},this.getActiveMipmapLevel=function(){return K},this.getRenderTarget=function(){return le},this.setRenderTargetTextures=function(c,U,X){const H=Ne.get(c);H.__autoAllocateDepthBuffer=c.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Ne.get(c.texture).__webglTexture=U,Ne.get(c.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:X,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(c,U){const X=Ne.get(c);X.__webglFramebuffer=U,X.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(c,U=0,X=0){le=c,te=U,K=X;let H=null,k=!1,xe=!1;if(c){const Me=Ne.get(c);if(Me.__useDefaultFramebuffer!==void 0){oe.bindFramebuffer(T.FRAMEBUFFER,Me.__webglFramebuffer),Z.copy(c.viewport),b.copy(c.scissor),F=c.scissorTest,oe.viewport(Z),oe.scissor(b),oe.setScissorTest(F),W=-1;return}else if(Me.__webglFramebuffer===void 0)Ve.setupRenderTarget(c);else if(Me.__hasExternalTextures)Ve.rebindTextures(c,Ne.get(c.texture).__webglTexture,Ne.get(c.depthTexture).__webglTexture);else if(c.depthBuffer){const Ye=c.depthTexture;if(Me.__boundDepthTexture!==Ye){if(Ye!==null&&Ne.has(Ye)&&(c.width!==Ye.image.width||c.height!==Ye.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(c)}}const Re=c.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(xe=!0);const ye=Ne.get(c).__webglFramebuffer;c.isWebGLCubeRenderTarget?(Array.isArray(ye[U])?H=ye[U][X]:H=ye[U],k=!0):c.samples>0&&Ve.useMultisampledRTT(c)===!1?H=Ne.get(c).__webglMultisampledFramebuffer:Array.isArray(ye)?H=ye[X]:H=ye,Z.copy(c.viewport),b.copy(c.scissor),F=c.scissorTest}else Z.copy(be).multiplyScalar(se).floor(),b.copy(Xe).multiplyScalar(se).floor(),F=Ge;if(X!==0&&(H=ie),oe.bindFramebuffer(T.FRAMEBUFFER,H)&&oe.drawBuffers(c,H),oe.viewport(Z),oe.scissor(b),oe.setScissorTest(F),k){const Me=Ne.get(c.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+U,Me.__webglTexture,X)}else if(xe){const Me=U;for(let Re=0;Re<c.textures.length;Re++){const ye=Ne.get(c.textures[Re]);T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0+Re,ye.__webglTexture,X,Me)}}else if(c!==null&&X!==0){const Me=Ne.get(c.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Me.__webglTexture,X)}W=-1};function Ri(c){const U=Ne.get(c);return(U.__readFormat!==c.format||U.__readType!==c.type)&&(U.__readFormat=c.format,U.__readType=c.type,U.__formatReadable=Oe.textureFormatReadable(c.format),U.__typeReadable=Oe.textureTypeReadable(c.type)),U}this.readRenderTargetPixels=function(c,U,X,H,k,xe,Le,Me=0){if(!(c&&c.isWebGLRenderTarget)){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=Ne.get(c).__webglFramebuffer;if(c.isWebGLCubeRenderTarget&&Le!==void 0&&(Re=Re[Le],Array.isArray(Re)&&(Re=Re[0])),Re){oe.bindFramebuffer(T.FRAMEBUFFER,Re);try{const ye=c.textures[Me],Ye=ye.format,Ze=ye.type;c.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+Me);const De=Ri(ye);if(De.__formatReadable===!1){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(De.__typeReadable===!1){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=c.width-H&&X>=0&&X<=c.height-k&&T.readPixels(U,X,H,k,ue.convert(Ye),ue.convert(Ze),xe)}finally{const ye=le!==null?Ne.get(le).__webglFramebuffer:null;oe.bindFramebuffer(T.FRAMEBUFFER,ye)}}},this.readRenderTargetPixelsAsync=async function(c,U,X,H,k,xe,Le,Me=0){if(!(c&&c.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=Ne.get(c).__webglFramebuffer;if(c.isWebGLCubeRenderTarget&&Le!==void 0&&(Re=Re[Le],Array.isArray(Re)&&(Re=Re[0])),Re)if(U>=0&&U<=c.width-H&&X>=0&&X<=c.height-k){oe.bindFramebuffer(T.FRAMEBUFFER,Re);const ye=c.textures[Me],Ye=ye.format,Ze=ye.type;c.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+Me);const De=Ri(ye);if(De.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(De.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Qe=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,Qe),T.bufferData(T.PIXEL_PACK_BUFFER,xe.byteLength,T.STREAM_READ),T.readPixels(U,X,H,k,ue.convert(Ye),ue.convert(Ze),0),T.bindBuffer(T.PIXEL_PACK_BUFFER,null);const mt=le!==null?Ne.get(le).__webglFramebuffer:null;oe.bindFramebuffer(T.FRAMEBUFFER,mt);const ot=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await wa(T,ot,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,Qe),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,xe),T.bindBuffer(T.PIXEL_PACK_BUFFER,null),T.deleteBuffer(Qe),T.deleteSync(ot),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(c,U=null,X=0){const H=Math.pow(2,-X),k=Math.floor(c.image.width*H),xe=Math.floor(c.image.height*H),Le=U!==null?U.x:0,Me=U!==null?U.y:0;Ve.setTexture2D(c,0),T.copyTexSubImage2D(T.TEXTURE_2D,X,0,0,Le,Me,k,xe),oe.unbindTexture()},this.copyTextureToTexture=function(c,U,X=null,H=null,k=0,xe=0){let Le,Me,Re,ye,Ye,Ze,De,Qe,mt;const ot=c.isCompressedTexture?c.mipmaps[xe]:c.image;if(X!==null)Le=X.max.x-X.min.x,Me=X.max.y-X.min.y,Re=X.isBox3?X.max.z-X.min.z:1,ye=X.min.x,Ye=X.min.y,Ze=X.isBox3?X.min.z:0;else{const je=Math.pow(2,-k);Le=Math.floor(ot.width*je),Me=Math.floor(ot.height*je),c.isDataArrayTexture?Re=ot.depth:c.isData3DTexture?Re=Math.floor(ot.depth*je):Re=1,ye=0,Ye=0,Ze=0}H!==null?(De=H.x,Qe=H.y,mt=H.z):(De=0,Qe=0,mt=0);const at=ue.convert(U.format),Tt=ue.convert(U.type);let Ue;U.isData3DTexture?(Ve.setTexture3D(U,0),Ue=T.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Ve.setTexture2DArray(U,0),Ue=T.TEXTURE_2D_ARRAY):(Ve.setTexture2D(U,0),Ue=T.TEXTURE_2D),oe.activeTexture(T.TEXTURE0),oe.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,U.flipY),oe.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),oe.pixelStorei(T.UNPACK_ALIGNMENT,U.unpackAlignment);const bt=oe.getParameter(T.UNPACK_ROW_LENGTH),nt=oe.getParameter(T.UNPACK_IMAGE_HEIGHT),tn=oe.getParameter(T.UNPACK_SKIP_PIXELS),At=oe.getParameter(T.UNPACK_SKIP_ROWS),Fn=oe.getParameter(T.UNPACK_SKIP_IMAGES);oe.pixelStorei(T.UNPACK_ROW_LENGTH,ot.width),oe.pixelStorei(T.UNPACK_IMAGE_HEIGHT,ot.height),oe.pixelStorei(T.UNPACK_SKIP_PIXELS,ye),oe.pixelStorei(T.UNPACK_SKIP_ROWS,Ye),oe.pixelStorei(T.UNPACK_SKIP_IMAGES,Ze);const Jt=c.isDataArrayTexture||c.isData3DTexture,nn=U.isDataArrayTexture||U.isData3DTexture;if(c.isDepthTexture){const je=Ne.get(c),Mt=Ne.get(U),Ut=Ne.get(je.__renderTarget),dt=Ne.get(Mt.__renderTarget);oe.bindFramebuffer(T.READ_FRAMEBUFFER,Ut.__webglFramebuffer),oe.bindFramebuffer(T.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let Et=0;Et<Re;Et++)Jt&&(T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Ne.get(c).__webglTexture,k,Ze+Et),T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Ne.get(U).__webglTexture,xe,mt+Et)),T.blitFramebuffer(ye,Ye,ye+Le,Ye+Me,De,Qe,De+Le,Qe+Me,T.DEPTH_BUFFER_BIT,T.NEAREST);oe.bindFramebuffer(T.READ_FRAMEBUFFER,null),oe.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else if(k!==0||c.isRenderTargetTexture||Ne.has(c)){const je=Ne.get(c),Mt=Ne.get(U);oe.bindFramebuffer(T.READ_FRAMEBUFFER,I),oe.bindFramebuffer(T.DRAW_FRAMEBUFFER,re);for(let Ut=0;Ut<Re;Ut++)Jt?T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,je.__webglTexture,k,Ze+Ut):T.framebufferTexture2D(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,je.__webglTexture,k),nn?T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Mt.__webglTexture,xe,mt+Ut):T.framebufferTexture2D(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Mt.__webglTexture,xe),k!==0?T.blitFramebuffer(ye,Ye,ye+Le,Ye+Me,De,Qe,De+Le,Qe+Me,T.COLOR_BUFFER_BIT,T.NEAREST):nn?T.copyTexSubImage3D(Ue,xe,De,Qe,mt+Ut,ye,Ye,Le,Me):T.copyTexSubImage2D(Ue,xe,De,Qe,ye,Ye,Le,Me);oe.bindFramebuffer(T.READ_FRAMEBUFFER,null),oe.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else nn?c.isDataTexture||c.isData3DTexture?T.texSubImage3D(Ue,xe,De,Qe,mt,Le,Me,Re,at,Tt,ot.data):U.isCompressedArrayTexture?T.compressedTexSubImage3D(Ue,xe,De,Qe,mt,Le,Me,Re,at,ot.data):T.texSubImage3D(Ue,xe,De,Qe,mt,Le,Me,Re,at,Tt,ot):c.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,xe,De,Qe,Le,Me,at,Tt,ot.data):c.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,xe,De,Qe,ot.width,ot.height,at,ot.data):T.texSubImage2D(T.TEXTURE_2D,xe,De,Qe,Le,Me,at,Tt,ot);oe.pixelStorei(T.UNPACK_ROW_LENGTH,bt),oe.pixelStorei(T.UNPACK_IMAGE_HEIGHT,nt),oe.pixelStorei(T.UNPACK_SKIP_PIXELS,tn),oe.pixelStorei(T.UNPACK_SKIP_ROWS,At),oe.pixelStorei(T.UNPACK_SKIP_IMAGES,Fn),xe===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&T.generateMipmap(Ue),oe.unbindTexture()},this.initRenderTarget=function(c){Ne.get(c).__webglFramebuffer===void 0&&Ve.setupRenderTarget(c)},this.initTexture=function(c){c.isCubeTexture?Ve.setTextureCube(c,0):c.isData3DTexture?Ve.setTexture3D(c,0):c.isDataArrayTexture||c.isCompressedArrayTexture?Ve.setTexture2DArray(c,0):Ve.setTexture2D(c,0),oe.unbindTexture()},this.resetState=function(){te=0,K=0,le=null,oe.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const t=this.getContext();t.drawingBufferColorSpace=pt._getDrawingBufferColorSpace(n),t.unpackColorSpace=pt._getUnpackColorSpace()}}const li=ut.projects,Nr={work:"Work · Record bins",featured:"Featured project",about:"About · Liner notes",resume:"Résumé",guide:"How to explore",contact:"Contact · Business card",picks:"My picks · Song and book"};function yr(e,n,t,i){var D;const s=e.classList.contains("liner-notes"),a=t&&((D=n.video)!=null&&D.src)&&n.video.captions?n.video:null,u=n.screens.length+(a?1:0),S=ds(n),N=_t(n.name);e.innerHTML=`<div class="tuner">
    <div class="channel"><h2>${N}</h2><span>${n.placeholder?"Placeholder · ":""}${t?"Featured":"Case study"}</span></div>
    <div class="program" tabindex="0" aria-label="${N} ${t?"walkthrough":"case study"}"></div>
    <div class="transport">
      <button data-prev aria-label="Previous slide">${zn("back")}</button>
      <output></output>
      <button data-next aria-label="Next slide">${zn("arrow")}</button>
      ${t?`<a href="#case/${n.id}">Full case study ${zn("arrow")}</a>`:"<button data-switch>View slides</button>"}
    </div>
  </div>`;const m=e.querySelector(".program"),w=e.querySelector("output"),C=document.createElement("div");C.className="track-position",C.setAttribute("aria-hidden","true"),m.after(C);function g(){const R=m.clientHeight,l=m.scrollHeight;C.hidden=R>=l,C.hidden||(C.style.setProperty("--position",m.scrollTop/l*100+"%"),C.style.setProperty("--portion",R/l*100+"%"))}m.addEventListener("scroll",g);const E=new ResizeObserver(g);E.observe(m);const A=e.querySelector("[data-switch]");let y=!t,p=i;function f(){var R;if((R=m.querySelector("video"))==null||R.pause(),y)m.innerHTML=`<article class="track-notes">
        ${s?"":`<img src="${_t(n.sleeve)}" alt="${_t(n.alt)}">
        <div class="track-meta">${_t(n.category)} · ${_t(n.year)}</div>`}
        <p class="synopsis">${_t(n.intro)}</p>
        ${s&&S?`<div class="profiles">${S}</div>`:""}
        <h3>The problem</h3><p>${_t(n.problem)}</p>
        <h3>My role</h3><p>${_t(n.role)}</p>
        <h3>Tools</h3><p>${n.tools.map(_t).join(" · ")}</p>
        <h3>Outcome</h3><p>${_t(n.outcome)}</p>
        ${!s&&S?`<div class="profiles">${S}</div>`:""}
      </article>`;else if(p<n.screens.length){const l=n.screens[p];m.innerHTML=`<figure><img src="${_t(l.src)}" alt="${_t(l.alt)}"><figcaption>${_t(l.step)}</figcaption></figure>`}else m.innerHTML=`<video controls playsinline preload="none" aria-label="${N} walkthrough" src="${_t(a.src)}">
        <track kind="captions" srclang="${_t(a.language||"en")}" label="${_t(a.label||"English")}" src="${_t(a.captions)}" default></video>`;w.textContent=y?"Notes":`${p+1} / ${u}`,A&&(A.textContent=y?"View slides":"Case notes"),m.scrollTop=0,g()}function v(R){p=y?R>0?0:u-1:(p+R+u)%u,y=!1,f()}return A&&(A.onclick=()=>{y=!y,f()}),e.querySelector("[data-prev]").onclick=()=>v(-1),e.querySelector("[data-next]").onclick=()=>v(1),e.addEventListener("keydown",R=>{R.target.tagName==="VIDEO"||!["ArrowLeft","ArrowRight"].includes(R.key)||(R.preventDefault(),v(R.key==="ArrowLeft"?-1:1))}),f(),{step:v,stop(){return E.disconnect(),p}}}function ou({prints:e,sleeves:n},t,i){const s=document.querySelector("#displays"),a=document.querySelector(".rack-tools"),u=new ze,S=new ze,N=new ze,m=e.rack.anchor,w=new ze(1,0,0).applyQuaternion(m.quaternion),C=new ze(0,1,0).applyQuaternion(m.quaternion),g=new ze(0,0,1).applyQuaternion(m.quaternion),{anchor:E,width:A}=e.insert,y=new yt,p=new yt,f=new yt,v=new yt,D=[],R=matchMedia("(hover:hover)");let l,d=0,r="",h,B,L=4,O=!1,q=A,ie=0;function I(Z,b,F){const M=document.createElement(b);return M.className="imprint "+F,s.appendChild(M),D.push({el:M,...e[Z]}),M}function re(Z,b){const F=li[Z],M=I("lp"+Z,b?"a":"div",b?"jacket":"jacket selected-cover");if(b){M.href="#case/"+F.id,M.draggable=!1,M.setAttribute("aria-label",F.name+" · "+F.category+" · Open case study");for(const V of["pointerenter","pointerleave","focus","blur"])M.addEventListener(V,i)}else M.setAttribute("aria-hidden","true");M.innerHTML='<span class="sticker">'+fs(Z)+"</span><div><strong>"+_t(F.label||F.name)+"</strong>"+(b?zn("up"):"")+"<small>"+_t(F.category)+(b?"":" · "+_t(F.year))+"</small></div>"}s.addEventListener("keydown",Z=>{if(Z.altKey||Z.ctrlKey||Z.metaKey||(l&&Z.target===s&&["ArrowLeft","ArrowRight"].includes(Z.key)&&(Z.preventDefault(),l.step(Z.key==="ArrowLeft"?-1:1)),r!=="work"))return;const b={ArrowLeft:-1,ArrowRight:1,ArrowUp:-L,ArrowDown:L}[Z.key];if(!b)return;Z.preventDefault();const F=[...s.querySelectorAll(".jacket")],M=F.indexOf(document.activeElement),V=M<0?b>0?0:F.length-1:(M+b+F.length)%F.length;F[V].focus({preventScroll:!0})});function te(Z,b){if(l){const V=l.stop();r==="featured"&&(d=V),l=null}s.replaceChildren(),D.length=0,ie=0,E.visible=!1,r=Z,s.classList.remove("aligned"),s.dataset.page=r,a.hidden=r!=="work";const F=r==="featured"?ls:li.find(V=>r==="case/"+V.id);B=F&&r!=="featured"&&b!=="featured"?n[li.indexOf(F)]:null;for(const{sleeve:V,slot:j,rest:ee,goal:se}of n)V.visible=j<4||r==="work"||!!B,se.copy(ee);if(!r)return;const M=r==="contact"?"card":r==="picks"?"picks":"wall";if(h=e[B||r==="work"?"rack":F?"tv":M],s.setAttribute("aria-label",Nr[r]||(F==null?void 0:F.name)+" case study"),r==="work")n.forEach(({slot:V})=>re(V,!0));else if(B)re(B.slot,!1),l=yr(I("insert","div","liner-notes"),F,!1,0);else if(F)l=yr(I("tv","div","monitor"),F,r==="featured",r==="featured"?d:0);else{const V=I(M,"div",r==="contact"?"stationery":r==="picks"?"pick-sheet":"print-sheet");V.innerHTML=cs[r](),V.tabIndex=0,V.setAttribute("role","region"),V.setAttribute("aria-label",Nr[r])}}function K(Z,b,F,M){L=Math.min(n.length,Z<500||Z/b<1.12?2:4);const V=Math.ceil(n.length/L),j=L===4?.768:.735,ee=V>1?.14:0;for(const{goal:Pe,slot:Ce}of n){const be=Math.floor(Ce/L),Xe=Math.min(L,n.length-be*L);Pe.copy(m.position).addScaledVector(w,(Ce%L-(Xe-1)/2)*j).addScaledVector(C,(V-1-be)*j).addScaledVector(g,ee)}O=F>Z*.96;const se=O?Math.min(Z*.88,F/1.86):Math.min(Z*.444,F);return B?(q=O?A*Math.min(1.18,F/se-1.02):A,E.scale.y=q/A,B.goal.addScaledVector(g,.49).addScaledVector(C,.055),M.copy(B.goal),O?M.addScaledVector(C,-(q+.012)/2):M.addScaledVector(w,(A+.012)/2),se/A):(M.copy(m.position).addScaledVector(C,(V-1)*j/2).addScaledVector(g,ee),Math.min(Z*.88/(A+(L-1)*j),F/(A+(V-1)*j+.11),se/1.5/A))}function le(Z,b,F,M){const{anchor:V,width:j,height:ee}=h,se=h===e.rack,Pe=se?B?1.28:2.74:h===e.card?.84:1.61,Ce=b<=580?130:Math.min(235,Math.max(168,b*.26)),be=h===e.card?.76:h===e.tv?.9:1,Xe=Math.max(158,(b-Ce)*(b>580&&Z>640?be:1));M.copy(V.position);const Ge=se?K(Z,b,Math.max(148,b-(b<=580?134:Ce)),M):Math.min(Z*(Z<600?.9:.81)/j,Xe/ee);F.copy(M).addScaledVector(u.set(0,0,1).applyQuaternion(V.quaternion),Pe);for(const Ie of D)Ie.w=Math.round(Ie.width*Ge),Ie.h=Math.round((Ie.anchor===E?q:Ie.height)*Ge),Ie.el.style.width=Ie.w+"px",Ie.el.style.height=Ie.h+"px",Ie.local=new yt().makeScale(Ie.width/Ie.w,-Ie.height/Ie.h,1).multiply(v.makeTranslation(-Ie.w/2,-Ie.h/2,0));return mn.radToDeg(2*Math.atan(b/(2*Pe*Ge)))}function W(Z,b){if(!b){E.visible=!1;return}ie=t.matches?1:Math.min(1,ie+Z/.34);const F=-Math.PI*.49*(1-ie)**3,M=O?q:A;E.visible=!0,E.quaternion.copy(m.quaternion),O?E.rotateX(F):E.rotateY(F),O?N.set(0,-1,0):N.set(1,0,0),N.applyQuaternion(E.quaternion),E.position.copy(B.sleeve.position).addScaledVector(O?C:w,(O?-1:1)*(A/2+.012)).addScaledVector(N,M/2)}function de(Z,b,F,M,V){const j=t.matches?1:1-Math.exp(-M*13);for(const{sleeve:ee,slot:se,goal:Pe}of n){const Ce=r==="work"?D[se].el:null,be=Ce&&(Ce.matches(":focus-visible")||R.matches&&Ce.matches(":hover"));S.copy(Pe),be&&S.addScaledVector(C,.038).addScaledVector(g,.03),ee.position.lerp(S,j)}if(r){B&&(V=V&&B.sleeve.position.distanceTo(B.goal)<.012,W(M,V)),s.classList.toggle("aligned",V),y.set(b/2,0,0,b/2,0,-F/2,0,F/2,0,0,1,0,0,0,0,1),p.copy(y).multiply(Z.projectionMatrix).multiply(Z.matrixWorldInverse);for(const{el:ee,anchor:se,local:Pe}of D){se.updateWorldMatrix(!0,!1),f.copy(p).multiply(se.matrixWorld).multiply(Pe);const Ce=f.elements;Ce[15]<=0||(f.multiplyScalar(1/Ce[15]),Ce[2]=Ce[6]=Ce[14]=0,Ce[10]=1,ee.style.transform=Math.abs(Ce[0]-1)+Math.abs(Ce[5]-1)+Math.abs(Ce[1])+Math.abs(Ce[4])<.006?`translate(${Math.round(Ce[12])}px,${Math.round(Ce[13])}px)`:`matrix3d(${Ce.join(",")})`)}}}return{show:te,fit:le,update:de,get zoomed(){return!!B}}}function su(e,n=!1){const t=e[0].index!==null,i=new Set(Object.keys(e[0].attributes)),s=new Set(Object.keys(e[0].morphAttributes)),a={},u={},S=e[0].morphTargetsRelative,N=new Si;N.morphTargetsRelative=S;let m=0;for(let w=0;w<e.length;++w){const C=e[w];let g=0,E=0;if(t!==(C.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+w+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const A in C.attributes){if(!i.has(A))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+w+'. All geometries must have compatible attributes; make sure "'+A+'" attribute exists among all geometries, or in none of them.'),null;a[A]===void 0&&(a[A]=[]),a[A].push(C.attributes[A]),g++}if(g!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+w+". Make sure all geometries have the same number of attributes."),null;if(S!==C.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+w+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const A in C.morphAttributes){if(!s.has(A))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+w+".  .morphAttributes must be consistent throughout all geometries."),null;if(C.morphAttributes[A].length!==e[0].morphAttributes[A].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+w+'. All geometries must have the same number of morph targets for the "'+A+'" morph attribute.'),null;u[A]===void 0&&(u[A]=[]),u[A].push(C.morphAttributes[A]),E++}if(E!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+w+". Make sure all geometries have the same number of morph attributes."),null;if(n){let A;if(t)A=C.index.count;else if(C.attributes.position!==void 0)A=C.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+w+". The geometry must have either an index or a position attribute"),null;N.addGroup(m,A,w),m+=A}}if(t){let w=0;const C=[];for(let g=0;g<e.length;++g){const E=e[g].index;for(let A=0;A<E.count;++A)C.push(E.getX(A)+w);w+=e[g].attributes.position.count}N.setIndex(C)}for(const w in a){const C=Or(a[w]);if(!C)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+w+" attribute."),null;N.setAttribute(w,C)}for(const w in u){const C=u[w][0].length;if(C!==0){N.morphAttributes=N.morphAttributes||{},N.morphAttributes[w]=[];for(let g=0;g<C;++g){const E=[];for(let y=0;y<u[w].length;++y)E.push(u[w][y][g]);const A=Or(E);if(!A)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+w+" morphAttribute."),null;N.morphAttributes[w].push(A)}}}return N}function Or(e){let n,t,i,s=-1,a=0;for(let m=0;m<e.length;++m){const w=e[m];if(n===void 0&&(n=w.array.constructor),n!==w.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=w.itemSize),t!==w.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=w.normalized),i!==w.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=w.gpuType),s!==w.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=w.count*t}const u=new n(a),S=new Ei(u,t,i);let N=0;for(let m=0;m<e.length;++m){const w=e[m];if(w.isInterleavedBufferAttribute){const C=N/t;for(let g=0,E=w.count;g<E;g++)for(let A=0;A<t;A++){const y=w.getComponent(g,A);S.setComponent(g+C,A,y)}}else u.set(w.array,N);N+=w.count*t}return s!==void 0&&(S.gpuType=s),S}let ci=149;function rt(){return ci=ci*16807%2147483647,ci/2147483647}const Zt=e=>e[Math.floor(rt()*e.length)];function gt(e,n,t){const i=document.createElement("canvas");i.width=e,i.height=n;const s=i.getContext("2d");t(s,e,n);const a=new Yo(i);return a.colorSpace=vi,a.anisotropy=4,a}function rn(e,n,t,i){const s=e.getImageData(0,0,n,t),a=s.data;for(let u=0;u<a.length;u+=4){const S=(rt()-.5)*i;for(let N=0;N<3;N++)a[u+N]+=S}e.putImageData(s,0,0)}function lu(e,n,t){for(let i=0;i<450;i++){const s=rt()*t,a=rt()*n,u=rt()*3;e.lineWidth=u,e.strokeStyle=Zt(["#4e1c0933","#541e1118","#fff0cd22","#1e0a0612"]),e.beginPath(),e.moveTo(a-n*.6,s),e.bezierCurveTo(a,s+rt()*15-8,a+n*.2,s+rt()*12-6,a+n*.5,s+rt()*4),e.stroke()}}const cu=["#e4b17b","#a03e27","#e7d4b3","#482739","#374751","#bb6042","#97805b","#e19b55","#1e1316","#c2aa78"];function Fr(e,n,t,i=!1){const s=e.createLinearGradient(0,0,0,t);s.addColorStop(0,i?"#250c06d5":"#220e0730"),s.addColorStop(.17,i?"#40191340":"#0000"),s.addColorStop(.8,"#0000"),s.addColorStop(1,"#1b0704b5"),e.fillStyle=s,e.fillRect(0,0,n,t)}function xa(e,n,t,i,s,a){const u=ut.store.name.toUpperCase();if(!u.trim())return;e.save(),e.font="300px Monoton",e.textAlign="center",e.textBaseline="middle";const S=e.measureText(u),N=i/(S.actualBoundingBoxLeft+S.actualBoundingBoxRight),m=Math.min(s/(S.actualBoundingBoxAscent+S.actualBoundingBoxDescent),N*1.13);e.translate(n,t),e.scale(Math.min(N,m*1.15),m);const w=(S.actualBoundingBoxLeft-S.actualBoundingBoxRight)/2,C=(S.actualBoundingBoxAscent-S.actualBoundingBoxDescent)/2;for(const g of a)e.shadowBlur=g,e.fillText(u,w,C);e.restore()}async function fu(e){let n=0;const t=new qo,i=async l=>{const d=await t.loadAsync(l);return e(25+Math.round(42*++n/(ut.projects.length+1)),"Stocking the shelves…"),d.colorSpace=vi,d.anisotropy=4,d},s=Promise.all([ut.picks.song,ut.picks.book].map(async l=>{const d=new Image;d.src=l.art;try{return await d.decode(),d}catch{return null}})),[a,u,S]=await Promise.all([i(ut.store.sleeveAtlas),Promise.all(ut.projects.map(l=>i(l.sleeve))),s,document.fonts.load("300px Monoton"),document.fonts.load("120px Script"),document.fonts.load("bold 36px DM")]),N=gt(400,500,(l,d,r)=>{l.fillStyle="#ffe7ba",l.fillRect(0,0,d,r),l.fillStyle="#792f34",l.fillRect(0,0,d,96),l.fillStyle="#ffe9bc",l.font="bold 58px Georgia",l.fillText("My picks",24,66);for(const L of[10,23,30])l.strokeStyle=l.fillStyle,l.lineWidth=3,l.beginPath(),l.arc(343,48,L,0,Math.PI*2),l.stroke();l.fillStyle="#a86443",l.fillRect(22,298,356,2);const{song:h,book:B}=ut.picks;for(const[L,O]of[h,B].entries()){const q=196+L*202;S[L]&&l.drawImage(S[L],14,q-77,154,154),l.fillStyle="#792f34",l.font="bold 15px DM",l.fillText(L?"CURRENT READ":"FAVOURITE SONG",186,q-41,190),l.fillStyle="#301d22",l.font="bold 35px Georgia",l.fillText(O.title,186,q+3,191),l.font="21px DM",l.fillText(O.artist||O.author,186,q+35,191)}}),m=gt(512,256,(l,d,r)=>{l.fillStyle="#b46b46",l.fillRect(0,0,d,r),lu(l,d,r),rn(l,d,r,18)}),w=gt(512,512,(l,d,r)=>{l.fillStyle="#b88365",l.fillRect(0,0,d,r),Fr(l,d,r,!0),rn(l,d,r,30)}),C=gt(768,256,(l,d,r)=>{l.fillStyle="#24181a",l.fillRect(0,0,d,r);for(let h=0;h<d;){const B=3+rt()*7,L=rt()*12+14;l.fillStyle=Zt(cu),l.fillRect(h,L,B-.7,r-L),l.fillStyle="#ffffda4a",l.fillRect(h+1,L,1.1,r);const O=Zt(["#20100b","#ffdfa3"]);l.fillStyle=O;for(let q=0;q<28;q++)l.fillRect(h+B*.22,25+q*4,B*.5,rt()*3);rt()>.42&&l.fillRect(h,174+rt()*40,B-1,rt()*13),h+=B}Fr(l,d,r,!0),rn(l,d,r,18)}),g=gt(768,512,(l,d,r)=>{l.fillStyle="#903434",l.fillRect(0,0,d,r);for(let h=0;h<6;h++){l.strokeStyle=["#dfb170","#431e21","#ebbf77","#522025","#f19654","#63272b"][h],l.lineWidth=[13,9,4,24,3,6][h];const B=[6,14,24,40,57,64][h];l.strokeRect(B,B,d-2*B,r-2*B)}for(let h=0;h<=r;h+=32)for(let B=0;B<=d;B+=32){const L=Math.min(B,d-B,h,r-h);L<29||L>46&&L<80||(l.save(),l.translate(B,h),l.rotate(Math.PI/4),l.fillStyle=L<50?"#eda965":(B+h)%64===0?"#c9724d":"#702727",l.fillRect(-5,-5,10,10),l.restore())}for(const h of[196,384,572]){l.save(),l.translate(h,256),l.scale(1,1.6),l.rotate(Math.PI/4);for(let B=0;B<6;B++){const L=[66,61,56,51,33,24][B];l.fillStyle=["#e3a25d","#392534","#e4b173","#462330","#f9bb76","#a03624"][B],l.fillRect(-L,-L,L*2,L*2)}l.restore()}rn(l,d,r,85)}),E=gt(128,128,(l,d,r)=>{const h=l.createRadialGradient(64,64,0,64,64,64);for(const[B,L]of[[0,1],[.1,.7],[.3,.32],[.63,.09],[1,0]])h.addColorStop(B,`rgba(255,255,255,${L})`);l.fillStyle=h,l.fillRect(0,0,d,r)}),A=gt(256,256,(l,d,r)=>{const h=l.createRadialGradient(128,128,0,128,128,128);h.addColorStop(0,"#fff"),h.addColorStop(.52,"#fffc"),h.addColorStop(1,"#fff0"),l.fillStyle=h,l.fillRect(0,0,d,r)}),y=gt(512,512,l=>{l.fillStyle="#181418",l.fillRect(0,0,512,512),l.translate(256,256);for(let r=91;r<=254;r+=2)l.strokeStyle=Zt(["#352d34","#514044","#211b1e"]),l.beginPath(),l.arc(0,0,r,0,Math.PI*2),l.stroke();const d=l.createConicGradient(0,0,0,0);for(let r=0;r<2;r++)d.addColorStop(.5*r,"#00000015"),d.addColorStop(.5*r+.18,"#ffffff00"),d.addColorStop(.5*r+.22,"#fff5d547"),d.addColorStop(.5*r+.26,"#ffffff00");l.fillStyle=d,l.fillRect(-256,-256,512,512),l.fillStyle="#e66a38",l.beginPath(),l.arc(0,0,85,0,Math.PI*2),l.fill(),l.fillStyle="#fff1cb",l.font="28px Monoton",l.textAlign="center",l.fillText(ut.store.name.toUpperCase(),0,-20,128),l.font="bold 15px DM",l.fillText(ut.store.type.toUpperCase(),0,45,130)}),p=gt(1024,512,l=>{l.textAlign="center",l.shadowColor="#ff4021",l.fillStyle="#ffe0ad",l.translate(512,293),l.rotate(-.063);const d=[92,62,26,12,5];xa(l,0,-88,720,216,d);for(const r of d)l.shadowBlur=r,l.font="bold 54px DM",l.fillText(ut.store.type.toUpperCase().split("").join("  "),0,99)}),f=gt(512,684,(l,d,r)=>{l.fillStyle="#f4d3a0",l.fillRect(0,0,d,r),l.fillStyle="#822828",l.font="bold 80px Georgia",l.fillText("Liner",45,99),l.fillText("Notes",45,168),l.drawImage(y.image,330,58,136,136),l.fillRect(45,213,421,5),l.fillStyle="#3d2321",l.font="80px Script",l.fillText(ut.name,45,313,420),l.font="bold 23px DM",l.fillText(ut.role,45,376,420),l.font="21px DM";let h="",B=441;for(const L of ut.about.bio.split(" ")){if(l.measureText(h+L).width>415&&(l.fillText(h,45,B),h="",B+=30),B>615)break;h+=L+" "}l.fillText(h,45,B),rn(l,d,r,22)}),v=gt(640,396,(l,d,r)=>{l.fillStyle="#732b32",l.fillRect(0,0,d,r),l.strokeStyle="#e7af7e",l.lineWidth=3,l.strokeRect(10,10,d-20,r-20),l.fillStyle="#ffe3ba",l.font="bold 74px Georgia",l.fillText(ut.name,40,92,408),l.font="24px DM",l.fillText(ut.role,40,132,416);for(const h of[44,15])l.beginPath(),l.arc(538,87,h,0,Math.PI*2),l.lineWidth=8,l.stroke();l.fillRect(40,238,560,1),l.font="bold 30px DM",l.fillText(ut.contact.email,40,292,552),l.font="21px DM",l.fillText(ut.contact.placeholder?"Placeholder contact details":"GitHub      LinkedIn",40,345)}),D=gt(320,82,(l,d,r)=>{l.fillStyle="#241616",l.fillRect(0,0,d,r),l.fillStyle="#f6b579",l.font="bold 47px DM",l.textAlign="center",l.fillText(ut.store.name.toUpperCase()+"   •   HI-FI",160,58,295)});return{atlas:a,projects:u,plaster:w,wood:m,spines:C,linen:g,disc:y,notes:f,picks:N,neon:p,shade:A,glow:E,label:l=>gt(256,74,(d,r,h)=>{d.fillStyle="#ffdfa3",d.fillRect(0,0,r,h),d.strokeStyle="#673320",d.lineWidth=2,d.strokeRect(5,5,r-10,h-10),d.fillStyle="#471d16",d.textAlign="center",d.font="bold 38px DM",d.fillText(l,128,50,215)}),card:v,badge:D}}function Br(e,n,t,i,s,a,u,S){e.textAlign="center",e.textBaseline="middle",e.font=s,e.shadowColor=a,e.fillStyle=u;for(const N of[76,44,24,10,2])e.shadowBlur=N,e.fillText(n,t,i,S);e.shadowBlur=0}function Vt(e,n,t,i,s,a){e.save(),e.translate(n,t),e.scale(i,s);const u=e.createRadialGradient(0,0,0,0,0,1);u.addColorStop(0,a),u.addColorStop(.35,a+"85"),u.addColorStop(1,a+"00"),e.fillStyle=u,e.fillRect(-1,-1,2,2),e.restore()}function du(){const{role:e,store:n}=ut,t=gt(2048,384,(m,w,C)=>{m.fillStyle="#351526",m.fillRect(0,0,w,C);for(let g=0;g<C;g+=8)m.fillStyle="#140f1d70",m.fillRect(0,g,w,3);Vt(m,545,190,740,275,"#ad2338"),Vt(m,1410,190,730,170,"#93203e"),m.lineWidth=8,m.strokeStyle="#ff9575",m.shadowColor="#ff3647",m.shadowBlur=18,m.beginPath(),m.roundRect(19,18,w-38,C-36,27),m.stroke(),m.shadowColor="#ff2638",m.fillStyle="#ffdbad",xa(m,551,194,928,236,[76,44,24,10,2]),Br(m,n.type.toUpperCase().split("").join(" "),1510,205,"bold 158px DM","#ff3e3d","#ffe1aa",878)}),i=gt(1024,600,(m,w,C)=>{const g=m.createLinearGradient(0,0,w,C);g.addColorStop(0,"#17253b88"),g.addColorStop(.32,"#291625b8"),g.addColorStop(.34,"#42243fc2"),g.addColorStop(.4,"#392840be"),g.addColorStop(.4,"#1e1020cf"),g.addColorStop(.88,"#4719349e"),g.addColorStop(1,"#443664b0"),m.fillStyle=g,m.fillRect(0,0,w,C),m.textAlign="center",m.textBaseline="middle",m.shadowColor="#1b0e1a",m.shadowBlur=12,m.fillStyle="#fff4d5";const E=e.split(/ (?=& )/);m.font="bold 116px DM",E.forEach((A,y)=>m.fillText(A,w/2,282+(y-(E.length-1)/2)*140,930)),m.strokeStyle="#ffdfa7",m.lineWidth=5,m.beginPath(),m.moveTo(185,475),m.lineTo(462,475),m.moveTo(561,475),m.lineTo(840,475),m.stroke(),m.font="55px Georgia",m.fillText("✦",512,477)}),s=gt(512,224,(m,w,C)=>{m.fillStyle="#201020",m.fillRect(0,0,w,C),m.strokeStyle="#20f8ff",m.shadowColor="#15eaff",m.shadowBlur=25,m.lineWidth=8,m.beginPath(),m.roundRect(14,14,w-28,C-28,31),m.stroke(),Br(m,"OPEN",w/2,117,"bold 142px DM","#ff2075","#ffbcac",425)}),a=gt(1024,768,(m,w,C)=>{m.fillStyle="#241929",m.fillRect(0,0,w,C);for(let g=0;g<16;g++)for(let E=-1;E<8;E++){const A=E*128+g%2*64,y=g*48;m.fillStyle=`hsl(${343+rt()*20},${25+rt()*14}%,${23+rt()*13}%)`,m.fillRect(A+2,y+2,124,44),m.fillStyle="#ffaeac25",m.fillRect(A+2,y+2,124,3),m.fillStyle="#0f082552",m.fillRect(A+2,y+41,124,5)}rn(m,w,C,23)}),u=gt(1536,1536,(m,w,C)=>{m.fillStyle="#090818",m.fillRect(0,0,w,C),m.globalCompositeOperation="lighter",Vt(m,740,800,683,646,"#191633"),Vt(m,990,748,448,406,"#06485a"),Vt(m,552,892,451,425,"#442164"),Vt(m,612,1030,310,272,"#541538"),Vt(m,803,956,288,241,"#b12b1b"),Vt(m,797,977,202,110,"#a9501d"),Vt(m,760,1112,375,401,"#28122e"),m.globalCompositeOperation="source-over",Vt(m,767,786,254,231,"#060412");const g=m.getImageData(0,0,w,C);for(let E=0;E<g.data.length;E+=4){const A=(rt()-.5)*Math.min(10,(g.data[E+2]-24)/3);for(let y=0;y<3;y++)g.data[E+y]+=A}m.putImageData(g,0,0)}),S=gt(384,512,(m,w,C)=>{m.fillStyle="#1a1821",m.fillRect(0,0,w,C),m.textAlign="center",m.font="84px Script",m.fillStyle="#fff2d8",m.fillText("Now",190,88),m.fillText("spinning",190,162),m.strokeStyle="#fff2d8",m.lineWidth=6,m.beginPath(),m.arc(192,305,103,0,Math.PI*2),m.stroke();for(const g of[72,85])m.beginPath(),m.arc(192,305,g,3.31,4.45),m.stroke(),m.beginPath(),m.arc(192,305,g,.15,1.34),m.stroke();m.fillStyle="#ff977a",m.beginPath(),m.arc(192,305,35,0,Math.PI*2),m.fill(),m.font="bold 38px DM",m.fillText("FEATURED  →",192,478),rn(m,w,C,23)});return{marquee:t,glass:i,open:s,brick:a,asphalt:u,chalk:S,pointer:(m,w)=>gt(640,144,(C,g,E)=>{C.fillStyle=w,C.fillRect(0,0,g,E),C.fillStyle="#1b1222",C.font="900 108px DM",C.textAlign="center",C.textBaseline="middle",C.fillText(m,g/2,78,g-42)})}}const Cn=Math.PI,Pn="#943349",It="#542237",Dt="#2d334b",xt="#191d31",Nt="#d59a57";function uu(e,n,t){const{tx:i,group:s,box:a,board:u,flat:S,cyl:N,ball:m,ring:w,ground:C,shadow:g,halo:E,plant:A,cover:y,piece:p}=t,f=du(),v=[],D=[],R=[],l=[],d=s(e,0,0,7.25);for(const[b,F,M,V,j,ee]of[[-3.7,3.66,10.5,"#ff7962",17,8.5],[8.17,4.68,5.75,"#5bdafa",25,10]]){const se=new ca(V,j,ee,1.6);se.position.set(b,F,M),n.add(se)}const r=(b,F,M,V,j,ee,se,Pe)=>a(b,F,M,V,j,ee,se,Pe,null,!1),h=(b,F,M,V,j,ee,se,Pe=!1)=>S(b,F,M,V,j,ee,se,"#fff",!1,Pe),B=(b,F,M,V,j,ee=!0)=>{const se=new ze(...F),Pe=new ze(...M),Ce=Pe.clone().lerp(se,.5),be=N(b,Ce.x,Ce.y,Ce.z,V,V,se.distanceTo(Pe),j,ee,10);return be.quaternion.setFromUnitVectors(new ze(0,1,0),Pe.sub(se).normalize()),be};function L(b,F,M,V,j,ee,se,Pe){const Ce=new Ft(new En(ee,se,Pe));Ce.position.set(M,V,j),Ce.visible=!1,Ce.userData.id=F,b.add(Ce),v.push(Ce)}function O(b,F,M=.024){const V=new Ko(F.map(j=>new ze(...j)));return p(b,new $o(V,30,M,6,!1),xt,0,0,0),V}function q(b,F,M,V,j=1){N(b,F,M+.13*j,V,.048*j,.062*j,.12*j,xt),m(b,F,M,V,.088*j,"#fff4c2",!1).scale.y=1.2,E(b,F,M,V+.015,j*1.07,j*1.07,"#ff892e",.92)}function ie(b,F,M,V,j,ee){u(b,F,M,V,j+.14,j+.14,.084,It),a(b,F,M,V+.046,j+.063,j+.063,.026,"#f5d4a2"),y(b,F,M,V+.062,j,ee)}C(h(e,0,-.52,1.8,50,50,f.asphalt)),g(e,0,-.501,2,23,23),g(e,0,-.492,2,19,19),a(d,0,-.39,-4.28,13.38,.266,14.46,"#2b2738");for(let b=0;b<10;b++)for(let F=0;F<11;F++){const M=(b-4.5)*1.34,V=(F-5)*1.32-4.28;Math.abs(M)<5&&V<-.5&&V>-10.3||a(d,M,-.222,V,1.329,.113,1.304,Zt(["#50465d","#534359","#655366","#55485c"]))}a(d,0,-.16,-5.3,11.34,.23,10.83,xt);for(let b=0;b<11;b++)a(d,b-5,-.252,2.95,.978,.351,.23,"#847488");a(d,0,-.105,.34,3.82,.202,.9,It),r(d,0,-.033,.793,3.66,.024,.025,"#ffae5f");for(const b of[-1,1]){const F=b*3.46;a(d,F,.53,0,3.95,1.14,.28,Pn);for(let M=-5;M<=5;M++)a(d,F+M*.349,.51,.153,.342,.82,.092,It);a(d,F,1.08,.078,4,.135,.51,"#ad5742"),a(d,F,1.016,.338,3.91,.042,.023,Nt),a(d,F,.053,.108,4.17,.161,.26,Dt);for(const M of[b*1.496,b*5.446])a(d,M,2.1,0,.25,4.35,.39,It),a(d,M,2.1,.203,.053,4.18,.05,Nt);a(d,F,3.88,.07,4,.14,.285,It),a(d,F,4.144,.008,4,.397,.195,Pn);for(let M=0;M<3;M++){const V=s(d,F+(M-1)*1.098,1.679,-.247);V.rotation.x=-.12,a(V,0,0,0,1.031,1.031,.074,xt),y(V,0,0,.041,1.021,[4,11,14][M],b<0)}r(d,F,3.772,-.12,3.698,.055,.071,"#ffbc6a"),E(d,F,3.62,-.31,5.42,2.8,"#ff712b",.72),g(d,F,-.148,.28,6.5,1.6),a(d,F,1.007,-.314,3.886,.205,.999,It)}h(d,-3.458,2.398,.211,3.71,2.302,f.glass,!0),a(d,3.43,2.5,.015,.087,2.677,.192,It);for(const b of[3.78,4.95])B(d,[b,3.91,.183],[4.35,3.366,.21],.017,Nt);a(d,4.35,3.027,.18,1.62,.796,.115,xt),h(d,4.35,3.027,.244,1.55,.742,f.open),E(d,4.35,3,.35,2.46,1.6,"#fa166a",.38);for(let b=0;b<4;b++)a(d,(b-1.5)*.731,4.063,.065,.686,.414,.16,Nt);a(d,0,3.747,.15,2.955,.21,.19,It);for(const b of[-1,1]){const F=s(n,1.356*b,0,7.39);for(const M of[0,-1.295*b])a(F,M,1.79,0,.128,3.575,.148,Pn);for(const M of[.075,.918,3.524])a(F,-.644*b,M,0,1.23,.15,.145,Pn);a(F,-.644*b,.515,0,1.19,.719,.108,It),a(F,-.644*b,.515,.068,1.059,.521,.065,Pn);for(const M of[1.21,1.87])a(F,-b*1.16,M,.105,.108,.069,.206,Nt);N(F,-b*1.16,1.54,.209,.036,.036,.75,Nt),F.rotation.y=-b*.25,R.push(F)}for(let b=0;b<19;b++){const F=(b-9)*.602,M=b%2?"#b52d45":"#8f233b";a(d,F,4.227,.692,.603,.087,1.61,M).rotation.x=.465,a(d,F,3.779,1.413,.601,.229,.08,M),a(d,F,3.664,1.427,.599,.039,.088,"#ffd395"),a(d,F-.289,4.27,.717,.023,.031,1.63,"#ffaf7b").rotation.x=.465}for(const b of[-1,1])B(d,[b*5.48,3.36,.11],[b*5.48,3.82,1.33],.043,Nt);for(let b=0;b<2;b++){const F=(b-1)*5.56,M=O(d,[[F,3.712,1.43],[F+2.78,3.539,1.48],[F+5.56,3.712,1.43]],.018);for(let V=0;V<7;V++){const j=M.getPoint((V+.5)/7);q(d,j.x,j.y-.11,j.z,.82)}}a(d,0,5.574,-5.26,11.24,1.82,10.72,It),a(d,0,5.584,.25,11.608,2.055,.51,Dt),a(d,0,5.584,.535,11.392,1.922,.124,Nt),h(d,0,5.584,.625,11.284,1.836,f.marquee),E(d,-2.532,5.65,1.287,7,3.7,"#ff3c29",.43),E(d,2.861,5.58,1.277,6,3.2,"#ff2350",.42);for(const b of[4.56,6.62])a(d,0,b,-5.232,11.75,.157,11.68,xt);r(d,0,6.719,.573,11.43,.04,.04,"#fa7180"),a(d,0,6.754,-5.25,11.55,.162,11.35,Dt);for(const b of[-1,1]){const F=s(d,5.593*b,0,-5.261,b*Cn/2);a(F,0,3.21,0,10.694,6.57,.088,"#ffecef",f.brick);for(const M of[.09,1.064,4.544,6.336])a(F,0,M,.111,10.835,.158,.251,Dt);for(let M=0;M<3;M++)ie(F,-b*3.49+M*b*2.234,2.88,.135,2.015,[7,4,6][M]);for(let M=0;M<2;M++){N(F,3.868*b+M*.312,3.224,.215,.087,.087,6.536,"#64708b");for(const V of[.56,2.034,4.039,5.754])N(F,3.868*b+M*.312,V,.212,.126,.126,.119,xt)}a(F,0,4.782,.23,10.981,.161,.432,xt),r(F,0,4.675,.349,10.819,.065,.087,"#5bebe8");for(const M of[-3,0,3])E(F,M,4.51,.42,4.6,1.68,"#22e7ff",.41);for(let M=0;M<5;M++){a(F,b*(M*2.047-4.1),5.594,.068,1.849,1.162,.18,xt);for(let V=0;V<4;V++)a(F,b*(M*2.047-4.1),5.246+V*.23,.179,1.665,.128,.13,"#46506b")}}const I=s(d,0,0,-10.672,Cn);a(I,0,3.236,0,11.28,6.68,.093,"#ffecef",f.brick),a(I,-3.418,1.866,.145,2.343,3.901,.227,xt),a(I,-3.418,1.788,.272,2.062,3.635,.155,"#485076");for(let b=0;b<8;b++)a(I,-3.418,2+b*.124,.374,1.753,.081,.098,Dt);for(let b=0;b<2;b++)for(let F=0;F<3;F++)ie(I,F*2.083-.766,1.555+b*2.146,.184,1.85,b*3+F+8);for(const b of[-4.6,-2.32,4.67])N(I,b,3.28,.464,.074,.074,6.59,Dt);a(I,0,5.612,.24,9.013,1.619,.26,xt),h(I,0,5.612,.388,8.899,1.533,f.marquee);for(const b of[-3.417,2.34])q(I,b,4.53,.422,1.8);function re(b,F,M,V=1){const j=s(d,b,F,M);j.scale.setScalar(V),a(j,0,.798,0,2.723,1.606,1.374,"#81839c"),a(j,0,.801,.705,2.537,1.389,.072,Dt),N(j,-.512,.793,.765,.599,.599,.082,xt).rotation.x=Cn/2;for(let ee=0;ee<6;ee++){const se=s(j,-.512,.793,.82);se.rotation.z=ee*Cn/3,a(se,.305,0,0,.464,.222,.033,"#596081")}for(let ee=0;ee<5;ee++)w(j,-.512,.793,.85,.105+ee*.119,.017,"#85849b");for(let ee=0;ee<9;ee++)a(j,.73,.258+ee*.139,.791,.79,.084,.123,"#83859d");for(const ee of[-1,1])a(j,ee*1.102,.048,0,.233,.161,1.611,xt)}re(-2.079,6.872,-2.452,1.04),re(-4.396,6.87,-2.2,.625),re(-3.925,-.162,1.228,.59);for(const[b,F,M]of[[-4.661,10.384,-4.09],[4.654,9.169,-4.95],[-1.454,8.872,-7.84]]){N(d,b,(F+6.8)/2,M,.049,.078,F-6.8,Dt);for(let V=0;V<3;V++)a(d,b,F-.341-.37*V,M,.876+V*.43,.058,.058,Dt);m(d,b,F,M,.07,"#ff677a",!1),E(d,b,F,M,.684,.718,"#ff3672",.87)}for(let b=0;b<3;b++)O(d,[[-4.67,10.083-b*.38,-4.09],[-1.588,8.156-b*.22,-5.45],[1.434,7.756-b*.22,-5.01],[4.65,8.825-b*.09,-4.95]],.035);const te=s(d,2.456,8.279,-.777,.175);for(const b of[-.996,.996])a(te,b,-.815,0,.113,1.954,.27,xt);N(te,0,0,0,1.821,1.821,.366,xt).rotation.x=Cn/2,p(te,new _i(1.804,.065,10,96),"#6dffff",0,0,.219,null,!1),p(te,new _i(1.69,.026,8,96),"#ff986c",0,0,.23,null,!1),E(te,0,0,-.3,7.66,7.66,"#21caff",.57);const K=p(n,new fa(1.652,96),"#ffffff",2.499,8.279,6.717,i.disc,!1);K.rotation.y=.175,L(n,"featured",2.456,8.279,6.47,3.472,3.462,.5);for(let b=0;b<9;b++){const F=[.43,.744,1.197,1.734,.951,1.311,.666,.973,.53][b],M=r(n,-.461-.281*b,6.843+F*.5,7.262,.132,1,.133,b%2?"#ff667e":"#ffa674");l.push({bar:M,h:F})}A(d,-5.247,-.147,1.871,1.589),A(d,5.158,-.149,1.174,1.496),A(d,5.811,-.149,1.766,.876);for(const b of[-1,1]){A(d,b*5.088,6.884,-.986,.696);for(let F=0;F<3;F++){const M=5+Math.floor(rt()*10);for(let V=0;V<M;V++){const j=m(d,b*(5.66+.135*F),6.917-V*.158,.69+Math.sin(V*1.75)*.102,.166,Zt(["#78b451","#397558","#569451"]));j.scale.set(.77,1.16,.342),j.rotation.z=(V%2?.613:-.63)*b}}}const le=s(d,3.29,.921,2.236,-.158);for(const b of[-1,1]){const F=s(le,0,0,b*.294);F.rotation.x=-b*.246,u(F,0,0,0,1.647,1.896,.092);for(const M of[-.761,.761])u(F,M,-.079,0,.134,2.152,.151);b===1&&h(F,0,0,.055,1.378,1.732,f.chalk)}g(d,3.292,-.149,2.222,3.88,2.42),L(n,"featured",3.29,1,9.49,1.746,2.292,1.156),L(n,"store",0,3.22,1.917,11.331,6.861,10.823);const W=s(n,-7.288,-.52,10.041,.549);g(W,0,.036,0,3.9,3);for(let b=0;b<3;b++)a(W,0,.112+b*.148,0,1.183-b*.213,.193,1.181-b*.21,xt);N(W,0,3.742,0,.11,.16,6.731,Dt);for(const b of[.47,.66,1.611,5.92,6.438,7.22])N(W,0,b,0,.19,.19,.151,Nt);B(W,[-1.348,6.777,0],[1.348,6.777,0],.091,Dt);for(const b of[-1,1])B(W,[0,6.195,0],[b*.661,6.78,0],.055,Nt),N(W,b*1.168,6.528,0,.067,.067,.547,Dt),N(W,b*1.168,6.213,0,.171,.606,.351,It),N(W,b*1.168,6.031,0,.633,.633,.067,Nt),m(W,b*1.168,5.923,0,.391,"#fff6cc",!1),E(W,b*1.168,5.853,.317,3.31,3.31,b===1?"#ffaa51":"#ff4d78",1);const de=O(e,[[-7.288,6.534,10.041],[-7.318,6.318,7.214],[-6.309,7.212,5.09],[-4.661,9.347,3.16]],.036);for(let b=2;b<10;b++){const F=de.getPoint(b*.095);q(e,F.x,F.y-.14,F.z,.988)}const Z=[["work","Work","#ff8091"],["featured","Featured","#ffba66"],["about","About","#6de6ed"],["contact","Contact","#d6a7ff"]];for(const[b,[F,M,V]]of Z.entries()){let se=function(Pe,Ce,be,Xe){const Ge=new Zo,Ie=[[-1.555,-.461],[1.36,-.461],[1.849,0],[1.36,.461],[-1.555,.461]];for(const[Ke,[qe,ft]]of Ie.entries())Ge[Ke?"lineTo":"moveTo"](j*qe*Pe,ft*Pe);return Ge.closePath(),p(ee,new Qo(Ge,{depth:.116,bevelSegments:1,bevelSize:.032,bevelThickness:.029}),be,0,0,Ce,null,Xe)};const j=b%2?-1:1,ee=s(W,.124*j,4.731-1.153*b,.31);ee.rotation.z=j*.035,se(1,0,xt,!0),se(.9,.107,V,!1),h(ee,-j*.049,0,.272,2.56,.69,f.pointer(M,V)),L(ee,F,0,0,.121,3.392,.936,.432),E(ee,0,0,-.079,4.89,1.993,V,.32),D.push({id:F,sign:ee})}return{targets:v,signs:D,doors:R,record:K,meters:l}}async function pu(e,n){const t=await fu(n);n(72,"Setting up the listening station…");const i=new pn,s=new pn,a=[],u={};function S(J,ae,pe,Ee,ve,T,He){const me=new pn;return ae.updateWorldMatrix(!0,!1),me.position.set(pe,Ee,ve).applyMatrix4(ae.matrixWorld),ae.getWorldQuaternion(me.quaternion),s.add(me),u[J]={anchor:me,width:T,height:He},me}e.add(s);const N=new Map,m="#ffdbad",w="#c48669",C="#814138",g="#c58a42",E="#21191d",A=(J,ae,pe,Ee,ve)=>(ae.position.set(pe,Ee,ve),J.add(ae),ae),y=(J,ae,pe,Ee,ve=0)=>{const T=A(J,new pn,ae,pe,Ee);return T.rotation.y=ve,T};function p(J,ae=!0,pe=!1){const Ee=[J==null?void 0:J.id,ae,pe].join("-");if(!N.has(Ee)){const ve=ae?is:rs;N.set(Ee,new ve({map:J||null,vertexColors:!0,transparent:pe,depthWrite:!pe}))}return N.get(Ee)}function f(J,ae,pe,Ee,ve,T,He,me=!0,Oe=!1){const oe=new lt(pe),ke=new Float32Array(ae.attributes.position.count*3);for(let Ne=0;Ne<ke.length;Ne+=3)oe.toArray(ke,Ne);return ae.setAttribute("color",new Ei(ke,3)),A(J,new Ft(ae,p(He,me,Oe)),Ee,ve,T)}const v=(J,ae,pe,Ee,ve,T,He,me,Oe,oe)=>f(J,new En(ve,T,He),me,ae,pe,Ee,Oe,oe),D=(J,ae,pe,Ee,ve,T,He,me=m)=>v(J,ae,pe,Ee,ve,T,He,me,t.wood),R=(J,ae,pe,Ee,ve,T,He,me="#fff",Oe=!0,oe=!1)=>f(J,new Mi(ve,T),me,ae,pe,Ee,He,Oe,oe),l=(J,ae,pe,Ee,ve,T,He,me,Oe=!0,oe=32)=>f(J,new ts(ve,T,He,oe),me,ae,pe,Ee,null,Oe),d=(J,ae,pe,Ee,ve,T,He=!0,me=16)=>f(J,new ns(ve,me,Math.ceil(me*.625)),T,ae,pe,Ee,null,He),r=(J,ae,pe,Ee,ve,T,He)=>f(J,new _i(ve,T,6,36),He,ae,pe,Ee),h=J=>(J.rotation.x=-Math.PI/2,J);function B(J,ae,pe,Ee,ve,T,He=!1){const me=R(J,ae,pe,Ee,ve,T,t.shade,"#1d0906",!1,!0);me.material.opacity=.63,He||h(me)}function L(J,ae,pe,Ee,ve,T,He="#ff882b",me=.47){const Oe=new jo(new es({map:t.glow,color:He,blending:di,opacity:me,depthWrite:!1}));A(J,Oe,ae,pe,Ee),Oe.scale.set(ve,T,1)}const O=(J,ae,pe,Ee,ve,T,He)=>A(J,new ca(ve,T,He,1.6),ae,pe,Ee);function q(J,ae,pe,Ee,ve,T,He,me){const Oe=A(ae,new Ft(new En(T,He,me)),pe,Ee,ve);Oe.userData.id=J,a.push(Oe)}function ie(J,ae,pe,Ee,ve,T,He=!1){const me=He?t.projects[T%t.projects.length]:t.atlas,Oe=R(J,ae,pe,Ee,ve,ve,me);if(!He){const oe=Oe.geometry.attributes.uv;for(let ke=0;ke<4;ke++)oe.setXY(ke,(T%4+.01+oe.getX(ke)*.98)/4,(3-Math.floor(T/4)+.01+oe.getY(ke)*.98)/4)}return Oe}function I(J,ae,pe,Ee,ve,T,He,me){const Oe=y(J,ae,pe,Ee);D(Oe,0,He*.37,-.25,ve,He*.74+.12,.09,C);for(let oe=0;oe<=He&&(D(Oe,0,oe*.74,-.01,ve,.064,.5),D(Oe,0,oe*.74-.048,.194,ve,.068,.09,w),v(Oe,0,oe*.74+.018,.238,ve,.011,.023,g),oe!==He);oe++)if(oe)for(let ke=0;ke<T;ke++){const Ne=ve/T,Ve=(ke+.5)*Ne-ve/2,_=Math.min(.652,Ne-.028),o=y(Oe,Ve,oe*.74+.041+_*.5,.09);o.rotation.x=-.15,v(o,0,0,0,_,_,.025,E),ie(o,0,0,.014,_,(me+oe*3+ke)%16)}else{for(let ke=0;ke<3;ke++)R(Oe,(ke-1)*ve/3,.36,.095,ve/3,.69,t.spines);for(let ke=1;ke<3;ke++)D(Oe,(ke/3-.5)*ve,.36,.08,.065,.73,.29)}for(const oe of[-1,1])D(Oe,oe*ve/2,He*.37,-.02,.064,He*.74+.13,.51,w)}function re(J,ae,pe,Ee,ve){const T=y(J,ae,pe,Ee);T.scale.setScalar(ve),B(T,0,.012,0,.89,.78),l(T,0,.225,0,.275,.205,.45,"#a6472c"),l(T,0,.415,0,.297,.29,.084,"#d97946"),l(T,0,.462,0,.265,.265,.015,"#332320");for(let He=0;He<28;He++){const me=y(T,0,.45,0,rt()*6.28),Oe=.36+rt()*.57,oe=(.9-Oe)*1.6+rt()*.58;me.rotation.order="YXZ",me.rotation.x=oe,l(me,0,Oe*.37,0,.007,.012,Oe*.78,"#686b27",!0,6);const ke=d(me,0,Oe*.92,0,.148,Zt(["#5a8c40","#295a33","#93a439","#334824","#487538"]),!0,9);ke.scale.set(.43+rt()*.38,1.1+rt()*.91,.15),ke.rotation.x=.25+rt()*.65}}function te(J,ae,pe){const Ee=y(i,J,ae,pe);l(Ee,0,(4.8-ae)*.5,0,.013,.013,4.8-ae,E),l(Ee,0,.18,0,.07,.076,.2,g),l(Ee,0,.1,0,.135,.37,.23,"#5d2d24"),l(Ee,0,-.02,0,.38,.38,.045,g),l(Ee,0,-.046,0,.35,.35,.01,"#ffdda1",!1),d(Ee,0,-.073,0,.089,"#fff5be",!1),L(Ee,0,-.16,.15,1.9,1.6,"#ff9b37",.75),O(Ee,0,-.18,0,"#ffb865",6.1,5.4)}e.background=new lt("#090818"),e.add(new Jo("#e5c6dc","#967197",1.06)),O(i,0,2.9,3.7,"#ffd7b9",5.5,7),v(i,0,2.4,-3.26,11,4.8,.3,"#dbbfb6",t.plaster),v(i,0,4.89,1.93,11,.19,10.6,"#956c62",t.wood);for(let J=0;J<35;J++)for(let ae=-1;ae<=1;ae++)D(i,ae*3.66,-.09,J*.302-3.1,3.656,.175,.298,Zt([w,"#ce9379","#b77d5d","#e7b48b"]));h(R(i,-.29,.003,1.45,5,3.56,t.linen));for(let J=-1;J<7;J+=2)D(i,0,4.685,J,11,.22,.16,C);for(const J of[-1,1]){v(i,J*5.46,2.4,1.9,.21,4.8,10.6,"#9f7566",t.plaster);const ae=y(i,5.34*J,0,1.2,-J*Math.PI/2);I(ae,0,.23,.28,7.8,11,4,J===1?0:4);for(let pe=-4;pe<=4;pe++)D(ae,pe,4.02,.05,.062,1.56,.05,w);for(const pe of[-3.8,3.8])re(ae,pe,.01,1.05,1.6);D(i,J*4.91,2.4,-2.94,.24,4.8,.22,C),D(i,J*2.6,4.01,-2.98,5.35,.18,.3,w)}I(i,-3.23,.23,-2.8,3.58,5,4,6);const K=y(i,-3.23,2.45,-2.5);D(K,0,0,0,1.22,1.5,.07,C),v(K,0,0,.036,1.15,1.43,.018,g),R(K,0,0,.047,1.12,1.4,t.picks),S("picks",K,0,0,.049,1.12,1.4),q("picks",K,0,0,.035,1.22,1.5,.08),I(i,4.2,.23,-2.8,1.92,3,4,2),I(i,.97,.13,-2.8,4.54,6,1,3);for(let J=0;J<20;J++)D(i,-1.32+J*.225,2.48,-3.05,.216,3.1,.109,J%2?w:"#b06d61");for(const J of[-4.42,-1.88,4.12])re(i,J,3.24,-2.86,.71);re(i,-4.29,0,-1.47,1.8),re(i,4,0,-1.27,1.46),O(i,-2.38,2.43,-1.86,"#ffb577",2.14,3.42),te(-2.9,3.27,-.2),te(3.21,3.32,-.44),R(i,-.21,3.1,-2.97,3,1.5,t.neon,"#fff",!1,!0),L(i,-.22,3,-2.83,4.5,2.61,"#ff330e",.55),O(i,-.15,2.6,-2.1,"#ff6427",3.5,3.2);const le=y(i,2.03,2.42,-2.91);B(le,0,-.07,-.076,2.7,2.97,!0),D(le,0,0,0,1.55,2.04,.087,"#6c3b32"),v(le,0,0,.041,1.47,1.96,.03,g),R(le,0,0,.059,1.402,1.885,t.notes),S("wall",le,0,0,.061,1.406,1.89),q("about",le,0,0,0,1.56,2.05,.2),v(le,0,1.14,.18,.076,.08,.34,g),v(le,0,1.11,.34,.88,.1,.13,g),v(le,0,1.053,.34,.83,.02,.09,"#fff1bb",null,!1),O(le,0,.65,.61,"#ffbc6f",1.65,2.5);const W=y(i,-.48,0,-1.62);B(W,0,.012,0,4.9,2.4),D(W,0,.53,0,2.76,1.04,.84,w),D(W,0,1.084,0,2.92,.1,.96),v(W,0,.59,.427,2.61,.84,.026,E),R(W,0,.439,.45,2.54,.56,t.spines),D(W,0,.727,.46,2.68,.048,.11),v(W,0,.866,.5,2.19,.22,.12,"#b5a49a"),v(W,-.18,.883,.566,1.02,.1,.02,"#2f2824");for(let J=0;J<19;J++)v(W,-.63+J*.05,.887,.58,.008,.04,.01,"#ffbd54",null,!1);for(const J of[-.94,.55,.74,.93])l(W,J,.878,.58,.069,.069,.066,"#403133").rotation.x=Math.PI/2;for(const J of[-1,1]){const ae=y(W,1.077*J,1.161,-.028,-J*.24);B(ae,0,-.019,0,1.14,1),D(ae,0,.465,0,.61,.93,.57),v(ae,0,.466,.29,.552,.879,.025,"#563325");for(const[pe,Ee]of[[.339,.221],[.709,.103]])l(ae,0,pe,.32,Ee,Ee,.069,E).rotation.x=Math.PI/2,r(ae,0,pe,.352,Ee*.959,.011,g),r(ae,0,pe,.362,Ee*.797,.016,"#43332e"),d(ae,0,pe,.37,Ee*.371,"#382b28").scale.z=.48}const de=Math.max(0,ut.projects.findIndex(J=>J.id===ut.featured)),Z=y(W,0,2.023,-.553);D(Z,0,0,-.18,1.492,1.145,.41,m),v(Z,0,0,.043,1.433,1.081,.072,E),v(Z,0,.045,.082,1.349,.949,.029,"#131d20"),ie(Z,0,.045,.101,.917,de,!0);for(const J of[-1,1])for(let ae=0;ae<10;ae++)v(Z,.563*J,-.294+ae*.074,.102,.137,.024,.003,"#655042");D(Z,0,-.61,-.125,1.5,.098,.574,w),R(Z,0,-.474,.103,.24,.062,t.badge,"#fff",!1);for(const J of[-1,1])v(Z,.248*J,-.476,.093,.183,.005,.018,g);for(let J=0;J<3;J++)l(Z,.465+J*.09,-.477,.101,.03,.03,.043,J===2?"#ffa555":g,J!==2).rotation.x=Math.PI/2;S("tv",Z,0,.045,.106,1.325,.936),v(W,0,1.208,.02,1.35,.14,.826,E),v(W,0,1.279,.02,1.318,.035,.793,"#c7b6a0"),l(W,-.13,1.329,.022,.371,.371,.079,E);const b=f(s,new fa(.366,64),"#fff",-.61,1.372,-1.598,t.disc);h(b),l(W,-.13,1.386,.022,.015,.015,.04,g),l(W,.467,1.355,-.231,.093,.093,.136,E);const F=y(W,.467,1.441,-.231,-.49);v(F,0,0,.22,.027,.03,.519,"#e3d6c1"),v(F,0,-.025,.493,.092,.07,.12,"#482d27"),l(W,-.556,1.322,.308,.043,.043,.052,"#aa3722"),q("featured",W,0,1.37,-.157,2.91,2.5,1.26),L(W,0,1.96,-.18,2.3,1.55,"#ff7827",.18),O(W,0,1.96,.35,"#ffbd77",.95,1.62);const M=y(i,-2.163,0,.964,.19);B(M,0,.014,0,5.35,2.83),D(M,0,.508,0,3.08,.94,1.27,w),D(M,0,.496,.632,2.99,.76,.04,C),D(M,0,.884,0,3.16,.081,1.364),D(M,0,1.024,.606,3.14,.316,.062),D(M,0,1.173,.641,3.15,.042,.074,w),D(M,0,1.19,-.606,3.14,.592,.065,w);const V=["#ffdc9e","#733425","#aa7748","#98341e","#364d59","#ffecc2","#b1573c"],j=S("rack",M,0,1.585,.47,3.16,.93);j.rotateX(-.19);const ee=.653,se=t.projects.map((J,ae)=>{const pe=S("lp"+ae,M,(ae%4-1.5)*.768,1.36,.47,ee,ee);return pe.rotateX(-.19),v(pe,0,0,-.018,.665,.665,.033,"#ffd699"),ie(pe,0,0,0,ee,ae,!0),pe.visible=ae<4,{sleeve:pe,slot:ae,rest:pe.position.clone(),goal:pe.position.clone()}}),Pe=S("insert",j,0,0,0,ee,ee);v(Pe,0,0,-.013,.664,.664,.024,"#f7dfb1"),Pe.visible=!1;for(let J=0;J<=4;J++){const ae=(J-2)*.768;if(D(M,ae,1.047,0,.043,.31,1.237),D(M,ae,.475,.688,.052,.82,.085,w),J===4)break;R(M,ae+.384,.492,.681,.714,.704,t.spines);for(let pe=1;pe<27;pe++){const Ee=y(M,ae+.38+rt()*.012,1.275+pe*.011+rt()*.03,.437-pe*.036);Ee.rotation.x=-.21-rt()*.074,Ee.rotation.z=(rt()-.5)*.06,v(Ee,0,0,0,.66,.65,.027,Zt(V)),pe===1&&ie(Ee,0,0,.014,.648,4+J),(pe===13||pe===25)&&R(Ee,0,.364,.019,.36,.108,t.label(pe===13?["JAZZ","INDIE","SOUL","POP"][J]:["A – E","F – L","M – R","S – Z"][J]))}R(M,ae+.389,1.03,.643,.357,.098,t.label(["₹ 690","₹ 520","₹ 750","₹ 480"][J]))}q("work",M,0,.97,0,3.199,1.914,1.37),re(i,-3.89,.01,.93,1.3);const Ce=y(i,2.462,0,.498,-.28);B(Ce,0,.014,0,4.69,2.64),D(Ce,0,.557,0,2.26,1.101,1.07,w);for(let J=0;J<15;J++)D(Ce,(J-7)*.15,.613,.539,.143,1.04,.062,J%2?w:"#d29c83");D(Ce,0,.097,0,2.37,.138,1.155,C),D(Ce,0,1.114,0,2.43,.158,1.22,C),D(Ce,0,1.194,0,2.494,.082,1.279),v(Ce,0,1.104,.617,2.395,.022,.035,g);const be=y(Ce,.63,1.235,-.115,-.17);B(be,0,.008,0,1.35,1),v(be,0,.097,0,.723,.192,.608,"#573632"),v(be,0,.1,.313,.633,.082,.02,E),v(be,0,.238,0,.68,.147,.55,"#b5aa8f"),v(be,0,.404,-.145,.644,.35,.286,"#c9b799"),v(be,0,.45,.005,.496,.158,.03,"#34312c"),R(be,0,.452,.026,.402,.109,t.label(ut.store.name.toUpperCase()));for(let J=0;J<7;J++)for(let ae=0;ae<3;ae++)v(be,(J-3)*.078,.321,.066+.074*ae,.063,.028,.058,J===6?"#9c4230":E);l(be,0,.583,-.144,.068,.068,.319,"#e6d9bc").rotation.z=Math.PI/2;const Xe=y(Ce,-.082,1.517,.346,-.09);Xe.rotateX(-.18),D(Xe,0,0,0,.877,.569,.08);for(let J=0;J<4;J++)v(Xe,0,0,.047+.009*J,.839,.519,.008,J%2?"#fcdaa5":w);R(Xe,0,0,.081,.826,.502,t.card,"#fff",!1),S("card",Xe,0,0,.083,.833,.515),re(Ce,.976,1.237,.286,.41);const Ge=y(Ce,-.72,1.237,-.08);B(Ge,0,.01,0,.88,.65),l(Ge,0,.038,0,.151,.197,.075,g),l(Ge,0,.352,0,.022,.033,.6,g),d(Ge,0,.19,0,.066,g),l(Ge,0,.655,0,.158,.302,.269,"#ff9f42",!1),l(Ge,0,.52,0,.304,.304,.02,"#ffe498",!1),d(Ge,0,.812,0,.037,g),O(Ge,0,.418,0,"#ffac45",1.43,1.98),L(Ge,0,.568,.22,1.3,1.11,"#ff9223",.61),q("contact",Ce,0,1,0,2.48,2.01,1.29),re(i,3.84,0,1.658,1.34);const Ie=y(s,-.38,3.955,-.833);l(i,-.38,4.424,-.833,.035,.035,.76,E),l(i,-.38,4.072,-.833,.13,.169,.184,g),l(i,-.38,3.97,-.833,.211,.197,.126,E);for(let J=0;J<5;J++){const ae=y(Ie,0,0,0,J*Math.PI*.4);D(ae,.825,0,0,1.32,.041,.3,"#bb8358").rotation.x=.19,v(ae,.213,0,0,.339,.062,.094,g)}const Ke=new pn;e.add(Ke);const qe=new pn,ft=uu(qe,Ke,{tx:t,group:y,box:v,board:D,flat:R,cyl:l,ball:d,ring:r,ground:h,shadow:B,halo:L,plant:re,cover:ie,piece:f});return et(i,e),et(qe,Ke),n(89,"Switching on the neon…"),{fan:Ie,spinning:b,targets:a,street:Ke,exterior:ft,prints:u,sleeves:se};function et(J,ae){J.updateMatrixWorld(!0);const pe=new Map,Ee=[];J.traverse(ve=>{if(ve.isLight||ve.isSprite||ve.userData.id)Ee.push(ve);else if(ve.isMesh){const T=pe.get(ve.material)||[];T.push(ve.geometry.applyMatrix4(ve.matrixWorld)),pe.set(ve.material,T)}});for(const ve of Ee)ve.userData.id?(ve.matrixWorld.decompose(ve.position,ve.quaternion,ve.scale),ve.removeFromParent(),ve.updateMatrixWorld()):ae.attach(ve);for(const[ve,T]of pe){const He=su(T);ae.add(new Ft(He,ve)),T.forEach(me=>me.dispose())}}}const hu={work:{spot:[-2.05,1.32,1.125]},featured:{spot:[-.49,1.56,-1.28]},about:{spot:[2.05,2.45,-2.71]},contact:{spot:[2.54,1.624,.47]},picks:{spot:[-3.23,2.45,-2.45]}};async function gu(e,n,t,i,s,a,u){const S=new au({canvas:e,context:n,antialias:!0,alpha:!1});S.debug.onShaderError=()=>{throw new Error("3D shader compilation failed")};const N=new as,m=await pu(N,a),{spinning:w,fan:C,targets:g,street:E,exterior:A}=m,y=ou(m,t,oe);let p=!1;a(94,"Lighting up the street…");const{clamp:f,lerp:v,smoothstep:D}=mn,R=e.parentElement,l=new os("#391921",.026),d=[...document.querySelectorAll(".street-label")];let r=!0,h=.354,B=.178,L=1,O=0,q=0,ie=0,I=0,re="",te=0;const K=2.15;let le=K;const W=document.querySelector(".sound"),de=new ze,Z=new ze,b=new ze,F=new ze,M=new Map,V=P=>D(P,0,1),j=P=>Math.atan2(Math.sin(P),Math.cos(P)),ee=new kn(54,1,.048,420),se=new ss,Pe=new Rt,Ce=[...document.querySelectorAll(".spot")].map(P=>({element:P,pos:new ze(...hu[P.dataset.id].spot)})),be=new ze,Xe=new ze,Ge=new ze,Ie=new ze;let Ke,qe,ft=0,et=0,J,ae=54,pe=!1,Ee=!0,ve=0,T=0,He=0,me,Oe=!0;function oe(){if(!pe)return;const P=Ke<qe;if(r&&O>0){Ee=!0,$();return}if(J)ae=y.fit(Ke,qe,Xe,Ge);else{const Q=Ke/qe,x=P?6.21:6.56;be.set(P?-.08:-.24,P?1.55:1.69,-.51);const Y=(P?.099:.327)+ft;Xe.set(be.x+Math.sin(Y)*x,(P?3.45:2.8)+et*1.65,be.z+Math.cos(Y)*x),Ge.copy(be),Ge.y-=et*.77,ae=P?mn.clamp(103-39*Q,65,90):mn.clamp(mn.radToDeg(2*Math.atan(4.32/((x-.8)*Q))),50,67)}Ee=!0,$()}function ke(){if(pe&&(Ke=e.clientWidth,qe=e.clientHeight,!(!Ke||!qe))){if(S.setPixelRatio(Math.min(devicePixelRatio,1.6,Math.sqrt(21e5/(Ke*qe)))),S.setSize(Ke,qe,!1),ee.aspect=Ke/qe,!r)for(const P of Ce)P.width=P.element.offsetWidth,P.height=P.element.offsetHeight;oe()}}function Ne(P,Q){r?(h=j(h+P),B=f(B+Q,.02,.68)):(ft=f(ft+P,-.72,.466),et=f(et+Q,-.44,.71)),oe()}function Ve(P){var Q;return Pe.set(P.clientX/Ke*2-1,1-2*P.clientY/qe),se.setFromCamera(Pe,ee),(Q=se.intersectObjects(r?A.targets:g,!1)[0])==null?void 0:Q.object.userData.id}e.addEventListener("pointerdown",P=>{if(P.button===0){if(M.set(P.pointerId,new Rt(P.clientX,P.clientY)),e.setPointerCapture(P.pointerId),M.size>1){me&&(me.active=!0);return}me={id:P.pointerId,x:P.clientX,y:P.clientY,startX:P.clientX,startY:P.clientY,active:!1}}}),e.addEventListener("pointermove",P=>{var Q,x;if(r&&M.size===2){const[Y,z]=[...M.values()],he=Y.distanceTo(z);(Q=M.get(P.pointerId))==null||Q.set(P.clientX,P.clientY),L=f(L*Y.distanceTo(z)/Math.max(1,he),.74,1.64),me&&(me.x=P.clientX,me.y=P.clientY),oe();return}if((x=M.get(P.pointerId))==null||x.set(P.clientX,P.clientY),!me){if(R.classList.contains("travelling"))return;re=Ve(P)||"",e.style.cursor=re?"pointer":"grab",r&&!t.matches&&(I=(P.clientX/Ke-.5)*.103),$();return}P.pointerId===me.id&&(!me.active&&Math.hypot(P.clientX-me.startX,P.clientY-me.startY)<5||(me.active=!0,e.style.cursor="grabbing",Ne(-(P.clientX-me.x)*(r?5.4:1.65)/Ke,(P.clientY-me.y)*(r?.96:1.43)/qe),me.x=P.clientX,me.y=P.clientY))}),e.addEventListener("pointerup",P=>{if(M.delete(P.pointerId),P.pointerId!==(me==null?void 0:me.id))return;const Q=!me.active&&Ve(P);me=null,e.style.cursor="",Q&&!R.classList.contains("travelling")&&i(Q)}),e.addEventListener("lostpointercapture",P=>{M.delete(P.pointerId),P.pointerId===(me==null?void 0:me.id)&&(me=null),e.style.cursor=""}),e.addEventListener("pointerleave",()=>{re="",I=0,$()}),e.addEventListener("wheel",P=>{r&&(P.preventDefault(),L=f(L*Math.exp(-P.deltaY*.001),.74,1.64),oe())},{passive:!1}),d.forEach(P=>{P.onfocus=()=>{re=P.dataset.sign,h=.354,L=1,B=.178,oe()},P.onblur=()=>{re="",$()}}),e.addEventListener("keydown",P=>{if(r&&["Home","-","=","+"].includes(P.key)){P.key==="Home"?(h=.354,B=.178,L=1):L=f(L+(P.key==="-"?-.11:.11),.74,1.64),P.preventDefault(),oe();return}const Q={ArrowLeft:[.115,0],ArrowRight:[-.115,0],ArrowUp:[0,-.1],ArrowDown:[0,.1],Home:[-ft,-et]}[P.key];Q&&(P.preventDefault(),Ne(...Q))});function _(){const P=[];for(const Q of Ce){Ie.copy(Q.pos).project(ee);const x=f((Ie.x+1)*Ke*.5-Q.width*.5,10,Ke-Q.width-10),Y=Math.min(124,qe*.17),z=qe-Q.height-Math.min(118,qe*.2),he=f((1-Ie.y)*qe*.5-Q.height*.5,Y,z),ue=P.filter(Fe=>x<Fe.x+Fe.width+8&&x+Q.width+8>Fe.x),we=[he,Y,z,...ue.flatMap(Fe=>[Fe.y-Q.height-10,Fe.y+Fe.height+10])].sort((Fe,ce)=>Math.abs(Fe-he)-Math.abs(ce-he)).find(Fe=>Fe>=Y&&Fe<=z&&ue.every(ce=>Fe+Q.height+8<=ce.y||Fe>=ce.y+ce.height+8))??he;P.push({x,y:we,width:Q.width,height:Q.height}),Q.element.style.transform=`translate3d(${Math.round(x)}px,${Math.round(we)}px,0)`}}const o=new ze;let G=h,fe=B,ne=L;function ge(P){const Q=Oe||t.matches?1:1-Math.exp(-P*(y.zoomed?6.6:10.5)),x=r?0:1;O=t.matches?x:O+f(x-O,-P/1.54,P/1.54),Math.abs(O-x)<.001&&(O=x);const Y=O!==x;R.classList.toggle("travelling",Y);const z=O<1;(t.matches||!z)&&(le=K);const he=le!==null&&le<K;he&&(le+=P),E.visible=z,N.fog=z?null:l;const ue=z?1:Q;ee.position.lerp(Xe,ue),o.lerp(Ge,ue),ee.fov+=(ae-ee.fov)*ue;let _e=ee.fov,we=0;if(z){ie+=(I-ie)*Q,G+=j(h-G)*Q,fe+=(B-fe)*Q,ne+=(L-ne)*Q;const Fe=Ke/qe,ce=Fe<.81,Be=t.matches?0:ie+Math.sin(q*.48)*.025,We=V(O/.47),Te=V(O/.83),tt=V((O-.57)/.43),ht=D(O,.08,.54),Lt=1-mn.smootherstep(le??0,0,K),xn=j(G+Be-.19*Lt)*(1-We),cn=v(4.14+.4*Lt,2.05,We),Qn=Math.max(38.5,43.1/Fe)/ne,fn=v(Qn*(1+.62*Lt),4.25,Te),dn=(fe+.075*Lt)*(1-We),Bt=-(1-We)*(1.36+.5*(1-D(Fe,.75,1.35)));de.set(Bt+fn*Math.sin(xn)*Math.cos(dn),cn+fn*Math.sin(dn),2.72+fn*Math.cos(xn)*Math.cos(dn)),Z.set(Bt,cn,v(2.72,-1,We)),F.copy(de).lerp(Xe,tt),b.copy(Z).lerp(Ge,tt),ee.position.copy(F),ee.lookAt(b),we=v(ce?.081:.069,0,We),_e=v(29.5,ae,D(O,.28,1)),te=v(te,re==="store"&&!t.matches?.38:0,Q),A.doors.forEach((Xt,Gt)=>{Xt.rotation.y=(Gt===0?1:-1)*(.16+te*(1-ht)+ht*1.44)}),A.record.rotation.z=-q*.54;const un=W.getAttribute("aria-pressed")==="true";A.meters.forEach(({bar:Xt,h:Gt},qt)=>{const On=Math.sin(q*(un?6:2.4)+qt*1.35),Tn=Gt*(t.matches?1:1+(un?.36:.1)*On);Xt.scale.y=Tn,Xt.position.y=6.843+Tn/2});for(const{id:Xt,sign:Gt}of A.signs){const qt=re===Xt;Gt.scale.setScalar(v(Gt.scale.x,qt?1.135:1,Q)),Gt.position.z=qt?.57:.31}}else ee.lookAt(o);ee.fov=_e,ee.setViewOffset(Ke,qe,0,we*qe,Ke,qe),ee.updateMatrixWorld(),!J&&!r&&_(),Ee=he||Y||!z&&Q!==1&&(ee.position.distanceTo(Xe)>.001||o.distanceTo(Ge)>.001||Math.abs(ee.fov-ae)>.015),!Ee&&!z&&(ee.position.copy(Xe),ee.lookAt(Ge),ee.fov=ae,ee.updateProjectionMatrix(),ee.updateMatrixWorld()),Oe=!1}function Se(P){if(ve=0,!pe||document.hidden)return;if(!Ee&&P-He<32){$();return}const Q=Math.min(.2,Math.max(0,(P-T)/1e3));T=He=P;try{t.matches||(q+=Q),(Ee||r)&&ge(Q),t.matches||(C.rotation.y+=Q*.56,w.rotation.z-=Q*1.42);const x=O>.94&&ee.position.distanceTo(Xe)<(y.zoomed?.12:.49)&&Math.abs(ee.fov-ae)<8;y.update(ee,Ke,qe,Q,x),S.render(N,ee),p||(p=!0,u()),(Ee||!t.matches)&&$()}catch(x){pe=!1,s(x)}}function $(){!ve&&pe&&!document.hidden&&(ve=requestAnimationFrame(Se))}return window.addEventListener("resize",ke),t.addEventListener("change",oe),document.addEventListener("visibilitychange",$),{startReveal(){le===null&&(le=0,$())},show(P,Q,x){const Y=P==="home"&&!Q;pe||(Oe=!0,T=performance.now(),O=Y?0:1,le=Y&&!p&&!t.matches?null:K),Y&&pe&&O===1&&(Xe.copy(ee.position),Ge.copy(o),ae=ee.fov),pe=!0,re="",J=Q,r=Y,y.show(Q,x),e.tabIndex=Q?-1:0,e.setAttribute("aria-hidden",String(!!Q)),e.setAttribute("aria-label",Y?"Street view. Drag or use arrow keys to rotate. Tab to visit a sign.":"Shop interior. Drag or use arrow keys to look around. Tab to explore the objects."),ke()},stop(){pe=!1,y.show(""),cancelAnimationFrame(ve),ve=0,me=null,M.clear()}}}export{gu as createShop};
