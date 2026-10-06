import { lazy, Suspense, type ComponentType, type LazyExoticComponent } from "react";

const wrap = (C: LazyExoticComponent<ComponentType>) =>
  function Wrapped(): React.ReactElement {
    return (
      <Suspense fallback={<div role="status" className="course-loading">Loading lesson…</div>}>
        <C />
      </Suspense>
    );
  };

const StoryTwoTabTango = lazy(() => import("./StoryTwoTabTango"));
const StoryAccountLoop = lazy(() => import("./StoryAccountLoop"));
const StoryAutocompleteStateLeak = lazy(() => import("./StoryAutocompleteStateLeak"));
const StorySharedCookieBleed = lazy(() => import("./StorySharedCookieBleed"));
const StoryCollidingRouteGuards = lazy(() => import("./StoryCollidingRouteGuards"));
const StorySoftDeleteOAuth = lazy(() => import("./StorySoftDeleteOAuth"));
const StoryBfcacheHistoryLeak = lazy(() => import("./StoryBfcacheHistoryLeak"));

export const IdentitySessionsStateAllFiles = [
  wrap(StoryTwoTabTango),
  wrap(StoryAccountLoop),
  wrap(StoryAutocompleteStateLeak),
  wrap(StorySharedCookieBleed),
  wrap(StoryCollidingRouteGuards),
  wrap(StorySoftDeleteOAuth),
  wrap(StoryBfcacheHistoryLeak),
];