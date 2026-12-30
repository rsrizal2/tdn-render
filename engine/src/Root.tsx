import React from "react";
import { Composition } from "remotion";
import "@fontsource/inter/900.css";
import { MwV152 } from "./videos/MwV152";
export const Root: React.FC = () => <>
  <Composition id="MwV152" component={MwV152} width={720} height={1280} fps={30} durationInFrames={1014} />
</>;
