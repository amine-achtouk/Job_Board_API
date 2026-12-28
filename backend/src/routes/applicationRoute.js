const express = require('express')
const router = express.Router()
const { applyToJob, getApplicationsByJob, updateApplicationStatus, deleteApplication } = require('../controllers/applicationController')
const authMiddleware = require('../middlewares/authMiddleware')
const { requireCompanyOwner, requireCandidate, requireJobOwner, requireApplicationOwner, requireOwnApplication } = require('../middlewares/permissions')
const { applySchema, updateStatusSchema } = require('../validations/applicationValidation')
const valid = require('../middlewares/validate')

router.use(authMiddleware)

router.post('/:jobId', requireCandidate,valid(applySchema), applyToJob)
router.get('/:jobId', requireJobOwner, getApplicationsByJob)
router.patch('/:applicationId', requireApplicationOwner, valid(updateStatusSchema), updateApplicationStatus)
router.delete('/:applicationId', requireCandidate, requireOwnApplication, deleteApplication)

module.exports = router