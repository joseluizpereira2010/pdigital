import { Search, Share2, Globe, TrendingUp, Users, Zap, ArrowRight } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: Search,
      title: "Google Meu Negócio",
      description: "Otimização completa do seu perfil no Google para aparecer nas buscas locais e atrair mais clientes da sua região."
    },
    {
      icon: Share2,
      title: "Tráfego Pago Redes Sociais",
      description: "Campanhas estratégicas no Facebook, Instagram e Google Ads para gerar leads qualificados e aumentar suas vendas."
    },
    {
      icon: Globe,
      title: "Criação de Sites",
      description: "Sites profissionais otimizados para conversão, responsivos e preparados para ranquear no Google e converter visitantes."
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Primeiro H2 */}
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-6">
            Transformamos Visitas em Vendas com Marketing de Alta Performance
          </h2>
          <p className="text-lg text-gray-600 text-center max-w-4xl mx-auto leading-relaxed">
            Dominamos as estratégias mais avançadas de marketing digital para empresas que querem resultados reais e crescimento consistente. 
            Nossa metodologia exclusiva combina inteligência de mercado, análise comportamental e tecnologia de ponta para criar campanhas 
            que realmente convertem. Cada estratégia é cuidadosamente desenvolvida para o seu negócio específico, garantindo máximo retorno 
            sobre investimento. Nossos clientes experimentam aumentos significativos em leads qualificados, vendas online e reconhecimento de marca, 
            com resultados mensuráveis desde o primeiro mês de trabalho.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => (
            <div key={index} className="bg-gradient-to-br from-blue-50 to-purple-50 p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="bg-blue-600 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                <service.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-4">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed">{service.description}</p>
              
              {service.title === "Criação de Sites" && (
                <div className="mt-6">
                  <a
                    href="#cases"
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById('cases')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="text-blue-600 hover:text-blue-800 font-medium text-sm flex items-center space-x-2 transition-colors group"
                  >
                    <span>Ver Cases de Sucesso</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Segundo H2 */}
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-6">
            Cases de Sucesso que Comprovam Nossa Expertise
          </h2>
          <p className="text-lg text-gray-600 text-center max-w-4xl mx-auto leading-relaxed">
            Mais de 200 empresas já confiaram na Agencia Pereira Digital para revolucionar seus resultados online. Nossa expertise abrange 
            desde pequenos negócios locais até grandes corporações, sempre com foco na geração de receita real e sustentável. 
            Nossos cases incluem aumentos extraordinários: empresas que triplicaram suas vendas online, negócios que reduziram 
            o custo de aquisição de clientes em 60% e marcas que se tornaram referência em seus segmentos. Utilizando as mais avançadas 
            ferramentas de analytics, IA e automação, garantimos que cada real investido gere retorno comprovado e mensurável.
          </p>
        </div>

        {/* Terceiro H2 */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-700 text-white p-12 rounded-2xl">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-6">
            Sistema Proprietário de Marketing de Alto Desempenho
          </h2>
          <p className="text-lg text-center max-w-4xl mx-auto leading-relaxed opacity-90">
            Desenvolvemos um sistema exclusivo que revoluciona a forma como empresas conquistam e convertem clientes online. 
            Nossa metodologia proprietária "Performance Plus" combina inteligência artificial, análise preditiva e automação avançada 
            para criar campanhas que superam consistentemente as expectativas do mercado. Começamos com um diagnóstico 360° do seu negócio, 
            mapeamos o comportamento do seu cliente ideal e criamos jornadas de compra personalizadas que convertem em cada etapa. 
            O resultado? Nossos clientes experimentam crescimento acelerado, com aumentos médios de 250% em vendas e ROI superior a 400%. 
            Esta metodologia já impulsionou mais de R$ 100 milhões em faturamento para empresas de todos os portes.
          </p>
          
          <div className="grid md:grid-cols-3 gap-8 mt-12">
            <div className="text-center">
              <TrendingUp className="w-12 h-12 mx-auto mb-4 text-yellow-300" />
              <div className="text-2xl font-bold mb-2">+250%</div>
              <div className="text-sm opacity-80">Aumento médio em vendas</div>
            </div>
            <div className="text-center">
              <Users className="w-12 h-12 mx-auto mb-4 text-yellow-300" />
              <div className="text-2xl font-bold mb-2">200+</div>
              <div className="text-sm opacity-80">Empresas atendidas</div>
            </div>
            <div className="text-center">
              <Zap className="w-12 h-12 mx-auto mb-4 text-yellow-300" />
              <div className="text-2xl font-bold mb-2">98%</div>
              <div className="text-sm opacity-80">Taxa de satisfação</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
