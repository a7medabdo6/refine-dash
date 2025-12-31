"use client";

import type { DataProvider } from "@refinedev/core";
import { countries, languages, type CustomerAddress } from "@/providers/customers-data-provider";

// Types
export type Seller = {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    phone?: string;
    phoneCountryCode?: string;
    language: string;
    storeName: string;
    storeDescription?: string;
    businessType: "individual" | "company";
    companyName?: string;
    taxId?: string;
    commissionRate: number;
    acceptsMarketing: boolean;
    notes?: string;
    tags: string[];
    addresses: CustomerAddress[];
    defaultAddress?: CustomerAddress;
    bankAccountName?: string;
    bankAccountNumber?: string;
    bankName?: string;
    productsCount: number;
    totalSales: string;
    totalEarnings: string;
    currency: string;
    createdAt: string;
    updatedAt: string;
    state: "active" | "pending" | "suspended" | "inactive";
    verified: boolean;
};

// Mock Data
let mockSellers: Seller[] = [
    {
        id: "1",
        firstName: "Khaled",
        lastName: "Mansour",
        email: "khaled.mansour@store.com",
        phone: "+201234567890",
        phoneCountryCode: "EG",
        language: "ar",
        storeName: "Mansour Electronics",
        storeDescription: "Premium electronics and gadgets store",
        businessType: "company",
        companyName: "Mansour Electronics LLC",
        taxId: "123456789",
        commissionRate: 10,
        acceptsMarketing: true,
        notes: "Top seller, handles bulk orders",
        tags: ["Top Seller", "Electronics", "Verified"],
        addresses: [
            {
                id: "addr-s1",
                firstName: "Khaled",
                lastName: "Mansour",
                company: "Mansour Electronics LLC",
                address1: "45 Commercial District",
                address2: "Building B",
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
            id: "addr-s1",
            firstName: "Khaled",
            lastName: "Mansour",
            company: "Mansour Electronics LLC",
            address1: "45 Commercial District",
            address2: "Building B",
            city: "Cairo",
            province: "Cairo",
            provinceCode: "C",
            country: "Egypt",
            countryCode: "EG",
            zip: "11511",
            phone: "+201234567890",
            isDefault: true,
        },
        bankAccountName: "Mansour Electronics LLC",
        bankAccountNumber: "****4567",
        bankName: "National Bank of Egypt",
        productsCount: 156,
        totalSales: "245,000.00",
        totalEarnings: "220,500.00",
        currency: "EGP",
        createdAt: "2023-03-15T10:30:00Z",
        updatedAt: "2024-12-28T14:20:00Z",
        state: "active",
        verified: true,
    },
    {
        id: "2",
        firstName: "Nadia",
        lastName: "Hassan",
        email: "nadia.fashion@store.com",
        phone: "+201098765432",
        phoneCountryCode: "EG",
        language: "en",
        storeName: "Nadia's Fashion House",
        storeDescription: "Trendy women's fashion and accessories",
        businessType: "individual",
        commissionRate: 15,
        acceptsMarketing: true,
        notes: "",
        tags: ["Fashion", "Women's Wear"],
        addresses: [
            {
                id: "addr-s2",
                firstName: "Nadia",
                lastName: "Hassan",
                address1: "78 Fashion Street",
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
            id: "addr-s2",
            firstName: "Nadia",
            lastName: "Hassan",
            address1: "78 Fashion Street",
            city: "Alexandria",
            province: "Alexandria",
            provinceCode: "ALX",
            country: "Egypt",
            countryCode: "EG",
            zip: "21500",
            phone: "+201098765432",
            isDefault: true,
        },
        productsCount: 89,
        totalSales: "78,500.00",
        totalEarnings: "66,725.00",
        currency: "EGP",
        createdAt: "2023-08-20T08:15:00Z",
        updatedAt: "2024-12-25T09:45:00Z",
        state: "active",
        verified: true,
    },
    {
        id: "3",
        firstName: "Yasser",
        lastName: "Ibrahim",
        email: "yasser.home@store.com",
        phone: "+201555666777",
        phoneCountryCode: "EG",
        language: "ar",
        storeName: "Home Essentials",
        storeDescription: "Quality home and kitchen products",
        businessType: "company",
        companyName: "Ibrahim Home Trading",
        taxId: "987654321",
        commissionRate: 12,
        acceptsMarketing: false,
        notes: "Specializes in imported home goods",
        tags: ["Home & Garden", "Kitchen"],
        addresses: [],
        productsCount: 234,
        totalSales: "156,200.00",
        totalEarnings: "137,456.00",
        currency: "EGP",
        createdAt: "2023-01-10T12:00:00Z",
        updatedAt: "2024-12-29T16:30:00Z",
        state: "active",
        verified: true,
    },
    {
        id: "4",
        firstName: "Layla",
        lastName: "Ahmed",
        email: "layla.crafts@store.com",
        language: "en",
        storeName: "Handmade Treasures",
        storeDescription: "Unique handcrafted items and gifts",
        businessType: "individual",
        commissionRate: 18,
        acceptsMarketing: true,
        tags: ["Handmade", "Crafts", "New Seller"],
        addresses: [],
        productsCount: 45,
        totalSales: "12,300.00",
        totalEarnings: "10,086.00",
        currency: "EGP",
        createdAt: "2024-11-01T09:00:00Z",
        updatedAt: "2024-12-01T09:00:00Z",
        state: "pending",
        verified: false,
    },
    {
        id: "5",
        firstName: "Tarek",
        lastName: "Farouk",
        email: "tarek.sports@store.com",
        phone: "+201122334455",
        phoneCountryCode: "EG",
        language: "ar",
        storeName: "Sports Zone Egypt",
        storeDescription: "Sports equipment and athletic wear",
        businessType: "company",
        companyName: "Sports Zone Trading Co.",
        taxId: "456789123",
        commissionRate: 10,
        acceptsMarketing: true,
        notes: "Official distributor for major sports brands",
        tags: ["Sports", "Fitness", "Top Seller"],
        addresses: [
            {
                id: "addr-s5",
                firstName: "Tarek",
                lastName: "Farouk",
                company: "Sports Zone Trading Co.",
                address1: "123 Sports City",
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
            id: "addr-s5",
            firstName: "Tarek",
            lastName: "Farouk",
            company: "Sports Zone Trading Co.",
            address1: "123 Sports City",
            city: "Giza",
            province: "Giza",
            provinceCode: "GZ",
            country: "Egypt",
            countryCode: "EG",
            zip: "12345",
            phone: "+201122334455",
            isDefault: true,
        },
        bankAccountName: "Sports Zone Trading Co.",
        bankAccountNumber: "****8901",
        bankName: "CIB Egypt",
        productsCount: 312,
        totalSales: "489,000.00",
        totalEarnings: "440,100.00",
        currency: "EGP",
        createdAt: "2022-06-15T14:30:00Z",
        updatedAt: "2024-12-30T11:00:00Z",
        state: "active",
        verified: true,
    },
];

// Helper to generate unique ID
const generateId = () => Math.random().toString(36).substring(2, 9);

// Custom data provider for sellers
export const sellersDataProvider: DataProvider = {
    getList: async ({ resource, pagination, filters, sorters }) => {
        await new Promise((resolve) => setTimeout(resolve, 300));

        let data = [...mockSellers];

        // Apply filters
        if (filters && filters.length > 0) {
            filters.forEach((filter) => {
                if ("field" in filter && filter.field && filter.value !== undefined) {
                    const field = filter.field as keyof Seller;
                    const value = filter.value;

                    if (field === "email" || field === "firstName" || field === "lastName" || field === "storeName") {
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
                const aValue = a[sorter.field as keyof Seller];
                const bValue = b[sorter.field as keyof Seller];

                if (typeof aValue === "string" && typeof bValue === "string") {
                    return sorter.order === "asc"
                        ? aValue.localeCompare(bValue)
                        : bValue.localeCompare(aValue);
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

        const seller = mockSellers.find((s) => s.id === String(id));
        if (!seller) {
            throw new Error(`Seller with id ${id} not found`);
        }

        return { data: seller as any };
    },

    create: async ({ resource, variables }) => {
        await new Promise((resolve) => setTimeout(resolve, 300));

        const newSeller: Seller = {
            id: generateId(),
            firstName: (variables as any).firstName || "",
            lastName: (variables as any).lastName || "",
            email: (variables as any).email || "",
            phone: (variables as any).phone,
            phoneCountryCode: (variables as any).phoneCountryCode || "EG",
            language: (variables as any).language || "en",
            storeName: (variables as any).storeName || "",
            storeDescription: (variables as any).storeDescription,
            businessType: (variables as any).businessType || "individual",
            companyName: (variables as any).companyName,
            taxId: (variables as any).taxId,
            commissionRate: (variables as any).commissionRate || 15,
            acceptsMarketing: (variables as any).acceptsMarketing || false,
            notes: (variables as any).notes || "",
            tags: (variables as any).tags || [],
            addresses: (variables as any).addresses || [],
            defaultAddress: (variables as any).defaultAddress,
            bankAccountName: (variables as any).bankAccountName,
            bankAccountNumber: (variables as any).bankAccountNumber,
            bankName: (variables as any).bankName,
            productsCount: 0,
            totalSales: "0.00",
            totalEarnings: "0.00",
            currency: "EGP",
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            state: "pending",
            verified: false,
        };

        mockSellers.push(newSeller);

        return { data: newSeller as any };
    },

    update: async ({ resource, id, variables }) => {
        await new Promise((resolve) => setTimeout(resolve, 300));

        const index = mockSellers.findIndex((s) => s.id === String(id));
        if (index === -1) {
            throw new Error(`Seller with id ${id} not found`);
        }

        const updatedSeller: Seller = {
            ...mockSellers[index],
            ...(variables as Partial<Seller>),
            updatedAt: new Date().toISOString(),
        };

        mockSellers[index] = updatedSeller;

        return { data: updatedSeller as any };
    },

    deleteOne: async ({ resource, id }) => {
        await new Promise((resolve) => setTimeout(resolve, 200));

        const index = mockSellers.findIndex((s) => s.id === String(id));
        if (index === -1) {
            throw new Error(`Seller with id ${id} not found`);
        }

        const [deleted] = mockSellers.splice(index, 1);

        return { data: deleted as any };
    },

    getApiUrl: () => "",
};

export { countries, languages };

