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
import { cn } from "@/lib/utils";
import {
  countries,
  languages,
  type Customer,
  type CustomerAddress,
} from "@/providers/customers-data-provider";
import { useBack } from "@refinedev/core";
import { useForm } from "@refinedev/react-hook-form";
import {
  ArrowLeftIcon,
  ChevronRight,
  PencilIcon,
  PlusCircleIcon,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function CustomerEdit() {
  const router = useRouter();
  const back = useBack();
  const [addressModalOpen, setAddressModalOpen] = useState(false);
  const [defaultAddress, setDefaultAddress] = useState<CustomerAddress | null>(
    null
  );

  const {
    refineCore: { onFinish, queryResult },
    ...form
  } = useForm<Customer>({
    refineCoreProps: {
      resource: "customers",
      action: "edit",
    },
  });

  const customerData = queryResult?.data?.data;

  // Set default address from loaded customer data
  useEffect(() => {
    if (customerData?.defaultAddress) {
      setDefaultAddress(customerData.defaultAddress);
    }
  }, [customerData]);

  const selectedCountryCode = form.watch("phoneCountryCode") || "EG";
  const selectedCountry = countries.find((c) => c.code === selectedCountryCode);

  async function onSubmit(values: Record<string, any>) {
    const customerUpdateData = {
      ...values,
      addresses: defaultAddress ? [defaultAddress] : [],
      defaultAddress: defaultAddress,
    };
    await onFinish(customerUpdateData);
  }

  const handleAddressSave = (address: CustomerAddress) => {
    setDefaultAddress(address);
    form.setValue("addresses", [address]);
  };

  if (queryResult?.isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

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
              {/* Customer Overview Card */}
              <Card>
                <CardHeader className="pb-4">
                  <CardTitle className="text-base font-semibold">
                    Customer overview
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Name Row */}
                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="firstName"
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

                  {/* Language */}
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
                        <FormDescription className="text-xs text-muted-foreground">
                          This customer will receive notifications in this
                          language.
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Email */}
                  <FormField
                    control={form.control}
                    name="email"
                    rules={{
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

                  {/* Phone */}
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

                  {/* Marketing Checkboxes */}
                  <div className="space-y-3 pt-2">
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
                            Customer agreed to receive marketing emails.
                          </FormLabel>
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="acceptsSmsMarketing"
                      render={({ field }) => (
                        <FormItem className="flex items-center gap-2 space-y-0">
                          <FormControl>
                            <Checkbox
                              checked={field.value}
                              onCheckedChange={field.onChange}
                            />
                          </FormControl>
                          <FormLabel className="text-sm font-normal text-muted-foreground cursor-pointer">
                            Customer agreed to receive SMS marketing text
                            messages.
                          </FormLabel>
                        </FormItem>
                      )}
                    />
                  </div>

                  {/* Marketing Notice */}
                  <p className="text-sm text-muted-foreground pt-2 border-t">
                    You should ask your customers for permission before you
                    subscribe them to your marketing emails or SMS.
                  </p>
                </CardContent>
              </Card>

              {/* Default Address Card */}
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-base font-semibold">
                    Default address
                  </CardTitle>
                  <p className="text-sm text-muted-foreground">
                    The primary address of this customer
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
                          {defaultAddress.company && (
                            <p className="text-muted-foreground">
                              {defaultAddress.company}
                            </p>
                          )}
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
                          {defaultAddress.phone && (
                            <p className="text-muted-foreground">
                              {defaultAddress.phone}
                            </p>
                          )}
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

              {/* Tax Details Card */}
              <Card>
                <CardHeader className="pb-4">
                  <CardTitle className="text-base font-semibold">
                    Tax details
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <FormField
                    control={form.control}
                    name="taxExempt"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm">Tax settings</FormLabel>
                        <Select
                          onValueChange={(val) =>
                            field.onChange(val === "exempt")
                          }
                          value={field.value ? "exempt" : "collect"}
                        >
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="collect">Collect tax</SelectItem>
                            <SelectItem value="exempt">Tax exempt</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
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
                    Notes are private and won&apos;t be shared with the
                    customer.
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

              {/* Customer Stats */}
              {customerData && (
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base font-semibold">
                      Customer stats
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Orders</span>
                      <span className="font-medium">{customerData.ordersCount}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Amount spent</span>
                      <span className="font-medium">
                        {customerData.currency} {customerData.totalSpent}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Customer since</span>
                      <span className="font-medium">
                        {new Date(customerData.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              )}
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
        title={defaultAddress ? "Edit address" : "Add default address"}
      />
    </div>
  );
}

