const { client } = require('../config/redis')

const getCache = async (key) => {
    const data = await client.get(key)
    return data ? JSON.parse(data) : null
}

const setCache = async (key, data, ttl = 3600) => {
    await client.setEx(key, ttl, JSON.stringify(data))
}

const deleteCache = async (key) => {
    await client.del(key)
}

module.exports = { getCache, setCache, deleteCache }