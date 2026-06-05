export declare const nodeHmrEventPathname = "/hmr";
export interface NodeHmrEndpoint {
    hostname: string;
    pathname: string;
    port: number;
    url: string;
}
export type NodeHmrBrowserPayload = {
    type: 'connected';
} | {
    data?: unknown;
    event: string;
    type: 'custom';
} | {
    acceptedPath?: string;
    path: string;
    timestamp: number;
    type: 'css-update' | 'full-reload' | 'js-update';
};
export interface BrowserEventChannel {
    eventUrl: string;
    send(payload: NodeHmrBrowserPayload): void;
}
export declare const browserEventChannel: BrowserEventChannel | undefined;
export declare function getNodeHmrEndpoint(): NodeHmrEndpoint | undefined;
export declare function getNodeHmrEventUrl(): string | undefined;
export declare function sendNodeHmrBrowserPayload(payload: NodeHmrBrowserPayload): void;
export declare function setNodeHmrEventUrlEnv(env: NodeJS.ProcessEnv, eventUrl: string): NodeJS.ProcessEnv;
//# sourceMappingURL=browser-events.d.ts.map