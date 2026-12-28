import React from "react";
import { Composition } from "remotion";
import "@fontsource/inter/900.css";
import { FbV191 } from "./videos/FbV191";
export const Root: React.FC = () => <>
  <Composition id="FbV191" component={FbV191} width={720} height={1280} fps={30} durationInFrames={885} />
</>;
