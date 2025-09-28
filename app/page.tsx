import { Wrench, Settings, RotateCcw, Star, FileText, MapPin, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-slate-800 text-white py-20 px-4">
        <div className="absolute inset-0 bg-gradient-to-r from-slate-800/90 to-slate-700/70"></div>
        <div className="relative max-w-6xl mx-auto">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-8 text-balance">
              Sinds 1992 uw betrouwbare partner in compressoren
            </h1>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 text-lg">
                Offerte aanvragen
              </Button>
              <Button
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-slate-800 px-6 py-3 text-lg bg-transparent"
              >
                Neem contact op
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Wrench className="w-12 h-12 text-slate-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Onderhoud & Service</h3>
              <p className="text-gray-600 text-sm">Professioneel onderhoud voor optimale prestaties</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Settings className="w-12 h-12 text-slate-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Reserve-onderdelen</h3>
              <p className="text-gray-600 text-sm">Originele onderdelen voor alle merken</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <RotateCcw className="w-12 h-12 text-slate-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Schroefcompress of Revisie</h3>
              <p className="text-gray-600 text-sm">Complete revisie en reparatie diensten</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Settings className="w-12 h-12 text-slate-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Alle merken compressoren</h3>
              <p className="text-gray-600 text-sm">Specialist in alle compressor merken</p>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <Image
                src="/smiling-technician-in-blue-uniform-with-compressor.jpg"
                alt="Ervaren technicus"
                width={400}
                height={400}
                className="rounded-lg"
              />
            </div>

            <div>
              <h2 className="text-3xl font-bold mb-6 text-slate-800">
                Meer dan 30 jaar ervaring in de compressortechniek
              </h2>

              <div className="flex items-center mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-orange-400 text-orange-400" />
                ))}
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <FileText className="w-5 h-5 text-slate-600" />
                  <span className="text-gray-700">24 Hectares</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-slate-600" />
                  <span className="text-gray-700">Hoofdkantoor</span>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-slate-600" />
                  <span className="text-gray-700">Van start</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-8 px-4 bg-slate-800 text-white">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex items-center justify-center gap-4">
            <span className="text-lg">Direct service nodig? Bel ons:</span>
            <a href="tel:+31612345678" className="text-xl font-semibold hover:text-orange-400 transition-colors">
              +31 6 12 34 56 78
            </a>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold mb-8 text-slate-800">Onze producten</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-white p-4 rounded-lg shadow-sm">
                <div className="aspect-square bg-gray-200 rounded mb-2"></div>
                <p className="text-sm text-gray-600 text-center">Product {i + 1}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-800 text-white py-8 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-white rounded flex items-center justify-center">
                <span className="text-slate-800 font-bold text-sm">A</span>
              </div>
              <span className="font-bold text-lg">AEROTECH</span>
            </div>
            <div>
              <span className="text-sm">Menu</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
