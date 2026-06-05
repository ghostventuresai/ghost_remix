export interface RemixHotContext {
    readonly data: Record<string, unknown>;
    accept(callback?: (module: unknown) => void): void;
    accept(dep: string, callback?: (module: unknown) => void): void;
    accept(deps: string[], callback?: (modules: unknown[]) => void): void;
    dispose(callback: (data: Record<string, unknown>) => void): void;
    invalidate(message?: string): void;
    on(event: string, callback: (data: unknown) => void | Promise<void>): void;
}
export type HmrPayload = {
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
export type HmrBroadcaster = {
    close(): void;
    connect(): Response;
    send(payload: HmrPayload): void;
};
export declare function createHmrBroadcaster(): HmrBroadcaster;
export declare function createHmrClientSource(options: {
    eventPathname: string;
}): string;
export declare function formatServerSentEvent(payload: HmrPayload): string;
//# sourceMappingURL=hmr.d.ts.map