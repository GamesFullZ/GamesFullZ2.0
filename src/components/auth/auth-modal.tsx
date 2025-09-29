"use client";

import { useState, useEffect } from "react";
import { X } from "lucide-react";
import { authClient, useSession } from "@/lib/auth-client";
import { toast } from "sonner";

export type AuthMode = "login" | "register";

interface AuthModalProps {
  open: boolean;
  mode?: AuthMode;
  onClose: () => void;
  onSwitchMode?: (mode: AuthMode) => void;
}

export const AuthModal = ({ open, mode = "login", onClose, onSwitchMode }: AuthModalProps) => {
  const [currentMode, setCurrentMode] = useState<AuthMode>(mode);
  const [loading, setLoading] = useState(false);
  const { data: session } = useSession();

  useEffect(() => { setCurrentMode(mode); }, [mode]);
  useEffect(() => { if (session?.user && open) onClose(); }, [session, open, onClose]);

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget as HTMLFormElement;
    const email = (form.elements.namedItem("email") as HTMLInputElement)?.value;
    const password = (form.elements.namedItem("password") as HTMLInputElement)?.value;
    const rememberMe = (form.elements.namedItem("remember") as HTMLInputElement)?.checked;

    setLoading(true);
    const { data, error } = await authClient.signIn.email({ email, password, rememberMe, callbackURL: "/" });
    setLoading(false);

    if (error?.code) {
      toast.error("Credenciales inválidas. Verifica que ya tengas cuenta y vuelve a intentarlo.");
      return;
    }
    if (data?.session?.token) {
      localStorage.setItem("bearer_token", data.session.token);
    }
    toast.success("Bienvenido de nuevo ✨");
    onClose();
  };

  const handleRegister = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget as HTMLFormElement;
    const name = (form.elements.namedItem("name") as HTMLInputElement)?.value;
    const email = (form.elements.namedItem("email") as HTMLInputElement)?.value;
    const password = (form.elements.namedItem("password") as HTMLInputElement)?.value;
    const password2 = (form.elements.namedItem("password2") as HTMLInputElement)?.value;

    if (password !== password2) {
      toast.error("Las contraseñas no coinciden");
      return;
    }

    setLoading(true);
    const { data, error } = await authClient.signUp.email({ email, password, name });
    setLoading(false);

    if (error?.code) {
      const errorMap: Record<string, string> = { USER_ALREADY_EXISTS: "El email ya está registrado" };
      toast.error(errorMap[error.code] || "Registro fallido");
      return;
    }

    toast.success("¡Cuenta creada! Revisa tu correo para verificar.");
    setCurrentMode("login");
    onSwitchMode?.("login");
  };

  if (!open) return null;

  return (
    <div className="modal-overlay grid place-items-center p-4">
      <div className="modal-panel w-full max-w-md p-6 md:p-8 relative animate-in fade-in zoom-in-95">
        <button onClick={onClose} className="absolute right-3 top-3 rounded-md p-2 hover:bg-white/5">
          <X className="h-5 w-5" />
        </button>

        <div className="mb-6 text-center">
          <h2 className="text-2xl font-bold">{currentMode === "login" ? "Iniciar sesión" : "Crear cuenta"}</h2>
          <p className="text-sm text-muted-foreground mt-1">
            {currentMode === "login" ? "Accede para disfrutar de toda la experiencia." : "Regístrate para puntuar y comentar juegos."}
          </p>
        </div>

        {currentMode === "login" ? (
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm mb-2">Email</label>
              <input name="email" type="email" placeholder="tucorreo@example.com" className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground focus-animated" />
            </div>
            <div>
              <label className="block text-sm mb-2">Contraseña</label>
              <input name="password" type="password" autoComplete="off" placeholder="••••••••" className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground focus-animated" />
            </div>
            <div className="flex items-center justify-between">
              <label className="inline-flex items-center gap-2 text-sm text-muted-foreground">
                <input type="checkbox" name="remember" /> Recuérdame
              </label>
              <button type="button" onClick={() => { setCurrentMode("register"); onSwitchMode?.("register"); }} className="text-sm link-gamer">Crear cuenta</button>
            </div>
            <button type="submit" className={`w-full btn-gamer ${loading ? "is-loading" : ""}`} disabled={loading}>
              {loading ? "Ingresando..." : "Ingresar"}
            </button>
          </form>
        ) : (
          <form onSubmit={handleRegister} className="space-y-4">
            <div>
              <label className="block text-sm mb-2">Nombre</label>
              <input name="name" type="text" placeholder="Tu nombre" className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground focus-animated" />
            </div>
            <div>
              <label className="block text-sm mb-2">Email</label>
              <input name="email" type="email" placeholder="tucorreo@example.com" className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground focus-animated" />
            </div>
            <div>
              <label className="block text-sm mb-2">Contraseña</label>
              <input name="password" type="password" autoComplete="off" placeholder="••••••••" className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground focus-animated" />
            </div>
            <div>
              <label className="block text-sm mb-2">Repetir contraseña</label>
              <input name="password2" type="password" autoComplete="off" placeholder="••••••••" className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground focus-animated" />
            </div>
            <div className="text-right">
              <button type="button" onClick={() => { setCurrentMode("login"); onSwitchMode?.("login"); }} className="text-sm link-gamer">Ya tengo cuenta</button>
            </div>
            <button type="submit" className={`w-full btn-gamer ${loading ? "is-loading" : ""}`} disabled={loading}>
              {loading ? "Creando cuenta..." : "Registrarme"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default AuthModal;