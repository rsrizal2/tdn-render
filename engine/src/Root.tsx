import React from "react";
import { Composition } from "remotion";
import "@fontsource/inter/900.css";
import { Main } from "./Main";
import { FbV182 } from "./videos/FbV182";
export const Root: React.FC = () => <>
  <Composition id="Main" component={Main} width={720} height={1280} fps={30} durationInFrames={60} />
  <Composition id="FbV182" component={FbV182} width={720} height={1280} fps={30} durationInFrames={892} />
</>;
