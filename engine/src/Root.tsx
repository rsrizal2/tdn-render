import React from "react";
import { Composition } from "remotion";
import "@fontsource/inter/900.css";
import { TdnV140 } from "./videos/TdnV140";
export const Root: React.FC = () => <>
  <Composition id="TdnV140" component={TdnV140} width={720} height={1280} fps={30} durationInFrames={1872} />
</>;
