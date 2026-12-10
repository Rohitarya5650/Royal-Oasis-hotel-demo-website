import {lazy,Suspense,useEffect,useState} from 'react';import {Link} from 'react-router-dom';import {motion} from 'framer-motion';import Img from './Img';import {hotel} from '../config';
const Scene=lazy(()=>import('./Scene'));
function canGL(){try{const c=document.createElement('canvas');return !!(c.getContext('webgl2')||c.getContext('webgl'))}catch{return false}}
export default function Hero(){const [show3d,set]=useState(false);const [y,setY]=useState(0);
useEffect(()=>{const rm=matchMedia('(prefers-reduced-motion: reduce)').matches;set(!rm&&canGL());if(rm)return;const f=()=>setY(scrollY*.25);addEventListener('scroll',f,{passive:true});return()=>removeEventListener('scroll',f)},[]);
return <header className="hero"><div className="hero-bg" style={{transform:`translateY(${y}px) scale(1.1)`}}><Img id="1542314831-068cd1dbfeeb" w={1920} h={1080} alt="Luxury hotel exterior glowing at dusk" eager/></div><div className="hero-shade"/>
{show3d&&<div className="hero-3d" aria-hidden="true"><Suspense fallback={null}><Scene/></Suspense></div>}
<div className="hero-copy"><motion.p className="accent" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.2}}>{hotel.tagline}</motion.p>
<motion.h1 initial={{opacity:0,y:40}} animate={{opacity:1,y:0}} transition={{duration:1,delay:.4}}>Experience Luxury Beyond Expectations.</motion.h1>
<motion.p className="sub" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.9}}>Suites, fine dining and quiet gardens, a short drive from everywhere you need to be.</motion.p>
<motion.div className="cta" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:1.1}}><Link className="btn" to="/rooms">Explore rooms</Link><Link className="btn ghost" to="/contact">Book your stay</Link></motion.div></div>
<div className="scroll-ind" aria-hidden="true"><span/></div></header>}
