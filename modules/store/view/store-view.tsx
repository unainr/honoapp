'use client'
import React from 'react'
import { useStoreById } from '../hooks/use-store-id';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export const StoreView = ({slug}:{slug:string}) => {
  const { data: stores, isLoading } = useStoreById(slug);''
  if (isLoading) return <div>Loading...</div>;
  return (
    <div>
      {
        stores?.name
       
      }
       <Button asChild>
  <Link href={`/dashboard/store/${stores?.slug}/products`}>
    Add Product
  </Link>
</Button>
    </div>
  )
}