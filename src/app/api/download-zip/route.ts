import { NextRequest } from "next/server";
import path from "node:path";
import { Readable, PassThrough } from "node:stream";
import archiver from "archiver";

export const runtime = "nodejs"; // Necesitamos Node APIs
export const dynamic = "force-dynamic"; // no cache

export async function GET(_req: NextRequest) {
  // Nombre de archivo con timestamp
  const ts = new Date().toISOString().replace(/[:.]/g, "-");
  const filename = `gamesfull-${ts}.zip`;

  // Crear el stream de salida que conectaremos a la Response
  const outStream = new PassThrough();

  // Configurar el archivador ZIP (máxima compresión)
  const archive = archiver("zip", { zlib: { level: 9 } });

  // Manejo de errores del archivador
  archive.on("error", (err) => {
    outStream.destroy(err);
  });

  // Pipe del archivador al stream de respuesta
  archive.pipe(outStream);

  // Directorio raíz del proyecto
  const cwd = process.cwd();

  // Patrones a ignorar para mantener el zip liviano
  const ignore = [
    "node_modules/**",
    ".next/**",
    "dist/**",
    "coverage/**",
    ".git/**",
    "**/*.log",
    "**/.DS_Store",
  ];

  // Incluir todo desde la raíz con glob, respetando ignores
  archive.glob("**/*", {
    cwd,
    dot: false, // no incluir archivos ocultos por defecto
    ignore,
  });

  // Finalizar el zip (comienza a emitir datos)
  void archive.finalize();

  // Devolver como stream web con cabeceras de descarga
  return new Response(Readable.toWeb(outStream) as unknown as ReadableStream, {
    status: 200,
    headers: {
      "Content-Type": "application/zip",
      "Content-Disposition": `attachment; filename=${filename}`,
      "Cache-Control": "no-store",
    },
  });
}