import {useState} from 'react';import {img} from '../config';
export default function Img({id,w,h,alt,pos='center',eager,cls=''}){const [bad,setBad]=useState(false);
return bad?<div className={'imgfallback '+cls} role="img" aria-label={alt}/>:<img className={cls} src={img(id,w,h)} width={w} height={h} alt={alt} loading={eager?'eager':'lazy'} style={{objectFit:'cover',objectPosition:pos}} onError={()=>setBad(true)}/>}
