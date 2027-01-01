import React from "react";
import { Composition } from "remotion";
import "@fontsource/inter/900.css";
import { MwV159 } from "./videos/MwV159";
export const Root: React.FC = () => <>
  <Composition id="MwV159" component={MwV159} width={720} height={1280} fps={30} durationInFrames={750} />
</>;
