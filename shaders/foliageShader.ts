import * as THREE from 'three';

export const FoliageShaderMaterial = {
  uniforms: {
    uTime: { value: 0 },
    uWindStrength: { value: 0.5 },
    uSeasonProgress: { value: 0.0 }, // 0: Spring, 1: Summer, 2: Autumn, 3: Winter
    uColorSpring: { value: new THREE.Color('#78B65A') },
    uColorSummer: { value: new THREE.Color('#2C6B38') },
    uColorAutumn: { value: new THREE.Color('#D37424') },
    uColorWinter: { value: new THREE.Color('#E3EEF7') },
    uColorBioluminescent: { value: new THREE.Color('#B9EF78') },
    uNightMode: { value: 0.0 },
  },
  vertexShader: `
    uniform float uTime;
    uniform float uWindStrength;

    varying vec2 vUv;
    varying vec3 vWorldPos;
    varying float vHeight;

    void main() {
      vUv = uv;
      vec3 pos = position;
      vHeight = pos.y;

      // Wind sway scaled with height above branch
      float sway = sin(uTime * 2.0 + pos.x * 2.0 + pos.z * 1.5) * 0.08 * uWindStrength * max(0.0, pos.y);
      float swayX = cos(uTime * 1.6 + pos.y * 2.5) * 0.05 * uWindStrength * max(0.0, pos.y);
      pos.x += swayX;
      pos.z += sway;

      vec4 worldPosition = modelMatrix * vec4(pos, 1.0);
      vWorldPos = worldPosition.xyz;
      gl_Position = projectionMatrix * viewMatrix * worldPosition;
    }
  `,
  fragmentShader: `
    uniform float uSeasonProgress;
    uniform vec3 uColorSpring;
    uniform vec3 uColorSummer;
    uniform vec3 uColorAutumn;
    uniform vec3 uColorWinter;
    uniform vec3 uColorBioluminescent;
    uniform float uNightMode;

    varying vec2 vUv;
    varying vec3 vWorldPos;
    varying float vHeight;

    void main() {
      // Seasonal color blend
      vec3 col = uColorSummer;
      float s = mod(uSeasonProgress, 4.0);

      if (s < 1.0) {
        col = mix(uColorSpring, uColorSummer, s);
      } else if (s < 2.0) {
        col = mix(uColorSummer, uColorAutumn, s - 1.0);
      } else if (s < 3.0) {
        col = mix(uColorAutumn, uColorWinter, s - 2.0);
      } else {
        col = mix(uColorWinter, uColorSpring, s - 3.0);
      }

      // Add gentle gradient depth along leaf cluster
      col = mix(col * 0.7, col * 1.15, clamp(vHeight * 0.5 + 0.5, 0.0, 1.0));

      // Nocturnal bioluminescent glow accents
      vec3 nocturnalCol = mix(col * 0.25, uColorBioluminescent * 1.2, smoothstep(0.4, 0.85, sin(vWorldPos.x * 8.0 + vWorldPos.z * 6.0)));
      col = mix(col, nocturnalCol, uNightMode * 0.65);

      gl_FragColor = vec4(col, 1.0);
    }
  `,
};
