"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { addComparison } from "@/lib/storage";
import { Comparison } from "@/lib/types";

const MIN = 2;
const MAX = 5;

export default function NewComparisonPage() {
  const [urls, setUrls] = useState<string[]>(["", ""]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  function updateUrl(index: number, value: string) {
    setUrls((prev) => prev.map((u, i) => (i === index ? value : u)));
  }

  function addField() {
    if (urls.length >= MAX) return;
    setUrls((prev) => [...prev, ""]);
  }

  function removeField(index: number) {
    if (urls.length <= MIN) return;
    setUrls((prev) => prev.filter((_, i) => i !== index));
  }

  function isValidUrl(value: string) {
    try {
      new URL(value);
      return true;
    } catch {
      return false;
    }
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    const cleaned = urls.map((u) => u.trim()).filter(Boolean);
    if (cleaned.length < MIN || cleaned.length > MAX) {
      return setError(`Please provide between ${MIN} and ${MAX} URLs.`);
    }
    if (!cleaned.every(isValidUrl)) {
      return setError("One or more URLs are invalid.");
    }

    setLoading(true);

    try {
      const res = await fetch("/api/compare-properties", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ urls: cleaned }),
      });

      if (!res.ok) {
        const body = await res.json();
        throw new Error(body.error || "Failed to compare properties.");
      }

      const data = await res.json(); // { properties }

      const comparison: Comparison = {
        id: crypto.randomUUID(),
        title: `Comparison – ${cleaned.length} properties`,
        createdAt: new Date().toISOString(),
        urls: cleaned,
        properties: data.properties,
      };

      addComparison(comparison);
      router.push(`/comparison/${comparison.id}`);
    } catch (err: any) {
      setError(err.message ?? "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <h1 className='mb-4 text-2xl font-semibold'>New Comparison</h1>

      <form onSubmit={handleSubmit} className='space-y-4 max-w-xl'>
        <p className='text-sm text-slate-600'>
          Enter between {MIN} and {MAX} property URLs to compare.
        </p>

        {urls.map((url, i) => (
          <div key={i} className='flex gap-2'>
            <input
              type='url'
              required
              value={url}
              onChange={(e) => updateUrl(i, e.target.value)}
              placeholder={`Property URL #${i + 1}`}
              className='flex-1 rounded border px-3 py-2 text-sm'
            />
            {urls.length > MIN && (
              <button
                type='button'
                onClick={() => removeField(i)}
                className='rounded border px-2 text-xs'
              >
                Remove
              </button>
            )}
          </div>
        ))}

        {urls.length < MAX && (
          <button
            type='button'
            onClick={addField}
            className='text-xs text-blue-600 underline mr-10'
          >
            + Add another URL
          </button>
        )}

        {error && <p className='text-sm text-red-600'>{error}</p>}

        <button
          type='submit'
          disabled={loading}
          className='rounded bg-blue-600 px-4 py-2 text-sm font-medium text-white disabled:opacity-60'
        >
          {loading ? "Comparing..." : "Compare properties"}
        </button>
      </form>
    </>
  );
}
