"use client";

import { DeleteButton } from "@/components/refine-ui/buttons/delete";
import { EditButton } from "@/components/refine-ui/buttons/edit";
import { Breadcrumb } from "@/components/refine-ui/layout/breadcrumb";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import type { Customer } from "@/providers/customers-data-provider";
import { useBack, useShow } from "@refinedev/core";
import { ArrowLeftIcon, Mail, MapPin, Phone } from "lucide-react";

export default function CustomerShow() {
  const back = useBack();
  const { queryResult } = useShow<Customer>({
    resource: "customers",
  });

  const customer = queryResult?.data?.data;
  const isLoading = queryResult?.isLoading;

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!customer) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-muted-foreground">Customer not found</p>
      </div>
    );
  }

  const initials = `${customer.firstName?.[0] || ""}${customer.lastName?.[0] || ""}`.toUpperCase();

  return (
    <div className={cn("flex flex-col", "gap-4")}>
      {/* Header */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center relative gap-2">
          <div className="bg-background z-[2] ltr:pr-4 rtl:pl-4">
            <Breadcrumb />
          </div>
          <Separator className={cn("absolute", "left-0", "right-0", "z-[1]")} />
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1 ltr:-ml-2.5 rtl:-mr-2.5">
            <Button variant="ghost" size="icon" onClick={back}>
              <ArrowLeftIcon className="h-4 w-4 rtl:rotate-180" />
            </Button>
            <div className="flex items-center gap-3">
              <Avatar className="h-10 w-10">
                <AvatarFallback className="bg-primary/10 text-primary">
                  {initials || "?"}
                </AvatarFallback>
              </Avatar>
              <div>
                <h2 className="text-xl font-semibold">
                  {customer.firstName} {customer.lastName}
                </h2>
                <p className="text-sm text-muted-foreground">
                  {customer.defaultAddress?.city}, {customer.defaultAddress?.country}
                </p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <EditButton />
            <DeleteButton />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-4">
          {/* Customer Info Card */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base font-semibold">
                Customer information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Full name</p>
                  <p className="font-medium">
                    {customer.firstName} {customer.lastName}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Language</p>
                  <p className="font-medium capitalize">{customer.language}</p>
                </div>
              </div>

              <Separator />

              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">{customer.email || "No email"}</span>
                  {customer.acceptsMarketing && (
                    <Badge variant="secondary" className="text-xs">
                      Subscribed
                    </Badge>
                  )}
                </div>
                {customer.phone && (
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">{customer.phone}</span>
                    {customer.acceptsSmsMarketing && (
                      <Badge variant="secondary" className="text-xs">
                        SMS subscribed
                      </Badge>
                    )}
                  </div>
                )}
              </div>

              <Separator />

              <div>
                <p className="text-sm text-muted-foreground mb-2">
                  Marketing status
                </p>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm">
                    <span
                      className={cn(
                        "w-2 h-2 rounded-full",
                        customer.acceptsMarketing ? "bg-green-500" : "bg-gray-300"
                      )}
                    />
                    <span>
                      {customer.acceptsMarketing
                        ? "Subscribed to email marketing"
                        : "Not subscribed to email marketing"}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <span
                      className={cn(
                        "w-2 h-2 rounded-full",
                        customer.acceptsSmsMarketing ? "bg-green-500" : "bg-gray-300"
                      )}
                    />
                    <span>
                      {customer.acceptsSmsMarketing
                        ? "Subscribed to SMS marketing"
                        : "Not subscribed to SMS marketing"}
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Default Address Card */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base font-semibold">
                Default address
              </CardTitle>
            </CardHeader>
            <CardContent>
              {customer.defaultAddress ? (
                <div className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 text-muted-foreground mt-1" />
                  <div className="space-y-1 text-sm">
                    <p className="font-medium">
                      {customer.defaultAddress.firstName}{" "}
                      {customer.defaultAddress.lastName}
                    </p>
                    {customer.defaultAddress.company && (
                      <p className="text-muted-foreground">
                        {customer.defaultAddress.company}
                      </p>
                    )}
                    <p className="text-muted-foreground">
                      {customer.defaultAddress.address1}
                    </p>
                    {customer.defaultAddress.address2 && (
                      <p className="text-muted-foreground">
                        {customer.defaultAddress.address2}
                      </p>
                    )}
                    <p className="text-muted-foreground">
                      {customer.defaultAddress.city}
                      {customer.defaultAddress.province &&
                        `, ${customer.defaultAddress.province}`}
                      {customer.defaultAddress.zip &&
                        ` ${customer.defaultAddress.zip}`}
                    </p>
                    <p className="text-muted-foreground">
                      {customer.defaultAddress.country}
                    </p>
                    {customer.defaultAddress.phone && (
                      <p className="text-muted-foreground">
                        {customer.defaultAddress.phone}
                      </p>
                    )}
                  </div>
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">
                  No default address
                </p>
              )}
            </CardContent>
          </Card>

          {/* Tax Details Card */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base font-semibold">
                Tax details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">Tax status:</span>
                <Badge variant={customer.taxExempt ? "secondary" : "default"}>
                  {customer.taxExempt ? "Tax exempt" : "Collect tax"}
                </Badge>
              </div>
              {customer.taxExemptions && customer.taxExemptions.length > 0 && (
                <div className="mt-2">
                  <p className="text-sm text-muted-foreground mb-1">
                    Exemptions:
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {customer.taxExemptions.map((exemption, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {exemption}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Right Column */}
        <div className="space-y-4">
          {/* Notes Card */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base font-semibold">Notes</CardTitle>
            </CardHeader>
            <CardContent>
              {customer.notes ? (
                <p className="text-sm">{customer.notes}</p>
              ) : (
                <p className="text-sm text-muted-foreground">No notes</p>
              )}
            </CardContent>
          </Card>

          {/* Tags Card */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base font-semibold">Tags</CardTitle>
            </CardHeader>
            <CardContent>
              {customer.tags && customer.tags.length > 0 ? (
                <div className="flex flex-wrap gap-1">
                  {customer.tags.map((tag, index) => (
                    <Badge key={index} variant="secondary">
                      {tag}
                    </Badge>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">No tags</p>
              )}
            </CardContent>
          </Card>

          {/* Customer Stats Card */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base font-semibold">
                Customer stats
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Total orders</span>
                <span className="font-medium">{customer.ordersCount}</span>
              </div>
              <Separator />
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Total spent</span>
                <span className="font-medium">
                  {customer.currency} {customer.totalSpent}
                </span>
              </div>
              <Separator />
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Customer since</span>
                <span className="font-medium">
                  {new Date(customer.createdAt).toLocaleDateString()}
                </span>
              </div>
              <Separator />
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Last updated</span>
                <span className="font-medium">
                  {new Date(customer.updatedAt).toLocaleDateString()}
                </span>
              </div>
            </CardContent>
          </Card>

          {/* Account Status Card */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base font-semibold">
                Account status
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Badge
                variant={customer.state === "enabled" ? "default" : "secondary"}
                className={cn(
                  customer.state === "enabled" && "bg-green-100 text-green-800",
                  customer.state === "disabled" && "bg-red-100 text-red-800",
                  customer.state === "invited" && "bg-yellow-100 text-yellow-800"
                )}
              >
                {customer.state.charAt(0).toUpperCase() + customer.state.slice(1)}
              </Badge>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

