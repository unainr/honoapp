import { Productview } from "@/modules/products/view/product-view"

interface StoreSlugProps {
params: Promise<{
    slug: string
  }>
}
const page = async ({ params }: StoreSlugProps) => {
  const { slug } = await params
  return (
    <Productview slug={slug} />
  )
}

export default page