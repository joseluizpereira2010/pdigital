import { ArrowRight, TrendingUp, Target } from 'lucide-react';

export default function Hero() {
  const scrollToForm = () => {
    document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="bg-gradient-to-br from-blue-50 to-purple-50 py-20">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6 leading-tight">
              Agencia Pereira Digital <span className="text-blue-600">especialista em conversão</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Impulsionamos seu negócio com estratégias digitais inteligentes e resultados comprovados. Especialistas em transformar cliques em vendas através de marketing digital de alto desempenho.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={scrollToForm}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold flex items-center justify-center space-x-2 transition-colors shadow-lg"
              >
                <span>Quero Aumentar Minhas Vendas</span>
                <ArrowRight className="w-5 h-5" />
              </button>
              <a
                href="https://wa.me/5518997928148"
                target="_blank"
                rel="noopener noreferrer"
                className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-8 py-4 rounded-lg font-semibold text-center transition-colors"
              >
                Falar no WhatsApp
              </a>
            </div>
            <div className="flex items-center space-x-8 mt-8">
              <div className="flex items-center space-x-2">
                <TrendingUp className="w-6 h-6 text-green-500" />
                <span className="text-sm text-gray-600">+150% ROI médio</span>
              </div>
              <div className="flex items-center space-x-2">
                <Target className="w-6 h-6 text-blue-500" />
                <span className="text-sm text-gray-600">Foco em conversão</span>
              </div>
            </div>
          </div>
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1556761175-b413da4baf72?w=600&h=400&fit=crop"
              alt="Agencia Pereira Digital - Marketing Digital e Conversão"
              className="rounded-xl shadow-2xl"
            />
            <div className="absolute -bottom-6 -right-6 bg-white p-4 rounded-lg shadow-lg">
              <div className="text-2xl font-bold text-blue-600">98%</div>
              <div className="text-sm text-gray-600">Satisfação</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
