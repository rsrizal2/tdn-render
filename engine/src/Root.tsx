import React from "react";
import { Composition } from "remotion";
import "@fontsource/inter/900.css";
import { MwV135 } from "./videos/MwV135";
export const Root: React.FC = () => <>
  <Composition id="MwV135" component={MwV135} width={720} height={1280} fps={30} durationInFrames={1035} />
</>;
