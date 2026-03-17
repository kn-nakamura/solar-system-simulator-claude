# 3D Solar System Simulator

ブラウザで動くインタラクティブな3D太陽系シミュレータです。

## 技術スタック

- Vite + React + TypeScript
- Three.js (@react-three/fiber, @react-three/drei)

## 機能

- 太陽 + 8惑星の3D表示（公転・自転アニメーション）
- マウスで回転・ズーム・パン
- 再生/一時停止、速度調整
- 惑星クリックでカメラフォーカス＆情報表示
- 軌道線・ラベルの ON/OFF
- 土星のリング、地球の雲レイヤー
- 背景の星空
- レスポンシブ対応

## 起動方法

```bash
npm install
npm run dev
```

## ビルド

```bash
npm run build
npm run preview
```

## Vercel デプロイ

1. GitHubリポジトリにプッシュ
2. [Vercel](https://vercel.com) でリポジトリをインポート
3. Framework Preset: **Vite** を選択
4. デプロイ実行（設定不要でそのまま動作）

## ディレクトリ構成

```
src/
├── main.tsx              # エントリポイント
├── App.tsx               # ルートコンポーネント（状態管理）
├── styles.css            # グローバルスタイル
├── vite-env.d.ts         # Vite型定義
├── components/
│   ├── SolarSystemScene.tsx  # 3Dシーン統合
│   ├── Sun.tsx               # 太陽（発光+ライト）
│   ├── Planet.tsx            # 惑星（公転・自転・ラベル・リング）
│   ├── Stars.tsx             # 背景の星空
│   ├── CameraController.tsx  # カメラ操作・フォーカス
│   └── ControlPanel.tsx      # UIコントロールパネル
├── data/
│   └── planets.ts            # 惑星データ定義
└── hooks/
    └── usePlanetPositions.ts # 惑星位置トラッキング
```
