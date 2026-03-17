/**
 * アプリケーションのルートコンポーネント
 * - Canvas（3Dシーン）と ControlPanel（UI）を統合
 * - 全体の状態管理を行う
 */
import { useState, useCallback } from "react";
import { Canvas } from "@react-three/fiber";
import SolarSystemScene from "./components/SolarSystemScene";
import ControlPanel from "./components/ControlPanel";

const App: React.FC = () => {
  const [isPaused, setIsPaused] = useState(false);
  const [speed, setSpeed] = useState(1.0);
  const [showLabels, setShowLabels] = useState(true);
  const [showOrbits, setShowOrbits] = useState(true);
  const [selectedPlanet, setSelectedPlanet] = useState<string | null>(null);
  const [resetTrigger, setResetTrigger] = useState(0);

  const handleResetView = useCallback(() => {
    setResetTrigger((prev) => prev + 1);
    setSelectedPlanet(null);
  }, []);

  return (
    <div className="app">
      {/* 3D Canvas */}
      <Canvas
        camera={{ position: [30, 25, 40], fov: 50, near: 0.1, far: 1000 }}
        style={{ background: "#000005" }}
        onPointerMissed={() => setSelectedPlanet(null)}
      >
        <SolarSystemScene
          isPaused={isPaused}
          speed={speed}
          showLabels={showLabels}
          showOrbits={showOrbits}
          selectedPlanet={selectedPlanet}
          onSelectPlanet={setSelectedPlanet}
          resetTrigger={resetTrigger}
        />
      </Canvas>

      {/* UIオーバーレイ */}
      <ControlPanel
        isPaused={isPaused}
        speed={speed}
        showLabels={showLabels}
        showOrbits={showOrbits}
        selectedPlanet={selectedPlanet}
        onTogglePause={() => setIsPaused(!isPaused)}
        onSpeedChange={setSpeed}
        onResetView={handleResetView}
        onToggleLabels={() => setShowLabels(!showLabels)}
        onToggleOrbits={() => setShowOrbits(!showOrbits)}
        onDeselectPlanet={() => setSelectedPlanet(null)}
      />
    </div>
  );
};

export default App;
