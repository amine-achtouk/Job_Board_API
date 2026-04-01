const isCompanyOwner = (userId, company) =>{
    return company.owner.toString() === userId
}

const isJobOwner = ( userId, company ) =>{
    return company.owner.toString() === userId
}

const isCompanyRole = (user) => {
    return user.role === 'company'
}

const isCandidate = (user) => {
    return user.role === 'candidate'
}

module.exports = { isCompanyOwner, isJobOwner, isCompanyRole, isCandidate }
