import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { games, collectionsNew, user } from '@/db/schema';
import { count, sum } from 'drizzle-orm';

export async function GET(_request: NextRequest) {
  try {
    // Calculate statistics on-the-fly using existing tables
    const [totalJuegosResult] = await db.select({ count: count() }).from(games);
    const [totalDescargasResult] = await db.select({ sum: sum(games.downloads) }).from(games);
    const [totalColeccionesResult] = await db.select({ count: count() }).from(collectionsNew);
    const [usuariosRegistradosResult] = await db.select({ count: count() }).from(user);

    return NextResponse.json({
      total_juegos: totalJuegosResult?.count || 0,
      total_descargas: totalDescargasResult?.sum || 0,
      total_colecciones: totalColeccionesResult?.count || 0,
      usuarios_registrados: usuariosRegistradosResult?.count || 0,
    });
  } catch (error) {
    console.error('GET statistics error:', error);
    return NextResponse.json({ 
      error: 'Failed to fetch statistics: ' + error 
    }, { status: 500 });
  }
}

export async function POST() {
  return NextResponse.json(
    {
      error: "Custom /api/stats POST is disabled. Statistics are computed on-the-fly.",
      code: "NOT_IMPLEMENTED",
    },
    { status: 501 }
  );
}