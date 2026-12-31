import React from "react";
import { Composition } from "remotion";
import "@fontsource/inter/900.css";
import { TdnV150 } from "./videos/TdnV150";
export const Root: React.FC = () => <>
  <Composition id="TdnV150" component={TdnV150} width={720} height={1280} fps={30} durationInFrames={2172} />
</>;
