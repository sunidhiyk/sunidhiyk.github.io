import{U as Wt,c as Ca,N as $t,S as vi,C as lt,R as Pa,e as ct,w as it,V as Pt,l as Ci,M as yt,F as La,a as Gr,W as Pi,b as zt,d as pt,L as an,H as Qt,D as Kt,B as wt,f as Dn,g as Ye,p as wa,h as Li,i as Da,j as Ua,A as Rn,O as Ia,k as Na,m as ya,n as Oa,o as Fa,q as Ba,r as Ga,s as Ha,t as Va,u as ka,v as Wa,x as za,y as Xa,z as qa,Z as Ya,E as Ka,G as fi,I as $a,J as Jn,K as Ot,P as Bn,Q as Za,T as on,X as Qa,Y as Ja,_ as Hr,$ as ja,a0 as Vr,a1 as eo,a2 as kr,a3 as to,a4 as no,a5 as io,a6 as gn,a7 as Rt,a8 as Si,a9 as Ei,aa as Ft,ab as Vn,ac as ro,ad as _n,ae as Ln,af as vn,ag as Un,ah as jt,ai as In,aj as Wr,ak as ln,al as wi,am as ao,an as oo,ao as sn,ap as Sn,aq as st,ar as so,as as kn,at as lo,au as jn,av as en,aw as co,ax as fo,ay as uo,az as hn,aA as Je,aB as po,aC as zr,aD as Xr,aE as qr,aF as qn,aG as Yr,aH as Kr,aI as ho,aJ as mo,aK as _o,aL as go,aM as vo,aN as So,aO as Eo,aP as Mo,aQ as Di,aR as xo,aS as Wn,aT as To,aU as Ui,aV as Ii,aW as di,aX as Ao,aY as Ni,aZ as Ro,a_ as En,a$ as ui,b0 as Mi,b1 as $r,b2 as Zr,b3 as pi,b4 as Qr,b5 as bo,b6 as Co,b7 as Po,b8 as Lo,b9 as Jr,ba as wo,bb as Do,bc as Uo,bd as ei,be as ti,bf as ni,bg as ii,bh as yi,bi as Oi,bj as Fi,bk as Bi,bl as Gi,bm as Hi,bn as Vi,bo as ki,bp as Wi,bq as hi,br as zi,bs as Xi,bt as qi,bu as Yi,bv as Ki,bw as $i,bx as Zi,by as Qi,bz as Ji,bA as ji,bB as er,bC as tr,bD as nr,bE as ir,bF as rr,bG as ar,bH as or,bI as sr,bJ as lr,bK as cr,bL as mi,bM as fr,bN as jr,bO as dr,bP as ea,bQ as Io,bR as No,bS as ur,bT as Ct,bU as yo,bV as ta,bW as na,bX as ia,bY as ra,bZ as aa,b_ as oa,b$ as sa,c0 as ri,c1 as ai,c2 as la,c3 as Yn,c4 as Nn,c5 as Oo,c6 as Fo,c7 as Bo,c8 as Go,c9 as Ho,ca as Vo,cb as ko,cc as Wo,cd as zo,ce as Xo,cf as mn,cg as qo,ch as Yo,ci as ca,cj as _i,ck as fa,cl as Ko,cm as $o,cn as Zo,co as Qo,cp as pn,cq as Jo,cr as jo,cs as es,ct as ts,cu as ns,cv as is,cw as rs,cx as as,cy as os,cz as ss}from"./three-core-ejLU5F2j.js";import{f as ls,p as ut,a as cs,c as fs,e as _t,i as zn,b as ds,z as us}from"./index-BZ3CckTj.js";/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function da(){let e=null,n=!1,t=null,i=null;function s(a,u){i=e.requestAnimationFrame(s),t(a,u)}return{start:function(){n!==!0&&t!==null&&e!==null&&(i=e.requestAnimationFrame(s),n=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(i),n=!1},setAnimationLoop:function(a){t=a},setContext:function(a){e=a}}}function ps(e){const n=new WeakMap;function t(S,I){const m=S.array,L=S.usage,b=m.byteLength,g=e.createBuffer();e.bindBuffer(I,g),e.bufferData(I,m,L),S.onUploadCallback();let E;if(m instanceof Float32Array)E=e.FLOAT;else if(typeof Float16Array<"u"&&m instanceof Float16Array)E=e.HALF_FLOAT;else if(m instanceof Uint16Array)S.isFloat16BufferAttribute?E=e.HALF_FLOAT:E=e.UNSIGNED_SHORT;else if(m instanceof Int16Array)E=e.SHORT;else if(m instanceof Uint32Array)E=e.UNSIGNED_INT;else if(m instanceof Int32Array)E=e.INT;else if(m instanceof Int8Array)E=e.BYTE;else if(m instanceof Uint8Array)E=e.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)E=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:g,type:E,bytesPerElement:m.BYTES_PER_ELEMENT,version:S.version,size:b}}function i(S,I,m){const L=I.array,b=I.updateRanges;if(e.bindBuffer(m,S),b.length===0)e.bufferSubData(m,0,L);else{b.sort((E,A)=>E.start-A.start);let g=0;for(let E=1;E<b.length;E++){const A=b[g],N=b[E];N.start<=A.start+A.count+1?A.count=Math.max(A.count,N.start+N.count-A.start):(++g,b[g]=N)}b.length=g+1;for(let E=0,A=b.length;E<A;E++){const N=b[E];e.bufferSubData(m,N.start*L.BYTES_PER_ELEMENT,L,N.start,N.count)}I.clearUpdateRanges()}I.onUploadCallback()}function s(S){return S.isInterleavedBufferAttribute&&(S=S.data),n.get(S)}function a(S){S.isInterleavedBufferAttribute&&(S=S.data);const I=n.get(S);I&&(e.deleteBuffer(I.buffer),n.delete(S))}function u(S,I){if(S.isInterleavedBufferAttribute&&(S=S.data),S.isGLBufferAttribute){const L=n.get(S);(!L||L.version<S.version)&&n.set(S,{buffer:S.buffer,type:S.type,bytesPerElement:S.elementSize,version:S.version});return}const m=n.get(S);if(m===void 0)n.set(S,t(S,I));else if(m.version<S.version){if(m.size!==S.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(m.buffer,S,I),m.version=S.version}}return{get:s,remove:a,update:u}}var hs=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ms=`#ifdef USE_ALPHAHASH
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
#endif`,_s=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gs=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vs=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ss=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Es=`#ifdef USE_AOMAP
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
#endif`,Ms=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xs=`#ifdef USE_BATCHING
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
#endif`,Ts=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,As=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rs=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bs=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Cs=`#ifdef USE_IRIDESCENCE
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
#endif`,Ps=`#ifdef USE_BUMPMAP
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
#endif`,Ls=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ws=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ds=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Us=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Is=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ns=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ys=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Os=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Fs=`#define PI 3.141592653589793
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
} // validated`,Bs=`vec3 transformedNormal = objectNormal;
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
#endif`,Gs=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hs=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vs=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ks=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ws="gl_FragColor = linearToOutputTexel( gl_FragColor );",zs=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xs=`#ifdef USE_ENVMAP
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
#endif`,qs=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ys=`#ifdef USE_ENVMAP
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
#endif`,Ks=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$s=`#ifdef USE_ENVMAP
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
#endif`,Zs=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qs=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Js=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,js=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,el=`#ifdef USE_GRADIENTMAP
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
}`,tl=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,nl=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,il=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,rl=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,al=`#ifdef USE_ENVMAP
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
#endif`,ol=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ll=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fl=`PhysicalMaterial material;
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
#endif`,dl=`uniform sampler2D dfgLUT;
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
}`,ul=`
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
#endif`,pl=`#if defined( RE_IndirectDiffuse )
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
#endif`,hl=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ml=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,_l=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gl=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vl=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sl=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,El=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ml=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xl=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Tl=`#if defined( USE_POINTS_UV )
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
#endif`,Al=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rl=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bl=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Cl=`#if defined( USE_MORPHCOLORS )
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
#endif`,Pl=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ll=`#ifdef USE_MORPHTARGETS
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
#endif`,wl=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dl=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ul=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Il=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nl=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yl=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ol=`#ifdef USE_NORMALMAP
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
#endif`,Fl=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bl=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gl=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Hl=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vl=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,kl=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Wl=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,zl=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xl=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ql=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Yl=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Kl=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$l=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zl=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ql=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Jl=`float getShadowMask() {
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
}`,jl=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ec=`#ifdef USE_SKINNING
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
#endif`,tc=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,nc=`#ifdef USE_SKINNING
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
#endif`,ic=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rc=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ac=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,oc=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sc=`#ifdef USE_TRANSMISSION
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
#endif`,lc=`#ifdef USE_TRANSMISSION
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
#endif`,cc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uc=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const pc=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hc=`uniform sampler2D t2D;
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
}`,mc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_c=`uniform float backgroundBlurriness;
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
}`,gc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vc=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sc=`#include <common>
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
}`,Ec=`#if DEPTH_PACKING == 3200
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
}`,Mc=`#define DISTANCE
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
}`,xc=`#define DISTANCE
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
}`,Tc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ac=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rc=`uniform float scale;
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
}`,bc=`uniform vec3 diffuse;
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
}`,Cc=`#include <common>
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
}`,Pc=`uniform vec3 diffuse;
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
}`,Lc=`#define LAMBERT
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
}`,wc=`#define LAMBERT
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
}`,Dc=`#define MATCAP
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
}`,Uc=`#define MATCAP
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
}`,Ic=`#define NORMAL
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
}`,Nc=`#define NORMAL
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
}`,yc=`#define PHONG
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
}`,Oc=`#define PHONG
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
}`,Fc=`#define STANDARD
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
}`,Bc=`#define STANDARD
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
}`,Gc=`#define TOON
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
}`,Hc=`#define TOON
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
}`,Vc=`uniform float size;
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
}`,kc=`uniform vec3 diffuse;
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
}`,Wc=`#include <common>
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
}`,zc=`uniform vec3 color;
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
}`,Xc=`uniform float rotation;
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
}`,qc=`uniform vec3 diffuse;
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
}`,$e={alphahash_fragment:hs,alphahash_pars_fragment:ms,alphamap_fragment:_s,alphamap_pars_fragment:gs,alphatest_fragment:vs,alphatest_pars_fragment:Ss,aomap_fragment:Es,aomap_pars_fragment:Ms,batching_pars_vertex:xs,batching_vertex:Ts,begin_vertex:As,beginnormal_vertex:Rs,bsdfs:bs,iridescence_fragment:Cs,bumpmap_pars_fragment:Ps,clipping_planes_fragment:Ls,clipping_planes_pars_fragment:ws,clipping_planes_pars_vertex:Ds,clipping_planes_vertex:Us,color_fragment:Is,color_pars_fragment:Ns,color_pars_vertex:ys,color_vertex:Os,common:Fs,defaultnormal_vertex:Bs,displacementmap_pars_vertex:Gs,displacementmap_vertex:Hs,emissivemap_fragment:Vs,emissivemap_pars_fragment:ks,colorspace_fragment:Ws,colorspace_pars_fragment:zs,envmap_fragment:Xs,envmap_common_pars_fragment:qs,envmap_pars_fragment:Ys,envmap_pars_vertex:Ks,envmap_physical_pars_fragment:al,envmap_vertex:$s,fog_vertex:Zs,fog_pars_vertex:Qs,fog_fragment:Js,fog_pars_fragment:js,gradientmap_pars_fragment:el,lightmap_pars_fragment:tl,lights_lambert_fragment:nl,lights_lambert_pars_fragment:il,lights_pars_begin:rl,lights_toon_fragment:ol,lights_toon_pars_fragment:sl,lights_phong_fragment:ll,lights_phong_pars_fragment:cl,lights_physical_fragment:fl,lights_physical_pars_fragment:dl,lights_fragment_begin:ul,lights_fragment_maps:pl,lights_fragment_end:hl,lightprobes_pars_fragment:ml,logdepthbuf_fragment:_l,logdepthbuf_pars_fragment:gl,logdepthbuf_pars_vertex:vl,logdepthbuf_vertex:Sl,map_fragment:El,map_pars_fragment:Ml,map_particle_fragment:xl,map_particle_pars_fragment:Tl,metalnessmap_fragment:Al,metalnessmap_pars_fragment:Rl,morphinstance_vertex:bl,morphcolor_vertex:Cl,morphnormal_vertex:Pl,morphtarget_pars_vertex:Ll,morphtarget_vertex:wl,normal_fragment_begin:Dl,normal_fragment_maps:Ul,normal_pars_fragment:Il,normal_pars_vertex:Nl,normal_vertex:yl,normalmap_pars_fragment:Ol,clearcoat_normal_fragment_begin:Fl,clearcoat_normal_fragment_maps:Bl,clearcoat_pars_fragment:Gl,iridescence_pars_fragment:Hl,opaque_fragment:Vl,packing:kl,premultiplied_alpha_fragment:Wl,project_vertex:zl,dithering_fragment:Xl,dithering_pars_fragment:ql,roughnessmap_fragment:Yl,roughnessmap_pars_fragment:Kl,shadowmap_pars_fragment:$l,shadowmap_pars_vertex:Zl,shadowmap_vertex:Ql,shadowmask_pars_fragment:Jl,skinbase_vertex:jl,skinning_pars_vertex:ec,skinning_vertex:tc,skinnormal_vertex:nc,specularmap_fragment:ic,specularmap_pars_fragment:rc,tonemapping_fragment:ac,tonemapping_pars_fragment:oc,transmission_fragment:sc,transmission_pars_fragment:lc,uv_pars_fragment:cc,uv_pars_vertex:fc,uv_vertex:dc,worldpos_vertex:uc,background_vert:pc,background_frag:hc,backgroundCube_vert:mc,backgroundCube_frag:_c,cube_vert:gc,cube_frag:vc,depth_vert:Sc,depth_frag:Ec,distance_vert:Mc,distance_frag:xc,equirect_vert:Tc,equirect_frag:Ac,linedashed_vert:Rc,linedashed_frag:bc,meshbasic_vert:Cc,meshbasic_frag:Pc,meshlambert_vert:Lc,meshlambert_frag:wc,meshmatcap_vert:Dc,meshmatcap_frag:Uc,meshnormal_vert:Ic,meshnormal_frag:Nc,meshphong_vert:yc,meshphong_frag:Oc,meshphysical_vert:Fc,meshphysical_frag:Bc,meshtoon_vert:Gc,meshtoon_frag:Hc,points_vert:Vc,points_frag:kc,shadow_vert:Wc,shadow_frag:zc,sprite_vert:Xc,sprite_frag:qc},Ce={common:{diffuse:{value:new lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new Rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new lt(16777215)},opacity:{value:1},center:{value:new Rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},kt={basic:{uniforms:Ct([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:Ct([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new lt(0)},envMapIntensity:{value:1}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:Ct([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new lt(0)},specular:{value:new lt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:Ct([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:Ct([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new lt(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:Ct([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:Ct([Ce.points,Ce.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:Ct([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:Ct([Ce.common,Ce.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:Ct([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:Ct([Ce.sprite,Ce.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distance:{uniforms:Ct([Ce.common,Ce.displacementmap,{referencePosition:{value:new Ye},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distance_vert,fragmentShader:$e.distance_frag},shadow:{uniforms:Ct([Ce.lights,Ce.fog,{color:{value:new lt(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};kt.physical={uniforms:Ct([kt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new Rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new Rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new lt(0)},specularColor:{value:new lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new Rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};const Gn={r:0,b:0,g:0},Yc=new yt,ua=new Je;ua.set(-1,0,0,0,1,0,0,0,1);function Kc(e,n,t,i,s,a){const u=new lt(0);let S=s===!0?0:1,I,m,L=null,b=0,g=null;function E(v){let w=v.isScene===!0?v.background:null;if(w&&w.isTexture){const R=v.backgroundBlurriness>0;w=n.get(w,R)}return w}function A(v){let w=!1;const R=E(v);R===null?p(u,S):R&&R.isColor&&(p(R,1),w=!0);const l=e.xr.getEnvironmentBlendMode();l==="additive"?t.buffers.color.setClear(0,0,0,1,a):l==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(e.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function N(v,w){const R=E(w);R&&R.isCubeTexture?(m===void 0&&(m=new Ft(new En(1,1,1),new gn({name:"BackgroundCubeMaterial",uniforms:ui(kt.backgroundCube.uniforms),vertexShader:kt.backgroundCube.vertexShader,fragmentShader:kt.backgroundCube.fragmentShader,side:wt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(l,d,r){this.matrixWorld.copyPosition(r.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(m)),m.material.uniforms.envMap.value=R,m.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,m.material.uniforms.backgroundRotation.value.setFromMatrix4(Yc.makeRotationFromEuler(w.backgroundRotation)).transpose(),R.isRenderTargetTexture===!1&&m.material.uniforms.backgroundRotation.value.premultiply(ua),m.material.toneMapped=pt.getTransfer(R.colorSpace)!==st,(L!==R||b!==R.version||g!==e.toneMapping)&&(m.material.needsUpdate=!0,L=R,b=R.version,g=e.toneMapping),m.layers.enableAll(),v.unshift(m,m.geometry,m.material,0,0,null)):R&&R.isTexture&&(I===void 0&&(I=new Ft(new Mi(2,2),new gn({name:"BackgroundMaterial",uniforms:ui(kt.background.uniforms),vertexShader:kt.background.vertexShader,fragmentShader:kt.background.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),I.geometry.deleteAttribute("normal"),Object.defineProperty(I.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(I)),I.material.uniforms.t2D.value=R,I.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,I.material.toneMapped=pt.getTransfer(R.colorSpace)!==st,R.matrixAutoUpdate===!0&&R.updateMatrix(),I.material.uniforms.uvTransform.value.copy(R.matrix),(L!==R||b!==R.version||g!==e.toneMapping)&&(I.material.needsUpdate=!0,L=R,b=R.version,g=e.toneMapping),I.layers.enableAll(),v.unshift(I,I.geometry,I.material,0,0,null))}function p(v,w){v.getRGB(Gn,$r(e)),t.buffers.color.setClear(Gn.r,Gn.g,Gn.b,w,a)}function f(){m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0),I!==void 0&&(I.geometry.dispose(),I.material.dispose(),I=void 0)}return{getClearColor:function(){return u},setClearColor:function(v,w=1){u.set(v),S=w,p(u,S)},getClearAlpha:function(){return S},setClearAlpha:function(v){S=v,p(u,S)},render:A,addToRenderList:N,dispose:f}}function $c(e,n){const t=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=g(null);let a=s,u=!1;function S(y,q,ne,U,ie){let ee=!1;const $=b(y,U,ne,q);a!==$&&(a=$,m(a.object)),ee=E(y,U,ne,ie),ee&&A(y,U,ne,ie),ie!==null&&n.update(ie,e.ELEMENT_ARRAY_BUFFER),(ee||u)&&(u=!1,R(y,q,ne,U),ie!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(ie).buffer))}function I(){return e.createVertexArray()}function m(y){return e.bindVertexArray(y)}function L(y){return e.deleteVertexArray(y)}function b(y,q,ne,U){const ie=U.wireframe===!0;let ee=i[q.id];ee===void 0&&(ee={},i[q.id]=ee);const $=y.isInstancedMesh===!0?y.id:0;let oe=ee[$];oe===void 0&&(oe={},ee[$]=oe);let X=oe[ne.id];X===void 0&&(X={},oe[ne.id]=X);let le=X[ie];return le===void 0&&(le=g(I()),X[ie]=le),le}function g(y){const q=[],ne=[],U=[];for(let ie=0;ie<t;ie++)q[ie]=0,ne[ie]=0,U[ie]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:q,enabledAttributes:ne,attributeDivisors:U,object:y,attributes:{},index:null}}function E(y,q,ne,U){const ie=a.attributes,ee=q.attributes;let $=0;const oe=ne.getAttributes();for(const X in oe)if(oe[X].location>=0){const Z=ie[X];let de=ee[X];if(de===void 0&&(X==="instanceMatrix"&&y.instanceMatrix&&(de=y.instanceMatrix),X==="instanceColor"&&y.instanceColor&&(de=y.instanceColor)),Z===void 0||Z.attribute!==de||de&&Z.data!==de.data)return!0;$++}return a.attributesNum!==$||a.index!==U}function A(y,q,ne,U){const ie={},ee=q.attributes;let $=0;const oe=ne.getAttributes();for(const X in oe)if(oe[X].location>=0){let Z=ee[X];Z===void 0&&(X==="instanceMatrix"&&y.instanceMatrix&&(Z=y.instanceMatrix),X==="instanceColor"&&y.instanceColor&&(Z=y.instanceColor));const de={};de.attribute=Z,Z&&Z.data&&(de.data=Z.data),ie[X]=de,$++}a.attributes=ie,a.attributesNum=$,a.index=U}function N(){const y=a.newAttributes;for(let q=0,ne=y.length;q<ne;q++)y[q]=0}function p(y){f(y,0)}function f(y,q){const ne=a.newAttributes,U=a.enabledAttributes,ie=a.attributeDivisors;ne[y]=1,U[y]===0&&(e.enableVertexAttribArray(y),U[y]=1),ie[y]!==q&&(e.vertexAttribDivisor(y,q),ie[y]=q)}function v(){const y=a.newAttributes,q=a.enabledAttributes;for(let ne=0,U=q.length;ne<U;ne++)q[ne]!==y[ne]&&(e.disableVertexAttribArray(ne),q[ne]=0)}function w(y,q,ne,U,ie,ee,$){$===!0?e.vertexAttribIPointer(y,q,ne,ie,ee):e.vertexAttribPointer(y,q,ne,U,ie,ee)}function R(y,q,ne,U){N();const ie=U.attributes,ee=ne.getAttributes(),$=q.defaultAttributeValues;for(const oe in ee){const X=ee[oe];if(X.location>=0){let le=ie[oe];if(le===void 0&&(oe==="instanceMatrix"&&y.instanceMatrix&&(le=y.instanceMatrix),oe==="instanceColor"&&y.instanceColor&&(le=y.instanceColor)),le!==void 0){const Z=le.normalized,de=le.itemSize,me=n.get(le);if(me===void 0)continue;const O=me.buffer,x=me.type,F=me.bytesPerElement,G=x===e.INT||x===e.UNSIGNED_INT||le.gpuType===Jr;if(le.isInterleavedBufferAttribute){const Y=le.data,ce=Y.isInterleavedBuffer===!0?Y.stride:Y.itemSize,ve=le.offset;if(Y.isInstancedInterleavedBuffer||Y.isInstancedBufferAttribute){for(let Se=0;Se<X.locationSize;Se++)f(X.location+Se,Y.meshPerAttribute);y.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let Se=0;Se<X.locationSize;Se++)p(X.location+Se);e.bindBuffer(e.ARRAY_BUFFER,O);for(let Se=0;Se<X.locationSize;Se++)w(X.location+Se,de/X.locationSize,x,Z,ce*F,(ve+de/X.locationSize*Se)*F,G)}else{if(le.isInstancedBufferAttribute){for(let Y=0;Y<X.locationSize;Y++)f(X.location+Y,le.meshPerAttribute);y.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Y=0;Y<X.locationSize;Y++)p(X.location+Y);e.bindBuffer(e.ARRAY_BUFFER,O);for(let Y=0;Y<X.locationSize;Y++)w(X.location+Y,de/X.locationSize,x,Z,de*F,de/X.locationSize*Y*F,G)}}else if($!==void 0){const Z=$[oe];if(Z!==void 0)switch(Z.length){case 2:e.vertexAttrib2fv(X.location,Z);break;case 3:e.vertexAttrib3fv(X.location,Z);break;case 4:e.vertexAttrib4fv(X.location,Z);break;default:e.vertexAttrib1fv(X.location,Z)}}}}v()}function l(){B();for(const y in i){const q=i[y];for(const ne in q){const U=q[ne];for(const ie in U){const ee=U[ie];for(const $ in ee)L(ee[$].object),delete ee[$];delete U[ie]}}delete i[y]}}function d(y){if(i[y.id]===void 0)return;const q=i[y.id];for(const ne in q){const U=q[ne];for(const ie in U){const ee=U[ie];for(const $ in ee)L(ee[$].object),delete ee[$];delete U[ie]}}delete i[y.id]}function r(y){for(const q in i){const ne=i[q];for(const U in ne){const ie=ne[U];if(ie[y.id]===void 0)continue;const ee=ie[y.id];for(const $ in ee)L(ee[$].object),delete ee[$];delete ie[y.id]}}}function h(y){for(const q in i){const ne=i[q],U=y.isInstancedMesh===!0?y.id:0,ie=ne[U];if(ie!==void 0){for(const ee in ie){const $=ie[ee];for(const oe in $)L($[oe].object),delete $[oe];delete ie[ee]}delete ne[U],Object.keys(ne).length===0&&delete i[q]}}}function B(){P(),u=!0,a!==s&&(a=s,m(a.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:S,reset:B,resetDefaultState:P,dispose:l,releaseStatesOfGeometry:d,releaseStatesOfObject:h,releaseStatesOfProgram:r,initAttributes:N,enableAttribute:p,disableUnusedAttributes:v}}function Zc(e,n,t){let i;function s(I){i=I}function a(I,m){e.drawArrays(i,I,m),t.update(m,i,1)}function u(I,m,L){L!==0&&(e.drawArraysInstanced(i,I,m,L),t.update(m,i,L))}function S(I,m,L){if(L===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,I,0,m,0,L);let g=0;for(let E=0;E<L;E++)g+=m[E];t.update(g,i,1)}this.setMode=s,this.render=a,this.renderInstances=u,this.renderMultiDraw=S}function Qc(e,n,t,i){let s;function a(){if(s!==void 0)return s;if(n.has("EXT_texture_filter_anisotropic")===!0){const r=n.get("EXT_texture_filter_anisotropic");s=e.getParameter(r.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function u(r){return!(r!==en&&i.convert(r)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function S(r){const h=r===Qt&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(r!==Wt&&r!==jt&&!h&&i.convert(r)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function I(r){if(r==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";r="mediump"}return r==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=t.precision!==void 0?t.precision:"highp";const L=I(m);L!==m&&(it("WebGLRenderer:",m,"not supported, using",L,"instead."),m=L);const b=t.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),g=t.logarithmicDepthBuffer===!0&&b===!1;t.reversedDepthBuffer===!0&&b===!1&&it("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&b===!0&&it("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const E=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),A=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),N=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),f=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),w=e.getParameter(e.MAX_VARYING_VECTORS),R=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),l=e.getParameter(e.MAX_SAMPLES),d=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:I,textureFormatReadable:u,textureTypeReadable:S,precision:m,logarithmicDepthBuffer:g,reversedDepthBuffer:b,maxTextures:E,maxVertexTextures:A,maxTextureSize:N,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:v,maxVaryings:w,maxFragmentUniforms:R,maxSamples:l,samples:d}}function Jc(e){const n=this;let t=null,i=0,s=!1,a=!1;const u=new po,S=new Je,I={value:null,needsUpdate:!1};this.uniform=I,this.numPlanes=0,this.numIntersection=0,this.init=function(b,g){const E=b.length!==0||g||i!==0||s;return s=g,i=b.length,E},this.beginShadows=function(){a=!0,L(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(b,g){t=L(b,g,0)},this.setState=function(b,g,E){const A=b.clippingPlanes,N=b.clipIntersection,p=b.clipShadows,f=e.get(b);if(!s||A===null||A.length===0||a&&!p)a?L(null):m();else{const v=a?0:i,w=v*4;let R=f.clippingState||null;I.value=R,R=L(A,g,w,E);for(let l=0;l!==w;++l)R[l]=t[l];f.clippingState=R,this.numIntersection=N?this.numPlanes:0,this.numPlanes+=v}};function m(){I.value!==t&&(I.value=t,I.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0}function L(b,g,E,A){const N=b!==null?b.length:0;let p=null;if(N!==0){if(p=I.value,A!==!0||p===null){const f=E+N*4,v=g.matrixWorldInverse;S.getNormalMatrix(v),(p===null||p.length<f)&&(p=new Float32Array(f));for(let w=0,R=E;w!==N;++w,R+=4)u.copy(b[w]).applyMatrix4(v,S),u.normal.toArray(p,R),p[R+3]=u.constant}I.value=p,I.needsUpdate=!0}return n.numPlanes=N,n.numIntersection=0,p}}class xi extends zt{constructor(n=1,t={}){super(n,n,t),this.isWebGLCubeRenderTarget=!0;const i={width:n,height:n,depth:1},s=[i,i,i,i,i,i];this.texture=new Zr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(n,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new En(5,5,5),a=new gn({name:"CubemapFromEquirect",uniforms:ui(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:wt,blending:_n});a.uniforms.tEquirect.value=t;const u=new Ft(s,a),S=t.minFilter;return t.minFilter===an&&(t.minFilter=Ot),new pi(1,10,this).update(n,u),t.minFilter=S,u.geometry.dispose(),u.material.dispose(),this}clear(n,t=!0,i=!0,s=!0){const a=n.getRenderTarget();for(let u=0;u<6;u++)n.setRenderTarget(this,u),n.clear(t,i,s);n.setRenderTarget(a)}}const pr=256,jc=3,ef=20,pa=256,ha=16,tf=3,nf=new Ye,rf=new lt;class Kn{constructor(n){this._renderer=n,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new pi(1,10,null),this._boxMesh=new Ft(new En(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(n,t=0,i=.1,s=100,a={}){const{size:u=256,position:S=nf}=a,I=this._renderer;this._setSize(u);const m=this._allocateTarget(),L=this._getSourceTarget(!0);t>0&&(L.texture.mipmapsAutoUpdate=!1);const b=I.autoClear,g=I.autoClearColor,E=I.autoClearDepth,A=I.autoClearStencil,N=n.background;I.autoClear=!0,I.autoClearColor=!0,I.autoClearDepth=!0,I.autoClearStencil=!0,N===null&&(n.background=I.getClearColor(rf));const p=new pi(i,s,L);return p.position.copy(S),p.update(I,n),I.autoClear=b,I.autoClearColor=g,I.autoClearDepth=E,I.autoClearStencil=A,n.background=N,t>0&&(L.texture.mipmapsAutoUpdate=!0,this._blur(m,t)),this._applyPMREM(m),m}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_r(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mr(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(n,t){return t>0?1-Math.sqrt(1-n/t):0}_setSize(n){this._cubeSize=Math.max(pr,Oo(n))}_fromTexture(n,t){n.mapping===Yn||n.mapping===Nn?this._setSize(n.image.length===0?pr:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(n),this._applyPMREM(i),i}_allocateTarget(){const n=this._cubeSize,t=hr(n,!1,!1),i=Math.log2(n)-jc;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:n>>s,height:n>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(n=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||n&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=hr(t,!0,n)),this._sourceTarget}_compileMaterial(n){this._boxMesh.material=n,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(n,t,i){const s=this._boxMesh,a=this._cubeCamera;s.material=i,a.renderTarget=n,a.activeMipmapLevel=t;const u=n.width>>t;n.viewport.set(0,0,u,u),a.update(this._renderer,s),n.viewport.set(0,0,n.width,n.height)}_textureToCubemap(n){let t;n.mapping===Yn||n.mapping===Nn?(this._cubemapMaterial===null&&(this._cubemapMaterial=_r()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=mr()),t=this._equirectMaterial),t.uniforms.envMap.value=n,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(n){this._ggxMaterial===null&&(this._ggxMaterial=af(),this._integrationMaterial=of());const t=this._cubeSize,i=n.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/ha);for(let u=0;u<=i;u++){const S=Kn.lodToRoughness(u,i);if(u>i-tf)a.roughness.value=S,this._renderCube(n,u,this._integrationMaterial);else{const I=S>0?Math.log2(t)+.5*Math.log2(6/(pa*Math.pow(S,4)))+.5:0;s.roughness.value=S,s.lodBias.value=I,this._renderCube(n,u,this._ggxMaterial)}}}_blur(n,t){this._blurMaterial===null&&(this._blurMaterial=sf());const i=this._blurMaterial,s=i.uniforms,a=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=a.texture,this._renderCube(n,0,i),s.envMap.value=n.texture,this._renderCube(a,0,i)}}function hr(e,n,t){return new xi(e,{minFilter:an,generateMipmaps:n,type:Qt,colorSpace:la,depthBuffer:t})}function yn(e,n,t){return new gn({name:e,uniforms:n,vertexShader:$e.cube_vert,fragmentShader:t,side:wt,blending:_n,depthTest:!1,depthWrite:!1})}function af(){return yn("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function of(){return yn("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ha}},`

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
	`)}function sf(){return yn("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ef}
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
	`)}function lf(e){let n=new WeakMap,t=new WeakMap,i=null;function s(g,E=!1){return g==null?null:E?u(g):a(g)}function a(g){if(g&&g.isTexture){const E=g.mapping;if(E===ri||E===ai)if(n.has(g)){const A=n.get(g).texture;return S(A,g.mapping)}else{const A=g.image;if(A&&A.height>0){const N=new xi(A.height);return N.fromEquirectangularTexture(e,g),n.set(g,N),g.addEventListener("dispose",m),S(N.texture,g.mapping)}else return null}}return g}function u(g){if(g&&g.isTexture&&g.isPMREMTexture!==!0){const E=g.mapping,A=E===ri||E===ai,N=E===Yn||E===Nn;if(A||N){let p=t.get(g);const f=p!==void 0?p.texture.pmremVersion:0;if(g.isRenderTargetTexture&&g.pmremVersion!==f)return i===null&&(i=new Kn(e)),p=A?i.fromEquirectangular(g,p):i.fromCubemap(g,p),p.texture.pmremVersion=g.pmremVersion,t.set(g,p),p.texture;if(p!==void 0)return p.texture;{const v=g.image;return A&&v&&v.height>0||N&&v&&I(v)?(i===null&&(i=new Kn(e)),p=A?i.fromEquirectangular(g):i.fromCubemap(g),p.texture.pmremVersion=g.pmremVersion,t.set(g,p),g.addEventListener("dispose",L),p.texture):null}}}return g}function S(g,E){return E===ri?g.mapping=Yn:E===ai&&(g.mapping=Nn),g}function I(g){let E=0;const A=6;for(let N=0;N<A;N++)g[N]!==void 0&&E++;return E===A}function m(g){const E=g.target;E.removeEventListener("dispose",m);const A=n.get(E);A!==void 0&&(n.delete(E),A.dispose())}function L(g){const E=g.target;E.removeEventListener("dispose",L);const A=t.get(E);A!==void 0&&(t.delete(E),A.dispose())}function b(){n=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:b}}function cf(e){const n={};function t(i){if(n[i]!==void 0)return n[i];const s=e.getExtension(i);return n[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&uo("WebGLRenderer: "+i+" extension not supported."),s}}}function ff(e,n,t,i){const s={},a=new WeakMap,u=new FinalizationRegistry(A=>delete s[A]);function S(A){I(A.target)}function I(A){A.index!==null&&n.remove(A.index);for(const p in A.attributes)n.remove(A.attributes[p]);A.removeEventListener("dispose",S),delete s[A.id],u.unregister(A);const N=a.get(A);N&&(n.remove(N),a.delete(A)),i.releaseStatesOfGeometry(A),A.isInstancedBufferGeometry===!0&&delete A._maxInstanceCount,t.memory.geometries--}function m(A,N){return s[N.id]!==void 0||(N.addEventListener("dispose",S),s[N.id]=new WeakRef(N),u.register(N,N.id,N),t.memory.geometries++),N}function L(A){const N=A.attributes;for(const p in N)n.update(N[p],e.ARRAY_BUFFER)}function b(A){const N=A.index,p=A.attributes.position;let f=0;if(p===void 0)return;const v=N!==null?N.array.length:p.array.length/3-1,w=p.count>=65535?Io:No,R=new w(Math.ceil(v/3)*6,1),l=R.array;if(N!==null){const r=N.array;f=N.version;for(let h=0,B=0;h<v;h+=3){const P=r[h+0],y=r[h+1],q=r[h+2];l[B++]=P,l[B++]=y,l[B++]=y,l[B++]=q,l[B++]=q,l[B++]=P}}else{f=p.version;for(let r=0,h=0;r<v;r+=3){const B=r+0,P=r+1,y=r+2;l[h++]=B,l[h++]=P,l[h++]=P,l[h++]=y,l[h++]=y,l[h++]=B}}R.version=f;const d=a.get(A);d&&n.remove(d),a.set(A,R)}function g(A){const N=a.get(A);if(N){const p=A.index;p!==null&&N.version<p.version&&b(A)}else b(A);return a.get(A)}function E(){for(const A in s){const N=s[A].deref();N!==void 0&&I(N)}}return{get:m,update:L,getWireframeAttribute:g,dispose:E}}function df(e,n,t){let i;function s(b){i=b}let a,u;function S(b){a=b.type,u=b.bytesPerElement}function I(b,g){e.drawElements(i,g,a,b*u),t.update(g,i,1)}function m(b,g,E){E!==0&&(e.drawElementsInstanced(i,g,a,b*u,E),t.update(g,i,E))}function L(b,g,E){if(E===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,g,0,a,b,0,E);let N=0;for(let p=0;p<E;p++)N+=g[p];t.update(N,i,1)}this.setMode=s,this.setIndex=S,this.render=I,this.renderInstances=m,this.renderMultiDraw=L}function uf(e){const n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,u,S){switch(t.calls++,u){case e.TRIANGLES:t.triangles+=S*(a/3);break;case e.LINES:t.lines+=S*(a/2);break;case e.LINE_STRIP:t.lines+=S*(a-1);break;case e.LINE_LOOP:t.lines+=S*a;break;case e.POINTS:t.points+=S*a;break;default:ct("WebGLInfo: Unknown draw mode:",u);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:s,update:i}}function pf(e,n,t){const i=new WeakMap,s=new Pt;function a(u,S,I){const m=u.morphTargetInfluences,L=S.morphAttributes.position||S.morphAttributes.normal||S.morphAttributes.color,b=L!==void 0?L.length:0;let g=i.get(S);if(g===void 0||g.count!==b){let B=function(){r.dispose(),i.delete(S),S.removeEventListener("dispose",B)};g!==void 0&&g.texture.dispose();const E=S.morphAttributes.position!==void 0,A=S.morphAttributes.normal!==void 0,N=S.morphAttributes.color!==void 0,p=S.morphAttributes.position||[],f=S.morphAttributes.normal||[],v=S.morphAttributes.color||[];let w=0;E===!0&&(w=1),A===!0&&(w=2),N===!0&&(w=3);let R=S.attributes.position.count*w,l=1;R>n.maxTextureSize&&(l=Math.ceil(R/n.maxTextureSize),R=n.maxTextureSize);const d=new Float32Array(R*l*4*b),r=new jr(d,R,l,b);r.type=jt,r.needsUpdate=!0;const h=w*4;for(let P=0;P<b;P++){const y=p[P],q=f[P],ne=v[P],U=R*l*4*P;for(let ie=0;ie<y.count;ie++){const ee=ie*h;E===!0&&(s.fromBufferAttribute(y,ie),d[U+ee+0]=s.x,d[U+ee+1]=s.y,d[U+ee+2]=s.z,d[U+ee+3]=0),A===!0&&(s.fromBufferAttribute(q,ie),d[U+ee+4]=s.x,d[U+ee+5]=s.y,d[U+ee+6]=s.z,d[U+ee+7]=0),N===!0&&(s.fromBufferAttribute(ne,ie),d[U+ee+8]=s.x,d[U+ee+9]=s.y,d[U+ee+10]=s.z,d[U+ee+11]=ne.itemSize===4?s.w:1)}}g={count:b,texture:r,size:new Rt(R,l)},i.set(S,g),S.addEventListener("dispose",B)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)I.getUniforms().setValue(e,"morphTexture",u.morphTexture,t);else{let E=0;for(let N=0;N<m.length;N++)E+=m[N];const A=S.morphTargetsRelative?1:1-E;I.getUniforms().setValue(e,"morphTargetBaseInfluence",A),I.getUniforms().setValue(e,"morphTargetInfluences",m)}I.getUniforms().setValue(e,"morphTargetsTexture",g.texture,t),I.getUniforms().setValue(e,"morphTargetsTextureSize",g.size)}return{update:a}}function hf(e,n,t,i,s){let a=new WeakMap;function u(m){const L=s.render.frame,b=m.geometry,g=n.get(m,b);if(a.get(g)!==L&&(n.update(g),a.set(g,L)),m.isInstancedMesh&&(m.hasEventListener("dispose",I)===!1&&m.addEventListener("dispose",I),a.get(m)!==L&&(t.update(m.instanceMatrix,e.ARRAY_BUFFER),m.instanceColor!==null&&t.update(m.instanceColor,e.ARRAY_BUFFER),a.set(m,L))),m.isSkinnedMesh){const E=m.skeleton;a.get(E)!==L&&(E.update(),a.set(E,L))}return g}function S(){a=new WeakMap}function I(m){const L=m.target;L.removeEventListener("dispose",I),i.releaseStatesOfObject(L),t.remove(L.instanceMatrix),L.instanceColor!==null&&t.remove(L.instanceColor)}return{update:u,dispose:S}}const mf={[sa]:"LINEAR_TONE_MAPPING",[oa]:"REINHARD_TONE_MAPPING",[aa]:"CINEON_TONE_MAPPING",[ra]:"ACES_FILMIC_TONE_MAPPING",[ia]:"AGX_TONE_MAPPING",[na]:"NEUTRAL_TONE_MAPPING",[ta]:"CUSTOM_TONE_MAPPING"};function _f(e,n,t,i,s,a){const u=new zt(n,t,{type:e,depthBuffer:s,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let S=null,I=null,m=null;const L=new Si;L.setAttribute("position",new wi([-1,3,0,-1,-1,0,3,-1,0],3)),L.setAttribute("uv",new wi([0,2,0,0,2,0],2));const b=new ao({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),g=new Ft(L,b),E=new oo(-1,1,1,-1,0,1);let A=null,N=null,p=!1,f,v=null,w=[],R=!1;this.setSize=function(l,d){u.setSize(l,d),S!==null&&S.setSize(l,d),I!==null&&I.setSize(l,d);for(let r=0;r<w.length;r++){const h=w[r];h.setSize&&h.setSize(l,d)}},this.setEffects=function(l){w=l,R=w.length>0&&w[0].isRenderPass===!0;const d=u.width,r=u.height;w.length>0&&S===null&&(S=new zt(d,r,{type:Qt,depthBuffer:!1,stencilBuffer:!1}),I=new zt(d,r,{type:Qt,depthBuffer:!1,stencilBuffer:!1}));const h=s===!0&&w.some(B=>B.needsDepthTexture===!0);h!==(u.depthTexture!==null)&&(h===!0&&m===null&&(m=new Un(d,r),a===!0&&(m.format=sn,m.type=Sn)),u.dispose(),u.depthTexture=h?m:null,u.resolveDepthBuffer=h,u.storeMultisampledDepthBuffer=h);for(let B=0;B<w.length;B++){const P=w[B];P.setSize&&P.setSize(d,r),h&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(m)}},this.begin=function(l,d){if(p||l.toneMapping===$t&&w.length===0)return!1;if(v=d,d!==null){const r=d.width,h=d.height;(u.width!==r||u.height!==h)&&this.setSize(r,h)}return R===!1&&l.setRenderTarget(u),f=l.toneMapping,l.toneMapping=$t,!0},this.hasRenderPass=function(){return R},this.end=function(l,d){l.toneMapping=f,p=!0;let r=u,h=S;for(let B=0;B<w.length;B++){const P=w[B];P.enabled!==!1&&(P.render(l,h,r,d),P.needsSwap!==!1&&(r=h,h=h===S?I:S))}if(A!==l.outputColorSpace||N!==l.toneMapping){A=l.outputColorSpace,N=l.toneMapping,b.defines={},pt.getTransfer(A)===st&&(b.defines.SRGB_TRANSFER="");const B=mf[N];B&&(b.defines[B]=""),b.needsUpdate=!0}b.uniforms.tDiffuse.value=r.texture,l.setRenderTarget(v),l.render(g,E),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){u.dispose(),S!==null&&S.dispose(),I!==null&&I.dispose(),L.dispose(),b.dispose()}}const ma=new ko,_a=new Un(1,1),ga=new Wr(1),va=new jr,Sa=new Vo,Ea=new Zr,gr=[],vr=[],Sr=new Float32Array(16),Er=new Float32Array(9),Mr=new Float32Array(4);function Mn(e,n,t){const i=e[0];if(i<=0||i>0)return e;const s=n*t;let a=gr[s];if(a===void 0&&(a=new Float32Array(s),gr[s]=a),n!==0){i.toArray(a,0);for(let u=1,S=0;u!==n;++u)S+=t,e[u].toArray(a,S)}return a}function vt(e,n){if(e.length!==n.length)return!1;for(let t=0,i=e.length;t<i;t++)if(e[t]!==n[t])return!1;return!0}function St(e,n){for(let t=0,i=n.length;t<i;t++)e[t]=n[t]}function $n(e,n){let t=vr[n];t===void 0&&(t=new Int32Array(n),vr[n]=t);for(let i=0;i!==n;++i)t[i]=e.allocateTextureUnit();return t}function gf(e,n){const t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function vf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(vt(t,n))return;e.uniform2fv(this.addr,n),St(t,n)}}function Sf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(vt(t,n))return;e.uniform3fv(this.addr,n),St(t,n)}}function Ef(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(vt(t,n))return;e.uniform4fv(this.addr,n),St(t,n)}}function Mf(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(vt(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),St(t,n)}else{if(vt(t,i))return;Mr.set(i),e.uniformMatrix2fv(this.addr,!1,Mr),St(t,i)}}function xf(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(vt(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),St(t,n)}else{if(vt(t,i))return;Er.set(i),e.uniformMatrix3fv(this.addr,!1,Er),St(t,i)}}function Tf(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(vt(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),St(t,n)}else{if(vt(t,i))return;Sr.set(i),e.uniformMatrix4fv(this.addr,!1,Sr),St(t,i)}}function Af(e,n){const t=this.cache;t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function Rf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(vt(t,n))return;e.uniform2iv(this.addr,n),St(t,n)}}function bf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(vt(t,n))return;e.uniform3iv(this.addr,n),St(t,n)}}function Cf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(vt(t,n))return;e.uniform4iv(this.addr,n),St(t,n)}}function Pf(e,n){const t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function Lf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(vt(t,n))return;e.uniform2uiv(this.addr,n),St(t,n)}}function wf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(vt(t,n))return;e.uniform3uiv(this.addr,n),St(t,n)}}function Df(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(vt(t,n))return;e.uniform4uiv(this.addr,n),St(t,n)}}function Zn(e){return e.version===0&&(e.compareFunction=kr,e.needsUpdate=!0),e}function Uf(e,n,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let a;this.type===e.SAMPLER_2D_SHADOW?a=Zn(_a):a=ma,t.setTexture2D(n||a,s)}function If(e,n,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(n||Sa,s)}function Nf(e,n,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let a;this.type===e.SAMPLER_CUBE_SHADOW?a=Zn(ga):a=Ea,t.setTextureCube(n||a,s)}function yf(e,n,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(n||va,s)}function Of(e){switch(e){case 5126:return gf;case 35664:return vf;case 35665:return Sf;case 35666:return Ef;case 35674:return Mf;case 35675:return xf;case 35676:return Tf;case 5124:case 35670:return Af;case 35667:case 35671:return Rf;case 35668:case 35672:return bf;case 35669:case 35673:return Cf;case 5125:return Pf;case 36294:return Lf;case 36295:return wf;case 36296:return Df;case 35678:case 36198:case 36298:case 36306:case 35682:return Uf;case 35679:case 36299:case 36307:return If;case 35680:case 36300:case 36308:case 36293:return Nf;case 36289:case 36303:case 36311:case 36292:return yf}}function Ff(e,n){e.uniform1fv(this.addr,n)}function Bf(e,n){const t=Mn(n,this.size,2);e.uniform2fv(this.addr,t)}function Gf(e,n){const t=Mn(n,this.size,3);e.uniform3fv(this.addr,t)}function Hf(e,n){const t=Mn(n,this.size,4);e.uniform4fv(this.addr,t)}function Vf(e,n){const t=Mn(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function kf(e,n){const t=Mn(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function Wf(e,n){const t=Mn(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function zf(e,n){e.uniform1iv(this.addr,n)}function Xf(e,n){e.uniform2iv(this.addr,n)}function qf(e,n){e.uniform3iv(this.addr,n)}function Yf(e,n){e.uniform4iv(this.addr,n)}function Kf(e,n){e.uniform1uiv(this.addr,n)}function $f(e,n){e.uniform2uiv(this.addr,n)}function Zf(e,n){e.uniform3uiv(this.addr,n)}function Qf(e,n){e.uniform4uiv(this.addr,n)}function Jf(e,n,t){const i=this.cache,s=n.length,a=$n(t,s);vt(i,a)||(e.uniform1iv(this.addr,a),St(i,a));let u;this.type===e.SAMPLER_2D_SHADOW?u=Zn(_a):u=ma;for(let S=0;S!==s;++S)t.setTexture2D(n[S]||u,a[S])}function jf(e,n,t){const i=this.cache,s=n.length,a=$n(t,s);vt(i,a)||(e.uniform1iv(this.addr,a),St(i,a));for(let u=0;u!==s;++u)t.setTexture3D(n[u]||Sa,a[u])}function ed(e,n,t){const i=this.cache,s=n.length,a=$n(t,s);vt(i,a)||(e.uniform1iv(this.addr,a),St(i,a));let u;this.type===e.SAMPLER_CUBE_SHADOW?u=Zn(ga):u=Ea;for(let S=0;S!==s;++S)t.setTextureCube(n[S]||u,a[S])}function td(e,n,t){const i=this.cache,s=n.length,a=$n(t,s);vt(i,a)||(e.uniform1iv(this.addr,a),St(i,a));for(let u=0;u!==s;++u)t.setTexture2DArray(n[u]||va,a[u])}function nd(e){switch(e){case 5126:return Ff;case 35664:return Bf;case 35665:return Gf;case 35666:return Hf;case 35674:return Vf;case 35675:return kf;case 35676:return Wf;case 5124:case 35670:return zf;case 35667:case 35671:return Xf;case 35668:case 35672:return qf;case 35669:case 35673:return Yf;case 5125:return Kf;case 36294:return $f;case 36295:return Zf;case 36296:return Qf;case 35678:case 36198:case 36298:case 36306:case 35682:return Jf;case 35679:case 36299:case 36307:return jf;case 35680:case 36300:case 36308:case 36293:return ed;case 36289:case 36303:case 36311:case 36292:return td}}class id{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Of(t.type)}}class rd{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=nd(t.type)}}class ad{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,i){const s=this.seq;for(let a=0,u=s.length;a!==u;++a){const S=s[a];S.setValue(n,t[S.id],i)}}}const oi=/(\w+)(\])?(\[|\.)?/g;function xr(e,n){e.seq.push(n),e.map[n.id]=n}function od(e,n,t){const i=e.name,s=i.length;for(oi.lastIndex=0;;){const a=oi.exec(i),u=oi.lastIndex;let S=a[1];const I=a[2]==="]",m=a[3];if(I&&(S=S|0),m===void 0||m==="["&&u+2===s){xr(t,m===void 0?new id(S,e,n):new rd(S,e,n));break}else{let b=t.map[S];b===void 0&&(b=new ad(S),xr(t,b)),t=b}}}class Xn{constructor(n,t){this.seq=[],this.map={};const i=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let u=0;u<i;++u){const S=n.getActiveUniform(t,u),I=n.getUniformLocation(t,S.name);od(S,I,this)}const s=[],a=[];for(const u of this.seq)u.type===n.SAMPLER_2D_SHADOW||u.type===n.SAMPLER_CUBE_SHADOW||u.type===n.SAMPLER_2D_ARRAY_SHADOW?s.push(u):a.push(u);s.length>0&&(this.seq=s.concat(a))}setValue(n,t,i,s){const a=this.map[t];a!==void 0&&a.setValue(n,i,s)}setOptional(n,t,i){const s=t[i];s!==void 0&&this.setValue(n,i,s)}static upload(n,t,i,s){for(let a=0,u=t.length;a!==u;++a){const S=t[a],I=i[S.id];I.needsUpdate!==!1&&S.setValue(n,I.value,s)}}static seqWithValue(n,t){const i=[];for(let s=0,a=n.length;s!==a;++s){const u=n[s];u.id in t&&i.push(u)}return i}}function Tr(e,n,t){const i=e.createShader(n);return e.shaderSource(i,t),e.compileShader(i),i}const sd=37297;let ld=0;function cd(e,n){const t=e.split(`
`),i=[],s=Math.max(n-6,0),a=Math.min(n+6,t.length);for(let u=s;u<a;u++){const S=u+1;i.push(`${S===n?">":" "} ${S}: ${t[u]}`)}return i.join(`
`)}const Ar=new Je;function fd(e){pt._getMatrix(Ar,pt.workingColorSpace,e);const n=`mat3( ${Ar.elements.map(t=>t.toFixed(4))} )`;switch(pt.getTransfer(e)){case ea:return[n,"LinearTransferOETF"];case st:return[n,"sRGBTransferOETF"];default:return it("WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function Rr(e,n,t){const i=e.getShaderParameter(n,e.COMPILE_STATUS),a=(e.getShaderInfoLog(n)||"").trim();if(i&&a==="")return"";const u=/ERROR: 0:(\d+)/.exec(a);if(u){const S=parseInt(u[1]);return t.toUpperCase()+`

`+a+`

`+cd(e.getShaderSource(n),S)}else return a}function dd(e,n){const t=fd(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const ud={[sa]:"Linear",[oa]:"Reinhard",[aa]:"Cineon",[ra]:"ACESFilmic",[ia]:"AgX",[na]:"Neutral",[ta]:"Custom"};function pd(e,n){const t=ud[n];return t===void 0?(it("WebGLProgram: Unsupported toneMapping:",n),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Hn=new Ye;function hd(){pt.getLuminanceCoefficients(Hn);const e=Hn.x.toFixed(4),n=Hn.y.toFixed(4),t=Hn.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function md(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wn).join(`
`)}function _d(e){const n=[];for(const t in e){const i=e[t];i!==!1&&n.push("#define "+t+" "+i)}return n.join(`
`)}function gd(e,n){const t={},i=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const a=e.getActiveAttrib(n,s),u=a.name;let S=1;a.type===e.FLOAT_MAT2&&(S=2),a.type===e.FLOAT_MAT3&&(S=3),a.type===e.FLOAT_MAT4&&(S=4),t[u]={type:a.type,location:e.getAttribLocation(n,u),locationSize:S}}return t}function wn(e){return e!==""}function br(e,n){const t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,n.numSunLights).replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,n.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,n.numLightProbeGrids)}function Cr(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const vd=/^[ \t]*#include +<([\w\d./]+)>/gm;function gi(e){return e.replace(vd,Sd)}function Sd(e,n){const t=$e[n];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+n+">");return gi(t)}const Ed=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pr(e){return e.replace(Ed,Md)}function Md(e,n,t,i){let s="";for(let a=parseInt(n);a<parseInt(t);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function Lr(e){let n=`precision ${e.precision} float;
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
#define LOW_PRECISION`),n}const xd={[Vn]:"SHADOWMAP_TYPE_PCF",[Ln]:"SHADOWMAP_TYPE_VSM"};function Td(e){return xd[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Ad={[Nn]:"ENVMAP_MODE_REFRACTION"};function Rd(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":Ad[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}const bd={[Ho]:"ENVMAP_BLENDING_MULTIPLY",[Go]:"ENVMAP_BLENDING_MIX",[Bo]:"ENVMAP_BLENDING_ADD"};function Cd(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":bd[e.combine]||"ENVMAP_BLENDING_NONE"}function Pd(e,n,t,i){const s=e.getContext(),a=t.defines;let u=t.vertexShader,S=t.fragmentShader;const I=Td(t),m=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",L=Rd(t),b=Cd(t),g=md(t),E=_d(a),A=s.createProgram();let N,p,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(N=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(wn).join(`
`),N.length>0&&(N+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(wn).join(`
`),p.length>0&&(p+=`
`)):(N=[Lr(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+L:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+I:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wn).join(`
`),p=[Lr(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+m:"",t.envMap?"#define "+L:"",t.envMap?"#define "+b:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+I:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==$t?"#define TONE_MAPPING":"",t.toneMapping!==$t?$e.tonemapping_pars_fragment:"",t.toneMapping!==$t?pd("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,dd("linearToOutputTexel",t.outputColorSpace),hd(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(wn).join(`
`)),u=gi(u),u=br(u,t),u=Cr(u,t),S=gi(S),S=br(S,t),S=Cr(S,t),u=Pr(u),S=Pr(S),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,N=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+N,p=["#define varying in",t.glslVersion===ur?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ur?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const v=f+N+u,w=f+p+S,R=Tr(s,s.VERTEX_SHADER,v),l=Tr(s,s.FRAGMENT_SHADER,w);s.attachShader(A,R),s.attachShader(A,l),t.index0AttributeName!==void 0?s.bindAttribLocation(A,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(A,0,"position"),s.linkProgram(A);function d(P){if(e.debug.checkShaderErrors){const y=s.getProgramInfoLog(A)||"",q=s.getShaderInfoLog(R)||"",ne=s.getShaderInfoLog(l)||"",U=y.trim(),ie=q.trim(),ee=ne.trim();let $=!0,oe=!0;if(s.getProgramParameter(A,s.LINK_STATUS)===!1)if($=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(s,A,R,l);else{const X=Rr(s,R,"vertex"),le=Rr(s,l,"fragment");ct("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(A,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+U+`
`+X+`
`+le)}else U!==""?it("WebGLProgram: Program Info Log:",U):(ie===""||ee==="")&&(oe=!1);oe&&(P.diagnostics={runnable:$,programLog:U,vertexShader:{log:ie,prefix:N},fragmentShader:{log:ee,prefix:p}})}s.deleteShader(R),s.deleteShader(l),r=new Xn(s,A),h=gd(s,A)}let r;this.getUniforms=function(){return r===void 0&&d(this),r};let h;this.getAttributes=function(){return h===void 0&&d(this),h};let B=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=s.getProgramParameter(A,sd)),B},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(A),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ld++,this.cacheKey=n,this.usedTimes=1,this.program=A,this.vertexShader=R,this.fragmentShader=l,this}let Ld=0;class wd{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n,t,i){const s=this._getShaderCacheForMaterial(n);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(n){const t=this.materialCache.get(n);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(n),this}getVertexShaderStage(n){return this._getShaderStage(n.vertexShader)}getFragmentShaderStage(n){return this._getShaderStage(n.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const t=this.materialCache;let i=t.get(n);return i===void 0&&(i=new Set,t.set(n,i)),i}_getShaderStage(n){const t=this.shaderCache;let i=t.get(n);return i===void 0&&(i=new Dd(n),t.set(n,i)),i}}class Dd{constructor(n){this.id=Ld++,this.code=n,this.usedTimes=0}}function Ud(e){return e===vn||e===hi||e===mi}function Id(e,n,t,i,s,a){const u=new yo,S=new wd,I=new Set,m=[],L=new Map,b=i.logarithmicDepthBuffer,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(r){return I.add(r),r===0?"uv":`uv${r}`}function A(r,h,B,P,y,q){const ne=P.fog,U=y.geometry,ie=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?P.environment:null,ee=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,$=n.get(r.envMap||ie,ee),oe=g[r.type];let X=i.precision;r.precision!==null&&(X=i.getMaxPrecision(r.precision),X!==r.precision&&it("WebGLProgram.getParameters:",r.precision,"not supported, using",X,"instead."));const le=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,Z=le!==void 0?le.length:0;let de=0;U.morphAttributes.position!==void 0&&(de=1),U.morphAttributes.normal!==void 0&&(de=2),U.morphAttributes.color!==void 0&&(de=3);let me,O,x,F;if(oe){const be=kt[oe];me=be.vertexShader,O=be.fragmentShader}else{me=r.vertexShader,O=r.fragmentShader;const be=S.getVertexShaderStage(r),tt=S.getFragmentShaderStage(r);S.update(r,be,tt),x=be.id,F=tt.id}const G=e.getRenderTarget(),Y=e.state.buffers.depth.getReversed(),ce=y.isInstancedMesh===!0,ve=y.isBatchedMesh===!0,Se=!!r.map,Oe=!!r.matcap,Ne=!!$,ke=Ne&&$.isPMREMTexture===!0,Fe=!!r.aoMap,ze=!!r.lightMap,ft=!!r.bumpMap&&r.wireframe===!1,je=!!r.normalMap,J=!!r.displacementMap,re=!!r.emissiveMap,pe=!!r.metalnessMap,Te=!!r.roughnessMap,Me=r.anisotropy>0,T=r.clearcoat>0,Ve=r.diffuseRoughness>0,_e=r.dispersion>0,Be=r.retroreflectivity>0,ae=r.iridescence>0,Xe=r.sheen>0,Ie=r.transmission>0,We=Me&&!!r.anisotropyMap,_=T&&!!r.clearcoatMap,o=T&&!!r.clearcoatNormalMap,H=T&&!!r.clearcoatRoughnessMap,fe=Ve&&!!r.diffuseRoughnessMap,te=ae&&!!r.iridescenceMap,Ee=ae&&!!r.iridescenceThicknessMap,xe=Xe&&!!r.sheenColorMap,Q=Xe&&!!r.sheenRoughnessMap,C=!!r.specularMap,j=!!r.specularColorMap,M=!!r.specularIntensityMap,K=Ie&&!!r.transmissionMap,W=Ie&&!!r.thicknessMap,he=!!r.gradientMap,ue=!!r.alphaMap,ge=r.alphaTest>0,we=!!r.alphaHash,Ge=!!r.extensions;let se=$t;r.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(se=e.toneMapping);const He=ke?$.isCompressedCubeTexture?$.image[0].mipmaps:$.mipmaps:null,qe={shaderID:oe,shaderType:r.type,shaderName:r.name,vertexShader:me,fragmentShader:O,defines:r.defines,customVertexShaderID:x,customFragmentShaderID:F,isRawShaderMaterial:r.isRawShaderMaterial===!0,glslVersion:r.glslVersion,precision:X,batching:ve,batchingColor:ve&&y._colorsTexture!==null,instancing:ce,instancingColor:ce&&y.instanceColor!==null,instancingMorph:ce&&y.morphTexture!==null,outputColorSpace:G===null?e.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:pt.workingColorSpace,alphaToCoverage:!!r.alphaToCoverage,map:Se,matcap:Oe,envMap:Ne,envMapMode:Ne&&$.mapping,envMapPMREM:ke,envMapMaxLod:ke?He.length-1:null,envMapSize:ke?He[0].width:null,aoMap:Fe,lightMap:ze,bumpMap:ft,normalMap:je,displacementMap:J,emissiveMap:re,normalMapObjectSpace:je&&r.normalMapType===Ro,normalMapTangentSpace:je&&r.normalMapType===Ni,packedNormalMap:je&&r.normalMapType===Ni&&Ud(r.normalMap.format),metalnessMap:pe,roughnessMap:Te,anisotropy:Me,anisotropyMap:We,clearcoat:T,clearcoatMap:_,clearcoatNormalMap:o,clearcoatRoughnessMap:H,diffuseRoughness:Ve,diffuseRoughnessMap:fe,dispersion:_e,retroreflection:Be,iridescence:ae,iridescenceMap:te,iridescenceThicknessMap:Ee,sheen:Xe,sheenColorMap:xe,sheenRoughnessMap:Q,specularMap:C,specularColorMap:j,specularIntensityMap:M,transmission:Ie,transmissionMap:K,thicknessMap:W,gradientMap:he,opaque:r.transparent===!1&&r.blending===Wn&&r.alphaToCoverage===!1,alphaMap:ue,alphaTest:ge,alphaHash:we,combine:r.combine,mapUv:Se&&E(r.map.channel),aoMapUv:Fe&&E(r.aoMap.channel),lightMapUv:ze&&E(r.lightMap.channel),bumpMapUv:ft&&E(r.bumpMap.channel),normalMapUv:je&&E(r.normalMap.channel),displacementMapUv:J&&E(r.displacementMap.channel),emissiveMapUv:re&&E(r.emissiveMap.channel),metalnessMapUv:pe&&E(r.metalnessMap.channel),roughnessMapUv:Te&&E(r.roughnessMap.channel),anisotropyMapUv:We&&E(r.anisotropyMap.channel),clearcoatMapUv:_&&E(r.clearcoatMap.channel),clearcoatNormalMapUv:o&&E(r.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&E(r.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:fe&&E(r.diffuseRoughnessMap.channel),iridescenceMapUv:te&&E(r.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&E(r.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&E(r.sheenColorMap.channel),sheenRoughnessMapUv:Q&&E(r.sheenRoughnessMap.channel),specularMapUv:C&&E(r.specularMap.channel),specularColorMapUv:j&&E(r.specularColorMap.channel),specularIntensityMapUv:M&&E(r.specularIntensityMap.channel),transmissionMapUv:K&&E(r.transmissionMap.channel),thicknessMapUv:W&&E(r.thicknessMap.channel),alphaMapUv:ue&&E(r.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(je||Me),vertexNormals:!!U.attributes.normal,vertexColors:r.vertexColors,vertexAlphas:r.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:y.isPoints===!0&&!!U.attributes.uv&&(Se||ue),fog:!!ne,useFog:r.fog===!0,fogExp2:!!ne&&ne.isFogExp2,flatShading:r.wireframe===!1&&(r.flatShading===!0||U.attributes.normal===void 0&&je===!1&&(r.isMeshLambertMaterial||r.isMeshPhongMaterial||r.isMeshStandardMaterial||r.isMeshPhysicalMaterial)),sizeAttenuation:r.sizeAttenuation===!0,logarithmicDepthBuffer:b,reversedDepthBuffer:Y,skinning:y.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:de,numSunLights:h.sun.length,numDirLights:h.directional.length,numPointLights:h.point.length,numSpotLights:h.spot.length,numSpotLightMaps:h.spotLightMap.length,numRectAreaLights:h.rectArea.length,numHemiLights:h.hemi.length,numSunLightShadows:h.sunShadowMap.length,numDirLightShadows:h.directionalShadowMap.length,numPointLightShadows:h.pointShadowMap.length,numSpotLightShadows:h.spotShadowMap.length,numSpotLightShadowsWithMaps:h.numSpotLightShadowsWithMaps,numLightProbes:h.numLightProbes,numLightProbeGrids:q.filter(be=>be.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:r.dithering,shadowMapEnabled:e.shadowMap.enabled&&B.length>0,shadowMapType:e.shadowMap.type,toneMapping:se,decodeVideoTexture:Se&&r.map.isVideoTexture===!0&&pt.getTransfer(r.map.colorSpace)===st,decodeVideoTextureEmissive:re&&r.emissiveMap.isVideoTexture===!0&&pt.getTransfer(r.emissiveMap.colorSpace)===st,premultipliedAlpha:r.premultipliedAlpha,doubleSided:r.side===Kt,flipSided:r.side===wt,useDepthPacking:r.depthPacking>=0,depthPacking:r.depthPacking||0,index0AttributeName:r.index0AttributeName,extensionClipCullDistance:Ge&&r.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ge&&r.extensions.multiDraw===!0||ve)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:r.customProgramCacheKey()};return qe.vertexUv1s=I.has(1),qe.vertexUv2s=I.has(2),qe.vertexUv3s=I.has(3),I.clear(),qe}function N(r){const h=[];if(r.shaderID?h.push(r.shaderID):(h.push(r.customVertexShaderID),h.push(r.customFragmentShaderID)),r.defines!==void 0)for(const B in r.defines)h.push(B),h.push(r.defines[B]);return r.isRawShaderMaterial===!1&&(p(h,r),f(h,r),h.push(e.outputColorSpace)),h.push(r.customProgramCacheKey),h.join()}function p(r,h){r.push(h.precision),r.push(h.outputColorSpace),r.push(h.envMapMode),r.push(h.envMapPMREM),r.push(h.envMapMaxLod),r.push(h.envMapSize),r.push(h.mapUv),r.push(h.alphaMapUv),r.push(h.lightMapUv),r.push(h.aoMapUv),r.push(h.bumpMapUv),r.push(h.normalMapUv),r.push(h.displacementMapUv),r.push(h.emissiveMapUv),r.push(h.metalnessMapUv),r.push(h.roughnessMapUv),r.push(h.anisotropyMapUv),r.push(h.clearcoatMapUv),r.push(h.clearcoatNormalMapUv),r.push(h.clearcoatRoughnessMapUv),r.push(h.diffuseRoughnessMapUv),r.push(h.iridescenceMapUv),r.push(h.iridescenceThicknessMapUv),r.push(h.sheenColorMapUv),r.push(h.sheenRoughnessMapUv),r.push(h.specularMapUv),r.push(h.specularColorMapUv),r.push(h.specularIntensityMapUv),r.push(h.transmissionMapUv),r.push(h.thicknessMapUv),r.push(h.combine),r.push(h.fogExp2),r.push(h.sizeAttenuation),r.push(h.morphTargetsCount),r.push(h.numSunLights),r.push(h.numDirLights),r.push(h.numPointLights),r.push(h.numSpotLights),r.push(h.numSpotLightMaps),r.push(h.numHemiLights),r.push(h.numRectAreaLights),r.push(h.numSunLightShadows),r.push(h.numDirLightShadows),r.push(h.numPointLightShadows),r.push(h.numSpotLightShadows),r.push(h.numSpotLightShadowsWithMaps),r.push(h.numLightProbes),r.push(h.numLightProbeGrids),r.push(h.shadowMapType),r.push(h.toneMapping),r.push(h.numClippingPlanes),r.push(h.numClipIntersection),r.push(h.depthPacking)}function f(r,h){u.disableAll(),h.instancing&&u.enable(0),h.instancingColor&&u.enable(1),h.instancingMorph&&u.enable(2),h.matcap&&u.enable(3),h.envMap&&u.enable(4),h.normalMapObjectSpace&&u.enable(5),h.normalMapTangentSpace&&u.enable(6),h.clearcoat&&u.enable(7),h.iridescence&&u.enable(8),h.alphaTest&&u.enable(9),h.vertexColors&&u.enable(10),h.vertexAlphas&&u.enable(11),h.vertexUv1s&&u.enable(12),h.vertexUv2s&&u.enable(13),h.vertexUv3s&&u.enable(14),h.vertexTangents&&u.enable(15),h.anisotropy&&u.enable(16),h.alphaHash&&u.enable(17),h.batching&&u.enable(18),h.dispersion&&u.enable(19),h.retroreflection&&u.enable(24),h.diffuseRoughness&&u.enable(25),h.batchingColor&&u.enable(20),h.gradientMap&&u.enable(21),h.packedNormalMap&&u.enable(22),h.vertexNormals&&u.enable(23),r.push(u.mask),u.disableAll(),h.fog&&u.enable(0),h.useFog&&u.enable(1),h.flatShading&&u.enable(2),h.logarithmicDepthBuffer&&u.enable(3),h.reversedDepthBuffer&&u.enable(4),h.skinning&&u.enable(5),h.morphTargets&&u.enable(6),h.morphNormals&&u.enable(7),h.morphColors&&u.enable(8),h.premultipliedAlpha&&u.enable(9),h.shadowMapEnabled&&u.enable(10),h.doubleSided&&u.enable(11),h.flipSided&&u.enable(12),h.useDepthPacking&&u.enable(13),h.dithering&&u.enable(14),h.transmission&&u.enable(15),h.sheen&&u.enable(16),h.opaque&&u.enable(17),h.pointsUvs&&u.enable(18),h.decodeVideoTexture&&u.enable(19),h.decodeVideoTextureEmissive&&u.enable(20),h.alphaToCoverage&&u.enable(21),h.numLightProbeGrids>0&&u.enable(22),h.hasPositionAttribute&&u.enable(23),r.push(u.mask)}function v(r){const h=g[r.type];let B;if(h){const P=kt[h];B=Ao.clone(P.uniforms)}else B=r.uniforms;return B}function w(r,h){let B=L.get(h);return B!==void 0?++B.usedTimes:(B=new Pd(e,h,r,s),m.push(B),L.set(h,B)),B}function R(r){if(--r.usedTimes===0){const h=m.indexOf(r);m[h]=m[m.length-1],m.pop(),L.delete(r.cacheKey),r.destroy()}}function l(r){S.remove(r)}function d(){S.dispose()}return{getParameters:A,getProgramCacheKey:N,getUniforms:v,acquireProgram:w,releaseProgram:R,releaseShaderCache:l,programs:m,dispose:d}}function Nd(){let e=new WeakMap;function n(u){return e.has(u)}function t(u){let S=e.get(u);return S===void 0&&(S={},e.set(u,S)),S}function i(u){e.delete(u)}function s(u,S,I){e.get(u)[S]=I}function a(){e=new WeakMap}return{has:n,get:t,remove:i,update:s,dispose:a}}function yd(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.materialVariant!==n.materialVariant?e.materialVariant-n.materialVariant:e.z!==n.z?e.z-n.z:e.id-n.id}function wr(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function Dr(){const e=[];let n=0;const t=[],i=[],s=[];function a(){n=0,t.length=0,i.length=0,s.length=0}function u(g){let E=0;return g.isInstancedMesh&&(E+=2),g.isSkinnedMesh&&(E+=1),E}function S(g,E,A,N,p,f){let v=e[n];return v===void 0?(v={id:g.id,object:g,geometry:E,material:A,materialVariant:u(g),groupOrder:N,renderOrder:g.renderOrder,z:p,group:f},e[n]=v):(v.id=g.id,v.object=g,v.geometry=E,v.material=A,v.materialVariant=u(g),v.groupOrder=N,v.renderOrder=g.renderOrder,v.z=p,v.group=f),n++,v}function I(g,E,A,N,p,f,v){v.reversedDepth===!0&&(p=-p);const w=S(g,E,A,N,p,f);A.transmission>0?i.push(w):A.transparent===!0?s.push(w):t.push(w)}function m(g,E,A,N,p,f){const v=S(g,E,A,N,p,f);A.transmission>0?i.unshift(v):A.transparent===!0?s.unshift(v):t.unshift(v)}function L(g,E){t.length>1&&t.sort(g||yd),i.length>1&&i.sort(E||wr),s.length>1&&s.sort(E||wr)}function b(){for(let g=n,E=e.length;g<E;g++){const A=e[g];if(A.id===null)break;A.id=null,A.object=null,A.geometry=null,A.material=null,A.group=null}}return{opaque:t,transmissive:i,transparent:s,init:a,push:I,unshift:m,finish:b,sort:L}}function Od(){let e=new WeakMap;function n(i,s){const a=e.get(i);let u;return a===void 0?(u=new Dr,e.set(i,[u])):s>=a.length?(u=new Dr,a.push(u)):u=a[s],u}function t(){e=new WeakMap}return{get:n,dispose:t}}function Fd(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={direction:new Ye,color:new lt};break;case"SpotLight":t={position:new Ye,direction:new Ye,color:new lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Ye,color:new lt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Ye,skyColor:new lt,groundColor:new lt};break;case"RectAreaLight":t={color:new lt,position:new Ye,halfWidth:new Ye,halfHeight:new Ye};break}return e[n.id]=t,t}}}function Bd(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}let Gd=0;function Hd(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function Vd(e){const n=new Fd,t=Bd(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)i.probe.push(new Ye);const s=new Ye,a=new yt,u=new yt;function S(m){let L=0,b=0,g=0;for(let q=0;q<9;q++)i.probe[q].set(0,0,0);let E=0,A=0,N=0,p=0,f=0,v=0,w=0,R=0,l=0,d=0,r=0,h=0,B=0,P=0;m.sort(Hd);for(let q=0,ne=m.length;q<ne;q++){const U=m[q],ie=U.color,ee=U.intensity,$=U.distance;let oe=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===vn?oe=U.shadow.map.texture:oe=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)L+=ie.r*ee,b+=ie.g*ee,g+=ie.b*ee;else if(U.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(U.sh.coefficients[X],ee);P++}else if(U.isSunLight){const X=n.get(U);if(X.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const le=U.shadow,Z=t.get(U);Z.shadowIntensity=le.intensity,Z.shadowBias=le.bias,Z.shadowNormalBias=le.normalBias,Z.shadowRadius=le.radius,Z.shadowMapSize.copy(le.mapSize).multiply(le.getFrameExtents()),i.sunShadow[A]=Z,i.sunShadowMap[A]=oe;const de=le.getViewportCount();for(let me=0;me<de;me++)i.sunShadowMatrix[N+me]=le.getMatrix(me),i.sunShadowCascade[N+me]=le._cascadeData[me];N+=de,A++}i.sun[E]=X,E++}else if(U.isDirectionalLight){const X=n.get(U);if(X.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const le=U.shadow,Z=t.get(U);Z.shadowIntensity=le.intensity,Z.shadowBias=le.bias,Z.shadowNormalBias=le.normalBias,Z.shadowRadius=le.radius,Z.shadowMapSize=le.mapSize,i.directionalShadow[p]=Z,i.directionalShadowMap[p]=oe,i.directionalShadowMatrix[p]=U.shadow.matrix,l++}i.directional[p]=X,p++}else if(U.isSpotLight){const X=n.get(U);X.position.setFromMatrixPosition(U.matrixWorld),X.color.copy(ie).multiplyScalar(ee),X.distance=$,X.coneCos=Math.cos(U.angle),X.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),X.decay=U.decay,i.spot[v]=X;const le=U.shadow;if(U.map&&(i.spotLightMap[h]=U.map,h++,le.updateMatrices(U),U.castShadow&&B++),i.spotLightMatrix[v]=le.matrix,U.castShadow){const Z=t.get(U);Z.shadowIntensity=le.intensity,Z.shadowBias=le.bias,Z.shadowNormalBias=le.normalBias,Z.shadowRadius=le.radius,Z.shadowMapSize=le.mapSize,i.spotShadow[v]=Z,i.spotShadowMap[v]=oe,r++}v++}else if(U.isRectAreaLight){const X=n.get(U);X.color.copy(ie).multiplyScalar(ee),X.halfWidth.set(U.width*.5,0,0),X.halfHeight.set(0,U.height*.5,0),i.rectArea[w]=X,w++}else if(U.isPointLight){const X=n.get(U);if(X.color.copy(U.color).multiplyScalar(U.intensity),X.distance=U.distance,X.decay=U.decay,U.castShadow){const le=U.shadow,Z=t.get(U);Z.shadowIntensity=le.intensity,Z.shadowBias=le.bias,Z.shadowNormalBias=le.normalBias,Z.shadowRadius=le.radius,Z.shadowMapSize=le.mapSize,Z.shadowCameraNear=le.camera.near,Z.shadowCameraFar=le.camera.far,i.pointShadow[f]=Z,i.pointShadowMap[f]=oe,i.pointShadowMatrix[f]=U.shadow.matrix,d++}i.point[f]=X,f++}else if(U.isHemisphereLight){const X=n.get(U);X.skyColor.copy(U.color).multiplyScalar(ee),X.groundColor.copy(U.groundColor).multiplyScalar(ee),i.hemi[R]=X,R++}}w>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ce.LTC_FLOAT_1,i.rectAreaLTC2=Ce.LTC_FLOAT_2):(i.rectAreaLTC1=Ce.LTC_HALF_1,i.rectAreaLTC2=Ce.LTC_HALF_2)),i.ambient[0]=L,i.ambient[1]=b,i.ambient[2]=g;const y=i.hash;(y.sunLength!==E||y.directionalLength!==p||y.pointLength!==f||y.spotLength!==v||y.rectAreaLength!==w||y.hemiLength!==R||y.numSunShadows!==A||y.numDirectionalShadows!==l||y.numPointShadows!==d||y.numSpotShadows!==r||y.numSpotMaps!==h||y.numLightProbes!==P)&&(i.sun.length=E,i.directional.length=p,i.spot.length=v,i.rectArea.length=w,i.point.length=f,i.hemi.length=R,i.sunShadow.length=A,i.sunShadowMap.length=A,i.sunShadowMatrix.length=N,i.sunShadowCascade.length=N,i.directionalShadow.length=l,i.directionalShadowMap.length=l,i.directionalShadowMatrix.length=l,i.pointShadow.length=d,i.pointShadowMap.length=d,i.pointShadowMatrix.length=d,i.spotShadow.length=r,i.spotShadowMap.length=r,i.spotLightMatrix.length=r+h-B,i.spotLightMap.length=h,i.numSpotLightShadowsWithMaps=B,i.numLightProbes=P,y.sunLength=E,y.directionalLength=p,y.pointLength=f,y.spotLength=v,y.rectAreaLength=w,y.hemiLength=R,y.numSunShadows=A,y.numDirectionalShadows=l,y.numPointShadows=d,y.numSpotShadows=r,y.numSpotMaps=h,y.numLightProbes=P,i.version=Gd++)}function I(m,L){let b=0,g=0,E=0,A=0,N=0,p=0;const f=L.matrixWorldInverse;for(let v=0,w=m.length;v<w;v++){const R=m[v];if(R.isSunLight){const l=i.sun[b];l.direction.setFromMatrixPosition(R.matrixWorld),l.direction.transformDirection(f),b++}else if(R.isDirectionalLight){const l=i.directional[g];l.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),l.direction.sub(s),l.direction.transformDirection(f),g++}else if(R.isSpotLight){const l=i.spot[A];l.position.setFromMatrixPosition(R.matrixWorld),l.position.applyMatrix4(f),l.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),l.direction.sub(s),l.direction.transformDirection(f),A++}else if(R.isRectAreaLight){const l=i.rectArea[N];l.position.setFromMatrixPosition(R.matrixWorld),l.position.applyMatrix4(f),u.identity(),a.copy(R.matrixWorld),a.premultiply(f),u.extractRotation(a),l.halfWidth.set(R.width*.5,0,0),l.halfHeight.set(0,R.height*.5,0),l.halfWidth.applyMatrix4(u),l.halfHeight.applyMatrix4(u),N++}else if(R.isPointLight){const l=i.point[E];l.position.setFromMatrixPosition(R.matrixWorld),l.position.applyMatrix4(f),E++}else if(R.isHemisphereLight){const l=i.hemi[p];l.direction.setFromMatrixPosition(R.matrixWorld),l.direction.transformDirection(f),p++}}}return{setup:S,setupView:I,state:i}}function Ur(e){const n=new Vd(e),t=[],i=[],s=[];function a(b){L.camera=b,t.length=0,i.length=0,s.length=0}function u(b){b.isLightProbeGrid?s.push(b):t.push(b)}function S(b){i.push(b)}function I(){n.setup(t),s.sort((b,g)=>b.priority-g.priority||b.id-g.id)}function m(b){n.setupView(t,b)}const L={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:n,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:L,setupLights:I,setupLightsView:m,pushLight:u,pushShadow:S}}function kd(e){let n=new WeakMap;function t(s,a=0){const u=n.get(s);let S;return u===void 0?(S=new Ur(e),n.set(s,[S])):a>=u.length?(S=new Ur(e),u.push(S)):S=u[a],S}function i(){n=new WeakMap}return{get:t,dispose:i}}const Wd=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zd=`uniform sampler2D shadow_pass;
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
}`,Xd=[new Ye(1,0,0),new Ye(-1,0,0),new Ye(0,1,0),new Ye(0,-1,0),new Ye(0,0,1),new Ye(0,0,-1)],qd=[new Ye(0,-1,0),new Ye(0,-1,0),new Ye(0,0,1),new Ye(0,0,-1),new Ye(0,-1,0),new Ye(0,-1,0)],Ir=new yt,bn=new Ye,si=new Ye;function Yd(e,n,t){let i=new Gr;const s=new Rt,a=new Rt,u=new Pt,S=new no,I=new io,m={},L=t.maxTextureSize,b={[Dn]:wt,[wt]:Dn,[Kt]:Kt},g=new gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Rt},radius:{value:4}},vertexShader:Wd,fragmentShader:zd}),E=g.clone();E.defines.HORIZONTAL_PASS=1;const A=new Si;A.setAttribute("position",new Ei(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const N=new Ft(A,g),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vn;let f=this.type;this.render=function(d,r,h){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||d.length===0)return;this.type===ro&&(it("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Vn);const B=e.getRenderTarget(),P=e.getActiveCubeFace(),y=e.getActiveMipmapLevel(),q=e.state;q.setBlending(_n),q.buffers.depth.getReversed()===!0?q.buffers.color.setClear(0,0,0,0):q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);const ne=f!==this.type;ne&&r.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(ie=>ie.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,ie=d.length;U<ie;U++){const ee=d[U],$=ee.shadow;if($===void 0){it("WebGLShadowMap:",ee,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);const oe=$.getFrameExtents();s.multiply(oe),a.copy($.mapSize),(s.x>L||s.y>L)&&(s.x>L&&(a.x=Math.floor(L/oe.x),s.x=a.x*oe.x,$.mapSize.x=a.x),s.y>L&&(a.y=Math.floor(L/oe.y),s.y=a.y*oe.y,$.mapSize.y=a.y));const X=e.state.buffers.depth.getReversed();if($.camera._reversedDepth=X,$.map===null||ne===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===Ln){if(ee.isPointLight){it("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new zt(s.x,s.y,{format:vn,type:Qt,minFilter:Ot,magFilter:Ot,generateMipmaps:!1}),$.map.texture.name=ee.name+".shadowMap",$.map.depthTexture=new Un(s.x,s.y,jt),$.map.depthTexture.name=ee.name+".shadowMapDepth",$.map.depthTexture.format=In,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=on,$.map.depthTexture.magFilter=on}else ee.isPointLight?($.map=new xi(s.x),$.map.depthTexture=new Wr(s.x,ln)):($.map=new zt(s.x,s.y),$.map.depthTexture=new Un(s.x,s.y,ln)),$.map.depthTexture.name=ee.name+".shadowMap",$.map.depthTexture.format=In,this.type===Vn?($.map.depthTexture.compareFunction=X?Hr:Vr,$.map.depthTexture.minFilter=Ot,$.map.depthTexture.magFilter=Ot):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=on,$.map.depthTexture.magFilter=on);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==s.x||$.map.height!==s.y)&&$.map.setSize(s.x,s.y);const le=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();ee.isPointLight!==!0&&$.updateMatrices(ee,h);const Z=($.camera.layers.mask&4294967294)!==0?$.camera.layers:h.layers;for(let de=0;de<le;de++){const me=$.getCamera(de);if(ee.isPointLight){const O=$.camera,x=$.matrix,F=ee.distance||O.far;F!==O.far&&(O.far=F,O.updateProjectionMatrix()),bn.setFromMatrixPosition(ee.matrixWorld),O.position.copy(bn),si.copy(O.position),si.add(Xd[de]),O.up.copy(qd[de]),O.lookAt(si),O.updateMatrixWorld(),x.makeTranslation(-bn.x,-bn.y,-bn.z),Ir.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),$._frustum.setFromProjectionMatrix(Ir,O.coordinateSystem,O.reversedDepth)}if($.map.isWebGLCubeRenderTarget)e.setRenderTarget($.map,de),e.clear();else{de===0&&(e.setRenderTarget($.map),e.clear());const O=$.getViewport(de);u.set(a.x*O.x,a.y*O.y,a.x*O.z,a.y*O.w),q.viewport(u)}i=$.getFrustum(de),R(r,h,me,ee,Z,this.type)}$.isPointLightShadow!==!0&&this.type===Ln&&v($,h),$.needsUpdate=!1}f=this.type,p.needsUpdate=!1,e.setRenderTarget(B,P,y)};function v(d,r){const h=n.update(N);g.defines.VSM_SAMPLES!==d.blurSamples&&(g.defines.VSM_SAMPLES=d.blurSamples,E.defines.VSM_SAMPLES=d.blurSamples,g.needsUpdate=!0,E.needsUpdate=!0),d.mapPass===null?d.mapPass=new zt(s.x,s.y,{format:vn,type:Qt}):(d.mapPass.width!==d.map.width||d.mapPass.height!==d.map.height)&&d.mapPass.setSize(d.map.width,d.map.height),g.uniforms.shadow_pass.value=d.map.depthTexture,g.uniforms.resolution.value.set(d.map.width,d.map.height),g.uniforms.radius.value=d.radius,e.setRenderTarget(d.mapPass),e.clear(),e.renderBufferDirect(r,null,h,g,N,null),E.uniforms.shadow_pass.value=d.mapPass.texture,E.uniforms.resolution.value.set(d.map.width,d.map.height),E.uniforms.radius.value=d.radius,e.setRenderTarget(d.map),e.clear(),e.renderBufferDirect(r,null,h,E,N,null)}function w(d,r,h,B){let P=null;const y=h.isPointLight===!0?d.customDistanceMaterial:d.customDepthMaterial;if(y!==void 0)P=y;else if(P=h.isPointLight===!0?I:S,e.localClippingEnabled&&r.clipShadows===!0&&Array.isArray(r.clippingPlanes)&&r.clippingPlanes.length!==0||r.displacementMap&&r.displacementScale!==0||r.alphaMap&&r.alphaTest>0||r.map&&r.alphaTest>0||r.alphaToCoverage===!0){const q=P.uuid,ne=r.uuid;let U=m[q];U===void 0&&(U={},m[q]=U);let ie=U[ne];ie===void 0&&(ie=P.clone(),U[ne]=ie,r.addEventListener("dispose",l)),P=ie}if(P.visible=r.visible,P.wireframe=r.wireframe,B===Ln?P.side=r.shadowSide!==null?r.shadowSide:r.side:P.side=r.shadowSide!==null?r.shadowSide:b[r.side],P.alphaMap=r.alphaMap,P.alphaTest=r.alphaToCoverage===!0?.5:r.alphaTest,P.map=r.map,P.clipShadows=r.clipShadows,P.clippingPlanes=r.clippingPlanes,P.clipIntersection=r.clipIntersection,P.displacementMap=r.displacementMap,P.displacementScale=r.displacementScale,P.displacementBias=r.displacementBias,P.wireframeLinewidth=r.wireframeLinewidth,P.linewidth=r.linewidth,h.isPointLight===!0&&P.isMeshDistanceMaterial===!0){const q=e.properties.get(P);q.light=h}return P}function R(d,r,h,B,P,y){if(d.visible===!1)return;if(d.layers.test(P)&&(d.isMesh||d.isLine||d.isPoints)&&(d.castShadow||d.receiveShadow&&y===Ln)&&(!d.frustumCulled||d.intersectsFrustum(i))){d.modelViewMatrix.multiplyMatrices(h.matrixWorldInverse,d.matrixWorld);const U=n.update(d),ie=d.material;if(Array.isArray(ie)){const ee=U.groups;for(let $=0,oe=ee.length;$<oe;$++){const X=ee[$],le=ie[X.materialIndex];if(le&&le.visible){const Z=w(d,le,B,y);d.onBeforeShadow(e,d,r,h,U,Z,X),e.renderBufferDirect(h,null,U,Z,d,X),d.onAfterShadow(e,d,r,h,U,Z,X)}}}else if(ie.visible){const ee=w(d,ie,B,y);d.onBeforeShadow(e,d,r,h,U,ee,null),e.renderBufferDirect(h,null,U,ee,d,null),d.onAfterShadow(e,d,r,h,U,ee,null)}}const ne=d.children;for(let U=0,ie=ne.length;U<ie;U++)R(ne[U],r,h,B,P,y)}function l(d){d.target.removeEventListener("dispose",l);for(const h in m){const B=m[h],P=d.target.uuid;P in B&&(B[P].dispose(),delete B[P])}}}function Kd(e,n){function t(){let M=!1;const K=new Pt;let W=null;const he=new Pt(0,0,0,0);return{setMask:function(ue){W!==ue&&!M&&(e.colorMask(ue,ue,ue,ue),W=ue)},setLocked:function(ue){M=ue},setClear:function(ue,ge,we,Ge,se){se===!0&&(ue*=Ge,ge*=Ge,we*=Ge),K.set(ue,ge,we,Ge),he.equals(K)===!1&&(e.clearColor(ue,ge,we,Ge),he.copy(K))},reset:function(){M=!1,W=null,he.set(-1,0,0,0)}}}function i(){let M=!1,K=!1,W=null,he=null,ue=null;return{setReversed:function(ge){if(K!==ge){const we=n.get("EXT_clip_control");ge?we.clipControlEXT(we.LOWER_LEFT_EXT,we.ZERO_TO_ONE_EXT):we.clipControlEXT(we.LOWER_LEFT_EXT,we.NEGATIVE_ONE_TO_ONE_EXT),K=ge;const Ge=ue;ue=null,this.setClear(Ge)}},getReversed:function(){return K},setTest:function(ge){ge?Y(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(ge){W!==ge&&!M&&(e.depthMask(ge),W=ge)},setFunc:function(ge){if(K&&(ge=Wo[ge]),he!==ge){switch(ge){case Eo:e.depthFunc(e.NEVER);break;case So:e.depthFunc(e.ALWAYS);break;case vo:e.depthFunc(e.LESS);break;case Li:e.depthFunc(e.LEQUAL);break;case go:e.depthFunc(e.EQUAL);break;case _o:e.depthFunc(e.GEQUAL);break;case mo:e.depthFunc(e.GREATER);break;case ho:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}he=ge}},setLocked:function(ge){M=ge},setClear:function(ge){ue!==ge&&(ue=ge,K&&(ge=1-ge),e.clearDepth(ge))},reset:function(){M=!1,W=null,he=null,ue=null,K=!1}}}function s(){let M=!1,K=null,W=null,he=null,ue=null,ge=null,we=null,Ge=null,se=null;return{setTest:function(He){M||(He?Y(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(He){K!==He&&!M&&(e.stencilMask(He),K=He)},setFunc:function(He,qe,be){(W!==He||he!==qe||ue!==be)&&(e.stencilFunc(He,qe,be),W=He,he=qe,ue=be)},setOp:function(He,qe,be){(ge!==He||we!==qe||Ge!==be)&&(e.stencilOp(He,qe,be),ge=He,we=qe,Ge=be)},setLocked:function(He){M=He},setClear:function(He){se!==He&&(e.clearStencil(He),se=He)},reset:function(){M=!1,K=null,W=null,he=null,ue=null,ge=null,we=null,Ge=null,se=null}}}const a=new t,u=new i,S=new s;let I={};const m=new WeakMap;let L={},b={},g={},E=new WeakMap,A=[],N=null,p=!1,f=null,v=null,w=null,R=null,l=null,d=null,r=null,h=new lt(0,0,0),B=0,P=!1,y=null,q=null,ne=null,U=null,ie=null;const ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let $=!1,oe=0;const X=e.getParameter(e.VERSION);X.indexOf("WebGL")!==-1?(oe=parseFloat(/^WebGL (\d)/.exec(X)[1]),$=oe>=1):X.indexOf("OpenGL ES")!==-1&&(oe=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),$=oe>=2);let le=null,Z={};const de=e.getParameter(e.SCISSOR_BOX),me=e.getParameter(e.VIEWPORT),O=new Pt().fromArray(de),x=new Pt().fromArray(me);function F(M,K,W,he){const ue=new Uint8Array(4),ge=e.createTexture();e.bindTexture(M,ge),e.texParameteri(M,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(M,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let we=0;we<W;we++)M===e.TEXTURE_3D||M===e.TEXTURE_2D_ARRAY?e.texImage3D(K,0,e.RGBA,1,1,he,0,e.RGBA,e.UNSIGNED_BYTE,ue):e.texImage2D(K+we,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ue);return ge}const G={};G[e.TEXTURE_2D]=F(e.TEXTURE_2D,e.TEXTURE_2D,1),G[e.TEXTURE_CUBE_MAP]=F(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),G[e.TEXTURE_2D_ARRAY]=F(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),G[e.TEXTURE_3D]=F(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),u.setClear(1),S.setClear(0),Y(e.DEPTH_TEST),u.setFunc(Li),ft(!1),je(Di),Y(e.CULL_FACE),Fe(_n);function Y(M){L[M]!==!0&&(e.enable(M),L[M]=!0)}function ce(M){L[M]!==!1&&(e.disable(M),L[M]=!1)}function ve(M,K){return g[M]!==K?(e.bindFramebuffer(M,K),g[M]=K,M===e.DRAW_FRAMEBUFFER&&(g[e.FRAMEBUFFER]=K),M===e.FRAMEBUFFER&&(g[e.DRAW_FRAMEBUFFER]=K),!0):!1}function Se(M,K){let W=A,he=!1;if(M){W=E.get(K),W===void 0&&(W=[],E.set(K,W));const ue=M.textures;if(W.length!==ue.length||W[0]!==e.COLOR_ATTACHMENT0){for(let ge=0,we=ue.length;ge<we;ge++)W[ge]=e.COLOR_ATTACHMENT0+ge;W.length=ue.length,he=!0}}else W[0]!==e.BACK&&(W[0]=e.BACK,he=!0);he&&e.drawBuffers(W)}function Oe(M){return N!==M?(e.useProgram(M),N=M,!0):!1}const Ne={[Rn]:e.FUNC_ADD,[Ua]:e.FUNC_SUBTRACT,[Da]:e.FUNC_REVERSE_SUBTRACT};Ne[zo]=e.MIN,Ne[Xo]=e.MAX;const ke={[Ya]:e.ZERO,[qa]:e.ONE,[Xa]:e.SRC_COLOR,[za]:e.SRC_ALPHA,[Wa]:e.SRC_ALPHA_SATURATE,[ka]:e.DST_COLOR,[Va]:e.DST_ALPHA,[Ha]:e.ONE_MINUS_SRC_COLOR,[Ga]:e.ONE_MINUS_SRC_ALPHA,[Ba]:e.ONE_MINUS_DST_COLOR,[Fa]:e.ONE_MINUS_DST_ALPHA,[Oa]:e.CONSTANT_COLOR,[ya]:e.ONE_MINUS_CONSTANT_COLOR,[Na]:e.CONSTANT_ALPHA,[Ia]:e.ONE_MINUS_CONSTANT_ALPHA};function Fe(M,K,W,he,ue,ge,we,Ge,se,He){if(M===_n){p===!0&&(ce(e.BLEND),p=!1);return}if(p===!1&&(Y(e.BLEND),p=!0),M!==To){if(M!==f||He!==P){if((v!==Rn||l!==Rn)&&(e.blendEquation(e.FUNC_ADD),v=Rn,l=Rn),He)switch(M){case Wn:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case di:e.blendFunc(e.ONE,e.ONE);break;case Ii:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Ui:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:ct("WebGLState: Invalid blending: ",M);break}else switch(M){case Wn:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case di:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Ii:ct("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ui:ct("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ct("WebGLState: Invalid blending: ",M);break}w=null,R=null,d=null,r=null,h.set(0,0,0),B=0,f=M,P=He}return}ue=ue||K,ge=ge||W,we=we||he,(K!==v||ue!==l)&&(e.blendEquationSeparate(Ne[K],Ne[ue]),v=K,l=ue),(W!==w||he!==R||ge!==d||we!==r)&&(e.blendFuncSeparate(ke[W],ke[he],ke[ge],ke[we]),w=W,R=he,d=ge,r=we),(Ge.equals(h)===!1||se!==B)&&(e.blendColor(Ge.r,Ge.g,Ge.b,se),h.copy(Ge),B=se),f=M,P=!1}function ze(M,K){M.side===Kt?ce(e.CULL_FACE):Y(e.CULL_FACE);let W=M.side===wt;K&&(W=!W),ft(W),M.blending===Wn&&M.transparent===!1?Fe(_n):Fe(M.blending,M.blendEquation,M.blendSrc,M.blendDst,M.blendEquationAlpha,M.blendSrcAlpha,M.blendDstAlpha,M.blendColor,M.blendAlpha,M.premultipliedAlpha),u.setFunc(M.depthFunc),u.setTest(M.depthTest),u.setMask(M.depthWrite),a.setMask(M.colorWrite);const he=M.stencilWrite;S.setTest(he),he&&(S.setMask(M.stencilWriteMask),S.setFunc(M.stencilFunc,M.stencilRef,M.stencilFuncMask),S.setOp(M.stencilFail,M.stencilZFail,M.stencilZPass)),re(M.polygonOffset,M.polygonOffsetFactor,M.polygonOffsetUnits),M.alphaToCoverage===!0?Y(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)}function ft(M){y!==M&&(M?e.frontFace(e.CW):e.frontFace(e.CCW),y=M)}function je(M){M!==Mo?(Y(e.CULL_FACE),M!==q&&(M===Di?e.cullFace(e.BACK):M===xo?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):ce(e.CULL_FACE),q=M}function J(M){M!==ne&&($&&e.lineWidth(M),ne=M)}function re(M,K,W){M?(Y(e.POLYGON_OFFSET_FILL),(U!==K||ie!==W)&&(U=K,ie=W,u.getReversed()&&(K=-K,W=-W),e.polygonOffset(K,W))):ce(e.POLYGON_OFFSET_FILL)}function pe(M){M?Y(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)}function Te(M){M===void 0&&(M=e.TEXTURE0+ee-1),le!==M&&(e.activeTexture(M),le=M)}function Me(M,K,W){W===void 0&&(le===null?W=e.TEXTURE0+ee-1:W=le);let he=Z[W];he===void 0&&(he={type:void 0,texture:void 0},Z[W]=he),(he.type!==M||he.texture!==K)&&(le!==W&&(e.activeTexture(W),le=W),e.bindTexture(M,K||G[M]),he.type=M,he.texture=K)}function T(){const M=Z[le];M!==void 0&&M.type!==void 0&&(e.bindTexture(M.type,null),M.type=void 0,M.texture=void 0)}function Ve(){try{e.compressedTexImage2D(...arguments)}catch(M){ct("WebGLState:",M)}}function _e(){try{e.compressedTexImage3D(...arguments)}catch(M){ct("WebGLState:",M)}}function Be(){try{e.texSubImage2D(...arguments)}catch(M){ct("WebGLState:",M)}}function ae(){try{e.texSubImage3D(...arguments)}catch(M){ct("WebGLState:",M)}}function Xe(){try{e.compressedTexSubImage2D(...arguments)}catch(M){ct("WebGLState:",M)}}function Ie(){try{e.compressedTexSubImage3D(...arguments)}catch(M){ct("WebGLState:",M)}}function We(){try{e.texStorage2D(...arguments)}catch(M){ct("WebGLState:",M)}}function _(){try{e.texStorage3D(...arguments)}catch(M){ct("WebGLState:",M)}}function o(){try{e.texImage2D(...arguments)}catch(M){ct("WebGLState:",M)}}function H(){try{e.texImage3D(...arguments)}catch(M){ct("WebGLState:",M)}}function fe(M){return b[M]!==void 0?b[M]:e.getParameter(M)}function te(M,K){b[M]!==K&&(e.pixelStorei(M,K),b[M]=K)}function Ee(M){O.equals(M)===!1&&(e.scissor(M.x,M.y,M.z,M.w),O.copy(M))}function xe(M){x.equals(M)===!1&&(e.viewport(M.x,M.y,M.z,M.w),x.copy(M))}function Q(M,K){let W=m.get(K);W===void 0&&(W=new WeakMap,m.set(K,W));let he=W.get(M);he===void 0&&(he=e.getUniformBlockIndex(K,M.name),e.uniformBlockBinding(K,he,he),W.set(M,he))}function C(M,K,W){const ue=m.get(K).get(M);I[ue]!==W&&(e.bindBufferBase(e.UNIFORM_BUFFER,ue,W),I[ue]=W)}function j(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),u.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),L={},b={},le=null,Z={},g={},I={},E=new WeakMap,A=[],N=null,p=!1,f=null,v=null,w=null,R=null,l=null,d=null,r=null,h=new lt(0,0,0),B=0,P=!1,y=null,q=null,ne=null,U=null,ie=null,O.set(0,0,e.canvas.width,e.canvas.height),x.set(0,0,e.canvas.width,e.canvas.height),a.reset(),u.reset(),S.reset()}return{buffers:{color:a,depth:u,stencil:S},enable:Y,disable:ce,bindFramebuffer:ve,drawBuffers:Se,useProgram:Oe,setBlending:Fe,setMaterial:ze,setFlipSided:ft,setCullFace:je,setLineWidth:J,setPolygonOffset:re,setScissorTest:pe,activeTexture:Te,bindTexture:Me,unbindTexture:T,compressedTexImage2D:Ve,compressedTexImage3D:_e,texImage2D:o,texImage3D:H,pixelStorei:te,getParameter:fe,updateUBOMapping:Q,uniformBlockBinding:C,texStorage2D:We,texStorage3D:_,texSubImage2D:Be,texSubImage3D:ae,compressedTexSubImage2D:Xe,compressedTexSubImage3D:Ie,scissor:Ee,viewport:xe,reset:j}}function $d(e,n,t,i,s,a,u){const S=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,I=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new Rt,L=new WeakMap,b=new Set;let g;const E=new WeakMap,A=new Set,N=new FinalizationRegistry(_=>A.delete(_));let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(_,o){return p?new OffscreenCanvas(_,o):Fo("canvas")}function v(_,o,H){let fe=1;const te=We(_);if((te.width>H||te.height>H)&&(fe=H/Math.max(te.width,te.height)),fe<1)if(typeof HTMLImageElement<"u"&&_ instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&_ instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&_ instanceof ImageBitmap||typeof VideoFrame<"u"&&_ instanceof VideoFrame){const Ee=Math.floor(fe*te.width),xe=Math.floor(fe*te.height);g===void 0&&(g=f(Ee,xe));const Q=o?f(Ee,xe):g;return Q.width=Ee,Q.height=xe,Q.getContext("2d").drawImage(_,0,0,Ee,xe),it("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+Ee+"x"+xe+")."),Q}else return"data"in _&&it("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),_;return _}function w(_){return _.generateMipmaps}function R(_){e.generateMipmap(_)}function l(_){return _.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:_.isWebGL3DRenderTarget?e.TEXTURE_3D:_.isWebGLArrayRenderTarget||_.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function d(_,o,H,fe,te,Ee=!1){if(_!==null){if(e[_]!==void 0)return e[_];it("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+_+"'")}let xe;fe&&(xe=n.get("EXT_texture_norm16"),xe||it("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=o;if(o===e.RED&&(H===e.FLOAT&&(Q=e.R32F),H===e.HALF_FLOAT&&(Q=e.R16F),H===e.UNSIGNED_BYTE&&(Q=e.R8),H===e.UNSIGNED_SHORT&&xe&&(Q=xe.R16_EXT),H===e.SHORT&&xe&&(Q=xe.R16_SNORM_EXT)),o===e.RED_INTEGER&&(H===e.UNSIGNED_BYTE&&(Q=e.R8UI),H===e.UNSIGNED_SHORT&&(Q=e.R16UI),H===e.UNSIGNED_INT&&(Q=e.R32UI),H===e.BYTE&&(Q=e.R8I),H===e.SHORT&&(Q=e.R16I),H===e.INT&&(Q=e.R32I)),o===e.RG&&(H===e.FLOAT&&(Q=e.RG32F),H===e.HALF_FLOAT&&(Q=e.RG16F),H===e.UNSIGNED_BYTE&&(Q=e.RG8),H===e.UNSIGNED_SHORT&&xe&&(Q=xe.RG16_EXT),H===e.SHORT&&xe&&(Q=xe.RG16_SNORM_EXT)),o===e.RG_INTEGER&&(H===e.UNSIGNED_BYTE&&(Q=e.RG8UI),H===e.UNSIGNED_SHORT&&(Q=e.RG16UI),H===e.UNSIGNED_INT&&(Q=e.RG32UI),H===e.BYTE&&(Q=e.RG8I),H===e.SHORT&&(Q=e.RG16I),H===e.INT&&(Q=e.RG32I)),o===e.RGB_INTEGER&&(H===e.UNSIGNED_BYTE&&(Q=e.RGB8UI),H===e.UNSIGNED_SHORT&&(Q=e.RGB16UI),H===e.UNSIGNED_INT&&(Q=e.RGB32UI),H===e.BYTE&&(Q=e.RGB8I),H===e.SHORT&&(Q=e.RGB16I),H===e.INT&&(Q=e.RGB32I)),o===e.RGBA_INTEGER&&(H===e.UNSIGNED_BYTE&&(Q=e.RGBA8UI),H===e.UNSIGNED_SHORT&&(Q=e.RGBA16UI),H===e.UNSIGNED_INT&&(Q=e.RGBA32UI),H===e.BYTE&&(Q=e.RGBA8I),H===e.SHORT&&(Q=e.RGBA16I),H===e.INT&&(Q=e.RGBA32I)),o===e.RGB&&(H===e.UNSIGNED_SHORT&&xe&&(Q=xe.RGB16_EXT),H===e.SHORT&&xe&&(Q=xe.RGB16_SNORM_EXT),H===e.UNSIGNED_INT_5_9_9_9_REV&&(Q=e.RGB9_E5),H===e.UNSIGNED_INT_10F_11F_11F_REV&&(Q=e.R11F_G11F_B10F)),o===e.RGBA){const C=Ee?ea:pt.getTransfer(te);H===e.FLOAT&&(Q=e.RGBA32F),H===e.HALF_FLOAT&&(Q=e.RGBA16F),H===e.UNSIGNED_BYTE&&(Q=C===st?e.SRGB8_ALPHA8:e.RGBA8),H===e.UNSIGNED_SHORT&&xe&&(Q=xe.RGBA16_EXT),H===e.SHORT&&xe&&(Q=xe.RGBA16_SNORM_EXT),H===e.UNSIGNED_SHORT_4_4_4_4&&(Q=e.RGBA4),H===e.UNSIGNED_SHORT_5_5_5_1&&(Q=e.RGB5_A1)}return(Q===e.R16F||Q===e.R32F||Q===e.RG16F||Q===e.RG32F||Q===e.RGBA16F||Q===e.RGBA32F)&&n.get("EXT_color_buffer_float"),Q}function r(_,o){let H;return _?o===null||o===ln||o===Sn?H=e.DEPTH24_STENCIL8:o===jt?H=e.DEPTH32F_STENCIL8:o===qn&&(H=e.DEPTH24_STENCIL8,it("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):o===null||o===ln||o===Sn?H=e.DEPTH_COMPONENT24:o===jt?H=e.DEPTH_COMPONENT32F:o===qn&&(H=e.DEPTH_COMPONENT16),H}function h(_,o){return w(_)===!0||_.isFramebufferTexture&&_.minFilter!==on&&_.minFilter!==Ot?Math.log2(Math.max(o.width,o.height))+1:_.mipmaps.length>0?_.mipmaps.length:_.isCompressedTexture&&Array.isArray(_.image)?o.mipmaps.length:1}function B(_){const o=new WeakRef(_);i.get(_).__ref=o,A.add(o),N.register(_,o,o)}function P(_){const o=i.get(_).__ref;o!==void 0&&(A.delete(o),N.unregister(o))}function y(_){ne(_.target)}function q(_){U(_.target)}function ne(_){_.removeEventListener("dispose",y),P(_),ee(_),_.isVideoTexture&&L.delete(_),_.isHTMLTexture&&b.delete(_)}function U(_){_.removeEventListener("dispose",q),P(_),oe(_)}function ie(){for(const _ of A){const o=_.deref();o!==void 0&&(o.isRenderTarget===!0?U(o):ne(o))}A.clear(),b.clear()}function ee(_){const o=i.get(_);if(o.__webglInit===void 0)return;const H=_.source,fe=E.get(H);if(fe){const te=fe[o.__cacheKey];te.usedTimes--,te.usedTimes===0&&$(_),Object.keys(fe).length===0&&E.delete(H)}i.remove(_)}function $(_){const o=i.get(_);e.deleteTexture(o.__webglTexture);const H=_.source,fe=E.get(H);delete fe[o.__cacheKey],u.memory.textures--}function oe(_){const o=i.get(_);o.__depthDisposeCallback&&o.__depthDisposeCallback();const H=_.depthTexture;if(H&&H.renderTarget===_&&ne(H),_.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(o.__webglFramebuffer[te]))for(let Ee=0;Ee<o.__webglFramebuffer[te].length;Ee++)e.deleteFramebuffer(o.__webglFramebuffer[te][Ee]);else e.deleteFramebuffer(o.__webglFramebuffer[te]);o.__webglDepthbuffer&&e.deleteRenderbuffer(o.__webglDepthbuffer[te])}else{if(Array.isArray(o.__webglFramebuffer))for(let te=0;te<o.__webglFramebuffer.length;te++)e.deleteFramebuffer(o.__webglFramebuffer[te]);else e.deleteFramebuffer(o.__webglFramebuffer);if(o.__webglDepthbuffer&&e.deleteRenderbuffer(o.__webglDepthbuffer),o.__webglMultisampledFramebuffer&&e.deleteFramebuffer(o.__webglMultisampledFramebuffer),o.__webglColorRenderbuffer)for(let te=0;te<o.__webglColorRenderbuffer.length;te++)o.__webglColorRenderbuffer[te]&&e.deleteRenderbuffer(o.__webglColorRenderbuffer[te]);o.__webglDepthRenderbuffer&&e.deleteRenderbuffer(o.__webglDepthRenderbuffer)}const fe=_.textures;for(let te=0,Ee=fe.length;te<Ee;te++){const xe=i.get(fe[te]);xe.__webglTexture&&(e.deleteTexture(xe.__webglTexture),u.memory.textures--),i.remove(fe[te])}i.remove(_)}let X=0;function le(){X=0}function Z(){return X}function de(_){X=_}function me(){const _=X;return _>=s.maxTextures&&it("WebGLTextures: Trying to use "+(_+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,_}function O(_){const o=[];return o.push(_.wrapS),o.push(_.wrapT),o.push(_.wrapR||0),o.push(_.magFilter),o.push(_.minFilter),o.push(_.anisotropy),o.push(_.internalFormat),o.push(_.format),o.push(_.type),o.push(_.generateMipmaps),o.push(_.mipmapsAutoUpdate),o.push(_.premultiplyAlpha),o.push(_.flipY),o.push(_.unpackAlignment),o.push(_.colorSpace),o.join()}function x(_,o){const H=i.get(_);if(_.isVideoTexture&&Xe(_),_.isRenderTargetTexture===!1&&_.isExternalTexture!==!0&&_.version>0&&H.__version!==_.version){const fe=_.image;if(fe===null)it("WebGLRenderer: Texture marked for update but no image data found.");else if(fe.complete===!1)it("WebGLRenderer: Texture marked for update but image is incomplete");else{ze(H,_,o);return}}else _.isExternalTexture&&(H.__webglTexture=_.sourceTexture?_.sourceTexture:null);t.bindTexture(e.TEXTURE_2D,H.__webglTexture,e.TEXTURE0+o)}function F(_,o){const H=i.get(_);if(_.isRenderTargetTexture===!1&&_.version>0&&H.__version!==_.version){ze(H,_,o);return}else _.isExternalTexture&&(H.__webglTexture=_.sourceTexture?_.sourceTexture:null);t.bindTexture(e.TEXTURE_2D_ARRAY,H.__webglTexture,e.TEXTURE0+o)}function G(_,o){const H=i.get(_);if(_.isRenderTargetTexture===!1&&_.version>0&&H.__version!==_.version){ze(H,_,o);return}t.bindTexture(e.TEXTURE_3D,H.__webglTexture,e.TEXTURE0+o)}function Y(_,o){const H=i.get(_);if(_.version>0&&H.__version!==_.version){ft(H,_,o);return}t.bindTexture(e.TEXTURE_CUBE_MAP,H.__webglTexture,e.TEXTURE0+o)}const ce={[$a]:e.REPEAT,[fi]:e.CLAMP_TO_EDGE,[Ka]:e.MIRRORED_REPEAT},ve={[on]:e.NEAREST,[Za]:e.NEAREST_MIPMAP_NEAREST,[Bn]:e.NEAREST_MIPMAP_LINEAR,[Ot]:e.LINEAR,[Jn]:e.LINEAR_MIPMAP_NEAREST,[an]:e.LINEAR_MIPMAP_LINEAR},Se={[to]:e.NEVER,[kr]:e.ALWAYS,[eo]:e.LESS,[Vr]:e.LEQUAL,[ja]:e.EQUAL,[Hr]:e.GEQUAL,[Ja]:e.GREATER,[Qa]:e.NOTEQUAL};function Oe(_,o){if(o.type===jt&&n.has("OES_texture_float_linear")===!1&&(o.magFilter===Ot||o.magFilter===Jn||o.magFilter===Bn||o.magFilter===an||o.minFilter===Ot||o.minFilter===Jn||o.minFilter===Bn||o.minFilter===an)&&it("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(_,e.TEXTURE_WRAP_S,ce[o.wrapS]),e.texParameteri(_,e.TEXTURE_WRAP_T,ce[o.wrapT]),(_===e.TEXTURE_3D||_===e.TEXTURE_2D_ARRAY)&&e.texParameteri(_,e.TEXTURE_WRAP_R,ce[o.wrapR]),e.texParameteri(_,e.TEXTURE_MAG_FILTER,ve[o.magFilter]),e.texParameteri(_,e.TEXTURE_MIN_FILTER,ve[o.minFilter]),o.compareFunction&&(e.texParameteri(_,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(_,e.TEXTURE_COMPARE_FUNC,Se[o.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(o.magFilter===on||o.minFilter!==Bn&&o.minFilter!==an||o.type===jt&&n.has("OES_texture_float_linear")===!1)return;if(o.anisotropy>1||i.get(o).__currentAnisotropy){const H=n.get("EXT_texture_filter_anisotropic");e.texParameterf(_,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(o.anisotropy,s.getMaxAnisotropy())),i.get(o).__currentAnisotropy=o.anisotropy}}}function Ne(_,o){let H=!1;_.__webglInit===void 0&&(_.__webglInit=!0,o.addEventListener("dispose",y),B(o));const fe=o.source;let te=E.get(fe);te===void 0&&(te={},E.set(fe,te));const Ee=O(o);if(Ee!==_.__cacheKey){te[Ee]===void 0&&(te[Ee]={texture:e.createTexture(),usedTimes:0},u.memory.textures++,H=!0),te[Ee].usedTimes++;const xe=te[_.__cacheKey];xe!==void 0&&(te[_.__cacheKey].usedTimes--,xe.usedTimes===0&&$(o)),_.__cacheKey=Ee,_.__webglTexture=te[Ee].texture}return H}function ke(_,o,H){return Math.floor(Math.floor(_/H)/o)}function Fe(_,o,H,fe){const Ee=_.updateRanges;if(Ee.length===0)t.texSubImage2D(e.TEXTURE_2D,0,0,0,o.width,o.height,H,fe,o.data);else{Ee.sort((M,K)=>M.start-K.start);let xe=0;for(let M=1;M<Ee.length;M++){const K=Ee[xe],W=Ee[M],he=K.start+K.count,ue=ke(W.start,o.width,4),ge=ke(K.start,o.width,4);W.start<=he+1&&ue===ge&&ke(W.start+W.count-1,o.width,4)===ue?K.count=Math.max(K.count,W.start+W.count-K.start):(++xe,Ee[xe]=W)}Ee.length=xe+1;const Q=t.getParameter(e.UNPACK_ROW_LENGTH),C=t.getParameter(e.UNPACK_SKIP_PIXELS),j=t.getParameter(e.UNPACK_SKIP_ROWS);t.pixelStorei(e.UNPACK_ROW_LENGTH,o.width);for(let M=0,K=Ee.length;M<K;M++){const W=Ee[M],he=Math.floor(W.start/4),ue=Math.ceil(W.count/4),ge=he%o.width,we=Math.floor(he/o.width),Ge=ue,se=1;t.pixelStorei(e.UNPACK_SKIP_PIXELS,ge),t.pixelStorei(e.UNPACK_SKIP_ROWS,we),t.texSubImage2D(e.TEXTURE_2D,0,ge,we,Ge,se,H,fe,o.data)}_.clearUpdateRanges(),t.pixelStorei(e.UNPACK_ROW_LENGTH,Q),t.pixelStorei(e.UNPACK_SKIP_PIXELS,C),t.pixelStorei(e.UNPACK_SKIP_ROWS,j)}}function ze(_,o,H){let fe=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(fe=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(fe=e.TEXTURE_3D);const te=Ne(_,o),Ee=o.source;t.bindTexture(fe,_.__webglTexture,e.TEXTURE0+H);const xe=i.get(Ee);if(Ee.version!==xe.__version||te===!0){if(t.activeTexture(e.TEXTURE0+H),(typeof ImageBitmap<"u"&&o.image instanceof ImageBitmap)===!1){const se=pt.getPrimaries(pt.workingColorSpace),He=o.colorSpace===hn?null:pt.getPrimaries(o.colorSpace),qe=o.colorSpace===hn||se===He?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe)}t.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let C=v(o.image,!1,s.maxTextureSize);C=Ie(o,C);const j=a.convert(o.format,o.colorSpace),M=a.convert(o.type);let K=d(o.internalFormat,j,M,o.normalized,o.colorSpace,o.isVideoTexture);Oe(fe,o);let W;const he=o.mipmaps,ue=o.isVideoTexture!==!0,ge=xe.__version===void 0||te===!0,we=Ee.dataReady,Ge=h(o,C);if(o.isDepthTexture)K=r(o.format===sn,o.type),ge&&(ue?t.texStorage2D(e.TEXTURE_2D,1,K,C.width,C.height):t.texImage2D(e.TEXTURE_2D,0,K,C.width,C.height,0,j,M,null));else if(o.isDataTexture)if(he.length>0){ue&&ge&&t.texStorage2D(e.TEXTURE_2D,Ge,K,he[0].width,he[0].height);for(let se=0,He=he.length;se<He;se++)W=he[se],ue?we&&t.texSubImage2D(e.TEXTURE_2D,se,0,0,W.width,W.height,j,M,W.data):t.texImage2D(e.TEXTURE_2D,se,K,W.width,W.height,0,j,M,W.data);o.generateMipmaps=!1}else ue?(ge&&t.texStorage2D(e.TEXTURE_2D,Ge,K,C.width,C.height),we&&Fe(o,C,j,M)):t.texImage2D(e.TEXTURE_2D,0,K,C.width,C.height,0,j,M,C.data);else if(o.isCompressedTexture)if(o.isCompressedArrayTexture){ue&&ge&&t.texStorage3D(e.TEXTURE_2D_ARRAY,Ge,K,he[0].width,he[0].height,C.depth);for(let se=0,He=he.length;se<He;se++)if(W=he[se],o.format!==en)if(j!==null)if(ue){if(we)if(o.layerUpdates.size>0){const qe=dr(W.width,W.height,o.format,o.type);for(const be of o.layerUpdates){const tt=W.data.subarray(be*qe/W.data.BYTES_PER_ELEMENT,(be+1)*qe/W.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,se,0,0,be,W.width,W.height,1,j,tt)}}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,se,0,0,0,W.width,W.height,C.depth,j,W.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,se,K,W.width,W.height,C.depth,0,W.data,0,0);else it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ue?we&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,se,0,0,0,W.width,W.height,C.depth,j,M,W.data):t.texImage3D(e.TEXTURE_2D_ARRAY,se,K,W.width,W.height,C.depth,0,j,M,W.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{ue&&ge&&t.texStorage2D(e.TEXTURE_2D,Ge,K,he[0].width,he[0].height);for(let se=0,He=he.length;se<He;se++)W=he[se],o.format!==en?j!==null?ue?we&&t.compressedTexSubImage2D(e.TEXTURE_2D,se,0,0,W.width,W.height,j,W.data):t.compressedTexImage2D(e.TEXTURE_2D,se,K,W.width,W.height,0,W.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?we&&t.texSubImage2D(e.TEXTURE_2D,se,0,0,W.width,W.height,j,M,W.data):t.texImage2D(e.TEXTURE_2D,se,K,W.width,W.height,0,j,M,W.data)}else if(o.isDataArrayTexture)if(ue){if(ge&&t.texStorage3D(e.TEXTURE_2D_ARRAY,Ge,K,C.width,C.height,C.depth),we)if(o.layerUpdates.size>0){const se=dr(C.width,C.height,o.format,o.type);for(const He of o.layerUpdates){const qe=C.data.subarray(He*se/C.data.BYTES_PER_ELEMENT,(He+1)*se/C.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,He,C.width,C.height,1,j,M,qe)}o.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,C.width,C.height,C.depth,j,M,C.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,K,C.width,C.height,C.depth,0,j,M,C.data);else if(o.isData3DTexture)ue?(ge&&t.texStorage3D(e.TEXTURE_3D,Ge,K,C.width,C.height,C.depth),we&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,C.width,C.height,C.depth,j,M,C.data)):t.texImage3D(e.TEXTURE_3D,0,K,C.width,C.height,C.depth,0,j,M,C.data);else if(o.isFramebufferTexture){if(ge)if(ue)t.texStorage2D(e.TEXTURE_2D,Ge,K,C.width,C.height);else{let se=C.width,He=C.height;for(let qe=0;qe<Ge;qe++)t.texImage2D(e.TEXTURE_2D,qe,K,se,He,0,j,M,null),se>>=1,He>>=1}}else if(o.isHTMLTexture){if("texElementImage2D"in e){const se=e.canvas;if(se.hasAttribute("layoutsubtree")||se.setAttribute("layoutsubtree","true"),C.parentNode!==se){se.appendChild(C),b.add(o),se.onpaint=He=>{const qe=He.changedElements;for(const be of b)qe.includes(be.image)&&(be.needsUpdate=!0)},se.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,C);else{const qe=e.RGBA,be=e.RGBA,tt=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,qe,be,tt,C)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(he.length>0){if(ue&&ge){const se=We(he[0]);t.texStorage2D(e.TEXTURE_2D,Ge,K,se.width,se.height)}for(let se=0,He=he.length;se<He;se++)W=he[se],ue?we&&t.texSubImage2D(e.TEXTURE_2D,se,0,0,j,M,W):t.texImage2D(e.TEXTURE_2D,se,K,j,M,W);o.generateMipmaps=!1}else if(ue){if(ge){const se=We(C);t.texStorage2D(e.TEXTURE_2D,Ge,K,se.width,se.height)}we&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,j,M,C)}else t.texImage2D(e.TEXTURE_2D,0,K,j,M,C);w(o)&&o.mipmapsAutoUpdate===!0&&R(fe),xe.__version=Ee.version,o.onUpdate&&o.onUpdate(o)}_.__version=o.version}function ft(_,o,H){if(o.image.length!==6)return;const fe=Ne(_,o),te=o.source;t.bindTexture(e.TEXTURE_CUBE_MAP,_.__webglTexture,e.TEXTURE0+H);const Ee=i.get(te);if(te.version!==Ee.__version||fe===!0){t.activeTexture(e.TEXTURE0+H);const xe=pt.getPrimaries(pt.workingColorSpace),Q=o.colorSpace===hn?null:pt.getPrimaries(o.colorSpace),C=o.colorSpace===hn||xe===Q?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),t.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,C);const j=o.isCompressedTexture||o.image[0].isCompressedTexture,M=o.image[0]&&o.image[0].isDataTexture,K=[];for(let be=0;be<6;be++)!j&&!M?K[be]=v(o.image[be],!0,s.maxCubemapSize):K[be]=M?o.image[be].image:o.image[be],K[be]=Ie(o,K[be]);const W=K[0],he=a.convert(o.format,o.colorSpace),ue=a.convert(o.type);let ge=d(o.internalFormat,he,ue,o.normalized,o.colorSpace);const we=o.isVideoTexture!==!0,Ge=Ee.__version===void 0||fe===!0,se=te.dataReady;let He=h(o,W);Oe(e.TEXTURE_CUBE_MAP,o);let qe;if(o.isDepthTexture){if(ge=r(o.format===sn,o.type),Ge)if(we)t.texStorage2D(e.TEXTURE_CUBE_MAP,1,ge,W.width,W.height);else for(let be=0;be<6;be++)t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,ge,W.width,W.height,0,he,ue,null)}else if(j){we&&Ge&&t.texStorage2D(e.TEXTURE_CUBE_MAP,He,ge,W.width,W.height);for(let be=0;be<6;be++){qe=K[be].mipmaps;for(let tt=0;tt<qe.length;tt++){const ht=qe[tt];o.format!==en?he!==null?we?se&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+be,tt,0,0,ht.width,ht.height,he,ht.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+be,tt,ge,ht.width,ht.height,0,ht.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):we?se&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+be,tt,0,0,ht.width,ht.height,he,ue,ht.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+be,tt,ge,ht.width,ht.height,0,he,ue,ht.data)}}}else{if(qe=o.mipmaps,we&&Ge){qe.length>0&&He++;const be=We(K[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,He,ge,be.width,be.height)}for(let be=0;be<6;be++)if(M){we?se&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,K[be].width,K[be].height,he,ue,K[be].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,ge,K[be].width,K[be].height,0,he,ue,K[be].data);for(let tt=0;tt<qe.length;tt++){const Lt=qe[tt].image[be].image;we?se&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+be,tt+1,0,0,Lt.width,Lt.height,he,ue,Lt.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+be,tt+1,ge,Lt.width,Lt.height,0,he,ue,Lt.data)}}else{we?se&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,he,ue,K[be]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,ge,he,ue,K[be]);for(let tt=0;tt<qe.length;tt++){const ht=qe[tt];we?se&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+be,tt+1,0,0,he,ue,ht.image[be]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+be,tt+1,ge,he,ue,ht.image[be])}}}w(o)&&o.mipmapsAutoUpdate===!0&&R(e.TEXTURE_CUBE_MAP),Ee.__version=te.version,o.onUpdate&&o.onUpdate(o)}_.__version=o.version}function je(_,o,H,fe,te,Ee){const xe=a.convert(H.format,H.colorSpace),Q=a.convert(H.type),C=d(H.internalFormat,xe,Q,H.normalized,H.colorSpace),j=i.get(o),M=i.get(H);if(M.__renderTarget=o,!j.__hasExternalTextures){const K=Math.max(1,o.width>>Ee),W=Math.max(1,o.height>>Ee);te===e.TEXTURE_3D||te===e.TEXTURE_2D_ARRAY?t.texImage3D(te,Ee,C,K,W,o.depth,0,xe,Q,null):t.texImage2D(te,Ee,C,K,W,0,xe,Q,null)}t.bindFramebuffer(e.FRAMEBUFFER,_),ae(o)?S.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,fe,te,M.__webglTexture,0,Be(o)):(te===e.TEXTURE_2D||te>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,fe,te,M.__webglTexture,Ee),t.bindFramebuffer(e.FRAMEBUFFER,null)}function J(_,o,H){if(e.bindRenderbuffer(e.RENDERBUFFER,_),o.depthBuffer){const fe=o.depthTexture,te=fe&&fe.isDepthTexture?fe.type:null,Ee=r(o.stencilBuffer,te),xe=o.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ae(o)?S.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Be(o),Ee,o.width,o.height):H?e.renderbufferStorageMultisample(e.RENDERBUFFER,Be(o),Ee,o.width,o.height):e.renderbufferStorage(e.RENDERBUFFER,Ee,o.width,o.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,xe,e.RENDERBUFFER,_)}else{const fe=o.textures;for(let te=0;te<fe.length;te++){const Ee=fe[te],xe=a.convert(Ee.format,Ee.colorSpace),Q=a.convert(Ee.type),C=d(Ee.internalFormat,xe,Q,Ee.normalized,Ee.colorSpace);ae(o)?S.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Be(o),C,o.width,o.height):H?e.renderbufferStorageMultisample(e.RENDERBUFFER,Be(o),C,o.width,o.height):e.renderbufferStorage(e.RENDERBUFFER,C,o.width,o.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function re(_,o,H){const fe=o.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(e.FRAMEBUFFER,_),!(o.depthTexture&&o.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const te=i.get(o.depthTexture);te.__renderTarget=o;const Ee=fe?o.depthTexture.image[0]:o.depthTexture.image;(!te.__webglTexture||Ee.width!==o.width||Ee.height!==o.height)&&(Ee.width=o.width,Ee.height=o.height,o.depthTexture.needsUpdate=!0),fe?Y(o.depthTexture,0):x(o.depthTexture,0);const xe=te.__webglTexture,Q=Be(o),C=fe?e.TEXTURE_CUBE_MAP_POSITIVE_X+H:e.TEXTURE_2D,j=o.depthTexture.format===sn?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(o.depthTexture.format===In)ae(o)?S.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,j,C,xe,0,Q):e.framebufferTexture2D(e.FRAMEBUFFER,j,C,xe,0);else if(o.depthTexture.format===sn)ae(o)?S.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,j,C,xe,0,Q):e.framebufferTexture2D(e.FRAMEBUFFER,j,C,xe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function pe(_){const o=i.get(_),H=_.isWebGLCubeRenderTarget===!0;if(o.__boundDepthTexture!==_.depthTexture){const fe=_.depthTexture;if(o.__depthDisposeCallback&&o.__depthDisposeCallback(),fe){const te=()=>{delete o.__boundDepthTexture,delete o.__depthDisposeCallback,fe.removeEventListener("dispose",te)};fe.addEventListener("dispose",te),o.__depthDisposeCallback=te}o.__boundDepthTexture=fe}if(_.depthTexture&&!o.__autoAllocateDepthBuffer)if(H)for(let fe=0;fe<6;fe++)re(o.__webglFramebuffer[fe],_,fe);else _.texture.mipmaps.length>0?re(o.__webglFramebuffer[0],_,0):re(o.__webglFramebuffer,_,0);else if(H){o.__webglDepthbuffer=[];for(let fe=0;fe<6;fe++)if(t.bindFramebuffer(e.FRAMEBUFFER,o.__webglFramebuffer[fe]),o.__webglDepthbuffer[fe]===void 0)o.__webglDepthbuffer[fe]=e.createRenderbuffer(),J(o.__webglDepthbuffer[fe],_,!1);else{const te=_.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Ee=o.__webglDepthbuffer[fe];e.bindRenderbuffer(e.RENDERBUFFER,Ee),e.framebufferRenderbuffer(e.FRAMEBUFFER,te,e.RENDERBUFFER,Ee)}}else if(_.texture.mipmaps.length>0?t.bindFramebuffer(e.FRAMEBUFFER,o.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,o.__webglFramebuffer),o.__webglDepthbuffer===void 0)o.__webglDepthbuffer=e.createRenderbuffer(),J(o.__webglDepthbuffer,_,!1);else{const te=_.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Ee=o.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,Ee),e.framebufferRenderbuffer(e.FRAMEBUFFER,te,e.RENDERBUFFER,Ee)}t.bindFramebuffer(e.FRAMEBUFFER,null)}function Te(_,o,H){const fe=i.get(_);o!==void 0&&je(fe.__webglFramebuffer,_,_.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),H!==void 0&&pe(_)}function Me(_){const o=_.texture,H=i.get(_),fe=i.get(o);_.addEventListener("dispose",q),B(_);const te=_.textures,Ee=_.isWebGLCubeRenderTarget===!0,xe=te.length>1;if(xe||(fe.__webglTexture===void 0&&(fe.__webglTexture=e.createTexture()),fe.__version=o.version,u.memory.textures++),Ee){H.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(o.mipmaps.length>0){H.__webglFramebuffer[Q]=[];for(let C=0;C<o.mipmaps.length;C++)H.__webglFramebuffer[Q][C]=e.createFramebuffer()}else H.__webglFramebuffer[Q]=e.createFramebuffer()}else{if(o.mipmaps.length>0){H.__webglFramebuffer=[];for(let Q=0;Q<o.mipmaps.length;Q++)H.__webglFramebuffer[Q]=e.createFramebuffer()}else H.__webglFramebuffer=e.createFramebuffer();if(xe)for(let Q=0,C=te.length;Q<C;Q++){const j=i.get(te[Q]);j.__webglTexture===void 0&&(j.__webglTexture=e.createTexture(),u.memory.textures++)}if(_.samples>0&&ae(_)===!1){H.__webglMultisampledFramebuffer=e.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let Q=0;Q<te.length;Q++){const C=te[Q];H.__webglColorRenderbuffer[Q]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,H.__webglColorRenderbuffer[Q]);const j=a.convert(C.format,C.colorSpace),M=a.convert(C.type),K=d(C.internalFormat,j,M,C.normalized,C.colorSpace,_.isXRRenderTarget===!0),W=Be(_);e.renderbufferStorageMultisample(e.RENDERBUFFER,W,K,_.width,_.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Q,e.RENDERBUFFER,H.__webglColorRenderbuffer[Q])}e.bindRenderbuffer(e.RENDERBUFFER,null),_.depthBuffer&&(H.__webglDepthRenderbuffer=e.createRenderbuffer(),J(H.__webglDepthRenderbuffer,_,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(Ee){t.bindTexture(e.TEXTURE_CUBE_MAP,fe.__webglTexture),Oe(e.TEXTURE_CUBE_MAP,o);for(let Q=0;Q<6;Q++)if(o.mipmaps.length>0)for(let C=0;C<o.mipmaps.length;C++)je(H.__webglFramebuffer[Q][C],_,o,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,C);else je(H.__webglFramebuffer[Q],_,o,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);w(o)?R(e.TEXTURE_CUBE_MAP):o.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,o.mipmaps.length-1),t.unbindTexture()}else if(xe){for(let Q=0,C=te.length;Q<C;Q++){const j=te[Q],M=i.get(j);let K=e.TEXTURE_2D;(_.isWebGL3DRenderTarget||_.isWebGLArrayRenderTarget)&&(K=_.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(K,M.__webglTexture),Oe(K,j),je(H.__webglFramebuffer,_,j,e.COLOR_ATTACHMENT0+Q,K,0),w(j)&&R(K)}t.unbindTexture()}else{let Q=e.TEXTURE_2D;if((_.isWebGL3DRenderTarget||_.isWebGLArrayRenderTarget)&&(Q=_.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(Q,fe.__webglTexture),Oe(Q,o),o.mipmaps.length>0)for(let C=0;C<o.mipmaps.length;C++)je(H.__webglFramebuffer[C],_,o,e.COLOR_ATTACHMENT0,Q,C);else je(H.__webglFramebuffer,_,o,e.COLOR_ATTACHMENT0,Q,0);w(o)?R(Q):o.mipmaps.length>0&&e.texParameteri(Q,e.TEXTURE_MAX_LEVEL,o.mipmaps.length-1),t.unbindTexture()}_.depthBuffer&&pe(_)}function T(_){const o=_.textures;for(let H=0,fe=o.length;H<fe;H++){const te=o[H];if(w(te)&&te.mipmapsAutoUpdate===!0){const Ee=l(_),xe=i.get(te).__webglTexture;t.bindTexture(Ee,xe),R(Ee),t.unbindTexture()}}}const Ve=[];function _e(_){if(_.samples>0){if(ae(_)===!1){const o=_.textures,H=_.width,fe=_.height;let te=e.COLOR_BUFFER_BIT;const Ee=_.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,xe=i.get(_),Q=o.length>1;if(Q)for(let j=0;j<o.length;j++)t.bindFramebuffer(e.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+j,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,xe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+j,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),_.texture.mipmaps.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,xe.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let j=0;j<o.length;j++){if(_.resolveDepthBuffer&&(_.depthBuffer&&(te|=e.DEPTH_BUFFER_BIT),_.stencilBuffer&&_.resolveStencilBuffer&&(te|=e.STENCIL_BUFFER_BIT)),Q){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,xe.__webglColorRenderbuffer[j]);const M=i.get(o[j]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,M,0)}e.blitFramebuffer(0,0,H,fe,0,0,H,fe,te,e.NEAREST),I===!0&&(Ve.length=0,Ve.push(e.COLOR_ATTACHMENT0+j),_.depthBuffer&&_.storeMultisampledDepthBuffer===!1&&Ve.push(Ee),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ve))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),Q)for(let j=0;j<o.length;j++){t.bindFramebuffer(e.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+j,e.RENDERBUFFER,xe.__webglColorRenderbuffer[j]);const M=i.get(o[j]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,xe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+j,e.TEXTURE_2D,M,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(_.depthBuffer&&_.storeMultisampledDepthBuffer===!1&&I){const o=_.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[o])}}}function Be(_){return Math.min(s.maxSamples,_.samples)}function ae(_){const o=i.get(_);return _.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&o.__useRenderToTexture!==!1}function Xe(_){const o=u.render.frame;L.get(_)!==o&&(L.set(_,o),_.update())}function Ie(_,o){const H=_.colorSpace,fe=_.format,te=_.type;return _.isCompressedTexture===!0||_.isVideoTexture===!0||H!==la&&H!==hn&&(pt.getTransfer(H)===st?(fe!==en||te!==Wt)&&it("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ct("WebGLTextures: Unsupported texture color space:",H)),o}function We(_){return typeof HTMLImageElement<"u"&&_ instanceof HTMLImageElement?(m.width=_.naturalWidth||_.width,m.height=_.naturalHeight||_.height):typeof VideoFrame<"u"&&_ instanceof VideoFrame?(m.width=_.displayWidth,m.height=_.displayHeight):(m.width=_.width,m.height=_.height),m}this.allocateTextureUnit=me,this.resetTextureUnits=le,this.getTextureUnits=Z,this.setTextureUnits=de,this.setTexture2D=x,this.setTexture2DArray=F,this.setTexture3D=G,this.setTextureCube=Y,this.rebindTextures=Te,this.setupRenderTarget=Me,this.updateRenderTargetMipmap=T,this.updateMultisampleRenderTarget=_e,this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=je,this.useMultisampledRTT=ae,this.dispose=ie}function Zd(e,n){function t(i,s=hn){let a;const u=pt.getTransfer(s);if(i===Wt)return e.UNSIGNED_BYTE;if(i===Yr)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Kr)return e.UNSIGNED_SHORT_5_5_5_1;if(i===bo)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Co)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===Po)return e.BYTE;if(i===Lo)return e.SHORT;if(i===qn)return e.UNSIGNED_SHORT;if(i===Jr)return e.INT;if(i===ln)return e.UNSIGNED_INT;if(i===jt)return e.FLOAT;if(i===Qt)return e.HALF_FLOAT;if(i===wo)return e.ALPHA;if(i===Do)return e.RGB;if(i===en)return e.RGBA;if(i===In)return e.DEPTH_COMPONENT;if(i===sn)return e.DEPTH_STENCIL;if(i===Uo)return e.RED;if(i===qr)return e.RED_INTEGER;if(i===vn)return e.RG;if(i===Xr)return e.RG_INTEGER;if(i===zr)return e.RGBA_INTEGER;if(i===ei||i===ti||i===ni||i===ii)if(u===st)if(a=n.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===ei)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ti)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ni)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ii)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=n.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===ei)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ti)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ni)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ii)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===yi||i===Oi||i===Fi||i===Bi)if(a=n.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===yi)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Oi)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Fi)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Bi)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Gi||i===Hi||i===Vi||i===ki||i===Wi||i===hi||i===zi)if(a=n.get("WEBGL_compressed_texture_etc"),a!==null){if(i===Gi||i===Hi)return u===st?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===Vi)return u===st?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===ki)return a.COMPRESSED_R11_EAC;if(i===Wi)return a.COMPRESSED_SIGNED_R11_EAC;if(i===hi)return a.COMPRESSED_RG11_EAC;if(i===zi)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Xi||i===qi||i===Yi||i===Ki||i===$i||i===Zi||i===Qi||i===Ji||i===ji||i===er||i===tr||i===nr||i===ir||i===rr)if(a=n.get("WEBGL_compressed_texture_astc"),a!==null){if(i===Xi)return u===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===qi)return u===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Yi)return u===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ki)return u===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===$i)return u===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Zi)return u===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Qi)return u===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ji)return u===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ji)return u===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===er)return u===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===tr)return u===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===nr)return u===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ir)return u===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===rr)return u===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ar||i===or||i===sr)if(a=n.get("EXT_texture_compression_bptc"),a!==null){if(i===ar)return u===st?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===or)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===sr)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===lr||i===cr||i===mi||i===fr)if(a=n.get("EXT_texture_compression_rgtc"),a!==null){if(i===lr)return a.COMPRESSED_RED_RGTC1_EXT;if(i===cr)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===mi)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===fr)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Sn?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:t}}const Qd=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Jd=`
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

}`;class jd{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t){if(this.texture===null){const i=new Qr(n.texture);(n.depthNear!==t.depthNear||n.depthFar!==t.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=i}}getMesh(n){if(this.texture!==null&&this.mesh===null){const t=n.cameras[0].viewport,i=new gn({vertexShader:Qd,fragmentShader:Jd,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ft(new Mi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class eu extends so{constructor(n,t){super();const i=this;let s=null,a=1,u=null,S="local-floor",I=1,m=null,L=null,b=null,g=null,E=null,A=null;const N=typeof XRWebGLBinding<"u",p=new jd,f={},v=t.getContextAttributes();let w=null,R=null;const l=[],d=[],r=new Rt;let h=null,B=null;const P=new kn;P.viewport=new Pt;const y=new kn;y.viewport=new Pt;const q=[P,y],ne=new lo;let U=null,ie=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let x=l[O];return x===void 0&&(x=new jn,l[O]=x),x.getTargetRaySpace()},this.getControllerGrip=function(O){let x=l[O];return x===void 0&&(x=new jn,l[O]=x),x.getGripSpace()},this.getHand=function(O){let x=l[O];return x===void 0&&(x=new jn,l[O]=x),x.getHandSpace()};function ee(O){const x=d.indexOf(O.inputSource);if(x===-1)return;const F=l[x];F!==void 0&&(F.update(O.inputSource,O.frame,m||u),F.dispatchEvent({type:O.type,data:O.inputSource}))}function $(){s.removeEventListener("select",ee),s.removeEventListener("selectstart",ee),s.removeEventListener("selectend",ee),s.removeEventListener("squeeze",ee),s.removeEventListener("squeezestart",ee),s.removeEventListener("squeezeend",ee),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",oe);for(let O=0;O<l.length;O++){const x=d[O];x!==null&&(d[O]=null,l[O].disconnect(x))}U=null,ie=null,p.reset();for(const O in f)delete f[O];if(n.setRenderTarget(w),E=null,g=null,b=null,s=null,R=null,me.stop(),i.isPresenting=!1,n.setPixelRatio(h),n.setSize(r.width,r.height,!1),B!==null){const O=B.camera;O.fov=B.fov,O.zoom=B.zoom,O.updateProjectionMatrix(),B=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){a=O,i.isPresenting===!0&&it("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){S=O,i.isPresenting===!0&&it("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||u},this.setReferenceSpace=function(O){m=O},this.getBaseLayer=function(){return g!==null?g:E},this.getBinding=function(){return b===null&&N&&(b=new XRWebGLBinding(s,t)),b},this.getFrame=function(){return A},this.getSession=function(){return s},this.setSession=async function(O){if(s=O,s!==null){if(w=n.getRenderTarget(),s.addEventListener("select",ee),s.addEventListener("selectstart",ee),s.addEventListener("selectend",ee),s.addEventListener("squeeze",ee),s.addEventListener("squeezestart",ee),s.addEventListener("squeezeend",ee),s.addEventListener("end",$),s.addEventListener("inputsourceschange",oe),v.xrCompatible!==!0&&await t.makeXRCompatible(),h=n.getPixelRatio(),n.getSize(r),N&&"createProjectionLayer"in XRWebGLBinding.prototype){let F=null,G=null,Y=null;v.depth&&(Y=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,F=v.stencil?sn:In,G=v.stencil?Sn:ln);const ce={colorFormat:t.RGBA8,depthFormat:Y,scaleFactor:a};b=this.getBinding(),g=b.createProjectionLayer(ce),s.updateRenderState({layers:[g]}),n.setPixelRatio(1),n.setSize(g.textureWidth,g.textureHeight,!1),R=new zt(g.textureWidth,g.textureHeight,{format:en,type:Wt,depthTexture:new Un(g.textureWidth,g.textureHeight,G,void 0,void 0,void 0,void 0,void 0,void 0,F),stencilBuffer:v.stencil,colorSpace:n.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}else{const F={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:a};E=new XRWebGLLayer(s,t,F),s.updateRenderState({baseLayer:E}),n.setPixelRatio(1),n.setSize(E.framebufferWidth,E.framebufferHeight,!1),R=new zt(E.framebufferWidth,E.framebufferHeight,{format:en,type:Wt,colorSpace:n.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:E.ignoreDepthValues===!1,resolveStencilBuffer:E.ignoreDepthValues===!1,storeMultisampledDepthBuffer:E.ignoreDepthValues===!1,storeMultisampledStencilBuffer:E.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(I),m=null,u=await s.requestReferenceSpace(S),me.setContext(s),me.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function oe(O){for(let x=0;x<O.removed.length;x++){const F=O.removed[x],G=d.indexOf(F);G>=0&&(d[G]=null,l[G].disconnect(F))}for(let x=0;x<O.added.length;x++){const F=O.added[x];let G=d.indexOf(F);if(G===-1){for(let ce=0;ce<l.length;ce++)if(ce>=d.length){d.push(F),G=ce;break}else if(d[ce]===null){d[ce]=F,G=ce;break}if(G===-1)break}const Y=l[G];Y&&Y.connect(F)}}function X(O,x){x===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(x.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(s===null)return;let x=O.near,F=O.far;p.texture!==null&&(p.depthNear>0&&(x=p.depthNear),p.depthFar>0&&(F=p.depthFar)),ne.near=y.near=P.near=x,ne.far=y.far=P.far=F,(U!==ne.near||ie!==ne.far)&&(s.updateRenderState({depthNear:ne.near,depthFar:ne.far}),U=ne.near,ie=ne.far),ne.layers.mask=O.layers.mask|6,P.layers.mask=ne.layers.mask&-5,y.layers.mask=ne.layers.mask&-3;const G=O.parent,Y=ne.cameras;X(ne,G);for(let ce=0;ce<Y.length;ce++)X(Y[ce],G);ne.projectionMatrix.copy(P.projectionMatrix),ne.projectionMatrixInverse.copy(P.projectionMatrixInverse),B===null&&O.isPerspectiveCamera&&(B={camera:O,fov:O.fov,zoom:O.zoom}),le(O,ne,G)};function le(O,x,F){F===null?O.matrix.copy(x.matrixWorld):(O.matrix.copy(F.matrixWorld),O.matrix.invert(),O.matrix.multiply(x.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(x.projectionMatrix),O.projectionMatrixInverse.copy(x.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=co*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return ne},this.getFoveation=function(){if(!(g===null&&E===null))return I},this.setFoveation=function(O){I=O,g!==null&&(g.fixedFoveation=O),E!==null&&E.fixedFoveation!==void 0&&(E.fixedFoveation=O)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(ne)},this.getCameraTexture=function(O){return f[O]};let Z=null;function de(O,x){if(L=x.getViewerPose(m||u),A=x,L!==null){const F=L.views;E!==null&&(n.setRenderTargetFramebuffer(R,E.framebuffer),n.setRenderTarget(R));let G=!1;F.length!==ne.cameras.length&&(ne.cameras.length=0,G=!0);for(let Se=0;Se<F.length;Se++){const Oe=F[Se];let Ne=null;if(E!==null)Ne=E.getViewport(Oe);else{const Fe=b.getViewSubImage(g,Oe);Ne=Fe.viewport,Se===0&&(n.setRenderTargetTextures(R,Fe.colorTexture,Fe.depthStencilTexture),n.setRenderTarget(R))}let ke=q[Se];ke===void 0&&(ke=new kn,ke.layers.enable(Se),ke.viewport=new Pt,q[Se]=ke),ke.matrix.fromArray(Oe.transform.matrix),ke.matrix.decompose(ke.position,ke.quaternion,ke.scale),ke.projectionMatrix.fromArray(Oe.projectionMatrix),ke.projectionMatrixInverse.copy(ke.projectionMatrix).invert(),ke.viewport.set(Ne.x,Ne.y,Ne.width,Ne.height),Se===0&&(ne.matrix.copy(ke.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale)),G===!0&&ne.cameras.push(ke)}const Y=s.enabledFeatures;if(Y&&Y.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&N){b=i.getBinding();const Se=b.getDepthInformation(F[0]);Se&&Se.isValid&&Se.texture&&p.init(Se,s.renderState)}if(Y&&Y.includes("camera-access")&&N){n.state.unbindTexture(),b=i.getBinding();for(let Se=0;Se<F.length;Se++){const Oe=F[Se].camera;if(Oe){let Ne=f[Oe];Ne||(Ne=new Qr,f[Oe]=Ne);const ke=b.getCameraImage(Oe);Ne.sourceTexture=ke}}}}for(let F=0;F<l.length;F++){const G=d[F],Y=l[F];G!==null&&Y!==void 0&&Y.update(G,x,m||u)}Z&&Z(O,x),x.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:x}),A=null}const me=new da;me.setAnimationLoop(de),this.setAnimationLoop=function(O){Z=O},this.dispose=function(){}}}const tu=new yt,Ma=new Je;Ma.set(-1,0,0,0,1,0,0,0,1);function nu(e,n){function t(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function i(p,f){f.color.getRGB(p.fogColor.value,$r(e)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function s(p,f,v,w,R){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?a(p,f):f.isMeshLambertMaterial?(a(p,f),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(a(p,f),b(p,f)):f.isMeshPhongMaterial?(a(p,f),L(p,f),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(a(p,f),g(p,f),f.isMeshPhysicalMaterial&&E(p,f,R)):f.isMeshMatcapMaterial?(a(p,f),A(p,f)):f.isMeshDepthMaterial?a(p,f):f.isMeshDistanceMaterial?(a(p,f),N(p,f)):f.isMeshNormalMaterial?a(p,f):f.isLineBasicMaterial?(u(p,f),f.isLineDashedMaterial&&S(p,f)):f.isPointsMaterial?I(p,f,v,w):f.isSpriteMaterial?m(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function a(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,t(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===wt&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,t(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===wt&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,t(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,t(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);const v=n.get(f),w=v.envMap,R=v.envMapRotation;w&&(p.envMap.value=w,p.envMapRotation.value.setFromMatrix4(tu.makeRotationFromEuler(R)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Ma),p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,p.aoMapTransform))}function u(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform))}function S(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function I(p,f,v,w){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*v,p.scale.value=w*.5,f.map&&(p.map.value=f.map,t(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function m(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function L(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function b(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function g(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function E(p,f,v){p.ior.value=f.ior,f.diffuseRoughness>0&&(p.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===wt&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.retroreflectivity>0&&(p.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,p.specularIntensityMapTransform))}function A(p,f){f.matcap&&(p.matcap.value=f.matcap)}function N(p,f){const v=n.get(f).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function iu(e,n,t,i){let s={},a={};function u(v,w){const R=w.program;i.uniformBlockBinding(v,R,s[v.id])}function S(v,w){let R=s[v.id];R===void 0&&(A(v),R=I(v),s[v.id]=R,v.addEventListener("dispose",p));const l=w.program;i.updateUBOMapping(v,l);const d=n.render.frame;a[v.id]!==d&&(m(v),a[v.id]=d)}function I(v){const w=e.createBuffer(),R=v.__size,l=v.usage;return e.bindBuffer(e.UNIFORM_BUFFER,w),e.bufferData(e.UNIFORM_BUFFER,R,l),e.bindBuffer(e.UNIFORM_BUFFER,null),w}function m(v){const w=s[v.id],R=v.uniforms,l=v.__cache;e.bindBuffer(e.UNIFORM_BUFFER,w);for(let d=0,r=R.length;d<r;d++){const h=R[d];if(Array.isArray(h))for(let B=0,P=h.length;B<P;B++)L(h[B],d,B,l);else L(h,d,0,l)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function L(v,w,R,l){if(g(v,w,R,l)===!0){const d=v.__offset,r=v.value;if(Array.isArray(r)){let h=0;for(let B=0;B<r.length;B++){const P=r[B],y=N(P,!0);b(P,v.__data,h),h+=y.storage/Float32Array.BYTES_PER_ELEMENT}}else b(r,v.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,d,v.__data)}}function b(v,w,R){typeof v=="number"||typeof v=="boolean"?w[R]=v:v.isMatrix3?(w[R]=v.elements[0],w[R+1]=v.elements[1],w[R+2]=v.elements[2],w[R+3]=0,w[R+4]=v.elements[3],w[R+5]=v.elements[4],w[R+6]=v.elements[5],w[R+7]=0,w[R+8]=v.elements[6],w[R+9]=v.elements[7],w[R+10]=v.elements[8],w[R+11]=0):ArrayBuffer.isView(v)?w.set(v.subarray(0,w.length-R),R):v.toArray(w,R)}function g(v,w,R,l){const d=v.value,r=w+"_"+R;if(Array.isArray(d)){l[r]===void 0&&(l[r]=[]);const h=l[r];let B=!1;for(let P=0;P<d.length;P++)E(d[P],h,P)===!0&&(B=!0);return B}return E(d,l,r)}function E(v,w,R){if(w[R]===void 0)return typeof v=="number"||typeof v=="boolean"?w[R]=v:ArrayBuffer.isView(v)?w[R]=v.slice():w[R]=v.clone(),!0;{const l=w[R];if(typeof v=="number"||typeof v=="boolean"){if(l!==v)return w[R]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(l.equals(v)===!1)return l.copy(v),!0}}return!1}function A(v){const w=v.uniforms;let R=0;const l=16;for(let r=0,h=w.length;r<h;r++){const B=Array.isArray(w[r])?w[r]:[w[r]];for(let P=0,y=B.length;P<y;P++){const q=B[P],ne=Array.isArray(q.value)?q.value:[q.value],U=Array.isArray(w[r])||Array.isArray(q.value);let ie=R;for(let $=0,oe=ne.length;$<oe;$++){const X=ne[$],le=N(X,U),Z=R%l,de=Z%le.boundary,me=Z+de;R+=de,me!==0&&l-me<le.storage&&(R+=l-me),$===0&&(ie=R),R+=le.storage}const ee=q.type==="int"?Int32Array:q.type==="uint"?Uint32Array:Float32Array;q.__data=new ee((R-ie)/Float32Array.BYTES_PER_ELEMENT),q.__offset=ie}}const d=R%l;return d>0&&(R+=l-d),v.__size=R,v.__cache={},this}function N(v,w){const R={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(R.boundary=4,R.storage=4):v.isVector2?(R.boundary=8,R.storage=8):v.isVector3||v.isColor?(R.boundary=16,R.storage=12):v.isVector4?(R.boundary=16,R.storage=16):v.isMatrix3?(R.boundary=16,R.storage=48):v.isMatrix4?(R.boundary=16,R.storage=64):v.isTexture?it("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(R.boundary=16,R.storage=v.byteLength):it("WebGLRenderer: Unsupported uniform value type.",v),w===!0&&(R.boundary=16,R.storage=Math.ceil(R.storage/16)*16),R}function p(v){const w=v.target;w.removeEventListener("dispose",p),e.deleteBuffer(s[w.id]),delete s[w.id],delete a[w.id]}function f(){for(const v in s)e.deleteBuffer(s[v]);s={},a={}}return{bind:u,update:S,dispose:f}}const ru=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ht=null;function au(){return Ht===null&&(Ht=new fo(ru,16,16,vn,Qt),Ht.name="DFG_LUT",Ht.minFilter=Ot,Ht.magFilter=Ot,Ht.wrapS=fi,Ht.wrapT=fi,Ht.generateMipmaps=!1,Ht.needsUpdate=!0),Ht}class ou{constructor(n={}){const{canvas:t=Ca(),context:i=null,depth:s=!0,stencil:a=!1,alpha:u=!1,antialias:S=!1,premultipliedAlpha:I=!0,preserveDrawingBuffer:m=!1,powerPreference:L="default",failIfMajorPerformanceCaveat:b=!1,reversedDepthBuffer:g=!1,outputBufferType:E=Wt}=n;this.isWebGLRenderer=!0;let A;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");A=i.getContextAttributes().alpha}else A=u;const N=E,p=new Set([zr,Xr,qr]),f=new Set([Wt,ln,qn,Sn,Yr,Kr]),v=new Uint32Array(4),w=new Int32Array(4),R={textures:[],min:[],max:[],resolution:[]};let l=null,d=null;const r=[],h=[];let B=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$t,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const P=this;let y=!1,q=null,ne=null,U=null,ie=null;this._outputColorSpace=vi;let ee=0,$=0,oe=null,X=-1,le=null;const Z=new Pt,de=new Pt;let me=null;const O=new lt(0);let x=0,F=t.width,G=t.height,Y=1,ce=null,ve=null;const Se=new Pt(0,0,F,G),Oe=new Pt(0,0,F,G);let Ne=!1;const ke=new Gr,Fe=new La;let ze=!1,ft=!1;const je=new yt,J=new Ye,re=new Pt,pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Te=!1;function Me(){return oe===null?Y:1}let T=i;function Ve(c,D){return t.getContext(c,D)}let _e,Be,ae,Xe,Ie,We,_,o,H,fe,te,Ee,xe,Q,C,j,M,K,W,he,ue,ge,we;try{const c={alpha:!0,depth:s,stencil:a,antialias:S,premultipliedAlpha:I,preserveDrawingBuffer:m,powerPreference:L,failIfMajorPerformanceCaveat:b};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Pa}`),t.addEventListener("webglcontextlost",He,!1),t.addEventListener("webglcontextrestored",qe,!1),t.addEventListener("webglcontextcreationerror",be,!1),T===null){const D="webgl2";if(T=Ve(D,c),T===null)throw Ve(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ge()}catch(c){throw t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",be,!1),ct("WebGLRenderer: "+c.message),c}function Ge(){_e=new cf(T),_e.init(),ue=new Zd(T,_e),Be=new Qc(T,_e,n,ue),ae=new Kd(T,_e),Be.reversedDepthBuffer&&g&&ae.buffers.depth.setReversed(!0),ne=T.createFramebuffer(),U=T.createFramebuffer(),ie=T.createFramebuffer(),Xe=new uf(T),Ie=new Nd,We=new $d(T,_e,ae,Ie,Be,ue,Xe),_=new lf(P),o=new ps(T),ge=new $c(T,o),H=new ff(T,o,Xe,ge),fe=new hf(T,H,o,ge,Xe),K=new pf(T,Be,We),C=new Jc(Ie),te=new Id(P,_,_e,Be,ge,C),Ee=new nu(P,Ie),xe=new Od,Q=new kd(_e),M=new Kc(P,_,ae,fe,A,I),j=new Yd(P,fe,Be),we=new iu(T,Xe,Be,ae),W=new Zc(T,_e,Xe),he=new df(T,_e,Xe),Xe.programs=te.programs,P.capabilities=Be,P.extensions=_e,P.properties=Ie,P.renderLists=xe,P.shadowMap=j,P.state=ae,P.info=Xe}N!==Wt&&(B=new _f(N,t.width,t.height,S,s,a));const se=new eu(P,T);this.xr=se,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){const c=_e.get("WEBGL_lose_context");c&&c.loseContext()},this.forceContextRestore=function(){const c=_e.get("WEBGL_lose_context");c&&c.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(c){c!==void 0&&(Y=c,this.setSize(F,G,!1))},this.getSize=function(c){return c.set(F,G)},this.setSize=function(c,D,z=!0){if(se.isPresenting){it("WebGLRenderer: Can't change size while VR device is presenting.");return}F=c,G=D,t.width=Math.floor(c*Y),t.height=Math.floor(D*Y),z===!0&&(t.style.width=c+"px",t.style.height=D+"px"),B!==null&&B.setSize(t.width,t.height),this.setViewport(0,0,c,D)},this.getDrawingBufferSize=function(c){return c.set(F*Y,G*Y).floor()},this.setDrawingBufferSize=function(c,D,z){F=c,G=D,Y=z,t.width=Math.floor(c*z),t.height=Math.floor(D*z),this.setViewport(0,0,c,D)},this.setEffects=function(c){if(N===Wt){ct("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(c){for(let D=0;D<c.length;D++)if(c[D].isOutputPass===!0){it("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(c||[])},this.getCurrentViewport=function(c){return c.copy(Z)},this.getViewport=function(c){return c.copy(Se)},this.setViewport=function(c,D,z,V){c.isVector4?Se.set(c.x,c.y,c.z,c.w):Se.set(c,D,z,V),ae.viewport(Z.copy(Se).multiplyScalar(Me()).round())},this.getScissor=function(c){return c.copy(Oe)},this.setScissor=function(c,D,z,V){c.isVector4?Oe.set(c.x,c.y,c.z,c.w):Oe.set(c,D,z,V),ae.scissor(de.copy(Oe).multiplyScalar(Me()).round())},this.getScissorTest=function(){return Ne},this.setScissorTest=function(c){ae.setScissorTest(Ne=c)},this.setOpaqueSort=function(c){ce=c},this.setTransparentSort=function(c){ve=c},this.getClearColor=function(c){return c.copy(M.getClearColor())},this.setClearColor=function(){M.setClearColor(...arguments)},this.getClearAlpha=function(){return M.getClearAlpha()},this.setClearAlpha=function(){M.setClearAlpha(...arguments)},this.clear=function(c=!0,D=!0,z=!0){let V=0;if(c){let k=!1;if(oe!==null){const Re=oe.texture.format;k=p.has(Re)}if(k){const Re=oe.texture.type,Le=f.has(Re),Ae=M.getClearColor(),Pe=M.getClearAlpha(),ye=Ae.r,Ke=Ae.g,Ze=Ae.b;Le?(v[0]=ye,v[1]=Ke,v[2]=Ze,v[3]=Pe,T.clearBufferuiv(T.COLOR,0,v)):(w[0]=ye,w[1]=Ke,w[2]=Ze,w[3]=Pe,T.clearBufferiv(T.COLOR,0,w))}else V|=T.COLOR_BUFFER_BIT}D&&(V|=T.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),z&&(V|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&T.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(c){c.setRenderer(this),q=c},this.dispose=function(){t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",be,!1),M.dispose(),xe.dispose(),Q.dispose(),We.dispose(),Ie.dispose(),_.dispose(),fe.dispose(),H.dispose(),ge.dispose(),we.dispose(),te.dispose(),se.dispose(),se.removeEventListener("sessionstart",fn),se.removeEventListener("sessionend",dn),Bt.stop()};function He(c){c.preventDefault(),Ci("WebGLRenderer: Context Lost."),y=!0}function qe(){Ci("WebGLRenderer: Context Restored."),y=!1;const c=Xe.autoReset,D=j.enabled,z=j.autoUpdate,V=j.needsUpdate,k=j.type;Ge(),Xe.autoReset=c,j.enabled=D,j.autoUpdate=z,j.needsUpdate=V,j.type=k}function be(c){ct("WebGLRenderer: A WebGL context could not be created. Reason: ",c.statusMessage)}function tt(c){const D=c.target;D.removeEventListener("dispose",tt),ht(D)}function ht(c){Lt(c),Ie.remove(c)}function Lt(c){const D=Ie.get(c).programs;D!==void 0&&(D.forEach(function(z){te.releaseProgram(z)}),c.isShaderMaterial&&te.releaseShaderCache(c))}this.renderBufferDirect=function(c,D,z,V,k,Re){D===null&&(D=pe);const Le=k.isMesh&&k.matrixWorld.determinantAffine()<0,Ae=Aa(c,D,z,V,k);ae.setMaterial(V,Le);let Pe=z.index,ye=1;if(V.wireframe===!0){if(Pe=H.getWireframeAttribute(z),Pe===void 0)return;ye=2}const Ke=z.drawRange,Ze=z.attributes.position;let De=Ke.start*ye,Qe=(Ke.start+Ke.count)*ye;Re!==null&&(De=Math.max(De,Re.start*ye),Qe=Math.min(Qe,(Re.start+Re.count)*ye)),Pe!==null?(De=Math.max(De,0),Qe=Math.min(Qe,Pe.count)):Ze!=null&&(De=Math.max(De,0),Qe=Math.min(Qe,Ze.count));const mt=Qe-De;if(mt<0||mt===1/0)return;ge.setup(k,V,Ae,z,Pe);let ot,at=W;if(Pe!==null&&(ot=o.get(Pe),at=he,at.setIndex(ot)),k.isMesh)V.wireframe===!0?(ae.setLineWidth(V.wireframeLinewidth*Me()),at.setMode(T.LINES)):at.setMode(T.TRIANGLES);else if(k.isLine){let Tt=V.linewidth;Tt===void 0&&(Tt=1),ae.setLineWidth(Tt*Me()),k.isLineSegments?at.setMode(T.LINES):k.isLineLoop?at.setMode(T.LINE_LOOP):at.setMode(T.LINE_STRIP)}else k.isPoints?at.setMode(T.POINTS):k.isSprite&&at.setMode(T.TRIANGLES);if(k.isBatchedMesh)if(_e.get("WEBGL_multi_draw"))at.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const Tt=k._multiDrawStarts,Ue=k._multiDrawCounts,bt=k._multiDrawCount,nt=Pe?o.get(Pe).bytesPerElement:1,tn=Ie.get(V).currentProgram.getUniforms();for(let At=0;At<bt;At++)tn.setValue(T,"_gl_DrawID",At),at.render(Tt[At]/nt,Ue[At])}else if(k.isInstancedMesh)at.renderInstances(De,mt,k.count);else if(z.isInstancedBufferGeometry){const Tt=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,Ue=Math.min(z.instanceCount,Tt);at.renderInstances(De,mt,Ue)}else at.render(De,mt)};function xn(c,D,z,V){q!==null&&c.isNodeMaterial&&q.setObject(V,c),ze===!0&&C.setState(c,z,!1),c.transparent===!0&&c.side===Kt&&c.forceSinglePass===!1?(c.side=wt,c.needsUpdate=!0,An(c,D,V),c.side=Dn,c.needsUpdate=!0,An(c,D,V),c.side=Kt):An(c,D,V)}this.compile=function(c,D,z=null){z===null&&(z=c),q!==null&&q.renderStart(c,D,z),d=Q.get(z),d.init(D),h.push(d),z.traverseVisible(function(k){k.isLight&&k.layers.test(D.layers)&&(d.pushLight(k),k.castShadow&&d.pushShadow(k))}),c!==z&&c.traverseVisible(function(k){k.isLight&&k.layers.test(D.layers)&&(d.pushLight(k),k.castShadow&&d.pushShadow(k))}),d.setupLights(),q!==null&&q.updateLights(d.state.lightsArray),ft=this.localClippingEnabled,ze=C.init(this.clippingPlanes,ft),ze===!0&&C.setGlobalState(this.clippingPlanes,D),q!==null&&j.render(d.state.shadowsArray,z,D);const V=new Set;return c.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const Re=k.material;if(Re)if(Array.isArray(Re))for(let Le=0;Le<Re.length;Le++){const Ae=Re[Le];xn(Ae,z,D,k),V.add(Ae)}else xn(Re,z,D,k),V.add(Re)}),d=h.pop(),q!==null&&q.renderEnd(),V},this.compileAsync=function(c,D,z=null){const V=this.compile(c,D,z);return new Promise(k=>{function Re(){if(V.forEach(function(Le){const Pe=Ie.get(Le).currentProgram;(Pe===void 0||Pe.isReady())&&V.delete(Le)}),V.size===0){k(c);return}setTimeout(Re,10)}_e.get("KHR_parallel_shader_compile")!==null?Re():setTimeout(Re,10)})};let cn=null;function Qn(c){cn&&cn(c)}function fn(){Bt.stop()}function dn(){Bt.start()}const Bt=new da;Bt.setAnimationLoop(Qn),typeof self<"u"&&Bt.setContext(self),this.setAnimationLoop=function(c){cn=c,se.setAnimationLoop(c),c===null?Bt.stop():Bt.start()},se.addEventListener("sessionstart",fn),se.addEventListener("sessionend",dn),this.render=function(c,D){if(D!==void 0&&D.isCamera!==!0){ct("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;q!==null&&q.renderStart(c,D);const z=se.enabled===!0&&se.isPresenting===!0,V=B!==null&&(oe===null||z)&&B.begin(P,oe);if(c.matrixWorldAutoUpdate===!0&&c.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(B===null||B.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(D),D=se.getCamera()),c.isScene===!0&&c.onBeforeRender(P,c,D,oe),d=Q.get(c,h.length),d.init(D),d.state.textureUnits=We.getTextureUnits(),h.push(d),je.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?Fe.setFromArrayCamera(D):ke.setFromProjectionMatrix(je,Pi,D.reversedDepth),ft=this.localClippingEnabled,ze=C.init(this.clippingPlanes,ft),l=xe.get(c,r.length),l.init(),r.push(l),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){const Le=P.xr.getDepthSensingMesh();Le!==null&&un(Le,D,-1/0,P.sortObjects)}un(c,D,0,P.sortObjects),l.finish(),q!==null&&q.updateLights(d.state.lightsArray),P.sortObjects===!0&&l.sort(ce,ve),Te=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,Te&&M.addToRenderList(l,c),this.info.autoReset===!0&&this.info.reset(),ze===!0&&C.beginShadows();const k=d.state.shadowsArray;if(j.render(k,c,D),ze===!0&&C.endShadows(),(V&&B.hasRenderPass())===!1){const Le=l.opaque,Ae=l.transmissive;if(d.setupLights(),D.isArrayCamera){const Pe=D.cameras;if(Ae.length>0)for(let ye=0,Ke=Pe.length;ye<Ke;ye++){const Ze=Pe[ye];Gt(Le,Ae,c,Ze)}Te&&M.render(c);for(let ye=0,Ke=Pe.length;ye<Ke;ye++){const Ze=Pe[ye];Xt(l,c,Ze,Ze.viewport)}}else Ae.length>0&&Gt(Le,Ae,c,D),Te&&M.render(c),Xt(l,c,D)}oe!==null&&$===0&&(We.updateMultisampleRenderTarget(oe),We.updateRenderTargetMipmap(oe)),V&&B.end(P),c.isScene===!0&&c.onAfterRender(P,c,D),ge.resetDefaultState(),X=-1,le=null,h.pop(),h.length>0?(d=h[h.length-1],We.setTextureUnits(d.state.textureUnits),ze===!0&&C.setGlobalState(P.clippingPlanes,d.state.camera)):d=null,r.pop(),r.length>0?l=r[r.length-1]:l=null,q!==null&&q.renderEnd()};function un(c,D,z,V){if(c.visible===!1)return;if(c.layers.test(D.layers)){if(c.isGroup)z=c.renderOrder;else if(c.isLOD)c.autoUpdate===!0&&c.update(D);else if(c.isLight)d.pushLight(c),c.castShadow&&d.pushShadow(c);else if(c.isSprite){const Le=D.isArrayCamera?Fe:ke;if(!c.frustumCulled||c.intersectsFrustum(Le)){V&&re.setFromMatrixPosition(c.matrixWorld).applyMatrix4(je);const Ae=fe.update(c),Pe=c.material;Pe.visible&&l.push(c,Ae,Pe,z,re.z,null,D)}}else if(c.isMesh||c.isLine||c.isPoints){const Le=D.isArrayCamera?Fe:ke;if(!c.frustumCulled||c.intersectsFrustum(Le)){const Ae=fe.update(c),Pe=c.material;if(V&&(c.boundingSphere!==void 0?(c.boundingSphere===null&&c.computeBoundingSphere(),re.copy(c.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),re.copy(Ae.boundingSphere.center)),re.applyMatrix4(c.matrixWorld).applyMatrix4(je)),Array.isArray(Pe)){const ye=Ae.groups;for(let Ke=0,Ze=ye.length;Ke<Ze;Ke++){const De=ye[Ke],Qe=Pe[De.materialIndex];Qe&&Qe.visible&&l.push(c,Ae,Qe,z,re.z,De,D)}}else Pe.visible&&l.push(c,Ae,Pe,z,re.z,null,D)}}}const Re=c.children;for(let Le=0,Ae=Re.length;Le<Ae;Le++)un(Re[Le],D,z,V)}function Xt(c,D,z,V){const{opaque:k,transmissive:Re,transparent:Le}=c;d.setupLightsView(z),ze===!0&&C.setGlobalState(P.clippingPlanes,z),V&&ae.viewport(Z.copy(V)),k.length>0&&qt(k,D,z),Re.length>0&&qt(Re,D,z),Le.length>0&&qt(Le,D,z),ae.buffers.depth.setTest(!0),ae.buffers.depth.setMask(!0),ae.buffers.color.setMask(!0),ae.setPolygonOffset(!1)}function Gt(c,D,z,V){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;if(d.state.transmissionRenderTarget[V.id]===void 0){const De=_e.has("EXT_color_buffer_half_float")||_e.has("EXT_color_buffer_float");d.state.transmissionRenderTarget[V.id]=new zt(1,1,{generateMipmaps:!0,type:De?Qt:Wt,minFilter:an,samples:Math.max(4,Be.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pt.workingColorSpace})}const Re=d.state.transmissionRenderTarget[V.id],Le=V.viewport||Z;Re.setSize(Le.z*P.transmissionResolutionScale,Le.w*P.transmissionResolutionScale);const Ae=P.getRenderTarget(),Pe=P.getActiveCubeFace(),ye=P.getActiveMipmapLevel();P.setRenderTarget(Re),P.getClearColor(O),x=P.getClearAlpha(),x<1&&P.setClearColor(16777215,.5),P.clear(),Te&&M.render(z);const Ke=P.toneMapping;P.toneMapping=$t;const Ze=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),d.setupLightsView(V),ze===!0&&C.setGlobalState(P.clippingPlanes,V),qt(c,z,V),We.updateMultisampleRenderTarget(Re),We.updateRenderTargetMipmap(Re),_e.has("WEBGL_multisampled_render_to_texture")===!1){let De=!1;for(let Qe=0,mt=D.length;Qe<mt;Qe++){const ot=D[Qe],{object:at,geometry:Tt,material:Ue,group:bt}=ot;if(Ue.side===Kt&&at.layers.test(V.layers)){const nt=Ue.side;Ue.side=wt,Ue.needsUpdate=!0,On(at,z,V,Tt,Ue,bt),Ue.side=nt,Ue.needsUpdate=!0,De=!0}}De===!0&&(We.updateMultisampleRenderTarget(Re),We.updateRenderTargetMipmap(Re))}P.setRenderTarget(Ae,Pe,ye),P.setClearColor(O,x),Ze!==void 0&&(V.viewport=Ze),P.toneMapping=Ke}function qt(c,D,z){const V=D.isScene===!0?D.overrideMaterial:null;for(let k=0,Re=c.length;k<Re;k++){const Le=c[k],{object:Ae,geometry:Pe,group:ye}=Le;let Ke=Le.material;Ke.allowOverride===!0&&V!==null&&(Ke=V),Ae.layers.test(z.layers)&&On(Ae,D,z,Pe,Ke,ye)}}function On(c,D,z,V,k,Re){q!==null&&k.isNodeMaterial&&q.setObject(c,k),c.onBeforeRender(P,D,z,V,k,Re),c.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,c.matrixWorld),c.normalMatrix.getNormalMatrix(c.modelViewMatrix),k.onBeforeRender(P,D,z,V,c,Re),k.transparent===!0&&k.side===Kt&&k.forceSinglePass===!1?(k.side=wt,k.needsUpdate=!0,P.renderBufferDirect(z,D,V,k,c,Re),k.side=Dn,k.needsUpdate=!0,P.renderBufferDirect(z,D,V,k,c,Re),k.side=Kt):P.renderBufferDirect(z,D,V,k,c,Re),c.onAfterRender(P,D,z,V,k,Re)}function Tn(c){let D=0;for(const z of c)z.texture!==null&&D++;return D}function An(c,D,z){D.isScene!==!0&&(D=pe);const V=Ie.get(c),k=d.state.lights,Re=d.state.shadowsArray,Le=k.state.version,Ae=te.getParameters(c,k.state,Re,D,z,d.state.lightProbeGridArray),Pe=te.getProgramCacheKey(Ae);let ye=V.programs;V.environment=c.isMeshStandardMaterial||c.isMeshLambertMaterial||c.isMeshPhongMaterial?D.environment:null,V.fog=D.fog;const Ke=c.isMeshStandardMaterial||c.isMeshLambertMaterial&&!c.envMap||c.isMeshPhongMaterial&&!c.envMap;V.envMap=_.get(c.envMap||V.environment,Ke),V.envMapRotation=V.environment!==null&&c.envMap===null?D.environmentRotation:c.envMapRotation,ye===void 0&&(c.addEventListener("dispose",tt),ye=new Map,V.programs=ye,V.programVariants=new Map);let Ze=ye.get(Pe);if(Ze!==void 0){if(V.currentProgram===Ze&&V.lightsStateVersion===Le)return Ai(c,Ae),Ze}else Ae.uniforms=te.getUniforms(c),q!==null&&c.isNodeMaterial&&q.build(c,z,Ae),c.onBeforeCompile(Ae,P),Ze=te.acquireProgram(Ae,Pe),ye.set(Pe,Ze),V.uniforms=Ae.uniforms;const De=V.uniforms;return(!c.isShaderMaterial&&!c.isRawShaderMaterial||c.clipping===!0)&&(De.clippingPlanes=C.uniform),Ai(c,Ae),V.needsLights=ba(c),V.lightsStateVersion=Le,V.needsLights&&(De.ambientLightColor.value=k.state.ambient,De.lightProbe.value=k.state.probe,De.sunLights.value=k.state.sun,De.sunLightShadows.value=k.state.sunShadow,De.directionalLights.value=k.state.directional,De.directionalLightShadows.value=k.state.directionalShadow,De.spotLights.value=k.state.spot,De.spotLightShadows.value=k.state.spotShadow,De.rectAreaLights.value=k.state.rectArea,De.ltc_1.value=k.state.rectAreaLTC1,De.ltc_2.value=k.state.rectAreaLTC2,De.pointLights.value=k.state.point,De.pointLightShadows.value=k.state.pointShadow,De.hemisphereLights.value=k.state.hemi,De.sunShadowMatrix.value=k.state.sunShadowMatrix,De.sunShadowCascade.value=k.state.sunShadowCascade,De.directionalShadowMatrix.value=k.state.directionalShadowMatrix,De.spotLightMatrix.value=k.state.spotLightMatrix,De.spotLightMap.value=k.state.spotLightMap,De.pointShadowMatrix.value=k.state.pointShadowMatrix),V.numLightProbeGrids=Tn(d.state.lightProbeGridArray),V.currentProgram=Ze,V.uniformsList=null,Ze}function Ta(c,D,z,V,k){const Re=Ie.get(c),Le=Re.currentProgram.id+","+V+","+k;let Ae=Re.programVariants.get(Le);return Ae===void 0?(Ae=An(c,D,z),Re.programVariants.set(Le,Ae)):(Re.currentProgram=Ae,Re.uniformsList=null,Re.outputColorSpace=V,Re.toneMapping=k),Ae}function Ti(c){if(c.uniformsList===null){const D=c.currentProgram.getUniforms();c.uniformsList=Xn.seqWithValue(D.seq,c.uniforms)}return c.uniformsList}function Ai(c,D){const z=Ie.get(c);z.outputColorSpace=D.outputColorSpace,z.batching=D.batching,z.batchingColor=D.batchingColor,z.instancing=D.instancing,z.instancingColor=D.instancingColor,z.instancingMorph=D.instancingMorph,z.skinning=D.skinning,z.morphTargets=D.morphTargets,z.morphNormals=D.morphNormals,z.morphColors=D.morphColors,z.morphTargetsCount=D.morphTargetsCount,z.numClippingPlanes=D.numClippingPlanes,z.numIntersection=D.numClipIntersection,z.vertexAlphas=D.vertexAlphas,z.vertexTangents=D.vertexTangents,z.toneMapping=D.toneMapping}function Aa(c,D,z,V,k){D.isScene!==!0&&(D=pe),We.resetTextureUnits();const Re=D.fog,Le=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?D.environment:null,Ae=oe===null?P.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:pt.workingColorSpace,Pe=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,ye=_.get(V.envMap||Le,Pe),Ke=V.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Ze=!!z.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),De=!!z.morphAttributes.position,Qe=!!z.morphAttributes.normal,mt=!!z.morphAttributes.color;let ot=$t;V.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(ot=P.toneMapping);const at=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Tt=at!==void 0?at.length:0,Ue=Ie.get(V),bt=d.state.lights;if(ze===!0&&(ft===!0||c!==le)){const dt=c===le&&V.id===X;C.setState(V,c,dt)}let nt=!1,tn=!1;V.version===Ue.__version?Ue.needsLights&&Ue.lightsStateVersion!==bt.state.version||k.isBatchedMesh&&Ue.batching===!1||!k.isBatchedMesh&&Ue.batching===!0||k.isBatchedMesh&&Ue.batchingColor===!0&&k._colorsTexture===null||k.isBatchedMesh&&Ue.batchingColor===!1&&k._colorsTexture!==null||k.isInstancedMesh&&Ue.instancing===!1||!k.isInstancedMesh&&Ue.instancing===!0||k.isSkinnedMesh&&Ue.skinning===!1||!k.isSkinnedMesh&&Ue.skinning===!0||k.isInstancedMesh&&Ue.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Ue.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Ue.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Ue.instancingMorph===!1&&k.morphTexture!==null||Ue.envMap!==ye||V.fog===!0&&Ue.fog!==Re||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==C.numPlanes||Ue.numIntersection!==C.numIntersection)||Ue.vertexAlphas!==Ke||Ue.vertexTangents!==Ze||Ue.morphTargets!==De||Ue.morphNormals!==Qe||Ue.morphColors!==mt||Ue.morphTargetsCount!==Tt||Ue.numLightProbeGrids!==Tn(d.state.lightProbeGridArray)?nt=!0:(Ue.outputColorSpace!==Ae||Ue.toneMapping!==ot)&&(tn=!0):(nt=!0,Ue.__version=V.version);let At=Ue.currentProgram;(nt===!0||tn===!0)&&(At=tn===!0?Ta(V,D,k,Ae,ot):An(V,D,k),q&&V.isNodeMaterial&&q.onUpdateProgram(V,At,Ue));let Fn=!1,Jt=!1,nn=!1;const et=At.getUniforms(),Mt=Ue.uniforms;if(ae.useProgram(At.program)&&(Fn=!0,Jt=!0,nn=!0),V.id!==X&&(X=V.id,Jt=!0),Fn||le!==c){ae.buffers.depth.getReversed()&&c.reversedDepth!==!0&&(c._reversedDepth=!0,c.updateProjectionMatrix()),et.setValue(T,"projectionMatrix",c.projectionMatrix),et.setValue(T,"viewMatrix",c.matrixWorldInverse);const Et=et.map.cameraPosition;Et!==void 0&&Et.setValue(T,J.setFromMatrixPosition(c.matrixWorld)),Be.logarithmicDepthBuffer&&et.setValue(T,"logDepthBufFC",2/(Math.log(c.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&et.setValue(T,"isOrthographic",c.isOrthographicCamera===!0),le!==c&&(le=c,Jt=!0,nn=!0)}if(Ue.needsLights&&(bt.state.sunShadowMap.length>0&&et.setValue(T,"sunShadowMap",bt.state.sunShadowMap,We),bt.state.directionalShadowMap.length>0&&et.setValue(T,"directionalShadowMap",bt.state.directionalShadowMap,We),bt.state.spotShadowMap.length>0&&et.setValue(T,"spotShadowMap",bt.state.spotShadowMap,We),bt.state.pointShadowMap.length>0&&et.setValue(T,"pointShadowMap",bt.state.pointShadowMap,We)),k.isSkinnedMesh){et.setOptional(T,k,"bindMatrix"),et.setOptional(T,k,"bindMatrixInverse");const dt=k.skeleton;dt&&(dt.boneTexture===null&&dt.computeBoneTexture(),et.setValue(T,"boneTexture",dt.boneTexture,We))}k.isBatchedMesh&&(et.setOptional(T,k,"batchingTexture"),et.setValue(T,"batchingTexture",k._matricesTexture,We),et.setOptional(T,k,"batchingIdTexture"),et.setValue(T,"batchingIdTexture",k._indirectTexture,We),et.setOptional(T,k,"batchingColorTexture"),k._colorsTexture!==null&&et.setValue(T,"batchingColorTexture",k._colorsTexture,We));const Ut=z.morphAttributes;if((Ut.position!==void 0||Ut.normal!==void 0||Ut.color!==void 0)&&K.update(k,z,At),(Jt||Ue.receiveShadow!==k.receiveShadow)&&(Ue.receiveShadow=k.receiveShadow,et.setValue(T,"receiveShadow",k.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&D.environment!==null&&(Mt.envMapIntensity.value=D.environmentIntensity),Mt.dfgLUT!==void 0&&(Mt.dfgLUT.value=au()),Jt){if(et.setValue(T,"toneMappingExposure",P.toneMappingExposure),Ue.needsLights&&Ra(Mt,nn),Re&&V.fog===!0&&Ee.refreshFogUniforms(Mt,Re),Ee.refreshMaterialUniforms(Mt,V,Y,G,d.state.transmissionRenderTarget[c.id]),Ue.needsLights&&Ue.numLightProbeGrids>0){const dt=R;let Et=0;for(const Yt of d.state.lightProbeGridArray)Yt.texture!==null&&(dt.textures[Et]=Yt.texture,dt.min[Et]=Yt.boundingBox.min,dt.max[Et]=Yt.boundingBox.max,dt.resolution[Et]=Yt.resolution,Et++);for(const Yt in dt)dt[Yt].length=Et;Mt.probesSH.value=dt.textures,Mt.probesMin.value=dt.min,Mt.probesMax.value=dt.max,Mt.probesResolution.value=dt.resolution}Xn.upload(T,Ti(Ue),Mt,We)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Xn.upload(T,Ti(Ue),Mt,We),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&et.setValue(T,"center",k.center),et.setValue(T,"modelViewMatrix",k.modelViewMatrix),et.setValue(T,"normalMatrix",k.normalMatrix),et.setValue(T,"modelMatrix",k.matrixWorld),V.uniformsGroups!==void 0){const dt=V.uniformsGroups;for(let Et=0,Yt=dt.length;Et<Yt;Et++){const bi=dt[Et];we.update(bi,At),we.bind(bi,At)}}return At}function Ra(c,D){c.ambientLightColor.needsUpdate=D,c.lightProbe.needsUpdate=D,c.sunLights.needsUpdate=D,c.sunLightShadows.needsUpdate=D,c.directionalLights.needsUpdate=D,c.directionalLightShadows.needsUpdate=D,c.pointLights.needsUpdate=D,c.pointLightShadows.needsUpdate=D,c.spotLights.needsUpdate=D,c.spotLightShadows.needsUpdate=D,c.rectAreaLights.needsUpdate=D,c.hemisphereLights.needsUpdate=D}function ba(c){return c.isMeshLambertMaterial||c.isMeshToonMaterial||c.isMeshPhongMaterial||c.isMeshStandardMaterial||c.isShadowMaterial||c.isShaderMaterial&&c.lights===!0}this.getActiveCubeFace=function(){return ee},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return oe},this.setRenderTargetTextures=function(c,D,z){const V=Ie.get(c);V.__autoAllocateDepthBuffer=c.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Ie.get(c.texture).__webglTexture=D,Ie.get(c.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:z,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(c,D){const z=Ie.get(c);z.__webglFramebuffer=D,z.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(c,D=0,z=0){oe=c,ee=D,$=z;let V=null,k=!1,Re=!1;if(c){const Ae=Ie.get(c);if(Ae.__useDefaultFramebuffer!==void 0){ae.bindFramebuffer(T.FRAMEBUFFER,Ae.__webglFramebuffer),Z.copy(c.viewport),de.copy(c.scissor),me=c.scissorTest,ae.viewport(Z),ae.scissor(de),ae.setScissorTest(me),X=-1;return}else if(Ae.__webglFramebuffer===void 0)We.setupRenderTarget(c);else if(Ae.__hasExternalTextures)We.rebindTextures(c,Ie.get(c.texture).__webglTexture,Ie.get(c.depthTexture).__webglTexture);else if(c.depthBuffer){const Ke=c.depthTexture;if(Ae.__boundDepthTexture!==Ke){if(Ke!==null&&Ie.has(Ke)&&(c.width!==Ke.image.width||c.height!==Ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(c)}}const Pe=c.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(Re=!0);const ye=Ie.get(c).__webglFramebuffer;c.isWebGLCubeRenderTarget?(Array.isArray(ye[D])?V=ye[D][z]:V=ye[D],k=!0):c.samples>0&&We.useMultisampledRTT(c)===!1?V=Ie.get(c).__webglMultisampledFramebuffer:Array.isArray(ye)?V=ye[z]:V=ye,Z.copy(c.viewport),de.copy(c.scissor),me=c.scissorTest}else Z.copy(Se).multiplyScalar(Y).floor(),de.copy(Oe).multiplyScalar(Y).floor(),me=Ne;if(z!==0&&(V=ne),ae.bindFramebuffer(T.FRAMEBUFFER,V)&&ae.drawBuffers(c,V),ae.viewport(Z),ae.scissor(de),ae.setScissorTest(me),k){const Ae=Ie.get(c.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+D,Ae.__webglTexture,z)}else if(Re){const Ae=D;for(let Pe=0;Pe<c.textures.length;Pe++){const ye=Ie.get(c.textures[Pe]);T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0+Pe,ye.__webglTexture,z,Ae)}}else if(c!==null&&z!==0){const Ae=Ie.get(c.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Ae.__webglTexture,z)}X=-1};function Ri(c){const D=Ie.get(c);return(D.__readFormat!==c.format||D.__readType!==c.type)&&(D.__readFormat=c.format,D.__readType=c.type,D.__formatReadable=Be.textureFormatReadable(c.format),D.__typeReadable=Be.textureTypeReadable(c.type)),D}this.readRenderTargetPixels=function(c,D,z,V,k,Re,Le,Ae=0){if(!(c&&c.isWebGLRenderTarget)){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=Ie.get(c).__webglFramebuffer;if(c.isWebGLCubeRenderTarget&&Le!==void 0&&(Pe=Pe[Le],Array.isArray(Pe)&&(Pe=Pe[0])),Pe){ae.bindFramebuffer(T.FRAMEBUFFER,Pe);try{const ye=c.textures[Ae],Ke=ye.format,Ze=ye.type;c.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+Ae);const De=Ri(ye);if(De.__formatReadable===!1){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(De.__typeReadable===!1){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=c.width-V&&z>=0&&z<=c.height-k&&T.readPixels(D,z,V,k,ue.convert(Ke),ue.convert(Ze),Re)}finally{const ye=oe!==null?Ie.get(oe).__webglFramebuffer:null;ae.bindFramebuffer(T.FRAMEBUFFER,ye)}}},this.readRenderTargetPixelsAsync=async function(c,D,z,V,k,Re,Le,Ae=0){if(!(c&&c.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=Ie.get(c).__webglFramebuffer;if(c.isWebGLCubeRenderTarget&&Le!==void 0&&(Pe=Pe[Le],Array.isArray(Pe)&&(Pe=Pe[0])),Pe)if(D>=0&&D<=c.width-V&&z>=0&&z<=c.height-k){ae.bindFramebuffer(T.FRAMEBUFFER,Pe);const ye=c.textures[Ae],Ke=ye.format,Ze=ye.type;c.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+Ae);const De=Ri(ye);if(De.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(De.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Qe=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,Qe),T.bufferData(T.PIXEL_PACK_BUFFER,Re.byteLength,T.STREAM_READ),T.readPixels(D,z,V,k,ue.convert(Ke),ue.convert(Ze),0),T.bindBuffer(T.PIXEL_PACK_BUFFER,null);const mt=oe!==null?Ie.get(oe).__webglFramebuffer:null;ae.bindFramebuffer(T.FRAMEBUFFER,mt);const ot=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await wa(T,ot,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,Qe),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,Re),T.bindBuffer(T.PIXEL_PACK_BUFFER,null),T.deleteBuffer(Qe),T.deleteSync(ot),Re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(c,D=null,z=0){const V=Math.pow(2,-z),k=Math.floor(c.image.width*V),Re=Math.floor(c.image.height*V),Le=D!==null?D.x:0,Ae=D!==null?D.y:0;We.setTexture2D(c,0),T.copyTexSubImage2D(T.TEXTURE_2D,z,0,0,Le,Ae,k,Re),ae.unbindTexture()},this.copyTextureToTexture=function(c,D,z=null,V=null,k=0,Re=0){let Le,Ae,Pe,ye,Ke,Ze,De,Qe,mt;const ot=c.isCompressedTexture?c.mipmaps[Re]:c.image;if(z!==null)Le=z.max.x-z.min.x,Ae=z.max.y-z.min.y,Pe=z.isBox3?z.max.z-z.min.z:1,ye=z.min.x,Ke=z.min.y,Ze=z.isBox3?z.min.z:0;else{const et=Math.pow(2,-k);Le=Math.floor(ot.width*et),Ae=Math.floor(ot.height*et),c.isDataArrayTexture?Pe=ot.depth:c.isData3DTexture?Pe=Math.floor(ot.depth*et):Pe=1,ye=0,Ke=0,Ze=0}V!==null?(De=V.x,Qe=V.y,mt=V.z):(De=0,Qe=0,mt=0);const at=ue.convert(D.format),Tt=ue.convert(D.type);let Ue;D.isData3DTexture?(We.setTexture3D(D,0),Ue=T.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(We.setTexture2DArray(D,0),Ue=T.TEXTURE_2D_ARRAY):(We.setTexture2D(D,0),Ue=T.TEXTURE_2D),ae.activeTexture(T.TEXTURE0),ae.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,D.flipY),ae.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),ae.pixelStorei(T.UNPACK_ALIGNMENT,D.unpackAlignment);const bt=ae.getParameter(T.UNPACK_ROW_LENGTH),nt=ae.getParameter(T.UNPACK_IMAGE_HEIGHT),tn=ae.getParameter(T.UNPACK_SKIP_PIXELS),At=ae.getParameter(T.UNPACK_SKIP_ROWS),Fn=ae.getParameter(T.UNPACK_SKIP_IMAGES);ae.pixelStorei(T.UNPACK_ROW_LENGTH,ot.width),ae.pixelStorei(T.UNPACK_IMAGE_HEIGHT,ot.height),ae.pixelStorei(T.UNPACK_SKIP_PIXELS,ye),ae.pixelStorei(T.UNPACK_SKIP_ROWS,Ke),ae.pixelStorei(T.UNPACK_SKIP_IMAGES,Ze);const Jt=c.isDataArrayTexture||c.isData3DTexture,nn=D.isDataArrayTexture||D.isData3DTexture;if(c.isDepthTexture){const et=Ie.get(c),Mt=Ie.get(D),Ut=Ie.get(et.__renderTarget),dt=Ie.get(Mt.__renderTarget);ae.bindFramebuffer(T.READ_FRAMEBUFFER,Ut.__webglFramebuffer),ae.bindFramebuffer(T.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let Et=0;Et<Pe;Et++)Jt&&(T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Ie.get(c).__webglTexture,k,Ze+Et),T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Ie.get(D).__webglTexture,Re,mt+Et)),T.blitFramebuffer(ye,Ke,ye+Le,Ke+Ae,De,Qe,De+Le,Qe+Ae,T.DEPTH_BUFFER_BIT,T.NEAREST);ae.bindFramebuffer(T.READ_FRAMEBUFFER,null),ae.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else if(k!==0||c.isRenderTargetTexture||Ie.has(c)){const et=Ie.get(c),Mt=Ie.get(D);ae.bindFramebuffer(T.READ_FRAMEBUFFER,U),ae.bindFramebuffer(T.DRAW_FRAMEBUFFER,ie);for(let Ut=0;Ut<Pe;Ut++)Jt?T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,et.__webglTexture,k,Ze+Ut):T.framebufferTexture2D(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,et.__webglTexture,k),nn?T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Mt.__webglTexture,Re,mt+Ut):T.framebufferTexture2D(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Mt.__webglTexture,Re),k!==0?T.blitFramebuffer(ye,Ke,ye+Le,Ke+Ae,De,Qe,De+Le,Qe+Ae,T.COLOR_BUFFER_BIT,T.NEAREST):nn?T.copyTexSubImage3D(Ue,Re,De,Qe,mt+Ut,ye,Ke,Le,Ae):T.copyTexSubImage2D(Ue,Re,De,Qe,ye,Ke,Le,Ae);ae.bindFramebuffer(T.READ_FRAMEBUFFER,null),ae.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else nn?c.isDataTexture||c.isData3DTexture?T.texSubImage3D(Ue,Re,De,Qe,mt,Le,Ae,Pe,at,Tt,ot.data):D.isCompressedArrayTexture?T.compressedTexSubImage3D(Ue,Re,De,Qe,mt,Le,Ae,Pe,at,ot.data):T.texSubImage3D(Ue,Re,De,Qe,mt,Le,Ae,Pe,at,Tt,ot):c.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,Re,De,Qe,Le,Ae,at,Tt,ot.data):c.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,Re,De,Qe,ot.width,ot.height,at,ot.data):T.texSubImage2D(T.TEXTURE_2D,Re,De,Qe,Le,Ae,at,Tt,ot);ae.pixelStorei(T.UNPACK_ROW_LENGTH,bt),ae.pixelStorei(T.UNPACK_IMAGE_HEIGHT,nt),ae.pixelStorei(T.UNPACK_SKIP_PIXELS,tn),ae.pixelStorei(T.UNPACK_SKIP_ROWS,At),ae.pixelStorei(T.UNPACK_SKIP_IMAGES,Fn),Re===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&T.generateMipmap(Ue),ae.unbindTexture()},this.initRenderTarget=function(c){Ie.get(c).__webglFramebuffer===void 0&&We.setupRenderTarget(c)},this.initTexture=function(c){c.isCubeTexture?We.setTextureCube(c,0):c.isData3DTexture?We.setTexture3D(c,0):c.isDataArrayTexture||c.isCompressedArrayTexture?We.setTexture2DArray(c,0):We.setTexture2D(c,0),ae.unbindTexture()},this.resetState=function(){ee=0,$=0,oe=null,ae.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const t=this.getContext();t.drawingBufferColorSpace=pt._getDrawingBufferColorSpace(n),t.unpackColorSpace=pt._getUnpackColorSpace()}}const li=ut.projects,Nr={work:"Work · Record bins",featured:"Featured project",about:"About · Liner notes",resume:"Résumé",guide:"How to explore",contact:"Contact · Business card",picks:"My picks · Song and book"};function yr(e,n,t,i){var w;const s=e.classList.contains("liner-notes"),a=t&&((w=n.video)!=null&&w.src)&&n.video.captions?n.video:null,u=n.screens.length+(a?1:0),S=ds(n),I=_t(n.name);e.innerHTML=`<div class="tuner">
    <div class="channel"><h2>${I}</h2><span>${n.placeholder?"Placeholder · ":""}${t?"Featured":"Case study"}</span></div>
    <div class="program" tabindex="0" aria-label="${I} ${t?"walkthrough":"case study"}"></div>
    <div class="transport">
      <button data-prev aria-label="Previous slide">${zn("back")}</button>
      <output></output>
      <button data-next aria-label="Next slide">${zn("arrow")}</button>
      ${t?`<a href="#case/${n.id}">Full case study ${zn("arrow")}</a>`:"<button data-switch>View slides</button>"}
    </div>
  </div>`;const m=e.querySelector(".program"),L=e.querySelector("output"),b=document.createElement("div");b.className="track-position",b.setAttribute("aria-hidden","true"),m.after(b);function g(){const R=m.clientHeight,l=m.scrollHeight;b.hidden=R>=l,b.hidden||(b.style.setProperty("--position",m.scrollTop/l*100+"%"),b.style.setProperty("--portion",R/l*100+"%"))}m.addEventListener("scroll",g);const E=new ResizeObserver(g);E.observe(m);const A=e.querySelector("[data-switch]");let N=!t,p=i;function f(){var R;if((R=m.querySelector("video"))==null||R.pause(),N)m.innerHTML=`<article class="track-notes">
        ${s?"":`<img src="${_t(n.sleeve)}" alt="${_t(n.alt)}">
        <div class="track-meta">${_t(n.category)} · ${_t(n.year)}</div>`}
        <p class="synopsis">${_t(n.intro)}</p>
        ${s&&S?`<div class="profiles">${S}</div>`:""}
        <h3>The problem</h3><p>${_t(n.problem)}</p>
        <h3>My role</h3><p>${_t(n.role)}</p>
        <h3>Tools</h3><p>${n.tools.map(_t).join(" · ")}</p>
        <h3>Outcome</h3><p>${_t(n.outcome)}</p>
        ${!s&&S?`<div class="profiles">${S}</div>`:""}
      </article>`;else if(p<n.screens.length){const l=n.screens[p];m.innerHTML=`<figure><img src="${_t(l.src)}" alt="${_t(l.alt)}"><figcaption>${_t(l.step)}</figcaption></figure>`}else m.innerHTML=`<video controls playsinline preload="none" aria-label="${I} walkthrough" src="${_t(a.src)}">
        <track kind="captions" srclang="${_t(a.language||"en")}" label="${_t(a.label||"English")}" src="${_t(a.captions)}" default></video>`;L.textContent=N?"Notes":`${p+1} / ${u}`,A&&(A.textContent=N?"View slides":"Case notes"),m.scrollTop=0,g()}function v(R){p=N?R>0?0:u-1:(p+R+u)%u,N=!1,f()}return A&&(A.onclick=()=>{N=!N,f()}),e.querySelector("[data-prev]").onclick=()=>v(-1),e.querySelector("[data-next]").onclick=()=>v(1),e.addEventListener("keydown",R=>{R.target.tagName==="VIDEO"||!["ArrowLeft","ArrowRight"].includes(R.key)||(R.preventDefault(),v(R.key==="ArrowLeft"?-1:1))}),f(),{step:v,stop(){return E.disconnect(),p}}}function su({prints:e,sleeves:n},t,i){const s=document.querySelector("#displays"),a=document.querySelector(".rack-tools"),u=new Ye,S=new Ye,I=new Ye,m=e.rack.anchor,L=new Ye(1,0,0).applyQuaternion(m.quaternion),b=new Ye(0,1,0).applyQuaternion(m.quaternion),g=new Ye(0,0,1).applyQuaternion(m.quaternion),{anchor:E,width:A}=e.insert,N=new yt,p=new yt,f=new yt,v=new yt,w=[],R=matchMedia("(hover:hover)");let l,d=0,r="",h,B,P=4,y=!1,q=A,ne=0;function U(Z,de,me){const O=document.createElement(de);return O.className="imprint "+me,s.appendChild(O),w.push({el:O,...e[Z]}),O}function ie(Z,de){const me=li[Z],O=U("lp"+Z,de?"a":"div",de?"jacket":"jacket selected-cover");if(de){O.href="#case/"+me.id,O.draggable=!1,O.setAttribute("aria-label",me.name+" · "+me.category+" · Open case study");for(const x of["pointerenter","pointerleave","focus","blur"])O.addEventListener(x,i)}else O.setAttribute("aria-hidden","true");O.innerHTML='<span class="sticker">'+fs(Z)+"</span><div><strong>"+_t(me.label||me.name)+"</strong>"+(de?zn("up"):"")+"<small>"+_t(me.category)+(de?"":" · "+_t(me.year))+"</small></div>"}s.addEventListener("keydown",Z=>{if(Z.altKey||Z.ctrlKey||Z.metaKey||(l&&Z.target===s&&["ArrowLeft","ArrowRight"].includes(Z.key)&&(Z.preventDefault(),l.step(Z.key==="ArrowLeft"?-1:1)),r!=="work"))return;const de={ArrowLeft:-1,ArrowRight:1,ArrowUp:-P,ArrowDown:P}[Z.key];if(!de)return;Z.preventDefault();const me=[...s.querySelectorAll(".jacket")],O=me.indexOf(document.activeElement),x=O<0?de>0?0:me.length-1:(O+de+me.length)%me.length;me[x].focus({preventScroll:!0})});function ee(Z,de){if(l){const x=l.stop();r==="featured"&&(d=x),l=null}s.replaceChildren(),w.length=0,ne=0,E.visible=!1,r=Z,s.classList.remove("aligned"),s.dataset.page=r,a.hidden=r!=="work";const me=r==="featured"?ls:li.find(x=>r==="case/"+x.id);B=me&&r!=="featured"&&de!=="featured"?n[li.indexOf(me)]:null;for(const{sleeve:x,slot:F,rest:G,goal:Y}of n)x.visible=F<4||r==="work"||!!B,Y.copy(G);if(!r)return;const O=r==="contact"?"card":r==="picks"?"picks":"wall";if(h=e[B||r==="work"?"rack":me?"tv":O],s.setAttribute("aria-label",Nr[r]||(me==null?void 0:me.name)+" case study"),r==="work")n.forEach(({slot:x})=>ie(x,!0));else if(B)ie(B.slot,!1),l=yr(U("insert","div","liner-notes"),me,!1,0);else if(me)l=yr(U("tv","div","monitor"),me,r==="featured",r==="featured"?d:0);else{const x=U(O,"div",r==="contact"?"stationery":r==="picks"?"pick-sheet":"print-sheet");x.innerHTML=cs[r](),x.tabIndex=0,x.setAttribute("role","region"),x.setAttribute("aria-label",Nr[r])}}function $(Z,de,me,O){P=Math.min(n.length,Z<500||Z/de<1.12?2:4);const x=Math.ceil(n.length/P),F=P===4?.768:.735,G=x>1?.14:0;for(const{goal:ce,slot:ve}of n){const Se=Math.floor(ve/P),Oe=Math.min(P,n.length-Se*P);ce.copy(m.position).addScaledVector(L,(ve%P-(Oe-1)/2)*F).addScaledVector(b,(x-1-Se)*F).addScaledVector(g,G)}y=me>Z*.96;const Y=y?Math.min(Z*.88,me/1.86):Math.min(Z*.444,me);return B?(q=y?A*Math.min(1.18,me/Y-1.02):A,E.scale.y=q/A,B.goal.addScaledVector(g,.49).addScaledVector(b,.055),O.copy(B.goal),y?O.addScaledVector(b,-(q+.012)/2):O.addScaledVector(L,(A+.012)/2),Y/A):(O.copy(m.position).addScaledVector(b,(x-1)*F/2).addScaledVector(g,G),Math.min(Z*.88/(A+(P-1)*F),me/(A+(x-1)*F+.11),Y/1.5/A))}function oe(Z,de,me,O){const{anchor:x,width:F,height:G}=h,Y=h===e.rack,ce=Y?B?1.28:2.74:h===e.card?.84:1.61,ve=de<=580?130:Math.min(235,Math.max(168,de*.26)),Se=h===e.card?.76:h===e.tv?.9:1,Oe=h===e.picks&&Z>=530&&de<485,Ne=Math.max(Oe?180:h===e.picks?330:158,(de-ve)*(de>580&&Z>640?Se:1));O.copy(x.position);const ke=Y?$(Z,de,Math.max(148,de-(de<=580?134:ve)),O):Math.min(Z*(Z<600?.9:.81)/F,Ne/G);me.copy(O).addScaledVector(u.set(0,0,1).applyQuaternion(x.quaternion),ce);for(const Fe of w){const ze=Oe?Math.min(Z*.9,620)/ke:Fe.width;Fe.el.classList.toggle("foldout",Oe),Fe.w=Math.round(ze*ke),Fe.h=Math.round((Fe.anchor===E?q:Fe.height)*ke),Fe.el.style.width=Fe.w+"px",Fe.el.style.height=Fe.h+"px",Fe.local=new yt().makeScale(ze/Fe.w,-Fe.height/Fe.h,1).multiply(v.makeTranslation(-Fe.w/2,-Fe.h/2,0))}return mn.radToDeg(2*Math.atan(de/(2*ce*ke)))}function X(Z,de){if(!de){E.visible=!1;return}ne=t.matches?1:Math.min(1,ne+Z/.34);const me=-Math.PI*.49*(1-ne)**3,O=y?q:A;E.visible=!0,E.quaternion.copy(m.quaternion),y?E.rotateX(me):E.rotateY(me),y?I.set(0,-1,0):I.set(1,0,0),I.applyQuaternion(E.quaternion),E.position.copy(B.sleeve.position).addScaledVector(y?b:L,(y?-1:1)*(A/2+.012)).addScaledVector(I,O/2)}function le(Z,de,me,O,x){const F=t.matches?1:1-Math.exp(-O*13);for(const{sleeve:G,slot:Y,goal:ce}of n){const ve=r==="work"?w[Y].el:null,Se=ve&&(ve.matches(":focus-visible")||R.matches&&ve.matches(":hover"));S.copy(ce),Se&&S.addScaledVector(b,.038).addScaledVector(g,.03),G.position.lerp(S,F)}if(r){B&&(x=x&&B.sleeve.position.distanceTo(B.goal)<.012,X(O,x)),s.classList.toggle("aligned",x),N.set(de/2,0,0,de/2,0,-me/2,0,me/2,0,0,1,0,0,0,0,1),p.copy(N).multiply(Z.projectionMatrix).multiply(Z.matrixWorldInverse);for(const{el:G,anchor:Y,local:ce}of w){Y.updateWorldMatrix(!0,!1),f.copy(p).multiply(Y.matrixWorld).multiply(ce);const ve=f.elements;ve[15]<=0||(f.multiplyScalar(1/ve[15]),ve[2]=ve[6]=ve[14]=0,ve[10]=1,G.style.transform=Math.abs(ve[0]-1)+Math.abs(ve[5]-1)+Math.abs(ve[1])+Math.abs(ve[4])<.006?`translate(${Math.round(ve[12])}px,${Math.round(ve[13])}px)`:`matrix3d(${ve.join(",")})`)}}}return{show:ee,fit:oe,update:le,get zoomed(){return!!B}}}function lu(e,n=!1){const t=e[0].index!==null,i=new Set(Object.keys(e[0].attributes)),s=new Set(Object.keys(e[0].morphAttributes)),a={},u={},S=e[0].morphTargetsRelative,I=new Si;I.morphTargetsRelative=S;let m=0;for(let L=0;L<e.length;++L){const b=e[L];let g=0,E=0;if(t!==(b.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+L+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const A in b.attributes){if(!i.has(A))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+L+'. All geometries must have compatible attributes; make sure "'+A+'" attribute exists among all geometries, or in none of them.'),null;a[A]===void 0&&(a[A]=[]),a[A].push(b.attributes[A]),g++}if(g!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+L+". Make sure all geometries have the same number of attributes."),null;if(S!==b.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+L+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const A in b.morphAttributes){if(!s.has(A))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+L+".  .morphAttributes must be consistent throughout all geometries."),null;if(b.morphAttributes[A].length!==e[0].morphAttributes[A].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+L+'. All geometries must have the same number of morph targets for the "'+A+'" morph attribute.'),null;u[A]===void 0&&(u[A]=[]),u[A].push(b.morphAttributes[A]),E++}if(E!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+L+". Make sure all geometries have the same number of morph attributes."),null;if(n){let A;if(t)A=b.index.count;else if(b.attributes.position!==void 0)A=b.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+L+". The geometry must have either an index or a position attribute"),null;I.addGroup(m,A,L),m+=A}}if(t){let L=0;const b=[];for(let g=0;g<e.length;++g){const E=e[g].index;for(let A=0;A<E.count;++A)b.push(E.getX(A)+L);L+=e[g].attributes.position.count}I.setIndex(b)}for(const L in a){const b=Or(a[L]);if(!b)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+L+" attribute."),null;I.setAttribute(L,b)}for(const L in u){const b=u[L][0].length;if(b!==0){I.morphAttributes=I.morphAttributes||{},I.morphAttributes[L]=[];for(let g=0;g<b;++g){const E=[];for(let N=0;N<u[L].length;++N)E.push(u[L][N][g]);const A=Or(E);if(!A)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+L+" morphAttribute."),null;I.morphAttributes[L].push(A)}}}return I}function Or(e){let n,t,i,s=-1,a=0;for(let m=0;m<e.length;++m){const L=e[m];if(n===void 0&&(n=L.array.constructor),n!==L.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=L.itemSize),t!==L.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=L.normalized),i!==L.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=L.gpuType),s!==L.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=L.count*t}const u=new n(a),S=new Ei(u,t,i);let I=0;for(let m=0;m<e.length;++m){const L=e[m];if(L.isInterleavedBufferAttribute){const b=I/t;for(let g=0,E=L.count;g<E;g++)for(let A=0;A<t;A++){const N=L.getComponent(g,A);S.setComponent(g+b,A,N)}}else u.set(L.array,I);I+=L.count*t}return s!==void 0&&(S.gpuType=s),S}let ci=149;function rt(){return ci=ci*16807%2147483647,ci/2147483647}const Zt=e=>e[Math.floor(rt()*e.length)];function gt(e,n,t){const i=document.createElement("canvas");i.width=e,i.height=n;const s=i.getContext("2d");t(s,e,n);const a=new Yo(i);return a.colorSpace=vi,a.anisotropy=4,a}function rn(e,n,t,i){const s=e.getImageData(0,0,n,t),a=s.data;for(let u=0;u<a.length;u+=4){const S=(rt()-.5)*i;for(let I=0;I<3;I++)a[u+I]+=S}e.putImageData(s,0,0)}function cu(e,n,t){for(let i=0;i<450;i++){const s=rt()*t,a=rt()*n,u=rt()*3;e.lineWidth=u,e.strokeStyle=Zt(["#4e1c0933","#541e1118","#fff0cd22","#1e0a0612"]),e.beginPath(),e.moveTo(a-n*.6,s),e.bezierCurveTo(a,s+rt()*15-8,a+n*.2,s+rt()*12-6,a+n*.5,s+rt()*4),e.stroke()}}const fu=["#e4b17b","#a03e27","#e7d4b3","#482739","#374751","#bb6042","#97805b","#e19b55","#1e1316","#c2aa78"];function Fr(e,n,t,i=!1){const s=e.createLinearGradient(0,0,0,t);s.addColorStop(0,i?"#250c06d5":"#220e0730"),s.addColorStop(.17,i?"#40191340":"#0000"),s.addColorStop(.8,"#0000"),s.addColorStop(1,"#1b0704b5"),e.fillStyle=s,e.fillRect(0,0,n,t)}function xa(e,n,t,i,s,a){const u=ut.store.name.toUpperCase();if(!u.trim())return;e.save(),e.font="300px Monoton",e.textAlign="center",e.textBaseline="middle";const S=e.measureText(u),I=i/(S.actualBoundingBoxLeft+S.actualBoundingBoxRight),m=Math.min(s/(S.actualBoundingBoxAscent+S.actualBoundingBoxDescent),I*1.13);e.translate(n,t),e.scale(Math.min(I,m*1.15),m);const L=(S.actualBoundingBoxLeft-S.actualBoundingBoxRight)/2,b=(S.actualBoundingBoxAscent-S.actualBoundingBoxDescent)/2;for(const g of a)e.shadowBlur=g,e.fillText(u,L,b);e.restore()}async function du(e){let n=0;const t=new qo,i=async l=>{const d=await t.loadAsync(l);return e(25+Math.round(42*++n/(ut.projects.length+1)),"Stocking the shelves…"),d.colorSpace=vi,d.anisotropy=4,d},s=Promise.all([ut.picks.song,ut.picks.book].map(async l=>{const d=new Image;d.src=l.art;try{return await d.decode(),d}catch{return null}})),[a,u,S]=await Promise.all([i(ut.store.sleeveAtlas),Promise.all(ut.projects.map(l=>i(l.sleeve))),s,document.fonts.load("300px Monoton"),document.fonts.load("120px Script"),document.fonts.load("bold 36px DM")]),I=gt(400,500,(l,d,r)=>{l.fillStyle="#ffe7ba",l.fillRect(0,0,d,r),l.fillStyle="#792f34",l.fillRect(0,0,d,96),l.fillStyle="#ffe9bc",l.font="bold 58px Georgia",l.fillText("My picks",24,66);for(const P of[10,23,30])l.strokeStyle=l.fillStyle,l.lineWidth=3,l.beginPath(),l.arc(343,48,P,0,Math.PI*2),l.stroke();l.fillStyle="#a86443",l.fillRect(22,298,356,2);const{song:h,book:B}=ut.picks;for(const[P,y]of[h,B].entries()){const q=196+P*202;S[P]&&l.drawImage(S[P],14,q-77,154,154),l.fillStyle="#792f34",l.font="bold 15px DM",l.fillText(P?"CURRENT READ":"FAVOURITE SONG",186,q-41,190),l.fillStyle="#301d22",l.font="bold 35px Georgia",l.fillText(y.title,186,q+3,191),l.font="21px DM",l.fillText(y.artist||y.author,186,q+35,191)}}),m=gt(512,256,(l,d,r)=>{l.fillStyle="#b46b46",l.fillRect(0,0,d,r),cu(l,d,r),rn(l,d,r,18)}),L=gt(512,512,(l,d,r)=>{l.fillStyle="#b88365",l.fillRect(0,0,d,r),Fr(l,d,r,!0),rn(l,d,r,30)}),b=gt(768,256,(l,d,r)=>{l.fillStyle="#24181a",l.fillRect(0,0,d,r);for(let h=0;h<d;){const B=3+rt()*7,P=rt()*12+14;l.fillStyle=Zt(fu),l.fillRect(h,P,B-.7,r-P),l.fillStyle="#ffffda4a",l.fillRect(h+1,P,1.1,r);const y=Zt(["#20100b","#ffdfa3"]);l.fillStyle=y;for(let q=0;q<28;q++)l.fillRect(h+B*.22,25+q*4,B*.5,rt()*3);rt()>.42&&l.fillRect(h,174+rt()*40,B-1,rt()*13),h+=B}Fr(l,d,r,!0),rn(l,d,r,18)}),g=gt(768,512,(l,d,r)=>{l.fillStyle="#903434",l.fillRect(0,0,d,r);for(let h=0;h<6;h++){l.strokeStyle=["#dfb170","#431e21","#ebbf77","#522025","#f19654","#63272b"][h],l.lineWidth=[13,9,4,24,3,6][h];const B=[6,14,24,40,57,64][h];l.strokeRect(B,B,d-2*B,r-2*B)}for(let h=0;h<=r;h+=32)for(let B=0;B<=d;B+=32){const P=Math.min(B,d-B,h,r-h);P<29||P>46&&P<80||(l.save(),l.translate(B,h),l.rotate(Math.PI/4),l.fillStyle=P<50?"#eda965":(B+h)%64===0?"#c9724d":"#702727",l.fillRect(-5,-5,10,10),l.restore())}for(const h of[196,384,572]){l.save(),l.translate(h,256),l.scale(1,1.6),l.rotate(Math.PI/4);for(let B=0;B<6;B++){const P=[66,61,56,51,33,24][B];l.fillStyle=["#e3a25d","#392534","#e4b173","#462330","#f9bb76","#a03624"][B],l.fillRect(-P,-P,P*2,P*2)}l.restore()}rn(l,d,r,85)}),E=gt(128,128,(l,d,r)=>{const h=l.createRadialGradient(64,64,0,64,64,64);for(const[B,P]of[[0,1],[.1,.7],[.3,.32],[.63,.09],[1,0]])h.addColorStop(B,`rgba(255,255,255,${P})`);l.fillStyle=h,l.fillRect(0,0,d,r)}),A=gt(256,256,(l,d,r)=>{const h=l.createRadialGradient(128,128,0,128,128,128);h.addColorStop(0,"#fff"),h.addColorStop(.52,"#fffc"),h.addColorStop(1,"#fff0"),l.fillStyle=h,l.fillRect(0,0,d,r)}),N=gt(512,512,l=>{l.fillStyle="#181418",l.fillRect(0,0,512,512),l.translate(256,256);for(let r=91;r<=254;r+=2)l.strokeStyle=Zt(["#352d34","#514044","#211b1e"]),l.beginPath(),l.arc(0,0,r,0,Math.PI*2),l.stroke();const d=l.createConicGradient(0,0,0,0);for(let r=0;r<2;r++)d.addColorStop(.5*r,"#00000015"),d.addColorStop(.5*r+.18,"#ffffff00"),d.addColorStop(.5*r+.22,"#fff5d547"),d.addColorStop(.5*r+.26,"#ffffff00");l.fillStyle=d,l.fillRect(-256,-256,512,512),l.fillStyle="#e66a38",l.beginPath(),l.arc(0,0,85,0,Math.PI*2),l.fill(),l.fillStyle="#fff1cb",l.font="28px Monoton",l.textAlign="center",l.fillText(ut.store.name.toUpperCase(),0,-20,128),l.font="bold 15px DM",l.fillText(ut.store.type.toUpperCase(),0,45,130)}),p=gt(1024,512,l=>{l.textAlign="center",l.shadowColor="#ff4021",l.fillStyle="#ffe0ad",l.translate(512,293),l.rotate(-.063);const d=[92,62,26,12,5];xa(l,0,-88,720,216,d);for(const r of d)l.shadowBlur=r,l.font="bold 54px DM",l.fillText(ut.store.type.toUpperCase().split("").join("  "),0,99)}),f=gt(512,684,(l,d,r)=>{l.fillStyle="#f4d3a0",l.fillRect(0,0,d,r),l.fillStyle="#822828",l.font="bold 80px Georgia",l.fillText("Liner",45,99),l.fillText("Notes",45,168),l.drawImage(N.image,330,58,136,136),l.fillRect(45,213,421,5),l.fillStyle="#3d2321",l.font="80px Script",l.fillText(ut.name,45,313,420),l.font="bold 23px DM",l.fillText(ut.role,45,376,420),l.font="21px DM";let h="",B=441;for(const P of ut.about.bio.split(" ")){if(l.measureText(h+P).width>415&&(l.fillText(h,45,B),h="",B+=30),B>615)break;h+=P+" "}l.fillText(h,45,B),rn(l,d,r,22)}),v=gt(640,396,(l,d,r)=>{l.fillStyle="#732b32",l.fillRect(0,0,d,r),l.strokeStyle="#e7af7e",l.lineWidth=3,l.strokeRect(10,10,d-20,r-20),l.fillStyle="#ffe3ba",l.font="bold 74px Georgia",l.fillText(ut.name,40,92,408),l.font="24px DM",l.fillText(ut.role,40,132,416);for(const h of[44,15])l.beginPath(),l.arc(538,87,h,0,Math.PI*2),l.lineWidth=8,l.stroke();l.fillRect(40,238,560,1),l.font="bold 30px DM",l.fillText(ut.contact.email,40,292,552),l.font="21px DM",l.fillText(ut.contact.placeholder?"Placeholder contact details":"GitHub      LinkedIn",40,345)}),w=gt(320,82,(l,d,r)=>{l.fillStyle="#241616",l.fillRect(0,0,d,r),l.fillStyle="#f6b579",l.font="bold 47px DM",l.textAlign="center",l.fillText(ut.store.name.toUpperCase()+"   •   HI-FI",160,58,295)});return{atlas:a,projects:u,plaster:L,wood:m,spines:b,linen:g,disc:N,notes:f,picks:I,neon:p,shade:A,glow:E,label:l=>gt(256,74,(d,r,h)=>{d.fillStyle="#ffdfa3",d.fillRect(0,0,r,h),d.strokeStyle="#673320",d.lineWidth=2,d.strokeRect(5,5,r-10,h-10),d.fillStyle="#471d16",d.textAlign="center",d.font="bold 38px DM",d.fillText(l,128,50,215)}),card:v,badge:w}}function Br(e,n,t,i,s,a,u,S){e.textAlign="center",e.textBaseline="middle",e.font=s,e.shadowColor=a,e.fillStyle=u;for(const I of[76,44,24,10,2])e.shadowBlur=I,e.fillText(n,t,i,S);e.shadowBlur=0}function Vt(e,n,t,i,s,a){e.save(),e.translate(n,t),e.scale(i,s);const u=e.createRadialGradient(0,0,0,0,0,1);u.addColorStop(0,a),u.addColorStop(.35,a+"85"),u.addColorStop(1,a+"00"),e.fillStyle=u,e.fillRect(-1,-1,2,2),e.restore()}function uu(){const{role:e,store:n}=ut,t=gt(2048,384,(m,L,b)=>{m.fillStyle="#351526",m.fillRect(0,0,L,b);for(let g=0;g<b;g+=8)m.fillStyle="#140f1d70",m.fillRect(0,g,L,3);Vt(m,545,190,740,275,"#ad2338"),Vt(m,1410,190,730,170,"#93203e"),m.lineWidth=8,m.strokeStyle="#ff9575",m.shadowColor="#ff3647",m.shadowBlur=18,m.beginPath(),m.roundRect(19,18,L-38,b-36,27),m.stroke(),m.shadowColor="#ff2638",m.fillStyle="#ffdbad",xa(m,551,194,928,236,[76,44,24,10,2]),Br(m,n.type.toUpperCase().split("").join(" "),1510,205,"bold 158px DM","#ff3e3d","#ffe1aa",878)}),i=gt(1024,600,(m,L,b)=>{const g=m.createLinearGradient(0,0,L,b);g.addColorStop(0,"#17253b88"),g.addColorStop(.32,"#291625b8"),g.addColorStop(.34,"#42243fc2"),g.addColorStop(.4,"#392840be"),g.addColorStop(.4,"#1e1020cf"),g.addColorStop(.88,"#4719349e"),g.addColorStop(1,"#443664b0"),m.fillStyle=g,m.fillRect(0,0,L,b),m.textAlign="center",m.textBaseline="middle",m.shadowColor="#1b0e1a",m.shadowBlur=12,m.fillStyle="#fff4d5";const E=e.split(/ (?=& )/);m.font="bold 116px DM",E.forEach((A,N)=>m.fillText(A,L/2,282+(N-(E.length-1)/2)*140,930)),m.strokeStyle="#ffdfa7",m.lineWidth=5,m.beginPath(),m.moveTo(185,475),m.lineTo(462,475),m.moveTo(561,475),m.lineTo(840,475),m.stroke(),m.font="55px Georgia",m.fillText("✦",512,477)}),s=gt(512,224,(m,L,b)=>{m.fillStyle="#201020",m.fillRect(0,0,L,b),m.strokeStyle="#20f8ff",m.shadowColor="#15eaff",m.shadowBlur=25,m.lineWidth=8,m.beginPath(),m.roundRect(14,14,L-28,b-28,31),m.stroke(),Br(m,"OPEN",L/2,117,"bold 142px DM","#ff2075","#ffbcac",425)}),a=gt(1024,768,(m,L,b)=>{m.fillStyle="#241929",m.fillRect(0,0,L,b);for(let g=0;g<16;g++)for(let E=-1;E<8;E++){const A=E*128+g%2*64,N=g*48;m.fillStyle=`hsl(${343+rt()*20},${25+rt()*14}%,${23+rt()*13}%)`,m.fillRect(A+2,N+2,124,44),m.fillStyle="#ffaeac25",m.fillRect(A+2,N+2,124,3),m.fillStyle="#0f082552",m.fillRect(A+2,N+41,124,5)}rn(m,L,b,23)}),u=gt(1536,1536,(m,L,b)=>{m.fillStyle="#090818",m.fillRect(0,0,L,b),m.globalCompositeOperation="lighter",Vt(m,740,800,683,646,"#191633"),Vt(m,990,748,448,406,"#06485a"),Vt(m,552,892,451,425,"#442164"),Vt(m,612,1030,310,272,"#541538"),Vt(m,803,956,288,241,"#b12b1b"),Vt(m,797,977,202,110,"#a9501d"),Vt(m,760,1112,375,401,"#28122e"),m.globalCompositeOperation="source-over",Vt(m,767,786,254,231,"#060412");const g=m.getImageData(0,0,L,b);for(let E=0;E<g.data.length;E+=4){const A=(rt()-.5)*Math.min(10,(g.data[E+2]-24)/3);for(let N=0;N<3;N++)g.data[E+N]+=A}m.putImageData(g,0,0)}),S=gt(384,512,(m,L,b)=>{m.fillStyle="#1a1821",m.fillRect(0,0,L,b),m.textAlign="center",m.font="84px Script",m.fillStyle="#fff2d8",m.fillText("Now",190,88),m.fillText("spinning",190,162),m.strokeStyle="#fff2d8",m.lineWidth=6,m.beginPath(),m.arc(192,305,103,0,Math.PI*2),m.stroke();for(const g of[72,85])m.beginPath(),m.arc(192,305,g,3.31,4.45),m.stroke(),m.beginPath(),m.arc(192,305,g,.15,1.34),m.stroke();m.fillStyle="#ff977a",m.beginPath(),m.arc(192,305,35,0,Math.PI*2),m.fill(),m.font="bold 38px DM",m.fillText("FEATURED  →",192,478),rn(m,L,b,23)});return{marquee:t,glass:i,open:s,brick:a,asphalt:u,chalk:S,pointer:(m,L)=>gt(640,144,(b,g,E)=>{b.fillStyle=L,b.fillRect(0,0,g,E),b.fillStyle="#1b1222",b.font="900 108px DM",b.textAlign="center",b.textBaseline="middle",b.fillText(m,g/2,78,g-42)})}}const Cn=Math.PI,Pn="#943349",It="#542237",Dt="#2d334b",xt="#191d31",Nt="#d59a57";function pu(e,n,t){const{tx:i,group:s,box:a,board:u,flat:S,cyl:I,ball:m,ring:L,ground:b,shadow:g,halo:E,plant:A,cover:N,piece:p}=t,f=uu(),v=[],w=[],R=[],l=[],d=s(e,0,0,7.25);for(const[x,F,G,Y,ce,ve]of[[-3.7,3.66,10.5,"#ff7962",17,8.5],[8.17,4.68,5.75,"#5bdafa",25,10]]){const Se=new ca(Y,ce,ve,1.6);Se.position.set(x,F,G),n.add(Se)}const r=(x,F,G,Y,ce,ve,Se,Oe)=>a(x,F,G,Y,ce,ve,Se,Oe,null,!1),h=(x,F,G,Y,ce,ve,Se,Oe=!1)=>S(x,F,G,Y,ce,ve,Se,"#fff",!1,Oe),B=(x,F,G,Y,ce,ve=!0)=>{const Se=new Ye(...F),Oe=new Ye(...G),Ne=Oe.clone().lerp(Se,.5),ke=I(x,Ne.x,Ne.y,Ne.z,Y,Y,Se.distanceTo(Oe),ce,ve,10);return ke.quaternion.setFromUnitVectors(new Ye(0,1,0),Oe.sub(Se).normalize()),ke};function P(x,F,G,Y,ce,ve,Se,Oe){const Ne=new Ft(new En(ve,Se,Oe));Ne.position.set(G,Y,ce),Ne.visible=!1,Ne.userData.id=F,x.add(Ne),v.push(Ne)}function y(x,F,G=.024){const Y=new Ko(F.map(ce=>new Ye(...ce)));return p(x,new $o(Y,30,G,6,!1),xt,0,0,0),Y}function q(x,F,G,Y,ce=1){I(x,F,G+.13*ce,Y,.048*ce,.062*ce,.12*ce,xt),m(x,F,G,Y,.088*ce,"#fff4c2",!1).scale.y=1.2,E(x,F,G,Y+.015,ce*1.07,ce*1.07,"#ff892e",.92)}function ne(x,F,G,Y,ce,ve){u(x,F,G,Y,ce+.14,ce+.14,.084,It),a(x,F,G,Y+.046,ce+.063,ce+.063,.026,"#f5d4a2"),N(x,F,G,Y+.062,ce,ve)}b(h(e,0,-.52,1.8,50,50,f.asphalt)),g(e,0,-.501,2,23,23),g(e,0,-.492,2,19,19),a(d,0,-.39,-4.28,13.38,.266,14.46,"#2b2738");for(let x=0;x<10;x++)for(let F=0;F<11;F++){const G=(x-4.5)*1.34,Y=(F-5)*1.32-4.28;Math.abs(G)<5&&Y<-.5&&Y>-10.3||a(d,G,-.222,Y,1.329,.113,1.304,Zt(["#50465d","#534359","#655366","#55485c"]))}a(d,0,-.16,-5.3,11.34,.23,10.83,xt);for(let x=0;x<11;x++)a(d,x-5,-.252,2.95,.978,.351,.23,"#847488");a(d,0,-.105,.34,3.82,.202,.9,It),r(d,0,-.033,.793,3.66,.024,.025,"#ffae5f");for(const x of[-1,1]){const F=x*3.46;a(d,F,.53,0,3.95,1.14,.28,Pn);for(let G=-5;G<=5;G++)a(d,F+G*.349,.51,.153,.342,.82,.092,It);a(d,F,1.08,.078,4,.135,.51,"#ad5742"),a(d,F,1.016,.338,3.91,.042,.023,Nt),a(d,F,.053,.108,4.17,.161,.26,Dt);for(const G of[x*1.496,x*5.446])a(d,G,2.1,0,.25,4.35,.39,It),a(d,G,2.1,.203,.053,4.18,.05,Nt);a(d,F,3.88,.07,4,.14,.285,It),a(d,F,4.144,.008,4,.397,.195,Pn);for(let G=0;G<3;G++){const Y=s(d,F+(G-1)*1.098,1.679,-.247);Y.rotation.x=-.12,a(Y,0,0,0,1.031,1.031,.074,xt),N(Y,0,0,.041,1.021,[4,11,14][G],x<0)}r(d,F,3.772,-.12,3.698,.055,.071,"#ffbc6a"),E(d,F,3.62,-.31,5.42,2.8,"#ff712b",.72),g(d,F,-.148,.28,6.5,1.6),a(d,F,1.007,-.314,3.886,.205,.999,It)}h(d,-3.458,2.398,.211,3.71,2.302,f.glass,!0),a(d,3.43,2.5,.015,.087,2.677,.192,It);for(const x of[3.78,4.95])B(d,[x,3.91,.183],[4.35,3.366,.21],.017,Nt);a(d,4.35,3.027,.18,1.62,.796,.115,xt),h(d,4.35,3.027,.244,1.55,.742,f.open),E(d,4.35,3,.35,2.46,1.6,"#fa166a",.38);for(let x=0;x<4;x++)a(d,(x-1.5)*.731,4.063,.065,.686,.414,.16,Nt);a(d,0,3.747,.15,2.955,.21,.19,It);for(const x of[-1,1]){const F=s(n,1.356*x,0,7.39);for(const G of[0,-1.295*x])a(F,G,1.79,0,.128,3.575,.148,Pn);for(const G of[.075,.918,3.524])a(F,-.644*x,G,0,1.23,.15,.145,Pn);a(F,-.644*x,.515,0,1.19,.719,.108,It),a(F,-.644*x,.515,.068,1.059,.521,.065,Pn);for(const G of[1.21,1.87])a(F,-x*1.16,G,.105,.108,.069,.206,Nt);I(F,-x*1.16,1.54,.209,.036,.036,.75,Nt),F.rotation.y=-x*.25,R.push(F)}for(let x=0;x<19;x++){const F=(x-9)*.602,G=x%2?"#b52d45":"#8f233b";a(d,F,4.227,.692,.603,.087,1.61,G).rotation.x=.465,a(d,F,3.779,1.413,.601,.229,.08,G),a(d,F,3.664,1.427,.599,.039,.088,"#ffd395"),a(d,F-.289,4.27,.717,.023,.031,1.63,"#ffaf7b").rotation.x=.465}for(const x of[-1,1])B(d,[x*5.48,3.36,.11],[x*5.48,3.82,1.33],.043,Nt);for(let x=0;x<2;x++){const F=(x-1)*5.56,G=y(d,[[F,3.712,1.43],[F+2.78,3.539,1.48],[F+5.56,3.712,1.43]],.018);for(let Y=0;Y<7;Y++){const ce=G.getPoint((Y+.5)/7);q(d,ce.x,ce.y-.11,ce.z,.82)}}a(d,0,5.574,-5.26,11.24,1.82,10.72,It),a(d,0,5.584,.25,11.608,2.055,.51,Dt),a(d,0,5.584,.535,11.392,1.922,.124,Nt),h(d,0,5.584,.625,11.284,1.836,f.marquee),E(d,-2.532,5.65,1.287,7,3.7,"#ff3c29",.43),E(d,2.861,5.58,1.277,6,3.2,"#ff2350",.42);for(const x of[4.56,6.62])a(d,0,x,-5.232,11.75,.157,11.68,xt);r(d,0,6.719,.573,11.43,.04,.04,"#fa7180"),a(d,0,6.754,-5.25,11.55,.162,11.35,Dt);for(const x of[-1,1]){const F=s(d,5.593*x,0,-5.261,x*Cn/2);a(F,0,3.21,0,10.694,6.57,.088,"#ffecef",f.brick);for(const G of[.09,1.064,4.544,6.336])a(F,0,G,.111,10.835,.158,.251,Dt);for(let G=0;G<3;G++)ne(F,-x*3.49+G*x*2.234,2.88,.135,2.015,[7,4,6][G]);for(let G=0;G<2;G++){I(F,3.868*x+G*.312,3.224,.215,.087,.087,6.536,"#64708b");for(const Y of[.56,2.034,4.039,5.754])I(F,3.868*x+G*.312,Y,.212,.126,.126,.119,xt)}a(F,0,4.782,.23,10.981,.161,.432,xt),r(F,0,4.675,.349,10.819,.065,.087,"#5bebe8");for(const G of[-3,0,3])E(F,G,4.51,.42,4.6,1.68,"#22e7ff",.41);for(let G=0;G<5;G++){a(F,x*(G*2.047-4.1),5.594,.068,1.849,1.162,.18,xt);for(let Y=0;Y<4;Y++)a(F,x*(G*2.047-4.1),5.246+Y*.23,.179,1.665,.128,.13,"#46506b")}}const U=s(d,0,0,-10.672,Cn);a(U,0,3.236,0,11.28,6.68,.093,"#ffecef",f.brick),a(U,-3.418,1.866,.145,2.343,3.901,.227,xt),a(U,-3.418,1.788,.272,2.062,3.635,.155,"#485076");for(let x=0;x<8;x++)a(U,-3.418,2+x*.124,.374,1.753,.081,.098,Dt);for(let x=0;x<2;x++)for(let F=0;F<3;F++)ne(U,F*2.083-.766,1.555+x*2.146,.184,1.85,x*3+F+8);for(const x of[-4.6,-2.32,4.67])I(U,x,3.28,.464,.074,.074,6.59,Dt);a(U,0,5.612,.24,9.013,1.619,.26,xt),h(U,0,5.612,.388,8.899,1.533,f.marquee);for(const x of[-3.417,2.34])q(U,x,4.53,.422,1.8);function ie(x,F,G,Y=1){const ce=s(d,x,F,G);ce.scale.setScalar(Y),a(ce,0,.798,0,2.723,1.606,1.374,"#81839c"),a(ce,0,.801,.705,2.537,1.389,.072,Dt),I(ce,-.512,.793,.765,.599,.599,.082,xt).rotation.x=Cn/2;for(let ve=0;ve<6;ve++){const Se=s(ce,-.512,.793,.82);Se.rotation.z=ve*Cn/3,a(Se,.305,0,0,.464,.222,.033,"#596081")}for(let ve=0;ve<5;ve++)L(ce,-.512,.793,.85,.105+ve*.119,.017,"#85849b");for(let ve=0;ve<9;ve++)a(ce,.73,.258+ve*.139,.791,.79,.084,.123,"#83859d");for(const ve of[-1,1])a(ce,ve*1.102,.048,0,.233,.161,1.611,xt)}ie(-2.079,6.872,-2.452,1.04),ie(-4.396,6.87,-2.2,.625),ie(-3.925,-.162,1.228,.59);for(const[x,F,G]of[[-4.661,10.384,-4.09],[4.654,9.169,-4.95],[-1.454,8.872,-7.84]]){I(d,x,(F+6.8)/2,G,.049,.078,F-6.8,Dt);for(let Y=0;Y<3;Y++)a(d,x,F-.341-.37*Y,G,.876+Y*.43,.058,.058,Dt);m(d,x,F,G,.07,"#ff677a",!1),E(d,x,F,G,.684,.718,"#ff3672",.87)}for(let x=0;x<3;x++)y(d,[[-4.67,10.083-x*.38,-4.09],[-1.588,8.156-x*.22,-5.45],[1.434,7.756-x*.22,-5.01],[4.65,8.825-x*.09,-4.95]],.035);const ee=s(d,2.456,8.279,-.777,.175);for(const x of[-.996,.996])a(ee,x,-.815,0,.113,1.954,.27,xt);I(ee,0,0,0,1.821,1.821,.366,xt).rotation.x=Cn/2,p(ee,new _i(1.804,.065,10,96),"#6dffff",0,0,.219,null,!1),p(ee,new _i(1.69,.026,8,96),"#ff986c",0,0,.23,null,!1),E(ee,0,0,-.3,7.66,7.66,"#21caff",.57);const $=p(n,new fa(1.652,96),"#ffffff",2.499,8.279,6.717,i.disc,!1);$.rotation.y=.175,P(n,"featured",2.456,8.279,6.47,3.472,3.462,.5);for(let x=0;x<9;x++){const F=[.43,.744,1.197,1.734,.951,1.311,.666,.973,.53][x],G=r(n,-.461-.281*x,6.843+F*.5,7.262,.132,1,.133,x%2?"#ff667e":"#ffa674");l.push({bar:G,h:F})}A(d,-5.247,-.147,1.871,1.589),A(d,5.158,-.149,1.174,1.496),A(d,5.811,-.149,1.766,.876);for(const x of[-1,1]){A(d,x*5.088,6.884,-.986,.696);for(let F=0;F<3;F++){const G=5+Math.floor(rt()*10);for(let Y=0;Y<G;Y++){const ce=m(d,x*(5.66+.135*F),6.917-Y*.158,.69+Math.sin(Y*1.75)*.102,.166,Zt(["#78b451","#397558","#569451"]));ce.scale.set(.77,1.16,.342),ce.rotation.z=(Y%2?.613:-.63)*x}}}const oe=s(d,3.29,.921,2.236,-.158);for(const x of[-1,1]){const F=s(oe,0,0,x*.294);F.rotation.x=-x*.246,u(F,0,0,0,1.647,1.896,.092);for(const G of[-.761,.761])u(F,G,-.079,0,.134,2.152,.151);x===1&&h(F,0,0,.055,1.378,1.732,f.chalk)}g(d,3.292,-.149,2.222,3.88,2.42),P(n,"featured",3.29,1,9.49,1.746,2.292,1.156),P(n,"store",0,3.22,1.917,11.331,6.861,10.823);const X=s(n,-7.288,-.52,10.041,.549),le=Object.entries(us),Z=1.153,de=(le.length-4)*Z,me=s(X,0,de,0);g(X,0,.036,0,3.9,3);for(let x=0;x<3;x++)a(X,0,.112+x*.148,0,1.183-x*.213,.193,1.181-x*.21,xt);I(X,0,3.742+de/2,0,.11,.16,6.731+de,Dt);for(const x of[.47,.66,1.611,5.92+de,6.438+de,7.22+de])I(X,0,x,0,.19,.19,.151,Nt);B(me,[-1.348,6.777,0],[1.348,6.777,0],.091,Dt);for(const x of[-1,1])B(me,[0,6.195,0],[x*.661,6.78,0],.055,Nt),I(me,x*1.168,6.528,0,.067,.067,.547,Dt),I(me,x*1.168,6.213,0,.171,.606,.351,It),I(me,x*1.168,6.031,0,.633,.633,.067,Nt),m(me,x*1.168,5.923,0,.391,"#fff6cc",!1),E(me,x*1.168,5.853,.317,3.31,3.31,x===1?"#ffaa51":"#ff4d78",1);const O=y(e,[[-7.288,6.534+de,10.041],[-7.318,6.318+de*.6,7.214],[-6.309,7.212,5.09],[-4.661,9.347,3.16]],.036);for(let x=2;x<10;x++){const F=O.getPoint(x*.095);q(e,F.x,F.y-.14,F.z,.988)}for(const[x,[F,[G,,,Y]]]of le.entries()){let Se=function(Oe,Ne,ke,Fe){const ze=new Zo,ft=[[-1.555,-.461],[1.36,-.461],[1.849,0],[1.36,.461],[-1.555,.461]];for(const[je,[J,re]]of ft.entries())ze[je?"lineTo":"moveTo"](ce*J*Oe,re*Oe);return ze.closePath(),p(ve,new Qo(ze,{depth:.116,bevelSegments:1,bevelSize:.032,bevelThickness:.029}),ke,0,0,Ne,null,Fe)};const ce=x%2?-1:1,ve=s(X,.124*ce,4.731+de-Z*x,.31);ve.rotation.z=ce*.035,Se(1,0,xt,!0),Se(.9,.107,Y,!1),h(ve,-ce*.049,0,.272,2.56,.69,f.pointer(G,Y)),P(ve,F,0,0,.121,3.392,.936,.432),E(ve,0,0,-.079,4.89,1.993,Y,.32),w.push({id:F,sign:ve})}return{targets:v,signs:w,doors:R,record:$,meters:l}}async function hu(e,n){const t=await du(n);n(72,"Setting up the listening station…");const i=new pn,s=new pn,a=[],u={};function S(J,re,pe,Te,Me,T,Ve){const _e=new pn;return re.updateWorldMatrix(!0,!1),_e.position.set(pe,Te,Me).applyMatrix4(re.matrixWorld),re.getWorldQuaternion(_e.quaternion),s.add(_e),u[J]={anchor:_e,width:T,height:Ve},_e}e.add(s);const I=new Map,m="#ffdbad",L="#c48669",b="#814138",g="#c58a42",E="#21191d",A=(J,re,pe,Te,Me)=>(re.position.set(pe,Te,Me),J.add(re),re),N=(J,re,pe,Te,Me=0)=>{const T=A(J,new pn,re,pe,Te);return T.rotation.y=Me,T};function p(J,re=!0,pe=!1){const Te=[J==null?void 0:J.id,re,pe].join("-");if(!I.has(Te)){const Me=re?is:rs;I.set(Te,new Me({map:J||null,vertexColors:!0,transparent:pe,depthWrite:!pe}))}return I.get(Te)}function f(J,re,pe,Te,Me,T,Ve,_e=!0,Be=!1){const ae=new lt(pe),Xe=new Float32Array(re.attributes.position.count*3);for(let Ie=0;Ie<Xe.length;Ie+=3)ae.toArray(Xe,Ie);return re.setAttribute("color",new Ei(Xe,3)),A(J,new Ft(re,p(Ve,_e,Be)),Te,Me,T)}const v=(J,re,pe,Te,Me,T,Ve,_e,Be,ae)=>f(J,new En(Me,T,Ve),_e,re,pe,Te,Be,ae),w=(J,re,pe,Te,Me,T,Ve,_e=m)=>v(J,re,pe,Te,Me,T,Ve,_e,t.wood),R=(J,re,pe,Te,Me,T,Ve,_e="#fff",Be=!0,ae=!1)=>f(J,new Mi(Me,T),_e,re,pe,Te,Ve,Be,ae),l=(J,re,pe,Te,Me,T,Ve,_e,Be=!0,ae=32)=>f(J,new ts(Me,T,Ve,ae),_e,re,pe,Te,null,Be),d=(J,re,pe,Te,Me,T,Ve=!0,_e=16)=>f(J,new ns(Me,_e,Math.ceil(_e*.625)),T,re,pe,Te,null,Ve),r=(J,re,pe,Te,Me,T,Ve)=>f(J,new _i(Me,T,6,36),Ve,re,pe,Te),h=J=>(J.rotation.x=-Math.PI/2,J);function B(J,re,pe,Te,Me,T,Ve=!1){const _e=R(J,re,pe,Te,Me,T,t.shade,"#1d0906",!1,!0);_e.material.opacity=.63,Ve||h(_e)}function P(J,re,pe,Te,Me,T,Ve="#ff882b",_e=.47){const Be=new jo(new es({map:t.glow,color:Ve,blending:di,opacity:_e,depthWrite:!1}));A(J,Be,re,pe,Te),Be.scale.set(Me,T,1)}const y=(J,re,pe,Te,Me,T,Ve)=>A(J,new ca(Me,T,Ve,1.6),re,pe,Te);function q(J,re,pe,Te,Me,T,Ve,_e){const Be=A(re,new Ft(new En(T,Ve,_e)),pe,Te,Me);Be.userData.id=J,a.push(Be)}function ne(J,re,pe,Te,Me,T,Ve=!1){const _e=Ve?t.projects[T%t.projects.length]:t.atlas,Be=R(J,re,pe,Te,Me,Me,_e);if(!Ve){const ae=Be.geometry.attributes.uv;for(let Xe=0;Xe<4;Xe++)ae.setXY(Xe,(T%4+.01+ae.getX(Xe)*.98)/4,(3-Math.floor(T/4)+.01+ae.getY(Xe)*.98)/4)}return Be}function U(J,re,pe,Te,Me,T,Ve,_e){const Be=N(J,re,pe,Te);w(Be,0,Ve*.37,-.25,Me,Ve*.74+.12,.09,b);for(let ae=0;ae<=Ve&&(w(Be,0,ae*.74,-.01,Me,.064,.5),w(Be,0,ae*.74-.048,.194,Me,.068,.09,L),v(Be,0,ae*.74+.018,.238,Me,.011,.023,g),ae!==Ve);ae++)if(ae)for(let Xe=0;Xe<T;Xe++){const Ie=Me/T,We=(Xe+.5)*Ie-Me/2,_=Math.min(.652,Ie-.028),o=N(Be,We,ae*.74+.041+_*.5,.09);o.rotation.x=-.15,v(o,0,0,0,_,_,.025,E),ne(o,0,0,.014,_,(_e+ae*3+Xe)%16)}else{for(let Xe=0;Xe<3;Xe++)R(Be,(Xe-1)*Me/3,.36,.095,Me/3,.69,t.spines);for(let Xe=1;Xe<3;Xe++)w(Be,(Xe/3-.5)*Me,.36,.08,.065,.73,.29)}for(const ae of[-1,1])w(Be,ae*Me/2,Ve*.37,-.02,.064,Ve*.74+.13,.51,L)}function ie(J,re,pe,Te,Me){const T=N(J,re,pe,Te);T.scale.setScalar(Me),B(T,0,.012,0,.89,.78),l(T,0,.225,0,.275,.205,.45,"#a6472c"),l(T,0,.415,0,.297,.29,.084,"#d97946"),l(T,0,.462,0,.265,.265,.015,"#332320");for(let Ve=0;Ve<28;Ve++){const _e=N(T,0,.45,0,rt()*6.28),Be=.36+rt()*.57,ae=(.9-Be)*1.6+rt()*.58;_e.rotation.order="YXZ",_e.rotation.x=ae,l(_e,0,Be*.37,0,.007,.012,Be*.78,"#686b27",!0,6);const Xe=d(_e,0,Be*.92,0,.148,Zt(["#5a8c40","#295a33","#93a439","#334824","#487538"]),!0,9);Xe.scale.set(.43+rt()*.38,1.1+rt()*.91,.15),Xe.rotation.x=.25+rt()*.65}}function ee(J,re,pe){const Te=N(i,J,re,pe);l(Te,0,(4.8-re)*.5,0,.013,.013,4.8-re,E),l(Te,0,.18,0,.07,.076,.2,g),l(Te,0,.1,0,.135,.37,.23,"#5d2d24"),l(Te,0,-.02,0,.38,.38,.045,g),l(Te,0,-.046,0,.35,.35,.01,"#ffdda1",!1),d(Te,0,-.073,0,.089,"#fff5be",!1),P(Te,0,-.16,.15,1.9,1.6,"#ff9b37",.75),y(Te,0,-.18,0,"#ffb865",6.1,5.4)}e.background=new lt("#090818"),e.add(new Jo("#e5c6dc","#967197",1.06)),y(i,0,2.9,3.7,"#ffd7b9",5.5,7),v(i,0,2.4,-3.26,11,4.8,.3,"#dbbfb6",t.plaster),v(i,0,4.89,1.93,11,.19,10.6,"#956c62",t.wood);for(let J=0;J<35;J++)for(let re=-1;re<=1;re++)w(i,re*3.66,-.09,J*.302-3.1,3.656,.175,.298,Zt([L,"#ce9379","#b77d5d","#e7b48b"]));h(R(i,-.29,.003,1.45,5,3.56,t.linen));for(let J=-1;J<7;J+=2)w(i,0,4.685,J,11,.22,.16,b);for(const J of[-1,1]){v(i,J*5.46,2.4,1.9,.21,4.8,10.6,"#9f7566",t.plaster);const re=N(i,5.34*J,0,1.2,-J*Math.PI/2);U(re,0,.23,.28,7.8,11,4,J===1?0:4);for(let pe=-4;pe<=4;pe++)w(re,pe,4.02,.05,.062,1.56,.05,L);for(const pe of[-3.8,3.8])ie(re,pe,.01,1.05,1.6);w(i,J*4.91,2.4,-2.94,.24,4.8,.22,b),w(i,J*2.6,4.01,-2.98,5.35,.18,.3,L)}U(i,-3.23,.23,-2.8,3.58,5,4,6);const $=N(i,-3.23,2.45,-2.5);w($,0,0,0,1.22,1.5,.07,b),v($,0,0,.036,1.15,1.43,.018,g),R($,0,0,.047,1.12,1.4,t.picks),S("picks",$,0,0,.049,1.12,1.4),q("picks",$,0,0,.035,1.22,1.5,.08),U(i,4.2,.23,-2.8,1.92,3,4,2),U(i,.97,.13,-2.8,4.54,6,1,3);for(let J=0;J<20;J++)w(i,-1.32+J*.225,2.48,-3.05,.216,3.1,.109,J%2?L:"#b06d61");for(const J of[-4.42,-1.88,4.12])ie(i,J,3.24,-2.86,.71);ie(i,-4.29,0,-1.47,1.8),ie(i,4,0,-1.27,1.46),y(i,-2.38,2.43,-1.86,"#ffb577",2.14,3.42),ee(-2.9,3.27,-.2),ee(3.21,3.32,-.44),R(i,-.21,3.1,-2.97,3,1.5,t.neon,"#fff",!1,!0),P(i,-.22,3,-2.83,4.5,2.61,"#ff330e",.55),y(i,-.15,2.6,-2.1,"#ff6427",3.5,3.2);const oe=N(i,2.03,2.42,-2.91);B(oe,0,-.07,-.076,2.7,2.97,!0),w(oe,0,0,0,1.55,2.04,.087,"#6c3b32"),v(oe,0,0,.041,1.47,1.96,.03,g),R(oe,0,0,.059,1.402,1.885,t.notes),S("wall",oe,0,0,.061,1.406,1.89),q("about",oe,0,0,0,1.56,2.05,.2),v(oe,0,1.14,.18,.076,.08,.34,g),v(oe,0,1.11,.34,.88,.1,.13,g),v(oe,0,1.053,.34,.83,.02,.09,"#fff1bb",null,!1),y(oe,0,.65,.61,"#ffbc6f",1.65,2.5);const X=N(i,-.48,0,-1.62);B(X,0,.012,0,4.9,2.4),w(X,0,.53,0,2.76,1.04,.84,L),w(X,0,1.084,0,2.92,.1,.96),v(X,0,.59,.427,2.61,.84,.026,E),R(X,0,.439,.45,2.54,.56,t.spines),w(X,0,.727,.46,2.68,.048,.11),v(X,0,.866,.5,2.19,.22,.12,"#b5a49a"),v(X,-.18,.883,.566,1.02,.1,.02,"#2f2824");for(let J=0;J<19;J++)v(X,-.63+J*.05,.887,.58,.008,.04,.01,"#ffbd54",null,!1);for(const J of[-.94,.55,.74,.93])l(X,J,.878,.58,.069,.069,.066,"#403133").rotation.x=Math.PI/2;for(const J of[-1,1]){const re=N(X,1.077*J,1.161,-.028,-J*.24);B(re,0,-.019,0,1.14,1),w(re,0,.465,0,.61,.93,.57),v(re,0,.466,.29,.552,.879,.025,"#563325");for(const[pe,Te]of[[.339,.221],[.709,.103]])l(re,0,pe,.32,Te,Te,.069,E).rotation.x=Math.PI/2,r(re,0,pe,.352,Te*.959,.011,g),r(re,0,pe,.362,Te*.797,.016,"#43332e"),d(re,0,pe,.37,Te*.371,"#382b28").scale.z=.48}const le=Math.max(0,ut.projects.findIndex(J=>J.id===ut.featured)),Z=N(X,0,2.023,-.553);w(Z,0,0,-.18,1.492,1.145,.41,m),v(Z,0,0,.043,1.433,1.081,.072,E),v(Z,0,.045,.082,1.349,.949,.029,"#131d20"),ne(Z,0,.045,.101,.917,le,!0);for(const J of[-1,1])for(let re=0;re<10;re++)v(Z,.563*J,-.294+re*.074,.102,.137,.024,.003,"#655042");w(Z,0,-.61,-.125,1.5,.098,.574,L),R(Z,0,-.474,.103,.24,.062,t.badge,"#fff",!1);for(const J of[-1,1])v(Z,.248*J,-.476,.093,.183,.005,.018,g);for(let J=0;J<3;J++)l(Z,.465+J*.09,-.477,.101,.03,.03,.043,J===2?"#ffa555":g,J!==2).rotation.x=Math.PI/2;S("tv",Z,0,.045,.106,1.325,.936),v(X,0,1.208,.02,1.35,.14,.826,E),v(X,0,1.279,.02,1.318,.035,.793,"#c7b6a0"),l(X,-.13,1.329,.022,.371,.371,.079,E);const de=f(s,new fa(.366,64),"#fff",-.61,1.372,-1.598,t.disc);h(de),l(X,-.13,1.386,.022,.015,.015,.04,g),l(X,.467,1.355,-.231,.093,.093,.136,E);const me=N(X,.467,1.441,-.231,-.49);v(me,0,0,.22,.027,.03,.519,"#e3d6c1"),v(me,0,-.025,.493,.092,.07,.12,"#482d27"),l(X,-.556,1.322,.308,.043,.043,.052,"#aa3722"),q("featured",X,0,1.37,-.157,2.91,2.5,1.26),P(X,0,1.96,-.18,2.3,1.55,"#ff7827",.18),y(X,0,1.96,.35,"#ffbd77",.95,1.62);const O=N(i,-2.163,0,.964,.19);B(O,0,.014,0,5.35,2.83),w(O,0,.508,0,3.08,.94,1.27,L),w(O,0,.496,.632,2.99,.76,.04,b),w(O,0,.884,0,3.16,.081,1.364),w(O,0,1.024,.606,3.14,.316,.062),w(O,0,1.173,.641,3.15,.042,.074,L),w(O,0,1.19,-.606,3.14,.592,.065,L);const x=["#ffdc9e","#733425","#aa7748","#98341e","#364d59","#ffecc2","#b1573c"],F=S("rack",O,0,1.585,.47,3.16,.93);F.rotateX(-.19);const G=.653,Y=t.projects.map((J,re)=>{const pe=S("lp"+re,O,(re%4-1.5)*.768,1.36,.47,G,G);return pe.rotateX(-.19),v(pe,0,0,-.018,.665,.665,.033,"#ffd699"),ne(pe,0,0,0,G,re,!0),pe.visible=re<4,{sleeve:pe,slot:re,rest:pe.position.clone(),goal:pe.position.clone()}}),ce=S("insert",F,0,0,0,G,G);v(ce,0,0,-.013,.664,.664,.024,"#f7dfb1"),ce.visible=!1;for(let J=0;J<=4;J++){const re=(J-2)*.768;if(w(O,re,1.047,0,.043,.31,1.237),w(O,re,.475,.688,.052,.82,.085,L),J===4)break;R(O,re+.384,.492,.681,.714,.704,t.spines);for(let pe=1;pe<27;pe++){const Te=N(O,re+.38+rt()*.012,1.275+pe*.011+rt()*.03,.437-pe*.036);Te.rotation.x=-.21-rt()*.074,Te.rotation.z=(rt()-.5)*.06,v(Te,0,0,0,.66,.65,.027,Zt(x)),pe===1&&ne(Te,0,0,.014,.648,4+J),(pe===13||pe===25)&&R(Te,0,.364,.019,.36,.108,t.label(pe===13?["JAZZ","INDIE","SOUL","POP"][J]:["A – E","F – L","M – R","S – Z"][J]))}R(O,re+.389,1.03,.643,.357,.098,t.label(["₹ 690","₹ 520","₹ 750","₹ 480"][J]))}q("work",O,0,.97,0,3.199,1.914,1.37),ie(i,-3.89,.01,.93,1.3);const ve=N(i,2.462,0,.498,-.28);B(ve,0,.014,0,4.69,2.64),w(ve,0,.557,0,2.26,1.101,1.07,L);for(let J=0;J<15;J++)w(ve,(J-7)*.15,.613,.539,.143,1.04,.062,J%2?L:"#d29c83");w(ve,0,.097,0,2.37,.138,1.155,b),w(ve,0,1.114,0,2.43,.158,1.22,b),w(ve,0,1.194,0,2.494,.082,1.279),v(ve,0,1.104,.617,2.395,.022,.035,g);const Se=N(ve,.63,1.235,-.115,-.17);B(Se,0,.008,0,1.35,1),v(Se,0,.097,0,.723,.192,.608,"#573632"),v(Se,0,.1,.313,.633,.082,.02,E),v(Se,0,.238,0,.68,.147,.55,"#b5aa8f"),v(Se,0,.404,-.145,.644,.35,.286,"#c9b799"),v(Se,0,.45,.005,.496,.158,.03,"#34312c"),R(Se,0,.452,.026,.402,.109,t.label(ut.store.name.toUpperCase()));for(let J=0;J<7;J++)for(let re=0;re<3;re++)v(Se,(J-3)*.078,.321,.066+.074*re,.063,.028,.058,J===6?"#9c4230":E);l(Se,0,.583,-.144,.068,.068,.319,"#e6d9bc").rotation.z=Math.PI/2;const Oe=N(ve,-.082,1.517,.346,-.09);Oe.rotateX(-.18),w(Oe,0,0,0,.877,.569,.08);for(let J=0;J<4;J++)v(Oe,0,0,.047+.009*J,.839,.519,.008,J%2?"#fcdaa5":L);R(Oe,0,0,.081,.826,.502,t.card,"#fff",!1),S("card",Oe,0,0,.083,.833,.515),ie(ve,.976,1.237,.286,.41);const Ne=N(ve,-.72,1.237,-.08);B(Ne,0,.01,0,.88,.65),l(Ne,0,.038,0,.151,.197,.075,g),l(Ne,0,.352,0,.022,.033,.6,g),d(Ne,0,.19,0,.066,g),l(Ne,0,.655,0,.158,.302,.269,"#ff9f42",!1),l(Ne,0,.52,0,.304,.304,.02,"#ffe498",!1),d(Ne,0,.812,0,.037,g),y(Ne,0,.418,0,"#ffac45",1.43,1.98),P(Ne,0,.568,.22,1.3,1.11,"#ff9223",.61),q("contact",ve,0,1,0,2.48,2.01,1.29),ie(i,3.84,0,1.658,1.34);const ke=N(s,-.38,3.955,-.833);l(i,-.38,4.424,-.833,.035,.035,.76,E),l(i,-.38,4.072,-.833,.13,.169,.184,g),l(i,-.38,3.97,-.833,.211,.197,.126,E);for(let J=0;J<5;J++){const re=N(ke,0,0,0,J*Math.PI*.4);w(re,.825,0,0,1.32,.041,.3,"#bb8358").rotation.x=.19,v(re,.213,0,0,.339,.062,.094,g)}const Fe=new pn;e.add(Fe);const ze=new pn,ft=pu(ze,Fe,{tx:t,group:N,box:v,board:w,flat:R,cyl:l,ball:d,ring:r,ground:h,shadow:B,halo:P,plant:ie,cover:ne,piece:f});return je(i,e),je(ze,Fe),n(89,"Switching on the neon…"),{fan:ke,spinning:de,targets:a,street:Fe,exterior:ft,prints:u,sleeves:Y};function je(J,re){J.updateMatrixWorld(!0);const pe=new Map,Te=[];J.traverse(Me=>{if(Me.isLight||Me.isSprite||Me.userData.id)Te.push(Me);else if(Me.isMesh){const T=pe.get(Me.material)||[];T.push(Me.geometry.applyMatrix4(Me.matrixWorld)),pe.set(Me.material,T)}});for(const Me of Te)Me.userData.id?(Me.matrixWorld.decompose(Me.position,Me.quaternion,Me.scale),Me.removeFromParent(),Me.updateMatrixWorld()):re.attach(Me);for(const[Me,T]of pe){const Ve=lu(T);re.add(new Ft(Ve,Me)),T.forEach(_e=>_e.dispose())}}}const mu={work:{spot:[-2.05,1.32,1.125]},featured:{spot:[-.49,1.56,-1.28]},about:{spot:[2.05,2.45,-2.71]},contact:{spot:[2.54,1.624,.47]},picks:{spot:[-3.23,2.45,-2.45]}};async function vu(e,n,t,i,s,a,u){const S=new ou({canvas:e,context:n,antialias:!0,alpha:!1});S.debug.onShaderError=()=>{throw new Error("3D shader compilation failed")};const I=new as,m=await hu(I,a),{spinning:L,fan:b,targets:g,street:E,exterior:A}=m,N=su(m,t,ae);let p=!1;a(94,"Lighting up the street…");const{clamp:f,lerp:v,smoothstep:w}=mn,R=e.parentElement,l=new os("#391921",.026),d=[...document.querySelectorAll(".street-label")];let r=!0,h=.354,B=.178,P=1,y=0,q=0,ne=0,U=0,ie="",ee=0;const $=2.15;let oe=$;const X=document.querySelector(".sound"),le=new Ye,Z=new Ye,de=new Ye,me=new Ye,O=new Map,x=C=>w(C,0,1),F=C=>Math.atan2(Math.sin(C),Math.cos(C)),G=new kn(54,1,.048,420),Y=new ss,ce=new Rt,ve=[...document.querySelectorAll(".spot")].map(C=>({element:C,pos:new Ye(...mu[C.dataset.id].spot)})),Se=new Ye,Oe=new Ye,Ne=new Ye,ke=new Ye;let Fe,ze,ft=0,je=0,J,re=54,pe=!1,Te=!0,Me=0,T=0,Ve=0,_e,Be=!0;function ae(){if(!pe)return;const C=Fe<ze;if(r&&y>0){Te=!0,Q();return}if(J)re=N.fit(Fe,ze,Oe,Ne);else{const j=Fe/ze,M=C?6.21:6.56;Se.set(C?-.08:-.24,C?1.55:1.69,-.51);const K=(C?.099:.327)+ft;Oe.set(Se.x+Math.sin(K)*M,(C?3.45:2.8)+je*1.65,Se.z+Math.cos(K)*M),Ne.copy(Se),Ne.y-=je*.77,re=C?mn.clamp(103-39*j,65,90):mn.clamp(mn.radToDeg(2*Math.atan(4.32/((M-.8)*j))),50,67)}Te=!0,Q()}function Xe(){if(pe&&(Fe=e.clientWidth,ze=e.clientHeight,!(!Fe||!ze))){if(S.setPixelRatio(Math.min(devicePixelRatio,1.6,Math.sqrt(21e5/(Fe*ze)))),S.setSize(Fe,ze,!1),G.aspect=Fe/ze,!r)for(const C of ve)C.width=C.element.offsetWidth,C.height=C.element.offsetHeight;ae()}}function Ie(C,j){r?(h=F(h+C),B=f(B+j,.02,.68)):(ft=f(ft+C,-.72,.466),je=f(je+j,-.44,.71)),ae()}function We(C){var j;return ce.set(C.clientX/Fe*2-1,1-2*C.clientY/ze),Y.setFromCamera(ce,G),(j=Y.intersectObjects(r?A.targets:g,!1)[0])==null?void 0:j.object.userData.id}e.addEventListener("pointerdown",C=>{if(C.button===0){if(O.set(C.pointerId,new Rt(C.clientX,C.clientY)),e.setPointerCapture(C.pointerId),O.size>1){_e&&(_e.active=!0);return}_e={id:C.pointerId,x:C.clientX,y:C.clientY,startX:C.clientX,startY:C.clientY,active:!1}}}),e.addEventListener("pointermove",C=>{var j,M;if(r&&O.size===2){const[K,W]=[...O.values()],he=K.distanceTo(W);(j=O.get(C.pointerId))==null||j.set(C.clientX,C.clientY),P=f(P*K.distanceTo(W)/Math.max(1,he),.74,1.64),_e&&(_e.x=C.clientX,_e.y=C.clientY),ae();return}if((M=O.get(C.pointerId))==null||M.set(C.clientX,C.clientY),!_e){if(R.classList.contains("travelling"))return;ie=We(C)||"",e.style.cursor=ie?"pointer":"grab",r&&!t.matches&&(U=(C.clientX/Fe-.5)*.103),Q();return}C.pointerId===_e.id&&(!_e.active&&Math.hypot(C.clientX-_e.startX,C.clientY-_e.startY)<5||(_e.active=!0,e.style.cursor="grabbing",Ie(-(C.clientX-_e.x)*(r?5.4:1.65)/Fe,(C.clientY-_e.y)*(r?.96:1.43)/ze),_e.x=C.clientX,_e.y=C.clientY))}),e.addEventListener("pointerup",C=>{if(O.delete(C.pointerId),C.pointerId!==(_e==null?void 0:_e.id))return;const j=!_e.active&&We(C);_e=null,e.style.cursor="",j&&!R.classList.contains("travelling")&&i(j)}),e.addEventListener("lostpointercapture",C=>{O.delete(C.pointerId),C.pointerId===(_e==null?void 0:_e.id)&&(_e=null),e.style.cursor=""}),e.addEventListener("pointerleave",()=>{ie="",U=0,Q()}),e.addEventListener("wheel",C=>{r&&(C.preventDefault(),P=f(P*Math.exp(-C.deltaY*.001),.74,1.64),ae())},{passive:!1}),d.forEach(C=>{C.onfocus=()=>{ie=C.dataset.sign,h=.354,P=1,B=.178,ae()},C.onblur=()=>{ie="",Q()}}),e.addEventListener("keydown",C=>{if(r&&["Home","-","=","+"].includes(C.key)){C.key==="Home"?(h=.354,B=.178,P=1):P=f(P+(C.key==="-"?-.11:.11),.74,1.64),C.preventDefault(),ae();return}const j={ArrowLeft:[.115,0],ArrowRight:[-.115,0],ArrowUp:[0,-.1],ArrowDown:[0,.1],Home:[-ft,-je]}[C.key];j&&(C.preventDefault(),Ie(...j))});function _(){const C=[];for(const j of ve){ke.copy(j.pos).project(G);const M=f((ke.x+1)*Fe*.5-j.width*.5,10,Fe-j.width-10),K=Math.min(124,ze*.17),W=ze-j.height-Math.min(118,ze*.2),he=f((1-ke.y)*ze*.5-j.height*.5,K,W),ue=C.filter(Ge=>M<Ge.x+Ge.width+8&&M+j.width+8>Ge.x),we=[he,K,W,...ue.flatMap(Ge=>[Ge.y-j.height-10,Ge.y+Ge.height+10])].sort((Ge,se)=>Math.abs(Ge-he)-Math.abs(se-he)).find(Ge=>Ge>=K&&Ge<=W&&ue.every(se=>Ge+j.height+8<=se.y||Ge>=se.y+se.height+8))??he;C.push({x:M,y:we,width:j.width,height:j.height}),j.element.style.transform=`translate3d(${Math.round(M)}px,${Math.round(we)}px,0)`}}const o=new Ye;let H=h,fe=B,te=P;function Ee(C){const j=Be||t.matches?1:1-Math.exp(-C*(N.zoomed?6.6:10.5)),M=r?0:1;y=t.matches?M:y+f(M-y,-C/1.54,C/1.54),Math.abs(y-M)<.001&&(y=M);const K=y!==M;R.classList.toggle("travelling",K);const W=y<1;(t.matches||!W)&&(oe=$);const he=oe!==null&&oe<$;he&&(oe+=C),E.visible=W,I.fog=W?null:l;const ue=W?1:j;G.position.lerp(Oe,ue),o.lerp(Ne,ue),G.fov+=(re-G.fov)*ue;let ge=G.fov,we=0;if(W){ne+=(U-ne)*j,H+=F(h-H)*j,fe+=(B-fe)*j,te+=(P-te)*j;const Ge=Fe/ze,se=Ge<.81,He=t.matches?0:ne+Math.sin(q*.48)*.025,qe=x(y/.47),be=x(y/.83),tt=x((y-.57)/.43),ht=w(y,.08,.54),Lt=1-mn.smootherstep(oe??0,0,$),xn=F(H+He-.19*Lt)*(1-qe),cn=v(4.14+.4*Lt,2.05,qe),Qn=Math.max(38.5,43.1/Ge)/te,fn=v(Qn*(1+.62*Lt),4.25,be),dn=(fe+.075*Lt)*(1-qe),Bt=-(1-qe)*(1.36+.5*(1-w(Ge,.75,1.35)));le.set(Bt+fn*Math.sin(xn)*Math.cos(dn),cn+fn*Math.sin(dn),2.72+fn*Math.cos(xn)*Math.cos(dn)),Z.set(Bt,cn,v(2.72,-1,qe)),me.copy(le).lerp(Oe,tt),de.copy(Z).lerp(Ne,tt),G.position.copy(me),G.lookAt(de),we=v(se?.081:.069,0,qe),ge=v(29.5,re,w(y,.28,1)),ee=v(ee,ie==="store"&&!t.matches?.38:0,j),A.doors.forEach((Xt,Gt)=>{Xt.rotation.y=(Gt===0?1:-1)*(.16+ee*(1-ht)+ht*1.44)}),A.record.rotation.z=-q*.54;const un=X.getAttribute("aria-pressed")==="true";A.meters.forEach(({bar:Xt,h:Gt},qt)=>{const On=Math.sin(q*(un?6:2.4)+qt*1.35),Tn=Gt*(t.matches?1:1+(un?.36:.1)*On);Xt.scale.y=Tn,Xt.position.y=6.843+Tn/2});for(const{id:Xt,sign:Gt}of A.signs){const qt=ie===Xt;Gt.scale.setScalar(v(Gt.scale.x,qt?1.135:1,j)),Gt.position.z=qt?.57:.31}}else G.lookAt(o);G.fov=ge,G.setViewOffset(Fe,ze,0,we*ze,Fe,ze),G.updateMatrixWorld(),!J&&!r&&_(),Te=he||K||!W&&j!==1&&(G.position.distanceTo(Oe)>.001||o.distanceTo(Ne)>.001||Math.abs(G.fov-re)>.015),!Te&&!W&&(G.position.copy(Oe),G.lookAt(Ne),G.fov=re,G.updateProjectionMatrix(),G.updateMatrixWorld()),Be=!1}function xe(C){if(Me=0,!pe||document.hidden)return;if(!Te&&C-Ve<32){Q();return}const j=Math.min(.2,Math.max(0,(C-T)/1e3));T=Ve=C;try{t.matches||(q+=j),(Te||r)&&Ee(j),t.matches||(b.rotation.y+=j*.56,L.rotation.z-=j*1.42);const M=y>.94&&G.position.distanceTo(Oe)<(N.zoomed?.12:.49)&&Math.abs(G.fov-re)<8;N.update(G,Fe,ze,j,M),S.render(I,G),p||(p=!0,u()),(Te||!t.matches)&&Q()}catch(M){pe=!1,s(M)}}function Q(){!Me&&pe&&!document.hidden&&(Me=requestAnimationFrame(xe))}return window.addEventListener("resize",Xe),t.addEventListener("change",ae),document.addEventListener("visibilitychange",Q),{startReveal(){oe===null&&(oe=0,Q())},show(C,j,M){const K=C==="home"&&!j;pe||(Be=!0,T=performance.now(),y=K?0:1,oe=K&&!p&&!t.matches?null:$),K&&pe&&y===1&&(Oe.copy(G.position),Ne.copy(o),re=G.fov),pe=!0,ie="",J=j,r=K,N.show(j,M),e.tabIndex=j?-1:0,e.setAttribute("aria-hidden",String(!!j)),e.setAttribute("aria-label",K?"Street view. Drag or use arrow keys to rotate. Tab to visit a sign.":"Shop interior. Drag or use arrow keys to look around. Tab to explore the objects."),Xe()},stop(){pe=!1,N.show(""),cancelAnimationFrame(Me),Me=0,_e=null,O.clear()}}}export{vu as createShop};
