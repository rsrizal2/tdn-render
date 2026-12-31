import React from "react";
import { Composition } from "remotion";
import "@fontsource/inter/900.css";
import { FbV203 } from "./videos/FbV203";
export const Root: React.FC = () => <>
  <Composition id="FbV203" component={FbV203} width={720} height={1280} fps={30} durationInFrames={836} />
</>;
