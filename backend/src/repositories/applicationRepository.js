const Application = require('../models/Application')
const mongoose = require('mongoose')

const createApplication = (applicationData) =>{
    return Application.create(applicationData)
}

const findApplicationbyJob = (jobId) =>{
    return Application.find({ job : jobId})
}

const findApplicationById = (applicationId) => {
    return Application.findById(applicationId)
}

const findApplicationByIdAndSave = (application) => {
    return application.save()
}

const updateApplication = (applicationId, updateData ) =>{
    return Application.findByIdAndUpdate(applicationId, updateData, {
        new : true ,
        runValidators : true
    })
}

const deleteApplication = (applicationId) =>{
    return Application.findByIdAndDelete(applicationId)
}

const getApplicationStats = (jobId) =>{
    return Application.aggregate([
        { $match: { job: new mongoose.Types.ObjectId(jobId) } },
        { $lookup: { from: 'jobs', localField: 'job', foreignField: '_id', as: 'jobData' }},
        { $project: { status: 1, coverLetter: 1, candidate: { $arrayElemAt: ['$candidateData', 0] }, }},
        { $project: { status: 1, coverLetter: 1, 'candidate.username': 1, 'candidate.email': 1,}}
    ])
}

module.exports = {
    createApplication,
    findApplicationbyJob,
    findApplicationById,
    findApplicationByIdAndSave,
    updateApplication,
    deleteApplication,
    getApplicationStats
    }