
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function ManosIndigenas() {
  return (
    <main className="min-h-screen bg-amber-50 p-4 text-brown-900">
      <header className="text-center py-10">
        <h1 className="text-5xl font-bold tracking-tight">Manos Indígenas</h1>
        <p className="text-lg mt-4 max-w-xl mx-auto">
          Artesanía con alma. Hecho a mano por comunidades indígenas con tradición y orgullo.
        </p>
      </header>

      <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 px-4">
        {[1, 2, 3].map((i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.2 }}
          >
            <Card className="rounded-2xl shadow-md">
              <img
                src={`https://source.unsplash.com/400x300/?handmade,craft,indigenous,art${i}`}
                alt="Producto artesanal"
                className="rounded-t-2xl h-48 w-full object-cover"
              />
              <CardContent className="p-4">
                <h3 className="font-semibold text-lg">Producto artesanal #{i}</h3>
                <p className="text-sm mt-1 text-brown-700">
                  Pieza única elaborada por manos indígenas con materiales naturales.
                </p>
                <Button className="mt-3 w-full">Contactar por WhatsApp</Button>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </section>

      <footer className="text-center mt-16 text-sm text-brown-600">
        © {new Date().getFullYear()} Manos Indígenas. Todos los derechos reservados.
      </footer>
    </main>
  );
}
