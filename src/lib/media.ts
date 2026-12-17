/**
 * Central registry for all Ekasi Grillz SA media assets.
 * Every image/video below was provided by the brand (CDN-hosted).
 */
import boardChickenChips from "@/assets/media/board-chicken-chips.jpg.asset.json";
import glazedWings from "@/assets/media/glazed-wings.jpg.asset.json";
import chefHoldingBoard from "@/assets/media/chef-holding-board.jpg.asset.json";
import platterFeast from "@/assets/media/platter-feast.jpg.asset.json";
import sauceBottles from "@/assets/media/sauce-bottles.jpg.asset.json";
import closeupBite from "@/assets/media/closeup-bite.jpg.asset.json";
import flameChickenChips from "@/assets/media/flame-chicken-chips.jpg.asset.json";
import skewerGrillPlatter from "@/assets/media/skewer-grill-platter.jpg.asset.json";
import gourmetBurger from "@/assets/media/gourmet-burger.jpg.asset.json";
import drinksTakeaway from "@/assets/media/drinks-takeaway.jpg.asset.json";
import communityMatric from "@/assets/media/community-matric.jpg.asset.json";
import curryPlate1 from "@/assets/media/curry-plate-1.jpg.asset.json";
import curryPlate2 from "@/assets/media/curry-plate-2.jpg.asset.json";
import curryPlate3 from "@/assets/media/curry-plate-3.jpg.asset.json";
import kotaPlatter1 from "@/assets/media/kota-platter-1.jpg.asset.json";
import kotaPlatter2 from "@/assets/media/kota-platter-2.jpg.asset.json";
import kotaPlatter3 from "@/assets/media/kota-platter-3.jpg.asset.json";
import kotaPlatter4 from "@/assets/media/kota-platter-4.jpg.asset.json";
import poster5Years from "@/assets/media/poster-5-years.jpg.asset.json";
import posterMensConference from "@/assets/media/poster-mens-conference.jpg.asset.json";
import posterLunchtimeFix from "@/assets/media/poster-lunchtime-fix.jpg.asset.json";
import teamCelebration from "@/assets/media/team-celebration.jpg.asset.json";
import chefServing from "@/assets/media/chef-serving.jpg.asset.json";
import eventGazebo from "@/assets/media/event-gazebo.jpg.asset.json";
import deliveryScooter from "@/assets/media/delivery-scooter.jpg.asset.json";
import ownerPortrait from "@/assets/media/owner-portrait.jpg.asset.json";
import menuBoard from "@/assets/media/menu-board.jpg.asset.json";
import eventCrowd from "@/assets/media/event-crowd.jpg.asset.json";
import storeExterior from "@/assets/media/store-exterior.jpg.asset.json";
import stackedKota from "@/assets/media/stacked-kota.jpg.asset.json";
import anniversaryCake from "@/assets/media/anniversary-cake.jpg.asset.json";
import radioBroadcast from "@/assets/media/radio-broadcast.jpg.asset.json";
import logo from "@/assets/media/logo.jpg.asset.json";
import reelStreetSide from "@/assets/media/reel-street-side.mp4.asset.json";
import reelPressFeature from "@/assets/media/reel-press-feature.mp4.asset.json";
import reelShawarmaSpecial from "@/assets/media/reel-shawarma-special.mp4.asset.json";
import reelFestiveTeam from "@/assets/media/reel-festive-team.mp4.asset.json";
import reelChickenPlate from "@/assets/media/reel-chicken-plate.mp4.asset.json";
import reelWingsRibs from "@/assets/media/reel-wings-ribs.mp4.asset.json";

export const img = {
  boardChickenChips: boardChickenChips.url,
  glazedWings: glazedWings.url,
  chefHoldingBoard: chefHoldingBoard.url,
  platterFeast: platterFeast.url,
  sauceBottles: sauceBottles.url,
  closeupBite: closeupBite.url,
  flameChickenChips: flameChickenChips.url,
  skewerGrillPlatter: skewerGrillPlatter.url,
  gourmetBurger: gourmetBurger.url,
  drinksTakeaway: drinksTakeaway.url,
  communityMatric: communityMatric.url,
  curryPlate1: curryPlate1.url,
  curryPlate2: curryPlate2.url,
  curryPlate3: curryPlate3.url,
  kotaPlatter1: kotaPlatter1.url,
  kotaPlatter2: kotaPlatter2.url,
  kotaPlatter3: kotaPlatter3.url,
  kotaPlatter4: kotaPlatter4.url,
  poster5Years: poster5Years.url,
  posterMensConference: posterMensConference.url,
  posterLunchtimeFix: posterLunchtimeFix.url,
  teamCelebration: teamCelebration.url,
  chefServing: chefServing.url,
  eventGazebo: eventGazebo.url,
  deliveryScooter: deliveryScooter.url,
  ownerPortrait: ownerPortrait.url,
  menuBoard: menuBoard.url,
  eventCrowd: eventCrowd.url,
  storeExterior: storeExterior.url,
  stackedKota: stackedKota.url,
  anniversaryCake: anniversaryCake.url,
  radioBroadcast: radioBroadcast.url,
  logo: logo.url,
} as const;

export const vid = {
  streetSide: reelStreetSide.url,
  pressFeature: reelPressFeature.url,
  shawarmaSpecial: reelShawarmaSpecial.url,
  festiveTeam: reelFestiveTeam.url,
  chickenPlate: reelChickenPlate.url,
  wingsRibs: reelWingsRibs.url,
} as const;
