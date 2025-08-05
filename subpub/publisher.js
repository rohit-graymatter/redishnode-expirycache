import { redis } from "../utils/redisClient.js";

export const publishNotification = (userId, message) => {
    redis.publish(`user:${userId}:notification`, message);
};

export const sendMessageToRoom = (roomId, message) => {
    redis.publish(`chat:room:${roomId}`, message);
};
