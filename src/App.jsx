import {lazy,Suspense,useEffect} from 'react';import {Routes,Route,useLocation} from 'react-router-dom';import {AnimatePresence,motion} from 'framer-motion';
import Navbar from './components/Navbar';import Footer from './components/Footer';
const P={Home:lazy(()=>import('./pages/Home')),Rooms:lazy(()=>import('./pages/Rooms')),Dining:lazy(()=>import('./pages/Dining')),Experiences:lazy(()=>import('./pages/Experiences')),Gallery:lazy(()=>import('./pages/Gallery')),Contact:lazy(()=>import('./pages/Contact'))};
const T={Home:'Home',Rooms:'Rooms & Suites',Dining:'Dining',Experiences:'Experiences & Amenities',Gallery:'Gallery',Contact:'Contact & Booking'};
const paths={Home:'/',Rooms:'/rooms',Dining:'/dining',Experiences:'/experiences',Gallery:'/gallery',Contact:'/contact'};
export default function App(){const loc=useLocation();
useEffect(()=>{const k=Object.keys(paths).find(k=>paths[k]===loc.pathname);document.title=(k?T[k]:'Not found')+' | The Royal Oasis'},[loc]);
return <><Navbar/><AnimatePresence mode="wait"><motion.main key={loc.pathname} initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:.3}}>
<Suspense fallback={<div className="loading">Loading…</div>}><Routes location={loc}>{Object.keys(paths).map(k=>{const C=P[k];return <Route key={k} path={paths[k]} element={<C/>}/>})}
<Route path="*" element={<div className="sec"><h1>Page not found</h1></div>}/></Routes></Suspense></motion.main></AnimatePresence><Footer/></>}
