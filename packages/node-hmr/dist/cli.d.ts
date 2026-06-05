export interface RunNodeHmrOptions {
    argv: Array<string>;
    commandName?: string;
    cwd: string;
    env?: NodeJS.ProcessEnv;
}
export interface NodeHmrCommand {
    entry: string;
    entryArgs: Array<string>;
    host: string;
    nodeArgs: Array<string>;
    port: number;
}
export interface NodeHmrCommandResult {
    command?: NodeHmrCommand;
    help: boolean;
}
export declare function runNodeHmr(options: RunNodeHmrOptions): Promise<number>;
export declare function parseNodeHmrCommand(argv: Array<string>): NodeHmrCommandResult;
export declare function buildNodeArgs(options: {
    entry: string;
    entryArgs: Array<string>;
    nodeArgs: Array<string>;
    registerPath: string;
}): Array<string>;
export declare function shouldIgnoreWatchPath(path: string): boolean;
export declare function getNodeHmrHelpText(commandName?: string): string;
//# sourceMappingURL=cli.d.ts.map