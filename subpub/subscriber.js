import { pubsubClient } from "../utils/redisClient.js";

export const subscribeToNotification = (userId) => {
    pubsubClient.subscribe(`user:${userId}:notification`);
};

export const subscribeToChatRoom = (roomId) => {
    pubsubClient.subscribe(`chat:room:${roomId}`);
};

pubsubClient.on('message', (channel, message) => {
    console.log(`New message on [${channel}]: ${message}`);
});
