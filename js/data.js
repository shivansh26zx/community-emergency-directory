// Default emergency listings for first-time site load
const initialResources = [
  {
    id: 1,
    name: "Civil Hospital Trauma & Relief Wing",
    category: "Medical",
    contact: "0181-2223344",
    lat: 31.2530,
    lng: 75.7037,
    status: "Available",
    isVerified: true
  },
  {
    id: 2,
    name: "Govt High School Shelter Ground",
    category: "Shelter",
    contact: "9876543210",
    lat: 31.2580,
    lng: 75.7090,
    status: "Limited",
    isVerified: true
  },
  {
    id: 3,
    name: "Red Cross Emergency Food & Clean Water Camp",
    category: "Food & Water",
    contact: "1800-111-222",
    lat: 31.2490,
    lng: 75.6980,
    status: "Available",
    isVerified: false
  },
  {
    id: 4,
    name: "State Disaster Management Control Room",
    category: "Helpline",
    contact: "1070",
    lat: 31.2515,
    lng: 75.7010,
    status: "Available",
    isVerified: true
  }
];

// In-memory fallback if localStorage is unavailable (e.g. file:/// protocol security restrictions)
let inMemoryData = null;

function isStorageAvailable() {
  try {
    const test = "__storage_test__";
    window.localStorage.setItem(test, test);
    window.localStorage.removeItem(test);
    return true;
  } catch (e) {
    return false;
  }
}

// Initialize localStorage if keys do not already exist
function initializeData() {
  if (isStorageAvailable()) {
    try {
      if (!window.localStorage.getItem("emergencyResources")) {
        window.localStorage.setItem("emergencyResources", JSON.stringify(initialResources));
      }
    } catch (e) {
      console.warn("Storage init warning:", e);
    }
  } else if (!inMemoryData) {
    inMemoryData = JSON.parse(JSON.stringify(initialResources));
  }
}

// Retrieve resources array from browser storage safely
function getResources() {
  initializeData();
  if (isStorageAvailable()) {
    try {
      const stored = window.localStorage.getItem("emergencyResources");
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
      window.localStorage.setItem("emergencyResources", JSON.stringify(initialResources));
    } catch (e) {
      console.warn("Storage read warning:", e);
    }
  } else if (inMemoryData && Array.isArray(inMemoryData) && inMemoryData.length > 0) {
    return inMemoryData;
  }
  return JSON.parse(JSON.stringify(initialResources));
}

// Persist modified array back to localStorage
function saveResources(resourcesArray) {
  if (isStorageAvailable()) {
    try {
      window.localStorage.setItem("emergencyResources", JSON.stringify(resourcesArray));
    } catch (e) {
      console.warn("Storage save warning:", e);
    }
  }
  inMemoryData = JSON.parse(JSON.stringify(resourcesArray));
}

// Restore default initial data
function resetToDefaultData() {
  if (isStorageAvailable()) {
    try {
      window.localStorage.setItem("emergencyResources", JSON.stringify(initialResources));
    } catch (e) {
      console.warn("Storage reset warning:", e);
    }
  }
  inMemoryData = JSON.parse(JSON.stringify(initialResources));
}
