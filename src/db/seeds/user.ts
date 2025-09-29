import { db } from '@/db';
import { user, session } from '@/db/schema';

async function main() {
    const sampleUsers = [
        {
            id: 'user_123456',
            name: 'Test User',
            email: 'test@example.com',
            emailVerified: false,
            isAdmin: false,
            createdAt: new Date('2024-01-15'),
            updatedAt: new Date('2024-01-15'),
        }
    ];

    await db.insert(user).values(sampleUsers);

    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 30);

    const sampleSessions = [
        {
            id: 'session_' + Math.random().toString(36).substring(2, 15),
            expiresAt: expiresAt,
            token: 'test-session-token-123',
            createdAt: new Date(),
            updatedAt: new Date(),
            userId: 'user_123456',
        }
    ];

    await db.insert(session).values(sampleSessions);
    
    console.log('✅ Users and sessions seeder completed successfully');
}

main().catch((error) => {
    console.error('❌ Seeder failed:', error);
});