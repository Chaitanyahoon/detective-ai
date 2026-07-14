"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Search, Database, ArrowRight, Trash2, HelpCircle, FileSpreadsheet, FolderOpen } from "lucide-react";
import { toast } from "sonner";
import { useAnalysisStore } from "@/store/analysis-store";
import { historyAPI, datasetsAPI } from "@/lib/api";

export default function HistoryPage() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { setActiveTab } = useAnalysisStore();
  const [search, setSearch] = useState("");
  const searchInputRef = useRef<HTMLInputElement>(null);

  const { data: historyData, isLoading, refetch } = useQuery({
    queryKey: ["history-list", search],
    queryFn: () => (search ? historyAPI.search(search) : historyAPI.list()),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) => datasetsAPI.delete(id),
    onSuccess: () => {
      toast.success("Case file successfully deleted.");
      queryClient.invalidateQueries({ queryKey: ["history-list"] });
      refetch();
    },
    onError: (err: any) => {
      toast.error(err.response?.data?.detail || "Delete operation failed.");
    },
  });

  const handleReopenAnalysis = (item: any) => {
    setActiveTab("profile");
    router.push(`/analysis/${item.dataset_id}`);
  };

  const handleDelete = (e: React.MouseEvent, id: number) => {
    e.stopPropagation();
    if (confirm("Are you sure you want to close and delete this case file?")) {
      deleteMutation.mutate(id);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "/" && document.activeElement !== searchInputRef.current) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div className="max-w-5xl mx-auto space-y-6 font-sans text-zinc-300">
      
      {/* Title */}
      <div className="space-y-1 text-left">
        <h1 className="text-2xl font-black text-white tracking-tight">
          Case Files Archive
        </h1>
        <p className="text-zinc-550 text-xs font-bold uppercase tracking-wider">
          Review, reopen, or close active data investigations
        </p>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3.5 top-3 w-4 h-4 text-zinc-650" />
        <input
          ref={searchInputRef}
          type="text"
          placeholder="Search cases by name... (Press '/' to focus)"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="h-10 w-full rounded-full border border-zinc-900 bg-[#09090B] pl-10 pr-12 text-xs text-zinc-200 placeholder:text-zinc-700 focus:border-[#ea580c] focus:ring-1 focus:ring-[#ea580c] focus:outline-none transition-all"
        />
        <div className="absolute right-3.5 top-2.5 px-2 py-0.5 rounded border border-zinc-900 bg-black font-mono text-[9px] text-zinc-600 font-bold select-none">
          /
        </div>
      </div>

      {/* Cases List */}
      {isLoading ? (
        <div className="space-y-3 animate-pulse">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-16 rounded-2xl bg-white/[0.01] border border-zinc-900" />
          ))}
        </div>
      ) : historyData?.analyses && historyData.analyses.length > 0 ? (
        <div className="space-y-3">
          {historyData.analyses.map((item: any) => {
            const isExcel = item.dataset_name?.toLowerCase().endsWith(".xlsx") || item.dataset_name?.toLowerCase().endsWith(".xls");
            const isCSV = item.dataset_name?.toLowerCase().endsWith(".csv");
            
            return (
              <div
                key={item.id}
                onClick={() => handleReopenAnalysis(item)}
                className="group/item flex items-center justify-between p-4.5 rounded-2xl border border-zinc-900 bg-[#09090B] hover:bg-zinc-900/10 hover:border-zinc-800 transition-all duration-300 cursor-pointer relative overflow-hidden"
              >
                {/* Spotlight background */}
                <div className="absolute inset-0 bg-radial-gradient from-white/[0.01] to-transparent opacity-0 group-hover/item:opacity-100 transition-opacity duration-300 pointer-events-none" />

                <div className="relative z-10 flex items-center gap-4 text-left">
                  <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-black border border-zinc-900 text-zinc-400 group-hover/item:border-[#ea580c]/20 group-hover/item:scale-105 transition-all duration-300">
                    {isExcel || isCSV ? (
                      <FileSpreadsheet className="w-5 h-5 text-[#ea580c]" />
                    ) : (
                      <Database className="w-5 h-5 text-[#ea580c]" />
                    )}
                  </div>
                  <div>
                    <h4 className="font-bold text-xs text-zinc-200 group-hover/item:text-white transition-colors">{item.dataset_name}</h4>
                    <p className="text-[10px] text-zinc-550 font-bold mt-1">
                      Investigated on {new Date(item.created_at).toLocaleDateString()}
                    </p>
                  </div>
                </div>

                <div className="relative z-10 flex items-center gap-4.5">
                  <span className="text-[8px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border border-zinc-900 bg-zinc-950 text-zinc-500">
                    {item.analysis_type} Case
                  </span>
                  
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={(e) => handleDelete(e, item.dataset_id)}
                      className="text-zinc-600 hover:text-rose-500 hover:bg-rose-500/5 transition-all duration-200 rounded-lg w-8 h-8 flex items-center justify-center cursor-pointer border border-transparent hover:border-rose-950/20"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                    <ArrowRight className="w-4 h-4 text-zinc-700 group-hover/item:text-white group-hover/item:translate-x-0.5 transition-all duration-300" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="rounded-2xl border-2 border-dashed border-zinc-900 bg-zinc-950/20 py-16 text-center">
          <HelpCircle className="w-10 h-10 text-zinc-800 mx-auto mb-4" />
          <h3 className="font-bold text-zinc-300 text-sm">No Active Cases Found</h3>
          <p className="text-zinc-555 text-xs mt-1.5 font-medium max-w-xs mx-auto">
            Upload dataset evidence to start archiving files and generating investigation logs.
          </p>
        </div>
      )}
    </div>
  );
}
