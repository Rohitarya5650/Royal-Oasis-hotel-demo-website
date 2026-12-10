import {useNavigate} from 'react-router-dom';
export default function BookingWidget(){const nav=useNavigate();const go=e=>{e.preventDefault();const d=new FormData(e.target);nav('/contact?'+new URLSearchParams({in:d.get('in')||'',out:d.get('out')||'',guests:d.get('guests')}))};
return <form className="widget" onSubmit={go} aria-label="Check availability"><label>Check-in<input type="date" name="in"/></label><label>Check-out<input type="date" name="out"/></label>
<label>Guests<select name="guests" defaultValue="2">{[1,2,3,4,5,6].map(n=><option key={n}>{n}</option>)}</select></label><button className="btn" type="submit">Check availability</button></form>}
