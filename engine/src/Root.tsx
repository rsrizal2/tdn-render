import React from "react";
import { Composition } from "remotion";
import "@fontsource/inter/900.css";
import { MwV146 } from "./videos/MwV146";
export const Root: React.FC = () => <>
  <Composition id="MwV146" component={MwV146} width={720} height={1280} fps={30} durationInFrames={1047} />
</>;
