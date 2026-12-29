import React from "react";
import { Composition } from "remotion";
import "@fontsource/inter/900.css";
import { FbV195 } from "./videos/FbV195";
export const Root: React.FC = () => <>
  <Composition id="FbV195" component={FbV195} width={720} height={1280} fps={30} durationInFrames={784} />
</>;
