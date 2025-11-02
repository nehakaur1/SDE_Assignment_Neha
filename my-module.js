const mergeTimeRanges = (ranges, threshold) => {
  if (!Array.isArray(ranges) || ranges.length === 0) return [];

  const sorted = ranges
    .map(r => [Number(r[0]), Number(r[1])])
    .sort((a, b) => a[0] - b[0]);

  const merged = [];
  let current = [...sorted[0]];

  for (let i = 1; i < sorted.length; i++) {
    const [nextStart, nextEnd] = sorted[i];
    const [currStart, currEnd] = current;

    const gap = nextStart - currEnd;

    if (gap <= threshold) {
      current[1] = Math.max(currEnd, nextEnd);
    } else {
      merged.push(current);
      current = [nextStart, nextEnd];
    }
  }

  merged.push(current);
  return merged;
};

module.exports = { mergeTimeRanges };
