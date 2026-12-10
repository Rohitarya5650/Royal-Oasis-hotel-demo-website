import {useEffect,useState} from 'react';import {Link,NavLink,useLocation} from 'react-router-dom';import {Menu,X} from 'lucide-react';import {hotel,nav} from '../config';
export default function Navbar(){const [solid,setS]=useState(false);const [open,setO]=useState(false);const {pathname}=useLocation();
useEffect(()=>{const f=()=>setS(scrollY>60);f();addEventListener('scroll',f,{passive:true});return()=>removeEventListener('scroll',f)},[]);useEffect(()=>{setO(false);scrollTo(0,0)},[pathname]);
return <nav className={'nav'+(solid||open?' solid':'')}><Link to="/" className="logo">{hotel.name}</Link>
<button className="burger" aria-label={open?'Close menu':'Open menu'} aria-expanded={open} onClick={()=>setO(!open)}>{open?<X/>:<Menu/>}</button>
<ul className={open?'open':''}>{nav.map(([to,l])=><li key={to}><NavLink to={to} end={to==='/'} className={({isActive})=>isActive?'active':''}>{l}</NavLink></li>)}<li><Link className="btn sm" to="/contact">Book now</Link></li></ul></nav>}
