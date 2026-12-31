import { Link, useLocation } from '@tanstack/react-router';
import { useEffect, useId, useState, type ReactNode } from 'react';
import { ArrowUpRight, Menu, X, MapPin, MessageCircle, ArrowRight } from 'lucide-react';
import logo from '@/assets/pnl-logo.asset.json';
import { company, navigation, services, photos } from '@/lib/site';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';

export function Logo({ variant = 'brand' }: { variant?: 'brand' | 'white' }) {
    const filterId = `pnl-logo-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
    const colors = variant === 'white'
        ? '0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  -.2126 -.7152 -.0722 0 1'
        : '1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  -.2126 -.7152 -.0722 0 1';
    return <span className={`logo-window logo-window-${variant}`}><svg viewBox="70 135 960 370" role="img" aria-label="PNL — Pro Neptune Logistics"><defs><filter id={filterId} colorInterpolationFilters="sRGB"><feColorMatrix type="matrix" values={colors} /><feComponentTransfer><feFuncA type="linear" slope="12" intercept="-0.03" /></feComponentTransfer></filter></defs><image href={logo.url} width="1080" height="635" filter={`url(#${filterId})`} /></svg></span>;
}
function WhatsAppMark() {
    return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.4L3.5 20l.9-4.2A8.5 8.5 0 1 1 20.5 11.7Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/><path d="M8.4 7.7c-.3.3-.7.8-.7 1.6 0 1.8 2.1 4.2 3.2 4.9 1.1.8 2.6 1.5 3.8 1.2.6-.2 1.1-.7 1.2-1.2l-2-.9-.9.9c-1.1-.4-2.7-1.7-3.1-2.7l.7-.9-.9-2-1.3-.9Z" fill="currentColor"/></svg>;
}
export function WhatsApp({ compact = false }: { compact?: boolean }) {
    const [open, setOpen] = useState(false);
    if (company.whatsapp) return <a className={compact ? 'whatsapp-icon' : 'button button-outline'} href={`https://wa.me/${company.whatsapp.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer" aria-label={compact ? 'Nous écrire sur WhatsApp' : undefined}>{compact ? <WhatsAppMark /> : <MessageCircle size={20} />}{!compact && 'Nous écrire sur WhatsApp'}</a>;
    return <><button className={compact ? 'whatsapp-icon' : 'button button-outline'} onClick={() => setOpen(true)} aria-label={compact ? 'Nous écrire sur WhatsApp' : undefined}>{compact ? <WhatsAppMark /> : <MessageCircle size={20} />}{!compact && 'Nous écrire sur WhatsApp'}</button><Dialog open={open} onOpenChange={setOpen}><DialogContent><DialogTitle>Contacter PNL sur WhatsApp</DialogTitle><DialogDescription>Numéro prévu : +221 XX XXX XX XX. Le numéro officiel sera ajouté prochainement ; le lien ne peut pas encore ouvrir de conversation.</DialogDescription><Link className="button button-primary" to="/contact" onClick={() => setOpen(false)}>Voir la page Contact <ArrowRight size={17} /></Link></DialogContent></Dialog></>;
}
export function FloatingWhatsApp() {
    return <div className="whatsapp-floating"><WhatsApp compact /></div>;
}
export function Header() {
    const [menu, setMenu] = useState(false); const [scrolled, setScrolled] = useState(false); const location = useLocation();
    useEffect(() => { setMenu(false); }, [location.pathname]);
    useEffect(() => { const update = () => setScrolled(window.scrollY > 40); update(); window.addEventListener('scroll', update, { passive: true }); return () => window.removeEventListener('scroll', update); }, []);
    return <><div className="topbar"><div className="container"><span>Transport, messagerie & logistique</span><span><MapPin size={12} /> Maristes, Dakar, Sénégal <span className="topbar-divider" /> Au Sénégal & à l’international</span></div></div><header className={scrolled ? 'header scrolled' : 'header'}><div className="container header-inner"><Link to="/" aria-label="PNL — Accueil"><Logo /></Link><nav className="desktop-nav" aria-label="Navigation principale">{navigation.map(n => <Link key={n.to} to={n.to} className={location.pathname === n.to ? 'nav-link active' : 'nav-link'}>{n.title}</Link>)}</nav><div className="header-actions"><WhatsApp compact /><Link to="/contact" hash="devis" className="button button-primary header-quote">Demander un devis <ArrowUpRight size={17} /></Link><button className="mobile-toggle" aria-label={menu ? 'Fermer le menu' : 'Ouvrir le menu'} aria-expanded={menu} onClick={() => setMenu(!menu)}>{menu ? <X /> : <Menu />}</button></div></div>{menu && <nav className="mobile-nav container" aria-label="Navigation mobile">{navigation.map(n => <Link key={n.to} to={n.to} onClick={() => setMenu(false)}>{n.title}</Link>)}<Link to="/contact" hash="devis" className="button button-primary" onClick={() => setMenu(false)}>Demander un devis <ArrowUpRight size={17} /></Link></nav>}</header></>;
}
export function Footer() {
    return <footer className="footer"><div className="container footer-grid"><div className="footer-brand"><Link to="/" aria-label="PNL — Accueil"><Logo variant="white" /></Link><p>Des solutions de transport, de messagerie et de logistique, au Sénégal et à l’international.</p><span className="footer-tag">Connecter les destinations.</span></div><div><h3>Explorer</h3>{navigation.map(n => <Link key={n.to} to={n.to}>{n.title}</Link>)}</div><div><h3>Nos solutions</h3>{services.map(s => <Link key={s.id} to="/services" hash={s.id}>{s.title}</Link>)}</div><div><h3>Nous trouver</h3><p className="footer-location"><MapPin size={18} />{company.location}</p><span>Agence principale</span><Link to="/contact">Toutes les informations de contact <ArrowUpRight size={15} /></Link><WhatsApp /></div></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} Pro Neptune Logistics. Tous droits réservés.</span><a className="footer-credit" href="https://chillandbuild.com" target="_blank" rel="noopener noreferrer"><span>Made by</span><img src="/chill-and-build-logo.png" alt="Chill & Build" /></a><div className="footer-legal-links"><Link to="/mentions-legales">Mentions légales</Link><Link to="/confidentialite">Confidentialité</Link></div></div></footer>;
}
export function CallToAction({ image = photos.port }: { image?: string }) { return <section className="cta-section cta-immersive"><img className="cta-bg" src={image} alt="" aria-hidden="true" loading="lazy" /><div className="cta-shade" aria-hidden="true" /><div className="container cta-inner" data-reveal><div><span className="eyebrow light">PARLONS DE VOTRE PROJET</span><h2>Un besoin de transport<br />ou d’expédition ?</h2><p>Présentez-nous votre projet. Ensemble, trouvons<br className="desktop-break" /> la solution adaptée à vos besoins.</p></div><div className="cta-buttons"><Link to="/contact" hash="devis" className="button button-white">Demander un devis <ArrowUpRight size={18} /></Link><WhatsApp /></div></div></section>; }

type HeroVariant = 'services' | 'network' | 'about' | 'contact';
/** Immersive introduction for secondary pages: one shared structure, a distinct composition per page. */
export function PageHero({ variant, eyebrow, title, text, image, imageAlt, position, aside, children }: { variant: HeroVariant; eyebrow: string; title: ReactNode; text: string; image: string; imageAlt: string; position?: string; aside?: ReactNode; children?: ReactNode }) {
    return <section className={`page-hero page-hero-${variant}`}>
        <div className="page-hero-media"><img src={image} alt={imageAlt} fetchPriority="high" style={position ? { objectPosition: position } : undefined} /><span className="photo-note">Visuel illustratif</span></div>
        <div className="page-hero-shade" aria-hidden="true" />
        <div className="container page-hero-inner">
            <div className="page-hero-copy">
                <nav className="breadcrumbs" aria-label="Fil d’Ariane"><Link to="/">Accueil</Link><span aria-hidden="true">/</span><span aria-current="page">{eyebrow}</span></nav>
                <span className="eyebrow">{eyebrow}</span>
                <h1>{title}</h1>
                <p>{text}</p>
                {children}
            </div>
            {aside && <div className="page-hero-aside">{aside}</div>}
        </div>
    </section>;
}

/** Progressive reveal: content is visible without JS; once hydrated, marked blocks fade in as they enter the viewport. */
export function RevealController() {
    const location = useLocation();
    useEffect(() => {
        const root = document.documentElement;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
        // Blocks already on screen at hydration stay visible: no flash of hidden content.
        document.querySelectorAll('[data-reveal]').forEach(el => { if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add('is-visible'); });
        root.classList.add('js-reveal');
        const observer = new IntersectionObserver(entries => { for (const e of entries) if (e.isIntersecting) { e.target.classList.add('is-visible'); observer.unobserve(e.target); } }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
        const scan = () => document.querySelectorAll('[data-reveal]:not(.is-visible)').forEach(el => observer.observe(el));
        scan();
        const mutations = new MutationObserver(scan);
        mutations.observe(document.getElementById('main') ?? document.body, { childList: true, subtree: true });
        return () => { observer.disconnect(); mutations.disconnect(); };
    }, [location.pathname]);
    return null;
}
/** Sober banner kept for legal pages, which need no immersive treatment. */
export function PageBanner({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) { return <section className="page-banner"><div className="container"><nav className="breadcrumbs" aria-label="Fil d’Ariane"><Link to="/">Accueil</Link><span aria-hidden="true">/</span><span aria-current="page">{eyebrow}</span></nav><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{text}</p></div><span className="banner-orbit" aria-hidden="true" /></section>; }
