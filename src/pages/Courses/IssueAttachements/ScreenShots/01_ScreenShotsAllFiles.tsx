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

const ScreenshotIntro = lazy(() => import("./SSIntro"));
const SSName = lazy(() => import("./SSName"));
const SSHighlight = lazy(() => import("./SSHighlight"));
const SSDrawbacks = lazy(() => import("./SSDrawbacks"));
const SSTime = lazy(() => import("./SSTime"));
const ScreenshotsCheatSheet = lazy(() => import("./01_SSCheatSheet"));


export const ScreenShotsAllFiles = [

  wrap(ScreenshotIntro),
  wrap(SSName),
  wrap(SSHighlight),
  wrap(SSTime),
  wrap(SSDrawbacks),
  wrap(ScreenshotsCheatSheet),
];
