import React from "react";
import { Composition } from "remotion";
import "@fontsource/inter/900.css";
import { TdnV138 } from "./videos/TdnV138";
export const Root: React.FC = () => <>
  <Composition id="TdnV138" component={TdnV138} width={720} height={1280} fps={30} durationInFrames={1994} />
</>;
