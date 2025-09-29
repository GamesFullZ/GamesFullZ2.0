"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { User, Globe, Users, ChevronRight, Sparkles, GamepadIcon, Trophy } from 'lucide-react';

const AboutCards = () => {
  const [expandedCard, setExpandedCard] = useState<number | null>(null);

  const cards = [
    {
      id: 1,
      title: "Sobre Mí",
      icon: User,
      color: "from-blue-500 to-cyan-500",
      brief: "Desarrollador apasionado por los videojuegos",
      content: `¡Hola! Soy un desarrollador full-stack con más de 8 años creando experiencias digitales increíbles. Mi pasión por los videojuegos comenzó con el primer Mario Bros y desde entonces he estado explorando mundos virtuales.

      Mi experiencia incluye desarrollo web moderno, bases de datos, APIs y diseño de interfaces. He trabajado en proyectos desde pequeñas startups hasta grandes corporaciones, siempre enfocándome en crear experiencias de usuario excepcionales.

      Cuando no estoy programando, probablemente me encuentres jugando RPGs épicos, explorando mundos abiertos o descubriendo indies innovadores. Cada juego es una fuente de inspiración para mis proyectos.`,
      stats: [
        { label: "Años Programando", value: "8+" },
        { label: "Proyectos Web", value: "50+" },
        { label: "Juegos Completados", value: "200+" }
      ]
    },
    {
      id: 2,
      title: "Origen de la Web",
      icon: Globe,
      color: "from-emerald-500 to-teal-500",
      brief: "La historia detrás de GamesFull",
      content: `GamesFull nació de una necesidad personal: encontrar juegos de calidad de manera organizada y confiable. Durante años, busqué en múltiples sitios sin encontrar una plataforma que realmente entendiera lo que los gamers necesitamos.

      La idea surgió en 2023 cuando decidí crear la plataforma que siempre quise tener. Comenzó como un proyecto personal de fin de semana, pero rápidamente se convirtió en algo mucho más grande cuando vi el impacto positivo en la comunidad gaming.

      Cada línea de código está pensada para mejorar la experiencia de descubrimiento de juegos. Desde la curaduría de contenido hasta el diseño de la interfaz, todo está optimizado para que encuentres tu próxima aventura gaming de manera simple y efectiva.`,
      stats: [
        { label: "Año de Inicio", value: "2023" },
        { label: "Usuarios Activos", value: "15K+" },
        { label: "Juegos Catalogados", value: "1.2K+" }
      ]
    },
    {
      id: 3,
      title: "Comunidad",
      icon: Users,
      color: "from-purple-500 to-pink-500",
      brief: "Una familia de gamers apasionados",
      content: `Nuestra comunidad es el corazón de GamesFull. Más de 15,000 gamers de todo el mundo se han unido para compartir sus experiencias, recomendar juegos y crear una biblioteca colectiva de conocimiento gaming.

      Lo que hace especial a nuestra comunidad es la diversidad: desde casual gamers hasta speedrunners profesionales, todos encuentran su lugar aquí. Organizamos eventos semanales, discusiones sobre nuevos lanzamientos y ayudamos a conectar jugadores con intereses similares.

      Creemos que los juegos son más que entretenimiento: son arte, narrativa y experiencias que nos conectan. Esta filosofía guía cada interacción en nuestra plataforma, creando un espacio seguro y acogedor para todos los tipos de jugadores.`,
      stats: [
        { label: "Miembros Activos", value: "15K+" },
        { label: "Reseñas Escritas", value: "8.5K+" },
        { label: "Eventos Mensuales", value: "12+" }
      ]
    }
  ];

  const handleExpand = (cardId: number) => {
    setExpandedCard(expandedCard === cardId ? null : cardId);
  };

  return (
    <section className="section gamer-gradient-bg reveal-on-scroll py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-primary/20 border border-primary/30 rounded-full px-4 py-2 mb-6">
            <Sparkles className="w-4 h-4 text-primary animate-pulse" />
            <span className="text-primary text-sm font-medium">Conoce GamesFull</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Más que una <span className="text-primary">Plataforma</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Descubre la historia, la pasión y la comunidad que hacen de GamesFull tu destino gaming definitivo
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {cards.map((card) => {
            const IconComponent = card.icon;
            const isExpanded = expandedCard === card.id;
            
            return (
              <div
                key={card.id}
                className={`card-game group transition-all duration-500 ${
                  isExpanded ? 'md:col-span-2 lg:col-span-3' : ''
                }`}
              >
                <div className="p-6 h-full flex flex-col">
                  {/* Header */}
                  <div className="flex items-center gap-4 mb-6">
                    <div className={`p-3 rounded-xl bg-gradient-to-r ${card.color} transform transition-transform group-hover:scale-110`}>
                      <IconComponent className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-white">{card.title}</h3>
                      <p className="text-muted-foreground text-sm">{card.brief}</p>
                    </div>
                  </div>

                  {/* Content */}
                  <div className={`flex-1 transition-all duration-500 ${isExpanded ? 'mb-6' : 'mb-4'}`}>
                    {isExpanded ? (
                      <div className="space-y-4">
                        <div className="prose prose-invert max-w-none">
                          {card.content.split('\n\n').map((paragraph, index) => (
                            <p key={index} className="text-muted-foreground leading-relaxed">
                              {paragraph.trim()}
                            </p>
                          ))}
                        </div>
                        
                        {/* Stats */}
                        <div className="grid grid-cols-3 gap-4 mt-6 p-4 bg-card/50 rounded-lg border border-border/50">
                          {card.stats.map((stat, index) => (
                            <div key={index} className="text-center">
                              <div className="text-2xl font-bold text-primary">{stat.value}</div>
                              <div className="text-xs text-muted-foreground">{stat.label}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <p className="text-muted-foreground line-clamp-3">
                        {card.content.substring(0, 120)}...
                      </p>
                    )}
                  </div>

                  {/* Action Button */}
                  <Button
                    onClick={() => handleExpand(card.id)}
                    className={`btn-gamer w-full group/btn transition-all duration-300 ${
                      isExpanded ? 'btn-ghost' : ''
                    }`}
                  >
                    <span>{isExpanded ? 'Ver Menos' : 'Leer Más'}</span>
                    <ChevronRight className={`w-4 h-4 ml-2 transition-transform duration-300 group-hover/btn:translate-x-1 ${
                      isExpanded ? 'rotate-90' : ''
                    }`} />
                  </Button>
                </div>

                {/* Animated background effect */}
                <div className={`absolute inset-0 rounded-lg bg-gradient-to-r ${card.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500 pointer-events-none`} />
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center gap-8 p-6 bg-card/30 backdrop-blur-sm rounded-2xl border border-border/50">
            <div className="flex items-center gap-3">
              <GamepadIcon className="w-8 h-8 text-primary" />
              <div className="text-left">
                <div className="text-white font-semibold">¿Listo para explorar?</div>
                <div className="text-muted-foreground text-sm">Únete a nuestra comunidad gaming</div>
              </div>
            </div>
            <Button className="btn-gamer">
              <Trophy className="w-4 h-4 mr-2" />
              Comenzar Aventura
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutCards;