require('dotenv').config()
const { PrismaClient } = require('@prisma/client')
const bcrypt = require('bcrypt')
const prisma = new PrismaClient()

async function main() {
  const hashed = await bcrypt.hash('password123', 10)
  const organizer = await prisma.user.upsert({
    where: { email: 'organizer@test.com' },
    update: {},
    create: {
      name: 'Test Organizer',
      email: 'organizer@test.com',
      password: hashed,
      role: 'ORGANIZER',
      college: 'IIT Roorkee'
    }
  })

  const events = [
    {
      title: 'TechFest 2025',
      category: 'Technical',
      description: 'The biggest technical fest. Coding, robotics, and more.',
      venue: 'Main Auditorium',
      prize: '₹50,000 prize pool',
      rules: '1. Individual only.\n2. Bring college ID.',
      startDate: new Date('2025-03-15'),
      endDate: new Date('2025-03-16'),
      regDeadline: new Date('2025-03-10'),
      maxParticipants: 200,
      status: 'PUBLISHED',
      createdBy: organizer.id
    },
    {
      title: 'Hackathon 2025',
      category: 'Hackathon',
      description: '24-hour hackathon. Build something amazing.',
      venue: 'CS Block Lab',
      prize: '₹30,000 prize pool',
      rules: '1. Teams of 2-4.\n2. Bring your own laptop.',
      startDate: new Date('2025-04-10'),
      endDate: new Date('2025-04-11'),
      regDeadline: new Date('2025-04-05'),
      maxParticipants: 150,
      status: 'PUBLISHED',
      createdBy: organizer.id
    },
    {
      title: 'Cultural Fest',
      category: 'Cultural',
      description: 'Dance, music, drama. Show your talent.',
      venue: 'Open Air Theatre',
      prize: '₹20,000 prize pool',
      rules: '1. Solo and group entries welcome.',
      startDate: new Date('2025-04-01'),
      endDate: new Date('2025-04-02'),
      regDeadline: new Date('2025-03-25'),
      maxParticipants: 500,
      status: 'PUBLISHED',
      createdBy: organizer.id
    }
  ]

  for (const event of events) {
    await prisma.event.create({ data: event })
  }

  console.log('✅ Seed done!')
  console.log('Test organizer: organizer@test.com / password123')
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect())
