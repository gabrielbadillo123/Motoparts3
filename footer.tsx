import { Facebook, Instagram, Twitter, Youtube } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-emerald-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-black text-xl">M</span>
              </div>
              <span className="font-black text-2xl">MotoPartes</span>
            </div>
            <p className="text-gray-400 mb-6">
              Tu tienda especializada en repuestos y accesorios para motos comerciales. Calidad garantizada y envío
              rápido.
            </p>
            <div className="flex gap-4">
              <Facebook className="w-6 h-6 text-gray-400 hover:text-emerald-400 cursor-pointer" />
              <Instagram className="w-6 h-6 text-gray-400 hover:text-emerald-400 cursor-pointer" />
              <Twitter className="w-6 h-6 text-gray-400 hover:text-emerald-400 cursor-pointer" />
              <Youtube className="w-6 h-6 text-gray-400 hover:text-emerald-400 cursor-pointer" />
            </div>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-bold text-lg mb-6">Categorías</h3>
            <ul className="space-y-3 text-gray-400">
              <li>
                <a href="#" className="hover:text-emerald-400">
                  Cascos
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-emerald-400">
                  Protecciones
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-emerald-400">
                  Repuestos Motor
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-emerald-400">
                  Neumáticos
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-emerald-400">
                  Aceites
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-emerald-400">
                  Accesorios
                </a>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="font-bold text-lg mb-6">Atención al Cliente</h3>
            <ul className="space-y-3 text-gray-400">
              <li>
                <a href="#" className="hover:text-emerald-400">
                  Contacto
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-emerald-400">
                  Envíos y Devoluciones
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-emerald-400">
                  Garantías
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-emerald-400">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-emerald-400">
                  Guía de Tallas
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-lg mb-6">Contacto</h3>
            <div className="space-y-3 text-gray-400">
              <p>📞 900 123 456</p>
              <p>📧 info@motopartes.com</p>
              <p>
                📍 Calle Principal 123
                <br />
                28001 Madrid, España
              </p>
              <p>
                🕒 Lun-Vie: 9:00-18:00
                <br />
                Sáb: 10:00-14:00
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">© 2024 MotoPartes. Todos los derechos reservados.</p>
          <div className="flex gap-6 text-sm text-gray-400 mt-4 md:mt-0">
            <a href="#" className="hover:text-emerald-400">
              Política de Privacidad
            </a>
            <a href="#" className="hover:text-emerald-400">
              Términos y Condiciones
            </a>
            <a href="#" className="hover:text-emerald-400">
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
