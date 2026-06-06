import { client } from "@/lib/hono";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { InferRequestType, InferResponseType } from "hono";

type ResponseType = InferResponseType<typeof client.api.store.$post>;
type RequestType = InferRequestType<typeof client.api.store.$post>["json"];

export const useCreateStore = () => {
    const queryClient = useQueryClient()
     return useMutation<ResponseType, Error, RequestType>({
            mutationFn: async (json) => {
                const response = await client.api.store.$post({ json });
    
                if (!response.ok) {
                    throw new Error("Failed to create store");
                }
    
                return await response.json();
            },
    
            onSuccess: () => {
                queryClient.invalidateQueries({ queryKey: ["store"] });
            },
        });
}