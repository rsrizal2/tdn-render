import React from "react";
import { Composition } from "remotion";
import "@fontsource/inter/900.css";
import { FbV202 } from "./videos/FbV202";
export const Root: React.FC = () => <>
  <Composition id="FbV202" component={FbV202} width={720} height={1280} fps={30} durationInFrames={908} />
</>;
