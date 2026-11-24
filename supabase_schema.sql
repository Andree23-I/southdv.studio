-- =========================================================================
-- SOUTHDV.STUDIO - SUPABASE DATABASE SCHEMA
-- Esegui questo script nel SQL Editor di Supabase (https://app.supabase.com)
-- =========================================================================

-- 1. Tabella dei Lavori Svolti & Portfolio
CREATE TABLE IF NOT EXISTS public.projects (
  id TEXT PRIMARY KEY,
  client TEXT NOT NULL,
  category TEXT NOT NULL,
  category_badge TEXT DEFAULT 'bg-[#1c9cf0] text-white',
  image TEXT NOT NULL,
  plan TEXT NOT NULL,
  description TEXT NOT NULL,
  tags TEXT[] DEFAULT '{}',
  featured_in_home BOOLEAN DEFAULT true,
  link TEXT,
  order_index INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Se la tabella era già creata, aggiungi la colonna link:
ALTER TABLE public.projects ADD COLUMN IF NOT EXISTS link TEXT;

-- Abilita Row Level Security (RLS) e policy pubbliche in lettura/scrittura con anon key
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read projects" ON public.projects
  FOR SELECT USING (true);

CREATE POLICY "Allow all for authenticated/service" ON public.projects
  FOR ALL USING (true) WITH CHECK (true);

-- 2. Tabella Richieste Bozze & Clienti (Leads)
CREATE TABLE IF NOT EXISTS public.leads (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  business TEXT,
  email TEXT NOT NULL,
  phone TEXT,
  plan TEXT,
  date TEXT,
  status TEXT DEFAULT 'Nuovo',
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow all on leads" ON public.leads
  FOR ALL USING (true) WITH CHECK (true);

-- 3. Tabella Impostazioni & Piani Attivi
CREATE TABLE IF NOT EXISTS public.admin_settings (
  key TEXT PRIMARY KEY,
  value JSONB NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE public.admin_settings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow all on admin_settings" ON public.admin_settings
  FOR ALL USING (true) WITH CHECK (true);

-- 4. Inserimento Iniziale dei 6 Lavori Ufficiali
INSERT INTO public.projects (id, client, category, category_badge, image, plan, description, tags, featured_in_home, order_index)
VALUES
(
  'iacolareandrea',
  'iacolareandrea.eu',
  'Professionisti',
  'bg-[#1c9cf0] text-white',
  '/images/iacolareandrea_showcase.jpg',
  'Vetrina Pro (79,99€)',
  'Sito portfolio e vetrina professionale per software engineer e consulente IT. Architettura headless ultra-veloce, visualizzazione progetti e contatto diretto.',
  ARRAY['Personal Portfolio', 'Next.js', 'Ultra-Fast 0.3s'],
  true,
  0
),
(
  'fotoextracolor',
  'Foto Extracolor',
  'Local Business',
  'bg-[#1c9cf0] text-white',
  '/images/fotoextracolor_showcase.jpg',
  'Vetrina Pro (79,99€)',
  'Piattaforma digitale per laboratorio fotografico e stampe d''autore. Presentazione servizi per matrimoni ed eventi, catalogo fotolibri e contatto rapido via email.',
  ARRAY['Studio Fotografico', 'Stampa Professionale', 'Contatto Rapido'],
  true,
  1
),
(
  'osteria-del-mare',
  'Bistrot & Lounge Salerno',
  'Ristorazione',
  'bg-[#f4212e] text-white',
  '/images/demo_food_restaurant.jpg',
  'Vetrina Smart (59,99€)',
  'Esperienza culinaria moderna: menu serale dinamico tramite QR Code, prenotazione rapida e galleria fotografica ad alta fedeltà.',
  ARRAY['Menu QR Smart', 'Prenotazione Rapida', 'Mobile 0.3s'],
  true,
  2
),
(
  'studio-legale',
  'Apex Studio Legale Associato',
  'Professionisti',
  'bg-[#1c9cf0] text-white',
  '/images/hero_showcase_devices.jpg',
  'Vetrina Pro (79,99€)',
  'Sito istituzionale con prenotazione consulenze, recensioni Google certificate e posizionamento organico per il ramo civile e societario.',
  ARRAY['Form Pre-Consulenza', 'Google Maps', 'SEO Locale'],
  false,
  3
),
(
  'ceramiche-vietri',
  'Ceramiche Artistiche Vietri',
  'E-Commerce',
  'bg-[#1c9cf0] text-white',
  '/images/demo_ecommerce.jpg',
  'E-Commerce (109,99€)',
  'Store per la vendita di ceramiche artigianali della Costiera con spedizioni tracciate in tutto il mondo e pagamenti Apple Pay / carte senza commissioni.',
  ARRAY['Zero Commissioni', 'Apple Pay & Stripe', 'Gestione Magazzino'],
  false,
  4
),
(
  'clinica-dentale',
  'Clinica Dentale Dott. De Rosa',
  'Local Business',
  'bg-[#f4212e] text-white',
  '/images/hero_showcase_devices.jpg',
  'Vetrina Pro (79,99€)',
  'Piattaforma sanitaria orientata alla fiducia: recensioni Google verificate, presentazione del team medico e modulo per richiedere la prima visita.',
  ARRAY['Richiesta Prima Visita', 'Recensioni Certificate', 'Layout Medico'],
  false,
  5
)
ON CONFLICT (id) DO NOTHING;

-- =========================================================================
-- 5. Tabella Abbonamenti & Clienti Ricorrenti (Subscriptions)
-- =========================================================================
CREATE TABLE IF NOT EXISTS public.subscriptions (
  id TEXT PRIMARY KEY,
  client_name TEXT NOT NULL,
  business_name TEXT,
  email TEXT NOT NULL,
  phone TEXT,
  domain TEXT,
  plan TEXT NOT NULL,
  billing_cycle TEXT DEFAULT 'mensile',
  amount NUMERIC(10,2) DEFAULT 0,
  start_date TEXT,
  renewal_date TEXT,
  payment_method TEXT DEFAULT 'Bonifico',
  status TEXT DEFAULT 'Attivo',
  notes TEXT,
  auto_renew BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE public.subscriptions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow all on subscriptions" ON public.subscriptions
  FOR ALL USING (true) WITH CHECK (true);

