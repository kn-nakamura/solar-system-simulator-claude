/**
 * 太陽系シーン全体を管理するコンポーネント
 * - Canvas 内に配置される Three.js シーン
 * - 太陽・惑星・星空・カメラ制御を統合
 */
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import Sun from "./Sun";
import Planet from "./Planet";
import Stars from "./Stars";
import CameraController from "./CameraController";
import planets from "../data/planets";

interface SolarSystemSceneProps {
  isPaused: boolean;
  speed: number;
  showLabels: boolean;
  showOrbits: boolean;
  selectedPlanet: string | null;
  onSelectPlanet: (id: string | null) => void;
  resetTrigger: number;
}

const SolarSystemScene: React.FC<SolarSystemSceneProps> = ({
  isPaused,
  speed,
  showLabels,
  showOrbits,
  selectedPlanet,
  onSelectPlanet,
  resetTrigger,
}) => {
  // 選択中の惑星位置をトラッキング
  const targetPosRef = useRef<THREE.Vector3 | null>(null);
  const anglesRef = useRef<Map<string, number>>(new Map());

  // 角度の初期化（各惑星ランダムな開始位置）
  if (anglesRef.current.size === 0) {
    planets.forEach((p) => {
      anglesRef.current.set(p.id, Math.random() * Math.PI * 2);
    });
  }

  // 選択惑星の位置を毎フレーム計算（カメラ追従用）
  useFrame((_, delta) => {
    if (!isPaused) {
      planets.forEach((p) => {
        const cur = anglesRef.current.get(p.id) || 0;
        anglesRef.current.set(p.id, cur + p.orbitSpeed * speed * delta);
      });
    }
    if (selectedPlanet) {
      const p = planets.find((pl) => pl.id === selectedPlanet);
      if (p) {
        const angle = anglesRef.current.get(p.id) || 0;
        targetPosRef.current = new THREE.Vector3(
          Math.cos(angle) * p.orbitRadius,
          0,
          Math.sin(angle) * p.orbitRadius
        );
      }
    } else {
      targetPosRef.current = null;
    }
  });

  const handleSelect = (id: string) => {
    onSelectPlanet(selectedPlanet === id ? null : id);
  };

  return (
    <>
      <Stars />
      <Sun />
      {planets.map((p) => (
        <Planet
          key={p.id}
          data={p}
          isPaused={isPaused}
          speed={speed}
          showLabels={showLabels}
          showOrbits={showOrbits}
          isSelected={selectedPlanet === p.id}
          onSelect={handleSelect}
        />
      ))}
      <CameraController
        targetPosition={targetPosRef.current}
        resetTrigger={resetTrigger}
      />
    </>
  );
};

export default SolarSystemScene;
