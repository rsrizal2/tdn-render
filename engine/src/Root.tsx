import React from "react";
import { Composition } from "remotion";
import "@fontsource/inter/900.css";
import { TdnV137 } from "./videos/TdnV137";
export const Root: React.FC = () => <>
  <Composition id="TdnV137" component={TdnV137} width={720} height={1280} fps={30} durationInFrames={1852} />
</>;
