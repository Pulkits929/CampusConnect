const express = require('express')
const router = express.Router()
const { protect } = require('../middleware/auth.middleware')
const {
  registerForEvent,
  getRegistrationsForEvent,
  getMyRegistrations,
} = require('../controllers/registration.controller')

router.post('/', protect, registerForEvent)
router.get('/my', protect, getMyRegistrations)
router.get('/:eventId', getRegistrationsForEvent)

module.exports = router
