import React from "react";
import { Composition } from "remotion";
import "@fontsource/inter/900.css";
import { MwV155 } from "./videos/MwV155";
export const Root: React.FC = () => <>
  <Composition id="MwV155" component={MwV155} width={720} height={1280} fps={30} durationInFrames={942} />
</>;
