// Generated from openapi/openapi.json; do not edit.
export const DEFAULT_BASE_URL = "https://data.evoost.ai/api/v1";
export const operationCatalog = {
  "getOpenApi": {
    "path": "/openapi.json",
    "summary": "The public REST contract (OpenAPI 3.1)",
    "parameters": [],
    "mediaTypes": [
      "application/json"
    ],
    "columnFilters": false,
    "pagination": null
  },
  "getCapabilities": {
    "path": "/capabilities",
    "summary": "Anonymous access, protocol discovery and the actual read-only tool capabilities",
    "parameters": [],
    "mediaTypes": [
      "application/json"
    ],
    "columnFilters": false,
    "pagination": null
  },
  "screenMarkets": {
    "path": "/markets",
    "summary": "Screen all eligible provincial markets and compare up to three",
    "parameters": [
      {
        "name": "country",
        "in": "query",
        "required": false,
        "schema": {
          "default": "ES",
          "type": "string",
          "const": "ES"
        }
      },
      {
        "name": "level",
        "in": "query",
        "required": false,
        "schema": {
          "default": "province",
          "type": "string",
          "const": "province"
        }
      },
      {
        "name": "method",
        "in": "query",
        "required": false,
        "schema": {
          "default": "market-screening-v1",
          "type": "string",
          "const": "market-screening-v1"
        }
      },
      {
        "name": "to",
        "in": "query",
        "required": false,
        "schema": {
          "type": "string",
          "pattern": "^\\d{4}-(0[1-9]|1[0-2])$"
        }
      },
      {
        "name": "filters",
        "in": "query",
        "required": false,
        "schema": {
          "type": "string"
        }
      },
      {
        "name": "order_by",
        "in": "query",
        "required": false,
        "schema": {
          "default": "sales_new",
          "type": "string",
          "enum": [
            "homes_permitted",
            "homes_completed",
            "sales_new"
          ]
        }
      },
      {
        "name": "order_field",
        "in": "query",
        "required": false,
        "schema": {
          "default": "change",
          "type": "string",
          "enum": [
            "current",
            "change",
            "change_pct"
          ]
        }
      },
      {
        "name": "order",
        "in": "query",
        "required": false,
        "schema": {
          "default": "asc",
          "type": "string",
          "enum": [
            "asc",
            "desc"
          ]
        }
      },
      {
        "name": "limit",
        "in": "query",
        "required": false,
        "schema": {
          "default": 10,
          "type": "integer",
          "minimum": 1,
          "maximum": 100
        }
      },
      {
        "name": "offset",
        "in": "query",
        "required": false,
        "schema": {
          "default": 0,
          "type": "integer",
          "minimum": 0,
          "maximum": 10000
        }
      },
      {
        "name": "compare",
        "in": "query",
        "required": false,
        "schema": {
          "type": "string"
        }
      },
      {
        "name": "editions",
        "in": "query",
        "required": false,
        "schema": {
          "type": "string"
        }
      },
      {
        "name": "format",
        "in": "query",
        "required": false,
        "schema": {
          "type": "string"
        }
      },
      {
        "name": "lang",
        "in": "query",
        "required": false,
        "schema": {
          "type": "string"
        }
      }
    ],
    "mediaTypes": [
      "application/json",
      "text/csv",
      "text/markdown"
    ],
    "columnFilters": false,
    "pagination": null
  },
  "listRegulations": {
    "path": "/regulations",
    "summary": "List reviewed housing regulation",
    "parameters": [],
    "mediaTypes": [
      "application/json"
    ],
    "columnFilters": false,
    "pagination": null
  },
  "getRegulation": {
    "path": "/regulations/{id}",
    "summary": "Read one reviewed housing regulation",
    "parameters": [
      {
        "name": "id",
        "in": "path",
        "required": true,
        "schema": {
          "type": "string"
        }
      }
    ],
    "mediaTypes": [
      "application/json"
    ],
    "columnFilters": false,
    "pagination": null
  },
  "getFlexLivingContext": {
    "path": "/flex-living",
    "summary": "Public tourist-apartment and housing context for Flex Living",
    "parameters": [
      {
        "name": "territory",
        "in": "query",
        "required": false,
        "schema": {
          "type": "string"
        }
      },
      {
        "name": "period",
        "in": "query",
        "required": false,
        "schema": {
          "type": "string"
        }
      },
      {
        "name": "editions",
        "in": "query",
        "required": false,
        "schema": {
          "type": "string"
        }
      }
    ],
    "mediaTypes": [
      "application/json"
    ],
    "columnFilters": false,
    "pagination": null
  },
  "getHousingTrends": {
    "path": "/trends",
    "summary": "Municipal housing-market trends, signal board, map and history",
    "parameters": [
      {
        "name": "dataset",
        "in": "query",
        "required": false,
        "schema": {
          "type": "string"
        }
      },
      {
        "name": "territories",
        "in": "query",
        "required": false,
        "schema": {
          "type": "string"
        }
      },
      {
        "name": "period",
        "in": "query",
        "required": false,
        "schema": {
          "type": "string"
        }
      },
      {
        "name": "editions",
        "in": "query",
        "required": false,
        "schema": {
          "type": "string"
        }
      }
    ],
    "mediaTypes": [
      "application/json"
    ],
    "columnFilters": false,
    "pagination": null
  },
  "getMunicipalOutlook2027": {
    "path": "/outlook/2027/municipal",
    "summary": "Conditional municipal perspectives for 2027, not municipal forecasts",
    "parameters": [
      {
        "name": "territories",
        "in": "query",
        "required": true,
        "schema": {
          "type": "string"
        }
      },
      {
        "name": "editions",
        "in": "query",
        "required": false,
        "schema": {
          "type": "string"
        }
      }
    ],
    "mediaTypes": [
      "application/json"
    ],
    "columnFilters": false,
    "pagination": null
  },
  "listMunicipalMarkets": {
    "path": "/municipal-market/catalog",
    "summary": "Municipalities, countries and verified observed series available for comparison",
    "parameters": [],
    "mediaTypes": [
      "application/json"
    ],
    "columnFilters": false,
    "pagination": null
  },
  "getMunicipalMarket": {
    "path": "/municipal-market",
    "summary": "Compare public municipal housing context without provincial substitution",
    "parameters": [
      {
        "name": "territories",
        "in": "query",
        "required": true,
        "schema": {
          "type": "string"
        }
      },
      {
        "name": "editions",
        "in": "query",
        "required": false,
        "schema": {
          "type": "string"
        }
      },
      {
        "name": "format",
        "in": "query",
        "required": false,
        "schema": {
          "type": "string",
          "enum": [
            "json",
            "csv"
          ]
        }
      },
      {
        "name": "lang",
        "in": "query",
        "required": false,
        "schema": {
          "type": "string",
          "enum": [
            "es",
            "en"
          ]
        }
      }
    ],
    "mediaTypes": [
      "application/json",
      "text/csv"
    ],
    "columnFilters": false,
    "pagination": null
  },
  "getProvincialOutlook2027": {
    "path": "/outlook/2027",
    "summary": "Archived 2027 provincial evidence",
    "parameters": [
      {
        "name": "province",
        "in": "query",
        "required": false,
        "schema": {
          "type": "string"
        }
      },
      {
        "name": "municipality",
        "in": "query",
        "required": false,
        "schema": {
          "type": "string"
        }
      },
      {
        "name": "format",
        "in": "query",
        "required": false,
        "schema": {
          "type": "string",
          "enum": [
            "json",
            "csv"
          ]
        }
      },
      {
        "name": "lang",
        "in": "query",
        "required": false,
        "schema": {
          "type": "string",
          "enum": [
            "es",
            "en"
          ]
        }
      }
    ],
    "mediaTypes": [
      "application/json",
      "text/csv"
    ],
    "columnFilters": false,
    "pagination": null
  },
  "getIndex": {
    "path": "/",
    "summary": "Entry point with links to every resource",
    "parameters": [],
    "mediaTypes": [
      "application/json"
    ],
    "columnFilters": false,
    "pagination": null
  },
  "listCountries": {
    "path": "/countries",
    "summary": "Countries covered, with their code lists and levels",
    "parameters": [],
    "mediaTypes": [
      "application/json"
    ],
    "columnFilters": false,
    "pagination": null
  },
  "getHousingCycle": {
    "path": "/housing-cycle",
    "summary": "Compare BIS national nominal or inflation-adjusted housing-price changes",
    "parameters": [
      {
        "name": "countries",
        "in": "query",
        "required": false,
        "schema": {
          "type": "string"
        }
      },
      {
        "name": "mode",
        "in": "query",
        "required": false,
        "schema": {
          "type": "string",
          "enum": [
            "real",
            "nominal"
          ]
        }
      },
      {
        "name": "from",
        "in": "query",
        "required": false,
        "schema": {
          "type": "string"
        }
      },
      {
        "name": "to",
        "in": "query",
        "required": false,
        "schema": {
          "type": "string"
        }
      },
      {
        "name": "revision",
        "in": "query",
        "required": false,
        "schema": {
          "type": "string"
        }
      },
      {
        "name": "format",
        "in": "query",
        "required": false,
        "schema": {
          "type": "string",
          "enum": [
            "json",
            "csv"
          ]
        }
      },
      {
        "name": "lang",
        "in": "query",
        "required": false,
        "schema": {
          "type": "string",
          "enum": [
            "es",
            "en"
          ]
        }
      }
    ],
    "mediaTypes": [
      "application/json",
      "text/csv"
    ],
    "columnFilters": false,
    "pagination": null
  },
  "listSeries": {
    "path": "/series/catalog",
    "summary": "Chart-ready datasets, or exact measures, territories and periods for one",
    "parameters": [
      {
        "name": "dataset",
        "in": "query",
        "required": false,
        "schema": {
          "type": "string"
        }
      },
      {
        "name": "revision",
        "in": "query",
        "required": false,
        "schema": {
          "type": "string"
        }
      }
    ],
    "mediaTypes": [
      "application/json"
    ],
    "columnFilters": false,
    "pagination": null
  },
  "getSeries": {
    "path": "/series",
    "summary": "One sourced measure over time for up to three territories",
    "parameters": [
      {
        "name": "dataset",
        "in": "query",
        "required": true,
        "schema": {
          "type": "string"
        }
      },
      {
        "name": "measure",
        "in": "query",
        "required": true,
        "schema": {
          "type": "string"
        }
      },
      {
        "name": "territories",
        "in": "query",
        "required": true,
        "schema": {
          "type": "string"
        }
      },
      {
        "name": "from",
        "in": "query",
        "required": false,
        "schema": {
          "type": "string"
        }
      },
      {
        "name": "to",
        "in": "query",
        "required": false,
        "schema": {
          "type": "string"
        }
      },
      {
        "name": "revision",
        "in": "query",
        "required": false,
        "schema": {
          "type": "string"
        }
      },
      {
        "name": "format",
        "in": "query",
        "required": false,
        "schema": {
          "type": "string"
        }
      },
      {
        "name": "lang",
        "in": "query",
        "required": false,
        "schema": {
          "type": "string"
        }
      }
    ],
    "mediaTypes": [
      "application/json",
      "text/csv"
    ],
    "columnFilters": false,
    "pagination": null
  },
  "listAtlas": {
    "path": "/atlas/catalog",
    "summary": "Atlas maps, datasets, measures and share definitions",
    "parameters": [],
    "mediaTypes": [
      "application/json"
    ],
    "columnFilters": false,
    "pagination": null
  },
  "getAtlas": {
    "path": "/atlas",
    "summary": "A territorial map with a colour scale fixed across time",
    "parameters": [
      {
        "name": "dataset",
        "in": "query",
        "required": true,
        "schema": {
          "type": "string"
        }
      },
      {
        "name": "measure",
        "in": "query",
        "required": true,
        "schema": {
          "type": "string"
        }
      },
      {
        "name": "map",
        "in": "query",
        "required": true,
        "schema": {
          "type": "string"
        }
      },
      {
        "name": "mode",
        "in": "query",
        "required": false,
        "schema": {
          "type": "string"
        }
      },
      {
        "name": "period",
        "in": "query",
        "required": false,
        "schema": {
          "type": "string"
        }
      },
      {
        "name": "baseline",
        "in": "query",
        "required": false,
        "schema": {
          "type": "string"
        }
      },
      {
        "name": "revision",
        "in": "query",
        "required": false,
        "schema": {
          "type": "string"
        }
      },
      {
        "name": "format",
        "in": "query",
        "required": false,
        "schema": {
          "type": "string"
        }
      },
      {
        "name": "lang",
        "in": "query",
        "required": false,
        "schema": {
          "type": "string"
        }
      }
    ],
    "mediaTypes": [
      "application/json",
      "text/csv"
    ],
    "columnFilters": false,
    "pagination": null
  },
  "getHouseholdProfile": {
    "path": "/territories/{id}/household-profile",
    "summary": "Household composition and exact year-earlier comparison",
    "parameters": [
      {
        "name": "id",
        "in": "path",
        "required": true,
        "schema": {
          "type": "string"
        }
      },
      {
        "name": "revision",
        "in": "query",
        "required": false,
        "schema": {
          "type": "string"
        }
      }
    ],
    "mediaTypes": [
      "application/json"
    ],
    "columnFilters": false,
    "pagination": null
  },
  "listDatasets": {
    "path": "/datasets",
    "summary": "The public datasets",
    "parameters": [
      {
        "name": "country",
        "in": "query",
        "required": false,
        "schema": {
          "type": "string"
        }
      },
      {
        "name": "topic",
        "in": "query",
        "required": false,
        "schema": {
          "type": "string"
        }
      }
    ],
    "mediaTypes": [
      "application/json"
    ],
    "columnFilters": false,
    "pagination": null
  },
  "getDataset": {
    "path": "/datasets/{id}",
    "summary": "One dataset: columns, source, licence, checks, links, citation",
    "parameters": [
      {
        "name": "id",
        "in": "path",
        "required": true,
        "schema": {
          "type": "string"
        }
      }
    ],
    "mediaTypes": [
      "application/json"
    ],
    "columnFilters": false,
    "pagination": null
  },
  "queryDataset": {
    "path": "/datasets/{id}/rows",
    "summary": "Rows filtered on declared columns",
    "parameters": [
      {
        "name": "id",
        "in": "path",
        "required": true,
        "schema": {
          "type": "string"
        }
      },
      {
        "name": "columns",
        "in": "query",
        "required": false,
        "schema": {
          "type": "string"
        }
      },
      {
        "name": "order_by",
        "in": "query",
        "required": false,
        "schema": {
          "type": "string"
        }
      },
      {
        "name": "order",
        "in": "query",
        "required": false,
        "schema": {
          "type": "string"
        }
      },
      {
        "name": "limit",
        "in": "query",
        "required": false,
        "schema": {
          "type": "integer",
          "minimum": 1,
          "maximum": 1000,
          "default": 100
        }
      },
      {
        "name": "offset",
        "in": "query",
        "required": false,
        "schema": {
          "type": "integer",
          "minimum": 0
        }
      }
    ],
    "mediaTypes": [
      "application/json"
    ],
    "columnFilters": true,
    "pagination": {
      "kind": "offset",
      "items": "rows",
      "total": "total"
    }
  },
  "downloadCsv": {
    "path": "/datasets/{id}/data.csv",
    "summary": "The whole dataset as CSV",
    "parameters": [
      {
        "name": "id",
        "in": "path",
        "required": true,
        "schema": {
          "type": "string"
        }
      }
    ],
    "mediaTypes": [
      "text/csv"
    ],
    "columnFilters": false,
    "pagination": null
  },
  "downloadJson": {
    "path": "/datasets/{id}/data.json",
    "summary": "The whole dataset as JSON, with its description",
    "parameters": [
      {
        "name": "id",
        "in": "path",
        "required": true,
        "schema": {
          "type": "string"
        }
      }
    ],
    "mediaTypes": [
      "application/json"
    ],
    "columnFilters": false,
    "pagination": null
  },
  "listDatasetRevisions": {
    "path": "/datasets/{id}/revisions",
    "summary": "Retained evidence editions; not a reconstruction of editions before the archive began",
    "parameters": [
      {
        "name": "id",
        "in": "path",
        "required": true,
        "schema": {
          "type": "string"
        }
      }
    ],
    "mediaTypes": [
      "application/json"
    ],
    "columnFilters": false,
    "pagination": null
  },
  "getDatasetRevision": {
    "path": "/datasets/{id}/revisions/{revision}",
    "summary": "Immutable source and dataset metadata for an archived edition",
    "parameters": [
      {
        "name": "id",
        "in": "path",
        "required": true,
        "schema": {
          "type": "string"
        }
      },
      {
        "name": "revision",
        "in": "path",
        "required": true,
        "schema": {
          "type": "string"
        }
      }
    ],
    "mediaTypes": [
      "application/json"
    ],
    "columnFilters": false,
    "pagination": null
  },
  "downloadDatasetRevision": {
    "path": "/datasets/{id}/revisions/{revision}/data.csv",
    "summary": "Exact original CSV of a retained edition",
    "parameters": [
      {
        "name": "id",
        "in": "path",
        "required": true,
        "schema": {
          "type": "string"
        }
      },
      {
        "name": "revision",
        "in": "path",
        "required": true,
        "schema": {
          "type": "string"
        }
      }
    ],
    "mediaTypes": [
      "text/csv"
    ],
    "columnFilters": false,
    "pagination": null
  },
  "findTerritories": {
    "path": "/territories",
    "summary": "Territories by name (accents and case ignored) or all of a country",
    "parameters": [
      {
        "name": "q",
        "in": "query",
        "required": false,
        "schema": {
          "type": "string"
        }
      },
      {
        "name": "country",
        "in": "query",
        "required": false,
        "schema": {
          "type": "string"
        }
      },
      {
        "name": "limit",
        "in": "query",
        "required": false,
        "schema": {
          "type": "integer",
          "minimum": 1,
          "maximum": 500
        }
      }
    ],
    "mediaTypes": [
      "application/json"
    ],
    "columnFilters": false,
    "pagination": null
  },
  "getTerritory": {
    "path": "/territories/{id}",
    "summary": "The latest figure of every measure for one territory, each with its source",
    "parameters": [
      {
        "name": "id",
        "in": "path",
        "required": true,
        "schema": {
          "type": "string"
        }
      },
      {
        "name": "dataset",
        "in": "query",
        "required": false,
        "schema": {
          "type": "string"
        }
      }
    ],
    "mediaTypes": [
      "application/json"
    ],
    "columnFilters": false,
    "pagination": null
  },
  "getHousingActivity": {
    "path": "/territories/{id}/housing-activity",
    "summary": "Provincial cross-dataset analysis: comparable activity counts, unproven hypotheses, household composition over matching construction periods, retained-edition changes, review conditions and source editions. Identical to get_housing_activity in MCP; not causal attribution, buyer preferences or a forecast",
    "parameters": [
      {
        "name": "id",
        "in": "path",
        "required": true,
        "schema": {
          "type": "string"
        }
      },
      {
        "name": "compare",
        "in": "query",
        "required": false,
        "schema": {
          "type": "string"
        }
      },
      {
        "name": "baseline",
        "in": "query",
        "required": false,
        "schema": {
          "type": "string"
        }
      },
      {
        "name": "format",
        "in": "query",
        "required": false,
        "schema": {
          "type": "string",
          "enum": [
            "json",
            "markdown",
            "csv"
          ],
          "default": "json"
        }
      },
      {
        "name": "lang",
        "in": "query",
        "required": false,
        "schema": {
          "type": "string",
          "enum": [
            "es",
            "en"
          ],
          "default": "en"
        }
      }
    ],
    "mediaTypes": [
      "application/json",
      "text/markdown",
      "text/csv"
    ],
    "columnFilters": false,
    "pagination": null
  },
  "getHouseholdsAndCompletions": {
    "path": "/territories/{id}/households-and-completions",
    "summary": "Net household change and gross completions over identical calendar years and geography, with endpoint status and evidence; not a deficit",
    "parameters": [
      {
        "name": "id",
        "in": "path",
        "required": true,
        "schema": {
          "type": "string"
        }
      }
    ],
    "mediaTypes": [
      "application/json"
    ],
    "columnFilters": false,
    "pagination": null
  },
  "getDefinitions": {
    "path": "/definitions",
    "summary": "Fixed definitions and thresholds of a country, with their sources",
    "parameters": [
      {
        "name": "country",
        "in": "query",
        "required": true,
        "schema": {
          "type": "string"
        }
      }
    ],
    "mediaTypes": [
      "application/json"
    ],
    "columnFilters": false,
    "pagination": null
  },
  "listFindings": {
    "path": "/findings",
    "summary": "Findings, newest first, each with the day it was published (`published`), the last day it changed (`updated`), where it first appeared, its figures, explanation and limits",
    "parameters": [],
    "mediaTypes": [
      "application/json"
    ],
    "columnFilters": false,
    "pagination": null
  },
  "getFinding": {
    "path": "/findings/{slug}",
    "summary": "One finding",
    "parameters": [
      {
        "name": "slug",
        "in": "path",
        "required": true,
        "schema": {
          "type": "string"
        }
      }
    ],
    "mediaTypes": [
      "application/json"
    ],
    "columnFilters": false,
    "pagination": null
  }
} as const;
