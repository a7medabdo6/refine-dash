"use client";

import dataProviderSimpleRest from "@refinedev/simple-rest";
import { customersDataProvider } from "@/providers/customers-data-provider";
import { sellersDataProvider } from "@/providers/sellers-data-provider";
import { streamersDataProvider } from "@/providers/streamers-data-provider";
import type { DataProvider } from "@refinedev/core";

const API_URL = "https://api.fake-rest.refine.dev";

const simpleRestProvider = dataProviderSimpleRest(API_URL);

// Combined data provider that routes to the correct provider based on resource
export const dataProvider: DataProvider = {
  getList: async (params) => {
    if (params.resource === "customers") {
      return customersDataProvider.getList(params);
    }
    if (params.resource === "sellers") {
      return sellersDataProvider.getList(params);
    }
    if (params.resource === "streamers") {
      return streamersDataProvider.getList(params);
    }
    return simpleRestProvider.getList(params);
  },
  getOne: async (params) => {
    if (params.resource === "customers") {
      return customersDataProvider.getOne(params);
    }
    if (params.resource === "sellers") {
      return sellersDataProvider.getOne(params);
    }
    if (params.resource === "streamers") {
      return streamersDataProvider.getOne(params);
    }
    return simpleRestProvider.getOne(params);
  },
  create: async (params) => {
    if (params.resource === "customers") {
      return customersDataProvider.create(params);
    }
    if (params.resource === "sellers") {
      return sellersDataProvider.create(params);
    }
    if (params.resource === "streamers") {
      return streamersDataProvider.create(params);
    }
    return simpleRestProvider.create(params);
  },
  update: async (params) => {
    if (params.resource === "customers") {
      return customersDataProvider.update(params);
    }
    if (params.resource === "sellers") {
      return sellersDataProvider.update(params);
    }
    if (params.resource === "streamers") {
      return streamersDataProvider.update(params);
    }
    return simpleRestProvider.update(params);
  },
  deleteOne: async (params) => {
    if (params.resource === "customers") {
      return customersDataProvider.deleteOne(params);
    }
    if (params.resource === "sellers") {
      return sellersDataProvider.deleteOne(params);
    }
    if (params.resource === "streamers") {
      return streamersDataProvider.deleteOne(params);
    }
    return simpleRestProvider.deleteOne(params);
  },
  getApiUrl: () => API_URL,
  custom: async (params) => {
    if (params.url?.startsWith("/customers") || params.url === "/languages" || params.url === "/countries") {
      return customersDataProvider.custom?.(params) ?? { data: [] };
    }
    return simpleRestProvider.custom?.(params) ?? { data: [] };
  },
};
