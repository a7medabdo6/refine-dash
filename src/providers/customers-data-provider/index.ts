"use client";

import type { DataProvider } from "@refinedev/core";

// Types
export type CustomerAddress = {
  id: string;
  firstName: string;
  lastName: string;
  company?: string;
  address1: string;
  address2?: string;
  city: string;
  province?: string;
  provinceCode?: string;
  country: string;
  countryCode: string;
  zip?: string;
  phone?: string;
  isDefault: boolean;
};

export type Customer = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  phoneCountryCode?: string;
  language: string;
  acceptsMarketing: boolean;
  acceptsSmsMarketing: boolean;
  notes?: string;
  tags: string[];
  addresses: CustomerAddress[];
  defaultAddress?: CustomerAddress;
  taxExempt: boolean;
  taxExemptions: string[];
  ordersCount: number;
  totalSpent: string;
  currency: string;
  createdAt: string;
  updatedAt: string;
  state: "enabled" | "disabled" | "invited" | "declined";
};

// Mock Data
let mockCustomers: Customer[] = [
  {
    id: "1",
    firstName: "Ahmed",
    lastName: "Mohamed",
    email: "ahmed.mohamed@example.com",
    phone: "+201234567890",
    phoneCountryCode: "EG",
    language: "en",
    acceptsMarketing: true,
    acceptsSmsMarketing: false,
    notes: "VIP customer, always provide priority support",
    tags: ["VIP", "Wholesale"],
    addresses: [
      {
        id: "addr-1",
        firstName: "Ahmed",
        lastName: "Mohamed",
        company: "Tech Solutions Ltd",
        address1: "123 Tahrir Square",
        address2: "Floor 5",
        city: "Cairo",
        province: "Cairo",
        provinceCode: "C",
        country: "Egypt",
        countryCode: "EG",
        zip: "11511",
        phone: "+201234567890",
        isDefault: true,
      },
    ],
    defaultAddress: {
      id: "addr-1",
      firstName: "Ahmed",
      lastName: "Mohamed",
      company: "Tech Solutions Ltd",
      address1: "123 Tahrir Square",
      address2: "Floor 5",
      city: "Cairo",
      province: "Cairo",
      provinceCode: "C",
      country: "Egypt",
      countryCode: "EG",
      zip: "11511",
      phone: "+201234567890",
      isDefault: true,
    },
    taxExempt: false,
    taxExemptions: [],
    ordersCount: 15,
    totalSpent: "12,500.00",
    currency: "EGP",
    createdAt: "2024-01-15T10:30:00Z",
    updatedAt: "2024-12-28T14:20:00Z",
    state: "enabled",
  },
  {
    id: "2",
    firstName: "Sara",
    lastName: "Ali",
    email: "sara.ali@example.com",
    phone: "+201098765432",
    phoneCountryCode: "EG",
    language: "ar",
    acceptsMarketing: false,
    acceptsSmsMarketing: true,
    notes: "",
    tags: ["New Customer"],
    addresses: [],
    taxExempt: false,
    taxExemptions: [],
    ordersCount: 2,
    totalSpent: "850.00",
    currency: "EGP",
    createdAt: "2024-11-20T08:15:00Z",
    updatedAt: "2024-12-25T09:45:00Z",
    state: "enabled",
  },
  {
    id: "3",
    firstName: "Mohamed",
    lastName: "Hassan",
    email: "mohamed.hassan@example.com",
    phone: "+201555666777",
    phoneCountryCode: "EG",
    language: "en",
    acceptsMarketing: true,
    acceptsSmsMarketing: true,
    notes: "Prefers afternoon delivery",
    tags: ["Retail", "Frequent Buyer"],
    addresses: [
      {
        id: "addr-2",
        firstName: "Mohamed",
        lastName: "Hassan",
        address1: "456 Nile Street",
        city: "Alexandria",
        province: "Alexandria",
        provinceCode: "ALX",
        country: "Egypt",
        countryCode: "EG",
        zip: "21500",
        phone: "+201555666777",
        isDefault: true,
      },
    ],
    defaultAddress: {
      id: "addr-2",
      firstName: "Mohamed",
      lastName: "Hassan",
      address1: "456 Nile Street",
      city: "Alexandria",
      province: "Alexandria",
      provinceCode: "ALX",
      country: "Egypt",
      countryCode: "EG",
      zip: "21500",
      phone: "+201555666777",
      isDefault: true,
    },
    taxExempt: true,
    taxExemptions: ["CA_STATUS_CARD_EXEMPTION"],
    ordersCount: 28,
    totalSpent: "45,200.00",
    currency: "EGP",
    createdAt: "2023-06-10T12:00:00Z",
    updatedAt: "2024-12-29T16:30:00Z",
    state: "enabled",
  },
  {
    id: "4",
    firstName: "Fatima",
    lastName: "Ibrahim",
    email: "fatima.ibrahim@example.com",
    language: "ar",
    acceptsMarketing: false,
    acceptsSmsMarketing: false,
    tags: [],
    addresses: [],
    taxExempt: false,
    taxExemptions: [],
    ordersCount: 0,
    totalSpent: "0.00",
    currency: "EGP",
    createdAt: "2024-12-01T09:00:00Z",
    updatedAt: "2024-12-01T09:00:00Z",
    state: "invited",
  },
  {
    id: "5",
    firstName: "Omar",
    lastName: "Youssef",
    email: "omar.youssef@example.com",
    phone: "+201122334455",
    phoneCountryCode: "EG",
    language: "en",
    acceptsMarketing: true,
    acceptsSmsMarketing: false,
    notes: "Corporate account - Net 30 terms",
    tags: ["Corporate", "Net 30"],
    addresses: [
      {
        id: "addr-3",
        firstName: "Omar",
        lastName: "Youssef",
        company: "Youssef Enterprises",
        address1: "789 Business Park",
        address2: "Building A",
        city: "Giza",
        province: "Giza",
        provinceCode: "GZ",
        country: "Egypt",
        countryCode: "EG",
        zip: "12345",
        phone: "+201122334455",
        isDefault: true,
      },
    ],
    defaultAddress: {
      id: "addr-3",
      firstName: "Omar",
      lastName: "Youssef",
      company: "Youssef Enterprises",
      address1: "789 Business Park",
      address2: "Building A",
      city: "Giza",
      province: "Giza",
      provinceCode: "GZ",
      country: "Egypt",
      countryCode: "EG",
      zip: "12345",
      phone: "+201122334455",
      isDefault: true,
    },
    taxExempt: true,
    taxExemptions: ["CA_BC_RESELLER_EXEMPTION"],
    ordersCount: 52,
    totalSpent: "156,800.00",
    currency: "EGP",
    createdAt: "2022-03-15T14:30:00Z",
    updatedAt: "2024-12-30T11:00:00Z",
    state: "enabled",
  },
];

// Languages data
export const languages = [
  { code: "en", name: "English" },
  { code: "ar", name: "Arabic" },
  { code: "fr", name: "French" },
  { code: "de", name: "German" },
  { code: "es", name: "Spanish" },
];

// Countries data
export const countries = [
  {
    code: "EG",
    name: "Egypt",
    phoneCode: "+20",
    flag: "🇪🇬",
    provinces: [
      { code: "C", name: "Cairo" },
      { code: "ALX", name: "Alexandria" },
      { code: "GZ", name: "Giza" },
      { code: "ASN", name: "Aswan" },
      { code: "AST", name: "Asyut" },
      { code: "BH", name: "Beheira" },
      { code: "BNS", name: "Beni Suef" },
      { code: "DK", name: "Dakahlia" },
      { code: "DT", name: "Damietta" },
      { code: "FYM", name: "Faiyum" },
      { code: "GH", name: "Gharbia" },
      { code: "IS", name: "Ismailia" },
      { code: "KFS", name: "Kafr el-Sheikh" },
      { code: "LX", name: "Luxor" },
      { code: "MT", name: "Matruh" },
      { code: "MN", name: "Minya" },
      { code: "MNF", name: "Monufia" },
      { code: "WAD", name: "New Valley" },
      { code: "SIN", name: "North Sinai" },
      { code: "PTS", name: "Port Said" },
      { code: "KB", name: "Qalyubia" },
      { code: "KN", name: "Qena" },
      { code: "BA", name: "Red Sea" },
      { code: "SHR", name: "Sharqia" },
      { code: "SHG", name: "Sohag" },
      { code: "JS", name: "South Sinai" },
      { code: "SUZ", name: "Suez" },
    ],
  },
  {
    code: "US",
    name: "United States",
    phoneCode: "+1",
    flag: "🇺🇸",
    provinces: [
      { code: "AL", name: "Alabama" },
      { code: "CA", name: "California" },
      { code: "FL", name: "Florida" },
      { code: "NY", name: "New York" },
      { code: "TX", name: "Texas" },
    ],
  },
  {
    code: "SA",
    name: "Saudi Arabia",
    phoneCode: "+966",
    flag: "🇸🇦",
    provinces: [
      { code: "RY", name: "Riyadh" },
      { code: "MK", name: "Makkah" },
      { code: "MD", name: "Madinah" },
      { code: "EP", name: "Eastern Province" },
    ],
  },
  {
    code: "AE",
    name: "United Arab Emirates",
    phoneCode: "+971",
    flag: "🇦🇪",
    provinces: [
      { code: "AZ", name: "Abu Dhabi" },
      { code: "DU", name: "Dubai" },
      { code: "SH", name: "Sharjah" },
      { code: "AJ", name: "Ajman" },
    ],
  },
];

// Helper to generate unique ID
const generateId = () => Math.random().toString(36).substring(2, 9);

// Custom data provider for customers
export const customersDataProvider: DataProvider = {
  getList: async ({ resource, pagination, filters, sorters }) => {
    await new Promise((resolve) => setTimeout(resolve, 300)); // Simulate network delay

    let data = [...mockCustomers];

    // Apply filters
    if (filters && filters.length > 0) {
      filters.forEach((filter) => {
        if ("field" in filter && filter.field && filter.value !== undefined) {
          const field = filter.field as keyof Customer;
          const value = filter.value;

          if (field === "email" || field === "firstName" || field === "lastName") {
            data = data.filter((item) =>
              String(item[field]).toLowerCase().includes(String(value).toLowerCase())
            );
          } else if (field === "state") {
            data = data.filter((item) => item.state === value);
          }
        }
      });
    }

    // Apply sorting
    if (sorters && sorters.length > 0) {
      const sorter = sorters[0];
      data.sort((a, b) => {
        const aValue = a[sorter.field as keyof Customer];
        const bValue = b[sorter.field as keyof Customer];
        
        if (typeof aValue === "string" && typeof bValue === "string") {
          return sorter.order === "asc"
            ? aValue.localeCompare(bValue)
            : bValue.localeCompare(aValue);
        }
        return 0;
      });
    }

    // Apply pagination
    const current = pagination?.current || 1;
    const pageSize = pagination?.pageSize || 10;
    const start = (current - 1) * pageSize;
    const end = start + pageSize;
    const paginatedData = data.slice(start, end);

    return {
      data: paginatedData,
      total: data.length,
    };
  },

  getOne: async ({ resource, id }) => {
    await new Promise((resolve) => setTimeout(resolve, 200));

    const customer = mockCustomers.find((c) => c.id === String(id));
    if (!customer) {
      throw new Error(`Customer with id ${id} not found`);
    }

    return { data: customer };
  },

  create: async ({ resource, variables }) => {
    await new Promise((resolve) => setTimeout(resolve, 300));

    const newCustomer: Customer = {
      id: generateId(),
      firstName: (variables as any).firstName || "",
      lastName: (variables as any).lastName || "",
      email: (variables as any).email || "",
      phone: (variables as any).phone,
      phoneCountryCode: (variables as any).phoneCountryCode || "EG",
      language: (variables as any).language || "en",
      acceptsMarketing: (variables as any).acceptsMarketing || false,
      acceptsSmsMarketing: (variables as any).acceptsSmsMarketing || false,
      notes: (variables as any).notes || "",
      tags: (variables as any).tags || [],
      addresses: (variables as any).addresses || [],
      defaultAddress: (variables as any).defaultAddress,
      taxExempt: (variables as any).taxExempt || false,
      taxExemptions: (variables as any).taxExemptions || [],
      ordersCount: 0,
      totalSpent: "0.00",
      currency: "EGP",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      state: "enabled",
    };

    mockCustomers.push(newCustomer);

    return { data: newCustomer };
  },

  update: async ({ resource, id, variables }) => {
    await new Promise((resolve) => setTimeout(resolve, 300));

    const index = mockCustomers.findIndex((c) => c.id === String(id));
    if (index === -1) {
      throw new Error(`Customer with id ${id} not found`);
    }

    const updatedCustomer: Customer = {
      ...mockCustomers[index],
      ...(variables as Partial<Customer>),
      updatedAt: new Date().toISOString(),
    };

    mockCustomers[index] = updatedCustomer;

    return { data: updatedCustomer };
  },

  deleteOne: async ({ resource, id }) => {
    await new Promise((resolve) => setTimeout(resolve, 200));

    const index = mockCustomers.findIndex((c) => c.id === String(id));
    if (index === -1) {
      throw new Error(`Customer with id ${id} not found`);
    }

    const [deleted] = mockCustomers.splice(index, 1);

    return { data: deleted };
  },

  getApiUrl: () => "",

  // Custom methods
  custom: async ({ url, method, payload }) => {
    if (url === "/customers/search") {
      const query = (payload as any)?.query?.toLowerCase() || "";
      const results = mockCustomers.filter(
        (c) =>
          c.firstName.toLowerCase().includes(query) ||
          c.lastName.toLowerCase().includes(query) ||
          c.email.toLowerCase().includes(query)
      );
      return { data: results };
    }

    if (url === "/languages") {
      return { data: languages };
    }

    if (url === "/countries") {
      return { data: countries };
    }

    return { data: [] };
  },
};

