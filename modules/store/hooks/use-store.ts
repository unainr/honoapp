
// import { client } from "@/lib/hono";
// import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
// import { InferRequestType, InferResponseType } from "hono";

// type ResponseType = InferResponseType<typeof client.api.store.$post>;
// type RequestType = InferRequestType<typeof client.api.store.$post>["json"];
// type Store = InferResponseType<typeof client.api.store.$get, 200>;
// type StoreItem = InferResponseType<typeof client.api.store[":slug"]["$get"], 200>;
// export const useStore = () => {
// 	return useQuery<Store, Error>({
// 		queryKey: ["store"],
// 		queryFn: async () => {
// 			const res = await client.api.store.$get();
// 			if (!res.ok) throw new Error("Failed");
// 			const data = await res.json();
// 			if ("message" in data) return [];
// 			return data;
// 		},
// 	});
// };

// export const useCreateStore = () => {
// 	const queryClient = useQueryClient();

// 	return useMutation<ResponseType, Error, RequestType>({
// 		mutationFn: async (json) => {
// 			const response = await client.api.store.$post({ json });

// 			if (!response.ok) {
// 				throw new Error("Failed to create store");
// 			}

// 			return await response.json();
// 		},

// 		onSuccess: () => {
// 			queryClient.invalidateQueries({ queryKey: ["store"] });
// 		},
// 	});
// };

// export const useStoreById = (slug: string) => {
// 	return useQuery({
// 		queryKey: ["store", slug],
// 		queryFn: async () => {
// 			const res = await client.api.store[":slug"].$get({ param: { slug } });
      
// 			if (!res.ok) throw new Error("Failed to fetch store");
// 			return await res.json();
// 		},
// 	});
// };
