import * as THREE from 'three';

export const WaterShaderMaterial = {
  uniforms: {
    uTime: { value: 0 },
    uColorDeep: { value: new THREE.Color('#144746') },
    uColorShallow: { value: new THREE.Color('#48a9a6') },
    uColorFoam: { value: new THREE.Color('#dce8b5') },
    uFlowSpeed: { value: 0.8 },
    uWaveHeight: { value: 0.08 },
    uOpacity: { value: 0.88 },
    uIsFrozen: { value: 0.0 }, // 1.0 for winter freeze
  },
  vertexShader: `
    uniform float uTime;
    uniform float uFlowSpeed;
    uniform float uWaveHeight;
    uniform float uIsFrozen;

    varying vec2 vUv;
    varying vec3 vNormal;
    varying vec3 vPosition;

    void main() {
      vUv = uv;
      vNormal = normal;

      vec3 pos = position;
      // Flow along Y / X
      float wave1 = sin(pos.x * 4.0 + uTime * uFlowSpeed * 2.5) * cos(pos.y * 3.0 + uTime * uFlowSpeed * 1.8);
      float wave2 = sin(pos.y * 8.0 + uTime * uFlowSpeed * 3.5) * 0.35;
      
      float finalWave = (wave1 + wave2) * uWaveHeight * (1.0 - uIsFrozen * 0.9);
      pos.z += finalWave;

      vPosition = pos;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
    }
  `,
  fragmentShader: `
    uniform vec3 uColorDeep;
    uniform vec3 uColorShallow;
    uniform vec3 uColorFoam;
    uniform float uOpacity;
    uniform float uTime;
    uniform float uIsFrozen;

    varying vec2 vUv;
    varying vec3 vNormal;
    varying vec3 vPosition;

    void main() {
      // Procedural caustics & ripple foam
      float ripple = sin(vUv.x * 25.0 + uTime * 2.0) * cos(vUv.y * 30.0 + uTime * 2.5);
      float foamEdge = smoothstep(0.7, 0.98, ripple);

      vec3 waterColor = mix(uColorDeep, uColorShallow, vUv.y);
      waterColor = mix(waterColor, uColorFoam, foamEdge * 0.45);

      // Winter ice crust overlay
      vec3 iceColor = vec3(0.82, 0.91, 0.98);
      waterColor = mix(waterColor, iceColor, uIsFrozen * 0.85);

      gl_FragColor = vec4(waterColor, uOpacity);
    }
  `,
};
