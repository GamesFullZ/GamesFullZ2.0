import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";

interface GameESDetail {
  id: number;
  titulo: string;
  descripcion: string;
  fecha_lanzamiento: number;
  ultima_actualizacion: number;
  version?: string | null;
  tamano: number;
  licencia: string;
  idiomas: string[];
  generos: string[];
  imagen_portada: string;
  banner: string;
  videos: string[];
  precio: number;
  descargas: number;
  likes: number;
  rating_global: number; // 0-5 average
  slug: string;
  vistas: number;
  // New fields
  distribuidor?: string | null;
  requisitos_minimos?: Record<string, any> | null;
  requisitos_recomendados?: Record<string, any> | null;
  rating_detallado?: Partial<Record<"gameplay" | "historia" | "musica" | "graficos", number>> | null;
  capturas?: string[] | null;
  info_extra?: string | null;
  clasificacion?: any | null; // could be {sistema, valor} or {pegi, esrb}
  enlaces_descarga?: Array<{ tipo: string; url: string; nombre?: string }>| null;
  cover_url?: string; // optional cover url support
}

function avgRatingFromDetailed(rd?: GameESDetail["rating_detallado"] | null): number | undefined {
  if (!rd) return undefined;
  const vals = [rd.gameplay, rd.historia, rd.musica, rd.graficos].filter(
    (v): v is number => typeof v === "number"
  );
  if (!vals.length) return undefined;
  const avg = vals.reduce((a, b) => a + b, 0) / vals.length;
  return Math.max(0, Math.min(5, Number(avg.toFixed(1))));
}

function normPct(r: number) { return `${(r / 5) * 100}%`; }

function asClasificacionText(c: any): string | null {
  if (!c) return null;
  if (c.sistema && c.valor) return `${c.sistema}: ${c.valor}`;
  if (c.pegi || c.esrb) {
    const parts = [] as string[];
    if (c.pegi) parts.push(`PEGI: ${c.pegi}`);
    if (c.esrb) parts.push(`ESRB: ${c.esrb}`);
    return parts.join(" · ");
  }
  return null;
}

// Direct DB access to avoid server-side fetch failures
import { recursos } from "@/data/data";

function safeJSONParse<T = any>(val: any, fallback: T): T {
  if (!val) return fallback;
  if (typeof val === "object") return val as T;
  try { return JSON.parse(String(val)) as T; } catch { return fallback; }
}

// Parse requisitos HTML string like "SO: ...<br>Procesador: ...<br>Memoria: ...<br>Gráficos: ...<br>Almacenamiento: 70 GB"
function parseRequisitosFromHtml(html?: string) {
  if (!html) return null as Record<string, string> | null;
  const text = html
    .replace(/<br\s*\/?>(\n)?/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .trim();
  const lines = text.split(/\n+/).map(l => l.trim()).filter(Boolean);
  const out: Record<string, string> = {};
  for (const ln of lines) {
    const [k, ...rest] = ln.split(":");
    if (!k || rest.length === 0) continue;
    const key = k.toLowerCase();
    const val = rest.join(":").trim();
    if (key.includes("so")) out.so = val;
    else if (key.includes("procesador")) out.cpu = val;
    else if (key.includes("memoria")) out.ram = val;
    else if (key.includes("gráficos") || key.includes("graficos")) out.gpu = val;
    else if (key.includes("almacenamiento") || key.includes("espacio")) out.espacio = val;
    else out[key] = val;
  }
  return Object.keys(out).length ? out : null;
}

function extractSizeGB(espacio?: string): number | undefined {
  if (!espacio) return undefined;
  const m = espacio.match(/([\d,.]+)\s*(gb|mb|tb)/i);
  if (!m) return undefined;
  const num = parseFloat(m[1].replace(",", "."));
  const unit = m[2].toLowerCase();
  if (unit === "tb") return Math.round(num * 1024);
  if (unit === "mb") return Math.max(1, Math.round(num / 1024));
  return Math.round(num);
}

export default async function GameDetailBySlugPage({ params, searchParams }: { params: { id: string }, searchParams?: { [k: string]: string | string[] | undefined } }) {
  // Although the folder param is named `id`, it can be a slug. API supports id or slug.
  const idOrSlug = params.id;
  const reqMode = (typeof searchParams?.req === "string" ? searchParams?.req : undefined) as ("minimos"|"recomendados"|undefined);

  try {
    // Cargar desde data.js (sin BD). Solo soportamos acceso por id numérico.
    const isNumericId = !isNaN(parseInt(idOrSlug)) && parseInt(idOrSlug) > 0;
    const recurso = isNumericId ? recursos.find(r => r.id === parseInt(idOrSlug)) : undefined;

    if (!recurso) {
      return (
        <div className="min-h-screen gamer-gradient-bg">
          <div className="container py-6">
            <div className="mb-6">
              <Link href="/juegos" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
                ← Volver a Juegos
              </Link>
            </div>
            <div className="rounded-xl glass-card p-6">
              <h2 className="h3">No se encontró el juego</h2>
              <p className="text-sm text-muted-foreground mt-2">Revisa el enlace o vuelve al catálogo.</p>
            </div>
          </div>
        </div>
      );
    }

    // Parse requisitos y tamaño desde el HTML del recurso
    const parsedReq = parseRequisitosFromHtml(recurso.requisitos);
    const inferredSize = extractSizeGB(parsedReq?.espacio);

    // Adaptar recurso estático al modelo esperado por la UI
    const game: GameESDetail = {
      id: recurso.id,
      titulo: recurso.nombre,
      descripcion: recurso.descripcion,
      fecha_lanzamiento: Date.now(),
      ultima_actualizacion: Date.now(),
      version: null,
      tamano: typeof inferredSize === 'number' ? inferredSize : 0,
      licencia: "",
      idiomas: ["No especificado"],
      generos: ["No especificado"],
      imagen_portada: recurso.imagen,
      banner: recurso.imagen,
      videos: [],
      precio: 0,
      descargas: recurso.downloads ?? 0,
      likes: 0,
      rating_global: (typeof recurso.rating === 'string' ? recurso.rating.replace(/[^⭐]/g, '').length : 0),
      slug: String(recurso.id),
      vistas: 0,
      distribuidor: "No especificado",
      requisitos_minimos: parsedReq,
      requisitos_recomendados: null,
      rating_detallado: null,
      capturas: null,
      info_extra: null,
      clasificacion: { sistema: "Clasificación", valor: "No especificada" },
      enlaces_descarga: [
        recurso.links?.direct ? { tipo: 'directo', url: recurso.links.direct } : undefined,
        recurso.links?.mediafire ? { tipo: 'acortador', url: recurso.links.mediafire } : undefined,
      ].filter(Boolean) as Array<{ tipo: string; url: string; nombre?: string }>,
      cover_url: recurso.imagen,
    };

    const detailedAvg = avgRatingFromDetailed(game.rating_detallado);
    const effective = typeof detailedAvg === "number" && detailedAvg > 0 ? detailedAvg : Math.max(0, Math.min(5, Number((game.rating_global || 0).toFixed(1))));
    const gallery = (Array.isArray(game.capturas) && game.capturas.length > 0)
      ? game.capturas.slice(0, 6)
      : [game.imagen_portada];

    const clasifText = asClasificacionText(game.clasificacion);

    const minReq = game.requisitos_minimos || undefined;
    const recReq = game.requisitos_recomendados || undefined;
    const activeReq = reqMode === "recomendados" ? recReq : minReq;
    const otherReq = reqMode === "recomendados" ? minReq : recReq;

    const reqToggleHref = (mode: "minimos" | "recomendados") => {
      const sp = new URLSearchParams();
      sp.set("req", mode);
      return `/juegos/${encodeURIComponent(game.slug)}?${sp.toString()}`;
    };

    // Compute specific download links: direct and shortener
    const directLink = Array.isArray(game.enlaces_descarga)
      ? game.enlaces_descarga.find((e) => e.tipo === "directo")
      : undefined;
    const shortLink = Array.isArray(game.enlaces_descarga)
      ? game.enlaces_descarga.find((e) => e.tipo === "acortador")
      : undefined;

    return (
      <div className="min-h-screen gamer-gradient-bg">
        <div className="container py-6">
          <div className="mb-6">
            <Link href="/juegos" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              ← Volver a Juegos
            </Link>
          </div>

          {/* Header */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Cover */}
            <div className="md:col-span-1">
              <div className="relative overflow-hidden rounded-xl glass-card">
                <div className="relative aspect-[193/288]">
                  <Image src={game.cover_url || game.imagen_portada} alt={game.titulo} fill className="object-cover" sizes="(max-width:768px) 100vw, 33vw" />
                </div>
              </div>
              {/* Quick stats on mobile */}
              <div className="mt-4 flex items-center gap-3 md:hidden">
                <div className="inline-flex items-center gap-2 glass-card px-3 py-2 text-sm">
                  👁️ {Intl.NumberFormat().format(game.vistas)} vistas
                </div>
                <div className="inline-flex items-center gap-2 glass-card px-3 py-2 text-sm">
                  ⬇️ {Intl.NumberFormat().format(game.descargas)} descargas
                </div>
              </div>
            </div>

            {/* Info */}
            <div className="md:col-span-2">
              <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3">{game.titulo}</h1>
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <span className="inline-flex items-center gap-2 glass-card px-3 py-1.5 text-sm">👁️ {Intl.NumberFormat().format(game.vistas)} vistas</span>
                <span className="inline-flex items-center gap-2 glass-card px-3 py-1.5 text-sm">⬇️ {Intl.NumberFormat().format(game.descargas)} descargas</span>
                <span className="inline-flex items-center gap-2 glass-card px-3 py-1.5 text-sm">Actualizado: {new Date(game.ultima_actualizacion).toLocaleDateString()}</span>
                {game.version && (
                  <span className="inline-flex items-center gap-2 glass-card px-3 py-1.5 text-sm">Versión: {game.version}</span>
                )}
                {typeof game.tamano === 'number' && (
                  <span className="inline-flex items-center gap-2 glass-card px-3 py-1.5 text-sm">Tamaño: {game.tamano} GB</span>
                )}
                {game.licencia && (
                  <span className="inline-flex items-center gap-2 glass-card px-3 py-1.5 text-sm">Licencia: {game.licencia}</span>
                )}
              </div>

              {/* Calificación (5 estrellas) */}
              <div className="mb-6">
                <div className="flex items-center gap-3">
                  <div className="relative inline-flex">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="h-5 w-5 text-muted-foreground" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
                      </svg>
                    ))}
                    <div className="absolute inset-0 overflow-hidden" style={{ width: normPct(effective) }}>
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <svg key={i} className="h-5 w-5 text-primary fill-current" viewBox="0 0 24 24">
                            <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
                          </svg>
                        ))}
                      </div>
                    </div>
                  </div>
                  <span className="text-sm text-muted-foreground">{effective.toFixed(1)} / 5</span>
                </div>
                {game.rating_detallado && (
                  <div className="mt-2 text-xs text-muted-foreground">
                    {Object.entries(game.rating_detallado).map(([k, v]) => (
                      typeof v === 'number' ? <span key={k} className="mr-3 capitalize">{k}: {v.toFixed(1)}</span> : null
                    ))}
                  </div>
                )}
              </div>

              {/* Descripción */}
              <div className="prose prose-invert max-w-none">
                <h2 className="h3 mb-3">Descripción</h2>
                <p className="text-body-lg whitespace-pre-line">
                  {game.descripcion || "Sin descripción disponible por el momento."}
                </p>
              </div>

              {/* Galería de capturas */}
              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-xl glass-card p-5">
                  <h3 className="h3 mb-3">Descarga directa</h3>
                  {directLink ? (
                    <a href={directLink.url} target="_blank" rel="noopener noreferrer" className="btn-gamer btn-download--green">
                      Abrir enlace directo
                    </a>
                  ) : (
                    <div className="text-sm text-muted-foreground">No disponible</div>
                  )}
                </div>
                <div className="rounded-xl glass-card p-5">
                  <h3 className="h3 mb-3">Descarga con acortador</h3>
                  {shortLink ? (
                    <a href={shortLink.url} target="_blank" rel="noopener noreferrer" className="btn-gamer btn-download--red">
                      Abrir enlace con acortador
                    </a>
                  ) : (
                    <div className="text-sm text-muted-foreground">No disponible</div>
                  )}
                </div>
              </div>

              {/* Extra meta grid */}
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="rounded-xl glass-card p-4">
                  <div className="text-sm text-muted-foreground">Publicado</div>
                  <div className="mt-1 font-semibold">{new Date(game.fecha_lanzamiento).toLocaleDateString()}</div>
                </div>
                <div className="rounded-xl glass-card p-4">
                  <div className="text-sm text-muted-foreground">Distribuidor</div>
                  <div className="mt-1 font-semibold">{game.distribuidor || '—'}</div>
                </div>
                <div className="rounded-xl glass-card p-4">
                  <div className="text-sm text-muted-foreground">Clasificación</div>
                  <div className="mt-1 font-semibold">{clasifText || '—'}</div>
                </div>
              </div>

              {/* Requisitos del sistema con toggle */}
              <div className="mt-8 rounded-xl glass-card p-5">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="h4">Requisitos del sistema</h4>
                  <div className="flex items-center gap-2 text-sm">
                    {reqMode === 'recomendados' ? (
                      <Link href={reqToggleHref('minimos')} className="btn-ghost">Ver mínimos</Link>
                    ) : (
                      recReq ? <Link href={reqToggleHref('recomendados')} className="btn-ghost">Ver recomendados</Link> : null
                    )}
                  </div>
                </div>
                <div>
                  <h5 className="h5 mb-2">{reqMode === 'recomendados' ? 'Recomendados' : 'Mínimos'}</h5>
                  <ul className="text-sm text-muted-foreground space-y-1 list-disc pl-5">
                    {activeReq?.so ? <li>SO: {activeReq.so}</li> : (reqMode !== 'recomendados' && !minReq ? <li>SO: —</li> : null)}
                    {activeReq?.cpu ? <li>CPU: {activeReq.cpu}</li> : (reqMode !== 'recomendados' && !minReq ? <li>CPU: —</li> : null)}
                    {(activeReq?.ram || activeReq?.memoriaRam) ? <li>RAM: {activeReq.ram || activeReq.memoriaRam}</li> : (reqMode !== 'recomendados' && !minReq ? <li>RAM: —</li> : null)}
                    {(activeReq?.gpu || activeReq?.grafica) ? <li>GPU: {activeReq.gpu || activeReq.grafica}</li> : (reqMode !== 'recomendados' && !minReq ? <li>GPU: —</li> : null)}
                    {activeReq?.directx ? <li>DirectX: {activeReq.directx}</li> : (reqMode !== 'recomendados' && !minReq ? <li>DirectX: —</li> : null)}
                    {activeReq?.espacio ? <li>Espacio: {activeReq.espacio}</li> : (reqMode !== 'recomendados' && !minReq ? <li>Espacio: —</li> : null)}
                    {activeReq?.notas ? <li>Notas: {activeReq.notas}</li> : null}
                  </ul>
                  <div className="mt-4">
                    {reqMode === 'recomendados' ? (
                      <Link href={reqToggleHref('minimos')} className="btn-ghost">Ver requisitos mínimos</Link>
                    ) : (
                      recReq ? <Link href={reqToggleHref('recomendados')} className="btn-gamer">Ver requisitos recomendados</Link> : null
                    )}
                  </div>
                </div>
              </div>

              {/* Información adicional */}
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="rounded-xl glass-card p-4">
                  <div className="text-sm text-muted-foreground">Géneros</div>
                  <div className="mt-1 font-semibold">{Array.isArray(game.generos) && game.generos.length ? game.generos.join(', ') : '—'}</div>
                </div>
                <div className="rounded-xl glass-card p-4">
                  <div className="text-sm text-muted-foreground">Idiomas</div>
                  <div className="mt-1 font-semibold">{Array.isArray(game.idiomas) && game.idiomas.length ? game.idiomas.join(', ') : '—'}</div>
                </div>
                <div className="rounded-xl glass-card p-4">
                  <div className="text-sm text-muted-foreground">Tamaño aprox.</div>
                  <div className="mt-1 font-semibold">{typeof game.tamano === 'number' ? `${game.tamano} GB` : '—'}</div>
                </div>
              </div>

              {game.info_extra && (
                <div className="mt-8 rounded-xl glass-card p-5">
                  <h4 className="h4 mb-2">Información extra</h4>
                  <p className="text-sm text-muted-foreground whitespace-pre-line">{game.info_extra}</p>
                </div>
              )}
            </div>
          </div>

          {/* Footer note */}
          <div className="mt-12 rounded-xl glass-card p-6">
            <h3 className="h3 mb-3">Notas</h3>
            <p className="text-sm text-muted-foreground">Próximamente: comentarios y valoraciones de usuarios.</p>
          </div>
        </div>
      </div>
    );
  } catch (err) {
    // Network/DB error: render graceful fallback
    return (
      <div className="min-h-screen gamer-gradient-bg">
        <div className="container py-6">
          <div className="mb-6">
            <Link href="/juegos" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              ← Volver a Juegos
            </Link>
          </div>
          <div className="rounded-xl glass-card p-6">
            <h2 className="h3">No se pudo cargar el juego</h2>
            <p className="text-sm text-muted-foreground mt-2">Hubo un problema al conectar con el servidor. Intenta nuevamente en unos instantes.</p>
          </div>
        </div>
      </div>
    );
  }
}

export const dynamic = "force-dynamic";