import { ChatForm } from "@/components/chat-form";
import { ChatList } from "@/components/chat-llist";
import Image from "next/image";

export default function Home() {
  return (
   <div className="flex flex-col items-center justify-center h-screen gap-4">
   <ChatForm/>
   <ChatList/>
   </div>
  );
}
