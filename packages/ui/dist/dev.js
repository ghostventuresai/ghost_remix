import { componentStalenessCheck, reconcileAllRoots, setComponentStalenessCheck, } from "./runtime/refresh.js";
export { componentStalenessCheck, setComponentStalenessCheck };
export function requestReconciliation() {
    reconcileAllRoots();
}
//# sourceMappingURL=dev.js.map