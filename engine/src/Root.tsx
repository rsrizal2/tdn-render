import React from "react";
import { Composition } from "remotion";
import "@fontsource/inter/900.css";
import { MwV154 } from "./videos/MwV154";
export const Root: React.FC = () => <>
  <Composition id="MwV154" component={MwV154} width={720} height={1280} fps={30} durationInFrames={1020} />
</>;
