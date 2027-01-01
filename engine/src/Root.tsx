import React from "react";
import { Composition } from "remotion";
import "@fontsource/inter/900.css";
import { TdnV155 } from "./videos/TdnV155";
export const Root: React.FC = () => <>
  <Composition id="TdnV155" component={TdnV155} width={720} height={1280} fps={30} durationInFrames={1875} />
</>;
