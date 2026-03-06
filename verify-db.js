const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
    const profiles = await prisma.profile.findMany({
        include: {
            skills: true,
            experience: true,
            education: true,
            certifications: true,
        }
    });
    console.log(JSON.stringify(profiles, null, 2));
}

main()
    .catch(e => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
