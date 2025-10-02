import { Phone, MapPin, MessageCircle } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">
              Agencia <span className="text-yellow-300">Pereira Digital</span>
            </h3>
            <p className="text-gray-300 mb-6">
              Agência de Marketing Digital especializada em conversão e resultados para empresas que buscam crescimento sustentável.
            </p>
            <div className="flex items-center space-x-2 text-gray-300">
              <MapPin className="w-5 h-5" />
              <span>São Paulo, SP</span>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Nossos Serviços</h4>
            <ul className="space-y-2 text-gray-300">
              <li>• Google Meu Negócio</li>
              <li>• Tráfego Pago nas Redes Sociais</li>
              <li>• Criação de Sites</li>
              <li>• SEO Local</li>
              <li>• Automação de Marketing</li>
              <li>• Consultoria Digital</li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Contato</h4>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-blue-400" />
                <div>
                  <div className="font-semibold">Telefone</div>
                  <a href="tel:+5518997928148" className="text-gray-300 hover:text-white transition-colors">
                    (18) 99792-8148
                  </a>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <MessageCircle className="w-5 h-5 text-green-400" />
                <div>
                  <div className="font-semibold">WhatsApp</div>
                  <a 
                    href="https://wa.me/5518997928148" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-gray-300 hover:text-white transition-colors"
                  >
                    +55 18 99792-8148
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-6">
              <a
                href="https://wa.me/5518997928148"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg font-semibold inline-flex items-center space-x-2 transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Falar no WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-300">
              <strong>Agencia Pereira Digital - Agência de Marketing</strong>
            </div>
            <div className="text-gray-400 text-sm">
              © {new Date().getFullYear()} Agencia Pereira Digital. Todos os direitos reservados.
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
