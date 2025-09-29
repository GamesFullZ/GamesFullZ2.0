"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";
import { Eye, EyeOff, Gamepad2, Mail } from "lucide-react";
import ReCAPTCHA from "react-google-recaptcha";
import Link from "next/link";

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [captchaValue, setCaptchaValue] = useState<string | null>(null);
  const recaptchaRef = useRef<ReCAPTCHA>(null);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!captchaValue) {
      toast.error("Por favor completa el captcha");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      toast.error("Las contraseñas no coinciden");
      return;
    }

    if (formData.password.length < 6) {
      toast.error("La contraseña debe tener al menos 6 caracteres");
      return;
    }

    setIsLoading(true);
    
    try {
      const { data, error } = await authClient.signUp.email({
        email: formData.email,
        name: formData.name,
        password: formData.password
      });

      if (error?.code) {
        const errorMap = {
          USER_ALREADY_EXISTS: "Este email ya está registrado"
        } as const;
        
        const message = errorMap[error.code as keyof typeof errorMap] || "Error al crear la cuenta";
        toast.error(message);
        recaptchaRef.current?.reset();
        setCaptchaValue(null);
        return;
      }

      toast.success("¡Cuenta creada! Revisa tu email para verificar tu cuenta.");
      router.push("/login?registered=true");
    } catch (error) {
      toast.error("Error al registrar cuenta. Intenta de nuevo.");
      recaptchaRef.current?.reset();
      setCaptchaValue(null);
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="min-h-screen gamer-gradient-bg flex justify-center items-start p-4 pt-8 md:pt-16">
      <Card className="w-full max-w-md glass-card border border-[rgba(0,208,132,0.25)] shadow-lg">
        <CardHeader className="text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Gamepad2 className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold text-white">
              Games<span className="text-primary">Full</span>
            </span>
          </div>
          <CardTitle className="text-2xl text-white">Crear Cuenta</CardTitle>
          <CardDescription className="text-muted-foreground">
            Únete a la comunidad gaming más grande
          </CardDescription>
        </CardHeader>
        
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-white">Nombre completo</Label>
              <Input
                id="name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                placeholder="Tu nombre completo"
                required
                className="bg-background/60 border-[rgba(0,208,132,0.35)] text-white focus-visible:ring-[var(--color-accent)] focus-visible:ring-2 focus-visible:border-transparent transition-shadow"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="text-white">Email</Label>
              <Input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="tu@email.com"
                required
                className="bg-background/60 border-[rgba(0,208,132,0.35)] text-white focus-visible:ring-[var(--color-accent)] focus-visible:ring-2 focus-visible:border-transparent transition-shadow"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="password" className="text-white">Contraseña</Label>
              <div className="relative">
                <Input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Mínimo 6 caracteres"
                  required
                  autoComplete="off"
                  className="bg-background/60 border-[rgba(0,208,132,0.35)] text-white pr-10 focus-visible:ring-[var(--color-accent)] focus-visible:ring-2 focus-visible:border-transparent transition-shadow"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 p-0 hover:bg-transparent"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4 text-muted-foreground" />
                  ) : (
                    <Eye className="h-4 w-4 text-muted-foreground" />
                  )}
                </Button>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="confirmPassword" className="text-white">Confirmar contraseña</Label>
              <div className="relative">
                <Input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Repite tu contraseña"
                  required
                  autoComplete="off"
                  className="bg-background/60 border-[rgba(0,208,132,0.35)] text-white pr-10 focus-visible:ring-[var(--color-accent)] focus-visible:ring-2 focus-visible:border-transparent transition-shadow"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 p-0 hover:bg-transparent"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? (
                    <EyeOff className="h-4 w-4 text-muted-foreground" />
                  ) : (
                    <Eye className="h-4 w-4 text-muted-foreground" />
                  )}
                </Button>
              </div>
            </div>

            <div className="flex justify-center">
              <ReCAPTCHA
                ref={recaptchaRef}
                sitekey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || "6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI"}
                onChange={setCaptchaValue}
                theme="dark"
              />
            </div>

            <Button 
              type="submit" 
              className="w-full bg-primary hover:bg-primary/90 text-white font-semibold shadow-[0_0_20px_rgba(0,208,132,0.35)] hover:shadow-[0_0_28px_rgba(0,208,132,0.5)]"
              disabled={isLoading || !captchaValue}
            >
              {isLoading ? "Creando cuenta..." : "Crear Cuenta"}
            </Button>
          </form>

          <div className="mt-6 space-y-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground bg-card/50 p-3 rounded-lg">
              <Mail className="h-4 w-4 text-primary" />
              <span>Te enviaremos un email de verificación después del registro</span>
            </div>
            
            <div className="text-center">
              <p className="text-muted-foreground text-sm">
                ¿Ya tienes cuenta?{" "}
                <Link 
                  href="/login" 
                  className="text-primary hover:underline font-medium"
                >
                  Inicia sesión aquí
                </Link>
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}