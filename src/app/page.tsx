"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Comparison } from "@/lib/types";
import { loadComparisons } from "@/lib/storage";

export default function HomePage() {
  const [comparisons, setComparisons] = useState<Comparison[]>([]);

  useEffect(() => {
    setComparisons(loadComparisons());
  }, []);

  return (
    <>
      <h1 className='mb-4 text-2xl font-semibold'>My Comparisons</h1>

      {comparisons.length === 0 ? (
        <p className='text-sm text-slate-600'>
          You don&apos;t have any comparisons yet.{" "}
          <Link href='/new' className='text-blue-600 underline'>
            Create your first one.
          </Link>
        </p>
      ) : (
        <ul className='space-y-3'>
          {comparisons.map((c) => (
            <li
              key={c.id}
              className='rounded border bg-white px-4 py-3 hover:border-blue-500'
            >
              <Link href={`/comparison/${c.id}`}>
                <div className='flex justify-between'>
                  <div>
                    <div className='font-medium'>{c.title}</div>
                    <div className='text-xs text-slate-500'>
                      {new Date(c.createdAt).toLocaleString()}
                    </div>
                  </div>
                  <div className='text-xs text-slate-500'>
                    {c.properties.length} properties
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
