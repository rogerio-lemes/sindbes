import { Metadata } from 'next'
import Link from 'next/link'
import Breadcrumbs from '@/components/Breadcrumbs'
import TangaraVideos from '@/components/parceiros/TangaraVideos'
import {
  Waves, Sun, Users, Baby, BadgeCheck, CreditCard, Phone, MapPin, MessageCircle,
  Trees, Droplets, Puzzle, Tent, UtensilsCrossed, Music, Trophy, Clock, Calendar,
  ArrowRight, Globe, Sparkles, type LucideIcon,
} from 'lucide-react'

const CAMINHO = '/associados/clube-tangara'

const CONSULTORES = [
  { display: '(34) 98807-0382', whatsapp: '5534988070382' },
  { display: '(34) 99960-0146', whatsapp: '5534999600146' },
]

const MENSAGEM = 'Olá! Sou associado do Sindibes e quero saber como entrar no Tangará Park Club com a condição especial.'

const DESTAQUES: { titulo: string; texto: string; icon: LucideIcon }[] = [
  { titulo: 'Piscinas e toboáguas', texto: 'Diversão garantida para curtir o calor com toda a família.', icon: Waves },
  { titulo: 'Lazer completo', texto: 'Estrutura de clube para aproveitar os fins de semana e as férias.', icon: Sun },
  { titulo: 'Para a família toda', texto: 'Plano Familiar com os filhos até 18 anos incluídos.', icon: Users },
  { titulo: 'Também para sua equipe', texto: 'A condição vale para associados do Sindibes e seus colaboradores.', icon: BadgeCheck },
]

export const metadata: Metadata = {
  title: { absolute: 'Tangará Park Club com Desconto para Associados | Sindibes' },
  description:
    'Associados do Sindibes e colaboradores têm o Plano Familiar do Tangará Park Club em Uberlândia por R$ 103,90 ao mês, com filhos até 18 anos.',
  alternates: { canonical: CAMINHO },
  openGraph: {
    title: 'Tangará Park Club com condição especial para associados do Sindibes',
    description: 'Plano Familiar por R$ 103,90/mês, com filhos até 18 anos. Piscina de ondas, toboáguas e lazer completo em Uberlândia.',
    url: CAMINHO,
    // Prévia do link (WhatsApp/Facebook): arte gerada por material/gerar-og-tangara.js
    images: [{ url: 'https://sindibes.com.br/images/og/clube-tangara.jpg', width: 1200, height: 630, alt: 'Verão no Tangará Park Club: Plano Familiar por R$ 103,90/mês, exclusivo para associados do Sindibes' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tangará Park Club com condição especial para associados do Sindibes',
    images: ['https://sindibes.com.br/images/og/clube-tangara.jpg'],
  },
}

const JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'Offer',
  name: 'Plano Familiar Tangará Park Club para associados Sindibes',
  price: '103.90',
  priceCurrency: 'BRL',
  eligibleCustomerType: 'Associados do Sindibes e colaboradores',
  url: 'https://sindibes.com.br' + CAMINHO,
  offeredBy: { '@type': 'Organization', name: 'Sindibes - Sindicato da Beleza' },
  itemOffered: {
    '@type': 'SportsActivityLocation',
    name: 'Tangará Park Club',
    url: 'https://clubetangara.com.br/',
    address: { '@type': 'PostalAddress', streetAddress: 'Rua das Perobas, 1000', addressLocality: 'Uberlândia', addressRegion: 'MG', addressCountry: 'BR' },
    openingHours: ['Tu-Fr 07:00-17:30', 'Sa-Su 07:00-18:00'],
  },
}

const wa = (numero: string) => `https://wa.me/${numero}?text=${encodeURIComponent(MENSAGEM)}`

export default function ClubeTangaraPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: 'Associados', href: '/associados' }, { label: 'Clube Tangará' }]} />

      {/* Abertura */}
      <section className="relative isolate overflow-hidden text-white">
        <video
          src="/videos/tangara/hero.mp4"
          autoPlay muted loop playsInline preload="auto" aria-hidden="true" poster="/videos/tangara/hero.jpg"
          className="absolute inset-0 -z-20 w-full h-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-black/65" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-primary-dark/50 via-transparent to-secondary/50" />
        <div className="absolute -z-10 -top-24 -right-24 w-96 h-96 rounded-full bg-white/15 blur-3xl" />
        <div className="absolute -z-10 -bottom-32 -left-20 w-96 h-96 rounded-full bg-yellow-300/25 blur-3xl" />
        <div className="relative z-10 max-w-[1000px] mx-auto px-4 pt-14 pb-24 text-center">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest bg-white/15 border border-white/25 px-4 py-1.5 rounded-full">
            <Sparkles className="w-4 h-4" /> Benefício exclusivo para associados
          </span>
          <h1 className="text-3xl md:text-5xl font-bold mt-5 leading-tight">
            Você conhece o novo <span className="text-yellow-200">Tangará Park Club</span>?
          </h1>
          <p className="text-white/90 mt-5 max-w-2xl mx-auto md:text-lg leading-relaxed">
            O verão está chegando! Piscinas, toboáguas, lazer e muita diversão para curtir com a família.
            Associados do Sindibes e seus colaboradores entram no clube com condição especial.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center mt-8">
            <a href={wa(CONSULTORES[0].whatsapp)} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center justify-center gap-2 bg-white text-primary font-bold px-8 py-4 rounded-xl ring-2 ring-white shadow-[0_8px_30px_rgba(255,255,255,0.35)] hover:bg-primary hover:text-white hover:ring-primary hover:-translate-y-1 hover:scale-[1.03] hover:shadow-[0_14px_40px_rgba(46,158,141,0.65)] transition-all duration-300">
              <MessageCircle className="w-5 h-5 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110" /> Quero aproveitar
            </a>
            <a href="https://clubetangara.com.br/" target="_blank" rel="noopener noreferrer" className="group inline-flex items-center justify-center gap-2 bg-white/15 backdrop-blur-md border-2 border-white/80 text-white font-bold px-8 py-4 rounded-xl shadow-lg hover:bg-white hover:text-secondary hover:border-white hover:-translate-y-1 hover:scale-[1.03] hover:shadow-[0_14px_40px_rgba(110,90,151,0.6)] transition-all duration-300">
              <Globe className="w-5 h-5 transition-transform duration-500 group-hover:rotate-180" /> Conhecer o clube
            </a>
          </div>
        </div>
      </section>

      {/* Preço */}
      <div className="relative z-10 max-w-[760px] mx-auto px-4 -mt-14">
        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 grid sm:grid-cols-2 overflow-hidden">
          <div className="p-7 text-center sm:border-r border-gray-100">
            <p className="text-xs font-bold uppercase tracking-widest text-secondary">Plano Familiar</p>
            <p className="mt-2 text-text">
              <span className="text-lg font-semibold align-top">R$</span>
              <span className="text-5xl font-bold text-primary">103,90</span>
              <span className="text-gray-500">/mês</span>
            </p>
            <p className="text-sm text-gray-500 mt-2 flex items-center justify-center gap-1.5">
              <Baby className="w-4 h-4 text-primary" /> Filhos até 18 anos inclusos
            </p>
          </div>
          <div className="p-7 text-center bg-bg-alt">
            <p className="text-xs font-bold uppercase tracking-widest text-secondary">Carteirinha</p>
            <p className="mt-2 text-text">
              <span className="text-lg font-semibold align-top">R$</span>
              <span className="text-5xl font-bold text-secondary">27,50</span>
            </p>
            <p className="text-sm text-gray-500 mt-2 flex items-center justify-center gap-1.5">
              <CreditCard className="w-4 h-4 text-secondary" /> Valor por carteirinha
            </p>
          </div>
        </div>
      </div>

      {/* Destaques */}
      <section className="max-w-[1100px] mx-auto px-4 pt-16 pb-14">
        <h2 className="text-2xl md:text-4xl font-bold text-center bicolor-title mb-10">
          Diversão e lazer <span>com desconto</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {DESTAQUES.map(({ titulo, texto, icon: Icon }, i) => (
            <div key={titulo} className="group relative isolate overflow-hidden bg-white rounded-2xl border border-gray-100 shadow-sm p-6 hover:-translate-y-2 hover:shadow-2xl hover:border-transparent transition-all duration-500">
              {/* Fundo escuro que sobe ao passar o mouse */}
              <div className={`absolute inset-0 -z-10 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out bg-gradient-to-br ${i % 2 ? 'from-secondary-dark to-primary-dark' : 'from-primary-dark to-secondary-dark'}`} />
              <Icon className="absolute -right-6 -bottom-6 w-28 h-28 -z-10 text-white/0 group-hover:text-white/10 transition-colors duration-500" />
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 transition-all duration-500 group-hover:scale-110 group-hover:-rotate-6 group-hover:bg-white/15 group-hover:text-white ${i % 2 ? 'bg-secondary/10 text-secondary' : 'bg-primary/10 text-primary'}`}>
                <Icon className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-text group-hover:text-white transition-colors duration-500">{titulo}</h3>
              <p className="text-sm text-gray-500 mt-2 leading-relaxed group-hover:text-white/80 transition-colors duration-500">{texto}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Números do clube */}
      <section className="px-4 pb-14">
        <div className="max-w-[1100px] mx-auto rounded-3xl bg-gradient-to-r from-primary-dark to-secondary text-white grid grid-cols-2 md:grid-cols-4 divide-white/15 md:divide-x">
          {[
            { n: '160 mil m²', t: 'de área de clube' },
            { n: '60 mil m²', t: 'de mata preservada' },
            { n: '8', t: 'piscinas' },
            { n: '46 anos', t: 'de história' },
          ].map(x => (
            <div key={x.t} className="text-center py-7 px-3">
              <p className="text-2xl md:text-3xl font-bold">{x.n}</p>
              <p className="text-xs md:text-sm text-white/80 mt-1">{x.t}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Vídeos do clube */}
      <section className="max-w-[1100px] mx-auto px-4 pb-16">
        <h2 className="text-2xl md:text-4xl font-bold text-center bicolor-title mb-3">
          Conheça o <span>Tangará Park Club</span>
        </h2>
        <p className="text-center text-gray-500 mb-8">Veja um pouco do que espera por você e sua família.</p>
        <TangaraVideos />
      </section>

      {/* Estrutura */}
      <section className="max-w-[1100px] mx-auto px-4 pb-16">
        <div className="text-center mb-10">
          <span className="text-xs font-semibold uppercase tracking-widest text-secondary">O Clube da Família</span>
          <h2 className="text-2xl md:text-4xl font-bold mt-2 bicolor-title">Estrutura do <span>Tangará</span></h2>
        </div>
        <div className="grid md:grid-cols-3 gap-5">
          <div className="group relative isolate overflow-hidden md:col-span-2 md:row-span-2 rounded-3xl p-8 text-white bg-primary-dark shadow-lg flex flex-col justify-end min-h-[320px]">
            <div className="absolute inset-0 -z-20 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" style={{ backgroundImage: 'url(/videos/tangara/mar-de-minas.jpg)' }} />
            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/80 via-black/35 to-sky-500/10" />
            <Waves className="w-10 h-10 mb-4" />
            <h3 className="text-2xl md:text-3xl font-bold">Mar de Minas</h3>
            <p className="text-white/90 mt-2 max-w-md leading-relaxed">
              A maior piscina de ondas de Minas Gerais, com praia de areia para aproveitar o sol como se estivesse no litoral.
            </p>
          </div>
          {[
            { t: 'Toboáguas e parque aquático', d: 'Descidas e piscinas para todas as idades.', icon: Droplets },
            { t: 'Espaço Kids', d: 'Área pensada para a diversão das crianças.', icon: Puzzle },
            { t: 'Bangalôs', d: 'Na piscina de ondas, com hidromassagem e frigobar, para até 9 pessoas.', icon: Tent },
            { t: 'Mata e alamedas', d: 'Natureza preservada para caminhar e descansar.', icon: Trees },
            { t: 'Gastronomia', d: 'Restaurante aos domingos, lanchonete, açaí na piscina e feijoada no último domingo do mês.', icon: UtensilsCrossed },
            { t: 'Música e torneios', d: 'Música ao vivo nos fins de semana e torneios esportivos de verão.', icon: Music },
          ].map(({ t, d, icon: Icon }, i) => (
            <div key={t} className={`bg-white rounded-2xl border border-gray-100 shadow-sm p-6 hover:-translate-y-1 hover:shadow-xl transition-all ${i === 5 ? 'md:col-span-3' : ''}`}>
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-3 ${i % 2 ? 'bg-secondary/10 text-secondary' : 'bg-primary/10 text-primary'}`}>
                <Icon className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-text">{t}</h3>
              <p className="text-sm text-gray-500 mt-1.5 leading-relaxed">{d}</p>
            </div>
          ))}
        </div>

        {/* Horário e endereço */}
        <div className="grid sm:grid-cols-3 gap-4 mt-6">
          <div className="flex gap-3 bg-bg-alt rounded-2xl p-5">
            <Clock className="w-5 h-5 text-primary shrink-0 mt-0.5" />
            <div className="text-sm text-gray-600"><p className="font-semibold text-text">Terça a sexta</p>7h às 17h30</div>
          </div>
          <div className="flex gap-3 bg-bg-alt rounded-2xl p-5">
            <Calendar className="w-5 h-5 text-primary shrink-0 mt-0.5" />
            <div className="text-sm text-gray-600"><p className="font-semibold text-text">Sábado, domingo e feriado</p>7h às 18h</div>
          </div>
          <div className="flex gap-3 bg-bg-alt rounded-2xl p-5">
            <MapPin className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
            <div className="text-sm text-gray-600"><p className="font-semibold text-text">Endereço do clube</p>Rua das Perobas, 1000, Uberlândia/MG</div>
          </div>
        </div>
        <p className="text-xs text-gray-400 text-center mt-3 flex items-center justify-center gap-1.5">
          <Trophy className="w-3.5 h-3.5" /> Informações do site oficial do clube. Confira a agenda em clubetangara.com.br.
        </p>
      </section>

      {/* Como aproveitar */}
      <section className="bg-bg-alt py-16 px-4">
        <div className="max-w-[1000px] mx-auto grid md:grid-cols-2 gap-8 items-start">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-secondary">Como aproveitar</span>
            <h2 className="text-2xl md:text-3xl font-bold mt-2 bicolor-title">
              Fale com nossos <span>consultores</span>
            </h2>
            <ol className="mt-6 space-y-4">
              {[
                'Chame um dos consultores no WhatsApp e informe que é associado do Sindibes.',
                'Receba as orientações para se tornar sócio do Tangará com a condição especial.',
                'Faça a carteirinha e aproveite o clube com a família.',
              ].map((t, i) => (
                <li key={t} className="flex gap-3">
                  <span className="w-8 h-8 rounded-full gradient-primary text-white text-sm font-bold flex items-center justify-center shrink-0">{i + 1}</span>
                  <p className="text-gray-600 leading-relaxed pt-1">{t}</p>
                </li>
              ))}
            </ol>
            <p className="text-sm text-gray-500 mt-6">
              Ainda não é associado?{' '}
              <Link href="/faca-parte/associado" className="text-primary font-semibold hover:underline">Associe-se ao Sindibes</Link>{' '}
              e tenha acesso a este e a outros benefícios.
            </p>
          </div>

          <div className="bg-white rounded-3xl shadow-lg border border-gray-100 p-7 space-y-3">
            {CONSULTORES.map(c => (
              <a key={c.whatsapp} href={wa(c.whatsapp)} target="_blank" rel="noopener noreferrer"
                className="group flex items-center gap-3 bg-green-500 text-white font-bold px-5 py-4 rounded-2xl shadow-lg shadow-green-500/30 hover:bg-green-600 hover:-translate-y-1 hover:shadow-xl hover:shadow-green-500/50 transition-all duration-300">
                <MessageCircle className="w-5 h-5 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110" />
                <span className="flex-1">{c.display}</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
              </a>
            ))}
            <a href={`tel:+${CONSULTORES[0].whatsapp}`} className="group flex items-center gap-3 border-2 border-primary/30 bg-white text-text font-bold px-5 py-4 rounded-2xl shadow-sm hover:bg-primary hover:border-primary hover:text-white hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/30 transition-all duration-300">
              <Phone className="w-5 h-5 text-primary transition-all duration-300 group-hover:text-white group-hover:rotate-12" /> Ligar para o consultor
            </a>
            <div className="flex items-start gap-3 pt-3 text-sm text-gray-600">
              <MapPin className="w-5 h-5 text-secondary shrink-0" />
              <span>Av. Sacramento, 1472, Bairro Martins, Uberlândia/MG</span>
            </div>
          </div>
        </div>
      </section>

      <p className="text-center text-xs text-gray-400 py-8 px-4">
        Valores informados pelo clube e sujeitos a alteração. Confirme as condições com os consultores.
      </p>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />
    </>
  )
}
