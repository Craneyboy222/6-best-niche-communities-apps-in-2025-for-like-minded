import { EventEmitter } from 'events';

class AppEventEmitter extends EventEmitter {}

const appEventEmitter = new AppEventEmitter();

export function emitEvent(event: string, data: any) {
  appEventEmitter.emit(event, data);
}

export function subscribeToEvent(event: string, listener: (data: any) => void) {
  appEventEmitter.on(event, listener);
}

export function unsubscribeFromEvent(event: string, listener: (data: any) => void) {
  appEventEmitter.off(event, listener);
}

export default appEventEmitter;