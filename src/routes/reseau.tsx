import { createFileRoute } from '@tanstack/react-router';
import { Building2, MapPin, Globe2 } from 'lucide-react';
import { PageHero, CallToAction } from '@/components/pnl/layout';
import { Network, International } from '@/components/pnl/network';
import { photos, relays, destinations, pageHead } from '@/lib/site';
export const Route = createFileRoute('/reseau')({ head: () => pageHead('Notre réseau', 'L’agence principale PNL au Maristes à Dakar, les douze localités de points relais communiquées et les destinations internationales citées.'), component: NetworkPage });

function NetworkPage() {
    return <>
        <PageHero variant="network" eyebrow="Notre réseau" title={<>Proches de vous.<br />Ouverts sur le monde.</>} text="Un ancrage au Sénégal et une dimension internationale pour accompagner vos projets d’expédition." image={photos.containers} imageAlt="Vue aérienne d’un terminal à conteneurs — visuel illustratif"
            aside={<dl className="hero-tiers">
                <div><dt><Building2 size={19} /> Agence principale</dt><dd><strong>1</strong>Maristes, Dakar</dd></div>
                <div><dt><MapPin size={19} /> Points relais communiqués*</dt><dd><strong>{relays.length}</strong>localités au Sénégal</dd></div>
                <div><dt><Globe2 size={19} /> Destinations citées</dt><dd><strong>{destinations.length}</strong>zones internationales</dd></div>
            </dl>}>
            <p className="hero-footnote">* Les points relais ne sont pas des agences PNL ; implantations et modalités à confirmer.</p>
        </PageHero>
        <section className="section network-section"><div className="container"><Network /></div></section>
        <International />
        <CallToAction />
    </>;
}
