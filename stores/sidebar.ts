import type { MapPoint } from "~~/server/types";
import type { RouteLocationRaw } from "vue-router";

import { defineStore } from "pinia";

export type SideBarItem = {
  label: string;
  icon: string;
  id: string;
  path?: string;
  to?: RouteLocationRaw;
  mapPoint?: MapPoint | null;
};

export type TopSideBarItems = {
  label: string;
  icon: string;
  id: string;
  path?: string;
  to?: RouteLocationRaw;
};

export const useSideBarStore = defineStore("sideBarItems", () => {
  const sideBarItems = ref<SideBarItem[]>([]);
  const topSideBarItems = ref<TopSideBarItems[]>([]);
  const isLoading = ref(false);

  return { sideBarItems, isLoading, topSideBarItems };
});
