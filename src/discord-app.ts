const DISCORD_APP_ID_PATTERN = /^\d{17,20}$/

export const getDiscordAppIdIssues = (metadata: { discordAppId?: unknown }): string[] => {
  const { discordAppId } = metadata
  if (discordAppId === undefined) return []

  return typeof discordAppId === "string" && DISCORD_APP_ID_PATTERN.test(discordAppId)
    ? []
    : ["metadata.discordAppId must be a Discord application ID (a string of 17 to 20 digits)"]
}
