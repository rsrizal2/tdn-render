import React from "react";
import { Composition } from "remotion";
import "@fontsource/inter/900.css";
import { MwV144 } from "./videos/MwV144";
export const Root: React.FC = () => <>
  <Composition id="MwV144" component={MwV144} width={720} height={1280} fps={30} durationInFrames={828} />
</>;
