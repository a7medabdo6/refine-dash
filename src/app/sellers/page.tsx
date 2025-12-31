"use client";

import { DeleteButton } from "@/components/refine-ui/buttons/delete";
import { EditButton } from "@/components/refine-ui/buttons/edit";
import { ShowButton } from "@/components/refine-ui/buttons/show";
import { DataTable } from "@/components/refine-ui/data-table/data-table";
import { ListView, ListViewHeader } from "@/components/refine-ui/views/list-view";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { Seller } from "@/providers/sellers-data-provider";
import { useTable } from "@refinedev/react-table";
import { createColumnHelper } from "@tanstack/react-table";
import { CheckCircle } from "lucide-react";
import React from "react";

export default function SellersList() {
  const columns = React.useMemo(() => {
    const columnHelper = createColumnHelper<Seller>();

    return [
      columnHelper.accessor("storeName", {
        id: "store",
        header: "Store",
        enableSorting: true,
        cell: ({ row }) => {
          const seller = row.original;
          const initials = seller.storeName.substring(0, 2).toUpperCase();
          
          return (
            <div className="flex items-center gap-3">
              <Avatar className="h-8 w-8">
                <AvatarFallback className="bg-primary/10 text-primary text-xs">
                  {initials}
                </AvatarFallback>
              </Avatar>
              <div>
                <div className="flex items-center gap-1">
                  <p className="font-medium">{seller.storeName}</p>
                  {seller.verified && (
                    <CheckCircle className="h-4 w-4 text-blue-500 fill-blue-500" />
                  )}
                </div>
                <p className="text-xs text-muted-foreground">
                  {seller.firstName} {seller.lastName}
                </p>
              </div>
            </div>
          );
        },
      }),
      columnHelper.accessor("email", {
        id: "email",
        header: "Email",
        enableSorting: true,
        cell: ({ getValue }) => (
          <span className="text-sm">{getValue() || "-"}</span>
        ),
      }),
      columnHelper.accessor("state", {
        id: "state",
        header: "Status",
        enableSorting: false,
        cell: ({ getValue }) => {
          const state = getValue();
          return (
            <Badge
              variant="secondary"
              className={cn(
                state === "active" && "bg-green-100 text-green-800",
                state === "pending" && "bg-yellow-100 text-yellow-800",
                state === "suspended" && "bg-red-100 text-red-800",
                state === "inactive" && "bg-gray-100 text-gray-800"
              )}
            >
              {state.charAt(0).toUpperCase() + state.slice(1)}
            </Badge>
          );
        },
      }),
      columnHelper.accessor("productsCount", {
        id: "products",
        header: "Products",
        enableSorting: true,
        cell: ({ getValue }) => (
          <span className="text-sm">{getValue() || 0}</span>
        ),
      }),
      columnHelper.accessor("totalSales", {
        id: "sales",
        header: "Total Sales",
        enableSorting: false,
        cell: ({ row }) => {
          const seller = row.original;
          return (
            <span className="text-sm">
              {seller.currency} {seller.totalSales}
            </span>
          );
        },
      }),
      columnHelper.accessor("commissionRate", {
        id: "commission",
        header: "Commission",
        enableSorting: true,
        cell: ({ getValue }) => (
          <span className="text-sm">{getValue()}%</span>
        ),
      }),
      columnHelper.display({
        id: "actions",
        header: "Actions",
        cell: ({ row }) => (
          <div className="flex gap-2">
            <EditButton recordItemId={row.original.id} size="sm" />
            <ShowButton recordItemId={row.original.id} size="sm" />
            <DeleteButton recordItemId={row.original.id} size="sm" />
          </div>
        ),
        enableSorting: false,
        size: 200,
      }),
    ];
  }, []);

  const table = useTable<Seller>({
    columns,
    refineCoreProps: {
      resource: "sellers",
      syncWithLocation: true,
    },
  });

  return (
    <ListView>
      <ListViewHeader title="Sellers" />
      <DataTable table={table} />
    </ListView>
  );
}

