function parseDate(s) {
  // BUG: returns NaN for ISO strings
  return Date.parse(s);
}
module.exports = { parseDate };
