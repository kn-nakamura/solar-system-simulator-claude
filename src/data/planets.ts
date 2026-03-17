/**
 * 惑星データ定義
 * - radius: 表示用の半径（見やすさ重視で調整）
 * - orbitRadius: 太陽からの公転距離
 * - orbitSpeed: 公転速度（rad/s ベース、実際の比率を参考に調整）
 * - rotationSpeed: 自転速度
 * - tilt: 自転軸の傾き（ラジアン）
 * - hasRing: 土星のリング表示用
 * - description: 惑星の簡易説明
 */

export interface PlanetData {
  id: string;
  name: string;
  japaneseName: string;
  color: string;
  emissive?: string;
  radius: number;
  orbitRadius: number;
  orbitSpeed: number;
  rotationSpeed: number;
  tilt: number;
  hasRing: boolean;
  ringColor?: string;
  description: string;
  // 将来拡張用
  textureUrl?: string;
  moons?: { name: string; radius: number; orbitRadius: number; orbitSpeed: number }[];
}

const planets: PlanetData[] = [
  {
    id: "mercury",
    name: "Mercury",
    japaneseName: "水星",
    color: "#b5b5b5",
    radius: 0.3,
    orbitRadius: 6,
    orbitSpeed: 4.15,
    rotationSpeed: 0.02,
    tilt: 0.03,
    hasRing: false,
    description: "太陽に最も近い惑星。昼は430℃、夜は-180℃と極端な温度差がある。",
  },
  {
    id: "venus",
    name: "Venus",
    japaneseName: "金星",
    color: "#e8cda0",
    radius: 0.5,
    orbitRadius: 9,
    orbitSpeed: 1.62,
    rotationSpeed: 0.01,
    tilt: 3.1,
    hasRing: false,
    description: "地球に最も近い惑星。厚い大気に覆われ、表面温度は約460℃。",
  },
  {
    id: "earth",
    name: "Earth",
    japaneseName: "地球",
    color: "#4a90d9",
    radius: 0.55,
    orbitRadius: 12,
    orbitSpeed: 1.0,
    rotationSpeed: 1.0,
    tilt: 0.41,
    hasRing: false,
    description: "私たちの住む惑星。液体の水が存在し、生命が繁栄している。",
  },
  {
    id: "mars",
    name: "Mars",
    japaneseName: "火星",
    color: "#c1440e",
    radius: 0.4,
    orbitRadius: 16,
    orbitSpeed: 0.53,
    rotationSpeed: 0.97,
    tilt: 0.44,
    hasRing: false,
    description: "赤い惑星。太陽系最大の火山オリンポス山がある。",
  },
  {
    id: "jupiter",
    name: "Jupiter",
    japaneseName: "木星",
    color: "#c88b3a",
    emissive: "#1a0f00",
    radius: 1.8,
    orbitRadius: 22,
    orbitSpeed: 0.084,
    rotationSpeed: 2.4,
    tilt: 0.05,
    hasRing: false,
    description: "太陽系最大の惑星。大赤斑と呼ばれる巨大な嵐が特徴。",
  },
  {
    id: "saturn",
    name: "Saturn",
    japaneseName: "土星",
    color: "#e0c87a",
    radius: 1.5,
    orbitRadius: 30,
    orbitSpeed: 0.034,
    rotationSpeed: 2.2,
    tilt: 0.47,
    hasRing: true,
    ringColor: "#c8b06880",
    description: "美しいリングを持つ惑星。密度が水より低く、水に浮く。",
  },
  {
    id: "uranus",
    name: "Uranus",
    japaneseName: "天王星",
    color: "#7ec8e3",
    radius: 1.0,
    orbitRadius: 38,
    orbitSpeed: 0.012,
    rotationSpeed: 1.4,
    tilt: 1.71,
    hasRing: false,
    description: "横倒しに自転する氷の巨大惑星。メタンにより青緑色に見える。",
  },
  {
    id: "neptune",
    name: "Neptune",
    japaneseName: "海王星",
    color: "#4b70dd",
    radius: 0.95,
    orbitRadius: 45,
    orbitSpeed: 0.006,
    rotationSpeed: 1.5,
    tilt: 0.49,
    hasRing: false,
    description: "太陽系最遠の惑星。風速2000km/hを超える嵐が吹き荒れる。",
  },
];

export default planets;
