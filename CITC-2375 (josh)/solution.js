const WAYPOINT_COLORS = "roygbv";

export function solve(program) {
  let currentIndex = 0;
  let totalDistance = 0;

  for (const color of program.trim()) {
    const targetIndex = WAYPOINT_COLORS.indexOf(color);

    if (targetIndex === -1) {
      throw new Error(`Invalid waypoint color: ${color}`);
    }

    const distance =
      (targetIndex - currentIndex + WAYPOINT_COLORS.length) % WAYPOINT_COLORS.length ||
      WAYPOINT_COLORS.length;

    totalDistance += distance;
    currentIndex = targetIndex;
  }

  return totalDistance;
}