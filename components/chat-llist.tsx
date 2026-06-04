// // components/chat-list.tsx
// "use client";

// import { useChat } from "@/hooks/use-chat";

// export const ChatList = () => {
//   const { data, isLoading, isError } = useChat();

//   if (isLoading) return (
//     <p className="text-sm text-muted-foreground py-4 text-center">Loading...</p>
//   );

//   if (isError) return (
//     <p className="text-sm text-red-500 py-4 text-center">Failed to load users.</p>
//   );

//   const users = Array.isArray(data) ? data : [];

//   if (users.length === 0) return (
//     <p className="text-sm text-muted-foreground py-4 text-center">No users yet.</p>
//   );

//   return (
//     <div className="border rounded-xl overflow-hidden">
//       <div className="grid grid-cols-3 bg-muted px-4 py-2 text-xs text-muted-foreground font-medium">
//         <span>Name</span>
//         <span>Email</span>
//         <span>Address</span>
//       </div>
//       {users.map((user) => (
//         <div key={user.id} className="grid grid-cols-3 px-4 py-3 border-t text-sm">
//           <span className="font-medium">{user.name}</span>
//           <span className="text-muted-foreground">{user.email}</span>
//           <span className="text-muted-foreground">{user.address}</span>
//         </div>
//       ))}
//     </div>
//   );
// };