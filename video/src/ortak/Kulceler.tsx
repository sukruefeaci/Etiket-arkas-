import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import React, {useLayoutEffect, useMemo} from 'react';
import {useVideoConfig} from 'remotion';
import * as THREE from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {renk} from './tema';

export type KulceDurum = {x: number; y: number; z: number; rx?: number; ry?: number; rz?: number};

/** 20 külçelik piramit: her biri değerin %5'i. Sondan başa doğru eksilir. */
export const PIRAMIT: KulceDurum[] = [4, 3, 2, 1].flatMap((n, kat) =>
  [-1, 1].flatMap((sira) => Array.from({length: n}, (_, i) => ({x: (i - (n - 1) / 2) * 1.14, y: kat * 0.56, z: sira * 1.17}))),
);

const Isik: React.FC<{kamera: [number, number, number]; hedef: [number, number, number]}> = ({kamera, hedef}) => {
  const {gl, scene, camera} = useThree();
  useLayoutEffect(() => {
    const p = new THREE.PMREMGenerator(gl);
    scene.environment = p.fromScene(new RoomEnvironment(), 0.03).texture;
    scene.environmentIntensity = 1.35;
    return () => p.dispose();
  }, [gl, scene]);
  camera.position.set(...kamera);
  camera.lookAt(...hedef);
  camera.updateMatrixWorld();
  return (
    <>
      <directionalLight position={[-4, 7, 5]} intensity={2.4} />
      <pointLight position={[6, 2, 4]} intensity={40} color={renk.sari} />
    </>
  );
};

export const Kulceler: React.FC<{durumlar: KulceDurum[]; kamera: [number, number, number]; hedef: [number, number, number]; fov?: number}> = ({durumlar, kamera, hedef, fov = 30}) => {
  const {width, height} = useVideoConfig();
  const [geo, mat] = useMemo(() => {
    const s = new THREE.Shape([[-0.46, 0], [0.46, 0], [0.36, 0.42], [-0.36, 0.42]].map(([x, y]) => new THREE.Vector2(x, y)));
    const g = new THREE.ExtrudeGeometry(s, {depth: 2.05, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.05, bevelSegments: 4});
    g.translate(0, 0.05, -1.025);
    return [g, new THREE.MeshStandardMaterial({color: '#FFC400', metalness: 1, roughness: 0.24})];
  }, []);
  return (
    <ThreeCanvas width={width} height={height} camera={{fov, near: 0.1, far: 100}} gl={{alpha: true, antialias: true}}>
      <Isik kamera={kamera} hedef={hedef} />
      {durumlar.map((d, i) => <mesh key={i} geometry={geo} material={mat} position={[d.x, d.y, d.z]} rotation={[d.rx ?? 0, d.ry ?? 0, d.rz ?? 0]} />)}
    </ThreeCanvas>
  );
};
