import { lazy, Suspense, type ComponentType, type LazyExoticComponent } from "react";

const wrap = (C: LazyExoticComponent<ComponentType>) =>
  function Wrapped(): React.ReactElement {
    return (
      <Suspense fallback={<div role="status" className="course-loading">Loading lesson…</div>}>
        <C />
      </Suspense>
    );
  };

const StoryGraceMoth = lazy(() => import("./StoryGraceMoth"));
const StoryPatriotMissile = lazy(() => import("./StoryPatriotMissile"));
const StoryTherac25 = lazy(() => import("./StoryTherac25"));
const StoryTeslaAutopilot = lazy(() => import("./StoryTeslaAutopilot"));
const StoryWarehouseScanner = lazy(() => import("./StoryWarehouseScanner"));
const StorySoftKeyboard = lazy(() => import("./StorySoftKeyboard"));

export const DevicesHardwareAllFiles = [
  wrap(StoryGraceMoth),
  wrap(StoryPatriotMissile),
  wrap(StoryTherac25),
  wrap(StoryTeslaAutopilot),
  wrap(StoryWarehouseScanner),
  wrap(StorySoftKeyboard),
];