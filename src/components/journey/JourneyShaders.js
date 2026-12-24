import * as THREE from "three";

/**
 * GLSL Shader #0 — Warm Editorial Light Studio Cyclorama Backdrop
 * Renders a smooth architectural studio ivory/alabaster sweep with subtle
 * vertical depth and gentle pointer-responsive daylight warmth.
 */
export function createLightStudioCycloramaMaterial() {
  return new THREE.ShaderMaterial({
    depthWrite: false,
    side: THREE.FrontSide,
    uniforms: {
      uPointer: { value: new THREE.Vector2(0, 0) },
      uPrpGlow: { value: 0 },
      uBrightness: { value: 0 },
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
      uniform float uBrightness;
      uniform vec3 uTopColor;
      uniform vec3 uMidColor;
      uniform vec3 uFloorColor;
      uniform vec3 uPrpTint;

      varying vec2 vUv;

      void main() {
        float y = vUv.y;
        vec3 base = mix(uFloorColor, uMidColor, smoothstep(0.0, 0.42, y));
        base = mix(base, uTopColor, smoothstep(0.42, 0.95, y));

        vec2 lightCenter = vec2(0.52 + uPointer.x * 0.14, 0.56 + uPointer.y * 0.1);
        float d = distance(vUv, lightCenter);
        float studioHalo = exp(-d * d * 3.8) * (0.055 + uBrightness * 0.03);

        float edgeDist = distance(vUv, vec2(0.5, 0.5));
        float vignette = smoothstep(0.4, 0.92, edgeDist) * (0.042 - uBrightness * 0.012);

        vec3 col = base + vec3(studioHalo) - vec3(vignette * 0.95, vignette * 0.98, vignette * 1.04);
        col = mix(col, uPrpTint, clamp(uPrpGlow * 0.28, 0.0, 0.28));

        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
}

/**
 * GLSL Shader #1 — Directional Hairline Laser & Anatomical Contour Reveal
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
        col += uBaseColor * fresnel * 0.24;

        float alpha = revealMask * uOpacity * smoothstep(0.0, 0.06, uProgress);
        gl_FragColor = vec4(col, alpha);
      }
    `,
  });
}

/**
 * GLSL Shader #2 — Feathered Conformal Scalp Hair & Subtle PRP Highlight Shader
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
          prpPulse = uPrpGlow * smoothstep(0.14, 0.72, vUv.y) * (0.08 + 0.08 * ripple);
          alpha = max(alpha, prpPulse * 0.28);
        }

        if (alpha <= 0.012) discard;

        vec3 N = normalize(vWorldNormal);
        vec3 V = normalize(cameraPosition - vWorldPos);
        vec3 L = normalize(uLightDir);
        vec3 H = normalize(L + V);

        float diff = max(dot(N, L), 0.0);
        float specBand = pow(max(dot(N, H), 0.0), 20.0) * (0.45 + 0.55 * tex.r);
        float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.0);

        vec3 hairAlbedo = mix(uBaseColor, tex.rgb * 1.28, 0.6);
        vec3 color = hairAlbedo * (0.5 + diff * 0.62 * (uKeyIntensity * 0.68));
        color += uSheenColor * specBand * 0.36;
        color += uRimColor * fresnel * (uRimIntensity * 0.14);

        vec3 prpGold = vec3(0.86, 0.65, 0.22);
        color = mix(color, prpGold, clamp(prpPulse * 0.4, 0.0, 0.28));

        gl_FragColor = vec4(color, clamp(alpha, 0.0, 0.97));
      }
    `,
  });
}

/**
 * GLSL Shader #3 — Premium Multi-Depth Interactive 3D Particle Environment
 * Single GPU draw call supporting:
 * - Foreground, mid-ground orbital, and background atmospheric depth layers (`aLayer`)
 * - Restrained Ryan Clinic white-theme palette (`aColor`: silver, warm stone, soft grey, crimson pinpoint, muted champagne)
 * - Slow 3D orbital & atmospheric drifting + chapter-specific spread/flow (`uSpread`, `uOrbitSpeed`, `uDonorFlow`, `uPrpIntensity`)
 * - Smooth desktop pointer displacement & directional flow (`uPointer`, `uPointerStrength`) with gentle return to rest
 */
export function createMultiDepthParticlesMaterial({ isMobile = false } = {}) {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.NormalBlending,
    uniforms: {
      uTime: { value: 0 },
      uPrpIntensity: { value: 0 },
      uSpread: { value: 1.0 },
      uOrbitSpeed: { value: 0.14 },
      uDonorFlow: { value: 0.0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uPointerStrength: { value: isMobile ? 0.0 : 1.0 },
      uPixelRatio: { value: isMobile ? 1.25 : 1.5 },
      uBaseSize: { value: isMobile ? 16.0 : 22.0 },
      uPrpAmber: { value: new THREE.Color("#C99228") },
    },
    vertexShader: /* glsl */ `
      attribute float aSeed;
      attribute float aScale;
      attribute float aOpacity;
      attribute float aLayer;
      attribute vec3 aColor;

      uniform float uTime;
      uniform float uPrpIntensity;
      uniform float uSpread;
      uniform float uOrbitSpeed;
      uniform float uDonorFlow;
      uniform vec2 uPointer;
      uniform float uPointerStrength;
      uniform float uPixelRatio;
      uniform float uBaseSize;
      uniform vec3 uPrpAmber;

      varying float vAlpha;
      varying vec3 vColor;
      varying float vSoftness;

      void main() {
        // Gentle orbital rotation around Y axis (stronger in mid-ground layer)
        float angle = uTime * uOrbitSpeed * (0.45 + 0.55 * aLayer) + aSeed * 0.6;
        float ca = cos(angle);
        float sa = sin(angle);
        vec3 basePos = position * vec3(uSpread, 0.92 + 0.08 * uSpread, 1.0);
        vec3 pos = vec3(
          basePos.x * ca - basePos.z * sa,
          basePos.y,
          basePos.x * sa + basePos.z * ca
        );

        // Slow 3D atmospheric drifting
        float t = uTime * 0.34 + aSeed * 6.28318;
        pos.x += sin(t * 0.78 + aSeed * 11.0) * (0.18 + 0.12 * aLayer);
        pos.y += cos(t * 0.64 + aSeed * 8.5) * (0.18 + 0.1 * aLayer);
        pos.z += sin(t * 0.52 + aSeed * 6.0) * 0.14;

        // Subtle directional lift during rear donor extraction & optional PRP chapters
        pos.y += uDonorFlow * sin(t * 1.1 + aSeed * 10.0) * 0.16;
        pos.y += uPrpIntensity * sin(uTime * 0.75 + aSeed * 14.0) * 0.22;

        // Smooth desktop mouse-responsive parallax + gentle local radial displacement
        if (uPointerStrength > 0.01) {
          float depthParallax = 0.22 + aLayer * 0.45;
          pos.x += uPointer.x * depthParallax * uPointerStrength;
          pos.y += uPointer.y * depthParallax * 0.72 * uPointerStrength;

          vec2 ptrWorld = vec2(uPointer.x * 5.6, 0.8 + uPointer.y * 3.4);
          vec2 delta = pos.xy - ptrWorld;
          float dist2 = dot(delta, delta);
          float repel = exp(-dist2 * 0.22) * 0.52 * uPointerStrength;
          vec2 dir = normalize(delta + vec2(0.0001));
          // Gentle radial push + subtle tangential swirl
          pos.xy += (dir * repel + vec2(-dir.y, dir.x) * repel * 0.35);
        }

        vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
        gl_Position = projectionMatrix * mvPos;

        float distScale = clamp(11.5 / max(1.2, -mvPos.z), 0.4, 2.1);
        gl_PointSize = uBaseSize * aScale * distScale * uPixelRatio;

        // Subtle breathing opacity per particle (never flashing)
        float pulse = 0.85 + 0.15 * sin(uTime * 0.9 + aSeed * 17.0);
        vAlpha = aOpacity * pulse * (1.0 + uPrpIntensity * 0.18);
        // Subtle warm champagne tint shift ONLY during optional PRP chapters (05–07)
        float prpMix = uPrpIntensity * smoothstep(0.35, 0.95, aSeed) * 0.55;
        vColor = mix(aColor, uPrpAmber, prpMix);
        // Foreground particles slightly softer; mid/background crisp editorial motes
        vSoftness = mix(1.6, 2.3, aLayer);
      }
    `,
    fragmentShader: /* glsl */ `
      varying float vAlpha;
      varying vec3 vColor;
      varying float vSoftness;

      void main() {
        float d = length(gl_PointCoord - vec2(0.5));
        if (d > 0.5) discard;
        float falloff = pow(1.0 - d * 2.0, vSoftness);
        gl_FragColor = vec4(vColor, falloff * vAlpha);
      }
    `,
  });
}
