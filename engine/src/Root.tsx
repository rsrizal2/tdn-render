import React from "react";
import { Composition } from "remotion";
import "@fontsource/inter/900.css";
import { TdnV154 } from "./videos/TdnV154";
export const Root: React.FC = () => <>
  <Composition id="TdnV154" component={TdnV154} width={720} height={1280} fps={30} durationInFrames={1701} />
</>;
