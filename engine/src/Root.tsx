import React from "react";
import { Composition } from "remotion";
import "@fontsource/inter/900.css";
import { FbV199 } from "./videos/FbV199";
export const Root: React.FC = () => <>
  <Composition id="FbV199" component={FbV199} width={720} height={1280} fps={30} durationInFrames={963} />
</>;
