import React from "react";
import { Composition } from "remotion";
import "@fontsource/inter/900.css";
import { MwV136 } from "./videos/MwV136";
export const Root: React.FC = () => <>
  <Composition id="MwV136" component={MwV136} width={720} height={1280} fps={30} durationInFrames={1023} />
</>;
