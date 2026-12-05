// Engine: renderer, two-tone world materials, character cards, ink + lens post, final grade.
import * as THREE from 'three';
import { Pen } from './lib/toon.js';

export const W = 1080, H = 1920, NOINK = 3, SU = 0.00216;

export const canvas = document.getElementById('gl');
export const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true });
renderer.setPixelRatio(1); renderer.setSize(W, H, false);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;

export const scene = new THREE.Scene();
export const camera = new THREE.PerspectiveCamera(40, W / H, 0.05, 200);
camera.layers.enable(NOINK);

// ---------------- two-tone world shading (from the bridge engine) ----------------
export const TONE = {
  uLitCol: { value: new THREE.Vector3(1.45, 1.4, 1.3) }, uShadeCol: { value: new THREE.Vector3(0.6, 0.6, 0.8) },
  uShadeLift: { value: new THREE.Vector3(0.03, 0.035, 0.06) }, uLambert: { value: 0.35 }, uSideK: { value: 0.86 }, uTerm: { value: 0.22 },
  uSat: { value: 1.05 },
};
const LFB = THREE.ShaderChunk.lights_fragment_begin
  .replace('directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ]',
    'sunVis = ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ]')
  .replace('vDirectionalShadowCoord[ i ] ) : 1.0;', 'vDirectionalShadowCoord[ i ] ) : 1.0;\n\t\tdirectLight.color *= sunVis;');
if (!LFB.includes('directLight.color *= sunVis')) throw new Error('LFB patch failed');
const TWO = `
#if NUM_DIR_LIGHTS > 0
{
  vec3 sunV = directionalLights[ 0 ].direction;
  vec3 upV = normalize( ( viewMatrix * vec4( 0.0, 1.0, 0.0, 0.0 ) ).xyz );
  float ndl = max( dot( geometryNormal, sunV ), 0.0 );
  float sunTerm = sunVis * smoothstep( 0.0, uTerm, ndl );
  float skyK = mix( uSideK, 1.0, 0.5 + 0.5 * dot( geometryNormal, upV ) );
  vec3 lit = uLitCol * mix( 1.0, ndl, uLambert );
  vec3 alb = max( mix( vec3( dot( diffuseColor.rgb, vec3( 0.2126, 0.7152, 0.0722 ) ) ), diffuseColor.rgb, uSat ), 0.0 );
  reflectedLight.directDiffuse = alb * mix( uShadeCol, lit, sunTerm ) * skyK + uShadeLift * ( 1.0 - sunTerm );
  reflectedLight.indirectDiffuse = vec3( 0.0 );
}
#endif
`;
const DECL = '#include <common>\nuniform vec3 uLitCol; uniform vec3 uShadeCol; uniform vec3 uShadeLift; uniform float uLambert; uniform float uSideK; uniform float uTerm; uniform float uSat;';
export function twoTone(m) {
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, TONE);
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', DECL)
      .replace('#include <lights_fragment_begin>', 'float sunVis = 1.0;\n' + LFB)
      .replace('#include <lights_fragment_end>', '#include <lights_fragment_end>\n' + TWO);
  };
  m.customProgramCacheKey = () => 'twoTone1';
  return m;
}
const matCache = new Map();
/** world material: colour hex and/or painted map */
export function mat(color = '#ffffff', map = null, extra = {}) {
  const k = color + (map ? map.uuid : '') + JSON.stringify(extra);
  if (matCache.has(k)) return matCache.get(k);
  const m = twoTone(new THREE.MeshLambertMaterial({ color, map, ...extra }));
  matCache.set(k, m); return m;
}
/** unlit material (window views, screens, glowing things) */
export function flat(color = '#ffffff', map = null) {
  return new THREE.MeshBasicMaterial({ color, map });
}

export const sun = new THREE.DirectionalLight(0xffffff, 1);
sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.02;
Object.assign(sun.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8, near: 0.5, far: 40 });
scene.add(sun, sun.target);

/** add a mesh: geometry, material, position, shadows */
export function add(parent, geo, m, x = 0, y = 0, z = 0, opts = {}) {
  const mesh = new THREE.Mesh(geo, m);
  mesh.position.set(x, y, z);
  if (opts.ry) mesh.rotation.y = opts.ry;
  if (opts.rx) mesh.rotation.x = opts.rx;
  if (opts.rz) mesh.rotation.z = opts.rz;
  mesh.castShadow = opts.cast ?? true; mesh.receiveShadow = opts.recv ?? true;
  parent.add(mesh); return mesh;
}
/** box from min corner + size, with UVs tiled at `tile` metres (0 = stretch) */
export function box(parent, m, x0, y0, z0, sx, sy, sz, tile = 0, opts = {}) {
  const g = new THREE.BoxGeometry(sx, sy, sz);
  if (tile) {
    const uv = g.attributes.uv, pos = g.attributes.position, nrm = g.attributes.normal;
    for (let i = 0; i < uv.count; i++) {
      const nx = Math.abs(nrm.getX(i)), ny = Math.abs(nrm.getY(i));
      const px = pos.getX(i) + x0 + sx / 2, py = pos.getY(i) + y0 + sy / 2, pz = pos.getZ(i) + z0 + sz / 2;
      if (nx > 0.5) uv.setXY(i, pz / tile, py / tile); else if (ny > 0.5) uv.setXY(i, px / tile, pz / tile); else uv.setXY(i, px / tile, py / tile);
    }
  }
  return add(parent, g, m, x0 + sx / 2, y0 + sy / 2, z0 + sz / 2, opts);
}

// ---------------- character cards ----------------
const blobTex = (() => {
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, 'rgba(20,12,24,0.55)'); gr.addColorStop(0.5, 'rgba(20,12,24,0.38)'); gr.addColorStop(1, 'rgba(20,12,24,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c); return t;
})();

export class Card {
  constructor(parent, cw = 600, ch = 1000) {
    this.cv = document.createElement('canvas'); this.cv.width = cw; this.cv.height = ch;
    this.g = this.cv.getContext('2d');
    this.tex = new THREE.CanvasTexture(this.cv); this.tex.colorSpace = THREE.SRGBColorSpace; this.tex.anisotropy = 8;
    this.mat = new THREE.MeshBasicMaterial({ map: this.tex, alphaTest: 0.5, side: THREE.DoubleSide });
    const geo = new THREE.PlaneGeometry(cw * SU, ch * SU); geo.translate(0, (ch / 2 - (ch - 25)) * -SU, 0);
    this.mesh = new THREE.Mesh(geo, this.mat); this.mesh.layers.set(NOINK);
    this.blob = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: blobTex, transparent: true, depthWrite: false }));
    this.blob.rotation.x = -Math.PI / 2; this.blob.layers.set(NOINK); this.blob.renderOrder = 1;
    parent.add(this.mesh, this.blob); this.key = '';
  }
  /** draw(fn) only when key changes */
  update(key, draw) {
    if (key === this.key) return;
    this.key = key; this.g.clearRect(0, 0, this.cv.width, this.cv.height);
    draw(new Pen(this.g)); this.tex.needsUpdate = true;
  }
  place(x, y, z, cam, { flip = false, scale = 1, tint = '#ffffff', blob = 0.55, blobY = null } = {}) {
    this.mesh.visible = this.blob.visible = true;
    this.mesh.position.set(x, y, z); this.mesh.rotation.y = Math.atan2(cam.position.x - x, cam.position.z - z);
    this.mesh.scale.set(flip ? -scale : scale, scale, scale);
    this.mat.color.set(tint);
    this.blob.visible = blob > 0;
    this.blob.position.set(x, (blobY ?? y) + 0.004, z); this.blob.scale.set(blob * scale, blob * 0.6 * scale, 1);
  }
  hide() { this.mesh.visible = this.blob.visible = false; }
}

// ---------------- post ----------------
const FS = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
const fsScene = new THREE.Scene(); const fsQuad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); fsScene.add(fsQuad);
const VERT = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }';
function pass(m, target) { fsQuad.material = m; renderer.setRenderTarget(target); renderer.render(fsScene, FS); }

const rtOpt = (extra = {}) => ({ type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, ...extra });
const rtMain = new THREE.WebGLRenderTarget(W, H, rtOpt({ samples: 4, depthTexture: new THREE.DepthTexture(W, H, THREE.FloatType) }));
const rtN = new THREE.WebGLRenderTarget(W, H, rtOpt({ minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, depthTexture: new THREE.DepthTexture(W, H, THREE.FloatType) }));
const rtMask = new THREE.WebGLRenderTarget(W, H, rtOpt());
const rtA = new THREE.WebGLRenderTarget(W, H, rtOpt());
const rtB = new THREE.WebGLRenderTarget(W, H, rtOpt());

const normalMat = new THREE.ShaderMaterial({
  vertexShader: `#include <common>
varying vec3 vN; varying vec3 vV;
void main() {
  #include <beginnormal_vertex>
  #include <defaultnormal_vertex>
  vN = transformedNormal;
  #include <begin_vertex>
  #include <project_vertex>
  vV = mvPosition.xyz;
}`,
  fragmentShader: `varying vec3 vN; varying vec3 vV;
void main() { vec3 n = dot(vN, vN) < 1e-8 ? normalize(cross(dFdx(vV), dFdy(vV))) : normalize(vN) * (gl_FrontFacing ? 1.0 : -1.0); gl_FragColor = vec4(n, 1.0); }`,
  side: THREE.DoubleSide,
});

const maskMat = new THREE.ShaderMaterial({
  vertexShader: VERT,
  uniforms: {
    tNormal: { value: rtN.texture }, tDepth: { value: rtN.depthTexture }, tMainDepth: { value: rtMain.depthTexture },
    texel: { value: new THREE.Vector2(1 / W, 1 / H) }, cNear: { value: 0.05 }, cFar: { value: 200 }, p00: { value: 1 }, p11: { value: 1 },
    wNear: { value: 4.6 }, wFar: { value: 2.8 }, dNear: { value: 1.2 }, dFar: { value: 25 },
  },
  fragmentShader: `#include <packing>
uniform sampler2D tNormal; uniform sampler2D tDepth; uniform sampler2D tMainDepth;
uniform vec2 texel; uniform float cNear; uniform float cFar; uniform float p00; uniform float p11;
uniform float wNear; uniform float wFar; uniform float dNear; uniform float dFar;
varying vec2 vUv;
const vec2 STEP[4] = vec2[4](vec2(1.0, 0.0), vec2(0.0, 1.0), vec2(1.0, 1.0), vec2(1.0, -1.0));
const float SLEN[4] = float[4](1.0, 1.0, 1.41421, 1.41421);
float dist(sampler2D t, vec2 uv) { return -perspectiveDepthToViewZ(textureLod(t, uv, 0.0).x, cNear, cFar); }
vec3 viewPos(vec2 uv, float d) { vec2 n = uv * 2.0 - 1.0; return vec3(n.x * d / p00, n.y * d / p11, -d); }
float crease(vec3 n0, vec3 P0, float zc, vec2 uq, float zq) {
  vec4 nq = textureLod(tNormal, uq, 0.0);
  if (nq.a < 0.5 || abs(zq - zc) > zc * 0.01) return 0.0;
  float k = 1.0 - smoothstep(cos(radians(50.0)), cos(radians(35.0)), dot(n0, nq.xyz));
  if (dot(viewPos(uq, zq) - P0, n0) > 0.0) k *= 0.7;
  return k;
}
void main() {
  vec4 nc = textureLod(tNormal, vUv, 0.0);
  if (nc.a < 0.5) { gl_FragColor = vec4(0.0); return; }
  float zc = dist(tDepth, vUv);
  float zm = dist(tMainDepth, vUv);
  zm = min(zm, dist(tMainDepth, vUv + vec2(texel.x, 0.0))); zm = min(zm, dist(tMainDepth, vUv - vec2(texel.x, 0.0)));
  zm = min(zm, dist(tMainDepth, vUv + vec2(0.0, texel.y))); zm = min(zm, dist(tMainDepth, vUv - vec2(0.0, texel.y)));
  if (zm < zc * 0.985 - 0.01) { gl_FragColor = vec4(0.0); return; }
  float t = clamp(log(zc / dNear) / log(dFar / dNear), 0.0, 1.0);
  float w = mix(wNear, wFar, t), hc = 0.5 * w * 0.8, Wc = 1.0 / zc;
  vec3 n0 = nc.xyz, P0 = viewPos(vUv, zc);
  float eD = 0.0, eN = 0.0;
  for (int a = 0; a < 4; a++) for (int r = 1; r <= 6; r++) {
    vec2 o = STEP[a] * texel * float(r);
    float d = (float(r) - 0.5) * SLEN[a];
    float cw = clamp(w + 0.5 - d, 0.0, 1.0), ch = clamp(hc + 0.5 - d, 0.0, 1.0);
    if (cw <= 0.0 && ch <= 0.0) break;
    float z1 = dist(tDepth, vUv - o), z2 = dist(tDepth, vUv + o);
    float s = (1.0 / z1 + 1.0 / z2 - 2.0 * Wc) / Wc;
    eD = max(eD, smoothstep(0.01, 0.03, -s) * cw);
    if (ch > 0.0) eN = max(eN, max(crease(n0, P0, zc, vUv - o, z1), crease(n0, P0, zc, vUv + o, z2)) * ch);
  }
  gl_FragColor = vec4(max(eD, eN), 0.0, 0.0, 1.0);
}`,
});

const inkMat = new THREE.ShaderMaterial({
  vertexShader: VERT,
  uniforms: { tCol: { value: rtMain.texture }, tMask: { value: rtMask.texture }, texel: { value: new THREE.Vector2(1 / W, 1 / H) }, inkCol: { value: new THREE.Color('#070507') }, inkK: { value: 1 } },
  fragmentShader: `uniform sampler2D tCol; uniform sampler2D tMask; uniform vec2 texel; uniform vec3 inkCol; uniform float inkK; varying vec2 vUv;
float m(float x, float y) { return texture2D(tMask, vUv + vec2(x, y) * texel).r; }
void main() {
  float a = (4.0 * m(0.0, 0.0) + 2.0 * (m(1.0, 0.0) + m(-1.0, 0.0) + m(0.0, 1.0) + m(0.0, -1.0)) + m(1.0, 1.0) + m(-1.0, 1.0) + m(1.0, -1.0) + m(-1.0, -1.0)) / 16.0;
  a *= inkK;
  vec4 c = texture2D(tCol, vUv);
  vec3 g = pow(max(c.rgb, 0.0), vec3(1.0 / 2.2));
  gl_FragColor = vec4(pow(mix(g, pow(inkCol, vec3(1.0 / 2.2)), a), vec3(2.2)), 1.0);
}`,
});

const dofMat = new THREE.ShaderMaterial({
  vertexShader: VERT,
  uniforms: { tCol: { value: rtA.texture }, tDepth: { value: rtMain.depthTexture }, texel: { value: new THREE.Vector2(1 / W, 1 / H) }, cNear: { value: 0.05 }, cFar: { value: 200 }, focus: { value: 3 }, cInf: { value: 0 }, maxCoC: { value: 22 } },
  fragmentShader: `#include <packing>
uniform sampler2D tCol; uniform sampler2D tDepth; uniform vec2 texel; uniform float cNear; uniform float cFar; uniform float focus; uniform float cInf; uniform float maxCoC;
varying vec2 vUv;
#define GOLDEN 2.39996323
#define TAPS 56
#define NEAR_TAPS 24
float distAt(vec2 uv) { return -perspectiveDepthToViewZ(texture2D(tDepth, uv).x, cNear, cFar); }
float cocAt(float d) { float c = cInf * (1.0 - focus / max(d, 1e-3)); if (c < 0.0) c *= 1.2; return clamp(c, -maxCoC, maxCoC); }
void main() {
  vec4 inC = texture2D(tCol, vUv);
  if (cInf < 0.25) { gl_FragColor = inC; return; }
  float d0 = distAt(vUv), R = abs(cocAt(d0));
  vec3 acc = inC.rgb; float wsum = 1.0;
  if (R > 0.5) for (int i = 0; i < TAPS; i++) {
    float rr = sqrt((float(i) + 0.5) / float(TAPS)) * R, a = float(i) * GOLDEN;
    vec2 suv = vUv + vec2(cos(a), sin(a)) * rr * texel;
    float ds = distAt(suv), rs = abs(cocAt(ds));
    if (ds > d0) rs = min(rs, R);
    float w = clamp(rs - rr + 0.5, 0.0, 1.0);
    acc += texture2D(tCol, suv).rgb * w; wsum += w;
  }
  vec3 col = acc / wsum;
  float M = maxCoC; vec3 fg = vec3(0.0); float fw = 0.0, cov = 0.0;
  for (int i = 0; i < NEAR_TAPS; i++) {
    float rr = sqrt((float(i) + 0.5) / float(NEAR_TAPS)) * M;
    if (rr <= R) continue;
    float a = float(i) * GOLDEN + 1.0;
    vec2 suv = vUv + vec2(cos(a), sin(a)) * rr * texel;
    float ds = distAt(suv);
    if (ds >= d0 * 0.97) continue;
    float rs = abs(cocAt(ds)), w = clamp(rs - rr + 0.5, 0.0, 1.0);
    fg += texture2D(tCol, suv).rgb * w; fw += w; cov += w * (M * M) / max(rs * rs, 1.0);
  }
  if (fw > 0.0) col = mix(col, fg / fw, clamp(cov / float(NEAR_TAPS), 0.0, 1.0));
  gl_FragColor = vec4(col, 1.0);
}`,
});

export const GRADE = { sat: 1.06, gain: 1.0, flash: 0, tint: new THREE.Vector3(0, 0, 0), vig: 0.22 };
const finalMat = new THREE.ShaderMaterial({
  vertexShader: VERT,
  uniforms: { tCol: { value: rtB.texture }, sat: { value: 1 }, gain: { value: 1 }, flash: { value: 0 }, tint: { value: new THREE.Vector3() }, vig: { value: 0.2 } },
  fragmentShader: `uniform sampler2D tCol; uniform float sat; uniform float gain; uniform float flash; uniform vec3 tint; uniform float vig; varying vec2 vUv;
void main() {
  vec3 c = texture2D(tCol, vUv).rgb * gain;
  float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
  c = max(mix(vec3(l), c, sat), 0.0);
  vec2 q = vUv - 0.5; float v = 1.0 - vig * smoothstep(0.25, 0.85, length(q * vec2(1.0, 0.62)) * 1.4);
  c *= v;
  c = mix(c, c * (vec3(1.0) + tint * 1.6) + tint * 0.08, step(0.001, length(tint)) * smoothstep(0.1, 0.75, length(q * vec2(1.0, 0.62)) * 1.4));
  c = mix(c, vec3(1.0), flash);
  gl_FragColor = linearToOutputTexel(vec4(c, 1.0));
}`,
});

/** focus distance (m along view axis) and lens blur cInf (px at 1080) */
export function renderAll({ focus = 3, cInf = 0, ink = 1 } = {}) {
  camera.updateMatrixWorld(); camera.updateProjectionMatrix();
  const near = camera.near, far = camera.far;
  // 1 colour (all layers)
  camera.layers.enable(0); camera.layers.enable(NOINK);
  renderer.setRenderTarget(rtMain); renderer.render(scene, camera);
  // 2 world normals + depth (layer 0 only)
  camera.layers.set(0); scene.overrideMaterial = normalMat;
  const bg = scene.background; scene.background = null;
  renderer.setClearColor(0x000000, 0); renderer.setRenderTarget(rtN); renderer.clear(); renderer.render(scene, camera);
  scene.overrideMaterial = null; scene.background = bg; camera.layers.enable(NOINK);
  // 3 ink mask + composite
  Object.assign(maskMat.uniforms, {}); maskMat.uniforms.cNear.value = near; maskMat.uniforms.cFar.value = far;
  maskMat.uniforms.p00.value = camera.projectionMatrix.elements[0]; maskMat.uniforms.p11.value = camera.projectionMatrix.elements[5];
  pass(maskMat, rtMask);
  inkMat.uniforms.inkK.value = ink; pass(inkMat, rtA);
  // 4 lens blur
  dofMat.uniforms.cNear.value = near; dofMat.uniforms.cFar.value = far; dofMat.uniforms.focus.value = focus; dofMat.uniforms.cInf.value = cInf;
  pass(dofMat, rtB);
  // 5 grade to screen
  const u = finalMat.uniforms; u.sat.value = GRADE.sat; u.gain.value = GRADE.gain; u.flash.value = GRADE.flash; u.tint.value.copy(GRADE.tint); u.vig.value = GRADE.vig;
  pass(finalMat, null);
}
