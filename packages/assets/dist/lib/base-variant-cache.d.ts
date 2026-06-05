interface BaseVariantRecord {
    identityPath: string;
    invalidationVersion: number;
}
export interface BaseVariantCache<record extends BaseVariantRecord, value> {
    get(record: record, basePathname: string, create: () => Promise<value>): Promise<value>;
    prune(): void;
}
export declare function createBaseVariantCache<record extends BaseVariantRecord, value>(options: {
    getRecord(identityPath: string): record;
}): BaseVariantCache<record, value>;
export {};
//# sourceMappingURL=base-variant-cache.d.ts.map