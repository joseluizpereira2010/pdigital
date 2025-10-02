import { ExternalLink, TrendingUp, Users, Award, Target } from 'lucide-react';

export default function Cases() {
  const cases = [
    {
      icon: TrendingUp,
      company: "Loja Virtual Moda Feminina",
      category: "E-commerce",
      description: "Site otimizado para conversão com checkout simplificado e design responsivo que resultou em 300% de aumento nas vendas online.",
      results: [
        "300% aumento nas vendas",
        "85% redução no abandono de carrinho",
        "ROI de 450% em 6 meses"
      ],
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=250&fit=crop",
      color: "from-blue-500 to-purple-600"
    },
    {
      icon: Users,
      company: "Clínica Médica Especializada",
      category: "Saúde",
      description: "Portal médico com agendamento online integrado ao WhatsApp, aumentando significativamente o número de consultas agendadas.",
      results: [
        "250% mais agendamentos",
        "90% satisfação dos pacientes",
        "Tempo de resposta 70% menor"
      ],
      image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=250&fit=crop",
      color: "from-green-500 to-teal-600"
    },
    {
      icon: Award,
      company: "Empresa de Serviços Financeiros",
      category: "Financeiro",
      description: "Site institucional com foco em geração de leads qualificados através de formulários inteligentes e conteúdo estratégico.",
      results: [
        "400% mais leads qualificados",
        "65% taxa de conversão",
        "ROI de 380% no primeiro ano"
      ],
      image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=250&fit=crop",
      color: "from-orange-500 to-red-600"
    },
    {
      icon: Target,
      company: "Restaurante Gourmet",
      category: "Alimentação",
      description: "Plataforma de delivery personalizada com cardápio digital interativo que triplicou os pedidos online do estabelecimento.",
      results: [
        "320% aumento em pedidos online",
        "95% satisfação dos clientes",
        "Ticket médio 40% maior"
      ],
      image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&h=250&fit=crop",
      color: "from-purple-500 to-pink-600"
    }
  ];

  return (
    <section id="cases" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
            Cases de Sucesso em Criação de Sites
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Conheça alguns dos projetos que desenvolvemos e os resultados extraordinários que nossos clientes alcançaram com sites otimizados para conversão.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {cases.map((case_, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-shadow duration-300">
              <div className="relative h-48 overflow-hidden">
                <img
                  src={case_.image}
                  alt={case_.company}
                  className="w-full h-full object-cover"
                />
                <div className={`absolute inset-0 bg-gradient-to-r ${case_.color} opacity-80`}></div>
                <div className="absolute top-4 left-4">
                  <case_.icon className="w-8 h-8 text-white" />
                </div>
                <div className="absolute top-4 right-4 bg-white bg-opacity-20 backdrop-blur-sm px-3 py-1 rounded-full">
                  <span className="text-white text-sm font-medium">{case_.category}</span>
                </div>
              </div>
              
              <div className="p-8">
                <h3 className="text-xl font-bold text-gray-800 mb-3">{case_.company}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{case_.description}</p>
                
                <div className="space-y-3">
                  <h4 className="font-semibold text-gray-800 text-sm uppercase tracking-wide">Resultados:</h4>
                  {case_.results.map((result, idx) => (
                    <div key={idx} className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-sm text-gray-600">{result}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-6 pt-6 border-t border-gray-100">
                  <button className="text-blue-600 hover:text-blue-800 font-medium text-sm flex items-center space-x-1 transition-colors">
                    <span>Ver detalhes do projeto</span>
                    <ExternalLink className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <div className="bg-white p-8 rounded-2xl shadow-lg inline-block">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">
              Pronto para ter resultados assim também?
            </h3>
            <p className="text-gray-600 mb-6">
              Cada projeto é único e desenvolvido especialmente para o seu negócio
            </p>
            <a
              href="#contato"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="bg-gradient-to-r from-blue-600 to-purple-700 hover:from-blue-700 hover:to-purple-800 text-white px-8 py-4 rounded-lg font-semibold transition-all transform hover:scale-105 shadow-lg inline-flex items-center space-x-2"
            >
              <span>Solicitar Orçamento</span>
              <ExternalLink className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
