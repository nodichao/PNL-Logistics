import { createFileRoute } from '@tanstack/react-router';
import { PageBanner, CallToAction } from '@/components/pnl/layout';
import { Network } from '@/components/pnl/network';
import { pageHead } from '@/lib/site';
export const Route = createFileRoute('/reseau')({ head: () => pageHead('Notre réseau', 'L’agence principale PNL au Marist à Dakar, les douze localités de points relais communiquées et les destinations internationales citées.'), component: NetworkPage });
function NetworkPage() { return <><PageBanner eyebrow="Notre réseau" title="Proches de vous. Ouverts sur le monde." text="Un ancrage au Sénégal et une dimension internationale pour accompagner vos projets d’expédition."/><section className="section"><div className="container"><Network/></div></section><CallToAction/></>; }
