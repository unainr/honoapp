import {client} from "@/lib/hono";
import {useQuery} from "@tanstack/react-query";

export const useGetStore = () => {
    return useQuery({
        queryKey: ["store"],
        queryFn: async () => {
            const res = await client.api.store.$get();
            if (!res.ok) throw new Error("Failed");
            const data = await res.json();
            return data;
        }
    })
}