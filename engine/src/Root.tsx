import React from "react";
import { Composition } from "remotion";
import "@fontsource/inter/900.css";
import { FbV206 } from "./videos/FbV206";
export const Root: React.FC = () => <>
  <Composition id="FbV206" component={FbV206} width={720} height={1280} fps={30} durationInFrames={796} />
</>;
