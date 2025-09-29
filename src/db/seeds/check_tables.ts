import { db } from '@/db';
import { games, collections } from '@/db/schema';

async function main() {
    const tablesToCheck = [
        { name: 'games', table: games },
        { name: 'collections', table: collections },
    ];

    console.log('🔍 Checking core tables existence...\n');

    const results = [] as { table: string; exists: boolean; error: string | null }[];

    for (const { name, table } of tablesToCheck) {
        try {
            await db.select().from(table).limit(1);
            console.log(`✅ Table '${name}' exists and is accessible`);
            results.push({ table: name, exists: true, error: null });
        } catch (error) {
            console.log(`❌ Table '${name}' does not exist or is not accessible`);
            console.log(`   Error: ${error instanceof Error ? error.message : 'Unknown error'}`);
            results.push({ table: name, exists: false, error: error instanceof Error ? error.message : 'Unknown error' });
        }
    }

    console.log('\n📊 Summary:');
    const existingTables = results.filter(r => r.exists);
    const missingTables = results.filter(r => !r.exists);

    console.log(`✅ Existing tables: ${existingTables.length}/${results.length}`);
    if (existingTables.length > 0) {
        existingTables.forEach(t => console.log(`   - ${t.table}`));
    }

    console.log(`❌ Missing tables: ${missingTables.length}/${results.length}`);
    if (missingTables.length > 0) {
        missingTables.forEach(t => console.log(`   - ${t.table}`));
    }

    if (missingTables.length === 0) {
        console.log('\n🎉 All core tables are present!');
    } else {
        console.log('\n⚠️  Some tables are missing. You may need to run migrations.');
    }

    console.log('\n✅ Table existence check completed successfully');
}

main().catch((error) => {
    console.error('❌ Table check failed:', error);
});