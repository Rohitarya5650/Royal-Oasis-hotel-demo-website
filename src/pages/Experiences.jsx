import {PageHead,Tilt} from '../components/Card';import Img from '../components/Img';import {experiences} from '../config';
export default function Experiences(){return <><PageHead title="Experiences & Amenities" lead="Everything is included in the pace." id="1566073771259-6a8506099945"/>
<section className="sec"><div className="grid g3">{experiences.map(([n,p,d])=><Tilt key={n} cls="rise"><Img id={p} w={900} h={700} alt={n}/><div className="pad over"><h3>{n}</h3><p>{d}</p></div></Tilt>)}</div></section></>}
