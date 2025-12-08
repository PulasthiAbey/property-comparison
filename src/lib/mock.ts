import { PerformanceMetrics, Property } from "./types";

function rand(min: number, max: number): number {
  return Math.round(min + Math.random() * (max - min));
}

function generateMetrics(): PerformanceMetrics {
  return {
    equityGrowth: rand(40, 95),
    rentalYield: rand(3, 10),
    developmentPotential: rand(30, 90),
    demandVsSupply: rand(40, 100),
    vacancyRisk: rand(5, 40),
  };
}

function fakeAddress(index: number) {
  const streets = ["Oak", "Maple", "River", "Hill", "Park", "Cedar"];
  const suburbs = ["Central", "Eastside", "Lakes", "Heights", "Gardens"];
  return `${rand(10, 250)} ${streets[index % streets.length]} St, ${
    suburbs[index % suburbs.length]
  }`;
}

export function mockProperty(url: string, index: number): Property {
  const metrics = generateMetrics();
  const overallScore = Math.round(
    (metrics.equityGrowth +
      metrics.rentalYield * 8 +
      metrics.developmentPotential +
      metrics.demandVsSupply -
      metrics.vacancyRisk) /
      4
  );

  return {
    id: `${Date.now()}-${index}`,
    url,
    address: fakeAddress(index),
    price: rand(350_000, 1_500_000),
    bedrooms: rand(1, 5),
    bathrooms: rand(1, 3),
    carSpaces: rand(0, 3),
    landSizeSqm: rand(150, 900),
    metrics,
    overallScore,
    aiInsight: `This property has strong ${
      overallScore > 75 ? "long-term growth" : "rental"
    } potential with ${
      metrics.vacancyRisk < 20 ? "low" : "moderate"
    } vacancy risk.`,
  };
}
