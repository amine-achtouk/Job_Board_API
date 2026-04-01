const express = require('express')
const router = express.Router()
const { createCompany, getCompanyByOwner, updateCompany, deleteCompany } = require('../controllers/companyController')
const authMiddleware = require('../middlewares/authMiddleware')
const { requireCompanyOwner, requireCompanyRole } = require('../middlewares/permissions')
const { companySchema } = require('../validations/companyValidation')
const valid = require('../middlewares/validate')

router.use(authMiddleware)

router.post('/', requireCompanyRole,valid(companySchema), createCompany)
router.get('/', requireCompanyRole, getCompanyByOwner)
router.patch('/:id', requireCompanyRole, requireCompanyOwner,valid(companySchema), updateCompany)
router.delete('/:id', requireCompanyRole, requireCompanyOwner, deleteCompany)

module.exports = router