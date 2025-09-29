"use client";

import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Rocket, Star, Gamepad2, Sparkles, Mail } from 'lucide-react';

const SignupCtaSection = () => {
  return (
    <section className="section section--accent gamer-gradient-bg reveal-on-scroll py-16 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute top-10 left-10 w-20 h-20 bg-primary/10 rounded-full blur-xl animate-pulse"></div>
      <div className="absolute bottom-10 right-10 w-32 h-32 bg-primary/5 rounded-full blur-2xl animate-pulse delay-1000"></div>
      <div className="absolute top-1/2 left-1/4 w-2 h-2 bg-primary rounded-full animate-ping delay-500"></div>
      <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-primary rounded-full animate-ping delay-700"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-primary/20 border border-primary/30 rounded-full px-6 py-3 mb-8 backdrop-blur-sm">
            <Sparkles className="w-5 h-5 text-primary animate-pulse" />
            <span className="text-primary text-sm font-semibold tracking-wide">SOLICITA JUEGOS</span>
          </div>

          {/* Main Content */}
          <div className="space-y-6 mb-10">
            <h2 className="text-4xl md:text-6xl font-bold text-white leading-tight">
              <span className="inline-flex items-center gap-4">
                <Rocket className="w-12 h-12 md:w-16 md:h-16 text-primary animate-bounce" />
                Solicita juegos por
              </span>
              <br />
              <span className="bg-gradient-to-r from-primary via-primary to-accent bg-clip-text text-transparent animate-pulse">
                Email o TikTok
              </span>
              <span className="inline-flex items-center gap-2 ml-4">
                <Rocket className="w-12 h-12 md:w-16 md:h-16 text-primary animate-bounce delay-300" />
              </span>
            </h2>

            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              ¿No encuentras el juego que buscas? ¡Solicítalo! Envíanos un mensaje por correo electrónico o síguenos en TikTok 
              <span className="inline-flex items-center gap-1 mx-2">
                <Star className="w-6 h-6 text-yellow-400 fill-yellow-400 animate-pulse" />
                <Star className="w-6 h-6 text-yellow-400 fill-yellow-400 animate-pulse delay-100" />
                <Star className="w-6 h-6 text-yellow-400 fill-yellow-400 animate-pulse delay-200" />
              </span>
              <strong className="text-primary">@gamesfullz</strong>
            </p>

            {/* Contact Methods */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mt-8">
              <div className="flex items-center gap-3 bg-card/50 px-6 py-4 rounded-lg border border-border/30 hover:border-primary/50 transition-colors group">
                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Mail className="w-6 h-6 text-primary" />
                </div>
                <div className="text-left">
                  <p className="text-white font-semibold">Correo Electrónico</p>
                  <p className="text-muted-foreground text-sm">Envía tu solicitud por email</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3 bg-card/50 px-6 py-4 rounded-lg border border-border/30 hover:border-primary/50 transition-colors group">
                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                  <svg className="w-6 h-6 text-primary" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19.589 6.686a4.793 4.793 0 0 1-3.77-4.245V2h-7.638v.441a4.793 4.793 0 0 1-3.77 4.245v.617a4.793 4.793 0 0 1 3.77 4.245v.441h7.638v-.441a4.793 4.793 0 0 1 3.77-4.245V6.686z"/>
                  </svg>
                </div>
                <div className="text-left">
                  <p className="text-white font-semibold">TikTok</p>
                  <p className="text-muted-foreground text-sm">@gamesfullz</p>
                </div>
              </div>
            </div>
          </div>

          {/* Response Time Notice */}
          <div className="bg-primary/10 border border-primary/30 rounded-lg p-4 mb-8 max-w-2xl mx-auto">
            <p className="text-primary font-semibold mb-2">📱 Respuesta Garantizada</p>
            <p className="text-sm text-muted-foreground">
              Respondemos todas las solicitudes en menos de 24 horas. Tu juego favorito estará disponible pronto.
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center space-y-3 group">
              <div className="w-16 h-16 mx-auto bg-primary/20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <Star className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-white">Solicitudes Rápidas</h3>
              <p className="text-muted-foreground text-sm">Respuesta en menos de 24 horas</p>
            </div>

            <div className="text-center space-y-3 group">
              <div className="w-16 h-16 mx-auto bg-primary/20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <Gamepad2 className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-white">Cualquier Juego</h3>
              <p className="text-muted-foreground text-sm">Desde AAA hasta indies, lo tenemos</p>
            </div>

            <div className="text-center space-y-3 group">
              <div className="w-16 h-16 mx-auto bg-primary/20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <Sparkles className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-white">Totalmente Gratis</h3>
              <p className="text-muted-foreground text-sm">Servicio sin costo adicional</p>
            </div>
          </div>
        </div>
      </div>

      {/* Additional decorative elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 pointer-events-none"></div>
    </section>
  );
};

export default SignupCtaSection;