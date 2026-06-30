import { useEffect, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

/**
 * WebGLHero
 * A fullscreen plane with a custom GLSL fragment shader that paints a
 * cinematic dark-ink field with slow-drifting gold turbulence and a soft
 * gold vignette. The field reacts subtly to mouse position and to scroll.
 *
 * Falls back to a CSS gradient if WebGL is unavailable.
 */
const VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`

const FRAG = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform float uTime;
  uniform vec2  uMouse;     // -0.5..0.5
  uniform float uScroll;    // 0..1
  uniform vec2  uResolution;

  // 2D hash + value noise
  float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }
  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }
  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 5; i++) {
      v += a * noise(p);
      p = p * 2.02 + vec2(31.7, 17.3);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = vUv;
    // Aspect-correct so noise doesn't stretch
    float aspect = uResolution.x / uResolution.y;
    vec2 p = vec2(uv.x * aspect, uv.y);

    // Slow drift
    float t = uTime * 0.06;
    vec2 q = p * 1.4;
    q += vec2(t, -t * 0.6);
    // Mouse parallax
    q += uMouse * 0.12;
    // Scroll pushes the field downward visually
    q.y += uScroll * 0.5;

    float n = fbm(q + fbm(q * 0.7 + t * 0.4) * 0.9);
    // Sharpen the gold veins
    float veins = smoothstep(0.42, 0.78, n);

    // Gold color stops (champagne → deep amber)
    vec3 inkDeep   = vec3(0.030, 0.025, 0.020);
    vec3 inkMid    = vec3(0.075, 0.060, 0.045);
    vec3 goldMid   = vec3(0.86, 0.75, 0.39);
    vec3 goldBright= vec3(0.99, 0.91, 0.65);

    vec3 col = mix(inkDeep, inkMid, smoothstep(0.0, 0.6, n));
    col = mix(col, goldMid,   veins * 0.35);
    col = mix(col, goldBright, pow(veins, 4.0) * 0.18);

    // Soft gold vignette at the top
    float v = smoothstep(0.0, 0.55, 1.0 - uv.y);
    col += vec3(0.42, 0.32, 0.12) * pow(v, 3.0) * 0.18;

    // Edge darken (cinematic letterbox feel)
    float edge = smoothstep(0.0, 0.4, uv.x) * smoothstep(0.0, 0.4, 1.0 - uv.x);
    col *= 0.6 + 0.4 * edge;

    // Tiny grain
    float g = (hash(uv * uResolution + uTime) - 0.5) * 0.04;
    col += g;

    gl_FragColor = vec4(col, 1.0);
  }
`

function ShaderPlane() {
  const matRef = useRef()
  const { size, gl } = useThree()
  const mouseRef = useRef({ x: 0, y: 0 })
  const scrollRef = useRef(0)
  const visibleRef = useRef(true)

  // Capture mouse for the shader
  useEffect(() => {
    const onMove = (e) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) - 0.5
      mouseRef.current.y = (e.clientY / window.innerHeight) - 0.5
    }
    const onScroll = () => {
      const h = document.documentElement
      scrollRef.current = h.scrollHeight > h.clientHeight
        ? window.scrollY / (h.scrollHeight - h.clientHeight)
        : 0
      // Pause when hero is offscreen
      const hero = document.getElementById('top')
      if (hero) {
        const r = hero.getBoundingClientRect()
        visibleRef.current = r.bottom > 0 && r.top < window.innerHeight
      }
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  // Pause the rAF when not visible
  useEffect(() => {
    let raf
    const loop = () => {
      if (visibleRef.current && matRef.current) {
        matRef.current.uniforms.uTime.value = performance.now() * 0.001
      }
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [])

  const uniforms = useRef({
    uTime:       { value: 0 },
    uMouse:      { value: new THREE.Vector2(0, 0) },
    uScroll:     { value: 0 },
    uResolution: { value: new THREE.Vector2(size.width, size.height) },
  })

  // Keep resolution current
  useEffect(() => {
    uniforms.current.uResolution.value.set(size.width, size.height)
  }, [size])

  useFrame(() => {
    if (!matRef.current) return
    uniforms.current.uMouse.value.lerp(
      new THREE.Vector2(mouseRef.current.x, -mouseRef.current.y),
      0.08
    )
    uniforms.current.uScroll.value += (scrollRef.current - uniforms.current.uScroll.value) * 0.1
    gl.setClearColor('#080705', 1)
  })

  return (
    <mesh>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={VERT}
        fragmentShader={FRAG}
        uniforms={uniforms.current}
        depthTest={false}
        depthWrite={false}
      />
    </mesh>
  )
}

export default function WebGLHero() {
  const [supported, setSupported] = useState(true)

  useEffect(() => {
    try {
      const c = document.createElement('canvas')
      const gl = c.getContext('webgl2') || c.getContext('webgl')
      if (!gl) setSupported(false)
    } catch {
      setSupported(false)
    }
  }, [])

  if (!supported) {
    // CSS fallback — keep the existing cinematic look
    return (
      <div
        className="absolute inset-0 -z-20"
        style={{
          background:
            'radial-gradient(ellipse 80% 50% at 50% 30%, rgba(220,192,99,0.18), transparent 60%), linear-gradient(180deg, #080705 0%, #0d0b08 100%)',
        }}
      />
    )
  }

  return (
    <div className="absolute inset-0 -z-20">
      <Canvas
        gl={{ antialias: false, alpha: false, powerPreference: 'high-performance' }}
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 1] }}
        onCreated={({ gl }) => { gl.setClearColor('#080705', 1) }}
      >
        <ShaderPlane />
      </Canvas>
    </div>
  )
}
