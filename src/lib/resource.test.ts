/**
 * resource.test.ts
 *
 * Tests for resource.ts.
 *
 * Author: Carter Watabe & Adrien Tabor
 * Date Created: 11/30/26
 */
import { validateResourceFields } from "./resource";

it("requires a field to be either title or fileUrl", () => {
  expect(validateResourceFields({ apple: "a" }, false)).toHaveProperty("error");
});

it("requires a non-empty string after trimming", () => {
  const testResult = validateResourceFields({ title: " " }, false);
  expect(testResult).toHaveProperty("error");
});

it("requires both fields when requireAll is true", () => {
  expect(validateResourceFields({ title: "a" }, true)).toHaveProperty("error");
  expect(validateResourceFields({ fileUrl: "u" }, true)).toHaveProperty(
    "error",
  );
});

it("accepts a valid body with one field", () => {
  const result = validateResourceFields({ title: "New" }, false);
  expect(result).toEqual({ data: { title: "New" } });
});

it("accepts a valid POST body", () => {
  const result = validateResourceFields(
    { title: "test title", fileUrl: "test url" },
    true,
  );
  expect(result).toEqual({
    data: { title: "test title", fileUrl: "test url" },
  });
});

it("accepts a valid PATCH body", () => {
  const result = validateResourceFields({ title: "test title" }, false);
  expect(result).toEqual({ data: { title: "test title" } });
});

it("rejects a null body", () => {
  const result = validateResourceFields(null, true);
  expect(result).toHaveProperty("error");
});

it("rejects a string body", () => {
  const result = validateResourceFields("title", true);
  expect(result).toHaveProperty("error");
});

it("rejects an array body", () => {
  const result = validateResourceFields([], true);
  expect(result).toHaveProperty("error");
});
