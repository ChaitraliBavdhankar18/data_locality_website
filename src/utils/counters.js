
async function sendStatistics(action, rating) {
  try {
    const response = await fetch("/api/stats", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ action, rating })
    });

    if (!response.ok) {
      throw new Error("Could not save statistics");
    }

    return true;
  } catch (error) {
    console.error("Statistics error:", error);
    return false;
  }
}

// Record one visit per browser tab session
export async function recordVisit() {
  try {
    if (sessionStorage.getItem("dl_visit_recorded")) {
      return;
    }

    const saved = await sendStatistics("visitor");

    if (saved) {
      sessionStorage.setItem("dl_visit_recorded", "true");
    }
  } catch (error) {
    console.error("Could not record visit:", error);
  }
}

// Record a like
export function recordLike() {
  return sendStatistics("like");
}

// Record a successful share
export function recordShare() {
  return sendStatistics("share");
}

// Save a star rating
export function recordRating(rating) {
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    return Promise.resolve(false);
  }

  return sendStatistics("rating", rating);
}
