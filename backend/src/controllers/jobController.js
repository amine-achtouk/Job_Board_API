const jobService = require('../services/jobService')
const catchAsync = require('../utils/catchAsync')

const createJob = catchAsync(async (req, res) => {
    const newJob = await jobService.createJob(req.company._id, req.body)
    res.status(201).json({ status: 'success', data: { job: newJob } })
})

const getJobByCompany = catchAsync(async (req, res) => {
    const jobs = await jobService.getJobByCompany(req.company._id)
    res.status(200).json({ status: 'success', data: { jobs } })
})

const updateJob = catchAsync(async (req, res) => {
    const updatedJob = await jobService.updateJob(req.job.company, req.job._id, req.body)
    res.status(200).json({ status: 'success', data: { job: updatedJob } })
})

const deleteJob = catchAsync(async (req, res) => {
    await jobService.deleteJob(req.job._id, req.job.company)
    res.status(204).send()
})

module.exports = { createJob, getJobByCompany, updateJob, deleteJob }