import { Link, useLocation } from '@tanstack/react-router';
import { useEffect, useId, useState } from 'react';
import { ArrowUpRight, Menu, X, MapPin, MessageCircle, ArrowRight } from 'lucide-react';
import logo from '@/assets/pnl-logo.asset.json';
import { company, navigation, services } from '@/lib/site';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';

export function Logo({ variant = 'brand' }: { variant?: 'brand' | 'white' }) {
 const filterId = `pnl-logo-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
 const colors = variant === 'white'
  ? '0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  -.2126 -.7152 -.0722 0 1'
  : '1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  -.2126 -.7152 -.0722 0 1';
 return <span className={`logo-window logo-window-${variant}`}><svg viewBox="70 135 960 370" role="img" aria-label="PNL — Pro Neptune Logistics"><defs><filter id={filterId} colorInterpolationFilters="sRGB"><feColorMatrix type="matrix" values={colors}/><feComponentTransfer><feFuncA type="linear" slope="12" intercept="-0.03"/></feComponentTransfer></filter></defs><image href={logo.url} width="1080" height="635" filter={`url(#${filterId})`}/></svg></span>;
}
export function WhatsApp({ compact = false }: { compact?: boolean }) {
 const [open, setOpen] = useState(false);
 if (company.whatsapp) return <a className={compact ? 'whatsapp-icon' : 'button button-outline'} href={`https://wa.me/${company.whatsapp.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer" aria-label={compact ? 'Nous écrire sur WhatsApp' : undefined}><MessageCircle size={20}/>{!compact && 'Nous écrire sur WhatsApp'}</a>;
 return <><button className={compact ? 'whatsapp-icon' : 'button button-outline'} onClick={() => setOpen(true)} aria-label={compact ? 'Nous écrire sur WhatsApp' : undefined}><MessageCircle size={20}/>{!compact && 'Nous écrire sur WhatsApp'}</button><Dialog open={open} onOpenChange={setOpen}><DialogContent><DialogTitle>Contacter PNL sur WhatsApp</DialogTitle><DialogDescription>Numéro prévu : +221 XX XXX XX XX. Le numéro officiel sera ajouté prochainement ; le lien ne peut pas encore ouvrir de conversation.</DialogDescription><Link className="button button-primary" to="/contact" onClick={() => setOpen(false)}>Voir la page Contact <ArrowRight size={17}/></Link></DialogContent></Dialog></>;
}
export function FloatingWhatsApp() {
 return <div className="whatsapp-floating"><WhatsApp compact/><span aria-hidden="true">WhatsApp</span></div>;
}
export function Header() {
 const [menu, setMenu] = useState(false); const location = useLocation();
 useEffect(() => { setMenu(false); }, [location.pathname]);
 return <><div className="topbar"><div className="container"><span>Transport, messagerie & logistique</span><span><MapPin size={12}/> Marist, Dakar, Sénégal <span className="topbar-divider"/> Au Sénégal & à l’international</span></div></div><header className="header"><div className="container header-inner"><Link to="/" aria-label="PNL — Accueil"><Logo/></Link><nav className="desktop-nav" aria-label="Navigation principale">{navigation.map(n => <Link key={n.to} to={n.to} className={location.pathname === n.to ? 'nav-link active' : 'nav-link'}>{n.title}</Link>)}</nav><div className="header-actions"><WhatsApp compact/><Link to="/contact" hash="devis" className="button button-primary header-quote">Demander un devis <ArrowUpRight size={17}/></Link><button className="mobile-toggle" aria-label={menu ? 'Fermer le menu' : 'Ouvrir le menu'} aria-expanded={menu} onClick={() => setMenu(!menu)}>{menu ? <X/> : <Menu/>}</button></div></div>{menu && <nav className="mobile-nav container" aria-label="Navigation mobile">{navigation.map(n => <Link key={n.to} to={n.to} onClick={() => setMenu(false)}>{n.title}</Link>)}<Link to="/contact" hash="devis" className="button button-primary" onClick={() => setMenu(false)}>Demander un devis <ArrowUpRight size={17}/></Link></nav>}</header></>;
}
export function Footer() {
 return <footer className="footer"><div className="container footer-grid"><div className="footer-brand"><Link to="/" aria-label="PNL — Accueil"><Logo variant="white"/></Link><p>Des solutions de transport, de messagerie et de logistique, au Sénégal et à l’international.</p><span className="footer-tag">Connecter les destinations.</span></div><div><h3>Explorer</h3>{navigation.map(n => <Link key={n.to} to={n.to}>{n.title}</Link>)}</div><div><h3>Nos solutions</h3>{services.map(s => <Link key={s.id} to="/services" hash={s.id}>{s.title}</Link>)}</div><div><h3>Nous trouver</h3><p className="footer-location"><MapPin size={18}/>{company.location}</p><span>Agence principale</span><Link to="/contact">Toutes les informations de contact <ArrowUpRight size={15}/></Link><WhatsApp/></div></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} Pro Neptune Logistics. Tous droits réservés.</span><div><Link to="/mentions-legales">Mentions légales</Link><Link to="/confidentialite">Confidentialité</Link></div></div></footer>;
}
export function CallToAction() { return <section className="cta-section"><div className="container cta-inner"><div><span className="eyebrow light">PARLONS DE VOTRE PROJET</span><h2>Un besoin de transport<br/>ou d’expédition ?</h2><p>Présentez-nous votre projet. Ensemble, trouvons<br className="desktop-break"/> la solution adaptée à vos besoins.</p></div><div className="cta-buttons"><Link to="/contact" hash="devis" className="button button-white">Demander un devis <ArrowUpRight size={18}/></Link><WhatsApp/></div></div></section>; }
export function PageBanner({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) { return <section className="page-banner"><div className="container"><div className="breadcrumbs"><Link to="/">Accueil</Link><span>/</span><span>{eyebrow}</span></div><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{text}</p></div><span className="banner-orbit" aria-hidden="true"/></section>; }
