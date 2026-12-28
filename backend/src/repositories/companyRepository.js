const Company =  require('../models/Company')
const mongoose = require('mongoose')

const createCompany = (companyData) =>{
    return Company.create(companyData)
}

const findCompanyByOwner = (ownerId) =>{
    return Company.find({ owner : ownerId})
}

const findCompanyById = (companyId) => {
    return Company.findById(companyId)
}

const findCompanyByIdAndSave = (company) => {
    return company.save()
}

const updateCompany = (companyId, updateData ) =>{
    return Company.findByIdAndUpdate(companyId, updateData, {
        new : true ,
        runValidators : true
    })
}

const deleteCompany = (companyId) =>{
    return Company.findByIdAndDelete(companyId)
}

const getCompanyStats = (ownerId) =>{
    return Company.aggregate([
        { $match: { owner: new mongoose.Types.ObjectId(ownerId) } },
        { $lookup: { from: 'users', localField: 'owner', foreignField: '_id', as: 'ownerData' } },
        { $project: { name: 1, location: 1, description: 1, owner: { $arrayElemAt: ['$ownerData', 0] } } },
        { $project: { name: 1, location: 1, description: 1, 'owner.username': 1, 'owner.email': 1 } }
    ])
}

module.exports = { createCompany, findCompanyByOwner, findCompanyById, findCompanyByIdAndSave, updateCompany, deleteCompany, getCompanyStats}