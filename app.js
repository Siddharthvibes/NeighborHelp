// Saved for later; keep partner logos hidden until written permission is obtained.
const SHOW_PARTNER_BAR = false;
const SHOW_STORY_PHOTO = false;

const {
  zipCenters,
  categoryLabels,
  isSafeWebsite,
  isValidSavedOpportunity
} = window.NeighborHelpData;
const {
  load: loadStoredState,
  save: saveStoredState
} = window.NeighborHelpStorage;

const opportunityList = document.querySelector("#opportunity-list");
const shiftsList = document.querySelector("#shifts-list");
const discoverEmpty = document.querySelector("#discover-empty");
const shiftsEmpty = document.querySelector("#shifts-empty");
const searchInput = document.querySelector("#opportunity-search");
const categoryFilters = document.querySelector("#category-filters");
const resultCount = document.querySelector("#result-count");
const zipForm = document.querySelector("#zip-form");
const visitorZipInput = document.querySelector("#visitor-zip");
const zipStatus = document.querySelector("#zip-status");
const clearZipButton = document.querySelector("#clear-zip");
const postForm = document.querySelector("#post-form");
const postSubmitStatus = document.querySelector("#post-submit-status");
const authForm = document.querySelector("#auth-form");
const authEmailInput = document.querySelector("#auth-email");
const authEmailLinkButton = document.querySelector("#auth-email-link");
const authStatus = document.querySelector("#auth-status");
const authDialog = document.querySelector("#auth-dialog");
const authDialogClose = document.querySelector("#auth-dialog-close");
const authGoogleButton = document.querySelector("#auth-google");
const authGuestButton = document.querySelector("#auth-guest");
const accountEmail = document.querySelector("#account-email");
const accountSignInButton = document.querySelector("#account-sign-in");
const authSignOutButton = document.querySelector("#auth-sign-out");
const authRequiredNote = document.querySelector("#auth-required-note");
const authRequiredCopy = document.querySelector("#auth-required-copy");
const authRequiredSignInButton = document.querySelector("#auth-required-signin");
const appStatus = document.querySelector("#app-status");
const themeSelect = document.querySelector("#theme-select");
const appShell = document.querySelector("#app-shell");
const mobileMenuToggle = document.querySelector("#mobile-menu-toggle");
const sidebarMobileClose = document.querySelector("#sidebar-mobile-close");
const sidebarScrim = document.querySelector("#sidebar-scrim");
const partnerSection = document.querySelector("#partner-section");
const partnerTrack = document.querySelector("#partner-track");
const storyPhoto = document.querySelector("#story-photo");
const storyVisual = document.querySelector(".story-visual");
const homeAiHelperButton = document.querySelector("#home-ai-helper");
const volunteerAiToggle = document.querySelector("#ai-helper-toggle");
const volunteerAiPanel = document.querySelector("#ai-helper-panel");
const volunteerAiClose = document.querySelector("#ai-helper-close");
const volunteerAiResize = document.querySelector("#ai-helper-resize");
const volunteerAiNewSearch = document.querySelector("#ai-helper-new-search");
const volunteerAiSummary = document.querySelector("#ai-helper-summary");
const volunteerAiSummaryText = document.querySelector("#ai-helper-summary-text");
const volunteerAiForm = document.querySelector("#ai-helper-form");
const volunteerAiAge = document.querySelector("#ai-helper-age");
const volunteerAiLocation = document.querySelector("#ai-helper-location");
const volunteerAiMessage = document.querySelector("#ai-helper-message");
const volunteerAiSubmit = document.querySelector("#ai-helper-submit");
const volunteerAiStatus = document.querySelector("#ai-helper-status");
const volunteerAiResponse = document.querySelector("#ai-helper-response");
const opportunityDialog = document.querySelector("#opportunity-dialog");
const dialogSignupButton = document.querySelector("#dialog-signup");
const dialogUpdateDateButton = document.querySelector("#dialog-update-date");
const organizationSignupFlow = document.querySelector("#organization-signup-flow");
const managedSignupNote = document.querySelector("#managed-signup-note");
const dialogSignupConfirmation = document.querySelector("#dialog-signup-confirmation");
const signupStepNote = document.querySelector("#signup-step-note");
const dialogDateInput = document.querySelector("#dialog-date");
const calendarGrid = document.querySelector("#calendar-grid");
const calendarEmpty = document.querySelector("#calendar-empty");
const mapCanvas = document.querySelector("#map-canvas");
const mapLocationList = document.querySelector("#map-location-list");
const mapCategoryFilter = document.querySelector("#map-category-filter");
const mapSelection = document.querySelector("#map-selection");
const mapViewDetailsButton = document.querySelector("#map-view-details");
const mapDirectionsLink = document.querySelector("#map-get-directions");
const authOriginMessage = "Open the ServiceConnect website in your browser to sign in or submit an opportunity.";
const authWelcomeDismissedKey = "neighborhelp-auth-welcome-dismissed";
const themeStorageKey = "neighborhelp-color-theme";
const supportedThemes = new Set(["warm-editorial", "coastal-blue", "sage-cream", "midnight-editorial"]);
const mapZipCoordinates = {
  "77002": { latitude: 29.7566, longitude: -95.3653 },
  "77007": { latitude: 29.7711, longitude: -95.4172 },
  "77008": { latitude: 29.7983, longitude: -95.4142 },
  "77019": { latitude: 29.7538, longitude: -95.4087 },
  "77024": { latitude: 29.7767, longitude: -95.5236 },
  "77027": { latitude: 29.7407, longitude: -95.4516 },
  "77042": { latitude: 29.7444, longitude: -95.5621 },
  "77055": { latitude: 29.7971, longitude: -95.4917 },
  "77056": { latitude: 29.7498, longitude: -95.4677 },
  "77057": { latitude: 29.7464, longitude: -95.4897 },
  "77063": { latitude: 29.7287, longitude: -95.5222 },
  "77070": { latitude: 29.9672, longitude: -95.5795 },
  "77077": { latitude: 29.7468, longitude: -95.6064 },
  "77079": { latitude: 29.7732, longitude: -95.6052 },
  "77084": { latitude: 29.8261, longitude: -95.6563 },
  "77094": { latitude: 29.7711, longitude: -95.6914 },
  "77375": { latitude: 30.0875, longitude: -95.6212 },
  "77377": { latitude: 30.0182, longitude: -95.6188 },
  "77406": { latitude: 29.6387, longitude: -95.7775 },
  "77407": { latitude: 29.6767, longitude: -95.7042 },
  "77423": { latitude: 29.9034, longitude: -95.9306 },
  "77429": { latitude: 29.9855, longitude: -95.6792 },
  "77433": { latitude: 29.9005, longitude: -95.7132 },
  "77441": { latitude: 29.6729, longitude: -95.9738 },
  "77484": { latitude: 30.056, longitude: -95.926 },
  ...zipCenters
};
const mapGeocodeCache = new Map();
const mapGeocodeQueryCache = new Map();
const attemptedMapGeocodes = new Set();

let pendingOpportunities = [];
let plannedShifts = new Map();
let opportunities = [];
let supabaseClient;
let currentUser = null;
let selectedCategory = "all";
let selectedMapCategory = "all";
let selectedMapOpportunityId = "";
let mapPopupOpportunityId = "";
let mapFocusOpportunityId = "";
let mapMarkerPositions = new Map();
let mapGeocodeQueue = Promise.resolve();
let visitorZip = "";
let openOpportunityId = "";
let officialWebsiteOpened = false;
let authWelcomeDismissedInMemory = false;
let calendarMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 1);

function setAppStatus(message, isError) {
  appStatus.textContent = message;
  appStatus.classList.toggle("is-error", Boolean(isError));
}

function initializeTheme() {
  try {
    const savedTheme = window.localStorage.getItem(themeStorageKey);
    if (supportedThemes.has(savedTheme)) themeSelect.value = savedTheme;
  } catch (error) {
    console.warn("Could not load the saved color theme:", error);
  }

  document.documentElement.dataset.theme = themeSelect.value;
}

function initializeHomeContent() {
  if (SHOW_STORY_PHOTO) {
    const image = storyPhoto.querySelector("img");
    image.src = image.dataset.src;
    storyPhoto.hidden = false;
    storyVisual.classList.add("has-photo");
  }

  if (SHOW_PARTNER_BAR) {
    partnerSection.classList.add("is-visible");
    initializePartnerMarquee();
  }
}

function initializeBrandImages() {
  document.querySelectorAll(".brand-favicon, .brand-wordmark, .brand-mark-image, .footer-brand img, .auth-brand-icon img")
    .forEach((image) => {
      const markImageFailure = () => {
        image.closest(".brand")?.classList.add("has-image-failure");
        image.closest(".footer-brand, .auth-brand-icon")?.classList.add("has-image-failure");
      };
      image.addEventListener("error", markImageFailure, { once: true });
      if (image.complete && image.naturalWidth === 0) markImageFailure();
    });
}

function setMobileMenuOpen(isOpen) {
  const wasOpen = appShell.classList.contains("is-menu-open");
  appShell.classList.toggle("is-menu-open", isOpen);
  mobileMenuToggle.setAttribute("aria-expanded", String(isOpen));
  mobileMenuToggle.setAttribute(
    "aria-label",
    isOpen ? "Close navigation menu" : "Open navigation menu"
  );

  if (isOpen) {
    sidebarMobileClose.focus();
  } else if (wasOpen && window.matchMedia("(max-width: 768px)").matches) {
    mobileMenuToggle.focus();
  }
}

function initializePartnerMarquee() {
  const partnerGroup = partnerTrack.querySelector(".partner-group");
  const duplicateGroup = partnerGroup.cloneNode(true);
  duplicateGroup.classList.add("partner-group--duplicate");
  duplicateGroup.setAttribute("aria-hidden", "true");
  partnerTrack.append(duplicateGroup);

  partnerTrack.querySelectorAll(".partner-image").forEach((image) => {
    const logoName = image.dataset.logo;
    const logoPaths = [
      new URL(`logos/${logoName}.webp`, document.baseURI).href,
      new URL(`logos/${logoName}.png`, document.baseURI).href
    ];
    let pathIndex = 0;

    image.addEventListener("load", () => {
      image.closest(".partner-logo").classList.add("has-logo");
    });
    image.addEventListener("error", () => {
      pathIndex += 1;
      if (pathIndex < logoPaths.length) {
        image.src = logoPaths[pathIndex];
      } else {
        image.removeAttribute("src");
      }
    });
    image.src = logoPaths[pathIndex];
  });
}

function loadSavedState() {
  try {
    const savedState = loadStoredState();
    pendingOpportunities = savedState.pendingOpportunities;
    plannedShifts = savedState.plannedShifts;
    if (savedState.migrated) {
      saveState("Your saved shifts are ready for calendar planning.");
    }
  } catch {
    pendingOpportunities = [];
    plannedShifts = new Map();
    setAppStatus("Saved data could not be read. You can continue, but old local data was not loaded.", true);
  }
}

function saveState(message) {
  try {
    saveStoredState({ pendingOpportunities, plannedShifts });
    setAppStatus(message, false);
  } catch {
    setAppStatus("This browser could not save your changes. They will be lost when you leave this page.", true);
  }
}

function setAuthStatus(message, isError) {
  authStatus.textContent = message;
  authStatus.classList.toggle("is-error", Boolean(isError));
}

themeSelect.addEventListener("change", () => {
  const theme = themeSelect.value;
  if (!supportedThemes.has(theme)) return;

  document.documentElement.dataset.theme = theme;
  try {
    window.localStorage.setItem(themeStorageKey, theme);
  } catch (error) {
    console.error("Could not save the color theme preference:", error);
    setAppStatus("Theme changed, but this browser couldn't save the preference.", true);
  }
});

function hasWebOrigin() {
  return window.location.protocol === "http:" || window.location.protocol === "https:";
}

function getAuthRedirectUrl() {
  return window.location.origin + window.location.pathname;
}

function hasDismissedAuthWelcome() {
  try {
    return window.sessionStorage.getItem(authWelcomeDismissedKey) === "true";
  } catch (error) {
    console.warn("Could not read the sign-in dismissal preference:", error);
    return authWelcomeDismissedInMemory;
  }
}

function rememberAuthWelcomeDismissal() {
  authWelcomeDismissedInMemory = true;
  try {
    window.sessionStorage.setItem(authWelcomeDismissedKey, "true");
  } catch (error) {
    console.warn("Could not save the sign-in dismissal preference:", error);
  }
}

function openAuthDialog() {
  if (!hasWebOrigin()) {
    setAuthStatus(authOriginMessage, true);
    return;
  }
  if (!authDialog.open) authDialog.showModal();
}

function getAuthErrorMessage(error) {
  const message = error && typeof error.message === "string" ? error.message : "";
  if (/rate limit|too many requests/i.test(message)) {
    return "Too many sign-in emails were requested. Please wait a while, then try again.";
  }
  return "We couldn't send your sign-in link. Check your email address and try again.";
}

function setSubmissionStatus(message, isError) {
  postSubmitStatus.textContent = message;
  postSubmitStatus.classList.toggle("is-error", Boolean(isError));
}

function setVolunteerAiStatus(message, isError) {
  volunteerAiStatus.textContent = message;
  volunteerAiStatus.classList.toggle("is-error", Boolean(isError));
}

function setVolunteerAiExpanded(expanded) {
  volunteerAiPanel.classList.toggle("is-expanded", expanded);
  volunteerAiResize.setAttribute("aria-expanded", String(expanded));
  volunteerAiResize.textContent = expanded ? "Minimize" : "Expand";
}

function setVolunteerAiSummary(age, location, message) {
  const summary = `Age ${age} · ${location} · "${message}"`;
  volunteerAiSummaryText.textContent = summary;
  volunteerAiSummaryText.title = summary;
}

function appendVolunteerAiLinks(element, text) {
  const linkPattern = /\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g;
  let cursor = 0;
  let match = linkPattern.exec(text);
  while (match) {
    element.append(document.createTextNode(text.slice(cursor, match.index)));
    let linkUrl = "";
    try {
      const parsedUrl = new URL(match[2]);
      if (parsedUrl.protocol === "http:" || parsedUrl.protocol === "https:") {
        linkUrl = parsedUrl.href;
      }
    } catch {
      linkUrl = "";
    }

    if (linkUrl) {
      const link = document.createElement("a");
      link.href = linkUrl;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = match[1];
      element.append(link);
    } else {
      element.append(document.createTextNode(match[0]));
    }
    cursor = match.index + match[0].length;
    match = linkPattern.exec(text);
  }
  element.append(document.createTextNode(text.slice(cursor)));
}

function renderVolunteerAiAnswer(answer) {
  volunteerAiResponse.replaceChildren();
  answer.split(/\r?\n/).forEach((rawLine) => {
    const line = rawLine.trim();
    if (!line) return;

    const heading = line.match(/^#{1,3}\s+(.+)$/);
    const bullet = line.match(/^(?:[-*]|\d+[.)])\s+(.+)$/);
    const content = heading ? heading[1] : bullet ? bullet[1] : line;
    const element = document.createElement(heading ? "h3" : "p");
    if (bullet) element.className = "ai-helper-bullet";
    appendVolunteerAiLinks(element, content);
    volunteerAiResponse.append(element);
  });
}

async function requestVolunteerAiHelp(event) {
  event.preventDefault();
  if (!volunteerAiForm.reportValidity()) return;
  if (!supabaseClient) {
    setVolunteerAiStatus("The helper is still loading. Please try again shortly.", true);
    return;
  }

  const userAge = Number(volunteerAiAge.value);
  const userLocation = volunteerAiLocation.value.trim();
  const userMessage = volunteerAiMessage.value.trim();
  volunteerAiSubmit.disabled = true;
  volunteerAiNewSearch.disabled = true;
  volunteerAiResponse.replaceChildren();
  setVolunteerAiStatus("Looking for age-appropriate opportunities…", false);
  try {
    const { data, error } = await supabaseClient.functions.invoke("volunteer-ai", {
      body: {
        userMessage,
        userAge,
        userLocation
      }
    });
    if (error) throw error;
    if (!data || typeof data.answer !== "string") {
      throw new Error("Volunteer helper returned an invalid response.");
    }
    renderVolunteerAiAnswer(data.answer);
    setVolunteerAiSummary(userAge, userLocation, userMessage);
    volunteerAiSummary.hidden = false;
    volunteerAiPanel.classList.add("has-results");
    setVolunteerAiExpanded(true);
    setVolunteerAiStatus(
      data.webSearchFailed
        ? "No suitable ServiceConnect match was found, and web search is unavailable. Check Greater Houston Area organizations directly."
        : data.webMatchCount > 0
          ? "No suitable ServiceConnect match was found, so verify these web results with each organization."
          : data.usedWebSearch
            ? "No close match was found. Try broadening your request or location."
            : "Recommendations are based on approved ServiceConnect listings.",
      false
    );
  } catch (error) {
    console.error("Could not get volunteer recommendations:", error);
    setVolunteerAiStatus("We couldn't get recommendations. Please try again later.", true);
  } finally {
    volunteerAiSubmit.disabled = false;
    volunteerAiNewSearch.disabled = false;
  }
}

postForm.addEventListener("invalid", (event) => {
  const invalidFields = Array.from(postForm.elements)
    .filter((field) => field.willValidate && !field.validity.valid);
  const field = invalidFields[0] || event.target;
  const label = field.labels && field.labels.length
    ? field.labels[0].textContent.trim()
    : field.name || "form field";
  setSubmissionStatus(`Check “${label}”: ${field.validationMessage}`, true);
}, true);

function updateAuthUI(user) {
  currentUser = user;
  const canUseAuth = hasWebOrigin();
  const signedIn = Boolean(user);
  accountEmail.textContent = user?.email || "Signed in";
  accountEmail.hidden = !signedIn;
  accountSignInButton.hidden = signedIn;
  accountSignInButton.disabled = !canUseAuth;
  authSignOutButton.hidden = !signedIn;
  authRequiredNote.hidden = canUseAuth && signedIn;
  authRequiredCopy.textContent = canUseAuth
    ? "Sign in to post an opportunity."
    : authOriginMessage;
  authRequiredSignInButton.hidden = !canUseAuth;
  postForm.querySelector('button[type="submit"]').disabled = !canUseAuth;
  if (signedIn) {
    rememberAuthWelcomeDismissal();
    if (authDialog.open) authDialog.close();
  }
}

async function requestEmailSignInLink() {
  if (!hasWebOrigin()) {
    setAuthStatus(authOriginMessage, true);
    return;
  }
  if (!authForm.reportValidity()) return;
  if (!supabaseClient) {
    setAuthStatus("Sign-in is still loading. Please try again shortly.", true);
    return;
  }

  const email = authEmailInput.value.trim();
  authEmailLinkButton.disabled = true;
  setAuthStatus("Sending your sign-in link…", false);

  try {
    const { error } = await supabaseClient.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: getAuthRedirectUrl(),
        shouldCreateUser: true
      }
    });
    if (error) throw error;
    setAuthStatus("Sign-in link sent. Open it in this browser to finish signing in.", false);
  } catch (error) {
    console.error("Supabase email sign-in failed:", error);
    setAuthStatus(getAuthErrorMessage(error), true);
  } finally {
    authEmailLinkButton.disabled = false;
  }
}

async function requestGoogleSignIn() {
  if (!hasWebOrigin()) {
    setAuthStatus(authOriginMessage, true);
    return;
  }
  if (!supabaseClient) {
    setAuthStatus("Sign-in is still loading. Please try again shortly.", true);
    return;
  }

  authGoogleButton.disabled = true;
  setAuthStatus("Connecting to Google…", false);
  try {
    const { error } = await supabaseClient.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: window.location.origin + window.location.pathname }
    });
    if (error) throw error;
    rememberAuthWelcomeDismissal();
  } catch (error) {
    console.error("Supabase Google sign-in failed:", error);
    setAuthStatus(getAuthErrorMessage(error), true);
  } finally {
    authGoogleButton.disabled = false;
  }
}

function getAllOpportunities() {
  return opportunities;
}

function getBigNameCategory(cause) {
  const normalizedCause = cause.toLowerCase();
  if (Object.prototype.hasOwnProperty.call(categoryLabels, normalizedCause)) {
    return normalizedCause;
  }
  if (/food|essential|pantry|meal/.test(normalizedCause)) return "food";
  if (/hous|shelter|homeless/.test(normalizedCause)) return "housing";
  if (/cloth|apparel/.test(normalizedCause)) return "clothing";
  if (/educat|learn|tutor|librar/.test(normalizedCause)) return "library";
  return "community";
}

function findOpportunity(id) {
  return getAllOpportunities().find((opportunity) => opportunity.id === id);
}

function distanceInMiles(fromZip, toZip) {
  const start = zipCenters[fromZip];
  const destination = zipCenters[toZip];
  if (!start || !destination) {
    return null;
  }

  const radians = (degrees) => degrees * Math.PI / 180;
  const latitudeDifference = radians(destination.latitude - start.latitude);
  const longitudeDifference = radians(destination.longitude - start.longitude);
  const startLatitude = radians(start.latitude);
  const destinationLatitude = radians(destination.latitude);
  const haversine = Math.sin(latitudeDifference / 2) ** 2
    + Math.cos(startLatitude) * Math.cos(destinationLatitude)
    * Math.sin(longitudeDifference / 2) ** 2;

  return 3958.8 * 2 * Math.atan2(
    Math.sqrt(haversine),
    Math.sqrt(1 - haversine)
  );
}

function renderSummary() {
  const opportunities = getAllOpportunities();
  const allById = new Map(opportunities.map((opportunity) => [opportunity.id, opportunity]));
  const plannedHours = Array.from(plannedShifts.keys()).reduce((total, id) => {
    const opportunity = allById.get(id);
    return total + (opportunity && Number.isFinite(opportunity.hours) ? opportunity.hours : 0);
  }, 0);

  document.querySelector("#planned-hours-view").textContent = Number.isInteger(plannedHours)
    ? plannedHours
    : plannedHours.toFixed(1);
  document.querySelector("#shift-nav-count").textContent = plannedShifts.size;
}

function makeOpportunityCard(opportunity, isShift) {
  const card = document.createElement("article");
  card.className = "opportunity-card";
  card.dataset.opportunityId = opportunity.id;

  const mainButton = document.createElement("button");
  mainButton.className = "card-main";
  mainButton.type = "button";
  mainButton.setAttribute(
    "aria-label",
    `View details for ${opportunity.title} at ${opportunity.organization}`
  );
  mainButton.addEventListener("click", () => openOpportunityDetails(opportunity.id));

  const topLine = document.createElement("div");
  topLine.className = "card-topline";
  const category = document.createElement("span");
  category.className = "card-category";
  category.textContent = opportunity.categoryLabel;
  const signupType = document.createElement("span");
  signupType.className = "card-signup-type";
  signupType.textContent = opportunity.source === "big_name_opps"
    ? "Partner organization"
    : opportunity.signupMode === "neighborhelp"
      ? "ServiceConnect-managed"
      : "Community listing";
  topLine.append(category, signupType);
  const ageReq = String(opportunity.ageRequirements || "");
  const teenMatch = ageReq.match(/(\d+)/);
  const minAge = teenMatch ? parseInt(teenMatch[1], 10) : null;
  if ((minAge !== null && minAge <= 17) || /high school/i.test(ageReq)) {
    const badge = document.createElement("span");
    badge.className = "teen-friendly-badge";
    badge.textContent = minAge !== null ? `Teen-Friendly (Ages ${minAge}+)` : "Teen-Friendly";
    topLine.append(badge);
  }

  if (visitorZip && opportunity.zip && zipCenters[opportunity.zip]) {
    const distance = document.createElement("span");
    distance.className = "card-distance";
    distance.textContent = `~${distanceInMiles(visitorZip, opportunity.zip).toFixed(1)} mi away`;
    topLine.append(distance);
  }

  const title = document.createElement("h3");
  title.textContent = opportunity.title;
  const organization = document.createElement("p");
  organization.className = "card-organization";
  organization.textContent = opportunity.organization;
  organization.hidden = opportunity.source === "big_name_opps";

  const facts = document.createElement("div");
  facts.className = "card-facts";
  const hours = document.createElement("span");
  hours.textContent = Number.isFinite(opportunity.hours)
    ? `◷ ${opportunity.hours} planned ${opportunity.hours === 1 ? "hour" : "hours"}`
    : "◷ Time not specified";
  const location = document.createElement("span");
  location.textContent = `⌖ ${opportunity.location}`;
  facts.append(hours, location);
  if (isShift && plannedShifts.get(opportunity.id)) {
    const plannedDate = document.createElement("span");
    plannedDate.textContent = `▦ ${formatDate(plannedShifts.get(opportunity.id))}`;
    facts.append(plannedDate);
  }

  const description = document.createElement("p");
  description.className = "card-description";
  description.textContent = opportunity.description;
  const detailHint = document.createElement("span");
  detailHint.className = "card-detail-link";
  detailHint.textContent = "View details →";

  mainButton.append(topLine, title, organization, facts, description, detailHint);
  card.append(mainButton);

  const hasLocation = typeof opportunity.location === "string"
    && opportunity.location.trim()
    && !/^(location not provided|n\/?a|unknown)$/i.test(opportunity.location.trim());
  if (isShift || opportunity.source === "big_name_opps" || hasLocation) {
    const footer = document.createElement("div");
    footer.className = "card-footer";
    if (hasLocation) {
      const mapButton = document.createElement("button");
      mapButton.className = "card-detail-link map-card-button";
      mapButton.type = "button";
      mapButton.textContent = "Show on map";
      mapButton.setAttribute("aria-label", `Show ${opportunity.organization} on the map`);
      mapButton.addEventListener("click", () => showOpportunityOnMap(opportunity.id));
      footer.append(mapButton);
    }
    if (opportunity.source === "big_name_opps"
      && opportunity.website
      && isSafeWebsite(opportunity.website)) {
      const websiteLink = document.createElement("a");
      websiteLink.className = "card-detail-link";
      websiteLink.href = opportunity.website;
      websiteLink.target = "_blank";
      websiteLink.rel = "noopener noreferrer";
      websiteLink.textContent = "Check official site for current daily shifts ↗";
      footer.append(websiteLink);
    }
    if (isShift) {
      const plannedLabel = document.createElement("span");
      plannedLabel.className = "card-detail-link";
      plannedLabel.textContent = "Saved to My Shifts";
      const removeButton = document.createElement("button");
      removeButton.className = "card-remove shift-remove-button";
      removeButton.type = "button";
      removeButton.textContent = "Remove shift";
      removeButton.addEventListener("click", () => removeShift(opportunity.id));
      footer.append(plannedLabel);
      const directionsLink = makeDirectionsLink(opportunity, "shift-directions-link");
      if (directionsLink) footer.append(directionsLink);
      footer.append(removeButton);
      const logHours = document.createElement("div");
      logHours.className = "log-hours";
      const hoursInput = document.createElement("input");
      hoursInput.type = "number"; hoursInput.min = "0"; hoursInput.step = "0.5"; hoursInput.placeholder = "Hours";
      const dateInput = document.createElement("input");
      dateInput.type = "date";
      const completedToggle = document.createElement("label");
      const cb = document.createElement("input");
      cb.type = "checkbox";
      completedToggle.append(cb, document.createTextNode(" Mark Completed"));
      const saveBtn = document.createElement("button");
      saveBtn.type = "button"; saveBtn.textContent = "Log Hours";
      saveBtn.addEventListener("click", () => {
        const key = "shiftLog_" + opportunity.id;
        const logs = JSON.parse(localStorage.getItem(key) || "[]");
        logs.push({ hours: parseFloat(hoursInput.value) || 0, date: dateInput.value, completed: cb.checked });
        localStorage.setItem(key, JSON.stringify(logs));
        renderServiceGoal();
      });
      logHours.append(hoursInput, dateInput, completedToggle, saveBtn);
      card.append(logHours);
    }
    card.append(footer);
  }

  const tipsDrawer = document.createElement("details");
  tipsDrawer.className = "student-tips";
  const summary = document.createElement("summary");
  summary.textContent = "Student Tips";
  tipsDrawer.append(summary);
  const tipsList = document.createElement("div");
  tipsList.className = "tips-list";
  tipsDrawer.append(tipsList);
  const tipForm = document.createElement("form");
  tipForm.className = "tip-form";
  tipForm.innerHTML = '<input type="text" placeholder="Your name (optional)" maxlength="60" class="tip-author"><textarea placeholder="One sentence tip (max 220 chars)" maxlength="220" class="tip-text" required></textarea><button type="submit">Submit tip</button>';
  tipsDrawer.append(tipForm);
  const confirm = document.createElement("div");
  confirm.className = "tip-confirmation";
  confirm.hidden = true;
  confirm.textContent = "Thanks! Your tip has been submitted and will appear once approved by our team.";
  tipsDrawer.append(confirm);
  tipForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const author = tipForm.querySelector(".tip-author").value.trim();
    const text = tipForm.querySelector(".tip-text").value.trim();
    if (!text) return;
    if (supabaseClient) {
      try {
        await supabaseClient.from("student_tips").insert({ opportunity_id: opportunity.id, author_name: author || null, tip_text: text, status: "pending" });
      } catch (err) { console.error(err); }
    }
    tipForm.reset();
    confirm.hidden = false;
  });
  (async () => {
    if (!supabaseClient) return;
    try {
      const { data } = await supabaseClient.from("student_tips").select("*").eq("opportunity_id", opportunity.id).eq("status", "approved");
      (data || []).forEach((t) => {
        const item = document.createElement("div");
        item.className = "tip-item";
        item.textContent = (t.author_name ? t.author_name + ": " : "") + t.tip_text;
        tipsList.append(item);
      });
    } catch (err) { /* table may not exist */ }
  })();
  card.append(tipsDrawer);

  return card;
}

function renderDiscover() {
  const searchTerm = searchInput.value.trim().toLowerCase();
  let visibleOpportunities = getAllOpportunities().filter((opportunity) => {
    const matchesCategory = selectedCategory === "all" || opportunity.category === selectedCategory;
    const searchableText = [
      opportunity.title,
      opportunity.organization,
      opportunity.categoryLabel,
      opportunity.description,
      opportunity.location
    ].join(" ").toLowerCase();

    return matchesCategory && searchableText.includes(searchTerm);
  });

  if (visitorZip) {
    visibleOpportunities = visibleOpportunities.slice().sort((first, second) => {
      const firstDistance = first.zip ? distanceInMiles(visitorZip, first.zip) : null;
      const secondDistance = second.zip ? distanceInMiles(visitorZip, second.zip) : null;
      if (firstDistance === null) return secondDistance === null ? 0 : 1;
      if (secondDistance === null) return -1;
      return firstDistance - secondDistance;
    });
  }

  opportunityList.replaceChildren();
  visibleOpportunities.forEach((opportunity) => {
    opportunityList.append(makeOpportunityCard(opportunity, false));
  });
  discoverEmpty.hidden = visibleOpportunities.length > 0;
  resultCount.textContent = `${visibleOpportunities.length} ${
    visibleOpportunities.length === 1 ? "opportunity" : "opportunities"
  }${visitorZip ? " · approximate distance from ZIP center" : ""}`;
}

function renderShifts() {
  const opportunitiesById = new Map(
    getAllOpportunities().map((opportunity) => [opportunity.id, opportunity])
  );
  const shifts = Array.from(plannedShifts.keys())
    .map((id) => opportunitiesById.get(id))
    .filter(Boolean);

  shiftsList.replaceChildren();
  shifts.forEach((opportunity) => {
    shiftsList.append(makeOpportunityCard(opportunity, true));
  });
  shiftsEmpty.hidden = shifts.length > 0;
}

function getGoogleMapsDirectionsUrl(opportunity) {
  if (!Number.isFinite(opportunity.latitude) || !Number.isFinite(opportunity.longitude)) {
    return "";
  }
  const destination = `${opportunity.latitude},${opportunity.longitude}`;
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination)}`;
}

function makeDirectionsLink(opportunity, className) {
  const url = getGoogleMapsDirectionsUrl(opportunity);
  if (!url) return null;

  const link = document.createElement("a");
  link.className = className;
  link.href = url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = "Open in Google Maps ↗";
  link.setAttribute("aria-label", `Get directions to ${opportunity.location} for ${opportunity.organization}`);
  return link;
}

function formatDate(dateString) {
  if (!dateString) {
    return "Date not set";
  }
  return new Date(`${dateString}T12:00:00`).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric"
  });
}

function localDateString(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function renderCalendar() {
  const year = calendarMonth.getFullYear();
  const month = calendarMonth.getMonth();
  document.querySelector("#calendar-month").textContent =
    calendarMonth.toLocaleDateString(undefined, { month: "long", year: "numeric" });

  const shiftsByDate = new Map();
  plannedShifts.forEach((date, opportunityId) => {
    if (!date) return;
    const shifts = shiftsByDate.get(date) || [];
    shifts.push(opportunityId);
    shiftsByDate.set(date, shifts);
  });

  calendarGrid.replaceChildren();
  const firstWeekday = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const today = localDateString(new Date());
  let visibleShiftCount = 0;

  for (let cellIndex = 0; cellIndex < 42; cellIndex += 1) {
    const dayNumber = cellIndex - firstWeekday + 1;
    const dayCell = document.createElement("div");
    dayCell.className = "calendar-day";

    if (dayNumber < 1 || dayNumber > daysInMonth) {
      dayCell.classList.add("is-outside-month");
      dayCell.setAttribute("aria-hidden", "true");
      calendarGrid.append(dayCell);
      continue;
    }

    const date = localDateString(new Date(year, month, dayNumber));
    if (date === today) dayCell.classList.add("is-today");
    const dateLabel = document.createElement("time");
    dateLabel.className = "calendar-day-number";
    dateLabel.dateTime = date;
    dateLabel.textContent = dayNumber;
    dayCell.append(dateLabel);

    const events = document.createElement("div");
    events.className = "calendar-events";
    const idsForDate = shiftsByDate.get(date) || [];
    idsForDate.forEach((id) => {
      const opportunity = findOpportunity(id);
      if (!opportunity) return;
      visibleShiftCount += 1;
      const eventButton = document.createElement("button");
      eventButton.type = "button";
      eventButton.className = "calendar-event";
      eventButton.textContent = opportunity.title;
      eventButton.title = `${opportunity.title} · ${opportunity.organization}`;
      eventButton.addEventListener("click", () => openOpportunityDetails(id));
      const eventRow = document.createElement("div");
      eventRow.className = "calendar-event-row";
      eventRow.append(eventButton);
      const directionsLink = makeDirectionsLink(opportunity, "calendar-directions-link");
      if (directionsLink) {
        directionsLink.textContent = "↗";
        directionsLink.setAttribute("aria-label", `Open Google Maps directions to ${opportunity.organization}`);
        directionsLink.title = "Open Google Maps directions";
        eventRow.append(directionsLink);
      }
      events.append(eventRow);
    });
    dayCell.append(events);
    calendarGrid.append(dayCell);
  }

  calendarEmpty.hidden = visibleShiftCount > 0;
}

function getOpportunityZip(opportunity) {
  const text = `${opportunity.zip || ""} ${opportunity.location || ""}`;
  const match = text.match(/\b\d{5}\b/);
  return match ? match[0] : "";
}

function getOpportunityMapCoordinates(opportunity) {
  if (Number.isFinite(opportunity.latitude) && Number.isFinite(opportunity.longitude)) {
    return { latitude: opportunity.latitude, longitude: opportunity.longitude };
  }

  const zip = getOpportunityZip(opportunity);
  return mapGeocodeCache.get(opportunity.id) || mapZipCoordinates[zip] || null;
}

function getMapPinOffsets(count) {
  const offsets = [{ x: 0, y: 0 }];
  let ring = 1;
  while (offsets.length < count) {
    const slotCount = ring * 6;
    for (let slot = 0; slot < slotCount && offsets.length < count; slot += 1) {
      const angle = (slot / slotCount) * Math.PI * 2;
      offsets.push({
        x: Math.cos(angle) * ring * 58,
        y: Math.sin(angle) * ring * 58
      });
    }
    ring += 1;
  }
  return offsets;
}

function renderMapLocations() {
  mapLocationList.replaceChildren();
  const allOpportunities = getAllOpportunities();
  const filteredOpportunities = allOpportunities.filter((opportunity) =>
    selectedMapCategory === "all" || opportunity.category === selectedMapCategory
  );
  const coordinatesByOpportunity = new Map(allOpportunities.map((opportunity) => [
    opportunity.id,
    getOpportunityMapCoordinates(opportunity)
  ]));
  const opportunitiesWithCoordinates = filteredOpportunities.filter(
    (opportunity) => coordinatesByOpportunity.get(opportunity.id)
  );
  const groupsByLocation = new Map();
  allOpportunities.forEach((opportunity) => {
    const coordinates = coordinatesByOpportunity.get(opportunity.id);
    if (!coordinates) return;
    const zip = getOpportunityZip(opportunity);
    const groupKey = zip || `${coordinates.latitude.toFixed(5)},${coordinates.longitude.toFixed(5)}`;
    if (!groupsByLocation.has(groupKey)) groupsByLocation.set(groupKey, []);
    groupsByLocation.get(groupKey).push(opportunity);
  });
  const largestGroup = Math.max(1, ...Array.from(groupsByLocation.values(), (group) => group.length));
  const maximumPinOffset = Math.max(
    ...getMapPinOffsets(largestGroup).map((offset) => Math.hypot(offset.x, offset.y))
  );
  const coordinates = Array.from(coordinatesByOpportunity.values()).filter(Boolean);
  const bounds = coordinates.length ? coordinates : [{ latitude: 29.76, longitude: -95.4 }];
  const minLatitude = Math.min(...bounds.map((point) => point.latitude)) - 0.025;
  const maxLatitude = Math.max(...bounds.map((point) => point.latitude)) + 0.025;
  const minLongitude = Math.min(...bounds.map((point) => point.longitude)) - 0.025;
  const maxLongitude = Math.max(...bounds.map((point) => point.longitude)) + 0.025;
  const mapWidth = 1000;
  const mapHeight = 620;
  const inset = Math.min(220, 55 + maximumPinOffset);
  const svgNamespace = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNamespace, "svg");
  svg.setAttribute("viewBox", `0 0 ${mapWidth} ${mapHeight}`);
  svg.setAttribute("role", "group");
  svg.setAttribute("aria-labelledby", "map-svg-title map-svg-description");
  svg.classList.add("schematic-map");

  const title = document.createElementNS(svgNamespace, "title");
  title.id = "map-svg-title";
  title.textContent = "Greater Houston Area volunteer locations";
  const description = document.createElementNS(svgNamespace, "desc");
  description.id = "map-svg-description";
  description.textContent = "An illustrated map with keyboard-accessible volunteer location markers. Select a marker to see its details.";
  svg.append(title, description);

  const background = document.createElementNS(svgNamespace, "rect");
  background.setAttribute("width", mapWidth);
  background.setAttribute("height", mapHeight);
  background.setAttribute("rx", "22");
  background.classList.add("map-background");
  svg.append(background);

  const roads = document.createElementNS(svgNamespace, "g");
  roads.classList.add("map-roads");
  [
    "M 22 358 C 205 330, 300 380, 478 340 S 779 315, 978 354",
    "M 363 35 C 392 155, 340 226, 389 325 S 425 490, 395 590",
    "M 180 560 C 312 488, 565 512, 737 438 S 884 270, 846 95",
    "M 120 275 C 325 258, 552 290, 760 242"
  ].forEach((pathData, index) => {
    const casing = document.createElementNS(svgNamespace, "path");
    casing.setAttribute("d", pathData);
    casing.classList.add("map-road-casing");
    roads.append(casing);
    const road = document.createElementNS(svgNamespace, "path");
    road.setAttribute("d", pathData);
    road.classList.add(index === 0 ? "map-road-primary" : "map-road");
    roads.append(road);
  });
  svg.append(roads);

  const gridGroup = document.createElementNS(svgNamespace, "g");
  gridGroup.classList.add("map-grid-lines");
  for (let x = 120; x < mapWidth; x += 110) {
    const line = document.createElementNS(svgNamespace, "path");
    line.setAttribute("d", `M ${x} 60 C ${x - 26} 210, ${x + 30} 405, ${x - 6} 560`);
    gridGroup.append(line);
  }
  for (let y = 110; y < mapHeight; y += 95) {
    const line = document.createElementNS(svgNamespace, "path");
    line.setAttribute("d", `M 55 ${y} C 300 ${y - 28}, 650 ${y + 27}, 945 ${y - 9}`);
    gridGroup.append(line);
  }
  svg.append(gridGroup);

  const park = document.createElementNS(svgNamespace, "path");
  park.setAttribute("d", "M 83 92 C 174 62, 241 88, 267 154 L 229 242 L 100 222 Z");
  park.classList.add("map-park");
  svg.append(park);

  const parkLabel = document.createElementNS(svgNamespace, "text");
  parkLabel.setAttribute("x", "164");
  parkLabel.setAttribute("y", "174");
  parkLabel.classList.add("map-landmark-label");
  parkLabel.textContent = "PARK";
  svg.append(parkLabel);

  const river = document.createElementNS(svgNamespace, "path");
  river.setAttribute("d", "M 880 65 C 824 155, 922 227, 857 315 S 912 470, 832 570");
  river.classList.add("map-river");
  svg.append(river);

  const labels = [
    { text: "KATY", x: 505, y: 120, className: "map-place-label" },
    { text: "CINCO RANCH", x: 440, y: 492, className: "map-place-label" },
    { text: "Greater Houston Area · Texas", x: 72, y: 570, className: "map-caption-label" },
    { text: "WESTGREEN BLVD", x: 535, y: 375, className: "map-road-label" },
    { text: "MASON RD", x: 409, y: 212, className: "map-road-label" }
  ];
  labels.forEach((item) => {
    const label = document.createElementNS(svgNamespace, "text");
    label.setAttribute("x", item.x);
    label.setAttribute("y", item.y);
    label.classList.add(item.className);
    label.textContent = item.text;
    svg.append(label);
  });

  if (filteredOpportunities.length && !opportunitiesWithCoordinates.length) {
    const note = document.createElementNS(svgNamespace, "text");
    note.setAttribute("x", mapWidth / 2);
    note.setAttribute("y", mapHeight / 2);
    note.classList.add("map-no-pins-label");
    note.textContent = "No exact pins for this cause yet";
    svg.append(note);
  }

  const getPosition = (point) => ({
    x: inset + ((point.longitude - minLongitude) / (maxLongitude - minLongitude)) * (mapWidth - inset * 2),
    y: inset + ((maxLatitude - point.latitude) / (maxLatitude - minLatitude)) * (mapHeight - inset * 2)
  });
  mapMarkerPositions = new Map();
  groupsByLocation.forEach((group) => {
    const offsets = getMapPinOffsets(group.length);
    group.forEach((opportunity, index) => {
      const point = getPosition(coordinatesByOpportunity.get(opportunity.id));
      mapMarkerPositions.set(opportunity.id, {
        x: point.x + offsets[index].x,
        y: point.y + offsets[index].y
      });
    });
  });

  opportunitiesWithCoordinates.forEach((opportunity) => {
    const markerNumber = allOpportunities.indexOf(opportunity) + 1;
    const { x, y } = mapMarkerPositions.get(opportunity.id);
    const markerLink = document.createElementNS(svgNamespace, "g");
    markerLink.setAttribute("role", "button");
    markerLink.setAttribute("tabindex", "0");
    markerLink.setAttribute("aria-label", `${markerNumber}. ${opportunity.title} at ${opportunity.organization}`);
    markerLink.setAttribute("aria-pressed", String(opportunity.id === selectedMapOpportunityId));
    markerLink.dataset.opportunityId = opportunity.id;
    markerLink.dataset.mapX = x;
    markerLink.dataset.mapY = y;
    markerLink.classList.add("map-marker-link");
    markerLink.classList.add(`category-${opportunity.category}`);
    markerLink.classList.toggle("is-selected", opportunity.id === selectedMapOpportunityId);

    const markerTitle = document.createElementNS(svgNamespace, "title");
    markerTitle.textContent = `${markerNumber}. ${opportunity.organization}`;
    const marker = document.createElementNS(svgNamespace, "circle");
    marker.setAttribute("cx", x);
    marker.setAttribute("cy", y);
    marker.setAttribute("r", "23");
    marker.classList.add("map-marker");
    const markerText = document.createElementNS(svgNamespace, "text");
    markerText.setAttribute("x", x);
    markerText.setAttribute("y", y + 6);
    markerText.classList.add("map-marker-number");
    markerText.textContent = markerNumber;
    markerLink.append(markerTitle, marker, markerText);
    markerLink.addEventListener("click", () => selectMapOpportunity(opportunity.id));
    markerLink.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        selectMapOpportunity(opportunity.id);
      }
    });
    svg.append(markerLink);
  });

  filteredOpportunities.forEach((opportunity) => {
    const markerNumber = allOpportunities.indexOf(opportunity) + 1;
    const legendItem = document.createElement("button");
    legendItem.type = "button";
    legendItem.className = "map-legend-item";
    legendItem.setAttribute("aria-pressed", String(opportunity.id === selectedMapOpportunityId));
    legendItem.setAttribute("aria-label", `Select ${opportunity.title} at ${opportunity.organization}`);
    legendItem.dataset.opportunityId = opportunity.id;
    legendItem.classList.toggle("is-selected", opportunity.id === selectedMapOpportunityId);
    legendItem.classList.add(`category-${opportunity.category}`);
    legendItem.addEventListener("click", () => {
      selectMapOpportunity(opportunity.id);
    });
    const number = document.createElement("span");
    number.className = "map-legend-number";
    number.classList.add(`category-${opportunity.category}`);
    number.textContent = getOpportunityMapCoordinates(opportunity) ? markerNumber : "•";
    const organization = document.createElement("span");
    organization.className = "map-legend-organization";
    organization.textContent = opportunity.organization;
    const title = document.createElement("span");
    title.className = "map-legend-title";
    title.textContent = opportunity.title;
    const location = document.createElement("span");
    location.className = "map-legend-address";
    location.textContent = opportunity.location;
    legendItem.append(number, organization, title, location);
    mapLocationList.append(legendItem);
  });

  mapCanvas.replaceChildren(svg);
  focusMapOnOpportunity(mapFocusOpportunityId);
  document.querySelector("#map-result-count").textContent =
    `${filteredOpportunities.length} ${filteredOpportunities.length === 1 ? "location" : "locations"}`;
  if (!filteredOpportunities.some((opportunity) => opportunity.id === selectedMapOpportunityId)) {
    selectedMapOpportunityId = filteredOpportunities.length ? filteredOpportunities[0].id : "";
    mapPopupOpportunityId = "";
  }
  updateMapSelection();
}

function focusMapOnOpportunity(id) {
  const svg = mapCanvas.querySelector(".schematic-map");
  if (!svg) return;
  const point = mapMarkerPositions.get(id);
  if (!point) {
    svg.setAttribute("viewBox", "0 0 1000 620");
    return;
  }

  const viewWidth = 1000 / 1.65;
  const viewHeight = 620 / 1.65;
  const left = Math.max(0, Math.min(1000 - viewWidth, point.x - viewWidth / 2));
  const top = Math.max(0, Math.min(620 - viewHeight, point.y - viewHeight / 2));
  svg.setAttribute("viewBox", `${left} ${top} ${viewWidth} ${viewHeight}`);
}

function selectMapOpportunity(id) {
  selectedMapOpportunityId = id;
  mapPopupOpportunityId = id;
  mapFocusOpportunityId = mapMarkerPositions.has(id) ? id : "";
  focusMapOnOpportunity(mapFocusOpportunityId);
  updateMapSelection();
  const matchingLocation = Array.from(mapLocationList.querySelectorAll("[data-opportunity-id]"))
    .find((item) => item.dataset.opportunityId === id);
  matchingLocation?.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function updateMapSelection() {
  const opportunity = getAllOpportunities().find((item) => item.id === selectedMapOpportunityId);
  mapSelection.hidden = !opportunity;
  mapLocationList.querySelectorAll("[data-opportunity-id]").forEach((item) => {
    const isSelected = item.dataset.opportunityId === selectedMapOpportunityId;
    item.classList.toggle("is-selected", isSelected);
    item.setAttribute("aria-pressed", String(isSelected));
  });
  mapCanvas.querySelectorAll("[data-opportunity-id]").forEach((item) => {
    const isSelected = item.dataset.opportunityId === selectedMapOpportunityId;
    item.classList.toggle("is-selected", isSelected);
    item.setAttribute("aria-pressed", String(isSelected));
  });

  if (!opportunity) return;
  document.querySelector("#map-selection-category").textContent = opportunity.categoryLabel;
  document.querySelector("#map-selection-title").textContent = opportunity.title;
  document.querySelector("#map-selection-organization").textContent = opportunity.organization;
  document.querySelector("#map-selection-address").textContent = opportunity.location;
  mapViewDetailsButton.dataset.opportunityId = opportunity.id;
  const directionsUrl = getGoogleMapsDirectionsUrl(opportunity);
  if (directionsUrl) {
    mapDirectionsLink.href = directionsUrl;
    mapDirectionsLink.hidden = false;
  } else {
    mapDirectionsLink.removeAttribute("href");
    mapDirectionsLink.hidden = true;
  }

  mapCanvas.querySelector(".map-popup")?.remove();
  if (mapPopupOpportunityId !== opportunity.id || !mapMarkerPositions.has(opportunity.id)) return;
  const popup = document.createElement("div");
  popup.className = "map-popup";
  popup.setAttribute("role", "dialog");
  popup.setAttribute("aria-label", `${opportunity.organization} map location`);
  const organization = document.createElement("strong");
  organization.textContent = opportunity.organization;
  const cause = document.createElement("span");
  cause.textContent = opportunity.categoryLabel;
  const viewCard = document.createElement("button");
  viewCard.type = "button";
  viewCard.textContent = "View Card";
  viewCard.addEventListener("click", () => showOpportunityCard(opportunity.id));
  popup.append(organization, cause, viewCard);
  mapCanvas.append(popup);
  const svg = mapCanvas.querySelector(".schematic-map");
  const viewBox = svg.viewBox.baseVal;
  const point = mapMarkerPositions.get(opportunity.id);
  const svgBounds = svg.getBoundingClientRect();
  const canvasBounds = mapCanvas.getBoundingClientRect();
  const scale = Math.min(svgBounds.width / viewBox.width, svgBounds.height / viewBox.height);
  const renderedWidth = viewBox.width * scale;
  const renderedHeight = viewBox.height * scale;
  const x = svgBounds.left - canvasBounds.left
    + (svgBounds.width - renderedWidth) / 2
    + (point.x - viewBox.x) * scale;
  const y = svgBounds.top - canvasBounds.top
    + (svgBounds.height - renderedHeight) / 2
    + (point.y - viewBox.y) * scale;
  const halfPopupWidth = popup.getBoundingClientRect().width / 2;
  popup.style.left = `${Math.max(halfPopupWidth + 8, Math.min(canvasBounds.width - halfPopupWidth - 8, x))}px`;
  popup.style.top = `${y}px`;
  popup.dataset.placement = (point.y - viewBox.y) / viewBox.height < 0.22 ? "below" : "above";
}

function showOpportunityOnMap(id) {
  selectedMapOpportunityId = id;
  mapPopupOpportunityId = id;
  mapFocusOpportunityId = id;
  selectedMapCategory = "all";
  mapCategoryFilter.value = "all";
  switchView("map");
  renderMapLocations();
  mapCanvas.scrollIntoView({ behavior: "smooth", block: "center" });
}

function showOpportunityCard(id) {
  const opportunity = findOpportunity(id);
  if (!opportunity) return;
  searchInput.value = "";
  selectedCategory = "all";
  categoryFilters.querySelectorAll("[data-category]").forEach((button) => {
    const isSelected = button.dataset.category === "all";
    button.classList.toggle("is-selected", isSelected);
    button.setAttribute("aria-pressed", String(isSelected));
  });
  renderDiscover();
  switchView("discover");
  const card = Array.from(opportunityList.querySelectorAll("[data-opportunity-id]"))
    .find((item) => item.dataset.opportunityId === id);
  if (!card) return;
  card.classList.add("is-map-highlighted");
  card.scrollIntoView({ behavior: "smooth", block: "center" });
  card.querySelector(".card-main").focus({ preventScroll: true });
  window.setTimeout(() => card.classList.remove("is-map-highlighted"), 2400);
}

function resolveMissingMapCoordinates() {
  mapGeocodeQueue = mapGeocodeQueue.then(async () => {
    const pending = getAllOpportunities().filter((opportunity) => {
      if (getOpportunityMapCoordinates(opportunity) || attemptedMapGeocodes.has(opportunity.id)) {
        return false;
      }
      const location = String(opportunity.location || "").trim();
      return location && !/^(location not provided|n\/?a|unknown)$/i.test(location);
    });

    for (const opportunity of pending) {
      attemptedMapGeocodes.add(opportunity.id);
      const zip = getOpportunityZip(opportunity);
      const query = zip
        ? `${zip}, Texas, USA`
        : `${opportunity.location}, Houston, Texas, USA`;
      if (mapGeocodeQueryCache.has(query)) {
        const cachedCoordinates = mapGeocodeQueryCache.get(query);
        if (cachedCoordinates) {
          mapGeocodeCache.set(opportunity.id, cachedCoordinates);
          renderMapLocations();
        }
        continue;
      }
      const url = new URL("https://nominatim.openstreetmap.org/search");
      url.searchParams.set("format", "jsonv2");
      url.searchParams.set("limit", "1");
      url.searchParams.set("countrycodes", "us");
      url.searchParams.set("q", query);

      try {
        const response = await fetch(url, { headers: { "Accept-Language": "en" } });
        if (!response.ok) throw new Error(`Nominatim returned HTTP ${response.status}.`);
        const results = await response.json();
        if (!Array.isArray(results)) throw new Error("Nominatim returned an invalid location response.");
        const latitude = Number(results[0]?.lat);
        const longitude = Number(results[0]?.lon);
        if (Number.isFinite(latitude) && Number.isFinite(longitude)) {
          const coordinates = { latitude, longitude };
          mapGeocodeQueryCache.set(query, coordinates);
          mapGeocodeCache.set(opportunity.id, coordinates);
          renderMapLocations();
        } else {
          mapGeocodeQueryCache.set(query, null);
        }
      } catch (error) {
        console.warn(`Could not find map coordinates for ${opportunity.organization}:`, error);
      }
      if (pending[pending.length - 1] !== opportunity) {
        await new Promise((resolve) => window.setTimeout(resolve, 1100));
      }
    }
  });
  return mapGeocodeQueue;
}

function renderPendingSubmissions() {
  const pendingList = document.querySelector("#pending-list");
  const pendingEmpty = document.querySelector("#pending-empty");
  pendingList.replaceChildren();

  pendingOpportunities.forEach((opportunity) => {
    const card = document.createElement("article");
    card.className = "pending-card";

    const heading = document.createElement("div");
    const title = document.createElement("h4");
    title.textContent = opportunity.title;
    const organization = document.createElement("p");
    organization.textContent = opportunity.organization;
    heading.append(title, organization);

    const status = document.createElement("span");
    status.className = "pending-badge";
    status.textContent = "Submitted";

    const removeButton = document.createElement("button");
    removeButton.className = "pending-remove";
    removeButton.type = "button";
    removeButton.textContent = "Dismiss";
    removeButton.addEventListener("click", () => {
      pendingOpportunities = pendingOpportunities.filter(
        (item) => item.id !== opportunity.id
      );
      saveState(`${opportunity.title} was removed from this list. Its review is not cancelled.`);
      renderAll();
    });

    card.append(heading, status, removeButton);
    pendingList.append(card);
  });

  document.querySelector("#pending-count").textContent = pendingOpportunities.length;
  pendingEmpty.hidden = pendingOpportunities.length > 0;
}

function renderAll() {
  renderSummary();
  renderDiscover();
  renderShifts();
  renderCalendar();
  renderPendingSubmissions();
  renderMapLocations();
}

function switchView(viewName) {
  document.querySelectorAll(".view-panel").forEach((panel) => {
    panel.hidden = panel.dataset.view !== viewName;
  });

  document.querySelectorAll(".nav-item[data-view-target]").forEach((button) => {
    const isActive = button.dataset.viewTarget === viewName;
    button.classList.toggle("is-active", isActive);
    if (isActive) {
      button.setAttribute("aria-current", "page");
    } else {
      button.removeAttribute("aria-current");
    }
  });

  if (window.matchMedia("(max-width: 768px)").matches) {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setMobileMenuOpen(false);
  }
}

function updateDialogSignupButton() {
  const isPlanned = plannedShifts.has(openOpportunityId);
  dialogSignupButton.textContent = isPlanned ? "Remove from My Shifts" : "Add to My Shifts";
  dialogSignupButton.setAttribute("aria-pressed", String(isPlanned));
  dialogSignupButton.disabled = !isPlanned && !dialogSignupConfirmation.checked;
  dialogUpdateDateButton.hidden = !isPlanned;
  dialogUpdateDateButton.disabled = !dialogSignupConfirmation.checked;
}

function openOpportunityDetails(id) {
  const opportunity = findOpportunity(id);
  if (!opportunity) {
    setAppStatus("That opportunity is no longer available.", true);
    return;
  }

  openOpportunityId = id;
  officialWebsiteOpened = false;
  dialogSignupConfirmation.checked = false;
  dialogSignupConfirmation.disabled = true;
  signupStepNote.textContent = opportunity.website && isSafeWebsite(opportunity.website)
    ? "First, sign up directly with the organization using its official website link above."
    : "This listing has no verified official signup link, so it cannot be added to My Shifts.";
  document.querySelector("#dialog-category").textContent = opportunity.categoryLabel;
  document.querySelector("#dialog-title").textContent = opportunity.title;
  document.querySelector("#dialog-organization").textContent = opportunity.organization;
  const isServiceConnectManaged = opportunity.signupMode === "neighborhelp";
  document.querySelector("#dialog-management-note").textContent = isServiceConnectManaged
    ? "ServiceConnect manages this event. Shared signup and capacity tracking are not available yet."
    : "The organization manages registration and availability. ServiceConnect does not track remaining spots for this listing.";
  organizationSignupFlow.hidden = isServiceConnectManaged;
  managedSignupNote.hidden = !isServiceConnectManaged;
  document.querySelector("#dialog-time").textContent =
    `${Number.isFinite(opportunity.hours)
      ? `${opportunity.hours} planned ${opportunity.hours === 1 ? "hour" : "hours"}`
      : "Time not specified"} · ${opportunity.commitment}`;
  document.querySelector("#dialog-location").textContent = opportunity.location;
  document.querySelector("#dialog-ages").textContent = opportunity.ageRequirements;
  document.querySelector("#dialog-description").textContent = opportunity.description;
  document.querySelector("#dialog-details").textContent = opportunity.details;
  dialogDateInput.min = localDateString(new Date());
  dialogDateInput.value = plannedShifts.get(id) || "";

  const websiteLink = document.querySelector("#dialog-website");
  if (opportunity.website && isSafeWebsite(opportunity.website)) {
    websiteLink.href = opportunity.website;
    websiteLink.hidden = false;
  } else {
    websiteLink.removeAttribute("href");
    websiteLink.hidden = true;
  }

  updateDialogSignupButton();
  opportunityDialog.showModal();
}

function toggleShift(id) {
  const opportunity = findOpportunity(id);
  if (!opportunity) {
    setAppStatus("That opportunity is no longer available.", true);
    return;
  }

  const wasPlanned = plannedShifts.has(id);
  if (wasPlanned) {
    plannedShifts.delete(id);
  } else {
    if (!officialWebsiteOpened || !dialogSignupConfirmation.checked) {
      setAppStatus("Open the organization's official website, complete its signup process, then confirm here before adding this opportunity.", true);
      return;
    }
    const date = dialogDateInput.value;
    if (date && date < localDateString(new Date())) {
      setAppStatus("Choose today or a future date for your reminder.", true);
      dialogDateInput.focus();
      return;
    }
    if (date && Array.isArray(opportunity.availableDates) && !opportunity.availableDates.includes(date)) {
      setAppStatus("Choose one of the organization's available shift dates.", true);
      dialogDateInput.focus();
      return;
    }
    plannedShifts.set(id, date);
  }

  saveState(wasPlanned
    ? `${opportunity.title} was removed from My Shifts.`
    : `${opportunity.title} was added to My Shifts${dialogDateInput.value ? ` for ${formatDate(dialogDateInput.value)}` : ""}.`);
  renderAll();

  if (openOpportunityId === id && opportunityDialog.open) {
    updateDialogSignupButton();
  }
}

function removeShift(id) {
  const opportunity = findOpportunity(id);
  if (!opportunity || !plannedShifts.has(id)) return;
  plannedShifts.delete(id);
  saveState(`${opportunity.title} was removed from My Shifts.`);
  renderAll();
  if (openOpportunityId === id && opportunityDialog.open) {
    updateDialogSignupButton();
  }
}

function updatePlannedDate() {
  const opportunity = findOpportunity(openOpportunityId);
  const date = dialogDateInput.value;
  if (!opportunity || !plannedShifts.has(openOpportunityId)) return;
  if (!officialWebsiteOpened || !dialogSignupConfirmation.checked) {
    setAppStatus("Open the organization's official website and confirm your signup before updating this plan.", true);
    return;
  }
  if (!date) {
    setAppStatus("Choose a date before saving your calendar reminder.", true);
    dialogDateInput.focus();
    return;
  }
  if (date < localDateString(new Date())) {
    setAppStatus("Choose today or a future date for your reminder.", true);
    dialogDateInput.focus();
    return;
  }
  if (Array.isArray(opportunity.availableDates) && !opportunity.availableDates.includes(date)) {
    setAppStatus("Choose one of the organization's available shift dates.", true);
    dialogDateInput.focus();
    return;
  }

  plannedShifts.set(openOpportunityId, date);
  saveState(`${opportunity.title} reminder saved for ${formatDate(date)}.`);
  renderAll();
}

document.querySelectorAll("[data-view-target]").forEach((button) => {
  button.addEventListener("click", () => switchView(button.dataset.viewTarget));
});

mobileMenuToggle.addEventListener("click", () => {
  setMobileMenuOpen(mobileMenuToggle.getAttribute("aria-expanded") !== "true");
});

sidebarMobileClose.addEventListener("click", () => setMobileMenuOpen(false));
sidebarScrim.addEventListener("click", () => setMobileMenuOpen(false));

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setMobileMenuOpen(false);
});

window.addEventListener("resize", () => {
  if (!window.matchMedia("(max-width: 768px)").matches) setMobileMenuOpen(false);
});

mapCategoryFilter.addEventListener("change", () => {
  selectedMapCategory = mapCategoryFilter.value;
  mapFocusOpportunityId = "";
  mapPopupOpportunityId = "";
  renderMapLocations();
});

mapViewDetailsButton.addEventListener("click", () => {
  if (selectedMapOpportunityId) {
    openOpportunityDetails(selectedMapOpportunityId);
  }
});

searchInput.addEventListener("input", renderDiscover);

categoryFilters.addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;

  selectedCategory = button.dataset.category;
  categoryFilters.querySelectorAll("[data-category]").forEach((filterButton) => {
    const isSelected = filterButton === button;
    filterButton.classList.toggle("is-selected", isSelected);
    filterButton.setAttribute("aria-pressed", String(isSelected));
  });
  renderDiscover();
});

zipForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const zip = visitorZipInput.value.trim();
  if (!zipCenters[zip]) {
    visitorZip = "";
    zipStatus.textContent = "Use a supported Houston-area ZIP code: 77449, 77450, 77493, or 77494.";
    clearZipButton.hidden = true;
    renderDiscover();
    return;
  }

  visitorZip = zip;
  zipStatus.textContent = `Sorted by approximate distance from ${zip}.`;
  clearZipButton.hidden = false;
  renderDiscover();
});

clearZipButton.addEventListener("click", () => {
  visitorZipInput.value = "";
  visitorZip = "";
  zipStatus.textContent = "ZIP filter cleared.";
  clearZipButton.hidden = true;
  renderDiscover();
});

authForm.addEventListener("submit", (event) => {
  event.preventDefault();
  requestEmailSignInLink();
});

authGoogleButton.addEventListener("click", requestGoogleSignIn);
accountSignInButton.addEventListener("click", openAuthDialog);
authRequiredSignInButton.addEventListener("click", openAuthDialog);

authGuestButton.addEventListener("click", () => {
  rememberAuthWelcomeDismissal();
  authDialog.close();
});

authDialogClose.addEventListener("click", () => {
  rememberAuthWelcomeDismissal();
  authDialog.close();
});

authDialog.addEventListener("cancel", rememberAuthWelcomeDismissal);
authDialog.addEventListener("click", (event) => {
  if (event.target === authDialog) {
    rememberAuthWelcomeDismissal();
    authDialog.close();
  }
});

authSignOutButton.addEventListener("click", async () => {
  if (!supabaseClient) return;
  try {
    const { error } = await supabaseClient.auth.signOut();
    if (error) throw error;
    rememberAuthWelcomeDismissal();
    updateAuthUI(null);
  } catch (error) {
    console.error("Supabase sign-out failed:", error);
    setAppStatus("We couldn't sign you out. Please try again.", true);
  }
});

postForm.querySelector('button[type="submit"]').addEventListener("click", (event) => {
  if (currentUser) return;
  event.preventDefault();
  authRequiredNote.hidden = false;
  if (!authRequiredSignInButton.hidden) authRequiredSignInButton.focus();
});

postForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!hasWebOrigin()) {
    setSubmissionStatus(authOriginMessage, true);
    return;
  }
  if (!currentUser) {
    authRequiredNote.hidden = false;
    if (!authRequiredSignInButton.hidden) authRequiredSignInButton.focus();
    return;
  }

  const values = new FormData(postForm);
  const website = String(values.get("website") || "").trim();

  if (!isSafeWebsite(website)) {
    setSubmissionStatus("Use a website link that starts with http:// or https://.", true);
    return;
  }

  const title = String(values.get("title")).trim();
  const organization = String(values.get("organization")).trim();
  const category = String(values.get("category"));
  const hours = Number(values.get("hours"));
  const zip = String(values.get("zip") || "").trim();
  const eventDate = String(values.get("eventDate") || "").trim();

  if (zip && !zipCenters[zip]) {
    setSubmissionStatus("Use a supported Houston-area ZIP code: 77449, 77450, 77493, or 77494.", true);
    return;
  }

  const opportunity = {
    id: `community-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    signupMode: "organization",
    title,
    organization,
    organizationType: String(values.get("organizationType")),
    category,
    categoryLabel: categoryLabels[category],
    hours,
    commitment: `About ${hours} ${hours === 1 ? "hour" : "hours"} · confirm with organizer`,
    location: String(values.get("location")).trim(),
    zip,
    ageRequirements: String(values.get("ageRequirements")).trim(),
    description: String(values.get("description")).trim(),
    details: String(values.get("details")).trim(),
    website
  };

  if (!isValidSavedOpportunity(opportunity)) {
    setSubmissionStatus("Please complete each required field with valid information.", true);
    return;
  }

  const submitButton = postForm.querySelector('button[type="submit"]');
  submitButton.disabled = true;
  setSubmissionStatus("Sending your opportunity…", false);
  try {
    if (!supabaseClient) {
      throw new Error("Submissions are temporarily unavailable. Please try again shortly.");
    }
    const { error } = await supabaseClient
      .from("Oppurtunities")
      .insert({
        title: opportunity.title,
        organization: opportunity.organization,
        organization_type: opportunity.organizationType,
        category: opportunity.category,
        hours: opportunity.hours,
        event_date: eventDate || null,
        commitment: opportunity.commitment,
        location: opportunity.location,
        zip: opportunity.zip,
        age_requirements: opportunity.ageRequirements,
        description: opportunity.description,
        details: opportunity.details,
        website: opportunity.website,
        is_approoved: false
      });
    if (error) throw error;

    pendingOpportunities.push(opportunity);
    saveState(`${title} was submitted for review.`);
    setSubmissionStatus("Thanks! Your opportunity was submitted for review. If approved, it will appear on Discover.", false);
    postForm.reset();
    searchInput.value = "";
    selectedCategory = "all";
    categoryFilters.querySelectorAll("[data-category]").forEach((filterButton) => {
      const isSelected = filterButton.dataset.category === "all";
      filterButton.classList.toggle("is-selected", isSelected);
      filterButton.setAttribute("aria-pressed", String(isSelected));
    });
    renderAll();
    switchView("post");
  } catch (error) {
    console.error("Could not submit opportunity to Supabase:", error);
    setSubmissionStatus("We couldn't submit your opportunity. Please try again later.", true);
  } finally {
    submitButton.disabled = false;
  }
});

dialogSignupButton.addEventListener("click", () => {
  if (openOpportunityId) {
    toggleShift(openOpportunityId);
  }
});

document.querySelector("#dialog-website").addEventListener("click", () => {
  officialWebsiteOpened = true;
  dialogSignupConfirmation.disabled = false;
  signupStepNote.textContent = "After completing registration on the organization's website, check the confirmation below.";
  updateDialogSignupButton();
});

dialogSignupConfirmation.addEventListener("change", updateDialogSignupButton);

dialogUpdateDateButton.addEventListener("click", updatePlannedDate);

document.querySelector("#calendar-previous").addEventListener("click", () => {
  calendarMonth = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() - 1, 1);
  renderCalendar();
});

document.querySelector("#calendar-next").addEventListener("click", () => {
  calendarMonth = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() + 1, 1);
  renderCalendar();
});

document.querySelector("#dialog-close").addEventListener("click", () => {
  opportunityDialog.close();
});

volunteerAiToggle.addEventListener("click", () => {
  volunteerAiPanel.hidden = false;
  volunteerAiToggle.setAttribute("aria-expanded", "true");
  volunteerAiAge.focus();
});

homeAiHelperButton.addEventListener("click", () => volunteerAiToggle.click());

volunteerAiClose.addEventListener("click", () => {
  volunteerAiPanel.hidden = true;
  volunteerAiToggle.setAttribute("aria-expanded", "false");
  volunteerAiToggle.focus();
});

volunteerAiResize.addEventListener("click", () => {
  setVolunteerAiExpanded(!volunteerAiPanel.classList.contains("is-expanded"));
});

volunteerAiNewSearch.addEventListener("click", () => {
  volunteerAiResponse.replaceChildren();
  volunteerAiMessage.value = "";
  volunteerAiSummary.hidden = true;
  volunteerAiSummaryText.textContent = "";
  volunteerAiPanel.classList.remove("has-results");
  setVolunteerAiStatus("", false);
  setVolunteerAiExpanded(false);
  volunteerAiMessage.focus();
});

volunteerAiForm.addEventListener("submit", requestVolunteerAiHelp);

opportunityDialog.addEventListener("click", (event) => {
  if (event.target === opportunityDialog) {
    opportunityDialog.close();
  }
});

async function initializeApp() {
  try {
    if (!window.supabase || typeof window.supabase.createClient !== "function") {
      throw new Error("The Supabase browser library could not be loaded.");
    }
    supabaseClient = window.supabase.createClient(
      "https://vnrzppweralcskcmaxcp.supabase.co",
      "sb_publishable_Ywmfawgs3qdjXdZyUUdhtg_axiZlVQF"
    );
    supabaseClient.auth.onAuthStateChange((_event, session) => {
      updateAuthUI(session?.user ?? null);
    });
  } catch (error) {
    console.error("Could not initialize Supabase:", error);
    setAuthStatus("Sign-in is unavailable right now. Please try again later.", true);
    setAppStatus("The site couldn't start its services. Please refresh and try again.", true);
    loadSavedState();
    renderAll();
    initializeBrandImages();
    if (hasWebOrigin() && !hasDismissedAuthWelcome()) openAuthDialog();
    return;
  }

  try {
    const { data: authData, error: authError } = await supabaseClient.auth.getSession();
    if (authError) throw authError;
    updateAuthUI(authData.session?.user ?? null);
  } catch (error) {
    console.error("Could not restore Supabase session:", error);
    updateAuthUI(null);
    setAuthStatus("Your sign-in session couldn't be restored. Please sign in again.", true);
  }

  if (!currentUser && hasWebOrigin() && !hasDismissedAuthWelcome()) {
    openAuthDialog();
  }

  if (!hasWebOrigin()) {
    setAuthStatus(authOriginMessage, true);
  }

  try {
    const [communityResult, bigNameResult] = await Promise.all([
      supabaseClient
        .from("Oppurtunities")
        .select("*")
        .eq("is_approoved", true)
        .order("title", { ascending: true }),
      supabaseClient
        .from("big_name_opps")
        .select("*")
        .eq("approved", true)
        .order("organization", { ascending: true })
    ]);
    if (communityResult.error) throw communityResult.error;
    if (bigNameResult.error) throw bigNameResult.error;
    if (!Array.isArray(communityResult.data) || !Array.isArray(bigNameResult.data)) {
      throw new Error("Supabase returned an invalid opportunities response.");
    }

    const communityOpportunities = communityResult.data.map((row) => {
      const category = row.category == null ? "" : String(row.category);
      const eventDate = row.event_date ?? row.eventDate;
      const rawHours = row.hours;
      const parsedHours = rawHours == null || rawHours === "" ? null : Number(rawHours);
      const opportunity = {
        id: row.id == null ? "" : String(row.id),
        source: "opportunities",
        signupMode: row.signup_mode ?? row.signupMode ?? "organization",
        title: row.title ?? "",
        organization: row.organization ?? "Community listing",
        organizationType: row.organization_type ?? row.organizationType ?? "",
        category,
        categoryLabel: row.category_label ?? row.categoryLabel ?? categoryLabels[category] ?? category,
        hours: Number.isFinite(parsedHours) ? parsedHours : null,
        commitment: row.commitment ?? (eventDate ? `Event date: ${eventDate}` : "Date to be announced"),
        location: row.location ?? "Location not provided",
        zip: row.zip == null ? "" : String(row.zip),
        latitude: row.latitude == null ? null : Number(row.latitude),
        longitude: row.longitude == null ? null : Number(row.longitude),
        ageRequirements: row.age_requirements ?? row.ageRequirements ?? "",
        description: row.description ?? "",
        details: row.details ?? row.description ?? "",
        website: row.website ?? ""
      };
      if (
        typeof opportunity.id !== "string"
        || !opportunity.id
        || typeof opportunity.title !== "string"
        || !opportunity.title
        || !opportunity.category
      ) {
        throw new Error(`Supabase opportunity "${row.id ?? "unknown"}" has missing or invalid fields.`);
      }
      return opportunity;
    });
    const bigNameOpportunities = bigNameResult.data.map((row) => {
      const cause = typeof row.cause === "string" && row.cause.trim()
        ? row.cause.trim()
        : "Community";
      const organization = typeof row.organization === "string"
        ? row.organization.trim()
        : "";
      if (row.id == null || !String(row.id) || !organization) {
        throw new Error(`Supabase big-name opportunity "${row.id ?? "unknown"}" has missing or invalid fields.`);
      }

      return {
        id: `big_name_opps:${String(row.id)}`,
        source: "big_name_opps",
        signupMode: "organization",
        title: organization,
        organization,
        organizationType: "nonprofit",
        category: getBigNameCategory(cause),
        categoryLabel: cause,
        hours: null,
        commitment: "Check the official website for current daily shifts.",
        location: row.location || "Location not provided",
        zip: row.zip_code == null ? "" : String(row.zip_code),
        latitude: null,
        longitude: null,
        ageRequirements: row.age_requirements ?? "",
        description: row.what_they_usually_do ?? "",
        details: "",
        website: row.website ?? ""
      };
    });
    opportunities = [...communityOpportunities, ...bigNameOpportunities];
  } catch (error) {
    console.error("Could not load Supabase opportunities from both tables:", error);
    setAppStatus("Opportunities couldn't be loaded. Please refresh and try again.", true);
  }

  loadSavedState();
  renderAll();
  initializeBrandImages();
  resolveMissingMapCoordinates();
}

initializeTheme();
initializeHomeContent();
initializeApp();

function getGoalKey(){const u=(window.currentUserEmail||'guest');return 'serviceGoalTarget_'+u;}function getGoalTarget(){return parseFloat(localStorage.getItem(getGoalKey()))||25;}function setGoalTarget(v){localStorage.setItem(getGoalKey(),String(v));}function getCompletedHours(){let total=0;for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.startsWith('shiftLog_')){try{JSON.parse(localStorage.getItem(k)).forEach(x=>{if(x.completed)total+=x.hours||0;});}catch(e){}}}return total;}function renderServiceGoal(){const target=getGoalTarget();const completed=getCompletedHours();const pct=target?Math.min(100,(completed/target)*100):0;const el=document.getElementById('service-goal-progress-text');if(el)el.textContent=completed.toFixed(1)+' / '+target+' hrs ('+pct.toFixed(0)+'%)';const fill=document.getElementById('service-goal-fill');if(fill)fill.style.width=pct+'%';const upcoming=document.getElementById('service-goal-upcoming');if(upcoming)upcoming.textContent=plannedShifts.size+' upcoming saved shifts';const input=document.getElementById('service-goal-target');if(input)input.value=target;}document.addEventListener('DOMContentLoaded',()=>{renderServiceGoal();const input=document.getElementById('service-goal-target');if(input){input.addEventListener('change',()=>{setGoalTarget(parseFloat(input.value)||25);renderServiceGoal();});}document.querySelectorAll('.preset-pill').forEach(b=>{b.addEventListener('click',()=>{const h=parseFloat(b.dataset.hours);setGoalTarget(h);const inp=document.getElementById('service-goal-target');if(inp)inp.value=h;renderServiceGoal();});});});
