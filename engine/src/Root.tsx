import React from "react";
import { Composition } from "remotion";
import "@fontsource/inter/900.css";
import { MwV138 } from "./videos/MwV138";
export const Root: React.FC = () => <>
  <Composition id="MwV138" component={MwV138} width={720} height={1280} fps={30} durationInFrames={894} />
</>;
