const { isCompanyOwner, isJobOwner, isCompanyRole, isCandidate } = require('../utils/rule')
const AppError = require('../utils/AppError')
const catchAsync = require('../utils/catchAsync')
const companyRepository = require('../repositories/companyRepository')
const jobRepository = require('../repositories/jobRepository')
const applicationRepository = require('../repositories/applicationRepository')

const requireCompanyOwner = catchAsync( async (req, res, next) =>{
    const companyId = req.params.id
    const userId = req.user.id

    const company = await companyRepository.findCompanyById(companyId)
    if(!company) throw new AppError('Company not found', 404)

    if(!isCompanyOwner(userId, company)) throw new AppError('Access denied', 403)
    req.company = company
    next()
})

const requireJobOwner = catchAsync( async( req, res, next)=>{
    const jobId = req.params.jobId
    const userId = req.user.id

    const job = await jobRepository.findJobById(jobId)
    if(!job) throw new AppError('Job not found', 404)

    const company = await companyRepository.findCompanyById(job.company)
    if(!isJobOwner(userId, company)) throw new AppError('Access denied', 403)
    req.job = job
    next()
})

const requireCompanyRole = (req, res, next) => {
    if(!isCompanyRole(req.user)) return next(new AppError('Access denied', 403))
    next()
}

const requireCandidate = (req, res, next) => {
    if(!isCandidate(req.user)) return next(new AppError('Access denied', 403))
    next()
}


const requireApplicationOwner = catchAsync(async (req, res, next) => {
    const application = await applicationRepository.findApplicationById(req.params.applicationId)
    if (!application) throw new AppError('Application not found', 404)

    const job = await jobRepository.findJobById(application.job)
    if (!job) throw new AppError('Job not found', 404)

    const company = await companyRepository.findCompanyById(job.company)
    if (!company || !isJobOwner(req.user.id, company)) throw new AppError('Access denied', 403)

    req.application = application
    next()
})

const requireOwnApplication = catchAsync(async (req, res, next) => {
    const application = await applicationRepository.findApplicationById(req.params.applicationId)
    if (!application) throw new AppError('Application not found', 404)

    if (application.candidate.toString() !== req.user.id) throw new AppError('Access denied', 403)

    req.application = application
    next()
})



module.exports = { requireCompanyOwner, requireJobOwner, requireCompanyRole, requireCandidate, requireApplicationOwner, requireOwnApplication}
