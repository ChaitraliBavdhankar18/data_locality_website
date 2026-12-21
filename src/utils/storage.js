export const STORAGE_KEYS = {
  visitors: "dl_visitors",
  likes: "dl_likes",
  shares: "dl_shares",
  ratings: "dl_ratings"
};

export function getNumber(key) {
  try {
    return Number(localStorage.getItem(key) || 0);
  } catch {
    return 0;
  }
}

export function incrementNumber(key) {
  const updatedValue = getNumber(key) + 1;

  try {
    localStorage.setItem(key, String(updatedValue));
    window.dispatchEvent(new Event("dl-stats-updated"));
  } catch (error) {
    console.error("Could not save statistics:", error);
  }

  return updatedValue;
}

export function getRatings() {
  try {
    return JSON.parse(
      localStorage.getItem(STORAGE_KEYS.ratings) || "[]"
    );
  } catch {
    return [];
  }
}

export function saveRating(rating) {
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    return false;
  }

  try {
    const ratings = getRatings();
    ratings.push(rating);

    localStorage.setItem(
      STORAGE_KEYS.ratings,
      JSON.stringify(ratings)
    );

    window.dispatchEvent(new Event("dl-stats-updated"));
    return true;
  } catch {
    return false;
  }
}