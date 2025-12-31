"use client";

import { AddressModal } from "@/components/customers/address-modal";
import { Breadcrumb } from "@/components/refine-ui/layout/breadcrumb";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { type CustomerAddress } from "@/providers/customers-data-provider";
import {
  countries,
  languages,
  streamerCategories,
  type Streamer,
} from "@/providers/streamers-data-provider";
import { useForm } from "@refinedev/react-hook-form";
import {
  ChevronRight,
  PencilIcon,
  PlusCircleIcon,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function StreamerCreate() {
  const router = useRouter();
  const [addressModalOpen, setAddressModalOpen] = useState(false);
  const [defaultAddress, setDefaultAddress] = useState<CustomerAddress | null>(
    null
  );

  const {
    refineCore: { onFinish },
    ...form
  } = useForm<Streamer>({
    refineCoreProps: {
      resource: "streamers",
    },
    defaultValues: {
      firstName: "",
      lastName: "",
      displayName: "",
      email: "",
      phone: "",
      phoneCountryCode: "EG",
      language: "en",
      bio: "",
      category: "lifestyle",
      socialLinks: {
        instagram: "",
        youtube: "",
        tiktok: "",
        twitter: "",
        facebook: "",
      },
      commissionRate: 15,
      acceptsMarketing: false,
      notes: "",
      tags: [],
      addresses: [],
      bankAccountName: "",
      bankAccountNumber: "",
      bankName: "",
    },
  });

  const selectedCountryCode = form.watch("phoneCountryCode") || "EG";
  const selectedCountry = countries.find((c) => c.code === selectedCountryCode);

  async function onSubmit(values: Record<string, any>) {
    const streamerData = {
      ...values,
      addresses: defaultAddress ? [defaultAddress] : [],
      defaultAddress: defaultAddress,
    };
    await onFinish(streamerData);
  }

  const handleAddressSave = (address: CustomerAddress) => {
    setDefaultAddress(address);
    form.setValue("addresses", [address]);
  };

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
      </div>

      {/* Content */}
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* Left Column - Main Content */}
            <div className="lg:col-span-2 space-y-4">
              {/* Profile Card */}
              <Card>
                <CardHeader className="pb-4">
                  <CardTitle className="text-base font-semibold">
                    Streamer profile
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <FormField
                    control={form.control}
                    name="displayName"
                    rules={{ required: "Display name is required" }}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm">Display name</FormLabel>
                        <FormControl>
                          <Input {...field} value={field.value || ""} placeholder="@username" />
                        </FormControl>
                        <FormDescription className="text-xs text-muted-foreground">
                          This is the public name that will be shown to viewers.
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="bio"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm">Bio</FormLabel>
                        <FormControl>
                          <Textarea
                            {...field}
                            value={field.value || ""}
                            placeholder="Tell viewers about yourself..."
                            rows={3}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="category"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm">Category</FormLabel>
                        <Select
                          onValueChange={field.onChange}
                          value={field.value || "lifestyle"}
                        >
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select category" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {streamerCategories.map((cat) => (
                              <SelectItem key={cat.code} value={cat.code}>
                                {cat.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </CardContent>
              </Card>

              {/* Personal Details Card */}
              <Card>
                <CardHeader className="pb-4">
                  <CardTitle className="text-base font-semibold">
                    Personal details
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="firstName"
                      rules={{ required: "First name is required" }}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-sm">First name</FormLabel>
                          <FormControl>
                            <Input {...field} value={field.value || ""} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="lastName"
                      rules={{ required: "Last name is required" }}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-sm">Last name</FormLabel>
                          <FormControl>
                            <Input {...field} value={field.value || ""} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="language"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm text-muted-foreground">
                          Language
                        </FormLabel>
                        <Select
                          onValueChange={field.onChange}
                          value={field.value || "en"}
                        >
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select language" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {languages.map((lang) => (
                              <SelectItem key={lang.code} value={lang.code}>
                                {lang.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="email"
                    rules={{
                      required: "Email is required",
                      pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: "Please enter a valid email address",
                      },
                    }}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm">Email</FormLabel>
                        <FormControl>
                          <Input
                            {...field}
                            type="email"
                            value={field.value || ""}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm">Phone number</FormLabel>
                        <FormControl>
                          <div className="flex gap-2">
                            <Select
                              value={selectedCountryCode}
                              onValueChange={(val) =>
                                form.setValue("phoneCountryCode", val)
                              }
                            >
                              <SelectTrigger className="w-[90px] shrink-0">
                                <SelectValue>
                                  {selectedCountry?.flag}
                                </SelectValue>
                              </SelectTrigger>
                              <SelectContent>
                                {countries.map((country) => (
                                  <SelectItem
                                    key={country.code}
                                    value={country.code}
                                  >
                                    {country.flag} {country.phoneCode}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <Input
                              {...field}
                              className="flex-1"
                              value={field.value || ""}
                            />
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="acceptsMarketing"
                    render={({ field }) => (
                      <FormItem className="flex items-center gap-2 space-y-0">
                        <FormControl>
                          <Checkbox
                            checked={field.value}
                            onCheckedChange={field.onChange}
                          />
                        </FormControl>
                        <FormLabel className="text-sm font-normal text-muted-foreground cursor-pointer">
                          Streamer agreed to receive marketing emails.
                        </FormLabel>
                      </FormItem>
                    )}
                  />
                </CardContent>
              </Card>

              {/* Social Links Card */}
              <Card>
                <CardHeader className="pb-4">
                  <CardTitle className="text-base font-semibold">
                    Social links
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <FormField
                    control={form.control}
                    name="socialLinks.instagram"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm">Instagram</FormLabel>
                        <FormControl>
                          <Input {...field} value={field.value || ""} placeholder="@username" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="socialLinks.youtube"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm">YouTube</FormLabel>
                        <FormControl>
                          <Input {...field} value={field.value || ""} placeholder="Channel name" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="socialLinks.tiktok"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm">TikTok</FormLabel>
                        <FormControl>
                          <Input {...field} value={field.value || ""} placeholder="@username" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="socialLinks.twitter"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm">Twitter / X</FormLabel>
                        <FormControl>
                          <Input {...field} value={field.value || ""} placeholder="@username" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="socialLinks.facebook"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm">Facebook</FormLabel>
                        <FormControl>
                          <Input {...field} value={field.value || ""} placeholder="Page name" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </CardContent>
              </Card>

              {/* Commission & Payment Card */}
              <Card>
                <CardHeader className="pb-4">
                  <CardTitle className="text-base font-semibold">
                    Commission & Payment
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <FormField
                    control={form.control}
                    name="commissionRate"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm">Commission rate (%)</FormLabel>
                        <FormControl>
                          <Input
                            {...field}
                            type="number"
                            min="0"
                            max="100"
                            value={field.value || 15}
                            onChange={(e) => field.onChange(Number(e.target.value))}
                          />
                        </FormControl>
                        <FormDescription className="text-xs text-muted-foreground">
                          Streamer&apos;s commission percentage on each sale.
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Separator />

                  <FormField
                    control={form.control}
                    name="bankName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm">Bank name</FormLabel>
                        <FormControl>
                          <Input {...field} value={field.value || ""} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="bankAccountName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm">Account holder name</FormLabel>
                        <FormControl>
                          <Input {...field} value={field.value || ""} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="bankAccountNumber"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm">Account number</FormLabel>
                        <FormControl>
                          <Input {...field} value={field.value || ""} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </CardContent>
              </Card>

              {/* Address Card */}
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-base font-semibold">
                    Address
                  </CardTitle>
                  <p className="text-sm text-muted-foreground">
                    The primary address of this streamer
                  </p>
                </CardHeader>
                <CardContent>
                  {defaultAddress ? (
                    <div className="border rounded-lg p-4">
                      <div className="flex justify-between items-start">
                        <div className="space-y-1 text-sm">
                          <p className="font-medium">
                            {defaultAddress.firstName} {defaultAddress.lastName}
                          </p>
                          <p className="text-muted-foreground">
                            {defaultAddress.address1}
                          </p>
                          {defaultAddress.address2 && (
                            <p className="text-muted-foreground">
                              {defaultAddress.address2}
                            </p>
                          )}
                          <p className="text-muted-foreground">
                            {defaultAddress.city}
                            {defaultAddress.province &&
                              `, ${defaultAddress.province}`}
                            {defaultAddress.zip && ` ${defaultAddress.zip}`}
                          </p>
                          <p className="text-muted-foreground">
                            {defaultAddress.country}
                          </p>
                        </div>
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          onClick={() => setAddressModalOpen(true)}
                        >
                          <PencilIcon className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <Button
                      type="button"
                      variant="ghost"
                      className="w-full justify-between h-auto py-3 px-4 border rounded-lg hover:bg-muted/50"
                      onClick={() => setAddressModalOpen(true)}
                    >
                      <span className="flex items-center gap-2 text-sm">
                        <PlusCircleIcon className="h-4 w-4" />
                        Add address
                      </span>
                      <ChevronRight className="h-4 w-4 rtl:rotate-180" />
                    </Button>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Right Column - Sidebar */}
            <div className="space-y-4">
              {/* Notes Card */}
              <Card>
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base font-semibold">
                      Notes
                    </CardTitle>
                    <Button type="button" variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground">
                      <PencilIcon className="h-4 w-4" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <FormField
                    control={form.control}
                    name="notes"
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <textarea
                            {...field}
                            value={field.value || ""}
                            placeholder="Add a note..."
                            className="w-full min-h-[60px] text-sm resize-none border-0 bg-transparent focus:outline-none focus:ring-0"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <p className="text-xs text-muted-foreground">
                    Notes are private and won&apos;t be shared with the streamer.
                  </p>
                </CardContent>
              </Card>

              {/* Tags Card */}
              <Card>
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base font-semibold">
                      Tags
                    </CardTitle>
                    <Button type="button" variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground">
                      <PencilIcon className="h-4 w-4" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <Input
                    placeholder="Add tags..."
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        const value = e.currentTarget.value.trim();
                        if (value) {
                          const currentTags = form.getValues("tags") || [];
                          if (!currentTags.includes(value)) {
                            form.setValue("tags", [...currentTags, value]);
                          }
                          e.currentTarget.value = "";
                        }
                      }
                    }}
                  />
                  <div className="flex flex-wrap gap-1 mt-2">
                    {(form.watch("tags") || []).map(
                      (tag: string, index: number) => (
                        <span
                          key={index}
                          className="inline-flex items-center gap-1 px-2 py-1 bg-muted rounded-md text-xs"
                        >
                          {tag}
                          <button
                            type="button"
                            onClick={() => {
                              const currentTags = form.getValues("tags") || [];
                              form.setValue(
                                "tags",
                                currentTags.filter(
                                  (_: string, i: number) => i !== index
                                )
                              );
                            }}
                            className="hover:text-destructive"
                          >
                            ×
                          </button>
                        </span>
                      )
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Form Actions */}
          <div className="flex justify-end gap-2 mt-6 pb-6">
            <Button type="button" variant="outline" onClick={() => router.back()}>
              Discard
            </Button>
            <Button type="submit" disabled={form.formState.isSubmitting}>
              {form.formState.isSubmitting ? "Saving..." : "Save"}
            </Button>
          </div>
        </form>
      </Form>

      {/* Address Modal */}
      <AddressModal
        open={addressModalOpen}
        onOpenChange={setAddressModalOpen}
        onSave={handleAddressSave}
        initialData={defaultAddress}
      />
    </div>
  );
}

