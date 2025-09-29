"use client";

import { useState } from "react";
import { Calendar, Eye, MessageCircle, ChevronRight, Clock, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

interface NewsItem {
  id: number;
  title: string;
  summary: string;
  content: string;
  category: string;
  date: string;
  views: string;
  comments: number;
  image: string;
  isHot?: boolean;
  badge?: {
    text: string;
    type: "new" | "updated" | "breaking";
  };
}

const newsItems: NewsItem[] = [
  {
    id: 1,
    title: "GamesFull Web renovada - Nueva interfaz disponible",
    summary: "Hemos renovado completamente la página para ofrecerte una mejor experiencia de navegación y descarga.",
    content: `La nueva versión de GamesFull está aquí con mejoras significativas para todos nuestros usuarios:

• Diseño completamente renovado con interfaz más moderna y intuitiva
• Navegación mejorada para encontrar juegos más fácilmente
• Sistema de búsqueda optimizado con filtros avanzados
• Mayor velocidad de carga y mejor rendimiento
• Compatibilidad mejorada con dispositivos móviles
• Nueva sección de reseñas y valoraciones de usuarios

El objetivo es hacer que tu experiencia en GamesFull sea más fluida y agradable. Todos los enlaces de descarga funcionan perfectamente y hemos añadido nuevas categorías para organizar mejor el contenido.`,
    category: "Actualización Web",
    date: "26 Sep 2025",
    views: "25.8k",
    comments: 147,
    image: "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=400&h=250&fit=crop",
    isHot: true,
    badge: { text: "NUEVO", type: "new" }
  },
  {
    id: 2,
    title: "Nuevos juegos agregados esta semana",
    summary: "Más de 15 títulos nuevos han sido añadidos a nuestra biblioteca, incluyendo lanzamientos recientes y clásicos.",
    content: `Esta semana hemos expandido significativamente nuestro catálogo de juegos:

• 8 juegos nuevos de 2025 incluyendo títulos AAA y indies
• 5 clásicos remasterizados ahora disponibles
• 3 expansiones y DLCs de juegos populares
• Sección especial de juegos gratuitos actualizada
• Nuevas colecciones temáticas organizadas por género

Destacan títulos como Cyberpunk 2077: Ultimate Edition, Ghost of Tsushima Director's Cut, y Hades II. Todos los archivos han sido verificados y están listos para descarga inmediata.`,
    category: "Nuevos Juegos",
    date: "25 Sep 2025",
    views: "32.1k",
    comments: 203,
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=250&fit=crop",
    badge: { text: "DESTACADO", type: "breaking" }
  },
  {
    id: 3,
    title: "Sistema de solicitudes por TikTok y email activo",
    summary: "Ahora puedes solicitar juegos específicos a través de nuestro TikTok o enviando un correo electrónico.",
    content: `Hemos implementado un nuevo sistema para que puedas solicitar los juegos que buscas:

• Síguenos en TikTok @gamesfullz para solicitudes rápidas
• Envía un email detallando el juego que necesitas
• Respuesta garantizada en menos de 24 horas
• Prioridad a solicitudes de juegos recientes y populares
• Sistema de notificaciones cuando tu solicitud esté lista

Este servicio es completamente gratuito y nos ayuda a saber qué contenido es más demandado por nuestra comunidad. ¡No dudes en contactarnos!`,
    category: "Servicio al Usuario",
    date: "24 Sep 2025",
    views: "18.9k",
    comments: 89,
    image: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=400&h=250&fit=crop",
    badge: { text: "SERVICIO", type: "updated" }
  },
  {
    id: 4,
    title: "Mejoras en velocidades de descarga",
    summary: "Hemos optimizado nuestros servidores para ofrecer descargas más rápidas y estables.",
    content: `Las mejoras en infraestructura ya están activas para todos los usuarios:

• Velocidades de descarga aumentadas hasta 3x más rápidas
• Servidores mirror adicionales para mayor estabilidad
• Sistema de descargas por partes para archivos grandes
• Verificación automática de integridad de archivos
• Soporte para administradores de descarga populares
• Menos interrupciones y mayor tasa de éxito

Estas mejoras son especialmente notables en juegos de gran tamaño como GTA V, Red Dead Redemption 2 y Call of Duty. La experiencia de descarga ahora es más fluida que nunca.`,
    category: "Infraestructura",
    date: "23 Sep 2025",
    views: "28.4k",
    comments: 156,
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400&h=250&fit=crop"
  },
  {
    id: 5,
    title: "Comunidad GamesFull supera los 50,000 usuarios",
    summary: "Celebramos este hito importante con eventos especiales y contenido exclusivo para la comunidad.",
    content: `¡Hemos alcanzado los 50,000 usuarios registrados en GamesFull! Para celebrar:

• Evento especial con descargas ilimitadas por 48 horas
• Acceso anticipado a próximos lanzamientos de juegos
• Sorteo semanal de tarjetas de regalo para gaming
• Nueva sección VIP para usuarios más activos
• Badges especiales para miembros fundadores

Gracias a toda la comunidad por hacer posible este crecimiento. Seguiremos trabajando para ofrecerte el mejor contenido gaming y la experiencia más completa de descarga de juegos.`,
    category: "Comunidad",
    date: "22 Sep 2025",
    views: "41.7k",
    comments: 312,
    image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop",
    badge: { text: "CELEBRACIÓN", type: "breaking" }
  },
  {
    id: 6,
    title: "Guías de instalación y solución de problemas",
    summary: "Nuevas guías paso a paso para ayudarte con la instalación y resolución de problemas comunes.",
    content: `Hemos creado una sección completa de ayuda técnica:

• Guías detalladas de instalación para cada juego
• Soluciones para errores comunes de DirectX y Visual C++
• Tutorial para configurar antivirus y Windows Defender  
• Instrucciones para cracks y activaciones
• Videos explicativos en nuestro canal de YouTube
• Soporte técnico personalizado vía email

Nuestro objetivo es que puedas disfrutar de todos los juegos sin complicaciones técnicas. El 95% de los problemas se resuelven siguiendo nuestras guías actualizadas.`,
    category: "Soporte Técnico",
    date: "21 Sep 2025",
    views: "19.3k",
    comments: 94,
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400&h=250&fit=crop"
  }
];

export default function NewsSection() {
  const [expandedNews, setExpandedNews] = useState<number | null>(null);

  const handleExpand = (newsId: number) => {
    setExpandedNews(expandedNews === newsId ? null : newsId);
  };

  const getBadgeColor = (type: string) => {
    switch (type) {
      case "new": return "bg-success text-white";
      case "updated": return "bg-warning text-white";
      case "breaking": return "bg-red-accent text-white";
      default: return "bg-primary text-white";
    }
  };

  return (
    <section className="section gamer-gradient-bg reveal-on-scroll py-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-primary/20 border border-primary/30 rounded-full px-4 py-2 mb-6">
            <Star className="w-4 h-4 text-primary animate-pulse" />
            <span className="text-primary text-sm font-medium">Últimas Noticias</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Novedades de la <span className="text-primary">Página</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Mantente al día con las últimas actualizaciones, lanzamientos y noticias del mundo gaming
          </p>
        </div>

        {/* News Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
          {newsItems.map((news) => {
            const isExpanded = expandedNews === news.id;
            
            return (
              <article
                key={news.id}
                className={`card-game group transition-all duration-500 overflow-hidden ${
                  isExpanded ? 'lg:col-span-2' : ''
                } ${news.isHot ? 'ring-2 ring-primary/50' : ''}`}
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={news.image} 
                    alt={news.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  {news.badge && (
                    <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-bold ${getBadgeColor(news.badge.type)}`}>
                      {news.badge.text}
                    </div>
                  )}
                  {news.isHot && (
                    <div className="absolute top-4 left-4 flex items-center gap-1 bg-red-accent/90 px-2 py-1 rounded-full">
                      <Star className="w-3 h-3 text-white fill-white" />
                      <span className="text-white text-xs font-bold">HOT</span>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-6">
                  {/* Meta Info */}
                  <div className="flex items-center gap-4 mb-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>{news.date}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Eye className="w-4 h-4" />
                      <span>{news.views}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MessageCircle className="w-4 h-4" />
                      <span>{news.comments}</span>
                    </div>
                    <div className="bg-primary/20 px-2 py-1 rounded text-primary text-xs font-medium">
                      {news.category}
                    </div>
                  </div>

                  {/* Title & Summary */}
                  <h3 className="text-xl font-bold text-white mb-3 leading-tight hover:text-primary transition-colors">
                    {news.title}
                  </h3>
                  
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {news.summary}
                  </p>

                  {/* Expanded Content */}
                  {isExpanded && (
                    <div className="space-y-4 mb-6 p-4 bg-card/30 rounded-lg border border-border/30">
                      {news.content.split('\n\n').map((paragraph, index) => (
                        <div key={index}>
                          {paragraph.includes('•') ? (
                            <ul className="space-y-2">
                              {paragraph.split('\n').map((item, itemIndex) => {
                                if (item.includes('•')) {
                                  return (
                                    <li key={itemIndex} className="flex items-start gap-2 text-muted-foreground">
                                      <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                                      <span>{item.replace('• ', '')}</span>
                                    </li>
                                  );
                                }
                                return null;
                              })}
                            </ul>
                          ) : (
                            <p className="text-muted-foreground leading-relaxed">
                              {paragraph.trim()}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Action Button */}
                  <Button
                    onClick={() => handleExpand(news.id)}
                    className={`btn-gamer w-full group/btn transition-all duration-300 ${
                      isExpanded ? 'btn-ghost' : ''
                    }`}
                  >
                    <Clock className="w-4 h-4 mr-2" />
                    <span>{isExpanded ? 'Ver Menos' : 'Leer Completo'}</span>
                    <ChevronRight className={`w-4 h-4 ml-2 transition-transform duration-300 group-hover/btn:translate-x-1 ${
                      isExpanded ? 'rotate-90' : ''
                    }`} />
                  </Button>
                </div>
              </article>
            );
          })}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Button className="btn-ghost">
            <span>Ver Todas las Noticias</span>
            <ChevronRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
}