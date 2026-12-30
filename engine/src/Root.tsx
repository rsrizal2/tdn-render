import React from "react";
import { Composition } from "remotion";
import "@fontsource/inter/900.css";
import { FbV200 } from "./videos/FbV200";
export const Root: React.FC = () => <>
  <Composition id="FbV200" component={FbV200} width={720} height={1280} fps={30} durationInFrames={819} />
</>;
