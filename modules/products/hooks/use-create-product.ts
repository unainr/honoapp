import { client } from "@/lib/hono"
import { InferRequestType, InferResponseType } from "hono/client"
import { useMutation, useQueryClient } from "@tanstack/react-query"

type ResponseType = InferResponseType<typeof client.api.products.$post, 201>
type RequestType = InferRequestType<typeof client.api.products.$post>["json"]

export const useCreateProduct = () => {
  const queryClient = useQueryClient()

  return useMutation<ResponseType, Error, RequestType>({
    mutationFn: async (json) => {
      const res = await client.api.products.$post({ json })
      if (!res.ok) throw new Error("Failed to create product")
      return res.json()
    },
    onSuccess: (data) => {
      // invalidate products list for this store
      queryClient.invalidateQueries({
        queryKey: ["products", data.storeId],
      })
    },
  })
}