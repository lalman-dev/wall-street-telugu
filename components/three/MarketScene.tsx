"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

type Props = {
  /** 0 → 1, written by the scroll section; the scene reads it every frame */
  progress: React.MutableRefObject<number>;
  onUnsupported?: () => void;
};

const sm = (a: number, b: number, x: number) => {
  const k = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return k * k * (3 - 2 * k);
};

export default function MarketScene({ progress, onUnsupported }: Props) {
  const mountRef = useRef<HTMLDivElement>(null);
  const unsupportedRef = useRef(onUnsupported);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      unsupportedRef.current?.();
      return;
    }

    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const small = mount.clientWidth < 700;
    const COLS = small ? 20 : 30;
    const ROWS = small ? 14 : 22;
    const SX = 1.05;
    const SZ = 1.15;
    const N = COLS * ROWS;

    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio, small ? 1.5 : 1.75),
    );
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.domElement.style.cssText = "display:block;width:100%;height:100%";
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0x080909, 22, 58);
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 140);

    // Lighting: warm key, gold rim, soft hemisphere fill
    scene.add(new THREE.HemisphereLight(0xe1c786, 0x080909, 0.9));
    const key = new THREE.DirectionalLight(0xffe2a8, 2.6);
    key.position.set(-10, 18, 14);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0xc6a15b, 1.8);
    rim.position.set(14, 6, -16);
    scene.add(rim);

    // Candles (bodies + wicks) as instanced meshes
    const bodyGeo = new THREE.BoxGeometry(0.62, 1, 0.62);
    bodyGeo.translate(0, 0.5, 0);
    const bodyMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      metalness: 0.3,
      roughness: 0.4,
      emissive: 0x1a1408,
      emissiveIntensity: 0.6,
    });
    const bodies = new THREE.InstancedMesh(bodyGeo, bodyMat, N);
    bodies.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    bodies.frustumCulled = false;

    const wickGeo = new THREE.BoxGeometry(0.05, 1, 0.05);
    wickGeo.translate(0, 0.5, 0);
    const wickMat = new THREE.MeshBasicMaterial({
      color: 0xeae7e0,
      transparent: true,
      opacity: 0.35,
    });
    const wicks = new THREE.InstancedMesh(wickGeo, wickMat, N);
    wicks.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    wicks.frustumCulled = false;
    scene.add(bodies, wicks);

    // Floor grid
    const grid = new THREE.GridHelper(70, 70, 0xc6a15b, 0x3a3a38);
    const gridMat = grid.material as THREE.LineBasicMaterial;
    gridMat.transparent = true;
    gridMat.opacity = 0.16;
    grid.position.y = -0.02;
    scene.add(grid);

    // Target / stop planes (the "risk" chapter)
    const disposables: { dispose: () => void }[] = [];
    const makePlane = (color: number, y: number) => {
      const geo = new THREE.PlaneGeometry(COLS * SX + 4, ROWS * SZ + 4);
      geo.rotateX(-Math.PI / 2);
      const mat = new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      const mesh = new THREE.Mesh(geo, mat);
      const edgeGeo = new THREE.EdgesGeometry(geo);
      const edgeMat = new THREE.LineBasicMaterial({
        color,
        transparent: true,
        opacity: 0,
      });
      mesh.add(new THREE.LineSegments(edgeGeo, edgeMat));
      mesh.position.y = y;
      scene.add(mesh);
      disposables.push(geo, mat, edgeGeo, edgeMat);
      return { mat, edgeMat };
    };
    const target = makePlane(0xc6a15b, 5.2);
    const stop = makePlane(0xc47870, 0.9);

    // Floating gold dust
    const DUST = small ? 160 : 320;
    const pos = new Float32Array(DUST * 3);
    for (let i = 0; i < DUST; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 42;
      pos[i * 3 + 1] = Math.random() * 14;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 34;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const dustMat = new THREE.PointsMaterial({
      color: 0xe1c786,
      size: 0.07,
      transparent: true,
      opacity: 0.7,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const dust = new THREE.Points(dustGeo, dustMat);
    scene.add(dust);

    // Camera path
    const camCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-6, 17, 30),
      new THREE.Vector3(-17, 9.5, 23),
      new THREE.Vector3(3, 3.6, 15.5),
      new THREE.Vector3(21, 6.5, 21),
    ]);
    const lookCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.5, 0),
      new THREE.Vector3(3, 1.5, 0),
      new THREE.Vector3(8, 2.2, -3),
      new THREE.Vector3(5, 2.4, 0),
    ]);

    const UP = new THREE.Color(0xc6a15b);
    const DOWN = new THREE.Color(0x77736a);
    const dummy = new THREE.Object3D();
    const camPos = new THREE.Vector3();
    const look = new THREE.Vector3();
    const pointer = { x: 0, y: 0 };
    let mx = 0;
    let my = 0;
    let sp = progress.current;
    let visible = true;
    let raf = 0;
    const clock = new THREE.Clock();

    const resize = () => {
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.fov = w / h < 1 ? 58 : 38;
      camera.updateProjectionMatrix();
    };
    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(mount);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
    });
    io.observe(mount);
    const onMove = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    const frame = () => {
      raf = requestAnimationFrame(frame);
      if (!visible) return;

      const t = reduce ? 2 : clock.getElapsedTime();
      sp += (progress.current - sp) * 0.08;
      const p = Math.min(1, Math.max(0, sp));
      const order = sm(0.1, 0.55, p);

      for (let j = 0; j < ROWS; j++) {
        let prev = 0;
        for (let i = 0; i < COLS; i++) {
          const idx = j * COLS + i;
          const n = Math.abs(
            Math.sin(i * 1.7 + j * 2.3 + t * 1.2) *
              Math.sin(i * 0.63 - j * 1.13 + t * 0.7),
          );
          const chaos = 0.3 + 2.9 * n;
          const trend =
            0.45 +
            (i / (COLS - 1)) * 4.3 +
            Math.sin(i * 0.55) * 0.35 +
            Math.sin(j * 0.6 + t * 0.4) * 0.12;
          const h = Math.max(
            0.12,
            chaos +
              (trend - chaos) * order +
              Math.sin(t * 0.9 + i * 0.4 + j * 0.2) * 0.06,
          );
          const x = (i - (COLS - 1) / 2) * SX;
          const z = (j - (ROWS - 1) / 2) * SZ;

          dummy.position.set(x, 0, z);
          dummy.scale.set(1, h, 1);
          dummy.updateMatrix();
          bodies.setMatrixAt(idx, dummy.matrix);

          dummy.position.set(x, -0.12, z);
          dummy.scale.set(1, h + 0.55, 1);
          dummy.updateMatrix();
          wicks.setMatrixAt(idx, dummy.matrix);

          bodies.setColorAt(idx, h >= prev ? UP : DOWN);
          prev = h;
        }
      }
      bodies.instanceMatrix.needsUpdate = true;
      wicks.instanceMatrix.needsUpdate = true;
      if (bodies.instanceColor) bodies.instanceColor.needsUpdate = true;

      const r = sm(0.68, 0.85, p);
      target.mat.opacity = 0.1 * r;
      target.edgeMat.opacity = 0.75 * r;
      stop.mat.opacity = 0.1 * r;
      stop.edgeMat.opacity = 0.75 * r;

      dust.rotation.y = t * 0.02;
      dust.position.y = Math.sin(t * 0.3) * 0.2;

      camCurve.getPoint(p, camPos);
      lookCurve.getPoint(p, look);
      mx += (pointer.x - mx) * 0.05;
      my += (pointer.y - my) * 0.05;
      camera.position.set(
        camPos.x + mx * 1.6,
        camPos.y - my * 0.9 + Math.sin(t * 0.2) * 0.15,
        camPos.z,
      );
      camera.lookAt(look);

      renderer.render(scene, camera);
    };
    frame();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      [
        bodyGeo,
        bodyMat,
        bodies,
        wickGeo,
        wickMat,
        wicks,
        dustGeo,
        dustMat,
        grid.geometry,
        gridMat,
        ...disposables,
      ].forEach((d) => (d as { dispose?: () => void }).dispose?.());
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [progress]);

  return <div ref={mountRef} className="absolute inset-0" aria-hidden />;
}
