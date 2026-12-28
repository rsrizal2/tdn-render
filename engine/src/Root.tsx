import React from "react";
import { Composition } from "remotion";
import "@fontsource/inter/900.css";
import { TdnV139 } from "./videos/TdnV139";
export const Root: React.FC = () => <>
  <Composition id="TdnV139" component={TdnV139} width={720} height={1280} fps={30} durationInFrames={1879} />
</>;
