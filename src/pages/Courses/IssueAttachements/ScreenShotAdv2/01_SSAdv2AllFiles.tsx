import { lazy, Suspense, type ComponentType, type LazyExoticComponent } from "react";

const wrap = (C: LazyExoticComponent<ComponentType>) =>
  function Wrapped(): React.ReactElement {
    return (
      <Suspense fallback={<div role="status">Loading…</div>}>
        <C />
      </Suspense>
    );
  };


const SSDevTools = lazy(() => import("./SSDevTools"));
const SSDataPersistence = lazy(() => import("./SSDataPersistence"));
const SSMultiBrowser = lazy(() => import("./SSMultiBrowser"));
const SSBrowserDevice = lazy(() => import("./SSBrowserDevice"));
const SSMobileResponsive = lazy(() => import("./SSMobileResponsive"));
const SSAccessibility = lazy(() => import("./SSAccessibility"));
const Localization = lazy(() => import("./Localization"));
const SSAdv2CheatSheet = lazy(() => import("./SSAdv2CheatSheet"))

// Optional: grouped exports for sectioned rendering or a sidebar TOC
export const SSAdv2AllFiles = [

  wrap(SSDevTools), // Done
  wrap(SSDataPersistence), // Done
  wrap(SSMultiBrowser), // Done
  wrap(SSBrowserDevice), // Done
  wrap(SSMobileResponsive), // Done
  wrap(SSAccessibility),
  wrap(Localization),
  wrap(SSAdv2CheatSheet),
];

