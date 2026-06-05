export interface RemixNodeHotContext {
    readonly data: Record<string, unknown>;
    accept(callback?: (module: unknown) => void): void;
    accept(dep: string, callback?: (module: unknown) => void): void;
    accept(deps: string[], callback?: (modules: unknown[]) => void): void;
    dispose(callback: (data: Record<string, unknown>) => void): void;
    invalidate(message?: string): void;
    on(event: string, callback: (data: unknown) => void | Promise<void>): void;
}
export interface RemixNodeHmrRuntime {
    createHotContext(url: string): RemixNodeHotContext;
    disposeAll(): void;
    update(url: string, timestamp: number, acceptedUrl?: string): Promise<void>;
}
export declare function installNodeHmrRuntime(): RemixNodeHmrRuntime;
//# sourceMappingURL=runtime.d.ts.map