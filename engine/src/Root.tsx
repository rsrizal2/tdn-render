import React from "react";
import { Composition } from "remotion";
import "@fontsource/inter/900.css";
import { FbV188 } from "./videos/FbV188";
export const Root: React.FC = () => <>
  <Composition id="FbV188" component={FbV188} width={720} height={1280} fps={30} durationInFrames={908} />
</>;
