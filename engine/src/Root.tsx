import React from "react";
import { Composition } from "remotion";
import "@fontsource/inter/900.css";
import { FbV193 } from "./videos/FbV193";
export const Root: React.FC = () => <>
  <Composition id="FbV193" component={FbV193} width={720} height={1280} fps={30} durationInFrames={955} />
</>;
