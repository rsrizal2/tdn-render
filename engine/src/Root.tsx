import React from "react";
import { Composition } from "remotion";
import "@fontsource/inter/900.css";
import { MwV141 } from "./videos/MwV141";
export const Root: React.FC = () => <>
  <Composition id="MwV141" component={MwV141} width={720} height={1280} fps={30} durationInFrames={1002} />
</>;
