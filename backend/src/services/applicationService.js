const applicationRepository = require('../repositories/applicationRepository')
const AppError = require('../utils/AppError')
const { getCache, setCache, deleteCache } = require('../utils/cache')


const applyToJob = async (userId, jobId, applicationData) => {
    const newApplication = {
        job: jobId,
        candidate: userId,
        coverLetter: applicationData.coverLetter
    }
    return await applicationRepository.createApplication(newApplication)
}

const getApplicationsByJob = async (jobId) => {
    const cacheKey = `applications:job:${jobId}`
    const cached = await getCache(cacheKey)
    if(cached) return cached
    const applications = await applicationRepository.getApplicationStats(jobId)
    await setCache(cacheKey, applications, 3600)
    return applications
}

const updateApplicationStatus = async (applicationId, jobId, status) => {
    const application = await applicationRepository.findApplicationById(applicationId)
    if(!application) throw new AppError('Application not found', 404)

    application.status = status
    const updated = await applicationRepository.findApplicationByIdAndSave(application)
    await deleteCache(`applications:job:${jobId}`)
    return updated
}



const deleteApplication = async (applicationId, jobId) => {
    await applicationRepository.deleteApplication(applicationId)
    await deleteCache(`applications:job:${jobId}`)
}

module.exports = { applyToJob, getApplicationsByJob, updateApplicationStatus, deleteApplication }
