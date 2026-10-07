import { lazy, Suspense, type ComponentType, type LazyExoticComponent } from "react";

const wrap = (C: LazyExoticComponent<ComponentType>) =>
  function Wrapped(): React.ReactElement {
    return (
      <Suspense fallback={<div role="status" className="course-loading">Loading lesson…</div>}>
        <C />
      </Suspense>
    );
  };

const StoryMarsOrbiter = lazy(() => import("./StoryMarsOrbiter"));
const StoryAriane5 = lazy(() => import("./StoryAriane5"));
const StoryCrowdStrike = lazy(() => import("./StoryCrowdStrike"));
const StoryKnightCapital = lazy(() => import("./StoryKnightCapital"));
const StoryATTNetwork = lazy(() => import("./StoryATTNetwork"));
const StoryStagingLeak = lazy(() => import("./StoryStagingLeak"));
const StoryWebhookCascade = lazy(() => import("./StoryWebhookCascade"));
const StoryCollidingState = lazy(() => import("./StoryCollidingState"));

export const ArchIntDeplyAllFiles = [
  wrap(StoryMarsOrbiter),
  wrap(StoryAriane5),
  wrap(StoryCrowdStrike),
  wrap(StoryKnightCapital),
  wrap(StoryATTNetwork),
  wrap(StoryStagingLeak),
  wrap(StoryWebhookCascade),
  wrap(StoryCollidingState),
];