import { db } from '@/db';

async function main() {
    try {
        // Create usuarios table
        await db.run(`
            CREATE TABLE IF NOT EXISTS usuarios (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                nombre_usuario TEXT NOT NULL UNIQUE,
                email TEXT NOT NULL UNIQUE,
                password_hash TEXT NOT NULL,
                fecha_registro INTEGER NOT NULL,
                avatar_url TEXT
            )
        `);
        
        await db.run(`CREATE UNIQUE INDEX IF NOT EXISTS usuarios_email_idx ON usuarios(email)`);
        await db.run(`CREATE UNIQUE INDEX IF NOT EXISTS usuarios_nombre_idx ON usuarios(nombre_usuario)`);
        console.log('✅ usuarios table created successfully');

        // Create games_new table
        await db.run(`
            CREATE TABLE IF NOT EXISTS games_new (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                titulo TEXT NOT NULL,
                descripcion TEXT NOT NULL,
                fecha_lanzamiento INTEGER NOT NULL,
                ultima_actualizacion INTEGER NOT NULL,
                version TEXT,
                tamano REAL NOT NULL,
                licencia TEXT NOT NULL,
                idiomas TEXT NOT NULL,
                generos TEXT NOT NULL,
                imagen_portada TEXT NOT NULL,
                banner TEXT NOT NULL,
                videos TEXT DEFAULT '[]' NOT NULL,
                precio REAL DEFAULT 0 NOT NULL,
                descargas INTEGER DEFAULT 0 NOT NULL,
                likes INTEGER DEFAULT 0 NOT NULL,
                rating_global REAL DEFAULT 0 NOT NULL,
                slug TEXT NOT NULL UNIQUE
            )
        `);
        
        await db.run(`CREATE UNIQUE INDEX IF NOT EXISTS games_new_slug_idx ON games_new(slug)`);
        await db.run(`CREATE INDEX IF NOT EXISTS games_new_titulo_idx ON games_new(titulo)`);
        await db.run(`CREATE INDEX IF NOT EXISTS games_new_fecha_idx ON games_new(fecha_lanzamiento)`);
        await db.run(`CREATE INDEX IF NOT EXISTS games_new_rating_idx ON games_new(rating_global)`);
        await db.run(`CREATE INDEX IF NOT EXISTS games_new_descargas_idx ON games_new(descargas)`);
        console.log('✅ games_new table created successfully');

        // Create screenshots table
        await db.run(`
            CREATE TABLE IF NOT EXISTS screenshots (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                game_id INTEGER NOT NULL,
                url_imagen TEXT NOT NULL,
                FOREIGN KEY (game_id) REFERENCES games_new(id) ON DELETE CASCADE
            )
        `);
        console.log('✅ screenshots table created successfully');

        // Create dlcs table
        await db.run(`
            CREATE TABLE IF NOT EXISTS dlcs (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                game_id INTEGER NOT NULL,
                nombre TEXT NOT NULL,
                FOREIGN KEY (game_id) REFERENCES games_new(id) ON DELETE CASCADE
            )
        `);
        console.log('✅ dlcs table created successfully');

        // Create requisitos table
        await db.run(`
            CREATE TABLE IF NOT EXISTS requisitos (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                game_id INTEGER NOT NULL,
                tipo TEXT NOT NULL,
                so TEXT NOT NULL,
                procesador TEXT NOT NULL,
                memoria_ram TEXT NOT NULL,
                grafica TEXT NOT NULL,
                directx TEXT,
                espacio TEXT NOT NULL,
                FOREIGN KEY (game_id) REFERENCES games_new(id) ON DELETE CASCADE
            )
        `);
        console.log('✅ requisitos table created successfully');

        // Create reviews_new table
        await db.run(`
            CREATE TABLE IF NOT EXISTS reviews_new (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                game_id INTEGER NOT NULL,
                usuario_id INTEGER,
                gameplay_score INTEGER NOT NULL,
                graficos_score INTEGER NOT NULL,
                historia_score INTEGER NOT NULL,
                comentario TEXT,
                fecha INTEGER NOT NULL,
                FOREIGN KEY (game_id) REFERENCES games_new(id) ON DELETE CASCADE,
                FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE SET NULL
            )
        `);
        console.log('✅ reviews_new table created successfully');

        // Create estadisticas_web table
        await db.run(`
            CREATE TABLE IF NOT EXISTS estadisticas_web (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                total_juegos INTEGER DEFAULT 0 NOT NULL,
                total_descargas INTEGER DEFAULT 0 NOT NULL,
                total_colecciones INTEGER DEFAULT 0 NOT NULL,
                usuarios_registrados INTEGER DEFAULT 0 NOT NULL
            )
        `);
        console.log('✅ estadisticas_web table created successfully');

        console.log('✅ All Spanish catalog tables created successfully');
    } catch (error) {
        console.error('❌ Table creation failed:', error);
        throw error;
    }
}

main().catch((error) => {
    console.error('❌ Manual table creation failed:', error);
});