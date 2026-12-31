import React from "react";
import { Composition } from "remotion";
import "@fontsource/inter/900.css";
import { TdnV151 } from "./videos/TdnV151";
export const Root: React.FC = () => <>
  <Composition id="TdnV151" component={TdnV151} width={720} height={1280} fps={30} durationInFrames={2140} />
</>;
