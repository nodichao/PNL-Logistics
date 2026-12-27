import { createFileRoute, Link } from '@tanstack/react-router';
import { ShieldCheck, Users, Globe2, ArrowUpRight } from 'lucide-react';
import { PageHero, CallToAction } from '@/components/pnl/layout';
import { Introduction, Fleet } from '@/components/pnl/home';
import { services, photos, pageHead } from '@/lib/site';
export const Route = createFileRoute('/a-propos')({ head: () => pageHead('À propos de PNL', 'Pro Neptune Logistics, partenaire des particuliers et des professionnels pour le transport, la messagerie et la logistique au Sénégal et à l’international.'), component: AboutPage });

const values = [
    { icon: ShieldCheck, title: 'Un service adapté', text: 'Étudier chaque besoin pour proposer des moyens de transport et des prestations cohérents avec votre projet.' },
    { icon: Users, title: 'La proximité', text: 'Une agence principale au Maristes, à Dakar, et des localités communiquées comme points relais au Sénégal.' },
    { icon: Globe2, title: 'L’ouverture', text: 'Accompagner les besoins nationaux et étudier les projets internationaux par voie aérienne et routière.' },
];

function AboutPage() {
    return <>
        <PageHero variant="about" eyebrow="À propos" title={<>Connecter les destinations.<br />Faciliter vos expéditions.</>} text="Pro Neptune Logistics, une entreprise de transport, de messagerie et de logistique au service de vos besoins." image={photos.warehouse} imageAlt="Opératrice logistique sur un chariot élévateur dans un entrepôt — visuel illustratif" position="72% center"
            aside={<div className="about-card"><span className="eyebrow light">NOTRE ENGAGEMENT</span><p>Accompagner les particuliers et les professionnels, de Dakar aux localités du Sénégal et au-delà des frontières.</p><Link to="/services" className="text-link light">Nos six expertises <ArrowUpRight size={16} /></Link></div>} />
        <Introduction image={photos.team} inset={photos.dakar} tone="light" />
        <section className="section vision-section"><div className="container vision-grid">
            <div className="vision-head" data-reveal><span className="eyebrow">NOTRE VISION</span><h2>Plus qu’un transport.<br />Un accompagnement.</h2><p className="section-description">Notre ambition : proposer des solutions adaptées à la diversité des besoins d’acheminement des particuliers et des professionnels.</p><div className="activity-line">{services.map(s => <Link key={s.id} to="/services" hash={s.id}>{s.title}</Link>)}</div></div>
            <div className="values-list">{values.map((v, i) => <article key={v.title} data-reveal><span className="value-num">0{i + 1}</span><span className="value-icon"><v.icon size={22} /></span><div><h3>{v.title}</h3><p>{v.text}</p></div></article>)}</div>
        </div></section>
        <Fleet />
        <CallToAction image={photos.containers} />
    </>;
}
