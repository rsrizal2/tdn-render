import React from "react";
import { Composition } from "remotion";
import "@fontsource/inter/900.css";
import { FbV204 } from "./videos/FbV204";
export const Root: React.FC = () => <>
  <Composition id="FbV204" component={FbV204} width={720} height={1280} fps={30} durationInFrames={755} />
</>;
