import React from "react";
import { Composition } from "remotion";
import "@fontsource/inter/900.css";
import { TdnV145 } from "./videos/TdnV145";
export const Root: React.FC = () => <>
  <Composition id="TdnV145" component={TdnV145} width={720} height={1280} fps={30} durationInFrames={1959} />
</>;
