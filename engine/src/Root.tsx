import React from "react";
import { Composition } from "remotion";
import "@fontsource/inter/900.css";
import { TdnV144 } from "./videos/TdnV144";
export const Root: React.FC = () => <>
  <Composition id="TdnV144" component={TdnV144} width={720} height={1280} fps={30} durationInFrames={1941} />
</>;
