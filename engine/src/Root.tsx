import React from "react";
import { Composition } from "remotion";
import "@fontsource/inter/900.css";
import { FbV192 } from "./videos/FbV192";
export const Root: React.FC = () => <>
  <Composition id="FbV192" component={FbV192} width={720} height={1280} fps={30} durationInFrames={1038} />
</>;
