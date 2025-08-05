import { setCache, getCache, deleteCache } from "../cache/cacheService.js";

export const getUseProfile = async (userId) => {
    const cacheKey = `user:${userId}:profile`;

    const cached = await getCache(cacheKey);

    if (cached) {
        console.log('cached');
        return cached;
    }

    const userProfile = {
        id: userId,
        name: 'Gray',
        email: 'gray@gmail.com'
    };

    await setCache(cacheKey, userProfile, 5); // TTL = 5 seconds
    return userProfile;
};

export const updateUserProfile = async (userId, updateData) => {
    const cacheKey = `user:${userId}:profile`;
    await deleteCache(cacheKey);
    await setCache(cacheKey, updateData, 5);
    await getUseProfile(userId);
};

export const testCacheTTL = async (userId) => {
    console.log("Setting cache...");
    await getUseProfile(userId);

    setTimeout(async () => {
        const dataAfter2s = await getCache(`user:${userId}:profile`);
        console.log("After 2 seconds, cached data:", dataAfter2s);
    }, 2000);

    setTimeout(async () => {
        const dataAfter6s = await getCache(`user:${userId}:profile`);
        console.log("After 6 seconds, cached data:", dataAfter6s);
    }, 6000);
};
