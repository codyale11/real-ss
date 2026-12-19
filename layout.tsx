import type { Metadata } from 'next';
import { Playfair_Display, Inter } from 'next/font/google';
import './globals.css';
import 'leaflet/dist/leaflet.css';
import Navbar from '@/components/Navbar';
const pf = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair' });
const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
export const metadata: Metadata = {
  title: 'RAYNET REAL ESTATE | Propiedades de lujo en Costa Rica',
  description: 'Compra, alquila o vende casas, fincas y propiedades frente al mar en Escazú, Santa Ana, Jacó, Tamarindo y más. Sitio de demostración con datos ficticios.' };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="es" className={`${pf.variable} ${inter.variable}`}><body className="font-sans antialiased"><Navbar />{children}
  <a aria-label="WhatsApp" href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP}`} className="fixed bottom-5 right-5 z-50 rounded-full bg-carbon text-gold border border-gold px-4 py-3 text-sm">WhatsApp</a></body></html>);
}
