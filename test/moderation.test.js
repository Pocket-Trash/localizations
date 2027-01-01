import assert from "node:assert/strict";
import test from "node:test";
import { enUS, esMX, formatTranslation } from "../dist/index.js";

function flatten(value, prefix = "") {
  return Object.fromEntries(
    Object.entries(value).flatMap(([key, entry]) =>
      typeof entry === "string"
        ? [[`${prefix}${key}`, entry]]
        : Object.entries(flatten(entry, `${prefix}${key}.`)),
    ),
  );
}

const english = flatten(enUS);
const spanish = flatten(esMX);
const placeholders = (text) => (text.match(/\{[a-zA-Z0-9_]+\}/g) ?? []).sort();

test("moderation and suggestion catalogs contain Spanish without relying on fallback", () => {
  const sections = [
    "web.catalog.actionsLabel",
    "web.catalog.visibilityLabel",
    "web.catalog.approvedCreatorNotice",
    "web.catalog.createdApproved",
    "web.catalog.createdPending",
    "web.admin.collectionReview.",
    "web.admin.productReview.",
    "web.admin.productChanges.",
    "web.admin.users.itemApproval.",
    "web.catalog.approval.",
    "web.catalog.suggestions.",
    "web.collections.moderation.",
    "web.collections.deletion.",
    "web.notifications.approval.",
    "web.notifications.productSuggestion.",
  ];
  for (const section of sections) {
    const keys = Object.keys(english).filter((key) => key.startsWith(section));
    assert.ok(keys.length > 0, section);
    for (const key of keys) {
      assert.ok(spanish[key]?.trim(), key);
      assert.deepEqual(
        placeholders(english[key]),
        placeholders(spanish[key]),
        key,
      );
    }
  }
});

test("owner notifications omit reason labels when a decision has no reason", () => {
  for (const locale of ["en-US", "es-MX"]) {
    for (const target of ["product", "collectionItem", "collection"]) {
      const prefix = `web.notifications.approval.${target}`;
      const approval = `${prefix}.approved.${target === "collection" ? "message" : "messageWithoutReason"}`;
      const messages = locale === "en-US" ? english : spanish;
      if (target !== "collection") {
        assert.equal(
          messages[`${prefix}.approved.message`].split("\n")[0],
          messages[approval],
        );
      }
      assert.equal(
        messages[`${prefix}.declined.messageWithReason`].split("\n")[0],
        messages[`${prefix}.declined.message`],
      );
      for (const key of [
        approval,
        `${prefix}.restored.message`,
        `${prefix}.declined.message`,
      ]) {
        const message = formatTranslation(key, { name: "Katla" }, locale);
        assert.ok(message.includes("Katla"));
        assert.doesNotMatch(message, /Reason:|Motivo:|\{reason\}/);
      }
      for (const suffix of [
        "declined.messageWithReason",
        "unapproved.message",
      ]) {
        const message = formatTranslation(
          `${prefix}.${suffix}`,
          { name: "Katla", reason: "Example" },
          locale,
        );
        assert.ok(message.includes("Katla") && message.includes("Example"));
        assert.doesNotMatch(message, /\{[a-zA-Z0-9_]+\}/);
      }
    }
  }
});

test("collection deletion variants format zero, one and many without ICU syntax", () => {
  for (const locale of ["en-US", "es-MX"]) {
    for (const stem of ["description", "confirmation", "submit", "stale"]) {
      const values = ["Zero", "One", "Many"].map((suffix) =>
        formatTranslation(
          `web.collections.deletion.${stem}${suffix}`,
          { name: "Katla", count: 7 },
          locale,
        ),
      );
      assert.equal(new Set(values).size, 3);
      for (const value of values) assert.doesNotMatch(value, /[{}]/);
      assert.ok(values[2].includes("7"));
    }
    for (const suffix of ["Zero", "One", "Many"]) {
      assert.ok(
        formatTranslation(
          `web.collections.deletion.stale${suffix}`,
          { name: "Katla", count: 7 },
          locale,
        ).includes("Katla"),
      );
    }
  }
});
