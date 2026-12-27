import React from "react";
import { Composition } from "remotion";
import "@fontsource/inter/900.css";
import { TdnV136 } from "./videos/TdnV136";
export const Root: React.FC = () => <>
  <Composition id="TdnV136" component={TdnV136} width={720} height={1280} fps={30} durationInFrames={2035} />
</>;
