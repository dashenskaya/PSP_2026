import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

export class ThreeViewerComponent {
  constructor(parent) {
    this.parent = parent;
    this.scene = null;
    this.camera = null;
    this.renderer = null;
    this.controls = null;
    this.model = null;
    this.animationId = null;
  }

  getHTML() {
    return `
      <div class="three-viewer-shell">
        <div class="three-viewer-toolbar" aria-label="Управление 3D моделью">
          <button class="three-view-btn" data-view="front" type="button">Вид спереди</button>
          <button class="three-view-btn" data-view="back" type="button">Сзади</button>
          <button class="three-view-btn" data-view="left" type="button">Слева</button>
          <button class="three-view-btn" data-view="right" type="button">Справа</button>
          <button class="three-view-btn" data-view="top" type="button">Сверху</button>
          <button class="three-view-btn" data-zoom="in" type="button">+</button>
          <button class="three-view-btn" data-zoom="out" type="button">−</button>
        </div>

        <div class="three-canvas-wrap">
          <div class="three-loading" id="three-loading">Загрузка 3D модели...</div>
        </div>
      </div>
    `;
  }

  initScene(canvasWrap) {
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0xf6fbff);

    this.camera = new THREE.PerspectiveCamera(
      45,
      canvasWrap.clientWidth / canvasWrap.clientHeight,
      0.1,
      1000
    );
    this.camera.position.set(0, 1.4, 4.2);

    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setSize(canvasWrap.clientWidth, canvasWrap.clientHeight);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    canvasWrap.appendChild(this.renderer.domElement);

    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.08;
    this.controls.minDistance = 1.8;
    this.controls.maxDistance = 8;

    const ambientLight = new THREE.AmbientLight(0xffffff, 1.8);
    this.scene.add(ambientLight);

    const mainLight = new THREE.DirectionalLight(0xffffff, 2.8);
    mainLight.position.set(4, 5, 6);
    this.scene.add(mainLight);

    const sideLight = new THREE.DirectionalLight(0xc7ecff, 1.4);
    sideLight.position.set(-4, 2, -3);
    this.scene.add(sideLight);

    const floor = new THREE.GridHelper(5, 10, 0x9bcce8, 0xd8eef9);
    floor.position.y = -0.02;
    this.scene.add(floor);
  }

  createFallbackMeter() {
    const group = new THREE.Group();

    const bodyMaterial = new THREE.MeshStandardMaterial({
      color: 0xdde7ef,
      roughness: 0.42,
      metalness: 0.35
    });

    const blueMaterial = new THREE.MeshStandardMaterial({
      color: 0x1e9ad6,
      roughness: 0.3,
      metalness: 0.15
    });

    const darkMaterial = new THREE.MeshStandardMaterial({
      color: 0x253244,
      roughness: 0.45,
      metalness: 0.2
    });

    const glassMaterial = new THREE.MeshStandardMaterial({
      color: 0xf7fcff,
      roughness: 0.08,
      metalness: 0.05
    });

    const mainBody = new THREE.Mesh(
      new THREE.CylinderGeometry(0.72, 0.72, 0.35, 64),
      bodyMaterial
    );
    mainBody.rotation.x = Math.PI / 2;
    group.add(mainBody);

    const face = new THREE.Mesh(
      new THREE.CylinderGeometry(0.58, 0.58, 0.08, 64),
      glassMaterial
    );
    face.rotation.x = Math.PI / 2;
    face.position.z = 0.22;
    group.add(face);

    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(0.6, 0.045, 16, 80),
      blueMaterial
    );
    ring.position.z = 0.27;
    group.add(ring);

    const pipeGeometry = new THREE.CylinderGeometry(0.18, 0.18, 2.3, 32);
    const pipe = new THREE.Mesh(pipeGeometry, bodyMaterial);
    pipe.rotation.z = Math.PI / 2;
    pipe.position.y = -0.08;
    group.add(pipe);

    const connectorGeometry = new THREE.CylinderGeometry(0.25, 0.25, 0.24, 32);
    const leftConnector = new THREE.Mesh(connectorGeometry, darkMaterial);
    leftConnector.rotation.z = Math.PI / 2;
    leftConnector.position.x = -1.22;
    leftConnector.position.y = -0.08;
    group.add(leftConnector);

    const rightConnector = leftConnector.clone();
    rightConnector.position.x = 1.22;
    group.add(rightConnector);

    const arrow = new THREE.Mesh(
      new THREE.BoxGeometry(0.46, 0.05, 0.05),
      blueMaterial
    );
    arrow.position.set(0.08, 0.06, 0.33);
    arrow.rotation.z = -0.5;
    group.add(arrow);

    const smallDot = new THREE.Mesh(
      new THREE.SphereGeometry(0.045, 24, 24),
      darkMaterial
    );
    smallDot.position.set(-0.17, 0.02, 0.34);
    group.add(smallDot);

    return group;
  }

  centerModel(model) {
    const originalBox = new THREE.Box3().setFromObject(model);
    const originalSize = originalBox.getSize(new THREE.Vector3());
    const maxSize = Math.max(originalSize.x, originalSize.y, originalSize.z);
    const scale = maxSize > 0 ? 2.2 / maxSize : 1;

    model.scale.multiplyScalar(scale);

    const scaledBox = new THREE.Box3().setFromObject(model);
    const scaledCenter = scaledBox.getCenter(new THREE.Vector3());

    model.position.x -= scaledCenter.x;
    model.position.y -= scaledBox.min.y;
    model.position.z -= scaledCenter.z;

    const finalBox = new THREE.Box3().setFromObject(model);
    const finalSize = finalBox.getSize(new THREE.Vector3());
    const targetY = finalBox.min.y + finalSize.y / 2;

    this.controls.target.set(0, targetY, 0);
    this.camera.position.set(0, targetY + 0.7, 4.2);
    this.camera.lookAt(this.controls.target);
    this.controls.update();
  }

  showMessage(text) {
    const loading = this.parent.querySelector('#three-loading');
    if (loading) {
      loading.textContent = text;
    }
  }

  hideMessage() {
    const loading = this.parent.querySelector('#three-loading');
    if (loading) {
      loading.hidden = true;
    }
  }

  loadModel(modelPath) {
    const loader = new GLTFLoader();

    loader.load(
      modelPath,
      (gltf) => {
        this.model = gltf.scene;
        this.scene.add(this.model);
        this.centerModel(this.model);
        this.hideMessage();
      },
      undefined,
      () => {
        this.showMessage('Файл models/water-meter.glb не найден, поэтому показана 3D-заглушка.');
        this.model = this.createFallbackMeter();
        this.scene.add(this.model);
        this.centerModel(this.model);
      }
    );
  }

  setView(viewName) {
    const distance = this.camera.position.distanceTo(this.controls.target);
    const target = this.controls.target;

    const positions = {
      front: new THREE.Vector3(0, 1.2, distance),
      back: new THREE.Vector3(0, 1.2, -distance),
      left: new THREE.Vector3(-distance, 1.2, 0),
      right: new THREE.Vector3(distance, 1.2, 0),
      top: new THREE.Vector3(0, distance, 0.001)
    };

    const nextPosition = positions[viewName];
    if (!nextPosition) {
      return;
    }

    this.camera.position.copy(nextPosition.add(target));
    this.camera.lookAt(target);
    this.controls.update();
  }

  zoom(direction) {
    const vector = new THREE.Vector3();
    vector.subVectors(this.camera.position, this.controls.target);

    const multiplier = direction === 'in' ? 0.82 : 1.18;
    vector.multiplyScalar(multiplier);

    const distance = vector.length();
    if (distance < this.controls.minDistance || distance > this.controls.maxDistance) {
      return;
    }

    this.camera.position.copy(this.controls.target).add(vector);
    this.controls.update();
  }

  addListeners(canvasWrap) {
    this.parent.querySelectorAll('[data-view]').forEach((button) => {
      button.addEventListener('click', () => this.setView(button.dataset.view));
    });

    this.parent.querySelectorAll('[data-zoom]').forEach((button) => {
      button.addEventListener('click', () => this.zoom(button.dataset.zoom));
    });

    const resizeObserver = new ResizeObserver(() => {
      if (!this.camera || !this.renderer) {
        return;
      }

      this.camera.aspect = canvasWrap.clientWidth / canvasWrap.clientHeight;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(canvasWrap.clientWidth, canvasWrap.clientHeight);
    });

    resizeObserver.observe(canvasWrap);
  }

  animate() {
    this.animationId = requestAnimationFrame(this.animate.bind(this));

    this.controls.update();
    this.renderer.render(this.scene, this.camera);
  }

  render(modelPath = './models/water-meter.glb') {
    if (!this.parent) {
      return;
    }

    this.parent.innerHTML = this.getHTML();

    const canvasWrap = this.parent.querySelector('.three-canvas-wrap');
    this.initScene(canvasWrap);
    this.loadModel(modelPath);
    this.addListeners(canvasWrap);
    this.animate();
  }
}
