// Consolidated seeder runner
// Spanish catalog seeders (games_new, usuarios, screenshots, dlcs, requisitos, reviews_new) were removed.
// The project now uses only the unified `games` table with `downloadLinks`.

async function main() {
  console.log('🧹 Seed runner updated: Spanish catalog seeders have been removed.');
  console.log('✅ Using unified `games` table with `downloadLinks`.');
  console.log('ℹ️ No-op: Nothing to seed from the removed Spanish catalog.');
}

main().catch((error) => {
  console.error('❌ Seed runner failed:', error);
  process.exit(1);
});