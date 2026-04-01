const jobRepository = require('../repositories/jobRepository')
const AppError = require('../utils/AppError')
const { getCache, setCache, deleteCache } = require('../utils/cache')

const createJob = async (companyId, jobData) =>{
    const { title, description, location, salary, status } = jobData
    if(!title || !title.trim() || !description || !description.trim() || !location || !location.trim()) throw new AppError('Title, description, and location are required', 400)

    const newJob = {
        title,
        description,
        location,
        salary,
        status,
        company : companyId
    }
    return await jobRepository.createJob(newJob)
}

const getJobByCompany = async (companyId) =>{
    const cacheKey = `jobs:company:${companyId}`
    const cached = await getCache(cacheKey)
    if(cached) return cached
    const jobs = await jobRepository.getJobCompany(companyId)
    await setCache(cacheKey, jobs, 3600)
    return jobs
}

const updateJob = async (companyId, jobId, updateData) =>{
        const allowedFields = ['title', 'description', 'location', 'salary', 'status']
        const filteredData = Object.keys(updateData)
        .filter(key => allowedFields.includes(key))
        .reduce((obj, key) => ({ ...obj, [key]: updateData[key] }), {})
        if (Object.keys(filteredData).length === 0) throw new AppError('No valid fields to update', 400)

        const updated = await jobRepository.updateJob(jobId, filteredData)
        await deleteCache(`jobs:company:${companyId}`)
        return updated

}

const deleteJob = async (jobId, companyId) =>{
    await jobRepository.deleteJob(jobId)
    await deleteCache(`jobs:company:${companyId}`)
}


module.exports = { createJob, getJobByCompany, updateJob, deleteJob}