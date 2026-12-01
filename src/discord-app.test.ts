import { describe, expect, it } from "vitest";
import { getDiscordAppIdIssues } from "@/discord-app";

describe("presence Discord application", () => {
  it("accepts a missing id and a 17 to 20 digit string", () => {
    expect(getDiscordAppIdIssues({})).toEqual([]);
    expect(getDiscordAppIdIssues({ discordAppId: "1076862546658738236" })).toEqual([]);
  });

  it.each(["", "123", "1".repeat(21), "not-an-application", 1076862546658738, null])("rejects %j", (discordAppId) => {
    expect(getDiscordAppIdIssues({ discordAppId })).toEqual(["metadata.discordAppId must be a Discord application ID (a string of 17 to 20 digits)"]);
  });
});
