"use client";

import React, { useState } from "react";
import { LuSearch, LuMapPin } from "react-icons/lu";
import Button from "../ui/Button";

export default function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSearch) {
      onSearch(query);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-2xl bg-white/70 dark:bg-violet-950/40 backdrop-blur-md border border-violet-200/50 dark:border-violet-800/40 p-2 rounded-2xl shadow-xl shadow-violet-950/5 flex flex-col sm:flex-row items-center gap-2 transition-all duration-300 focus-within:border-violet-500/50 focus-within:ring-4 focus-within:ring-violet-500/10"
    >
      <div className="flex-1 w-full flex items-center gap-3 px-3 py-2 text-violet-900 dark:text-violet-100">
        <LuMapPin className="text-violet-500 shrink-0 text-xl" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.value || e.target.value)}
          placeholder="Where is your next adventure?"
          className="w-full bg-transparent border-none outline-none placeholder-violet-400 text-sm font-semibold"
        />
      </div>
      <Button
        type="submit"
        variant="primary"
        className="w-full sm:w-auto shrink-0 shadow-lg shadow-violet-500/20"
      >
        <LuSearch className="text-base" />
        <span>Search</span>
      </Button>
    </form>
  );
}
