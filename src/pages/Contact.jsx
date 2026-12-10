import {useState} from 'react';import {useSearchParams} from 'react-router-dom';import {Phone,Mail,MapPin,MessageCircle} from 'lucide-react';import {PageHead} from '../components/Card';import {hotel,rooms} from '../config';
export default function Contact(){const [q]=useSearchParams();const [err,setE]=useState({});const [done,setDone]=useState(null);const today=new Date().toISOString().slice(0,10);
const submit=e=>{e.preventDefault();const d=Object.fromEntries(new FormData(e.target));const x={};
if(!d.name.trim())x.name='Enter your full name.';if(!/^\S+@\S+\.\S+$/.test(d.email))x.email='Enter a valid email address.';
if(!d.in||d.in<today)x.in='Choose a check-in date from today onward.';if(!d.out||d.out<=d.in)x.out='Check-out must be after check-in.';
if(!d.room)x.room='Select a room.';setE(x);if(!Object.keys(x).length)setDone(d)};
const F=({n,l,children})=><label>{l}{children}{err[n]&&<span className="err" role="alert">{err[n]}</span>}</label>;
return <><PageHead title="Contact & Booking" lead="Send an enquiry." id="1551882547-ff40c63fe5fa"/>
<section className="sec split top"><div><h2>Visit us</h2><ul className="info"><li><Phone/>{hotel.phone}</li><li><Mail/>{hotel.email}</li><li><MapPin/>{hotel.address}</li></ul>
<div className="map" role="img" aria-label="Map placeholder">Map placeholder: embed your Google Maps iframe here</div>
<a className="btn" href={`https://wa.me/${hotel.whatsapp}?text=${encodeURIComponent('Hello, I would like to enquire about a stay.')}`} target="_blank" rel="noreferrer"><MessageCircle size={18}/> WhatsApp enquiry</a></div>
{done?<div className="ok" role="status"><h2>Demo enquiry received</h2><p>Thank you, {done.name}. This is a demonstration: nothing was sent and no reservation has been made.</p><button className="btn ghost" onClick={()=>setDone(null)}>Send another</button></div>:
<form className="bform" onSubmit={submit} noValidate><F n="name" l="Full name"><input name="name"/></F><F n="email" l="Email"><input name="email" type="email"/></F>
<div className="row"><F n="in" l="Check-in"><input name="in" type="date" min={today} defaultValue={q.get('in')||''}/></F><F n="out" l="Check-out"><input name="out" type="date" min={today} defaultValue={q.get('out')||''}/></F></div>
<div className="row"><F n="guests" l="Guests"><select name="guests" defaultValue={q.get('guests')||'2'}>{[1,2,3,4,5,6].map(n=><option key={n}>{n}</option>)}</select></F>
<F n="room" l="Room"><select name="room" defaultValue={q.get('room')||''}><option value="">Select…</option>{rooms.map(r=><option key={r.name}>{r.name}</option>)}<option>Table reservation</option></select></F></div>
<F n="req" l="Special requests"><textarea name="req" rows="4"/></F><button className="btn" type="submit">Send demo enquiry</button></form>}</section></>}
