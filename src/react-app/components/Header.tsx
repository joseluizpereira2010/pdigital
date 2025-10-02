import { Phone } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-gradient-to-r from-blue-600 to-purple-700 text-white shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <div className="text-2xl font-bold">
            Agencia <span className="text-yellow-300">Pereira Digital</span>
          </div>
          <div className="flex items-center space-x-4">
            <a 
              href="tel:+5518997928148" 
              className="flex items-center space-x-2 hover:text-yellow-300 transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span className="hidden md:inline">(18) 99792-8148</span>
            </a>
            <a 
              href="https://wa.me/5518997928148" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-green-500 hover:bg-green-600 px-4 py-2 rounded-lg font-semibold transition-colors"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
