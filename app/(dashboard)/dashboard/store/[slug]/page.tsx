import { StoreView } from "@/modules/store/view/store-view"
interface StoreSlugProps {
params: Promise<{
    slug: string
  }>
}
const StoreSlug = async ({ params }: StoreSlugProps) => {
    const {slug} = await params
  return (
    <div>
        <StoreView slug={slug} />
    </div>
  )
}

export default StoreSlug