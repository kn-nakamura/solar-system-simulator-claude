/**
 * 惑星コンポーネント
 * - 公転・自転アニメーション
 * - クリックでフォーカス
 * - 名前ラベル表示
 * - 土星のリング対応
 * - 地球は2色構成で特徴を出す
 */
import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Html, Line } from "@react-three/drei";
import * as THREE from "three";
import type { PlanetData } from "../data/planets";

type Vec3Tuple = [number, number, number];

interface PlanetProps {
  data: PlanetData;
  isPaused: boolean;
  speed: number;
  showLabels: boolean;
  showOrbits: boolean;
  isSelected: boolean;
  onSelect: (id: string) => void;
}

const Planet: React.FC<PlanetProps> = ({
  data,
  isPaused,
  speed,
  showLabels,
  isSelected,
  onSelect,
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const meshRef = useRef<THREE.Mesh>(null);
  const angleRef = useRef<number>(Math.random() * Math.PI * 2);

  // 惑星の現在位置をフレームごとに更新
  useFrame((_, delta) => {
    if (!isPaused) {
      angleRef.current += data.orbitSpeed * speed * delta;
    }
    if (groupRef.current) {
      groupRef.current.position.x =
        Math.cos(angleRef.current) * data.orbitRadius;
      groupRef.current.position.z =
        Math.sin(angleRef.current) * data.orbitRadius;
    }
    if (meshRef.current && !isPaused) {
      meshRef.current.rotation.y += data.rotationSpeed * speed * delta;
    }
  });

  // 軌道線の頂点配列（メモ化）
  const orbitPoints = useMemo(() => {
    const points: Vec3Tuple[] = [];
    const segments = 128;
    for (let i = 0; i <= segments; i++) {
      const theta = (i / segments) * Math.PI * 2;
      points.push([
        Math.cos(theta) * data.orbitRadius,
        0,
        Math.sin(theta) * data.orbitRadius,
      ]);
    }
    return points;
  }, [data.orbitRadius]);

  return (
    <>
      {/* 軌道線 */}
      <Line
        points={orbitPoints}
        color={isSelected ? "#ffffff" : "#444466"}
        lineWidth={1}
        transparent
        opacity={isSelected ? 0.6 : 0.3}
      />

      {/* 惑星本体グループ */}
      <group ref={groupRef}>
        <mesh
          ref={meshRef}
          rotation={[data.tilt, 0, 0]}
          onClick={(e) => {
            e.stopPropagation();
            onSelect(data.id);
          }}
          onPointerOver={(e) => {
            e.stopPropagation();
            document.body.style.cursor = "pointer";
          }}
          onPointerOut={() => {
            document.body.style.cursor = "default";
          }}
        >
          <sphereGeometry args={[data.radius, 32, 32]} />
          <meshStandardMaterial
            color={data.color}
            emissive={data.emissive || "#000000"}
            roughness={0.8}
            metalness={0.1}
          />
        </mesh>

        {/* 地球の特徴: 薄い雲レイヤー */}
        {data.id === "earth" && (
          <>
            {/* 陸地っぽい斑点を出すために少し大きな半透明球 */}
            <mesh rotation={[data.tilt, 0, 0]}>
              <sphereGeometry args={[data.radius * 0.98, 32, 32]} />
              <meshStandardMaterial color="#2d6a2d" roughness={1} metalness={0} />
            </mesh>
            {/* 雲レイヤー */}
            <mesh rotation={[data.tilt, 0.5, 0]}>
              <sphereGeometry args={[data.radius * 1.02, 32, 32]} />
              <meshStandardMaterial
                color="#ffffff"
                transparent
                opacity={0.15}
                roughness={1}
              />
            </mesh>
          </>
        )}

        {/* 土星のリング */}
        {data.hasRing && (
          <mesh rotation={[Math.PI / 2 + data.tilt, 0, 0]}>
            <ringGeometry args={[data.radius * 1.4, data.radius * 2.2, 64]} />
            <meshStandardMaterial
              color={data.ringColor || "#c8b068"}
              side={THREE.DoubleSide}
              transparent
              opacity={0.6}
              roughness={0.9}
            />
          </mesh>
        )}

        {/* 名前ラベル */}
        {showLabels && (
          <Html
            position={[0, data.radius + 0.5, 0]}
            center
            style={{ pointerEvents: "none" }}
          >
            <div
              style={{
                color: isSelected ? "#ffcc00" : "#ffffff",
                fontSize: isSelected ? "13px" : "11px",
                fontFamily: "'Segoe UI', Arial, sans-serif",
                fontWeight: isSelected ? "bold" : "normal",
                textShadow: "0 0 6px rgba(0,0,0,0.9)",
                whiteSpace: "nowrap",
                userSelect: "none",
              }}
            >
              {data.name}
            </div>
          </Html>
        )}
      </group>
    </>
  );
};

export default Planet;
