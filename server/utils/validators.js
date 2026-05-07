const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function sanitizeString(value) {
  return typeof value === "string" ? value.trim() : "";
}

function requireString(value, message) {
  const normalized = sanitizeString(value);
  if (!normalized) {
    throw new Error(message);
  }
  return normalized;
}

function requireFields(values, message = "All field must be filled") {
  const normalized = values.map((value) =>
    typeof value === "string" ? value.trim() : value,
  );
  if (
    normalized.some(
      (value) => value === undefined || value === null || value === "",
    )
  ) {
    throw new Error(message);
  }
  return normalized;
}

function sanitizeStringArray(values) {
  if (!Array.isArray(values)) {
    return [];
  }
  return values.map(sanitizeString).filter(Boolean);
}

function isValidEmail(email) {
  return EMAIL_REGEX.test(email);
}

module.exports = {
  isValidEmail,
  requireFields,
  requireString,
  sanitizeString,
  sanitizeStringArray,
};
