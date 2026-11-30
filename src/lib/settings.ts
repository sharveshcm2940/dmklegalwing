import { cache } from "react";
import { db } from "./db";
import { defaultSettings, type Settings, type SettingKey } from "./settings-defaults";

export const getSettings = cache(async (): Promise<Settings> => {
  const rows = await db.setting.findMany();
  const merged = structuredClone(defaultSettings) as Settings;
  for (const row of rows) {
    if (!(row.key in merged)) continue;
    try {
      const k = row.key as SettingKey;
      merged[k] = { ...(merged[k] as object), ...JSON.parse(row.value) } as never;
    } catch {
      /* ignore malformed row */
    }
  }
  return merged;
});

export async function saveSetting<K extends SettingKey>(key: K, value: Settings[K]) {
  await db.setting.upsert({
    where: { key },
    update: { value: JSON.stringify(value) },
    create: { key, value: JSON.stringify(value) },
  });
}
