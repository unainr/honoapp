'use client'
import { useStoreById } from "@/modules/store/hooks/use-store-id";
import { CreateProductForm } from "./ui/components/product-form";
import { notFound } from "next/navigation";

export const Productview = ({slug}:{slug:string}) => {
    const { data: stores, isLoading } = useStoreById(slug);
      if (isLoading) return <div>Loading...</div>;
       if (!stores) notFound()
  return (
    <div className="flex items-center justify-center min-h-screen p-4">
      <CreateProductForm storeId={stores.id} />
    </div>
  )
}
