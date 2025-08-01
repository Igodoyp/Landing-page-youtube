"use client"

import { Button } from "@/components/ui/button"
import { CheckCircle, Brain, Zap, Target, BookOpen, TrendingUp } from "lucide-react"

export default function StudyGuideLanding() {
  // Ya no necesitamos manejar el estado del email ni el envío nosotros mismos
  // Kit se encargará de todo eso
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-600/10 to-teal-600/10"></div>
        <div className="relative max-w-4xl mx-auto px-4 py-16 sm:py-24 text-center">
          <div className="mb-8">
            <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Brain className="w-4 h-4" />
              Guía gratuita de estudio efectivo
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Estudia menos.
              <br />
              <span className="text-emerald-600">Rinde más.</span>
              <br />
              Vive mejor.
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
              Descarga gratis la guía con los <strong>5 cambios</strong> que me permitieron tener el mejor promedio de
              mi carrera, estudiando solo <strong>2 horas al día.</strong>
            </p>
          </div>

          {/* Contenedor para el formulario de Kit */}
          <div className="max-w-md mx-auto mb-8" id="kit-form-container">
            {/* Kit insertará automáticamente el formulario aquí */}
          </div>

          <div className="grid grid-cols-3 gap-8 max-w-lg mx-auto text-center">
            <div>
              <div className="text-2xl font-bold text-emerald-600">2h</div>
              <div className="text-sm text-gray-600">por día</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-emerald-600">5</div>
              <div className="text-sm text-gray-600">cambios clave</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-emerald-600">100%</div>
              <div className="text-sm text-gray-600">efectivo</div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">¿Qué vas a aprender con esta guía?</h2>
          </div>

          <div className="grid gap-6 max-w-3xl mx-auto">
            <div className="flex items-start gap-4 p-6 bg-gradient-to-r from-red-50 to-orange-50 rounded-xl border border-red-100">
              <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <Target className="w-4 h-4 text-red-600" />
              </div>
              <p className="text-gray-800 font-medium">
                Cómo evitar los errores que te hacen perder horas todos los días.
              </p>
            </div>

            <div className="flex items-start gap-4 p-6 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl border border-emerald-100">
              <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <TrendingUp className="w-4 h-4 text-emerald-600" />
              </div>
              <p className="text-gray-800 font-medium">
                La técnica exacta que me llevó a tener el mejor promedio de mi carrera con menos de 2 horas de estudio
                al día.
              </p>
            </div>

            <div className="flex items-start gap-4 p-6 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl border border-purple-100">
              <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <BookOpen className="w-4 h-4 text-purple-600" />
              </div>
              <p className="text-gray-800 font-medium">Por qué estudiar más NO significa rendir mejor.</p>
            </div>

            <div className="flex items-start gap-4 p-6 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl border border-yellow-100">
              <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <CheckCircle className="w-4 h-4 text-yellow-600" />
              </div>
              <p className="text-gray-800 font-medium">Cómo estudiar menos sin culpa (y con mejores resultados).</p>
            </div>

            <div className="flex items-start gap-4 p-6 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl border border-blue-100">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <Zap className="w-4 h-4 text-blue-600" />
              </div>
              <p className="text-gray-800 font-medium">Mis hacks de productividad que te ahorran tiempo real.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Second CTA Section */}
      <section className="py-16 bg-gradient-to-r from-emerald-600 to-teal-600">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <div className="mb-8">
            <div className="inline-flex items-center gap-2 bg-white/20 text-white px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Zap className="w-4 h-4" />
              Empieza a estudiar mejor hoy
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">🔥 Empieza a estudiar mejor hoy.</h2>
          </div>

          {/* Segundo contenedor para el formulario de Kit */}
          <div className="max-w-md mx-auto" id="kit-form-container-2">
            {/* Kit puede insertar otro formulario aquí si lo configuras */}
          </div>
        </div>
      </section>
    </div>
  )
}
