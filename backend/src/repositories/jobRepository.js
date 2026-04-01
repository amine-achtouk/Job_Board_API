const Job = require('../models/Job')
const mongoose = require('mongoose')

const createJob = (jobData) =>{
    return Job.create(jobData)
}

const findJobByCompany = (companyId) =>{
    return Job.find({company : companyId})
}

const findJobById = (jobId) => {
    return Job.findById(jobId)
}

const updateJob = (jobId, updateData ) =>{
    return Job.findByIdAndUpdate(jobId, updateData, {
        new : true ,
        runValidators : true
    })
}

const deleteJob = (jobId) =>{
    return Job.findByIdAndDelete(jobId)
}

const getJobCompany = (companyId) =>{
    return Job.aggregate([
        { $match: { company: new mongoose.Types.ObjectId(companyId) }},
        { $lookup: { from: "companies", localField: "company", foreignField: "_id", as: "company"} },
        { $unwind: "$company" },
        { $project: { title: 1, description: 1, location: 1, salary: 1, "company.name": 1, "company.location": 1} },
        { $sort: { salary: -1 }}
    ])
}

module.exports = { createJob, findJobByCompany, findJobById, updateJob, deleteJob, getJobCompany }