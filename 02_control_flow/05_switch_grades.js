// switch and lookup tables
// switch compares with ===. For plain value mapping an object or Map is
// often clearer than a long switch.
//
// Run: node 02_control_flow/05_switch_grades.js 83

export function grade(score) {
  switch (true) {
    case score >= 90:
      return 'A';
    case score >= 80:
      return 'B';
    case score >= 70:
      return 'C';
    case score >= 60:
      return 'D';
    default:
      return 'F';
  }
}

const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export function dayType(dayIndex) {
  switch (DAY_NAMES[dayIndex]) {
    case 'Saturday':
    case 'Sunday':
      return 'weekend';
    case undefined:
      throw new RangeError(`no day ${dayIndex}`);
    default:
      return 'weekday';
  }
}

if (import.meta.main) {
  const scores = process.argv.length > 2 ? process.argv.slice(2).map(Number) : [95, 83, 71, 64, 12];
  for (const s of scores) console.log(`score ${s} -> grade ${grade(s)}`);
  DAY_NAMES.forEach((name, i) => console.log(`${name.padEnd(9)} ${dayType(i)}`));
}
