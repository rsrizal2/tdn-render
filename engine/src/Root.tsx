import React from "react";
import { Composition } from "remotion";
import "@fontsource/inter/900.css";
import { FbV207 } from "./videos/FbV207";
export const Root: React.FC = () => <>
  <Composition id="FbV207" component={FbV207} width={720} height={1280} fps={30} durationInFrames={713} />
</>;
