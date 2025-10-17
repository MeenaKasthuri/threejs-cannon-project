import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

let scene, camera, renderer, controls;
let model;

init();
animate();

function init() {
    // Scene
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x20232a);

    // Camera
    camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.set(0, 1.5, 3);

    // Renderer
    renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.shadowMap.enabled = true;
    document.body.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 1);
    dirLight.position.set(5, 10, 7.5);
    dirLight.castShadow = true;
    scene.add(dirLight);

    // Floor
    const floorGeo = new THREE.PlaneGeometry(10, 10);
    const floorMat = new THREE.MeshStandardMaterial({
        map: new THREE.TextureLoader().load('./models/textures/Wet_Floor_Base_Color.png'),
        normalMap: new THREE.TextureLoader().load('./models/textures/Wet_Floor_Normal_DirectX.png'),
        roughnessMap: new THREE.TextureLoader().load('./models/textures/Wet_Floor_Roughness_G.png'),
        metalness: 0,
        roughness: 0.8
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    scene.add(floor);

    // Load Vintage Cannon GLB model
    const loader = new GLTFLoader();
    loader.load(
        './models/vintage_cannon_3d_model.glb',
        function (gltf) {
            model = gltf.scene;
            model.position.set(0, 0, 0);
            model.scale.set(1, 1, 1);

            model.traverse((node) => {
                if (node.isMesh) {
                    node.castShadow = true;
                    node.material.metalness = 0.3;
                    node.material.roughness = 0.5;
                }
            });
            scene.add(model);
        },
        undefined,
        function (error) {
            console.error('Error loading cannon model:', error);
        }
    );

    // Controls for manual rotation
    controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.enablePan = false;  // disable panning if desired
    controls.minDistance = 1;
    controls.maxDistance = 10;

    window.addEventListener('resize', onWindowResize, false);
}

function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}

function animate() {
    requestAnimationFrame(animate);
    controls.update(); // manual rotation only
    renderer.render(scene, camera);
}
