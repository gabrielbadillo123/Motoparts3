import { Card, CardContent } from "@/components/ui/card"

const categories = [
  {
    name: "Cascos",
    image: "/motorcycle-helmet.png",
    count: "250+ productos",
  },
  {
    name: "Protecciones",
    image: "/placeholder-tiye1.png",
    count: "180+ productos",
  },
  {
    name: "Repuestos Motor",
    image: "/motorcycle-engine-parts.png",
    count: "500+ productos",
  },
  {
    name: "Neumáticos",
    image: "/placeholder-heyrt.png",
    count: "120+ productos",
  },
  {
    name: "Aceites",
    image: "/placeholder-29uqk.png",
    count: "80+ productos",
  },
  {
    name: "Accesorios",
    image: "/motorcycle-accessories.png",
    count: "300+ productos",
  },
]

export function Categories() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-black text-3xl md:text-4xl text-gray-900 mb-4">Categorías Principales</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Encuentra todo lo que necesitas para tu moto en nuestras categorías especializadas
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {categories.map((category) => (
            <Card
              key={category.name}
              className="group cursor-pointer hover:shadow-lg transition-all duration-300 border-0 bg-white"
            >
              <CardContent className="p-6 text-center">
                <div className="mb-4 overflow-hidden rounded-lg">
                  <img
                    src={category.image || "/placeholder.svg"}
                    alt={category.name}
                    className="w-full h-32 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h3 className="font-bold text-lg text-gray-900 mb-2">{category.name}</h3>
                <p className="text-sm text-emerald-600 font-medium">{category.count}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
