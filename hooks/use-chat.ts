// import { client } from "@/lib/hono"
// import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
// import { InferRequestType, InferResponseType } from "hono"

// type ResponseType = InferResponseType<typeof client.api.chat.$post>
// type RequestType = InferRequestType<typeof client.api.chat.$post>["json"]
// export const useChat = () => {
//   return useQuery({
//     queryKey: ["chat"],
//     queryFn: async () => {
//       const res = await client.api.chat.$get()

//       if (!res.ok) throw new Error("Failed")

//       return res.json()
//     },
//   })
// }

// export const useCreateChat = () => {
//   const queryClient = useQueryClient()

//   return useMutation<ResponseType, Error, RequestType>({
//     mutationFn: async (json) => {
//       const response = await client.api.chat.$post({ json })

//       if (!response.ok) {
//         throw new Error("Failed to create chat")
//       }

//       return await response.json()
//     },

//     onSuccess: () => {
//       queryClient.invalidateQueries({ queryKey: ["chat"] })
//     },
//   })
// }