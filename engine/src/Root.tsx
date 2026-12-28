import React from "react";
import { Composition } from "remotion";
import "@fontsource/inter/900.css";
import { MwV143 } from "./videos/MwV143";
export const Root: React.FC = () => <>
  <Composition id="MwV143" component={MwV143} width={720} height={1280} fps={30} durationInFrames={996} />
</>;
