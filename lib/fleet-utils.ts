import {
  FLEET_ENTRIES,
  FLEET_FILTER_TABS,
  type FleetFilterTab,
  type FleetUnitEntry,
} from "./data/fleet";

export function filterFleetEntries(
  category: FleetFilterTab,
  entries: FleetUnitEntry[] = FLEET_ENTRIES
): FleetUnitEntry[] {
  if (category === "All Vehicles") {
    return entries;
  }
  return entries.filter((item) => item.filterCategories.includes(category));
}

export function getCategoryCounts(
  entries: FleetUnitEntry[] = FLEET_ENTRIES
): Record<FleetFilterTab, number> {
  const counts = FLEET_FILTER_TABS.reduce(
    (acc, tab) => {
      acc[tab.id] = 0;
      return acc;
    },
    {} as Record<FleetFilterTab, number>
  );

  counts["All Vehicles"] = entries.length;
  for (const item of entries) {
    for (const cat of item.filterCategories) {
      counts[cat] = (counts[cat] ?? 0) + 1;
    }
  }

  return counts;
}
