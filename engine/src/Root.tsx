import React from "react";
import { Composition } from "remotion";
import "@fontsource/inter/900.css";
import { TdnV147 } from "./videos/TdnV147";
export const Root: React.FC = () => <>
  <Composition id="TdnV147" component={TdnV147} width={720} height={1280} fps={30} durationInFrames={1950} />
</>;
