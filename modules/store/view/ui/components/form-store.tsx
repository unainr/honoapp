"use client";

import * as React from "react";
import { Controller, useForm } from "react-hook-form";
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
import { HugeiconsIcon } from "@hugeicons/react";
import { CircleCheckIcon, Upload01Icon } from "@hugeicons/core-free-icons";
import { Progress } from "@/components/ui/progress";
import { ImageUpload } from "@/lib/image-upload";
import { useCreateStore } from "@/modules/store/hooks/use-create-store";

// =====================
// ZOD SCHEMA
// =====================

const storeSchema = z.object({
	name: z
		.string()
		.min(2, "Store name must be at least 2 characters")
		.max(50, "Store name too long"),

	description: z.string().optional(),

	logo: z.string().url("Must be a valid URL").optional().or(z.literal("")),
});

type StoreFormValues = z.infer<typeof storeSchema>;

// =====================
// COMPONENT
// =====================

export function CreateStoreForm() {
	const { mutate: createStore, isPending } = useCreateStore();
	const [imageUploading, setImageUploading] = React.useState(false);
	const [Loading, setIsLoading] = React.useState(false);

	const form = useForm<StoreFormValues>({
		resolver: zodResolver(storeSchema),
		defaultValues: {
			name: "",
			description: "",
			logo: "",
		},
	});

	const onSubmit = (data: StoreFormValues) => {
		createStore(data, {
			onSuccess: () => {
				toast.success("Store created successfully!");
				form.reset();
			},
			onError: () => {
				toast.error("Failed to create store");
			},
		});
	};
	const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
		const file = e.target.files?.[0];
		if (!file) return;
		setImageUploading(true);
		try {
			const url = await ImageUpload(file);
			if (url) {
				form.setValue("logo", url);
				toast.success("Image uploaded");
			} else {
				toast.error("Failed to upload image");
			}
		} catch {
			toast.error("Error uploading image");
		} finally {
			setImageUploading(false);
		}
	};
	return (
		<Card className="w-full max-w-md">
			<CardHeader>
				<CardTitle>Create Your Store</CardTitle>
				<CardDescription>
					Start selling instantly with a shareable store link.
				</CardDescription>
			</CardHeader>

			<CardContent>
				<form onSubmit={form.handleSubmit(onSubmit)}>
					<FieldGroup className="space-y-4">
						{/* STORE NAME */}
						<Field>
							<FieldLabel>Store Name</FieldLabel>
							<Input
								placeholder="My Awesome Store"
								{...form.register("name")}
							/>
							{form.formState.errors.name && (
								<FieldError errors={[form.formState.errors.name]} />
							)}
						</Field>

						{/* DESCRIPTION */}
						<Field>
							<FieldLabel>Description</FieldLabel>
							<InputGroupTextarea
								rows={4}
								placeholder="Tell people what you sell..."
								{...form.register("description")}
							/>
							<FieldDescription>
								Optional but helps customers understand your store.
							</FieldDescription>
						</Field>

						{/* LOGO */}
						<div className="space-y-2">
							<label className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-widest">
								Banner Image
							</label>
							<label className="flex items-center gap-3 px-4 py-3 rounded-xl border border-dashed border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 cursor-pointer hover:border-indigo-400 hover:bg-indigo-50/50 dark:hover:bg-indigo-500/5 transition-all group">
								<div className="w-8 h-8 rounded-lg bg-zinc-100 dark:bg-zinc-700 flex items-center justify-center shrink-0">
									{imageUploading ? (
										<Spinner />
									) : (
										<HugeiconsIcon icon={Upload01Icon} strokeWidth={2} />
									)}
								</div>
								<div>
									<p className="text-sm text-zinc-500 group-hover:text-zinc-700 dark:group-hover:text-zinc-300 transition-colors">
										{imageUploading ? "Uploading…" : "Click to upload banner"}
									</p>
									<p className="text-xs text-zinc-400">
										PNG, JPG, WEBP up to 5MB
									</p>
								</div>
								<Input
									type="file"
									accept="image/*"
									onChange={handleImageUpload}
									disabled={imageUploading}
									className="hidden"
								/>
							</label>
							<Controller
								name="logo"
								control={form.control}
								render={({ field, fieldState }) => (
									<Field data-invalid={fieldState.invalid}>
										<Input {...field} type="hidden" />
										{field.value && (
											<div className="flex items-center gap-2 text-xs text-emerald-600 dark:text-emerald-400">
												<HugeiconsIcon icon={CircleCheckIcon} strokeWidth={2} />

												<span>Banner uploaded</span>
												<Progress value={100} className="flex-1 h-1" />
											</div>
										)}
										{fieldState.invalid && (
											<FieldError errors={[fieldState.error]} />
										)}
									</Field>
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
					disabled={isPending  || imageUploading}>
					{isPending ? "Creating..." : "Create Store"}
				</Button>
			</CardFooter>
		</Card>
	);
}
