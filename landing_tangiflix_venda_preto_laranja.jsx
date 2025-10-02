import { useState } from "react";
import {
  Play,
  Sparkles,
  Heart,
  BookOpenCheck,
  Users,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Star,
  Quote,
  Lock,
  CreditCard,
  BookOpen,
  MonitorSmartphone,
  MessageCircleHeart,
} from "lucide-react";

// Landing page focada em VENDAS para a Tangiflix
// Estilo acolhedor (nurturing), reflexivo, com imagens de famílias estudando a Bíblia e discipulado 1:1
// Paleta: preto (#0B0B0B) com acentos laranja (#FF6A00) e laranja claro (#FFA149)

export default function TangiflixSales() {
  const [email, setEmail] = useState("");

  return (
    <div className="min-h-screen bg-[#0B0B0B] text-white selection:bg-[#FF6A00]/30 selection:text-white">
      <Navbar />
      <Hero email={email} setEmail={setEmail} />
      <TrustBar />
      <Benefits />
      <HowItWorks />
      <ImageShowcase />
      <LibraryPreview />
      <Pricing />
      <Guarantee />
      <FAQ />
      <CTA />
      <Footer />
    </div>
  );
}

function Navbar() {
  return (
    <header className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-black/60 bg-black/40 border-b border-white/10">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-[#FF6A00] to-[#FFA149] grid place-items-center shadow-[0_0_40px_-10px_rgba(255,106,0,0.8)]">
            <Play className="h-5 w-5" />
          </div>
          <span className="font-semibold tracking-wide text-lg">Tangiflix</span>
        </div>
        <nav className="hidden md:flex items-center gap-6 text-sm text-white/80">
          <a href="#beneficios" className="hover:text-white transition">Benefícios</a>
          <a href="#como-funciona" className="hover:text-white transition">Como funciona</a>
          <a href="#planos" className="hover:text-white transition">Planos</a>
          <a href="#faq" className="hover:text-white transition">FAQ</a>
        </nav>
        <div className="flex items-center gap-3">
          <a href="#planos" className="hidden md:inline-flex px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10">Entrar</a>
          <a href="#cta" className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#FF6A00] hover:bg-[#FF7B1F] text-black font-semibold shadow-[0_10px_30px_-10px_rgba(255,106,0,0.7)]">
            Assine agora <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </header>
  );
}

function Hero({ email, setEmail }: { email: string; setEmail: (v: string) => void }) {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(75%_40%_at_50%_0%,rgba(255,106,0,0.25),rgba(0,0,0,0))]" />
      <div className="max-w-6xl mx-auto px-4 py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <span className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#FFA149] bg-white/5 border border-white/10 rounded-full px-3 py-1 mb-4">
            <Sparkles className="h-3 w-3"/> Streaming de Cultos no Lar
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
            Leve a Palavra para o centro do lar com a <span className="bg-gradient-to-r from-[#FF6A00] to-[#FFA149] bg-clip-text text-transparent">Tangiflix</span>.
          </h1>
          <p className="mt-4 text-white/80 md:text-lg">
            Guias práticos, vídeos e roteiros prontos para culto familiar, devocional de casal e discipulado 1:1. Acolhedor, cristocêntrico e simples de aplicar – mesmo em dias corridos.
          </p>
          <div className="mt-6 flex items-center gap-4 text-white/60 text-sm">
            <div className="flex items-center gap-2"><ShieldCheck className="h-4 w-4"/> Conteúdo seguro</div>
            <div className="flex items-center gap-2"><Users className="h-4 w-4"/> Comunidade de apoio</div>
            <div className="flex items-center gap-2"><Heart className="h-4 w-4"/> Foco na família</div>
          </div>

          <form onSubmit={(e)=>e.preventDefault()} className="mt-8 flex flex-col sm:flex-row items-stretch gap-3">
            <input
              type="email"
              value={email}
              onChange={(e)=>setEmail(e.target.value)}
              placeholder="Seu e-mail para receber 1 guia grátis"
              className="flex-1 rounded-xl bg-white/5 border border-white/10 px-4 py-3 outline-none focus:ring-2 focus:ring-[#FF6A00]/60"
            />
            <button className="rounded-xl px-6 py-3 bg-[#FF6A00] hover:bg-[#FF7B1F] text-black font-semibold shadow-[0_10px_30px_-10px_rgba(255,106,0,0.7)]">
              Quero experimentar
            </button>
          </form>
        </div>

        {/* Imagem destaque família */}
        <div className="relative">
          <div className="absolute -inset-1 rounded-3xl bg-gradient-to-br from-[#FF6A00]/40 to-transparent blur-2xl" />
          <div className="relative rounded-3xl border border-white/10 bg-gradient-to-b from-white/5 to-black/30 p-6 shadow-2xl">
            <div className="aspect-video overflow-hidden rounded-2xl border border-white/10 bg-black/50">
              {/* Trocar por imagem real */}
              <img
                src="/images/family-bible-study.jpg"
                alt="Família estudando a Bíblia na sala, ambiente acolhedor"
                className="h-full w-full object-cover object-center"
              />
            </div>
            <h3 className="mt-4 text-lg font-semibold">Famílias que florescem na Palavra</h3>
            <p className="text-white/70 text-sm">Momentos simples, conversas profundas e frutos visíveis.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function TrustBar() {
  return (
    <section className="py-6 border-t border-b border-white/10 bg-white/5">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6 text-center text-white/80 text-sm">
        <div className="flex items-center justify-center gap-2"><Star className="h-4 w-4 text-[#FF6A00]"/> Conteúdo cristocêntrico</div>
        <div className="flex items-center justify-center gap-2"><MonitorSmartphone className="h-4 w-4 text-[#FF6A00]"/> Acesso em todos os dispositivos</div>
        <div className="flex items-center justify-center gap-2"><Lock className="h-4 w-4 text-[#FF6A00]"/> Cancelamento fácil</div>
        <div className="flex items-center justify-center gap-2"><CreditCard className="h-4 w-4 text-[#FF6A00]"/> Pagamento seguro</div>
      </div>
    </section>
  );
}

function Benefits() {
  const items = [
    {
      icon: <BookOpenCheck className="h-6 w-6"/>,
      title: "Roteiros prontos e claros",
      text: "Você conduz com segurança: oração, leitura, perguntas e aplicação prática.",
    },
    {
      icon: <Heart className="h-6 w-6"/>,
      title: "Tom acolhedor e bíblico",
      text: "Reflexões que confrontam com amor e apontam para Cristo sem jargões.",
    },
    {
      icon: <Users className="h-6 w-6"/>,
      title: "Para família e 1:1",
      text: "Guias para culto familiar, casal e discipulado 1:1 – simples de aplicar.",
    },
  ];

  return (
    <section id="beneficios" className="py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-extrabold">Por que a Tangiflix funciona</h2>
        <p className="text-white/70 mt-2">O caminho da constância devocional fica mais leve quando alguém prepara o terreno por você.</p>
        <div className="mt-8 grid md:grid-cols-3 gap-6">
          {items.map((f, i) => (
            <div key={i} className="rounded-2xl p-6 border border-white/10 bg-white/5 hover:bg-white/10 transition">
              <div className="h-10 w-10 rounded-xl grid place-items-center bg-[#FF6A00]/15 text-[#FF6A00]">{f.icon}</div>
              <h3 className="mt-4 font-semibold text-lg">{f.title}</h3>
              <p className="mt-2 text-white/70">{f.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    {
      title: "Escolha seu plano",
      text: "Mensal ou anual com economia. Sem letras miúdas e com cancelamento fácil.",
    },
    {
      title: "Siga o roteiro",
      text: "Abra o guia da semana: tema, leitura, perguntas e cântico congregacional sugerido.",
    },
    {
      title: "Converse e ore",
      text: "Deixe todos responderem, aplique o evangelho nas atitudes e finalize em oração.",
    },
  ];

  return (
    <section id="como-funciona" className="py-16 md:py-24 border-t border-white/10 bg-gradient-to-b from-black/20 to-black/0">
      <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="text-2xl md:text-3xl font-extrabold">Como funciona</h2>
          <ul className="mt-6 space-y-4">
            {steps.map((s, i) => (
              <li key={i} className="flex items-start gap-3 text-white/80">
                <CheckCircle2 className="mt-0.5 h-5 w-5 text-[#FF6A00]"/>
                <span>
                  <strong className="text-white">{s.title}:</strong> {s.text}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-8 p-4 rounded-xl border border-white/10 bg-white/5">
            <p className="text-white/80 text-sm">
              <strong className="text-white">Nota pastoral:</strong> não buscamos perfeição, e sim fidelidade no pouco. Um passo por vez, sempre olhando para Cristo.
            </p>
          </div>
        </div>

        {/* Imagem discipulado 1:1 */}
        <div className="relative">
          <div className="absolute -inset-1 rounded-3xl bg-gradient-to-br from-[#FF6A00]/40 to-transparent blur-2xl" />
          <div className="relative rounded-3xl border border-white/10 bg-gradient-to-b from-white/5 to-black/30 p-6 shadow-2xl">
            <div className="aspect-video overflow-hidden rounded-2xl border border-white/10 bg-black/50">
              <img
                src="/images/one-on-one-bible.jpg"
                alt="Discipulado 1:1 – uma pessoa ensinando a Bíblia a outra com carinho e respeito"
                className="h-full w-full object-cover object-center"
              />
            </div>
            <h3 className="mt-4 text-lg font-semibold">Discipulado 1:1 sem complicação</h3>
            <p className="text-white/70 text-sm">Perguntas chave e aplicações que cabem na rotina.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImageShowcase() {
  return (
    <section className="py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-extrabold">Viva momentos que permanecem</h2>
        <p className="text-white/70 mt-2">Famílias e amigos reunidos na Palavra – imagens que inspiram constância.</p>
        <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { src: "/images/family-1.jpg", alt: "Pais e filhos lendo a Bíblia no sofá" },
            { src: "/images/family-2.jpg", alt: "Família orando à mesa antes do jantar" },
            { src: "/images/family-3.jpg", alt: "Crianças marcando versículos com canetas coloridas" },
            { src: "/images/one-on-one-2.jpg", alt: "Acompanhamento 1:1 com anotações" },
          ].map((img, i) => (
            <div key={i} className="overflow-hidden rounded-2xl border border-white/10 bg-black/40">
              <img src={img.src} alt={img.alt} className="h-40 w-full object-cover object-center md:h-48" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function LibraryPreview() {
  const items = [
    {
      title: "Culto Familiar – Semana 1",
      text: "Tema, leitura, perguntas e cântico congregacional.",
    },
    {
      title: "Devocional de Casal – Série 1",
      text: "Reflexões curtas com aplicação prática.",
    },
    {
      title: "Discipulado 1:1 – Fundamentos",
      text: "Perguntas que abrem o coração e apontam para Cristo.",
    },
  ];

  return (
    <section className="py-16 md:py-24 border-t border-white/10 bg-white/5">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-extrabold">Um gostinho da biblioteca</h2>
        <p className="text-white/70 mt-2">Novos conteúdos semanais, sempre com clareza e calor humano.</p>
        <div className="mt-8 grid md:grid-cols-3 gap-6">
          {items.map((item, i) => (
            <div key={i} className="rounded-2xl p-6 border border-white/10 bg-black/40 hover:border-[#FF6A00]/40 transition group">
              <div className="aspect-video rounded-xl border border-white/10 bg-black/60 grid place-items-center">
                <BookOpen className="h-8 w-8 text-[#FF6A00]"/>
              </div>
              <h3 className="mt-4 font-semibold text-lg">{item.title}</h3>
              <p className="mt-2 text-white/70 text-sm">{item.text}</p>
              <a href="#planos" className="mt-3 inline-flex items-center gap-2 text-[#FFA149] hover:text-white transition">Ver detalhes <ArrowRight className="h-4 w-4"/></a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section id="planos" className="py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-extrabold">Escolha seu plano</h2>
        <p className="text-white/70 mt-2">Comece hoje e cancele quando quiser. Plano anual com economia.</p>

        <div className="mt-10 grid md:grid-cols-3 gap-6">
          {/* Plano Gratuito */}
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-white/80 bg-white/10 rounded-full px-3 py-1">Comece já</div>
            <h3 className="mt-3 text-xl font-semibold">Plano Gratuito</h3>
            <p className="text-3xl font-extrabold mt-1">R$ 0<span className="text-base font-normal text-white/70"> / sempre</span></p>
            <ul className="mt-4 space-y-2 text-white/80">
              {[
                "2 Guias de Culto Familiar",
                "1 Devocional de Casal",
                "1 Roteiro 1:1",
                "Acesso à comunidade",
              ].map((i, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-[#FF6A00]"/>
                  <span>{i}</span>
                </li>
              ))}
            </ul>
            <a href="#cta" className="mt-6 inline-flex items-center justify-center w-full px-4 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/10">Criar conta grátis</a>
          </div>

          {/* Plano Mensal */}
          <div className="rounded-2xl border border-[#FF6A00]/40 bg-gradient-to-b from-[#FF6A00]/10 to-transparent p-6 shadow-[0_0_60px_-20px_rgba(255,106,0,0.6)]">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-black bg-[#FF6A00] rounded-full px-3 py-1">Mais popular</div>
            <h3 className="mt-3 text-xl font-semibold">Mensal</h3>
            <p className="text-3xl font-extrabold mt-1">R$ XX,90<span className="text-base font-normal text-white/70"> / mês</span></p>
            <ul className="mt-4 space-y-2 text-white/80">
              {[
                "Biblioteca completa",
                "Novos conteúdos semanais",
                "Calendários e lembretes",
                "Bônus sazonais (Páscoa, Natal, etc.)",
              ].map((i, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-[#FF6A00]"/>
                  <span>{i}</span>
                </li>
              ))}
            </ul>
            <a href="#cta" className="mt-6 inline-flex items-center justify-center w-full px-4 py-3 rounded-xl bg-[#FF6A00] hover:bg-[#FF7B1F] text-black font-semibold">Assinar mensal</a>
          </div>

          {/* Plano Anual */}
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-white/80 bg-white/10 rounded-full px-3 py-1">2 meses de economia</div>
            <h3 className="mt-3 text-xl font-semibold">Anual</h3>
            <p className="text-3xl font-extrabold mt-1">R$ XXX,00<span className="text-base font-normal text-white/70"> / ano</span></p>
            <ul className="mt-4 space-y-2 text-white/80">
              {[
                "Tudo do Mensal",
                "Economia no ano",
                "Prioridade na comunidade",
                "Acesso antecipado a séries",
              ].map((i, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-[#FF6A00]"/>
                  <span>{i}</span>
                </li>
              ))}
            </ul>
            <a href="#cta" className="mt-6 inline-flex items-center justify-center w-full px-4 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/10">Assinar anual</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Guarantee() {
  return (
    <section className="py-16 md:py-24 border-t border-white/10 bg-gradient-to-b from-black/20 to-black/0">
      <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h3 className="text-2xl md:text-3xl font-extrabold">Garantia de serenidade</h3>
          <p className="mt-2 text-white/80">Se a Tangiflix não ajudar sua família a ganhar constância, você pode cancelar com 1 clique. Sem perguntas, sem complicação.</p>
          <div className="mt-6 grid gap-4">
            <Badge text="Pagamento seguro" />
            <Badge text="Acesso imediato" />
            <Badge text="Sem contratos longos" />
          </div>
        </div>
        {/* Depoimento */}
        <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-[#FF6A00]/20 grid place-items-center"><MessageCircleHeart className="h-5 w-5 text-[#FF6A00]"/></div>
            <p className="text-sm text-white/70">Carla • mãe do Davi e da Júlia</p>
          </div>
          <blockquote className="mt-3 text-white/90">
            <Quote className="inline h-4 w-4 text-[#FFA149] mr-2"/>
            Com a Tangiflix, finalmente criamos um ritmo de culto no lar. Leve, profundo e possível.
          </blockquote>
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const faqs = [
    {
      q: "Preciso ter experiência para conduzir o culto?",
      a: "Não. Os roteiros têm passo a passo simples e linguagem clara. Você só precisa abrir a Bíblia e conduzir o tempo em família.",
    },
    {
      q: "Funciona para crianças pequenas?",
      a: "Sim. As perguntas são curtas e permitem que todos participem, cada um no seu ritmo.",
    },
    {
      q: "Posso cancelar a qualquer momento?",
      a: "Pode. O cancelamento é simples e você mantém o acesso até o fim do período contratado.",
    },
    {
      q: "Quantos conteúdos entram por mês?",
      a: "Publicamos novos guias semanalmente, além de séries sazonais e bônus.",
    },
  ];

  return (
    <section id="faq" className="py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-extrabold">Perguntas frequentes</h2>
        <div className="mt-8 grid md:grid-cols-2 gap-6">
          {faqs.map((f, i) => (
            <div key={i} className="rounded-2xl p-6 border border-white/10 bg-white/5">
              <p className="font-semibold">{f.q}</p>
              <p className="text-white/70 mt-2 text-sm leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section id="cta" className="py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4">
        <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 to-black/40 p-8 md:p-10 relative overflow-hidden">
          <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#FF6A00]/20 blur-3xl"/>
          <h3 className="text-2xl md:text-3xl font-extrabold">Comece hoje – sem complicação</h3>
          <p className="mt-2 text-white/80 max-w-2xl">Assine a Tangiflix e receba agora mesmo guias prontos para fortalecer o culto no lar e o discipulado.</p>
          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <a href="#" className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-[#FF6A00] hover:bg-[#FF7B1F] text-black font-semibold">Assinar agora</a>
            <a href="#planos" className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/10">Ver planos</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-10 border-t border-white/10 text-white/70">
      <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-3 gap-6 items-center">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-[#FF6A00] to-[#FFA149] grid place-items-center">
            <Play className="h-4 w-4" />
          </div>
          <span className="font-semibold">Tangiflix</span>
        </div>
        <p className="text-sm">Streaming cristocêntrico para nutrir famílias no caminho do Senhor – com clareza, carinho e constância.</p>
        <p className="text-sm md:text-right">© {new Date().getFullYear()} Tangiflix. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
}

function Badge({ text }: { text: string }) {
  return (
    <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-white/80 bg-white/10 rounded-full px-3 py-1 w-max">
      <Sparkles className="h-3 w-3 text-[#FFA149]"/> {text}
    </div>
  );
}
