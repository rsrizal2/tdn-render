import React from "react";
import { Composition } from "remotion";
import "@fontsource/inter/900.css";
import { MwV132 } from "./videos/MwV132";
import { MwV133 } from "./videos/MwV133";
export const Root: React.FC = () => <>
  <Composition id="MwV132" component={MwV132} width={720} height={1280} fps={30} durationInFrames={986} />
  <Composition id="MwV133" component={MwV133} width={720} height={1280} fps={30} durationInFrames={1010} />
</>;
