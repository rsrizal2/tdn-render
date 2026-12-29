import React from "react";
import { Composition } from "remotion";
import "@fontsource/inter/900.css";
import { MwV145 } from "./videos/MwV145";
export const Root: React.FC = () => <>
  <Composition id="MwV145" component={MwV145} width={720} height={1280} fps={30} durationInFrames={945} />
</>;
