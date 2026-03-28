import { Search, ShoppingCart, User, Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"

export function Header() {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      {/* Top bar */}
      <div className="bg-emerald-600 text-white py-2">
        <div className="max-w-7xl mx-auto px-4 text-center text-sm">
          🚚 Envío gratis en pedidos superiores a €50 | 📞 Atención al cliente: 900 123 456
        </div>
      </div>

      {/* Main header */}
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-emerald-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-black text-xl">M</span>
            </div>
            <span className="font-black text-2xl text-gray-900">MotoPartes</span>
          </div>

          {/* Search bar */}
          <div className="flex-1 max-w-2xl mx-8">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                placeholder="Buscar repuestos, accesorios, cascos..."
                className="pl-10 pr-4 py-3 w-full border-gray-300 focus:border-emerald-500 focus:ring-emerald-500"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" className="hidden md:flex items-center gap-2">
              <User className="w-5 h-5" />
              Mi Cuenta
            </Button>
            <Button variant="ghost" size="sm" className="relative">
              <ShoppingCart className="w-5 h-5" />
              <Badge className="absolute -top-2 -right-2 bg-emerald-600 text-white text-xs px-1.5 py-0.5">3</Badge>
            </Button>
            <Button variant="ghost" size="sm" className="md:hidden">
              <Menu className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Navigation */}
        <nav className="mt-4 hidden md:block">
          <ul className="flex items-center gap-8 text-sm font-medium">
            <li>
              <a href="#" className="text-emerald-600 hover:text-emerald-700">
                Inicio
              </a>
            </li>
            <li>
              <a href="#" className="text-gray-700 hover:text-emerald-600">
                Cascos
              </a>
            </li>
            <li>
              <a href="#" className="text-gray-700 hover:text-emerald-600">
                Protecciones
              </a>
            </li>
            <li>
              <a href="#" className="text-gray-700 hover:text-emerald-600">
                Repuestos Motor
              </a>
            </li>
            <li>
              <a href="#" className="text-gray-700 hover:text-emerald-600">
                Neumáticos
              </a>
            </li>
            <li>
              <a href="#" className="text-gray-700 hover:text-emerald-600">
                Aceites
              </a>
            </li>
            <li>
              <a href="#" className="text-gray-700 hover:text-emerald-600">
                Accesorios
              </a>
            </li>
            <li>
              <a href="#" className="text-red-600 hover:text-red-700 font-bold">
                Ofertas
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}
