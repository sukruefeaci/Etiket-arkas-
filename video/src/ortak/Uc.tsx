import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import React, {useLayoutEffect, useMemo} from 'react';
import * as THREE from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {renk} from './tema';

export type Nesne = {tip: 'kulce' | 'sikke' | 'bilezik'; x?: number; y?: number; z?: number; rx?: number; ry?: number; rz?: number; o?: number};
type Uclu = [number, number, number];

const Isik: React.FC<{kamera: Uclu; hedef: Uclu}> = ({kamera, hedef}) => {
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

/** Altın nesneleri 3B çizer: külçe, sikke, bilezik. Kutunun içine oturur. */
export const Uc: React.FC<{nesneler: Nesne[]; en: number; boy: number; kamera?: Uclu; hedef?: Uclu; fov?: number; style?: React.CSSProperties}> = ({nesneler, en, boy, kamera = [0, 1.6, 7], hedef = [0, 0.2, 0], fov = 30, style}) => {
  const [geo, mat, sikkeMat] = useMemo(() => {
    const s = new THREE.Shape([[-0.46, 0], [0.46, 0], [0.36, 0.42], [-0.36, 0.42]].map(([x, y]) => new THREE.Vector2(x, y)));
    const kulce = new THREE.ExtrudeGeometry(s, {depth: 2.05, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.05, bevelSegments: 4});
    kulce.translate(0, 0.05, -1.025);
    // Sikke: kalkık kenarlı disk (kesit döndürülür)
    const sikke = new THREE.LatheGeometry([[0, 0.05], [0.8, 0.05], [0.84, 0.09], [0.97, 0.09], [1, 0.05], [1, -0.05], [0.97, -0.09], [0.84, -0.09], [0.8, -0.05], [0, -0.05]].map(([x, y]) => new THREE.Vector2(x, y)), 72);
    const bilezik = new THREE.TorusGeometry(1, 0.13, 24, 90);
    return [{kulce, sikke, bilezik}, new THREE.MeshStandardMaterial({color: '#FFC400', metalness: 1, roughness: 0.24, side: THREE.DoubleSide}), new THREE.MeshStandardMaterial({color: '#FFB400', metalness: 0.78, roughness: 0.3, side: THREE.DoubleSide})];
  }, []);
  return (
    <div style={{position: 'absolute', width: en, height: boy, ...style}}>
      <ThreeCanvas width={Math.round(en)} height={Math.round(boy)} camera={{fov, near: 0.1, far: 100}} gl={{alpha: true, antialias: true}}>
        <Isik kamera={kamera} hedef={hedef} />
        {nesneler.map((d, i) => <mesh key={i} geometry={geo[d.tip]} material={d.tip === 'sikke' ? sikkeMat : mat} position={[d.x ?? 0, d.y ?? 0, d.z ?? 0]} rotation={[d.rx ?? 0, d.ry ?? 0, d.rz ?? 0]} scale={d.o ?? 1} />)}
      </ThreeCanvas>
    </div>
  );
};
