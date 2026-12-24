"use client";

import { useMemo } from "react";
import * as THREE from "three";
import { useGLTF, useTexture } from "@react-three/drei";

/**
 * Deterministic PRNG for consistent hair strand seeding.
 */
function createSeededRandom(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/**
 * Generates a feathered, anisotropic dark hair CanvasTexture (RGBA) where:
 * - v = 0.00..0.08 is fully transparent (eliminating any polygon/triangle border edges)
 * - v = 0.08..0.38 transitions with organic micro-irregular hair wisps (soft natural hairline & fade)
 * - v = 0.38..1.00 renders dense, layered dark hair with realistic strand variation.
 * Note: Canvas y = 0 corresponds to Three.js UV v = 1 (flipY = true by default).
 */
function createHairStreakTexture() {
  if (typeof document === "undefined") return null;
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.clearRect(0, 0, size, size);

  // Base smooth vertical hair density gradient (top y=0 is v=1 dense; bottom y=256 is v=0 transparent)
  const baseGrad = ctx.createLinearGradient(0, 0, 0, size);
  baseGrad.addColorStop(0.0, "rgba(25, 20, 17, 0.98)");
  baseGrad.addColorStop(0.58, "rgba(27, 21, 18, 0.96)");
  baseGrad.addColorStop(0.76, "rgba(30, 23, 19, 0.62)");
  baseGrad.addColorStop(0.88, "rgba(32, 24, 20, 0.14)");
  baseGrad.addColorStop(0.95, "rgba(32, 24, 20, 0.0)");
  baseGrad.addColorStop(1.0, "rgba(32, 24, 20, 0.0)");
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, size, size);

  const rand = createSeededRandom(7731);

  // Fine organic feathered hairline wisps along the transition zone (y = 140..238)
  for (let i = 0; i < 620; i++) {
    const x = rand() * size;
    const tipY = 185 + rand() * 52; // feathered staggered hairline tips, safely above y=256 (v=0)
    const rootY = tipY - (26 + rand() * 58);
    const shade = Math.floor(16 + rand() * 24);
    ctx.strokeStyle = `rgba(${shade + 8}, ${shade + 4}, ${shade}, ${0.35 + rand() * 0.5})`;
    ctx.lineWidth = 0.7 + rand() * 1.1;
    ctx.beginPath();
    ctx.moveTo(x, rootY);
    ctx.lineTo(x + (rand() - 0.5) * 2.8, tipY);
    ctx.stroke();
  }

  // Dense layered anisotropic hair strands across the interior scalp volume (y = 0..195)
  for (let i = 0; i < 1600; i++) {
    const x = rand() * size;
    const y = rand() * 180;
    const len = 18 + rand() * 42;
    const endY = Math.min(205, y + len);
    const shade = Math.floor(14 + rand() * 32);
    ctx.strokeStyle = `rgba(${shade + 10}, ${shade + 5}, ${shade}, ${0.26 + rand() * 0.44})`;
    ctx.lineWidth = 0.7 + rand() * 1.3;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + (rand() - 0.5) * 3.2, endY);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

const FACIAL_CX = -0.1;

/**
 * Natural anatomical frontal hairline curve centered on the real facial midline (CX = -0.10),
 * incorporating subtle gentle central contour & natural temporal sweep (never a rigid flat bar).
 */
function anatomicalHairlineY(x) {
  const dx = x - FACIAL_CX;
  const absDx = Math.abs(dx);
  const temporalSweep = 0.24 * Math.pow(absDx / 1.52, 2.05);
  const subtlePeak = -0.045 * Math.exp(-(dx * dx) / 0.14);
  const microWave = 0.014 * Math.sin(dx * 5.2);
  return 2.52 + temporalSweep + subtlePeak + microWave;
}

/**
 * Builds a feathered conformal BufferGeometry from LeePerrySmith head triangles using
 * smooth signed-distance UVs (v = 0 at outer transparent skirt, v = 1 inside full hair).
 * Because every boundary triangle fades smoothly to alpha = 0 before reaching its outer edge,
 * the hairline and rear donor fade are completely free of jagged polygon sawtooth artifacts.
 */
function buildConformalScalpCap(headGeometry, zoneType, normalOffset) {
  const posAttr = headGeometry.attributes.position;
  const normAttr = headGeometry.attributes.normal;
  const indexAttr = headGeometry.index;

  function signedDist(x, y, z, ny) {
    const absDx = Math.abs(x - FACIAL_CX);
    if (zoneType === "donor") {
      // Smooth occipital donor volume strictly behind the ears (zero ear-helix tufts)
      const dTop = 2.94 - y;
      const dBottom = y - 0.44;
      const sideBlend = THREE.MathUtils.smoothstep(absDx, 1.25, 1.55);
      const frontLimitZ = THREE.MathUtils.lerp(-0.48, -0.18, sideBlend);
      const dFront = frontLimitZ - z;
      const earClear = absDx > 1.44 && z > -0.32 ? -0.32 - z : 1.0;
      return Math.min(dTop, dBottom, dFront, earClear);
    }
    // Recipient zone: organic anatomical frontal hairline -> mid-scalp -> crown (blending into donor)
    const hairlineY = anatomicalHairlineY(x);
    const dFront = y - hairlineY;
    const dRear = (z + 1.56) * 0.78;
    const dNormal = (ny - 0.06) * 1.65;
    const dSide = 1.84 - absDx + Math.max(0, y - 2.62) * 0.38;
    return Math.min(dFront, dRear, dNormal, dSide);
  }

  const outPositions = [];
  const outNormals = [];
  const outUvs = [];

  const triCount = indexAttr ? indexAttr.count / 3 : posAttr.count / 3;
  for (let t = 0; t < triCount; t++) {
    const i0 = indexAttr ? indexAttr.getX(t * 3) : t * 3;
    const i1 = indexAttr ? indexAttr.getX(t * 3 + 1) : t * 3 + 1;
    const i2 = indexAttr ? indexAttr.getX(t * 3 + 2) : t * 3 + 2;

    const verts = [i0, i1, i2].map((idx) => {
      const x = posAttr.getX(idx);
      const y = posAttr.getY(idx);
      const z = posAttr.getZ(idx);
      const nx = normAttr ? normAttr.getX(idx) : 0;
      const ny = normAttr ? normAttr.getY(idx) : 1;
      const nz = normAttr ? normAttr.getZ(idx) : 0;
      return { x, y, z, nx, ny, nz, d: signedDist(x, y, z, ny) };
    });

    // Include full soft-fade skirt so outer triangle edges always evaluate at v = 0 (alpha = 0)
    const maxD = Math.max(verts[0].d, verts[1].d, verts[2].d);
    if (maxD < -0.22) continue;

    for (const v of verts) {
      const featherV = THREE.MathUtils.clamp((v.d + 0.16) / 0.62, 0, 1);
      const lift =
        0.008 + normalOffset * THREE.MathUtils.smoothstep(featherV, 0.05, 0.72);
      outPositions.push(
        v.x + v.nx * lift,
        v.y + v.ny * lift,
        v.z + v.nz * lift
      );
      outNormals.push(v.nx, v.ny, v.nz);
      // Continuous cylindrical U around scalp so hair strands never seam
      const u = (Math.atan2(v.x, v.z) / (Math.PI * 2) + 0.5) * 5.0;
      outUvs.push(u, featherV);
    }
  }

  const geom = new THREE.BufferGeometry();
  geom.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(outPositions, 3)
  );
  // Preserve smooth shared vertex normals from the indexed head mesh so GLSL normal
  // extrusion never cracks between adjacent triangles.
  geom.setAttribute("normal", new THREE.Float32BufferAttribute(outNormals, 3));
  geom.setAttribute("uv", new THREE.Float32BufferAttribute(outUvs, 2));
  return geom;
}

/**
 * Builds all anatomical scalp overlays & realistic hair layers from LeePerrySmith.glb.
 */
export function usePatientScalpData(headGeometry, isMobile) {
  return useMemo(() => {
    if (!headGeometry) return null;

    const posAttr = headGeometry.attributes.position;
    const normAttr = headGeometry.attributes.normal;
    const count = posAttr.count;

    const verts = [];
    for (let i = 0; i < count; i++) {
      verts.push({
        x: posAttr.getX(i),
        y: posAttr.getY(i),
        z: posAttr.getZ(i),
        nx: normAttr ? normAttr.getX(i) : 0,
        ny: normAttr ? normAttr.getY(i) : 1,
        nz: normAttr ? normAttr.getZ(i) : 0,
      });
    }

    // Snap target forehead (x, y) smoothly by averaging the 6 nearest front surface vertices
    function snapSmoothSurface(tx, ty, lift = 0.042) {
      const scored = [];
      for (let i = 0; i < verts.length; i++) {
        const v = verts[i];
        if (v.z < 0.25) continue;
        const dx = v.x - tx;
        const dy = v.y - ty;
        const d2 = dx * dx + dy * dy;
        if (d2 < 0.22) scored.push({ v, d2 });
      }
      scored.sort((a, b) => a.d2 - b.d2);
      const top = scored.slice(0, 6);
      if (!top.length) return new THREE.Vector3(tx, ty, 2.02);

      let sx = 0, sy = 0, sz = 0, snx = 0, sny = 0, snz = 0, wSum = 0;
      for (const item of top) {
        const w = 1 / (item.d2 + 0.004);
        sx += item.v.x * w;
        sy += item.v.y * w;
        sz += item.v.z * w;
        snx += item.v.nx * w;
        sny += item.v.ny * w;
        snz += item.v.nz * w;
        wSum += w;
      }
      const n = new THREE.Vector3(snx / wSum, sny / wSum, snz / wSum).normalize();
      return new THREE.Vector3(
        sx / wSum + n.x * lift,
        sy / wSum + n.y * lift,
        sz / wSum + n.z * lift
      );
    }

    function laplacianSmooth(points, passes = 4) {
      let arr = points.map((p) => p.clone());
      for (let pass = 0; pass < passes; pass++) {
        const next = arr.map((p) => p.clone());
        for (let i = 1; i < arr.length - 1; i++) {
          next[i]
            .copy(arr[i - 1])
            .multiplyScalar(0.25)
            .addScaledVector(arr[i], 0.5)
            .addScaledVector(arr[i + 1], 0.25);
        }
        arr = next;
      }
      return arr;
    }

    // 1. Silky-smooth forehead-hugging 3D hairline curve aligned to exact facial midline
    const rawHairline = [];
    const steps = 34;
    for (let s = 0; s <= steps; s++) {
      const t = s / steps;
      const x = FACIAL_CX - 1.56 + t * 3.12;
      const y = anatomicalHairlineY(x);
      rawHairline.push(snapSmoothSurface(x, y, 0.048));
    }
    const hairlineCurve = new THREE.CatmullRomCurve3(laplacianSmooth(rawHairline, 5));
    const hairlineTubeGeom = new THREE.TubeGeometry(hairlineCurve, 96, 0.019, 10, false);

    const rawGuide = [];
    for (let s = 0; s <= steps; s++) {
      const t = s / steps;
      const x = FACIAL_CX - 1.46 + t * 2.92;
      const y = anatomicalHairlineY(x) + 0.24;
      rawGuide.push(snapSmoothSurface(x, y, 0.044));
    }
    const guideCurve = new THREE.CatmullRomCurve3(laplacianSmooth(rawGuide, 5));
    const guideTubeGeom = new THREE.TubeGeometry(guideCurve, 72, 0.0085, 6, false);

    // 2. Conformal Scalp Hair Volume Caps (Donor + Recipient)
    const donorCapGeom = buildConformalScalpCap(headGeometry, "donor", 0.065);
    const recipientCapGeom = buildConformalScalpCap(headGeometry, "recipient", 0.082);
    const hairTexture = createHairStreakTexture();

    // 3. Fine Outer Hair Strands + Donor Extraction Highlight Dots
    const donorCandidates = [];
    const recipientCandidates = [];
    const donorHighlightPts = [];

    for (let i = 0; i < verts.length; i++) {
      const v = verts[i];
      const absDx = Math.abs(v.x - FACIAL_CX);
      const hairlineY = anatomicalHairlineY(v.x);

      const isRearDonor = v.z < -0.5 && v.y > 0.4 && v.y < 2.94 && v.ny > -0.5;
      const isSideDonor =
        v.z <= -0.22 &&
        v.z >= -0.62 &&
        absDx > 1.35 &&
        absDx < 1.62 &&
        v.y > 1.55 &&
        v.y < 2.86 &&
        v.ny > -0.12;

      if (isRearDonor || isSideDonor) {
        donorCandidates.push(v);
        if (v.z < -1.15 && v.y > 0.95 && v.y < 2.35 && absDx < 1.32 && i % 10 === 0) {
          donorHighlightPts.push(
            new THREE.Vector3(
              v.x + v.nx * 0.095,
              v.y + v.ny * 0.095,
              v.z + v.nz * 0.095
            )
          );
        }
      }

      const isRecipient =
        v.y >= hairlineY &&
        v.y <= 3.98 &&
        v.z > -1.45 &&
        v.ny > 0.12 &&
        !(v.z > 1.5 && v.y < hairlineY + 0.04);
      if (isRecipient) {
        recipientCandidates.push({
          ...v,
          edgeFactor: THREE.MathUtils.clamp((v.y - hairlineY) / 0.55, 0, 1),
        });
      }
    }

    const rand = createSeededRandom(20261224);
    function sampleFineStrands(candidates, targetCount, cfg) {
      if (!candidates.length) return [];
      const out = [];
      const up = new THREE.Vector3(0, 1, 0);
      const q = new THREE.Quaternion();
      const dir = new THREE.Vector3();
      const tangent = new THREE.Vector3();

      for (let i = 0; i < targetCount; i++) {
        const v = candidates[Math.floor(rand() * candidates.length)];
        const pos = new THREE.Vector3(
          v.x + (rand() - 0.5) * cfg.jitter + v.nx * cfg.rootLift,
          v.y + (rand() - 0.5) * cfg.jitter * 0.5 + v.ny * cfg.rootLift,
          v.z + (rand() - 0.5) * cfg.jitter + v.nz * cfg.rootLift
        );

        const n = new THREE.Vector3(v.nx, v.ny, v.nz).normalize();
        if (cfg.flow === "donor") {
          tangent.set((v.x - FACIAL_CX) * 0.08, -0.92, v.z * 0.1).normalize();
          dir.copy(n).multiplyScalar(0.16).addScaledVector(tangent, 0.84).normalize();
        } else if (cfg.flow === "graft") {
          tangent.set(0.12, 0.25, 0.7).normalize();
          dir.copy(n).multiplyScalar(0.55).addScaledVector(tangent, 0.45).normalize();
        } else {
          // Natural side-swept & slightly lifted frontal hairline -> smooth crown blend
          const sweepX = 0.24 + (rand() - 0.5) * 0.16;
          const sweepZ = v.z > 0.45 ? -0.68 : -0.84;
          tangent.set(sweepX, 0.18 + (rand() - 0.5) * 0.1, sweepZ).normalize();
          dir.copy(n).multiplyScalar(0.2).addScaledVector(tangent, 0.8).normalize();
        }

        // Natural hairline feathering: finer, shorter baby strands near front hairline; fuller mid-scalp
        const ef = v.edgeFactor !== undefined ? v.edgeFactor : 1;
        const zoneLenScale = cfg.flow === "restored" ? 0.58 + 0.48 * ef : 1;
        const zoneThickScale = cfg.flow === "restored" ? 0.68 + 0.38 * ef : 1;

        q.setFromUnitVectors(up, dir);
        out.push({
          pos,
          quat: q.clone(),
          len: (cfg.minLen + rand() * (cfg.maxLen - cfg.minLen)) * zoneLenScale,
          thick: (cfg.minThick + rand() * (cfg.maxThick - cfg.minThick)) * zoneThickScale,
          phase: rand(),
        });
      }
      return out;
    }

    const density = isMobile ? 0.52 : 1.0;

    // Fine, sleek outer hair strands layered organically over the conformal hair cap
    const donorStrands = sampleFineStrands(
      donorCandidates,
      Math.round(1450 * density),
      { flow: "donor", minLen: 0.22, maxLen: 0.36, minThick: 0.0085, maxThick: 0.013, jitter: 0.08, rootLift: 0.02 }
    );

    const graftStrands = sampleFineStrands(
      recipientCandidates,
      Math.round(780 * density),
      { flow: "graft", minLen: 0.055, maxLen: 0.085, minThick: 0.007, maxThick: 0.01, jitter: 0.07, rootLift: 0.008 }
    );

    const restoredStrands = sampleFineStrands(
      recipientCandidates,
      Math.round(2400 * density),
      { flow: "restored", minLen: 0.3, maxLen: 0.52, minThick: 0.009, maxThick: 0.015, jitter: 0.09, rootLift: 0.03 }
    );

    // Tapered sleek curved hair blade geometry
    const strandGeom = new THREE.ConeGeometry(1, 1, 4, 3);
    strandGeom.translate(0, 0.5, 0);
    const sp = strandGeom.attributes.position;
    for (let i = 0; i < sp.count; i++) {
      const sy = sp.getY(i);
      sp.setZ(i, sp.getZ(i) + sy * sy * 0.22);
    }
    strandGeom.computeVertexNormals();

    return {
      hairlineTubeGeom,
      guideTubeGeom,
      donorCapGeom,
      recipientCapGeom,
      hairTexture,
      donorHighlightPts: donorHighlightPts.slice(0, isMobile ? 42 : 76),
      donorStrands,
      graftStrands,
      restoredStrands,
      strandGeom,
    };
  }, [headGeometry, isMobile]);
}

export function updateStrandMesh(mesh, strands, growthFactor, visibleFraction = 1) {
  if (!mesh || !strands.length) return;
  const dummy = new THREE.Object3D();
  const count = strands.length;

  for (let i = 0; i < count; i++) {
    const s = strands[i];
    const localProgress = THREE.MathUtils.clamp(
      growthFactor * 1.3 - s.phase * 0.3,
      0,
      1
    );
    const active = s.phase <= visibleFraction && localProgress > 0.01;
    if (!active) {
      dummy.position.set(0, -100, 0);
      dummy.scale.set(0.0001, 0.0001, 0.0001);
    } else {
      dummy.position.copy(s.pos);
      dummy.quaternion.copy(s.quat);
      const lenScale = s.len * (0.28 + 0.72 * localProgress);
      const thickScale = s.thick * (0.6 + 0.4 * localProgress);
      dummy.scale.set(thickScale, lenScale, thickScale);
    }
    dummy.updateMatrix();
    mesh.setMatrixAt(i, dummy.matrix);
  }
  mesh.instanceMatrix.needsUpdate = true;
}

/**
 * 3D Motorized FUE Harvesting Micro-Punch Handpiece (Chapter 03)
 */
export function FueHarvestingInstrument({ groupRef }) {
  return (
    <group ref={groupRef} visible={false}>
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.13, 0.145, 1.48, 24]} />
        <meshStandardMaterial color="#C8CDD4" metalness={0.86} roughness={0.22} />
      </mesh>
      <mesh position={[-0.24, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.155, 0.155, 0.58, 24]} />
        <meshStandardMaterial color="#1E2025" metalness={0.35} roughness={0.55} />
      </mesh>
      <mesh position={[0.32, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.142, 0.142, 0.095, 24]} />
        <meshStandardMaterial color="#E30A17" metalness={0.35} roughness={0.28} />
      </mesh>
      <mesh position={[0.92, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.038, 0.125, 0.44, 20]} />
        <meshStandardMaterial color="#E2E6EC" metalness={0.9} roughness={0.16} />
      </mesh>
      <mesh position={[1.3, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.02, 0.024, 0.36, 16]} />
        <meshStandardMaterial color="#F4F6F9" metalness={0.94} roughness={0.12} />
      </mesh>
      <mesh position={[-0.82, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.11, 0.075, 0.22, 16]} />
        <meshStandardMaterial color="#2A2D34" metalness={0.5} roughness={0.45} />
      </mesh>
    </group>
  );
}

/**
 * Magnified 3D Educational Follicular Unit & Dermal Cross-Section (Chapter 03)
 */
export function MagnifiedFollicleModel({ groupRef }) {
  return (
    <group ref={groupRef} visible={false}>
      <mesh position={[0, -0.36, 0]}>
        <cylinderGeometry args={[0.62, 0.6, 0.22, 32]} />
        <meshStandardMaterial
          color="#8C4E42"
          roughness={0.62}
          metalness={0.05}
          transparent
          opacity={0.82}
        />
      </mesh>
      <mesh position={[0, -0.23, 0]}>
        <cylinderGeometry args={[0.63, 0.62, 0.055, 32]} />
        <meshStandardMaterial color="#C8927B" roughness={0.55} metalness={0.04} />
      </mesh>
      <mesh position={[0, -0.26, 0]} scale={[1, 1.32, 1]}>
        <sphereGeometry args={[0.13, 20, 20]} />
        <meshStandardMaterial
          color="#E5B299"
          roughness={0.35}
          emissive="#E30A17"
          emissiveIntensity={0.2}
        />
      </mesh>
      <mesh position={[0, 0.0, 0]}>
        <cylinderGeometry args={[0.085, 0.12, 0.42, 18]} />
        <meshStandardMaterial
          color="#F0D2C0"
          roughness={0.4}
          transparent
          opacity={0.75}
        />
      </mesh>
      {[
        { pos: [-0.04, 0.42, 0.02], rot: [0.08, 0, 0.14] },
        { pos: [0.0, 0.48, 0.0], rot: [0.02, 0, -0.02] },
        { pos: [0.045, 0.4, -0.02], rot: [-0.06, 0, -0.15] },
      ].map((shaft, idx) => (
        <mesh key={idx} position={shaft.pos} rotation={shaft.rot}>
          <cylinderGeometry args={[0.011, 0.025, 0.86, 12]} />
          <meshStandardMaterial color="#181513" roughness={0.38} metalness={0.12} />
        </mesh>
      ))}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0.14, 0]}>
        <torusGeometry args={[0.8, 0.014, 12, 64]} />
        <meshStandardMaterial
          color="#E30A17"
          emissive="#E30A17"
          emissiveIntensity={0.5}
        />
      </mesh>
    </group>
  );
}

/**
 * 3D Choi Implanter Pen Model (Chapter 04)
 */
export function ChoiImplanterPen({ groupRef, plungerRef }) {
  return (
    <group ref={groupRef} visible={false}>
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.1, 0.115, 1.78, 24]} />
        <meshStandardMaterial color="#1E2026" metalness={0.45} roughness={0.35} />
      </mesh>
      <mesh position={[0.4, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.112, 0.106, 0.4, 24]} />
        <meshStandardMaterial color="#D5DAE0" metalness={0.86} roughness={0.22} />
      </mesh>
      <mesh position={[-0.22, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.114, 0.114, 0.18, 24]} />
        <meshStandardMaterial color="#E30A17" metalness={0.3} roughness={0.28} />
      </mesh>
      <mesh position={[1.0, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.034, 0.098, 0.34, 20]} />
        <meshStandardMaterial color="#E5E9EF" metalness={0.9} roughness={0.16} />
      </mesh>
      <mesh position={[1.36, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.014, 0.02, 0.4, 14]} />
        <meshStandardMaterial color="#FFFFFF" metalness={0.95} roughness={0.1} />
      </mesh>
      <group ref={plungerRef} position={[-1.04, 0, 0]}>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.042, 0.042, 0.36, 16]} />
          <meshStandardMaterial color="#D5DAE0" metalness={0.85} roughness={0.2} />
        </mesh>
        <mesh position={[-0.2, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.105, 0.09, 0.095, 20]} />
          <meshStandardMaterial color="#E30A17" metalness={0.35} roughness={0.3} />
        </mesh>
      </group>
    </group>
  );
}

/**
 * 3D Educational Golden-Amber PRP Centrifuge Vial (Chapters 05–06)
 * Uses single-pass clearcoat glass (no heavy multi-pass transmission FBO)
 * so it renders cleanly at 60fps across desktop, mobile, and software WebGL.
 */
export function PrpVialModel({ groupRef }) {
  return (
    <group ref={groupRef} visible={false}>
      {/* Bottom separated erythrocyte layer */}
      <mesh position={[0, -0.52, 0]}>
        <cylinderGeometry args={[0.315, 0.315, 0.56, 28]} />
        <meshStandardMaterial color="#6B0B14" roughness={0.24} metalness={0.08} />
      </mesh>
      {/* Thin buffy coat interface */}
      <mesh position={[0, -0.22, 0]}>
        <cylinderGeometry args={[0.316, 0.316, 0.048, 28]} />
        <meshStandardMaterial color="#F2E4D4" roughness={0.3} />
      </mesh>
      {/* Glowing golden-amber Platelet-Rich Plasma (PRP) layer */}
      <mesh position={[0, 0.18, 0]}>
        <cylinderGeometry args={[0.315, 0.315, 0.74, 28]} />
        <meshPhysicalMaterial
          color="#EDA827"
          emissive="#C87E0F"
          emissiveIntensity={0.48}
          roughness={0.14}
          metalness={0.06}
          clearcoat={0.9}
          clearcoatRoughness={0.08}
        />
      </mesh>
      {/* Single-pass borosilicate glass outer shell */}
      <mesh>
        <cylinderGeometry args={[0.365, 0.365, 1.72, 32]} />
        <meshPhysicalMaterial
          color="#EBF2FA"
          roughness={0.06}
          metalness={0.14}
          clearcoat={1}
          clearcoatRoughness={0.04}
          transparent
          opacity={0.28}
          depthWrite={false}
        />
      </mesh>
      <mesh position={[0, -0.86, 0]}>
        <sphereGeometry
          args={[0.365, 28, 14, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2]}
        />
        <meshPhysicalMaterial
          color="#EBF2FA"
          roughness={0.06}
          clearcoat={1}
          transparent
          opacity={0.28}
          depthWrite={false}
        />
      </mesh>
      {/* Aluminum sterile crimp collar & crimson stopper */}
      <mesh position={[0, 0.92, 0]}>
        <cylinderGeometry args={[0.39, 0.39, 0.16, 28]} />
        <meshStandardMaterial color="#CFD5DC" metalness={0.9} roughness={0.22} />
      </mesh>
      <mesh position={[0, 1.07, 0]}>
        <cylinderGeometry args={[0.35, 0.38, 0.16, 28]} />
        <meshStandardMaterial color="#C90819" roughness={0.38} metalness={0.12} />
      </mesh>
      {/* Subtle golden orbital accent */}
      <mesh rotation={[Math.PI / 2.4, 0.25, 0]}>
        <torusGeometry args={[0.68, 0.009, 10, 64]} />
        <meshStandardMaterial
          color="#D4A937"
          emissive="#D4A937"
          emissiveIntensity={0.65}
        />
      </mesh>
    </group>
  );
}

/**
 * Generates a realistic human eyeball texture (warm natural ivory sclera with subtle
 * corner warmth & upper-eyelid ambient shadow, dark limbal ring, rich warm espresso-brown
 * iris with delicate radial crypt fibers, and crisp pupil).
 */
function createHumanEyeTexture() {
  if (typeof document === "undefined") return null;
  const w = 512;
  const h = 256;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  // Natural warm-ivory sclera (never stark neon white)
  const scleraGrad = ctx.createLinearGradient(0, 0, 0, h);
  scleraGrad.addColorStop(0.0, "#C9B9AF"); // subtle upper-eyelid AO shadow
  scleraGrad.addColorStop(0.32, "#EFEAE4");
  scleraGrad.addColorStop(0.68, "#F2EDE7");
  scleraGrad.addColorStop(1.0, "#D9C9BF");
  ctx.fillStyle = scleraGrad;
  ctx.fillRect(0, 0, w, h);

  // Subtle natural peripheral scleral softness
  const cx = w * 0.5;
  const cy = h * 0.5;
  const cornerWarmth = ctx.createRadialGradient(cx, cy, 42, cx, cy, 170);
  cornerWarmth.addColorStop(0, "rgba(245, 240, 236, 0)");
  cornerWarmth.addColorStop(0.75, "rgba(218, 178, 164, 0.18)");
  cornerWarmth.addColorStop(1, "rgba(196, 146, 132, 0.34)");
  ctx.fillStyle = cornerWarmth;
  ctx.fillRect(0, 0, w, h);

  // Dark limbal ring
  const irisR = 46;
  ctx.beginPath();
  ctx.arc(cx, cy, irisR + 3, 0, Math.PI * 2);
  ctx.fillStyle = "#1E1612";
  ctx.fill();

  // Rich warm dark-brown / hazel human iris base
  const irisGrad = ctx.createRadialGradient(cx, cy, 10, cx, cy, irisR);
  irisGrad.addColorStop(0.0, "#3D2618");
  irisGrad.addColorStop(0.45, "#5A3822");
  irisGrad.addColorStop(0.82, "#382215");
  irisGrad.addColorStop(1.0, "#1D130E");
  ctx.beginPath();
  ctx.arc(cx, cy, irisR, 0, Math.PI * 2);
  ctx.fillStyle = irisGrad;
  ctx.fill();

  // Delicate radial iris crypt fibers
  const rand = createSeededRandom(5512);
  for (let i = 0; i < 140; i++) {
    const angle = (i / 140) * Math.PI * 2 + (rand() - 0.5) * 0.04;
    const r0 = 15 + rand() * 5;
    const r1 = irisR - 3 - rand() * 6;
    ctx.strokeStyle =
      i % 3 === 0
        ? `rgba(148, 104, 66, ${0.22 + rand() * 0.25})`
        : `rgba(42, 24, 15, ${0.3 + rand() * 0.35})`;
    ctx.lineWidth = 0.8 + rand() * 1.1;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(angle) * r0, cy + Math.sin(angle) * r0);
    ctx.lineTo(cx + Math.cos(angle) * r1, cy + Math.sin(angle) * r1);
    ctx.stroke();
  }

  // Deep black pupil
  ctx.beginPath();
  ctx.arc(cx, cy, 17.5, 0, Math.PI * 2);
  ctx.fillStyle = "#080707";
  ctx.fill();

  // Soft upper-eyelid cast shadow over top of iris for natural depth
  const lidShadow = ctx.createLinearGradient(0, cy - irisR - 10, 0, cy - 6);
  lidShadow.addColorStop(0, "rgba(28, 18, 14, 0.58)");
  lidShadow.addColorStop(1, "rgba(28, 18, 14, 0)");
  ctx.fillStyle = lidShadow;
  ctx.fillRect(cx - irisR - 18, cy - irisR - 10, (irisR + 18) * 2, irisR + 6);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates a natural curved almond orbital skin-frame mask (RGBA CanvasTexture):
 * - Crisp, anatomically proportioned almond eye opening (alpha = 0) revealing the living 3D eyeball
 * - Soft dark upper eyelash line & subtle lower-lid crease shadow
 * - Feathered warm skin perimeter fading seamlessly into LeePerrySmith's orbital skin
 */
function createAlmondOrbitalFrameTexture() {
  if (typeof document === "undefined") return null;
  const w = 256;
  const h = 160;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.clearRect(0, 0, w, h);

  // Soft feathered skin base closely matched to Map-COL.jpg warm-fair orbital skin tone
  const skinGrad = ctx.createRadialGradient(w * 0.5, h * 0.48, 28, w * 0.5, h * 0.48, w * 0.42);
  skinGrad.addColorStop(0.0, "rgba(214, 180, 165, 0.96)");
  skinGrad.addColorStop(0.55, "rgba(216, 184, 170, 0.72)");
  skinGrad.addColorStop(0.82, "rgba(216, 184, 170, 0.18)");
  skinGrad.addColorStop(1.0, "rgba(216, 184, 170, 0.0)");
  ctx.fillStyle = skinGrad;
  ctx.fillRect(0, 0, w, h);

  // Subtle realistic upper-eyelid fold crease above the aperture
  ctx.strokeStyle = "rgba(148, 108, 94, 0.36)";
  ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.moveTo(w * 0.22, h * 0.44);
  ctx.quadraticCurveTo(w * 0.5, h * 0.23, w * 0.78, h * 0.44);
  ctx.stroke();

  // Carve crisp natural almond eye aperture using destination-out
  ctx.save();
  ctx.globalCompositeOperation = "destination-out";
  ctx.beginPath();
  ctx.moveTo(w * 0.21, h * 0.53);
  ctx.bezierCurveTo(w * 0.36, h * 0.31, w * 0.64, h * 0.31, w * 0.79, h * 0.51);
  ctx.bezierCurveTo(w * 0.65, h * 0.67, w * 0.35, h * 0.68, w * 0.21, h * 0.53);
  ctx.closePath();
  ctx.fillStyle = "#000000";
  ctx.fill();
  ctx.restore();

  // Soft natural upper eyelash line along top rim of almond opening
  ctx.strokeStyle = "rgba(44, 30, 24, 0.85)";
  ctx.lineWidth = 3.0;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(w * 0.215, h * 0.525);
  ctx.bezierCurveTo(w * 0.36, h * 0.315, w * 0.64, h * 0.315, w * 0.788, h * 0.51);
  ctx.stroke();

  // Very delicate lower lash margin
  ctx.strokeStyle = "rgba(132, 96, 84, 0.34)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(w * 0.22, h * 0.535);
  ctx.bezierCurveTo(w * 0.36, h * 0.67, w * 0.64, h * 0.665, w * 0.785, h * 0.515);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Living 3D Human Eye Pair + Curved Almond Orbital Frame & Moving Blinking Eyelids
 * Nestled flush inside the exact orbital sockets of RyanPatientHead.glb (y ~ 1.60):
 * - Crisp almond eye aperture with zero protruding spheres or double eyelids
 * - Warm natural sclera, dark-brown iris with radial fibers, and daylight corneal catchlights
 * - Subtle saccadic & pointer-responsive eye gaze
 * - Smooth upper-eyelid blink closure synced with face morph targets
 */
export function LivingHumanEyes({
  eyeLeftRef,
  eyeRightRef,
  upperLidLeftRef,
  upperLidRightRef,
  lowerLidLeftRef,
  lowerLidRightRef,
}) {
  const { eyeTex, orbitalFrameTex } = useMemo(
    () => ({
      eyeTex: createHumanEyeTexture(),
      orbitalFrameTex: createAlmondOrbitalFrameTexture(),
    }),
    []
  );

  // Curved subtle orbital patch geometry hugging the eye socket cleanly
  const orbitalPatchGeom = useMemo(() => {
    const g = new THREE.PlaneGeometry(0.62, 0.38, 12, 8);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const px = p.getX(i);
      const py = p.getY(i);
      const curveZ = -0.22 * (px * px + py * py * 0.65);
      p.setZ(i, curveZ);
    }
    g.computeVertexNormals();
    return g;
  }, []);

  // Exact anatomical orbital socket centers aligned directly over the real palpebral crease
  const eyes = useMemo(
    () => [
      {
        key: "right",
        pos: [-0.66, 1.615, 1.735],
        eyeRef: eyeRightRef,
        upperRef: upperLidRightRef,
        lowerRef: lowerLidRightRef,
        yawOffset: -0.14,
        mirrorX: 1,
      },
      {
        key: "left",
        pos: [0.47, 1.605, 1.725],
        eyeRef: eyeLeftRef,
        upperRef: upperLidLeftRef,
        lowerRef: lowerLidLeftRef,
        yawOffset: 0.14,
        mirrorX: -1,
      },
    ],
    [
      eyeLeftRef,
      eyeRightRef,
      upperLidLeftRef,
      upperLidRightRef,
      lowerLidLeftRef,
      lowerLidRightRef,
    ]
  );

  return (
    <group>
      {eyes.map((eye) => (
        <group
          key={eye.key}
          position={eye.pos}
          rotation={[0.04, eye.yawOffset, 0]}
        >
          {/* Living 3D Eyeball tucked inside the orbital recess */}
          <group ref={eye.eyeRef} position={[0, 0, -0.02]}>
            <mesh rotation={[0, -Math.PI / 2, 0]} scale={[0.92, 0.88, 0.85]}>
              <sphereGeometry args={[0.175, 28, 22]} />
              <meshPhysicalMaterial
                map={eyeTex}
                roughness={0.14}
                metalness={0.0}
                clearcoat={1.0}
                clearcoatRoughness={0.05}
              />
            </mesh>
          </group>

          {/* Moving Upper Eyelid Shutter (sweeps smoothly across eyeball inside almond frame on blinks) */}
          <group ref={eye.upperRef} position={[0, 0, -0.01]} rotation={[-0.62, 0, 0]}>
            <mesh scale={[0.95, 0.9, 0.88]}>
              <sphereGeometry
                args={[0.184, 24, 14, 0, Math.PI * 2, 0, Math.PI * 0.46]}
              />
              <meshStandardMaterial
                color="#D3AFA0"
                roughness={0.9}
                metalness={0.0}
              />
            </mesh>
          </group>

          {/* Subtle Lower Eyelid Softening Rim (rises slightly during Chapters 08–09 smile) */}
          <group ref={eye.lowerRef} position={[0, 0, -0.01]} rotation={[0.56, 0, 0]}>
            <mesh rotation={[Math.PI, 0, 0]} scale={[0.95, 0.9, 0.88]}>
              <sphereGeometry
                args={[0.183, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.4]}
              />
              <meshStandardMaterial
                color="#D6B4A5"
                roughness={0.9}
                metalness={0.0}
              />
            </mesh>
          </group>

          {/* Feathered Curved Almond Orbital Skin Frame (blends seamlessly into face mesh) */}
          <mesh
            geometry={orbitalPatchGeom}
            position={[0, 0.005, 0.148]}
            scale={[eye.mirrorX, 1, 1]}
          >
            <meshStandardMaterial
              map={orbitalFrameTex}
              roughness={0.92}
              metalness={0.0}
              transparent
              depthWrite={false}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/**
 * Converts LeePerrySmith's specular map (Map-SPEC.jpg) into an authentic velvety matte
 * human skin roughness map (range 0.72–0.94) so forehead, nose, cheeks, and chin never
 * exhibit plastic/oily specular hot spots under bright daylight studio lighting.
 */
function buildMatteSkinRoughnessTexture(specTex) {
  if (typeof document === "undefined" || !specTex?.image) return null;
  const img = specTex.image;
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.drawImage(img, 0, 0, size, size);
  const imgData = ctx.getImageData(0, 0, size, size);
  const d = imgData.data;
  for (let i = 0; i < d.length; i += 4) {
    // Invert specular (0..255) -> soft matte human skin roughness (188..242 => 0.74..0.95)
    const specNorm = d[i] / 255;
    const roughByte = Math.round((0.94 - specNorm * 0.19) * 255);
    d[i] = roughByte;
    d[i + 1] = roughByte;
    d[i + 2] = roughByte;
    d[i + 3] = 255;
  }
  ctx.putImageData(imgData, 0, 0);

  const out = new THREE.CanvasTexture(canvas);
  out.needsUpdate = true;
  return out;
}

/**
 * Reusable GLTF loader hook for RyanPatientHead.glb (CC BY 3.0 head scan with
 * 6 baked glTF 2.0 facial morph targets: eyeBlinkLeft, eyeBlinkRight,
 * browConcern, browLift, mouthSmile, cheekSquint) + calibrated matte PBR skin textures.
 */
export function usePatientHeadAssets() {
  const gltf = useGLTF("/models/journey/RyanPatientHead.glb");
  const textures = useTexture(
    {
      map: "/models/journey/Map-COL.jpg",
      normalMap: "/models/journey/Infinite-Level_02_Tangent_SmoothUV.jpg",
      specMap: "/models/journey/Map-SPEC.jpg",
    },
    (loaded) => {
      if (loaded?.map) {
        loaded.map.colorSpace = THREE.SRGBColorSpace;
        loaded.map.needsUpdate = true;
      }
    }
  );

  const matteRoughnessMap = useMemo(
    () => buildMatteSkinRoughnessTexture(textures.specMap),
    [textures.specMap]
  );

  const headAsset = useMemo(() => {
    let geom = null;
    let morphDict = null;
    let morphInfluences = null;
    gltf.scene.traverse((obj) => {
      if (!geom && obj.isMesh && obj.geometry) {
        geom = obj.geometry;
        morphDict = obj.morphTargetDictionary || null;
        morphInfluences = obj.morphTargetInfluences
          ? [...obj.morphTargetInfluences]
          : null;
      }
    });
    return {
      headGeometry: geom,
      morphTargetDictionary: morphDict,
      initialMorphInfluences: morphInfluences,
    };
  }, [gltf]);

  return {
    ...headAsset,
    textures: {
      map: textures.map,
      normalMap: textures.normalMap,
      roughnessMap: matteRoughnessMap,
    },
  };
}

useGLTF.preload("/models/journey/RyanPatientHead.glb");
