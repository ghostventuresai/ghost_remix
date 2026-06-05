import process from 'node:process';
const eventUrlEnv = 'REMIX_NODE_HMR_EVENT_URL';
export const nodeHmrEventPathname = '/hmr';
export const browserEventChannel = createBrowserEventChannel();
export function getNodeHmrEndpoint() {
    let eventUrl = getNodeHmrEventUrl();
    if (eventUrl === undefined)
        return undefined;
    let url = new URL(eventUrl);
    let port = Number(url.port);
    if (!Number.isInteger(port))
        return undefined;
    return {
        hostname: url.hostname,
        pathname: url.pathname,
        port,
        url: eventUrl,
    };
}
export function getNodeHmrEventUrl() {
    let eventUrl = process.env[eventUrlEnv];
    return eventUrl && isHttpUrl(eventUrl) ? eventUrl : undefined;
}
function createBrowserEventChannel() {
    let eventUrl = getNodeHmrEventUrl();
    if (eventUrl === undefined)
        return undefined;
    return {
        eventUrl,
        send: sendNodeHmrBrowserPayload,
    };
}
export function sendNodeHmrBrowserPayload(payload) {
    if (process.env.REMIX_NODE_HMR !== '1')
        return;
    process.send?.({
        payload,
        type: 'browser-hmr:send',
    });
}
export function setNodeHmrEventUrlEnv(env, eventUrl) {
    return {
        ...env,
        [eventUrlEnv]: eventUrl,
    };
}
function isHttpUrl(value) {
    try {
        let url = new URL(value);
        return url.protocol === 'http:' || url.protocol === 'https:';
    }
    catch {
        return false;
    }
}
