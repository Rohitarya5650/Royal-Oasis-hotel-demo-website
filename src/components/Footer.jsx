import {Link} from 'react-router-dom';import {hotel,nav} from '../config';
export default function Footer(){return <footer className="footer"><div><strong className="logo">{hotel.name}</strong><p>{hotel.tagline}</p><p className="muted">Demonstration website. Not a real hotel.</p></div>
<ul>{nav.map(([to,l])=><li key={to}><Link to={to}>{l}</Link></li>)}</ul><address><p>{hotel.address}</p><p>{hotel.phone}</p><p>{hotel.email}</p></address></footer>}
