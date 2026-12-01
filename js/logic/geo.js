/**
 * @file js/logic/geo.js
 * @summary Map maths: distances in metres.
 *
 * WHAT IT DOES : Works on [lng, lat] points. Distances use a flat-earth
 *                shortcut that is accurate to well under a metre across a
 *                campus, and is much simpler than full globe maths.
 * USED BY      : js/betterdirections/outdoor/directions.js, js/betterdirections/outdoor/routeMath.js, js/betterdirections/outdoor/turns.js
 */

const METRES_PER_DEGREE = 111320; // north-south length of one degree of latitude

/**
 * Turn a [lng, lat] point into flat [x, y] metres.
 * @param {number[]} point - [lng, lat]
 * @param {number} latitude - the latitude to measure at (east-west degrees get shorter away from the equator)
 * @returns {number[]} [x, y] in metres
 */
function toMetres(point, latitude) {
  const x = point[0] * METRES_PER_DEGREE * Math.cos((latitude * Math.PI) / 180);
  const y = point[1] * METRES_PER_DEGREE;
  return [x, y];
}

/**
 * The straight-line distance between two points.
 * @param {number[]} a - [lng, lat]
 * @param {number[]} b - [lng, lat]
 * @returns {number} metres
 */
export function metresBetween(a, b) {
  const aMetres = toMetres(a, a[1]);
  const bMetres = toMetres(b, a[1]);
  return Math.hypot(aMetres[0] - bMetres[0], aMetres[1] - bMetres[1]);
}

