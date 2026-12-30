import React from "react";
import { Composition } from "remotion";
import "@fontsource/inter/900.css";
import { MwV151 } from "./videos/MwV151";
export const Root: React.FC = () => <>
  <Composition id="MwV151" component={MwV151} width={720} height={1280} fps={30} durationInFrames={1035} />
</>;
