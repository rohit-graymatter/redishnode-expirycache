import { redis } from "../utils/redisClient.js";

export const setCache = async (key, value, ttl = 5) => {
    await redis.set(key, JSON.stringify(value), 'EX', ttl);
};

export const getCache = async (key) => {
    const result = await redis.get(key);
    return result ;
};

export const deleteCache = async (key) => {
    await redis.del(key);
};
