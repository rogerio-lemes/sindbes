import { Metadata } from 'next'
import Link from 'next/link'
import Breadcrumbs from '@/components/Breadcrumbs'
import {
  Waves, Sun, Users, Baby, BadgeCheck, CreditCard, Phone, MapPin, MessageCircle,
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
}

const wa = (numero: string) => `https://wa.me/${numero}?text=${encodeURIComponent(MENSAGEM)}`

export default function ClubeTangaraPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: 'Associados', href: '/associados' }, { label: 'Clube Tangará' }]} />

      {/* Abertura */}
      <section className="relative isolate overflow-hidden text-white">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-sky-500 via-primary to-secondary" />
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
            <a href={wa(CONSULTORES[0].whatsapp)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 bg-white text-primary font-semibold px-7 py-3.5 rounded-xl shadow-lg hover:bg-accent transition">
              <MessageCircle className="w-4 h-4" /> Quero aproveitar
            </a>
            <a href="https://clubetangara.com.br/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 bg-white/10 border border-white/40 text-white font-semibold px-7 py-3.5 rounded-xl hover:bg-white/20 transition">
              <Globe className="w-4 h-4" /> Conhecer o clube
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
            <div key={titulo} className="group bg-white rounded-2xl border border-gray-100 shadow-sm p-6 hover:-translate-y-1 hover:shadow-xl transition-all">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 ${i % 2 ? 'bg-secondary/10 text-secondary' : 'bg-primary/10 text-primary'}`}>
                <Icon className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-text">{titulo}</h3>
              <p className="text-sm text-gray-500 mt-2 leading-relaxed">{texto}</p>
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
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 max-w-[900px] mx-auto">
          {[1, 2, 3].map(n => (
            <video
              key={n}
              src={`/videos/tangara/tangara-${n}.mp4`}
              controls
              playsInline
              preload="metadata"
              className="w-full aspect-[9/16] object-cover rounded-2xl shadow-lg bg-black"
            />
          ))}
        </div>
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
                className="flex items-center gap-3 bg-green-500 hover:bg-green-600 text-white font-semibold px-5 py-4 rounded-2xl transition">
                <MessageCircle className="w-5 h-5" />
                <span className="flex-1">{c.display}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            ))}
            <a href={`tel:+${CONSULTORES[0].whatsapp}`} className="flex items-center gap-3 border border-gray-200 hover:border-primary text-text font-semibold px-5 py-4 rounded-2xl transition">
              <Phone className="w-5 h-5 text-primary" /> Ligar para o consultor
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
    </>
  )
}
