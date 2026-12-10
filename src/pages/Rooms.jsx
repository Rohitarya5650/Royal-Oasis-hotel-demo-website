import {Link} from 'react-router-dom';import {PageHead,Tilt} from '../components/Card';import Img from '../components/Img';import {rooms,hotel} from '../config';
export default function Rooms(){return <><PageHead title="Rooms & Suites" lead="Four ways to stay." id="1590490360182-c33d57733427"/>
<section className="sec"><p className="lead">Every category includes breakfast, fast Wi-Fi and daily housekeeping. Prices below are demo values only.</p>
<div className="grid g2">{rooms.map(r=><Tilt key={r.name}><Img id={r.photo} w={900} h={650} alt={r.name+' with king bed'} pos={r.pos}/><div className="pad"><h3>{r.name}</h3><p className="muted">{r.size} · {r.bed}</p><ul className="tags">{r.amen.map(a=><li key={a}>{a}</li>)}</ul>
<p className="price">{hotel.currency}{r.price} <small>per night (demo price)</small></p><Link className="btn sm" to={'/contact?room='+encodeURIComponent(r.name)}>Reserve {r.name}</Link></div></Tilt>)}</div></section></>}
