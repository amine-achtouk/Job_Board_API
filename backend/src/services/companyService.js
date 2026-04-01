const companyRepository = require('../repositories/companyRepository')
const AppError = require('../utils/AppError')
const { getCache, setCache, deleteCache } = require('../utils/cache')


const createCompany = async (userId, companyData) =>{
    const { name, description, location } = companyData
    if(!name || !name.trim() || !description || !description.trim() || !location || !location.trim()) throw new AppError('Name, description, and location are required', 400)

    const newCompany = {
        name,
        description,
        location,
        owner : userId
    }
    await deleteCache(`companies:${userId}`)
    return await companyRepository.createCompany(newCompany)
}

const getCompanyByOwner = async (userId) =>{
    const cacheKey = `companies:${userId}`
    const cached = await getCache(cacheKey)
    if(cached) return cached
    const companys = await companyRepository.getCompanyStats(userId)
    await setCache(cacheKey, companys, 3600)
    return companys
}


const updateCompany = async (userId, companyId, updateData) =>{
    const allowedFields = ['name', 'description', 'location']
    const filteredData = Object.keys(updateData)
    .filter(key => allowedFields.includes(key))
    .reduce((obj, key) => ({ ...obj, [key]: updateData[key] }), {})
    if (Object.keys(filteredData).length === 0) throw new AppError('No valid fields to update', 400)

    const updated = await companyRepository.updateCompany(companyId, filteredData)
    await deleteCache(`companies:${userId}`)
    return updated

}

const deleteCompany = async (userId, companyId) =>{
    await companyRepository.deleteCompany(companyId)
    await deleteCache(`companies:${userId}`)
}

module.exports = { createCompany, getCompanyByOwner, updateCompany, deleteCompany}