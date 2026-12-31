import React from "react";
import { Composition } from "remotion";
import "@fontsource/inter/900.css";
import { TdnV152 } from "./videos/TdnV152";
export const Root: React.FC = () => <>
  <Composition id="TdnV152" component={TdnV152} width={720} height={1280} fps={30} durationInFrames={1902} />
</>;
