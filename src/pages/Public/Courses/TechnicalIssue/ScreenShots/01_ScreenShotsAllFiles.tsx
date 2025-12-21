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

// const SSBasics = lazy(() => import("./SSBasics"));
const ScreenshotIntro = lazy(() => import("./SSIntro"));
const SSName = lazy(() => import("./SSName"));
const SSHighlight = lazy(() => import("./SSHighlight"));
// const SSHighlight2 = lazy(() => import("./SSHighlight2"));
const SSTime = lazy(() => import("./SSTime"));
const ScreenshotsCheatSheet = lazy(() => import("./SSCheatSheet"));


export const ScreenShotsAllFiles = [

  // wrap(SSBasics),
  wrap(ScreenshotIntro),
  wrap(SSName),
  wrap(SSHighlight),
  // wrap(SSHighlight2),
  wrap(SSTime),
  wrap(ScreenshotsCheatSheet),
];


// Intro - Intro, Why, When, Examples
// Issue Name - System Name vs Custom Name, Why, How
// Highlighting - Intro, Red Box, Red Arrow, Blue Box, Blue Arrow, 
// // Green Box, Green Arrow, How not to Highlight, Best Practices
// 
