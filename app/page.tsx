
import Navbar from '../components/Navbar'
export default function Home(){
return <main>
<Navbar/>
<section style={{padding:40,textAlign:'center'}}>
<h1>Honda Nusantara Digital</h1>
<p>Promo, Katalog Motor dan Simulasi Kredit</p>
<a href="/simulasi">Mulai Simulasi Kredit</a>
</section>
<section style={{padding:20}}>
<h2>Motor Populer</h2>
<ul><li>Beat</li><li>Scoopy</li><li>Vario</li><li>Genio</li><li>Stylo</li></ul>
</section>
</main>
}
