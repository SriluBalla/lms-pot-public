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

const AuthProductMap = lazy(() => import("./AuthProductMap"));
const AuthPageLoad = lazy(() => import("./AuthPageLoad"));
const AuthBlankFields = lazy(() => import("./AuthBlankFields"));
const AuthInvalidCreds = lazy(() => import("./AuthInvalidCreds"));
const AuthValidLogin = lazy(() => import("./AuthValidLogin"));
const AuthLogout = lazy(() => import("./AuthLogout"));
const AuthSessionCheatSheet = lazy(() => import("./AuthSessionCheatSheet"));

export const AuthSessionAllFiles = [
  
  wrap(AuthProductMap), 
  wrap(AuthPageLoad), 
  wrap(AuthBlankFields), 
  wrap(AuthInvalidCreds), 
  wrap(AuthValidLogin), 
  wrap(AuthLogout), 
  wrap(AuthSessionCheatSheet), 
];
