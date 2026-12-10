import {Canvas,useFrame} from '@react-three/fiber';import {Float,Edges} from '@react-three/drei';import {useRef} from 'react';
function Tower({p,s,c}){return <mesh position={p}><boxGeometry args={s}/><meshStandardMaterial color={c} roughness={.35} metalness={.4} transparent opacity={.55}/><Edges color="#C6A56B"/></mesh>}
function Rig(){const g=useRef();useFrame(({pointer,camera})=>{camera.position.x+=(pointer.x*1.2-camera.position.x)*.04;camera.position.y+=(pointer.y*.6+.8-camera.position.y)*.04;camera.lookAt(0,.6,0);if(g.current)g.current.rotation.y+=.002});
return <group ref={g}><Tower p={[0,.9,0]} s={[1.2,1.8,1.2]} c="#172638"/><Tower p={[-1.3,.5,0]} s={[.9,1,.9]} c="#24483D"/><Tower p={[1.3,.35,.2]} s={[.9,.7,.9]} c="#172638"/>
<Float speed={1.5} floatIntensity={1}><mesh position={[2.2,1.8,-.5]}><octahedronGeometry args={[.22]}/><meshStandardMaterial color="#C6A56B" metalness={.8} roughness={.2}/></mesh></Float>
<Float speed={1.2} floatIntensity={1.2}><mesh position={[-2.3,2.1,-.8]}><icosahedronGeometry args={[.16]}/><meshStandardMaterial color="#F4F0E8" metalness={.6} roughness={.3}/></mesh></Float></group>}
export default function Scene(){return <Canvas dpr={[1,1.5]} camera={{position:[0,1,6],fov:40}} gl={{alpha:true,antialias:true}}><ambientLight intensity={.7}/><directionalLight position={[4,6,4]} intensity={1.6} color="#F4F0E8"/><Rig/></Canvas>}
