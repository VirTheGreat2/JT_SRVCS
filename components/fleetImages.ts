import type { StaticImageData } from "next/image";
import fleetSedanImg from "@/src/assets/images/fleet_sedan_monochrome_1796840491609.jpg";
import fleetMpvImg from "@/src/assets/images/fleet_mpv_monochrome_1796840493072.jpg";
import fleetGrandiaImg from "@/src/assets/images/fleet_grandia_tourer_1796840493230.jpg";
import fleetAlphardImg from "@/src/assets/images/fleet_alphard_vip_1796840492758.jpg";
import fleetSuvImg from "@/src/assets/images/fleet_suv_executive_1796840493237.jpg";
import fleetCoasterImg from "@/src/assets/images/fleet_coaster_coach_1796840492694.jpg";
import type { FleetUnitEntry } from "@/lib/data/fleet";

export interface FleetVisualAsset {
  src: StaticImageData;
  alt: string;
  visualCaption: string;
}

const ASSETS_BY_ID: Record<string, FleetVisualAsset> = {
  "sedan-cars": {
    src: fleetSedanImg,
    alt: "Monochrome studio view of Sedan Cars category — Juan Transport Services",
    visualCaption: "Studio Category Visual · Sedan Class (1–4 Seaters)",
  },
  "mpv-cars": {
    src: fleetMpvImg,
    alt: "Monochrome studio view of MPV Cars category — Juan Transport Services",
    visualCaption: "Studio Category Visual · MPV Class (6–7 Seaters)",
  },
  "toyota-grandia-tourer": {
    src: fleetGrandiaImg,
    alt: "Monochrome studio view of Highroof Tourer Van category — Juan Transport Services",
    visualCaption: "Studio Category Visual · Highroof Tourer Van (14 Seaters)",
  },
  "toyota-alphard-executive-lounge": {
    src: fleetAlphardImg,
    alt: "Monochrome studio view of VIP Executive Lounge Van — Juan Transport Services",
    visualCaption: "Studio Category Visual · VIP Executive Lounge (6–8 Seaters)",
  },
  "suv-category": {
    src: fleetSuvImg,
    alt: "Monochrome studio view of Executive SUV category — Juan Transport Services",
    visualCaption: "Studio Category Visual · Executive SUV Class",
  },
  "van-category": {
    src: fleetGrandiaImg,
    alt: "Monochrome studio view of Passenger Van category — Juan Transport Services",
    visualCaption: "Studio Category Visual · Passenger Van Class",
  },
  "vip-van-category": {
    src: fleetAlphardImg,
    alt: "Monochrome studio view of VIP Van category — Juan Transport Services",
    visualCaption: "Studio Category Visual · VIP Van Class",
  },
  "coaster-category": {
    src: fleetCoasterImg,
    alt: "Monochrome studio view of Charter Coaster category — Juan Transport Services",
    visualCaption: "Studio Category Visual · Charter Coaster Class",
  },
  "bus-category": {
    src: fleetCoasterImg,
    alt: "Monochrome studio view of Group Charter Coach category — Juan Transport Services",
    visualCaption: "Studio Category Visual · Charter Bus & Group Coach",
  },
};

export function getFleetVisualAsset(vehicle: FleetUnitEntry): FleetVisualAsset {
  return ASSETS_BY_ID[vehicle.id] ?? ASSETS_BY_ID["sedan-cars"];
}
