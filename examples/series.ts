import { EvoostDataClient } from "@evoost-ai/data-sdk";

const client = new EvoostDataClient();
const catalogue = await client.listSeries();
if ("datasets" in catalogue) {
  const first = catalogue.datasets[0];
  if (first) {
    const descriptor = await client.listSeries({ dataset: first.id });
    if ("territories" in descriptor && descriptor.measures[0] && descriptor.territories[0]) {
      console.log(
        await client.getSeries({
          dataset: descriptor.id,
          measure: descriptor.measures[0].name,
          territories: descriptor.territories[0].id,
          revision: descriptor.revision,
        }),
      );
    }
  }
}
