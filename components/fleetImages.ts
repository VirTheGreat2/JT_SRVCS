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

import alphard1 from "@/src/assets/images/alphard/WhatsApp Image 2026-12-10 at 11.04.14 AM.jpeg";
import alphard2 from "@/src/assets/images/alphard/WhatsApp Image 2026-12-10 at 11.04.14 AM (1).jpeg";
import alphard3 from "@/src/assets/images/alphard/WhatsApp Image 2026-12-10 at 11.04.14 AM (2).jpeg";
import alphard4 from "@/src/assets/images/alphard/WhatsApp Image 2026-12-10 at 11.04.15 AM.jpeg";
import alphard5 from "@/src/assets/images/alphard/WhatsApp Image 2026-12-10 at 11.04.15 AM (1).jpeg";
import alphard6 from "@/src/assets/images/alphard/WhatsApp Image 2026-12-10 at 11.04.15 AM (2).jpeg";
import alphard7 from "@/src/assets/images/alphard/WhatsApp Image 2026-12-10 at 11.04.15 AM (3).jpeg";
import alphard8 from "@/src/assets/images/alphard/WhatsApp Image 2026-12-10 at 11.04.15 AM (4).jpeg";
import alphard9 from "@/src/assets/images/alphard/WhatsApp Image 2026-12-10 at 11.04.16 AM.jpeg";

import elite1 from "@/src/assets/images/elite/WhatsApp Image 2026-12-10 at 11.03.52 AM.jpeg";
import elite2 from "@/src/assets/images/elite/WhatsApp Image 2026-12-10 at 11.03.52 AM (1).jpeg";
import elite3 from "@/src/assets/images/elite/WhatsApp Image 2026-12-10 at 11.03.53 AM.jpeg";
import elite4 from "@/src/assets/images/elite/WhatsApp Image 2026-12-10 at 11.03.53 AM (1).jpeg";
import elite5 from "@/src/assets/images/elite/WhatsApp Image 2026-12-10 at 11.03.53 AM (2).jpeg";
import elite6 from "@/src/assets/images/elite/WhatsApp Image 2026-12-10 at 11.03.53 AM (3).jpeg";

const ALPHARD_PHOTOS: StaticImageData[] = [
  alphard1,
  alphard2,
  alphard3,
  alphard4,
  alphard5,
  alphard6,
  alphard7,
  alphard8,
  alphard9,
];

const ELITE_PHOTOS: StaticImageData[] = [
  elite1,
  elite2,
  elite3,
  elite4,
  elite5,
  elite6,
];

export function getActualUnitPhotos(vehicleId: string): StaticImageData[] | null {
  if (vehicleId === "toyota-alphard-executive-lounge") {
    return ALPHARD_PHOTOS;
  }
  if (vehicleId === "toyota-hiace-super-grandia-elite") {
    return ELITE_PHOTOS;
  }
  return null;
}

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
    alt: "Coaster — Juan Transport Services",
    visualCaption: "Coaster (22–29 Seaters)",
  },
  "tourist-bus": {
    src: fleetBusImg,
    alt: "Bus — Juan Transport Services",
    visualCaption: "Bus (45–49 Seaters)",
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
