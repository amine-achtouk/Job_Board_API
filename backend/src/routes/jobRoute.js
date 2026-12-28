const express = require('express')
const router = express.Router()
const { createJob, getJobByCompany, updateJob, deleteJob } = require('../controllers/jobController')
const authMiddleware = require('../middlewares/authMiddleware')
const { requireCompanyOwner, requireJobOwner, requireCompanyRole } = require('../middlewares/permissions')
const { createJobSchema, updateJobSchema } = require('../validations/jobValidation')
const valid = require('../middlewares/validate')

router.use(authMiddleware)

router.post('/:id', requireCompanyRole, requireCompanyOwner,valid(createJobSchema), createJob)
router.get('/:id', requireCompanyRole, requireCompanyOwner, getJobByCompany)
router.patch('/:id/:jobId', requireCompanyRole, requireJobOwner, valid(updateJobSchema), updateJob )
router.delete('/:id/:jobId', requireCompanyRole, requireJobOwner, deleteJob)

module.exports = router