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

const CredentialsAuth = lazy(() => import("./CredentialsAuth"));
const GlobalAddresses = lazy(() => import("./GlobalAddresses"));
const SyntheticPersonas = lazy(() => import("./SyntheticPersonas"));

export const PersonalDataAllFiles = [
  wrap(CredentialsAuth),
  wrap(GlobalAddresses),
  wrap(SyntheticPersonas),
];