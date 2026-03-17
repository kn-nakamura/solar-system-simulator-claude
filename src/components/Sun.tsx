/**
 * 太陽コンポーネント
 * - 発光するメッシュ + PointLight で照明を提供
 * - 内側の球体と外側のグロー球体で発光効果を演出
 */
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const Sun: React.FC = () => {
  const meshRef = useRef<THREE.Mesh>(null);

  // ゆっくり自転させる
  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.1;
    }
  });

  return (
    <group>
      {/* メインの太陽メッシュ */}
      <mesh ref={meshRef}>
        <sphereGeometry args={[2.5, 32, 32]} />
        <meshBasicMaterial color="#FDB813" />
      </mesh>

      {/* 外側のグロー効果 */}
      <mesh>
        <sphereGeometry args={[3.0, 32, 32]} />
        <meshBasicMaterial
          color="#FDB813"
          transparent
          opacity={0.15}
          side={THREE.BackSide}
        />
      </mesh>

      {/* 太陽光（シーン全体を照らす） */}
      <pointLight
        color="#ffffff"
        intensity={2.0}
        distance={200}
        decay={0.1}
      />

      {/* 環境光（暗くなりすぎないように） */}
      <ambientLight intensity={0.08} />
    </group>
  );
};

export default Sun;
