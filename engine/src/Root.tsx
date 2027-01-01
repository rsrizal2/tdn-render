import React from "react";
import { Composition } from "remotion";
import "@fontsource/inter/900.css";
import { MwV160 } from "./videos/MwV160";
export const Root: React.FC = () => <>
  <Composition id="MwV160" component={MwV160} width={720} height={1280} fps={30} durationInFrames={709} />
</>;
