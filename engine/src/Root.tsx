import React from "react";
import { Composition } from "remotion";
import "@fontsource/inter/900.css";
import { FbV190 } from "./videos/FbV190";
export const Root: React.FC = () => <>
  <Composition id="FbV190" component={FbV190} width={720} height={1280} fps={30} durationInFrames={832} />
</>;
