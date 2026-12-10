import Img from './Img';
export function Tilt({children,cls=''}){const m=e=>{const r=e.currentTarget.getBoundingClientRect();const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;e.currentTarget.style.transform=`perspective(900px) rotateY(${x*6}deg) rotateX(${-y*6}deg) translateZ(0)`};
return <article className={'card '+cls} onMouseMove={m} onMouseLeave={e=>e.currentTarget.style.transform=''}>{children}</article>}
export function PageHead({title,lead,id}){return <header className="pagehead"><Img id={id} w={1920} h={800} alt="" eager/><div className="hero-shade"/><div><h1>{title}</h1><p className="accent">{lead}</p></div></header>}
