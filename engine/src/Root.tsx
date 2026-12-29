import React from "react";
import { Composition } from "remotion";
import "@fontsource/inter/900.css";
import { MwV147 } from "./videos/MwV147";
export const Root: React.FC = () => <>
  <Composition id="MwV147" component={MwV147} width={720} height={1280} fps={30} durationInFrames={1041} />
</>;
