import { useEffect, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Header from "./components/header";
import Hero from "./components/hero";
import Opener from "./components/opener";
import Sampler from "./components/sample";
import Collapse from "@mui/material/Collapse";
import Button from "@mui/material/Button";
import CloseIcon from "@mui/icons-material/Close";
import Alert from "@mui/material/Alert";
import IconButton from "@mui/material/IconButton";
import FAQ from "./components/FAQ";
import Shop from "./components/shop";
import Contacts from "./components/contacts";
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

const scene = new THREE.Scene();
// const camera = new THREE.PerspectiveCamera( 75, window.innerWidth / window.innerHeight, 0.1, 1000 );
const camera = new THREE.PerspectiveCamera(45, 2, 0.1, 100);

const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth / 2.5, 300);

const loader = new GLTFLoader();
// const canvas = document.querySelector("canvas");
const controls = new OrbitControls(camera, renderer.domElement);
controls.target.set(0, 5, 0);
controls.update();

function frameArea(sizeToFitOnScreen, boxSize, boxCenter, camera) {
  const halfSizeToFitOnScreen = sizeToFitOnScreen * 0.5;
  const halfFovY = THREE.MathUtils.degToRad(camera.fov * 0.5);
  const distance = halfSizeToFitOnScreen / Math.tan(halfFovY);
  // compute a unit vector that points in the direction the camera is now
  // from the center of the box
  const direction = new THREE.Vector3()
    .subVectors(camera.position, boxCenter)
    .normalize();

  // move the camera to a position distance units way from the center
  // in whatever direction the camera was from the center already
  camera.position.copy(direction.multiplyScalar(distance).add(boxCenter));

  // pick some near and far values for the frustum that
  // will contain the box.
  camera.near = boxSize / 100;
  camera.far = boxSize * 100;

  camera.updateProjectionMatrix();

  // point the camera to look at the center of the box
  camera.lookAt(boxCenter.x, boxCenter.y, boxCenter.z);
}

loader.load(
  "../assets/Feeshy.glb",
  function (gltf) {
    scene.add(gltf.scene);
    const box = new THREE.Box3().setFromObject(gltf.scene);

    console.log(gltf.animations);

    const boxSize = box.getSize(new THREE.Vector3()).length();
    const boxCenter = box.getCenter(new THREE.Vector3());
    console.log(boxSize);
    console.log(boxCenter);
    console.log("finding fishy");
    frameArea(boxSize * 1.2, boxSize, boxCenter, camera);

    // controls.maxDistance = boxSize * 10;
    // controls.target.copy( boxCenter );
    // controls.update();
  },
  undefined,
  function (error) {
    console.error(error);
  }
);

const geometry = new THREE.BoxGeometry(6, 6, 6);
const material = new THREE.MeshBasicMaterial({ color: 0x00ff00 });
const cube = new THREE.Mesh(geometry, material);
// scene.add(cube);
// console.log(
//   new THREE.Box3().setFromObject(cube).getSize(new THREE.Vector3()).length()
// );
console.log("v");


const skyColor = 0xB1E1FF; // light blue
		const groundColor = 0xB97A20; // brownish orange
		const intensity = 2;
		const light = new THREE.HemisphereLight( skyColor, groundColor, intensity );
		scene.add( light );


// loader.load(
//   "../assets/cartoon_lowpoly_small_city_free_pack.glb",
//   function (gltf) {
//     scene.add(gltf.scene);
//     const box = new THREE.Box3().setFromObject(gltf.scene);

//     const boxSize = box.getSize(new THREE.Vector3()).length();
//     const boxCenter = box.getCenter(new THREE.Vector3());

//     console.log(boxSize);
//     console.log(boxCenter);
//     console.log("finding model");
//     frameArea( boxSize * 1.2, boxSize, boxCenter, camera );
//   },
//   undefined,
//   function (error) {
//     console.error(error);
//   }
// );

function render(time) {
  time *= 0.001; // convert time to seconds

  cube.rotation.x = time;
  cube.rotation.y = time;

  renderer.render(scene, camera);

  requestAnimationFrame(render);
}

requestAnimationFrame(render);
camera.position.z = 10;

function animate() {
  renderer.render(scene, camera);
}

renderer.setAnimationLoop(animate);

function App() {
  const [count, setCount] = useState(0);

  const [open, setOpen] = useState(true);
  const [cartItems, setCartItems] = useState<any[]>([]);

  // Add item to cart
  function handleAddToCart(item: any) {
    setCartItems((prev) => [...prev, item]);
    console.log(cartItems);
    // Optionally update localStorage here
    localStorage.setItem("list", JSON.stringify([...cartItems, item]));
    // console.log(localStorage.length);
  }

  function removeAllCart() {
    localStorage.removeItem("list");
    setCartItems([]);
  }

  useEffect(() => {
    if (localStorage.getItem("list") !== "") {
      setCartItems(JSON.parse(localStorage.getItem("list")));
      console.log(cartItems);
    }

    if (localStorage.getItem("status") !== "sent") {
      localStorage.setItem("status", "none");
    }
  }, []);

  function RenderCube() {
    useEffect(() => {
      const rem = document.querySelector("canvas");
      if (rem !== null) {
        rem.remove();
      }
    document.querySelector("#root").appendChild(renderer.domElement);

    }, []);


    return <></>;
  }

  return (
    <>
      <RenderCube />
      <Header cartItems={cartItems} handleRemove={removeAllCart} />
      <Hero />
      <Sampler onAdd={handleAddToCart} />
      <Opener />
      <Shop onAdd={handleAddToCart} />
      <FAQ />
      <Contacts />
    </>
  );
}

export default App;
