import React from "react";
import { Composition } from "remotion";
import "@fontsource/inter/900.css";
import { MwV153 } from "./videos/MwV153";
export const Root: React.FC = () => <>
  <Composition id="MwV153" component={MwV153} width={720} height={1280} fps={30} durationInFrames={888} />
</>;
