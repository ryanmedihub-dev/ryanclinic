import * as THREE from "three";

/**
 * GLSL Shader #0 — Warm Editorial Light Studio Cyclorama Backdrop
 * Renders a smooth, non-flat warm alabaster/ivory photographic studio sweep
 * with subtle vertical depth gradient and gentle pointer-responsive daylight glow.
 */
export function createLightStudioCycloramaMaterial() {
  return new THREE.ShaderMaterial({
    depthWrite: false,
    side: THREE.FrontSide,
    uniforms: {
      uPointer: { value: new THREE.Vector2(0, 0) },
      uPrpGlow: { value: 0 },
      uTopColor: { value: new THREE.Color("#FBF9F6") },
      uMidColor: { value: new THREE.Color("#F4EFE9") },
      uFloorColor: { value: new THREE.Color("#E8E1D9") },
      uPrpTint: { value: new THREE.Color("#FBF2DF") },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec2 uPointer;
      uniform float uPrpGlow;
      uniform vec3 uTopColor;
      uniform vec3 uMidColor;
      uniform vec3 uFloorColor;
      uniform vec3 uPrpTint;

      varying vec2 vUv;

      void main() {
        // Soft architectural studio cyclorama gradient (zenith -> mid sweep -> subtle grounded floor)
        float y = vUv.y;
        vec3 base = mix(uFloorColor, uMidColor, smoothstep(0.0, 0.42, y));
        base = mix(base, uTopColor, smoothstep(0.42, 0.95, y));

        // Subtle pointer-following warm studio key glow
        vec2 lightCenter = vec2(0.52 + uPointer.x * 0.14, 0.56 + uPointer.y * 0.1);
        float d = distance(vUv, lightCenter);
        float studioHalo = exp(-d * d * 3.8) * 0.055;

        // Gentle studio vignette at far edges for editorial depth (never dark)
        float edgeDist = distance(vUv, vec2(0.5, 0.5));
        float vignette = smoothstep(0.38, 0.92, edgeDist) * 0.045;

        vec3 col = base + vec3(studioHalo) - vec3(vignette * 0.95, vignette * 0.98, vignette * 1.05);
        // Very subtle warm golden-champagne ambient shift during optional PRP chapters
        col = mix(col, uPrpTint, clamp(uPrpGlow * 0.32, 0.0, 0.32));

        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
}

/**
 * GLSL Shader #1 — Directional Hairline Laser & Anatomical Contour Reveal
 * Tuned for razor-crisp readability on warm skin under daylight editorial studio lighting.
 */
export function createHairlineLaserMaterial({
  baseColor = "#D80915",
  tipColor = "#FFF4D6",
  opacity = 0.96,
} = {}) {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: {
      uProgress: { value: 0 },
      uTime: { value: 0 },
      uOpacity: { value: opacity },
      uBaseColor: { value: new THREE.Color(baseColor) },
      uTipColor: { value: new THREE.Color(tipColor) },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      varying vec3 vNormalView;
      varying vec3 vViewPos;

      void main() {
        vUv = uv;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        vViewPos = -mvPosition.xyz;
        vNormalView = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * mvPosition;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uProgress;
      uniform float uTime;
      uniform float uOpacity;
      uniform vec3 uBaseColor;
      uniform vec3 uTipColor;

      varying vec2 vUv;
      varying vec3 vNormalView;
      varying vec3 vViewPos;

      void main() {
        if (uProgress <= 0.002) discard;

        float edge = uProgress;
        float revealMask = 1.0 - smoothstep(edge - 0.035, edge + 0.005, vUv.x);
        if (revealMask <= 0.01) discard;

        float distToTip = abs(vUv.x - edge);
        float tipPulse = exp(-distToTip * 28.0) * step(uProgress, 0.985);
        float wave = 0.92 + 0.08 * sin(vUv.x * 24.0 - uTime * 3.2);

        vec3 V = normalize(vViewPos);
        float fresnel = pow(1.0 - max(dot(normalize(vNormalView), V), 0.0), 2.2);

        vec3 col = mix(uBaseColor * wave, uTipColor, clamp(tipPulse * 0.95, 0.0, 1.0));
        col += uBaseColor * fresnel * 0.25;

        float alpha = revealMask * uOpacity * smoothstep(0.0, 0.06, uProgress);
        gl_FragColor = vec4(col, alpha);
      }
    `,
  });
}

/**
 * GLSL Shader #2 — Feathered Conformal Scalp Hair & PRP Bio-Stimulation Shader
 * Daylight studio calibrated: realistic dark-espresso hair tones, warm daylight anisotropic sheen,
 * organic feathered hairline blending, and subtle golden PRP bio-shimmer during optional PRP chapters.
 */
export function createFeatheredScalpHairMaterial({
  hairTexture,
  isDonor = false,
  baseColor = "#241D18",
  sheenColor = "#6B5748",
} = {}) {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.FrontSide,
    uniforms: {
      uHairMap: { value: hairTexture || null },
      uHairGrowth: { value: isDonor ? 1.0 : 0.0 },
      uPrpGlow: { value: 0.0 },
      uTime: { value: 0.0 },
      uIsDonor: { value: isDonor ? 1.0 : 0.0 },
      uBaseColor: { value: new THREE.Color(baseColor) },
      uSheenColor: { value: new THREE.Color(sheenColor) },
      uRimColor: { value: new THREE.Color("#EAE3DA") },
      uRimIntensity: { value: 1.4 },
      uLightDir: { value: new THREE.Vector3(0.45, 0.65, 0.7).normalize() },
      uKeyIntensity: { value: 1.4 },
    },
    vertexShader: /* glsl */ `
      uniform float uHairGrowth;
      uniform float uIsDonor;

      varying vec2 vUv;
      varying vec3 vWorldNormal;
      varying vec3 vWorldPos;

      void main() {
        vUv = uv;
        float growthFactor = mix(uHairGrowth, 1.0, uIsDonor);
        float featherLift = smoothstep(0.06, 0.68, uv.y);
        float extrude = mix(0.0, 0.052, growthFactor) * featherLift;
        vec3 displaced = position + normal * extrude;

        vec4 worldPos = modelMatrix * vec4(displaced, 1.0);
        vWorldPos = worldPos.xyz;
        vWorldNormal = normalize(mat3(modelMatrix) * normal);

        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform sampler2D uHairMap;
      uniform float uHairGrowth;
      uniform float uPrpGlow;
      uniform float uTime;
      uniform float uIsDonor;
      uniform vec3 uBaseColor;
      uniform vec3 uSheenColor;
      uniform vec3 uRimColor;
      uniform float uRimIntensity;
      uniform vec3 uLightDir;
      uniform float uKeyIntensity;

      varying vec2 vUv;
      varying vec3 vWorldNormal;
      varying vec3 vWorldPos;

      void main() {
        vec4 tex = texture2D(uHairMap, vUv);

        float growth = mix(uHairGrowth, 1.0, uIsDonor);
        if (growth <= 0.01 && uPrpGlow <= 0.02) discard;

        float densityMask = smoothstep(0.02, 0.92, growth);
        float alpha = tex.a * mix(0.0, 0.96, densityMask);

        float prpPulse = 0.0;
        if (uIsDonor < 0.5 && uPrpGlow > 0.01) {
          float ripple = 0.5 + 0.5 * sin(vWorldPos.y * 5.0 - uTime * 2.2 + vWorldPos.x * 2.5);
          prpPulse = uPrpGlow * smoothstep(0.14, 0.72, vUv.y) * (0.1 + 0.1 * ripple);
          alpha = max(alpha, prpPulse * 0.34);
        }

        if (alpha <= 0.012) discard;

        vec3 N = normalize(vWorldNormal);
        vec3 V = normalize(cameraPosition - vWorldPos);
        vec3 L = normalize(uLightDir);
        vec3 H = normalize(L + V);

        float diff = max(dot(N, L), 0.0);
        float specBand = pow(max(dot(N, H), 0.0), 20.0) * (0.45 + 0.55 * tex.r);
        float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.0);

        // Daylight warm espresso hair shading (never flat black or glowing red)
        vec3 hairAlbedo = mix(uBaseColor, tex.rgb * 1.28, 0.6);
        vec3 color = hairAlbedo * (0.5 + diff * 0.62 * (uKeyIntensity * 0.68));
        color += uSheenColor * specBand * 0.36;
        color += uRimColor * fresnel * (uRimIntensity * 0.14);

        vec3 prpGold = vec3(0.88, 0.64, 0.18);
        color = mix(color, prpGold, clamp(prpPulse * 0.45, 0.0, 0.32));

        gl_FragColor = vec4(color, clamp(alpha, 0.0, 0.97));
      }
    `,
  });
}

/**
 * GLSL Shader #3 — Light-Theme Volumetric Studio & Golden PRP Plasma Motes
 * Uses NormalBlending for refined soft champagne/stone ambient depth & golden PRP droplets
 * on the warm-white studio background. 100% GPU vertex & fragment computed.
 */
export function createVolumetricParticlesMaterial({ isMobile = false } = {}) {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.NormalBlending,
    uniforms: {
      uTime: { value: 0 },
      uPrpIntensity: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uPixelRatio: { value: isMobile ? 1.25 : 1.5 },
      uBaseSize: { value: isMobile ? 18.0 : 24.0 },
      uColorStudio: { value: new THREE.Color("#B8ADA2") },
      uColorPrp: { value: new THREE.Color("#D4941E") },
    },
    vertexShader: /* glsl */ `
      attribute float aSeed;
      attribute float aScale;

      uniform float uTime;
      uniform float uPrpIntensity;
      uniform vec2 uPointer;
      uniform float uPixelRatio;
      uniform float uBaseSize;

      varying float vAlpha;
      varying float vPrpMix;

      void main() {
        vec3 pos = position;
        float t = uTime * 0.36 + aSeed * 6.28318;

        pos.x += sin(t * 0.8 + aSeed * 12.0) * 0.2 + uPointer.x * 0.38;
        pos.y += cos(t * 0.68 + aSeed * 9.0) * 0.22 + uPrpIntensity * sin(uTime * 0.85 + aSeed * 14.0) * 0.28 + uPointer.y * 0.24;
        pos.z += sin(t * 0.5 + aSeed * 7.0) * 0.14;

        vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
        gl_Position = projectionMatrix * mvPos;

        float distScale = clamp(12.0 / max(1.0, -mvPos.z), 0.45, 2.0);
        gl_PointSize = uBaseSize * aScale * distScale * uPixelRatio * (1.0 + uPrpIntensity * 0.42);

        vAlpha = (0.14 + 0.1 * sin(uTime * 1.0 + aSeed * 18.0)) + uPrpIntensity * 0.26;
        vPrpMix = uPrpIntensity;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uColorStudio;
      uniform vec3 uColorPrp;

      varying float vAlpha;
      varying float vPrpMix;

      void main() {
        float d = length(gl_PointCoord - vec2(0.5));
        if (d > 0.5) discard;
        float soft = pow(1.0 - d * 2.0, 2.2);
        vec3 col = mix(uColorStudio, uColorPrp, vPrpMix);
        gl_FragColor = vec4(col, soft * vAlpha);
      }
    `,
  });
}
