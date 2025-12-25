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

const APIcurlIntro = lazy(() => import("./APIcurl"));



export const APIcurlAllFiles = [
  
  wrap(APIcurlIntro), 
  
];
