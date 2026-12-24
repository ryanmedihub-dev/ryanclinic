"use client";

import { Suspense, useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows } from "@react-three/drei";
import {
  ChoiImplanterPen,
  FueHarvestingInstrument,
  LivingHumanEyes,
  MagnifiedFollicleModel,
  PrpVialModel,
  updateStrandMesh,
  usePatientHeadAssets,
  usePatientScalpData,
} from "@/components/journey/Journey3DModels";
import {
  createFeatheredScalpHairMaterial,
  createHairlineLaserMaterial,
  createLightStudioCycloramaMaterial,
  createVolumetricParticlesMaterial,
} from "@/components/journey/JourneyShaders";

/**
 * Light-Theme Studio Cyclorama Backdrop Plane (GLSL Shader #0)
 * Provides soft architectural studio ivory/alabaster depth behind the patient.
 */
function LightStudioBackdrop({ journeyStateRef, pointerRef }) {
  const meshRef = useRef(null);
  const material = useMemo(() => createLightStudioCycloramaMaterial(), []);

  useEffect(() => {
    return () => material.dispose();
  }, [material]);

  useFrame(() => {
    const mat = meshRef.current?.material;
    if (!mat?.uniforms) return;
    mat.uniforms.uPointer.value.set(pointerRef.current.x, pointerRef.current.y);
    mat.uniforms.uPrpGlow.value = journeyStateRef.current.prpVis;
  });

  return (
    <mesh ref={meshRef} position={[0, 1.0, -11.5]} renderOrder={-10}>
      <planeGeometry args={[48, 28]} />
      <primitive object={material} attach="material" />
    </mesh>
  );
}

/**
 * GPU-driven light-theme volumetric studio & golden PRP plasma motes (GLSL Shader #3).
 */
function VolumetricStudioParticles({ isMobile, journeyStateRef, pointerRef }) {
  const materialRef = useRef(null);
  const count = isMobile ? 24 : 58;

  const { geometry, shaderMaterial } = useMemo(() => {
    const geom = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const seeds = new Float32Array(count);
    const scales = new Float32Array(count);

    let seed = 918273;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (rand() - 0.5) * 14.5;
      positions[i * 3 + 1] = (rand() - 0.5) * 8.5 + 0.6;
      positions[i * 3 + 2] = (rand() - 0.5) * 6.5 - 2.0;
      seeds[i] = rand();
      scales[i] = 0.55 + rand() * 0.9;
    }

    geom.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geom.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 1));
    geom.setAttribute("aScale", new THREE.BufferAttribute(scales, 1));

    const mat = createVolumetricParticlesMaterial({ isMobile });
    return { geometry: geom, shaderMaterial: mat };
  }, [count, isMobile]);

  useEffect(() => {
    return () => {
      geometry.dispose();
      shaderMaterial.dispose();
    };
  }, [geometry, shaderMaterial]);

  useFrame(({ clock, gl }) => {
    const mat = materialRef.current;
    if (!mat) return;
    mat.uniforms.uTime.value = clock.getElapsedTime();
    mat.uniforms.uPrpIntensity.value = journeyStateRef.current.prpVis;
    mat.uniforms.uPointer.value.set(pointerRef.current.x, pointerRef.current.y);
    mat.uniforms.uPixelRatio.value = Math.min(gl.getPixelRatio(), 1.75);
  });

  return (
    <points geometry={geometry}>
      <primitive ref={materialRef} object={shaderMaterial} attach="material" />
    </points>
  );
}

/**
 * Single Persistent 3D Patient Scene (Warm Editorial Light Studio):
 * - Driven exclusively by the single authoritative GSAP Master Timeline (`journeyStateRef`).
 * - Living human features: open attentive 3D eyes with subtle saccades & pointer gaze,
 *   synchronized natural eyelid blinking + face morph targets, calm breathing-like stillness,
 *   velvety matte human skin shading, and smooth quaternion rotation.
 */
function PersistentPatientScene({
  journeyStateRef,
  pointerRef,
  isMobile,
  onSceneReady,
}) {
  const { camera, gl } = useThree();
  const {
    headGeometry,
    morphTargetDictionary,
    initialMorphInfluences,
    textures,
  } = usePatientHeadAssets();
  const scalpData = usePatientScalpData(headGeometry, isMobile);

  const headGroupRef = useRef(null);
  const headMeshRef = useRef(null);
  const eyeLeftRef = useRef(null);
  const eyeRightRef = useRef(null);
  const upperLidLeftRef = useRef(null);
  const upperLidRightRef = useRef(null);
  const lowerLidLeftRef = useRef(null);
  const lowerLidRightRef = useRef(null);

  const hairlineMeshRef = useRef(null);
  const guideMeshRef = useRef(null);
  const donorGroupRef = useRef(null);
  const donorCapRef = useRef(null);
  const donorMeshRef = useRef(null);
  const recipientCapRef = useRef(null);
  const graftMeshRef = useRef(null);
  const restoredMeshRef = useRef(null);

  const fueRef = useRef(null);
  const follicleRef = useRef(null);
  const choiRef = useRef(null);
  const choiPlungerRef = useRef(null);
  const prpRef = useRef(null);

  const keyLightRef = useRef(null);
  const rimLightRef = useRef(null);
  const pointerLightRef = useRef(null);

  // Reusable math objects (zero per-frame GC allocations)
  const lookTargetVec = useMemo(() => new THREE.Vector3(0, 0.72, 0), []);
  const targetEuler = useMemo(() => new THREE.Euler(0, 0, 0, "YXZ"), []);
  const targetQuat = useMemo(() => new THREE.Quaternion(), []);
  const skinNormalScale = useMemo(() => new THREE.Vector2(0.55, 0.55), []);
  const dampedPointerRef = useRef({ x: 0, y: 0 });
  const gazeRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0, nextSaccadeAt: 1.8 });
  const blinkTimerRef = useRef({ nextBlinkAt: 2.3, blinkProgress: -1 });
  const lastGraftRef = useRef(-1);
  const lastHairGrowthRef = useRef(-1);

  // Live performance telemetry collector
  const perfSamplesRef = useRef([]);
  const perfPublishRef = useRef(0);

  // Custom GLSL ShaderMaterials calibrated for warm daylight editorial theme
  const shaderMaterials = useMemo(() => {
    if (!scalpData) return null;
    return {
      hairline: createHairlineLaserMaterial({
        baseColor: "#D80915",
        tipColor: "#FFF5D6",
        opacity: 0.96,
      }),
      guide: createHairlineLaserMaterial({
        baseColor: "#B8860B",
        tipColor: "#FFF3CC",
        opacity: 0.74,
      }),
      donorCap: createFeatheredScalpHairMaterial({
        hairTexture: scalpData.hairTexture,
        isDonor: true,
        baseColor: "#251E19",
        sheenColor: "#6B5748",
      }),
      recipientCap: createFeatheredScalpHairMaterial({
        hairTexture: scalpData.hairTexture,
        isDonor: false,
        baseColor: "#221B17",
        sheenColor: "#685446",
      }),
    };
  }, [scalpData]);

  useEffect(() => {
    if (headGeometry && scalpData && shaderMaterials && onSceneReady) {
      onSceneReady();
    }
  }, [headGeometry, scalpData, shaderMaterials, onSceneReady]);

  useEffect(() => {
    if (!scalpData) return;
    if (donorMeshRef.current) {
      updateStrandMesh(donorMeshRef.current, scalpData.donorStrands, 1, 1);
    }
    if (graftMeshRef.current) {
      updateStrandMesh(graftMeshRef.current, scalpData.graftStrands, 0, 0);
    }
    if (restoredMeshRef.current) {
      updateStrandMesh(
        restoredMeshRef.current,
        scalpData.restoredStrands,
        0,
        0
      );
    }
  }, [scalpData]);

  useEffect(() => {
    return () => {
      if (scalpData) {
        scalpData.hairlineTubeGeom?.dispose();
        scalpData.guideTubeGeom?.dispose();
        scalpData.donorCapGeom?.dispose();
        scalpData.recipientCapGeom?.dispose();
        scalpData.hairTexture?.dispose();
        scalpData.strandGeom?.dispose();
      }
      if (shaderMaterials) {
        shaderMaterials.hairline.dispose();
        shaderMaterials.guide.dispose();
        shaderMaterials.donorCap.dispose();
        shaderMaterials.recipientCap.dispose();
      }
      if (textures.roughnessMap) {
        textures.roughnessMap.dispose();
      }
    };
  }, [scalpData, shaderMaterials, textures.roughnessMap]);

  useFrame(({ clock }, delta) => {
    if (!headGroupRef.current || !scalpData || !shaderMaterials) return;

    const dt = Math.min(delta, 0.05);
    const elapsed = clock.getElapsedTime();
    const s = journeyStateRef.current;

    // Frame-rate-independent pointer damping (smooth interactive studio light & subtle tilt)
    const ptrEase = 1 - Math.exp(-6.5 * dt);
    dampedPointerRef.current.x +=
      ((isMobile ? 0 : pointerRef.current.x) - dampedPointerRef.current.x) *
      ptrEase;
    dampedPointerRef.current.y +=
      ((isMobile ? 0 : pointerRef.current.y) - dampedPointerRef.current.y) *
      ptrEase;
    const ptrX = dampedPointerRef.current.x;
    const ptrY = dampedPointerRef.current.y;

    // 1. Camera position & target driven directly by GSAP Master Timeline
    camera.position.set(
      (isMobile ? 0 : s.camX) + ptrX * 0.2,
      (isMobile ? s.camY + 0.25 : s.camY) + ptrY * 0.12,
      isMobile ? s.camZ + 2.4 : s.camZ
    );
    lookTargetVec.set(
      isMobile ? 0 : s.targetX,
      isMobile ? s.targetY + 0.18 : s.targetY,
      s.targetZ
    );
    camera.lookAt(lookTargetVec);

    // 2. Natural calm breathing-like stillness & gentle head/neck micro-posture
    const breathLift = Math.sin(elapsed * 1.38) * 0.022 + Math.sin(elapsed * 0.62) * 0.01;
    const microNod = Math.sin(elapsed * 1.38 - 0.5) * 0.014;
    const microNeckSway = Math.sin(elapsed * 0.48) * 0.018;

    const hx = isMobile ? 0 : s.headX;
    const hy = (isMobile ? s.headY + 2.25 : s.headY) + breathLift;
    headGroupRef.current.position.set(hx, hy, s.headZ);
    headGroupRef.current.scale.setScalar(
      isMobile ? s.headScale * 0.56 : s.headScale
    );

    // Smooth Quaternion Orientation (gimbal-lock free 180° donor turn + calm posture + pointer tilt)
    targetEuler.set(
      s.headRotX + microNod - ptrY * 0.048,
      s.headRotY + microNeckSway + ptrX * 0.115,
      s.headRotZ + Math.sin(elapsed * 0.42) * 0.008,
      "YXZ"
    );
    targetQuat.setFromEuler(targetEuler);
    headGroupRef.current.quaternion.copy(targetQuat);

    // 3. Natural Eye Blinking + Living Saccadic Eye Movement + 6 glTF 2.0 Facial Morph Targets
    const bt = blinkTimerRef.current;
    let blinkWeight = 0;
    if (bt.blinkProgress >= 0) {
      bt.blinkProgress += dt / 0.21;
      if (bt.blinkProgress >= 1) {
        bt.blinkProgress = -1;
        bt.nextBlinkAt =
          elapsed + 3.1 + (Math.sin(elapsed * 11.3) * 0.5 + 0.5) * 1.9;
      } else {
        blinkWeight = Math.sin(bt.blinkProgress * Math.PI);
      }
    } else if (elapsed >= bt.nextBlinkAt) {
      bt.blinkProgress = 0;
    }

    // Subtle organic eye micro-saccades + calm pointer awareness
    const gz = gazeRef.current;
    if (elapsed >= gz.nextSaccadeAt) {
      gz.nextSaccadeAt =
        elapsed + 1.8 + (Math.sin(elapsed * 7.1) * 0.5 + 0.5) * 2.2;
      gz.targetX = Math.sin(elapsed * 5.3) * 0.055;
      gz.targetY = Math.cos(elapsed * 4.1) * 0.028;
    }
    const gazeEase = 1 - Math.exp(-9.0 * dt);
    gz.x += (gz.targetX + ptrX * 0.095 - gz.x) * gazeEase;
    gz.y += (gz.targetY + ptrY * 0.045 - gz.y) * gazeEase;

    if (eyeLeftRef.current && eyeRightRef.current) {
      eyeLeftRef.current.rotation.set(-gz.y, gz.x, 0);
      eyeRightRef.current.rotation.set(-gz.y, gz.x, 0);
    }

    // Real curved upper eyelids close smoothly over eyeballs inside almond aperture on blink
    const upperOpenAngle = -0.62 + s.morphBrowConcern * 0.04;
    const upperClosedAngle = 0.22;
    const currentUpperAngle = THREE.MathUtils.lerp(
      upperOpenAngle,
      upperClosedAngle,
      blinkWeight
    );
    const currentLowerAngle = 0.56 - s.morphCheekSquint * 0.1 - blinkWeight * 0.06;

    if (upperLidLeftRef.current && upperLidRightRef.current) {
      upperLidLeftRef.current.rotation.x = currentUpperAngle;
      upperLidRightRef.current.rotation.x = currentUpperAngle;
    }
    if (lowerLidLeftRef.current && lowerLidRightRef.current) {
      lowerLidLeftRef.current.rotation.x = currentLowerAngle;
      lowerLidRightRef.current.rotation.x = currentLowerAngle;
    }

    // Drive all 6 baked glTF 2.0 facial morph targets on the head mesh
    const headMesh = headMeshRef.current;
    if (headMesh?.morphTargetInfluences && morphTargetDictionary) {
      const influences = headMesh.morphTargetInfluences;
      if (morphTargetDictionary.eyeBlinkLeft !== undefined) {
        influences[morphTargetDictionary.eyeBlinkLeft] = blinkWeight;
      }
      if (morphTargetDictionary.eyeBlinkRight !== undefined) {
        influences[morphTargetDictionary.eyeBlinkRight] = blinkWeight;
      }
      if (morphTargetDictionary.browConcern !== undefined) {
        influences[morphTargetDictionary.browConcern] = s.morphBrowConcern;
      }
      if (morphTargetDictionary.browLift !== undefined) {
        influences[morphTargetDictionary.browLift] = s.morphBrowLift;
      }
      if (morphTargetDictionary.mouthSmile !== undefined) {
        influences[morphTargetDictionary.mouthSmile] = s.morphMouthSmile;
      }
      if (morphTargetDictionary.cheekSquint !== undefined) {
        influences[morphTargetDictionary.cheekSquint] = s.morphCheekSquint;
      }
    }

    // 4. GLSL Shader #1 — Directional Hairline Laser & Reference Contour Reveal
    const hlDraw = s.hairlineDraw;
    if (hairlineMeshRef.current) {
      hairlineMeshRef.current.visible = hlDraw > 0.01;
      const hlMat = hairlineMeshRef.current.material;
      if (hlMat?.uniforms) {
        hlMat.uniforms.uProgress.value = hlDraw;
        hlMat.uniforms.uTime.value = elapsed;
      }
    }
    if (guideMeshRef.current) {
      guideMeshRef.current.visible = hlDraw > 0.02;
      const gMat = guideMeshRef.current.material;
      if (gMat?.uniforms) {
        gMat.uniforms.uProgress.value = hlDraw;
        gMat.uniforms.uTime.value = elapsed;
      }
    }

    // 5. Donor Extraction Highlight Markers (Ch 03)
    if (donorGroupRef.current) {
      donorGroupRef.current.visible = s.donorHighlight > 0.02;
    }

    // 6. Chapter 03 — 3D FUE Harvesting Punch & Magnified Follicular Unit
    const fueVis = s.fueVis;
    if (fueRef.current) {
      fueRef.current.visible = fueVis > 0.02;
      fueRef.current.position.set(
        (isMobile ? 1.15 : -0.62) + (1 - fueVis) * 2.0,
        (isMobile ? 2.1 : 1.62) + Math.sin(elapsed * 1.4) * 0.045,
        1.55
      );
      fueRef.current.rotation.set(
        0.16,
        -0.45 + Math.sin(elapsed * 0.7) * 0.06,
        -2.8
      );
      fueRef.current.scale.setScalar((isMobile ? 0.64 : 0.84) * fueVis);
    }
    if (follicleRef.current) {
      follicleRef.current.visible = fueVis > 0.02;
      follicleRef.current.position.set(
        isMobile ? -1.15 : -0.28,
        (isMobile ? 1.45 : -0.05) + Math.cos(elapsed * 1.25) * 0.055,
        1.85
      );
      follicleRef.current.rotation.set(0.16, elapsed * 0.5, 0);
      follicleRef.current.scale.setScalar((isMobile ? 0.54 : 0.76) * fueVis);
    }

    // 7. Chapter 04 — 3D Choi Implanter Pen + animated thumb plunger (zero PRP in Ch 04)
    const choiVis = s.choiVis;
    if (choiRef.current) {
      choiRef.current.visible = choiVis > 0.02;
      const plunge = Math.sin(elapsed * 2.2) * 0.07;
      choiRef.current.position.set(
        (isMobile ? -1.1 : 0.02) - (1 - choiVis) * 1.8 + plunge * 0.55,
        (isMobile ? 2.3 : 2.08) + Math.sin(elapsed * 1.15) * 0.035 - plunge * 0.4,
        1.95
      );
      choiRef.current.rotation.set(0.18, 0.35, -0.52);
      choiRef.current.scale.setScalar((isMobile ? 0.66 : 0.9) * choiVis);
      if (choiPlungerRef.current) {
        choiPlungerRef.current.position.x = -1.04 + Math.max(0, plunge) * 1.5;
      }
    }

    // 8. Chapters 05–06 — 3D Golden-Amber PRP Centrifuge Vial
    const prpVis = s.prpVis;
    if (prpRef.current) {
      prpRef.current.visible = prpVis > 0.02;
      prpRef.current.position.set(
        (isMobile ? 1.25 : -0.55) + (1 - prpVis) * 1.4,
        (isMobile ? 1.65 : 0.65) + Math.sin(elapsed * 1.25) * 0.07,
        2.15
      );
      prpRef.current.rotation.set(0.12, elapsed * 0.42, -0.14);
      prpRef.current.scale.setScalar((isMobile ? 0.62 : 0.86) * prpVis);
    }

    // 9. Progressive Hair Transformation (GLSL Shader #2 + Instanced Grafts & Restored Strands)
    const graftVis = s.graftVis;
    if (
      graftMeshRef.current &&
      Math.abs(graftVis - lastGraftRef.current) > 0.015
    ) {
      lastGraftRef.current = graftVis;
      graftMeshRef.current.visible = graftVis > 0.015;
      updateStrandMesh(
        graftMeshRef.current,
        scalpData.graftStrands,
        Math.min(1, graftVis * 1.15),
        graftVis
      );
    }

    const hairGrowth = s.hairGrowth;
    const keyLightDirX = 4.2 + ptrX * 2.0;
    const keyLightDirY = 6.2 + ptrY * 1.5;
    const keyLightDirZ = 6.5;

    const donorMat = donorCapRef.current?.material;
    if (donorMat?.uniforms) {
      donorMat.uniforms.uTime.value = elapsed;
      donorMat.uniforms.uLightDir.value
        .set(keyLightDirX, keyLightDirY, keyLightDirZ)
        .normalize();
      donorMat.uniforms.uRimColor.value.setRGB(s.rimR, s.rimG, s.rimB);
      donorMat.uniforms.uRimIntensity.value = s.rimIntensity;
      donorMat.uniforms.uKeyIntensity.value = s.keyIntensity;
    }

    if (recipientCapRef.current) {
      recipientCapRef.current.visible = hairGrowth > 0.02 || prpVis > 0.05;
      const recMat = recipientCapRef.current.material;
      if (recMat?.uniforms) {
        recMat.uniforms.uHairGrowth.value = hairGrowth;
        recMat.uniforms.uPrpGlow.value = prpVis;
        recMat.uniforms.uTime.value = elapsed;
        recMat.uniforms.uLightDir.value
          .set(keyLightDirX, keyLightDirY, keyLightDirZ)
          .normalize();
        recMat.uniforms.uRimColor.value.setRGB(s.rimR, s.rimG, s.rimB);
        recMat.uniforms.uRimIntensity.value = s.rimIntensity;
        recMat.uniforms.uKeyIntensity.value = s.keyIntensity;
      }
    }

    if (
      restoredMeshRef.current &&
      Math.abs(hairGrowth - lastHairGrowthRef.current) > 0.012
    ) {
      lastHairGrowthRef.current = hairGrowth;
      restoredMeshRef.current.visible = hairGrowth > 0.02;
      updateStrandMesh(
        restoredMeshRef.current,
        scalpData.restoredStrands,
        hairGrowth,
        Math.min(1, 0.2 + hairGrowth * 0.85)
      );
    }

    // 10. GSAP-Driven Warm Daylight Studio Lighting & Interactive Pointer Fill
    if (keyLightRef.current) {
      keyLightRef.current.intensity = s.keyIntensity;
    }
    if (rimLightRef.current) {
      rimLightRef.current.color.setRGB(s.rimR, s.rimG, s.rimB);
      rimLightRef.current.intensity = s.rimIntensity;
    }
    if (pointerLightRef.current) {
      pointerLightRef.current.position.set(
        ptrX * 4.0,
        2.0 + ptrY * 2.0,
        6.2
      );
    }

    // 11. Empirical Performance & Facial Behavior Telemetry
    if (typeof window !== "undefined") {
      const samples = perfSamplesRef.current;
      samples.push(delta * 1000);
      if (samples.length > 180) samples.shift();

      if (elapsed - perfPublishRef.current > 0.25 && samples.length > 4) {
        perfPublishRef.current = elapsed;
        const sorted = [...samples].sort((a, b) => a - b);
        const avgMs =
          samples.reduce((sum, v) => sum + v, 0) / samples.length;
        const p95Ms =
          sorted[Math.min(sorted.length - 1, Math.floor(sorted.length * 0.95))];
        window.__JOURNEY_3D_PERF__ = {
          theme: "light-editorial",
          sampleCount: samples.length,
          avgFrameMs: Number(avgMs.toFixed(2)),
          p95FrameMs: Number(p95Ms.toFixed(2)),
          avgFps: Number((1000 / Math.max(1, avgMs)).toFixed(1)),
          drawCalls: gl.info.render.calls,
          triangles: gl.info.render.triangles,
          geometries: gl.info.memory.geometries,
          textures: gl.info.memory.textures,
          livingEyesActive: Boolean(eyeLeftRef.current && upperLidLeftRef.current),
          eyeGaze: { x: Number(gz.x.toFixed(3)), y: Number(gz.y.toFixed(3)) },
          morphTargets: morphTargetDictionary
            ? Object.keys(morphTargetDictionary)
            : [],
          activeMorphValues: headMesh?.morphTargetInfluences
            ? Object.fromEntries(
                Object.entries(morphTargetDictionary || {}).map(([k, i]) => [
                  k,
                  Number((headMesh.morphTargetInfluences[i] || 0).toFixed(3)),
                ])
              )
            : {},
          glslShaders: [
            "LightStudioCycloramaShader",
            "HairlineLaserRevealShader",
            "FeatheredScalpHairAndPrpShader",
            "VolumetricPlasmaParticlesShader",
          ],
          quaternionRotation: true,
        };
      }
    }
  });

  if (!headGeometry || !scalpData || !shaderMaterials) return null;

  return (
    <>
      <color attach="background" args={["#F4EFE9"]} />
      <fog attach="fog" args={["#F4EFE9", 18, 36]} />

      {/* Warm Editorial Light Studio Cyclorama Backdrop (GLSL Shader #0) */}
      <LightStudioBackdrop
        journeyStateRef={journeyStateRef}
        pointerRef={pointerRef}
      />

      {/* Warm Daylight Medical-Editorial Studio Lighting (Soft, Non-Plastic, High Sculptural Separation) */}
      <hemisphereLight
        skyColor="#FFFDF9"
        groundColor="#D6CCC2"
        intensity={0.98}
      />
      <directionalLight
        ref={keyLightRef}
        position={[4.4, 6.4, 6.8]}
        intensity={1.38}
        color="#FFF9F2"
        castShadow={!isMobile}
      />
      <directionalLight
        position={[-5.2, 3.2, 3.0]}
        intensity={0.62}
        color="#E6EDF6"
      />
      <pointLight
        ref={rimLightRef}
        position={[-2.6, 3.8, -5.2]}
        intensity={1.6}
        distance={18}
        color="#F0EAE3"
      />
      <pointLight
        ref={pointerLightRef}
        position={[0, 2.0, 6.2]}
        intensity={0.48}
        distance={14}
        color="#FFF8F0"
      />

      {/* Persistent Central 3D Male Patient Head (Matte Human Skin + Living 3D Eyes + Morphs + GLSL Hair) */}
      <group ref={headGroupRef}>
        <mesh
          ref={headMeshRef}
          geometry={headGeometry}
          morphTargetDictionary={morphTargetDictionary}
          morphTargetInfluences={initialMorphInfluences}
          castShadow={!isMobile}
          receiveShadow
        >
          <meshPhysicalMaterial
            map={textures.map}
            normalMap={textures.normalMap}
            normalScale={skinNormalScale}
            roughnessMap={textures.roughnessMap}
            roughness={0.9}
            metalness={0.0}
            sheen={0.34}
            sheenRoughness={0.78}
            sheenColor="#E6B29A"
          />
        </mesh>

        {/* Living 3D Human Eyes + Sculpted Moving Eyelids (Open Gaze, Natural Blinking, Smile Softness) */}
        <LivingHumanEyes
          eyeLeftRef={eyeLeftRef}
          eyeRightRef={eyeRightRef}
          upperLidLeftRef={upperLidLeftRef}
          upperLidRightRef={upperLidRightRef}
          lowerLidLeftRef={lowerLidLeftRef}
          lowerLidRightRef={lowerLidRightRef}
        />

        {/* Permanent Conformal Donor Hair Volume Cap (GLSL Shader #2) */}
        <mesh ref={donorCapRef} geometry={scalpData.donorCapGeom}>
          <primitive object={shaderMaterials.donorCap} attach="material" />
        </mesh>

        {/* Progressive Conformal Recipient Hair Volume Cap (GLSL Shader #2 + PRP Shimmer) */}
        <mesh
          ref={recipientCapRef}
          geometry={scalpData.recipientCapGeom}
          visible={false}
        >
          <primitive object={shaderMaterials.recipientCap} attach="material" />
        </mesh>

        {/* Chapter 02: Forehead-Projected Crimson Laser Hairline (GLSL Shader #1) */}
        <mesh
          ref={hairlineMeshRef}
          geometry={scalpData.hairlineTubeGeom}
          visible={false}
        >
          <primitive object={shaderMaterials.hairline} attach="material" />
        </mesh>
        <mesh
          ref={guideMeshRef}
          geometry={scalpData.guideTubeGeom}
          visible={false}
        >
          <primitive object={shaderMaterials.guide} attach="material" />
        </mesh>

        {/* Chapter 03: Rear Occipital Donor Extraction Zone Markers */}
        <group ref={donorGroupRef} visible={false}>
          {scalpData.donorHighlightPts.map((pt, idx) => (
            <mesh key={idx} position={[pt.x, pt.y, pt.z]}>
              <sphereGeometry args={[0.03, 8, 8]} />
              <meshStandardMaterial
                color={idx % 3 === 0 ? "#D80915" : "#C68F1B"}
                emissive={idx % 3 === 0 ? "#D80915" : "#C68F1B"}
                emissiveIntensity={0.65}
              />
            </mesh>
          ))}
        </group>

        {/* Permanent Sleek Donor Outer Hair Strands */}
        <instancedMesh
          ref={donorMeshRef}
          args={[scalpData.strandGeom, null, scalpData.donorStrands.length]}
          frustumCulled={false}
        >
          <meshStandardMaterial
            color="#241D18"
            roughness={0.82}
            metalness={0.04}
          />
        </instancedMesh>

        {/* Chapter 04–06: Newly Placed Micro-Grafts */}
        <instancedMesh
          ref={graftMeshRef}
          args={[scalpData.strandGeom, null, scalpData.graftStrands.length]}
          visible={false}
          frustumCulled={false}
        >
          <meshStandardMaterial
            color="#261F1A"
            roughness={0.82}
            metalness={0.04}
          />
        </instancedMesh>

        {/* Chapter 07–09: Progressive Restored Variable-Length Outer Hair Strands */}
        <instancedMesh
          ref={restoredMeshRef}
          args={[scalpData.strandGeom, null, scalpData.restoredStrands.length]}
          visible={false}
          frustumCulled={false}
        >
          <meshStandardMaterial
            color="#211A16"
            roughness={0.78}
            metalness={0.05}
          />
        </instancedMesh>
      </group>

      {/* Distinct 3D Medical Instruments & Educational Props */}
      <FueHarvestingInstrument groupRef={fueRef} />
      <MagnifiedFollicleModel groupRef={follicleRef} />
      <ChoiImplanterPen groupRef={choiRef} plungerRef={choiPlungerRef} />
      <PrpVialModel groupRef={prpRef} />

      {/* GPU Volumetric Studio & Golden PRP Plasma Motes (GLSL Shader #3) */}
      <VolumetricStudioParticles
        isMobile={isMobile}
        journeyStateRef={journeyStateRef}
        pointerRef={pointerRef}
      />

      {/* Soft Baked Studio Grounding Shadow (positioned below bottom viewport edge for zero slab seam) */}
      {!isMobile && (
        <ContactShadows
          frames={1}
          resolution={256}
          position={[0, -5.6, 0]}
          opacity={0.18}
          scale={14}
          blur={3.4}
          far={9}
          color="#4A413B"
        />
      )}
    </>
  );
}

export default function Journey3DCanvas({
  journeyStateRef,
  pointerRef,
  isMobile,
  isInView,
  onSceneReady,
}) {
  return (
    <Canvas
      dpr={isMobile ? [1, 1.35] : [1, 1.75]}
      frameloop={isInView ? "always" : "demand"}
      camera={{ position: [0, 0.92, 10.6], fov: 35, near: 0.1, far: 80 }}
      gl={{
        antialias: true,
        alpha: false,
        powerPreference: "high-performance",
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.0,
      }}
      shadows={!isMobile}
      style={{ width: "100%", height: "100%", display: "block" }}
    >
      <Suspense fallback={null}>
        <PersistentPatientScene
          journeyStateRef={journeyStateRef}
          pointerRef={pointerRef}
          isMobile={isMobile}
          onSceneReady={onSceneReady}
        />
      </Suspense>
    </Canvas>
  );
}
