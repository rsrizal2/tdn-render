import React from "react";
import { Composition } from "remotion";
import "@fontsource/inter/900.css";
import { FbV186 } from "./videos/FbV186";
export const Root: React.FC = () => <>
  <Composition id="FbV186" component={FbV186} width={720} height={1280} fps={30} durationInFrames={930} />
</>;
