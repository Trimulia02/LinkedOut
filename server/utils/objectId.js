const { ObjectId } = require("mongodb");
const OBJECT_ID_REGEX = /^[0-9a-fA-F]{24}$/;

function toObjectId(value, fieldName = "id") {
  if (value instanceof ObjectId) {
    return value;
  }

  if (typeof value !== "string" || !OBJECT_ID_REGEX.test(value)) {
    throw new Error(`Invalid ${fieldName}`);
  }

  return new ObjectId(value);
}

module.exports = { toObjectId };
