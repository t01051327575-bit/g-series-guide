/* ==========================================================================
   G-시리즈 A~Z 그물망 — Three.js + glTF(.glb) 육각형 벌집 3D 회전 그물망
   - assets/honeycomb-net.glb 를 GLTFLoader로 불러와 자동 3D 회전 + 드래그 회전.
   - Blender에서 만든 .glb로 assets/honeycomb-net.glb 파일만 덮어쓰면 즉시 교체된다.
   - WebGL 미지원·로딩 실패 시 hero3d:failed 이벤트를 보내 2D Canvas 폴백으로 넘긴다.
   ========================================================================== */
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

const MODEL_URL = "assets/honeycomb-net.glb";
const FOV = 36;

function fail(reason) {
  console.warn("[hero3d] 2D 폴백으로 전환:", reason);
  const c = document.getElementById("hero-3d-webgl");
  if (c) c.hidden = true;
  window.dispatchEvent(new CustomEvent("hero3d:failed", { detail: { reason: String(reason) } }));
}

function webglAvailable() {
  try {
    const test = document.createElement("canvas");
    return !!(window.WebGLRenderingContext && (test.getContext("webgl2") || test.getContext("webgl")));
  } catch (e) {
    return false;
  }
}

function init() {
  const stage = document.querySelector(".hero-3d-stage");
  const canvas = document.getElementById("hero-3d-webgl");
  if (!stage || !canvas) return;
  if (!webglAvailable()) {
    fail("webgl-unavailable");
    return;
  }

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  } catch (e) {
    fail(e);
    return;
  }
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 120);

  // 부드러운 스튜디오 반사광(외부 HDR 없이)
  try {
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    pmrem.dispose();
  } catch (e) {
    // 환경맵 없이도 조명으로 충분히 보이도록 진행
  }

  scene.add(new THREE.AmbientLight(0xffffff, 0.55));
  const key = new THREE.DirectionalLight(0xffffff, 2.1);
  key.position.set(4.5, 6.0, 7.0);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0x9ee8da, 1.5);
  rim.position.set(-5.0, -2.5, -4.0);
  scene.add(rim);
  const mintPoint = new THREE.PointLight(0x3d9a8b, 26, 22, 2);
  mintPoint.position.set(-3.5, 1.5, 4.5);
  scene.add(mintPoint);
  const goldPoint = new THREE.PointLight(0xe0b25c, 20, 22, 2);
  goldPoint.position.set(4.0, -2.0, 3.5);
  scene.add(goldPoint);

  const pivot = new THREE.Group(); // 회전 담당
  scene.add(pivot);

  const reducedQuery = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
  let prefersReduced = !!(reducedQuery && reducedQuery.matches);

  const state = {
    yaw: 0.55,
    pitch: -0.14,
    yawVel: prefersReduced ? 0 : 0.26, // rad/s
    inertia: 0,
    tiltX: 0,
    tiltY: 0,
    dragTargetX: 0,
    dragTargetY: 0,
    dragging: false,
    pointerId: null,
    lastX: 0,
    lastY: 0,
    startX: 0,
    startY: 0,
    dragDecision: null, // null | "rotate" | "cancel" (터치 스크롤 보호)
    lastTs: 0,
    running: false,
    visible: true,
    ready: false,
  };

  let model = null;
  let coreMats = [];
  let clock = 0;

  const loader = new GLTFLoader();
  loader.load(
    MODEL_URL,
    (gltf) => {
      model = gltf.scene || gltf.scenes[0];
      if (!model) {
        fail("empty-gltf");
        return;
      }
      model.traverse((obj) => {
        if (obj.isMesh) {
          obj.frustumCulled = true;
          const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
          mats.forEach((m) => {
            if (!m) return;
            // 글래스 셸은 투명 정렬이 자연스럽게 보이도록
            if (m.name === "GlassShell") {
              m.transparent = true;
              m.depthWrite = false;
              m.opacity = 1;
            }
            if (m.name === "CoreMint_Glow") {
              m.emissiveIntensity = 1.15;
              coreMats.push(m);
            }
          });
        }
      });
      pivot.add(model);
      layout();
      state.ready = true;
      canvas.hidden = false;
      canvas.style.opacity = "1";
      document.documentElement.dataset.hero3d = "webgl";
      window.dispatchEvent(new CustomEvent("hero3d:ready"));
      if (prefersReduced) {
        renderFrame(0);
      } else {
        start();
      }
    },
    undefined,
    (err) => {
      fail(err && err.message ? err.message : "glb-load-error");
    }
  );

  /* ---------- 레이아웃(반응형 카메라) ---------- */
  function layout() {
    const rect = stage.getBoundingClientRect();
    const w = Math.max(1, rect.width);
    const h = Math.max(1, rect.height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h, false);

    const aspect = w / h;
    camera.aspect = aspect;
    const tanHalf = Math.tan(THREE.MathUtils.degToRad(FOV / 2));
    let dist;
    if (aspect < 0.95) {
      // 좁은 화면: 구의 지름이 화면 너비의 92%에 맞도록
      dist = 6.55 / (0.92 * aspect * 2 * tanHalf);
      pivot.position.set(0, 0, 0);
      pivot.scale.setScalar(1);
    } else {
      dist = 6.55 / (0.86 * 2 * tanHalf);
      pivot.position.set(-0.35, 0.55, 0);
      pivot.scale.setScalar(0.98);
    }
    camera.position.set(0, 0, dist);
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
  }

  function applyRotation() {
    const pitch = state.pitch + state.tiltX;
    pivot.rotation.y = state.yaw;
    pivot.rotation.x = pitch;
    pivot.rotation.z = -state.tiltY * 0.35;
  }

  function renderFrame(dt) {
    if (!state.ready) return;
    clock += dt;

    if (!prefersReduced) {
      state.yaw += (state.yawVel + state.inertia) * dt;
      state.inertia *= Math.pow(0.05, dt); // 관성 감쇠
      if (!state.dragging) {
        state.tiltX += (state.dragTargetX * 0.1 - state.tiltX) * Math.min(1, dt * 2.2);
        state.tiltY += (state.dragTargetY * 0.14 - state.tiltY) * Math.min(1, dt * 2.2);
      }
      // 코어 발광 은은한 펄스
      const pulse = 1.05 + 0.35 * Math.sin(clock * 1.6);
      coreMats.forEach((m) => { m.emissiveIntensity = pulse; });
      mintPoint.intensity = 24 + 5 * Math.sin(clock * 1.2);
    }
    applyRotation();
    renderer.render(scene, camera);
  }

  function loop(ts) {
    if (!state.running) return;
    const dt = state.lastTs ? Math.min(0.05, (ts - state.lastTs) / 1000) : 0.016;
    state.lastTs = ts;
    renderFrame(dt);
    requestAnimationFrame(loop);
  }

  function start() {
    if (state.running || prefersReduced) return;
    state.running = true;
    state.lastTs = 0;
    requestAnimationFrame(loop);
  }
  function stop() {
    state.running = false;
  }

  /* ---------- 리사이즈 / 가시성 ---------- */
  let resizeRaf = 0;
  function scheduleLayout() {
    if (resizeRaf) return;
    resizeRaf = requestAnimationFrame(() => {
      resizeRaf = 0;
      layout();
      if (state.ready) {
        if (prefersReduced) renderFrame(0);
        else if (!state.running) renderFrame(0);
      }
    });
  }
  if (window.ResizeObserver) {
    const ro = new ResizeObserver(scheduleLayout);
    ro.observe(stage);
  }
  window.addEventListener("resize", scheduleLayout);

  if (window.IntersectionObserver) {
    const io = new IntersectionObserver((entries) => {
      state.visible = entries[0] ? entries[0].isIntersecting : true;
      if (prefersReduced) return;
      if (state.visible && !document.hidden) start();
      else stop();
    }, { threshold: 0.01 });
    io.observe(stage);
  }
  document.addEventListener("visibilitychange", () => {
    if (prefersReduced) return;
    if (document.hidden) stop();
    else if (state.visible) start();
  });

  if (reducedQuery) {
    const onChange = () => {
      prefersReduced = reducedQuery.matches;
      if (prefersReduced) {
        stop();
        renderFrame(0);
      } else if (state.ready && state.visible) {
        start();
      }
    };
    if (reducedQuery.addEventListener) reducedQuery.addEventListener("change", onChange);
    else if (reducedQuery.addListener) reducedQuery.addListener(onChange);
  }

  /* ---------- 마우스·터치 인터랙션 (히어로 영역) ---------- */
  const hero = document.querySelector(".hero");
  const interactiveSel = "a, button, input, select, textarea, label";

  function insideInteractive(target) {
    return !!(target && target.closest && target.closest(interactiveSel));
  }

  hero.addEventListener("pointermove", (e) => {
    if (prefersReduced || !state.ready) return;
    const r = hero.getBoundingClientRect();
    const nx = ((e.clientX - r.left) / Math.max(1, r.width)) * 2 - 1;
    const ny = ((e.clientY - r.top) / Math.max(1, r.height)) * 2 - 1;
    state.dragTargetY = Math.max(-1, Math.min(1, nx));
    state.dragTargetX = Math.max(-1, Math.min(1, ny));
  }, { passive: true });

  hero.addEventListener("pointerdown", (e) => {
    if (prefersReduced || !state.ready) return;
    if (insideInteractive(e.target)) return;
    if (e.pointerType === "mouse" && e.button !== 0) return;
    state.dragging = true;
    state.pointerId = e.pointerId;
    state.lastX = e.clientX;
    state.lastY = e.clientY;
    state.startX = e.clientX;
    state.startY = e.clientY;
    state.dragDecision = e.pointerType === "mouse" ? "rotate" : null;
    state.inertia = 0;
  }, { passive: true });

  window.addEventListener("pointermove", (e) => {
    if (!state.dragging || e.pointerId !== state.pointerId || !state.ready) return;
    const dx = e.clientX - state.lastX;
    const dy = e.clientY - state.lastY;

    if (state.dragDecision === null) {
      // 터치: 가로 드래그일 때만 회전, 세로면 페이지 스크롤에 양보
      const totalX = Math.abs(e.clientX - state.startX);
      const totalY = Math.abs(e.clientY - state.startY);
      if (totalX < 4 && totalY < 4) return;
      state.dragDecision = totalX >= totalY ? "rotate" : "cancel";
    }
    if (state.dragDecision !== "rotate") return;

    state.lastX = e.clientX;
    state.lastY = e.clientY;
    if (prefersReduced) {
      state.yaw += dx * 0.007;
      state.pitch = Math.max(-1.1, Math.min(1.1, state.pitch + dy * 0.005));
      applyRotation();
      renderer.render(scene, camera);
      return;
    }
    state.yaw += dx * 0.007;
    state.inertia = dx * 0.55;
    state.pitch = Math.max(-1.05, Math.min(1.05, state.pitch + dy * 0.004));
  }, { passive: true });

  function endDrag(e) {
    if (e && state.pointerId !== null && e.pointerId !== state.pointerId) return;
    state.dragging = false;
    state.pointerId = null;
    state.dragDecision = null;
  }
  window.addEventListener("pointerup", endDrag, { passive: true });
  window.addEventListener("pointercancel", endDrag, { passive: true });

  layout();
  if (prefersReduced) {
    // GLB 로딩 완료 후 한 프레임만 그림
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
