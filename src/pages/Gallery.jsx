import {useEffect,useState} from 'react';import {X,ChevronLeft,ChevronRight} from 'lucide-react';import {PageHead} from '../components/Card';import Img from '../components/Img';import {img,gallery} from '../config';
const cats=['All',...new Set(gallery.map(g=>g[0]))];const dims={'4:5':[800,1000],'3:2':[900,600],'1:1':[800,800]};
export default function Gallery(){const [c,setC]=useState('All');const [i,setI]=useState(null);const list=gallery.filter(g=>c==='All'||g[0]===c);
useEffect(()=>{if(i===null)return;const k=e=>{if(e.key==='Escape')setI(null);if(e.key==='ArrowRight')setI(x=>(x+1)%list.length);if(e.key==='ArrowLeft')setI(x=>(x-1+list.length)%list.length)};addEventListener('keydown',k);return()=>removeEventListener('keydown',k)},[i,list.length]);
return <><PageHead title="Gallery" lead="A look around." id="1542314831-068cd1dbfeeb"/><section className="sec"><div className="filters" role="tablist">{cats.map(k=><button key={k} className={k===c?'on':''} onClick={()=>setC(k)}>{k}</button>)}</div>
<div className="masonry">{list.map(([k,p,r],n)=>{const [w,h]=dims[r];return <button key={p+n} className="mi" onClick={()=>setI(n)} aria-label={'Open '+k+' photo'}><Img id={p} w={w} h={h} alt={k+' photo'}/></button>})}</div></section>
{i!==null&&<div className="lb" role="dialog" aria-modal="true" onClick={()=>setI(null)}><button aria-label="Close" className="lbx" onClick={()=>setI(null)}><X/></button>
<button aria-label="Previous" className="lbp" onClick={e=>{e.stopPropagation();setI((i-1+list.length)%list.length)}}><ChevronLeft/></button>
<img key={i} src={img(list[i][1],1600,1100)} alt={list[i][0]+' photo, large view'} onClick={e=>e.stopPropagation()}/>
<button aria-label="Next" className="lbn" onClick={e=>{e.stopPropagation();setI((i+1)%list.length)}}><ChevronRight/></button></div>}</>}
