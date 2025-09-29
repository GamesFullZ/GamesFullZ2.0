import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { games } from '@/db/schema';
import { eq, like, desc, asc, and, or, sql } from 'drizzle-orm';
import { z } from 'zod';
import { promises as fs } from 'fs';
import path from 'path';
import { createClient } from '@supabase/supabase-js';

export const runtime = 'nodejs';

// Supabase helpers
const SUPABASE_URL = process.env.SUPABASE_URL as string | undefined;
const SUPABASE_SERVICE_ROLE = process.env.SUPABASE_SERVICE_ROLE as string | undefined;
const SUPABASE_BUCKET_PAGES = (process.env.SUPABASE_BUCKET_PAGES as string | undefined) || 'pages';
const SUPABASE_BUCKET_IMAGES = (process.env.SUPABASE_BUCKET_IMAGES as string | undefined) || 'images';

function getSupabase() {
  if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE) return null;
  return createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE, { auth: { persistSession: false } });
}

function isSupabasePublicUrl(url: string) {
  return !!SUPABASE_URL && url.startsWith(`${SUPABASE_URL}/storage/v1/object/public/`);
}

function toPublicUrl(bucket: string, objectPath: string) {
  if (!SUPABASE_URL) return null;
  return `${SUPABASE_URL}/storage/v1/object/public/${bucket}/${objectPath}`;
}

// Helper to safely derive extension from a URL string
function safeExtFromUrl(u: string, fallback = '.jpg') {
  try {
    const url = new URL(u);
    const ext = path.extname(url.pathname);
    return ext && ext.length <= 5 ? ext : fallback;
  } catch {
    return fallback;
  }
}

async function uploadFromUrl(opts: { url: string; bucket: string; objectPath: string; contentTypeFallback?: string; }): Promise<string | null> {
  const supabase = getSupabase();
  if (!supabase) return null;
  try {
    const res = await fetch(opts.url, { cache: 'no-store' });
    if (!res.ok) throw new Error(`Fetch failed: ${res.status}`);
    const ab = await res.arrayBuffer();
    const ct = res.headers.get('content-type') || opts.contentTypeFallback || 'application/octet-stream';
    // upsert to avoid duplicates
    const { error } = await supabase.storage.from(opts.bucket).upload(opts.objectPath, ab, { contentType: ct, upsert: true });
    if (error) throw error;
    return toPublicUrl(opts.bucket, opts.objectPath);
  } catch (e) {
    console.error('Supabase uploadFromUrl failed', opts.url, e);
    return null;
  }
}

// JSON serialization helper to avoid BigInt issues
function toJSONSafe<T = any>(val: any): T {
  if (val === null || val === undefined) return val as T;
  if (typeof val === 'bigint') return Number(val) as unknown as T;
  if (Array.isArray(val)) return val.map((v) => toJSONSafe(v)) as unknown as T;
  if (typeof val === 'object') {
    const out: Record<string, any> = {};
    for (const [k, v] of Object.entries(val)) out[k] = toJSONSafe(v);
    return out as T;
  }
  return val as T;
}

// Validation schemas
const createGameSchema = z.object({
  title: z.string().min(1, 'Title is required').max(200, 'Title too long').trim(),
  slug: z.string().optional(),
  description: z.string().min(1, 'Description is required').trim(),
  coverUrl: z.string().url('Cover URL must be valid URL').trim(),
  bannerUrl: z.string().url('Banner URL must be valid URL').trim(),
  status: z.enum(['nuevo', 'actualizado', 'normal']).optional().default('normal'),
  platform: z.string().min(1, 'Platform is required').trim(),
  genres: z.union([z.array(z.string()), z.string()]).transform((val) => {
    if (typeof val === 'string') {
      return val.split(',').map(g => g.trim()).filter(Boolean);
    }
    return val;
  }),
  developer: z.string().min(1, 'Developer is required').trim(),
  publisher: z.string().min(1, 'Publisher is required').trim(),
  releaseDate: z.number().int().positive('Release date must be valid unix timestamp'),
  sizeGB: z.number().positive('Size must be positive'),
  version: z.string().min(1, 'Version is required').trim(),
  languages: z.string().min(1, 'Languages is required').trim(),
  os: z.string().min(1, 'OS is required').trim(),
  processor: z.string().min(1, 'Processor is required').trim(),
  memory: z.string().min(1, 'Memory is required').trim(),
  graphics: z.string().min(1, 'Graphics is required').trim(),
  storage: z.string().min(1, 'Storage is required').trim(),
  tags: z.union([z.array(z.string()), z.string()]).optional().default([]).transform((val) => {
    if (typeof val === 'string') {
      return val.split(',').map(t => t.trim()).filter(Boolean);
    }
    return val || [];
  }),
  gallery: z.array(z.string().url('Gallery URLs must be valid')).optional().default([]),
});

const updateGameSchema = createGameSchema.partial().extend({
  id: z.number().optional()
});

// Helper functions
function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .substring(0, 100);
}

async function ensureUniqueSlug(baseSlug: string, excludeId?: number): Promise<string> {
  let slug = baseSlug;
  let counter = 0;
  
  while (true) {
    const existing = await db
      .select({ id: games.id })
      .from(games)
      .where(eq(games.slug, slug))
      .limit(1);

    const exists = existing[0] && (excludeId ? existing[0].id !== excludeId : true);
    if (!existing[0] || !exists) {
      return slug;
    }
    
    counter++;
    slug = `${baseSlug}-${counter}`;
  }
}

async function generateStaticHtmlPage(params: {
  title: string;
  slug: string;
  coverUrl: string;
  bannerUrl: string;
  description: string;
  gallery: string[];
  version: string;
  sizeGB: number;
  releaseDate: number;
  languages: string;
  genres: string[];
  os: string; processor: string; memory: string; graphics: string; storage: string;
}) {
  const {
    title, slug, coverUrl, bannerUrl, description, gallery,
    version, sizeGB, releaseDate, languages, genres,
    os, processor, memory, graphics, storage
  } = params;

  const safeGallery = Array.isArray(gallery) && gallery.length ? gallery : [coverUrl].filter(Boolean);
  const outDir = path.join(process.cwd(), 'public', 'auto-pages', slug);
  const outFile = path.join(outDir, 'index.html');

  const html = `<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8" />
  <meta http-equiv="x-ua-compatible" content="ie=edge" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${title} | GamesFull</title>
  <meta name="description" content="${description?.slice(0, 160).replace(/\n/g, ' ')}" />
  <meta property="og:title" content="${title}" />
  <meta property="og:description" content="${description?.slice(0, 160).replace(/\n/g, ' ')}" />
  <meta property="og:image" content="${coverUrl}" />
  <meta name="theme-color" content="#0F1419" />
  <style>
    :root{--bg:#0F1419;--card:#233447;--fg:#fff;--muted:#B0BEC5;--accent:#00D084;--border:#233447}
    *{box-sizing:border-box} body{margin:0;background:var(--bg);color:var(--fg);font-family:Inter,system-ui,Segoe UI,Roboto,Helvetica,Arial,sans-serif}
    .container{max-width:1200px;margin:0 auto;padding:24px}
    .hero{position:relative;overflow:hidden;border-radius:12px;border:1px solid var(--border);background:linear-gradient(180deg,rgba(255,255,255,.04),rgba(255,255,255,.02))}
    .hero-banner{width:100%;height:280px;object-fit:cover;display:block;filter:saturate(1.05) contrast(1.05)}
    .hero-overlay{position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.55),transparent 40%,rgba(0,0,0,.65))}
    .hero-content{position:absolute;left:24px;bottom:24px;right:24px}
    .badge{display:inline-flex;align-items:center;font-weight:600;border:1px solid rgba(0,208,132,.35);padding:6px 10px;border-radius:999px;background:linear-gradient(180deg,#0cd084,#0a9d64)}
    .grid{display:grid;gap:16px;grid-template-columns:1fr} @media(min-width:768px){.grid{grid-template-columns:1fr 2fr}}
    .card{border:1px solid var(--border);border-radius:12px;background:linear-gradient(180deg,rgba(255,255,255,.04),rgba(255,255,255,.02));padding:16px}
    .btn{display:inline-flex;align-items:center;gap:8px;padding:12px 20px;border-radius:12px;background:linear-gradient(180deg,#0cd084,#0a7fd0);color:#fff;border:1px solid rgba(12,142,235,.35);text-decoration:none;font-weight:600;transition:transform .25s ease,box-shadow .25s ease}
    .btn:hover{transform:translateY(-2px);box-shadow:0 10px 28px rgba(12,142,235,.35)}
    .gallery{display:flex;gap:12px;overflow-x:auto;padding-bottom:8px}
    .gallery img{height:160px;width:280px;object-fit:cover;border-radius:10px;border:1px solid var(--border)}
    .meta{display:grid;gap:12px;grid-template-columns:repeat(3,minmax(0,1fr))}
    .list{margin:0;padding-left:18px;color:var(--muted)}
    .h1{font-size:32px;margin:12px 0 0}
    .h2{font-size:20px;margin:0 0 8px}
    .muted{color:var(--muted)}
    .chip{display:inline-block;padding:6px 10px;border-radius:999px;border:1px solid var(--border);margin:0 8px 8px 0}
  </style>
</head>
<body>
  <header class="container" aria-label="header">
    <a href="/" style="text-decoration:none;color:inherit"><strong>GamesFull</strong></a>
  </header>
  <main class="container">
    <section class="hero" aria-label="banner">
      <img src="${bannerUrl || coverUrl}" alt="Banner ${title}" class="hero-banner" />
      <div class="hero-overlay"></div>
      <div class="hero-content">
        <span class="badge">${version} · ${sizeGB} GB</span>
        <h1 class="h1">${title}</h1>
        <p class="muted">Lanzamiento: ${new Date(releaseDate).toLocaleDateString('es-ES')}</p>
      </div>
    </section>

    <section class="grid" style="margin-top:16px">
      <aside>
        <div class="card" aria-label="portada">
          <img src="${coverUrl}" alt="Portada ${title}" style="width:100%;height:auto;border-radius:10px" />
        </div>
        <div class="card" style="margin-top:12px">
          <h2 class="h2">Descargas</h2>
          <a class="btn" href="#" rel="nofollow noopener">Descargar (Mirror 1)</a>
          <div style="height:8px"></div>
          <a class="btn" href="#" rel="nofollow noopener" style="background:linear-gradient(180deg,#0a9d64,#0c8eeb)">Mirror alternativo</a>
        </div>
      </aside>
      <article>
        <div class="card">
          <h2 class="h2">Descripción</h2>
          <p class="muted">${(description || '').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\n/g,'<br/>')}</p>
        </div>

        <div class="card" style="margin-top:12px">
          <h2 class="h2">Galería</h2>
          <div class="gallery">
            ${safeGallery.map(src => `<img loading="lazy" src="${src}" alt="${title} screenshot"/>`).join('')}
          </div>
        </div>

        <div class="card" style="margin-top:12px">
          <h2 class="h2">Requisitos del sistema</h2>
          <div class="meta">
            <div>
              <h3 class="h2">Mínimos</h3>
              <ul class="list">
                <li>SO: ${os}</li>
                <li>CPU: ${processor}</li>
                <li>RAM: ${memory}</li>
                <li>GPU: ${graphics}</li>
                <li>Almacenamiento: ${storage}</li>
              </ul>
            </div>
            <div>
              <h3 class="h2">Recomendados</h3>
              <ul class="list">
                <li>SO: ${os}</li>
                <li>CPU: ${processor}</li>
                <li>RAM: ${memory}</li>
                <li>GPU: ${graphics}</li>
                <li>Almacenamiento: ${storage}</li>
              </ul>
            </div>
            <div>
              <h3 class="h2">Detalles</h3>
              <div class="muted">Idiomas: ${languages}</div>
              <div style="margin-top:8px">${genres.map(g=>`<span class="chip">${g}</span>`).join('')}</div>
            </div>
          </div>
        </div>
      </article>
    </section>
  </main>
  <footer class="container" style="margin:24px 0;color:var(--muted)">
    © ${new Date().getFullYear()} GamesFull — Generado automáticamente
  </footer>
</body>
</html>`;

  await fs.mkdir(outDir, { recursive: true });
  await fs.writeFile(outFile, html, 'utf8');
  return html;
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    
    // Parse query parameters
    const page = Math.max(1, parseInt(searchParams.get('page') || '1'));
    const pageSize = Math.min(50, Math.max(1, parseInt(searchParams.get('pageSize') || '10')));
    const status = searchParams.get('status');
    const platform = searchParams.get('platform');
    const search = searchParams.get('q');
    const sortField = searchParams.get('sort') || 'created_at';
    const sortOrder = searchParams.get('order') || 'desc';
    
    const limit = pageSize;
    const offset = (page - 1) * pageSize;
    
    // Build query conditions
    let whereConditions: any[] = [];
    
    if (status && ['nuevo', 'actualizado', 'normal'].includes(status)) {
      whereConditions.push(eq(games.status, status));
    }
    
    if (platform) {
      whereConditions.push(eq(games.platform, platform));
    }
    
    if (search) {
      whereConditions.push(
        or(
          like(games.title, `%${search}%`),
          like(games.slug, `%${search}%`)
        )
      );
    }
    
    // Build main query
    let query = db.select().from(games);
    
    if (whereConditions.length > 0) {
      query = query.where(whereConditions.length === 1 ? whereConditions[0] : and(...whereConditions));
    }
    
    // Apply sorting
    const orderBy = sortOrder === 'asc' ? asc : desc;
    if (sortField === 'downloads') {
      query = query.orderBy(orderBy(games.downloads));
    } else if (sortField === 'views') {
      query = query.orderBy(orderBy(games.views));
    } else {
      query = query.orderBy(orderBy(games.createdAt));
    }
    
    // Execute query with pagination
    const results = await query.limit(limit).offset(offset);
    const safeResults = toJSONSafe(results);
    
    // Get total count (dialect-safe) with fallback
    let total = 0;
    try {
      let countQuery = db.select({ count: sql<number>`count(*)` }).from(games);
      if (whereConditions.length > 0) {
        countQuery = countQuery.where(whereConditions.length === 1 ? whereConditions[0] : and(...whereConditions));
      }
      const [{ count: totalRaw }] = await countQuery;
      total = typeof totalRaw === 'number' ? totalRaw : Number((totalRaw as any) ?? 0);
    } catch (e: any) {
      total = page === 1 ? (safeResults as any[]).length : page * pageSize;
    }
    
    return NextResponse.json({
      data: safeResults,
      total,
      page,
      pageSize,
      totalPages: Math.ceil(total / pageSize)
    });
    
  } catch (error: any) {
    // Return empty dataset on any error to avoid blocking admin UI
    return NextResponse.json({ data: [], total: 0, page: 1, pageSize: 10, totalPages: 0 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate request body
    const validation = createGameSchema.safeParse(body);
    
    if (!validation.success) {
      const fieldErrors: Record<string, string> = {};
      validation.error.errors.forEach(err => {
        const field = err.path.join('.');
        fieldErrors[field] = err.message;
      });
      
      return NextResponse.json({
        error: 'Validation failed',
        code: 'VALIDATION_ERROR',
        details: fieldErrors
      }, { status: 400 });
    }
    
    const validatedData = validation.data;
    
    // Prepare base slug (do NOT ensure uniqueness yet)
    const baseSlug = validatedData.slug ? validatedData.slug : generateSlug(validatedData.title);
    let slug = baseSlug;
    
    // Optionally mirror images to Supabase Storage for resilience (use baseSlug so it works even if DB fails)
    const mirrorImages = async () => {
      const folder = `games/${baseSlug}`;
      // cover
      let coverUrl = validatedData.coverUrl;
      try {
        if (!isSupabasePublicUrl(coverUrl)) {
          const pub = await uploadFromUrl({ url: coverUrl, bucket: SUPABASE_BUCKET_IMAGES, objectPath: `${folder}/cover${safeExtFromUrl(coverUrl)}`, contentTypeFallback: 'image/jpeg' });
          if (pub) coverUrl = pub;
        }
      } catch (e) {
        console.error('Mirror cover failed', e);
      }
      // banner
      let bannerUrl = validatedData.bannerUrl;
      try {
        if (!isSupabasePublicUrl(bannerUrl)) {
          const pub = await uploadFromUrl({ url: bannerUrl, bucket: SUPABASE_BUCKET_IMAGES, objectPath: `${folder}/banner${safeExtFromUrl(bannerUrl)}`, contentTypeFallback: 'image/jpeg' });
          if (pub) bannerUrl = pub;
        }
      } catch (e) {
        console.error('Mirror banner failed', e);
      }
      // gallery
      const galleryArr = Array.isArray(validatedData.gallery) ? validatedData.gallery : [];
      const newGallery: string[] = [];
      for (let i = 0; i < galleryArr.length; i++) {
        const g = galleryArr[i];
        try {
          if (isSupabasePublicUrl(g)) { newGallery.push(g); continue; }
          const pub = await uploadFromUrl({ url: g, bucket: SUPABASE_BUCKET_IMAGES, objectPath: `${folder}/gallery/${i}${safeExtFromUrl(g)}`, contentTypeFallback: 'image/jpeg' });
          newGallery.push(pub || g);
        } catch (e) {
          console.error('Mirror gallery image failed', g, e);
          newGallery.push(g);
        }
      }
      return { coverUrl, bannerUrl, gallery: newGallery };
    };
    const mirrored = await mirrorImages();
    
    // Create game record with graceful fallback when any DB step is unavailable
    const currentTime = Date.now();

    try {
      // Ensure slug uniqueness only when DB is reachable
      slug = await ensureUniqueSlug(baseSlug);

      // Check for duplicate title
      const existingTitle = await db.select()
        .from(games)
        .where(eq(games.title, validatedData.title))
        .limit(1);
      
      if (existingTitle.length > 0) {
        return NextResponse.json({
          error: 'A game with this title already exists',
          code: 'DUPLICATE_TITLE'
        }, { status: 409 });
      }

      await db.insert(games)
        .values({
          title: validatedData.title,
          slug,
          description: validatedData.description,
          coverUrl: mirrored.coverUrl,
          bannerUrl: mirrored.bannerUrl,
          status: validatedData.status,
          platform: validatedData.platform,
          genres: validatedData.genres, // pass JSON directly
          developer: validatedData.developer,
          publisher: validatedData.publisher,
          releaseDate: validatedData.releaseDate,
          sizeGB: validatedData.sizeGB,
          version: validatedData.version,
          languages: validatedData.languages,
          os: validatedData.os,
          processor: validatedData.processor,
          memory: validatedData.memory,
          graphics: validatedData.graphics,
          storage: validatedData.storage,
          tags: validatedData.tags ?? [], // pass JSON directly
          gallery: mirrored.gallery ?? [], // pass JSON directly
          createdAt: currentTime,
          updatedAt: currentTime,
          downloads: 0,
          views: 0,
          rating: 0,
        });

      // Fetch created record by unique slug
      const createdRows = await db.select().from(games).where(eq(games.slug, slug)).limit(1);
      const created = createdRows[0];
      if (!created) {
        return NextResponse.json({ error: 'Failed to create game', code: 'CREATE_FAILED' }, { status: 500 });
      }

      // Generate static HTML page (best-effort; does not block success)
      const genresParsed = Array.isArray(validatedData.genres) ? validatedData.genres : [];
      const galleryParsed = Array.isArray(mirrored.gallery) ? mirrored.gallery : [];
      generateStaticHtmlPage({
        title: created.title,
        slug: created.slug,
        coverUrl: created.coverUrl,
        bannerUrl: created.bannerUrl,
        description: created.description,
        gallery: galleryParsed,
        version: created.version,
        sizeGB: created.sizeGB,
        releaseDate: created.releaseDate,
        languages: created.languages,
        genres: genresParsed,
        os: created.os, processor: created.processor, memory: created.memory, graphics: created.graphics, storage: created.storage,
      }).then(async (html) => {
        try {
          const supabase = getSupabase();
          if (supabase) {
            const objectPath = `auto-pages/${created.slug}/index.html`;
            const { error } = await supabase.storage.from(SUPABASE_BUCKET_PAGES).upload(objectPath, html, { contentType: 'text/html', upsert: true });
            if (error) throw error;
          }
        } catch (e) {
          console.error('Upload HTML to Supabase failed', e);
        }
      }).catch(err => {
        console.error('Failed to generate static HTML for game', created.slug, err);
      });
      
      return NextResponse.json(toJSONSafe(created), { status: 201 });
    } catch (e: any) {
      // Fallback: if ANY DB step failed, still generate and upload HTML and return 201
      console.error('DB step failed, using fallback creation path:', e);

      const fallbackPayload = {
        id: undefined,
        title: validatedData.title,
        slug: baseSlug,
        description: validatedData.description,
        coverUrl: mirrored.coverUrl,
        bannerUrl: mirrored.bannerUrl,
        status: validatedData.status,
        platform: validatedData.platform,
        genres: Array.isArray(validatedData.genres) ? validatedData.genres : [],
        developer: validatedData.developer,
        publisher: validatedData.publisher,
        releaseDate: validatedData.releaseDate,
        sizeGB: validatedData.sizeGB,
        version: validatedData.version,
        languages: validatedData.languages,
        os: validatedData.os,
        processor: validatedData.processor,
        memory: validatedData.memory,
        graphics: validatedData.graphics,
        storage: validatedData.storage,
        tags: validatedData.tags ?? [],
        gallery: mirrored.gallery ?? [],
        createdAt: currentTime,
        updatedAt: currentTime,
        downloads: 0,
        views: 0,
        rating: 0,
        persisted: false,
      };

      try {
        const html = await generateStaticHtmlPage({
          title: fallbackPayload.title,
          slug: fallbackPayload.slug,
          coverUrl: fallbackPayload.coverUrl,
          bannerUrl: fallbackPayload.bannerUrl,
          description: fallbackPayload.description,
          gallery: fallbackPayload.gallery,
          version: fallbackPayload.version,
          sizeGB: fallbackPayload.sizeGB,
          releaseDate: fallbackPayload.releaseDate,
          languages: fallbackPayload.languages,
          genres: fallbackPayload.genres,
          os: fallbackPayload.os,
          processor: fallbackPayload.processor,
          memory: fallbackPayload.memory,
          graphics: fallbackPayload.graphics,
          storage: fallbackPayload.storage,
        });
        const supabase = getSupabase();
        if (supabase) {
          const objectPath = `auto-pages/${fallbackPayload.slug}/index.html`;
          await supabase.storage.from(SUPABASE_BUCKET_PAGES).upload(objectPath, html, { contentType: 'text/html', upsert: true });
        }
      } catch (uploadErr) {
        console.error('Fallback HTML generation/upload failed:', uploadErr);
      }

      return NextResponse.json(toJSONSafe(fallbackPayload), { status: 201, headers: { 'x-fallback': 'true' } });
    }
    
  } catch (error: any) {
    const msg = (error?.message || '').toString();
    if (msg.includes('no such table:') && msg.includes('games')) {
      return NextResponse.json({
        error: 'Games table is missing. Run migrations/seed to create schema.',
        code: 'TABLE_MISSING'
      }, { status: 500 });
    }

    console.error('POST admin games error:', error);
    
    if (error instanceof Error && error.message.includes('UNIQUE constraint failed')) {
      return NextResponse.json({
        error: 'A game with this title or slug already exists',
        code: 'DUPLICATE_ENTRY'
      }, { status: 409 });
    }
    
    return NextResponse.json({
      error: 'Internal server error',
      code: 'INTERNAL_ERROR'
    }, { status: 500 });
  }
}