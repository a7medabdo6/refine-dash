"use client";

import { Refine } from "@refinedev/core";
import { RefineKbar, RefineKbarProvider } from "@refinedev/kbar";
import React from "react";

import routerProvider from "@refinedev/nextjs-router";

import "@/app/globals.css";
import { DirectionProvider } from "@/components/refine-ui/direction/direction-provider";
import { Toaster } from "@/components/refine-ui/notification/toaster";
import { useNotificationProvider } from "@/components/refine-ui/notification/use-notification-provider";
import { ThemeProvider } from "@/components/refine-ui/theme/theme-provider";
import { authProviderClient } from "@providers/auth-provider/auth-provider.client";
import { dataProvider } from "@providers/data-provider";

type RefineContextProps = {
  children: React.ReactNode;
};

export const RefineContext = ({ children }: RefineContextProps) => {
  const notificationProvider = useNotificationProvider();

  return (
    <RefineKbarProvider>
      <DirectionProvider>
        <ThemeProvider>
          <Refine
            dataProvider={dataProvider}
            notificationProvider={notificationProvider}
            authProvider={authProviderClient}
            routerProvider={routerProvider}
            resources={[
              {
                name: "customers",
                list: "/customers",
                create: "/customers/create",
                edit: "/customers/edit/:id",
                show: "/customers/show/:id",
                meta: {
                  canDelete: true,
                  label: "Customers",
                },
              },
              {
                name: "sellers",
                list: "/sellers",
                create: "/sellers/create",
                edit: "/sellers/edit/:id",
                show: "/sellers/show/:id",
                meta: {
                  canDelete: true,
                  label: "Sellers",
                },
              },
              {
                name: "streamers",
                list: "/streamers",
                create: "/streamers/create",
                edit: "/streamers/edit/:id",
                show: "/streamers/show/:id",
                meta: {
                  canDelete: true,
                  label: "Streamers",
                },
              },
              {
                name: "blog_posts",
                list: "/blog-posts",
                create: "/blog-posts/create",
                edit: "/blog-posts/edit/:id",
                show: "/blog-posts/show/:id",
                meta: {
                  canDelete: true,
                },
              },
              {
                name: "categories",
                list: "/categories",
                create: "/categories/create",
                edit: "/categories/edit/:id",
                show: "/categories/show/:id",
                meta: {
                  canDelete: true,
                },
              },
            ]}
            options={{
              syncWithLocation: true,
              warnWhenUnsavedChanges: true,
            }}
          >
            {children}
            <Toaster />
            <RefineKbar />
          </Refine>
        </ThemeProvider>
      </DirectionProvider>
    </RefineKbarProvider>
  );
};
