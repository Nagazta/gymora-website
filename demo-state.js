// Pure, deterministic state for the landing-page demonstration; never persists real data.
export const initialState = () => Object.freeze({
  inside: false, occupancy: 8, checkIns: 32, visits: 18, minutes: 1950, points: 180
});

export function toggleAttendance(state) {
  if (!state.inside) {
    return Object.freeze({ ...state, inside: true, occupancy: state.occupancy + 1, checkIns: state.checkIns + 1 });
  }
  return Object.freeze({
    ...state, inside: false, occupancy: state.occupancy - 1,
    visits: state.visits + 1, minutes: state.minutes + 90, points: state.points + 10
  });
}

export function formatHours(minutes) {
  return `${(minutes / 60).toFixed(1).replace(/\.0$/, '')}h`;
}
