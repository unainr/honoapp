import { ChatForm } from "@/components/chat-form";
import { ChatList } from "@/components/chat-llist";
import Image from "next/image";

export default function Home() {
  return (
   <>
   <ChatForm/>
   <ChatList/>
   </>
  );
}
