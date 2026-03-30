export function createChart(labels: string[], data: number[], label: string) {
  return {
    labels,
    datasets: [
      {
        data,
        label
      }
    ]
  };
}