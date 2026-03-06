import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
    await prisma.skill.deleteMany()
    await prisma.experience.deleteMany()
    await prisma.education.deleteMany()
    await prisma.certification.deleteMany()
    await prisma.profile.deleteMany()

    const profile = await prisma.profile.create({
        data: {
            name: 'Sarah Connor',
            title: 'Senior Full Stack Developer',
            location: 'San Francisco, CA',
            bio: 'Passionate about building scalable web applications and leading cross-functional teams. Experienced with modern JavaScript frameworks and cloud architecture.',
            email: 'sarah.c@example.com',
            profilePicture: 'https://i.pravatar.cc/150?u=sarah',
            careerVision: 'Technical Leadership',
            currentRole: 'Senior Developer',
            growthSpace: 'Engineering Manager',
            inspiredBy: 'Open Source Community',
            githubLink: 'https://github.com/sarah-connor',
            linkedinLink: 'https://linkedin.com/in/sarah-connor',
            league: 'Diamond',
            rank: 42,
            points: 1337,
            skills: {
                create: [
                    { name: 'React', endorsements: 12 },
                    { name: 'TypeScript', endorsements: 8 },
                    { name: 'Node.js', endorsements: 15 },
                ]
            },
            experience: {
                create: [
                    {
                        jobTitle: 'Senior Frontend Engineer',
                        company: 'Tech Corp',
                        startDate: 'Jan 2021',
                        endDate: 'Present'
                    },
                    {
                        jobTitle: 'Web Developer',
                        company: 'Startup Inc',
                        startDate: 'Mar 2018',
                        endDate: 'Dec 2020'
                    }
                ]
            },
            education: {
                create: [
                    {
                        degree: 'BS Computer Science',
                        institution: 'University of Technology',
                        startDate: 'Sep 2014',
                        endDate: 'May 2018'
                    }
                ]
            },
            certifications: {
                create: [
                    {
                        name: 'AWS Solutions Architect',
                        provider: 'Amazon Web Services',
                        certificateLink: '#',
                        date: '2023'
                    }
                ]
            }
        }
    })

    console.log('Seeded profile:', profile)
}

main()
    .catch((e) => {
        console.error(e)
        process.exit(1)
    })
    .finally(async () => {
        await prisma.$disconnect()
    })
