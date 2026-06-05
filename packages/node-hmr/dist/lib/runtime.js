var __rewriteRelativeImportExtension = (this && this.__rewriteRelativeImportExtension) || function (path, preserveJsx) {
    if (typeof path === "string" && /^\.\.?\//.test(path)) {
        return path.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i, function (m, tsx, d, ext, cm) {
            return tsx ? preserveJsx ? ".jsx" : ".js" : d && (!ext || !cm) ? m : (d + ext + "." + cm.toLowerCase() + "js");
        });
    }
    return path;
};
import { fileURLToPath } from 'node:url';
import { emitServerHmrEvent } from "./events.js";
class NodeHotContext {
    data;
    url;
    #acceptCallbacks = [];
    #acceptDependencyCallbacks = [];
    #disposeCallbacks = [];
    constructor(url, data) {
        this.data = data;
        this.url = url;
    }
    accept(deps, callback = () => { }) {
        if (typeof deps === 'string') {
            this.#acceptDependencyCallbacks.push({
                callback,
                deps: [normalizeAcceptedDependency(this.url, deps)],
            });
            return;
        }
        if (Array.isArray(deps)) {
            this.#acceptDependencyCallbacks.push({
                callback,
                deps: deps.map((dep) => normalizeAcceptedDependency(this.url, dep)),
            });
            return;
        }
        this.#acceptCallbacks.push(deps ?? (() => { }));
    }
    dispose(callback) {
        this.#disposeCallbacks.push(callback);
    }
    invalidate(message) {
        requestRestart(message);
    }
    on(_event, _callback) {
        void _event;
        void _callback;
    }
    disposeAll() {
        for (let callback of this.#disposeCallbacks) {
            callback(this.data);
        }
    }
    async update(timestamp, acceptedUrl) {
        if (acceptedUrl !== this.url) {
            await this.updateDependency(timestamp, acceptedUrl);
            return;
        }
        this.disposeAll();
        let updatedModule = await import(__rewriteRelativeImportExtension(`${this.url}?t=${timestamp}`));
        for (let callback of this.#acceptCallbacks) {
            callback(updatedModule);
        }
    }
    async updateDependency(timestamp, acceptedUrl) {
        let callbacks = this.#acceptDependencyCallbacks.filter((callback) => callback.deps.includes(acceptedUrl));
        if (callbacks.length === 0) {
            requestRestart(`No HMR accept handler found for ${acceptedUrl} via ${this.url}`);
            return;
        }
        let updatedModule = await import(__rewriteRelativeImportExtension(`${acceptedUrl}?t=${timestamp}`));
        for (let { callback, deps } of callbacks) {
            if (deps.length === 1) {
                callback(updatedModule);
            }
            else {
                callback(deps.map((dep) => (dep === acceptedUrl ? updatedModule : undefined)));
            }
        }
    }
}
export function installNodeHmrRuntime() {
    let runtimeGlobal = globalThis;
    if (runtimeGlobal.__remixNodeHmr)
        return runtimeGlobal.__remixNodeHmr;
    let dataByUrl = new Map();
    let contextsByUrl = new Map();
    let runtime = {
        createHotContext(url) {
            let data = dataByUrl.get(url);
            if (data === undefined) {
                data = {};
                dataByUrl.set(url, data);
            }
            let context = new NodeHotContext(url, data);
            contextsByUrl.set(url, context);
            return context;
        },
        disposeAll() {
            for (let context of contextsByUrl.values()) {
                context.disposeAll();
            }
            contextsByUrl.clear();
        },
        async update(url, timestamp, acceptedUrl = url) {
            let context = contextsByUrl.get(url);
            if (context === undefined) {
                requestRestart(`No HMR context found for ${url}`);
                return;
            }
            try {
                await context.update(timestamp, acceptedUrl);
                emitServerHmrEvent({
                    ...(acceptedUrl === url ? {} : { acceptedUrl }),
                    filePath: acceptedUrl.startsWith('file:') ? fileURLToPath(acceptedUrl) : acceptedUrl,
                    timestamp,
                    type: 'update',
                    url,
                });
            }
            catch (error) {
                requestRestart(`Failed to hot update ${url}: ${formatUnknownError(error)}`);
            }
        },
    };
    runtimeGlobal.__remixNodeHmr = runtime;
    return runtime;
}
function normalizeAcceptedDependency(importerUrl, dep) {
    return new URL(dep, importerUrl).href;
}
function requestRestart(message) {
    if (message !== undefined) {
        console.warn(message);
    }
    emitServerHmrEvent({
        reason: message,
        timestamp: Date.now(),
        type: 'restart',
    });
    if (process.send) {
        process.send({
            type: 'hmr:restart',
            message,
        });
        return;
    }
    process.kill(process.pid, 'SIGTERM');
}
function formatUnknownError(error) {
    return error instanceof Error ? error.message : String(error);
}
