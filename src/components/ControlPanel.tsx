/**
 * コントロールパネル UI
 * - Play / Pause
 * - Speed スライダー
 * - Reset View
 * - ラベル ON/OFF
 * - 軌道 ON/OFF
 * - 選択中の惑星名表示
 */
import planets from "../data/planets";

interface ControlPanelProps {
  isPaused: boolean;
  speed: number;
  showLabels: boolean;
  showOrbits: boolean;
  selectedPlanet: string | null;
  onTogglePause: () => void;
  onSpeedChange: (speed: number) => void;
  onResetView: () => void;
  onToggleLabels: () => void;
  onToggleOrbits: () => void;
  onDeselectPlanet: () => void;
}

const ControlPanel: React.FC<ControlPanelProps> = ({
  isPaused,
  speed,
  showLabels,
  showOrbits,
  selectedPlanet,
  onTogglePause,
  onSpeedChange,
  onResetView,
  onToggleLabels,
  onToggleOrbits,
  onDeselectPlanet,
}) => {
  const selected = selectedPlanet
    ? planets.find((p) => p.id === selectedPlanet)
    : null;

  return (
    <div className="control-panel">
      <h2 className="panel-title">Solar System</h2>

      {/* 再生制御 */}
      <div className="control-row">
        <button className="btn" onClick={onTogglePause}>
          {isPaused ? "▶ Play" : "⏸ Pause"}
        </button>
        <button className="btn" onClick={onResetView}>
          ⟳ Reset View
        </button>
      </div>

      {/* 速度スライダー */}
      <div className="control-group">
        <label className="control-label">
          Speed: {speed.toFixed(1)}x
        </label>
        <input
          type="range"
          min="0.1"
          max="5"
          step="0.1"
          value={speed}
          onChange={(e) => onSpeedChange(parseFloat(e.target.value))}
          className="slider"
        />
      </div>

      {/* トグルスイッチ */}
      <div className="control-row">
        <label className="toggle-label">
          <input
            type="checkbox"
            checked={showLabels}
            onChange={onToggleLabels}
          />
          Labels
        </label>
        <label className="toggle-label">
          <input
            type="checkbox"
            checked={showOrbits}
            onChange={onToggleOrbits}
          />
          Orbits
        </label>
      </div>

      {/* 選択中の惑星情報 */}
      {selected && (
        <div className="planet-info">
          <div className="planet-info-header">
            <span
              className="planet-color-dot"
              style={{ backgroundColor: selected.color }}
            />
            <strong>{selected.name}</strong>
            <span className="planet-jp-name">{selected.japaneseName}</span>
            <button className="btn-close" onClick={onDeselectPlanet}>
              ✕
            </button>
          </div>
          <p className="planet-description">{selected.description}</p>
        </div>
      )}
    </div>
  );
};

export default ControlPanel;
