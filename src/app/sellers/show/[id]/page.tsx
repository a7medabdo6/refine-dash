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
import type { Seller } from "@/providers/sellers-data-provider";
import { useBack, useShow } from "@refinedev/core";
import { ArrowLeftIcon, CheckCircle, Mail, MapPin, Phone, Store } from "lucide-react";

export default function SellerShow() {
  const back = useBack();
  const { queryResult } = useShow<Seller>({
    resource: "sellers",
  });

  const seller = queryResult?.data?.data;
  const isLoading = queryResult?.isLoading;

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!seller) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-muted-foreground">Seller not found</p>
      </div>
    );
  }

  const initials = seller.storeName.substring(0, 2).toUpperCase();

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
                  {initials}
                </AvatarFallback>
              </Avatar>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-xl font-semibold">{seller.storeName}</h2>
                  {seller.verified && (
                    <CheckCircle className="h-5 w-5 text-blue-500 fill-blue-500" />
                  )}
                </div>
                <p className="text-sm text-muted-foreground">
                  {seller.firstName} {seller.lastName}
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
          {/* Store Info Card */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base font-semibold">
                Store information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start gap-3">
                <Store className="h-4 w-4 text-muted-foreground mt-1" />
                <div>
                  <p className="font-medium">{seller.storeName}</p>
                  {seller.storeDescription && (
                    <p className="text-sm text-muted-foreground mt-1">
                      {seller.storeDescription}
                    </p>
                  )}
                </div>
              </div>

              <Separator />

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Business type</p>
                  <p className="font-medium capitalize">{seller.businessType}</p>
                </div>
                {seller.businessType === "company" && (
                  <>
                    <div>
                      <p className="text-sm text-muted-foreground">Company name</p>
                      <p className="font-medium">{seller.companyName || "-"}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Tax ID</p>
                      <p className="font-medium">{seller.taxId || "-"}</p>
                    </div>
                  </>
                )}
                <div>
                  <p className="text-sm text-muted-foreground">Language</p>
                  <p className="font-medium capitalize">{seller.language}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Contact Info Card */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base font-semibold">
                Contact information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">{seller.email || "No email"}</span>
              </div>
              {seller.phone && (
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">{seller.phone}</span>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Address Card */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base font-semibold">
                Business address
              </CardTitle>
            </CardHeader>
            <CardContent>
              {seller.defaultAddress ? (
                <div className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 text-muted-foreground mt-1" />
                  <div className="space-y-1 text-sm">
                    <p className="font-medium">
                      {seller.defaultAddress.firstName}{" "}
                      {seller.defaultAddress.lastName}
                    </p>
                    {seller.defaultAddress.company && (
                      <p className="text-muted-foreground">
                        {seller.defaultAddress.company}
                      </p>
                    )}
                    <p className="text-muted-foreground">
                      {seller.defaultAddress.address1}
                    </p>
                    {seller.defaultAddress.address2 && (
                      <p className="text-muted-foreground">
                        {seller.defaultAddress.address2}
                      </p>
                    )}
                    <p className="text-muted-foreground">
                      {seller.defaultAddress.city}
                      {seller.defaultAddress.province &&
                        `, ${seller.defaultAddress.province}`}
                      {seller.defaultAddress.zip &&
                        ` ${seller.defaultAddress.zip}`}
                    </p>
                    <p className="text-muted-foreground">
                      {seller.defaultAddress.country}
                    </p>
                  </div>
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">No address</p>
              )}
            </CardContent>
          </Card>

          {/* Payment Card */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base font-semibold">
                Payment details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Commission rate</p>
                  <p className="font-medium">{seller.commissionRate}%</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Bank name</p>
                  <p className="font-medium">{seller.bankName || "-"}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Account holder</p>
                  <p className="font-medium">{seller.bankAccountName || "-"}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Account number</p>
                  <p className="font-medium">{seller.bankAccountNumber || "-"}</p>
                </div>
              </div>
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
              {seller.notes ? (
                <p className="text-sm">{seller.notes}</p>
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
              {seller.tags && seller.tags.length > 0 ? (
                <div className="flex flex-wrap gap-1">
                  {seller.tags.map((tag, index) => (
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

          {/* Stats Card */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base font-semibold">
                Seller stats
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Products</span>
                <span className="font-medium">{seller.productsCount}</span>
              </div>
              <Separator />
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Total sales</span>
                <span className="font-medium">
                  {seller.currency} {seller.totalSales}
                </span>
              </div>
              <Separator />
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Total earnings</span>
                <span className="font-medium">
                  {seller.currency} {seller.totalEarnings}
                </span>
              </div>
              <Separator />
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Seller since</span>
                <span className="font-medium">
                  {new Date(seller.createdAt).toLocaleDateString()}
                </span>
              </div>
            </CardContent>
          </Card>

          {/* Status Card */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base font-semibold">
                Account status
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-2">
                <Badge
                  variant="secondary"
                  className={cn(
                    seller.state === "active" && "bg-green-100 text-green-800",
                    seller.state === "pending" && "bg-yellow-100 text-yellow-800",
                    seller.state === "suspended" && "bg-red-100 text-red-800",
                    seller.state === "inactive" && "bg-gray-100 text-gray-800"
                  )}
                >
                  {seller.state.charAt(0).toUpperCase() + seller.state.slice(1)}
                </Badge>
                {seller.verified && (
                  <Badge className="bg-blue-100 text-blue-800">Verified</Badge>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

