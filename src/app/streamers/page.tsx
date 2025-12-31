"use client";

import { DeleteButton } from "@/components/refine-ui/buttons/delete";
import { EditButton } from "@/components/refine-ui/buttons/edit";
import { ShowButton } from "@/components/refine-ui/buttons/show";
import { DataTable } from "@/components/refine-ui/data-table/data-table";
import { ListView, ListViewHeader } from "@/components/refine-ui/views/list-view";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { Streamer } from "@/providers/streamers-data-provider";
import { streamerCategories } from "@/providers/streamers-data-provider";
import { useTable } from "@refinedev/react-table";
import { createColumnHelper } from "@tanstack/react-table";
import { CheckCircle, Star } from "lucide-react";
import React from "react";

export default function StreamersList() {
  const columns = React.useMemo(() => {
    const columnHelper = createColumnHelper<Streamer>();

    return [
      columnHelper.accessor("displayName", {
        id: "streamer",
        header: "Streamer",
        enableSorting: true,
        cell: ({ row }) => {
          const streamer = row.original;
          const initials = streamer.displayName.substring(0, 2).toUpperCase();
          
          return (
            <div className="flex items-center gap-3">
              <Avatar className="h-8 w-8">
                <AvatarFallback className="bg-purple-100 text-purple-700 text-xs">
                  {initials}
                </AvatarFallback>
              </Avatar>
              <div>
                <div className="flex items-center gap-1">
                  <p className="font-medium">{streamer.displayName}</p>
                  {streamer.verified && (
                    <CheckCircle className="h-4 w-4 text-blue-500 fill-blue-500" />
                  )}
                  {streamer.featuredStreamer && (
                    <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                  )}
                </div>
                <p className="text-xs text-muted-foreground">
                  {streamer.firstName} {streamer.lastName}
                </p>
              </div>
            </div>
          );
        },
      }),
      columnHelper.accessor("category", {
        id: "category",
        header: "Category",
        enableSorting: true,
        cell: ({ getValue }) => {
          const categoryCode = getValue();
          const category = streamerCategories.find((c) => c.code === categoryCode);
          return (
            <Badge variant="outline">
              {category?.name || categoryCode}
            </Badge>
          );
        },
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
      columnHelper.accessor("followersCount", {
        id: "followers",
        header: "Followers",
        enableSorting: true,
        cell: ({ getValue }) => {
          const count = getValue();
          if (count >= 1000000) {
            return <span className="text-sm">{(count / 1000000).toFixed(1)}M</span>;
          }
          if (count >= 1000) {
            return <span className="text-sm">{(count / 1000).toFixed(0)}K</span>;
          }
          return <span className="text-sm">{count}</span>;
        },
      }),
      columnHelper.accessor("streamsCount", {
        id: "streams",
        header: "Streams",
        enableSorting: true,
        cell: ({ getValue }) => (
          <span className="text-sm">{getValue() || 0}</span>
        ),
      }),
      columnHelper.accessor("totalEarnings", {
        id: "earnings",
        header: "Earnings",
        enableSorting: false,
        cell: ({ row }) => {
          const streamer = row.original;
          return (
            <span className="text-sm">
              {streamer.currency} {streamer.totalEarnings}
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

  const table = useTable<Streamer>({
    columns,
    refineCoreProps: {
      resource: "streamers",
      syncWithLocation: true,
    },
  });

  return (
    <ListView>
      <ListViewHeader title="Streamers" />
      <DataTable table={table} />
    </ListView>
  );
}

