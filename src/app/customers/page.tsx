"use client";

import { DeleteButton } from "@/components/refine-ui/buttons/delete";
import { EditButton } from "@/components/refine-ui/buttons/edit";
import { ShowButton } from "@/components/refine-ui/buttons/show";
import { DataTable } from "@/components/refine-ui/data-table/data-table";
import { ListView, ListViewHeader } from "@/components/refine-ui/views/list-view";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { Customer } from "@/providers/customers-data-provider";
import { useTable } from "@refinedev/react-table";
import { createColumnHelper } from "@tanstack/react-table";
import React from "react";

export default function CustomersList() {
  const columns = React.useMemo(() => {
    const columnHelper = createColumnHelper<Customer>();

    return [
      columnHelper.accessor((row) => `${row.firstName} ${row.lastName}`, {
        id: "name",
        header: "Customer name",
        enableSorting: true,
        cell: ({ row }) => {
          const customer = row.original;
          const initials = `${customer.firstName?.[0] || ""}${customer.lastName?.[0] || ""}`.toUpperCase();
          
          return (
            <div className="flex items-center gap-3">
              <Avatar className="h-8 w-8">
                <AvatarFallback className="bg-primary/10 text-primary text-xs">
                  {initials || "?"}
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="font-medium">
                  {customer.firstName} {customer.lastName}
                </p>
                {customer.defaultAddress?.city && (
                  <p className="text-xs text-muted-foreground">
                    {customer.defaultAddress.city}, {customer.defaultAddress.country}
                  </p>
                )}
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
        header: "Email subscription",
        enableSorting: false,
        cell: ({ row }) => {
          const customer = row.original;
          if (customer.acceptsMarketing) {
            return (
              <Badge variant="default" className="bg-green-100 text-green-800 hover:bg-green-100">
                Subscribed
              </Badge>
            );
          }
          return (
            <Badge variant="secondary" className="text-muted-foreground">
              Not subscribed
            </Badge>
          );
        },
      }),
      columnHelper.accessor("ordersCount", {
        id: "orders",
        header: "Orders",
        enableSorting: true,
        cell: ({ getValue }) => (
          <span className="text-sm">{getValue() || 0}</span>
        ),
      }),
      columnHelper.accessor("totalSpent", {
        id: "spent",
        header: "Amount spent",
        enableSorting: false,
        cell: ({ row }) => {
          const customer = row.original;
          return (
            <span className="text-sm">
              {customer.currency} {customer.totalSpent}
            </span>
          );
        },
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

  const table = useTable<Customer>({
    columns,
    refineCoreProps: {
      resource: "customers",
      syncWithLocation: true,
    },
  });

  return (
    <ListView>
      <ListViewHeader title="Customers" />
      <DataTable table={table} />
    </ListView>
  );
}

