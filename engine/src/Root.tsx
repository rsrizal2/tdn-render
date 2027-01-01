import React from "react";
import { Composition } from "remotion";
import "@fontsource/inter/900.css";
import { FbV208 } from "./videos/FbV208";
export const Root: React.FC = () => <>
  <Composition id="FbV208" component={FbV208} width={720} height={1280} fps={30} durationInFrames={718} />
</>;
