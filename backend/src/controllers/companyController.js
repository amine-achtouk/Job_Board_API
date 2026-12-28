const companyService = require('../services/companyService')
const catchAsync = require('../utils/catchAsync')

const createCompany = catchAsync( async (req, res) =>{
    const newCompany = await companyService.createCompany(req.user.id, req.body)
    res.status(201).json({ status : 'success', data : { company : newCompany}})
})

const getCompanyByOwner = catchAsync( async (req, res) =>{
    const company = await companyService.getCompanyByOwner(req.user.id)
    res.status(200).json({status: 'success',  data: { company }})
})


const updateCompany = catchAsync( async (req, res) =>{
    const updateCompany = await companyService.updateCompany(req.user.id, req.company._id, req.body)
    res.status(200).json({status: 'success',data: { company: updateCompany }})
})


const deleteCompany = catchAsync( async (req, res) =>{
    await companyService.deleteCompany(req.user.id, req.company._id)
    res.status(204).send()
})


module.exports = { createCompany, getCompanyByOwner, updateCompany, deleteCompany}