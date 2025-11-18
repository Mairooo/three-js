import './style.css'
import * as THREE from 'three';

// 1. Create the scene
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x222222);

// 2. Create the camera
const camera = new THREE.PerspectiveCamera(
  75, // FOV
  window.innerWidth / window.innerHeight, // Aspect
  0.1, // Near
  1000 // Far
);
camera.position.z = 5;

// 3. Create the renderer
const renderer = new THREE.WebGLRenderer({
  antialias: true
});
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// Responsive design
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// 4. Creer un cube
const geometry = new THREE.BoxGeometry(1, 1, 1);
const material = new THREE.MeshBasicMaterial({
  color: 0xff6b35
});
const cube = new THREE.Mesh(geometry, material);
cube.position.set(-2, 1, 0);
scene.add(cube);

// Créer une sphère 
const sphereGeometry = new THREE.SphereGeometry(0.5, 32, 32);
const sphereMaterial = new THREE.MeshStandardMaterial({
  color: 0xe63946,
  metalness: 0.7,
  roughness: 0.3,
  transparent: true,
  opacity: 0.6
});
const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial);
sphere.position.set(2, 1, 0);
scene.add(sphere);

// Créer un tore 
const torusGeometry = new THREE.TorusGeometry(0.5, 0.2, 16, 100);
const torusMaterial = new THREE.MeshPhongMaterial({
  color: 0x06ffc1,
  shininess: 100,
  wireframe: true
});
const torus = new THREE.Mesh(torusGeometry, torusMaterial);
torus.position.set(0, 2, 0);
scene.add(torus);

// Créer un cône 
const coneGeometry = new THREE.ConeGeometry(0.5, 1, 32);
const coneMaterial = new THREE.MeshToonMaterial({
  color: 0xf4a261
});
const cone = new THREE.Mesh(coneGeometry, coneMaterial);
cone.position.set(0, 0.5, -1);
scene.add(cone);

// Créer un plan (sol) 
const planeGeometry = new THREE.PlaneGeometry(10, 10);
const planeMaterial = new THREE.MeshNormalMaterial({
  side: THREE.DoubleSide
});
const plane = new THREE.Mesh(planeGeometry, planeMaterial);
plane.rotation.x = -Math.PI / 2;
plane.position.set(0, -1, 0);
scene.add(plane);

// Créer un cylindre avec texture
const textureLoader = new THREE.TextureLoader();
const texture = textureLoader.load('/images/cobblestone.jpg');
texture.wrapS = THREE.RepeatWrapping;
texture.wrapT = THREE.RepeatWrapping;
texture.repeat.set(2, 2);

const cylinderGeometry = new THREE.CylinderGeometry(0.4, 0.4, 1, 32);
const cylinderMaterial = new THREE.MeshBasicMaterial({
  map: texture
});
const cylinder = new THREE.Mesh(cylinderGeometry, cylinderMaterial);
cylinder.position.set(-2, 0, -2);
scene.add(cylinder);

// 5. Boucle d'animation
function animate() {
  requestAnimationFrame(animate);

  // Faire tourner le cube sur les axes X et Y
  cube.rotation.x += 0.01;
  cube.rotation.y += 0.01;

  // Faire osciller la sphère de haut en bas
  sphere.position.y = 1 + Math.sin(Date.now() * 0.001) * 2;

  // Faire tourner le tore sur lui-même
  torus.rotation.x += 0.02;
  torus.rotation.y += 0.01;

  // Rotation globale de la caméra autour de la scène
  const time = Date.now() * 0.0005;
  camera.position.x = Math.sin(time) * 5;
  camera.position.z = Math.cos(time) * 5;
  camera.lookAt(scene.position);

  // Rendre la scene
  renderer.render(scene, camera);
}

animate(); // Démarrer la boucle d'animation
