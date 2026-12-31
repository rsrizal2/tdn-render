import React from "react";
import { Composition } from "remotion";
import "@fontsource/inter/900.css";
import { FbV205 } from "./videos/FbV205";
export const Root: React.FC = () => <>
  <Composition id="FbV205" component={FbV205} width={720} height={1280} fps={30} durationInFrames={893} />
</>;
