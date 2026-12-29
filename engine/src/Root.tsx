import React from "react";
import { Composition } from "remotion";
import "@fontsource/inter/900.css";
import { FbV196 } from "./videos/FbV196";
export const Root: React.FC = () => <>
  <Composition id="FbV196" component={FbV196} width={720} height={1280} fps={30} durationInFrames={1003} />
</>;
