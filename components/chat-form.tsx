// "use client";

// import { useState } from "react";
// import { useChat, useCreateChat } from "@/hooks/use-chat";

// export const ChatForm = () => {
// 	const { mutate: createChat, isPending } = useCreateChat();
// 	const { data, isLoading } = useChat();
// 	const [name, setName] = useState<string>("");
// 	const [email, setEmail] = useState<string>("");
// 	const [address, setAddress] = useState<string>("");

// 	const handleSubmit = (e: React.FormEvent) => {
// 		e.preventDefault();
// console.log({ name, email, address }); // ← check if this logs
// 		createChat(
// 			{ name, email, address },
// 			{
// 				onSuccess: () => {
// 					setName("");
// 					setEmail("");
// 					setAddress("");
// 				},
// 			},
// 		);
// 	};

	
// 	return (
// 		<>
			

// 			<form
//                 onSubmit={handleSubmit}
// 				className="flex items-center gap-2 p-3 border rounded-xl">
// 				<input
// 					value={name}
// 					onChange={(e) => setName(e.target.value)}
// 					placeholder="Name"
// 					className="flex-1 outline-none px-3 py-2"
// 				/>
// 				<input
// 					value={email}
// 					onChange={(e) => setEmail(e.target.value)}
// 					placeholder="Email"
// 					className="flex-1 outline-none px-3 py-2"
// 				/>
// 				<input
// 					value={address}
// 					onChange={(e) => setAddress(e.target.value)}
// 					placeholder="Address"
// 					className="flex-1 outline-none px-3 py-2"
// 				/>

// 				<button
// 					type="submit"
// 					disabled={isPending}
// 					className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-300 text-white disabled:opacity-50 cursor-pointer">
// 					{isPending ? "Sending..." : "Send"}
// 				</button>
// 			</form>
// 		</>
// 	);
// };
