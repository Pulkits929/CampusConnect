const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

exports.registerForEvent = async (req, res) => {
  try {
    const { eventId } = req.body
    const userId = req.user.id

    if (!eventId) {
      return res.status(400).json({ message: 'Event ID required' })
    }

    const registration = await prisma.registration.create({
      data: {
        userId,
        eventId,
        status: 'CONFIRMED',
        qrCode: Math.random().toString(36).substring(7),
      },
      include: {
        user: { select: { name: true, email: true, phone: true } },
        event: { select: { title: true } },
      },
    })

    res.status(201).json(registration)
  } catch (err) {
    if (err.code === 'P2002') {
      return res.status(400).json({ message: 'Already registered for this event' })
    }
    res.status(500).json({ message: 'Server error', error: err.message })
  }
}

exports.getRegistrationsForEvent = async (req, res) => {
  try {
    const { eventId } = req.params

    const registrations = await prisma.registration.findMany({
      where: { eventId },
      include: {
        user: { select: { id: true, name: true, email: true, phone: true } },
        event: { select: { title: true } },
      },
      orderBy: { createdAt: 'desc' },
    })

    res.json(registrations)
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message })
  }
}

exports.getMyRegistrations = async (req, res) => {
  try {
    const userId = req.user.id

    const registrations = await prisma.registration.findMany({
      where: { userId },
      include: {
        event: true,
      },
      orderBy: { createdAt: 'desc' },
    })

    res.json(registrations)
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message })
  }
}
