import{U as kt,c as ba,N as Yt,S as _i,C as ct,R as Ca,e as ft,w as it,V as Lt,l as Ci,M as yt,F as Pa,a as Br,W as Pi,b as Wt,d as ut,L as on,H as $t,D as qt,B as wt,f as Ln,g as ze,p as La,h as Li,i as wa,j as Da,A as Tn,O as Ua,k as Ia,m as Na,n as ya,o as Oa,q as Fa,r as Ba,s as Ga,t as Ha,u as Va,v as ka,x as Wa,y as za,z as Xa,Z as qa,E as Ya,G as li,I as Ka,J as Qn,K as Ot,P as Bn,Q as $a,T as sn,X as Za,Y as Qa,_ as Gr,$ as Ja,a0 as Hr,a1 as ja,a2 as Vr,a3 as eo,a4 as to,a5 as no,a6 as mn,a7 as Rt,a8 as gi,a9 as vi,aa as Ft,ab as Vn,ac as io,ad as hn,ae as Cn,af as _n,ag as wn,ah as jt,ai as Dn,aj as kr,ak as cn,al as wi,am as ro,an as ao,ao as ln,ap as gn,aq as lt,ar as oo,as as kn,at as so,au as Jn,av as en,aw as lo,ax as co,ay as fo,az as un,aA as je,aB as uo,aC as Wr,aD as zr,aE as Xr,aF as qn,aG as qr,aH as Yr,aI as po,aJ as ho,aK as mo,aL as _o,aM as go,aN as vo,aO as So,aP as Eo,aQ as Di,aR as Mo,aS as Wn,aT as xo,aU as Ui,aV as Ii,aW as ci,aX as To,aY as Ni,aZ as Ao,a_ as vn,a$ as fi,b0 as Si,b1 as Kr,b2 as $r,b3 as di,b4 as Zr,b5 as Ro,b6 as bo,b7 as Co,b8 as Po,b9 as Qr,ba as Lo,bb as wo,bc as Do,bd as jn,be as ei,bf as ti,bg as ni,bh as yi,bi as Oi,bj as Fi,bk as Bi,bl as Gi,bm as Hi,bn as Vi,bo as ki,bp as Wi,bq as ui,br as zi,bs as Xi,bt as qi,bu as Yi,bv as Ki,bw as $i,bx as Zi,by as Qi,bz as Ji,bA as ji,bB as er,bC as tr,bD as nr,bE as ir,bF as rr,bG as ar,bH as or,bI as sr,bJ as lr,bK as cr,bL as pi,bM as fr,bN as Jr,bO as dr,bP as jr,bQ as Uo,bR as Io,bS as ur,bT as Pt,bU as No,bV as ea,bW as ta,bX as na,bY as ia,bZ as ra,b_ as aa,b$ as oa,c0 as ii,c1 as ri,c2 as sa,c3 as Yn,c4 as Un,c5 as yo,c6 as Oo,c7 as Fo,c8 as Bo,c9 as Go,ca as Ho,cb as Vo,cc as ko,cd as Wo,ce as zo,cf as pn,cg as Xo,ch as qo,ci as la,cj as hi,ck as ca,cl as Yo,cm as Ko,cn as $o,co as Zo,cp as dn,cq as Qo,cr as Jo,cs as jo,ct as es,cu as ts,cv as ns,cw as is,cx as rs,cy as as,cz as os}from"./three-core-ejLU5F2j.js";import{f as ss,p as mt,a as ls,b as cs,e as _t,i as zn,c as fs}from"./index-pBkD0rR_.js";/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function fa(){let e=null,n=!1,t=null,i=null;function c(r,d){i=e.requestAnimationFrame(c),t(r,d)}return{start:function(){n!==!0&&t!==null&&e!==null&&(i=e.requestAnimationFrame(c),n=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(i),n=!1},setAnimationLoop:function(r){t=r},setContext:function(r){e=r}}}function ds(e){const n=new WeakMap;function t(M,I){const p=M.array,P=M.usage,D=p.byteLength,v=e.createBuffer();e.bindBuffer(I,v),e.bufferData(I,p,P),M.onUploadCallback();let E;if(p instanceof Float32Array)E=e.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)E=e.HALF_FLOAT;else if(p instanceof Uint16Array)M.isFloat16BufferAttribute?E=e.HALF_FLOAT:E=e.UNSIGNED_SHORT;else if(p instanceof Int16Array)E=e.SHORT;else if(p instanceof Uint32Array)E=e.UNSIGNED_INT;else if(p instanceof Int32Array)E=e.INT;else if(p instanceof Int8Array)E=e.BYTE;else if(p instanceof Uint8Array)E=e.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)E=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:v,type:E,bytesPerElement:p.BYTES_PER_ELEMENT,version:M.version,size:D}}function i(M,I,p){const P=I.array,D=I.updateRanges;if(e.bindBuffer(p,M),D.length===0)e.bufferSubData(p,0,P);else{D.sort((E,R)=>E.start-R.start);let v=0;for(let E=1;E<D.length;E++){const R=D[v],N=D[E];N.start<=R.start+R.count+1?R.count=Math.max(R.count,N.start+N.count-R.start):(++v,D[v]=N)}D.length=v+1;for(let E=0,R=D.length;E<R;E++){const N=D[E];e.bufferSubData(p,N.start*P.BYTES_PER_ELEMENT,P,N.start,N.count)}I.clearUpdateRanges()}I.onUploadCallback()}function c(M){return M.isInterleavedBufferAttribute&&(M=M.data),n.get(M)}function r(M){M.isInterleavedBufferAttribute&&(M=M.data);const I=n.get(M);I&&(e.deleteBuffer(I.buffer),n.delete(M))}function d(M,I){if(M.isInterleavedBufferAttribute&&(M=M.data),M.isGLBufferAttribute){const P=n.get(M);(!P||P.version<M.version)&&n.set(M,{buffer:M.buffer,type:M.type,bytesPerElement:M.elementSize,version:M.version});return}const p=n.get(M);if(p===void 0)n.set(M,t(M,I));else if(p.version<M.version){if(p.size!==M.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(p.buffer,M,I),p.version=M.version}}return{get:c,remove:r,update:d}}var us=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ps=`#ifdef USE_ALPHAHASH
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
#endif`,hs=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ms=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_s=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gs=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vs=`#ifdef USE_AOMAP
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
#endif`,Ss=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Es=`#ifdef USE_BATCHING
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
#endif`,Ms=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xs=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ts=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,As=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Rs=`#ifdef USE_IRIDESCENCE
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
#endif`,bs=`#ifdef USE_BUMPMAP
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
#endif`,Cs=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ps=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ls=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ws=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ds=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Us=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Is=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ns=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ys=`#define PI 3.141592653589793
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
} // validated`,Os=`vec3 transformedNormal = objectNormal;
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
#endif`,Fs=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bs=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gs=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hs=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vs="gl_FragColor = linearToOutputTexel( gl_FragColor );",ks=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ws=`#ifdef USE_ENVMAP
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
#endif`,zs=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Xs=`#ifdef USE_ENVMAP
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
#endif`,qs=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ys=`#ifdef USE_ENVMAP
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
#endif`,Ks=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$s=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zs=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qs=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Js=`#ifdef USE_GRADIENTMAP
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
}`,js=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,el=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,tl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,nl=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,il=`#ifdef USE_ENVMAP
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
#endif`,rl=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,al=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ol=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ll=`PhysicalMaterial material;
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
#endif`,cl=`uniform sampler2D dfgLUT;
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
}`,fl=`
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
#endif`,dl=`#if defined( RE_IndirectDiffuse )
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
#endif`,ul=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pl=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,hl=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ml=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_l=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gl=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vl=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Sl=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,El=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ml=`#if defined( USE_POINTS_UV )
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
#endif`,xl=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Tl=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Al=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Rl=`#if defined( USE_MORPHCOLORS )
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
#endif`,bl=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cl=`#ifdef USE_MORPHTARGETS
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
#endif`,Pl=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ll=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,wl=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Dl=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ul=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Il=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Nl=`#ifdef USE_NORMALMAP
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
#endif`,yl=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ol=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fl=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Bl=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gl=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Hl=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Vl=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kl=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wl=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zl=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xl=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ql=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Yl=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kl=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$l=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Zl=`float getShadowMask() {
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
}`,Ql=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jl=`#ifdef USE_SKINNING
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
#endif`,jl=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ec=`#ifdef USE_SKINNING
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
#endif`,tc=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,nc=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ic=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rc=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ac=`#ifdef USE_TRANSMISSION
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
#endif`,oc=`#ifdef USE_TRANSMISSION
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
#endif`,sc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cc=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fc=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const dc=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,uc=`uniform sampler2D t2D;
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
}`,pc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hc=`uniform float backgroundBlurriness;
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
}`,mc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_c=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gc=`#include <common>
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
}`,vc=`#if DEPTH_PACKING == 3200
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
}`,Sc=`#define DISTANCE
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
}`,Ec=`#define DISTANCE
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
}`,Mc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xc=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tc=`uniform float scale;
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
}`,Ac=`uniform vec3 diffuse;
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
}`,Rc=`#include <common>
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
}`,bc=`uniform vec3 diffuse;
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
}`,Cc=`#define LAMBERT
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
}`,Pc=`#define LAMBERT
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
}`,Lc=`#define MATCAP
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
}`,wc=`#define MATCAP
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
}`,Dc=`#define NORMAL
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
}`,Uc=`#define NORMAL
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
}`,Ic=`#define PHONG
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
}`,Nc=`#define PHONG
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
}`,yc=`#define STANDARD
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
}`,Oc=`#define STANDARD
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
}`,Fc=`#define TOON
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
}`,Bc=`#define TOON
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
}`,Gc=`uniform float size;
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
}`,Hc=`uniform vec3 diffuse;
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
}`,Vc=`#include <common>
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
}`,kc=`uniform vec3 color;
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
}`,Wc=`uniform float rotation;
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
}`,zc=`uniform vec3 diffuse;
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
}`,$e={alphahash_fragment:us,alphahash_pars_fragment:ps,alphamap_fragment:hs,alphamap_pars_fragment:ms,alphatest_fragment:_s,alphatest_pars_fragment:gs,aomap_fragment:vs,aomap_pars_fragment:Ss,batching_pars_vertex:Es,batching_vertex:Ms,begin_vertex:xs,beginnormal_vertex:Ts,bsdfs:As,iridescence_fragment:Rs,bumpmap_pars_fragment:bs,clipping_planes_fragment:Cs,clipping_planes_pars_fragment:Ps,clipping_planes_pars_vertex:Ls,clipping_planes_vertex:ws,color_fragment:Ds,color_pars_fragment:Us,color_pars_vertex:Is,color_vertex:Ns,common:ys,defaultnormal_vertex:Os,displacementmap_pars_vertex:Fs,displacementmap_vertex:Bs,emissivemap_fragment:Gs,emissivemap_pars_fragment:Hs,colorspace_fragment:Vs,colorspace_pars_fragment:ks,envmap_fragment:Ws,envmap_common_pars_fragment:zs,envmap_pars_fragment:Xs,envmap_pars_vertex:qs,envmap_physical_pars_fragment:il,envmap_vertex:Ys,fog_vertex:Ks,fog_pars_vertex:$s,fog_fragment:Zs,fog_pars_fragment:Qs,gradientmap_pars_fragment:Js,lightmap_pars_fragment:js,lights_lambert_fragment:el,lights_lambert_pars_fragment:tl,lights_pars_begin:nl,lights_toon_fragment:rl,lights_toon_pars_fragment:al,lights_phong_fragment:ol,lights_phong_pars_fragment:sl,lights_physical_fragment:ll,lights_physical_pars_fragment:cl,lights_fragment_begin:fl,lights_fragment_maps:dl,lights_fragment_end:ul,lightprobes_pars_fragment:pl,logdepthbuf_fragment:hl,logdepthbuf_pars_fragment:ml,logdepthbuf_pars_vertex:_l,logdepthbuf_vertex:gl,map_fragment:vl,map_pars_fragment:Sl,map_particle_fragment:El,map_particle_pars_fragment:Ml,metalnessmap_fragment:xl,metalnessmap_pars_fragment:Tl,morphinstance_vertex:Al,morphcolor_vertex:Rl,morphnormal_vertex:bl,morphtarget_pars_vertex:Cl,morphtarget_vertex:Pl,normal_fragment_begin:Ll,normal_fragment_maps:wl,normal_pars_fragment:Dl,normal_pars_vertex:Ul,normal_vertex:Il,normalmap_pars_fragment:Nl,clearcoat_normal_fragment_begin:yl,clearcoat_normal_fragment_maps:Ol,clearcoat_pars_fragment:Fl,iridescence_pars_fragment:Bl,opaque_fragment:Gl,packing:Hl,premultiplied_alpha_fragment:Vl,project_vertex:kl,dithering_fragment:Wl,dithering_pars_fragment:zl,roughnessmap_fragment:Xl,roughnessmap_pars_fragment:ql,shadowmap_pars_fragment:Yl,shadowmap_pars_vertex:Kl,shadowmap_vertex:$l,shadowmask_pars_fragment:Zl,skinbase_vertex:Ql,skinning_pars_vertex:Jl,skinning_vertex:jl,skinnormal_vertex:ec,specularmap_fragment:tc,specularmap_pars_fragment:nc,tonemapping_fragment:ic,tonemapping_pars_fragment:rc,transmission_fragment:ac,transmission_pars_fragment:oc,uv_pars_fragment:sc,uv_pars_vertex:lc,uv_vertex:cc,worldpos_vertex:fc,background_vert:dc,background_frag:uc,backgroundCube_vert:pc,backgroundCube_frag:hc,cube_vert:mc,cube_frag:_c,depth_vert:gc,depth_frag:vc,distance_vert:Sc,distance_frag:Ec,equirect_vert:Mc,equirect_frag:xc,linedashed_vert:Tc,linedashed_frag:Ac,meshbasic_vert:Rc,meshbasic_frag:bc,meshlambert_vert:Cc,meshlambert_frag:Pc,meshmatcap_vert:Lc,meshmatcap_frag:wc,meshnormal_vert:Dc,meshnormal_frag:Uc,meshphong_vert:Ic,meshphong_frag:Nc,meshphysical_vert:yc,meshphysical_frag:Oc,meshtoon_vert:Fc,meshtoon_frag:Bc,points_vert:Gc,points_frag:Hc,shadow_vert:Vc,shadow_frag:kc,sprite_vert:Wc,sprite_frag:zc},Ae={common:{diffuse:{value:new ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new Rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ct(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new ct(16777215)},opacity:{value:1},center:{value:new Rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},Vt={basic:{uniforms:Pt([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:Pt([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new ct(0)},envMapIntensity:{value:1}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:Pt([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new ct(0)},specular:{value:new ct(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:Pt([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:Pt([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new ct(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:Pt([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:Pt([Ae.points,Ae.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:Pt([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:Pt([Ae.common,Ae.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:Pt([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:Pt([Ae.sprite,Ae.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distance:{uniforms:Pt([Ae.common,Ae.displacementmap,{referencePosition:{value:new ze},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distance_vert,fragmentShader:$e.distance_frag},shadow:{uniforms:Pt([Ae.lights,Ae.fog,{color:{value:new ct(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};Vt.physical={uniforms:Pt([Vt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new Rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new Rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new ct(0)},specularColor:{value:new ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new Rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};const Gn={r:0,b:0,g:0},Xc=new yt,da=new je;da.set(-1,0,0,0,1,0,0,0,1);function qc(e,n,t,i,c,r){const d=new ct(0);let M=c===!0?0:1,I,p,P=null,D=0,v=null;function E(o){let g=o.isScene===!0?o.background:null;if(g&&g.isTexture){const _=o.backgroundBlurriness>0;g=n.get(g,_)}return g}function R(o){let g=!1;const _=E(o);_===null?u(d,M):_&&_.isColor&&(u(_,1),g=!0);const T=e.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(e.autoClear||g)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function N(o,g){const _=E(g);_&&_.isCubeTexture?(p===void 0&&(p=new Ft(new vn(1,1,1),new mn({name:"BackgroundCubeMaterial",uniforms:fi(Vt.backgroundCube.uniforms),vertexShader:Vt.backgroundCube.vertexShader,fragmentShader:Vt.backgroundCube.fragmentShader,side:wt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(T,h,a){this.matrixWorld.copyPosition(a.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(p)),p.material.uniforms.envMap.value=_,p.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(Xc.makeRotationFromEuler(g.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&p.material.uniforms.backgroundRotation.value.premultiply(da),p.material.toneMapped=ut.getTransfer(_.colorSpace)!==lt,(P!==_||D!==_.version||v!==e.toneMapping)&&(p.material.needsUpdate=!0,P=_,D=_.version,v=e.toneMapping),p.layers.enableAll(),o.unshift(p,p.geometry,p.material,0,0,null)):_&&_.isTexture&&(I===void 0&&(I=new Ft(new Si(2,2),new mn({name:"BackgroundMaterial",uniforms:fi(Vt.background.uniforms),vertexShader:Vt.background.vertexShader,fragmentShader:Vt.background.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),I.geometry.deleteAttribute("normal"),Object.defineProperty(I.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(I)),I.material.uniforms.t2D.value=_,I.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,I.material.toneMapped=ut.getTransfer(_.colorSpace)!==lt,_.matrixAutoUpdate===!0&&_.updateMatrix(),I.material.uniforms.uvTransform.value.copy(_.matrix),(P!==_||D!==_.version||v!==e.toneMapping)&&(I.material.needsUpdate=!0,P=_,D=_.version,v=e.toneMapping),I.layers.enableAll(),o.unshift(I,I.geometry,I.material,0,0,null))}function u(o,g){o.getRGB(Gn,Kr(e)),t.buffers.color.setClear(Gn.r,Gn.g,Gn.b,g,r)}function l(){p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),I!==void 0&&(I.geometry.dispose(),I.material.dispose(),I=void 0)}return{getClearColor:function(){return d},setClearColor:function(o,g=1){d.set(o),M=g,u(d,M)},getClearAlpha:function(){return M},setClearAlpha:function(o){M=o,u(d,M)},render:R,addToRenderList:N,dispose:l}}function Yc(e,n){const t=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},c=v(null);let r=c,d=!1;function M(B,j,ne,x,q){let Y=!1;const k=D(B,x,ne,j);r!==k&&(r=k,p(r.object)),Y=E(B,x,ne,q),Y&&R(B,x,ne,q),q!==null&&n.update(q,e.ELEMENT_ARRAY_BUFFER),(Y||d)&&(d=!1,_(B,j,ne,x),q!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(q).buffer))}function I(){return e.createVertexArray()}function p(B){return e.bindVertexArray(B)}function P(B){return e.deleteVertexArray(B)}function D(B,j,ne,x){const q=x.wireframe===!0;let Y=i[j.id];Y===void 0&&(Y={},i[j.id]=Y);const k=B.isInstancedMesh===!0?B.id:0;let ie=Y[k];ie===void 0&&(ie={},Y[k]=ie);let K=ie[ne.id];K===void 0&&(K={},ie[ne.id]=K);let ee=K[q];return ee===void 0&&(ee=v(I()),K[q]=ee),ee}function v(B){const j=[],ne=[],x=[];for(let q=0;q<t;q++)j[q]=0,ne[q]=0,x[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:j,enabledAttributes:ne,attributeDivisors:x,object:B,attributes:{},index:null}}function E(B,j,ne,x){const q=r.attributes,Y=j.attributes;let k=0;const ie=ne.getAttributes();for(const K in ie)if(ie[K].location>=0){const ae=q[K];let U=Y[K];if(U===void 0&&(K==="instanceMatrix"&&B.instanceMatrix&&(U=B.instanceMatrix),K==="instanceColor"&&B.instanceColor&&(U=B.instanceColor)),ae===void 0||ae.attribute!==U||U&&ae.data!==U.data)return!0;k++}return r.attributesNum!==k||r.index!==x}function R(B,j,ne,x){const q={},Y=j.attributes;let k=0;const ie=ne.getAttributes();for(const K in ie)if(ie[K].location>=0){let ae=Y[K];ae===void 0&&(K==="instanceMatrix"&&B.instanceMatrix&&(ae=B.instanceMatrix),K==="instanceColor"&&B.instanceColor&&(ae=B.instanceColor));const U={};U.attribute=ae,ae&&ae.data&&(U.data=ae.data),q[K]=U,k++}r.attributes=q,r.attributesNum=k,r.index=x}function N(){const B=r.newAttributes;for(let j=0,ne=B.length;j<ne;j++)B[j]=0}function u(B){l(B,0)}function l(B,j){const ne=r.newAttributes,x=r.enabledAttributes,q=r.attributeDivisors;ne[B]=1,x[B]===0&&(e.enableVertexAttribArray(B),x[B]=1),q[B]!==j&&(e.vertexAttribDivisor(B,j),q[B]=j)}function o(){const B=r.newAttributes,j=r.enabledAttributes;for(let ne=0,x=j.length;ne<x;ne++)j[ne]!==B[ne]&&(e.disableVertexAttribArray(ne),j[ne]=0)}function g(B,j,ne,x,q,Y,k){k===!0?e.vertexAttribIPointer(B,j,ne,q,Y):e.vertexAttribPointer(B,j,ne,x,q,Y)}function _(B,j,ne,x){N();const q=x.attributes,Y=ne.getAttributes(),k=j.defaultAttributeValues;for(const ie in Y){const K=Y[ie];if(K.location>=0){let ee=q[ie];if(ee===void 0&&(ie==="instanceMatrix"&&B.instanceMatrix&&(ee=B.instanceMatrix),ie==="instanceColor"&&B.instanceColor&&(ee=B.instanceColor)),ee!==void 0){const ae=ee.normalized,U=ee.itemSize,O=n.get(ee);if(O===void 0)continue;const L=O.buffer,J=O.type,$=O.bytesPerElement,ce=J===e.INT||J===e.UNSIGNED_INT||ee.gpuType===Qr;if(ee.isInterleavedBufferAttribute){const le=ee.data,Te=le.isInterleavedBuffer===!0?le.stride:le.itemSize,qe=ee.offset;if(le.isInstancedInterleavedBuffer||le.isInstancedBufferAttribute){for(let Ue=0;Ue<K.locationSize;Ue++)l(K.location+Ue,le.meshPerAttribute);B.isInstancedMesh!==!0&&x._maxInstanceCount===void 0&&(x._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Ue=0;Ue<K.locationSize;Ue++)u(K.location+Ue);e.bindBuffer(e.ARRAY_BUFFER,L);for(let Ue=0;Ue<K.locationSize;Ue++)g(K.location+Ue,U/K.locationSize,J,ae,Te*$,(qe+U/K.locationSize*Ue)*$,ce)}else{if(ee.isInstancedBufferAttribute){for(let le=0;le<K.locationSize;le++)l(K.location+le,ee.meshPerAttribute);B.isInstancedMesh!==!0&&x._maxInstanceCount===void 0&&(x._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let le=0;le<K.locationSize;le++)u(K.location+le);e.bindBuffer(e.ARRAY_BUFFER,L);for(let le=0;le<K.locationSize;le++)g(K.location+le,U/K.locationSize,J,ae,U*$,U/K.locationSize*le*$,ce)}}else if(k!==void 0){const ae=k[ie];if(ae!==void 0)switch(ae.length){case 2:e.vertexAttrib2fv(K.location,ae);break;case 3:e.vertexAttrib3fv(K.location,ae);break;case 4:e.vertexAttrib4fv(K.location,ae);break;default:e.vertexAttrib1fv(K.location,ae)}}}}o()}function T(){Q();for(const B in i){const j=i[B];for(const ne in j){const x=j[ne];for(const q in x){const Y=x[q];for(const k in Y)P(Y[k].object),delete Y[k];delete x[q]}}delete i[B]}}function h(B){if(i[B.id]===void 0)return;const j=i[B.id];for(const ne in j){const x=j[ne];for(const q in x){const Y=x[q];for(const k in Y)P(Y[k].object),delete Y[k];delete x[q]}}delete i[B.id]}function a(B){for(const j in i){const ne=i[j];for(const x in ne){const q=ne[x];if(q[B.id]===void 0)continue;const Y=q[B.id];for(const k in Y)P(Y[k].object),delete Y[k];delete q[B.id]}}}function S(B){for(const j in i){const ne=i[j],x=B.isInstancedMesh===!0?B.id:0,q=ne[x];if(q!==void 0){for(const Y in q){const k=q[Y];for(const ie in k)P(k[ie].object),delete k[ie];delete q[Y]}delete ne[x],Object.keys(ne).length===0&&delete i[j]}}}function Q(){y(),d=!0,r!==c&&(r=c,p(r.object))}function y(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:M,reset:Q,resetDefaultState:y,dispose:T,releaseStatesOfGeometry:h,releaseStatesOfObject:S,releaseStatesOfProgram:a,initAttributes:N,enableAttribute:u,disableUnusedAttributes:o}}function Kc(e,n,t){let i;function c(I){i=I}function r(I,p){e.drawArrays(i,I,p),t.update(p,i,1)}function d(I,p,P){P!==0&&(e.drawArraysInstanced(i,I,p,P),t.update(p,i,P))}function M(I,p,P){if(P===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,I,0,p,0,P);let v=0;for(let E=0;E<P;E++)v+=p[E];t.update(v,i,1)}this.setMode=c,this.render=r,this.renderInstances=d,this.renderMultiDraw=M}function $c(e,n,t,i){let c;function r(){if(c!==void 0)return c;if(n.has("EXT_texture_filter_anisotropic")===!0){const a=n.get("EXT_texture_filter_anisotropic");c=e.getParameter(a.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else c=0;return c}function d(a){return!(a!==en&&i.convert(a)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function M(a){const S=a===$t&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(a!==kt&&a!==jt&&!S&&i.convert(a)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function I(a){if(a==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";a="mediump"}return a==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=t.precision!==void 0?t.precision:"highp";const P=I(p);P!==p&&(it("WebGLRenderer:",p,"not supported, using",P,"instead."),p=P);const D=t.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),v=t.logarithmicDepthBuffer===!0&&D===!1;t.reversedDepthBuffer===!0&&D===!1&&it("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&D===!0&&it("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const E=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),R=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),N=e.getParameter(e.MAX_TEXTURE_SIZE),u=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),l=e.getParameter(e.MAX_VERTEX_ATTRIBS),o=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),T=e.getParameter(e.MAX_SAMPLES),h=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:I,textureFormatReadable:d,textureTypeReadable:M,precision:p,logarithmicDepthBuffer:v,reversedDepthBuffer:D,maxTextures:E,maxVertexTextures:R,maxTextureSize:N,maxCubemapSize:u,maxAttributes:l,maxVertexUniforms:o,maxVaryings:g,maxFragmentUniforms:_,maxSamples:T,samples:h}}function Zc(e){const n=this;let t=null,i=0,c=!1,r=!1;const d=new uo,M=new je,I={value:null,needsUpdate:!1};this.uniform=I,this.numPlanes=0,this.numIntersection=0,this.init=function(D,v){const E=D.length!==0||v||i!==0||c;return c=v,i=D.length,E},this.beginShadows=function(){r=!0,P(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(D,v){t=P(D,v,0)},this.setState=function(D,v,E){const R=D.clippingPlanes,N=D.clipIntersection,u=D.clipShadows,l=e.get(D);if(!c||R===null||R.length===0||r&&!u)r?P(null):p();else{const o=r?0:i,g=o*4;let _=l.clippingState||null;I.value=_,_=P(R,v,g,E);for(let T=0;T!==g;++T)_[T]=t[T];l.clippingState=_,this.numIntersection=N?this.numPlanes:0,this.numPlanes+=o}};function p(){I.value!==t&&(I.value=t,I.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0}function P(D,v,E,R){const N=D!==null?D.length:0;let u=null;if(N!==0){if(u=I.value,R!==!0||u===null){const l=E+N*4,o=v.matrixWorldInverse;M.getNormalMatrix(o),(u===null||u.length<l)&&(u=new Float32Array(l));for(let g=0,_=E;g!==N;++g,_+=4)d.copy(D[g]).applyMatrix4(o,M),d.normal.toArray(u,_),u[_+3]=d.constant}I.value=u,I.needsUpdate=!0}return n.numPlanes=N,n.numIntersection=0,u}}class Ei extends Wt{constructor(n=1,t={}){super(n,n,t),this.isWebGLCubeRenderTarget=!0;const i={width:n,height:n,depth:1},c=[i,i,i,i,i,i];this.texture=new $r(c),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(n,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},c=new vn(5,5,5),r=new mn({name:"CubemapFromEquirect",uniforms:fi(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:wt,blending:hn});r.uniforms.tEquirect.value=t;const d=new Ft(c,r),M=t.minFilter;return t.minFilter===on&&(t.minFilter=Ot),new di(1,10,this).update(n,d),t.minFilter=M,d.geometry.dispose(),d.material.dispose(),this}clear(n,t=!0,i=!0,c=!0){const r=n.getRenderTarget();for(let d=0;d<6;d++)n.setRenderTarget(this,d),n.clear(t,i,c);n.setRenderTarget(r)}}const pr=256,Qc=3,Jc=20,ua=256,pa=16,jc=3,ef=new ze,tf=new ct;class Kn{constructor(n){this._renderer=n,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new di(1,10,null),this._boxMesh=new Ft(new vn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(n,t=0,i=.1,c=100,r={}){const{size:d=256,position:M=ef}=r,I=this._renderer;this._setSize(d);const p=this._allocateTarget(),P=this._getSourceTarget(!0);t>0&&(P.texture.mipmapsAutoUpdate=!1);const D=I.autoClear,v=I.autoClearColor,E=I.autoClearDepth,R=I.autoClearStencil,N=n.background;I.autoClear=!0,I.autoClearColor=!0,I.autoClearDepth=!0,I.autoClearStencil=!0,N===null&&(n.background=I.getClearColor(tf));const u=new di(i,c,P);return u.position.copy(M),u.update(I,n),I.autoClear=D,I.autoClearColor=v,I.autoClearDepth=E,I.autoClearStencil=R,n.background=N,t>0&&(P.texture.mipmapsAutoUpdate=!0,this._blur(p,t)),this._applyPMREM(p),p}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_r(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mr(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(n,t){return t>0?1-Math.sqrt(1-n/t):0}_setSize(n){this._cubeSize=Math.max(pr,yo(n))}_fromTexture(n,t){n.mapping===Yn||n.mapping===Un?this._setSize(n.image.length===0?pr:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(n),this._applyPMREM(i),i}_allocateTarget(){const n=this._cubeSize,t=hr(n,!1,!1),i=Math.log2(n)-Qc;for(let c=0;c<=i;c++)t.texture.mipmaps.push({width:n>>c,height:n>>c});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(n=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||n&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=hr(t,!0,n)),this._sourceTarget}_compileMaterial(n){this._boxMesh.material=n,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(n,t,i){const c=this._boxMesh,r=this._cubeCamera;c.material=i,r.renderTarget=n,r.activeMipmapLevel=t;const d=n.width>>t;n.viewport.set(0,0,d,d),r.update(this._renderer,c),n.viewport.set(0,0,n.width,n.height)}_textureToCubemap(n){let t;n.mapping===Yn||n.mapping===Un?(this._cubemapMaterial===null&&(this._cubemapMaterial=_r()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=mr()),t=this._equirectMaterial),t.uniforms.envMap.value=n,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(n){this._ggxMaterial===null&&(this._ggxMaterial=nf(),this._integrationMaterial=rf());const t=this._cubeSize,i=n.texture.mipmaps.length-1,c=this._ggxMaterial.uniforms;c.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/pa);for(let d=0;d<=i;d++){const M=Kn.lodToRoughness(d,i);if(d>i-jc)r.roughness.value=M,this._renderCube(n,d,this._integrationMaterial);else{const I=M>0?Math.log2(t)+.5*Math.log2(6/(ua*Math.pow(M,4)))+.5:0;c.roughness.value=M,c.lodBias.value=I,this._renderCube(n,d,this._ggxMaterial)}}}_blur(n,t){this._blurMaterial===null&&(this._blurMaterial=af());const i=this._blurMaterial,c=i.uniforms,r=this._sourceTarget;c.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,c.envMap.value=r.texture,this._renderCube(n,0,i),c.envMap.value=n.texture,this._renderCube(r,0,i)}}function hr(e,n,t){return new Ei(e,{minFilter:on,generateMipmaps:n,type:$t,colorSpace:sa,depthBuffer:t})}function In(e,n,t){return new mn({name:e,uniforms:n,vertexShader:$e.cube_vert,fragmentShader:t,side:wt,blending:hn,depthTest:!1,depthWrite:!1})}function nf(){return In("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ua}u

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
	`)}function rf(){return In("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:pa}},`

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
	`)}function af(){return In("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Jc}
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
	`)}function mr(){return In("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function _r(){return In("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function of(e){let n=new WeakMap,t=new WeakMap,i=null;function c(v,E=!1){return v==null?null:E?d(v):r(v)}function r(v){if(v&&v.isTexture){const E=v.mapping;if(E===ii||E===ri)if(n.has(v)){const R=n.get(v).texture;return M(R,v.mapping)}else{const R=v.image;if(R&&R.height>0){const N=new Ei(R.height);return N.fromEquirectangularTexture(e,v),n.set(v,N),v.addEventListener("dispose",p),M(N.texture,v.mapping)}else return null}}return v}function d(v){if(v&&v.isTexture&&v.isPMREMTexture!==!0){const E=v.mapping,R=E===ii||E===ri,N=E===Yn||E===Un;if(R||N){let u=t.get(v);const l=u!==void 0?u.texture.pmremVersion:0;if(v.isRenderTargetTexture&&v.pmremVersion!==l)return i===null&&(i=new Kn(e)),u=R?i.fromEquirectangular(v,u):i.fromCubemap(v,u),u.texture.pmremVersion=v.pmremVersion,t.set(v,u),u.texture;if(u!==void 0)return u.texture;{const o=v.image;return R&&o&&o.height>0||N&&o&&I(o)?(i===null&&(i=new Kn(e)),u=R?i.fromEquirectangular(v):i.fromCubemap(v),u.texture.pmremVersion=v.pmremVersion,t.set(v,u),v.addEventListener("dispose",P),u.texture):null}}}return v}function M(v,E){return E===ii?v.mapping=Yn:E===ri&&(v.mapping=Un),v}function I(v){let E=0;const R=6;for(let N=0;N<R;N++)v[N]!==void 0&&E++;return E===R}function p(v){const E=v.target;E.removeEventListener("dispose",p);const R=n.get(E);R!==void 0&&(n.delete(E),R.dispose())}function P(v){const E=v.target;E.removeEventListener("dispose",P);const R=t.get(E);R!==void 0&&(t.delete(E),R.dispose())}function D(){n=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:c,dispose:D}}function sf(e){const n={};function t(i){if(n[i]!==void 0)return n[i];const c=e.getExtension(i);return n[i]=c,c}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const c=t(i);return c===null&&fo("WebGLRenderer: "+i+" extension not supported."),c}}}function lf(e,n,t,i){const c={},r=new WeakMap,d=new FinalizationRegistry(R=>delete c[R]);function M(R){I(R.target)}function I(R){R.index!==null&&n.remove(R.index);for(const u in R.attributes)n.remove(R.attributes[u]);R.removeEventListener("dispose",M),delete c[R.id],d.unregister(R);const N=r.get(R);N&&(n.remove(N),r.delete(R)),i.releaseStatesOfGeometry(R),R.isInstancedBufferGeometry===!0&&delete R._maxInstanceCount,t.memory.geometries--}function p(R,N){return c[N.id]!==void 0||(N.addEventListener("dispose",M),c[N.id]=new WeakRef(N),d.register(N,N.id,N),t.memory.geometries++),N}function P(R){const N=R.attributes;for(const u in N)n.update(N[u],e.ARRAY_BUFFER)}function D(R){const N=R.index,u=R.attributes.position;let l=0;if(u===void 0)return;const o=N!==null?N.array.length:u.array.length/3-1,g=u.count>=65535?Uo:Io,_=new g(Math.ceil(o/3)*6,1),T=_.array;if(N!==null){const a=N.array;l=N.version;for(let S=0,Q=0;S<o;S+=3){const y=a[S+0],B=a[S+1],j=a[S+2];T[Q++]=y,T[Q++]=B,T[Q++]=B,T[Q++]=j,T[Q++]=j,T[Q++]=y}}else{l=u.version;for(let a=0,S=0;a<o;a+=3){const Q=a+0,y=a+1,B=a+2;T[S++]=Q,T[S++]=y,T[S++]=y,T[S++]=B,T[S++]=B,T[S++]=Q}}_.version=l;const h=r.get(R);h&&n.remove(h),r.set(R,_)}function v(R){const N=r.get(R);if(N){const u=R.index;u!==null&&N.version<u.version&&D(R)}else D(R);return r.get(R)}function E(){for(const R in c){const N=c[R].deref();N!==void 0&&I(N)}}return{get:p,update:P,getWireframeAttribute:v,dispose:E}}function cf(e,n,t){let i;function c(D){i=D}let r,d;function M(D){r=D.type,d=D.bytesPerElement}function I(D,v){e.drawElements(i,v,r,D*d),t.update(v,i,1)}function p(D,v,E){E!==0&&(e.drawElementsInstanced(i,v,r,D*d,E),t.update(v,i,E))}function P(D,v,E){if(E===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,v,0,r,D,0,E);let N=0;for(let u=0;u<E;u++)N+=v[u];t.update(N,i,1)}this.setMode=c,this.setIndex=M,this.render=I,this.renderInstances=p,this.renderMultiDraw=P}function ff(e){const n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,d,M){switch(t.calls++,d){case e.TRIANGLES:t.triangles+=M*(r/3);break;case e.LINES:t.lines+=M*(r/2);break;case e.LINE_STRIP:t.lines+=M*(r-1);break;case e.LINE_LOOP:t.lines+=M*r;break;case e.POINTS:t.points+=M*r;break;default:ft("WebGLInfo: Unknown draw mode:",d);break}}function c(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:c,update:i}}function df(e,n,t){const i=new WeakMap,c=new Lt;function r(d,M,I){const p=d.morphTargetInfluences,P=M.morphAttributes.position||M.morphAttributes.normal||M.morphAttributes.color,D=P!==void 0?P.length:0;let v=i.get(M);if(v===void 0||v.count!==D){let Q=function(){a.dispose(),i.delete(M),M.removeEventListener("dispose",Q)};v!==void 0&&v.texture.dispose();const E=M.morphAttributes.position!==void 0,R=M.morphAttributes.normal!==void 0,N=M.morphAttributes.color!==void 0,u=M.morphAttributes.position||[],l=M.morphAttributes.normal||[],o=M.morphAttributes.color||[];let g=0;E===!0&&(g=1),R===!0&&(g=2),N===!0&&(g=3);let _=M.attributes.position.count*g,T=1;_>n.maxTextureSize&&(T=Math.ceil(_/n.maxTextureSize),_=n.maxTextureSize);const h=new Float32Array(_*T*4*D),a=new Jr(h,_,T,D);a.type=jt,a.needsUpdate=!0;const S=g*4;for(let y=0;y<D;y++){const B=u[y],j=l[y],ne=o[y],x=_*T*4*y;for(let q=0;q<B.count;q++){const Y=q*S;E===!0&&(c.fromBufferAttribute(B,q),h[x+Y+0]=c.x,h[x+Y+1]=c.y,h[x+Y+2]=c.z,h[x+Y+3]=0),R===!0&&(c.fromBufferAttribute(j,q),h[x+Y+4]=c.x,h[x+Y+5]=c.y,h[x+Y+6]=c.z,h[x+Y+7]=0),N===!0&&(c.fromBufferAttribute(ne,q),h[x+Y+8]=c.x,h[x+Y+9]=c.y,h[x+Y+10]=c.z,h[x+Y+11]=ne.itemSize===4?c.w:1)}}v={count:D,texture:a,size:new Rt(_,T)},i.set(M,v),M.addEventListener("dispose",Q)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)I.getUniforms().setValue(e,"morphTexture",d.morphTexture,t);else{let E=0;for(let N=0;N<p.length;N++)E+=p[N];const R=M.morphTargetsRelative?1:1-E;I.getUniforms().setValue(e,"morphTargetBaseInfluence",R),I.getUniforms().setValue(e,"morphTargetInfluences",p)}I.getUniforms().setValue(e,"morphTargetsTexture",v.texture,t),I.getUniforms().setValue(e,"morphTargetsTextureSize",v.size)}return{update:r}}function uf(e,n,t,i,c){let r=new WeakMap;function d(p){const P=c.render.frame,D=p.geometry,v=n.get(p,D);if(r.get(v)!==P&&(n.update(v),r.set(v,P)),p.isInstancedMesh&&(p.hasEventListener("dispose",I)===!1&&p.addEventListener("dispose",I),r.get(p)!==P&&(t.update(p.instanceMatrix,e.ARRAY_BUFFER),p.instanceColor!==null&&t.update(p.instanceColor,e.ARRAY_BUFFER),r.set(p,P))),p.isSkinnedMesh){const E=p.skeleton;r.get(E)!==P&&(E.update(),r.set(E,P))}return v}function M(){r=new WeakMap}function I(p){const P=p.target;P.removeEventListener("dispose",I),i.releaseStatesOfObject(P),t.remove(P.instanceMatrix),P.instanceColor!==null&&t.remove(P.instanceColor)}return{update:d,dispose:M}}const pf={[oa]:"LINEAR_TONE_MAPPING",[aa]:"REINHARD_TONE_MAPPING",[ra]:"CINEON_TONE_MAPPING",[ia]:"ACES_FILMIC_TONE_MAPPING",[na]:"AGX_TONE_MAPPING",[ta]:"NEUTRAL_TONE_MAPPING",[ea]:"CUSTOM_TONE_MAPPING"};function hf(e,n,t,i,c,r){const d=new Wt(n,t,{type:e,depthBuffer:c,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let M=null,I=null,p=null;const P=new gi;P.setAttribute("position",new wi([-1,3,0,-1,-1,0,3,-1,0],3)),P.setAttribute("uv",new wi([0,2,0,0,2,0],2));const D=new ro({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),v=new Ft(P,D),E=new ao(-1,1,1,-1,0,1);let R=null,N=null,u=!1,l,o=null,g=[],_=!1;this.setSize=function(T,h){d.setSize(T,h),M!==null&&M.setSize(T,h),I!==null&&I.setSize(T,h);for(let a=0;a<g.length;a++){const S=g[a];S.setSize&&S.setSize(T,h)}},this.setEffects=function(T){g=T,_=g.length>0&&g[0].isRenderPass===!0;const h=d.width,a=d.height;g.length>0&&M===null&&(M=new Wt(h,a,{type:$t,depthBuffer:!1,stencilBuffer:!1}),I=new Wt(h,a,{type:$t,depthBuffer:!1,stencilBuffer:!1}));const S=c===!0&&g.some(Q=>Q.needsDepthTexture===!0);S!==(d.depthTexture!==null)&&(S===!0&&p===null&&(p=new wn(h,a),r===!0&&(p.format=ln,p.type=gn)),d.dispose(),d.depthTexture=S?p:null,d.resolveDepthBuffer=S,d.storeMultisampledDepthBuffer=S);for(let Q=0;Q<g.length;Q++){const y=g[Q];y.setSize&&y.setSize(h,a),S&&y.needsDepthTexture===!0&&y.setDepthTexture&&y.setDepthTexture(p)}},this.begin=function(T,h){if(u||T.toneMapping===Yt&&g.length===0)return!1;if(o=h,h!==null){const a=h.width,S=h.height;(d.width!==a||d.height!==S)&&this.setSize(a,S)}return _===!1&&T.setRenderTarget(d),l=T.toneMapping,T.toneMapping=Yt,!0},this.hasRenderPass=function(){return _},this.end=function(T,h){T.toneMapping=l,u=!0;let a=d,S=M;for(let Q=0;Q<g.length;Q++){const y=g[Q];y.enabled!==!1&&(y.render(T,S,a,h),y.needsSwap!==!1&&(a=S,S=S===M?I:M))}if(R!==T.outputColorSpace||N!==T.toneMapping){R=T.outputColorSpace,N=T.toneMapping,D.defines={},ut.getTransfer(R)===lt&&(D.defines.SRGB_TRANSFER="");const Q=pf[N];Q&&(D.defines[Q]=""),D.needsUpdate=!0}D.uniforms.tDiffuse.value=a.texture,T.setRenderTarget(o),T.render(v,E),o=null,u=!1},this.isCompositing=function(){return u},this.dispose=function(){d.dispose(),M!==null&&M.dispose(),I!==null&&I.dispose(),P.dispose(),D.dispose()}}const ha=new Vo,ma=new wn(1,1),_a=new kr(1),ga=new Jr,va=new Ho,Sa=new $r,gr=[],vr=[],Sr=new Float32Array(16),Er=new Float32Array(9),Mr=new Float32Array(4);function Sn(e,n,t){const i=e[0];if(i<=0||i>0)return e;const c=n*t;let r=gr[c];if(r===void 0&&(r=new Float32Array(c),gr[c]=r),n!==0){i.toArray(r,0);for(let d=1,M=0;d!==n;++d)M+=t,e[d].toArray(r,M)}return r}function vt(e,n){if(e.length!==n.length)return!1;for(let t=0,i=e.length;t<i;t++)if(e[t]!==n[t])return!1;return!0}function St(e,n){for(let t=0,i=n.length;t<i;t++)e[t]=n[t]}function $n(e,n){let t=vr[n];t===void 0&&(t=new Int32Array(n),vr[n]=t);for(let i=0;i!==n;++i)t[i]=e.allocateTextureUnit();return t}function mf(e,n){const t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function _f(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(vt(t,n))return;e.uniform2fv(this.addr,n),St(t,n)}}function gf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(vt(t,n))return;e.uniform3fv(this.addr,n),St(t,n)}}function vf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(vt(t,n))return;e.uniform4fv(this.addr,n),St(t,n)}}function Sf(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(vt(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),St(t,n)}else{if(vt(t,i))return;Mr.set(i),e.uniformMatrix2fv(this.addr,!1,Mr),St(t,i)}}function Ef(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(vt(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),St(t,n)}else{if(vt(t,i))return;Er.set(i),e.uniformMatrix3fv(this.addr,!1,Er),St(t,i)}}function Mf(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(vt(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),St(t,n)}else{if(vt(t,i))return;Sr.set(i),e.uniformMatrix4fv(this.addr,!1,Sr),St(t,i)}}function xf(e,n){const t=this.cache;t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function Tf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(vt(t,n))return;e.uniform2iv(this.addr,n),St(t,n)}}function Af(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(vt(t,n))return;e.uniform3iv(this.addr,n),St(t,n)}}function Rf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(vt(t,n))return;e.uniform4iv(this.addr,n),St(t,n)}}function bf(e,n){const t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function Cf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(vt(t,n))return;e.uniform2uiv(this.addr,n),St(t,n)}}function Pf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(vt(t,n))return;e.uniform3uiv(this.addr,n),St(t,n)}}function Lf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(vt(t,n))return;e.uniform4uiv(this.addr,n),St(t,n)}}function Zn(e){return e.version===0&&(e.compareFunction=Vr,e.needsUpdate=!0),e}function wf(e,n,t){const i=this.cache,c=t.allocateTextureUnit();i[0]!==c&&(e.uniform1i(this.addr,c),i[0]=c);let r;this.type===e.SAMPLER_2D_SHADOW?r=Zn(ma):r=ha,t.setTexture2D(n||r,c)}function Df(e,n,t){const i=this.cache,c=t.allocateTextureUnit();i[0]!==c&&(e.uniform1i(this.addr,c),i[0]=c),t.setTexture3D(n||va,c)}function Uf(e,n,t){const i=this.cache,c=t.allocateTextureUnit();i[0]!==c&&(e.uniform1i(this.addr,c),i[0]=c);let r;this.type===e.SAMPLER_CUBE_SHADOW?r=Zn(_a):r=Sa,t.setTextureCube(n||r,c)}function If(e,n,t){const i=this.cache,c=t.allocateTextureUnit();i[0]!==c&&(e.uniform1i(this.addr,c),i[0]=c),t.setTexture2DArray(n||ga,c)}function Nf(e){switch(e){case 5126:return mf;case 35664:return _f;case 35665:return gf;case 35666:return vf;case 35674:return Sf;case 35675:return Ef;case 35676:return Mf;case 5124:case 35670:return xf;case 35667:case 35671:return Tf;case 35668:case 35672:return Af;case 35669:case 35673:return Rf;case 5125:return bf;case 36294:return Cf;case 36295:return Pf;case 36296:return Lf;case 35678:case 36198:case 36298:case 36306:case 35682:return wf;case 35679:case 36299:case 36307:return Df;case 35680:case 36300:case 36308:case 36293:return Uf;case 36289:case 36303:case 36311:case 36292:return If}}function yf(e,n){e.uniform1fv(this.addr,n)}function Of(e,n){const t=Sn(n,this.size,2);e.uniform2fv(this.addr,t)}function Ff(e,n){const t=Sn(n,this.size,3);e.uniform3fv(this.addr,t)}function Bf(e,n){const t=Sn(n,this.size,4);e.uniform4fv(this.addr,t)}function Gf(e,n){const t=Sn(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function Hf(e,n){const t=Sn(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function Vf(e,n){const t=Sn(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function kf(e,n){e.uniform1iv(this.addr,n)}function Wf(e,n){e.uniform2iv(this.addr,n)}function zf(e,n){e.uniform3iv(this.addr,n)}function Xf(e,n){e.uniform4iv(this.addr,n)}function qf(e,n){e.uniform1uiv(this.addr,n)}function Yf(e,n){e.uniform2uiv(this.addr,n)}function Kf(e,n){e.uniform3uiv(this.addr,n)}function $f(e,n){e.uniform4uiv(this.addr,n)}function Zf(e,n,t){const i=this.cache,c=n.length,r=$n(t,c);vt(i,r)||(e.uniform1iv(this.addr,r),St(i,r));let d;this.type===e.SAMPLER_2D_SHADOW?d=Zn(ma):d=ha;for(let M=0;M!==c;++M)t.setTexture2D(n[M]||d,r[M])}function Qf(e,n,t){const i=this.cache,c=n.length,r=$n(t,c);vt(i,r)||(e.uniform1iv(this.addr,r),St(i,r));for(let d=0;d!==c;++d)t.setTexture3D(n[d]||va,r[d])}function Jf(e,n,t){const i=this.cache,c=n.length,r=$n(t,c);vt(i,r)||(e.uniform1iv(this.addr,r),St(i,r));let d;this.type===e.SAMPLER_CUBE_SHADOW?d=Zn(_a):d=Sa;for(let M=0;M!==c;++M)t.setTextureCube(n[M]||d,r[M])}function jf(e,n,t){const i=this.cache,c=n.length,r=$n(t,c);vt(i,r)||(e.uniform1iv(this.addr,r),St(i,r));for(let d=0;d!==c;++d)t.setTexture2DArray(n[d]||ga,r[d])}function ed(e){switch(e){case 5126:return yf;case 35664:return Of;case 35665:return Ff;case 35666:return Bf;case 35674:return Gf;case 35675:return Hf;case 35676:return Vf;case 5124:case 35670:return kf;case 35667:case 35671:return Wf;case 35668:case 35672:return zf;case 35669:case 35673:return Xf;case 5125:return qf;case 36294:return Yf;case 36295:return Kf;case 36296:return $f;case 35678:case 36198:case 36298:case 36306:case 35682:return Zf;case 35679:case 36299:case 36307:return Qf;case 35680:case 36300:case 36308:case 36293:return Jf;case 36289:case 36303:case 36311:case 36292:return jf}}class td{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Nf(t.type)}}class nd{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ed(t.type)}}class id{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,i){const c=this.seq;for(let r=0,d=c.length;r!==d;++r){const M=c[r];M.setValue(n,t[M.id],i)}}}const ai=/(\w+)(\])?(\[|\.)?/g;function xr(e,n){e.seq.push(n),e.map[n.id]=n}function rd(e,n,t){const i=e.name,c=i.length;for(ai.lastIndex=0;;){const r=ai.exec(i),d=ai.lastIndex;let M=r[1];const I=r[2]==="]",p=r[3];if(I&&(M=M|0),p===void 0||p==="["&&d+2===c){xr(t,p===void 0?new td(M,e,n):new nd(M,e,n));break}else{let D=t.map[M];D===void 0&&(D=new id(M),xr(t,D)),t=D}}}class Xn{constructor(n,t){this.seq=[],this.map={};const i=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let d=0;d<i;++d){const M=n.getActiveUniform(t,d),I=n.getUniformLocation(t,M.name);rd(M,I,this)}const c=[],r=[];for(const d of this.seq)d.type===n.SAMPLER_2D_SHADOW||d.type===n.SAMPLER_CUBE_SHADOW||d.type===n.SAMPLER_2D_ARRAY_SHADOW?c.push(d):r.push(d);c.length>0&&(this.seq=c.concat(r))}setValue(n,t,i,c){const r=this.map[t];r!==void 0&&r.setValue(n,i,c)}setOptional(n,t,i){const c=t[i];c!==void 0&&this.setValue(n,i,c)}static upload(n,t,i,c){for(let r=0,d=t.length;r!==d;++r){const M=t[r],I=i[M.id];I.needsUpdate!==!1&&M.setValue(n,I.value,c)}}static seqWithValue(n,t){const i=[];for(let c=0,r=n.length;c!==r;++c){const d=n[c];d.id in t&&i.push(d)}return i}}function Tr(e,n,t){const i=e.createShader(n);return e.shaderSource(i,t),e.compileShader(i),i}const ad=37297;let od=0;function sd(e,n){const t=e.split(`
`),i=[],c=Math.max(n-6,0),r=Math.min(n+6,t.length);for(let d=c;d<r;d++){const M=d+1;i.push(`${M===n?">":" "} ${M}: ${t[d]}`)}return i.join(`
`)}const Ar=new je;function ld(e){ut._getMatrix(Ar,ut.workingColorSpace,e);const n=`mat3( ${Ar.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(e)){case jr:return[n,"LinearTransferOETF"];case lt:return[n,"sRGBTransferOETF"];default:return it("WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function Rr(e,n,t){const i=e.getShaderParameter(n,e.COMPILE_STATUS),r=(e.getShaderInfoLog(n)||"").trim();if(i&&r==="")return"";const d=/ERROR: 0:(\d+)/.exec(r);if(d){const M=parseInt(d[1]);return t.toUpperCase()+`

`+r+`

`+sd(e.getShaderSource(n),M)}else return r}function cd(e,n){const t=ld(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const fd={[oa]:"Linear",[aa]:"Reinhard",[ra]:"Cineon",[ia]:"ACESFilmic",[na]:"AgX",[ta]:"Neutral",[ea]:"Custom"};function dd(e,n){const t=fd[n];return t===void 0?(it("WebGLProgram: Unsupported toneMapping:",n),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Hn=new ze;function ud(){ut.getLuminanceCoefficients(Hn);const e=Hn.x.toFixed(4),n=Hn.y.toFixed(4),t=Hn.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function pd(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pn).join(`
`)}function hd(e){const n=[];for(const t in e){const i=e[t];i!==!1&&n.push("#define "+t+" "+i)}return n.join(`
`)}function md(e,n){const t={},i=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let c=0;c<i;c++){const r=e.getActiveAttrib(n,c),d=r.name;let M=1;r.type===e.FLOAT_MAT2&&(M=2),r.type===e.FLOAT_MAT3&&(M=3),r.type===e.FLOAT_MAT4&&(M=4),t[d]={type:r.type,location:e.getAttribLocation(n,d),locationSize:M}}return t}function Pn(e){return e!==""}function br(e,n){const t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,n.numSunLights).replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,n.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,n.numLightProbeGrids)}function Cr(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const _d=/^[ \t]*#include +<([\w\d./]+)>/gm;function mi(e){return e.replace(_d,gd)}function gd(e,n){const t=$e[n];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+n+">");return mi(t)}const vd=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pr(e){return e.replace(vd,Sd)}function Sd(e,n,t,i){let c="";for(let r=parseInt(n);r<parseInt(t);r++)c+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return c}function Lr(e){let n=`precision ${e.precision} float;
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
#define LOW_PRECISION`),n}const Ed={[Vn]:"SHADOWMAP_TYPE_PCF",[Cn]:"SHADOWMAP_TYPE_VSM"};function Md(e){return Ed[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const xd={[Un]:"ENVMAP_MODE_REFRACTION"};function Td(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":xd[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Ad={[Go]:"ENVMAP_BLENDING_MULTIPLY",[Bo]:"ENVMAP_BLENDING_MIX",[Fo]:"ENVMAP_BLENDING_ADD"};function Rd(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":Ad[e.combine]||"ENVMAP_BLENDING_NONE"}function bd(e,n,t,i){const c=e.getContext(),r=t.defines;let d=t.vertexShader,M=t.fragmentShader;const I=Md(t),p=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",P=Td(t),D=Rd(t),v=pd(t),E=hd(r),R=c.createProgram();let N,u,l=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(N=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(Pn).join(`
`),N.length>0&&(N+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(Pn).join(`
`),u.length>0&&(u+=`
`)):(N=[Lr(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+P:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+I:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pn).join(`
`),u=[Lr(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.envMap?"#define "+P:"",t.envMap?"#define "+D:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+I:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Yt?"#define TONE_MAPPING":"",t.toneMapping!==Yt?$e.tonemapping_pars_fragment:"",t.toneMapping!==Yt?dd("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,cd("linearToOutputTexel",t.outputColorSpace),ud(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Pn).join(`
`)),d=mi(d),d=br(d,t),d=Cr(d,t),M=mi(M),M=br(M,t),M=Cr(M,t),d=Pr(d),M=Pr(M),t.isRawShaderMaterial!==!0&&(l=`#version 300 es
`,N=[v,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+N,u=["#define varying in",t.glslVersion===ur?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ur?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);const o=l+N+d,g=l+u+M,_=Tr(c,c.VERTEX_SHADER,o),T=Tr(c,c.FRAGMENT_SHADER,g);c.attachShader(R,_),c.attachShader(R,T),t.index0AttributeName!==void 0?c.bindAttribLocation(R,0,t.index0AttributeName):t.hasPositionAttribute===!0&&c.bindAttribLocation(R,0,"position"),c.linkProgram(R);function h(y){if(e.debug.checkShaderErrors){const B=c.getProgramInfoLog(R)||"",j=c.getShaderInfoLog(_)||"",ne=c.getShaderInfoLog(T)||"",x=B.trim(),q=j.trim(),Y=ne.trim();let k=!0,ie=!0;if(c.getProgramParameter(R,c.LINK_STATUS)===!1)if(k=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(c,R,_,T);else{const K=Rr(c,_,"vertex"),ee=Rr(c,T,"fragment");ft("WebGLProgram: Shader Error "+c.getError()+" - VALIDATE_STATUS "+c.getProgramParameter(R,c.VALIDATE_STATUS)+`

Material Name: `+y.name+`
Material Type: `+y.type+`

Program Info Log: `+x+`
`+K+`
`+ee)}else x!==""?it("WebGLProgram: Program Info Log:",x):(q===""||Y==="")&&(ie=!1);ie&&(y.diagnostics={runnable:k,programLog:x,vertexShader:{log:q,prefix:N},fragmentShader:{log:Y,prefix:u}})}c.deleteShader(_),c.deleteShader(T),a=new Xn(c,R),S=md(c,R)}let a;this.getUniforms=function(){return a===void 0&&h(this),a};let S;this.getAttributes=function(){return S===void 0&&h(this),S};let Q=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return Q===!1&&(Q=c.getProgramParameter(R,ad)),Q},this.destroy=function(){i.releaseStatesOfProgram(this),c.deleteProgram(R),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=od++,this.cacheKey=n,this.usedTimes=1,this.program=R,this.vertexShader=_,this.fragmentShader=T,this}let Cd=0;class Pd{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n,t,i){const c=this._getShaderCacheForMaterial(n);return c.has(t)===!1&&(c.add(t),t.usedTimes++),c.has(i)===!1&&(c.add(i),i.usedTimes++),this}remove(n){const t=this.materialCache.get(n);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(n),this}getVertexShaderStage(n){return this._getShaderStage(n.vertexShader)}getFragmentShaderStage(n){return this._getShaderStage(n.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const t=this.materialCache;let i=t.get(n);return i===void 0&&(i=new Set,t.set(n,i)),i}_getShaderStage(n){const t=this.shaderCache;let i=t.get(n);return i===void 0&&(i=new Ld(n),t.set(n,i)),i}}class Ld{constructor(n){this.id=Cd++,this.code=n,this.usedTimes=0}}function wd(e){return e===_n||e===ui||e===pi}function Dd(e,n,t,i,c,r){const d=new No,M=new Pd,I=new Set,p=[],P=new Map,D=i.logarithmicDepthBuffer,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(a){return I.add(a),a===0?"uv":`uv${a}`}function R(a,S,Q,y,B,j){const ne=y.fog,x=B.geometry,q=a.isMeshStandardMaterial||a.isMeshLambertMaterial||a.isMeshPhongMaterial?y.environment:null,Y=a.isMeshStandardMaterial||a.isMeshLambertMaterial&&!a.envMap||a.isMeshPhongMaterial&&!a.envMap,k=n.get(a.envMap||q,Y),ie=v[a.type];let K=i.precision;a.precision!==null&&(K=i.getMaxPrecision(a.precision),K!==a.precision&&it("WebGLProgram.getParameters:",a.precision,"not supported, using",K,"instead."));const ee=x.morphAttributes.position||x.morphAttributes.normal||x.morphAttributes.color,ae=ee!==void 0?ee.length:0;let U=0;x.morphAttributes.position!==void 0&&(U=1),x.morphAttributes.normal!==void 0&&(U=2),x.morphAttributes.color!==void 0&&(U=3);let O,L,J,$;if(ie){const Me=Vt[ie];O=Me.vertexShader,L=Me.fragmentShader}else{O=a.vertexShader,L=a.fragmentShader;const Me=M.getVertexShaderStage(a),tt=M.getFragmentShaderStage(a);M.update(a,Me,tt),J=Me.id,$=tt.id}const ce=e.getRenderTarget(),le=e.state.buffers.depth.getReversed(),Te=B.isInstancedMesh===!0,qe=B.isBatchedMesh===!0,Ue=!!a.map,Ye=!!a.matcap,Ze=!!k,Ne=Ze&&k.isPMREMTexture===!0,Xe=!!a.aoMap,W=!!a.lightMap,oe=!!a.bumpMap&&a.wireframe===!1,_e=!!a.normalMap,xe=!!a.displacementMap,se=!!a.emissiveMap,be=!!a.metalnessMap,Oe=!!a.roughnessMap,Ge=a.anisotropy>0,b=a.clearcoat>0,Pe=a.diffuseRoughness>0,Be=a.dispersion>0,Ke=a.retroreflectivity>0,ve=a.iridescence>0,at=a.sheen>0,ye=a.transmission>0,Ve=Ge&&!!a.anisotropyMap,m=b&&!!a.clearcoatMap,s=b&&!!a.clearcoatNormalMap,G=b&&!!a.clearcoatRoughnessMap,fe=Pe&&!!a.diffuseRoughnessMap,te=ve&&!!a.iridescenceMap,ge=ve&&!!a.iridescenceThicknessMap,he=at&&!!a.sheenColorMap,C=at&&!!a.sheenRoughnessMap,F=!!a.specularMap,re=!!a.specularColorMap,A=!!a.specularIntensityMap,Z=ye&&!!a.transmissionMap,X=ye&&!!a.thicknessMap,me=!!a.gradientMap,ue=!!a.alphaMap,pe=a.alphaTest>0,Re=!!a.alphaHash,He=!!a.extensions;let de=Yt;a.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(de=e.toneMapping);const Fe=Ne?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,ke={shaderID:ie,shaderType:a.type,shaderName:a.name,vertexShader:O,fragmentShader:L,defines:a.defines,customVertexShaderID:J,customFragmentShaderID:$,isRawShaderMaterial:a.isRawShaderMaterial===!0,glslVersion:a.glslVersion,precision:K,batching:qe,batchingColor:qe&&B._colorsTexture!==null,instancing:Te,instancingColor:Te&&B.instanceColor!==null,instancingMorph:Te&&B.morphTexture!==null,outputColorSpace:ce===null?e.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:ut.workingColorSpace,alphaToCoverage:!!a.alphaToCoverage,map:Ue,matcap:Ye,envMap:Ze,envMapMode:Ze&&k.mapping,envMapPMREM:Ne,envMapMaxLod:Ne?Fe.length-1:null,envMapSize:Ne?Fe[0].width:null,aoMap:Xe,lightMap:W,bumpMap:oe,normalMap:_e,displacementMap:xe,emissiveMap:se,normalMapObjectSpace:_e&&a.normalMapType===Ao,normalMapTangentSpace:_e&&a.normalMapType===Ni,packedNormalMap:_e&&a.normalMapType===Ni&&wd(a.normalMap.format),metalnessMap:be,roughnessMap:Oe,anisotropy:Ge,anisotropyMap:Ve,clearcoat:b,clearcoatMap:m,clearcoatNormalMap:s,clearcoatRoughnessMap:G,diffuseRoughness:Pe,diffuseRoughnessMap:fe,dispersion:Be,retroreflection:Ke,iridescence:ve,iridescenceMap:te,iridescenceThicknessMap:ge,sheen:at,sheenColorMap:he,sheenRoughnessMap:C,specularMap:F,specularColorMap:re,specularIntensityMap:A,transmission:ye,transmissionMap:Z,thicknessMap:X,gradientMap:me,opaque:a.transparent===!1&&a.blending===Wn&&a.alphaToCoverage===!1,alphaMap:ue,alphaTest:pe,alphaHash:Re,combine:a.combine,mapUv:Ue&&E(a.map.channel),aoMapUv:Xe&&E(a.aoMap.channel),lightMapUv:W&&E(a.lightMap.channel),bumpMapUv:oe&&E(a.bumpMap.channel),normalMapUv:_e&&E(a.normalMap.channel),displacementMapUv:xe&&E(a.displacementMap.channel),emissiveMapUv:se&&E(a.emissiveMap.channel),metalnessMapUv:be&&E(a.metalnessMap.channel),roughnessMapUv:Oe&&E(a.roughnessMap.channel),anisotropyMapUv:Ve&&E(a.anisotropyMap.channel),clearcoatMapUv:m&&E(a.clearcoatMap.channel),clearcoatNormalMapUv:s&&E(a.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&E(a.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:fe&&E(a.diffuseRoughnessMap.channel),iridescenceMapUv:te&&E(a.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&E(a.iridescenceThicknessMap.channel),sheenColorMapUv:he&&E(a.sheenColorMap.channel),sheenRoughnessMapUv:C&&E(a.sheenRoughnessMap.channel),specularMapUv:F&&E(a.specularMap.channel),specularColorMapUv:re&&E(a.specularColorMap.channel),specularIntensityMapUv:A&&E(a.specularIntensityMap.channel),transmissionMapUv:Z&&E(a.transmissionMap.channel),thicknessMapUv:X&&E(a.thicknessMap.channel),alphaMapUv:ue&&E(a.alphaMap.channel),vertexTangents:!!x.attributes.tangent&&(_e||Ge),vertexNormals:!!x.attributes.normal,vertexColors:a.vertexColors,vertexAlphas:a.vertexColors===!0&&!!x.attributes.color&&x.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!x.attributes.uv&&(Ue||ue),fog:!!ne,useFog:a.fog===!0,fogExp2:!!ne&&ne.isFogExp2,flatShading:a.wireframe===!1&&(a.flatShading===!0||x.attributes.normal===void 0&&_e===!1&&(a.isMeshLambertMaterial||a.isMeshPhongMaterial||a.isMeshStandardMaterial||a.isMeshPhysicalMaterial)),sizeAttenuation:a.sizeAttenuation===!0,logarithmicDepthBuffer:D,reversedDepthBuffer:le,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:x.attributes.position!==void 0,morphTargets:x.morphAttributes.position!==void 0,morphNormals:x.morphAttributes.normal!==void 0,morphColors:x.morphAttributes.color!==void 0,morphTargetsCount:ae,morphTextureStride:U,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:j.filter(Me=>Me.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:a.dithering,shadowMapEnabled:e.shadowMap.enabled&&Q.length>0,shadowMapType:e.shadowMap.type,toneMapping:de,decodeVideoTexture:Ue&&a.map.isVideoTexture===!0&&ut.getTransfer(a.map.colorSpace)===lt,decodeVideoTextureEmissive:se&&a.emissiveMap.isVideoTexture===!0&&ut.getTransfer(a.emissiveMap.colorSpace)===lt,premultipliedAlpha:a.premultipliedAlpha,doubleSided:a.side===qt,flipSided:a.side===wt,useDepthPacking:a.depthPacking>=0,depthPacking:a.depthPacking||0,index0AttributeName:a.index0AttributeName,extensionClipCullDistance:He&&a.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(He&&a.extensions.multiDraw===!0||qe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:a.customProgramCacheKey()};return ke.vertexUv1s=I.has(1),ke.vertexUv2s=I.has(2),ke.vertexUv3s=I.has(3),I.clear(),ke}function N(a){const S=[];if(a.shaderID?S.push(a.shaderID):(S.push(a.customVertexShaderID),S.push(a.customFragmentShaderID)),a.defines!==void 0)for(const Q in a.defines)S.push(Q),S.push(a.defines[Q]);return a.isRawShaderMaterial===!1&&(u(S,a),l(S,a),S.push(e.outputColorSpace)),S.push(a.customProgramCacheKey),S.join()}function u(a,S){a.push(S.precision),a.push(S.outputColorSpace),a.push(S.envMapMode),a.push(S.envMapPMREM),a.push(S.envMapMaxLod),a.push(S.envMapSize),a.push(S.mapUv),a.push(S.alphaMapUv),a.push(S.lightMapUv),a.push(S.aoMapUv),a.push(S.bumpMapUv),a.push(S.normalMapUv),a.push(S.displacementMapUv),a.push(S.emissiveMapUv),a.push(S.metalnessMapUv),a.push(S.roughnessMapUv),a.push(S.anisotropyMapUv),a.push(S.clearcoatMapUv),a.push(S.clearcoatNormalMapUv),a.push(S.clearcoatRoughnessMapUv),a.push(S.diffuseRoughnessMapUv),a.push(S.iridescenceMapUv),a.push(S.iridescenceThicknessMapUv),a.push(S.sheenColorMapUv),a.push(S.sheenRoughnessMapUv),a.push(S.specularMapUv),a.push(S.specularColorMapUv),a.push(S.specularIntensityMapUv),a.push(S.transmissionMapUv),a.push(S.thicknessMapUv),a.push(S.combine),a.push(S.fogExp2),a.push(S.sizeAttenuation),a.push(S.morphTargetsCount),a.push(S.numSunLights),a.push(S.numDirLights),a.push(S.numPointLights),a.push(S.numSpotLights),a.push(S.numSpotLightMaps),a.push(S.numHemiLights),a.push(S.numRectAreaLights),a.push(S.numSunLightShadows),a.push(S.numDirLightShadows),a.push(S.numPointLightShadows),a.push(S.numSpotLightShadows),a.push(S.numSpotLightShadowsWithMaps),a.push(S.numLightProbes),a.push(S.numLightProbeGrids),a.push(S.shadowMapType),a.push(S.toneMapping),a.push(S.numClippingPlanes),a.push(S.numClipIntersection),a.push(S.depthPacking)}function l(a,S){d.disableAll(),S.instancing&&d.enable(0),S.instancingColor&&d.enable(1),S.instancingMorph&&d.enable(2),S.matcap&&d.enable(3),S.envMap&&d.enable(4),S.normalMapObjectSpace&&d.enable(5),S.normalMapTangentSpace&&d.enable(6),S.clearcoat&&d.enable(7),S.iridescence&&d.enable(8),S.alphaTest&&d.enable(9),S.vertexColors&&d.enable(10),S.vertexAlphas&&d.enable(11),S.vertexUv1s&&d.enable(12),S.vertexUv2s&&d.enable(13),S.vertexUv3s&&d.enable(14),S.vertexTangents&&d.enable(15),S.anisotropy&&d.enable(16),S.alphaHash&&d.enable(17),S.batching&&d.enable(18),S.dispersion&&d.enable(19),S.retroreflection&&d.enable(24),S.diffuseRoughness&&d.enable(25),S.batchingColor&&d.enable(20),S.gradientMap&&d.enable(21),S.packedNormalMap&&d.enable(22),S.vertexNormals&&d.enable(23),a.push(d.mask),d.disableAll(),S.fog&&d.enable(0),S.useFog&&d.enable(1),S.flatShading&&d.enable(2),S.logarithmicDepthBuffer&&d.enable(3),S.reversedDepthBuffer&&d.enable(4),S.skinning&&d.enable(5),S.morphTargets&&d.enable(6),S.morphNormals&&d.enable(7),S.morphColors&&d.enable(8),S.premultipliedAlpha&&d.enable(9),S.shadowMapEnabled&&d.enable(10),S.doubleSided&&d.enable(11),S.flipSided&&d.enable(12),S.useDepthPacking&&d.enable(13),S.dithering&&d.enable(14),S.transmission&&d.enable(15),S.sheen&&d.enable(16),S.opaque&&d.enable(17),S.pointsUvs&&d.enable(18),S.decodeVideoTexture&&d.enable(19),S.decodeVideoTextureEmissive&&d.enable(20),S.alphaToCoverage&&d.enable(21),S.numLightProbeGrids>0&&d.enable(22),S.hasPositionAttribute&&d.enable(23),a.push(d.mask)}function o(a){const S=v[a.type];let Q;if(S){const y=Vt[S];Q=To.clone(y.uniforms)}else Q=a.uniforms;return Q}function g(a,S){let Q=P.get(S);return Q!==void 0?++Q.usedTimes:(Q=new bd(e,S,a,c),p.push(Q),P.set(S,Q)),Q}function _(a){if(--a.usedTimes===0){const S=p.indexOf(a);p[S]=p[p.length-1],p.pop(),P.delete(a.cacheKey),a.destroy()}}function T(a){M.remove(a)}function h(){M.dispose()}return{getParameters:R,getProgramCacheKey:N,getUniforms:o,acquireProgram:g,releaseProgram:_,releaseShaderCache:T,programs:p,dispose:h}}function Ud(){let e=new WeakMap;function n(d){return e.has(d)}function t(d){let M=e.get(d);return M===void 0&&(M={},e.set(d,M)),M}function i(d){e.delete(d)}function c(d,M,I){e.get(d)[M]=I}function r(){e=new WeakMap}return{has:n,get:t,remove:i,update:c,dispose:r}}function Id(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.materialVariant!==n.materialVariant?e.materialVariant-n.materialVariant:e.z!==n.z?e.z-n.z:e.id-n.id}function wr(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function Dr(){const e=[];let n=0;const t=[],i=[],c=[];function r(){n=0,t.length=0,i.length=0,c.length=0}function d(v){let E=0;return v.isInstancedMesh&&(E+=2),v.isSkinnedMesh&&(E+=1),E}function M(v,E,R,N,u,l){let o=e[n];return o===void 0?(o={id:v.id,object:v,geometry:E,material:R,materialVariant:d(v),groupOrder:N,renderOrder:v.renderOrder,z:u,group:l},e[n]=o):(o.id=v.id,o.object=v,o.geometry=E,o.material=R,o.materialVariant=d(v),o.groupOrder=N,o.renderOrder=v.renderOrder,o.z=u,o.group=l),n++,o}function I(v,E,R,N,u,l,o){o.reversedDepth===!0&&(u=-u);const g=M(v,E,R,N,u,l);R.transmission>0?i.push(g):R.transparent===!0?c.push(g):t.push(g)}function p(v,E,R,N,u,l){const o=M(v,E,R,N,u,l);R.transmission>0?i.unshift(o):R.transparent===!0?c.unshift(o):t.unshift(o)}function P(v,E){t.length>1&&t.sort(v||Id),i.length>1&&i.sort(E||wr),c.length>1&&c.sort(E||wr)}function D(){for(let v=n,E=e.length;v<E;v++){const R=e[v];if(R.id===null)break;R.id=null,R.object=null,R.geometry=null,R.material=null,R.group=null}}return{opaque:t,transmissive:i,transparent:c,init:r,push:I,unshift:p,finish:D,sort:P}}function Nd(){let e=new WeakMap;function n(i,c){const r=e.get(i);let d;return r===void 0?(d=new Dr,e.set(i,[d])):c>=r.length?(d=new Dr,r.push(d)):d=r[c],d}function t(){e=new WeakMap}return{get:n,dispose:t}}function yd(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={direction:new ze,color:new ct};break;case"SpotLight":t={position:new ze,direction:new ze,color:new ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ze,color:new ct,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ze,skyColor:new ct,groundColor:new ct};break;case"RectAreaLight":t={color:new ct,position:new ze,halfWidth:new ze,halfHeight:new ze};break}return e[n.id]=t,t}}}function Od(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}let Fd=0;function Bd(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function Gd(e){const n=new yd,t=Od(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)i.probe.push(new ze);const c=new ze,r=new yt,d=new yt;function M(p){let P=0,D=0,v=0;for(let j=0;j<9;j++)i.probe[j].set(0,0,0);let E=0,R=0,N=0,u=0,l=0,o=0,g=0,_=0,T=0,h=0,a=0,S=0,Q=0,y=0;p.sort(Bd);for(let j=0,ne=p.length;j<ne;j++){const x=p[j],q=x.color,Y=x.intensity,k=x.distance;let ie=null;if(x.shadow&&x.shadow.map&&(x.shadow.map.texture.format===_n?ie=x.shadow.map.texture:ie=x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)P+=q.r*Y,D+=q.g*Y,v+=q.b*Y;else if(x.isLightProbe){for(let K=0;K<9;K++)i.probe[K].addScaledVector(x.sh.coefficients[K],Y);y++}else if(x.isSunLight){const K=n.get(x);if(K.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){const ee=x.shadow,ae=t.get(x);ae.shadowIntensity=ee.intensity,ae.shadowBias=ee.bias,ae.shadowNormalBias=ee.normalBias,ae.shadowRadius=ee.radius,ae.shadowMapSize.copy(ee.mapSize).multiply(ee.getFrameExtents()),i.sunShadow[R]=ae,i.sunShadowMap[R]=ie;const U=ee.getViewportCount();for(let O=0;O<U;O++)i.sunShadowMatrix[N+O]=ee.getMatrix(O),i.sunShadowCascade[N+O]=ee._cascadeData[O];N+=U,R++}i.sun[E]=K,E++}else if(x.isDirectionalLight){const K=n.get(x);if(K.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){const ee=x.shadow,ae=t.get(x);ae.shadowIntensity=ee.intensity,ae.shadowBias=ee.bias,ae.shadowNormalBias=ee.normalBias,ae.shadowRadius=ee.radius,ae.shadowMapSize=ee.mapSize,i.directionalShadow[u]=ae,i.directionalShadowMap[u]=ie,i.directionalShadowMatrix[u]=x.shadow.matrix,T++}i.directional[u]=K,u++}else if(x.isSpotLight){const K=n.get(x);K.position.setFromMatrixPosition(x.matrixWorld),K.color.copy(q).multiplyScalar(Y),K.distance=k,K.coneCos=Math.cos(x.angle),K.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),K.decay=x.decay,i.spot[o]=K;const ee=x.shadow;if(x.map&&(i.spotLightMap[S]=x.map,S++,ee.updateMatrices(x),x.castShadow&&Q++),i.spotLightMatrix[o]=ee.matrix,x.castShadow){const ae=t.get(x);ae.shadowIntensity=ee.intensity,ae.shadowBias=ee.bias,ae.shadowNormalBias=ee.normalBias,ae.shadowRadius=ee.radius,ae.shadowMapSize=ee.mapSize,i.spotShadow[o]=ae,i.spotShadowMap[o]=ie,a++}o++}else if(x.isRectAreaLight){const K=n.get(x);K.color.copy(q).multiplyScalar(Y),K.halfWidth.set(x.width*.5,0,0),K.halfHeight.set(0,x.height*.5,0),i.rectArea[g]=K,g++}else if(x.isPointLight){const K=n.get(x);if(K.color.copy(x.color).multiplyScalar(x.intensity),K.distance=x.distance,K.decay=x.decay,x.castShadow){const ee=x.shadow,ae=t.get(x);ae.shadowIntensity=ee.intensity,ae.shadowBias=ee.bias,ae.shadowNormalBias=ee.normalBias,ae.shadowRadius=ee.radius,ae.shadowMapSize=ee.mapSize,ae.shadowCameraNear=ee.camera.near,ae.shadowCameraFar=ee.camera.far,i.pointShadow[l]=ae,i.pointShadowMap[l]=ie,i.pointShadowMatrix[l]=x.shadow.matrix,h++}i.point[l]=K,l++}else if(x.isHemisphereLight){const K=n.get(x);K.skyColor.copy(x.color).multiplyScalar(Y),K.groundColor.copy(x.groundColor).multiplyScalar(Y),i.hemi[_]=K,_++}}g>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ae.LTC_FLOAT_1,i.rectAreaLTC2=Ae.LTC_FLOAT_2):(i.rectAreaLTC1=Ae.LTC_HALF_1,i.rectAreaLTC2=Ae.LTC_HALF_2)),i.ambient[0]=P,i.ambient[1]=D,i.ambient[2]=v;const B=i.hash;(B.sunLength!==E||B.directionalLength!==u||B.pointLength!==l||B.spotLength!==o||B.rectAreaLength!==g||B.hemiLength!==_||B.numSunShadows!==R||B.numDirectionalShadows!==T||B.numPointShadows!==h||B.numSpotShadows!==a||B.numSpotMaps!==S||B.numLightProbes!==y)&&(i.sun.length=E,i.directional.length=u,i.spot.length=o,i.rectArea.length=g,i.point.length=l,i.hemi.length=_,i.sunShadow.length=R,i.sunShadowMap.length=R,i.sunShadowMatrix.length=N,i.sunShadowCascade.length=N,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=h,i.pointShadowMap.length=h,i.pointShadowMatrix.length=h,i.spotShadow.length=a,i.spotShadowMap.length=a,i.spotLightMatrix.length=a+S-Q,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=Q,i.numLightProbes=y,B.sunLength=E,B.directionalLength=u,B.pointLength=l,B.spotLength=o,B.rectAreaLength=g,B.hemiLength=_,B.numSunShadows=R,B.numDirectionalShadows=T,B.numPointShadows=h,B.numSpotShadows=a,B.numSpotMaps=S,B.numLightProbes=y,i.version=Fd++)}function I(p,P){let D=0,v=0,E=0,R=0,N=0,u=0;const l=P.matrixWorldInverse;for(let o=0,g=p.length;o<g;o++){const _=p[o];if(_.isSunLight){const T=i.sun[D];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(l),D++}else if(_.isDirectionalLight){const T=i.directional[v];T.direction.setFromMatrixPosition(_.matrixWorld),c.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(c),T.direction.transformDirection(l),v++}else if(_.isSpotLight){const T=i.spot[R];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(l),T.direction.setFromMatrixPosition(_.matrixWorld),c.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(c),T.direction.transformDirection(l),R++}else if(_.isRectAreaLight){const T=i.rectArea[N];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(l),d.identity(),r.copy(_.matrixWorld),r.premultiply(l),d.extractRotation(r),T.halfWidth.set(_.width*.5,0,0),T.halfHeight.set(0,_.height*.5,0),T.halfWidth.applyMatrix4(d),T.halfHeight.applyMatrix4(d),N++}else if(_.isPointLight){const T=i.point[E];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(l),E++}else if(_.isHemisphereLight){const T=i.hemi[u];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(l),u++}}}return{setup:M,setupView:I,state:i}}function Ur(e){const n=new Gd(e),t=[],i=[],c=[];function r(D){P.camera=D,t.length=0,i.length=0,c.length=0}function d(D){D.isLightProbeGrid?c.push(D):t.push(D)}function M(D){i.push(D)}function I(){n.setup(t),c.sort((D,v)=>D.priority-v.priority||D.id-v.id)}function p(D){n.setupView(t,D)}const P={lightsArray:t,shadowsArray:i,lightProbeGridArray:c,camera:null,lights:n,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:P,setupLights:I,setupLightsView:p,pushLight:d,pushShadow:M}}function Hd(e){let n=new WeakMap;function t(c,r=0){const d=n.get(c);let M;return d===void 0?(M=new Ur(e),n.set(c,[M])):r>=d.length?(M=new Ur(e),d.push(M)):M=d[r],M}function i(){n=new WeakMap}return{get:t,dispose:i}}const Vd=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kd=`uniform sampler2D shadow_pass;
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
}`,Wd=[new ze(1,0,0),new ze(-1,0,0),new ze(0,1,0),new ze(0,-1,0),new ze(0,0,1),new ze(0,0,-1)],zd=[new ze(0,-1,0),new ze(0,-1,0),new ze(0,0,1),new ze(0,0,-1),new ze(0,-1,0),new ze(0,-1,0)],Ir=new yt,An=new ze,oi=new ze;function Xd(e,n,t){let i=new Br;const c=new Rt,r=new Rt,d=new Lt,M=new to,I=new no,p={},P=t.maxTextureSize,D={[Ln]:wt,[wt]:Ln,[qt]:qt},v=new mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Rt},radius:{value:4}},vertexShader:Vd,fragmentShader:kd}),E=v.clone();E.defines.HORIZONTAL_PASS=1;const R=new gi;R.setAttribute("position",new vi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const N=new Ft(R,v),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vn;let l=this.type;this.render=function(h,a,S){if(u.enabled===!1||u.autoUpdate===!1&&u.needsUpdate===!1||h.length===0)return;this.type===io&&(it("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Vn);const Q=e.getRenderTarget(),y=e.getActiveCubeFace(),B=e.getActiveMipmapLevel(),j=e.state;j.setBlending(hn),j.buffers.depth.getReversed()===!0?j.buffers.color.setClear(0,0,0,0):j.buffers.color.setClear(1,1,1,1),j.buffers.depth.setTest(!0),j.setScissorTest(!1);const ne=l!==this.type;ne&&a.traverse(function(x){x.material&&(Array.isArray(x.material)?x.material.forEach(q=>q.needsUpdate=!0):x.material.needsUpdate=!0)});for(let x=0,q=h.length;x<q;x++){const Y=h[x],k=Y.shadow;if(k===void 0){it("WebGLShadowMap:",Y,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;c.copy(k.mapSize);const ie=k.getFrameExtents();c.multiply(ie),r.copy(k.mapSize),(c.x>P||c.y>P)&&(c.x>P&&(r.x=Math.floor(P/ie.x),c.x=r.x*ie.x,k.mapSize.x=r.x),c.y>P&&(r.y=Math.floor(P/ie.y),c.y=r.y*ie.y,k.mapSize.y=r.y));const K=e.state.buffers.depth.getReversed();if(k.camera._reversedDepth=K,k.map===null||ne===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Cn){if(Y.isPointLight){it("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Wt(c.x,c.y,{format:_n,type:$t,minFilter:Ot,magFilter:Ot,generateMipmaps:!1}),k.map.texture.name=Y.name+".shadowMap",k.map.depthTexture=new wn(c.x,c.y,jt),k.map.depthTexture.name=Y.name+".shadowMapDepth",k.map.depthTexture.format=Dn,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=sn,k.map.depthTexture.magFilter=sn}else Y.isPointLight?(k.map=new Ei(c.x),k.map.depthTexture=new kr(c.x,cn)):(k.map=new Wt(c.x,c.y),k.map.depthTexture=new wn(c.x,c.y,cn)),k.map.depthTexture.name=Y.name+".shadowMap",k.map.depthTexture.format=Dn,this.type===Vn?(k.map.depthTexture.compareFunction=K?Gr:Hr,k.map.depthTexture.minFilter=Ot,k.map.depthTexture.magFilter=Ot):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=sn,k.map.depthTexture.magFilter=sn);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==c.x||k.map.height!==c.y)&&k.map.setSize(c.x,c.y);const ee=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();Y.isPointLight!==!0&&k.updateMatrices(Y,S);const ae=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:S.layers;for(let U=0;U<ee;U++){const O=k.getCamera(U);if(Y.isPointLight){const L=k.camera,J=k.matrix,$=Y.distance||L.far;$!==L.far&&(L.far=$,L.updateProjectionMatrix()),An.setFromMatrixPosition(Y.matrixWorld),L.position.copy(An),oi.copy(L.position),oi.add(Wd[U]),L.up.copy(zd[U]),L.lookAt(oi),L.updateMatrixWorld(),J.makeTranslation(-An.x,-An.y,-An.z),Ir.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Ir,L.coordinateSystem,L.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)e.setRenderTarget(k.map,U),e.clear();else{U===0&&(e.setRenderTarget(k.map),e.clear());const L=k.getViewport(U);d.set(r.x*L.x,r.y*L.y,r.x*L.z,r.y*L.w),j.viewport(d)}i=k.getFrustum(U),_(a,S,O,Y,ae,this.type)}k.isPointLightShadow!==!0&&this.type===Cn&&o(k,S),k.needsUpdate=!1}l=this.type,u.needsUpdate=!1,e.setRenderTarget(Q,y,B)};function o(h,a){const S=n.update(N);v.defines.VSM_SAMPLES!==h.blurSamples&&(v.defines.VSM_SAMPLES=h.blurSamples,E.defines.VSM_SAMPLES=h.blurSamples,v.needsUpdate=!0,E.needsUpdate=!0),h.mapPass===null?h.mapPass=new Wt(c.x,c.y,{format:_n,type:$t}):(h.mapPass.width!==h.map.width||h.mapPass.height!==h.map.height)&&h.mapPass.setSize(h.map.width,h.map.height),v.uniforms.shadow_pass.value=h.map.depthTexture,v.uniforms.resolution.value.set(h.map.width,h.map.height),v.uniforms.radius.value=h.radius,e.setRenderTarget(h.mapPass),e.clear(),e.renderBufferDirect(a,null,S,v,N,null),E.uniforms.shadow_pass.value=h.mapPass.texture,E.uniforms.resolution.value.set(h.map.width,h.map.height),E.uniforms.radius.value=h.radius,e.setRenderTarget(h.map),e.clear(),e.renderBufferDirect(a,null,S,E,N,null)}function g(h,a,S,Q){let y=null;const B=S.isPointLight===!0?h.customDistanceMaterial:h.customDepthMaterial;if(B!==void 0)y=B;else if(y=S.isPointLight===!0?I:M,e.localClippingEnabled&&a.clipShadows===!0&&Array.isArray(a.clippingPlanes)&&a.clippingPlanes.length!==0||a.displacementMap&&a.displacementScale!==0||a.alphaMap&&a.alphaTest>0||a.map&&a.alphaTest>0||a.alphaToCoverage===!0){const j=y.uuid,ne=a.uuid;let x=p[j];x===void 0&&(x={},p[j]=x);let q=x[ne];q===void 0&&(q=y.clone(),x[ne]=q,a.addEventListener("dispose",T)),y=q}if(y.visible=a.visible,y.wireframe=a.wireframe,Q===Cn?y.side=a.shadowSide!==null?a.shadowSide:a.side:y.side=a.shadowSide!==null?a.shadowSide:D[a.side],y.alphaMap=a.alphaMap,y.alphaTest=a.alphaToCoverage===!0?.5:a.alphaTest,y.map=a.map,y.clipShadows=a.clipShadows,y.clippingPlanes=a.clippingPlanes,y.clipIntersection=a.clipIntersection,y.displacementMap=a.displacementMap,y.displacementScale=a.displacementScale,y.displacementBias=a.displacementBias,y.wireframeLinewidth=a.wireframeLinewidth,y.linewidth=a.linewidth,S.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const j=e.properties.get(y);j.light=S}return y}function _(h,a,S,Q,y,B){if(h.visible===!1)return;if(h.layers.test(y)&&(h.isMesh||h.isLine||h.isPoints)&&(h.castShadow||h.receiveShadow&&B===Cn)&&(!h.frustumCulled||h.intersectsFrustum(i))){h.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,h.matrixWorld);const x=n.update(h),q=h.material;if(Array.isArray(q)){const Y=x.groups;for(let k=0,ie=Y.length;k<ie;k++){const K=Y[k],ee=q[K.materialIndex];if(ee&&ee.visible){const ae=g(h,ee,Q,B);h.onBeforeShadow(e,h,a,S,x,ae,K),e.renderBufferDirect(S,null,x,ae,h,K),h.onAfterShadow(e,h,a,S,x,ae,K)}}}else if(q.visible){const Y=g(h,q,Q,B);h.onBeforeShadow(e,h,a,S,x,Y,null),e.renderBufferDirect(S,null,x,Y,h,null),h.onAfterShadow(e,h,a,S,x,Y,null)}}const ne=h.children;for(let x=0,q=ne.length;x<q;x++)_(ne[x],a,S,Q,y,B)}function T(h){h.target.removeEventListener("dispose",T);for(const S in p){const Q=p[S],y=h.target.uuid;y in Q&&(Q[y].dispose(),delete Q[y])}}}function qd(e,n){function t(){let A=!1;const Z=new Lt;let X=null;const me=new Lt(0,0,0,0);return{setMask:function(ue){X!==ue&&!A&&(e.colorMask(ue,ue,ue,ue),X=ue)},setLocked:function(ue){A=ue},setClear:function(ue,pe,Re,He,de){de===!0&&(ue*=He,pe*=He,Re*=He),Z.set(ue,pe,Re,He),me.equals(Z)===!1&&(e.clearColor(ue,pe,Re,He),me.copy(Z))},reset:function(){A=!1,X=null,me.set(-1,0,0,0)}}}function i(){let A=!1,Z=!1,X=null,me=null,ue=null;return{setReversed:function(pe){if(Z!==pe){const Re=n.get("EXT_clip_control");pe?Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.ZERO_TO_ONE_EXT):Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.NEGATIVE_ONE_TO_ONE_EXT),Z=pe;const He=ue;ue=null,this.setClear(He)}},getReversed:function(){return Z},setTest:function(pe){pe?le(e.DEPTH_TEST):Te(e.DEPTH_TEST)},setMask:function(pe){X!==pe&&!A&&(e.depthMask(pe),X=pe)},setFunc:function(pe){if(Z&&(pe=ko[pe]),me!==pe){switch(pe){case So:e.depthFunc(e.NEVER);break;case vo:e.depthFunc(e.ALWAYS);break;case go:e.depthFunc(e.LESS);break;case Li:e.depthFunc(e.LEQUAL);break;case _o:e.depthFunc(e.EQUAL);break;case mo:e.depthFunc(e.GEQUAL);break;case ho:e.depthFunc(e.GREATER);break;case po:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}me=pe}},setLocked:function(pe){A=pe},setClear:function(pe){ue!==pe&&(ue=pe,Z&&(pe=1-pe),e.clearDepth(pe))},reset:function(){A=!1,X=null,me=null,ue=null,Z=!1}}}function c(){let A=!1,Z=null,X=null,me=null,ue=null,pe=null,Re=null,He=null,de=null;return{setTest:function(Fe){A||(Fe?le(e.STENCIL_TEST):Te(e.STENCIL_TEST))},setMask:function(Fe){Z!==Fe&&!A&&(e.stencilMask(Fe),Z=Fe)},setFunc:function(Fe,ke,Me){(X!==Fe||me!==ke||ue!==Me)&&(e.stencilFunc(Fe,ke,Me),X=Fe,me=ke,ue=Me)},setOp:function(Fe,ke,Me){(pe!==Fe||Re!==ke||He!==Me)&&(e.stencilOp(Fe,ke,Me),pe=Fe,Re=ke,He=Me)},setLocked:function(Fe){A=Fe},setClear:function(Fe){de!==Fe&&(e.clearStencil(Fe),de=Fe)},reset:function(){A=!1,Z=null,X=null,me=null,ue=null,pe=null,Re=null,He=null,de=null}}}const r=new t,d=new i,M=new c;let I={};const p=new WeakMap;let P={},D={},v={},E=new WeakMap,R=[],N=null,u=!1,l=null,o=null,g=null,_=null,T=null,h=null,a=null,S=new ct(0,0,0),Q=0,y=!1,B=null,j=null,ne=null,x=null,q=null;const Y=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,ie=0;const K=e.getParameter(e.VERSION);K.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(K)[1]),k=ie>=1):K.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),k=ie>=2);let ee=null,ae={};const U=e.getParameter(e.SCISSOR_BOX),O=e.getParameter(e.VIEWPORT),L=new Lt().fromArray(U),J=new Lt().fromArray(O);function $(A,Z,X,me){const ue=new Uint8Array(4),pe=e.createTexture();e.bindTexture(A,pe),e.texParameteri(A,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(A,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Re=0;Re<X;Re++)A===e.TEXTURE_3D||A===e.TEXTURE_2D_ARRAY?e.texImage3D(Z,0,e.RGBA,1,1,me,0,e.RGBA,e.UNSIGNED_BYTE,ue):e.texImage2D(Z+Re,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ue);return pe}const ce={};ce[e.TEXTURE_2D]=$(e.TEXTURE_2D,e.TEXTURE_2D,1),ce[e.TEXTURE_CUBE_MAP]=$(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[e.TEXTURE_2D_ARRAY]=$(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ce[e.TEXTURE_3D]=$(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),d.setClear(1),M.setClear(0),le(e.DEPTH_TEST),d.setFunc(Li),oe(!1),_e(Di),le(e.CULL_FACE),Xe(hn);function le(A){P[A]!==!0&&(e.enable(A),P[A]=!0)}function Te(A){P[A]!==!1&&(e.disable(A),P[A]=!1)}function qe(A,Z){return v[A]!==Z?(e.bindFramebuffer(A,Z),v[A]=Z,A===e.DRAW_FRAMEBUFFER&&(v[e.FRAMEBUFFER]=Z),A===e.FRAMEBUFFER&&(v[e.DRAW_FRAMEBUFFER]=Z),!0):!1}function Ue(A,Z){let X=R,me=!1;if(A){X=E.get(Z),X===void 0&&(X=[],E.set(Z,X));const ue=A.textures;if(X.length!==ue.length||X[0]!==e.COLOR_ATTACHMENT0){for(let pe=0,Re=ue.length;pe<Re;pe++)X[pe]=e.COLOR_ATTACHMENT0+pe;X.length=ue.length,me=!0}}else X[0]!==e.BACK&&(X[0]=e.BACK,me=!0);me&&e.drawBuffers(X)}function Ye(A){return N!==A?(e.useProgram(A),N=A,!0):!1}const Ze={[Tn]:e.FUNC_ADD,[Da]:e.FUNC_SUBTRACT,[wa]:e.FUNC_REVERSE_SUBTRACT};Ze[Wo]=e.MIN,Ze[zo]=e.MAX;const Ne={[qa]:e.ZERO,[Xa]:e.ONE,[za]:e.SRC_COLOR,[Wa]:e.SRC_ALPHA,[ka]:e.SRC_ALPHA_SATURATE,[Va]:e.DST_COLOR,[Ha]:e.DST_ALPHA,[Ga]:e.ONE_MINUS_SRC_COLOR,[Ba]:e.ONE_MINUS_SRC_ALPHA,[Fa]:e.ONE_MINUS_DST_COLOR,[Oa]:e.ONE_MINUS_DST_ALPHA,[ya]:e.CONSTANT_COLOR,[Na]:e.ONE_MINUS_CONSTANT_COLOR,[Ia]:e.CONSTANT_ALPHA,[Ua]:e.ONE_MINUS_CONSTANT_ALPHA};function Xe(A,Z,X,me,ue,pe,Re,He,de,Fe){if(A===hn){u===!0&&(Te(e.BLEND),u=!1);return}if(u===!1&&(le(e.BLEND),u=!0),A!==xo){if(A!==l||Fe!==y){if((o!==Tn||T!==Tn)&&(e.blendEquation(e.FUNC_ADD),o=Tn,T=Tn),Fe)switch(A){case Wn:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case ci:e.blendFunc(e.ONE,e.ONE);break;case Ii:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Ui:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:ft("WebGLState: Invalid blending: ",A);break}else switch(A){case Wn:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case ci:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Ii:ft("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ui:ft("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ft("WebGLState: Invalid blending: ",A);break}g=null,_=null,h=null,a=null,S.set(0,0,0),Q=0,l=A,y=Fe}return}ue=ue||Z,pe=pe||X,Re=Re||me,(Z!==o||ue!==T)&&(e.blendEquationSeparate(Ze[Z],Ze[ue]),o=Z,T=ue),(X!==g||me!==_||pe!==h||Re!==a)&&(e.blendFuncSeparate(Ne[X],Ne[me],Ne[pe],Ne[Re]),g=X,_=me,h=pe,a=Re),(He.equals(S)===!1||de!==Q)&&(e.blendColor(He.r,He.g,He.b,de),S.copy(He),Q=de),l=A,y=!1}function W(A,Z){A.side===qt?Te(e.CULL_FACE):le(e.CULL_FACE);let X=A.side===wt;Z&&(X=!X),oe(X),A.blending===Wn&&A.transparent===!1?Xe(hn):Xe(A.blending,A.blendEquation,A.blendSrc,A.blendDst,A.blendEquationAlpha,A.blendSrcAlpha,A.blendDstAlpha,A.blendColor,A.blendAlpha,A.premultipliedAlpha),d.setFunc(A.depthFunc),d.setTest(A.depthTest),d.setMask(A.depthWrite),r.setMask(A.colorWrite);const me=A.stencilWrite;M.setTest(me),me&&(M.setMask(A.stencilWriteMask),M.setFunc(A.stencilFunc,A.stencilRef,A.stencilFuncMask),M.setOp(A.stencilFail,A.stencilZFail,A.stencilZPass)),se(A.polygonOffset,A.polygonOffsetFactor,A.polygonOffsetUnits),A.alphaToCoverage===!0?le(e.SAMPLE_ALPHA_TO_COVERAGE):Te(e.SAMPLE_ALPHA_TO_COVERAGE)}function oe(A){B!==A&&(A?e.frontFace(e.CW):e.frontFace(e.CCW),B=A)}function _e(A){A!==Eo?(le(e.CULL_FACE),A!==j&&(A===Di?e.cullFace(e.BACK):A===Mo?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Te(e.CULL_FACE),j=A}function xe(A){A!==ne&&(k&&e.lineWidth(A),ne=A)}function se(A,Z,X){A?(le(e.POLYGON_OFFSET_FILL),(x!==Z||q!==X)&&(x=Z,q=X,d.getReversed()&&(Z=-Z,X=-X),e.polygonOffset(Z,X))):Te(e.POLYGON_OFFSET_FILL)}function be(A){A?le(e.SCISSOR_TEST):Te(e.SCISSOR_TEST)}function Oe(A){A===void 0&&(A=e.TEXTURE0+Y-1),ee!==A&&(e.activeTexture(A),ee=A)}function Ge(A,Z,X){X===void 0&&(ee===null?X=e.TEXTURE0+Y-1:X=ee);let me=ae[X];me===void 0&&(me={type:void 0,texture:void 0},ae[X]=me),(me.type!==A||me.texture!==Z)&&(ee!==X&&(e.activeTexture(X),ee=X),e.bindTexture(A,Z||ce[A]),me.type=A,me.texture=Z)}function b(){const A=ae[ee];A!==void 0&&A.type!==void 0&&(e.bindTexture(A.type,null),A.type=void 0,A.texture=void 0)}function Pe(){try{e.compressedTexImage2D(...arguments)}catch(A){ft("WebGLState:",A)}}function Be(){try{e.compressedTexImage3D(...arguments)}catch(A){ft("WebGLState:",A)}}function Ke(){try{e.texSubImage2D(...arguments)}catch(A){ft("WebGLState:",A)}}function ve(){try{e.texSubImage3D(...arguments)}catch(A){ft("WebGLState:",A)}}function at(){try{e.compressedTexSubImage2D(...arguments)}catch(A){ft("WebGLState:",A)}}function ye(){try{e.compressedTexSubImage3D(...arguments)}catch(A){ft("WebGLState:",A)}}function Ve(){try{e.texStorage2D(...arguments)}catch(A){ft("WebGLState:",A)}}function m(){try{e.texStorage3D(...arguments)}catch(A){ft("WebGLState:",A)}}function s(){try{e.texImage2D(...arguments)}catch(A){ft("WebGLState:",A)}}function G(){try{e.texImage3D(...arguments)}catch(A){ft("WebGLState:",A)}}function fe(A){return D[A]!==void 0?D[A]:e.getParameter(A)}function te(A,Z){D[A]!==Z&&(e.pixelStorei(A,Z),D[A]=Z)}function ge(A){L.equals(A)===!1&&(e.scissor(A.x,A.y,A.z,A.w),L.copy(A))}function he(A){J.equals(A)===!1&&(e.viewport(A.x,A.y,A.z,A.w),J.copy(A))}function C(A,Z){let X=p.get(Z);X===void 0&&(X=new WeakMap,p.set(Z,X));let me=X.get(A);me===void 0&&(me=e.getUniformBlockIndex(Z,A.name),e.uniformBlockBinding(Z,me,me),X.set(A,me))}function F(A,Z,X){const ue=p.get(Z).get(A);I[ue]!==X&&(e.bindBufferBase(e.UNIFORM_BUFFER,ue,X),I[ue]=X)}function re(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),d.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),P={},D={},ee=null,ae={},v={},I={},E=new WeakMap,R=[],N=null,u=!1,l=null,o=null,g=null,_=null,T=null,h=null,a=null,S=new ct(0,0,0),Q=0,y=!1,B=null,j=null,ne=null,x=null,q=null,L.set(0,0,e.canvas.width,e.canvas.height),J.set(0,0,e.canvas.width,e.canvas.height),r.reset(),d.reset(),M.reset()}return{buffers:{color:r,depth:d,stencil:M},enable:le,disable:Te,bindFramebuffer:qe,drawBuffers:Ue,useProgram:Ye,setBlending:Xe,setMaterial:W,setFlipSided:oe,setCullFace:_e,setLineWidth:xe,setPolygonOffset:se,setScissorTest:be,activeTexture:Oe,bindTexture:Ge,unbindTexture:b,compressedTexImage2D:Pe,compressedTexImage3D:Be,texImage2D:s,texImage3D:G,pixelStorei:te,getParameter:fe,updateUBOMapping:C,uniformBlockBinding:F,texStorage2D:Ve,texStorage3D:m,texSubImage2D:Ke,texSubImage3D:ve,compressedTexSubImage2D:at,compressedTexSubImage3D:ye,scissor:ge,viewport:he,reset:re}}function Yd(e,n,t,i,c,r,d){const M=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,I=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new Rt,P=new WeakMap,D=new Set;let v;const E=new WeakMap,R=new Set,N=new FinalizationRegistry(m=>R.delete(m));let u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function l(m,s){return u?new OffscreenCanvas(m,s):Oo("canvas")}function o(m,s,G){let fe=1;const te=Ve(m);if((te.width>G||te.height>G)&&(fe=G/Math.max(te.width,te.height)),fe<1)if(typeof HTMLImageElement<"u"&&m instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&m instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&m instanceof ImageBitmap||typeof VideoFrame<"u"&&m instanceof VideoFrame){const ge=Math.floor(fe*te.width),he=Math.floor(fe*te.height);v===void 0&&(v=l(ge,he));const C=s?l(ge,he):v;return C.width=ge,C.height=he,C.getContext("2d").drawImage(m,0,0,ge,he),it("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+ge+"x"+he+")."),C}else return"data"in m&&it("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),m;return m}function g(m){return m.generateMipmaps}function _(m){e.generateMipmap(m)}function T(m){return m.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:m.isWebGL3DRenderTarget?e.TEXTURE_3D:m.isWebGLArrayRenderTarget||m.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function h(m,s,G,fe,te,ge=!1){if(m!==null){if(e[m]!==void 0)return e[m];it("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+m+"'")}let he;fe&&(he=n.get("EXT_texture_norm16"),he||it("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let C=s;if(s===e.RED&&(G===e.FLOAT&&(C=e.R32F),G===e.HALF_FLOAT&&(C=e.R16F),G===e.UNSIGNED_BYTE&&(C=e.R8),G===e.UNSIGNED_SHORT&&he&&(C=he.R16_EXT),G===e.SHORT&&he&&(C=he.R16_SNORM_EXT)),s===e.RED_INTEGER&&(G===e.UNSIGNED_BYTE&&(C=e.R8UI),G===e.UNSIGNED_SHORT&&(C=e.R16UI),G===e.UNSIGNED_INT&&(C=e.R32UI),G===e.BYTE&&(C=e.R8I),G===e.SHORT&&(C=e.R16I),G===e.INT&&(C=e.R32I)),s===e.RG&&(G===e.FLOAT&&(C=e.RG32F),G===e.HALF_FLOAT&&(C=e.RG16F),G===e.UNSIGNED_BYTE&&(C=e.RG8),G===e.UNSIGNED_SHORT&&he&&(C=he.RG16_EXT),G===e.SHORT&&he&&(C=he.RG16_SNORM_EXT)),s===e.RG_INTEGER&&(G===e.UNSIGNED_BYTE&&(C=e.RG8UI),G===e.UNSIGNED_SHORT&&(C=e.RG16UI),G===e.UNSIGNED_INT&&(C=e.RG32UI),G===e.BYTE&&(C=e.RG8I),G===e.SHORT&&(C=e.RG16I),G===e.INT&&(C=e.RG32I)),s===e.RGB_INTEGER&&(G===e.UNSIGNED_BYTE&&(C=e.RGB8UI),G===e.UNSIGNED_SHORT&&(C=e.RGB16UI),G===e.UNSIGNED_INT&&(C=e.RGB32UI),G===e.BYTE&&(C=e.RGB8I),G===e.SHORT&&(C=e.RGB16I),G===e.INT&&(C=e.RGB32I)),s===e.RGBA_INTEGER&&(G===e.UNSIGNED_BYTE&&(C=e.RGBA8UI),G===e.UNSIGNED_SHORT&&(C=e.RGBA16UI),G===e.UNSIGNED_INT&&(C=e.RGBA32UI),G===e.BYTE&&(C=e.RGBA8I),G===e.SHORT&&(C=e.RGBA16I),G===e.INT&&(C=e.RGBA32I)),s===e.RGB&&(G===e.UNSIGNED_SHORT&&he&&(C=he.RGB16_EXT),G===e.SHORT&&he&&(C=he.RGB16_SNORM_EXT),G===e.UNSIGNED_INT_5_9_9_9_REV&&(C=e.RGB9_E5),G===e.UNSIGNED_INT_10F_11F_11F_REV&&(C=e.R11F_G11F_B10F)),s===e.RGBA){const F=ge?jr:ut.getTransfer(te);G===e.FLOAT&&(C=e.RGBA32F),G===e.HALF_FLOAT&&(C=e.RGBA16F),G===e.UNSIGNED_BYTE&&(C=F===lt?e.SRGB8_ALPHA8:e.RGBA8),G===e.UNSIGNED_SHORT&&he&&(C=he.RGBA16_EXT),G===e.SHORT&&he&&(C=he.RGBA16_SNORM_EXT),G===e.UNSIGNED_SHORT_4_4_4_4&&(C=e.RGBA4),G===e.UNSIGNED_SHORT_5_5_5_1&&(C=e.RGB5_A1)}return(C===e.R16F||C===e.R32F||C===e.RG16F||C===e.RG32F||C===e.RGBA16F||C===e.RGBA32F)&&n.get("EXT_color_buffer_float"),C}function a(m,s){let G;return m?s===null||s===cn||s===gn?G=e.DEPTH24_STENCIL8:s===jt?G=e.DEPTH32F_STENCIL8:s===qn&&(G=e.DEPTH24_STENCIL8,it("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):s===null||s===cn||s===gn?G=e.DEPTH_COMPONENT24:s===jt?G=e.DEPTH_COMPONENT32F:s===qn&&(G=e.DEPTH_COMPONENT16),G}function S(m,s){return g(m)===!0||m.isFramebufferTexture&&m.minFilter!==sn&&m.minFilter!==Ot?Math.log2(Math.max(s.width,s.height))+1:m.mipmaps.length>0?m.mipmaps.length:m.isCompressedTexture&&Array.isArray(m.image)?s.mipmaps.length:1}function Q(m){const s=new WeakRef(m);i.get(m).__ref=s,R.add(s),N.register(m,s,s)}function y(m){const s=i.get(m).__ref;s!==void 0&&(R.delete(s),N.unregister(s))}function B(m){ne(m.target)}function j(m){x(m.target)}function ne(m){m.removeEventListener("dispose",B),y(m),Y(m),m.isVideoTexture&&P.delete(m),m.isHTMLTexture&&D.delete(m)}function x(m){m.removeEventListener("dispose",j),y(m),ie(m)}function q(){for(const m of R){const s=m.deref();s!==void 0&&(s.isRenderTarget===!0?x(s):ne(s))}R.clear(),D.clear()}function Y(m){const s=i.get(m);if(s.__webglInit===void 0)return;const G=m.source,fe=E.get(G);if(fe){const te=fe[s.__cacheKey];te.usedTimes--,te.usedTimes===0&&k(m),Object.keys(fe).length===0&&E.delete(G)}i.remove(m)}function k(m){const s=i.get(m);e.deleteTexture(s.__webglTexture);const G=m.source,fe=E.get(G);delete fe[s.__cacheKey],d.memory.textures--}function ie(m){const s=i.get(m);s.__depthDisposeCallback&&s.__depthDisposeCallback();const G=m.depthTexture;if(G&&G.renderTarget===m&&ne(G),m.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(s.__webglFramebuffer[te]))for(let ge=0;ge<s.__webglFramebuffer[te].length;ge++)e.deleteFramebuffer(s.__webglFramebuffer[te][ge]);else e.deleteFramebuffer(s.__webglFramebuffer[te]);s.__webglDepthbuffer&&e.deleteRenderbuffer(s.__webglDepthbuffer[te])}else{if(Array.isArray(s.__webglFramebuffer))for(let te=0;te<s.__webglFramebuffer.length;te++)e.deleteFramebuffer(s.__webglFramebuffer[te]);else e.deleteFramebuffer(s.__webglFramebuffer);if(s.__webglDepthbuffer&&e.deleteRenderbuffer(s.__webglDepthbuffer),s.__webglMultisampledFramebuffer&&e.deleteFramebuffer(s.__webglMultisampledFramebuffer),s.__webglColorRenderbuffer)for(let te=0;te<s.__webglColorRenderbuffer.length;te++)s.__webglColorRenderbuffer[te]&&e.deleteRenderbuffer(s.__webglColorRenderbuffer[te]);s.__webglDepthRenderbuffer&&e.deleteRenderbuffer(s.__webglDepthRenderbuffer)}const fe=m.textures;for(let te=0,ge=fe.length;te<ge;te++){const he=i.get(fe[te]);he.__webglTexture&&(e.deleteTexture(he.__webglTexture),d.memory.textures--),i.remove(fe[te])}i.remove(m)}let K=0;function ee(){K=0}function ae(){return K}function U(m){K=m}function O(){const m=K;return m>=c.maxTextures&&it("WebGLTextures: Trying to use "+(m+1)+" texture units while this GPU supports only "+c.maxTextures),K+=1,m}function L(m){const s=[];return s.push(m.wrapS),s.push(m.wrapT),s.push(m.wrapR||0),s.push(m.magFilter),s.push(m.minFilter),s.push(m.anisotropy),s.push(m.internalFormat),s.push(m.format),s.push(m.type),s.push(m.generateMipmaps),s.push(m.mipmapsAutoUpdate),s.push(m.premultiplyAlpha),s.push(m.flipY),s.push(m.unpackAlignment),s.push(m.colorSpace),s.join()}function J(m,s){const G=i.get(m);if(m.isVideoTexture&&at(m),m.isRenderTargetTexture===!1&&m.isExternalTexture!==!0&&m.version>0&&G.__version!==m.version){const fe=m.image;if(fe===null)it("WebGLRenderer: Texture marked for update but no image data found.");else if(fe.complete===!1)it("WebGLRenderer: Texture marked for update but image is incomplete");else{W(G,m,s);return}}else m.isExternalTexture&&(G.__webglTexture=m.sourceTexture?m.sourceTexture:null);t.bindTexture(e.TEXTURE_2D,G.__webglTexture,e.TEXTURE0+s)}function $(m,s){const G=i.get(m);if(m.isRenderTargetTexture===!1&&m.version>0&&G.__version!==m.version){W(G,m,s);return}else m.isExternalTexture&&(G.__webglTexture=m.sourceTexture?m.sourceTexture:null);t.bindTexture(e.TEXTURE_2D_ARRAY,G.__webglTexture,e.TEXTURE0+s)}function ce(m,s){const G=i.get(m);if(m.isRenderTargetTexture===!1&&m.version>0&&G.__version!==m.version){W(G,m,s);return}t.bindTexture(e.TEXTURE_3D,G.__webglTexture,e.TEXTURE0+s)}function le(m,s){const G=i.get(m);if(m.version>0&&G.__version!==m.version){oe(G,m,s);return}t.bindTexture(e.TEXTURE_CUBE_MAP,G.__webglTexture,e.TEXTURE0+s)}const Te={[Ka]:e.REPEAT,[li]:e.CLAMP_TO_EDGE,[Ya]:e.MIRRORED_REPEAT},qe={[sn]:e.NEAREST,[$a]:e.NEAREST_MIPMAP_NEAREST,[Bn]:e.NEAREST_MIPMAP_LINEAR,[Ot]:e.LINEAR,[Qn]:e.LINEAR_MIPMAP_NEAREST,[on]:e.LINEAR_MIPMAP_LINEAR},Ue={[eo]:e.NEVER,[Vr]:e.ALWAYS,[ja]:e.LESS,[Hr]:e.LEQUAL,[Ja]:e.EQUAL,[Gr]:e.GEQUAL,[Qa]:e.GREATER,[Za]:e.NOTEQUAL};function Ye(m,s){if(s.type===jt&&n.has("OES_texture_float_linear")===!1&&(s.magFilter===Ot||s.magFilter===Qn||s.magFilter===Bn||s.magFilter===on||s.minFilter===Ot||s.minFilter===Qn||s.minFilter===Bn||s.minFilter===on)&&it("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(m,e.TEXTURE_WRAP_S,Te[s.wrapS]),e.texParameteri(m,e.TEXTURE_WRAP_T,Te[s.wrapT]),(m===e.TEXTURE_3D||m===e.TEXTURE_2D_ARRAY)&&e.texParameteri(m,e.TEXTURE_WRAP_R,Te[s.wrapR]),e.texParameteri(m,e.TEXTURE_MAG_FILTER,qe[s.magFilter]),e.texParameteri(m,e.TEXTURE_MIN_FILTER,qe[s.minFilter]),s.compareFunction&&(e.texParameteri(m,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(m,e.TEXTURE_COMPARE_FUNC,Ue[s.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(s.magFilter===sn||s.minFilter!==Bn&&s.minFilter!==on||s.type===jt&&n.has("OES_texture_float_linear")===!1)return;if(s.anisotropy>1||i.get(s).__currentAnisotropy){const G=n.get("EXT_texture_filter_anisotropic");e.texParameterf(m,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(s.anisotropy,c.getMaxAnisotropy())),i.get(s).__currentAnisotropy=s.anisotropy}}}function Ze(m,s){let G=!1;m.__webglInit===void 0&&(m.__webglInit=!0,s.addEventListener("dispose",B),Q(s));const fe=s.source;let te=E.get(fe);te===void 0&&(te={},E.set(fe,te));const ge=L(s);if(ge!==m.__cacheKey){te[ge]===void 0&&(te[ge]={texture:e.createTexture(),usedTimes:0},d.memory.textures++,G=!0),te[ge].usedTimes++;const he=te[m.__cacheKey];he!==void 0&&(te[m.__cacheKey].usedTimes--,he.usedTimes===0&&k(s)),m.__cacheKey=ge,m.__webglTexture=te[ge].texture}return G}function Ne(m,s,G){return Math.floor(Math.floor(m/G)/s)}function Xe(m,s,G,fe){const ge=m.updateRanges;if(ge.length===0)t.texSubImage2D(e.TEXTURE_2D,0,0,0,s.width,s.height,G,fe,s.data);else{ge.sort((A,Z)=>A.start-Z.start);let he=0;for(let A=1;A<ge.length;A++){const Z=ge[he],X=ge[A],me=Z.start+Z.count,ue=Ne(X.start,s.width,4),pe=Ne(Z.start,s.width,4);X.start<=me+1&&ue===pe&&Ne(X.start+X.count-1,s.width,4)===ue?Z.count=Math.max(Z.count,X.start+X.count-Z.start):(++he,ge[he]=X)}ge.length=he+1;const C=t.getParameter(e.UNPACK_ROW_LENGTH),F=t.getParameter(e.UNPACK_SKIP_PIXELS),re=t.getParameter(e.UNPACK_SKIP_ROWS);t.pixelStorei(e.UNPACK_ROW_LENGTH,s.width);for(let A=0,Z=ge.length;A<Z;A++){const X=ge[A],me=Math.floor(X.start/4),ue=Math.ceil(X.count/4),pe=me%s.width,Re=Math.floor(me/s.width),He=ue,de=1;t.pixelStorei(e.UNPACK_SKIP_PIXELS,pe),t.pixelStorei(e.UNPACK_SKIP_ROWS,Re),t.texSubImage2D(e.TEXTURE_2D,0,pe,Re,He,de,G,fe,s.data)}m.clearUpdateRanges(),t.pixelStorei(e.UNPACK_ROW_LENGTH,C),t.pixelStorei(e.UNPACK_SKIP_PIXELS,F),t.pixelStorei(e.UNPACK_SKIP_ROWS,re)}}function W(m,s,G){let fe=e.TEXTURE_2D;(s.isDataArrayTexture||s.isCompressedArrayTexture)&&(fe=e.TEXTURE_2D_ARRAY),s.isData3DTexture&&(fe=e.TEXTURE_3D);const te=Ze(m,s),ge=s.source;t.bindTexture(fe,m.__webglTexture,e.TEXTURE0+G);const he=i.get(ge);if(ge.version!==he.__version||te===!0){if(t.activeTexture(e.TEXTURE0+G),(typeof ImageBitmap<"u"&&s.image instanceof ImageBitmap)===!1){const de=ut.getPrimaries(ut.workingColorSpace),Fe=s.colorSpace===un?null:ut.getPrimaries(s.colorSpace),ke=s.colorSpace===un||de===Fe?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,s.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,s.premultiplyAlpha),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke)}t.pixelStorei(e.UNPACK_ALIGNMENT,s.unpackAlignment);let F=o(s.image,!1,c.maxTextureSize);F=ye(s,F);const re=r.convert(s.format,s.colorSpace),A=r.convert(s.type);let Z=h(s.internalFormat,re,A,s.normalized,s.colorSpace,s.isVideoTexture);Ye(fe,s);let X;const me=s.mipmaps,ue=s.isVideoTexture!==!0,pe=he.__version===void 0||te===!0,Re=ge.dataReady,He=S(s,F);if(s.isDepthTexture)Z=a(s.format===ln,s.type),pe&&(ue?t.texStorage2D(e.TEXTURE_2D,1,Z,F.width,F.height):t.texImage2D(e.TEXTURE_2D,0,Z,F.width,F.height,0,re,A,null));else if(s.isDataTexture)if(me.length>0){ue&&pe&&t.texStorage2D(e.TEXTURE_2D,He,Z,me[0].width,me[0].height);for(let de=0,Fe=me.length;de<Fe;de++)X=me[de],ue?Re&&t.texSubImage2D(e.TEXTURE_2D,de,0,0,X.width,X.height,re,A,X.data):t.texImage2D(e.TEXTURE_2D,de,Z,X.width,X.height,0,re,A,X.data);s.generateMipmaps=!1}else ue?(pe&&t.texStorage2D(e.TEXTURE_2D,He,Z,F.width,F.height),Re&&Xe(s,F,re,A)):t.texImage2D(e.TEXTURE_2D,0,Z,F.width,F.height,0,re,A,F.data);else if(s.isCompressedTexture)if(s.isCompressedArrayTexture){ue&&pe&&t.texStorage3D(e.TEXTURE_2D_ARRAY,He,Z,me[0].width,me[0].height,F.depth);for(let de=0,Fe=me.length;de<Fe;de++)if(X=me[de],s.format!==en)if(re!==null)if(ue){if(Re)if(s.layerUpdates.size>0){const ke=dr(X.width,X.height,s.format,s.type);for(const Me of s.layerUpdates){const tt=X.data.subarray(Me*ke/X.data.BYTES_PER_ELEMENT,(Me+1)*ke/X.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,de,0,0,Me,X.width,X.height,1,re,tt)}}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,de,0,0,0,X.width,X.height,F.depth,re,X.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,de,Z,X.width,X.height,F.depth,0,X.data,0,0);else it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ue?Re&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,de,0,0,0,X.width,X.height,F.depth,re,A,X.data):t.texImage3D(e.TEXTURE_2D_ARRAY,de,Z,X.width,X.height,F.depth,0,re,A,X.data);s.layerUpdates.size>0&&s.clearLayerUpdates()}else{ue&&pe&&t.texStorage2D(e.TEXTURE_2D,He,Z,me[0].width,me[0].height);for(let de=0,Fe=me.length;de<Fe;de++)X=me[de],s.format!==en?re!==null?ue?Re&&t.compressedTexSubImage2D(e.TEXTURE_2D,de,0,0,X.width,X.height,re,X.data):t.compressedTexImage2D(e.TEXTURE_2D,de,Z,X.width,X.height,0,X.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?Re&&t.texSubImage2D(e.TEXTURE_2D,de,0,0,X.width,X.height,re,A,X.data):t.texImage2D(e.TEXTURE_2D,de,Z,X.width,X.height,0,re,A,X.data)}else if(s.isDataArrayTexture)if(ue){if(pe&&t.texStorage3D(e.TEXTURE_2D_ARRAY,He,Z,F.width,F.height,F.depth),Re)if(s.layerUpdates.size>0){const de=dr(F.width,F.height,s.format,s.type);for(const Fe of s.layerUpdates){const ke=F.data.subarray(Fe*de/F.data.BYTES_PER_ELEMENT,(Fe+1)*de/F.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Fe,F.width,F.height,1,re,A,ke)}s.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,F.width,F.height,F.depth,re,A,F.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,Z,F.width,F.height,F.depth,0,re,A,F.data);else if(s.isData3DTexture)ue?(pe&&t.texStorage3D(e.TEXTURE_3D,He,Z,F.width,F.height,F.depth),Re&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,F.width,F.height,F.depth,re,A,F.data)):t.texImage3D(e.TEXTURE_3D,0,Z,F.width,F.height,F.depth,0,re,A,F.data);else if(s.isFramebufferTexture){if(pe)if(ue)t.texStorage2D(e.TEXTURE_2D,He,Z,F.width,F.height);else{let de=F.width,Fe=F.height;for(let ke=0;ke<He;ke++)t.texImage2D(e.TEXTURE_2D,ke,Z,de,Fe,0,re,A,null),de>>=1,Fe>>=1}}else if(s.isHTMLTexture){if("texElementImage2D"in e){const de=e.canvas;if(de.hasAttribute("layoutsubtree")||de.setAttribute("layoutsubtree","true"),F.parentNode!==de){de.appendChild(F),D.add(s),de.onpaint=Fe=>{const ke=Fe.changedElements;for(const Me of D)ke.includes(Me.image)&&(Me.needsUpdate=!0)},de.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,F);else{const ke=e.RGBA,Me=e.RGBA,tt=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,ke,Me,tt,F)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(me.length>0){if(ue&&pe){const de=Ve(me[0]);t.texStorage2D(e.TEXTURE_2D,He,Z,de.width,de.height)}for(let de=0,Fe=me.length;de<Fe;de++)X=me[de],ue?Re&&t.texSubImage2D(e.TEXTURE_2D,de,0,0,re,A,X):t.texImage2D(e.TEXTURE_2D,de,Z,re,A,X);s.generateMipmaps=!1}else if(ue){if(pe){const de=Ve(F);t.texStorage2D(e.TEXTURE_2D,He,Z,de.width,de.height)}Re&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,re,A,F)}else t.texImage2D(e.TEXTURE_2D,0,Z,re,A,F);g(s)&&s.mipmapsAutoUpdate===!0&&_(fe),he.__version=ge.version,s.onUpdate&&s.onUpdate(s)}m.__version=s.version}function oe(m,s,G){if(s.image.length!==6)return;const fe=Ze(m,s),te=s.source;t.bindTexture(e.TEXTURE_CUBE_MAP,m.__webglTexture,e.TEXTURE0+G);const ge=i.get(te);if(te.version!==ge.__version||fe===!0){t.activeTexture(e.TEXTURE0+G);const he=ut.getPrimaries(ut.workingColorSpace),C=s.colorSpace===un?null:ut.getPrimaries(s.colorSpace),F=s.colorSpace===un||he===C?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,s.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,s.premultiplyAlpha),t.pixelStorei(e.UNPACK_ALIGNMENT,s.unpackAlignment),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,F);const re=s.isCompressedTexture||s.image[0].isCompressedTexture,A=s.image[0]&&s.image[0].isDataTexture,Z=[];for(let Me=0;Me<6;Me++)!re&&!A?Z[Me]=o(s.image[Me],!0,c.maxCubemapSize):Z[Me]=A?s.image[Me].image:s.image[Me],Z[Me]=ye(s,Z[Me]);const X=Z[0],me=r.convert(s.format,s.colorSpace),ue=r.convert(s.type);let pe=h(s.internalFormat,me,ue,s.normalized,s.colorSpace);const Re=s.isVideoTexture!==!0,He=ge.__version===void 0||fe===!0,de=te.dataReady;let Fe=S(s,X);Ye(e.TEXTURE_CUBE_MAP,s);let ke;if(s.isDepthTexture){if(pe=a(s.format===ln,s.type),He)if(Re)t.texStorage2D(e.TEXTURE_CUBE_MAP,1,pe,X.width,X.height);else for(let Me=0;Me<6;Me++)t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,pe,X.width,X.height,0,me,ue,null)}else if(re){Re&&He&&t.texStorage2D(e.TEXTURE_CUBE_MAP,Fe,pe,X.width,X.height);for(let Me=0;Me<6;Me++){ke=Z[Me].mipmaps;for(let tt=0;tt<ke.length;tt++){const pt=ke[tt];s.format!==en?me!==null?Re?de&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Me,tt,0,0,pt.width,pt.height,me,pt.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Me,tt,pe,pt.width,pt.height,0,pt.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Re?de&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Me,tt,0,0,pt.width,pt.height,me,ue,pt.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Me,tt,pe,pt.width,pt.height,0,me,ue,pt.data)}}}else{if(ke=s.mipmaps,Re&&He){ke.length>0&&Fe++;const Me=Ve(Z[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,Fe,pe,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(A){Re?de&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,Z[Me].width,Z[Me].height,me,ue,Z[Me].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,pe,Z[Me].width,Z[Me].height,0,me,ue,Z[Me].data);for(let tt=0;tt<ke.length;tt++){const Bt=ke[tt].image[Me].image;Re?de&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Me,tt+1,0,0,Bt.width,Bt.height,me,ue,Bt.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Me,tt+1,pe,Bt.width,Bt.height,0,me,ue,Bt.data)}}else{Re?de&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,me,ue,Z[Me]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,pe,me,ue,Z[Me]);for(let tt=0;tt<ke.length;tt++){const pt=ke[tt];Re?de&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Me,tt+1,0,0,me,ue,pt.image[Me]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Me,tt+1,pe,me,ue,pt.image[Me])}}}g(s)&&s.mipmapsAutoUpdate===!0&&_(e.TEXTURE_CUBE_MAP),ge.__version=te.version,s.onUpdate&&s.onUpdate(s)}m.__version=s.version}function _e(m,s,G,fe,te,ge){const he=r.convert(G.format,G.colorSpace),C=r.convert(G.type),F=h(G.internalFormat,he,C,G.normalized,G.colorSpace),re=i.get(s),A=i.get(G);if(A.__renderTarget=s,!re.__hasExternalTextures){const Z=Math.max(1,s.width>>ge),X=Math.max(1,s.height>>ge);te===e.TEXTURE_3D||te===e.TEXTURE_2D_ARRAY?t.texImage3D(te,ge,F,Z,X,s.depth,0,he,C,null):t.texImage2D(te,ge,F,Z,X,0,he,C,null)}t.bindFramebuffer(e.FRAMEBUFFER,m),ve(s)?M.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,fe,te,A.__webglTexture,0,Ke(s)):(te===e.TEXTURE_2D||te>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,fe,te,A.__webglTexture,ge),t.bindFramebuffer(e.FRAMEBUFFER,null)}function xe(m,s,G){if(e.bindRenderbuffer(e.RENDERBUFFER,m),s.depthBuffer){const fe=s.depthTexture,te=fe&&fe.isDepthTexture?fe.type:null,ge=a(s.stencilBuffer,te),he=s.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ve(s)?M.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ke(s),ge,s.width,s.height):G?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ke(s),ge,s.width,s.height):e.renderbufferStorage(e.RENDERBUFFER,ge,s.width,s.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,he,e.RENDERBUFFER,m)}else{const fe=s.textures;for(let te=0;te<fe.length;te++){const ge=fe[te],he=r.convert(ge.format,ge.colorSpace),C=r.convert(ge.type),F=h(ge.internalFormat,he,C,ge.normalized,ge.colorSpace);ve(s)?M.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ke(s),F,s.width,s.height):G?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ke(s),F,s.width,s.height):e.renderbufferStorage(e.RENDERBUFFER,F,s.width,s.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function se(m,s,G){const fe=s.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(e.FRAMEBUFFER,m),!(s.depthTexture&&s.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const te=i.get(s.depthTexture);te.__renderTarget=s;const ge=fe?s.depthTexture.image[0]:s.depthTexture.image;(!te.__webglTexture||ge.width!==s.width||ge.height!==s.height)&&(ge.width=s.width,ge.height=s.height,s.depthTexture.needsUpdate=!0),fe?le(s.depthTexture,0):J(s.depthTexture,0);const he=te.__webglTexture,C=Ke(s),F=fe?e.TEXTURE_CUBE_MAP_POSITIVE_X+G:e.TEXTURE_2D,re=s.depthTexture.format===ln?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(s.depthTexture.format===Dn)ve(s)?M.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,re,F,he,0,C):e.framebufferTexture2D(e.FRAMEBUFFER,re,F,he,0);else if(s.depthTexture.format===ln)ve(s)?M.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,re,F,he,0,C):e.framebufferTexture2D(e.FRAMEBUFFER,re,F,he,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function be(m){const s=i.get(m),G=m.isWebGLCubeRenderTarget===!0;if(s.__boundDepthTexture!==m.depthTexture){const fe=m.depthTexture;if(s.__depthDisposeCallback&&s.__depthDisposeCallback(),fe){const te=()=>{delete s.__boundDepthTexture,delete s.__depthDisposeCallback,fe.removeEventListener("dispose",te)};fe.addEventListener("dispose",te),s.__depthDisposeCallback=te}s.__boundDepthTexture=fe}if(m.depthTexture&&!s.__autoAllocateDepthBuffer)if(G)for(let fe=0;fe<6;fe++)se(s.__webglFramebuffer[fe],m,fe);else m.texture.mipmaps.length>0?se(s.__webglFramebuffer[0],m,0):se(s.__webglFramebuffer,m,0);else if(G){s.__webglDepthbuffer=[];for(let fe=0;fe<6;fe++)if(t.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer[fe]),s.__webglDepthbuffer[fe]===void 0)s.__webglDepthbuffer[fe]=e.createRenderbuffer(),xe(s.__webglDepthbuffer[fe],m,!1);else{const te=m.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ge=s.__webglDepthbuffer[fe];e.bindRenderbuffer(e.RENDERBUFFER,ge),e.framebufferRenderbuffer(e.FRAMEBUFFER,te,e.RENDERBUFFER,ge)}}else if(m.texture.mipmaps.length>0?t.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),s.__webglDepthbuffer===void 0)s.__webglDepthbuffer=e.createRenderbuffer(),xe(s.__webglDepthbuffer,m,!1);else{const te=m.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ge=s.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,ge),e.framebufferRenderbuffer(e.FRAMEBUFFER,te,e.RENDERBUFFER,ge)}t.bindFramebuffer(e.FRAMEBUFFER,null)}function Oe(m,s,G){const fe=i.get(m);s!==void 0&&_e(fe.__webglFramebuffer,m,m.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),G!==void 0&&be(m)}function Ge(m){const s=m.texture,G=i.get(m),fe=i.get(s);m.addEventListener("dispose",j),Q(m);const te=m.textures,ge=m.isWebGLCubeRenderTarget===!0,he=te.length>1;if(he||(fe.__webglTexture===void 0&&(fe.__webglTexture=e.createTexture()),fe.__version=s.version,d.memory.textures++),ge){G.__webglFramebuffer=[];for(let C=0;C<6;C++)if(s.mipmaps.length>0){G.__webglFramebuffer[C]=[];for(let F=0;F<s.mipmaps.length;F++)G.__webglFramebuffer[C][F]=e.createFramebuffer()}else G.__webglFramebuffer[C]=e.createFramebuffer()}else{if(s.mipmaps.length>0){G.__webglFramebuffer=[];for(let C=0;C<s.mipmaps.length;C++)G.__webglFramebuffer[C]=e.createFramebuffer()}else G.__webglFramebuffer=e.createFramebuffer();if(he)for(let C=0,F=te.length;C<F;C++){const re=i.get(te[C]);re.__webglTexture===void 0&&(re.__webglTexture=e.createTexture(),d.memory.textures++)}if(m.samples>0&&ve(m)===!1){G.__webglMultisampledFramebuffer=e.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let C=0;C<te.length;C++){const F=te[C];G.__webglColorRenderbuffer[C]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,G.__webglColorRenderbuffer[C]);const re=r.convert(F.format,F.colorSpace),A=r.convert(F.type),Z=h(F.internalFormat,re,A,F.normalized,F.colorSpace,m.isXRRenderTarget===!0),X=Ke(m);e.renderbufferStorageMultisample(e.RENDERBUFFER,X,Z,m.width,m.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+C,e.RENDERBUFFER,G.__webglColorRenderbuffer[C])}e.bindRenderbuffer(e.RENDERBUFFER,null),m.depthBuffer&&(G.__webglDepthRenderbuffer=e.createRenderbuffer(),xe(G.__webglDepthRenderbuffer,m,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(ge){t.bindTexture(e.TEXTURE_CUBE_MAP,fe.__webglTexture),Ye(e.TEXTURE_CUBE_MAP,s);for(let C=0;C<6;C++)if(s.mipmaps.length>0)for(let F=0;F<s.mipmaps.length;F++)_e(G.__webglFramebuffer[C][F],m,s,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+C,F);else _e(G.__webglFramebuffer[C],m,s,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+C,0);g(s)?_(e.TEXTURE_CUBE_MAP):s.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,s.mipmaps.length-1),t.unbindTexture()}else if(he){for(let C=0,F=te.length;C<F;C++){const re=te[C],A=i.get(re);let Z=e.TEXTURE_2D;(m.isWebGL3DRenderTarget||m.isWebGLArrayRenderTarget)&&(Z=m.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(Z,A.__webglTexture),Ye(Z,re),_e(G.__webglFramebuffer,m,re,e.COLOR_ATTACHMENT0+C,Z,0),g(re)&&_(Z)}t.unbindTexture()}else{let C=e.TEXTURE_2D;if((m.isWebGL3DRenderTarget||m.isWebGLArrayRenderTarget)&&(C=m.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(C,fe.__webglTexture),Ye(C,s),s.mipmaps.length>0)for(let F=0;F<s.mipmaps.length;F++)_e(G.__webglFramebuffer[F],m,s,e.COLOR_ATTACHMENT0,C,F);else _e(G.__webglFramebuffer,m,s,e.COLOR_ATTACHMENT0,C,0);g(s)?_(C):s.mipmaps.length>0&&e.texParameteri(C,e.TEXTURE_MAX_LEVEL,s.mipmaps.length-1),t.unbindTexture()}m.depthBuffer&&be(m)}function b(m){const s=m.textures;for(let G=0,fe=s.length;G<fe;G++){const te=s[G];if(g(te)&&te.mipmapsAutoUpdate===!0){const ge=T(m),he=i.get(te).__webglTexture;t.bindTexture(ge,he),_(ge),t.unbindTexture()}}}const Pe=[];function Be(m){if(m.samples>0){if(ve(m)===!1){const s=m.textures,G=m.width,fe=m.height;let te=e.COLOR_BUFFER_BIT;const ge=m.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,he=i.get(m),C=s.length>1;if(C)for(let re=0;re<s.length;re++)t.bindFramebuffer(e.FRAMEBUFFER,he.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+re,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,he.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+re,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,he.__webglMultisampledFramebuffer),m.texture.mipmaps.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,he.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let re=0;re<s.length;re++){if(m.resolveDepthBuffer&&(m.depthBuffer&&(te|=e.DEPTH_BUFFER_BIT),m.stencilBuffer&&m.resolveStencilBuffer&&(te|=e.STENCIL_BUFFER_BIT)),C){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,he.__webglColorRenderbuffer[re]);const A=i.get(s[re]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,A,0)}e.blitFramebuffer(0,0,G,fe,0,0,G,fe,te,e.NEAREST),I===!0&&(Pe.length=0,Pe.push(e.COLOR_ATTACHMENT0+re),m.depthBuffer&&m.storeMultisampledDepthBuffer===!1&&Pe.push(ge),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Pe))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),C)for(let re=0;re<s.length;re++){t.bindFramebuffer(e.FRAMEBUFFER,he.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+re,e.RENDERBUFFER,he.__webglColorRenderbuffer[re]);const A=i.get(s[re]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,he.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+re,e.TEXTURE_2D,A,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,he.__webglMultisampledFramebuffer)}else if(m.depthBuffer&&m.storeMultisampledDepthBuffer===!1&&I){const s=m.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[s])}}}function Ke(m){return Math.min(c.maxSamples,m.samples)}function ve(m){const s=i.get(m);return m.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&s.__useRenderToTexture!==!1}function at(m){const s=d.render.frame;P.get(m)!==s&&(P.set(m,s),m.update())}function ye(m,s){const G=m.colorSpace,fe=m.format,te=m.type;return m.isCompressedTexture===!0||m.isVideoTexture===!0||G!==sa&&G!==un&&(ut.getTransfer(G)===lt?(fe!==en||te!==kt)&&it("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ft("WebGLTextures: Unsupported texture color space:",G)),s}function Ve(m){return typeof HTMLImageElement<"u"&&m instanceof HTMLImageElement?(p.width=m.naturalWidth||m.width,p.height=m.naturalHeight||m.height):typeof VideoFrame<"u"&&m instanceof VideoFrame?(p.width=m.displayWidth,p.height=m.displayHeight):(p.width=m.width,p.height=m.height),p}this.allocateTextureUnit=O,this.resetTextureUnits=ee,this.getTextureUnits=ae,this.setTextureUnits=U,this.setTexture2D=J,this.setTexture2DArray=$,this.setTexture3D=ce,this.setTextureCube=le,this.rebindTextures=Oe,this.setupRenderTarget=Ge,this.updateRenderTargetMipmap=b,this.updateMultisampleRenderTarget=Be,this.setupDepthRenderbuffer=be,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=ve,this.dispose=q}function Kd(e,n){function t(i,c=un){let r;const d=ut.getTransfer(c);if(i===kt)return e.UNSIGNED_BYTE;if(i===qr)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Yr)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Ro)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===bo)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===Co)return e.BYTE;if(i===Po)return e.SHORT;if(i===qn)return e.UNSIGNED_SHORT;if(i===Qr)return e.INT;if(i===cn)return e.UNSIGNED_INT;if(i===jt)return e.FLOAT;if(i===$t)return e.HALF_FLOAT;if(i===Lo)return e.ALPHA;if(i===wo)return e.RGB;if(i===en)return e.RGBA;if(i===Dn)return e.DEPTH_COMPONENT;if(i===ln)return e.DEPTH_STENCIL;if(i===Do)return e.RED;if(i===Xr)return e.RED_INTEGER;if(i===_n)return e.RG;if(i===zr)return e.RG_INTEGER;if(i===Wr)return e.RGBA_INTEGER;if(i===jn||i===ei||i===ti||i===ni)if(d===lt)if(r=n.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===jn)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ei)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ti)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ni)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=n.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===jn)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ei)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ti)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ni)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===yi||i===Oi||i===Fi||i===Bi)if(r=n.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===yi)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Oi)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Fi)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Bi)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Gi||i===Hi||i===Vi||i===ki||i===Wi||i===ui||i===zi)if(r=n.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Gi||i===Hi)return d===lt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Vi)return d===lt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ki)return r.COMPRESSED_R11_EAC;if(i===Wi)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ui)return r.COMPRESSED_RG11_EAC;if(i===zi)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Xi||i===qi||i===Yi||i===Ki||i===$i||i===Zi||i===Qi||i===Ji||i===ji||i===er||i===tr||i===nr||i===ir||i===rr)if(r=n.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Xi)return d===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===qi)return d===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Yi)return d===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ki)return d===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===$i)return d===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Zi)return d===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Qi)return d===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ji)return d===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ji)return d===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===er)return d===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===tr)return d===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===nr)return d===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ir)return d===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===rr)return d===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ar||i===or||i===sr)if(r=n.get("EXT_texture_compression_bptc"),r!==null){if(i===ar)return d===lt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===or)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===sr)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===lr||i===cr||i===pi||i===fr)if(r=n.get("EXT_texture_compression_rgtc"),r!==null){if(i===lr)return r.COMPRESSED_RED_RGTC1_EXT;if(i===cr)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===pi)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===fr)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===gn?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:t}}const $d=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Zd=`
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

}`;class Qd{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t){if(this.texture===null){const i=new Zr(n.texture);(n.depthNear!==t.depthNear||n.depthFar!==t.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=i}}getMesh(n){if(this.texture!==null&&this.mesh===null){const t=n.cameras[0].viewport,i=new mn({vertexShader:$d,fragmentShader:Zd,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ft(new Si(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Jd extends oo{constructor(n,t){super();const i=this;let c=null,r=1,d=null,M="local-floor",I=1,p=null,P=null,D=null,v=null,E=null,R=null;const N=typeof XRWebGLBinding<"u",u=new Qd,l={},o=t.getContextAttributes();let g=null,_=null;const T=[],h=[],a=new Rt;let S=null,Q=null;const y=new kn;y.viewport=new Lt;const B=new kn;B.viewport=new Lt;const j=[y,B],ne=new so;let x=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(L){let J=T[L];return J===void 0&&(J=new Jn,T[L]=J),J.getTargetRaySpace()},this.getControllerGrip=function(L){let J=T[L];return J===void 0&&(J=new Jn,T[L]=J),J.getGripSpace()},this.getHand=function(L){let J=T[L];return J===void 0&&(J=new Jn,T[L]=J),J.getHandSpace()};function Y(L){const J=h.indexOf(L.inputSource);if(J===-1)return;const $=T[J];$!==void 0&&($.update(L.inputSource,L.frame,p||d),$.dispatchEvent({type:L.type,data:L.inputSource}))}function k(){c.removeEventListener("select",Y),c.removeEventListener("selectstart",Y),c.removeEventListener("selectend",Y),c.removeEventListener("squeeze",Y),c.removeEventListener("squeezestart",Y),c.removeEventListener("squeezeend",Y),c.removeEventListener("end",k),c.removeEventListener("inputsourceschange",ie);for(let L=0;L<T.length;L++){const J=h[L];J!==null&&(h[L]=null,T[L].disconnect(J))}x=null,q=null,u.reset();for(const L in l)delete l[L];if(n.setRenderTarget(g),E=null,v=null,D=null,c=null,_=null,O.stop(),i.isPresenting=!1,n.setPixelRatio(S),n.setSize(a.width,a.height,!1),Q!==null){const L=Q.camera;L.fov=Q.fov,L.zoom=Q.zoom,L.updateProjectionMatrix(),Q=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(L){r=L,i.isPresenting===!0&&it("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(L){M=L,i.isPresenting===!0&&it("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||d},this.setReferenceSpace=function(L){p=L},this.getBaseLayer=function(){return v!==null?v:E},this.getBinding=function(){return D===null&&N&&(D=new XRWebGLBinding(c,t)),D},this.getFrame=function(){return R},this.getSession=function(){return c},this.setSession=async function(L){if(c=L,c!==null){if(g=n.getRenderTarget(),c.addEventListener("select",Y),c.addEventListener("selectstart",Y),c.addEventListener("selectend",Y),c.addEventListener("squeeze",Y),c.addEventListener("squeezestart",Y),c.addEventListener("squeezeend",Y),c.addEventListener("end",k),c.addEventListener("inputsourceschange",ie),o.xrCompatible!==!0&&await t.makeXRCompatible(),S=n.getPixelRatio(),n.getSize(a),N&&"createProjectionLayer"in XRWebGLBinding.prototype){let $=null,ce=null,le=null;o.depth&&(le=o.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,$=o.stencil?ln:Dn,ce=o.stencil?gn:cn);const Te={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:r};D=this.getBinding(),v=D.createProjectionLayer(Te),c.updateRenderState({layers:[v]}),n.setPixelRatio(1),n.setSize(v.textureWidth,v.textureHeight,!1),_=new Wt(v.textureWidth,v.textureHeight,{format:en,type:kt,depthTexture:new wn(v.textureWidth,v.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:o.stencil,colorSpace:n.outputColorSpace,samples:o.antialias?4:0,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1,storeMultisampledDepthBuffer:v.ignoreDepthValues===!1,storeMultisampledStencilBuffer:v.ignoreDepthValues===!1})}else{const $={antialias:o.antialias,alpha:!0,depth:o.depth,stencil:o.stencil,framebufferScaleFactor:r};E=new XRWebGLLayer(c,t,$),c.updateRenderState({baseLayer:E}),n.setPixelRatio(1),n.setSize(E.framebufferWidth,E.framebufferHeight,!1),_=new Wt(E.framebufferWidth,E.framebufferHeight,{format:en,type:kt,colorSpace:n.outputColorSpace,stencilBuffer:o.stencil,resolveDepthBuffer:E.ignoreDepthValues===!1,resolveStencilBuffer:E.ignoreDepthValues===!1,storeMultisampledDepthBuffer:E.ignoreDepthValues===!1,storeMultisampledStencilBuffer:E.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(I),p=null,d=await c.requestReferenceSpace(M),O.setContext(c),O.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(c!==null)return c.environmentBlendMode},this.getDepthTexture=function(){return u.getDepthTexture()};function ie(L){for(let J=0;J<L.removed.length;J++){const $=L.removed[J],ce=h.indexOf($);ce>=0&&(h[ce]=null,T[ce].disconnect($))}for(let J=0;J<L.added.length;J++){const $=L.added[J];let ce=h.indexOf($);if(ce===-1){for(let Te=0;Te<T.length;Te++)if(Te>=h.length){h.push($),ce=Te;break}else if(h[Te]===null){h[Te]=$,ce=Te;break}if(ce===-1)break}const le=T[ce];le&&le.connect($)}}function K(L,J){J===null?L.matrixWorld.copy(L.matrix):L.matrixWorld.multiplyMatrices(J.matrixWorld,L.matrix),L.matrixWorldInverse.copy(L.matrixWorld).invert()}this.updateCamera=function(L){if(c===null)return;let J=L.near,$=L.far;u.texture!==null&&(u.depthNear>0&&(J=u.depthNear),u.depthFar>0&&($=u.depthFar)),ne.near=B.near=y.near=J,ne.far=B.far=y.far=$,(x!==ne.near||q!==ne.far)&&(c.updateRenderState({depthNear:ne.near,depthFar:ne.far}),x=ne.near,q=ne.far),ne.layers.mask=L.layers.mask|6,y.layers.mask=ne.layers.mask&-5,B.layers.mask=ne.layers.mask&-3;const ce=L.parent,le=ne.cameras;K(ne,ce);for(let Te=0;Te<le.length;Te++)K(le[Te],ce);ne.projectionMatrix.copy(y.projectionMatrix),ne.projectionMatrixInverse.copy(y.projectionMatrixInverse),Q===null&&L.isPerspectiveCamera&&(Q={camera:L,fov:L.fov,zoom:L.zoom}),ee(L,ne,ce)};function ee(L,J,$){$===null?L.matrix.copy(J.matrixWorld):(L.matrix.copy($.matrixWorld),L.matrix.invert(),L.matrix.multiply(J.matrixWorld)),L.matrix.decompose(L.position,L.quaternion,L.scale),L.updateMatrixWorld(!0),L.projectionMatrix.copy(J.projectionMatrix),L.projectionMatrixInverse.copy(J.projectionMatrixInverse),L.isPerspectiveCamera&&(L.fov=lo*2*Math.atan(1/L.projectionMatrix.elements[5]),L.zoom=1)}this.getCamera=function(){return ne},this.getFoveation=function(){if(!(v===null&&E===null))return I},this.setFoveation=function(L){I=L,v!==null&&(v.fixedFoveation=L),E!==null&&E.fixedFoveation!==void 0&&(E.fixedFoveation=L)},this.hasDepthSensing=function(){return u.texture!==null},this.getDepthSensingMesh=function(){return u.getMesh(ne)},this.getCameraTexture=function(L){return l[L]};let ae=null;function U(L,J){if(P=J.getViewerPose(p||d),R=J,P!==null){const $=P.views;E!==null&&(n.setRenderTargetFramebuffer(_,E.framebuffer),n.setRenderTarget(_));let ce=!1;$.length!==ne.cameras.length&&(ne.cameras.length=0,ce=!0);for(let Ue=0;Ue<$.length;Ue++){const Ye=$[Ue];let Ze=null;if(E!==null)Ze=E.getViewport(Ye);else{const Xe=D.getViewSubImage(v,Ye);Ze=Xe.viewport,Ue===0&&(n.setRenderTargetTextures(_,Xe.colorTexture,Xe.depthStencilTexture),n.setRenderTarget(_))}let Ne=j[Ue];Ne===void 0&&(Ne=new kn,Ne.layers.enable(Ue),Ne.viewport=new Lt,j[Ue]=Ne),Ne.matrix.fromArray(Ye.transform.matrix),Ne.matrix.decompose(Ne.position,Ne.quaternion,Ne.scale),Ne.projectionMatrix.fromArray(Ye.projectionMatrix),Ne.projectionMatrixInverse.copy(Ne.projectionMatrix).invert(),Ne.viewport.set(Ze.x,Ze.y,Ze.width,Ze.height),Ue===0&&(ne.matrix.copy(Ne.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale)),ce===!0&&ne.cameras.push(Ne)}const le=c.enabledFeatures;if(le&&le.includes("depth-sensing")&&c.depthUsage=="gpu-optimized"&&N){D=i.getBinding();const Ue=D.getDepthInformation($[0]);Ue&&Ue.isValid&&Ue.texture&&u.init(Ue,c.renderState)}if(le&&le.includes("camera-access")&&N){n.state.unbindTexture(),D=i.getBinding();for(let Ue=0;Ue<$.length;Ue++){const Ye=$[Ue].camera;if(Ye){let Ze=l[Ye];Ze||(Ze=new Zr,l[Ye]=Ze);const Ne=D.getCameraImage(Ye);Ze.sourceTexture=Ne}}}}for(let $=0;$<T.length;$++){const ce=h[$],le=T[$];ce!==null&&le!==void 0&&le.update(ce,J,p||d)}ae&&ae(L,J),J.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:J}),R=null}const O=new fa;O.setAnimationLoop(U),this.setAnimationLoop=function(L){ae=L},this.dispose=function(){}}}const jd=new yt,Ea=new je;Ea.set(-1,0,0,0,1,0,0,0,1);function eu(e,n){function t(u,l){u.matrixAutoUpdate===!0&&u.updateMatrix(),l.value.copy(u.matrix)}function i(u,l){l.color.getRGB(u.fogColor.value,Kr(e)),l.isFog?(u.fogNear.value=l.near,u.fogFar.value=l.far):l.isFogExp2&&(u.fogDensity.value=l.density)}function c(u,l,o,g,_){l.isNodeMaterial?l.uniformsNeedUpdate=!1:l.isMeshBasicMaterial?r(u,l):l.isMeshLambertMaterial?(r(u,l),l.envMap&&(u.envMapIntensity.value=l.envMapIntensity)):l.isMeshToonMaterial?(r(u,l),D(u,l)):l.isMeshPhongMaterial?(r(u,l),P(u,l),l.envMap&&(u.envMapIntensity.value=l.envMapIntensity)):l.isMeshStandardMaterial?(r(u,l),v(u,l),l.isMeshPhysicalMaterial&&E(u,l,_)):l.isMeshMatcapMaterial?(r(u,l),R(u,l)):l.isMeshDepthMaterial?r(u,l):l.isMeshDistanceMaterial?(r(u,l),N(u,l)):l.isMeshNormalMaterial?r(u,l):l.isLineBasicMaterial?(d(u,l),l.isLineDashedMaterial&&M(u,l)):l.isPointsMaterial?I(u,l,o,g):l.isSpriteMaterial?p(u,l):l.isShadowMaterial?(u.color.value.copy(l.color),u.opacity.value=l.opacity):l.isShaderMaterial&&(l.uniformsNeedUpdate=!1)}function r(u,l){u.opacity.value=l.opacity,l.color&&u.diffuse.value.copy(l.color),l.emissive&&u.emissive.value.copy(l.emissive).multiplyScalar(l.emissiveIntensity),l.map&&(u.map.value=l.map,t(l.map,u.mapTransform)),l.alphaMap&&(u.alphaMap.value=l.alphaMap,t(l.alphaMap,u.alphaMapTransform)),l.bumpMap&&(u.bumpMap.value=l.bumpMap,t(l.bumpMap,u.bumpMapTransform),u.bumpScale.value=l.bumpScale,l.side===wt&&(u.bumpScale.value*=-1)),l.normalMap&&(u.normalMap.value=l.normalMap,t(l.normalMap,u.normalMapTransform),u.normalScale.value.copy(l.normalScale),l.side===wt&&u.normalScale.value.negate()),l.displacementMap&&(u.displacementMap.value=l.displacementMap,t(l.displacementMap,u.displacementMapTransform),u.displacementScale.value=l.displacementScale,u.displacementBias.value=l.displacementBias),l.emissiveMap&&(u.emissiveMap.value=l.emissiveMap,t(l.emissiveMap,u.emissiveMapTransform)),l.specularMap&&(u.specularMap.value=l.specularMap,t(l.specularMap,u.specularMapTransform)),l.alphaTest>0&&(u.alphaTest.value=l.alphaTest);const o=n.get(l),g=o.envMap,_=o.envMapRotation;g&&(u.envMap.value=g,u.envMapRotation.value.setFromMatrix4(jd.makeRotationFromEuler(_)).transpose(),g.isCubeTexture&&g.isRenderTargetTexture===!1&&u.envMapRotation.value.premultiply(Ea),u.reflectivity.value=l.reflectivity,u.ior.value=l.ior,u.refractionRatio.value=l.refractionRatio),l.lightMap&&(u.lightMap.value=l.lightMap,u.lightMapIntensity.value=l.lightMapIntensity,t(l.lightMap,u.lightMapTransform)),l.aoMap&&(u.aoMap.value=l.aoMap,u.aoMapIntensity.value=l.aoMapIntensity,t(l.aoMap,u.aoMapTransform))}function d(u,l){u.diffuse.value.copy(l.color),u.opacity.value=l.opacity,l.map&&(u.map.value=l.map,t(l.map,u.mapTransform))}function M(u,l){u.dashSize.value=l.dashSize,u.totalSize.value=l.dashSize+l.gapSize,u.scale.value=l.scale}function I(u,l,o,g){u.diffuse.value.copy(l.color),u.opacity.value=l.opacity,u.size.value=l.size*o,u.scale.value=g*.5,l.map&&(u.map.value=l.map,t(l.map,u.uvTransform)),l.alphaMap&&(u.alphaMap.value=l.alphaMap,t(l.alphaMap,u.alphaMapTransform)),l.alphaTest>0&&(u.alphaTest.value=l.alphaTest)}function p(u,l){u.diffuse.value.copy(l.color),u.opacity.value=l.opacity,u.rotation.value=l.rotation,l.map&&(u.map.value=l.map,t(l.map,u.mapTransform)),l.alphaMap&&(u.alphaMap.value=l.alphaMap,t(l.alphaMap,u.alphaMapTransform)),l.alphaTest>0&&(u.alphaTest.value=l.alphaTest)}function P(u,l){u.specular.value.copy(l.specular),u.shininess.value=Math.max(l.shininess,1e-4)}function D(u,l){l.gradientMap&&(u.gradientMap.value=l.gradientMap)}function v(u,l){u.metalness.value=l.metalness,l.metalnessMap&&(u.metalnessMap.value=l.metalnessMap,t(l.metalnessMap,u.metalnessMapTransform)),u.roughness.value=l.roughness,l.roughnessMap&&(u.roughnessMap.value=l.roughnessMap,t(l.roughnessMap,u.roughnessMapTransform)),l.envMap&&(u.envMapIntensity.value=l.envMapIntensity)}function E(u,l,o){u.ior.value=l.ior,l.diffuseRoughness>0&&(u.diffuseRoughness.value=l.diffuseRoughness,l.diffuseRoughnessMap&&(u.diffuseRoughnessMap.value=l.diffuseRoughnessMap,t(l.diffuseRoughnessMap,u.diffuseRoughnessMapTransform))),l.sheen>0&&(u.sheenColor.value.copy(l.sheenColor).multiplyScalar(l.sheen),u.sheenRoughness.value=l.sheenRoughness,l.sheenColorMap&&(u.sheenColorMap.value=l.sheenColorMap,t(l.sheenColorMap,u.sheenColorMapTransform)),l.sheenRoughnessMap&&(u.sheenRoughnessMap.value=l.sheenRoughnessMap,t(l.sheenRoughnessMap,u.sheenRoughnessMapTransform))),l.clearcoat>0&&(u.clearcoat.value=l.clearcoat,u.clearcoatRoughness.value=l.clearcoatRoughness,l.clearcoatMap&&(u.clearcoatMap.value=l.clearcoatMap,t(l.clearcoatMap,u.clearcoatMapTransform)),l.clearcoatRoughnessMap&&(u.clearcoatRoughnessMap.value=l.clearcoatRoughnessMap,t(l.clearcoatRoughnessMap,u.clearcoatRoughnessMapTransform)),l.clearcoatNormalMap&&(u.clearcoatNormalMap.value=l.clearcoatNormalMap,t(l.clearcoatNormalMap,u.clearcoatNormalMapTransform),u.clearcoatNormalScale.value.copy(l.clearcoatNormalScale),l.side===wt&&u.clearcoatNormalScale.value.negate())),l.dispersion>0&&(u.dispersion.value=l.dispersion),l.retroreflectivity>0&&(u.retroreflectivity.value=l.retroreflectivity),l.iridescence>0&&(u.iridescence.value=l.iridescence,u.iridescenceIOR.value=l.iridescenceIOR,u.iridescenceThicknessMinimum.value=l.iridescenceThicknessMinimum,u.iridescenceThicknessMaximum.value=l.iridescenceThicknessMaximum,l.iridescenceMap&&(u.iridescenceMap.value=l.iridescenceMap,t(l.iridescenceMap,u.iridescenceMapTransform)),l.iridescenceThicknessMap&&(u.iridescenceThicknessMap.value=l.iridescenceThicknessMap,t(l.iridescenceThicknessMap,u.iridescenceThicknessMapTransform))),l.transmission>0&&(u.transmission.value=l.transmission,u.transmissionSamplerMap.value=o.texture,u.transmissionSamplerSize.value.set(o.width,o.height),l.transmissionMap&&(u.transmissionMap.value=l.transmissionMap,t(l.transmissionMap,u.transmissionMapTransform)),u.thickness.value=l.thickness,l.thicknessMap&&(u.thicknessMap.value=l.thicknessMap,t(l.thicknessMap,u.thicknessMapTransform)),u.attenuationDistance.value=l.attenuationDistance,u.attenuationColor.value.copy(l.attenuationColor)),l.anisotropy>0&&(u.anisotropyVector.value.set(l.anisotropy*Math.cos(l.anisotropyRotation),l.anisotropy*Math.sin(l.anisotropyRotation)),l.anisotropyMap&&(u.anisotropyMap.value=l.anisotropyMap,t(l.anisotropyMap,u.anisotropyMapTransform))),u.specularIntensity.value=l.specularIntensity,u.specularColor.value.copy(l.specularColor),l.specularColorMap&&(u.specularColorMap.value=l.specularColorMap,t(l.specularColorMap,u.specularColorMapTransform)),l.specularIntensityMap&&(u.specularIntensityMap.value=l.specularIntensityMap,t(l.specularIntensityMap,u.specularIntensityMapTransform))}function R(u,l){l.matcap&&(u.matcap.value=l.matcap)}function N(u,l){const o=n.get(l).light;u.referencePosition.value.setFromMatrixPosition(o.matrixWorld),u.nearDistance.value=o.shadow.camera.near,u.farDistance.value=o.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:c}}function tu(e,n,t,i){let c={},r={};function d(o,g){const _=g.program;i.uniformBlockBinding(o,_,c[o.id])}function M(o,g){let _=c[o.id];_===void 0&&(R(o),_=I(o),c[o.id]=_,o.addEventListener("dispose",u));const T=g.program;i.updateUBOMapping(o,T);const h=n.render.frame;r[o.id]!==h&&(p(o),r[o.id]=h)}function I(o){const g=e.createBuffer(),_=o.__size,T=o.usage;return e.bindBuffer(e.UNIFORM_BUFFER,g),e.bufferData(e.UNIFORM_BUFFER,_,T),e.bindBuffer(e.UNIFORM_BUFFER,null),g}function p(o){const g=c[o.id],_=o.uniforms,T=o.__cache;e.bindBuffer(e.UNIFORM_BUFFER,g);for(let h=0,a=_.length;h<a;h++){const S=_[h];if(Array.isArray(S))for(let Q=0,y=S.length;Q<y;Q++)P(S[Q],h,Q,T);else P(S,h,0,T)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function P(o,g,_,T){if(v(o,g,_,T)===!0){const h=o.__offset,a=o.value;if(Array.isArray(a)){let S=0;for(let Q=0;Q<a.length;Q++){const y=a[Q],B=N(y,!0);D(y,o.__data,S),S+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else D(a,o.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,h,o.__data)}}function D(o,g,_){typeof o=="number"||typeof o=="boolean"?g[_]=o:o.isMatrix3?(g[_]=o.elements[0],g[_+1]=o.elements[1],g[_+2]=o.elements[2],g[_+3]=0,g[_+4]=o.elements[3],g[_+5]=o.elements[4],g[_+6]=o.elements[5],g[_+7]=0,g[_+8]=o.elements[6],g[_+9]=o.elements[7],g[_+10]=o.elements[8],g[_+11]=0):ArrayBuffer.isView(o)?g.set(o.subarray(0,g.length-_),_):o.toArray(g,_)}function v(o,g,_,T){const h=o.value,a=g+"_"+_;if(Array.isArray(h)){T[a]===void 0&&(T[a]=[]);const S=T[a];let Q=!1;for(let y=0;y<h.length;y++)E(h[y],S,y)===!0&&(Q=!0);return Q}return E(h,T,a)}function E(o,g,_){if(g[_]===void 0)return typeof o=="number"||typeof o=="boolean"?g[_]=o:ArrayBuffer.isView(o)?g[_]=o.slice():g[_]=o.clone(),!0;{const T=g[_];if(typeof o=="number"||typeof o=="boolean"){if(T!==o)return g[_]=o,!0}else{if(ArrayBuffer.isView(o))return!0;if(T.equals(o)===!1)return T.copy(o),!0}}return!1}function R(o){const g=o.uniforms;let _=0;const T=16;for(let a=0,S=g.length;a<S;a++){const Q=Array.isArray(g[a])?g[a]:[g[a]];for(let y=0,B=Q.length;y<B;y++){const j=Q[y],ne=Array.isArray(j.value)?j.value:[j.value],x=Array.isArray(g[a])||Array.isArray(j.value);let q=_;for(let k=0,ie=ne.length;k<ie;k++){const K=ne[k],ee=N(K,x),ae=_%T,U=ae%ee.boundary,O=ae+U;_+=U,O!==0&&T-O<ee.storage&&(_+=T-O),k===0&&(q=_),_+=ee.storage}const Y=j.type==="int"?Int32Array:j.type==="uint"?Uint32Array:Float32Array;j.__data=new Y((_-q)/Float32Array.BYTES_PER_ELEMENT),j.__offset=q}}const h=_%T;return h>0&&(_+=T-h),o.__size=_,o.__cache={},this}function N(o,g){const _={boundary:0,storage:0};return typeof o=="number"||typeof o=="boolean"?(_.boundary=4,_.storage=4):o.isVector2?(_.boundary=8,_.storage=8):o.isVector3||o.isColor?(_.boundary=16,_.storage=12):o.isVector4?(_.boundary=16,_.storage=16):o.isMatrix3?(_.boundary=16,_.storage=48):o.isMatrix4?(_.boundary=16,_.storage=64):o.isTexture?it("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(o)?(_.boundary=16,_.storage=o.byteLength):it("WebGLRenderer: Unsupported uniform value type.",o),g===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function u(o){const g=o.target;g.removeEventListener("dispose",u),e.deleteBuffer(c[g.id]),delete c[g.id],delete r[g.id]}function l(){for(const o in c)e.deleteBuffer(c[o]);c={},r={}}return{bind:d,update:M,dispose:l}}const nu=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Gt=null;function iu(){return Gt===null&&(Gt=new co(nu,16,16,_n,$t),Gt.name="DFG_LUT",Gt.minFilter=Ot,Gt.magFilter=Ot,Gt.wrapS=li,Gt.wrapT=li,Gt.generateMipmaps=!1,Gt.needsUpdate=!0),Gt}class ru{constructor(n={}){const{canvas:t=ba(),context:i=null,depth:c=!0,stencil:r=!1,alpha:d=!1,antialias:M=!1,premultipliedAlpha:I=!0,preserveDrawingBuffer:p=!1,powerPreference:P="default",failIfMajorPerformanceCaveat:D=!1,reversedDepthBuffer:v=!1,outputBufferType:E=kt}=n;this.isWebGLRenderer=!0;let R;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");R=i.getContextAttributes().alpha}else R=d;const N=E,u=new Set([Wr,zr,Xr]),l=new Set([kt,cn,qn,gn,qr,Yr]),o=new Uint32Array(4),g=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]};let T=null,h=null;const a=[],S=[];let Q=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yt,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let B=!1,j=null,ne=null,x=null,q=null;this._outputColorSpace=_i;let Y=0,k=0,ie=null,K=-1,ee=null;const ae=new Lt,U=new Lt;let O=null;const L=new ct(0);let J=0,$=t.width,ce=t.height,le=1,Te=null,qe=null;const Ue=new Lt(0,0,$,ce),Ye=new Lt(0,0,$,ce);let Ze=!1;const Ne=new Br,Xe=new Pa;let W=!1,oe=!1;const _e=new yt,xe=new ze,se=new Lt,be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Oe=!1;function Ge(){return ie===null?le:1}let b=i;function Pe(f,w){return t.getContext(f,w)}let Be,Ke,ve,at,ye,Ve,m,s,G,fe,te,ge,he,C,F,re,A,Z,X,me,ue,pe,Re;try{const f={alpha:!0,depth:c,stencil:r,antialias:M,premultipliedAlpha:I,preserveDrawingBuffer:p,powerPreference:P,failIfMajorPerformanceCaveat:D};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ca}`),t.addEventListener("webglcontextlost",Fe,!1),t.addEventListener("webglcontextrestored",ke,!1),t.addEventListener("webglcontextcreationerror",Me,!1),b===null){const w="webgl2";if(b=Pe(w,f),b===null)throw Pe(w)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}He()}catch(f){throw t.removeEventListener("webglcontextlost",Fe,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),ft("WebGLRenderer: "+f.message),f}function He(){Be=new sf(b),Be.init(),ue=new Kd(b,Be),Ke=new $c(b,Be,n,ue),ve=new qd(b,Be),Ke.reversedDepthBuffer&&v&&ve.buffers.depth.setReversed(!0),ne=b.createFramebuffer(),x=b.createFramebuffer(),q=b.createFramebuffer(),at=new ff(b),ye=new Ud,Ve=new Yd(b,Be,ve,ye,Ke,ue,at),m=new of(y),s=new ds(b),pe=new Yc(b,s),G=new lf(b,s,at,pe),fe=new uf(b,G,s,pe,at),Z=new df(b,Ke,Ve),F=new Zc(ye),te=new Dd(y,m,Be,Ke,pe,F),ge=new eu(y,ye),he=new Nd,C=new Hd(Be),A=new qc(y,m,ve,fe,R,I),re=new Xd(y,fe,Ke),Re=new tu(b,at,Ke,ve),X=new Kc(b,Be,at),me=new cf(b,Be,at),at.programs=te.programs,y.capabilities=Ke,y.extensions=Be,y.properties=ye,y.renderLists=he,y.shadowMap=re,y.state=ve,y.info=at}N!==kt&&(Q=new hf(N,t.width,t.height,M,c,r));const de=new Jd(y,b);this.xr=de,this.getContext=function(){return b},this.getContextAttributes=function(){return b.getContextAttributes()},this.forceContextLoss=function(){const f=Be.get("WEBGL_lose_context");f&&f.loseContext()},this.forceContextRestore=function(){const f=Be.get("WEBGL_lose_context");f&&f.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(f){f!==void 0&&(le=f,this.setSize($,ce,!1))},this.getSize=function(f){return f.set($,ce)},this.setSize=function(f,w,z=!0){if(de.isPresenting){it("WebGLRenderer: Can't change size while VR device is presenting.");return}$=f,ce=w,t.width=Math.floor(f*le),t.height=Math.floor(w*le),z===!0&&(t.style.width=f+"px",t.style.height=w+"px"),Q!==null&&Q.setSize(t.width,t.height),this.setViewport(0,0,f,w)},this.getDrawingBufferSize=function(f){return f.set($*le,ce*le).floor()},this.setDrawingBufferSize=function(f,w,z){$=f,ce=w,le=z,t.width=Math.floor(f*z),t.height=Math.floor(w*z),this.setViewport(0,0,f,w)},this.setEffects=function(f){if(N===kt){ft("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(f){for(let w=0;w<f.length;w++)if(f[w].isOutputPass===!0){it("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}Q.setEffects(f||[])},this.getCurrentViewport=function(f){return f.copy(ae)},this.getViewport=function(f){return f.copy(Ue)},this.setViewport=function(f,w,z,H){f.isVector4?Ue.set(f.x,f.y,f.z,f.w):Ue.set(f,w,z,H),ve.viewport(ae.copy(Ue).multiplyScalar(Ge()).round())},this.getScissor=function(f){return f.copy(Ye)},this.setScissor=function(f,w,z,H){f.isVector4?Ye.set(f.x,f.y,f.z,f.w):Ye.set(f,w,z,H),ve.scissor(U.copy(Ye).multiplyScalar(Ge()).round())},this.getScissorTest=function(){return Ze},this.setScissorTest=function(f){ve.setScissorTest(Ze=f)},this.setOpaqueSort=function(f){Te=f},this.setTransparentSort=function(f){qe=f},this.getClearColor=function(f){return f.copy(A.getClearColor())},this.setClearColor=function(){A.setClearColor(...arguments)},this.getClearAlpha=function(){return A.getClearAlpha()},this.setClearAlpha=function(){A.setClearAlpha(...arguments)},this.clear=function(f=!0,w=!0,z=!0){let H=0;if(f){let V=!1;if(ie!==null){const Ee=ie.texture.format;V=u.has(Ee)}if(V){const Ee=ie.texture.type,Le=l.has(Ee),Se=A.getClearColor(),Ce=A.getClearAlpha(),Ie=Se.r,We=Se.g,Qe=Se.b;Le?(o[0]=Ie,o[1]=We,o[2]=Qe,o[3]=Ce,b.clearBufferuiv(b.COLOR,0,o)):(g[0]=Ie,g[1]=We,g[2]=Qe,g[3]=Ce,b.clearBufferiv(b.COLOR,0,g))}else H|=b.COLOR_BUFFER_BIT}w&&(H|=b.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),z&&(H|=b.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&b.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(f){f.setRenderer(this),j=f},this.dispose=function(){t.removeEventListener("webglcontextlost",Fe,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),A.dispose(),he.dispose(),C.dispose(),Ve.dispose(),ye.dispose(),m.dispose(),fe.dispose(),G.dispose(),pe.dispose(),Re.dispose(),te.dispose(),de.dispose(),de.removeEventListener("sessionstart",En),de.removeEventListener("sessionend",zt),bt.stop()};function Fe(f){f.preventDefault(),Ci("WebGLRenderer: Context Lost."),B=!0}function ke(){Ci("WebGLRenderer: Context Restored."),B=!1;const f=at.autoReset,w=re.enabled,z=re.autoUpdate,H=re.needsUpdate,V=re.type;He(),at.autoReset=f,re.enabled=w,re.autoUpdate=z,re.needsUpdate=H,re.type=V}function Me(f){ft("WebGLRenderer: A WebGL context could not be created. Reason: ",f.statusMessage)}function tt(f){const w=f.target;w.removeEventListener("dispose",tt),pt(w)}function pt(f){Bt(f),ye.remove(f)}function Bt(f){const w=ye.get(f).programs;w!==void 0&&(w.forEach(function(z){te.releaseProgram(z)}),f.isShaderMaterial&&te.releaseShaderCache(f))}this.renderBufferDirect=function(f,w,z,H,V,Ee){w===null&&(w=be);const Le=V.isMesh&&V.matrixWorld.determinantAffine()<0,Se=Ta(f,w,z,H,V);ve.setMaterial(H,Le);let Ce=z.index,Ie=1;if(H.wireframe===!0){if(Ce=G.getWireframeAttribute(z),Ce===void 0)return;Ie=2}const We=z.drawRange,Qe=z.attributes.position;let we=We.start*Ie,Je=(We.start+We.count)*Ie;Ee!==null&&(we=Math.max(we,Ee.start*Ie),Je=Math.min(Je,(Ee.start+Ee.count)*Ie)),Ce!==null?(we=Math.max(we,0),Je=Math.min(Je,Ce.count)):Qe!=null&&(we=Math.max(we,0),Je=Math.min(Je,Qe.count));const ht=Je-we;if(ht<0||ht===1/0)return;pe.setup(V,H,Se,z,Ce);let st,ot=X;if(Ce!==null&&(st=s.get(Ce),ot=me,ot.setIndex(st)),V.isMesh)H.wireframe===!0?(ve.setLineWidth(H.wireframeLinewidth*Ge()),ot.setMode(b.LINES)):ot.setMode(b.TRIANGLES);else if(V.isLine){let Tt=H.linewidth;Tt===void 0&&(Tt=1),ve.setLineWidth(Tt*Ge()),V.isLineSegments?ot.setMode(b.LINES):V.isLineLoop?ot.setMode(b.LINE_LOOP):ot.setMode(b.LINE_STRIP)}else V.isPoints?ot.setMode(b.POINTS):V.isSprite&&ot.setMode(b.TRIANGLES);if(V.isBatchedMesh)if(Be.get("WEBGL_multi_draw"))ot.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const Tt=V._multiDrawStarts,De=V._multiDrawCounts,Ct=V._multiDrawCount,nt=Ce?s.get(Ce).bytesPerElement:1,nn=ye.get(H).currentProgram.getUniforms();for(let At=0;At<Ct;At++)nn.setValue(b,"_gl_DrawID",At),ot.render(Tt[At]/nt,De[At])}else if(V.isInstancedMesh)ot.renderInstances(we,ht,V.count);else if(z.isInstancedBufferGeometry){const Tt=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,De=Math.min(z.instanceCount,Tt);ot.renderInstances(we,ht,De)}else ot.render(we,ht)};function fn(f,w,z,H){j!==null&&f.isNodeMaterial&&j.setObject(H,f),W===!0&&F.setState(f,z,!1),f.transparent===!0&&f.side===qt&&f.forceSinglePass===!1?(f.side=wt,f.needsUpdate=!0,xn(f,w,H),f.side=Ln,f.needsUpdate=!0,xn(f,w,H),f.side=qt):xn(f,w,H)}this.compile=function(f,w,z=null){z===null&&(z=f),j!==null&&j.renderStart(f,w,z),h=C.get(z),h.init(w),S.push(h),z.traverseVisible(function(V){V.isLight&&V.layers.test(w.layers)&&(h.pushLight(V),V.castShadow&&h.pushShadow(V))}),f!==z&&f.traverseVisible(function(V){V.isLight&&V.layers.test(w.layers)&&(h.pushLight(V),V.castShadow&&h.pushShadow(V))}),h.setupLights(),j!==null&&j.updateLights(h.state.lightsArray),oe=this.localClippingEnabled,W=F.init(this.clippingPlanes,oe),W===!0&&F.setGlobalState(this.clippingPlanes,w),j!==null&&re.render(h.state.shadowsArray,z,w);const H=new Set;return f.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const Ee=V.material;if(Ee)if(Array.isArray(Ee))for(let Le=0;Le<Ee.length;Le++){const Se=Ee[Le];fn(Se,z,w,V),H.add(Se)}else fn(Ee,z,w,V),H.add(Ee)}),h=S.pop(),j!==null&&j.renderEnd(),H},this.compileAsync=function(f,w,z=null){const H=this.compile(f,w,z);return new Promise(V=>{function Ee(){if(H.forEach(function(Le){const Ce=ye.get(Le).currentProgram;(Ce===void 0||Ce.isReady())&&H.delete(Le)}),H.size===0){V(f);return}setTimeout(Ee,10)}Be.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let tn=null;function Nn(f){tn&&tn(f)}function En(){bt.stop()}function zt(){bt.start()}const bt=new fa;bt.setAnimationLoop(Nn),typeof self<"u"&&bt.setContext(self),this.setAnimationLoop=function(f){tn=f,de.setAnimationLoop(f),f===null?bt.stop():bt.start()},de.addEventListener("sessionstart",En),de.addEventListener("sessionend",zt),this.render=function(f,w){if(w!==void 0&&w.isCamera!==!0){ft("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;j!==null&&j.renderStart(f,w);const z=de.enabled===!0&&de.isPresenting===!0,H=Q!==null&&(ie===null||z)&&Q.begin(y,ie);if(f.matrixWorldAutoUpdate===!0&&f.updateMatrixWorld(),w.parent===null&&w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(Q===null||Q.isCompositing()===!1)&&(de.cameraAutoUpdate===!0&&de.updateCamera(w),w=de.getCamera()),f.isScene===!0&&f.onBeforeRender(y,f,w,ie),h=C.get(f,S.length),h.init(w),h.state.textureUnits=Ve.getTextureUnits(),S.push(h),_e.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse),w.isArrayCamera?Xe.setFromArrayCamera(w):Ne.setFromProjectionMatrix(_e,Pi,w.reversedDepth),oe=this.localClippingEnabled,W=F.init(this.clippingPlanes,oe),T=he.get(f,a.length),T.init(),a.push(T),this.info.render.frame++,de.enabled===!0&&de.isPresenting===!0){const Le=y.xr.getDepthSensingMesh();Le!==null&&Zt(Le,w,-1/0,y.sortObjects)}Zt(f,w,0,y.sortObjects),T.finish(),j!==null&&j.updateLights(h.state.lightsArray),y.sortObjects===!0&&T.sort(Te,qe),Oe=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,Oe&&A.addToRenderList(T,f),this.info.autoReset===!0&&this.info.reset(),W===!0&&F.beginShadows();const V=h.state.shadowsArray;if(re.render(V,f,w),W===!0&&F.endShadows(),(H&&Q.hasRenderPass())===!1){const Le=T.opaque,Se=T.transmissive;if(h.setupLights(),w.isArrayCamera){const Ce=w.cameras;if(Se.length>0)for(let Ie=0,We=Ce.length;Ie<We;Ie++){const Qe=Ce[Ie];Mn(Le,Se,f,Qe)}Oe&&A.render(f);for(let Ie=0,We=Ce.length;Ie<We;Ie++){const Qe=Ce[Ie];yn(T,f,Qe,Qe.viewport)}}else Se.length>0&&Mn(Le,Se,f,w),Oe&&A.render(f),yn(T,f,w)}ie!==null&&k===0&&(Ve.updateMultisampleRenderTarget(ie),Ve.updateRenderTargetMipmap(ie)),H&&Q.end(y),f.isScene===!0&&f.onAfterRender(y,f,w),pe.resetDefaultState(),K=-1,ee=null,S.pop(),S.length>0?(h=S[S.length-1],Ve.setTextureUnits(h.state.textureUnits),W===!0&&F.setGlobalState(y.clippingPlanes,h.state.camera)):h=null,a.pop(),a.length>0?T=a[a.length-1]:T=null,j!==null&&j.renderEnd()};function Zt(f,w,z,H){if(f.visible===!1)return;if(f.layers.test(w.layers)){if(f.isGroup)z=f.renderOrder;else if(f.isLOD)f.autoUpdate===!0&&f.update(w);else if(f.isLight)h.pushLight(f),f.castShadow&&h.pushShadow(f);else if(f.isSprite){const Le=w.isArrayCamera?Xe:Ne;if(!f.frustumCulled||f.intersectsFrustum(Le)){H&&se.setFromMatrixPosition(f.matrixWorld).applyMatrix4(_e);const Se=fe.update(f),Ce=f.material;Ce.visible&&T.push(f,Se,Ce,z,se.z,null,w)}}else if(f.isMesh||f.isLine||f.isPoints){const Le=w.isArrayCamera?Xe:Ne;if(!f.frustumCulled||f.intersectsFrustum(Le)){const Se=fe.update(f),Ce=f.material;if(H&&(f.boundingSphere!==void 0?(f.boundingSphere===null&&f.computeBoundingSphere(),se.copy(f.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),se.copy(Se.boundingSphere.center)),se.applyMatrix4(f.matrixWorld).applyMatrix4(_e)),Array.isArray(Ce)){const Ie=Se.groups;for(let We=0,Qe=Ie.length;We<Qe;We++){const we=Ie[We],Je=Ce[we.materialIndex];Je&&Je.visible&&T.push(f,Se,Je,z,se.z,we,w)}}else Ce.visible&&T.push(f,Se,Ce,z,se.z,null,w)}}}const Ee=f.children;for(let Le=0,Se=Ee.length;Le<Se;Le++)Zt(Ee[Le],w,z,H)}function yn(f,w,z,H){const{opaque:V,transmissive:Ee,transparent:Le}=f;h.setupLightsView(z),W===!0&&F.setGlobalState(y.clippingPlanes,z),H&&ve.viewport(ae.copy(H)),V.length>0&&On(V,w,z),Ee.length>0&&On(Ee,w,z),Le.length>0&&On(Le,w,z),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function Mn(f,w,z,H){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;if(h.state.transmissionRenderTarget[H.id]===void 0){const we=Be.has("EXT_color_buffer_half_float")||Be.has("EXT_color_buffer_float");h.state.transmissionRenderTarget[H.id]=new Wt(1,1,{generateMipmaps:!0,type:we?$t:kt,minFilter:on,samples:Math.max(4,Ke.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ut.workingColorSpace})}const Ee=h.state.transmissionRenderTarget[H.id],Le=H.viewport||ae;Ee.setSize(Le.z*y.transmissionResolutionScale,Le.w*y.transmissionResolutionScale);const Se=y.getRenderTarget(),Ce=y.getActiveCubeFace(),Ie=y.getActiveMipmapLevel();y.setRenderTarget(Ee),y.getClearColor(L),J=y.getClearAlpha(),J<1&&y.setClearColor(16777215,.5),y.clear(),Oe&&A.render(z);const We=y.toneMapping;y.toneMapping=Yt;const Qe=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),h.setupLightsView(H),W===!0&&F.setGlobalState(y.clippingPlanes,H),On(f,z,H),Ve.updateMultisampleRenderTarget(Ee),Ve.updateRenderTargetMipmap(Ee),Be.has("WEBGL_multisampled_render_to_texture")===!1){let we=!1;for(let Je=0,ht=w.length;Je<ht;Je++){const st=w[Je],{object:ot,geometry:Tt,material:De,group:Ct}=st;if(De.side===qt&&ot.layers.test(H.layers)){const nt=De.side;De.side=wt,De.needsUpdate=!0,Mi(ot,z,H,Tt,De,Ct),De.side=nt,De.needsUpdate=!0,we=!0}}we===!0&&(Ve.updateMultisampleRenderTarget(Ee),Ve.updateRenderTargetMipmap(Ee))}y.setRenderTarget(Se,Ce,Ie),y.setClearColor(L,J),Qe!==void 0&&(H.viewport=Qe),y.toneMapping=We}function On(f,w,z){const H=w.isScene===!0?w.overrideMaterial:null;for(let V=0,Ee=f.length;V<Ee;V++){const Le=f[V],{object:Se,geometry:Ce,group:Ie}=Le;let We=Le.material;We.allowOverride===!0&&H!==null&&(We=H),Se.layers.test(z.layers)&&Mi(Se,w,z,Ce,We,Ie)}}function Mi(f,w,z,H,V,Ee){j!==null&&V.isNodeMaterial&&j.setObject(f,V),f.onBeforeRender(y,w,z,H,V,Ee),f.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,f.matrixWorld),f.normalMatrix.getNormalMatrix(f.modelViewMatrix),V.onBeforeRender(y,w,z,H,f,Ee),V.transparent===!0&&V.side===qt&&V.forceSinglePass===!1?(V.side=wt,V.needsUpdate=!0,y.renderBufferDirect(z,w,H,V,f,Ee),V.side=Ln,V.needsUpdate=!0,y.renderBufferDirect(z,w,H,V,f,Ee),V.side=qt):y.renderBufferDirect(z,w,H,V,f,Ee),f.onAfterRender(y,w,z,H,V,Ee)}function xi(f){let w=0;for(const z of f)z.texture!==null&&w++;return w}function xn(f,w,z){w.isScene!==!0&&(w=be);const H=ye.get(f),V=h.state.lights,Ee=h.state.shadowsArray,Le=V.state.version,Se=te.getParameters(f,V.state,Ee,w,z,h.state.lightProbeGridArray),Ce=te.getProgramCacheKey(Se);let Ie=H.programs;H.environment=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?w.environment:null,H.fog=w.fog;const We=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap;H.envMap=m.get(f.envMap||H.environment,We),H.envMapRotation=H.environment!==null&&f.envMap===null?w.environmentRotation:f.envMapRotation,Ie===void 0&&(f.addEventListener("dispose",tt),Ie=new Map,H.programs=Ie,H.programVariants=new Map);let Qe=Ie.get(Ce);if(Qe!==void 0){if(H.currentProgram===Qe&&H.lightsStateVersion===Le)return Ai(f,Se),Qe}else Se.uniforms=te.getUniforms(f),j!==null&&f.isNodeMaterial&&j.build(f,z,Se),f.onBeforeCompile(Se,y),Qe=te.acquireProgram(Se,Ce),Ie.set(Ce,Qe),H.uniforms=Se.uniforms;const we=H.uniforms;return(!f.isShaderMaterial&&!f.isRawShaderMaterial||f.clipping===!0)&&(we.clippingPlanes=F.uniform),Ai(f,Se),H.needsLights=Ra(f),H.lightsStateVersion=Le,H.needsLights&&(we.ambientLightColor.value=V.state.ambient,we.lightProbe.value=V.state.probe,we.sunLights.value=V.state.sun,we.sunLightShadows.value=V.state.sunShadow,we.directionalLights.value=V.state.directional,we.directionalLightShadows.value=V.state.directionalShadow,we.spotLights.value=V.state.spot,we.spotLightShadows.value=V.state.spotShadow,we.rectAreaLights.value=V.state.rectArea,we.ltc_1.value=V.state.rectAreaLTC1,we.ltc_2.value=V.state.rectAreaLTC2,we.pointLights.value=V.state.point,we.pointLightShadows.value=V.state.pointShadow,we.hemisphereLights.value=V.state.hemi,we.sunShadowMatrix.value=V.state.sunShadowMatrix,we.sunShadowCascade.value=V.state.sunShadowCascade,we.directionalShadowMatrix.value=V.state.directionalShadowMatrix,we.spotLightMatrix.value=V.state.spotLightMatrix,we.spotLightMap.value=V.state.spotLightMap,we.pointShadowMatrix.value=V.state.pointShadowMatrix),H.numLightProbeGrids=xi(h.state.lightProbeGridArray),H.currentProgram=Qe,H.uniformsList=null,Qe}function xa(f,w,z,H,V){const Ee=ye.get(f),Le=Ee.currentProgram.id+","+H+","+V;let Se=Ee.programVariants.get(Le);return Se===void 0?(Se=xn(f,w,z),Ee.programVariants.set(Le,Se)):(Ee.currentProgram=Se,Ee.uniformsList=null,Ee.outputColorSpace=H,Ee.toneMapping=V),Se}function Ti(f){if(f.uniformsList===null){const w=f.currentProgram.getUniforms();f.uniformsList=Xn.seqWithValue(w.seq,f.uniforms)}return f.uniformsList}function Ai(f,w){const z=ye.get(f);z.outputColorSpace=w.outputColorSpace,z.batching=w.batching,z.batchingColor=w.batchingColor,z.instancing=w.instancing,z.instancingColor=w.instancingColor,z.instancingMorph=w.instancingMorph,z.skinning=w.skinning,z.morphTargets=w.morphTargets,z.morphNormals=w.morphNormals,z.morphColors=w.morphColors,z.morphTargetsCount=w.morphTargetsCount,z.numClippingPlanes=w.numClippingPlanes,z.numIntersection=w.numClipIntersection,z.vertexAlphas=w.vertexAlphas,z.vertexTangents=w.vertexTangents,z.toneMapping=w.toneMapping}function Ta(f,w,z,H,V){w.isScene!==!0&&(w=be),Ve.resetTextureUnits();const Ee=w.fog,Le=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?w.environment:null,Se=ie===null?y.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:ut.workingColorSpace,Ce=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Ie=m.get(H.envMap||Le,Ce),We=H.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Qe=!!z.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),we=!!z.morphAttributes.position,Je=!!z.morphAttributes.normal,ht=!!z.morphAttributes.color;let st=Yt;H.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(st=y.toneMapping);const ot=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Tt=ot!==void 0?ot.length:0,De=ye.get(H),Ct=h.state.lights;if(W===!0&&(oe===!0||f!==ee)){const dt=f===ee&&H.id===K;F.setState(H,f,dt)}let nt=!1,nn=!1;H.version===De.__version?De.needsLights&&De.lightsStateVersion!==Ct.state.version||V.isBatchedMesh&&De.batching===!1||!V.isBatchedMesh&&De.batching===!0||V.isBatchedMesh&&De.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&De.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&De.instancing===!1||!V.isInstancedMesh&&De.instancing===!0||V.isSkinnedMesh&&De.skinning===!1||!V.isSkinnedMesh&&De.skinning===!0||V.isInstancedMesh&&De.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&De.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&De.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&De.instancingMorph===!1&&V.morphTexture!==null||De.envMap!==Ie||H.fog===!0&&De.fog!==Ee||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==F.numPlanes||De.numIntersection!==F.numIntersection)||De.vertexAlphas!==We||De.vertexTangents!==Qe||De.morphTargets!==we||De.morphNormals!==Je||De.morphColors!==ht||De.morphTargetsCount!==Tt||De.numLightProbeGrids!==xi(h.state.lightProbeGridArray)?nt=!0:(De.outputColorSpace!==Se||De.toneMapping!==st)&&(nn=!0):(nt=!0,De.__version=H.version);let At=De.currentProgram;(nt===!0||nn===!0)&&(At=nn===!0?xa(H,w,V,Se,st):xn(H,w,V),j&&H.isNodeMaterial&&j.onUpdateProgram(H,At,De));let Fn=!1,Qt=!1,rn=!1;const et=At.getUniforms(),Mt=De.uniforms;if(ve.useProgram(At.program)&&(Fn=!0,Qt=!0,rn=!0),H.id!==K&&(K=H.id,Qt=!0),Fn||ee!==f){ve.buffers.depth.getReversed()&&f.reversedDepth!==!0&&(f._reversedDepth=!0,f.updateProjectionMatrix()),et.setValue(b,"projectionMatrix",f.projectionMatrix),et.setValue(b,"viewMatrix",f.matrixWorldInverse);const Et=et.map.cameraPosition;Et!==void 0&&Et.setValue(b,xe.setFromMatrixPosition(f.matrixWorld)),Ke.logarithmicDepthBuffer&&et.setValue(b,"logDepthBufFC",2/(Math.log(f.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&et.setValue(b,"isOrthographic",f.isOrthographicCamera===!0),ee!==f&&(ee=f,Qt=!0,rn=!0)}if(De.needsLights&&(Ct.state.sunShadowMap.length>0&&et.setValue(b,"sunShadowMap",Ct.state.sunShadowMap,Ve),Ct.state.directionalShadowMap.length>0&&et.setValue(b,"directionalShadowMap",Ct.state.directionalShadowMap,Ve),Ct.state.spotShadowMap.length>0&&et.setValue(b,"spotShadowMap",Ct.state.spotShadowMap,Ve),Ct.state.pointShadowMap.length>0&&et.setValue(b,"pointShadowMap",Ct.state.pointShadowMap,Ve)),V.isSkinnedMesh){et.setOptional(b,V,"bindMatrix"),et.setOptional(b,V,"bindMatrixInverse");const dt=V.skeleton;dt&&(dt.boneTexture===null&&dt.computeBoneTexture(),et.setValue(b,"boneTexture",dt.boneTexture,Ve))}V.isBatchedMesh&&(et.setOptional(b,V,"batchingTexture"),et.setValue(b,"batchingTexture",V._matricesTexture,Ve),et.setOptional(b,V,"batchingIdTexture"),et.setValue(b,"batchingIdTexture",V._indirectTexture,Ve),et.setOptional(b,V,"batchingColorTexture"),V._colorsTexture!==null&&et.setValue(b,"batchingColorTexture",V._colorsTexture,Ve));const Ut=z.morphAttributes;if((Ut.position!==void 0||Ut.normal!==void 0||Ut.color!==void 0)&&Z.update(V,z,At),(Qt||De.receiveShadow!==V.receiveShadow)&&(De.receiveShadow=V.receiveShadow,et.setValue(b,"receiveShadow",V.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&w.environment!==null&&(Mt.envMapIntensity.value=w.environmentIntensity),Mt.dfgLUT!==void 0&&(Mt.dfgLUT.value=iu()),Qt){if(et.setValue(b,"toneMappingExposure",y.toneMappingExposure),De.needsLights&&Aa(Mt,rn),Ee&&H.fog===!0&&ge.refreshFogUniforms(Mt,Ee),ge.refreshMaterialUniforms(Mt,H,le,ce,h.state.transmissionRenderTarget[f.id]),De.needsLights&&De.numLightProbeGrids>0){const dt=_;let Et=0;for(const Xt of h.state.lightProbeGridArray)Xt.texture!==null&&(dt.textures[Et]=Xt.texture,dt.min[Et]=Xt.boundingBox.min,dt.max[Et]=Xt.boundingBox.max,dt.resolution[Et]=Xt.resolution,Et++);for(const Xt in dt)dt[Xt].length=Et;Mt.probesSH.value=dt.textures,Mt.probesMin.value=dt.min,Mt.probesMax.value=dt.max,Mt.probesResolution.value=dt.resolution}Xn.upload(b,Ti(De),Mt,Ve)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Xn.upload(b,Ti(De),Mt,Ve),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&et.setValue(b,"center",V.center),et.setValue(b,"modelViewMatrix",V.modelViewMatrix),et.setValue(b,"normalMatrix",V.normalMatrix),et.setValue(b,"modelMatrix",V.matrixWorld),H.uniformsGroups!==void 0){const dt=H.uniformsGroups;for(let Et=0,Xt=dt.length;Et<Xt;Et++){const bi=dt[Et];Re.update(bi,At),Re.bind(bi,At)}}return At}function Aa(f,w){f.ambientLightColor.needsUpdate=w,f.lightProbe.needsUpdate=w,f.sunLights.needsUpdate=w,f.sunLightShadows.needsUpdate=w,f.directionalLights.needsUpdate=w,f.directionalLightShadows.needsUpdate=w,f.pointLights.needsUpdate=w,f.pointLightShadows.needsUpdate=w,f.spotLights.needsUpdate=w,f.spotLightShadows.needsUpdate=w,f.rectAreaLights.needsUpdate=w,f.hemisphereLights.needsUpdate=w}function Ra(f){return f.isMeshLambertMaterial||f.isMeshToonMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isShadowMaterial||f.isShaderMaterial&&f.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return ie},this.setRenderTargetTextures=function(f,w,z){const H=ye.get(f);H.__autoAllocateDepthBuffer=f.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),ye.get(f.texture).__webglTexture=w,ye.get(f.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:z,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(f,w){const z=ye.get(f);z.__webglFramebuffer=w,z.__useDefaultFramebuffer=w===void 0},this.setRenderTarget=function(f,w=0,z=0){ie=f,Y=w,k=z;let H=null,V=!1,Ee=!1;if(f){const Se=ye.get(f);if(Se.__useDefaultFramebuffer!==void 0){ve.bindFramebuffer(b.FRAMEBUFFER,Se.__webglFramebuffer),ae.copy(f.viewport),U.copy(f.scissor),O=f.scissorTest,ve.viewport(ae),ve.scissor(U),ve.setScissorTest(O),K=-1;return}else if(Se.__webglFramebuffer===void 0)Ve.setupRenderTarget(f);else if(Se.__hasExternalTextures)Ve.rebindTextures(f,ye.get(f.texture).__webglTexture,ye.get(f.depthTexture).__webglTexture);else if(f.depthBuffer){const We=f.depthTexture;if(Se.__boundDepthTexture!==We){if(We!==null&&ye.has(We)&&(f.width!==We.image.width||f.height!==We.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(f)}}const Ce=f.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(Ee=!0);const Ie=ye.get(f).__webglFramebuffer;f.isWebGLCubeRenderTarget?(Array.isArray(Ie[w])?H=Ie[w][z]:H=Ie[w],V=!0):f.samples>0&&Ve.useMultisampledRTT(f)===!1?H=ye.get(f).__webglMultisampledFramebuffer:Array.isArray(Ie)?H=Ie[z]:H=Ie,ae.copy(f.viewport),U.copy(f.scissor),O=f.scissorTest}else ae.copy(Ue).multiplyScalar(le).floor(),U.copy(Ye).multiplyScalar(le).floor(),O=Ze;if(z!==0&&(H=ne),ve.bindFramebuffer(b.FRAMEBUFFER,H)&&ve.drawBuffers(f,H),ve.viewport(ae),ve.scissor(U),ve.setScissorTest(O),V){const Se=ye.get(f.texture);b.framebufferTexture2D(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_CUBE_MAP_POSITIVE_X+w,Se.__webglTexture,z)}else if(Ee){const Se=w;for(let Ce=0;Ce<f.textures.length;Ce++){const Ie=ye.get(f.textures[Ce]);b.framebufferTextureLayer(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0+Ce,Ie.__webglTexture,z,Se)}}else if(f!==null&&z!==0){const Se=ye.get(f.texture);b.framebufferTexture2D(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,Se.__webglTexture,z)}K=-1};function Ri(f){const w=ye.get(f);return(w.__readFormat!==f.format||w.__readType!==f.type)&&(w.__readFormat=f.format,w.__readType=f.type,w.__formatReadable=Ke.textureFormatReadable(f.format),w.__typeReadable=Ke.textureTypeReadable(f.type)),w}this.readRenderTargetPixels=function(f,w,z,H,V,Ee,Le,Se=0){if(!(f&&f.isWebGLRenderTarget)){ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=ye.get(f).__webglFramebuffer;if(f.isWebGLCubeRenderTarget&&Le!==void 0&&(Ce=Ce[Le],Array.isArray(Ce)&&(Ce=Ce[0])),Ce){ve.bindFramebuffer(b.FRAMEBUFFER,Ce);try{const Ie=f.textures[Se],We=Ie.format,Qe=Ie.type;f.textures.length>1&&b.readBuffer(b.COLOR_ATTACHMENT0+Se);const we=Ri(Ie);if(we.__formatReadable===!1){ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(we.__typeReadable===!1){ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}w>=0&&w<=f.width-H&&z>=0&&z<=f.height-V&&b.readPixels(w,z,H,V,ue.convert(We),ue.convert(Qe),Ee)}finally{const Ie=ie!==null?ye.get(ie).__webglFramebuffer:null;ve.bindFramebuffer(b.FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(f,w,z,H,V,Ee,Le,Se=0){if(!(f&&f.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=ye.get(f).__webglFramebuffer;if(f.isWebGLCubeRenderTarget&&Le!==void 0&&(Ce=Ce[Le],Array.isArray(Ce)&&(Ce=Ce[0])),Ce)if(w>=0&&w<=f.width-H&&z>=0&&z<=f.height-V){ve.bindFramebuffer(b.FRAMEBUFFER,Ce);const Ie=f.textures[Se],We=Ie.format,Qe=Ie.type;f.textures.length>1&&b.readBuffer(b.COLOR_ATTACHMENT0+Se);const we=Ri(Ie);if(we.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(we.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Je=b.createBuffer();b.bindBuffer(b.PIXEL_PACK_BUFFER,Je),b.bufferData(b.PIXEL_PACK_BUFFER,Ee.byteLength,b.STREAM_READ),b.readPixels(w,z,H,V,ue.convert(We),ue.convert(Qe),0),b.bindBuffer(b.PIXEL_PACK_BUFFER,null);const ht=ie!==null?ye.get(ie).__webglFramebuffer:null;ve.bindFramebuffer(b.FRAMEBUFFER,ht);const st=b.fenceSync(b.SYNC_GPU_COMMANDS_COMPLETE,0);return b.flush(),await La(b,st,4),b.bindBuffer(b.PIXEL_PACK_BUFFER,Je),b.getBufferSubData(b.PIXEL_PACK_BUFFER,0,Ee),b.bindBuffer(b.PIXEL_PACK_BUFFER,null),b.deleteBuffer(Je),b.deleteSync(st),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(f,w=null,z=0){const H=Math.pow(2,-z),V=Math.floor(f.image.width*H),Ee=Math.floor(f.image.height*H),Le=w!==null?w.x:0,Se=w!==null?w.y:0;Ve.setTexture2D(f,0),b.copyTexSubImage2D(b.TEXTURE_2D,z,0,0,Le,Se,V,Ee),ve.unbindTexture()},this.copyTextureToTexture=function(f,w,z=null,H=null,V=0,Ee=0){let Le,Se,Ce,Ie,We,Qe,we,Je,ht;const st=f.isCompressedTexture?f.mipmaps[Ee]:f.image;if(z!==null)Le=z.max.x-z.min.x,Se=z.max.y-z.min.y,Ce=z.isBox3?z.max.z-z.min.z:1,Ie=z.min.x,We=z.min.y,Qe=z.isBox3?z.min.z:0;else{const et=Math.pow(2,-V);Le=Math.floor(st.width*et),Se=Math.floor(st.height*et),f.isDataArrayTexture?Ce=st.depth:f.isData3DTexture?Ce=Math.floor(st.depth*et):Ce=1,Ie=0,We=0,Qe=0}H!==null?(we=H.x,Je=H.y,ht=H.z):(we=0,Je=0,ht=0);const ot=ue.convert(w.format),Tt=ue.convert(w.type);let De;w.isData3DTexture?(Ve.setTexture3D(w,0),De=b.TEXTURE_3D):w.isDataArrayTexture||w.isCompressedArrayTexture?(Ve.setTexture2DArray(w,0),De=b.TEXTURE_2D_ARRAY):(Ve.setTexture2D(w,0),De=b.TEXTURE_2D),ve.activeTexture(b.TEXTURE0),ve.pixelStorei(b.UNPACK_FLIP_Y_WEBGL,w.flipY),ve.pixelStorei(b.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),ve.pixelStorei(b.UNPACK_ALIGNMENT,w.unpackAlignment);const Ct=ve.getParameter(b.UNPACK_ROW_LENGTH),nt=ve.getParameter(b.UNPACK_IMAGE_HEIGHT),nn=ve.getParameter(b.UNPACK_SKIP_PIXELS),At=ve.getParameter(b.UNPACK_SKIP_ROWS),Fn=ve.getParameter(b.UNPACK_SKIP_IMAGES);ve.pixelStorei(b.UNPACK_ROW_LENGTH,st.width),ve.pixelStorei(b.UNPACK_IMAGE_HEIGHT,st.height),ve.pixelStorei(b.UNPACK_SKIP_PIXELS,Ie),ve.pixelStorei(b.UNPACK_SKIP_ROWS,We),ve.pixelStorei(b.UNPACK_SKIP_IMAGES,Qe);const Qt=f.isDataArrayTexture||f.isData3DTexture,rn=w.isDataArrayTexture||w.isData3DTexture;if(f.isDepthTexture){const et=ye.get(f),Mt=ye.get(w),Ut=ye.get(et.__renderTarget),dt=ye.get(Mt.__renderTarget);ve.bindFramebuffer(b.READ_FRAMEBUFFER,Ut.__webglFramebuffer),ve.bindFramebuffer(b.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let Et=0;Et<Ce;Et++)Qt&&(b.framebufferTextureLayer(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,ye.get(f).__webglTexture,V,Qe+Et),b.framebufferTextureLayer(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,ye.get(w).__webglTexture,Ee,ht+Et)),b.blitFramebuffer(Ie,We,Ie+Le,We+Se,we,Je,we+Le,Je+Se,b.DEPTH_BUFFER_BIT,b.NEAREST);ve.bindFramebuffer(b.READ_FRAMEBUFFER,null),ve.bindFramebuffer(b.DRAW_FRAMEBUFFER,null)}else if(V!==0||f.isRenderTargetTexture||ye.has(f)){const et=ye.get(f),Mt=ye.get(w);ve.bindFramebuffer(b.READ_FRAMEBUFFER,x),ve.bindFramebuffer(b.DRAW_FRAMEBUFFER,q);for(let Ut=0;Ut<Ce;Ut++)Qt?b.framebufferTextureLayer(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,et.__webglTexture,V,Qe+Ut):b.framebufferTexture2D(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,et.__webglTexture,V),rn?b.framebufferTextureLayer(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,Mt.__webglTexture,Ee,ht+Ut):b.framebufferTexture2D(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,Mt.__webglTexture,Ee),V!==0?b.blitFramebuffer(Ie,We,Ie+Le,We+Se,we,Je,we+Le,Je+Se,b.COLOR_BUFFER_BIT,b.NEAREST):rn?b.copyTexSubImage3D(De,Ee,we,Je,ht+Ut,Ie,We,Le,Se):b.copyTexSubImage2D(De,Ee,we,Je,Ie,We,Le,Se);ve.bindFramebuffer(b.READ_FRAMEBUFFER,null),ve.bindFramebuffer(b.DRAW_FRAMEBUFFER,null)}else rn?f.isDataTexture||f.isData3DTexture?b.texSubImage3D(De,Ee,we,Je,ht,Le,Se,Ce,ot,Tt,st.data):w.isCompressedArrayTexture?b.compressedTexSubImage3D(De,Ee,we,Je,ht,Le,Se,Ce,ot,st.data):b.texSubImage3D(De,Ee,we,Je,ht,Le,Se,Ce,ot,Tt,st):f.isDataTexture?b.texSubImage2D(b.TEXTURE_2D,Ee,we,Je,Le,Se,ot,Tt,st.data):f.isCompressedTexture?b.compressedTexSubImage2D(b.TEXTURE_2D,Ee,we,Je,st.width,st.height,ot,st.data):b.texSubImage2D(b.TEXTURE_2D,Ee,we,Je,Le,Se,ot,Tt,st);ve.pixelStorei(b.UNPACK_ROW_LENGTH,Ct),ve.pixelStorei(b.UNPACK_IMAGE_HEIGHT,nt),ve.pixelStorei(b.UNPACK_SKIP_PIXELS,nn),ve.pixelStorei(b.UNPACK_SKIP_ROWS,At),ve.pixelStorei(b.UNPACK_SKIP_IMAGES,Fn),Ee===0&&w.generateMipmaps===!0&&w.mipmapsAutoUpdate===!0&&b.generateMipmap(De),ve.unbindTexture()},this.initRenderTarget=function(f){ye.get(f).__webglFramebuffer===void 0&&Ve.setupRenderTarget(f)},this.initTexture=function(f){f.isCubeTexture?Ve.setTextureCube(f,0):f.isData3DTexture?Ve.setTexture3D(f,0):f.isDataArrayTexture||f.isCompressedArrayTexture?Ve.setTexture2DArray(f,0):Ve.setTexture2D(f,0),ve.unbindTexture()},this.resetState=function(){Y=0,k=0,ie=null,ve.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(n),t.unpackColorSpace=ut._getUnpackColorSpace()}}const Jt=mt.projects,Nr={work:"Work · Record bins",featured:"Featured project",about:"About · Liner notes",resume:"Résumé",guide:"How to explore",contact:"Contact · Business card"};function au(e,n,t,i){var o;const c=t&&((o=n.video)!=null&&o.src)&&n.video.captions?n.video:null,r=n.screens.length+(c?1:0),d=cs(n),M=_t(n.name);e.innerHTML=`<div class="tuner">
    <div class="channel"><h2>${M}</h2><span>${n.placeholder?"Placeholder · ":""}${t?"Featured":"Case study"}</span></div>
    <div class="program" tabindex="0" aria-label="${M} ${t?"walkthrough":"case study"}"></div>
    <div class="transport">
      <button data-prev aria-label="Previous slide">${zn("back")}</button>
      <output></output>
      <button data-next aria-label="Next slide">${zn("arrow")}</button>
      ${t?`<a href="#case/${n.id}">Full case study ${zn("arrow")}</a>`:"<button data-switch>View screens</button>"}
    </div>
  </div>`;const I=e.querySelector(".program"),p=e.querySelector("output"),P=document.createElement("div");P.className="track-position",P.setAttribute("aria-hidden","true"),I.after(P);function D(){const g=I.clientHeight,_=I.scrollHeight;P.hidden=g>=_,P.hidden||(P.style.setProperty("--position",I.scrollTop/_*100+"%"),P.style.setProperty("--portion",g/_*100+"%"))}I.addEventListener("scroll",D);const v=new ResizeObserver(D);v.observe(I);const E=e.querySelector("[data-switch]");let R=!t,N=i;function u(){var g;if((g=I.querySelector("video"))==null||g.pause(),R)I.innerHTML=`<article class="track-notes">
        <img src="${_t(n.sleeve)}" alt="${_t(n.alt)}">
        <div>${_t(n.category)} · ${_t(n.year)}</div>
        <p class="synopsis">${_t(n.intro)}</p>
        <h3>The problem</h3><p>${_t(n.problem)}</p>
        <h3>My role</h3><p>${_t(n.role)}</p>
        <h3>Tools</h3><p>${n.tools.map(_t).join(" · ")}</p>
        <h3>Outcome</h3><p>${_t(n.outcome)}</p>
        ${d?`<div class="profiles">${d}</div>`:""}
      </article>`;else if(N<n.screens.length){const _=n.screens[N];I.innerHTML=`<figure><img src="${_t(_.src)}" alt="${_t(_.alt)}"><figcaption>${_t(_.step)}</figcaption></figure>`}else I.innerHTML=`<video controls playsinline preload="none" aria-label="${M} walkthrough" src="${_t(c.src)}">
        <track kind="captions" srclang="${_t(c.language||"en")}" label="${_t(c.label||"English")}" src="${_t(c.captions)}" default></video>`;p.textContent=R?"Notes":`${N+1} / ${r}`,E&&(E.textContent=R?"View slides":"Case notes"),I.scrollTop=0,D()}function l(g){N=R?g>0?0:r-1:(N+g+r)%r,R=!1,u()}return E&&(E.onclick=()=>{R=!R,u()}),e.querySelector("[data-prev]").onclick=()=>l(-1),e.querySelector("[data-next]").onclick=()=>l(1),e.addEventListener("keydown",g=>{g.target.tagName==="VIDEO"||!["ArrowLeft","ArrowRight"].includes(g.key)||(g.preventDefault(),l(g.key==="ArrowLeft"?-1:1))}),u(),{step:l,stop(){return v.disconnect(),N}}}function ou({prints:e,sleeves:n,covers:t},i,c){const r=document.querySelector("#displays"),d=document.querySelector(".rack-tools"),M=new ze,I=new ze,p=new yt,P=new yt,D=new yt,v=new yt,E=[],R=matchMedia("(hover:hover)");let N,u=0,l="",o,g,_=0,T,h=!1;for(const{image:x}of n)x.material=x.material.clone();function a(){var x;if(N){const q=N.stop();l==="featured"&&(u=q),N=null}(x=r.querySelector("video"))==null||x.pause(),r.replaceChildren(),E.length=0}function S(x,q,Y){const k=document.createElement(q);return k.className="imprint "+Y,r.appendChild(k),E.push({el:k,...e[x]}),k}function Q(){a();const x=Math.floor(_/4),q=g||Jt.length>4;d.querySelectorAll("button").forEach(Y=>Y.hidden=!q),d.querySelector("span").textContent=g?`${_+1} / ${Jt.length}`:q?`Rack ${x+1} / ${Math.ceil(Jt.length/4)}`:"Select a sleeve";for(const{sleeve:Y,image:k,slot:ie}of n){const K=x*4+ie,ee=Jt[K];if(Y.visible=!!ee,!ee||(k.material.map=t[K],g&&_!==K))continue;const ae=S("lp"+ie,"a","jacket");ae.href="#case/"+ee.id,ae.draggable=!1,ae.setAttribute("aria-label",ee.name+" · "+ee.category+(ee.placeholder?" · Placeholder project":"")+" · Open case study"),ae.innerHTML=`<span class="sticker">${fs(K)}</span>
        <div><strong>${_t(ee.label||ee.name)}</strong>${zn("up")}<small>${ee.placeholder?"Placeholder project":_t(ee.category)}</small></div>`,ae.addEventListener("click",()=>{_=K});for(const U of["pointerenter","pointerleave","focus","blur"])ae.addEventListener(U,c)}}function y(x){var Y;if(l!=="work")return;if(g)_=(_+x+Jt.length)%Jt.length;else{const k=Math.ceil(Jt.length/4);if(k<=1)return;_=(Math.floor(_/4)+x+k)%k*4}const q=r.contains(document.activeElement);Q(),c(),q&&((Y=r.querySelector(".jacket"))==null||Y.focus({preventScroll:!0}))}d.querySelectorAll("button").forEach(x=>x.onclick=()=>y(Number(x.dataset.step))),document.addEventListener("keydown",x=>{x.altKey||x.ctrlKey||x.metaKey||(N&&x.target===r&&["ArrowLeft","ArrowRight"].includes(x.key)&&(x.preventDefault(),N.step(x.key==="ArrowLeft"?-1:1)),l==="work"&&(x.key==="ArrowLeft"||x.key==="ArrowRight")&&(x.preventDefault(),y(x.key==="ArrowLeft"?-1:1)))}),r.addEventListener("pointerdown",x=>{h=!1,l==="work"&&g&&(T=x.clientX)}),r.addEventListener("pointerup",x=>{T!=null&&Math.abs(x.clientX-T)>42&&(h=!0,y(x.clientX>T?-1:1)),T=null}),r.addEventListener("pointercancel",()=>{T=null}),r.addEventListener("click",x=>{h&&x.detail&&(x.preventDefault(),x.stopPropagation(),h=!1)},!0);function B(x){if(a(),l=x,g=void 0,r.classList.remove("aligned"),r.dataset.page=l,d.hidden=l!=="work",T=null,h=!1,!l)return;const q=l==="featured"?ss:Jt.find(Y=>l==="case/"+Y.id);if(o=e[q?"tv":l==="work"?"rack":l==="contact"?"card":"wall"],r.setAttribute("aria-label",Nr[l]||(q==null?void 0:q.name)+" case study"),q)N=au(S("tv","div","monitor"),q,l==="featured",l==="featured"?u:0);else if(l!=="work"){const Y=S(l==="contact"?"card":"wall","div",l==="contact"?"stationery":"print-sheet");Y.innerHTML=ls[l](),Y.tabIndex=0,Y.setAttribute("role","region"),Y.setAttribute("aria-label",Nr[l])}}function j(x,q,Y,k){const{anchor:ie,width:K,height:ee}=o,ae=l==="work";ae&&g!==x<760&&(g=x<760,Q());const U=ae?g?1.82:2.74:o===e.card?.84:1.61,O=ae&&g?.744:K,L=q<=580?130:Math.min(235,Math.max(168,q*.26)),J=o===e.card?.76:o===e.tv?.9:1,$=Math.max(158,(q-L)*(q>580&&x>640?J:1)),ce=ae?g?.865:.91:x<600?.9:.81,le=Math.min(x*ce/O,$/ee);k.copy(ie.position),ae&&g&&k.addScaledVector(I.set(1,0,0).applyQuaternion(ie.quaternion),(_%4-1.5)*.768),Y.copy(k).addScaledVector(M.set(0,0,1).applyQuaternion(ie.quaternion),U);for(const Te of E)Te.w=Math.round(Te.width*le),Te.h=Math.round(Te.height*le),Te.el.style.width=Te.w+"px",Te.el.style.height=Te.h+"px",Te.local=new yt().makeScale(Te.width/Te.w,-Te.height/Te.h,1).multiply(v.makeTranslation(-Te.w/2,-Te.h/2,0));return pn.radToDeg(2*Math.atan(q/(2*U*le)))}function ne(x,q,Y,k,ie){var K;for(const{sleeve:ee,slot:ae}of n){const U=(K=E.find(J=>J.anchor===ee))==null?void 0:K.el,O=U&&(U.matches(":focus-visible")||R.matches&&U.matches(":hover")),L=l==="work"&&(!g||ae===_%4)?O?1.656:1.585:1.36;ee.position.y=pn.lerp(ee.position.y,L,i.matches?1:1-Math.exp(-k*14))}if(l){r.classList.toggle("aligned",ie),p.set(q/2,0,0,q/2,0,-Y/2,0,Y/2,0,0,1,0,0,0,0,1),P.copy(p).multiply(x.projectionMatrix).multiply(x.matrixWorldInverse);for(const{el:ee,anchor:ae,local:U}of E){ae.updateWorldMatrix(!0,!1),D.copy(P).multiply(ae.matrixWorld).multiply(U);const O=D.elements;O[15]<=0||(D.multiplyScalar(1/O[15]),O[2]=O[6]=O[14]=0,O[10]=1,ee.style.transform=Math.abs(O[0]-1)+Math.abs(O[5]-1)+Math.abs(O[1])+Math.abs(O[4])<.006?`translate(${Math.round(O[12])}px,${Math.round(O[13])}px)`:`matrix3d(${O.join(",")})`)}}}return{show:B,fit:j,update:ne}}function su(e,n=!1){const t=e[0].index!==null,i=new Set(Object.keys(e[0].attributes)),c=new Set(Object.keys(e[0].morphAttributes)),r={},d={},M=e[0].morphTargetsRelative,I=new gi;I.morphTargetsRelative=M;let p=0;for(let P=0;P<e.length;++P){const D=e[P];let v=0,E=0;if(t!==(D.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+P+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const R in D.attributes){if(!i.has(R))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+P+'. All geometries must have compatible attributes; make sure "'+R+'" attribute exists among all geometries, or in none of them.'),null;r[R]===void 0&&(r[R]=[]),r[R].push(D.attributes[R]),v++}if(v!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+P+". Make sure all geometries have the same number of attributes."),null;if(M!==D.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+P+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const R in D.morphAttributes){if(!c.has(R))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+P+".  .morphAttributes must be consistent throughout all geometries."),null;if(D.morphAttributes[R].length!==e[0].morphAttributes[R].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+P+'. All geometries must have the same number of morph targets for the "'+R+'" morph attribute.'),null;d[R]===void 0&&(d[R]=[]),d[R].push(D.morphAttributes[R]),E++}if(E!==c.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+P+". Make sure all geometries have the same number of morph attributes."),null;if(n){let R;if(t)R=D.index.count;else if(D.attributes.position!==void 0)R=D.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+P+". The geometry must have either an index or a position attribute"),null;I.addGroup(p,R,P),p+=R}}if(t){let P=0;const D=[];for(let v=0;v<e.length;++v){const E=e[v].index;for(let R=0;R<E.count;++R)D.push(E.getX(R)+P);P+=e[v].attributes.position.count}I.setIndex(D)}for(const P in r){const D=yr(r[P]);if(!D)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+P+" attribute."),null;I.setAttribute(P,D)}for(const P in d){const D=d[P][0].length;if(D!==0){I.morphAttributes=I.morphAttributes||{},I.morphAttributes[P]=[];for(let v=0;v<D;++v){const E=[];for(let N=0;N<d[P].length;++N)E.push(d[P][N][v]);const R=yr(E);if(!R)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+P+" morphAttribute."),null;I.morphAttributes[P].push(R)}}}return I}function yr(e){let n,t,i,c=-1,r=0;for(let p=0;p<e.length;++p){const P=e[p];if(n===void 0&&(n=P.array.constructor),n!==P.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=P.itemSize),t!==P.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=P.normalized),i!==P.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(c===-1&&(c=P.gpuType),c!==P.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=P.count*t}const d=new n(r),M=new vi(d,t,i);let I=0;for(let p=0;p<e.length;++p){const P=e[p];if(P.isInterleavedBufferAttribute){const D=I/t;for(let v=0,E=P.count;v<E;v++)for(let R=0;R<t;R++){const N=P.getComponent(v,R);M.setComponent(v+D,R,N)}}else d.set(P.array,I);I+=P.count*t}return c!==void 0&&(M.gpuType=c),M}let si=149;function rt(){return si=si*16807%2147483647,si/2147483647}const Kt=e=>e[Math.floor(rt()*e.length)];function gt(e,n,t){const i=document.createElement("canvas");i.width=e,i.height=n;const c=i.getContext("2d");t(c,e,n);const r=new qo(i);return r.colorSpace=_i,r.anisotropy=4,r}function an(e,n,t,i){const c=e.getImageData(0,0,n,t),r=c.data;for(let d=0;d<r.length;d+=4){const M=(rt()-.5)*i;for(let I=0;I<3;I++)r[d+I]+=M}e.putImageData(c,0,0)}function lu(e,n,t){for(let i=0;i<450;i++){const c=rt()*t,r=rt()*n,d=rt()*3;e.lineWidth=d,e.strokeStyle=Kt(["#4e1c0933","#541e1118","#fff0cd22","#1e0a0612"]),e.beginPath(),e.moveTo(r-n*.6,c),e.bezierCurveTo(r,c+rt()*15-8,r+n*.2,c+rt()*12-6,r+n*.5,c+rt()*4),e.stroke()}}const cu=["#e4b17b","#a03e27","#e7d4b3","#482739","#374751","#bb6042","#97805b","#e19b55","#1e1316","#c2aa78"];function Or(e,n,t,i=!1){const c=e.createLinearGradient(0,0,0,t);c.addColorStop(0,i?"#250c06d5":"#220e0730"),c.addColorStop(.17,i?"#40191340":"#0000"),c.addColorStop(.8,"#0000"),c.addColorStop(1,"#1b0704b5"),e.fillStyle=c,e.fillRect(0,0,n,t)}function Ma(e,n,t,i,c,r){const d=mt.store.name.toUpperCase();if(!d.trim())return;e.save(),e.font="300px Monoton",e.textAlign="center",e.textBaseline="middle";const M=e.measureText(d),I=i/(M.actualBoundingBoxLeft+M.actualBoundingBoxRight),p=Math.min(c/(M.actualBoundingBoxAscent+M.actualBoundingBoxDescent),I*1.13);e.translate(n,t),e.scale(Math.min(I,p*1.15),p);const P=(M.actualBoundingBoxLeft-M.actualBoundingBoxRight)/2,D=(M.actualBoundingBoxAscent-M.actualBoundingBoxDescent)/2;for(const v of r)e.shadowBlur=v,e.fillText(d,P,D);e.restore()}async function fu(e){let n=0;const t=new Xo,i=async o=>{const g=await t.loadAsync(o);return e(25+Math.round(42*++n/(mt.projects.length+1)),"Stocking the shelves…"),g.colorSpace=_i,g.anisotropy=4,g},[c,r]=await Promise.all([i(mt.store.sleeveAtlas),Promise.all(mt.projects.map(o=>i(o.sleeve))),document.fonts.load("300px Monoton"),document.fonts.load("120px Script"),document.fonts.load("bold 36px DM")]),d=gt(512,256,(o,g,_)=>{o.fillStyle="#b46b46",o.fillRect(0,0,g,_),lu(o,g,_),an(o,g,_,18)}),M=gt(512,512,(o,g,_)=>{o.fillStyle="#b88365",o.fillRect(0,0,g,_),Or(o,g,_,!0),an(o,g,_,30)}),I=gt(768,256,(o,g,_)=>{o.fillStyle="#24181a",o.fillRect(0,0,g,_);for(let T=0;T<g;){const h=3+rt()*7,a=rt()*12+14;o.fillStyle=Kt(cu),o.fillRect(T,a,h-.7,_-a),o.fillStyle="#ffffda4a",o.fillRect(T+1,a,1.1,_);const S=Kt(["#20100b","#ffdfa3"]);o.fillStyle=S;for(let Q=0;Q<28;Q++)o.fillRect(T+h*.22,25+Q*4,h*.5,rt()*3);rt()>.42&&o.fillRect(T,174+rt()*40,h-1,rt()*13),T+=h}Or(o,g,_,!0),an(o,g,_,18)}),p=gt(768,512,(o,g,_)=>{o.fillStyle="#903434",o.fillRect(0,0,g,_);for(let T=0;T<6;T++){o.strokeStyle=["#dfb170","#431e21","#ebbf77","#522025","#f19654","#63272b"][T],o.lineWidth=[13,9,4,24,3,6][T];const h=[6,14,24,40,57,64][T];o.strokeRect(h,h,g-2*h,_-2*h)}for(let T=0;T<=_;T+=32)for(let h=0;h<=g;h+=32){const a=Math.min(h,g-h,T,_-T);a<29||a>46&&a<80||(o.save(),o.translate(h,T),o.rotate(Math.PI/4),o.fillStyle=a<50?"#eda965":(h+T)%64===0?"#c9724d":"#702727",o.fillRect(-5,-5,10,10),o.restore())}for(const T of[196,384,572]){o.save(),o.translate(T,256),o.scale(1,1.6),o.rotate(Math.PI/4);for(let h=0;h<6;h++){const a=[66,61,56,51,33,24][h];o.fillStyle=["#e3a25d","#392534","#e4b173","#462330","#f9bb76","#a03624"][h],o.fillRect(-a,-a,a*2,a*2)}o.restore()}an(o,g,_,85)}),P=gt(128,128,(o,g,_)=>{const T=o.createRadialGradient(64,64,0,64,64,64);for(const[h,a]of[[0,1],[.1,.7],[.3,.32],[.63,.09],[1,0]])T.addColorStop(h,`rgba(255,255,255,${a})`);o.fillStyle=T,o.fillRect(0,0,g,_)}),D=gt(256,256,(o,g,_)=>{const T=o.createRadialGradient(128,128,0,128,128,128);T.addColorStop(0,"#fff"),T.addColorStop(.52,"#fffc"),T.addColorStop(1,"#fff0"),o.fillStyle=T,o.fillRect(0,0,g,_)}),v=gt(512,512,o=>{o.fillStyle="#181418",o.fillRect(0,0,512,512),o.translate(256,256);for(let _=91;_<=254;_+=2)o.strokeStyle=Kt(["#352d34","#514044","#211b1e"]),o.beginPath(),o.arc(0,0,_,0,Math.PI*2),o.stroke();const g=o.createConicGradient(0,0,0,0);for(let _=0;_<2;_++)g.addColorStop(.5*_,"#00000015"),g.addColorStop(.5*_+.18,"#ffffff00"),g.addColorStop(.5*_+.22,"#fff5d547"),g.addColorStop(.5*_+.26,"#ffffff00");o.fillStyle=g,o.fillRect(-256,-256,512,512),o.fillStyle="#e66a38",o.beginPath(),o.arc(0,0,85,0,Math.PI*2),o.fill(),o.fillStyle="#fff1cb",o.font="28px Monoton",o.textAlign="center",o.fillText(mt.store.name.toUpperCase(),0,-20,128),o.font="bold 15px DM",o.fillText(mt.store.type.toUpperCase(),0,45,130)}),E=gt(1024,512,o=>{o.textAlign="center",o.shadowColor="#ff4021",o.fillStyle="#ffe0ad",o.translate(512,293),o.rotate(-.063);const g=[92,62,26,12,5];Ma(o,0,-88,720,216,g);for(const _ of g)o.shadowBlur=_,o.font="bold 54px DM",o.fillText(mt.store.type.toUpperCase().split("").join("  "),0,99)}),R=gt(512,684,(o,g,_)=>{o.fillStyle="#f4d3a0",o.fillRect(0,0,g,_),o.fillStyle="#822828",o.font="bold 80px Georgia",o.fillText("Liner",45,99),o.fillText("Notes",45,168),o.drawImage(v.image,330,58,136,136),o.fillRect(45,213,421,5),o.fillStyle="#3d2321",o.font="80px Script",o.fillText(mt.name,45,313,420),o.font="bold 23px DM",o.fillText(mt.role,45,376,420),o.font="21px DM";let T="",h=441;for(const a of mt.about.bio.split(" ")){if(o.measureText(T+a).width>415&&(o.fillText(T,45,h),T="",h+=30),h>615)break;T+=a+" "}o.fillText(T,45,h),an(o,g,_,22)}),N=gt(640,396,(o,g,_)=>{o.fillStyle="#732b32",o.fillRect(0,0,g,_),o.strokeStyle="#e7af7e",o.lineWidth=3,o.strokeRect(10,10,g-20,_-20),o.fillStyle="#ffe3ba",o.font="bold 74px Georgia",o.fillText(mt.name,40,92,408),o.font="24px DM",o.fillText(mt.role,40,132,416);for(const T of[44,15])o.beginPath(),o.arc(538,87,T,0,Math.PI*2),o.lineWidth=8,o.stroke();o.fillRect(40,238,560,1),o.font="bold 30px DM",o.fillText(mt.contact.email,40,292,552),o.font="21px DM",o.fillText(mt.contact.placeholder?"Placeholder contact details":"GitHub      LinkedIn",40,345)}),u=gt(320,82,(o,g,_)=>{o.fillStyle="#241616",o.fillRect(0,0,g,_),o.fillStyle="#f6b579",o.font="bold 47px DM",o.textAlign="center",o.fillText(mt.store.name.toUpperCase()+"   •   HI-FI",160,58,295)});return{atlas:c,projects:r,plaster:M,wood:d,spines:I,linen:p,disc:v,notes:R,neon:E,shade:D,glow:P,label:o=>gt(256,74,(g,_,T)=>{g.fillStyle="#ffdfa3",g.fillRect(0,0,_,T),g.strokeStyle="#673320",g.lineWidth=2,g.strokeRect(5,5,_-10,T-10),g.fillStyle="#471d16",g.textAlign="center",g.font="bold 38px DM",g.fillText(o,128,50,215)}),card:N,badge:u}}function Fr(e,n,t,i,c,r,d,M){e.textAlign="center",e.textBaseline="middle",e.font=c,e.shadowColor=r,e.fillStyle=d;for(const I of[76,44,24,10,2])e.shadowBlur=I,e.fillText(n,t,i,M);e.shadowBlur=0}function Ht(e,n,t,i,c,r){e.save(),e.translate(n,t),e.scale(i,c);const d=e.createRadialGradient(0,0,0,0,0,1);d.addColorStop(0,r),d.addColorStop(.35,r+"85"),d.addColorStop(1,r+"00"),e.fillStyle=d,e.fillRect(-1,-1,2,2),e.restore()}function du(){const{role:e,store:n}=mt,t=gt(2048,384,(p,P,D)=>{p.fillStyle="#351526",p.fillRect(0,0,P,D);for(let v=0;v<D;v+=8)p.fillStyle="#140f1d70",p.fillRect(0,v,P,3);Ht(p,545,190,740,275,"#ad2338"),Ht(p,1410,190,730,170,"#93203e"),p.lineWidth=8,p.strokeStyle="#ff9575",p.shadowColor="#ff3647",p.shadowBlur=18,p.beginPath(),p.roundRect(19,18,P-38,D-36,27),p.stroke(),p.shadowColor="#ff2638",p.fillStyle="#ffdbad",Ma(p,551,194,928,236,[76,44,24,10,2]),Fr(p,n.type.toUpperCase().split("").join(" "),1510,205,"bold 158px DM","#ff3e3d","#ffe1aa",878)}),i=gt(1024,600,(p,P,D)=>{const v=p.createLinearGradient(0,0,P,D);v.addColorStop(0,"#17253b88"),v.addColorStop(.32,"#291625b8"),v.addColorStop(.34,"#42243fc2"),v.addColorStop(.4,"#392840be"),v.addColorStop(.4,"#1e1020cf"),v.addColorStop(.88,"#4719349e"),v.addColorStop(1,"#443664b0"),p.fillStyle=v,p.fillRect(0,0,P,D),p.textAlign="center",p.textBaseline="middle",p.shadowColor="#1b0e1a",p.shadowBlur=12,p.fillStyle="#fff4d5";const E=e.split(/ (?=& )/);p.font="bold 116px DM",E.forEach((R,N)=>p.fillText(R,P/2,282+(N-(E.length-1)/2)*140,930)),p.strokeStyle="#ffdfa7",p.lineWidth=5,p.beginPath(),p.moveTo(185,475),p.lineTo(462,475),p.moveTo(561,475),p.lineTo(840,475),p.stroke(),p.font="55px Georgia",p.fillText("✦",512,477)}),c=gt(512,224,(p,P,D)=>{p.fillStyle="#201020",p.fillRect(0,0,P,D),p.strokeStyle="#20f8ff",p.shadowColor="#15eaff",p.shadowBlur=25,p.lineWidth=8,p.beginPath(),p.roundRect(14,14,P-28,D-28,31),p.stroke(),Fr(p,"OPEN",P/2,117,"bold 142px DM","#ff2075","#ffbcac",425)}),r=gt(1024,768,(p,P,D)=>{p.fillStyle="#241929",p.fillRect(0,0,P,D);for(let v=0;v<16;v++)for(let E=-1;E<8;E++){const R=E*128+v%2*64,N=v*48;p.fillStyle=`hsl(${343+rt()*20},${25+rt()*14}%,${23+rt()*13}%)`,p.fillRect(R+2,N+2,124,44),p.fillStyle="#ffaeac25",p.fillRect(R+2,N+2,124,3),p.fillStyle="#0f082552",p.fillRect(R+2,N+41,124,5)}an(p,P,D,23)}),d=gt(1536,1536,(p,P,D)=>{p.fillStyle="#090818",p.fillRect(0,0,P,D),p.globalCompositeOperation="lighter",Ht(p,740,800,683,646,"#191633"),Ht(p,990,748,448,406,"#06485a"),Ht(p,552,892,451,425,"#442164"),Ht(p,612,1030,310,272,"#541538"),Ht(p,803,956,288,241,"#b12b1b"),Ht(p,797,977,202,110,"#a9501d"),Ht(p,760,1112,375,401,"#28122e"),p.globalCompositeOperation="source-over",Ht(p,767,786,254,231,"#060412");const v=p.getImageData(0,0,P,D);for(let E=0;E<v.data.length;E+=4){const R=(rt()-.5)*Math.min(10,(v.data[E+2]-24)/3);for(let N=0;N<3;N++)v.data[E+N]+=R}p.putImageData(v,0,0)}),M=gt(384,512,(p,P,D)=>{p.fillStyle="#1a1821",p.fillRect(0,0,P,D),p.textAlign="center",p.font="84px Script",p.fillStyle="#fff2d8",p.fillText("Now",190,88),p.fillText("spinning",190,162),p.strokeStyle="#fff2d8",p.lineWidth=6,p.beginPath(),p.arc(192,305,103,0,Math.PI*2),p.stroke();for(const v of[72,85])p.beginPath(),p.arc(192,305,v,3.31,4.45),p.stroke(),p.beginPath(),p.arc(192,305,v,.15,1.34),p.stroke();p.fillStyle="#ff977a",p.beginPath(),p.arc(192,305,35,0,Math.PI*2),p.fill(),p.font="bold 38px DM",p.fillText("FEATURED  →",192,478),an(p,P,D,23)});return{marquee:t,glass:i,open:c,brick:r,asphalt:d,chalk:M,pointer:(p,P)=>gt(640,144,(D,v,E)=>{D.fillStyle=P,D.fillRect(0,0,v,E),D.fillStyle="#1b1222",D.font="900 108px DM",D.textAlign="center",D.textBaseline="middle",D.fillText(p,v/2,78,v-42)})}}const Rn=Math.PI,bn="#943349",It="#542237",Dt="#2d334b",xt="#191d31",Nt="#d59a57";function uu(e,n,t){const{tx:i,group:c,box:r,board:d,flat:M,cyl:I,ball:p,ring:P,ground:D,shadow:v,halo:E,plant:R,cover:N,piece:u}=t,l=du(),o=[],g=[],_=[],T=[],h=c(e,0,0,7.25);for(const[U,O,L,J,$,ce]of[[-3.7,3.66,10.5,"#ff7962",17,8.5],[8.17,4.68,5.75,"#5bdafa",25,10]]){const le=new la(J,$,ce,1.6);le.position.set(U,O,L),n.add(le)}const a=(U,O,L,J,$,ce,le,Te)=>r(U,O,L,J,$,ce,le,Te,null,!1),S=(U,O,L,J,$,ce,le,Te=!1)=>M(U,O,L,J,$,ce,le,"#fff",!1,Te),Q=(U,O,L,J,$,ce=!0)=>{const le=new ze(...O),Te=new ze(...L),qe=Te.clone().lerp(le,.5),Ue=I(U,qe.x,qe.y,qe.z,J,J,le.distanceTo(Te),$,ce,10);return Ue.quaternion.setFromUnitVectors(new ze(0,1,0),Te.sub(le).normalize()),Ue};function y(U,O,L,J,$,ce,le,Te){const qe=new Ft(new vn(ce,le,Te));qe.position.set(L,J,$),qe.visible=!1,qe.userData.id=O,U.add(qe),o.push(qe)}function B(U,O,L=.024){const J=new Yo(O.map($=>new ze(...$)));return u(U,new Ko(J,30,L,6,!1),xt,0,0,0),J}function j(U,O,L,J,$=1){I(U,O,L+.13*$,J,.048*$,.062*$,.12*$,xt),p(U,O,L,J,.088*$,"#fff4c2",!1).scale.y=1.2,E(U,O,L,J+.015,$*1.07,$*1.07,"#ff892e",.92)}function ne(U,O,L,J,$,ce){d(U,O,L,J,$+.14,$+.14,.084,It),r(U,O,L,J+.046,$+.063,$+.063,.026,"#f5d4a2"),N(U,O,L,J+.062,$,ce)}D(S(e,0,-.52,1.8,50,50,l.asphalt)),v(e,0,-.501,2,23,23),v(e,0,-.492,2,19,19),r(h,0,-.39,-4.28,13.38,.266,14.46,"#2b2738");for(let U=0;U<10;U++)for(let O=0;O<11;O++){const L=(U-4.5)*1.34,J=(O-5)*1.32-4.28;Math.abs(L)<5&&J<-.5&&J>-10.3||r(h,L,-.222,J,1.329,.113,1.304,Kt(["#50465d","#534359","#655366","#55485c"]))}r(h,0,-.16,-5.3,11.34,.23,10.83,xt);for(let U=0;U<11;U++)r(h,U-5,-.252,2.95,.978,.351,.23,"#847488");r(h,0,-.105,.34,3.82,.202,.9,It),a(h,0,-.033,.793,3.66,.024,.025,"#ffae5f");for(const U of[-1,1]){const O=U*3.46;r(h,O,.53,0,3.95,1.14,.28,bn);for(let L=-5;L<=5;L++)r(h,O+L*.349,.51,.153,.342,.82,.092,It);r(h,O,1.08,.078,4,.135,.51,"#ad5742"),r(h,O,1.016,.338,3.91,.042,.023,Nt),r(h,O,.053,.108,4.17,.161,.26,Dt);for(const L of[U*1.496,U*5.446])r(h,L,2.1,0,.25,4.35,.39,It),r(h,L,2.1,.203,.053,4.18,.05,Nt);r(h,O,3.88,.07,4,.14,.285,It),r(h,O,4.144,.008,4,.397,.195,bn);for(let L=0;L<3;L++){const J=c(h,O+(L-1)*1.098,1.679,-.247);J.rotation.x=-.12,r(J,0,0,0,1.031,1.031,.074,xt),N(J,0,0,.041,1.021,[4,11,14][L],U<0)}a(h,O,3.772,-.12,3.698,.055,.071,"#ffbc6a"),E(h,O,3.62,-.31,5.42,2.8,"#ff712b",.72),v(h,O,-.148,.28,6.5,1.6),r(h,O,1.007,-.314,3.886,.205,.999,It)}S(h,-3.458,2.398,.211,3.71,2.302,l.glass,!0),r(h,3.43,2.5,.015,.087,2.677,.192,It);for(const U of[3.78,4.95])Q(h,[U,3.91,.183],[4.35,3.366,.21],.017,Nt);r(h,4.35,3.027,.18,1.62,.796,.115,xt),S(h,4.35,3.027,.244,1.55,.742,l.open),E(h,4.35,3,.35,2.46,1.6,"#fa166a",.38);for(let U=0;U<4;U++)r(h,(U-1.5)*.731,4.063,.065,.686,.414,.16,Nt);r(h,0,3.747,.15,2.955,.21,.19,It);for(const U of[-1,1]){const O=c(n,1.356*U,0,7.39);for(const L of[0,-1.295*U])r(O,L,1.79,0,.128,3.575,.148,bn);for(const L of[.075,.918,3.524])r(O,-.644*U,L,0,1.23,.15,.145,bn);r(O,-.644*U,.515,0,1.19,.719,.108,It),r(O,-.644*U,.515,.068,1.059,.521,.065,bn);for(const L of[1.21,1.87])r(O,-U*1.16,L,.105,.108,.069,.206,Nt);I(O,-U*1.16,1.54,.209,.036,.036,.75,Nt),O.rotation.y=-U*.25,_.push(O)}for(let U=0;U<19;U++){const O=(U-9)*.602,L=U%2?"#b52d45":"#8f233b";r(h,O,4.227,.692,.603,.087,1.61,L).rotation.x=.465,r(h,O,3.779,1.413,.601,.229,.08,L),r(h,O,3.664,1.427,.599,.039,.088,"#ffd395"),r(h,O-.289,4.27,.717,.023,.031,1.63,"#ffaf7b").rotation.x=.465}for(const U of[-1,1])Q(h,[U*5.48,3.36,.11],[U*5.48,3.82,1.33],.043,Nt);for(let U=0;U<2;U++){const O=(U-1)*5.56,L=B(h,[[O,3.712,1.43],[O+2.78,3.539,1.48],[O+5.56,3.712,1.43]],.018);for(let J=0;J<7;J++){const $=L.getPoint((J+.5)/7);j(h,$.x,$.y-.11,$.z,.82)}}r(h,0,5.574,-5.26,11.24,1.82,10.72,It),r(h,0,5.584,.25,11.608,2.055,.51,Dt),r(h,0,5.584,.535,11.392,1.922,.124,Nt),S(h,0,5.584,.625,11.284,1.836,l.marquee),E(h,-2.532,5.65,1.287,7,3.7,"#ff3c29",.43),E(h,2.861,5.58,1.277,6,3.2,"#ff2350",.42);for(const U of[4.56,6.62])r(h,0,U,-5.232,11.75,.157,11.68,xt);a(h,0,6.719,.573,11.43,.04,.04,"#fa7180"),r(h,0,6.754,-5.25,11.55,.162,11.35,Dt);for(const U of[-1,1]){const O=c(h,5.593*U,0,-5.261,U*Rn/2);r(O,0,3.21,0,10.694,6.57,.088,"#ffecef",l.brick);for(const L of[.09,1.064,4.544,6.336])r(O,0,L,.111,10.835,.158,.251,Dt);for(let L=0;L<3;L++)ne(O,-U*3.49+L*U*2.234,2.88,.135,2.015,[7,4,6][L]);for(let L=0;L<2;L++){I(O,3.868*U+L*.312,3.224,.215,.087,.087,6.536,"#64708b");for(const J of[.56,2.034,4.039,5.754])I(O,3.868*U+L*.312,J,.212,.126,.126,.119,xt)}r(O,0,4.782,.23,10.981,.161,.432,xt),a(O,0,4.675,.349,10.819,.065,.087,"#5bebe8");for(const L of[-3,0,3])E(O,L,4.51,.42,4.6,1.68,"#22e7ff",.41);for(let L=0;L<5;L++){r(O,U*(L*2.047-4.1),5.594,.068,1.849,1.162,.18,xt);for(let J=0;J<4;J++)r(O,U*(L*2.047-4.1),5.246+J*.23,.179,1.665,.128,.13,"#46506b")}}const x=c(h,0,0,-10.672,Rn);r(x,0,3.236,0,11.28,6.68,.093,"#ffecef",l.brick),r(x,-3.418,1.866,.145,2.343,3.901,.227,xt),r(x,-3.418,1.788,.272,2.062,3.635,.155,"#485076");for(let U=0;U<8;U++)r(x,-3.418,2+U*.124,.374,1.753,.081,.098,Dt);for(let U=0;U<2;U++)for(let O=0;O<3;O++)ne(x,O*2.083-.766,1.555+U*2.146,.184,1.85,U*3+O+8);for(const U of[-4.6,-2.32,4.67])I(x,U,3.28,.464,.074,.074,6.59,Dt);r(x,0,5.612,.24,9.013,1.619,.26,xt),S(x,0,5.612,.388,8.899,1.533,l.marquee);for(const U of[-3.417,2.34])j(x,U,4.53,.422,1.8);function q(U,O,L,J=1){const $=c(h,U,O,L);$.scale.setScalar(J),r($,0,.798,0,2.723,1.606,1.374,"#81839c"),r($,0,.801,.705,2.537,1.389,.072,Dt),I($,-.512,.793,.765,.599,.599,.082,xt).rotation.x=Rn/2;for(let ce=0;ce<6;ce++){const le=c($,-.512,.793,.82);le.rotation.z=ce*Rn/3,r(le,.305,0,0,.464,.222,.033,"#596081")}for(let ce=0;ce<5;ce++)P($,-.512,.793,.85,.105+ce*.119,.017,"#85849b");for(let ce=0;ce<9;ce++)r($,.73,.258+ce*.139,.791,.79,.084,.123,"#83859d");for(const ce of[-1,1])r($,ce*1.102,.048,0,.233,.161,1.611,xt)}q(-2.079,6.872,-2.452,1.04),q(-4.396,6.87,-2.2,.625),q(-3.925,-.162,1.228,.59);for(const[U,O,L]of[[-4.661,10.384,-4.09],[4.654,9.169,-4.95],[-1.454,8.872,-7.84]]){I(h,U,(O+6.8)/2,L,.049,.078,O-6.8,Dt);for(let J=0;J<3;J++)r(h,U,O-.341-.37*J,L,.876+J*.43,.058,.058,Dt);p(h,U,O,L,.07,"#ff677a",!1),E(h,U,O,L,.684,.718,"#ff3672",.87)}for(let U=0;U<3;U++)B(h,[[-4.67,10.083-U*.38,-4.09],[-1.588,8.156-U*.22,-5.45],[1.434,7.756-U*.22,-5.01],[4.65,8.825-U*.09,-4.95]],.035);const Y=c(h,2.456,8.279,-.777,.175);for(const U of[-.996,.996])r(Y,U,-.815,0,.113,1.954,.27,xt);I(Y,0,0,0,1.821,1.821,.366,xt).rotation.x=Rn/2,u(Y,new hi(1.804,.065,10,96),"#6dffff",0,0,.219,null,!1),u(Y,new hi(1.69,.026,8,96),"#ff986c",0,0,.23,null,!1),E(Y,0,0,-.3,7.66,7.66,"#21caff",.57);const k=u(n,new ca(1.652,96),"#ffffff",2.499,8.279,6.717,i.disc,!1);k.rotation.y=.175,y(n,"featured",2.456,8.279,6.47,3.472,3.462,.5);for(let U=0;U<9;U++){const O=[.43,.744,1.197,1.734,.951,1.311,.666,.973,.53][U],L=a(n,-.461-.281*U,6.843+O*.5,7.262,.132,1,.133,U%2?"#ff667e":"#ffa674");T.push({bar:L,h:O})}R(h,-5.247,-.147,1.871,1.589),R(h,5.158,-.149,1.174,1.496),R(h,5.811,-.149,1.766,.876);for(const U of[-1,1]){R(h,U*5.088,6.884,-.986,.696);for(let O=0;O<3;O++){const L=5+Math.floor(rt()*10);for(let J=0;J<L;J++){const $=p(h,U*(5.66+.135*O),6.917-J*.158,.69+Math.sin(J*1.75)*.102,.166,Kt(["#78b451","#397558","#569451"]));$.scale.set(.77,1.16,.342),$.rotation.z=(J%2?.613:-.63)*U}}}const ie=c(h,3.29,.921,2.236,-.158);for(const U of[-1,1]){const O=c(ie,0,0,U*.294);O.rotation.x=-U*.246,d(O,0,0,0,1.647,1.896,.092);for(const L of[-.761,.761])d(O,L,-.079,0,.134,2.152,.151);U===1&&S(O,0,0,.055,1.378,1.732,l.chalk)}v(h,3.292,-.149,2.222,3.88,2.42),y(n,"featured",3.29,1,9.49,1.746,2.292,1.156),y(n,"store",0,3.22,1.917,11.331,6.861,10.823);const K=c(n,-7.288,-.52,10.041,.549);v(K,0,.036,0,3.9,3);for(let U=0;U<3;U++)r(K,0,.112+U*.148,0,1.183-U*.213,.193,1.181-U*.21,xt);I(K,0,3.742,0,.11,.16,6.731,Dt);for(const U of[.47,.66,1.611,5.92,6.438,7.22])I(K,0,U,0,.19,.19,.151,Nt);Q(K,[-1.348,6.777,0],[1.348,6.777,0],.091,Dt);for(const U of[-1,1])Q(K,[0,6.195,0],[U*.661,6.78,0],.055,Nt),I(K,U*1.168,6.528,0,.067,.067,.547,Dt),I(K,U*1.168,6.213,0,.171,.606,.351,It),I(K,U*1.168,6.031,0,.633,.633,.067,Nt),p(K,U*1.168,5.923,0,.391,"#fff6cc",!1),E(K,U*1.168,5.853,.317,3.31,3.31,U===1?"#ffaa51":"#ff4d78",1);const ee=B(e,[[-7.288,6.534,10.041],[-7.318,6.318,7.214],[-6.309,7.212,5.09],[-4.661,9.347,3.16]],.036);for(let U=2;U<10;U++){const O=ee.getPoint(U*.095);j(e,O.x,O.y-.14,O.z,.988)}const ae=[["work","Work","#ff8091"],["featured","Featured","#ffba66"],["about","About","#6de6ed"],["contact","Contact","#d6a7ff"]];for(const[U,[O,L,J]]of ae.entries()){let le=function(Te,qe,Ue,Ye){const Ze=new $o,Ne=[[-1.555,-.461],[1.36,-.461],[1.849,0],[1.36,.461],[-1.555,.461]];for(const[Xe,[W,oe]]of Ne.entries())Ze[Xe?"lineTo":"moveTo"]($*W*Te,oe*Te);return Ze.closePath(),u(ce,new Zo(Ze,{depth:.116,bevelSegments:1,bevelSize:.032,bevelThickness:.029}),Ue,0,0,qe,null,Ye)};const $=U%2?-1:1,ce=c(K,.124*$,4.731-1.153*U,.31);ce.rotation.z=$*.035,le(1,0,xt,!0),le(.9,.107,J,!1),S(ce,-$*.049,0,.272,2.56,.69,l.pointer(L,J)),y(ce,O,0,0,.121,3.392,.936,.432),E(ce,0,0,-.079,4.89,1.993,J,.32),g.push({id:O,sign:ce})}return{targets:o,signs:g,doors:_,record:k,meters:T}}async function pu(e,n){const t=await fu(n);n(72,"Setting up the listening station…");const i=new dn,c=new dn,r=[],d={};function M(W,oe,_e,xe,se,be,Oe){const Ge=new dn;return oe.updateWorldMatrix(!0,!1),Ge.position.set(_e,xe,se).applyMatrix4(oe.matrixWorld),oe.getWorldQuaternion(Ge.quaternion),c.add(Ge),d[W]={anchor:Ge,width:be,height:Oe},Ge}e.add(c);const I=new Map,p="#ffdbad",P="#c48669",D="#814138",v="#c58a42",E="#21191d",R=(W,oe,_e,xe,se)=>(oe.position.set(_e,xe,se),W.add(oe),oe),N=(W,oe,_e,xe,se=0)=>{const be=R(W,new dn,oe,_e,xe);return be.rotation.y=se,be};function u(W,oe=!0,_e=!1){const xe=[W==null?void 0:W.id,oe,_e].join("-");if(!I.has(xe)){const se=oe?ns:is;I.set(xe,new se({map:W||null,vertexColors:!0,transparent:_e,depthWrite:!_e}))}return I.get(xe)}function l(W,oe,_e,xe,se,be,Oe,Ge=!0,b=!1){const Pe=new ct(_e),Be=new Float32Array(oe.attributes.position.count*3);for(let Ke=0;Ke<Be.length;Ke+=3)Pe.toArray(Be,Ke);return oe.setAttribute("color",new vi(Be,3)),R(W,new Ft(oe,u(Oe,Ge,b)),xe,se,be)}const o=(W,oe,_e,xe,se,be,Oe,Ge,b,Pe)=>l(W,new vn(se,be,Oe),Ge,oe,_e,xe,b,Pe),g=(W,oe,_e,xe,se,be,Oe,Ge=p)=>o(W,oe,_e,xe,se,be,Oe,Ge,t.wood),_=(W,oe,_e,xe,se,be,Oe,Ge="#fff",b=!0,Pe=!1)=>l(W,new Si(se,be),Ge,oe,_e,xe,Oe,b,Pe),T=(W,oe,_e,xe,se,be,Oe,Ge,b=!0,Pe=32)=>l(W,new es(se,be,Oe,Pe),Ge,oe,_e,xe,null,b),h=(W,oe,_e,xe,se,be,Oe=!0,Ge=16)=>l(W,new ts(se,Ge,Math.ceil(Ge*.625)),be,oe,_e,xe,null,Oe),a=(W,oe,_e,xe,se,be,Oe)=>l(W,new hi(se,be,6,36),Oe,oe,_e,xe),S=W=>(W.rotation.x=-Math.PI/2,W);function Q(W,oe,_e,xe,se,be,Oe=!1){const Ge=_(W,oe,_e,xe,se,be,t.shade,"#1d0906",!1,!0);Ge.material.opacity=.63,Oe||S(Ge)}function y(W,oe,_e,xe,se,be,Oe="#ff882b",Ge=.47){const b=new Jo(new jo({map:t.glow,color:Oe,blending:ci,opacity:Ge,depthWrite:!1}));R(W,b,oe,_e,xe),b.scale.set(se,be,1)}const B=(W,oe,_e,xe,se,be,Oe)=>R(W,new la(se,be,Oe,1.6),oe,_e,xe);function j(W,oe,_e,xe,se,be,Oe,Ge){const b=R(oe,new Ft(new vn(be,Oe,Ge)),_e,xe,se);b.userData.id=W,r.push(b)}function ne(W,oe,_e,xe,se,be,Oe=!1){const Ge=Oe?t.projects[be%t.projects.length]:t.atlas,b=_(W,oe,_e,xe,se,se,Ge);if(!Oe){const Pe=b.geometry.attributes.uv;for(let Be=0;Be<4;Be++)Pe.setXY(Be,(be%4+.01+Pe.getX(Be)*.98)/4,(3-Math.floor(be/4)+.01+Pe.getY(Be)*.98)/4)}return b}function x(W,oe,_e,xe,se,be,Oe,Ge){const b=N(W,oe,_e,xe);g(b,0,Oe*.37,-.25,se,Oe*.74+.12,.09,D);for(let Pe=0;Pe<=Oe&&(g(b,0,Pe*.74,-.01,se,.064,.5),g(b,0,Pe*.74-.048,.194,se,.068,.09,P),o(b,0,Pe*.74+.018,.238,se,.011,.023,v),Pe!==Oe);Pe++)if(Pe)for(let Be=0;Be<be;Be++){const Ke=se/be,ve=(Be+.5)*Ke-se/2,at=Math.min(.652,Ke-.028),ye=N(b,ve,Pe*.74+.041+at*.5,.09);ye.rotation.x=-.15,o(ye,0,0,0,at,at,.025,E),ne(ye,0,0,.014,at,(Ge+Pe*3+Be)%16)}else{for(let Be=0;Be<3;Be++)_(b,(Be-1)*se/3,.36,.095,se/3,.69,t.spines);for(let Be=1;Be<3;Be++)g(b,(Be/3-.5)*se,.36,.08,.065,.73,.29)}for(const Pe of[-1,1])g(b,Pe*se/2,Oe*.37,-.02,.064,Oe*.74+.13,.51,P)}function q(W,oe,_e,xe,se){const be=N(W,oe,_e,xe);be.scale.setScalar(se),Q(be,0,.012,0,.89,.78),T(be,0,.225,0,.275,.205,.45,"#a6472c"),T(be,0,.415,0,.297,.29,.084,"#d97946"),T(be,0,.462,0,.265,.265,.015,"#332320");for(let Oe=0;Oe<28;Oe++){const Ge=N(be,0,.45,0,rt()*6.28),b=.36+rt()*.57,Pe=(.9-b)*1.6+rt()*.58;Ge.rotation.order="YXZ",Ge.rotation.x=Pe,T(Ge,0,b*.37,0,.007,.012,b*.78,"#686b27",!0,6);const Be=h(Ge,0,b*.92,0,.148,Kt(["#5a8c40","#295a33","#93a439","#334824","#487538"]),!0,9);Be.scale.set(.43+rt()*.38,1.1+rt()*.91,.15),Be.rotation.x=.25+rt()*.65}}function Y(W,oe,_e){const xe=N(i,W,oe,_e);T(xe,0,(4.8-oe)*.5,0,.013,.013,4.8-oe,E),T(xe,0,.18,0,.07,.076,.2,v),T(xe,0,.1,0,.135,.37,.23,"#5d2d24"),T(xe,0,-.02,0,.38,.38,.045,v),T(xe,0,-.046,0,.35,.35,.01,"#ffdda1",!1),h(xe,0,-.073,0,.089,"#fff5be",!1),y(xe,0,-.16,.15,1.9,1.6,"#ff9b37",.75),B(xe,0,-.18,0,"#ffb865",6.1,5.4)}e.background=new ct("#090818"),e.add(new Qo("#e5c6dc","#967197",1.06)),B(i,0,2.9,3.7,"#ffd7b9",5.5,7),o(i,0,2.4,-3.26,11,4.8,.3,"#dbbfb6",t.plaster),o(i,0,4.89,1.93,11,.19,10.6,"#956c62",t.wood);for(let W=0;W<35;W++)for(let oe=-1;oe<=1;oe++)g(i,oe*3.66,-.09,W*.302-3.1,3.656,.175,.298,Kt([P,"#ce9379","#b77d5d","#e7b48b"]));S(_(i,-.29,.003,1.45,5,3.56,t.linen));for(let W=-1;W<7;W+=2)g(i,0,4.685,W,11,.22,.16,D);for(const W of[-1,1]){o(i,W*5.46,2.4,1.9,.21,4.8,10.6,"#9f7566",t.plaster);const oe=N(i,5.34*W,0,1.2,-W*Math.PI/2);x(oe,0,.23,.28,7.8,11,4,W===1?0:4);for(let _e=-4;_e<=4;_e++)g(oe,_e,4.02,.05,.062,1.56,.05,P);for(const _e of[-3.8,3.8])q(oe,_e,.01,1.05,1.6);g(i,W*4.91,2.4,-2.94,.24,4.8,.22,D),g(i,W*2.6,4.01,-2.98,5.35,.18,.3,P)}x(i,-3.23,.23,-2.8,3.58,5,4,6),x(i,4.2,.23,-2.8,1.92,3,4,2),x(i,.97,.13,-2.8,4.54,6,1,3);for(let W=0;W<20;W++)g(i,-1.32+W*.225,2.48,-3.05,.216,3.1,.109,W%2?P:"#b06d61");for(const W of[-4.42,-1.88,4.12])q(i,W,3.24,-2.86,.71);q(i,-4.29,0,-1.47,1.8),q(i,4,0,-1.27,1.46),B(i,-2.38,2.43,-1.86,"#ffb577",2.14,3.42),Y(-2.9,3.27,-.2),Y(3.21,3.32,-.44),_(i,-.21,3.1,-2.97,3,1.5,t.neon,"#fff",!1,!0),y(i,-.22,3,-2.83,4.5,2.61,"#ff330e",.55),B(i,-.15,2.6,-2.1,"#ff6427",3.5,3.2);const k=N(i,2.03,2.42,-2.91);Q(k,0,-.07,-.076,2.7,2.97,!0),g(k,0,0,0,1.55,2.04,.087,"#6c3b32"),o(k,0,0,.041,1.47,1.96,.03,v),_(k,0,0,.059,1.402,1.885,t.notes),M("wall",k,0,0,.061,1.406,1.89),j("about",k,0,0,0,1.56,2.05,.2),o(k,0,1.14,.18,.076,.08,.34,v),o(k,0,1.11,.34,.88,.1,.13,v),o(k,0,1.053,.34,.83,.02,.09,"#fff1bb",null,!1),B(k,0,.65,.61,"#ffbc6f",1.65,2.5);const ie=N(i,-.48,0,-1.62);Q(ie,0,.012,0,4.9,2.4),g(ie,0,.53,0,2.76,1.04,.84,P),g(ie,0,1.084,0,2.92,.1,.96),o(ie,0,.59,.427,2.61,.84,.026,E),_(ie,0,.439,.45,2.54,.56,t.spines),g(ie,0,.727,.46,2.68,.048,.11),o(ie,0,.866,.5,2.19,.22,.12,"#b5a49a"),o(ie,-.18,.883,.566,1.02,.1,.02,"#2f2824");for(let W=0;W<19;W++)o(ie,-.63+W*.05,.887,.58,.008,.04,.01,"#ffbd54",null,!1);for(const W of[-.94,.55,.74,.93])T(ie,W,.878,.58,.069,.069,.066,"#403133").rotation.x=Math.PI/2;for(const W of[-1,1]){const oe=N(ie,1.077*W,1.161,-.028,-W*.24);Q(oe,0,-.019,0,1.14,1),g(oe,0,.465,0,.61,.93,.57),o(oe,0,.466,.29,.552,.879,.025,"#563325");for(const[_e,xe]of[[.339,.221],[.709,.103]])T(oe,0,_e,.32,xe,xe,.069,E).rotation.x=Math.PI/2,a(oe,0,_e,.352,xe*.959,.011,v),a(oe,0,_e,.362,xe*.797,.016,"#43332e"),h(oe,0,_e,.37,xe*.371,"#382b28").scale.z=.48}const K=Math.max(0,mt.projects.findIndex(W=>W.id===mt.featured)),ee=N(ie,0,2.023,-.553);g(ee,0,0,-.18,1.492,1.145,.41,p),o(ee,0,0,.043,1.433,1.081,.072,E),o(ee,0,.045,.082,1.349,.949,.029,"#131d20"),ne(ee,0,.045,.101,.917,K,!0);for(const W of[-1,1])for(let oe=0;oe<10;oe++)o(ee,.563*W,-.294+oe*.074,.102,.137,.024,.003,"#655042");g(ee,0,-.61,-.125,1.5,.098,.574,P),_(ee,0,-.474,.103,.24,.062,t.badge,"#fff",!1);for(const W of[-1,1])o(ee,.248*W,-.476,.093,.183,.005,.018,v);for(let W=0;W<3;W++)T(ee,.465+W*.09,-.477,.101,.03,.03,.043,W===2?"#ffa555":v,W!==2).rotation.x=Math.PI/2;M("tv",ee,0,.045,.106,1.325,.936),o(ie,0,1.208,.02,1.35,.14,.826,E),o(ie,0,1.279,.02,1.318,.035,.793,"#c7b6a0"),T(ie,-.13,1.329,.022,.371,.371,.079,E);const ae=l(c,new ca(.366,64),"#fff",-.61,1.372,-1.598,t.disc);S(ae),T(ie,-.13,1.386,.022,.015,.015,.04,v),T(ie,.467,1.355,-.231,.093,.093,.136,E);const U=N(ie,.467,1.441,-.231,-.49);o(U,0,0,.22,.027,.03,.519,"#e3d6c1"),o(U,0,-.025,.493,.092,.07,.12,"#482d27"),T(ie,-.556,1.322,.308,.043,.043,.052,"#aa3722"),j("featured",ie,0,1.37,-.157,2.91,2.5,1.26),y(ie,0,1.96,-.18,2.3,1.55,"#ff7827",.18),B(ie,0,1.96,.35,"#ffbd77",.95,1.62);const O=N(i,-2.163,0,.964,.19);Q(O,0,.014,0,5.35,2.83),g(O,0,.508,0,3.08,.94,1.27,P),g(O,0,.496,.632,2.99,.76,.04,D),g(O,0,.884,0,3.16,.081,1.364),g(O,0,1.024,.606,3.14,.316,.062),g(O,0,1.173,.641,3.15,.042,.074,P),g(O,0,1.19,-.606,3.14,.592,.065,P);const L=["#ffdc9e","#733425","#aa7748","#98341e","#364d59","#ffecc2","#b1573c"];M("rack",O,0,1.585,.47,3.16,.93).rotateX(-.19);const $=[];for(let W=0;W<=4;W++){const oe=(W-2)*.768;if(g(O,oe,1.047,0,.043,.31,1.237),g(O,oe,.475,.688,.052,.82,.085,P),W===4)break;_(O,oe+.384,.492,.681,.714,.704,t.spines);const _e=M("lp"+W,O,oe+.384,1.36,.47,.653,.653);_e.rotateX(-.19),o(_e,0,0,-.018,.665,.665,.033,"#ffd699");const xe=ne(_e,0,0,0,.653,W,!0);$.push({sleeve:_e,image:xe,slot:W});for(let se=1;se<27;se++){const be=N(O,oe+.38+rt()*.012,1.275+se*.011+rt()*.03,.437-se*.036);be.rotation.x=-.21-rt()*.074,be.rotation.z=(rt()-.5)*.06,o(be,0,0,0,.66,.65,.027,Kt(L)),se===1&&ne(be,0,0,.014,.648,4+W),(se===13||se===25)&&_(be,0,.364,.019,.36,.108,t.label(se===13?["JAZZ","INDIE","SOUL","POP"][W]:["A – E","F – L","M – R","S – Z"][W]))}_(O,oe+.389,1.03,.643,.357,.098,t.label(["₹ 690","₹ 520","₹ 750","₹ 480"][W]))}j("work",O,0,.97,0,3.199,1.914,1.37),q(i,-3.89,.01,.93,1.3);const ce=N(i,2.462,0,.498,-.28);Q(ce,0,.014,0,4.69,2.64),g(ce,0,.557,0,2.26,1.101,1.07,P);for(let W=0;W<15;W++)g(ce,(W-7)*.15,.613,.539,.143,1.04,.062,W%2?P:"#d29c83");g(ce,0,.097,0,2.37,.138,1.155,D),g(ce,0,1.114,0,2.43,.158,1.22,D),g(ce,0,1.194,0,2.494,.082,1.279),o(ce,0,1.104,.617,2.395,.022,.035,v);const le=N(ce,.63,1.235,-.115,-.17);Q(le,0,.008,0,1.35,1),o(le,0,.097,0,.723,.192,.608,"#573632"),o(le,0,.1,.313,.633,.082,.02,E),o(le,0,.238,0,.68,.147,.55,"#b5aa8f"),o(le,0,.404,-.145,.644,.35,.286,"#c9b799"),o(le,0,.45,.005,.496,.158,.03,"#34312c"),_(le,0,.452,.026,.402,.109,t.label(mt.store.name.toUpperCase()));for(let W=0;W<7;W++)for(let oe=0;oe<3;oe++)o(le,(W-3)*.078,.321,.066+.074*oe,.063,.028,.058,W===6?"#9c4230":E);T(le,0,.583,-.144,.068,.068,.319,"#e6d9bc").rotation.z=Math.PI/2;const Te=N(ce,-.082,1.517,.346,-.09);Te.rotateX(-.18),g(Te,0,0,0,.877,.569,.08);for(let W=0;W<4;W++)o(Te,0,0,.047+.009*W,.839,.519,.008,W%2?"#fcdaa5":P);_(Te,0,0,.081,.826,.502,t.card,"#fff",!1),M("card",Te,0,0,.083,.833,.515),q(ce,.976,1.237,.286,.41);const qe=N(ce,-.72,1.237,-.08);Q(qe,0,.01,0,.88,.65),T(qe,0,.038,0,.151,.197,.075,v),T(qe,0,.352,0,.022,.033,.6,v),h(qe,0,.19,0,.066,v),T(qe,0,.655,0,.158,.302,.269,"#ff9f42",!1),T(qe,0,.52,0,.304,.304,.02,"#ffe498",!1),h(qe,0,.812,0,.037,v),B(qe,0,.418,0,"#ffac45",1.43,1.98),y(qe,0,.568,.22,1.3,1.11,"#ff9223",.61),j("contact",ce,0,1,0,2.48,2.01,1.29),q(i,3.84,0,1.658,1.34);const Ue=N(c,-.38,3.955,-.833);T(i,-.38,4.424,-.833,.035,.035,.76,E),T(i,-.38,4.072,-.833,.13,.169,.184,v),T(i,-.38,3.97,-.833,.211,.197,.126,E);for(let W=0;W<5;W++){const oe=N(Ue,0,0,0,W*Math.PI*.4);g(oe,.825,0,0,1.32,.041,.3,"#bb8358").rotation.x=.19,o(oe,.213,0,0,.339,.062,.094,v)}const Ye=new dn;e.add(Ye);const Ze=new dn,Ne=uu(Ze,Ye,{tx:t,group:N,box:o,board:g,flat:_,cyl:T,ball:h,ring:a,ground:S,shadow:Q,halo:y,plant:q,cover:ne,piece:l});return Xe(i,e),Xe(Ze,Ye),n(89,"Switching on the neon…"),{fan:Ue,spinning:ae,targets:r,street:Ye,exterior:Ne,prints:d,sleeves:$,covers:t.projects};function Xe(W,oe){W.updateMatrixWorld(!0);const _e=new Map,xe=[];W.traverse(se=>{if(se.isLight||se.isSprite||se.userData.id)xe.push(se);else if(se.isMesh){const be=_e.get(se.material)||[];be.push(se.geometry.applyMatrix4(se.matrixWorld)),_e.set(se.material,be)}});for(const se of xe)se.userData.id?(se.matrixWorld.decompose(se.position,se.quaternion,se.scale),se.removeFromParent(),se.updateMatrixWorld()):oe.attach(se);for(const[se,be]of _e){const Oe=su(be);oe.add(new Ft(Oe,se)),be.forEach(Ge=>Ge.dispose())}}}const hu={work:{spot:[-2.05,1.32,1.125]},featured:{spot:[-.49,1.56,-1.28]},about:{spot:[2.05,2.45,-2.71]},contact:{spot:[2.54,1.624,.47]}};async function gu(e,n,t,i,c,r,d){const M=new ru({canvas:e,context:n,antialias:!0,alpha:!1});M.debug.onShaderError=()=>{throw new Error("3D shader compilation failed")};const I=new rs,p=await pu(I,r),{spinning:P,fan:D,targets:v,street:E,exterior:R}=p,N=ou(p,t,Ke);let u=!1;r(94,"Lighting up the street…");const{clamp:l,lerp:o,smoothstep:g}=pn,_=e.parentElement,T=new as("#391921",.026),h=[...document.querySelectorAll(".street-label")];let a=!0,S=.354,Q=.178,y=1,B=0,j=0,ne=0,x=0,q="",Y=0,k=0;const ie=document.querySelector(".sound"),K=new ze,ee=new ze,ae=new ze,U=new ze,O=new Map,L=C=>g(C,0,1),J=C=>Math.atan2(Math.sin(C),Math.cos(C)),$=new kn(54,1,.048,420),ce=new os,le=new Rt,Te=[...document.querySelectorAll(".spot")].map(C=>({element:C,pos:new ze(...hu[C.dataset.id].spot)})),qe=new ze,Ue=new ze,Ye=new ze,Ze=new ze;let Ne,Xe,W=0,oe=0,_e,xe=54,se=!1,be=!0,Oe=0,Ge=0,b=0,Pe,Be=!0;function Ke(){if(!se)return;const C=Ne<Xe;if(a&&B>0){be=!0,he();return}if(_e)xe=N.fit(Ne,Xe,Ue,Ye);else{const F=Ne/Xe,re=C?6.21:6.56;qe.set(C?-.08:-.24,C?1.55:1.69,-.51);const A=(C?.099:.327)+W;Ue.set(qe.x+Math.sin(A)*re,(C?3.45:2.8)+oe*1.65,qe.z+Math.cos(A)*re),Ye.copy(qe),Ye.y-=oe*.77,xe=C?pn.clamp(103-39*F,65,90):pn.clamp(pn.radToDeg(2*Math.atan(4.32/((re-.8)*F))),50,67)}be=!0,he()}function ve(){if(se&&(Ne=e.clientWidth,Xe=e.clientHeight,!(!Ne||!Xe))){if(M.setPixelRatio(Math.min(devicePixelRatio,1.6,Math.sqrt(21e5/(Ne*Xe)))),M.setSize(Ne,Xe,!1),$.aspect=Ne/Xe,!a)for(const C of Te)C.width=C.element.offsetWidth,C.height=C.element.offsetHeight;Ke()}}function at(C,F){a?(S=J(S+C),Q=l(Q+F,.02,.68)):(W=l(W+C,-.72,.466),oe=l(oe+F,-.44,.71)),Ke()}function ye(C){var F;return le.set(C.clientX/Ne*2-1,1-2*C.clientY/Xe),ce.setFromCamera(le,$),(F=ce.intersectObjects(a?R.targets:v,!1)[0])==null?void 0:F.object.userData.id}e.addEventListener("pointerdown",C=>{if(C.button===0){if(O.set(C.pointerId,new Rt(C.clientX,C.clientY)),e.setPointerCapture(C.pointerId),O.size>1){Pe&&(Pe.active=!0);return}Pe={id:C.pointerId,x:C.clientX,y:C.clientY,startX:C.clientX,startY:C.clientY,active:!1}}}),e.addEventListener("pointermove",C=>{var F,re;if(a&&O.size===2){const[A,Z]=[...O.values()],X=A.distanceTo(Z);(F=O.get(C.pointerId))==null||F.set(C.clientX,C.clientY),y=l(y*A.distanceTo(Z)/Math.max(1,X),.74,1.64),Pe&&(Pe.x=C.clientX,Pe.y=C.clientY),Ke();return}if((re=O.get(C.pointerId))==null||re.set(C.clientX,C.clientY),!Pe){if(_.classList.contains("travelling"))return;q=ye(C)||"",e.style.cursor=q?"pointer":"grab",a&&!t.matches&&(x=(C.clientX/Ne-.5)*.103),he();return}C.pointerId===Pe.id&&(!Pe.active&&Math.hypot(C.clientX-Pe.startX,C.clientY-Pe.startY)<5||(Pe.active=!0,e.style.cursor="grabbing",at(-(C.clientX-Pe.x)*(a?5.4:1.65)/Ne,(C.clientY-Pe.y)*(a?.96:1.43)/Xe),Pe.x=C.clientX,Pe.y=C.clientY))}),e.addEventListener("pointerup",C=>{if(O.delete(C.pointerId),C.pointerId!==(Pe==null?void 0:Pe.id))return;const F=!Pe.active&&ye(C);Pe=null,e.style.cursor="",F&&!_.classList.contains("travelling")&&i(F)}),e.addEventListener("lostpointercapture",C=>{O.delete(C.pointerId),C.pointerId===(Pe==null?void 0:Pe.id)&&(Pe=null),e.style.cursor=""}),e.addEventListener("pointerleave",()=>{q="",x=0,he()}),e.addEventListener("wheel",C=>{a&&(C.preventDefault(),y=l(y*Math.exp(-C.deltaY*.001),.74,1.64),Ke())},{passive:!1}),h.forEach(C=>{C.onfocus=()=>{q=C.dataset.sign,S=.354,y=1,Q=.178,Ke()},C.onblur=()=>{q="",he()}}),e.addEventListener("keydown",C=>{if(a&&["Home","-","=","+"].includes(C.key)){C.key==="Home"?(S=.354,Q=.178,y=1):y=l(y+(C.key==="-"?-.11:.11),.74,1.64),C.preventDefault(),Ke();return}const F={ArrowLeft:[.115,0],ArrowRight:[-.115,0],ArrowUp:[0,-.1],ArrowDown:[0,.1],Home:[-W,-oe]}[C.key];F&&(C.preventDefault(),at(...F))});function Ve(){const C=[];for(const F of Te){Ze.copy(F.pos).project($);const re=l((Ze.x+1)*Ne*.5-F.width*.5,10,Ne-F.width-10),A=Math.min(124,Xe*.17),Z=Xe-F.height-Math.min(118,Xe*.2),X=l((1-Ze.y)*Xe*.5-F.height*.5,A,Z),me=C.filter(Re=>re<Re.x+Re.width+8&&re+F.width+8>Re.x),pe=[X,A,Z,...me.flatMap(Re=>[Re.y-F.height-10,Re.y+Re.height+10])].sort((Re,He)=>Math.abs(Re-X)-Math.abs(He-X)).find(Re=>Re>=A&&Re<=Z&&me.every(He=>Re+F.height+8<=He.y||Re>=He.y+He.height+8))??X;C.push({x:re,y:pe,width:F.width,height:F.height}),F.element.style.transform=`translate3d(${Math.round(re)}px,${Math.round(pe)}px,0)`}}const m=new ze;let s=S,G=Q,fe=y;function te(C){const F=Be||t.matches?1:1-Math.exp(-C*10.5),re=a?0:1;B=t.matches?re:B+l(re-B,-C/1.54,C/1.54),Math.abs(B-re)<.001&&(B=re);const A=B!==re;_.classList.toggle("travelling",A);const Z=B<1;E.visible=Z,I.fog=Z?null:T;const X=Z?1:F;$.position.lerp(Ue,X),m.lerp(Ye,X),$.fov+=(xe-$.fov)*X;let me=$.fov,ue=0;if(Z){ne+=(x-ne)*F,s+=J(S-s)*F,G+=(Q-G)*F,fe+=(y-fe)*F;const pe=Ne/Xe,Re=pe<.81,He=t.matches?0:ne+Math.sin(j*.48)*.025,de=L(B/.47),Fe=L(B/.83),ke=L((B-.57)/.43),Me=g(B,.08,.54),tt=J(s+He)*(1-de),pt=o(4.14,2.05,de),Bt=Math.max(38.5,43.1/pe)/fe,fn=o(Bt+Y*4.5,4.25,Fe),tn=(G+.043*Y)*(1-de),Nn=-(1-de)*(1.36+.5*(1-g(pe,.75,1.35)));K.set(Nn+fn*Math.sin(tt)*Math.cos(tn),pt+fn*Math.sin(tn),2.72+fn*Math.cos(tt)*Math.cos(tn)),ee.set(Nn,pt,o(2.72,-1,de)),U.copy(K).lerp(Ue,ke),ae.copy(ee).lerp(Ye,ke),$.position.copy(U),$.lookAt(ae),ue=o(Re?.081:.069,0,de),me=o(29.5,xe,g(B,.28,1)),k=o(k,q==="store"&&!t.matches?.38:0,F),R.doors.forEach((zt,bt)=>{zt.rotation.y=(bt===0?1:-1)*(.16+k*(1-Me)+Me*1.44)}),R.record.rotation.z=-j*.54;const En=ie.getAttribute("aria-pressed")==="true";R.meters.forEach(({bar:zt,h:bt},Zt)=>{const yn=Math.sin(j*(En?6:2.4)+Zt*1.35),Mn=bt*(t.matches?1:1+(En?.36:.1)*yn);zt.scale.y=Mn,zt.position.y=6.843+Mn/2});for(const{id:zt,sign:bt}of R.signs){const Zt=q===zt;bt.scale.setScalar(o(bt.scale.x,Zt?1.135:1,F)),bt.position.z=Zt?.57:.31}Y*=Math.exp(-C*3.7)}else $.lookAt(m);$.fov=me,$.setViewOffset(Ne,Xe,0,ue*Xe,Ne,Xe),$.updateMatrixWorld(),!_e&&!a&&Ve(),be=A||!Z&&F!==1&&($.position.distanceTo(Ue)>.001||m.distanceTo(Ye)>.001||Math.abs($.fov-xe)>.015),!be&&!Z&&($.position.copy(Ue),$.lookAt(Ye),$.fov=xe,$.updateProjectionMatrix(),$.updateMatrixWorld()),Be=!1}function ge(C){if(Oe=0,!se||document.hidden)return;if(!be&&C-b<32){he();return}const F=Math.min(.2,Math.max(0,(C-Ge)/1e3));Ge=b=C;try{t.matches||(j+=F),(be||a)&&te(F),t.matches||(D.rotation.y+=F*.56,P.rotation.z-=F*1.42);const re=B>.94&&$.position.distanceTo(Ue)<.49&&Math.abs($.fov-xe)<8;N.update($,Ne,Xe,F,re),M.render(I,$),u||(u=!0,d()),(be||!t.matches)&&he()}catch(re){se=!1,c(re)}}function he(){!Oe&&se&&!document.hidden&&(Oe=requestAnimationFrame(ge))}return window.addEventListener("resize",ve),t.addEventListener("change",Ke),document.addEventListener("visibilitychange",he),{show(C,F){const re=C==="home"&&!F;se||(Be=!0,Ge=performance.now(),B=re?0:1,Y=t.matches?0:1),re&&se&&B===1&&(Ue.copy($.position),Ye.copy(m),xe=$.fov),se=!0,q="",_e=F,a=re,N.show(F),e.tabIndex=F?-1:0,e.setAttribute("aria-hidden",String(!!F)),e.setAttribute("aria-label",re?"Street view. Drag or use arrow keys to rotate. Tab to visit a sign.":"Shop interior. Drag or use arrow keys to look around. Tab to explore the objects."),ve()},stop(){se=!1,N.show(""),cancelAnimationFrame(Oe),Oe=0,Pe=null,O.clear()}}}export{gu as createShop};
