import { StoreCard } from "@/modules/store/view/ui/components/store-card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { Plus } from "@hugeicons/core-free-icons";

const DashboardPage = () => {
  return (
    <div className="min-h-screen bg-[#080809] px-7 py-8">
      {/* header */}
      <div className="flex items-end justify-between mb-6">
        <div>
          <p className="text-[11px] uppercase tracking-widest text-white/25 mb-1.5">
            Overview
          </p>
          <h1 className="font-syne font-bold text-[22px] text-[#f0ede8] leading-tight">
            Your Stores
          </h1>
          <p className="text-[13px] text-white/35 mt-1">
            Manage and track all your storefronts
          </p>
        </div>

        <Link href="/dashboard/store/new">
          <Button
            size="sm"
            className="text-[#c9b89a] bg-[#c9b89a]/8 border border-[#c9b89a]/20 hover:bg-[#c9b89a]/[0.14] hover:border-[#c9b89a]/35 rounded-xl text-xs h-9 px-4 gap-1.5"
          >
            <HugeiconsIcon icon={Plus} strokeWidth={2} className="w-3.5 h-3.5" />
            New Store
          </Button>
        </Link>
      </div>

      {/* divider */}
      <div className="h-px bg-white/6 mb-6" />

      {/* cards */}
      <StoreCard />
    </div>
  );
};

export default DashboardPage;