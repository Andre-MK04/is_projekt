import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, CircleCheck, Clock3, Menu, PersonStanding, Play, X } from 'lucide-react'
import '@fontsource-variable/dm-sans'
import { galerija, poglavja, viri } from './vsebina'
import './stil.css'

// Naslov, npr. ?stran=ples, določi, katero podstran prikažemo.
const stran = new URLSearchParams(location.search).get('stran') || 'uvod'
const indeks = poglavja.findIndex(p => p.id === stran)
const meni = { uvod: 'Uvod', poglavja: 'Poglavja', povzetek: 'Povzetek', kviz: 'Kviz', viri: 'Viri' }

function Glava({ napredek, odpri }) {
  const [odprt, nastaviOdprt] = useState(false)
  const aktivna = indeks >= 0 ? 'poglavja' : stran
  return <header>
    <div className="okvir vrstica">
      <a className="logo" href="./" aria-label="InterArt, uvod">
        <svg width="43" height="42" viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.7">
          {[0, 20, 40, 60, 80, 100, 120, 140, 160].map(kot =>
            <ellipse key={kot} cx="22" cy="22" rx="8" ry="20" transform={'rotate(' + kot + ' 22 22)'} />)}
        </svg>InterArt
      </a>
      <nav className={odprt ? 'odprt' : ''}>
        {Object.entries(meni).map(([id, ime]) =>
          <a key={id} href={id === 'poglavja' ? './#poglavja' : '?stran=' + id}
            aria-current={aktivna === id ? 'page' : undefined} onClick={() => nastaviOdprt(false)}>{ime}</a>)}
      </nav>
      <button className="napredek" onClick={() => odpri('napredek')}>
        <span className="krog" style={{ '--delez': napredek + '%' }} /> Moj napredek <b>{napredek} %</b>
      </button>
      <button className="meni" aria-label="Meni" aria-expanded={odprt} onClick={() => nastaviOdprt(!odprt)}>
        {odprt ? <X /> : <Menu />}
      </button>
    </div>
  </header>
}

function Uvod({ opravljeno, odpri }) {
  const [slika, nastaviSliko] = useState(0)
  const delo = galerija[slika]
  const minute = poglavja.reduce((vsota, p) => vsota + p.minute, 0)
  const naslednje = poglavja.find(p => !opravljeno.includes(p.id))
  let napis = 'Začni učenje'
  if (opravljeno.length > 0) napis = 'Nadaljuj učenje'
  if (!naslednje) napis = 'Na povzetek'

  // Pri zadnji fotografiji nas ostanek pri deljenju vrne na začetek.
  function zamenjaj(smer) {
    nastaviSliko((slika + smer + galerija.length) % galerija.length)
  }
  return <>
    <section className="uvod">
      <img className="ozadje" key={slika} src={delo.slika} alt={delo.opis} />
      <div className="okvir">
        <div className="oznaka">Interaktivna učna enota</div>
        <h1>Interaktivni sistemi<br /><em>v umetnosti</em></h1>
        <p>Kako postaneš del umetniškega dela? Razišči, kako tvoje gibanje, dotik in prisotnost spreminjajo prostor, podobo in zvok.</p>
        <div className="akcije">
          <a className="gumb" href={'?stran=' + (naslednje?.id || 'povzetek')}>
            {napis} <ArrowRight size={20} />
          </a>
          <button className="predvajaj" onClick={() => odpri('video')}><span><Play size={16} fill="currentColor" /></span>Interaktivni video</button>
        </div>
        <div className="galerija">
          <div aria-live="polite">{delo.naslov}<small>{delo.avtor}</small></div>
          <button aria-label="Prejšnja slika" onClick={() => zamenjaj(-1)}><ArrowLeft /></button>
          <button aria-label="Naslednja slika" onClick={() => zamenjaj(1)}><ArrowRight /></button>
        </div>
      </div>
    </section>
    <section className="okvir" id="poglavja">
      <div className="vrstica">
        <h2>Poglavja</h2>
        <span className="cas"><Clock3 size={17} /> {minute} min učenja</span>
      </div>
      <div className="kartice">{poglavja.map((p, i) =>
        <a className="kartica" href={'?stran=' + p.id} key={p.id}>
          <img src={p.slika} alt={p.opis} />
          <span className="stevilka">{opravljeno.includes(p.id) ? <Check aria-label="Opravljeno" /> : '0' + (i + 1)}</span>
          <div><h3>{p.naslov}</h3><span>{p.minute} min</span></div><ArrowUpRight />
        </a>)}</div>
    </section>
  </>
}

// H5P potrebuje prazen element, v katerega ob prikazu vstavi predvajalnik.
function H5P({ ime }) {
  const prostor = useRef(null)
  useEffect(() => {
    const element = prostor.current
    import('h5p-standalone').then(({ H5P }) => {
      if (!element.isConnected) return
      return new H5P(element, {
        h5pJsonPath: './' + ime,
        frameJs: './player/frame.bundle.js',
        frameCss: './player/styles/h5p.css',
        fullScreen: ime === 'video'
      })
    }).catch(() => { element.textContent = 'Vsebine ni bilo mogoče naložiti. Osveži stran.' })
  }, [ime])
  return <div ref={prostor} className={'h5p ' + ime} />
}

function Okno({ ime, zapri, opravljeno, spremeni }) {
  const okno = useRef(null)
  useEffect(() => { okno.current.showModal() }, [])
  return <dialog ref={okno} onClose={zapri} aria-labelledby="naslovOkna">
    <div className="vrstica">
      <h2 id="naslovOkna">{ime === 'video' ? 'Kako deluje Rain Room?' : 'Moj napredek'}</h2>
      <button aria-label="Zapri" onClick={zapri}><X /></button>
    </div>
    {ime === 'video' ? <>
      <p>Animacija se dvakrat ustavi. Na telefonu tapni »Vprašanje«. Preveri odgovor in nadaljuj ogled.</p>
      <H5P ime="video" />
    </> : <>
      <p>Opravljena poglavja ({opravljeno.length}/{poglavja.length}) se shranijo v tem brskalniku.</p>
      {poglavja.map(p => <label key={p.id}>
        <input type="checkbox" checked={opravljeno.includes(p.id)} onChange={() => spremeni(p.id)} /> {p.naslov}
      </label>)}
    </>}
  </dialog>
}

// Drsnik premika figuro. CSS s to isto vrednostjo določi, kje dež ne pada.
function Dez() {
  const [polozaj, nastaviPolozaj] = useState(50)
  return <section className="poskus">
    <h3>Stopi v dež</h3>
    <p>Premakni drsnik in opazuj, katere šobe se zaprejo. Kaj se zgodi na mestu, ki ga zapustiš?</p>
    <div className="dez" style={{ '--x': polozaj + '%' }} aria-hidden="true">
      <PersonStanding size={74} strokeWidth={1.4} />
    </div>
    <input type="range" min="0" max="100" value={polozaj} aria-label="Položaj obiskovalca"
      onChange={dogodek => nastaviPolozaj(dogodek.target.value)} />
  </section>
}

function Naloga({ p }) {
  const [izbira, nastaviIzbiro] = useState(null)
  return <section className="naloga">
    <div className="oznaka">Preizkusi se</div>
    <h3>{p.vprasanje}</h3>
    {p.moznosti.map((odgovor, i) =>
      <button key={i} aria-pressed={izbira === i} onClick={() => nastaviIzbiro(i)}>{odgovor}</button>)}
    <div aria-live="polite">{izbira !== null && <p>
      <strong>{izbira === p.pravilen ? 'Pravilno! ' : 'Poskusi znova. '}</strong>{p.pojasnilo}
    </p>}</div>
  </section>
}

function Poglavje({ opravljeno, spremeni, odpri }) {
  const p = poglavja[indeks]
  const naslednje = poglavja[indeks + 1]
  return <article>
    <a className="nazaj" href="./#poglavja"><ArrowLeft size={17} /> Vsa poglavja</a>
    <div className="oznaka">Poglavje 0{indeks + 1} / 03 · {p.minute} min</div>
    <h1>{p.naslov}</h1><p className="uvodno">{p.uvod}</p>
    <div className="stolpca">
      <img src={p.fotografija || galerija[indeks].slika} alt={p.alt || galerija[indeks].opis} />
      <div><h2>{p.delo}</h2><p>{p.razlaga}</p>
        {p.id === 'likovna' && <button className="povezava" onClick={() => odpri('video')}><Play size={18} /> Interaktivni video</button>}
      </div>
    </div>
    {p.id === 'likovna' && <Dez />}
    <div className="shema">
      <div><small>Vhod</small>{p.vhod}</div><ArrowRight />
      <div><small>Obdelava</small>{p.obdelava}</div><ArrowRight />
      <div><small>Odziv</small>{p.odziv}</div>
    </div>
    <div className="stolpca">
      <div><h2>{p.primer}</h2><p>{p.besedilo}</p></div>
      {p.youtube ? <div>
        <iframe title={p.delo} src={'https://www.youtube-nocookie.com/embed/' + p.youtube} allowFullScreen />
        <a className="povezava" href={'https://youtu.be/' + p.youtube} target="_blank" rel="noreferrer">Odpri na YouTubu <ArrowUpRight size={17} /></a>
      </div> : <img src={p.slika} alt={p.opis} />}
    </div>
    <Naloga p={p} />
    <div className="vrstica konec">
      <button className="povezava" aria-pressed={opravljeno.includes(p.id)} onClick={() => spremeni(p.id)}>
        <CircleCheck /> {opravljeno.includes(p.id) ? 'Opravljeno' : 'Označi kot opravljeno'}
      </button>
      <a className="gumb" href={'?stran=' + (naslednje?.id || 'povzetek')}>{naslednje?.naslov || 'Povzetek'} <ArrowRight /></a>
    </div>
  </article>
}

function Povzetek() {
  return <article>
    <div className="oznaka">Povzetek</div><h1>Od vhoda do odziva</h1>
    <p className="uvodno">Pri vsakem delu se vprašaj, kaj sistem zazna, kako podatek obdela in kaj se zaradi tega spremeni.</p>
    {poglavja.map(p => <a className="vrstica vrsticaVira" key={p.id} href={'?stran=' + p.id}>
      <strong>{p.delo}</strong><span>{p.vhod} → {p.odziv.toLowerCase()}</span><ArrowUpRight />
    </a>)}
    <h2>Kdaj je tehnologija del ideje?</h2>
    <p>V dežju preizkušaš zaupanje v sistem. Na odru svetloba podaljša gib. V krogu glasbil poslušaš druge in se jim prilagajaš. Umetnik pri tem oblikuje pravila, ki povežejo dejanje z odzivom.</p>
    <p>Če se luči vedno prižgejo ob isti sekundi posnetka, gre za sinhronizacijo. Če sledijo glasnosti glasu v živo, lahko pevec spremeni tudi osvetlitev. Pri presoji pomisli še na zamik odziva, zasebnost ob uporabi kamer in možnost sodelovanja za ljudi z omejeno gibljivostjo.</p>
    <a className="gumb" href="?stran=kviz">Preveri znanje <ArrowRight /></a>
  </article>
}

function Viri() {
  return <article>
    <div className="oznaka">Interaktivni sistemi 1</div><h1>Viri in avtorstvo</h1>
    <p>Avtor učne enote je Andre Morales Kalamar. Besedila in fotografije izhajajo iz seminarja
      <em> Interaktivni sistemi v umetnosti</em>, ki sta ga pripravila Ema Judita Kolšek in
      Andre Morales Kalamar (NTF, 2026/27). Animacija instalacije Rain Room je shematski prikaz.</p>
    {viri.map(([ime, url]) => <a key={url} className="vrstica vrsticaVira" href={url} target="_blank" rel="noreferrer">{ime}<ArrowUpRight /></a>)}
  </article>
}

function Kviz() {
  return <article>
    <div className="oznaka">Končni kviz</div>
    <h1>Preveri znanje</h1>
    <p>Pri vsakem od šestih vprašanj preveri odgovor. Za uspeh potrebuješ vsaj pet točk.</p>
    <H5P ime="kviz" />
  </article>
}

function App() {
  const [okno, nastaviOkno] = useState(null)
  const [opravljeno, nastaviOpravljeno] = useState(() => JSON.parse(localStorage.getItem('interart') || '[]'))

  // Klik odstrani že zaključeno poglavje ali doda novega.
  function spremeni(id) {
    const novo = opravljeno.includes(id) ? opravljeno.filter(x => x !== id) : [...opravljeno, id]
    nastaviOpravljeno(novo)
    localStorage.setItem('interart', JSON.stringify(novo))
  }

  const napredek = Math.round(opravljeno.length / poglavja.length * 100)
  let vsebina = <Uvod opravljeno={opravljeno} odpri={nastaviOkno} />
  if (indeks >= 0) {
    vsebina = <Poglavje opravljeno={opravljeno} spremeni={spremeni} odpri={nastaviOkno} />
  }
  if (stran === 'povzetek') vsebina = <Povzetek />
  if (stran === 'kviz') vsebina = <Kviz />
  if (stran === 'viri') vsebina = <Viri />

  return <>
    <Glava napredek={napredek} odpri={nastaviOkno} />
    <main>{vsebina}</main>
    <footer className="okvir vrstica"><span>Andre Morales Kalamar</span><span>NTF · Interaktivni sistemi 1 · 2026/27</span></footer>
    {okno && <Okno ime={okno} zapri={() => nastaviOkno(null)} opravljeno={opravljeno} spremeni={spremeni} />}
  </>
}

createRoot(document.getElementById('root')).render(<App />)
