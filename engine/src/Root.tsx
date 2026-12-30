import React from "react";
import { Composition } from "remotion";
import "@fontsource/inter/900.css";
import { MwV150 } from "./videos/MwV150";
export const Root: React.FC = () => <>
  <Composition id="MwV150" component={MwV150} width={720} height={1280} fps={30} durationInFrames={1022} />
</>;
