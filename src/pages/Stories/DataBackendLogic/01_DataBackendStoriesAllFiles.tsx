import { lazy, Suspense, type ComponentType, type LazyExoticComponent } from "react";
import StoryAriane5 from "../ArchIntDeply/StoryAriane5";

const wrap = (C: LazyExoticComponent<ComponentType>) =>
  function Wrapped(): React.ReactElement {
    return (
      <Suspense fallback={<div role="status" className="course-loading">Loading lesson…</div>}>
        <C />
      </Suspense>
    );
  };

const StoryUnstableSort = lazy(() => import("./StoryUnstableSort"));
const StoryZeroCoupon = lazy(() => import("./StoryZeroCoupon"));
const StoryFloatingPenny = lazy(() => import("./StoryFloatingPenny"));
const StoryExportOOM = lazy(() => import("./StoryExportOOM"));
const StoryRegexSearchCrash = lazy(() => import("./StoryRegexSearchCrash"));
const StoryCaseSensitiveEmail = lazy(() => import("./StoryCaseSensitiveEmail"));


export const DataBackendStoriesAllFiles = [
  wrap(StoryUnstableSort),
  wrap(StoryZeroCoupon),
  wrap(StoryFloatingPenny),
  wrap(StoryExportOOM),
  wrap(StoryRegexSearchCrash),
  wrap(StoryCaseSensitiveEmail),
  
];