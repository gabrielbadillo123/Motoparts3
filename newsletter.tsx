import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Mail } from "lucide-react"

export function Newsletter() {
  return (
    <section className="py-16 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center">
          <Mail className="w-16 h-16 text-emerald-400 mx-auto mb-6" />
          <h2 className="font-black text-3xl md:text-4xl mb-4">Mantente Informado</h2>
          <p className="text-xl text-gray-300 mb-8">
            Recibe ofertas exclusivas, nuevos productos y consejos de mantenimiento
          </p>

          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <Input type="email" placeholder="Tu email" className="flex-1 bg-white text-gray-900 border-0" />
            <Button className="bg-emerald-600 hover:bg-emerald-700 px-8">Suscribirse</Button>
          </div>

          <p className="text-sm text-gray-400 mt-4">No spam. Puedes darte de baja en cualquier momento.</p>
        </div>
      </div>
    </section>
  )
}
