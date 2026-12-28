import React from "react";
import { Composition } from "remotion";
import "@fontsource/inter/900.css";
import { MwV142 } from "./videos/MwV142";
export const Root: React.FC = () => <>
  <Composition id="MwV142" component={MwV142} width={720} height={1280} fps={30} durationInFrames={1047} />
</>;
