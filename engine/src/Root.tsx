import React from "react";
import { Composition } from "remotion";
import "@fontsource/inter/900.css";
import { Main } from "./Main";
import { TdnV135 } from "./videos/TdnV135";
export const Root: React.FC = () => <>
  <Composition id="Main" component={Main} width={720} height={1280} fps={30} durationInFrames={60} />
  <Composition id="TdnV135" component={TdnV135} width={720} height={1280} fps={30} durationInFrames={1887} />
</>;
