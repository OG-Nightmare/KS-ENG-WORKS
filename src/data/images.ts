import nsgHeroImg from '@/assets/hero-nsg-trucks.jpg';
import nsgConvoyImg from '@/assets/hero-nsg-convoy.jpg';
import nsgHangarImg from '@/assets/hero-nsg-hangar.jpg';
import armoredGeneratedImg from '@/assets/armored-utility-van.jpg';
import obGeneratedImg from '@/assets/hero-ob-dsng-van.jpg';
import medicalGeneratedImg from '@/assets/mobile-medical-van.jpg';
import expandableGeneratedImg from '@/assets/expandable-exhibition-van.jpg';
import facilityImg from '@/assets/noida-engineering-facility.jpg';
import cadWorkstationImg from '@/assets/automotive-cad-workstation.jpg';
import obControlRoomImg from '@/assets/ob-van-control-room.jpg';

// Authentic vehicle photos downloaded from https://ksengineeringwork.com/
import realExhibitionTruck from '@/assets/client-photos/ks-real-01.jpg';
import realTacticalSuv from '@/assets/client-photos/ks-real-02.jpeg';
import realAmbulanceInterior from '@/assets/client-photos/ks-real-03.jpg';
import realDsngPickup from '@/assets/client-photos/ks-real-05.jpg';
import realDoordarshanOb from '@/assets/client-photos/ks-real-06.jpg';
import realMobileMedical from '@/assets/client-photos/ks-real-07.jpg';

export const VEHICLE_IMAGES = {
  // Hero 4-scene NSG Montage
  nsgHero: nsgHeroImg,
  nsgConvoy: nsgConvoyImg,
  nsgHangar: nsgHangarImg,
  nsgProvingGround: armoredGeneratedImg,

  // Authentic Client Vehicle Photos
  ob: realDoordarshanOb,
  dsng: realDsngPickup,
  medical: realMobileMedical,
  ambulanceInterior: realAmbulanceInterior,
  expandable: realExhibitionTruck,
  armored: realTacticalSuv,

  // Engineering & Studio Visuals
  facility: facilityImg,
  cadWorkstation: cadWorkstationImg,
  obControlRoom: obControlRoomImg,
  obGenerated: obGeneratedImg,
  medicalGenerated: medicalGeneratedImg,
  expandableGenerated: expandableGeneratedImg,
} as const;
