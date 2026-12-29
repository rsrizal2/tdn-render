import React from "react";
import { Composition } from "remotion";
import "@fontsource/inter/900.css";
import { TdnV142 } from "./videos/TdnV142";
export const Root: React.FC = () => <>
  <Composition id="TdnV142" component={TdnV142} width={720} height={1280} fps={30} durationInFrames={1896} />
</>;
