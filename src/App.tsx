import { useEffect, useState, type CSSProperties, type FormEvent } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react'
import {
  ArrowRight, Boxes, Check, ChevronDown, ClipboardCheck, Forklift, Mail, MapPin, Menu,
  MessageCircle, Plus, ShieldCheck, Truck, Users, X,
} from 'lucide-react'
import { BackgroundMedia } from '@/components/ui/bg-media'
import { Counter, GlowCard, Marquee, Reveal, WordsIn } from '@/components/anim'
import type { Icone, Site } from '@/sites/types'

const ICONES: Record<Icone, typeof Truck> = {
  caminhao: Truck, empilhadeira: Forklift, prancheta: ClipboardCheck, pessoas: Users, caixas: Boxes, mais: Plus,
}

function saudacao() {
  const h = Number(new Intl.DateTimeFormat('pt-BR', { hour: 'numeric', hour12: false, timeZone: 'America/Sao_Paulo' }).format(new Date()))
  return h >= 5 && h < 12 ? 'Bom dia' : h >= 12 && h < 18 ? 'Boa tarde' : 'Boa noite'
}

function linkPessoa(site: Site, c: { nome: string; whatsapp?: string }) {
  const primeiro = c.nome.split(' ')[0]
  return `https://wa.me/${c.whatsapp}?text=${encodeURIComponent(`${saudacao()}, ${primeiro}! Vim pelo site do ${site.sigla} e gostaria de falar com você.`)}`
}

function linkContato(site: Site, msg: string, numero?: string) {
  const n = numero ?? site.whatsapp
  if (n) return `https://wa.me/${n}?text=${encodeURIComponent(msg)}`
  return `mailto:${site.email}?subject=${encodeURIComponent(msg)}`
}

function Titulo({ selo, titulo, texto, centro = true }: { selo: string; titulo: string; texto?: string; centro?: boolean }) {
  return (
    <Reveal className={centro ? 'mx-auto mb-14 max-w-2xl text-center' : 'mb-8'}>
      <span className="text-xs font-bold tracking-[.16em] text-[var(--primaria)] uppercase">{selo}</span>
      <h2 className="mt-3 text-3xl font-extrabold text-neutral-900 md:text-4xl">{titulo}</h2>
      {texto && <p className="mt-4 text-neutral-500">{texto}</p>}
    </Reveal>
  )
}

export default function App({ site }: { site: Site }) {
  const [menu, setMenu] = useState(false)
  const [rolou, setRolou] = useState(false)
  const { scrollYProgress } = useScroll()
  const barra = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  const canal = site.whatsapp ? 'WhatsApp' : 'E-mail'
  const proposta = linkContato(site, `${saudacao()}! Vim pelo site do ${site.sigla} e gostaria de solicitar uma proposta.`)

  useEffect(() => {
    const f = () => setRolou(window.scrollY > 40)
    f(); window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])

  const estilo = {
    '--primaria': site.cores.primaria, '--escura': site.cores.escura,
    '--destaque': site.cores.destaque, '--escuro': site.cores.escuro,
  } as CSSProperties

  const nav = [
    ['#servicos', 'Serviços'], ['#regiao', 'Região'],
    ...(site.contatos.length ? [['#diretoria', 'Diretoria']] : []),
    ['#vagas', 'Vagas'], ['#faq', 'Dúvidas'],
  ]

  const enviarCadastro = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const msg = `${saudacao()}! Quero me cadastrar pelo site do ${site.sigla}.\nNome: ${f.get('nome')}\nTelefone: ${f.get('tel')}\nCidade: ${f.get('cidade')}\nFunção: ${f.get('funcao')}`
    window.open(site.whatsapp ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(msg)}` : `mailto:${site.email}?subject=${encodeURIComponent('Cadastro de trabalhador - site')}&body=${encodeURIComponent(msg)}`, '_blank')
  }

  return (
    <div style={estilo}>
      <motion.div style={{ scaleX: barra }} className="fixed inset-x-0 top-0 z-[60] h-1 origin-left bg-[var(--destaque)]" />

      {/* HEADER */}
      <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${rolou ? 'bg-white/90 shadow-sm backdrop-blur-md' : 'bg-transparent'}`}>
        <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-4 px-5">
          <a href="#topo" className="flex items-center gap-3">
            {site.logo && <img src="./icone.png" alt="" className="h-9 w-auto" />}
            <div className="leading-tight">
              <b className={`font-display text-lg font-black tracking-wide ${rolou ? 'text-neutral-900' : 'text-white'}`}>{site.sigla}</b>
              <small className={`block text-[10px] font-semibold tracking-[.14em] uppercase ${rolou ? 'text-[var(--primaria)]' : 'text-[var(--destaque)]'}`}>{site.slogan}</small>
            </div>
          </a>
          <nav className="hidden gap-7 md:flex">
            {nav.map(([h, t]) => (
              <a key={h} href={h} className={`text-sm font-semibold tracking-wide uppercase transition hover:text-[var(--destaque)] ${rolou ? 'text-neutral-600' : 'text-white/85'}`}>{t}</a>
            ))}
          </nav>
          <a href={proposta} target="_blank" className="hidden items-center gap-2 rounded-full bg-[var(--primaria)] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--escura)] md:inline-flex">
            Solicitar proposta <ArrowRight size={16} />
          </a>
          <button aria-label="Menu" onClick={() => setMenu(!menu)} className={`md:hidden ${rolou ? 'text-neutral-900' : 'text-white'}`}>{menu ? <X /> : <Menu />}</button>
        </div>
        <AnimatePresence>
          {menu && (
            <motion.nav initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden bg-white md:hidden">
              <div className="flex flex-col gap-4 p-5">
                {nav.map(([h, t]) => <a key={h} href={h} onClick={() => setMenu(false)} className="font-semibold text-neutral-700">{t}</a>)}
                <a href={proposta} target="_blank" className="rounded-full bg-[var(--primaria)] px-5 py-3 text-center font-semibold text-white">Solicitar proposta</a>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      <main id="topo">
        {/* HERO com BgMedia */}
        <BackgroundMedia type="video" src={site.hero.video} poster={site.hero.poster} variant="brand" className="min-h-[100svh] bg-[var(--escuro)]">
          <div className="mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-center px-5 pt-28 pb-20 text-white">
            <motion.span initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-bold tracking-[.14em] uppercase backdrop-blur">
              <ShieldCheck size={14} className="text-[var(--destaque)]" /> {site.hero.selo}
            </motion.span>
            <WordsIn text={site.hero.titulo} highlight={site.hero.destaque} className="max-w-3xl text-4xl leading-[1.05] font-black md:text-6xl" />
            <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }} className="mt-6 max-w-xl text-lg text-white/80">{site.hero.texto}</motion.p>
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.85 }} className="mt-9 flex flex-wrap gap-3">
              <a href={proposta} target="_blank" className="group inline-flex items-center gap-2 rounded-full bg-[var(--primaria)] px-7 py-3.5 font-semibold text-white shadow-lg shadow-black/30 transition hover:bg-[var(--escura)]">
                Solicitar proposta <ArrowRight size={18} className="transition group-hover:translate-x-1" />
              </a>
              <a href="#servicos" className="inline-flex items-center gap-2 rounded-full border border-white/40 px-7 py-3.5 font-semibold transition hover:bg-white hover:text-neutral-900">Ver serviços</a>
            </motion.div>
            <div className="mt-14 grid max-w-2xl grid-cols-3 gap-6 border-t border-white/15 pt-8">
              {site.hero.marcos.map((m, i) => (
                <motion.div key={m.titulo} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 + i * 0.12 }}>
                  <b className="font-display block text-base leading-tight font-extrabold sm:text-xl md:text-2xl">{m.titulo}</b>
                  <span className="mt-1 block text-[10px] font-semibold tracking-[.1em] text-white/60 uppercase sm:text-[11px]">{m.sub}</span>
                </motion.div>
              ))}
            </div>
          </div>
          <a href="#faixa" aria-label="Rolar" className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-white/70 md:block">
            <motion.span className="block" animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.8 }}><ChevronDown /></motion.span>
          </a>
        </BackgroundMedia>

        {/* FAIXA */}
        <div id="faixa" className="bg-[var(--escuro)] py-5 text-sm font-semibold tracking-[.12em] text-white/85 uppercase">
          <Marquee items={site.faixa.map((t) => <span key={t}>{t}</span>)} />
        </div>

        {/* SERVIÇOS */}
        <section id="servicos" className="py-24">
          <div className="mx-auto max-w-6xl px-5">
            <Titulo selo="Soluções operacionais" titulo="Serviços em movimentação de mercadorias" texto="Equipes organizadas pelo sindicato para a sua operação, do dia de pico ao contrato contínuo." />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {site.servicos.map((s, i) => {
                const I = ICONES[s.icone]
                return (
                  <Reveal key={s.titulo} delay={i * 0.08}>
                    <GlowCard className="h-full">
                      {s.foto && (
                        <div className="h-40 overflow-hidden">
                          <img src={s.foto} alt="" loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                        </div>
                      )}
                      <div className="p-7">
                      <div className="mb-5 grid h-12 w-12 place-items-center rounded-xl bg-[var(--primaria)]/10 text-[var(--primaria)] transition duration-300 group-hover:scale-110 group-hover:bg-[var(--primaria)] group-hover:text-white"><I size={24} /></div>
                      <h3 className="mb-2 text-lg font-bold text-neutral-900">{s.titulo}</h3>
                      <p className="text-sm leading-relaxed text-neutral-500">{s.texto}</p>
                      </div>
                    </GlowCard>
                  </Reveal>
                )
              })}
            </div>
          </div>
        </section>

        {/* NÚMEROS (só aparece com dados reais) */}
        {site.numeros && site.numeros.length > 0 && (
          <section className="bg-[var(--primaria)] py-16 text-white">
            <div className="mx-auto grid max-w-6xl gap-8 px-5 text-center sm:grid-cols-2 lg:grid-cols-4">
              {site.numeros.map((n) => (
                <Reveal key={n.legenda}>
                  <b className="font-display block text-5xl font-black"><Counter to={n.valor} prefix={n.prefixo} suffix={n.sufixo} /></b>
                  <span className="mt-2 block text-sm text-white/75">{n.legenda}</span>
                </Reveal>
              ))}
            </div>
          </section>
        )}

        {/* REGIÃO */}
        <section id="regiao" className="bg-neutral-50 py-24">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-2">
            <div>
              <Titulo selo="Onde atuamos" titulo={site.regiao.titulo} centro={false} />
              <Reveal delay={0.1}>
                <p className="mb-8 text-neutral-500">{site.regiao.texto}</p>
                <a href={proposta} target="_blank" className="inline-flex items-center gap-2 rounded-full bg-[var(--primaria)] px-6 py-3 font-semibold text-white transition hover:bg-[var(--escura)]">Atender minha empresa <ArrowRight size={18} /></a>
              </Reveal>
            </div>
            <div className="relative grid gap-4">
              <div className="absolute top-6 bottom-6 left-[27px] w-0.5 bg-[var(--primaria)]/20" />
              {site.regiao.lugares.map((l, i) => (
                <Reveal key={l.nome} delay={i * 0.12}>
                  <div className="relative flex items-start gap-4 rounded-2xl border border-black/5 bg-white p-5 shadow-sm">
                    <span className="relative grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[var(--primaria)] text-white">
                      <span className="absolute inset-0 animate-ping rounded-full bg-[var(--primaria)] opacity-20" />
                      <MapPin size={16} />
                    </span>
                    <div><b className="text-neutral-900">{l.nome}</b><span className="block text-sm text-neutral-500">{l.detalhe}</span></div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* POR QUE */}
        <section className="py-24">
          <div className="mx-auto max-w-6xl px-5">
            <Titulo selo="Por que o sindicato" titulo="Menos burocracia para a sua empresa" />
            <div className="grid gap-5 md:grid-cols-3">
              {site.porque.map((p, i) => (
                <Reveal key={p.titulo} delay={i * 0.1}>
                  <div className="h-full rounded-2xl bg-[var(--escuro)] p-8 text-white transition duration-300 hover:-translate-y-1">
                    <span className="font-display text-5xl font-black text-white/10">0{i + 1}</span>
                    <h3 className="mt-2 mb-2 text-lg font-bold text-[var(--destaque)]">{p.titulo}</h3>
                    <p className="text-sm leading-relaxed text-white/70">{p.texto}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* DIRETORIA */}
        {site.contatos.length > 0 && (
          <section id="diretoria" className="bg-neutral-50 py-24">
            <div className="mx-auto max-w-6xl px-5">
              <Titulo selo="Governança & atendimento direto" titulo="Fale com a diretoria" texto={`Contatos oficiais do ${site.sigla}.`} />
              <div className={`mx-auto grid gap-5 ${site.contatos.length === 2 ? 'max-w-3xl md:grid-cols-2' : 'md:grid-cols-3'}`}>
                {site.contatos.map((c, i) => (
                  <Reveal key={c.nome} delay={i * 0.08}>
                    <GlowCard className="flex h-full flex-col p-7">
                      <span className="block text-[11px] font-bold tracking-[.14em] text-[var(--primaria)] uppercase">{c.setor}</span>
                      <b className="mt-2 block text-lg text-neutral-900">{c.nome}</b>
                      {c.descricao ? <p className="mt-2 mb-6 flex-1 text-sm text-neutral-500">{c.descricao}</p> : <div className="mb-6 flex-1" />}
                      {c.whatsapp && (
                        <a href={linkPessoa(site, c)} target="_blank" className="flex items-center justify-center gap-2 rounded-xl border border-black/10 py-3 text-sm font-semibold transition hover:border-[var(--primaria)] hover:bg-[var(--primaria)] hover:text-white">
                          <MessageCircle size={16} /> {c.telefone}
                        </a>
                      )}
                    </GlowCard>
                  </Reveal>
                ))}
              </div>
              {site.consultor && (
                <Reveal delay={0.2}>
                  <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[var(--primaria)]/20 bg-[var(--primaria)]/5 p-7 sm:flex-row sm:items-center">
                    <div>
                      <span className="text-[11px] font-bold tracking-[.14em] text-[var(--primaria)] uppercase">{site.consultor.setor}</span>
                      <b className="mt-1 block text-lg text-neutral-900">{site.consultor.nome} — {site.consultor.telefone}</b>
                      <span className="text-sm text-neutral-500">{site.consultor.descricao}</span>
                    </div>
                    <a href={proposta} target="_blank" className="inline-flex items-center gap-2 rounded-full bg-[var(--primaria)] px-6 py-3 font-semibold text-white transition hover:bg-[var(--escura)]">Solicitar proposta <ArrowRight size={18} /></a>
                  </div>
                </Reveal>
              )}
            </div>
          </section>
        )}

        {/* VAGAS */}
        <section id="vagas" className="py-24">
          <div className="mx-auto grid max-w-6xl items-start gap-12 px-5 md:grid-cols-2">
            <div>
              <Titulo selo="Oportunidades" titulo={site.vagas.titulo} texto={site.vagas.texto} centro={false} />
              <ul className="grid gap-3">
                {site.vagas.beneficios.map((b, i) => (
                  <Reveal key={b} delay={i * 0.07}>
                    <li className="flex items-start gap-3"><span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[var(--primaria)] text-white"><Check size={14} /></span>{b}</li>
                  </Reveal>
                ))}
              </ul>
            </div>
            <Reveal delay={0.15}>
              <form onSubmit={enviarCadastro} className="grid gap-4 rounded-2xl border border-black/10 bg-white p-7 shadow-xl shadow-black/5">
                <h3 className="text-xl font-bold">Cadastro rápido</h3>
                <p className="-mt-2 text-sm text-neutral-500">Enviamos direto pro sindicato via {canal}.</p>
                {[['nome', 'Nome completo', 'text'], ['tel', 'Telefone com DDD', 'tel'], ['cidade', 'Cidade', 'text']].map(([n, l, t]) => (
                  <label key={n} className="grid gap-1.5 text-sm font-semibold">{l}
                    <input name={n} type={t} required className="rounded-xl border border-neutral-300 px-4 py-3 font-normal outline-none focus:border-transparent focus:ring-2 focus:ring-[var(--primaria)]" />
                  </label>
                ))}
                <label className="grid gap-1.5 text-sm font-semibold">Função de interesse
                  <select name="funcao" className="rounded-xl border border-neutral-300 px-4 py-3 font-normal outline-none focus:ring-2 focus:ring-[var(--primaria)]">
                    {site.vagas.funcoes.map((f) => <option key={f}>{f}</option>)}
                  </select>
                </label>
                <button className="mt-2 rounded-xl bg-[var(--primaria)] py-3.5 font-semibold text-white transition hover:bg-[var(--escura)]">Enviar cadastro</button>
              </form>
            </Reveal>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="bg-neutral-50 py-24">
          <div className="mx-auto max-w-3xl px-5">
            <Titulo selo="Dúvidas" titulo="Perguntas frequentes" />
            <div className="grid gap-3">
              {site.faq.map((f, i) => <Faq key={f.p} p={f.p} r={f.r} delay={i * 0.06} />)}
            </div>
          </div>
        </section>

        {/* CTA FINAL */}
        <section className="relative overflow-hidden bg-[var(--primaria)] py-24 text-center text-white">
          <motion.div aria-hidden className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-white/10" animate={{ scale: [1, 1.15, 1] }} transition={{ repeat: Infinity, duration: 8 }} />
          <motion.div aria-hidden className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-black/10" animate={{ scale: [1.1, 1, 1.1] }} transition={{ repeat: Infinity, duration: 9 }} />
          <Reveal className="relative mx-auto max-w-2xl px-5">
            <h2 className="text-3xl font-black md:text-5xl">Pronto pra montar a equipe da sua operação?</h2>
            <p className="mx-auto mt-4 mb-9 max-w-lg text-white/80">Mande sua demanda que o {site.sigla} retorna com a proposta.</p>
            <a href={proposta} target="_blank" className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 font-semibold text-[var(--primaria)] transition hover:scale-105">
              {site.whatsapp ? <MessageCircle size={18} /> : <Mail size={18} />} Solicitar proposta por {canal}
            </a>
          </Reveal>
        </section>
      </main>

      {/* RODAPÉ */}
      <footer className="bg-neutral-950 pt-16 pb-8 text-sm text-neutral-400">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            {site.logo ? <img src={site.logo} alt={`Logo ${site.sigla}`} className="mb-4 h-24 rounded-xl bg-white p-2" /> : <b className="font-display mb-3 block text-2xl font-black text-white">{site.sigla}</b>}
            <p className="max-w-sm">{site.nomeCompleto}. Trabalho regido pela Lei Federal nº 12.023/2009.</p>
          </div>
          <div>
            <h4 className="font-display mb-4 font-bold text-white">Navegação</h4>
            <ul className="grid gap-2">{nav.map(([h, t]) => <li key={h}><a href={h} className="hover:text-[var(--destaque)]">{t}</a></li>)}</ul>
          </div>
          <div>
            <h4 className="font-display mb-4 font-bold text-white">Contato</h4>
            <ul className="grid gap-2">
              {[...site.contatos, ...(site.consultor ? [site.consultor] : [])].map((c) => c.whatsapp && (
                <li key={c.nome}><a href={linkPessoa(site, c)} target="_blank" className="hover:text-[var(--destaque)]">{c.setor}: {c.telefone}</a></li>
              ))}
              {site.email && <li><a href={`mailto:${site.email}`} className="hover:text-[var(--destaque)]">{site.email}</a></li>}
              {site.cnpj && <li>CNPJ {site.cnpj}</li>}
              <li>{site.cidadeSede}</li>
            </ul>
          </div>
        </div>
        <div className="mx-auto mt-12 max-w-6xl border-t border-white/10 px-5 pt-6 text-center text-xs">© {site.ano} {site.sigla} · Todos os direitos reservados</div>
      </footer>

      {/* BOTÃO FLUTUANTE */}
      <motion.a
        href={proposta} target="_blank" aria-label={`Falar por ${canal}`}
        initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1.5, type: 'spring' }}
        className="fixed right-5 bottom-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-[var(--primaria)] text-white shadow-xl"
      >
        <span className="absolute inset-0 animate-ping rounded-full bg-[var(--primaria)] opacity-25" />
        {site.whatsapp ? <MessageCircle /> : <Mail />}
      </motion.a>
    </div>
  )
}

function Faq({ p, r, delay }: { p: string; r: string; delay: number }) {
  const [aberto, setAberto] = useState(false)
  return (
    <Reveal delay={delay}>
      <div className="overflow-hidden rounded-2xl border border-black/5 bg-white">
        <button onClick={() => setAberto(!aberto)} className="flex w-full items-center justify-between gap-4 p-5 text-left font-semibold text-neutral-900">
          {p}
          <motion.span animate={{ rotate: aberto ? 45 : 0 }} className="text-[var(--primaria)]"><Plus /></motion.span>
        </button>
        <AnimatePresence initial={false}>
          {aberto && (
            <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} transition={{ duration: 0.3 }}>
              <p className="px-5 pb-5 text-neutral-500">{r}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Reveal>
  )
}
