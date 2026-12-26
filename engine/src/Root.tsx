import React from "react";
import { Composition } from "remotion";
import "@fontsource/inter/900.css";
import { TdnV132 } from "./videos/TdnV132";
export const Root: React.FC = () => <>
  <Composition id="TdnV132" component={TdnV132} width={720} height={1280} fps={30} durationInFrames={1983} />
</>;
