import { Link } from '@tanstack/react-router';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Pause, Play, Truck, Globe2, MapPin, ShieldCheck, Check, Package } from 'lucide-react';
import { photos, services } from '@/lib/site';
import { CallToAction } from './layout';
import { Network } from './network';

const SLIDE_DURATION = 7000;
const slides = [
 { image: photos.truck, position: 'center 55%', mobilePosition: '70% center', tag: 'VOTRE PARTENAIRE TRANSPORT & LOGISTIQUE', title: <>Vos marchandises,<br/>notre engagement.</>, description: 'Des solutions de transport adaptées à vos besoins,\npartout au Sénégal.', label: 'Transport routier au Sénégal — visuel illustratif', chapter: 'Transport national' },
 { image: photos.team, position: 'center 30%', mobilePosition: '74% center', tag: 'L’HUMAIN AU CŒUR DE NOS SOLUTIONS', title: <>Des solutions pensées<br/>pour vos besoins.</>, description: 'Un accompagnement adapté aux particuliers\net aux professionnels.', label: 'Professionnel logistique — visuel illustratif', chapter: 'Accompagnement' },
 { image: photos.air, position: 'center 60%', mobilePosition: '62% center', tag: 'CONNECTER LES DESTINATIONS', title: <>Le transport au-delà<br/>des frontières.</>, description: 'Des solutions d’acheminement international\npar voie aérienne et routière.', label: 'Avion au décollage — illustration du fret aérien', chapter: 'International' },
];

export function Hero() {
 const [index, setIndex] = useState(0); const [playing, setPlaying] = useState(false); const [mounted, setMounted] = useState(false);
 const touchX = useRef<number | null>(null);
 useEffect(() => { setMounted(true); setPlaying(!window.matchMedia('(prefers-reduced-motion: reduce)').matches); }, []);
 useEffect(() => { if (!playing) return; const timer = window.setTimeout(() => setIndex(i => (i + 1) % slides.length), SLIDE_DURATION); return () => window.clearTimeout(timer); }, [playing, index]);
 const current = slides[index] ?? slides[0]!;
 function select(i: number) { setIndex((i + slides.length) % slides.length); setPlaying(false); }
 return <section className="hero hero-cinematic" aria-label="Le transport et la logistique PNL" aria-roledescription="carrousel"
  onTouchStart={e => { touchX.current = e.touches[0]?.clientX ?? null; }}
  onTouchEnd={e => { const start = touchX.current; const end = e.changedTouches[0]?.clientX; touchX.current = null; if (start == null || end == null || Math.abs(end - start) < 50) return; select(end < start ? index + 1 : index - 1); }}>
  <div className="hero-images">{slides.map((s, i) => <img key={s.image} src={s.image} alt={s.label} className={i === index ? 'hero-image visible' : 'hero-image'} style={{ '--pos': s.position, '--pos-m': s.mobilePosition } as CSSProperties} fetchPriority={i === 0 ? 'high' : 'auto'} loading={i === 0 ? 'eager' : 'lazy'} aria-hidden={i !== index}/>)}</div>
  <div className="hero-shade"/>
  <div className="container hero-content">
   <div className="hero-copy" key={index} aria-live={playing ? 'off' : 'polite'}>
    <span className="hero-eyebrow"><span/> {current.tag}</span>
    <h1>{current.title}</h1>
    <p>{current.description}</p>
   </div>
   <div className="hero-buttons">
    <Link to="/services" className="button button-hero">Découvrir nos services <span className="button-arrow"><ArrowUpRight size={17}/></span></Link>
    <Link to="/contact" hash="devis" className="button button-glass">Demander un devis <ArrowUpRight size={18}/></Link>
   </div>
   <div className="hero-bottom">
    <div className="slide-pagination">
     <span className="slide-number">0{index + 1}<span> / 03</span></span>
     <div className="slide-dots">{slides.map((s, i) => <button key={s.chapter} aria-label={`Afficher la diapositive ${i + 1} : ${s.chapter}`} aria-pressed={i === index} className={i === index ? 'active' : ''} onClick={() => select(i)}/>)}</div>
     {mounted && <button className="pause-control" aria-label={playing ? 'Mettre le diaporama en pause' : 'Lancer le diaporama'} onClick={() => setPlaying(!playing)}>{playing ? <Pause size={14}/> : <Play size={14}/>}</button>}
    </div>
    <div className="hero-chapters">{slides.map((s, i) => <button key={s.chapter} aria-label={`Afficher la diapositive ${i + 1} : ${s.chapter}`} aria-pressed={i === index} className={i === index ? 'chapter active' : 'chapter'} onClick={() => select(i)}><span className="chapter-num">0{i + 1}</span><span className="chapter-label">{s.chapter}</span><span className="chapter-track">{i === index && <span key={`${index}-${playing}`} className={playing ? 'chapter-progress running' : 'chapter-progress'} style={{ animationDuration: `${SLIDE_DURATION}ms` }}/>}</span></button>)}</div>
    <div className="hero-arrows"><button aria-label="Diapositive précédente" onClick={() => select(index - 1)}><ChevronLeft size={20}/></button><button aria-label="Diapositive suivante" onClick={() => select(index + 1)}><ChevronRight size={20}/></button></div>
   </div>
  </div>
 </section>;
}

export function Facts() {
 return <div className="facts-shell"><div className="container"><div className="facts" data-reveal>
  <div><span className="fact-icon"><Truck/></span><p><strong>6</strong><span>catégories de services</span></p></div>
  <div><span className="fact-icon"><MapPin/></span><p><strong>12</strong><span>localités de points relais*</span></p></div>
  <div><span className="fact-icon"><Globe2/></span><p><strong>National & international</strong><span>Des solutions sans frontières</span></p></div>
  <div><span className="fact-icon"><ShieldCheck/></span><p><strong>À vos côtés</strong><span>Particuliers & professionnels</span></p></div>
 </div></div></div>;
}

type IntroProps = { image?: string; imageAlt?: string; inset?: string; insetAlt?: string; insetCaption?: string; tone?: 'light' | 'tinted' };
export function Introduction({ image = photos.team, imageAlt = 'Professionnel de la logistique dans un entrepôt — visuel illustratif', inset = photos.dakar, insetAlt = 'Vue panoramique de Dakar — visuel illustratif', insetCaption = 'Dakar, notre point d’ancrage', tone = 'light' }: IntroProps) {
 return <section className={`section intro-section intro-${tone}`}><div className="container intro-grid">
  <div className="intro-image" data-reveal>
   <img src={image} alt={imageAlt} loading="lazy"/>
   <figure className="intro-inset"><img src={inset} alt={insetAlt} loading="lazy"/><figcaption><MapPin size={13}/> {insetCaption}</figcaption></figure>
   <div className="intro-badge"><span className="badge-icon"><Globe2 size={25}/></span><div>Un partenaire,<strong>plusieurs solutions.</strong></div></div>
   <span className="photo-note">Visuels illustratifs</span>
  </div>
  <div className="intro-copy" data-reveal>
   <span className="eyebrow">BIENVENUE CHEZ PRO NEPTUNE LOGISTICS</span>
   <h2>Votre partenaire<br/>transport et logistique.</h2>
   <p>Pro Neptune Logistics accompagne les particuliers et les professionnels dans leurs besoins de transport et de logistique, au Sénégal et à l’international.</p>
   <p>Du transport national à la messagerie, du groupage à l’affrètement, nous mettons la diversité de nos solutions au service de vos expéditions.</p>
   <div className="intro-checks"><span><Check size={16}/> Des prestations adaptées</span><span><Check size={16}/> Une flotte diversifiée</span><span><Check size={16}/> Un ancrage national</span><span><Check size={16}/> Une ouverture internationale</span></div>
   <Link to="/a-propos" className="text-link">Découvrir Pro Neptune Logistics <ArrowUpRight size={18}/></Link>
  </div>
 </div></section>;
}

export function ServiceGrid() {
 return <section className="section services-section" id="services"><div className="container">
  <div className="section-heading" data-reveal><div><span className="eyebrow">DES SOLUTIONS POUR CHAQUE BESOIN</span><h2>Un partenaire. Six expertises.</h2><p>Bien plus que la livraison : une offre complète de transport et de logistique.</p></div><Link to="/services" className="button button-bordered">Tous nos services <ArrowUpRight size={17}/></Link></div>
  <div className="service-bento">{services.map((s, i) => {
   const pending = 'pending' in s && s.pending;
   return <Link to="/services" hash={s.id} className={`bento-card bento-${i + 1}`} key={s.id} data-reveal style={{ '--delay': `${(i % 3) * 80}ms` } as CSSProperties}>
    <img src={s.image} alt={`Illustration — ${s.title}`} loading="lazy"/>
    <span className="bento-shade" aria-hidden="true"/>
    <span className="bento-top"><span className="bento-index">0{i + 1}</span>{pending && <span className="bento-flag">Prestation à confirmer</span>}</span>
    <span className="bento-body"><span className="bento-icon"><s.icon size={21}/></span><h3>{s.title}</h3><p>{s.description}</p><span className="bento-link">En savoir plus <ArrowUpRight size={16}/></span></span>
   </Link>;
  })}</div>
  <p className="section-note">La prestation de logistique et d’entreposage est à confirmer auprès de PNL. Photographies illustratives.</p>
 </div></section>;
}

const fleet = [
 { title: 'Camions de 5 à 26 tonnes', text: 'Pour le transport de marchandises', image: photos.trailers, alt: 'Remorques de transport à quai — visuel illustratif', icon: Truck },
 { title: 'Berlingo, Jumper & Renault Trafic', text: 'Des véhicules utilitaires adaptés', image: photos.parcels, alt: 'Chargement de colis dans un utilitaire — visuel illustratif', icon: Package },
];
export function Fleet() {
 const [active, setActive] = useState(0);
 return <section className="fleet-dark">
  <div className="fleet-copy" data-reveal>
   <span className="eyebrow light">NOS MOYENS DE TRANSPORT</span>
   <h2>Le bon moyen,<br/>pour chaque destination.</h2>
   <p className="section-description">Une flotte diversifiée pour répondre à vos besoins de transport, de livraison et d’acheminement de marchandises.</p>
   <div className="fleet-list">{fleet.map((f, i) => <button key={f.title} className={i === active ? 'active' : ''} aria-pressed={i === active} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} onClick={() => setActive(i)}><span className="fleet-num">0{i + 1}</span><f.icon size={24}/><span><strong>{f.title}</strong>{f.text}</span></button>)}</div>
   <Link to="/contact" hash="devis" className="text-link light">Étudions votre besoin <ArrowRight size={18}/></Link>
  </div>
  <div className="fleet-media">{fleet.map((f, i) => <img key={f.title} src={f.image} alt={f.alt} className={i === active ? 'visible' : ''} aria-hidden={i !== active} loading="lazy"/>)}<span className="photo-note">Visuel illustratif — non représentatif de la flotte réelle</span></div>
 </section>;
}

export function Home() {
 return <><Hero/><Facts/><Introduction/><ServiceGrid/><Fleet/>
  <section className="section network-section"><div className="container"><div className="section-heading" data-reveal><div><span className="eyebrow">PROCHES DE VOUS, OUVERTS SUR LE MONDE</span><h2>Un réseau au service de vos expéditions.</h2></div><Link to="/reseau" className="text-link">Explorer notre réseau <ArrowUpRight size={18}/></Link></div><Network compact/></div></section>
  <CallToAction/></>;
}
