import React from "react";
import { Composition } from "remotion";
import "@fontsource/inter/900.css";
import { FbV187 } from "./videos/FbV187";
export const Root: React.FC = () => <>
  <Composition id="FbV187" component={FbV187} width={720} height={1280} fps={30} durationInFrames={855} />
</>;
