import type { StaticImageData } from "next/image";
import fleetSedanImg from "@/src/assets/images/Mitsubishi Mirage and Toyota Vios Showcase.png";
import fleetMpvImg from "@/src/assets/images/Toyota Innova and Avanza Studio Showcase.png";
import fleetGrandiaImg from "@/src/assets/images/Toyota Hiace Studio Showcase.png";
import fleetAlphardImg from "@/src/assets/images/a_polished_high_end_automotive_studio_shot_a_bla.png";
import fleetSuperGrandiaImg from "@/src/assets/images/Black Toyota Hiace in Cinematic Studio.png";
import fleetCoasterImg from "@/src/assets/images/coaster.png";
import fleetBusImg from "@/src/assets/images/bus.png";
import fleetSuvImg from "@/src/assets/images/suv.png";
import type { FleetUnitEntry } from "@/lib/data/fleet";

export interface FleetVisualAsset {
  src: StaticImageData;
  alt: string;
  visualCaption: string;
}

const ASSETS_BY_ID: Record<string, FleetVisualAsset> = {
  "sedan-cars": {
    src: fleetSedanImg,
    alt: "White Mirage G4 & Silver Vios Showcase — Juan Transport Services",
    visualCaption: "Sedan Class (1–4 Seaters)",
  },
  "mpv-cars": {
    src: fleetMpvImg,
    alt: "Silver Innova & White Avanza Showcase — Juan Transport Services",
    visualCaption: "MPV Class (6–7 Seaters)",
  },
  "toyota-grandia-tourer": {
    src: fleetGrandiaImg,
    alt: "Silver Toyota Hiace Grandia Tourer — Juan Transport Services",
    visualCaption: "Highroof Tourer Van (14 Seaters)",
  },
  "toyota-hiace-super-grandia-elite": {
    src: fleetSuperGrandiaImg,
    alt: "Black Toyota Hiace Super Grandia Elite — Juan Transport Services",
    visualCaption: "VIP Super Grandia Elite (10 Seaters)",
  },
  "toyota-alphard-executive-lounge": {
    src: fleetAlphardImg,
    alt: "Black Toyota Alphard Executive Lounge — Juan Transport Services",
    visualCaption: "VIP Executive Lounge (6–8 Seaters)",
  },
  "tourist-coaster": {
    src: fleetCoasterImg,
    alt: "Tourist Coaster — Juan Transport Services",
    visualCaption: "Tourist Coaster (22–29 Seaters)",
  },
  "tourist-bus": {
    src: fleetBusImg,
    alt: "Tourist Bus — Juan Transport Services",
    visualCaption: "Tourist Bus (45–49 Seaters)",
  },
  "tourist-suv": {
    src: fleetSuvImg,
    alt: "SUV (Sports Utility Vehicle) — Juan Transport Services",
    visualCaption: "SUV (5–7 Seaters)",
  },
  "suv-category": {
    src: fleetSuvImg,
    alt: "Executive SUV Class — Juan Transport Services",
    visualCaption: "Executive SUV Class",
  },
  "van-category": {
    src: fleetGrandiaImg,
    alt: "Passenger Van Class — Juan Transport Services",
    visualCaption: "Passenger Van Class",
  },
  "vip-van-category": {
    src: fleetSuperGrandiaImg,
    alt: "VIP Van Class — Juan Transport Services",
    visualCaption: "VIP Van Class",
  },
  "coaster-category": {
    src: fleetCoasterImg,
    alt: "Charter Coaster Class — Juan Transport Services",
    visualCaption: "Charter Coaster Class (22–29 Seaters)",
  },
  "bus-category": {
    src: fleetBusImg,
    alt: "Charter Bus & Group Coach — Juan Transport Services",
    visualCaption: "Charter Bus & Group Coach (45–49 Seaters)",
  },
};

export function getFleetVisualAsset(vehicle: FleetUnitEntry): FleetVisualAsset {
  return ASSETS_BY_ID[vehicle.id] ?? ASSETS_BY_ID["sedan-cars"];
}
