import { createFileRoute } from '@tanstack/react-router';
import { Home } from '@/components/pnl/home';
import { pageHead } from '@/lib/site';
export const Route = createFileRoute('/')({ head: () => pageHead('Transport & logistique au Sénégal', 'Pro Neptune Logistics : transport national et international, messagerie, groupage, affrètement et solutions logistiques au Sénégal.'), component: Home });
