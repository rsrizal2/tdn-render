import React from "react";
import { Composition } from "remotion";
import "@fontsource/inter/900.css";
import { FbV185 } from "./videos/FbV185";
export const Root: React.FC = () => <>
  <Composition id="FbV185" component={FbV185} width={720} height={1280} fps={30} durationInFrames={920} />
</>;
