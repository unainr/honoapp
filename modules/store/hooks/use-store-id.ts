import { client } from "@/lib/hono";
import { useQuery } from "@tanstack/react-query";
export const useStoreById =  (slug: string) => {
	return useQuery({
		enabled: !!slug,
		queryKey: ["store", slug],
		queryFn: async () => {
			const res = await client.api.store[":slug"].$get({ param: { slug } });

			if (!res.ok) throw new Error("Failed to fetch store");
			return await res.json();
		},
	});
};
