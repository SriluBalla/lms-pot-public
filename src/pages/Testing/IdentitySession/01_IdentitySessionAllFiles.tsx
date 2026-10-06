import { lazy, Suspense, type ComponentType, type LazyExoticComponent } from "react";

const wrap = (C: LazyExoticComponent<ComponentType>) =>
  function Wrapped(): React.ReactElement {
    return (
      <Suspense fallback={<div role="status" className="course-loading">Loading lesson…</div>}>
        <C />
      </Suspense>
    );
  };

const TokensCookiesStorage = lazy(() => import("./TokensCookiesStorage"));
const MultiTabBackButton = lazy(() => import("./MultiTabBackButton"));
const RbacEndpointGating = lazy(() => import("./RbacEndpointGating"));
const IdentitySessionCheatSheet = lazy(() => import("./IdentitySessionCheatSheet"));

export const IdentitySession4AllFiles = [
  wrap(TokensCookiesStorage),
  wrap(MultiTabBackButton),
  wrap(RbacEndpointGating),
  wrap(IdentitySessionCheatSheet),
];