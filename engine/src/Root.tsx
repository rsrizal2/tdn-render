import React from "react";
import { Composition } from "remotion";
import "@fontsource/inter/900.css";
import { MwV140 } from "./videos/MwV140";
export const Root: React.FC = () => <>
  <Composition id="MwV140" component={MwV140} width={720} height={1280} fps={30} durationInFrames={996} />
</>;
