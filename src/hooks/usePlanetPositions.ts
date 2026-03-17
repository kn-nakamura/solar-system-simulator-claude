/**
 * 惑星位置を追跡するフック
 * - 選択された惑星の現在位置を返す（カメラフォーカス用）
 */
import { useRef, useCallback } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { PlanetData } from "../data/planets";

export function usePlanetPositions(
  planets: PlanetData[],
  selectedId: string | null,
  isPaused: boolean,
  speed: number
) {
  // 各惑星の角度を管理
  const anglesRef = useRef<Map<string, number>>(new Map());

  // 初回に角度を初期化
  if (anglesRef.current.size === 0) {
    planets.forEach((p) => {
      anglesRef.current.set(p.id, Math.random() * Math.PI * 2);
    });
  }

  const targetPosition = useRef<THREE.Vector3 | null>(null);

  useFrame((_, delta) => {
    if (!isPaused) {
      planets.forEach((p) => {
        const current = anglesRef.current.get(p.id) || 0;
        anglesRef.current.set(p.id, current + p.orbitSpeed * speed * delta);
      });
    }

    if (selectedId) {
      const planet = planets.find((p) => p.id === selectedId);
      if (planet) {
        const angle = anglesRef.current.get(planet.id) || 0;
        const x = Math.cos(angle) * planet.orbitRadius;
        const z = Math.sin(angle) * planet.orbitRadius;
        targetPosition.current = new THREE.Vector3(x, 0, z);
      }
    } else {
      targetPosition.current = null;
    }
  });

  const getTargetPosition = useCallback(() => {
    return targetPosition.current;
  }, []);

  return { getTargetPosition };
}
