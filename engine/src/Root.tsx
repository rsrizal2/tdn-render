import React from "react";
import { Composition } from "remotion";
import { FbV178 } from "./videos/FbV178";
export const Root: React.FC = () => (
  <>
    <Composition id="FbV178" component={FbV178} width={720} height={1280} fps={30} durationInFrames={756} />
  </>
);
