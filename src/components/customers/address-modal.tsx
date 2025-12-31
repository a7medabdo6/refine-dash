"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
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
import { cn } from "@/lib/utils";
import {
  countries,
  type CustomerAddress,
} from "@/providers/customers-data-provider";
import { zodResolver } from "@hookform/resolvers/zod";
import { Search } from "lucide-react";
import { useEffect, useMemo } from "react";
import { useForm } from "react-hook-form";
import * as z from "zod";

const addressSchema = z.object({
  country: z.string().min(1, "Country is required"),
  firstName: z.string().optional(),
  lastName: z.string().optional(),
  company: z.string().optional(),
  address1: z.string().min(1, "Address is required"),
  address2: z.string().optional(),
  city: z.string().min(1, "City is required"),
  province: z.string().optional(),
  zip: z.string().optional(),
  phone: z.string().optional(),
  phoneCountryCode: z.string().optional(),
});

type AddressFormValues = z.infer<typeof addressSchema>;

type AddressModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (address: CustomerAddress) => void;
  initialData?: CustomerAddress | null;
  title?: string;
};

export function AddressModal({
  open,
  onOpenChange,
  onSave,
  initialData,
  title = "Add default address",
}: AddressModalProps) {
  const form = useForm<AddressFormValues>({
    resolver: zodResolver(addressSchema),
    defaultValues: {
      country: initialData?.countryCode || "EG",
      firstName: initialData?.firstName || "",
      lastName: initialData?.lastName || "",
      company: initialData?.company || "",
      address1: initialData?.address1 || "",
      address2: initialData?.address2 || "",
      city: initialData?.city || "",
      province: initialData?.provinceCode || "",
      zip: initialData?.zip || "",
      phone: initialData?.phone || "",
      phoneCountryCode: initialData?.countryCode || "EG",
    },
  });

  // Reset form when modal opens with new data
  useEffect(() => {
    if (open) {
      form.reset({
        country: initialData?.countryCode || "EG",
        firstName: initialData?.firstName || "",
        lastName: initialData?.lastName || "",
        company: initialData?.company || "",
        address1: initialData?.address1 || "",
        address2: initialData?.address2 || "",
        city: initialData?.city || "",
        province: initialData?.provinceCode || "",
        zip: initialData?.zip || "",
        phone: initialData?.phone || "",
        phoneCountryCode: initialData?.countryCode || "EG",
      });
    }
  }, [open, initialData, form]);

  const selectedCountryCode = form.watch("country");

  const selectedCountry = useMemo(() => {
    return countries.find((c) => c.code === selectedCountryCode);
  }, [selectedCountryCode]);

  const provinces = selectedCountry?.provinces || [];

  const onSubmit = (values: AddressFormValues) => {
    const country = countries.find((c) => c.code === values.country);
    const province = provinces.find((p) => p.code === values.province);

    const address: CustomerAddress = {
      id: initialData?.id || `addr-${Date.now()}`,
      firstName: values.firstName || "",
      lastName: values.lastName || "",
      company: values.company,
      address1: values.address1,
      address2: values.address2,
      city: values.city,
      province: province?.name,
      provinceCode: values.province,
      country: country?.name || "",
      countryCode: values.country,
      zip: values.zip,
      phone: values.phone,
      isDefault: initialData?.isDefault ?? true,
    };

    onSave(address);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className={cn("sm:max-w-[600px]", "max-h-[90vh]", "overflow-y-auto")}>
        <DialogHeader>
          <DialogTitle className="text-lg font-semibold">{title}</DialogTitle>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            {/* Country */}
            <FormField
              control={form.control}
              name="country"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm text-muted-foreground">
                    Country/region
                  </FormLabel>
                  <Select
                    onValueChange={(value) => {
                      field.onChange(value);
                      form.setValue("province", "");
                      form.setValue("phoneCountryCode", value);
                    }}
                    value={field.value}
                  >
                    <FormControl>
                      <SelectTrigger className="bg-background">
                        <SelectValue placeholder="Select a country" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {countries.map((country) => (
                        <SelectItem key={country.code} value={country.code}>
                          {country.flag} {country.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Name Row */}
            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="firstName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm text-muted-foreground">
                      First name
                    </FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        className="bg-background"
                        placeholder=""
                      />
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
                    <FormLabel className="text-sm text-muted-foreground">
                      Last name
                    </FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        className="bg-background"
                        placeholder=""
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Company */}
            <FormField
              control={form.control}
              name="company"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm text-muted-foreground">
                    Company
                  </FormLabel>
                  <FormControl>
                    <Input
                      {...field}
                      className="bg-background"
                      placeholder=""
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Address */}
            <FormField
              control={form.control}
              name="address1"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm text-muted-foreground">
                    Address
                  </FormLabel>
                  <FormControl>
                    <div className="relative">
                      <Search className="absolute ltr:left-3 rtl:right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        {...field}
                        className="bg-background ltr:pl-10 rtl:pr-10"
                        placeholder=""
                      />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Apartment */}
            <FormField
              control={form.control}
              name="address2"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm text-muted-foreground">
                    Apartment, suite, etc
                  </FormLabel>
                  <FormControl>
                    <Input
                      {...field}
                      className="bg-background"
                      placeholder=""
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* City and Province Row */}
            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="city"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm text-muted-foreground">
                      City
                    </FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        className="bg-background"
                        placeholder=""
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="province"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm text-muted-foreground">
                      Governorate
                    </FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger className="bg-background">
                          <SelectValue placeholder="Select a governorate" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {provinces.map((province) => (
                          <SelectItem key={province.code} value={province.code}>
                            {province.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Postal Code */}
            <FormField
              control={form.control}
              name="zip"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm text-muted-foreground">
                    Postal code
                  </FormLabel>
                  <FormControl>
                    <Input
                      {...field}
                      className="bg-background"
                      placeholder=""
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
                  <FormLabel className="text-sm text-muted-foreground">
                    Phone
                  </FormLabel>
                  <FormControl>
                    <div className="flex gap-2">
                      <Select
                        value={form.watch("phoneCountryCode")}
                        onValueChange={(val) =>
                          form.setValue("phoneCountryCode", val)
                        }
                      >
                        <SelectTrigger className="w-[90px] shrink-0 bg-background">
                          <SelectValue>
                            {selectedCountry?.flag}{" "}
                          </SelectValue>
                        </SelectTrigger>
                        <SelectContent>
                          {countries.map((country) => (
                            <SelectItem key={country.code} value={country.code}>
                              {country.flag} {country.phoneCode}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <Input
                        {...field}
                        className="flex-1 bg-background"
                        placeholder=""
                      />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Actions */}
            <div className="flex justify-end gap-2 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenChange(false)}
              >
                Cancel
              </Button>
              <Button type="submit">Save</Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}

AddressModal.displayName = "AddressModal";

