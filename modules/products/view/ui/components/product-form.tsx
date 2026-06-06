"use client";

import * as React from "react";
import { Controller, useForm, type Resolver } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldError,
  FieldDescription,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { InputGroupTextarea } from "@/components/ui/input-group";
import { Spinner } from "@/components/ui/spinner";
import { Progress } from "@/components/ui/progress";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Upload01Icon,
  CircleCheckIcon,
  Package01Icon,
  GridViewIcon,
} from "@hugeicons/core-free-icons";
import { ImageUpload } from "@/lib/image-upload";
import { useCreateProduct } from "@/modules/products/hooks/use-create-product";

// ─── schema ───────────────────────────────────────────────────────────────────

const productSchema = z.object({
  name: z
    .string()
    .min(3, "Product name must be at least 3 characters")
    .max(200, "Product name too long"),
  description: z.string().optional(),
  price: z
    .string()
    .min(1, "Price is required")
    .refine((v) => !isNaN(parseFloat(v)) && parseFloat(v) >= 0, {
      message: "Enter a valid price",
    }),
  stock: z
    .string()
    .optional()
    .refine((v) => !v || (!isNaN(parseInt(v)) && parseInt(v) >= 0), {
      message: "Enter a valid stock number",
    }),
  widgetEnabled: z.boolean(),   // ← remove .default()
  isActive: z.boolean(),        // ← remove .default()
  images: z.array(z.string().url()).max(5, "Maximum 5 images"),  // ← remove .default()
});

type ProductFormValues = z.infer<typeof productSchema>;

// ─── image upload row ─────────────────────────────────────────────────────────

interface MultiImageUploadProps {
  value: string[];
  onChange: (urls: string[]) => void;
}

function MultiImageUpload({ value, onChange }: MultiImageUploadProps) {
  const [uploading, setUploading] = React.useState(false);

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    if (!files.length) return;
    const remaining = 5 - value.length;
    if (remaining <= 0) return;
    setUploading(true);
    try {
      const uploaded = await Promise.all(
        files.slice(0, remaining).map((f) => ImageUpload(f))
      );
      const urls = uploaded.filter(Boolean) as string[];
      if (urls.length) {
        onChange([...value, ...urls]);
        toast.success(`${urls.length} image${urls.length > 1 ? "s" : ""} uploaded`);
      }
    } catch {
      toast.error("Failed to upload images");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }

  function remove(index: number) {
    onChange(value.filter((_, i) => i !== index));
  }

  return (
    <div className="space-y-3">
      {/* upload trigger */}
      <label className="flex items-center gap-3 px-4 py-3 rounded-xl border border-dashed border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 cursor-pointer hover:border-indigo-400 hover:bg-indigo-50/50 dark:hover:bg-indigo-500/5 transition-all group">
        <div className="w-8 h-8 rounded-lg bg-zinc-100 dark:bg-zinc-700 flex items-center justify-center shrink-0">
          {uploading ? (
            <Spinner />
          ) : (
            <HugeiconsIcon icon={Upload01Icon} strokeWidth={2} />
          )}
        </div>
        <div>
          <p className="text-sm text-zinc-500 group-hover:text-zinc-700 dark:group-hover:text-zinc-300 transition-colors">
            {uploading ? "Uploading…" : `Click to upload images (${value.length}/5)`}
          </p>
          <p className="text-xs text-zinc-400">PNG, JPG, WEBP up to 5MB</p>
        </div>
        <Input
          type="file"
          accept="image/*"
          multiple
          onChange={handleFile}
          disabled={uploading || value.length >= 5}
          className="hidden"
        />
      </label>

      {/* uploaded previews */}
      {value.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {value.map((url, i) => (
            <div key={i} className="relative w-16 h-16 rounded-lg overflow-hidden border border-zinc-200 dark:border-zinc-700 group">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={url} alt={`Product ${i + 1}`} className="w-full h-full object-cover" />
              <button
                type="button"
                onClick={() => remove(i)}
                className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xs font-medium"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}

      {/* progress bar when all 5 uploaded */}
      {value.length > 0 && (
        <div className="flex items-center gap-2 text-xs text-emerald-600 dark:text-emerald-400">
          <HugeiconsIcon icon={CircleCheckIcon} strokeWidth={2} />
          <span>{value.length} image{value.length > 1 ? "s" : ""} uploaded</span>
          <Progress value={(value.length / 5) * 100} className="flex-1 h-1" />
        </div>
      )}
    </div>
  );
}

// ─── toggle ───────────────────────────────────────────────────────────────────

interface ToggleFieldProps {
  id: string;
  label: string;
  description: string;
  checked: boolean;
  onChange: (val: boolean) => void;
}

function ToggleField({ id, label, description, checked, onChange }: ToggleFieldProps) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-xl border border-zinc-200 dark:border-zinc-700 px-4 py-3">
      <div>
        <p className="text-sm font-medium">{label}</p>
        <p className="text-xs text-zinc-400 mt-0.5">{description}</p>
      </div>
      <button
        type="button"
        role="switch"
        id={id}
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
          checked ? "bg-indigo-500" : "bg-zinc-200 dark:bg-zinc-700"
        }`}
      >
        <span
          className={`inline-block h-3.5 w-3.5 rounded-full bg-white shadow-sm transform transition-transform ${
            checked ? "translate-x-[18px]" : "translate-x-[3px]"
          }`}
        />
      </button>
    </div>
  );
}

// ─── main form ────────────────────────────────────────────────────────────────

interface CreateProductFormProps {
  storeId: string;
}

export function CreateProductForm({ storeId }: CreateProductFormProps) {
  const { mutate: createProduct, isPending } = useCreateProduct();

  const form = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      name: "",
      description: "",
      price: "",
      stock: "0",
      widgetEnabled: false,
      isActive: true,
      images: [],
    },
  });

  function onSubmit(data: ProductFormValues) {
    createProduct(
      { ...data, storeId },
      {
        onSuccess: () => {
          toast.success("Product created!");
          form.reset();
        },
        onError: () => {
          toast.error("Failed to create product");
        },
      }
    );
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Add a Product</CardTitle>
        <CardDescription>
          Fill in the details. Buyers will see this on your store page.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <FieldGroup className="space-y-4">

            {/* images */}
            <Field>
              <FieldLabel>Product Images</FieldLabel>
              <Controller
                name="images"
                control={form.control}
                render={({ field, fieldState }) => (
                  <>
                    <MultiImageUpload
                      value={field.value}
                      onChange={field.onChange}
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </>
                )}
              />
              <FieldDescription>Up to 5 images. First one is the cover.</FieldDescription>
            </Field>

            {/* name */}
            <Field>
              <FieldLabel>Product Name</FieldLabel>
              <Input
                placeholder="Handmade soy candle"
                {...form.register("name")}
              />
              {form.formState.errors.name && (
                <FieldError errors={[form.formState.errors.name]} />
              )}
            </Field>

            {/* price + stock */}
            <div className="grid grid-cols-2 gap-3">
              <Field>
                <FieldLabel>Price ($)</FieldLabel>
                <Input
                  type="number"
                  min="0"
                  step="0.01"
                  placeholder="12.00"
                  {...form.register("price")}
                />
                {form.formState.errors.price && (
                  <FieldError errors={[form.formState.errors.price]} />
                )}
              </Field>

              <Field>
                <FieldLabel>Stock</FieldLabel>
                <Input
                  type="number"
                  min="0"
                  placeholder="50"
                  {...form.register("stock")}
                />
                {form.formState.errors.stock && (
                  <FieldError errors={[form.formState.errors.stock]} />
                )}
              </Field>
            </div>

            {/* description */}
            <Field>
              <FieldLabel>Description</FieldLabel>
              <InputGroupTextarea
                rows={4}
                placeholder="Describe your product — materials, size, use case..."
                {...form.register("description")}
              />
              <FieldDescription>
                Optional but helps buyers make a decision.
              </FieldDescription>
            </Field>

            {/* toggles */}
            <div className="grid grid-cols-2 gap-3">
              <Controller
                name="isActive"
                control={form.control}
                render={({ field }) => (
                  <ToggleField
                    id="is-active"
                    label="Active"
                    description="Visible on store"
                    checked={field.value}
                    onChange={field.onChange}
                  />
                )}
              />
              <Controller
                name="widgetEnabled"
                control={form.control}
                render={({ field }) => (
                  <ToggleField
                    id="widget-enabled"
                    label="Widget"
                    description="Embed on sites"
                    checked={field.value}
                    onChange={field.onChange}
                  />
                )}
              />
            </div>

          </FieldGroup>
        </form>
      </CardContent>

      <CardFooter className="flex justify-between">
        <Button type="button" variant="outline" onClick={() => form.reset()}>
          Reset
        </Button>
        <Button
          variant="primary"
          type="submit"
          onClick={form.handleSubmit(onSubmit)}
          disabled={isPending}
        >
          {isPending ? "Saving..." : "Save Product"}
        </Button>
      </CardFooter>
    </Card>
  );
}