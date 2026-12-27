import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowUpRight, Check } from 'lucide-react';
import { PageHero, CallToAction } from '@/components/pnl/layout';
import { services, photos, pageHead } from '@/lib/site';
export const Route = createFileRoute('/services')({ head: () => pageHead('Nos services', 'Découvrez les six catégories de services PNL : transport, messagerie et groupage, affrètement, coursiers, logistique et entreposage.'), component: ServicesPage });

function ServicesPage() {
 return <>
  <PageHero variant="services" eyebrow="Nos services" title={<>Six expertises.<br/>Un même engagement.</>} text="Des solutions de transport et de logistique adaptées à vos besoins, au Sénégal et à l’international." image={photos.truck} imageAlt="Camion de transport routier sur une route du Sénégal — visuel illustratif" position="62% 55%"
   aside={<nav className="hero-index" aria-label="Les six prestations"><span className="hero-index-title">Accès direct</span>{services.map((s, i) => <a key={s.id} href={`#${s.id}`}><span className="hero-index-num">0{i + 1}</span><span>{s.title}</span><ArrowUpRight size={15}/></a>)}</nav>}/>
  {services.map((s, i) => {
   const pending = 'pending' in s && s.pending;
   return <section className={i % 2 ? 'service-chapter tinted' : 'service-chapter'} id={s.id} key={s.id}><div className="container service-detail">
    <div className="detail-image" data-reveal><img src={s.image} alt={`Illustration — ${s.title}`} loading="lazy"/><span className="detail-num" aria-hidden="true">0{i + 1}</span><span className="detail-icon"><s.icon size={24}/></span><span className="photo-note">Visuel illustratif</span></div>
    <div className="detail-copy" data-reveal>
     <span className="eyebrow">0{i + 1} — NOS SOLUTIONS</span>
     {pending && <span className="pending-flag">Prestation à confirmer avec PNL</span>}
     <h2>{s.title}</h2>
     <p className="detail-short">{s.short}</p>
     <p>{s.detail}</p>
     <ul>{s.needs.map(n => <li key={n}><Check size={17}/>{n}</li>)}</ul>
     {pending && <p className="section-note">Prestation à valider avant publication définitive.</p>}
     <Link to="/contact" hash="devis" search={{ prestation: s.id }} className="button button-primary">Demander un devis <ArrowUpRight size={17}/></Link>
    </div>
   </div></section>;
  })}
  <CallToAction/>
 </>;
}
