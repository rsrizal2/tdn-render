import React from "react";
import { Composition } from "remotion";
import "@fontsource/inter/900.css";
import { FbV198 } from "./videos/FbV198";
export const Root: React.FC = () => <>
  <Composition id="FbV198" component={FbV198} width={720} height={1280} fps={30} durationInFrames={882} />
</>;
