import React from "react";
import { Composition } from "remotion";
import "@fontsource/inter/900.css";
import { TdnV131 } from "./videos/TdnV131";
export const Root: React.FC = () => <>
  <Composition id="TdnV131" component={TdnV131} width={720} height={1280} fps={30} durationInFrames={1899} />
</>;
