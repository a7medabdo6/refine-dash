"use client";

import type { DataProvider } from "@refinedev/core";
import { countries, languages, type CustomerAddress } from "@/providers/customers-data-provider";

// Types
export type Streamer = {
    id: string;
    firstName: string;
    lastName: string;
    displayName: string;
    email: string;
    phone?: string;
    phoneCountryCode?: string;
    language: string;
    bio?: string;
    category: string;
    socialLinks: {
        instagram?: string;
        youtube?: string;
        tiktok?: string;
        twitter?: string;
        facebook?: string;
    };
    commissionRate: number;
    acceptsMarketing: boolean;
    notes?: string;
    tags: string[];
    addresses: CustomerAddress[];
    defaultAddress?: CustomerAddress;
    bankAccountName?: string;
    bankAccountNumber?: string;
    bankName?: string;
    followersCount: number;
    streamsCount: number;
    totalViews: string;
    totalEarnings: string;
    currency: string;
    createdAt: string;
    updatedAt: string;
    state: "active" | "pending" | "suspended" | "inactive";
    verified: boolean;
    featuredStreamer: boolean;
};

// Categories for streamers
export const streamerCategories = [
    { code: "fashion", name: "Fashion & Beauty" },
    { code: "electronics", name: "Electronics & Gadgets" },
    { code: "home", name: "Home & Living" },
    { code: "food", name: "Food & Cooking" },
    { code: "fitness", name: "Fitness & Sports" },
    { code: "gaming", name: "Gaming" },
    { code: "lifestyle", name: "Lifestyle" },
    { code: "kids", name: "Kids & Toys" },
    { code: "automotive", name: "Automotive" },
    { code: "other", name: "Other" },
];

// Mock Data
let mockStreamers: Streamer[] = [
    {
        id: "1",
        firstName: "Mona",
        lastName: "El-Said",
        displayName: "MonaStyle",
        email: "mona.elsaid@stream.com",
        phone: "+201234567890",
        phoneCountryCode: "EG",
        language: "ar",
        bio: "Fashion influencer sharing the latest trends and styling tips",
        category: "fashion",
        socialLinks: {
            instagram: "@monastyle",
            youtube: "MonaStyleChannel",
            tiktok: "@monastyle",
        },
        commissionRate: 20,
        acceptsMarketing: true,
        notes: "Top performer, exclusive contract",
        tags: ["Top Streamer", "Fashion", "Verified", "Featured"],
        addresses: [
            {
                id: "addr-st1",
                firstName: "Mona",
                lastName: "El-Said",
                address1: "123 Media City",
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
            id: "addr-st1",
            firstName: "Mona",
            lastName: "El-Said",
            address1: "123 Media City",
            city: "Cairo",
            province: "Cairo",
            provinceCode: "C",
            country: "Egypt",
            countryCode: "EG",
            zip: "11511",
            phone: "+201234567890",
            isDefault: true,
        },
        bankAccountName: "Mona El-Said",
        bankAccountNumber: "****1234",
        bankName: "National Bank of Egypt",
        followersCount: 850000,
        streamsCount: 245,
        totalViews: "12,500,000",
        totalEarnings: "456,000.00",
        currency: "EGP",
        createdAt: "2022-06-15T10:30:00Z",
        updatedAt: "2024-12-28T14:20:00Z",
        state: "active",
        verified: true,
        featuredStreamer: true,
    },
    {
        id: "2",
        firstName: "Ahmed",
        lastName: "Kamal",
        displayName: "TechWithAhmed",
        email: "ahmed.kamal@stream.com",
        phone: "+201098765432",
        phoneCountryCode: "EG",
        language: "en",
        bio: "Tech reviewer and gadget enthusiast",
        category: "electronics",
        socialLinks: {
            youtube: "TechWithAhmed",
            twitter: "@techwithahmed",
            instagram: "@techwithahmed",
        },
        commissionRate: 18,
        acceptsMarketing: true,
        notes: "",
        tags: ["Tech", "Electronics", "Verified"],
        addresses: [
            {
                id: "addr-st2",
                firstName: "Ahmed",
                lastName: "Kamal",
                address1: "456 Tech Hub",
                city: "Alexandria",
                province: "Alexandria",
                provinceCode: "ALX",
                country: "Egypt",
                countryCode: "EG",
                zip: "21500",
                phone: "+201098765432",
                isDefault: true,
            },
        ],
        defaultAddress: {
            id: "addr-st2",
            firstName: "Ahmed",
            lastName: "Kamal",
            address1: "456 Tech Hub",
            city: "Alexandria",
            province: "Alexandria",
            provinceCode: "ALX",
            country: "Egypt",
            countryCode: "EG",
            zip: "21500",
            phone: "+201098765432",
            isDefault: true,
        },
        followersCount: 520000,
        streamsCount: 189,
        totalViews: "8,900,000",
        totalEarnings: "312,000.00",
        currency: "EGP",
        createdAt: "2023-01-20T08:15:00Z",
        updatedAt: "2024-12-25T09:45:00Z",
        state: "active",
        verified: true,
        featuredStreamer: true,
    },
    {
        id: "3",
        firstName: "Sara",
        lastName: "Mahmoud",
        displayName: "ChefSara",
        email: "sara.mahmoud@stream.com",
        phone: "+201555666777",
        phoneCountryCode: "EG",
        language: "ar",
        bio: "Home chef sharing delicious recipes and cooking tips",
        category: "food",
        socialLinks: {
            instagram: "@chefsara",
            youtube: "ChefSaraKitchen",
            facebook: "ChefSaraOfficial",
        },
        commissionRate: 15,
        acceptsMarketing: false,
        notes: "Specializes in Egyptian cuisine",
        tags: ["Food", "Cooking", "Recipes"],
        addresses: [],
        followersCount: 380000,
        streamsCount: 156,
        totalViews: "5,600,000",
        totalEarnings: "178,000.00",
        currency: "EGP",
        createdAt: "2023-04-10T12:00:00Z",
        updatedAt: "2024-12-29T16:30:00Z",
        state: "active",
        verified: true,
        featuredStreamer: false,
    },
    {
        id: "4",
        firstName: "Omar",
        lastName: "Fathy",
        displayName: "GamerOmar",
        email: "omar.fathy@stream.com",
        language: "ar",
        bio: "Professional gamer and gaming content creator",
        category: "gaming",
        socialLinks: {
            youtube: "GamerOmarEG",
            tiktok: "@gameromar",
            twitter: "@gameromar_eg",
        },
        commissionRate: 12,
        acceptsMarketing: true,
        tags: ["Gaming", "New Streamer"],
        addresses: [],
        followersCount: 95000,
        streamsCount: 45,
        totalViews: "890,000",
        totalEarnings: "34,000.00",
        currency: "EGP",
        createdAt: "2024-09-01T09:00:00Z",
        updatedAt: "2024-12-01T09:00:00Z",
        state: "pending",
        verified: false,
        featuredStreamer: false,
    },
    {
        id: "5",
        firstName: "Heba",
        lastName: "Adel",
        displayName: "FitWithHeba",
        email: "heba.adel@stream.com",
        phone: "+201122334455",
        phoneCountryCode: "EG",
        language: "en",
        bio: "Certified fitness trainer helping you achieve your fitness goals",
        category: "fitness",
        socialLinks: {
            instagram: "@fitwithheba",
            youtube: "FitWithHeba",
            tiktok: "@fitwithheba",
        },
        commissionRate: 18,
        acceptsMarketing: true,
        notes: "Certified personal trainer",
        tags: ["Fitness", "Health", "Verified", "Featured"],
        addresses: [
            {
                id: "addr-st5",
                firstName: "Heba",
                lastName: "Adel",
                address1: "789 Fitness Center",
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
            id: "addr-st5",
            firstName: "Heba",
            lastName: "Adel",
            address1: "789 Fitness Center",
            city: "Giza",
            province: "Giza",
            provinceCode: "GZ",
            country: "Egypt",
            countryCode: "EG",
            zip: "12345",
            phone: "+201122334455",
            isDefault: true,
        },
        bankAccountName: "Heba Adel",
        bankAccountNumber: "****5678",
        bankName: "CIB Egypt",
        followersCount: 620000,
        streamsCount: 298,
        totalViews: "15,200,000",
        totalEarnings: "389,000.00",
        currency: "EGP",
        createdAt: "2022-11-15T14:30:00Z",
        updatedAt: "2024-12-30T11:00:00Z",
        state: "active",
        verified: true,
        featuredStreamer: true,
    },
];

// Helper to generate unique ID
const generateId = () => Math.random().toString(36).substring(2, 9);

// Custom data provider for streamers
export const streamersDataProvider: DataProvider = {
    getList: async ({ resource, pagination, filters, sorters }) => {
        await new Promise((resolve) => setTimeout(resolve, 300));

        let data = [...mockStreamers];

        // Apply filters
        if (filters && filters.length > 0) {
            filters.forEach((filter) => {
                if ("field" in filter && filter.field && filter.value !== undefined) {
                    const field = filter.field as keyof Streamer;
                    const value = filter.value;

                    if (field === "email" || field === "firstName" || field === "lastName" || field === "displayName") {
                        data = data.filter((item) =>
                            String(item[field]).toLowerCase().includes(String(value).toLowerCase())
                        );
                    } else if (field === "state" || field === "category") {
                        data = data.filter((item) => item[field] === value);
                    }
                }
            });
        }

        // Apply sorting
        if (sorters && sorters.length > 0) {
            const sorter = sorters[0];
            data.sort((a, b) => {
                const aValue = a[sorter.field as keyof Streamer];
                const bValue = b[sorter.field as keyof Streamer];

                if (typeof aValue === "string" && typeof bValue === "string") {
                    return sorter.order === "asc"
                        ? aValue.localeCompare(bValue)
                        : bValue.localeCompare(aValue);
                }
                if (typeof aValue === "number" && typeof bValue === "number") {
                    return sorter.order === "asc" ? aValue - bValue : bValue - aValue;
                }
                return 0;
            });
        }

        // Apply pagination
        const current = (pagination as any)?.current || 1;
        const pageSize = pagination?.pageSize || 10;
        const start = (current - 1) * pageSize;
        const end = start + pageSize;
        const paginatedData = data.slice(start, end);

        return {
            data: paginatedData as any,
            total: data.length,
        };
    },

    getOne: async ({ resource, id }) => {
        await new Promise((resolve) => setTimeout(resolve, 200));

        const streamer = mockStreamers.find((s) => s.id === String(id));
        if (!streamer) {
            throw new Error(`Streamer with id ${id} not found`);
        }

        return { data: streamer as any };
    },

    create: async ({ resource, variables }) => {
        await new Promise((resolve) => setTimeout(resolve, 300));

        const newStreamer: Streamer = {
            id: generateId(),
            firstName: (variables as any).firstName || "",
            lastName: (variables as any).lastName || "",
            displayName: (variables as any).displayName || "",
            email: (variables as any).email || "",
            phone: (variables as any).phone,
            phoneCountryCode: (variables as any).phoneCountryCode || "EG",
            language: (variables as any).language || "en",
            bio: (variables as any).bio,
            category: (variables as any).category || "other",
            socialLinks: (variables as any).socialLinks || {},
            commissionRate: (variables as any).commissionRate || 15,
            acceptsMarketing: (variables as any).acceptsMarketing || false,
            notes: (variables as any).notes || "",
            tags: (variables as any).tags || [],
            addresses: (variables as any).addresses || [],
            defaultAddress: (variables as any).defaultAddress,
            bankAccountName: (variables as any).bankAccountName,
            bankAccountNumber: (variables as any).bankAccountNumber,
            bankName: (variables as any).bankName,
            followersCount: 0,
            streamsCount: 0,
            totalViews: "0",
            totalEarnings: "0.00",
            currency: "EGP",
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            state: "pending",
            verified: false,
            featuredStreamer: false,
        };

        mockStreamers.push(newStreamer);

        return { data: newStreamer as any };
    },

    update: async ({ resource, id, variables }) => {
        await new Promise((resolve) => setTimeout(resolve, 300));

        const index = mockStreamers.findIndex((s) => s.id === String(id));
        if (index === -1) {
            throw new Error(`Streamer with id ${id} not found`);
        }

        const updatedStreamer: Streamer = {
            ...mockStreamers[index],
            ...(variables as Partial<Streamer>),
            updatedAt: new Date().toISOString(),
        };

        mockStreamers[index] = updatedStreamer;

        return { data: updatedStreamer as any };
    },

    deleteOne: async ({ resource, id }) => {
        await new Promise((resolve) => setTimeout(resolve, 200));

        const index = mockStreamers.findIndex((s) => s.id === String(id));
        if (index === -1) {
            throw new Error(`Streamer with id ${id} not found`);
        }

        const [deleted] = mockStreamers.splice(index, 1);

        return { data: deleted as any };
    },

    getApiUrl: () => "",
};

export { countries, languages };

