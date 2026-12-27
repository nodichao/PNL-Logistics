import { createFileRoute } from '@tanstack/react-router';
import { MapPin, MessageCircle, Mail, Phone, FileText } from 'lucide-react';
import { PageHero, WhatsApp } from '@/components/pnl/layout';
import { QuoteForm } from '@/components/pnl/quote-form';
import { company, photos, pageHead } from '@/lib/site';
export const Route = createFileRoute('/contact')({ validateSearch: (s: Record<string, unknown>): { prestation?: string } => typeof s['prestation'] === 'string' ? { prestation: s['prestation'] } : {}, head: () => pageHead('Contact & demande de devis', 'Contactez Pro Neptune Logistics au Maristes, Dakar, et préparez votre demande de devis de transport ou de logistique.'), component: ContactPage });

function ContactPage() {
    const { prestation } = Route.useSearch();
    return <>
        <PageHero variant="contact" eyebrow="Contact" title={<>Parlons de votre<br />prochain départ.</>} text="Un besoin de transport, d’expédition ou de logistique ? Présentez-nous votre projet." image={photos.dakar} imageAlt="Vue panoramique de Dakar — visuel illustratif" position="center 70%">
            <div className="hero-quick">
                <span><MapPin size={16} /> {company.location}</span>
                <span><MessageCircle size={16} /> WhatsApp {company.whatsappDisplay}</span>
                <a href="#devis"><FileText size={16} /> Préparer une demande de devis</a>
            </div>
        </PageHero>
        <section className="section contact-section"><div className="container contact-grid">
            <aside className="contact-info" data-reveal>
                <span className="eyebrow">À VOTRE ÉCOUTE</span><h2>Un interlocuteur.<br />Des solutions.</h2><p>Notre équipe est à votre disposition pour étudier les solutions adaptées à votre besoin.</p>
                <div className="contact-item"><MapPin /><div><h3>Agence principale</h3><p>{company.location}</p><small>L’adresse précise sera communiquée par PNL.</small></div></div>
                <div className="contact-item"><Phone /><div><h3>Téléphone</h3><p>{company.phone || '+221 XX XXX XX XX'}</p><small>Numéro officiel à renseigner</small></div></div>
                <div className="contact-item"><Mail /><div><h3>E-mail professionnel</h3><p>{company.email || 'À renseigner'}</p></div></div>
                <div className="contact-whatsapp"><MessageCircle /><h3>Échangeons sur WhatsApp</h3><p>{company.whatsappDisplay}</p><WhatsApp /></div>
            </aside>
            <QuoteForm key={prestation ?? 'none'} initialService={prestation ?? ''} />
        </div></section>
    </>;
}
