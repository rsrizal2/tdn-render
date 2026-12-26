import React from "react";
import { Composition } from "remotion";
import "@fontsource/inter/900.css";
import { Main } from "./Main";
import { NvidiaV4 } from "./videos/NvidiaV4";
import { TdnV1 } from "./videos/TdnV1";
import { TdnV2 } from "./videos/TdnV2";
import { TdnV3 } from "./videos/TdnV3";
import { TdnV5 } from "./videos/TdnV5";
import { TdnV6 } from "./videos/TdnV6";
import { TdnV7 } from "./videos/TdnV7";
import { TdnV8 } from "./videos/TdnV8";
import { TdnV9 } from "./videos/TdnV9";
import { TdnV10 } from "./videos/TdnV10";
import { TdnV11 } from "./videos/TdnV11";
import { TdnV12 } from "./videos/TdnV12";
import { TdnV13 } from "./videos/TdnV13";
import { TdnV14 } from "./videos/TdnV14";
import { TdnV15 } from "./videos/TdnV15";
import { TdnV16 } from "./videos/TdnV16";
import { TdnV17 } from "./videos/TdnV17";
import { TdnV18 } from "./videos/TdnV18";
import { TdnV19 } from "./videos/TdnV19";
import { TdnV20 } from "./videos/TdnV20";
import { TdnV21 } from "./videos/TdnV21";
import { TdnV23 } from "./videos/TdnV23";
import { TdnV24 } from "./videos/TdnV24";
import { TdnV22 } from "./videos/TdnV22";
import { TdnV25 } from "./videos/TdnV25";
import { FbV01 } from "./videos/FbV01";
import { FbV02 } from "./videos/FbV02";
import { FbV03 } from "./videos/FbV03";
import { FbV18 } from "./videos/FbV18";
import { FbV19 } from "./videos/FbV19";
import { FbV20 } from "./videos/FbV20";
import { FbV26 } from "./videos/FbV26";
import { FbV32 } from "./videos/FbV32";
import { FbV33 } from "./videos/FbV33";
import { FbV37 } from "./videos/FbV37";
import { FbV39 } from "./videos/FbV39";
import { FbV42 } from "./videos/FbV42";
import { FbV44 } from "./videos/FbV44";
import { FbV45 } from "./videos/FbV45";
import { FbV46 } from "./videos/FbV46";
import { FbV48 } from "./videos/FbV48";
import { TdnV52 } from "./videos/TdnV52";
import { TdnV53 } from "./videos/TdnV53";
import { TdnV54 } from "./videos/TdnV54";
import { TdnV61 } from "./videos/TdnV61";
import { TdnV65 } from "./videos/TdnV65";
import { TdnV68 } from "./videos/TdnV68";
import { FbV24 } from "./videos/FbV24";
import { FbV23 } from "./videos/FbV23";
import { MarketWireV1 } from "./videos/MarketWireV1";
import { MarketWireV2 } from "./videos/MarketWireV2";
import { MarketWireV3 } from "./videos/MarketWireV3";
import { MarketWireV4 } from "./videos/MarketWireV4";
import { MarketWireV6 } from "./videos/MarketWireV6";
import { MarketWireV8 } from "./videos/MarketWireV8";
import { MarketWireV5 } from "./videos/MarketWireV5";
import { MarketWireV7 } from "./videos/MarketWireV7";
import { MarketWireV16 } from "./videos/MarketWireV16";
import { MarketWireV19 } from "./videos/MarketWireV19";
import { FbV117 } from "./videos/FbV117";
import { FbV118 } from "./videos/FbV118";
import { FbV127 } from "./videos/FbV127";
import { FbV133 } from "./videos/FbV133";
import { FbV134 } from "./videos/FbV134";
import { FbV137 } from "./videos/FbV137";
import { FbV141 } from "./videos/FbV141";
import { FbV145 } from "./videos/FbV145";
import { FbV146 } from "./videos/FbV146";
import { FbV149 } from "./videos/FbV149";
import { FbV153 } from "./videos/FbV153";
import { FbV155 } from "./videos/FbV155";
import { FbV156 } from "./videos/FbV156";
import { FbV157 } from "./videos/FbV157";
import { FbV161 } from "./videos/FbV161";
import { FbV162 } from "./videos/FbV162";
import { FbV169 } from "./videos/FbV169";
import { FbV177 } from "./videos/FbV177";
import { FbV179 } from "./videos/FbV179";
import { FbV180 } from "./videos/FbV180";
import { FbV181 } from "./videos/FbV181";
import { BedahV2P1, BedahV2P2, BedahV2P3, BedahV2P4 } from "./videos/BedahV2";
import { BedahQP1, BedahQP2, BedahQP3, BedahQP4 } from "./videos/BedahQ";
import { BedahCZP1, BedahCZP2, BedahCZP3, BedahCZP4 } from "./videos/BedahCZ";
import { BedahNTP1, BedahNTP2, BedahNTP3, BedahNTP4 } from "./videos/BedahNT";
// DURATION: set durationInFrames = ceil(voiceover_seconds * 30). Use --props or edit per video.
export const Root: React.FC = () => <>
  <Composition id="Main" component={Main} width={720} height={1280} fps={30} durationInFrames={60} />
  <Composition id="NvidiaV4" component={NvidiaV4} width={720} height={1280} fps={30} durationInFrames={661} />
  <Composition id="TdnV1" component={TdnV1} width={720} height={1280} fps={30} durationInFrames={693} />
  <Composition id="TdnV2" component={TdnV2} width={720} height={1280} fps={30} durationInFrames={766} />
  <Composition id="TdnV3" component={TdnV3} width={720} height={1280} fps={30} durationInFrames={662} />
  <Composition id="TdnV5" component={TdnV5} width={720} height={1280} fps={30} durationInFrames={918} />
  <Composition id="TdnV6" component={TdnV6} width={720} height={1280} fps={30} durationInFrames={945} />
  <Composition id="TdnV7" component={TdnV7} width={720} height={1280} fps={30} durationInFrames={1895} />
  <Composition id="TdnV8" component={TdnV8} width={720} height={1280} fps={30} durationInFrames={1979} />
  <Composition id="TdnV9" component={TdnV9} width={720} height={1280} fps={30} durationInFrames={1867} />
  <Composition id="TdnV10" component={TdnV10} width={720} height={1280} fps={30} durationInFrames={2070} />
  <Composition id="TdnV11" component={TdnV11} width={720} height={1280} fps={30} durationInFrames={2010} />
  <Composition id="TdnV12" component={TdnV12} width={720} height={1280} fps={30} durationInFrames={1957} />
  <Composition id="TdnV13" component={TdnV13} width={720} height={1280} fps={30} durationInFrames={2122} />
  <Composition id="TdnV14" component={TdnV14} width={720} height={1280} fps={30} durationInFrames={1931} />
  <Composition id="TdnV15" component={TdnV15} width={720} height={1280} fps={30} durationInFrames={1756} />
  <Composition id="TdnV16" component={TdnV16} width={720} height={1280} fps={30} durationInFrames={1969} />
  <Composition id="TdnV17" component={TdnV17} width={720} height={1280} fps={30} durationInFrames={2128} />
  <Composition id="TdnV18" component={TdnV18} width={720} height={1280} fps={30} durationInFrames={1901} />
  <Composition id="TdnV19" component={TdnV19} width={720} height={1280} fps={30} durationInFrames={1878} />
  <Composition id="TdnV20" component={TdnV20} width={720} height={1280} fps={30} durationInFrames={1963} />
  <Composition id="TdnV21" component={TdnV21} width={720} height={1280} fps={30} durationInFrames={1905} />
  <Composition id="TdnV23" component={TdnV23} width={720} height={1280} fps={30} durationInFrames={1867} />
  <Composition id="TdnV24" component={TdnV24} width={720} height={1280} fps={30} durationInFrames={1779} />
  <Composition id="TdnV22" component={TdnV22} width={720} height={1280} fps={30} durationInFrames={1888} />
  <Composition id="TdnV25" component={TdnV25} width={720} height={1280} fps={30} durationInFrames={1898} />
  <Composition id="FbV01" component={FbV01} width={720} height={1280} fps={30} durationInFrames={1296} />
  <Composition id="FbV02" component={FbV02} width={720} height={1280} fps={30} durationInFrames={1416} />
  <Composition id="FbV03" component={FbV03} width={720} height={1280} fps={30} durationInFrames={1223} />
  <Composition id="FbV18" component={FbV18} width={720} height={1280} fps={30} durationInFrames={1328} />
  <Composition id="FbV19" component={FbV19} width={720} height={1280} fps={30} durationInFrames={1224} />
  <Composition id="FbV20" component={FbV20} width={720} height={1280} fps={30} durationInFrames={1356} />
  <Composition id="FbV26" component={FbV26} width={720} height={1280} fps={30} durationInFrames={1284} />
  <Composition id="FbV32" component={FbV32} width={720} height={1280} fps={30} durationInFrames={1412} />
  <Composition id="FbV33" component={FbV33} width={720} height={1280} fps={30} durationInFrames={1308} />
  <Composition id="FbV37" component={FbV37} width={720} height={1280} fps={30} durationInFrames={1321} />
  <Composition id="FbV39" component={FbV39} width={720} height={1280} fps={30} durationInFrames={1343} />
  <Composition id="FbV42" component={FbV42} width={720} height={1280} fps={30} durationInFrames={1433} />
  <Composition id="FbV44" component={FbV44} width={720} height={1280} fps={30} durationInFrames={1414} />
  <Composition id="FbV45" component={FbV45} width={720} height={1280} fps={30} durationInFrames={1418} />
  <Composition id="FbV46" component={FbV46} width={720} height={1280} fps={30} durationInFrames={1427} />
  <Composition id="FbV48" component={FbV48} width={720} height={1280} fps={30} durationInFrames={1419} />
  <Composition id="TdnV52" component={TdnV52} width={720} height={1280} fps={30} durationInFrames={1962} />
  <Composition id="TdnV53" component={TdnV53} width={720} height={1280} fps={30} durationInFrames={2054} />
  <Composition id="TdnV54" component={TdnV54} width={720} height={1280} fps={30} durationInFrames={2037} />
  <Composition id="TdnV61" component={TdnV61} width={720} height={1280} fps={30} durationInFrames={1997} />
  <Composition id="TdnV65" component={TdnV65} width={720} height={1280} fps={30} durationInFrames={1950} />
  <Composition id="TdnV68" component={TdnV68} width={720} height={1280} fps={30} durationInFrames={1902} />
  <Composition id="FbV24" component={FbV24} width={720} height={1280} fps={30} durationInFrames={1389} />
  <Composition id="FbV23" component={FbV23} width={720} height={1280} fps={30} durationInFrames={1165} />
  <Composition id="MarketWireV1" component={MarketWireV1} width={720} height={1280} fps={30} durationInFrames={1635} />
  <Composition id="MarketWireV2" component={MarketWireV2} width={720} height={1280} fps={30} durationInFrames={1584} />
  <Composition id="MarketWireV3" component={MarketWireV3} width={720} height={1280} fps={30} durationInFrames={1753} />
  <Composition id="MarketWireV4" component={MarketWireV4} width={720} height={1280} fps={30} durationInFrames={1501} />
  <Composition id="MarketWireV6" component={MarketWireV6} width={720} height={1280} fps={30} durationInFrames={1498} />
  <Composition id="MarketWireV8" component={MarketWireV8} width={720} height={1280} fps={30} durationInFrames={1441} />
  <Composition id="MarketWireV5" component={MarketWireV5} width={720} height={1280} fps={30} durationInFrames={1614} />
  <Composition id="MarketWireV7" component={MarketWireV7} width={720} height={1280} fps={30} durationInFrames={1358} />
  <Composition id="MarketWireV16" component={MarketWireV16} width={720} height={1280} fps={30} durationInFrames={1703} />
  <Composition id="MarketWireV19" component={MarketWireV19} width={720} height={1280} fps={30} durationInFrames={1628} />
  <Composition id="FbV117" component={FbV117} width={720} height={1280} fps={30} durationInFrames={1391} />
      <Composition id="FbV118" component={FbV118} width={720} height={1280} fps={30} durationInFrames={1281} />
      <Composition id="FbV127" component={FbV127} width={720} height={1280} fps={30} durationInFrames={1283} />
      <Composition id="FbV133" component={FbV133} width={720} height={1280} fps={30} durationInFrames={904} />
      <Composition id="FbV134" component={FbV134} width={720} height={1280} fps={30} durationInFrames={938} />
      <Composition id="FbV137" component={FbV137} width={720} height={1280} fps={30} durationInFrames={898} />
      <Composition id="FbV141" component={FbV141} width={720} height={1280} fps={30} durationInFrames={856} />
      <Composition id="FbV145" component={FbV145} width={720} height={1280} fps={30} durationInFrames={858} />
      <Composition id="FbV146" component={FbV146} width={720} height={1280} fps={30} durationInFrames={870} />
      <Composition id="FbV149" component={FbV149} width={720} height={1280} fps={30} durationInFrames={978} />
      <Composition id="FbV153" component={FbV153} width={720} height={1280} fps={30} durationInFrames={935} />
      <Composition id="FbV155" component={FbV155} width={720} height={1280} fps={30} durationInFrames={992} />
      <Composition id="FbV156" component={FbV156} width={720} height={1280} fps={30} durationInFrames={1011} />
      <Composition id="FbV157" component={FbV157} width={720} height={1280} fps={30} durationInFrames={836} />
      <Composition id="FbV161" component={FbV161} width={720} height={1280} fps={30} durationInFrames={803} />
      <Composition id="FbV162" component={FbV162} width={720} height={1280} fps={30} durationInFrames={828} />
      <Composition id="FbV169" component={FbV169} width={720} height={1280} fps={30} durationInFrames={936} />
      <Composition id="FbV177" component={FbV177} width={720} height={1280} fps={30} durationInFrames={911} />
      <Composition id="FbV179" component={FbV179} width={720} height={1280} fps={30} durationInFrames={931} />
      <Composition id="FbV180" component={FbV180} width={720} height={1280} fps={30} durationInFrames={951} />
      <Composition id="FbV181" component={FbV181} width={720} height={1280} fps={30} durationInFrames={951} />
  <Composition id="BedahV2P1" component={BedahV2P1} width={1280} height={720} fps={30} durationInFrames={4041} />
  <Composition id="BedahV2P2" component={BedahV2P2} width={1280} height={720} fps={30} durationInFrames={4167} />
  <Composition id="BedahV2P3" component={BedahV2P3} width={1280} height={720} fps={30} durationInFrames={3492} />
  <Composition id="BedahV2P4" component={BedahV2P4} width={1280} height={720} fps={30} durationInFrames={4278} />
  <Composition id="BedahQP1" component={BedahQP1} width={1280} height={720} fps={30} durationInFrames={4539} />
  <Composition id="BedahQP2" component={BedahQP2} width={1280} height={720} fps={30} durationInFrames={2973} />
  <Composition id="BedahQP3" component={BedahQP3} width={1280} height={720} fps={30} durationInFrames={4386} />
  <Composition id="BedahQP4" component={BedahQP4} width={1280} height={720} fps={30} durationInFrames={4416} />
  <Composition id="BedahCZP1" component={BedahCZP1} width={1280} height={720} fps={30} durationInFrames={4938} />
  <Composition id="BedahCZP2" component={BedahCZP2} width={1280} height={720} fps={30} durationInFrames={4400} />
  <Composition id="BedahCZP3" component={BedahCZP3} width={1280} height={720} fps={30} durationInFrames={4565} />
  <Composition id="BedahCZP4" component={BedahCZP4} width={1280} height={720} fps={30} durationInFrames={3650} />
  <Composition id="BedahNTP1" component={BedahNTP1} width={1280} height={720} fps={30} durationInFrames={4357} />
  <Composition id="BedahNTP2" component={BedahNTP2} width={1280} height={720} fps={30} durationInFrames={4208} />
  <Composition id="BedahNTP3" component={BedahNTP3} width={1280} height={720} fps={30} durationInFrames={3992} />
  <Composition id="BedahNTP4" component={BedahNTP4} width={1280} height={720} fps={30} durationInFrames={5546} />
</>;
