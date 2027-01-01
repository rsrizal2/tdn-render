import React from "react";
import { Composition } from "remotion";
import "@fontsource/inter/900.css";
import { FbV209 } from "./videos/FbV209";
export const Root: React.FC = () => <>
  <Composition id="FbV209" component={FbV209} width={720} height={1280} fps={30} durationInFrames={704} />
</>;
