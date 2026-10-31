import { lazy, Suspense, type ComponentType, type LazyExoticComponent } from "react";

const wrap = (
  C: LazyExoticComponent<ComponentType>
) => function Wrapped(): React.ReactElement {
  return (
    <Suspense fallback={<div role="status">Loading…</div>}>
      <C />
    </Suspense>
  );
};

const VideoIntro = lazy(() => import("./VideoIntro"));
const VideoEditing = lazy(() => import("./VideoEditing"));
const VideoNaming = lazy(() => import("./VideoNaming"));
const VideoVsGif = lazy(() => import("./VideoVsGif"));
const Animated = lazy(() => import("./Animated"));
const EphemeralMessages = lazy(() => import("./EphemeralMessages"));
const VideoCheatsheet = lazy(() => import("./01_VideoCheatsheet"));


export const IssueVideoAllFiles = [

  wrap(VideoIntro),
  wrap(VideoEditing),
  wrap(VideoNaming),
  wrap(VideoVsGif),
  wrap(Animated),
  wrap(EphemeralMessages),
  wrap(VideoCheatsheet),
];
