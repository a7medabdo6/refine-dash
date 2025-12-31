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
import type { Streamer } from "@/providers/streamers-data-provider";
import { streamerCategories } from "@/providers/streamers-data-provider";
import { useBack, useShow } from "@refinedev/core";
import { ArrowLeftIcon, CheckCircle, Instagram, Mail, MapPin, Phone, Star, Youtube } from "lucide-react";

export default function StreamerShow() {
  const back = useBack();
  const { queryResult } = useShow<Streamer>({
    resource: "streamers",
  });

  const streamer = queryResult?.data?.data;
  const isLoading = queryResult?.isLoading;

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!streamer) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-muted-foreground">Streamer not found</p>
      </div>
    );
  }

  const initials = streamer.displayName.substring(0, 2).toUpperCase();
  const category = streamerCategories.find((c) => c.code === streamer.category);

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
                <AvatarFallback className="bg-purple-100 text-purple-700">
                  {initials}
                </AvatarFallback>
              </Avatar>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-xl font-semibold">{streamer.displayName}</h2>
                  {streamer.verified && (
                    <CheckCircle className="h-5 w-5 text-blue-500 fill-blue-500" />
                  )}
                  {streamer.featuredStreamer && (
                    <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
                  )}
                </div>
                <p className="text-sm text-muted-foreground">
                  {streamer.firstName} {streamer.lastName}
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
          {/* Profile Card */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base font-semibold">
                Streamer profile
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Display name</p>
                  <p className="font-medium">{streamer.displayName}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Category</p>
                  <Badge variant="outline" className="mt-1">
                    {category?.name || streamer.category}
                  </Badge>
                </div>
              </div>

              {streamer.bio && (
                <>
                  <Separator />
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Bio</p>
                    <p className="text-sm">{streamer.bio}</p>
                  </div>
                </>
              )}

              <Separator />

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Full name</p>
                  <p className="font-medium">
                    {streamer.firstName} {streamer.lastName}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Language</p>
                  <p className="font-medium capitalize">{streamer.language}</p>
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
                <span className="text-sm">{streamer.email || "No email"}</span>
              </div>
              {streamer.phone && (
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">{streamer.phone}</span>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Social Links Card */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base font-semibold">
                Social links
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {streamer.socialLinks?.instagram && (
                <div className="flex items-center gap-2">
                  <Instagram className="h-4 w-4 text-pink-500" />
                  <span className="text-sm">{streamer.socialLinks.instagram}</span>
                </div>
              )}
              {streamer.socialLinks?.youtube && (
                <div className="flex items-center gap-2">
                  <Youtube className="h-4 w-4 text-red-500" />
                  <span className="text-sm">{streamer.socialLinks.youtube}</span>
                </div>
              )}
              {streamer.socialLinks?.tiktok && (
                <div className="flex items-center gap-2">
                  <span className="h-4 w-4 text-xs font-bold">TT</span>
                  <span className="text-sm">{streamer.socialLinks.tiktok}</span>
                </div>
              )}
              {streamer.socialLinks?.twitter && (
                <div className="flex items-center gap-2">
                  <span className="h-4 w-4 text-xs font-bold">X</span>
                  <span className="text-sm">{streamer.socialLinks.twitter}</span>
                </div>
              )}
              {streamer.socialLinks?.facebook && (
                <div className="flex items-center gap-2">
                  <span className="h-4 w-4 text-xs font-bold text-blue-600">f</span>
                  <span className="text-sm">{streamer.socialLinks.facebook}</span>
                </div>
              )}
              {!streamer.socialLinks?.instagram &&
                !streamer.socialLinks?.youtube &&
                !streamer.socialLinks?.tiktok &&
                !streamer.socialLinks?.twitter &&
                !streamer.socialLinks?.facebook && (
                  <p className="text-sm text-muted-foreground">No social links</p>
                )}
            </CardContent>
          </Card>

          {/* Address Card */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base font-semibold">Address</CardTitle>
            </CardHeader>
            <CardContent>
              {streamer.defaultAddress ? (
                <div className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 text-muted-foreground mt-1" />
                  <div className="space-y-1 text-sm">
                    <p className="font-medium">
                      {streamer.defaultAddress.firstName}{" "}
                      {streamer.defaultAddress.lastName}
                    </p>
                    <p className="text-muted-foreground">
                      {streamer.defaultAddress.address1}
                    </p>
                    {streamer.defaultAddress.address2 && (
                      <p className="text-muted-foreground">
                        {streamer.defaultAddress.address2}
                      </p>
                    )}
                    <p className="text-muted-foreground">
                      {streamer.defaultAddress.city}
                      {streamer.defaultAddress.province &&
                        `, ${streamer.defaultAddress.province}`}
                      {streamer.defaultAddress.zip &&
                        ` ${streamer.defaultAddress.zip}`}
                    </p>
                    <p className="text-muted-foreground">
                      {streamer.defaultAddress.country}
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
                  <p className="font-medium">{streamer.commissionRate}%</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Bank name</p>
                  <p className="font-medium">{streamer.bankName || "-"}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Account holder</p>
                  <p className="font-medium">{streamer.bankAccountName || "-"}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Account number</p>
                  <p className="font-medium">{streamer.bankAccountNumber || "-"}</p>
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
              {streamer.notes ? (
                <p className="text-sm">{streamer.notes}</p>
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
              {streamer.tags && streamer.tags.length > 0 ? (
                <div className="flex flex-wrap gap-1">
                  {streamer.tags.map((tag, index) => (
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
                Streamer stats
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Followers</span>
                <span className="font-medium">{streamer.followersCount.toLocaleString()}</span>
              </div>
              <Separator />
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Streams</span>
                <span className="font-medium">{streamer.streamsCount}</span>
              </div>
              <Separator />
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Total views</span>
                <span className="font-medium">{streamer.totalViews}</span>
              </div>
              <Separator />
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Total earnings</span>
                <span className="font-medium">
                  {streamer.currency} {streamer.totalEarnings}
                </span>
              </div>
              <Separator />
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Member since</span>
                <span className="font-medium">
                  {new Date(streamer.createdAt).toLocaleDateString()}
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
              <div className="flex flex-wrap items-center gap-2">
                <Badge
                  variant="secondary"
                  className={cn(
                    streamer.state === "active" && "bg-green-100 text-green-800",
                    streamer.state === "pending" && "bg-yellow-100 text-yellow-800",
                    streamer.state === "suspended" && "bg-red-100 text-red-800",
                    streamer.state === "inactive" && "bg-gray-100 text-gray-800"
                  )}
                >
                  {streamer.state.charAt(0).toUpperCase() + streamer.state.slice(1)}
                </Badge>
                {streamer.verified && (
                  <Badge className="bg-blue-100 text-blue-800">Verified</Badge>
                )}
                {streamer.featuredStreamer && (
                  <Badge className="bg-yellow-100 text-yellow-800">Featured</Badge>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

