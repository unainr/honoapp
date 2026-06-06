"use client";

import { Button } from "@/components/ui/button";
import { useGetStore } from "@/modules/store/hooks/use-get-store";
import { ArrowRight01FreeIcons } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Link from "next/link";

function getInitials(name: string) {
  return name
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

function formatDate(dateStr: string | null) {
  if (!dateStr) return null;
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });
}

export const StoreCard = () => {
  const { data: stores, isLoading } = useGetStore();

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            className="h-48 rounded-2xl bg-[#0e0e0f] border border-white/6 animate-pulse"
          />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {stores?.map((store) => (
        <div
          key={store.id}
          className="group relative bg-[#0e0e0f] border border-white/8 rounded-2xl overflow-hidden hover:border-white/18 hover:-translate-y-0.5 transition-all duration-200"
        >
          {/* top accent line */}
          <div className="absolute top-0 inset-x-0 h-px bg-linear-to-r from-transparent via-[#c9b89a]/35 to-transparent" />

          <div className="p-5 pb-0 flex items-start gap-3.5">
            {/* logo / initials */}
            <div className="w-11 h-11 rounded-xl bg-[#1a1a1b] border border-white/8 flex items-center justify-center shrink-0 overflow-hidden">
              {store.logo ? (
                <img
                  src={store.logo}
                  alt={store.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="font-bold text-base text-white/80 font-mono">
                  {getInitials(store.name)}
                </span>
              )}
            </div>

            {/* name + slug */}
            <div className="min-w-0">
              <p className="text-[15px] font-semibold text-[#f0ede8] truncate leading-tight">
                {store.name}
              </p>
              <span className="text-xs text-white/30 tracking-wide">
                {store.slug}
              </span>
            </div>
          </div>

          {/* description */}
          {store.description && (
            <p className="px-5 pt-3.5 text-[13px] text-white/40 leading-relaxed line-clamp-2">
              {store.description}
            </p>
          )}

          {/* divider */}
          <div className="mx-5 mt-4 h-px bg-white/6" />

          {/* footer */}
          <div className="px-5 py-3.5 flex items-center justify-between">
            {store.createdAt && (
              <span className="text-[11px] uppercase tracking-widest text-white/25">
                {formatDate(store.createdAt)}
              </span>
            )}
            <Link href={`/dashboard/store/${store.slug}`}>
              <Button
                size="sm"
                variant="ghost"
                className="text-[#c9b89a] bg-[#c9b89a]/8 border border-[#c9b89a]/20 hover:bg-[#c9b89a]/[0.14] hover:border-[#c9b89a]/35 rounded-lg text-xs h-7 px-3 gap-1.5"
              >
                View Store
                <HugeiconsIcon icon={ArrowRight01FreeIcons} strokeWidth={2} className="w-3 h-3" />
              </Button>
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
};