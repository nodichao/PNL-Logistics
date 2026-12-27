import { MapPin, Globe2, ArrowUpRight, Building2 } from 'lucide-react';
import { useState, type CSSProperties } from 'react';
import { Link } from '@tanstack/react-router';
import { relays, destinations, photos } from '@/lib/site';

const HUB = 'Maristes, Dakar';
/** Schematic, non-geographic layout: relays are spread evenly around the hub, never placed by GPS position. */
const nodes = relays.map((city, i) => {
    const angle = (-75 + i * 30) * Math.PI / 180;
    const radius = i % 2 === 0 ? 40 : 29;
    const x = 50 + Math.cos(angle) * radius; const y = 50 + Math.sin(angle) * radius;
    // Curve each link slightly so the diagram reads as routes rather than spokes.
    const cx = 50 + Math.cos(angle + 0.32) * radius * 0.55; const cy = 50 + Math.sin(angle + 0.32) * radius * 0.55;
    return { city, x, y, path: `M50 50 Q${cx.toFixed(2)} ${cy.toFixed(2)} ${x.toFixed(2)} ${y.toFixed(2)}` };
});

export function Network({ compact = false }: { compact?: boolean }) {
    const [selected, setSelected] = useState(HUB);
    const isHub = selected === HUB;
    return <div className="network-grid">
        <div className="network-stage" data-reveal>
            <div className="network-stage-head"><span className="eyebrow light">NOTRE ANCRAGE NATIONAL</span><h3>Le Sénégal.<br />Notre point de départ.</h3></div>
            <div className="network-diagram" aria-hidden="true">
                <svg viewBox="0 0 100 100" className="network-lines">
                    <circle cx="50" cy="50" r="18" className="ring" /><circle cx="50" cy="50" r="29" className="ring" /><circle cx="50" cy="50" r="40" className="ring" />
                    {nodes.map(n => <path key={n.city} d={n.path} className={n.city === selected ? 'route active' : 'route'} />)}
                </svg>
                <button tabIndex={-1} className={isHub ? 'diagram-hub active' : 'diagram-hub'} onClick={() => setSelected(HUB)}><span className="hub-core"><MapPin size={18} /></span><span className="hub-label">{HUB}</span></button>
                {nodes.map(n => <button key={n.city} tabIndex={-1} className={n.city === selected ? 'diagram-node active' : 'diagram-node'} style={{ left: `${n.x}%`, top: `${n.y}%` } as CSSProperties} onClick={() => setSelected(n.city)}><span className="node-dot" /><span className="node-label">{n.city}</span></button>)}
            </div>
            <div className="network-legend"><span><i className="legend-hub" />Agence principale</span><span><i className="legend-relay" />Point relais communiqué*</span></div>
            <p className="network-note">Schéma de principe, non géographique et sans position GPS. Les points relais ne sont pas présentés comme des agences PNL.</p>
        </div>
        <div className="network-locations" data-reveal>
            <div className="network-focus" aria-live="polite">
                <span className="focus-icon">{isHub ? <Building2 size={22} /> : <MapPin size={22} />}</span>
                <div><span>{isHub ? 'AGENCE PRINCIPALE' : 'POINT RELAIS COMMUNIQUÉ'}</span><strong>{selected}</strong><p>{isHub ? 'Dakar et sa banlieue — l’adresse précise sera communiquée par PNL.' : 'Adresse et modalités à confirmer auprès de PNL.'}</p></div>
            </div>
            <div className="network-title"><MapPin size={19} /><h3>Une présence de proximité</h3></div>
            <button className={isHub ? 'agency selected' : 'agency'} aria-pressed={isHub} onClick={() => setSelected(HUB)}><span>Agence principale</span><strong>{HUB}</strong><ArrowUpRight size={17} /></button>
            <h4>12 localités de points relais communiquées*</h4>
            <div className="relay-grid">{relays.map(city => <button key={city} aria-pressed={selected === city} className={selected === city ? 'selected' : ''} onClick={() => setSelected(city)}><span className="relay-dot" />{city}</button>)}</div>
            <p className="section-note">* Implantations et modalités à confirmer avant publication.</p>
            {compact && <Link to="/reseau" className="text-link">Voir la couverture internationale <ArrowUpRight size={16} /></Link>}
        </div>
    </div>;
}

export function International() {
    return <section className="intl-band">
        <img className="intl-bg" src={photos.air} alt="" aria-hidden="true" loading="lazy" />
        <div className="intl-shade" aria-hidden="true" />
        <div className="container intl-inner">
            <div className="intl-head" data-reveal><span className="eyebrow light">OUVERTURE INTERNATIONALE</span><h2>Des horizons plus larges.</h2><p>Des destinations citées dans la présentation des activités de PNL, par voie aérienne et routière.</p></div>
            <div className="destination-grid">{destinations.map((d, i) => <article key={d.zone} data-reveal style={{ '--delay': `${i * 90}ms` } as CSSProperties}><span className="destination-index">0{i + 1}</span><Globe2 size={26} /><h3>{d.zone}</h3><p>{d.countries}</p><span className="destination-tag">Destination citée</span></article>)}</div>
            <div className="information-note on-dark">Les destinations mentionnées ne constituent pas des lignes régulières ou des destinations garanties. La disponibilité et les modalités de chaque expédition sont à confirmer avec PNL.</div>
        </div>
    </section>;
}
