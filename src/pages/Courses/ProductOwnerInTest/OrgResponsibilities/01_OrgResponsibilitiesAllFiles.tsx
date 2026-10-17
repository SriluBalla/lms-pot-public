import { lazy, Suspense, type ComponentType, type LazyExoticComponent } from "react";

const wrap = (C: LazyExoticComponent<ComponentType>) =>
    function Wrapped(): React.ReactElement {
        return (
            <Suspense fallback={<div role="status" className="course-loading">Loading module…</div>}>
                <C />
            </Suspense>
        );
    };

const ProductionDataSanctity = lazy(() => import("./ProductionDataSanctity"));
const StandardizingCommonFeatures = lazy(() => import("./StandardizingCommonFeatures"));
const StandardizingLowerEnvironments = lazy(() => import("./StandardizingLowerEnvironments"));
const StandardizingReleases = lazy(() => import("./StandardizingReleases"));
const StandardizingFoundations = lazy(() => import("./StandardizingFoundations"));
const OrgResponsibilitiesCheatSheet = lazy(() => import("./OrgResponsibilitiesCheatSheet"));

export const OrgResponsibilitiesAllFiles = [
    wrap(ProductionDataSanctity),
    wrap(StandardizingCommonFeatures),
    wrap(StandardizingLowerEnvironments),
    wrap(StandardizingReleases),
    wrap(StandardizingFoundations),
    wrap(OrgResponsibilitiesCheatSheet),
];

export default OrgResponsibilitiesAllFiles;