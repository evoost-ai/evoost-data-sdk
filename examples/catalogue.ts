import { EvoostDataClient } from "@evoost-ai/data-sdk";

const client = new EvoostDataClient();
const { datasets } = await client.listDatasets({ country: "ES" });
console.log(datasets.map(({ id, title, source }) => ({ id, title: title.en, source })));
const matches = await client.searchTerritories({ q: "Palma", country: "ES" });
console.log(matches.territories.map(({ id, name, within }) => ({ id, name, within })));
const first = datasets[0];
if (first) {
  const page = await client.queryRows(first.id, { limit: 5 });
  console.log(page.dataset, page.total, page.rows);
}
