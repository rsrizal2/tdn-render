import React from "react";
import { Composition } from "remotion";
import "@fontsource/inter/900.css";
import { TdnV143 } from "./videos/TdnV143";
export const Root: React.FC = () => <>
  <Composition id="TdnV143" component={TdnV143} width={720} height={1280} fps={30} durationInFrames={2008} />
</>;
