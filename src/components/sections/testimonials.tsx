"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Quote, Star, GamepadIcon, Trophy, Heart } from 'lucide-react';

const Testimonials = () => {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: "María González",
      username: "@mariagamer93",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b047?w=150&h=150&fit=crop&crop=face",
      role: "Casual Gamer",
      location: "Barcelona, España",
      rating: 5,
      content: "GamesFull cambió completamente mi forma de descubrir juegos. Antes perdía horas buscando en múltiples sitios, ahora encuentro exactamente lo que busco en minutos. La curaduría de contenido es excepcional.",
      gamesFavorite: "Stardew Valley, Animal Crossing",
      memberSince: "2023"
    },
    {
      id: 2,
      name: "Alex Chen",
      username: "@alexproXD",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      role: "Competitive Player",
      location: "Madrid, España",
      rating: 5,
      content: "Como jugador competitivo, necesito estar al día con los últimos lanzamientos y actualizaciones. GamesFull me mantiene informado de todo lo relevante en el mundo gaming. Su sección de 'actualizados' es oro puro.",
      gamesFavorite: "CS2, Valorant, Apex",
      memberSince: "2023"
    },
    {
      id: 3,
      name: "Sophie Martin",
      username: "@sophieindiegames",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      role: "Indie Game Enthusiast",
      location: "Valencia, España",
      rating: 5,
      content: "Soy una fanática de los juegos indie y GamesFull tiene la mejor selección que he visto. Descubrí joyas ocultas que jamás habría encontrado por mi cuenta. La comunidad aquí realmente entiende los buenos juegos.",
      gamesFavorite: "Hades, Celeste, Hollow Knight",
      memberSince: "2024"
    },
    {
      id: 4,
      name: "David Rodríguez",
      username: "@davidrpgmaster",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      role: "RPG Collector",
      location: "Sevilla, España",
      rating: 5,
      content: "Llevo 15 años coleccionando RPGs y esta es la mejor plataforma que he usado. Las descripciones son detalladas, las capturas de pantalla de calidad y la organización por colecciones es genial para encontrar series completas.",
      gamesFavorite: "The Witcher 3, Elden Ring",
      memberSince: "2023"
    },
    {
      id: 5,
      name: "Luna Kawaii",
      username: "@lunakawaiigamer",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face",
      role: "Anime Games Fan",
      location: "Bilbao, España",
      rating: 5,
      content: "¡GamesFull tiene los mejores juegos de anime y JRPG! La interfaz es súper bonita y fácil de usar. Me encanta poder dejar reseñas y ver qué piensan otros fans. La comunidad es muy respetuosa y apasionada.",
      gamesFavorite: "Genshin Impact, Persona 5",
      memberSince: "2024"
    },
    {
      id: 6,
      name: "Carlos Vega",
      username: "@carlosretrogamer",
      avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&h=150&fit=crop&crop=face",
      role: "Retro Gaming Expert",
      location: "Zaragoza, España",
      rating: 5,
      content: "Increíble encontrar una plataforma que no solo se enfoca en lo nuevo, sino que también respeta los clásicos. Tienen una sección de 'remasters' y 'actualizados' que es perfecta para nosotros los retrogamers.",
      gamesFavorite: "Pac-Man, Street Fighter",
      memberSince: "2023"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="section py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-primary/20 border border-primary/30 rounded-full px-4 py-2 mb-6">
            <Heart className="w-4 h-4 text-primary animate-pulse" />
            <span className="text-primary text-sm font-medium">Testimonios Reales</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Lo que dice nuestra <span className="text-primary">Comunidad</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Miles de gamers confían en GamesFull para descubrir sus próximas aventuras
          </p>
        </div>

        {/* Main Testimonial */}
        <div className="max-w-4xl mx-auto mb-12">
          <Card className="card-game border-primary/20">
            <CardContent className="p-8">
              <div className="flex items-start gap-6">
                <Quote className="w-12 h-12 text-primary/30 flex-shrink-0 mt-2" />
                <div className="flex-1">
                  <blockquote className="text-xl md:text-2xl text-white leading-relaxed mb-6">
                    "{testimonials[activeTestimonial].content}"
                  </blockquote>
                  
                  <div className="flex items-center gap-4">
                    <Avatar className="w-16 h-16 border-2 border-primary/30">
                      <AvatarImage src={testimonials[activeTestimonial].avatar} />
                      <AvatarFallback>{testimonials[activeTestimonial].name[0]}</AvatarFallback>
                    </Avatar>
                    
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="text-white font-semibold">{testimonials[activeTestimonial].name}</h4>
                        <span className="text-muted-foreground text-sm">{testimonials[activeTestimonial].username}</span>
                      </div>
                      
                      <div className="flex items-center gap-4 mb-2">
                        <div className="flex items-center gap-1">
                          {[...Array(testimonials[activeTestimonial].rating)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                          ))}
                        </div>
                        <Badge variant="outline" className="text-xs">
                          <Trophy className="w-3 h-3 mr-1" />
                          {testimonials[activeTestimonial].role}
                        </Badge>
                      </div>
                      
                      <div className="text-sm text-muted-foreground">
                        <span>📍 {testimonials[activeTestimonial].location}</span>
                        <span className="mx-2">•</span>
                        <span>🎮 {testimonials[activeTestimonial].gamesFavorite}</span>
                        <span className="mx-2">•</span>
                        <span>Miembro desde {testimonials[activeTestimonial].memberSince}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Testimonial Navigation */}
        <div className="flex justify-center gap-2 mb-12">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveTestimonial(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === activeTestimonial 
                  ? 'bg-primary scale-125' 
                  : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'
              }`}
            />
          ))}
        </div>

        {/* Secondary Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.slice(0, 3).map((testimonial) => (
            <Card key={testimonial.id} className="border border-border/50 hover:border-primary/30 transition-colors">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Avatar className="w-12 h-12">
                    <AvatarImage src={testimonial.avatar} />
                    <AvatarFallback>{testimonial.name[0]}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h5 className="text-white font-medium">{testimonial.name}</h5>
                    <div className="flex items-center gap-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-3 h-3 fill-primary text-primary" />
                      ))}
                    </div>
                  </div>
                </div>
                
                <p className="text-muted-foreground text-sm leading-relaxed mb-3">
                  "{testimonial.content.substring(0, 120)}..."
                </p>
                
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <GamepadIcon className="w-3 h-3" />
                  <span>{testimonial.gamesFavorite.split(',')[0]}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-16 p-8 bg-card/30 backdrop-blur-sm rounded-2xl border border-border/50">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-3xl font-bold text-primary mb-1">4.9★</div>
              <div className="text-sm text-muted-foreground">Calificación promedio</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-1">15K+</div>
              <div className="text-sm text-muted-foreground">Usuarios activos</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-1">8.5K+</div>
              <div className="text-sm text-muted-foreground">Reseñas escritas</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-1">99%</div>
              <div className="text-sm text-muted-foreground">Satisfacción</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;