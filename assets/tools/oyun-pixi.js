// PixiJS v8 (MIT) WebGL2 2.5D Sahne, Sobel Normal-Map 2D Kandil Işığı,
// Sis Dalgalanması, Korku RGB Bozulma Shader'ı ve Parçacık Motoru.

let pixiModPromise = null;

async function pixiAl() {
  if (!pixiModPromise) pixiModPromise = import(new URL('../vendor/pixi.min.mjs', import.meta.url).href);
  return pixiModPromise;
}

const VERTEX_GLSL = `
in vec2 aPosition;
out vec2 vTextureCoord;

uniform vec4 uInputSize;
uniform vec4 uOutputFrame;
uniform vec4 uOutputTexture;

vec4 filterVertexPosition(void) {
  vec2 position = aPosition * uOutputFrame.zw + uOutputFrame.xy;
  position.x = position.x * (2.0 / uOutputTexture.x) - 1.0;
  position.y = position.y * (2.0 * uOutputTexture.z / uOutputTexture.y) - uOutputTexture.z;
  return vec4(position, 0.0, 1.0);
}

vec2 filterTextureCoord(void) {
  return aPosition * (uOutputFrame.zw * uInputSize.zw);
}

void main(void) {
  gl_Position = filterVertexPosition();
  vTextureCoord = filterTextureCoord();
}
`;

// 3x3 Sobel prosedürel normal-map + 2D dinamik kandil ışığı + hafif ısı/sis dalgalanması + korku RGB kırılması
const KANDIL_FRAG_GLSL = `
precision highp float;

in vec2 vTextureCoord;
out vec4 finalColor;

uniform sampler2D uTexture;
uniform vec2 uLightPos;
uniform vec3 uLightColor;
uniform vec2 uResolution;
uniform float uTime;
uniform float uFlicker;
uniform float uChromatic;
uniform float uFogWave;
uniform float uMetanetKayip;

float luma(vec2 uv) {
  vec3 c = texture(uTexture, uv).rgb;
  return dot(c, vec3(0.299, 0.587, 0.114));
}

void main(void) {
  // 1. Yavaş ısı / sis dalgalanması
  vec2 wave = vec2(
    sin(vTextureCoord.y * 14.0 + uTime * 1.1) * uFogWave,
    cos(vTextureCoord.x * 11.0 + uTime * 0.85) * uFogWave * 0.7
  );
  vec2 uv = clamp(vTextureCoord + wave, 0.002, 0.998);

  // 2. 3x3 Sobel filtresiyle anlık normal-map (ek dosya gerektirmez)
  vec2 px = 1.5 / max(uResolution, vec2(320.0, 200.0));
  float tl = luma(uv + vec2(-px.x, -px.y));
  float t  = luma(uv + vec2( 0.0,  -px.y));
  float tr = luma(uv + vec2( px.x, -px.y));
  float l  = luma(uv + vec2(-px.x,  0.0));
  float r  = luma(uv + vec2( px.x,  0.0));
  float bl = luma(uv + vec2(-px.x,  px.y));
  float b  = luma(uv + vec2( 0.0,   px.y));
  float br = luma(uv + vec2( px.x,  px.y));

  float dX = (tr + 2.0 * r + br) - (tl + 2.0 * l + bl);
  float dY = (bl + 2.0 * b + br) - (tl + 2.0 * t + tr);
  vec3 normal = normalize(vec3(-dX * 2.8, -dY * 2.8, 1.0));

  // 3. Yalan / korku anında mikro RGB chromatic aberration
  vec2 ca = vec2(uChromatic, uChromatic * 0.35);
  float cr = texture(uTexture, clamp(uv + ca, 0.001, 0.999)).r;
  float cg = texture(uTexture, uv).g;
  float cb = texture(uTexture, clamp(uv - ca, 0.001, 0.999)).b;
  vec4 base = vec4(cr, cg, cb, texture(uTexture, uv).a);

  // 4. 2D Lambertian kandil ışığı + mesafe sönümü (metanet düştükçe ışık çapı daralır)
  vec2 aspect = vec2(uResolution.x / max(uResolution.y, 1.0), 1.0);
  vec3 lightVec = vec3((uLightPos - uv) * aspect, 0.28);
  float dist = length(lightVec);
  vec3 L = normalize(lightVec);
  float diff = max(dot(normal, L), 0.0);
  float daralma = 1.0 + uMetanetKayip * 1.35;
  float atten = 1.0 / (1.0 + 1.55 * dist * daralma + 2.4 * dist * dist * daralma);

  vec3 ambient = base.rgb * vec3(0.32, 0.30, 0.34) * (1.0 - uMetanetKayip * 0.38);
  vec3 diffuse = base.rgb * uLightColor * (0.45 + 1.35 * diff) * atten * uFlicker;
  vec3 col = ambient + diffuse;

  // Düşük metanette soğuk renk solması (kanıt metni dışındaki arka planda psikolojik daralma)
  float gri = dot(col, vec3(0.299, 0.587, 0.114));
  col = mix(col, vec3(gri) * vec3(0.90, 0.93, 1.02), uMetanetKayip * 0.46);

  // Kenar vinyeti (korku darbesi, düşük metanet ve yüksek baskıda nabızla nefes alarak daralır)
  float nefes = sin(uTime * 1.45) * 0.032 * uMetanetKayip;
  float nabiz = pow(max(0.0, sin(uTime * 2.85)), 12.0) * 0.055 * smoothstep(0.35, 1.0, uMetanetKayip);
  float edge = length((uv - 0.5) * vec2(1.25, 1.15));
  float vig = smoothstep(0.95 - uChromatic * 14.0 - uMetanetKayip * 0.28 + nefes - nabiz, 0.28 - uMetanetKayip * 0.08, edge);
  col *= (0.34 + 0.66 * vig);

  finalColor = vec4(col, base.a);
}
`;

function coverYerlestir(sprite, w, h) {
  const tw = sprite.texture?.width || 1;
  const th = sprite.texture?.height || 1;
  const olcek = Math.max(w / tw, h / th) * 1.04;
  sprite.scale.set(olcek);
  sprite.x = w * 0.5;
  sprite.y = h * 0.5;
}

export async function pixiSahneKur(alan, { tur = 'kar', kok = '../../', shaderBg = false } = {}) {
  if (!alan?.clientWidth) return null;
  if (document.documentElement.classList.contains('az-hareket') || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return null;
  }

  let PIXI;
  try {
    PIXI = await pixiAl(kok);
  } catch {
    return null;
  }

  const app = new PIXI.Application();
  try {
    await app.init({
      width: Math.max(320, alan.clientWidth),
      height: Math.max(200, alan.clientHeight),
      backgroundAlpha: 0,
      antialias: true,
      resolution: Math.min(window.devicePixelRatio || 1, 1.5),
      autoDensity: true,
    });
  } catch {
    try { app.destroy(true); } catch {}
    return null;
  }

  const canvas = app.canvas;
  canvas.className = 'masa-hava pixi-hava';
  canvas.setAttribute('aria-hidden', 'true');
  canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:2;';
  alan.append(canvas);

  const sicak = tur === 'mesale' || tur === 'kar' || tur === 'safak';

  // 0. İsteğe bağlı: Arka plan tablosuna Sobel normal-map + 2D kandil + korku RGB GLSL shader
  let bgSprite = null;
  let kandilFiltre = null;
  let shaderAktif = false;
  if (shaderBg && PIXI.Filter && PIXI.GlProgram) {
    const bgImg = alan.querySelector('img');
    if (bgImg) {
      try {
        if (!bgImg.complete) {
          await new Promise((res) => {
            bgImg.addEventListener('load', res, { once: true });
            bgImg.addEventListener('error', res, { once: true });
            setTimeout(res, 1500);
          });
        }
        if (bgImg.naturalWidth > 0) {
          const bgTex = PIXI.Texture.from(bgImg);
          bgSprite = new PIXI.Sprite(bgTex);
          bgSprite.anchor.set(0.5);
          coverYerlestir(bgSprite, app.screen.width, app.screen.height);

          kandilFiltre = new PIXI.Filter({
            glProgram: new PIXI.GlProgram({
              vertex: VERTEX_GLSL,
              fragment: KANDIL_FRAG_GLSL,
            }),
            resources: {
              kandilUniforms: {
                uLightPos: { value: new Float32Array([0.5, 0.48]), type: 'vec2<f32>' },
                uLightColor: {
                  value: new Float32Array(sicak ? [1.28, 0.86, 0.52] : [0.76, 0.92, 1.06]),
                  type: 'vec3<f32>',
                },
                uResolution: { value: new Float32Array([app.screen.width, app.screen.height]), type: 'vec2<f32>' },
                uTime: { value: 0, type: 'f32' },
                uFlicker: { value: 1.0, type: 'f32' },
                uChromatic: { value: 0.0, type: 'f32' },
                uFogWave: { value: tur === 'sis' ? 0.0038 : 0.0014, type: 'f32' },
                uMetanetKayip: { value: 0.0, type: 'f32' },
              },
            },
          });
          bgSprite.filters = [kandilFiltre];
          app.stage.addChild(bgSprite);
          shaderAktif = true;
        }
      } catch {
        bgSprite = null;
        kandilFiltre = null;
      }
    }
  }

  // 1. Dinamik GPU radyal ışık dokusu (titreyen ocak / fener ışığı)
  const isikCanvas = document.createElement('canvas');
  isikCanvas.width = 256; isikCanvas.height = 256;
  const ic = isikCanvas.getContext('2d');
  const g = ic.createRadialGradient(128, 128, 4, 128, 128, 128);
  if (sicak) {
    g.addColorStop(0, 'rgba(255, 178, 92, 0.36)');
    g.addColorStop(0.42, 'rgba(196, 98, 42, 0.12)');
    g.addColorStop(1, 'rgba(0, 0, 0, 0)');
  } else {
    g.addColorStop(0, 'rgba(176, 212, 232, 0.24)');
    g.addColorStop(0.45, 'rgba(92, 134, 162, 0.08)');
    g.addColorStop(1, 'rgba(0, 0, 0, 0)');
  }
  ic.fillStyle = g;
  ic.fillRect(0, 0, 256, 256);

  const isikTex = PIXI.Texture.from(isikCanvas);
  const isik = new PIXI.Sprite(isikTex);
  isik.anchor.set(0.5);
  isik.blendMode = 'add';
  app.stage.addChild(isik);

  // 2. GPU parçacık katmanı (kar, köz, yağmur, sis)
  const parcaKatman = new PIXI.Container();
  app.stage.addChild(parcaKatman);

  const yagmur = tur === 'yagmur', sis = tur === 'sis', kor = tur === 'mesale', kar = tur === 'kar';
  const adet = sis ? 10 : Math.min(85, Math.max(32, Math.round(app.screen.width / 14)));

  const noktaCanvas = document.createElement('canvas');
  noktaCanvas.width = sis ? 128 : 16; noktaCanvas.height = sis ? 128 : 16;
  const nc = noktaCanvas.getContext('2d');
  const nr = noktaCanvas.width / 2;
  const ng = nc.createRadialGradient(nr, nr, 0, nr, nr, nr);
  if (kor) {
    ng.addColorStop(0, 'rgba(255, 224, 150, 1)');
    ng.addColorStop(0.5, 'rgba(255, 138, 52, 0.65)');
    ng.addColorStop(1, 'rgba(255, 100, 20, 0)');
  } else if (sis) {
    ng.addColorStop(0, 'rgba(216, 230, 238, 0.22)');
    ng.addColorStop(1, 'rgba(216, 230, 238, 0)');
  } else {
    ng.addColorStop(0, 'rgba(238, 244, 250, 0.95)');
    ng.addColorStop(0.55, 'rgba(220, 232, 244, 0.45)');
    ng.addColorStop(1, 'rgba(220, 232, 244, 0)');
  }
  nc.fillStyle = ng;
  nc.fillRect(0, 0, noktaCanvas.width, noktaCanvas.height);
  const noktaTex = PIXI.Texture.from(noktaCanvas);

  const parcalar = Array.from({ length: adet }, () => {
    const sp = new PIXI.Sprite(noktaTex);
    const d = 0.32 + Math.random() * 0.68;
    sp.anchor.set(0.5);
    sp.x = Math.random() * app.screen.width;
    sp.y = Math.random() * app.screen.height;
    if (sis) {
      sp.scale.set(1.6 + d * 2.2);
      sp.alpha = 0.25 + d * 0.25;
    } else if (yagmur) {
      sp.scale.set(0.18, 1.8 * d);
      sp.rotation = 0.24;
      sp.alpha = 0.35 * d;
    } else {
      sp.scale.set((kor ? 0.35 : 0.42) * d);
      sp.alpha = (kor ? 0.85 : 0.72) * d;
      if (kor) sp.blendMode = 'add';
    }
    parcaKatman.addChild(sp);
    return { sp, d, faz: Math.random() * Math.PI * 2 };
  });

  // 3. Yumuşak 2.5D fare paralaksı + kandil takibi
  let hx = 0, hy = 0, cx = 0, cy = 0;
  let hedefKorku = 0, anlikKorku = 0;
  let hedefMetanetKayip = 0, anlikMetanetKayip = 0;
  const temelFogWave = tur === 'sis' ? 0.0038 : 0.0014;
  const onMove = (e) => {
    if (e.pointerType && e.pointerType !== 'mouse') return;
    const r = alan.getBoundingClientRect();
    if (!r.width || !r.height) return;
    hx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - 0.5) * 2));
    hy = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height - 0.5) * 2));
  };
  const onLeave = () => { hx = 0; hy = 0; };
  alan.addEventListener('pointermove', onMove, { passive: true });
  alan.addEventListener('pointerleave', onLeave, { passive: true });
  alan.classList.add('atmosfer-canli');

  let t = 0;
  const tickerFn = (ticker) => {
    if (document.hidden || !canvas.isConnected) return;
    const dt = Math.min(0.05, ticker.deltaMS / 1000);
    t += dt;
    cx += (hx - cx) * Math.min(1, dt * 4.5);
    cy += (hy - cy) * Math.min(1, dt * 4.5);
    anlikKorku += (hedefKorku - anlikKorku) * Math.min(1, dt * 10);
    anlikMetanetKayip += (hedefMetanetKayip - anlikMetanetKayip) * Math.min(1, dt * 2.2);
    alan.style.setProperty('--px', (cx * -11).toFixed(2) + 'px');
    alan.style.setProperty('--py', (cy * -7).toFixed(2) + 'px');

    const w = app.screen.width, h = app.screen.height;
    const tit = 0.86 + 0.08 * Math.sin(t * 7.1) + 0.06 * Math.sin(t * 16.3 + 1.1);
    isik.x = w * (kor ? 0.52 : 0.46) + Math.sin(t * 0.8) * 14 + cx * w * 0.18;
    isik.y = h * (kor ? 0.62 : 0.38) + Math.cos(t * 0.9) * 9 + cy * h * 0.15;
    const isikScale = (Math.max(w, h) / 220) * (0.94 + 0.08 * tit) * (1 - anlikMetanetKayip * 0.28);
    isik.scale.set(isikScale);
    isik.alpha = (shaderAktif ? 0.45 : 0.72) * tit * (1 - anlikMetanetKayip * 0.32);

    if (kandilFiltre && bgSprite) {
      const u = kandilFiltre.resources.kandilUniforms.uniforms;
      u.uTime = t;
      u.uFlicker = 0.88 + 0.22 * tit;
      u.uLightPos[0] = Math.max(0.05, Math.min(0.95, 0.5 + cx * 0.32 + Math.sin(t * 0.9) * 0.03));
      u.uLightPos[1] = Math.max(0.05, Math.min(0.95, 0.48 + cy * 0.28 + Math.cos(t * 0.8) * 0.025));
      const tabanCa = anlikMetanetKayip > 0.35 ? (anlikMetanetKayip - 0.35) * 0.0045 : 0;
      u.uChromatic = Math.max(tabanCa, anlikKorku * 0.011);
      u.uFogWave = temelFogWave + anlikMetanetKayip * 0.0034;
      u.uMetanetKayip = anlikMetanetKayip;
      bgSprite.x = w * 0.5 - cx * 10;
      bgSprite.y = h * 0.5 - cy * 6;
    }

    for (const p of parcalar) {
      const sal = Math.sin(t * (kor ? 2.5 : 1.6) + p.faz);
      const vx = yagmur ? -140 : sis ? 14 : kar ? 22 + sal * 16 : kor ? sal * 18 : 7;
      const vy = yagmur ? 580 : sis ? -2 : kar ? 48 : kor ? -54 : -12;
      p.sp.x = ((p.sp.x + vx * p.d * dt - cx * p.d * 0.4) % w + w) % w;
      p.sp.y = ((p.sp.y + vy * p.d * dt - cy * p.d * 0.25) % h + h) % h;
      if (kor) p.sp.alpha = (0.45 + 0.45 * sal) * p.d;
    }
  };
  app.ticker.add(tickerFn);

  const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => {
    if (!alan.clientWidth || !alan.clientHeight) return;
    app.renderer.resize(alan.clientWidth, alan.clientHeight);
    if (bgSprite && kandilFiltre) {
      coverYerlestir(bgSprite, app.screen.width, app.screen.height);
      const u = kandilFiltre.resources.kandilUniforms.uniforms;
      u.uResolution[0] = app.screen.width;
      u.uResolution[1] = app.screen.height;
    }
  }) : null;
  ro?.observe(alan);

  let korkuTimer = 0;
  return {
    durum: shaderAktif ? 'webgl-shader' : 'webgl',
    korkuDarbesi(siddet = 1, ms = 240) {
      hedefKorku = Math.max(0, Math.min(1.5, siddet));
      clearTimeout(korkuTimer);
      korkuTimer = setTimeout(() => { hedefKorku = 0; }, ms);
    },
    // Huzur/Metanet oranı: 1.0 (sakin) -> 0.0 (en yüksek baskı). Her kayıp/vakit sahneyi kademeli daraltır.
    metanetAyarla(oran = 1) {
      const o = Math.max(0, Math.min(1, Number(oran) || 0));
      hedefMetanetKayip = Math.max(0, Math.min(1, 1 - o));
    },
    temizle() {
      clearTimeout(korkuTimer);
      ro?.disconnect();
      alan.removeEventListener('pointermove', onMove);
      alan.removeEventListener('pointerleave', onLeave);
      alan.classList.remove('atmosfer-canli');
      alan.style.removeProperty('--px');
      alan.style.removeProperty('--py');
      try { app.destroy(true, { children: true, texture: false }); } catch {}
    },
  };
}
