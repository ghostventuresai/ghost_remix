import process from 'node:process';
class ServerHmrEvents {
    #listeners = new Set();
    subscribe(listener) {
        this.#listeners.add(listener);
        return () => {
            this.#listeners.delete(listener);
        };
    }
    emit(event) {
        for (let listener of this.#listeners) {
            listener(event);
        }
    }
}
export const serverHmrEvents = new ServerHmrEvents();
export function emitServerHmrEvent(event) {
    serverHmrEvents.emit(event);
    if (process.env.REMIX_NODE_HMR === '1') {
        process.send?.({
            event,
            type: 'server-hmr:event',
        });
    }
}
