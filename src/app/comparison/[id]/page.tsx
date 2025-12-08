"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useParams } from "next/navigation";
import LayoutShell from "@/components/LayoutShell";
import { getComparison } from "@/lib/storage";
import type { Comparison, Property } from "@/lib/types";

const rows: Array<[string, (p: Property) => ReactNode]> = [
  ["Price", (p) => `$${p.price.toLocaleString()}`],
  ["Bedrooms", (p) => p.bedrooms],
  ["Bathrooms", (p) => p.bathrooms],
  ["Car spaces", (p) => p.carSpaces],
  ["Land size (sqm)", (p) => p.landSizeSqm],
];

const metricRows: Array<[string, (p: Property) => number]> = [
  ["Equity growth", (p) => p.metrics.equityGrowth],
  ["Rental yield", (p) => p.metrics.rentalYield],
  ["Development potential", (p) => p.metrics.developmentPotential],
  ["Demand vs supply", (p) => p.metrics.demandVsSupply],
  ["Vacancy risk", (p) => p.metrics.vacancyRisk],
];

function MetricBar({ value }: { value: number }) {
  return (
    <div className='w-full rounded bg-slate-200'>
      <div
        className='h-2 rounded bg-blue-500'
        style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
      />
    </div>
  );
}

export default function ComparisonPage() {
  const params = useParams<{ id: string }>();
  const id = params.id;
  const [comparison, setComparison] = useState<Comparison | null>(null);

  useEffect(() => {
    if (!id) return;
    const c = getComparison(id);
    if (c) setComparison(c);
  }, [id]);

  if (!comparison) {
    return (
      <LayoutShell>
        <p className='text-sm text-slate-600'>
          Comparison not found. It may have been cleared from browser storage.
        </p>
      </LayoutShell>
    );
  }

  const props = comparison.properties;

  return (
    <LayoutShell>
      <h1 className='mb-2 text-2xl font-semibold'>{comparison.title}</h1>
      <p className='mb-6 text-xs text-slate-500'>
        Created {new Date(comparison.createdAt).toLocaleString()}
      </p>

      <section className='mb-8'>
        <h2 className='mb-3 text-lg font-semibold'>Key details</h2>
        <div className='overflow-auto rounded border bg-white'>
          <table className='min-w-full text-sm'>
            <thead className='bg-slate-50'>
              <tr>
                <th className='px-3 py-2 text-left'>Field</th>
                {props.map((p) => (
                  <th key={p.id} className='px-3 py-2 text-left'>
                    {p.address}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map(([label, getter]) => (
                <tr key={label} className='border-t'>
                  <td className='px-3 py-2 font-medium'>{label}</td>
                  {props.map((p) => (
                    <td key={p.id} className='px-3 py-2'>
                      {getter(p)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className='mb-8'>
        <h2 className='mb-3 text-lg font-semibold'>Performance metrics</h2>
        <div className='space-y-3'>
          {metricRows.map(([label, getter]) => (
            <div key={label}>
              <div className='mb-1 text-xs font-medium text-slate-700'>
                {label}
              </div>
              <div className='grid gap-3 md:grid-cols-4'>
                {props.map((p) => {
                  const value = getter(p);
                  return (
                    <div
                      key={p.id + label}
                      className='rounded border bg-white px-3 py-2 text-xs'
                    >
                      <div className='mb-1 font-medium truncate'>
                        {p.address}
                      </div>
                      <div className='mb-1'>{value}</div>
                      <MetricBar value={value} />
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className='mb-3 text-lg font-semibold'>AI insights</h2>
        <div className='grid gap-3 md:grid-cols-3'>
          {props.map((p) => (
            <div
              key={p.id}
              className='rounded border bg-white px-3 py-3 text-sm'
            >
              <div className='mb-1 font-medium truncate'>{p.address}</div>
              <div className='mb-2 text-xs text-slate-500'>
                Overall score: {p.overallScore}
              </div>
              <p className='text-xs text-slate-700'>{p.aiInsight}</p>
            </div>
          ))}
        </div>
      </section>
    </LayoutShell>
  );
}
