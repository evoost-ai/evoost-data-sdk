import { createServer } from "node:http";
import { once } from "node:events";

export async function fixture() {
  const requests = [];
  const server = createServer((req, res) => {
    const url = new URL(req.url, "http://localhost");
    requests.push(url);
    const send = (value, status = 200) => {
      res.writeHead(status, { "content-type": "application/json" });
      res.end(JSON.stringify(value));
    };
    const path = url.pathname.replace("/api/v1", "");
    if (path === "/countries")
      return send({ countries: [{ code: "ES", name: { en: "Spain", es: "España" } }] });
    if (path === "/datasets")
      return send({
        count: 2,
        datasets: [
          {
            id: "sample",
            title: { en: "Sample index", es: "Índice de ejemplo" },
            description: { en: "Synthetic test data", es: "Datos de prueba" },
            source: "Test source",
          },
          {
            id: "other",
            title: { en: "Other table", es: "Otra tabla" },
            description: { en: "", es: "" },
            source: "Test source",
          },
        ],
      });
    if (path === "/datasets/sample/rows") {
      const offset = Number(url.searchParams.get("offset") ?? 0);
      const limit = Number(url.searchParams.get("limit") ?? 2);
      const sourceRows = [
        { year: 2020, value: 1 },
        { year: 2021, value: null },
        { year: 2022, value: 0 },
      ];
      const rows = sourceRows.slice(offset, offset + limit);
      return send({
        dataset: {
          id: "sample",
          source: { name: "Test source", url: "https://example.org/source" },
          revision: { id: "test-revision" },
        },
        columns: [],
        total: 3,
        offset,
        returned: rows.length,
        rows,
      });
    }
    if (path === "/datasets/sample/data.csv") {
      res.writeHead(200, { "content-type": "text/csv" });
      res.write("year,value\n2020,1\n");
      setTimeout(() => res.end("2021,\n2022,0\n"), 5);
      return;
    }
    if (path === "/datasets/sample/data.json")
      return send({ dataset: { id: "sample" }, rows: [{ value: 1 }] });
    if (path === "/municipal-market/catalog")
      return send({
        territories: [
          { id: "ES:test:madrid", name: "Madrid", country: "ES" },
          { id: "ES:test:barcelona", name: "Barcelona", country: "ES" },
          { id: "ES:test:valencia", name: "Valencia", country: "ES" },
          { id: "ES:test:palma1", name: "Palma", country: "ES" },
          { id: "ES:test:palma2", name: "Palma", country: "ES" },
        ],
      });
    if (path === "/municipal-market")
      return send({
        selection: url.searchParams.get("territories"),
        method: { limits: "Synthetic fixture, not actual market evidence" },
      });
    if (path === "/territories")
      return send({
        count: 2,
        territories: [
          { id: "ES:test:palma1", name: "Palma" },
          { id: "ES:test:palma2", name: "Palma" },
        ],
      });
    if (path === "/series/catalog")
      return send({ dataset: url.searchParams.get("dataset"), measures: [{ name: "value" }] });
    if (path === "/series")
      return send({ source: { id: "sample", revision: { id: "test" } }, measure: "value" });
    if (path === "/findings") return send({ count: 0, findings: [] });
    if (path === "/capabilities")
      return send({
        schema_version: "1.0",
        access: { authentication: "none", read_only: true },
        tools: [],
      });
    send(
      { type: "about:blank", title: "Not found", status: 404, detail: "No such test resource" },
      404,
    );
  });
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  return {
    baseUrl: `http://127.0.0.1:${server.address().port}/api/v1`,
    requests,
    close: () =>
      new Promise((resolve, reject) => {
        server.closeAllConnections();
        server.close((error) => (error ? reject(error) : resolve()));
      }),
  };
}
