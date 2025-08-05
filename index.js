import { publishNotification, sendMessageToRoom } from "./subpub/publisher.js";
import { subscribeToNotification, subscribeToChatRoom } from "./subpub/subscriber.js";
import { getUseProfile, updateUserProfile, testCacheTTL } from "./services/userService.js";

subscribeToNotification('101');
subscribeToChatRoom('general');

setTimeout(() => {
    publishNotification('101', "Hi hello@");
    sendMessageToRoom('general', "hello everyone");
}, 2000);

(async () => {
    const user = await getUseProfile('101');
    console.log('User:', user);

    await updateUserProfile('101', { id:'4', name: 'Rohit', email: 'roh@gmail.com' });

    const updatedUser = await getUseProfile('101');
    console.log('Updated user:', updatedUser);

    // Now test cache TTL behavior
    testCacheTTL('101');
})();
