import type { MatchParams } from '@remix-run/route-pattern/match';
interface RouteConfig {
    fileMap: Readonly<Record<string, string>>;
    rootDir: string;
}
export interface CompiledRoutes {
    basePathname: string;
    resolveUrlPathname(pathname: string): ResolvedUrlPathname | null;
    toBasePathname(params?: BasePathParams): string;
    toUrlPathname(filePath: string, options?: ToUrlPathnameOptions): string | null;
}
export interface ResolvedUrlPathname {
    basePathname: string;
    filePath: string;
}
export type BasePathParams<basePath extends string = string> = string extends basePath ? Record<string, string | number | null | undefined> : Partial<MatchParams<basePath>>;
export interface ToUrlPathnameOptions<basePath extends string = string> {
    basePathname?: string;
    params?: BasePathParams<basePath>;
}
export declare function compileRoutes<const basePath extends string>(basePath: basePath, routeConfigs: readonly RouteConfig[]): CompiledRoutes;
export {};
//# sourceMappingURL=routes.d.ts.map