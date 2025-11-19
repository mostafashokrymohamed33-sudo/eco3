'use client'

import * as THREE from "three";
import { useEffect, useRef } from "react";
import {GLTFLoader}from 'three/examples/jsm/loaders/GLTFLoader' ;
import { FlyControls } from "three/addons/controls/FlyControls.js";

export default function ThreeScene() {
  const canvasRef = useRef(null);
  const modelRef =useRef(null);

  useEffect(() => {

    const scene = new THREE.Scene();
    const camera =new THREE.PerspectiveCamera(35,window.innerWidth/window.innerHeight,1,1000);
    camera.position.x=0
    camera.position.y=-3
    camera.position.z=6

    // const spotLight =new THREE.SpotLight('rgba(225,225,225)',30,50,0.5,0.2);
    // spotLight.position.set(-5,0,0);
    // scene.add(spotLight);

    const pointLight =new THREE.PointLight("rgba(255, 255, 255, 1)",10);
    pointLight.position.set(0,-3,3);
    scene.add(pointLight)


    const pointLight2 =new THREE.PointLight("rgba(0, 141, 82, 1)",100);
    pointLight2.position.set(0,0,0);
    scene.add(pointLight2)


    const loader =new GLTFLoader()
    loader.load('./lowpoly_origami_planet_earth/scene.gltf',(glft)=>{
      const mesh =glft.scene;

      mesh.traverse((child) => {
        if (child.isMesh && child.material) {
          // التأكد من أن المادة قابلة للتعديل (ليست مشتركة)
          child.material = child.material.clone();

          // تقليل roughness لجعل السطح أكثر لمعانًا
          child.material.roughness = .7; // من 0 (لامع جدًا) إلى 1 (خشن)
          
          // رفع metalness إن أردت تأثير معدني
          child.material.metalness = .7; // من 0 (غير معدني) إلى 1 (معدني بالكامل)
          
          // إذا كان للمادة نسيج roughness أو metalness، قد تحتاج لتعطيله أو تعديله
          // child.material.roughnessMap = null;
          // child.material.metalnessMap = null;
        }
      });

      mesh.position.set(3,0,0);
      mesh.scale.set(1,1,1);
      mesh.rotation.x=2
      modelRef.current=mesh;
      scene.add(mesh);
    })








    
    const renderer=new THREE.WebGLRenderer({canvas:canvasRef.current,antialias:true,alpha:true});
    renderer.outputColorSpace=THREE.SRGBColorSpace;
    renderer.setSize(window.innerWidth,window.innerHeight);
    renderer.setClearColor(0x000000,0);
    renderer.setPixelRatio(window.devicePixelRatio);


    // const controls = new FlyControls(camera, renderer.domElement);
    // controls.movementSpeed = 10;
    // controls.rollSpeed = 0.5;
    // controls.dragToLook = true; // مهم جداً

    if( modelRef.current){

      modelRef.current.rotation.x=10;
    }
    const clock = new THREE.Clock();  
    function animate(){
      requestAnimationFrame(animate);
      const elapsed=clock.getElapsedTime();  
      renderer.render(scene,camera);
      const delta = clock.getDelta();
      if(modelRef.current){
        modelRef.current.rotation.y=elapsed/10;
        modelRef.current.rotation.x=elapsed;
        modelRef.current.position.y=(Math.sin(elapsed)*-1)
        modelRef.current.position.z=(Math.sin(elapsed)*-1)
      }
      

      camera.aspect=window.innerWidth/window.innerHeight;
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
      renderer.render(scene, camera)
    }
    animate()


    return () => {
      renderer.dispose();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
    ></canvas>
  );
}
