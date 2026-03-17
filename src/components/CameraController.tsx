/**
 * カメラ制御コンポーネント
 * - OrbitControls でマウス操作（回転・ズーム・パン）
 * - 惑星選択時にカメラをスムーズ移動
 * - Reset View でデフォルト位置に戻る
 */
import { useRef, useEffect } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import type { OrbitControls as OrbitControlsType } from "three-stdlib";
import * as THREE from "three";

interface CameraControllerProps {
  targetPosition: THREE.Vector3 | null;
  resetTrigger: number;
}

const DEFAULT_POSITION = new THREE.Vector3(30, 25, 40);
const DEFAULT_TARGET = new THREE.Vector3(0, 0, 0);

const CameraController: React.FC<CameraControllerProps> = ({
  targetPosition,
  resetTrigger,
}) => {
  const controlsRef = useRef<OrbitControlsType>(null);
  const { camera } = useThree();

  // Reset View が押されたらデフォルト位置に戻す
  useEffect(() => {
    if (resetTrigger > 0 && controlsRef.current) {
      camera.position.copy(DEFAULT_POSITION);
      controlsRef.current.target.copy(DEFAULT_TARGET);
      controlsRef.current.update();
    }
  }, [resetTrigger, camera]);

  // 惑星フォーカス時にスムーズ移動
  useFrame(() => {
    if (targetPosition && controlsRef.current) {
      const controls = controlsRef.current;
      // ターゲットをスムーズに移動
      controls.target.lerp(targetPosition, 0.05);
      controls.update();
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      enableDamping
      dampingFactor={0.05}
      minDistance={3}
      maxDistance={150}
      enablePan
    />
  );
};

export default CameraController;
