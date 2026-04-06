/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { ReactNode } from 'react';
import { Instagram, MessageCircle, MapPin, Scissors, UserCheck, ArrowRight, Star, Quote } from 'lucide-react';
import { motion } from 'motion/react';

const WHATSAPP_LINK = "https://api.whatsapp.com/send/?phone=5519988874148";

const portfolioImages = [
  "https://i.imgur.com/ClplqZB.jpeg",
  "https://i.imgur.com/KEqBSjL.jpeg",
  "https://i.imgur.com/9BTntZu.jpeg",
  "https://i.imgur.com/vg4Bwkf.jpeg",
  "https://i.imgur.com/P6dIr1q.png",
  "https://i.imgur.com/dWjOryp.png",
  "https://i.imgur.com/T6oODUF.png"
];

const FadeIn = ({ children, delay = 0, y = 20 }: { children: ReactNode, delay?: number, y?: number, key?: React.Key }) => (
  <motion.div
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.8, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
  >
    {children}
  </motion.div>
);

export default function App() {
  return (
    <div className="min-h-screen flex flex-col selection:bg-whatsapp/20 bg-grain">
      {/* Header */}
      <header className="py-4 px-6 flex justify-between items-center sticky top-0 bg-santiago-bg/90 backdrop-blur-md z-50 border-b santiago-border">
        <div className="flex items-center gap-8">
          <h1 className="text-xl font-bold tracking-[0.3em] font-display">SANTIAGO</h1>
          <nav className="hidden md:flex items-center gap-6">
            {[
              { name: 'Início', href: '#inicio' },
              { name: 'Sobre', href: '#sobre' },
              { name: 'Visagismo', href: '#visagismo' },
              { name: 'Portfólio', href: '#portfolio' },
            ].map((link) => (
              <a 
                key={link.href}
                href={link.href}
                className="text-[10px] uppercase tracking-widest font-medium opacity-50 hover:opacity-100 transition-opacity"
              >
                {link.name}
              </a>
            ))}
          </nav>
        </div>
        <a 
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[10px] uppercase tracking-widest font-bold bg-whatsapp text-white px-5 py-2.5 rounded-full shadow-lg shadow-whatsapp/20 hover:scale-105 active:scale-95 transition-all"
        >
          Agendar
        </a>
      </header>

      <main className="flex-grow">
        {/* Hero Section */}
        <section id="inicio" className="px-6 pt-8 pb-12 relative overflow-hidden">
          <div className="absolute top-10 -right-10 md:top-20 md:-right-20 opacity-[0.03] select-none pointer-events-none">
            <span className="text-[12rem] md:text-[20rem] font-display font-bold leading-none">S</span>
          </div>
          
          <div className="max-w-3xl mx-auto">
            <FadeIn>
              <div className="flex items-center gap-2 mb-6">
                <div className="h-px w-12 bg-santiago-text/20"></div>
                <span className="text-[10px] uppercase tracking-[0.3em] font-semibold text-santiago-text/60">Cambuí, Campinas</span>
              </div>
              <h2 className="text-4xl md:text-6xl font-serif leading-[1.1] mb-8 tracking-tight">
                A Arte da Barbearia: <br />
                <span className="italic font-normal opacity-70">Especialista em corte com tesoura</span> <br />
                <span className="text-stroke text-5xl md:text-7xl">& Visagismo</span>
              </h2>
              
              <div className="mt-8 relative z-20">
                <a 
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 bg-whatsapp px-8 py-4 rounded-full text-white font-bold shadow-lg shadow-whatsapp/20 hover:scale-105 active:scale-95 transition-all"
                >
                  <MessageCircle size={20} />
                  <span>Agendar Horário</span>
                </a>
              </div>
            </FadeIn>
            
            <FadeIn delay={0.2}>
              <div className="relative group mt-12 md:mt-20">
                <div className="absolute -inset-2 md:-inset-4 bg-santiago-text/5 rounded-[2rem] scale-95 group-hover:scale-100 transition-transform duration-700"></div>
                <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/5] md:aspect-video">
                  <img 
                    src="https://i.imgur.com/Y7Q2mBY.jpeg" 
                    alt="Santiago - Expert em Barbearia" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </FadeIn>
          </div>
        </section>

        {/* Bloco de Autoridade */}
        <section id="sobre" className="px-6 py-16 bg-santiago-text text-santiago-bg relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
            <div className="grid grid-cols-6 h-full">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="border-r border-santiago-bg/20 h-full"></div>
              ))}
            </div>
          </div>

          <div className="max-w-2xl mx-auto relative z-10">
            <FadeIn>
              <Quote className="mb-8 opacity-20" size={48} />
              <div className="space-y-8 text-xl md:text-2xl font-light leading-relaxed font-serif italic">
                <p>
                  "O corte de cabelo não é apenas estética, é uma extensão da sua identidade. No Cambuí, resgato a essência da barbearia clássica com uma abordagem contemporânea."
                </p>
              </div>
              
              <div className="mt-12 flex flex-col md:flex-row gap-12 border-t border-santiago-bg/10 pt-12">
                <div className="flex-1">
                  <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold mb-4 opacity-50">Técnica Exclusiva</h4>
                  <p className="text-sm leading-relaxed opacity-80">
                    Corte 100% na tesoura. Sem máquinas, sem pressa. Apenas o domínio da técnica para um caimento natural e duradouro.
                  </p>
                </div>
                <div className="flex-1">
                  <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold mb-4 opacity-50">Localização</h4>
                  <p className="text-sm leading-relaxed opacity-80">
                    Um refúgio de sofisticação no coração do Cambuí, Campinas. Atendimento personalizado e reservado.
                  </p>
                </div>
              </div>

              <div className="mt-16">
                <a 
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-4 bg-whatsapp px-8 py-5 rounded-full text-white font-bold shadow-xl hover:shadow-whatsapp/20 transition-all"
                >
                  <MessageCircle size={20} />
                  <span>Agendar Horário</span>
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </FadeIn>
          </div>
        </section>

        {/* Seção Visagismo - Bento Layout */}
        <section id="visagismo" className="px-6 py-16">
          <div className="max-w-4xl mx-auto">
            <FadeIn>
              <div className="text-center mb-16">
                <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-santiago-text/40 mb-4 block">Consultoria de Imagem</span>
                <h3 className="text-3xl md:text-5xl font-serif tracking-tight mb-12">Visagismo Masculino</h3>
                
                <div className="max-w-3xl mx-auto mb-16 px-4">
                  <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 md:border-8 border-white">
                    <img 
                      src="https://i.imgur.com/wqyY1ut.png" 
                      alt="Consultoria de Visagismo - Santiago" 
                      className="w-full h-auto block"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>
              </div>
            </FadeIn>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <FadeIn delay={0.1} y={40}>
                <div className="h-full p-8 border santiago-border rounded-3xl bg-white/40 flex flex-col justify-between">
                  <div>
                    <UserCheck className="mb-6 opacity-30" size={32} />
                    <h4 className="text-xl font-bold mb-4 font-display">Análise Facial</h4>
                    <p className="text-sm text-santiago-text/60 leading-relaxed">
                      Estudo detalhado das proporções e formas do seu rosto para encontrar o equilíbrio perfeito.
                    </p>
                  </div>
                </div>
              </FadeIn>

              <FadeIn delay={0.2} y={40}>
                <div className="h-full p-8 bg-santiago-text text-santiago-bg rounded-3xl flex flex-col justify-between">
                  <div>
                    <Star className="mb-6 opacity-30" size={32} />
                    <h4 className="text-xl font-bold mb-4 font-display">Identidade</h4>
                    <p className="text-sm opacity-70 leading-relaxed">
                      Sua imagem deve comunicar seus objetivos. Alinhamos seu visual com sua carreira e estilo de vida.
                    </p>
                  </div>
                </div>
              </FadeIn>

              <FadeIn delay={0.3} y={40}>
                <div className="h-full p-8 border santiago-border rounded-3xl bg-white/40 flex flex-col justify-between">
                  <div>
                    <Scissors className="mb-6 opacity-30" size={32} />
                    <h4 className="text-xl font-bold mb-4 font-display">Execução</h4>
                    <p className="text-sm text-santiago-text/60 leading-relaxed">
                      A tradução técnica da consultoria em um corte preciso, executado exclusivamente com tesoura.
                    </p>
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </section>

        {/* Portfólio - Gallery Style */}
        <section id="portfolio" className="py-16 bg-white/20">
          <div className="px-6 max-w-4xl mx-auto mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-santiago-text/40 mb-2 block">Galeria</span>
              <h3 className="text-3xl md:text-5xl font-serif tracking-tight">Portfólio</h3>
            </div>
            <div className="flex flex-col gap-4">
              <p className="text-sm text-santiago-text/50 max-w-xs">
                A excelência do corte na tesoura em diferentes estilos e texturas.
              </p>
              <a 
                href="https://www.instagram.com/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-[10px] uppercase tracking-widest font-bold flex items-center gap-2 hover:gap-4 transition-all text-santiago-text/60"
              >
                <span>Ver mais no Instagram</span>
                <Instagram size={14} />
              </a>
            </div>
          </div>
          
          <div className="flex overflow-x-auto snap-x snap-mandatory santiago-scrollbar gap-6 px-6 md:px-[calc(50vw-448px)] pb-8">
            {portfolioImages.map((src, index) => (
              <motion.div 
                key={index} 
                whileHover={{ y: -10 }}
                className="flex-shrink-0 w-[75vw] md:w-72 aspect-[3/4] snap-center rounded-2xl overflow-hidden shadow-xl border-4 border-white"
              >
                <img 
                  src={src} 
                  alt={`Trabalho Santiago ${index + 1}`} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
              </motion.div>
            ))}
          </div>
          
          <div className="mt-20 px-6 flex justify-center">
            <a 
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center gap-4"
            >
              <div className="w-20 h-20 bg-whatsapp rounded-full flex items-center justify-center text-white shadow-2xl group-hover:scale-110 transition-transform">
                <MessageCircle size={32} />
              </div>
              <span className="text-[10px] uppercase tracking-[0.5em] font-bold">Agendar Agora</span>
            </a>
          </div>
        </section>

        {/* Testemunhos - New Section */}
        <section id="clientes" className="px-6 py-16 bg-santiago-text text-santiago-bg overflow-hidden relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.02] select-none pointer-events-none">
            <Quote size={600} />
          </div>
          
          <div className="max-w-4xl mx-auto relative z-10">
            <FadeIn>
              <div className="text-center mb-16">
                <span className="text-[10px] uppercase tracking-[0.4em] font-bold opacity-40 mb-4 block">Reconhecimento</span>
                <h3 className="text-3xl md:text-5xl font-serif tracking-tight">O que dizem nossos clientes</h3>
              </div>
            </FadeIn>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {[
                { name: "Ricardo M.", text: "O melhor corte na tesoura que já recebi. A consultoria de visagismo mudou minha percepção sobre meu próprio estilo." },
                { name: "André S.", text: "Atendimento impecável no Cambuí. O ambiente é reservado e a técnica do Santiago é de outro nível." }
              ].map((testimonial, i) => (
                <div key={i}>
                  <FadeIn delay={i * 0.1}>
                    <div className="space-y-4">
                      <div className="flex gap-1 text-whatsapp">
                        {[...Array(5)].map((_, i) => <Star key={i} size={12} fill="currentColor" />)}
                      </div>
                      <p className="text-lg font-serif italic opacity-80 leading-relaxed">
                        "{testimonial.text}"
                      </p>
                      <p className="text-[10px] uppercase tracking-widest font-bold opacity-40">— {testimonial.name}</p>
                    </div>
                  </FadeIn>
                </div>
              ))}
            </div>
          </div>
        </section>

      </main>

      {/* Rodapé */}
      <footer className="bg-santiago-text text-santiago-bg px-6 py-12 border-t border-white/5">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-20">
            <div>
              <h2 className="text-3xl font-bold tracking-[0.3em] font-display mb-8">SANTIAGO</h2>
              <p className="text-sm opacity-50 leading-relaxed max-w-xs">
                Especialista em visagismo masculino e cortes 100% na tesoura. Onde a tradição encontra a precisão.
              </p>
              <div className="mt-8">
                <a 
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 bg-whatsapp px-6 py-3 rounded-full text-white font-bold shadow-lg shadow-whatsapp/20 hover:scale-105 active:scale-95 transition-all"
                >
                  <MessageCircle size={18} />
                  <span>Agendar Horário</span>
                </a>
              </div>
            </div>
            
            <div className="space-y-10">
              <div>
                <h5 className="text-[10px] uppercase tracking-[0.2em] font-bold mb-4 opacity-30">Onde estamos</h5>
                <div className="flex items-start gap-4">
                  <MapPin size={20} className="opacity-40 mt-1" />
                  <address className="not-italic text-lg font-serif">
                    Rua Dr. Emílio Ribas 599, <br />
                    Cambuí - Campinas/SP
                  </address>
                </div>
              </div>
              
              <div>
                <h5 className="text-[10px] uppercase tracking-[0.2em] font-bold mb-4 opacity-30">Siga-nos</h5>
                <a 
                  href="https://www.instagram.com/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 group"
                >
                  <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-santiago-text transition-all">
                    <Instagram size={18} />
                  </div>
                  <span className="text-lg font-serif italic">@santiago.barbearia</span>
                </a>
              </div>
            </div>
          </div>
          
          <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-[10px] uppercase tracking-widest opacity-30">
              &copy; {new Date().getFullYear()} Santiago. Todos os direitos reservados.
            </p>
            <div className="flex gap-8 text-[10px] uppercase tracking-widest opacity-30">
              <span>Privacidade</span>
              <span>Termos</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
