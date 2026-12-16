import { Hazeglow, parseConfig } from "hazeglow";

const config = parseConfig({
    "version": 1,
    "seed": 1903357532,
    "shape": "band",
    "center": [
      0.39,
      0.4
    ],
    "size": [
      1,
      0.75
    ],
    "roundness": 0.16,
    "softness": 0.59,
    "rotation": 0,
    "rampDirection": 0.64,
    "angle": 94,
    "warp": 0.21,
    "warpScale": 0.5,
    "palette": [
      "#ffffff",
      "#5188c8",
      "#1b3a5f",
      "#102d50",
      "#1b3a5f",
      "#2e4f76",
      "#3b6aa0"
    ],
    "background": "#030c16",
    "mesh": [
      [
        0.569,
        0.477,
        "#6d95ca"
      ],
      [
        0.133,
        0.004,
        "#31619b"
      ],
      [
        0.715,
        0.96,
        "#1b3a5f"
      ],
      [
        0.859,
        0.116,
        "#102d50"
      ],
      [
        0.245,
        0.458,
        "#183354"
      ],
      [
        0.302,
        0.87,
        "#2b5588"
      ],
      [
        0.265,
        0.672,
        "#102d50"
      ],
      [
        0.971,
        0.534,
        "#6d95ca"
      ]
    ],
    "grain": 0.15,
    "motion": "breathe",
    "speed": 0.9,
    "loop": 0,
    "hover": 0,
    "hoverMode": "pull",
    "effect": "none",
    "effectSize": 4,
    "effectAmount": 0.15
  });

export function Gradient() {
  return (
    <div style={{ width: "100%", aspectRatio: "1024 / 732" }}>
      <Hazeglow config={config} />
    </div>
  );
}