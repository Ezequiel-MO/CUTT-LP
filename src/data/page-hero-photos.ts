// Photos of the full-bleed hero of the interior pages (src/components/PhotoHero.astro), in the order they play.
// Label, alt and width come from the data each photo already has (src/data/hero-photos.ts, the case `images`); only a photo with
// none of them gets it here. Files: src/assets/hero/ and src/assets/cases/<case>/.
import type { PhotoRef } from '../lib/photo-set';

// /programmes/incentive-travel/
export const incentiveHeroPhotos: PhotoRef[] = [
  { src: 'barcelona-dinner-table-marina-yachts' },
  { src: 'granada-gala-dinner-floral-hall-round-tables' },
  {
    src: 'alicante-team-building-yellow-drums-circle',
    label: 'ALICANTE · TEAMBUILDING',
    alt: 'Group playing yellow drums in a circle around a leader in a hall',
    w: 2000,
  },
  { src: 'barcelona-incentive-speedboat-tour-quayside' },
  { src: 'mallorca-incentive-trike-tour-flower-pots-street' },
  { src: 'barcelona-incentive-stilt-walkers-flamenco-dresses' },
  // Not used on purpose: mallorca2016 group dinner (faces).
];

// /programmes/meetings-congresses/
export const meetingsHeroPhotos: PhotoRef[] = [
  { src: 'barcelona-gala-dinner-cloister-pink-lighting' },
  { src: 'barcelona-private-dinner-brick-vaulted-cellar' },
  { src: 'special-event-garden-stage-wildflower-performers' },
  { src: 'barcelona-gala-red-carpet-courtyard-classic-car' },
  { src: 'alella-meeting-vineyard-terrace-long-table' },
  // TODO: MÁLAGA · MEETING (real meeting-room photo, pending): add it here when it exists.
];

// /programmes/ : a showcase of the best cases of all programme types.
export const programmesHeroPhotos: PhotoRef[] = [
  { src: 'granada-gorafe-desert-badlands-canyon' },
  { src: 'barcelona-incentive-harbour-dinner-long-table' },
  { src: 'barcelona-gala-dinner-stage-screen-blue-lights' },
  { src: 'mallorca-incentive-terrace-dinner-village-views' },
  { src: 'granada-gala-dinner-floral-hall-round-tables' },
  { src: 'special-event-garden-stage-wildflower-performers' },
];

// /programmes/team-building/
// TODO: team building photos of its own. Until then: the one team building photo and temporary ones from the home set.
export const teamBuildingHeroPhotos: PhotoRef[] = [
  { src: 'alicante-team-building-yellow-drums-circle', label: 'ALICANTE · TEAMBUILDING', alt: "Group playing yellow drums in a circle around a leader in a hall", w: 2000 },
  { src: 'alella-meeting-vineyard-terrace-long-table' },
  { src: 'barcelona-dinner-table-marina-yachts' },
  { src: 'special-event-cocktail-reception-overhead-crowd' },
];

// /programmes/special-events-gala-dinners/
// TODO: special event photos of its own. Until then: temporary ones from the home set.
export const specialEventsHeroPhotos: PhotoRef[] = [
  { src: 'barcelona-gala-dinner-brick-vaulted-cellar' },
  { src: 'barcelona-gala-dinner-cloister-pink-lighting' },
  { src: 'madrid-bernabeu-stadium-pitch-banquet-tables' },
  { src: 'granada-gala-dinner-floral-hall-round-tables' },
  { src: 'special-event-garden-stage-wildflower-performers' },
];

// /for-agencies/: the photo strip under the hero (components/PhotoFlapRow.astro, prop `photos`). Real projects only, 3:2 crops, label and alt from the photo's case.
// The first 8 are on screen at the start (the cities alternate); the other 4 are in reserve for the flips. `type` is the city: a flip always goes to another city.
// Milan has no photo yet (its case only has video clips): add it here when it does.
export const agenciesFlapPhotos: { src: string; type: string }[] = [
  { src: 'madrid-bernabeu-stadium-pitch-banquet-tables', type: 'madrid' },
  { src: 'barcelona-gala-dinner-blue-lit-hall', type: 'barcelona' },
  { src: 'bilbao-incentive-beamed-hall-bunting-round-tables', type: 'bilbao' },
  { src: 'mallorca-meeting-welcome-reception-beach-club-pool', type: 'mallorca' },
  { src: 'barcelona-gala-red-carpet-courtyard-classic-car', type: 'barcelona' },
  { src: 'bilbao-incentive-winery-entrance-vineyard-banners', type: 'bilbao' },
  { src: 'mallorca-incentive-terrace-dinner-village-views', type: 'mallorca' },
  { src: 'barcelona-gala-dinner-cloister-pink-lighting', type: 'barcelona' },
  // In reserve:
  { src: 'barcelona-gala-dinner-stage-screen-blue-lights', type: 'barcelona' },
  { src: 'barcelona-castellers-human-tower-historic-hall', type: 'barcelona' },
  { src: 'bilbao-incentive-marquee-dinner-trees-candles', type: 'bilbao' },
  { src: 'mallorca-incentive-catamaran-banana-boat-paddle', type: 'mallorca' },
];
