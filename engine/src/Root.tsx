import React from "react";
import { Composition } from "remotion";
import "@fontsource/inter/900.css";
import { FbV194 } from "./videos/FbV194";
export const Root: React.FC = () => <>
  <Composition id="FbV194" component={FbV194} width={720} height={1280} fps={30} durationInFrames={940} />
</>;
