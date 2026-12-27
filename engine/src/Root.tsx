import React from "react";
import { Composition } from "remotion";
import "@fontsource/inter/900.css";
import { MwV139 } from "./videos/MwV139";
export const Root: React.FC = () => <>
  <Composition id="MwV139" component={MwV139} width={720} height={1280} fps={30} durationInFrames={1021} />
</>;
