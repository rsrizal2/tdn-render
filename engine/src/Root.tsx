import React from "react";
import { Composition } from "remotion";
import "@fontsource/inter/900.css";
import { TdnV141 } from "./videos/TdnV141";
export const Root: React.FC = () => <>
  <Composition id="TdnV141" component={TdnV141} width={720} height={1280} fps={30} durationInFrames={1852} />
</>;
