const applicationService = require('../services/applicationService')
const catchAsync = require('../utils/catchAsync')

const applyToJob = catchAsync(async (req, res) => {
    const newApplication = await applicationService.applyToJob(req.user.id, req.params.jobId, req.body)
    res.status(201).json({ status: 'success', data: { application: newApplication } })
})

const getApplicationsByJob = catchAsync(async (req, res) => {
    const applications = await applicationService.getApplicationsByJob(req.params.jobId)
    res.status(200).json({ status: 'success', data: { applications } })
})

const updateApplicationStatus = catchAsync(async (req, res) => {
    const updatedApplication = await applicationService.updateApplicationStatus(req.params.applicationId, req.application.job, req.body.status)
    res.status(200).json({ status: 'success', data: { application: updatedApplication } })
})

const deleteApplication = catchAsync(async (req, res) => {
    await applicationService.deleteApplication(req.params.applicationId, req.application.job)
    res.status(204).send()
})

module.exports = { applyToJob, getApplicationsByJob, updateApplicationStatus, deleteApplication }