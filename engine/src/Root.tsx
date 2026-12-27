import React from "react";
import { Composition } from "remotion";
import "@fontsource/inter/900.css";
import { FbV189 } from "./videos/FbV189";
export const Root: React.FC = () => <>
  <Composition id="FbV189" component={FbV189} width={720} height={1280} fps={30} durationInFrames={903} />
</>;
