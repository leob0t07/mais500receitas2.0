import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Types for FAQ Accordion
interface FAQItem {
  question: string;
  answer: string;
}

export default function App() {
  // Section 12: Accordion state
  const [openFAQIndex, setOpenFAQIndex] = useState<number | null>(null);
  const [showDecoyModal, setShowDecoyModal] = useState(false);

  // Dynamic date state formatted as DD/MM/YYYY
  const [currentDateFormatted, setCurrentDateFormatted] = useState(() => {
    const today = new Date();
    const day = today.getDate().toString().padStart(2, "0");
    const month = (today.getMonth() + 1).toString().padStart(2, "0");
    const year = today.getFullYear();
    return `${day}/${month}/${year}`;
  });

  // Banner: Countdown timer state
  // Starts at 04h 00m 10s
  const [timeLeft, setTimeLeft] = useState({
    hours: 4,
    minutes: 0,
    seconds: 10,
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        let { hours, minutes, seconds } = prev;
        if (seconds > 0) {
          seconds--;
        } else {
          seconds = 59;
          if (minutes > 0) {
            minutes--;
          } else {
            minutes = 59;
            if (hours > 0) {
              hours--;
            } else {
              // Reset to 4 hours to keep the urgency rolling
              hours = 4;
              minutes = 0;
              seconds = 10;
            }
          }
        }
        return { hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const formatTime = (num: number) => {
    return num.toString().padStart(2, "0");
  };

  // Section 12 FAQ data exactly as written in copy
  const faqItems: FAQItem[] = [
    {
      question: "As receitas ficam gostosas de verdade?",
      answer: "Sim! Todas as receitas foram criadas balanceando a umidade exata dos substitutos do glúten e da lactose, garantindo que as massas fiquem elásticas, fofinhas e muito saborosas.",
    },
    {
      question: "Preciso comprar ingredientes difíceis?",
      answer: "Não. Todas as receitas usam ingredientes acessíveis que você encontra facilmente em mercados e feiras de bairro convencionais.",
    },
    {
      question: "Como recebo o material?",
      answer: "O envio é digital e imediato. Assim que o pagamento for aprovado, você recebe o acesso de forma instantânea em seu e-mail cadastrado e no seu WhatsApp.",
    },
    {
      question: "Não sei cozinhar, vou conseguir fazer?",
      answer: "Com certeza. O passo a passo é extremamente direto, ilustrado e explicado de maneira simples. Se você sabe ligar o forno, você sabe fazer todas as receitas perfeitamente.",
    },
    {
      question: "Sou diabético ou hipertenso, posso consumir?",
      answer: "Sim! Las receitas foram pensadas estrategicamente para pessoas com restrições severas. São 100% sem açúcar refinado, sem glúten e sem lactose.",
    },
    {
      question: "Tem alguma mensalidade?",
      answer: "Não. O pagamento é único e você terá acesso vitalício a todo o material e às futuras atualizações de graça.",
    },
  ];

  // Simulated purchase notification to improve CRO conversion feel
  const [notification, setNotification] = useState<string | null>(null);

  useEffect(() => {
    const buyers = [
      "Ana Clara acaba de adquirir o Super Combo Premium! 🎉",
      "Marcos Silva comprou as +500 Receitas com desconto! 🥖",
      "Beatriz Souza garantiu os 4 bônus de hoje! 🍰",
      "Juliana Mendes acabou de acessar o livro! 📱",
      "Ricardo Santos garantiu a garantia de 15 dias! 🛡️"
    ];

    const interval = setInterval(() => {
      const randomBuyer = buyers[Math.floor(Math.random() * buyers.length)];
      setNotification(randomBuyer);
      const timeout = setTimeout(() => {
        setNotification(null);
      }, 4000);
      return () => clearTimeout(timeout);
    }, 12000);

    return () => clearInterval(interval);
  }, []);

  const handleCTA = () => {
    const el = document.getElementById("planos-section");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleSupport = () => {
    // Open friendly support chat / alert
    alert("Iniciando chat com o suporte exclusivo da Chef Clarissa Reis. Estamos prontos para tirar todas as suas dúvidas!");
  };

  return (
    <div className="font-sans text-[#1b4d3e] bg-[#fcfaf6] relative min-h-screen selection:bg-[#f28500] selection:text-white">
      
      {/* ⏰ BANNER DE URGÊNCIA (Topo do Topo) */}
      <header id="urgencia-banner" className="bg-[#ffebeb] border-b border-[#f28500]/20 py-3.5 px-4 sticky top-0 z-50 shadow-sm transition-all duration-300">
        <div className="max-w-6xl mx-auto flex items-center justify-center text-center">
          <p className="text-xs sm:text-sm font-semibold text-[#b91c1c] flex items-center justify-center gap-1.5 leading-relaxed">
            <span className="text-base">⚠️</span> 
            <strong>ATENÇÃO:</strong> A oferta especial com os 4 bônus exclusivos expira hoje, {currentDateFormatted}.
          </p>
        </div>
      </header>

      {/* Pop-up de Venda Recente (CRO) */}
      <div className={`fixed bottom-6 left-6 z-50 bg-white border border-[#1b4d3e]/10 px-4 py-3 rounded-2xl shadow-xl flex items-center gap-3 transition-all duration-500 max-w-sm ${notification ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'}`}>
        <div className="w-10 h-10 bg-[#00a859]/10 rounded-full flex items-center justify-center text-lg">
          🟢
        </div>
        <div>
          <p className="text-xs text-gray-500 font-medium">Compra recente verificada</p>
          <p className="text-sm font-bold text-[#1b4d3e]">{notification}</p>
        </div>
      </div>

      {/* 🟢 SEÇÃO 1: DOBRA PRINCIPAL (Hero Section) */}
      <section id="hero" className="relative py-12 md:py-24 px-4 sm:px-6 overflow-hidden">
        {/* Subtle background decoration */}
        <div className="absolute top-1/4 left-0 w-72 h-72 bg-[#1b4d3e]/5 rounded-full filter blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-[#f28500]/5 rounded-full filter blur-3xl pointer-events-none"></div>

        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Texto na Esquerda */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-block">
                <span className="text-[11px] sm:text-xs uppercase tracking-[0.2em] font-extrabold text-[#1b4d3e] bg-[#1b4d3e]/5 border-l-2 border-[#f28500] px-3 py-1.5 rounded-r-lg">
                  O método passo a passo definitivo para comer bem sem gastar uma fortuna
                </span>
              </div>
              
              <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-black leading-[1.1] text-[#1b4d3e]">
                +500 Receitas Práticas <br className="hidden sm:inline" />
                <span className="text-[#f28500] relative inline-block">
                  Sem Açúcar, Sem Glúten
                  <span className="absolute left-0 bottom-1 w-full h-1 bg-[#f28500]/20 rounded"></span>
                </span> <br />
                e Sem Lactose
              </h1>

              {/* Imagem em destaque pós-headline */}
              <div className="my-6 relative rounded-2xl overflow-hidden shadow-lg border-2 border-[#1b4d3e]/10 max-w-2xl mx-auto lg:mx-0">
                <img 
                  src="/images/imagem-headline-1.jpeg" 
                  alt="Acervo de receitas saudáveis, bolos e pães" 
                  className="w-full h-auto object-cover max-h-[320px]"
                />
              </div>

              <h3 className="font-sans text-base sm:text-lg md:text-xl text-gray-700 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Prepare pães fofinhos, bolos de dar água na boca, massas cremosas e sobremesas deliciosas em versões baratas, fáceis e que dão certo de verdade... mesmo que você nunca tenha fritado um ovo na vida.
              </h3>

              {/* Badges Rápidos / Sinais de Confiança */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-md mx-auto lg:mx-0 pt-2">
                <div className="flex items-center gap-2 bg-white px-3 py-2 rounded-xl border border-[#1b4d3e]/5 shadow-sm">
                  <span className="text-[#f28500] text-lg">★</span>
                  <span className="text-xs font-semibold text-gray-700">Testado e aprovado em 100%</span>
                </div>
                <div className="flex items-center gap-2 bg-white px-3 py-2 rounded-xl border border-[#1b4d3e]/5 shadow-sm">
                  <span className="text-[#f28500] text-lg">💰</span>
                  <span className="text-xs font-semibold text-gray-700">Ingredientes simples e acessíveis</span>
                </div>
              </div>

              {/* Botão de Ação Principal */}
              <div className="pt-4 space-y-3">
                <button 
                  onClick={handleCTA}
                  className="w-full sm:w-auto px-8 py-5 text-base sm:text-lg font-bold uppercase tracking-wider text-white bg-[#00a859] hover:bg-[#00924d] rounded-2xl shadow-lg shadow-[#00a859]/30 transition-all transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer animate-pulse-slow flex items-center justify-center gap-3"
                >
                  <span>👉 QUERO AS RECEITAS AGORA</span>
                </button>
                
                {/* Texto de Apoio */}
                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-2 text-sm text-gray-600 pt-1">
                  <div className="flex text-[#f28500] tracking-tight">
                    ★★★★★
                  </div>
                  <span>Método testado e aprovado por mais de 3.500 pessoas que sofrem com restrições alimentares.</span>
                </div>

                {/* Selo de Segurança */}
                <p className="text-xs text-gray-500 font-medium pt-2 flex items-center justify-center lg:justify-start gap-1">
                  <span>🔒</span> Compra 100% segura e criptografada | <span>📱</span> Acesso imediato no seu e-mail e WhatsApp
                </p>
              </div>
            </div>

            {/* Mockup Visual na Direita */}
            <div className="lg:col-span-5 flex justify-center relative">
              <div className="absolute top-4 right-4 sm:right-12 bg-[#f28500] text-white text-[11px] font-bold px-4 py-1.5 rounded-full uppercase tracking-wider shadow-lg transform rotate-6 z-10 animate-bounce">
                Mais Vendido 🏆
              </div>

              {/* Main Stacked Mockup */}
              <div className="relative w-full max-w-sm">
                
                {/* Background Shadow Card */}
                <div className="absolute -inset-1.5 bg-gradient-to-tr from-[#1b4d3e] to-[#f28500]/30 rounded-[32px] blur opacity-25"></div>
                
                <div className="relative bg-white border-4 border-[#1b4d3e] rounded-[32px] p-6 shadow-2xl overflow-hidden flex flex-col">
                  
                  {/* Cookbook Header Representation */}
                  <div className="border-b-2 border-dashed border-[#1b4d3e]/10 pb-4 mb-4 text-center">
                    <span className="text-[9px] uppercase tracking-widest font-black text-[#f28500]">O Guia Definitivo</span>
                    <h2 className="font-serif text-2xl font-bold text-[#1b4d3e] mt-1 leading-tight">
                      +500 Receitas Saudáveis
                    </h2>
                    <p className="text-[10px] text-gray-500 italic mt-0.5">por Chef Clarissa Reis</p>
                  </div>

                  {/* Generated Chef Clarissa Picture */}
                  <div className="relative rounded-2xl overflow-hidden h-52 w-full mb-4 group shadow-md border border-gray-100">
                    <img 
                      src="/images/chef_clarissa_1784129579126.jpg" 
                      alt="Chef Clarissa Reis" 
                      className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-3 text-white">
                      <p className="text-xs font-bold font-serif">Chef Clarissa Reis</p>
                      <p className="text-[9px] opacity-90 font-sans">Especialista em Culinária Saudável e Inclusiva</p>
                    </div>
                  </div>

                  {/* Tiny floating mini placeholders showcasing variety */}
                  <div className="grid grid-cols-2 gap-2.5 mb-4">
                    <div className="relative rounded-xl overflow-hidden h-20 bg-gray-50 border border-gray-100 shadow-sm">
                      <img 
                        src="/images/bolo-cenoura.jpg" 
                        alt="Bolo de Cenoura Vulcão" 
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute bottom-1 left-1 bg-black/75 text-[8px] text-white px-1.5 py-0.5 rounded font-bold uppercase">Bolo de Cenoura</span>
                    </div>
                    <div className="relative rounded-xl overflow-hidden h-20 bg-gray-50 border border-gray-100 shadow-sm">
                      <img 
                        src="/images/pão-artesanal.jpg" 
                        alt="Pão Rústico" 
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute bottom-1 left-1 bg-black/75 text-[8px] text-white px-1.5 py-0.5 rounded font-bold uppercase">Pão Rústico</span>
                    </div>
                  </div>

                  {/* Highlights inside mockup */}
                  <div className="bg-[#fcfaf6] rounded-xl p-3 border border-[#1b4d3e]/10 text-center">
                    <p className="text-[11px] font-bold text-[#1b4d3e] uppercase tracking-wider">
                      🥗 100% Prático • Digital • Vitalício
                    </p>
                    <p className="text-[10px] text-gray-500 mt-0.5">Consulte no celular, tablet ou computador</p>
                  </div>
                  
                </div>

                {/* Aesthetic Floating Badge */}
                <div className="absolute -bottom-5 -right-4 bg-white border-2 border-[#1b4d3e] p-3 rounded-2xl shadow-lg flex items-center gap-2 transform -rotate-3 hover:rotate-0 transition-transform duration-300">
                  <span className="text-2xl">🍞</span>
                  <div className="leading-tight">
                    <p className="text-[10px] uppercase font-black tracking-widest text-[#f28500]">Pães Fofinhos</p>
                    <p className="text-[9px] text-gray-500 font-bold">Sem Glúten Seco</p>
                  </div>
                </div>

                {/* Aesthetic Second Floating Badge */}
                <div className="absolute -top-4 -left-4 bg-white border-2 border-[#1b4d3e] p-2.5 rounded-2xl shadow-lg flex items-center gap-2 transform rotate-3 hover:rotate-0 transition-transform duration-300">
                  <span className="text-xl">🧁</span>
                  <div className="leading-tight">
                    <p className="text-[10px] uppercase font-black tracking-widest text-[#00a859]">Açúcar Zero</p>
                    <p className="text-[9px] text-gray-500 font-bold">Sabor Real</p>
                  </div>
                </div>

              </div>

            </div>

          </div>
        </div>
      </section>

      {/* 🟠 SEÇÃO 2: BENEFÍCIOS DO PRODUTO */}
      <section id="beneficios" className="py-16 md:py-24 bg-white px-4 sm:px-6 relative">
        <div className="max-w-4xl mx-auto">
          
          <div className="text-center space-y-3 mb-12">
            <span className="text-[#f28500] text-sm uppercase font-black tracking-widest">Vantagens Exclusivas</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-[#1b4d3e]">
              Benefícios do Produto:
            </h2>
            <div className="w-16 h-1 bg-[#f28500] mx-auto rounded"></div>
          </div>

          {/* Grid of Benefits with custom orange SVGs as bullet points */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Benefit 1 */}
            <div className="p-5 bg-[#fcfaf6] rounded-2xl border border-[#1b4d3e]/5 hover:border-[#f28500]/20 transition-all flex items-start gap-4 shadow-sm">
              <span className="text-[#f28500] shrink-0 text-xl font-bold">🔸</span>
              <div>
                <p className="text-sm sm:text-base font-bold text-[#1b4d3e]">
                  +500 receitas doces e salgadas:
                </p>
                <p className="text-xs sm:text-sm text-gray-600 mt-1">
                  Cardápio completo e variado para você nunca mais repetir prato na semana.
                </p>
              </div>
            </div>

            {/* Benefit 2 */}
            <div className="p-5 bg-[#fcfaf6] rounded-2xl border border-[#1b4d3e]/5 hover:border-[#f28500]/20 transition-all flex items-start gap-4 shadow-sm">
              <span className="text-[#f28500] shrink-0 text-xl font-bold">🔸</span>
              <div>
                <p className="text-sm sm:text-base font-bold text-[#1b4d3e]">
                  Tripla Restrição Real:
                </p>
                <p className="text-xs sm:text-sm text-gray-600 mt-1">
                  100% livre de açúcar, glúten e lactose (seguro para celíacos, diabéticos e intolerantes).
                </p>
              </div>
            </div>

            {/* Benefit 3 */}
            <div className="p-5 bg-[#fcfaf6] rounded-2xl border border-[#1b4d3e]/5 hover:border-[#f28500]/20 transition-all flex items-start gap-4 shadow-sm">
              <span className="text-[#f28500] shrink-0 text-xl font-bold">🔸</span>
              <div>
                <p className="text-sm sm:text-base font-bold text-[#1b4d3e]">
                  Passo a passo simples e ilustrado:
                </p>
                <p className="text-xs sm:text-sm text-gray-600 mt-1">
                  Fotos de alta definição para você saber exatamente o ponto correto de cada massa.
                </p>
              </div>
            </div>

            {/* Benefit 4 */}
            <div className="p-5 bg-[#fcfaf6] rounded-2xl border border-[#1b4d3e]/5 hover:border-[#f28500]/20 transition-all flex items-start gap-4 shadow-sm">
              <span className="text-[#f28500] shrink-0 text-xl font-bold">🔸</span>
              <div>
                <p className="text-sm sm:text-base font-bold text-[#1b4d3e]">
                  Sem ingredientes caros ou raros:
                </p>
                <p className="text-xs sm:text-sm text-gray-600 mt-1">
                  Todas as receitas utilizam ingredientes simples que você compra no mercado da sua esquina.
                </p>
              </div>
            </div>

            {/* Benefit 5 */}
            <div className="p-5 bg-[#fcfaf6] rounded-2xl border border-[#1b4d3e]/5 hover:border-[#f28500]/20 transition-all flex items-start gap-4 shadow-sm">
              <span className="text-[#f28500] shrink-0 text-xl font-bold">🔸</span>
              <div>
                <p className="text-sm sm:text-base font-bold text-[#1b4d3e]">
                  Massas que crescem e não esfarelam:
                </p>
                <p className="text-xs sm:text-sm text-gray-600 mt-1">
                  Graças à técnica de retenção de gases que mantém a elasticidade natural.
                </p>
              </div>
            </div>

            {/* Benefit 6 */}
            <div className="p-5 bg-[#fcfaf6] rounded-2xl border border-[#1b4d3e]/5 hover:border-[#f28500]/20 transition-all flex items-start gap-4 shadow-sm">
              <span className="text-[#f28500] shrink-0 text-xl font-bold">🔸</span>
              <div>
                <p className="text-sm sm:text-base font-bold text-[#1b4d3e]">
                  Do café da manhã à sobremesa rápida:
                </p>
                <p className="text-xs sm:text-sm text-gray-600 mt-1">
                  Soluções práticas de 10 a 20 minutos para quem tem a rotina corrida.
                </p>
              </div>
            </div>

            {/* Benefit 7 */}
            <div className="p-5 bg-[#fcfaf6] rounded-2xl border border-[#1b4d3e]/5 hover:border-[#f28500]/20 transition-all flex items-start gap-4 shadow-sm">
              <span className="text-[#f28500] shrink-0 text-xl font-bold">🔸</span>
              <div>
                <p className="text-sm sm:text-base font-bold text-[#1b4d3e]">
                  Sabor real sem fundo químico:
                </p>
                <p className="text-xs sm:text-sm text-gray-600 mt-1">
                  Esqueça o gosto amargo residual de adoçantes ruins; aqui você só sente o sabor de verdade.
                </p>
              </div>
            </div>

            {/* Benefit 8 */}
            <div className="p-5 bg-[#fcfaf6] rounded-2xl border border-[#1b4d3e]/5 hover:border-[#f28500]/20 transition-all flex items-start gap-4 shadow-sm">
              <span className="text-[#f28500] shrink-0 text-xl font-bold">🔸</span>
              <div>
                <p className="text-sm sm:text-base font-bold text-[#1b4d3e]">
                  Acesso vitalício e prático:
                </p>
                <p className="text-xs sm:text-sm text-gray-600 mt-1">
                  Abra no celular, tablet ou imprima para ter o seu próprio livro de receitas físico na cozinha.
                </p>
              </div>
            </div>

          </div>

          {/* CTA Button */}
          <div className="text-center pt-10">
            <button 
              onClick={handleCTA}
              className="w-full sm:w-auto px-8 py-5 text-base sm:text-lg font-bold uppercase tracking-wider text-white bg-[#00a859] hover:bg-[#00924d] rounded-2xl shadow-lg shadow-[#00a859]/30 transition-all transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer animate-pulse-slow"
            >
              👉 SIM! QUERO COMER BEM POR APENAS R$ 9,90
            </button>
          </div>

        </div>
      </section>

      {/* 💬 SEÇÃO 3: PROVA SOCIAL DE IMPACTO (WhatsApp) */}
      <section id="prova-social-chat" className="py-16 bg-[#faf8f5] border-y border-[#1b4d3e]/5 px-4 sm:px-6">
        <div className="max-w-xl mx-auto">
          
          <div className="text-center space-y-2 mb-10">
            <span className="text-[#f28500] text-xs uppercase font-black tracking-widest">Relato Espontâneo</span>
            <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-[#1b4d3e]">
              Veja o que estão dizendo das receitas:
            </h2>
            <div className="w-12 h-1 bg-[#00a859] mx-auto rounded"></div>
          </div>

          {/* WhatsApp Chat Mockup Frame */}
          <div className="bg-[#efeae2] rounded-3xl overflow-hidden shadow-xl border border-[#1b4d3e]/10">
            
            {/* Header of Chat */}
            <div className="bg-[#075e54] text-white p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                {/* Simulated Avatar */}
                <div className="w-10 h-10 rounded-full bg-[#128c7e] border border-white/20 flex items-center justify-center font-bold text-white shadow-inner text-sm relative">
                  CS
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-[#25d366] rounded-full border border-white"></span>
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <p className="font-bold text-sm">Camila Santos (Aluna)</p>
                    <span className="text-[#34b7f1] text-[10px] bg-white rounded-full p-0.5 flex items-center justify-center w-3.5 h-3.5">✓</span>
                  </div>
                  <p className="text-[10px] text-white/80">online</p>
                </div>
              </div>
              
              <div className="flex gap-4 opacity-85">
                {/* Tiny visual SVG indicators for WhatsApp top-bar */}
                <svg className="w-4.5 h-4.5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17 2H7c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-5 18c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm5-4H7V6h10v10z"/>
                </svg>
                <svg className="w-4.5 h-4.5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/>
                </svg>
              </div>
            </div>

            {/* Chat Messages Area */}
            <div className="p-4 space-y-4 min-h-[300px] flex flex-col justify-end">
              
              {/* Message 1 (Left - Aluna) */}
              <div className="self-start max-w-[85%] bg-white rounded-xl rounded-tl-none p-3 shadow-sm relative">
                {/* Mini triangle for chat bubble */}
                <div className="absolute top-0 -left-1.5 w-2 h-2 bg-white transform -skew-x-12"></div>
                <p className="text-xs sm:text-sm text-gray-800">
                  Gente, juro... eu NUNCA achei que fosse comer um pão sem glúten tão gostoso na minha vida! Ele não esfarela nadinha, parece pão de padaria mesmo.
                </p>
                <span className="block text-[9px] text-gray-400 text-right mt-1">11:14</span>
              </div>

              {/* Simulated Image in Chat */}
              <div className="self-start max-w-[85%] bg-white rounded-xl p-1.5 shadow-sm">
                <div className="rounded-lg overflow-hidden h-44 w-full">
                  <img 
                    src="/images/pão-artesanal.jpg" 
                    alt="Pão fofinho da Camila" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-1.5 bg-[#e1f3d8] rounded-b-lg mt-1">
                  <p className="text-[10px] text-gray-500 italic">🥖 Foto tirada hoje às 11:15</p>
                </div>
              </div>

              {/* Message 2 (Left - Aluna) */}
              <div className="self-start max-w-[85%] bg-white rounded-xl rounded-tl-none p-3 shadow-sm relative">
                <p className="text-xs sm:text-sm text-gray-800">
                  Minha filha intolerante comeu dois pedaços e nem acreditou. O método de proporção da Chef Clarissa realmente salva vidas e o bolso.
                </p>
                <div className="flex items-center justify-between mt-1">
                  <div className="flex gap-1">
                    <span className="text-[10px]">❤️</span>
                    <span className="text-[10px]">😍</span>
                  </div>
                  <span className="block text-[9px] text-gray-400">11:16</span>
                </div>
              </div>

            </div>

            {/* Simulated Input Box */}
            <div className="bg-[#f0f0f0] p-2.5 flex items-center gap-2 border-t border-gray-200">
              <span className="text-lg text-gray-500 cursor-default px-1">😊</span>
              <div className="flex-1 bg-white rounded-full px-3 py-1.5 text-xs text-gray-400 shadow-inner">
                Responder para Camila...
              </div>
              <div className="w-8 h-8 rounded-full bg-[#128c7e] flex items-center justify-center text-white text-xs cursor-default">
                🎤
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 🍽️ SEÇÃO 4: VITRINE VISUAL (O Menu Premium) */}
      <section id="vitrine" className="py-16 md:py-24 bg-white px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          
          <div className="text-center space-y-3 mb-16">
            <span className="text-[#00a859] text-sm uppercase font-black tracking-widest">Menu de Obras de Arte</span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-black text-[#1b4d3e]">
              VEJA O QUE VOCÊ VAI PREPARAR:
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto text-sm sm:text-base">
              Descubra pratos marcantes criados com ingredientes simples e técnicas profissionais, totalmente livres de glúten, açúcar e lactose.
            </p>
            <div className="w-16 h-1 bg-[#f28500] mx-auto rounded"></div>
          </div>

          {/* Grid of 6 Recipe Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            {/* Card 1: Bolo de Cenoura Vulcão */}
            <div className="bg-white border border-[#1b4d3e]/10 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col group">
              <div className="h-56 relative overflow-hidden bg-gray-50">
                <img 
                  src="/images/bolo-cenoura.jpg" 
                  alt="Bolo de Cenoura Vulcão" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 bg-[#f28500] text-white text-[10px] font-bold px-2.5 py-1 rounded-md uppercase">Zero Açúcar</span>
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <h4 className="font-serif text-xl font-bold text-[#1b4d3e]">
                    Bolo de Cenoura Vulcão
                  </h4>
                  <p className="text-sm text-gray-600 mt-2">
                    Extremamente fofinho, úmido e com uma calda de chocolate de colher brilhante que vai te fazer esquecer que é saudável.
                  </p>
                </div>
                <div className="border-t border-[#1b4d3e]/5 pt-3 flex justify-between items-center text-xs text-gray-500 font-semibold">
                  <span>⏱️ 25 Minutos</span>
                  <span className="text-[#00a859]">★ Receita Estrela</span>
                </div>
              </div>
            </div>

            {/* Card 2: Pão Artesanal de Fôrma */}
            <div className="bg-white border border-[#1b4d3e]/10 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col group">
              <div className="h-56 relative overflow-hidden bg-gray-50">
                <img 
                  src="/images/pão-artesanal.jpg" 
                  alt="Pão Artesanal de Fôrma" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 bg-[#1b4d3e] text-white text-[10px] font-bold px-2.5 py-1 rounded-md uppercase">Sem Glúten</span>
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <h4 className="font-serif text-xl font-bold text-[#1b4d3e]">
                    Pão Artesanal de Fôrma
                  </h4>
                  <p className="text-sm text-gray-600 mt-2">
                    Chega de comer pão que parece papelão seco. Esse fica fofinho, tem casca dourada e aceita manteiga sem quebrar.
                  </p>
                </div>
                <div className="border-t border-[#1b4d3e]/5 pt-3 flex justify-between items-center text-xs text-gray-500 font-semibold">
                  <span>⏱️ 20 Minutos</span>
                  <span className="text-[#00a859]">★ Favorito da Chef</span>
                </div>
              </div>
            </div>

            {/* Card 3: Lasanha Cremosa ao Forno */}
            <div className="bg-white border border-[#1b4d3e]/10 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col group">
              <div className="h-56 relative overflow-hidden bg-gray-50">
                <img 
                  src="/images/lasanha.jpg" 
                  alt="Lasanha Cremosa ao Forno" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 bg-red-600 text-white text-[10px] font-bold px-2.5 py-1 rounded-md uppercase">Sem Lactose</span>
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <h4 className="font-serif text-xl font-bold text-[#1b4d3e]">
                    Lasanha Cremosa ao Forno
                  </h4>
                  <p className="text-sm text-gray-600 mt-2">
                    Massa elástica perfeita com molho branco aveludado e queijo gratinado sem uma única gota de lactose.
                  </p>
                </div>
                <div className="border-t border-[#1b4d3e]/5 pt-3 flex justify-between items-center text-xs text-gray-500 font-semibold">
                  <span>⏱️ 30 Minutos</span>
                  <span className="text-[#00a859]">★ Massa Perfeita</span>
                </div>
              </div>
            </div>

            {/* Card 4: Brigadeiro Zero Culpa */}
            <div className="bg-white border border-[#1b4d3e]/10 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col group">
              <div className="h-56 relative overflow-hidden bg-gray-50">
                <img 
                  src="/images/brigadeiro.jpg" 
                  alt="Brigadeiro Zero Culpa" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 bg-[#f28500] text-white text-[10px] font-bold px-2.5 py-1 rounded-md uppercase">Açúcar Zero</span>
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <h4 className="font-serif text-xl font-bold text-[#1b4d3e]">
                    Brigadeiro Zero Culpa
                  </h4>
                  <p className="text-sm text-gray-600 mt-2">
                    Textura de enrolar ou de colher perfeita, ultra chocolatudo e sem aquele gosto amargo no fundo da garganta.
                  </p>
                </div>
                <div className="border-t border-[#1b4d3e]/5 pt-3 flex justify-between items-center text-xs text-gray-500 font-semibold">
                  <span>⏱️ 10 Minutos</span>
                  <span className="text-[#00a859]">★ Sobremesa Prática</span>
                </div>
              </div>
            </div>

            {/* Card 5: Torta de Liquidificador Rápida */}
            <div className="bg-white border border-[#1b4d3e]/10 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col group">
              <div className="h-56 relative overflow-hidden bg-gray-50">
                <img 
                  src="/images/torta.jpg" 
                  alt="Torta de Liquidificador Rápida" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 bg-[#1b4d3e] text-white text-[10px] font-bold px-2.5 py-1 rounded-md uppercase">Rápida & Fácil</span>
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <h4 className="font-serif text-xl font-bold text-[#1b4d3e]">
                    Torta de Liquidificador Rápida
                  </h4>
                  <p className="text-sm text-gray-600 mt-2">
                    A janta salvadora da sua noite. Fica pronta num piscar de olhos, sustenta a família inteira e é super leve.
                  </p>
                </div>
                <div className="border-t border-[#1b4d3e]/5 pt-3 flex justify-between items-center text-xs text-gray-500 font-semibold">
                  <span>⏱️ 15 Minutos</span>
                  <span className="text-[#00a859]">★ Salva Jantares</span>
                </div>
              </div>
            </div>

            {/* Card 6: Cookies Crocantes Americanos */}
            <div className="bg-white border border-[#1b4d3e]/10 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col group">
              <div className="h-56 relative overflow-hidden bg-gray-50">
                <img 
                  src="/images/cookies.jpg" 
                  alt="Cookies Crocantes Americanos" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 bg-[#00a859] text-white text-[10px] font-bold px-2.5 py-1 rounded-md uppercase">Melhor Lanche</span>
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <h4 className="font-serif text-xl font-bold text-[#1b4d3e]">
                    Cookies Crocantes Americanos
                  </h4>
                  <p className="text-sm text-gray-600 mt-2">
                    Crocantes por fora, macios por dentro e lotados de gotas de chocolate nobres que derretem na boca.
                  </p>
                </div>
                <div className="border-t border-[#1b4d3e]/5 pt-3 flex justify-between items-center text-xs text-gray-500 font-semibold">
                  <span>⏱️ 12 Minutos</span>
                  <span className="text-[#00a859]">★ Gotas Nobres</span>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 🟩 NOVA SEÇÃO 5: VITRINE DE E-BOOKS (Design Dark Green Premium) */}
      <section id="metodo" className="bg-[#13493b] py-16 px-4 text-center text-white">
        <div className="max-w-6xl mx-auto">
          {/* 1. TÍTULO DA SEÇÃO */}
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-8 text-white tracking-wide">
            + 357 OUTRAS receitas incríveis da Chef Clarissa Reis!
          </h2>

          {/* 3. DIVISÃO DE CATEGORIAS (Pílulas de Texto) */}
          <p className="font-sans text-sm text-white/80 my-6">
            Divididas em categorias completas:
          </p>

          <div className="max-w-md mx-auto space-y-3">
            <span className="bg-white/10 border border-white/20 text-white rounded-full py-2.5 px-6 text-sm font-medium tracking-wide block text-center backdrop-blur-sm transition-all hover:bg-white/20">
              Café da Manhã Leve (50 receitas)
            </span>
            <span className="bg-white/10 border border-white/20 text-white rounded-full py-2.5 px-6 text-sm font-medium tracking-wide block text-center backdrop-blur-sm transition-all hover:bg-white/20">
              Pães, Bolos e Massas Sem Glúten (55 receitas)
            </span>
            <span className="bg-white/10 border border-white/20 text-white rounded-full py-2.5 px-6 text-sm font-medium tracking-wide block text-center backdrop-blur-sm transition-all hover:bg-white/20">
              Almoços e Jantares Práticos (70 receitas)
            </span>
            <span className="bg-white/10 border border-white/20 text-white rounded-full py-2.5 px-6 text-sm font-medium tracking-wide block text-center backdrop-blur-sm transition-all hover:bg-white/20">
              Lanches e Salgados Saudáveis (50 receitas)
            </span>
            <span className="bg-white/10 border border-white/20 text-white rounded-full py-2.5 px-6 text-sm font-medium tracking-wide block text-center backdrop-blur-sm transition-all hover:bg-white/20">
              Sobremesas Sem Açúcar (65 receitas)
            </span>
            <span className="bg-white/10 border border-white/20 text-white rounded-full py-2.5 px-6 text-sm font-medium tracking-wide block text-center backdrop-blur-sm transition-all hover:bg-white/20">
              Receitas Sem Lactose Cremosas (35 receitas)
            </span>
            <span className="bg-white/10 border border-white/20 text-white rounded-full py-2.5 px-6 text-sm font-medium tracking-wide block text-center backdrop-blur-sm transition-all hover:bg-white/20">
              Molhos, Cremes e Acompanhamentos (25 receitas)
            </span>
            <span className="bg-white/10 border border-white/20 text-white rounded-full py-2.5 px-6 text-sm font-medium tracking-wide block text-center backdrop-blur-sm transition-all hover:bg-white/20">
              Bebidas, Vitaminas e Extras (15 receitas)
            </span>
          </div>

          {/* 4. BOTÃO DE CTA FINAL DA SEÇÃO */}
          <div className="mt-10">
            <button 
              onClick={handleCTA}
              className="w-full sm:w-auto px-8 py-5 text-base sm:text-lg font-black uppercase tracking-wider text-white bg-[#00a859] hover:bg-[#00924d] rounded-2xl shadow-lg shadow-[#00a859]/30 transition-all transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer animate-pulse-slow inline-block"
            >
              QUERO TODAS AS 365 RECEITAS
            </button>
          </div>

        </div>
      </section>

      {/* 🎯 SEÇÃO 6: PÚBLICO-ALVO (Identificação com o Avatar) */}
      <section id="publico" className="py-16 md:py-24 bg-[#faf8f5] px-4 sm:px-6 border-y border-[#1b4d3e]/5">
        <div className="max-w-3xl mx-auto">
          
          <div className="text-center space-y-3 mb-12">
            <span className="text-[#f28500] text-sm uppercase font-black tracking-widest">Identificação</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-[#1b4d3e]">
              Este cardápio é perfeito para você que:
            </h2>
            <div className="w-16 h-1 bg-[#00a859] mx-auto rounded"></div>
          </div>

          {/* List with styled orange hearts or checkboxes */}
          <div className="space-y-4">
            
            <div className="flex items-start gap-4 p-5 bg-white rounded-2xl shadow-sm border border-[#1b4d3e]/5 hover:border-[#f28500]/25 transition-all">
              <span className="text-[#f28500] text-xl shrink-0">🧡</span>
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                Tem restrições severas ao açúcar, glúten ou lactose e cansou de comer comida sem graça.
              </p>
            </div>

            <div className="flex items-start gap-4 p-5 bg-white rounded-2xl shadow-sm border border-[#1b4d3e]/5 hover:border-[#f28500]/25 transition-all">
              <span className="text-[#f28500] text-xl shrink-0">🧡</span>
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                Sente dores, estufamento ou queimação após comer pães e massas tradicionais de trigo.
              </p>
            </div>

            <div className="flex items-start gap-4 p-5 bg-white rounded-2xl shadow-sm border border-[#1b4d3e]/5 hover:border-[#f28500]/25 transition-all">
              <span className="text-[#f28500] text-xl shrink-0">🧡</span>
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                É diabético ou hipertenso e precisa de um plano alimentar seguro, gostoso e prático.
              </p>
            </div>

            <div className="flex items-start gap-4 p-5 bg-white rounded-2xl shadow-sm border border-[#1b4d3e]/5 hover:border-[#f28500]/25 transition-all">
              <span className="text-[#f28500] text-xl shrink-0">🧡</span>
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                Não aguenta mais gastar uma fortuna comprando pães sem glúten de R$ 25 no supermercado.
              </p>
            </div>

            <div className="flex items-start gap-4 p-5 bg-white rounded-2xl shadow-sm border border-[#1b4d3e]/5 hover:border-[#f28500]/25 transition-all">
              <span className="text-[#f28500] text-xl shrink-0">🧡</span>
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                Quer resgatar o prazer de comer doce na sobremesa ou no café da tarde sem peso na consciência.
              </p>
            </div>

            <div className="flex items-start gap-4 p-5 bg-white rounded-2xl shadow-sm border border-[#1b4d3e]/5 hover:border-[#f28500]/25 transition-all">
              <span className="text-[#f28500] text-xl shrink-0">🧡</span>
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                Não tem tempo a perder e precisa de receitas com ingredientes baratos que dão certo de primeira.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* 🎁 SEÇÃO 7: OS BÔNUS EXCLUSIVOS */}
      <section id="bonus" className="py-16 md:py-24 bg-white px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          
          <div className="text-center space-y-3 mb-16">
            <span className="text-[#f28500] text-sm uppercase font-black tracking-widest">Oferta Limitada e Rara</span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#1b4d3e]">
              COMPRE AGORA E RECEBA + 4 bônus exclusivos:
            </h2>
            <div className="w-16 h-1 bg-[#f28500] mx-auto rounded"></div>
          </div>

          {/* Grid of 2x2 Bonuses */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Bonus 1 */}
            <div className="bg-[#fcfaf6] border-2 border-dashed border-[#1b4d3e]/20 rounded-2xl p-6 relative hover:border-[#f28500]/40 transition-all shadow-sm">
              <div className="absolute -top-4 left-6 bg-[#f28500] text-white text-[10px] font-extrabold px-3 py-1 rounded-md uppercase tracking-wider">
                🎁 BÔNUS 1 • GRATUITO
              </div>
              <div className="flex justify-between items-start gap-4 mt-2">
                <h4 className="font-serif text-lg sm:text-xl font-extrabold text-[#1b4d3e]">
                  Bônus 1: Cardápio Inteligente de 30 Dias
                </h4>
                <div className="text-right shrink-0">
                  <span className="text-[10px] text-gray-400 line-through block">De R$ 39,90</span>
                  <span className="text-xs font-bold text-[#00a859] block">R$ 0,00 hoje</span>
                </div>
              </div>
              <p className="text-sm text-gray-600 mt-4 leading-relaxed">
                &quot;O fim da pior pergunta do dia: &apos;O que eu vou fazer para comer?&apos;. Um plano diário completo, refeição por refeição, para o mês todo.&quot;
              </p>
            </div>

            {/* Bonus 2 */}
            <div className="bg-[#fcfaf6] border-2 border-dashed border-[#1b4d3e]/20 rounded-2xl p-6 relative hover:border-[#f28500]/40 transition-all shadow-sm">
              <div className="absolute -top-4 left-6 bg-[#f28500] text-white text-[10px] font-extrabold px-3 py-1 rounded-md uppercase tracking-wider">
                🎁 BÔNUS 2 • GRATUITO
              </div>
              <div className="flex justify-between items-start gap-4 mt-2">
                <h4 className="font-serif text-lg sm:text-xl font-extrabold text-[#1b4d3e]">
                  Bônus 2: Guia de Substituições Práticas
                </h4>
                <div className="text-right shrink-0">
                  <span className="text-[10px] text-gray-400 line-through block">De R$ 24,90</span>
                  <span className="text-xs font-bold text-[#00a859] block">R$ 0,00 hoje</span>
                </div>
              </div>
              <p className="text-sm text-gray-600 mt-4 leading-relaxed">
                &quot;Aprenda a fazer trocas inteligentes de ingredientes sem estragar a textura, umidade e maciez da sua massa.&quot;
              </p>
            </div>

            {/* Bonus 3 */}
            <div className="bg-[#fcfaf6] border-2 border-dashed border-[#1b4d3e]/20 rounded-2xl p-6 relative hover:border-[#f28500]/40 transition-all shadow-sm">
              <div className="absolute -top-4 left-6 bg-[#f28500] text-white text-[10px] font-extrabold px-3 py-1 rounded-md uppercase tracking-wider">
                🎁 BÔNUS 3 • GRATUITO
              </div>
              <div className="flex justify-between items-start gap-4 mt-2">
                <h4 className="font-serif text-lg sm:text-xl font-extrabold text-[#1b4d3e]">
                  Bônus 3: Lista de Compras Essenciais
                </h4>
                <div className="text-right shrink-0">
                  <span className="text-[10px] text-gray-400 line-through block">De R$ 29,90</span>
                  <span className="text-xs font-bold text-[#00a859] block">R$ 0,00 hoje</span>
                </div>
              </div>
              <p className="text-sm text-gray-600 mt-4 leading-relaxed">
                &quot;A lista exata para ir ao supermercado comum e montar sua despensa saudável gastando o mínimo possível.&quot;
              </p>
            </div>

            {/* Bonus 4 */}
            <div className="bg-[#fcfaf6] border-2 border-dashed border-[#1b4d3e]/20 rounded-2xl p-6 relative hover:border-[#f28500]/40 transition-all shadow-sm">
              <div className="absolute -top-4 left-6 bg-[#f28500] text-white text-[10px] font-extrabold px-3 py-1 rounded-md uppercase tracking-wider">
                🎁 BÔNUS 4 • GRATUITO
              </div>
              <div className="flex justify-between items-start gap-4 mt-2">
                <h4 className="font-serif text-lg sm:text-xl font-extrabold text-[#1b4d3e]">
                  Bônus 4: Manual do Congelamento Perfeito
                </h4>
                <div className="text-right shrink-0">
                  <span className="text-[10px] text-gray-400 line-through block">De R$ 29,90</span>
                  <span className="text-xs font-bold text-[#00a859] block">R$ 0,00 hoje</span>
                </div>
              </div>
              <p className="text-sm text-gray-600 mt-4 leading-relaxed">
                &quot;Como congelar e descongelar seus pães e massas mantendo o aspecto e a maciez de recém-saídos do forno.&quot;
              </p>
            </div>

          </div>

          {/* Destaque Final Box */}
          <div className="bg-[#ffebeb] border-2 border-[#b91c1c]/10 rounded-2xl p-6 mt-12 text-center">
            <p className="text-sm sm:text-base font-extrabold text-[#b91c1c] tracking-wider uppercase">
              VALOR TOTAL DOS BÔNUS + LIVRO: MUITO MAIS VALOR POR UMA FRAÇÃO DO PREÇO!
            </p>
            <p className="text-xs text-gray-600 mt-1">
              Todos os bônus serão liberados imediatamente em formato digital PDF junto com o seu guia.
            </p>
          </div>

        </div>
      </section>

      {/* 💳 SEÇÃO 8: ESCOLHA SEU PLANO (Tabela de Preços / O Efeito Decoy) */}
      <section id="planos-section" className="py-16 md:py-24 bg-[#f3f0e8] border-t border-b border-[#1b4d3e]/5 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          
          <div className="text-center space-y-3 mb-16">
            <span className="text-[#00a859] text-sm uppercase font-black tracking-widest">Selecione seu acesso</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-[#1b4d3e]">
              ESCOLHA SEU PLANO - Oferta especial por tempo limitado — Acesso Imediato
            </h2>
            <div className="w-16 h-1 bg-[#f28500] mx-auto rounded"></div>
          </div>

          {/* Two Columns Decoy Setup */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
            
            {/* Coluna 1 (Oferta Básica) */}
            <div className="bg-white rounded-3xl border border-gray-200 p-8 shadow-md flex flex-col justify-between space-y-8 opacity-90 hover:opacity-100 transition-opacity">
              <div className="space-y-6">
                <div className="text-center pb-4 border-b border-gray-100">
                  <span className="text-xs uppercase tracking-widest font-bold text-gray-500">🚀 OFERTA BÁSICA</span>
                  <h3 className="font-serif text-2xl font-bold text-gray-700 mt-1">
                    +150 Receitas Essenciais
                  </h3>
                </div>

                <ul className="space-y-4 text-xs sm:text-sm text-gray-600">
                  <li className="flex items-center gap-2">
                    <span className="text-[#00a859] font-bold">✓</span> 
                    <span>150 Receitas Sem Açúcar, Glúten e Lactose</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-[#00a859] font-bold">✓</span> 
                    <span>Pães, Bolos e Lanches Rápidos</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-[#00a859] font-bold">✓</span> 
                    <span>Acesso Vitalício com Entrega Imediata</span>
                  </li>
                  <li className="flex items-center gap-2 text-red-600 font-semibold">
                    <span className="font-bold">✗</span> 
                    <span>Não acompanha os bônus exclusivos</span>
                  </li>
                </ul>
              </div>

              <div className="space-y-4">
                <div className="bg-[#fcfaf6] p-4 rounded-2xl text-center border border-gray-100 shadow-inner">
                  <p className="text-xs text-gray-400 line-through">De R$ 97,00</p>
                  <p className="text-xs text-gray-500 uppercase mt-0.5">por apenas</p>
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="text-base font-bold text-gray-700">R$</span>
                    <span className="text-4xl font-extrabold text-gray-700">9,90</span>
                  </div>
                </div>

                <button 
                  onClick={() => setShowDecoyModal(true)}
                  className="w-full bg-gray-700 hover:bg-gray-800 text-white font-bold py-4 rounded-xl shadow-md transition-all uppercase text-xs sm:text-sm tracking-wider cursor-pointer"
                >
                  Adquirir Oferta Básica
                </button>
              </div>
            </div>

            {/* Coluna 2 (Super Combo Premium) - HIGHLY HIGHLIGHTED */}
            <div className="bg-white rounded-3xl border-4 border-[#1b4d3e] p-8 shadow-2xl flex flex-col justify-between space-y-8 relative transform md:scale-105">
              <div className="absolute -top-5 inset-x-0 mx-auto w-fit bg-[#f28500] text-white text-xs font-black uppercase tracking-widest px-5 py-2 rounded-full shadow-md animate-bounce">
                🔥 MAIS VENDIDO (RECOMENDADO)
              </div>

              <div className="space-y-6 pt-2">
                <div className="text-center pb-4 border-b border-[#1b4d3e]/10">
                  <span className="text-xs uppercase tracking-widest font-black text-[#f28500]">🔥 SUPER COMBO PREMIUM (Mais Vendido)</span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-black text-[#1b4d3e] mt-1">
                    +500 Receitas Completas
                  </h3>
                </div>

                <ul className="space-y-4 text-xs sm:text-sm text-[#1b4d3e] font-medium">
                  <li className="flex items-center gap-2">
                    <span className="text-[#00a859] font-bold">✓</span> 
                    <span>Todas as +500 Receitas Completas do Acervo</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-[#00a859] font-bold">✓</span> 
                    <span>Doces Finos, Massas, Pães e Salgados</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-[#00a859] font-bold">✓</span> 
                    <span>Acesso Vitalício com Entrega Imediata</span>
                  </li>
                  <li className="bg-[#eafaf1] p-3 rounded-xl border border-[#00a859]/20 space-y-1.5">
                    <p className="text-[#00a859] font-bold text-xs uppercase tracking-wide">🎁 LEVE TODOS OS BÔNUS GRATUITOS:</p>
                    <p className="text-xs text-gray-600 font-normal">
                      Cardápio Inteligente de 30 Dias, Guia de Substituições Práticas, Lista de Compras de Supermercado, Manual do Congelamento Perfeito.
                    </p>
                  </li>
                </ul>
              </div>

              <div className="space-y-4">
                <div className="bg-[#fcfaf6] p-4 rounded-2xl text-center border-2 border-[#00a859]/10 shadow-inner">
                  <p className="text-xs text-gray-400 line-through">De R$ 197,00</p>
                  <p className="text-xs text-[#00a859] uppercase font-bold mt-0.5">por apenas</p>
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="text-lg font-extrabold text-[#1b4d3e]">R$</span>
                    <span className="text-5xl font-black text-[#1b4d3e]">18,90</span>
                  </div>
                </div>

                <button 
                  onClick={() => {
                    const url = "https://pay.cakto.com.br/ttadqb9_953826";
                    const win = window.open(url, "_blank");
                    if (win) {
                      win.focus();
                    } else {
                      window.location.href = url;
                    }
                  }}
                  className="w-full bg-[#00a859] hover:bg-[#00924d] text-white font-extrabold py-5 rounded-2xl shadow-xl shadow-[#00a859]/30 transition-all transform hover:-translate-y-0.5 active:translate-y-0 uppercase text-sm sm:text-base tracking-wider cursor-pointer animate-pulse-slow"
                >
                  👉 QUERO O COMBO COMPLETO AGORA
                </button>
              </div>
            </div>

          </div>

          <div className="text-center pt-8">
            <p className="text-xs sm:text-sm text-gray-500 font-bold">
              O pagamento é único. Sem mensalidades ou taxas escondidas.
            </p>
          </div>

        </div>
      </section>

      {/* 🌟 SEÇÃO 9: AVALIAÇÕES EM MASSA (Prova Social) */}
      <section id="avaliacoes" className="py-16 md:py-24 bg-white px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          
          <div className="text-center space-y-3 mb-16">
            <span className="text-[#f28500] text-sm uppercase font-black tracking-widest">Avaliações de Clientes</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-[#1b4d3e]">
              3.500+ PESSOAS JÁ TRANSFORMARAM SUA ROTINA NA COZINHA
            </h2>
            <div className="bg-[#fcfaf6] border border-[#1b4d3e]/15 px-5 py-2 rounded-full inline-block text-xs sm:text-sm font-black text-[#1b4d3e] shadow-sm">
              ⭐️⭐️⭐️⭐️⭐️ 4.9 de 5 (Baseado em 3.524 avaliações verificadas)
            </div>
            <div className="w-16 h-1 bg-[#f28500] mx-auto rounded"></div>
          </div>

          {/* Trustpilot-style structured grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Depoimento 1 */}
            <div className="bg-[#fcfaf6] border border-gray-100 rounded-2xl p-6 shadow-sm flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full bg-[#1b4d3e] text-white font-black flex items-center justify-center text-sm shadow-sm">
                    MS
                  </div>
                  <div>
                    <h5 className="font-serif text-sm font-bold text-[#1b4d3e]">Mariana S.</h5>
                    <p className="text-[10px] text-gray-400">Curitiba - PR • Compra Verificada</p>
                  </div>
                </div>
                <div className="flex text-[#f28500] text-xs">★★★★★</div>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed italic">
                  &quot;Eu já tinha desistido de fazer pão sem glúten em casa, sempre virava pedra. O método de proporção da Clarissa salvou meus cafés da manhã. O pão fatiado fica incrivelmente fofinho e aceita manteiga perfeitamente!&quot;
                </p>
              </div>

              {/* Embedded picture */}
              <div className="rounded-xl overflow-hidden h-36 border border-gray-200">
                <img 
                  src="/images/testemunho-1 .jpg" 
                  alt="Pão de Mariana" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Depoimento 2 */}
            <div className="bg-[#fcfaf6] border border-gray-100 rounded-2xl p-6 shadow-sm flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full bg-[#f28500] text-white font-black flex items-center justify-center text-sm shadow-sm">
                    CE
                  </div>
                  <div>
                    <h5 className="font-serif text-sm font-bold text-[#1b4d3e]">Carlos E.</h5>
                    <p className="text-[10px] text-gray-400">Rio de Janeiro - RJ • Compra Verificada</p>
                  </div>
                </div>
                <div className="flex text-[#f28500] text-xs">★★★★★</div>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed italic">
                  &quot;Sou diabético e sofria muito para achar um doce gostoso que não subisse minha glicemia. Fiz o brigadeiro zero culpa e o bolo de cenoura vulcão... o sabor é absurdo de bom. Sem aquele gosto químico ruim no final.&quot;
                </p>
              </div>

              {/* Embedded picture */}
              <div className="rounded-xl overflow-hidden h-36 border border-gray-200">
                <img 
                  src="/images/testemunho-2.jpg" 
                  alt="Bolo do Carlos" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Depoimento 3 */}
            <div className="bg-[#fcfaf6] border border-gray-100 rounded-2xl p-6 shadow-sm flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full bg-[#00a859] text-white font-black flex items-center justify-center text-sm shadow-sm">
                    PR
                  </div>
                  <div>
                    <h5 className="font-serif text-sm font-bold text-[#1b4d3e]">Patrícia R.</h5>
                    <p className="text-[10px] text-gray-400">São Paulo - SP • Compra Verificada</p>
                  </div>
                </div>
                <div className="flex text-[#f28500] text-xs">★★★★★</div>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed italic">
                  &quot;Descobri a intolerância ao glúten e à lactose no ano passado e achei que ia passar fome. Esse acervo de receitas me trouxe a alegria de comer de novo. A lasanha cremosa e a torta de frango de liquidificador são divinas.&quot;
                </p>
              </div>

              {/* Embedded picture */}
              <div className="rounded-xl overflow-hidden h-36 border border-gray-200">
                <img 
                  src="/images/testemunho-3 .jpg" 
                  alt="Lanche da Patrícia" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 🛡️ SEÇÃO 10: GARANTIA BLINDADA (Risco Zero) */}
      <section id="garantia" className="py-16 md:py-24 px-4 sm:px-6 bg-[#faf8f5]">
        <div className="max-w-4xl mx-auto bg-white border border-[#1b4d3e]/10 rounded-[32px] p-8 sm:p-12 md:p-16 shadow-xl text-center relative overflow-hidden">
          
          <div className="absolute top-0 inset-x-0 h-2 bg-gradient-to-r from-[#1b4d3e] via-[#f28500] to-[#00a859]"></div>
          
          <div className="max-w-3xl mx-auto space-y-6">
            
            {/* Golden Medal/Seal Simulated with CSS */}
            <div className="w-24 h-24 mx-auto rounded-full bg-[#fcfaf6] border-2 border-[#f28500] flex items-center justify-center shadow-md transform hover:rotate-6 transition-transform">
              <span className="text-5xl">🛡️</span>
            </div>

            <h2 className="font-serif text-2xl sm:text-3.5xl font-extrabold text-[#1b4d3e]">
              Garantia Incondicional de 15 Dias
            </h2>

            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              Experimente as receitas por 15 dias sem compromisso. Nós tiramos todo o peso das suas costas. O combinado é simples: garanta o seu acesso hoje, faça as receitas, asse o pão, prepare os doces. Se você não achar fáceis, se a massa não crescer ou se simplesmente não gostar do sabor, basta nos enviar um único e-mail ou WhatsApp. Devolvemos 100% do seu dinheiro de volta, centavo por centavo, sem perguntas e sem complicação. Seu risco por tentar é zero.
            </p>

            <div className="pt-6">
              <button 
                onClick={handleCTA}
                className="w-full sm:w-auto px-8 py-5 text-base sm:text-lg font-bold uppercase tracking-wider text-white bg-[#00a859] hover:bg-[#00924d] rounded-2xl shadow-lg transition-all transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer animate-pulse-slow"
              >
                👉 QUERO EXPERIMENTAR SEM RISCO NENHUM
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* 📱 SEÇÃO 11: COMO VOCÊ VAI RECEBER */}
      <section id="entrega" className="py-16 md:py-20 bg-white px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          
          <div className="text-center space-y-3 mb-12">
            <span className="text-[#00a859] text-sm uppercase font-black tracking-widest">Entrega Imediata</span>
            <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-[#1b4d3e]">
              Como você vai receber:
            </h2>
            <div className="w-16 h-1 bg-[#f28500] mx-auto rounded"></div>
          </div>

          {/* Grid of 4 features (2x2 on mobile, 4 on desktop) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            <div className="bg-[#fcfaf6] border border-gray-100 p-6 rounded-2xl text-center space-y-3 shadow-sm hover:translate-y-[-2px] transition-transform">
              <span className="text-3xl">📱</span>
              <h5 className="font-bold text-[#1b4d3e] text-sm sm:text-base">No Celular:</h5>
              <p className="text-xs sm:text-sm text-gray-500">
                Baixe diretamente no seu celular e use no mercado ou enquanto cozinha.
              </p>
            </div>

            <div className="bg-[#fcfaf6] border border-gray-100 p-6 rounded-2xl text-center space-y-3 shadow-sm hover:translate-y-[-2px] transition-transform">
              <span className="text-3xl">💻</span>
              <h5 className="font-bold text-[#1b4d3e] text-sm sm:text-base">No Computador:</h5>
              <p className="text-xs sm:text-sm text-gray-500">
                Acesse em tela cheia para ler as receitas de forma confortável.
              </p>
            </div>

            <div className="bg-[#fcfaf6] border border-gray-100 p-6 rounded-2xl text-center space-y-3 shadow-sm hover:translate-y-[-2px] transition-transform">
              <span className="text-3xl">🖨️</span>
              <h5 className="font-bold text-[#1b4d3e] text-sm sm:text-base">Para Imprimir:</h5>
              <p className="text-xs sm:text-sm text-gray-500">
                Baixe os PDFs em alta resolução e monte o seu caderno físico em casa.
              </p>
            </div>

            <div className="bg-[#fcfaf6] border border-gray-100 p-6 rounded-2xl text-center space-y-3 shadow-sm hover:translate-y-[-2px] transition-transform">
              <span className="text-3xl">⚡</span>
              <h5 className="font-bold text-[#1b4d3e] text-sm sm:text-base">Envio Imediato:</h5>
              <p className="text-xs sm:text-sm text-gray-500">
                Receba o link de acesso em segundos no seu e-mail e WhatsApp logo após a compra.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* ❓ SEÇÃO 12: DÚVIDAS FREQUENTES (FAQ) */}
      <section id="faq" className="py-16 md:py-24 bg-[#faf8f5] px-4 sm:px-6 border-t border-[#1b4d3e]/5">
        <div className="max-w-3xl mx-auto">
          
          <div className="text-center space-y-3 mb-12">
            <span className="text-[#f28500] text-sm uppercase font-black tracking-widest">Tem alguma pergunta?</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-[#1b4d3e]">
              Dúvidas Frequentes (FAQ)
            </h2>
            <div className="w-16 h-1 bg-[#00a859] mx-auto rounded"></div>
          </div>

          {/* Interactive Accordion List */}
          <div className="space-y-4">
            {faqItems.map((item, index) => {
              const isOpen = openFAQIndex === index;
              return (
                <div 
                  key={index} 
                  className="bg-white border border-[#1b4d3e]/10 rounded-2xl overflow-hidden transition-all duration-300 shadow-sm"
                >
                  <button 
                    onClick={() => setOpenFAQIndex(isOpen ? null : index)}
                    className="w-full text-left p-5 flex items-center justify-between gap-4 font-bold text-[#1b4d3e] text-sm sm:text-base hover:bg-[#fcfaf6] transition-colors focus:outline-none"
                  >
                    <span>{item.question}</span>
                    <span className={`text-xl transform transition-transform duration-300 text-[#f28500] ${isOpen ? 'rotate-180' : ''}`}>
                      ▼
                    </span>
                  </button>
                  <div className={`transition-all duration-300 ease-in-out overflow-hidden ${isOpen ? 'max-h-60 border-t border-gray-100' : 'max-h-0'}`}>
                    <div className="p-5 text-xs sm:text-sm text-gray-600 leading-relaxed bg-[#fcfaf6]/50">
                      {item.answer}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>



        </div>
      </section>

      {/* 📑 FOOTER (Rodapé) */}
      <footer className="bg-[#1b4d3e] text-[#fcfaf6]/80 text-center py-10 px-4 border-t border-white/5">
        <div className="max-w-4xl mx-auto space-y-4">
          <p className="text-xs sm:text-sm font-semibold tracking-wider font-serif">
            © 2026 Chef Clarissa Reis. Todos os direitos reservados.
          </p>
          <p className="text-[10px] text-white/60 leading-relaxed max-w-2xl mx-auto">
            Este produto não substitui o parecer médico profissional. Sempre consulte seu médico ou nutricionista para questões relativas à saúde e restrições alimentares específicas.
          </p>
        </div>
      </footer>

      {/* 🚨 DECIDED PLAN CHECKOUT MODAL (Pop-up de Decoy) */}
      <AnimatePresence>
        {showDecoyModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowDecoyModal(false)}
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white rounded-3xl p-6 md:p-8 max-w-lg w-full relative z-10 shadow-2xl border-2 border-[#1b4d3e]/10 overflow-hidden flex flex-col space-y-6"
            >
              {/* Alert Badge */}
              <div className="flex items-center justify-center gap-2 text-amber-500 font-extrabold uppercase text-xs tracking-wider">
                <span className="text-xl animate-bounce">⚠️</span> ATENÇÃO: VOCÊ TEM CERTEZA?
              </div>

              {/* Title */}
              <div className="text-center">
                <h3 className="font-serif text-xl sm:text-2xl font-black text-[#1b4d3e]">
                  Tem certeza que não quer o plano completo?
                </h3>
                <p className="text-xs sm:text-sm text-gray-500 mt-1 leading-relaxed">
                  Por apenas <strong className="text-[#00a859]">mais R$ 9,00</strong> você destrava mais de 500 receitas e os 4 bônus exclusivos.
                </p>
              </div>

              {/* Comparison Box */}
              <div className="bg-[#fcfaf6] rounded-2xl p-4 border border-[#1b4d3e]/10 space-y-3">
                <p className="text-xs font-bold text-gray-500 uppercase tracking-wider text-center">
                  O QUE VOCÊ ESTÁ DEIXANDO DE GANHAR:
                </p>

                <div className="grid grid-cols-1 gap-2 text-xs">
                  <div className="flex items-start gap-2 text-red-600">
                    <span className="font-bold text-sm">✗</span>
                    <span><strong>+350 Receitas Extras</strong> (O plano de R$ 9,90 vem com apenas 150)</span>
                  </div>
                  <div className="flex items-start gap-2 text-red-600">
                    <span className="font-bold text-sm">✗</span>
                    <span><strong>Cardápio de 30 Dias</strong> (Ideal para organizar sua rotina prática)</span>
                  </div>
                  <div className="flex items-start gap-2 text-red-600">
                    <span className="font-bold text-sm">✗</span>
                    <span><strong>Guia de Substituições Práticas</strong> (Substitua qualquer ingrediente caro)</span>
                  </div>
                  <div className="flex items-start gap-2 text-red-600">
                    <span className="font-bold text-sm">✗</span>
                    <span><strong>Lista de Compras Prática + Manual de Congelamento</strong></span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col gap-3">
                {/* Upgrade to Premium Button */}
                <button
                  onClick={() => {
                    setShowDecoyModal(false);
                    const url = "https://pay.cakto.com.br/ttadqb9_953826";
                    const win = window.open(url, "_blank");
                    if (win) {
                      win.focus();
                    } else {
                      window.location.href = url;
                    }
                  }}
                  className="w-full bg-[#00a859] hover:bg-[#00924d] text-white font-extrabold py-4 px-6 rounded-2xl shadow-xl shadow-[#00a859]/20 transition-all transform hover:-translate-y-0.5 active:translate-y-0 uppercase text-xs sm:text-sm tracking-wider cursor-pointer animate-pulse-slow text-center"
                >
                  👉 QUERO O COMBO COMPLETO POR R$ 18,90
                </button>

                {/* Continue with Basic */}
                <button
                  onClick={() => {
                    setShowDecoyModal(false);
                    const url = "https://pay.cakto.com.br/xtrakpo_953780";
                    const win = window.open(url, "_blank");
                    if (win) {
                      win.focus();
                    } else {
                      window.location.href = url;
                    }
                  }}
                  className="w-full bg-gray-100 hover:bg-gray-200 text-gray-600 font-semibold py-3 px-6 rounded-xl transition-all uppercase text-[11px] sm:text-xs tracking-wider cursor-pointer text-center"
                >
                  Não, quero apenas as 150 receitas por R$ 9,90 (sem bônus)
                </button>
              </div>

              {/* Close Button "X" */}
              <button
                onClick={() => setShowDecoyModal(false)}
                className="absolute top-2 right-4 text-gray-400 hover:text-gray-600 text-xl font-bold p-1 cursor-pointer"
                aria-label="Fechar"
              >
                ✕
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
