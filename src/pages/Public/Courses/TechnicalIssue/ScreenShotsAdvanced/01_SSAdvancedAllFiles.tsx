import { lazy, Suspense, type ComponentType, type LazyExoticComponent } from "react";

const wrap = (C: LazyExoticComponent<ComponentType>) =>
  function Wrapped(): React.ReactElement {
    return (
      <Suspense fallback={<div role="status">Loading…</div>}>
        <C />
      </Suspense>
    );
  };


// Foundations
const SSAdvancedIntro   = lazy(() => import("./SSAdvIntro"));

// Core capture patterns
const SSWorkflows       = lazy(() => import("./SSWorkflows"));
const SSDevTools        = lazy(() => import("./SSDevTools"));
const SSDataPersistence = lazy(() => import("./SSDataPersistence"));

// Context amplifiers
const SSMultiApp        = lazy(() => import("./SSMultiApp"));
const SSPage            = lazy(() => import("./SSPage"));

// Variability matrices
const SSMultiBrowser    = lazy(() => import("./SSMultiBrowser"));
const SSBrowserDevice   = lazy(() => import("./SSBrowserDevice"));
const MobileResponsive  = lazy(() => import("./MobileResponsive"));
const UiUxDiscrepancies = lazy(() => import("./SSUiUx"));

// Inclusivity & language
const SSAccessibility   = lazy(() => import("./SSAccessibility"));
const Localization      = lazy(() => import("./Localization"));

// Messaging & ephemerals
const ErrorMessages     = lazy(() => import("./ErrorMessages"));

// Cheatsheet
const SSBest            = lazy(() => import("./SSBest"));
const SSCheatSheet      = lazy(() => import("./SSCheatSheet"))

// Optional: grouped exports for sectioned rendering or a sidebar TOC
export const SS_SECTIONS = {
  

  foundations: [
    wrap(SSAdvancedIntro), // Done
  ],
  core: [
    wrap(SSWorkflows), // Done
    wrap(SSDevTools), // Done
    wrap(SSDataPersistence), // Done
  ],
  contextAmplifiers: [
    wrap(SSMultiApp), // Done
    wrap(SSPage), // Done
  ],
  variabilityMatrices: [
    wrap(SSMultiBrowser), // Done
    wrap(SSBrowserDevice), // Done
    wrap(MobileResponsive), // Done
    wrap(UiUxDiscrepancies), // Done
  ],
  inclusivityAndLanguage: [
    wrap(SSAccessibility),
    wrap(Localization),
  ],
  messagingAndEphemeral: [
    wrap(ErrorMessages),
  ],
  printCheatsheet: [
        wrap(SSBest),
    wrap(SSCheatSheet),
  ],
};

// Current flat list for your existing renderer
export const SSAdvancedAllFiles = [
  ...SS_SECTIONS.foundations,
  ...SS_SECTIONS.core,
  ...SS_SECTIONS.contextAmplifiers,
  ...SS_SECTIONS.variabilityMatrices,
  ...SS_SECTIONS.inclusivityAndLanguage,
  ...SS_SECTIONS.messagingAndEphemeral,
  ...SS_SECTIONS.printCheatsheet,
];
