import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function Hero() {
  return (
    <section className="relative bg-gradient-to-r from-gray-900 to-gray-800 text-white overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="/motorcycle-rider-highway.png"
          alt="Motociclista en carretera"
          className="w-full h-full object-cover opacity-40"
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 py-24 md:py-32">
        <div className="max-w-2xl">
          <h1 className="font-black text-4xl md:text-6xl leading-tight mb-6">Gear Up for Adventure</h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 leading-relaxed">
            Unleash Your Ride with Top-Quality Accessories!
          </p>
          <p className="text-lg text-gray-400 mb-10">
            Descubre nuestra selección de repuestos y accesorios para las marcas más comerciales: Honda, Yamaha,
            Kawasaki, Suzuki y más.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              size="lg"
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 text-lg font-semibold"
            >
              Explorar Productos
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-white text-white hover:bg-white hover:text-gray-900 px-8 py-4 text-lg bg-transparent"
            >
              Ver Ofertas
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
