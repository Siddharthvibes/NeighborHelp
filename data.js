const neighborHelpData = (() => {
  const STORAGE_KEY = "neighborhelp-dashboard-v1";
  const zipCenters = {
    "77449": { latitude: 29.8323, longitude: -95.736 },
    "77450": { latitude: 29.745, longitude: -95.7326 },
    "77493": { latitude: 29.8678, longitude: -95.8298 },
    "77494": { latitude: 29.7404, longitude: -95.8304 }
  };

  const categoryLabels = {
    food: "Food & essentials",
    housing: "Housing",
    clothing: "Clothing",
    community: "Community",
    library: "Education"
  };

  function isSafeWebsite(value) {
    if (!value) {
      return true;
    }

    try {
      const url = new URL(value);
      return url.protocol === "http:" || url.protocol === "https:";
    } catch {
      return false;
    }
  }

  function isValidSavedOpportunity(item) {
    return item
      && typeof item.id === "string"
      && typeof item.title === "string"
      && typeof item.organization === "string"
      && typeof item.category === "string"
      && typeof item.categoryLabel === "string"
      && Number.isFinite(item.hours)
      && typeof item.location === "string"
      && typeof item.ageRequirements === "string"
      && typeof item.description === "string"
      && typeof item.details === "string"
      && typeof item.website === "string"
      && (item.signupMode === undefined
        || item.signupMode === "organization"
        || item.signupMode === "neighborhelp")
      && isSafeWebsite(item.website);
  }

  function isValidDateString(value) {
    if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
    const parsedDate = new Date(`${value}T12:00:00`);
    const year = parsedDate.getFullYear();
    const month = String(parsedDate.getMonth() + 1).padStart(2, "0");
    const day = String(parsedDate.getDate()).padStart(2, "0");
    return !Number.isNaN(parsedDate.getTime()) && `${year}-${month}-${day}` === value;
  }

  return {
    STORAGE_KEY,
    zipCenters,
    categoryLabels,
    starterOpportunities: [],
    isSafeWebsite,
    isValidSavedOpportunity,
    isValidDateString
  };
})();

if (typeof window !== "undefined") {
  window.NeighborHelpData = neighborHelpData;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = neighborHelpData;
}
