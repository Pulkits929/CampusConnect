const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

exports.getAllEvents = async (req, res) => {
  try {
    const { search, category } = req.query

    const events = await prisma.event.findMany({
      where: {
        status: 'PUBLISHED',
        ...(category && { category }),
        ...(search && {
          title: { contains: search, mode: 'insensitive' }
        }),
      },
      orderBy: { startDate: 'asc' },
      select: {
        id: true,
        title: true,
        category: true,
        venue: true,
        startDate: true,
        endDate: true,
        regDeadline: true,
        maxParticipants: true,
        banner: true,
        status: true,
        organizer: { select: { name: true } }
      }
    })

    res.json(events)
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message })
  }
}

exports.getEventById = async (req, res) => {
  try {
    const event = await prisma.event.findUnique({
      where: { id: req.params.id },
      include: { organizer: { select: { name: true, email: true } } }
    })

    if (!event) return res.status(404).json({ message: 'Event not found' })

    res.json(event)
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message })
  }
}

exports.createEvent = async (req, res) => {
  try {
    const {
      title, description, category, venue,
      startDate, endDate, regDeadline, maxParticipants, prize, rules
    } = req.body

    if (!title || !description || !category || !venue || !startDate || !endDate || !regDeadline) {
      return res.status(400).json({ message: 'Please fill all required fields' })
    }

    const event = await prisma.event.create({
      data: {
        title,
        description,
        category,
        venue,
        startDate: new Date(startDate),
        endDate: new Date(endDate),
        regDeadline: new Date(regDeadline),
        maxParticipants: maxParticipants ? parseInt(maxParticipants) : null,
        prize: prize || null,
        rules: rules || null,
        banner: null,
        status: 'PUBLISHED',
        createdBy: req.user.id
      }
    })

    res.status(201).json(event)
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message })
  }
}

exports.updateEvent = async (req, res) => {
  try {
    const event = await prisma.event.findUnique({ where: { id: req.params.id } })
    if (!event) return res.status(404).json({ message: 'Event not found' })
    if (event.createdBy !== req.user.id) return res.status(403).json({ message: 'Not your event' })

    const updated = await prisma.event.update({
      where: { id: req.params.id },
      data: req.body
    })

    res.json(updated)
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message })
  }
}

exports.deleteEvent = async (req, res) => {
  try {
    const event = await prisma.event.findUnique({ where: { id: req.params.id } })
    if (!event) return res.status(404).json({ message: 'Event not found' })
    if (event.createdBy !== req.user.id) return res.status(403).json({ message: 'Not your event' })

    await prisma.event.delete({ where: { id: req.params.id } })
    res.json({ message: 'Event deleted' })
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message })
  }
}
