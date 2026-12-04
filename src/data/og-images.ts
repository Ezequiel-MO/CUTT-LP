// Open Graph / Twitter images (1200x630 JPG in /public/og/), one per main page. Made from the photos of the site, no text and no client logos.
// A page without its own image falls back to the home one. Alt = what the image shows (used in og:image:alt and twitter:image:alt).
export interface OgImage {
  file: string;
  alt: string;
}

import { enPathOf } from '../lib/routes.mjs';

const og = (name: string, alt: string): OgImage => ({ file: `/og/${name}-og.jpg`, alt });

const home = og('home', 'Gala dinner tables set in a historic brick-vaulted cellar near Barcelona');

// Keyed by the canonical path of the page.
const byPath: Record<string, OgImage> = {
  '/': home,
  '/destinations/': og('destinations', "Aerial view of Barcelona's Eixample grid with the Sagrada Família at its centre"),
  '/destinations/spain/barcelona/': og('barcelona', "Aerial view of Barcelona's Eixample grid with the Sagrada Família at its centre"),
  '/destinations/spain/madrid/': og('madrid', 'Plaza Mayor in the centre of Madrid with its red arcaded facades'),
  '/destinations/spain/valencia/': og('valencia', 'Hemisfèric and the reflecting pool at the City of Arts and Sciences in Valencia'),
  '/destinations/spain/mallorca/': og('mallorca', 'Gothic cathedral of Palma reflected in a calm pond in Mallorca'),
  // Hero photo of each new city page (1200x630 crops made from the hero, same framing).
  '/destinations/spain/malaga/': og('malaga', "Aerial view of Málaga port and city at sunset"),
  '/destinations/spain/sevilla/': og('sevilla', "Skyline of Seville with the Giralda tower and the cathedral at sunset"),
  '/destinations/spain/bilbao/': og('bilbao', "View over Bilbao with the surrounding green mountains"),
  '/destinations/spain/alicante/': og('alicante', "Santa Bárbara Castle overlooking the marina of Alicante"),
  '/destinations/portugal/lisbon/': og('lisbon', "Rooftops of Lisbon at sunset seen from a viewpoint, with the 25 de Abril Bridge in the distance"),
  '/destinations/italy/milan/': og('milan', "Milan Cathedral seen from the square, with the equestrian statue of Vittorio Emanuele II in front"),
  '/programmes/': og('programmes', "Long dinner table on a waterfront terrace facing yachts in Barcelona's marina"),
  '/programmes/incentive-travel/': og('incentive-travel', 'Trike riders on a cobbled street lined with flower pots'),
  '/programmes/meetings-congresses/': og('meetings-congresses', 'Plenary room with a large LED wall, blue lighting and white round tables'),
  '/programmes/team-building/': og('team-building', 'Group playing yellow drums in a circle around a leader in a hall'),
  '/programmes/special-events-gala-dinners/': og('special-events-gala-dinners', 'Round gala tables with white linen in a historic hall lit in warm pink tones'),
  '/work/': og('work', 'Castellers building a human tower in a lit courtyard in front of seated guests'),
};

// Spanish alt text of the same images, keyed like `byPath` (by the English path of the page).
const altEs: Record<string, string> = {
  '/': 'Mesas de una cena de gala en una bodega histórica con bóvedas de ladrillo cerca de Barcelona',
  '/destinations/': 'Vista aérea del Eixample de Barcelona con la Sagrada Família en el centro',
  '/destinations/spain/barcelona/': 'Vista aérea del Eixample de Barcelona con la Sagrada Família en el centro',
  '/destinations/spain/madrid/': 'Plaza Mayor, en el centro de Madrid, con sus fachadas rojas porticadas',
  '/destinations/spain/valencia/': 'El Hemisfèric y el estanque de la Ciudad de las Artes y las Ciencias de Valencia',
  '/destinations/spain/mallorca/': 'La catedral gótica de Palma reflejada en un estanque en calma, en Mallorca',
  '/destinations/spain/malaga/': 'Vista aérea del puerto y la ciudad de Málaga al atardecer',
  '/destinations/spain/sevilla/': 'Perfil de Sevilla con la Giralda y la catedral al atardecer',
  '/destinations/spain/bilbao/': 'Vista de Bilbao con las montañas verdes que la rodean',
  '/destinations/spain/alicante/': 'El castillo de Santa Bárbara sobre la marina de Alicante',
  '/destinations/portugal/lisbon/': 'Tejados de Lisboa al atardecer desde un mirador, con el puente 25 de Abril al fondo',
  '/destinations/italy/milan/': 'La catedral de Milán vista desde la plaza, con la estatua ecuestre de Víctor Manuel II delante',
  '/programmes/': 'Larga mesa de cena en una terraza frente al mar, con yates en la marina de Barcelona',
  '/programmes/incentive-travel/': 'Conductores de trikes por una calle empedrada con macetas de flores',
  '/programmes/meetings-congresses/': 'Sala plenaria con una gran pantalla LED, luz azul y mesas redondas blancas',
  '/programmes/team-building/': 'Grupo tocando tambores amarillos en círculo alrededor de un animador en una sala',
  '/programmes/special-events-gala-dinners/': 'Mesas redondas de gala con mantelería blanca en una sala histórica con luz cálida rosada',
  '/work/': 'Castellers levantando una torre humana en un patio iluminado delante de los invitados sentados',
};

// `path` is the canonical path of the page, in either language.
export const ogFor = (path: string, lang: 'en' | 'es' = 'en'): OgImage => {
  const key = enPathOf(path);
  const image = byPath[key] ?? home;
  return lang === 'es' ? { file: image.file, alt: altEs[byPath[key] ? key : '/'] } : image;
};
