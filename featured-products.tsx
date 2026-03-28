import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Star, ShoppingCart } from "lucide-react"

const products = [
  {
    id: 1,
    name: "Casco Integral AGV K1",
    brand: "AGV",
    price: 189.99,
    originalPrice: 229.99,
    rating: 4.8,
    reviews: 124,
    image: "/black-agv-helmet.png",
    badge: "Bestseller",
  },
  {
    id: 2,
    name: "Pastillas Freno Brembo",
    brand: "Brembo",
    price: 45.99,
    originalPrice: null,
    rating: 4.9,
    reviews: 89,
    image: "/brembo-brake-pads.png",
    badge: "Nuevo",
  },
  {
    id: 3,
    name: "Aceite Motul 7100 10W40",
    brand: "Motul",
    price: 32.99,
    originalPrice: 39.99,
    rating: 4.7,
    reviews: 156,
    image: "/placeholder-oa7kl.png",
    badge: "Oferta",
  },
  {
    id: 4,
    name: "Neumático Michelin Road 5",
    brand: "Michelin",
    price: 159.99,
    originalPrice: null,
    rating: 4.9,
    reviews: 203,
    image: "/placeholder-7na5m.png",
    badge: "Premium",
  },
]

export function FeaturedProducts() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-black text-3xl md:text-4xl text-gray-900 mb-4">Productos Destacados</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Los repuestos y accesorios más populares para las marcas más comerciales
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <Card
              key={product.id}
              className="group cursor-pointer hover:shadow-xl transition-all duration-300 border border-gray-200"
            >
              <CardContent className="p-0">
                <div className="relative overflow-hidden">
                  <img
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <Badge className="absolute top-3 left-3 bg-emerald-600 text-white">{product.badge}</Badge>
                </div>

                <div className="p-6">
                  <div className="mb-2">
                    <span className="text-sm text-gray-500 font-medium">{product.brand}</span>
                  </div>
                  <h3 className="font-bold text-lg text-gray-900 mb-3 line-clamp-2">{product.name}</h3>

                  <div className="flex items-center gap-2 mb-3">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${i < Math.floor(product.rating) ? "text-yellow-400 fill-current" : "text-gray-300"}`}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-gray-600">({product.reviews})</span>
                  </div>

                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <span className="font-black text-xl text-emerald-600">€{product.price}</span>
                      {product.originalPrice && (
                        <span className="text-sm text-gray-500 line-through">€{product.originalPrice}</span>
                      )}
                    </div>
                  </div>

                  <Button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white">
                    <ShoppingCart className="w-4 h-4 mr-2" />
                    Añadir al Carrito
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button
            variant="outline"
            size="lg"
            className="border-emerald-600 text-emerald-600 hover:bg-emerald-600 hover:text-white px-8 bg-transparent"
          >
            Ver Todos los Productos
          </Button>
        </div>
      </div>
    </section>
  )
}
