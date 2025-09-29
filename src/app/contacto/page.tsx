import NavigationHeader from "@/components/sections/navigation-header";
import Footer from "@/components/sections/footer";
import { Mail, MapPin, Phone, MessageCircle } from "lucide-react";
import ContactDynamicForm from "@/components/contact/ContactDynamicForm";

export default function ContactoPage() {
  return (
    <div className="min-h-screen bg-background">
      <NavigationHeader />
      
      <main className="relative">
        {/* Hero Section */}
        <section className="bg-gradient-to-b from-secondary/50 to-background py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-4">
              <span className="text-primary">Contacto</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              ¿Tienes alguna pregunta o sugerencia? Nos encantaría saber de ti. Ponte en contacto con nosotros.
            </p>
            {/* Quick intent buttons */}
            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <button
                type="button"
                className="inline-flex items-center justify-center rounded-lg px-5 py-2.5 text-white shadow-md transition-all hover:scale-[1.02] focus-ring blue-gradient-135"
                title="Reportar un problema"
              >
                <span className="font-semibold">Tengo un problema</span>
              </button>
              <button
                type="button"
                className="inline-flex items-center justify-center rounded-lg px-5 py-2.5 text-white shadow-md transition-all hover:scale-[1.02] focus-ring"
                style={{ background: "linear-gradient(135deg, #ef4444, #dc2626)" }}
                title="Consulta general"
              >
                <span className="font-semibold">Consulta general</span>
              </button>
              <button
                type="button"
                className="inline-flex items-center justify-center rounded-lg px-5 py-2.5 text-white shadow-md transition-all hover:scale-[1.02] focus-ring"
                style={{ background: "linear-gradient(135deg, #22c55e, #16a34a)" }}
                title="Negocios / Colaboraciones"
              >
                <span className="font-semibold">Negocios</span>
              </button>
            </div>
          </div>
        </section>
        
        <div className="container mx-auto px-4 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <ContactDynamicForm />
            
            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-semibold text-foreground mb-6">Información de contacto</h2>
                <p className="text-muted-foreground mb-8">
                  Estamos aquí para ayudarte. No dudes en contactarnos a través de cualquiera de estos medios.
                </p>
              </div>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-primary/10 p-3 rounded-lg">
                    <Mail className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">TikTok</h3>
                    <p className="text-muted-foreground">Síguenos para contenido gaming</p>
                    <p className="text-primary hover:text-primary/80 cursor-pointer">@gamesfull_oficial</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="bg-primary/10 p-3 rounded-lg">
                    <MapPin className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Horario de atención</h3>
                    <p className="text-muted-foreground">Viernes, Sábados y Domingos</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-primary/5 rounded-lg p-6 border border-primary/20">
                <h3 className="font-semibold text-foreground mb-2">Respuesta rápida</h3>
                <p className="text-muted-foreground text-sm">
                  Respondemos a todos los mensajes en un plazo máximo de 24 horas durante nuestro horario de atención los fines de semana.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}