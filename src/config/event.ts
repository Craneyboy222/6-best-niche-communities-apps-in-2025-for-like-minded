/* Event configuration */
export const EVENT_CONFIG = {
  maxListeners: 10, // Maximum number of event listeners
  enableLogging: true,
  eventTypes: ['userRegistered', 'postCreated', 'commentAdded', 'messageSent'],
  notificationThresholds: {
    userRegistered: 5, // Notify admin after 5 new registrations
    postCreated: 10, // Notify community manager after 10 new posts
    commentAdded: 20, // Notify post author after 20 comments
  }
};

export function validateEventConfig(config) {
  if (!Array.isArray(config.eventTypes)) throw new Error('Event types must be an array.');
  return true;
}