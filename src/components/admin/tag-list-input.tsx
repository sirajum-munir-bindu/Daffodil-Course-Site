"use client";

import { Plus, X } from "lucide-react";
import { useState, type KeyboardEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { normalizeHashtagList, normalizeKeywordList } from "@/lib/career-framework";

interface TagListInputProps {
  values: string[];
  onChange: (next: string[]) => void;
  placeholder?: string;
  mode?: "keyword" | "hashtag";
  maxItems?: number;
}

export function TagListInput({
  values,
  onChange,
  placeholder = "Type and press Enter...",
  mode = "keyword",
  maxItems = 25,
}: TagListInputProps) {
  const [draft, setDraft] = useState("");

  function commitRaw(raw: string) {
    const parts = raw
      .split(/[,\n]+/)
      .map((s) => s.trim())
      .filter(Boolean);
    if (!parts.length) return;

    const merged =
      mode === "hashtag"
        ? normalizeHashtagList([...values, ...parts])
        : normalizeKeywordList([...values, ...parts]);

    onChange(merged.slice(0, maxItems));
    setDraft("");
  }

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      commitRaw(draft);
    } else if (e.key === "Backspace" && !draft && values.length > 0) {
      onChange(values.slice(0, -1));
    }
  }

  function removeAt(index: number) {
    onChange(values.filter((_, i) => i !== index));
  }

  return (
    <div className="space-y-2.5">
      <div className="flex gap-2">
        <Input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className="h-9 text-sm"
        />
        <Button
          type="button"
          size="sm"
          variant="outline"
          className="h-9 shrink-0"
          onClick={() => commitRaw(draft)}
          disabled={!draft.trim() || values.length >= maxItems}
        >
          <Plus className="h-3.5 w-3.5" />
          Add
        </Button>
      </div>

      {values.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {values.map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className={
                mode === "hashtag"
                  ? "inline-flex items-center gap-1 rounded-full bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-700/10"
                  : "inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700"
              }
            >
              <span>{item}</span>
              <button
                type="button"
                onClick={() => removeAt(idx)}
                className="rounded-full p-0.5 text-slate-400 transition hover:bg-slate-200 hover:text-slate-700 cursor-pointer"
                aria-label={`Remove ${item}`}
              >
                <X className="h-3 w-3" />
              </button>
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
