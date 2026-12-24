"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows } from "@react-three/drei";
import {
  AnatomicalHumanEyes,
  ChoiImplanterPen,
  FueHarvestingInstrument,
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
  createMultiDepthParticlesMaterial,
} from "@/components/journey/JourneyShaders";

/**
 * Light-Theme Studio Cyclorama Backdrop Plane (GLSL Shader #0)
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
    mat.uniforms.uBrightness.value = journeyStateRef.current.studioBrightness || 0;
  });

  return (
    <mesh ref={meshRef} position={[0, 1.0, -11.5]} renderOrder={-10}>
      <planeGeometry args={[48, 28]} />
      <primitive object={material} attach="material" />
    </mesh>
  );
}

function buildParticleFieldGeometry(count) {
  const geom = new THREE.BufferGeometry();
  const positions = new Float32Array(count * 3);
  const seeds = new Float32Array(count);
  const scales = new Float32Array(count);
  const opacities = new Float32Array(count);
  const layers = new Float32Array(count);
  const colors = new Float32Array(count * 3);

  let seed = 20261224;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  // Restrained premium white-theme palette
  const palette = [
    new THREE.Color("#B4B9C2"), // light silver
    new THREE.Color("#C2B6A8"), // warm studio neutral
    new THREE.Color("#959AA3"), // soft architectural grey
    new THREE.Color("#D80915"), // restrained Ryan Clinic red pinpoint
    new THREE.Color("#C69B42"), // occasional muted champagne
  ];

  for (let i = 0; i < count; i++) {
    // Assign depth layer: 0 = background (45%), 0.5 = mid orbital (40%), 1.0 = foreground (15%)
    const rLayer = rand();
    const layer = rLayer < 0.45 ? 0.0 : rLayer < 0.85 ? 0.5 : 1.0;
    layers[i] = layer;

    // Distribute in 3D depth shell strictly clear of the patient's face across all chapters (headX in [-2.0, +2.0])
    const theta = rand() * Math.PI * 2;
    let x;
    let y;
    let z;
    if (layer === 1.0) {
      // Foreground bokeh particles stay strictly in the far outer periphery (|x| >= 4.4) so they NEVER cross the face
      const side = rand() < 0.5 ? -1 : 1;
      x = side * (4.4 + rand() * 3.4);
      y = (rand() - 0.45) * 7.6;
      z = 2.0 + rand() * 2.2;
    } else if (layer === 0.5) {
      // Mid-ground orbital particles stay behind the front facial plane (z <= -1.2) or wide on the sides
      const radius = 3.2 + rand() * 4.8;
      x = Math.cos(theta) * radius;
      y = (rand() - 0.46) * 8.2;
      z = Math.abs(x) < 3.6 ? -1.4 - rand() * 2.6 : -1.8 + Math.sin(theta) * 2.4;
    } else {
      // Deep atmospheric background layer strictly behind the patient
      const radius = 2.0 + rand() * 6.2;
      x = Math.cos(theta) * radius;
      y = (rand() - 0.46) * 8.4;
      z = -3.8 - rand() * 5.0;
    }

    positions[i * 3] = x;
    positions[i * 3 + 1] = y;
    positions[i * 3 + 2] = z;
    seeds[i] = rand();

    // Palette weighting: 35% silver, 30% warm stone, 20% soft grey, 10% crimson pinpoint, 5% champagne
    const pc = rand();
    const cIdx =
      pc < 0.35 ? 0 : pc < 0.65 ? 1 : pc < 0.85 ? 2 : pc < 0.95 ? 3 : 4;
    const col = palette[cIdx];
    colors[i * 3] = col.r;
    colors[i * 3 + 1] = col.g;
    colors[i * 3 + 2] = col.b;

    // Keep crimson pinpoints crisp & small; foreground particles softly diffused
    const isCrimson = cIdx === 3;
    scales[i] = isCrimson
      ? 0.42 + rand() * 0.38
      : (0.45 + rand() * 0.85) * (layer === 1.0 ? 1.15 : 0.85);
    opacities[i] = isCrimson
      ? 0.34 + rand() * 0.22
      : layer === 1.0
        ? 0.16 + rand() * 0.14
        : 0.22 + rand() * 0.22;
  }

  geom.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geom.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 1));
  geom.setAttribute("aScale", new THREE.BufferAttribute(scales, 1));
  geom.setAttribute("aOpacity", new THREE.BufferAttribute(opacities, 1));
  geom.setAttribute("aLayer", new THREE.BufferAttribute(layers, 1));
  geom.setAttribute("aColor", new THREE.BufferAttribute(colors, 3));

  return geom;
}

/**
 * Premium Multi-Depth Interactive 3D Particle Environment (GLSL Shader #3).
 * Single GPU draw call with foreground, mid-ground orbital, and background depth layers,
 * restrained Ryan Clinic palette (silver, soft grey, warm neutral, crimson pinpoint, muted champagne),
 * toroidal facial exclusion zone (never crosses eyes/mouth), and smooth desktop pointer displacement.
 */
function PremiumMultiDepthParticles({ isMobile, journeyStateRef, pointerRef }) {
  const materialRef = useRef(null);
  const dampedPtrRef = useRef({ x: 0, y: 0 });
  const count = isMobile ? 84 : 210;

  const { geometry, shaderMaterial } = useMemo(() => {
    const geom = buildParticleFieldGeometry(count);
    const mat = createMultiDepthParticlesMaterial({ isMobile });
    return { geometry: geom, shaderMaterial: mat };
  }, [count, isMobile]);

  useEffect(() => {
    return () => {
      geometry.dispose();
      shaderMaterial.dispose();
    };
  }, [geometry, shaderMaterial]);

  useFrame(({ clock, gl }, delta) => {
    const mat = materialRef.current;
    if (!mat) return;
    const dt = Math.min(delta, 0.05);
    const s = journeyStateRef.current;

    // Frame-rate-independent smooth return to rest when pointer leaves
    const ease = 1 - Math.exp(-5.0 * dt);
    dampedPtrRef.current.x +=
      ((isMobile ? 0 : pointerRef.current.x) - dampedPtrRef.current.x) * ease;
    dampedPtrRef.current.y +=
      ((isMobile ? 0 : pointerRef.current.y) - dampedPtrRef.current.y) * ease;

    mat.uniforms.uTime.value = clock.getElapsedTime();
    mat.uniforms.uPrpIntensity.value = s.prpVis || 0;
    mat.uniforms.uSpread.value = s.particleSpread || 1.0;
    mat.uniforms.uOrbitSpeed.value = s.particleOrbit || 0.12;
    mat.uniforms.uDonorFlow.value = s.donorFlow || 0;
    mat.uniforms.uPointer.value.set(
      dampedPtrRef.current.x,
      dampedPtrRef.current.y
    );
    mat.uniforms.uPointerStrength.value = isMobile ? 0.0 : 1.0;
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
 * - Opened real anatomical eye sockets + 3D AnatomicalHumanEyes
 * - 9 ARKit-standard glTF 2.0 facial morph targets (clean natural blinking + smooth chapter arc)
 * - Multi-depth interactive 3D particle environment + subtle scientific assessment curves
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
  const assessmentRingRef = useRef(null);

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

  // Damped idle behavior states (strictly separated from GSAP scroll timeline)
  const dampedPointerRef = useRef({ x: 0, y: 0 });
  const gazeRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0, nextSaccadeAt: 2.1 });
  const blinkTimerRef = useRef({ nextBlinkAt: 2.2, blinkProgress: -1, duration: 0.21 });
  const lastGraftRef = useRef(-1);
  const lastHairGrowthRef = useRef(-1);

  const perfSamplesRef = useRef([]);
  const perfPublishRef = useRef(0);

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

    // Frame-rate-independent pointer damping
    const ptrEase = 1 - Math.exp(-6.5 * dt);
    dampedPointerRef.current.x +=
      ((isMobile ? 0 : pointerRef.current.x) - dampedPointerRef.current.x) *
      ptrEase;
    dampedPointerRef.current.y +=
      ((isMobile ? 0 : pointerRef.current.y) - dampedPointerRef.current.y) *
      ptrEase;
    const ptrX = dampedPointerRef.current.x;
    const ptrY = dampedPointerRef.current.y;

    // 1. Camera position & target driven exclusively by GSAP Master Timeline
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

    // 2. Subtle calm breathing-like stillness & gentle head/neck posture
    const breathLift =
      Math.sin(elapsed * 1.32) * 0.02 + Math.sin(elapsed * 0.58) * 0.008;
    const microNod = Math.sin(elapsed * 1.32 - 0.45) * 0.012;
    const microNeckSway = Math.sin(elapsed * 0.44) * 0.016;

    const hx = isMobile ? 0 : s.headX;
    const hy = (isMobile ? s.headY + 2.25 : s.headY) + breathLift;
    headGroupRef.current.position.set(hx, hy, s.headZ);
    headGroupRef.current.scale.setScalar(
      isMobile ? s.headScale * 0.56 : s.headScale
    );

    // Quaternion orientation (smooth gimbal-lock-free 180° rotation + subtle posture + pointer tilt)
    targetEuler.set(
      s.headRotX + microNod - ptrY * 0.045,
      s.headRotY + microNeckSway + ptrX * 0.11,
      s.headRotZ + Math.sin(elapsed * 0.38) * 0.006,
      "YXZ"
    );
    targetQuat.setFromEuler(targetEuler);
    headGroupRef.current.quaternion.copy(targetQuat);

    // 3. Natural Irregular Synchronized Eye Blinking (drives real opened upper eyelids cleanly to 1.0 & back!)
    const bt = blinkTimerRef.current;
    let blinkWeight = 0;
    if (bt.blinkProgress >= 0) {
      bt.blinkProgress += dt / bt.duration;
      if (bt.blinkProgress >= 1) {
        bt.blinkProgress = -1;
        // Organic irregular human blink intervals (2.9s to 5.4s) & slight duration variation
        const r = Math.sin(elapsed * 11.73 + 1.3) * 0.5 + 0.5;
        bt.nextBlinkAt = elapsed + 2.9 + r * 2.5;
        bt.duration = 0.18 + r * 0.06;
      } else {
        // Slightly faster close than reopen (authentic human blink kinematics)
        const p = bt.blinkProgress;
        blinkWeight =
          p < 0.42
            ? Math.sin((p / 0.42) * (Math.PI / 2))
            : Math.cos(((p - 0.42) / 0.58) * (Math.PI / 2));
      }
    } else if (elapsed >= bt.nextBlinkAt) {
      bt.blinkProgress = 0;
    }

    // Controlled, synchronized calm forward gaze + subtle micro-saccades (never cross-eyed!)
    const gz = gazeRef.current;
    if (elapsed >= gz.nextSaccadeAt) {
      gz.nextSaccadeAt =
        elapsed + 2.1 + (Math.sin(elapsed * 7.3) * 0.5 + 0.5) * 2.4;
      gz.targetX = Math.sin(elapsed * 4.7) * 0.04;
      gz.targetY = Math.cos(elapsed * 3.9) * 0.022;
    }
    const gazeEase = 1 - Math.exp(-8.5 * dt);
    const desiredGazeX = THREE.MathUtils.clamp(gz.targetX + ptrX * 0.065, -0.11, 0.11);
    const desiredGazeY = THREE.MathUtils.clamp(gz.targetY + ptrY * 0.035, -0.06, 0.06);
    gz.x += (desiredGazeX - gz.x) * gazeEase;
    gz.y += (desiredGazeY - gz.y) * gazeEase;

    if (eyeLeftRef.current && eyeRightRef.current) {
      eyeLeftRef.current.rotation.set(-gz.y, gz.x, 0);
      eyeRightRef.current.rotation.set(-gz.y, gz.x, 0);
    }

    // Apply all 9 ARKit-standard glTF 2.0 facial morph targets smoothly
    const headMesh = headMeshRef.current;
    if (headMesh?.morphTargetInfluences && morphTargetDictionary) {
      const inf = headMesh.morphTargetInfluences;
      const setMorph = (name, val) => {
        const idx = morphTargetDictionary[name];
        if (idx !== undefined) inf[idx] = val;
      };
      // Subtle organic micro-brow breath modulation
      const browMicro = Math.sin(elapsed * 0.72) * 0.03;
      setMorph("eyeBlinkLeft", blinkWeight);
      setMorph("eyeBlinkRight", blinkWeight);
      setMorph("browInnerUp", Math.max(0, (s.morphBrowInnerUp || 0) + browMicro));
      setMorph("browDownLeft", s.morphBrowDown || 0);
      setMorph("browDownRight", s.morphBrowDown || 0);
      setMorph("mouthSmileLeft", s.morphMouthSmile || 0);
      setMorph("mouthSmileRight", s.morphMouthSmile || 0);
      setMorph("cheekSquintLeft", s.morphCheekSquint || 0);
      setMorph("cheekSquintRight", s.morphCheekSquint || 0);
    }

    // 4. Subtle Scalp Assessment Micro-Ring (Ch 01–02)
    const ringVis = s.assessmentRingVis || 0;
    if (assessmentRingRef.current) {
      assessmentRingRef.current.visible = ringVis > 0.03;
      assessmentRingRef.current.rotation.z = elapsed * 0.22;
      if (assessmentRingRef.current.material) {
        assessmentRingRef.current.material.opacity = ringVis * 0.26;
      }
    }

    // 5. GLSL Shader #1 — Directional Hairline Laser & Reference Contour Reveal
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

    // 6. Donor Extraction Highlight Markers (Ch 03)
    if (donorGroupRef.current) {
      donorGroupRef.current.visible = s.donorHighlight > 0.02;
    }

    // 7. Chapter 03 — 3D FUE Harvesting Punch & Magnified Follicular Unit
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

    // 8. Chapter 04 — 3D Choi Implanter Pen + animated thumb plunger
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

    // 9. Chapters 05–06 — 3D Golden-Amber PRP Centrifuge Vial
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

    // 10. Progressive Hair Transformation (GLSL Shader #2 + Instanced Strands)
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

    // 11. GSAP-Driven Warm Daylight Studio Lighting & Interactive Pointer Fill
    if (keyLightRef.current) {
      keyLightRef.current.intensity = s.keyIntensity;
    }
    if (rimLightRef.current) {
      rimLightRef.current.color.setRGB(s.rimR, s.rimG, s.rimB);
      rimLightRef.current.intensity = s.rimIntensity;
    }
    if (pointerLightRef.current) {
      pointerLightRef.current.position.set(ptrX * 4.0, 2.0 + ptrY * 2.0, 6.2);
    }

    // 12. Empirical Performance & Facial Behavior Telemetry
    if (typeof window !== "undefined") {
      if (window.__JOURNEY_3D_PERF__) {
        window.__JOURNEY_3D_PERF__.liveBlinkWeight = Number(blinkWeight.toFixed(3));
      }
      const samples = perfSamplesRef.current;
      samples.push(delta * 1000);
      if (samples.length > 180) samples.shift();

      if (elapsed - perfPublishRef.current > 0.12 && samples.length > 2) {
        perfPublishRef.current = elapsed;
        const sorted = [...samples].sort((a, b) => a - b);
        const avgMs = samples.reduce((sum, v) => sum + v, 0) / samples.length;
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
          particleCount: isMobile ? 84 : 210,
          anatomicalOpenSockets: true,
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
            "MultiDepthInteractiveParticlesShader",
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

      {/* Warm Daylight Medical-Editorial Studio Lighting */}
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

      {/* Persistent Central 3D Male Patient Head (Real Opened Eye Sockets + 9 ARKit Morphs) */}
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

        {/* Real 3D Eyeballs nestled inside the opened skull orbits */}
        <AnatomicalHumanEyes
          eyeLeftRef={eyeLeftRef}
          eyeRightRef={eyeRightRef}
        />

        {/* Subtle Scalp-Aligned Scientific Assessment Ring (Ch 01–02) */}
        <mesh
          ref={assessmentRingRef}
          position={[-0.1, 3.25, 0.35]}
          rotation={[Math.PI / 2.25, 0, 0]}
          visible={false}
        >
          <ringGeometry args={[1.62, 1.65, 64]} />
          <meshBasicMaterial
            color="#D80915"
            transparent
            opacity={0.22}
            side={THREE.DoubleSide}
            depthWrite={false}
          />
        </mesh>

        {/* Permanent Conformal Donor Hair Volume Cap (GLSL Shader #2) */}
        <mesh ref={donorCapRef} geometry={scalpData.donorCapGeom}>
          <primitive object={shaderMaterials.donorCap} attach="material" />
        </mesh>

        {/* Progressive Conformal Recipient Hair Volume Cap (GLSL Shader #2) */}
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

      {/* Premium Multi-Depth Interactive 3D Particle Environment (GLSL Shader #3) */}
      <PremiumMultiDepthParticles
        isMobile={isMobile}
        journeyStateRef={journeyStateRef}
        pointerRef={pointerRef}
      />

      {/* Soft Baked Studio Grounding Shadow */}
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
  const [isTabVisible, setIsTabVisible] = useState(true);

  // Pause rendering when browser tab is hidden for GPU efficiency
  useEffect(() => {
    if (typeof document === "undefined") return;
    const onVisibility = () => {
      setIsTabVisible(document.visibilityState !== "hidden");
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  return (
    <Canvas
      dpr={isMobile ? [1, 1.35] : [1, 1.75]}
      frameloop={isInView && isTabVisible ? "always" : "demand"}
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
