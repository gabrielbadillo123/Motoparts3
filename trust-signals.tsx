import { Shield, Truck, Clock, Award } from "lucide-react"

const signals = [
  {
    icon: Shield,
    title: "Garantía de Calidad",
    description: "Productos originales con garantía oficial",
  },
  {
    icon: Truck,
    title: "Envío Rápido",
    description: "Entrega en 24-48h en península",
  },
  {
    icon: Clock,
    title: "Atención 24/7",
    description: "Soporte técnico especializado",
  },
  {
    icon: Award,
    title: "+15 Años",
    description: "Experiencia en el sector",
  },
]

export function TrustSignals() {
  return (
    <section className="py-16 bg-emerald-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-black text-3xl md:text-4xl text-gray-900 mb-4">¿Por Qué Elegirnos?</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Somos especialistas en repuestos y accesorios para motos comerciales
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {signals.map((signal, index) => (
            <div key={index} className="text-center">
              <div className="w-16 h-16 bg-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <signal.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-bold text-xl text-gray-900 mb-2">{signal.title}</h3>
              <p className="text-gray-600">{signal.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-white rounded-2xl p-8 shadow-lg">
          <div className="text-center mb-8">
            <h3 className="font-black text-2xl text-gray-900 mb-4">Marcas Comerciales Disponibles</h3>
            <p className="text-gray-600">
              Trabajamos con repuestos originales y compatibles para las marcas más populares
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 items-center opacity-60">
            <div className="text-center">
              <div className="font-black text-2xl text-gray-800">HONDA</div>
            </div>
            <div className="text-center">
              <div className="font-black text-2xl text-gray-800">YAMAHA</div>
            </div>
            <div className="text-center">
              <div className="font-black text-2xl text-gray-800">KAWASAKI</div>
            </div>
            <div className="text-center">
              <div className="font-black text-2xl text-gray-800">SUZUKI</div>
            </div>
            <div className="text-center">
              <div className="font-black text-2xl text-gray-800">BMW</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
