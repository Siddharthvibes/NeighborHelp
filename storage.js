window.NeighborHelpStorage = (() => {
  const {
    STORAGE_KEY,
    isValidSavedOpportunity,
    isValidDateString
  } = window.NeighborHelpData;

  function load() {
    const savedValue = localStorage.getItem(STORAGE_KEY);
    if (!savedValue) {
      return {
        pendingOpportunities: [],
        plannedShifts: new Map(),
        migrated: false
      };
    }

    const savedState = JSON.parse(savedValue);
    if (!savedState || typeof savedState !== "object" || Array.isArray(savedState)) {
      throw new Error("Saved dashboard data has an invalid format.");
    }

    const savedPending = Array.isArray(savedState.pendingOpportunities)
      ? savedState.pendingOpportunities
      : [];
    const olderCommunityListings = Array.isArray(savedState.customOpportunities)
      ? savedState.customOpportunities
      : [];
    const pendingOpportunities = Array.from(new Map(
      [...savedPending, ...olderCommunityListings]
        .filter(isValidSavedOpportunity)
        .map((opportunity) => [opportunity.id, opportunity])
    ).values());

    let plannedShifts = new Map();
    let migrated = false;

    if (Array.isArray(savedState.plannedShifts)) {
      plannedShifts = new Map(
        savedState.plannedShifts
          .filter((shift) => shift && typeof shift.opportunityId === "string")
          .map((shift) => [
            shift.opportunityId,
            typeof shift.date === "string"
              && (shift.date === "" || isValidDateString(shift.date))
              ? shift.date
              : ""
          ])
      );
    } else if (Array.isArray(savedState.plannedShiftIds)) {
      plannedShifts = new Map(
        savedState.plannedShiftIds
          .filter((id) => typeof id === "string")
          .map((id) => [id, ""])
      );
      migrated = true;
    }

    return { pendingOpportunities, plannedShifts, migrated };
  }

  function save({ pendingOpportunities, plannedShifts }) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      pendingOpportunities,
      plannedShifts: Array.from(plannedShifts, ([opportunityId, date]) => ({
        opportunityId,
        date
      }))
    }));
  }

  return { load, save };
})();
