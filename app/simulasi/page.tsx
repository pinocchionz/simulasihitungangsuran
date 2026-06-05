
'use client'
import {useEffect,useState} from 'react'
import Navbar from '../../components/Navbar'
export default function Page(){
const [data,setData]=useState<any[]>([])
const [motor,setMotor]=useState('')
const [dp,setDp]=useState('')
const [tenor,setTenor]=useState('24')
useEffect(()=>{fetch('/kredit_motor_honda.json').then(r=>r.json()).then(setData)},[])
const motors=[...new Set(data.map(x=>x.type))]
const dps=data.filter(x=>x.type===motor).map(x=>x.dp)
const row=data.find(x=>x.type===motor && x.dp===dp)
const angsuran=row?row[tenor]:''
const wa=`https://wa.me/62895600097115?text=${encodeURIComponent(`Saya tertarik ${motor} DP ${dp} tenor ${tenor} angsuran ${angsuran}`)}`
return <main><Navbar/>
<div style={{padding:20}}>
<h1>Simulasi Kredit</h1>
<select onChange={e=>setMotor(e.target.value)}><option>Pilih Motor</option>{motors.map((m:any)=><option key={m}>{m}</option>)}</select><br/><br/>
<select onChange={e=>setDp(e.target.value)}><option>Pilih DP</option>{dps.map((d:any)=><option key={d}>{d}</option>)}</select><br/><br/>
<select onChange={e=>setTenor(e.target.value)}><option value="12">12</option><option value="18">18</option><option value="24">24</option><option value="30">30</option><option value="36">36</option></select>
{row && <div><h2>Angsuran: Rp {angsuran}.000 / bulan</h2><a href={wa}>Ajukan via WhatsApp</a></div>}
</div></main>
}
