import React from "react";
import { Composition } from "remotion";
import "@fontsource/inter/900.css";
import { FbV201 } from "./videos/FbV201";
export const Root: React.FC = () => <>
  <Composition id="FbV201" component={FbV201} width={720} height={1280} fps={30} durationInFrames={938} />
</>;
