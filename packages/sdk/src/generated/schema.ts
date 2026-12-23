export interface paths {
    "/openapi.json": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** The public REST contract (OpenAPI 3.1) */
        get: operations["getOpenApi"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/capabilities": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Anonymous access, protocol discovery and the actual read-only tool capabilities */
        get: operations["getCapabilities"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/markets": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Screen all eligible provincial markets and compare up to three
         * @description Same deterministic calculation and pinned editions as the web and MCP screen_markets. AND filters run before stable sorting and pagination. Missing geography and incomplete windows are explicit exclusions. JSON is the current result page; export links request all matches. No commercial-demand or investment inference.
         */
        get: operations["screenMarkets"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/regulations": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * List reviewed housing regulation
         * @description Bilingual reviewed index shared with the website and MCP list_regulations. Includes jurisdiction, scope, official sources, review dates and record links. Not a complete legal register or a list of open grants. Takes no query parameters.
         */
        get: operations["listRegulations"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/regulations/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Read one reviewed housing regulation
         * @description Shared bilingual record with MCP get_regulation: article-level sources, territorial scope, programme-specific conditions, limitations and separately dated legal review. Effective date is not application opening. No legal advice, planning assessment or eligibility decision. Takes no query parameters.
         */
        get: operations["getRegulation"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/flex-living": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Public tourist-apartment and housing context for Flex Living
         * @description Shared report with the bilingual page and MCP get_flex_living_context. Monthly apartment occupancy calendar, stay, capacity, guest nights and separately dated housing context. Explicit source gaps and provisional flags. Not measured flex demand, achieved rents, investment advice or direct year-earlier growth.
         */
        get: operations["getFlexLivingContext"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/trends": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Municipal housing-market trends, signal board, map and history
         * @description Shared housing-first report with the bilingual Trends page and MCP get_housing_trends. Each housing signal retains its source's latest date; the focused indicator has an independently selected period, municipal map and history. Default focus period is the latest with complete observations; the latest source period is returned too. Tourism is optional context, never evidence of buyers. No opportunity score, forecast or provincial substitution.
         */
        get: operations["getHousingTrends"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/outlook/2027/municipal": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Conditional municipal perspectives for 2027, not municipal forecasts
         * @description Same report as the page and MCP get_municipal_outlook_2027. Exact-year historical changes, explicit gaps and partial periods, evidence-linked hypotheses, conditional scenarios and a separate frozen official INE national household projection. No national allocation, probabilities, absorption, latent-demand or second-home estimates. Complete source editions and method remain attached. Original provincial endpoint is unchanged.
         */
        get: operations["getMunicipalOutlook2027"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/municipal-market/catalog": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Municipalities, countries and verified observed series available for comparison */
        get: operations["listMunicipalMarkets"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/municipal-market": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Compare public municipal housing context without provincial substitution
         * @description Same computation as the bilingual page and MCP get_municipal_market. All measures use the latest period of their own edition for every municipality, with null gaps, qualifiers, history links and pinned sources. Different datasets retain their own dates. Not absorption, sales speed, second-home use or an investment ranking.
         */
        get: operations["getMunicipalMarket"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/outlook/2027": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Archived 2027 provincial evidence
         * @deprecated
         * @description Compatibility archive prepared 21 December 2026, shared with MCP get_provincial_outlook_2027. The web now has one municipal outlook: use /api/v1/outlook/2027/municipal for its evidence. This archive retains 48 comparable provinces, four exclusions and fixed source editions. Optional province and municipality add separate current municipal_context. The provincial CSV rejects municipal selections. Not a forecast, absorption measure, investment ranking or deficit estimate.
         */
        get: operations["getProvincialOutlook2027"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Entry point with links to every resource */
        get: operations["getIndex"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/countries": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Countries covered, with their code lists and levels */
        get: operations["listCountries"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/housing-cycle": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Compare BIS national nominal or inflation-adjusted housing-price changes
         * @description Same computation as the bilingual housing-cycle page and MCP get_housing_cycle. Exact common endpoints, raw indices and flags, percent changes, missingness, formula and immutable evidence. National context, not absolute price levels or affordability.
         */
        get: operations["getHousingCycle"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/series/catalog": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Chart-ready datasets, or exact measures, territories and periods for one */
        get: operations["listSeries"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/series": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * One sourced measure over time for up to three territories
         * @description The same computation as the visual explorer and MCP get_series. Exact source precision, missing values/reasons, qualifiers, partial periods, projection kind, limits and edition-pinned reuse links. No interpolation or aggregation.
         */
        get: operations["getSeries"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/atlas/catalog": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Atlas maps, datasets, measures and share definitions */
        get: operations["listAtlas"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/atlas": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * A territorial map with a colour scale fixed across time
         * @description Same computation as MCP get_atlas and the atlas. Includes raw observations, denominators, baselines, missing reasons, source qualifiers, provenance and fixed/latest embed links. Municipal maps use verified local series and province-scoped IGN geometry with its hash and attribution. Discover compatible dataset/map pairs in /atlas/catalog. No provincial substitution, scores or project recommendations.
         */
        get: operations["getAtlas"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/territories/{id}/household-profile": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Household composition and exact year-earlier comparison */
        get: operations["getHouseholdProfile"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/datasets": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** The public datasets */
        get: operations["listDatasets"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/datasets/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** One dataset: columns, source, licence, checks, links, citation */
        get: operations["getDataset"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/datasets/{id}/rows": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Rows filtered on declared columns
         * @description A query parameter named after a column filters by equality (`territory=ES:ine:28079`). Suffixes add operators: `_gte`, `_lte`, `_gt`, `_lt`, `_ne`, `_in` (comma separated) and `_contains`. At most 1000 rows per call.
         */
        get: operations["queryDataset"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/datasets/{id}/data.csv": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** The whole dataset as CSV */
        get: operations["downloadCsv"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/datasets/{id}/data.json": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** The whole dataset as JSON, with its description */
        get: operations["downloadJson"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/datasets/{id}/revisions": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Retained evidence editions; not a reconstruction of editions before the archive began */
        get: operations["listDatasetRevisions"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/datasets/{id}/revisions/{revision}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Immutable source and dataset metadata for an archived edition */
        get: operations["getDatasetRevision"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/datasets/{id}/revisions/{revision}/data.csv": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Exact original CSV of a retained edition */
        get: operations["downloadDatasetRevision"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/territories": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Territories by name (accents and case ignored) or all of a country */
        get: operations["findTerritories"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/territories/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** The latest figure of every measure for one territory, each with its source */
        get: operations["getTerritory"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/territories/{id}/housing-activity": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Provincial cross-dataset analysis: comparable activity counts, unproven hypotheses, household composition over matching construction periods, retained-edition changes, review conditions and source editions. Identical to get_housing_activity in MCP; not causal attribution, buyer preferences or a forecast */
        get: operations["getHousingActivity"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/territories/{id}/households-and-completions": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Net household change and gross completions over identical calendar years and geography, with endpoint status and evidence; not a deficit */
        get: operations["getHouseholdsAndCompletions"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/definitions": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Fixed definitions and thresholds of a country, with their sources */
        get: operations["getDefinitions"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/findings": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Findings, newest first, each with the day it was published (`published`), the last day it changed (`updated`), where it first appeared, its figures, explanation and limits */
        get: operations["listFindings"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/findings/{slug}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** One finding */
        get: operations["getFinding"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
}
export type webhooks = Record<string, never>;
export interface components {
    schemas: {
        Problem: {
            type: string;
            title: string;
            status: number;
            detail: string;
        };
        /** @description One number with everything needed to check it. No figure leaves the server in any other shape. */
        Fact: {
            dataset: string;
            measure: string;
            label: components["schemas"]["Localized"];
            value: number;
            unit?: string;
            currency?: string;
            period: string;
            /**
             * @description What qualifies the figure in its own row: how many quarters or months of the period it covers. A year
             *     with `quarters: 2` is half a year and is not comparable with a full one.
             */
            coverage?: components["schemas"]["Record_8"];
            /** @description Source row metadata, including provisional/estimated/suppressed flags, not only numeric coverage. */
            qualifiers?: {
                name: string;
                label: components["schemas"]["Localized"];
                value: components["schemas"]["Cell"];
            }[];
            territory: {
                id: string;
                name: string;
            };
            source: {
                name: string;
                url: string;
                license: string;
            };
            as_of: string;
            revision: components["schemas"]["DataRevision"];
        };
        __type: Record<string, never>;
        Record: components["schemas"]["__type"];
        Record_1: components["schemas"]["Record"];
        __type_1: Record<string, never>;
        Record_2: components["schemas"]["__type_1"];
        Country: {
            code: string;
            name: components["schemas"]["Localized"];
            currency: string;
            languages: string[];
            levels: string[];
            schemes: components["schemas"]["Record_3"];
            /** @description First-level regions by ISO 3166-2 code. */
            regions?: components["schemas"]["Record_4"];
            /**
             * @description The country's page: its opening text, the part of the country its key figures are about when they are
             *     not about all of it, and a short address.
             */
            page?: {
                lead: components["schemas"]["Localized"];
                scope?: components["schemas"]["Localized_1"];
                alias?: string;
                territory_links?: string[];
            };
            /**
             * @description The first-level regions that have a page of their own, by ISO 3166-2 code: its opening text and a short
             *     address. A region is a part of its country, and its page hangs from the country's.
             */
            region_pages?: components["schemas"]["Record_6"];
        };
        __type_2: {
            es: string;
            en: string;
        };
        Localized: components["schemas"]["__type_2"];
        __type_3: Record<string, never>;
        Record_3: components["schemas"]["__type_3"];
        Record_4: components["schemas"]["Record_5"];
        __type_4: Record<string, never>;
        Record_5: components["schemas"]["__type_4"];
        Localized_1: components["schemas"]["Localized"];
        Record_6: components["schemas"]["Record_7"];
        __type_5: Record<string, never>;
        Record_7: components["schemas"]["__type_5"];
        DataRevision: {
            /** @description Hash of the source, metadata and CSV together. Never a moving version alias. */
            id: string;
            data_sha256: string;
        };
        __object: {
            source: {
                id: string;
                name: string;
                url: string;
                license: string;
                license_url: string;
                attribution: components["schemas"]["Localized"];
            };
            citation: {
                es: string;
                en: string;
            };
            links: {
                self: string;
                rows: string;
                csv: string;
                json: string;
                page: string;
                revisions: string;
                evidence: string;
                immutable_csv: string;
            };
            reading?: components["schemas"]["EvidenceReading"];
            rows: number;
            revision: components["schemas"]["DataRevision"];
            id: string;
            status: string;
            version: string;
            published_at: string;
            visibility: string;
            countries: string[];
            currency?: string;
            topic: string;
            /** @description How to cite this dataset when it is not its source's general line: it names the body that keeps the data. */
            attribution?: components["schemas"]["Localized_1"];
            inputs?: string[];
            title: components["schemas"]["Localized"];
            description: components["schemas"]["Localized"];
            origin: components["schemas"]["Localized"];
            source_url: string;
            grain: components["schemas"]["Localized"];
            period: components["schemas"]["Localized"];
            coverage: components["schemas"]["Localized"];
            retrieved: string;
            /** @description Last successful comparison of the whole file with the publisher, not its retrieval date. */
            last_checked?: string;
            /** @description A verified difference awaiting a reviewed refresh; never inferred from the age of the data. */
            update_pending?: components["schemas"]["Localized_1"];
            source_updated?: string;
            /** @description The BigQuery view the data file is exported from. Absent while the source is not in the warehouse. */
            warehouse?: string;
            checked: components["schemas"]["Localized"];
            refresh: components["schemas"]["Localized"];
            license: components["schemas"]["Localized"];
            pii: string;
            formats: string[];
            lineage: string;
            columns: components["schemas"]["Column"][];
        };
        EvidenceReading: {
            id: string;
            title: components["schemas"]["Localized"];
            measures: components["schemas"]["Localized"];
            limitation: components["schemas"]["Localized"];
            sources?: {
                title: components["schemas"]["Localized"];
                url: string;
            }[];
        };
        Column: {
            name: string;
            type: components["schemas"]["ColumnType"];
            unit?: string;
            /**
             * @description `meta` qualifies the figures of its row (quarters with data); `period` is part of the date (a quarter).
             * @enum {string}
             */
            role?: "meta" | "period";
            /** @description Source columns that count coverage for this measure, when not the shared quarters/months fields. */
            coverage?: components["schemas"]["Partial"];
            label: components["schemas"]["Localized"];
        };
        /**
         * @description `date` is a day in ISO form (`2026-01-01`), for a stock counted on that day: it sorts and compares as text.
         * @enum {string}
         */
        ColumnType: "boolean" | "date" | "integer" | "number" | "territory" | "text" | "url" | "year";
        Partial: components["schemas"]["Partial_1"];
        __type_6: {
            quarters?: string;
            months?: string;
        };
        Partial_1: components["schemas"]["__type_6"];
        Dataset: components["schemas"]["__object"];
        QueryResult: {
            dataset: components["schemas"]["Provenance"];
            columns: components["schemas"]["Pick<Column,\"name\"|\"type\"|\"unit\"|\"label\">"][];
            total: number;
            offset: number;
            returned: number;
            rows: components["schemas"]["Row"][];
        };
        Provenance: {
            id: string;
            title: components["schemas"]["Localized"];
            version: string;
            source: {
                id: string;
                name: string;
                origin: components["schemas"]["Localized"];
                url: string;
                license: components["schemas"]["Localized"];
                license_url: string;
                attribution: components["schemas"]["Localized"];
            };
            period: components["schemas"]["Localized"];
            retrieved: string;
            last_checked?: string;
            update_pending?: components["schemas"]["Localized_1"];
            source_updated?: string;
            checked: components["schemas"]["Localized"];
            revision: components["schemas"]["DataRevision"];
        };
        "Pick<Column,\"name\"|\"type\"|\"unit\"|\"label\">": {
            name: string;
            type: components["schemas"]["ColumnType"];
            unit?: string;
            label: components["schemas"]["Localized"];
        };
        Row: Record<string, never>;
        Dataset_1: {
            id: string;
            status: string;
            version: string;
            published_at: string;
            visibility: string;
            countries: string[];
            currency?: string;
            topic: string;
            source: string;
            /** @description How to cite this dataset when it is not its source's general line: it names the body that keeps the data. */
            attribution?: components["schemas"]["Localized_1"];
            inputs?: string[];
            title: components["schemas"]["Localized"];
            description: components["schemas"]["Localized"];
            origin: components["schemas"]["Localized"];
            source_url: string;
            grain: components["schemas"]["Localized"];
            period: components["schemas"]["Localized"];
            coverage: components["schemas"]["Localized"];
            retrieved: string;
            /** @description Last successful comparison of the whole file with the publisher, not its retrieval date. */
            last_checked?: string;
            /** @description A verified difference awaiting a reviewed refresh; never inferred from the age of the data. */
            update_pending?: components["schemas"]["Localized_1"];
            source_updated?: string;
            /** @description The BigQuery view the data file is exported from. Absent while the source is not in the warehouse. */
            warehouse?: string;
            checked: components["schemas"]["Localized"];
            refresh: components["schemas"]["Localized"];
            license: components["schemas"]["Localized"];
            pii: string;
            formats: string[];
            lineage: string;
            columns: components["schemas"]["Column"][];
        };
        Source: {
            id: string;
            name: string;
            country: string;
            url: string;
            license: string;
            license_url: string;
            attribution: components["schemas"]["Localized"];
            terms_checked: string;
        };
        Territory: {
            /** @description `ES` for a country; inside it, country, scheme and code: `ES:ine:28079` (a municipality), `ES:ine-prov:28`. */
            id: string;
            country: string;
            scheme?: string;
            code?: string;
            level: string;
            name: string;
            /** @description The territory it belongs to, as the source names it (a province for a Spanish municipality). */
            within?: string;
            /** @description First-level region, as an ISO 3166-2 code. */
            region?: string;
            /** @description Id of the territory it belongs to: a province for a municipality, a region for a province, the country. */
            parent?: string;
            /** @description Its own ISO 3166-2 code, where it has one (regions and provinces). */
            iso?: string;
            /** @description Other names it answers to: the short and the English name of a region («Baleares», «Balearic Islands»). */
            also?: string[];
            datasets: string[];
        };
        Record_8: components["schemas"]["Record_9"];
        __type_7: Record<string, never>;
        Record_9: components["schemas"]["__type_7"];
        Cell: null | string | number | boolean;
        Definition: {
            id: string;
            number?: number;
            unit?: string;
            value: components["schemas"]["Localized"];
            source: {
                name: string;
                url: string;
            };
        };
        Finding: components["schemas"]["Omit<FindingSummary,\"slug\">"] & {
            slug: string;
            page: string;
        };
        "Omit<FindingSummary,\"slug\">": {
            countries: string[];
            title: {
                es: string;
                en: string;
            };
            /** @description Day the finding was first published, ISO. */
            published: string;
            /** @description The first-level regions it is about, by ISO 3166-2 code, when it is not about the whole country. */
            regions?: string[];
            limits: {
                es: string[];
                en: string[];
            };
            datasets: string[];
            questions: ("buyer" | "costs" | "demand" | "land" | "product" | "supply")[];
            /** @description Where it first appeared, when that was not this site. */
            first_published?: {
                where: string;
                url: string;
            };
            /** @description Last day its figures or its explanation changed, ISO. */
            updated: string;
            statement: {
                es: string;
                en: string;
            };
            figures: components["schemas"]["FindingFigure"][];
            /** @description How to read the chart and the answers to the questions readers asked, in both languages. */
            explanation: {
                es: components["schemas"]["Explanation"];
                en: components["schemas"]["Explanation"];
            };
        };
        FindingFigure: {
            id: string;
            value: number;
            unit: string;
            description: string;
        };
        Explanation: {
            how_to_read: string[];
            questions: {
                q: string;
                a: string;
            }[];
        };
        SeriesPlace: {
            /** @description `ES` for a country; inside it, country, scheme and code: `ES:ine:28079` (a municipality), `ES:ine-prov:28`. */
            id: string;
            name: string;
            country: string;
            /** @description The territory it belongs to, as the source names it (a province for a Spanish municipality). */
            within?: string;
            level: string;
        };
        Array: components["schemas"]["SeriesDescriptor"][];
        SeriesDescriptor: {
            id: string;
            title: components["schemas"]["Localized"];
            description: components["schemas"]["Localized"];
            topic: string;
            countries: string[];
            /** @enum {string} */
            kind: "projection" | "series";
            measures: components["schemas"]["Column"][];
            periods: string[];
            territory_count: number;
            revision: string;
        };
        Awaited: components["schemas"]["Array"];
        __object_1: {
            selection: components["schemas"]["{dataset:string;measure:string;territories:string[];from?:string|undefined;to?:string|undefined;revision?:string|undefined;}"];
            /** @enum {string} */
            kind: "projection" | "series";
            measure: components["schemas"]["Column"];
            periods: string[];
            territories: {
                points: components["schemas"]["SeriesPoint"][];
                within?: string;
                id: string;
                name: string;
                country: string;
                level: string;
            }[];
            limits: components["schemas"]["Localized"];
            source: components["schemas"]["Dataset"];
            citation: {
                es: string;
                en: string;
            };
            links: {
                page: {
                    es: string;
                    en: string;
                };
                json: string;
                csv: string;
                embed: {
                    fixed: {
                        es: string;
                        en: string;
                    };
                    latest: {
                        es: string;
                        en: string;
                    };
                };
            };
        };
        "{dataset:string;measure:string;territories:string[];from?:string|undefined;to?:string|undefined;revision?:string|undefined;}": {
            dataset: string;
            measure: string;
            territories: string[];
            from?: string;
            to?: string;
            revision?: string;
        };
        SeriesPoint: {
            period: string;
            value: null | number;
            /** @enum {string} */
            status: "missing_row" | "missing_value" | "value";
            partial: boolean;
            coverage: components["schemas"]["Record_9"];
            qualifiers: components["schemas"]["NonNullable"];
        };
        Array_1: {
            name: string;
            label: components["schemas"]["Localized"];
            value: components["schemas"]["Cell"];
        }[];
        NonNullable: components["schemas"]["Array_1"];
        DataSeries: components["schemas"]["__object_1"];
        __object_2: {
            maps: ({
                id: string;
                country: string;
                level: string;
                parent: string;
                name: {
                    es: string;
                    en: string;
                };
                source: string;
                license: string;
                attribution: string;
                geometry_sha256: string;
            } | {
                id: string;
                country: string;
                level: string;
                name: {
                    es: string;
                    en: string;
                };
                source: string;
                license: string;
                parent: null;
            })[];
            datasets: {
                maps: string[];
                territories: components["schemas"]["SeriesPlace"][];
                source: components["schemas"]["Dataset"];
                id: string;
                title: components["schemas"]["Localized"];
                description: components["schemas"]["Localized"];
                topic: string;
                countries: string[];
                /** @enum {string} */
                kind: "projection" | "series";
                measures: components["schemas"]["Column"][];
                periods: string[];
                territory_count: number;
                revision: string;
            }[];
            modes: string[];
            share_measures: {
                "es-households-territorial": ("four_or_more" | "one_person" | "three_people" | "two_people")[];
            };
        };
        Awaited_1: components["schemas"]["__object_2"];
        __object_3: {
            coverage: {
                mapped: number;
                comparable: number;
            };
            scale: {
                min: number;
                max: number;
                scope: string;
                /** @enum {string} */
                palette: "diverging" | "sequential";
            };
            geography: {
                parent?: string;
                name?: {
                    es: string;
                    en: string;
                };
                geometry_sha256?: string;
                attribution?: string;
                id: string;
                country: string;
                level: string;
                source: string;
                license: string;
            };
            source: components["schemas"]["Dataset"];
            citation: {
                es: string;
                en: string;
            };
            method: string;
            links: {
                page: {
                    es: string;
                    en: string;
                };
                json: string;
                csv: string;
                embed: {
                    fixed: {
                        es: string;
                        en: string;
                    };
                    latest: {
                        es: string;
                        en: string;
                    };
                };
            };
            geometry?: components["schemas"]["{width:number;height:number;regions:{territory:string;label:[number,number];d:string;}[];context?:{name:string;d:string;}[]|undefined;inset?:[number,number,number,number]|undefined;}"] | {
                regions: components["schemas"]["MapRegion"][];
                inset: [
                    number,
                    number,
                    number,
                    number
                ];
                source: string;
                license: string;
                width: number;
                height: number;
                id: string;
                country: string;
                level: string;
                name: {
                    es: string;
                    en: string;
                };
            };
            selection: {
                revision: string;
                baseline?: string;
                /** @enum {string} */
                mode: "change" | "share" | "value";
                period: string;
                dataset: string;
                measure: string;
                map: string;
            };
            measure: {
                unit?: string;
                name: string;
                type: components["schemas"]["ColumnType"];
                /**
                 * @description `meta` qualifies the figures of its row (quarters with data); `period` is part of the date (a quarter).
                 * @enum {string}
                 */
                role?: "meta" | "period";
                /** @description Source columns that count coverage for this measure, when not the shared quarters/months fields. */
                coverage?: components["schemas"]["Partial"];
                label: components["schemas"]["Localized"];
            };
            periods: string[];
            cells: {
                territory: string;
                name: string;
                slug: string;
                has_series: boolean;
                value: null | number;
                reason: null | string;
                observation: components["schemas"]["SeriesPoint"];
                baseline: components["schemas"]["SeriesPoint"] | null;
                denominator: null | number;
            }[];
        };
        "{width:number;height:number;regions:{territory:string;label:[number,number];d:string;}[];context?:{name:string;d:string;}[]|undefined;inset?:[number,number,number,number]|undefined;}": {
            width: number;
            height: number;
            regions: components["schemas"]["{territory:string;label:[number,number];d:string;}"][];
            context?: components["schemas"]["{name:string;d:string;}"][];
            inset?: [
                number,
                number,
                number,
                number
            ];
        };
        "{territory:string;label:[number,number];d:string;}": {
            territory: string;
            label: [
                number,
                number
            ];
            d: string;
        };
        "{name:string;d:string;}": {
            name: string;
            d: string;
        };
        MapRegion: {
            territory: string;
            label: [
                number,
                number
            ];
            d: string;
        };
        Atlas: components["schemas"]["__object_3"];
        __object_4: {
            selection: {
                /** @enum {string} */
                mode: "nominal" | "real";
                countries: string[];
                from: string;
                to: string;
                revision: string;
            };
            countries: {
                id: string;
                name: components["schemas"]["Localized"];
            }[];
            common_periods: string[];
            periods: string[];
            territories: {
                name: components["schemas"]["Localized"];
                id: string;
                country: string;
                level: string;
                baseline: {
                    period: string;
                    source_index: number;
                    source_status: string;
                };
                latest_observation: string;
                last_published_period: string;
                change_pct: number;
                points: {
                    period: string;
                    value: null | number;
                    source_index: null | number;
                    source_status: null | string;
                    /** @enum {string} */
                    status: "missing_row" | "missing_value" | "value";
                    partial: boolean;
                    coverage: Record<string, never>;
                    qualifiers: {
                        name: string;
                        label: {
                            es: string;
                            en: string;
                        };
                        value: string;
                    }[];
                }[];
            }[];
            measure: components["schemas"]["Column"];
            method: {
                url: string;
                id: string;
                formula: string;
                es: string;
                en: string;
                limits: {
                    es: string;
                    en: string;
                };
            };
            source: components["schemas"]["Dataset"];
            citation: {
                es: string;
                en: string;
            };
            links: {
                page: {
                    es: string;
                    en: string;
                };
                json: string;
                csv: string;
            };
        };
        HousingCycle: components["schemas"]["__object_4"];
        __object_5: {
            countries: {
                code: string;
                name: components["schemas"]["Localized"];
            }[];
            territories: {
                id: string;
                name: string;
                country: string;
                parent: null | string;
                within: null | string;
                slug: string;
                datasets: string[];
            }[];
            datasets: components["schemas"]["SeriesDescriptor"][];
        };
        Awaited_2: components["schemas"]["__object_5"];
        __object_6: {
            selection: components["schemas"]["{territories:string[];editions?:Record<string,string>|undefined;}"];
            territories: {
                id: string;
                name: string;
                country: string;
                parent: null | string;
                within: null | string;
                slug: string;
                datasets: string[];
            }[];
            panels: {
                id: string;
                period: string;
                measures: {
                    measure: components["schemas"]["Column"];
                    observations: {
                        period: string;
                        value: null | number;
                        /** @enum {string} */
                        status: "missing_row" | "missing_value" | "value";
                        partial: boolean;
                        coverage: components["schemas"]["Record_9"];
                        qualifiers: components["schemas"]["NonNullable"];
                        territory: string;
                    }[];
                }[];
                series: components["schemas"]["__object_1"];
                source: components["schemas"]["Dataset"];
                citation: {
                    es: string;
                    en: string;
                };
            }[];
            method: {
                url: string;
                id: string;
                scope: {
                    es: string;
                    en: string;
                };
                comparison: {
                    es: string;
                    en: string;
                };
                limits: {
                    es: string;
                    en: string;
                };
                commercial_evidence_needed: {
                    es: string;
                    en: string;
                };
            };
            links: {
                gravity: string;
                page: {
                    es: string;
                    en: string;
                };
                json: string;
                csv: string;
            };
        };
        "{territories:string[];editions?:Record<string,string>|undefined;}": {
            territories: string[];
            editions?: components["schemas"]["Record_2"];
        };
        MunicipalMarket: components["schemas"]["__object_6"];
        __object_7: {
            id: string;
            method: {
                url: string;
                signals: {
                    dataset: string;
                    measure: string;
                    lens: string;
                    question: {
                        es: string;
                        en: string;
                    };
                    watch: {
                        es: string;
                        en: string;
                    };
                }[];
                id: string;
                extends: string;
                prepared: string;
                change: {
                    es: string;
                    en: string;
                };
                source_aliases: {
                    "es-municipal-population": string;
                };
                planning_year: number;
                national_context: {
                    dataset: string;
                    revision: string;
                    from: string;
                    to: string;
                    source_checked: string;
                };
                calculation: {
                    es: string;
                    en: string;
                };
                scope: {
                    es: string;
                    en: string;
                };
                scenarios: {
                    id: string;
                    title: {
                        es: string;
                        en: string;
                    };
                    condition: {
                        es: string;
                        en: string;
                    };
                    action: {
                        es: string;
                        en: string;
                    };
                }[];
                hypotheses: {
                    cost: {
                        up: {
                            es: string;
                            en: string;
                        };
                        down: {
                            es: string;
                            en: string;
                        };
                        flat: {
                            es: string;
                            en: string;
                        };
                    };
                    income: {
                        up: {
                            es: string;
                            en: string;
                        };
                        down: {
                            es: string;
                            en: string;
                        };
                        flat: {
                            es: string;
                            en: string;
                        };
                    };
                    residents: {
                        up: {
                            es: string;
                            en: string;
                        };
                        down: {
                            es: string;
                            en: string;
                        };
                        flat: {
                            es: string;
                            en: string;
                        };
                    };
                    jobs: {
                        up: {
                            es: string;
                            en: string;
                        };
                        down: {
                            es: string;
                            en: string;
                        };
                        flat: {
                            es: string;
                            en: string;
                        };
                    };
                    supply: {
                        up: {
                            es: string;
                            en: string;
                        };
                        down: {
                            es: string;
                            en: string;
                        };
                        flat: {
                            es: string;
                            en: string;
                        };
                    };
                    rental_activity: {
                        up: {
                            es: string;
                            en: string;
                        };
                        down: {
                            es: string;
                            en: string;
                        };
                        flat: {
                            es: string;
                            en: string;
                        };
                    };
                };
            };
            selection: components["schemas"]["{territories:string[];editions?:Record<string,string>|undefined;}"];
            national: {
                kind: string;
                territory: string;
                from: string;
                to: string;
                previous: number;
                current: number;
                change: number;
                unit: string;
                source: components["schemas"]["Dataset"];
            };
            municipalities: {
                id: string;
                name: string;
                signals: {
                    hypothesis: {
                        es: string;
                        en: string;
                    } | null;
                    lens: string;
                    question: {
                        es: string;
                        en: string;
                    };
                    watch: {
                        es: string;
                        en: string;
                    };
                    source: components["schemas"]["Dataset"];
                    history: {
                        page: {
                            es: string;
                            en: string;
                        };
                        json: string;
                        csv: string;
                        embed: {
                            fixed: {
                                es: string;
                                en: string;
                            };
                            latest: {
                                es: string;
                                en: string;
                            };
                        };
                    };
                    /** @enum {string} */
                    status: "comparable" | "missing_current" | "missing_previous" | "partial_period";
                    current: components["schemas"]["SeriesPoint"];
                    previous: components["schemas"]["SeriesPoint"] | null;
                    change: null | number;
                    change_pct: null | number;
                    direction: ("down" | "flat" | "up") | null;
                    dataset: string;
                    measure: components["schemas"]["Column"];
                    previous_period: string;
                }[];
                comparable: number;
                scenario_basis: {
                    dataset: string;
                    period: string;
                    direction: ("down" | "flat" | "up") | null;
                    revision: string;
                }[];
                unreviewed_datasets: string[];
            }[];
            evidence: components["schemas"]["__object_6"];
            links: {
                page: {
                    es: string;
                    en: string;
                };
                json: string;
                observations_csv: string;
            };
        };
        Awaited_3: components["schemas"]["__object_7"];
        __object_8: {
            id: string;
            title: {
                es: string;
                en: string;
            };
            method: {
                id: string;
                prepared: string;
                source_checked: string;
                current: {
                    from: string;
                    to: string;
                };
                previous: {
                    from: string;
                    to: string;
                };
                inputs: {
                    dataset: string;
                    revision: string;
                    latest: string;
                }[];
                geography: string;
                calculation: string;
                evidence: string;
                examples: string;
                limits: {
                    es: string;
                    en: string;
                };
            };
            coverage: {
                comparable: number;
                disclosed: number;
                excluded: {
                    id: string;
                    name: string;
                    reason: string;
                }[];
            };
            counts: {
                comparable: number;
                permits_sales_opposite: number;
                permits_completions_opposite: number;
                smaller_up_larger_down: number;
                smaller_up_larger_up: number;
            };
            readings: {
                es: {
                    count: number;
                    title: string;
                    lead: string;
                    question: string;
                    evidence: string;
                }[];
                en: {
                    count: number;
                    title: string;
                    lead: string;
                    question: string;
                    evidence: string;
                }[];
            };
            provinces: {
                id: string;
                name: string;
                permits: components["schemas"]["ActivityFigures"];
                completions: components["schemas"]["ActivityFigures"];
                sales: components["schemas"]["ActivityFigures"];
                households: {
                    status: string;
                    latest: string;
                    period: {
                        from: string;
                        to: string;
                    };
                    endpoints: {
                        from: string;
                        to: string;
                        start_status: string;
                        end_status: string;
                    };
                    total: {
                        previous: number;
                        current: number;
                        change: number;
                    };
                    groups: {
                        /** @enum {string} */
                        id: "four_or_more" | "one_person" | "three_people" | "two_people";
                        previous: number;
                        current: number;
                        change: number;
                        previous_share_pct: null | number;
                        current_share_pct: null | number;
                        share_change_pp: null | number;
                    }[];
                };
                smaller_household_change: number;
                larger_household_change: number;
            }[];
            municipal_context: {
                mode: string;
                notice: {
                    es: string;
                    en: string;
                };
                limitations: {
                    es: string;
                    en: string;
                };
                provinces: {
                    id: string;
                    name: string;
                    municipalities_with_data: number;
                }[];
                province: {
                    id: string;
                    name: string;
                    municipalities_with_data: number;
                } | null;
                municipalities: {
                    id: string;
                    name: string;
                }[];
                report: components["schemas"]["__object_6"] | null;
                links: {
                    page: {
                        es: string;
                        en: string;
                    };
                    json: string;
                };
            };
            examples: {
                sales: string[];
                completions: string[];
                households: string[];
            };
            sources: components["schemas"]["Dataset"][];
            links: {
                page: {
                    es: string;
                    en: string;
                };
                json: string;
                csv: {
                    es: string;
                    en: string;
                };
                method: string;
            };
        };
        ActivityFigures: {
            id: components["schemas"]["ActivityMeasure"];
            current: number;
            previous: number;
            change_pct: null | number;
            history: {
                period: string;
                value: number;
                partial: boolean;
            }[];
        };
        /** @enum {string} */
        ActivityMeasure: "homes_completed" | "homes_permitted" | "sales_new";
        ProvincialOutlook: components["schemas"]["__object_8"];
        __object_9: {
            selection: components["schemas"]["{editions?:Record<string,string>|undefined;territories?:string[]|undefined;dataset?:string|undefined;period?:string|undefined;}"];
            example: boolean;
            method: {
                id: string;
                limits: {
                    es: string;
                    en: string;
                };
                change: string;
                snapshot: string;
            };
            territories: {
                id: string;
                name: string;
                country: string;
                parent: null | string;
                within: null | string;
                slug: string;
                datasets: string[];
            }[];
            indicators: {
                id: string;
                label: components["schemas"]["Localized"];
                topic: string;
                period: string;
                covered: number;
            }[];
            periods: string[];
            latestPeriod: string;
            series: components["schemas"]["__object_1"];
            summary: {
                territory: string;
                point: {
                    period: string;
                    value: null | number;
                    /** @enum {string} */
                    status: "missing_row" | "missing_value" | "value";
                    partial: boolean;
                    coverage: components["schemas"]["Record_9"];
                    qualifiers: components["schemas"]["NonNullable"];
                    territory: string;
                };
                previous: components["schemas"]["SeriesPoint"] | null;
                change: {
                    value: null;
                    reason: string;
                } | {
                    value: null | number;
                    reason: null;
                };
            }[];
            signals: {
                id: string;
                measure: components["schemas"]["Column"];
                period: string;
                source: components["schemas"]["Dataset"];
                observations: {
                    change: {
                        value: null;
                        reason: string;
                    } | {
                        value: null | number;
                        reason: null;
                    };
                    period: string;
                    value: null | number;
                    /** @enum {string} */
                    status: "missing_row" | "missing_value" | "value";
                    partial: boolean;
                    coverage: components["schemas"]["Record_9"];
                    qualifiers: components["schemas"]["NonNullable"];
                    territory: string;
                }[];
            }[];
            atlas: components["schemas"]["__object_3"] | null;
            links: {
                gravity: string;
                page: {
                    es: string;
                    en: string;
                };
                json: string;
                csv: string;
                series_csv: string;
            };
        };
        "{editions?:Record<string,string>|undefined;territories?:string[]|undefined;dataset?:string|undefined;period?:string|undefined;}": {
            editions?: components["schemas"]["Record_2"];
            territories?: string[];
            dataset?: string;
            period?: string;
        };
        Trends: components["schemas"]["__object_9"];
        __object_10: {
            selection: {
                territory: string;
                period: string;
                editions: components["schemas"]["Record_2"];
            };
            example: boolean;
            place: components["schemas"]["SeriesPlace"];
            places: components["schemas"]["SeriesPlace"][];
            periods: string[];
            latestPeriod: string;
            lastObservedOccupancyPeriod: null | string;
            method: {
                url: string;
                id: string;
                scope: {
                    es: string;
                    en: string;
                };
                comparison: {
                    es: string;
                    en: string;
                };
                geography: {
                    es: string;
                    en: string;
                };
                missingness: {
                    es: string;
                    en: string;
                };
                unmeasured: string[];
                boundary: {
                    es: string;
                    en: string;
                };
            };
            regulatoryContext: {
                url: string;
                page: {
                    es: string;
                    en: string;
                };
                id: string;
                kind: string;
                country: string;
                reviewed_at: string;
                consolidated_at: string;
                source: {
                    name: string;
                    url: string;
                };
                title: {
                    es: string;
                    en: string;
                };
                scope: {
                    es: string;
                    en: string;
                };
                conditions: {
                    article: string;
                    url: string;
                    text: {
                        es: string;
                        en: string;
                    };
                }[];
                limitation: {
                    es: string;
                    en: string;
                };
            };
            observations: {
                measure: components["schemas"]["Column"];
                point: components["schemas"]["SeriesPoint"];
            }[];
            calendar: {
                year: number;
                months: {
                    period: string;
                    value: null | number;
                    provisional: boolean;
                    status: string;
                }[];
            }[];
            history: components["schemas"]["__object_1"];
            housing: {
                measure: components["schemas"]["Column"];
                point: components["schemas"]["SeriesPoint"];
                source: components["schemas"]["Dataset"];
            }[];
            source: components["schemas"]["Dataset"];
            links: {
                gravity: string;
                es: string;
                en: string;
                json: string;
                csv: string;
            };
        };
        FlexLiving: components["schemas"]["__object_10"];
        __object_11: {
            territory: {
                id: string;
                name: string;
                level: string;
            };
            period: string;
            previous_period: string;
            groups: {
                /** @enum {string} */
                id: "four_or_more" | "one_person" | "three_people" | "two_people";
                label: components["schemas"]["Localized"];
                current: components["schemas"]["SeriesPoint"];
                previous: components["schemas"]["SeriesPoint"];
                share: null | number;
                previous_share: null | number;
                change_pp: null | number;
                link: components["schemas"]["Record_2"];
            }[];
            source: components["schemas"]["Dataset"];
            method: {
                id: string;
                url: string;
                es: string;
                en: string;
            };
        };
        HouseholdProfile: components["schemas"]["__object_11"];
        __object_12: {
            territory: {
                id: string;
                name: string;
                level: string;
            };
            method: {
                id: string;
                version: string;
                published: string;
                inputs: string[];
                geography: string;
                excluded_territories: string[];
                period: string;
                validation: string[];
                limits: {
                    es: string;
                    en: string;
                };
                review: {
                    es: string;
                    en: string;
                };
            };
            latest: components["schemas"]["HouseholdYear"];
            years: components["schemas"]["HouseholdYear"][];
            cumulative: {
                from: number;
                to: number;
                households_change: number;
                homes_completed: number;
            };
            input_latest: {
                households: string;
                completions: string;
            };
            sources: components["schemas"]["Provenance"][];
        };
        HouseholdYear: {
            year: number;
            households_start: number;
            households_end: number;
            households_change: number;
            start_status: string;
            end_status: string;
            homes_completed: number;
        };
        HouseholdsAndCompletions: components["schemas"]["__object_12"];
        HousingActivity: {
            links: {
                gravity: string;
            };
            method: {
                id: string;
                window_months: number;
                history_windows: number;
                geography: string;
                cutoff: string;
                current: string;
                previous: string;
                change_pct: string;
                history: string;
                missing: string;
                inputs: {
                    homes_permitted: string;
                    homes_completed: string;
                    sales_new: string;
                };
                limits: {
                    es: string;
                    en: string;
                };
            };
            analysis_method: {
                id: string;
                evidence_method: string;
                question: {
                    es: string;
                    en: string;
                };
                scope: string;
                excluded_territories: string[];
                exclusion_reason: {
                    es: string;
                    en: string;
                };
                direction: string;
                pattern: string;
                persistence: string;
                delivery_hypothesis: string;
                other_hypotheses: string;
                review: {
                    es: string;
                    en: string;
                };
                limits: {
                    es: string;
                    en: string;
                };
            };
            household_method: {
                id: string;
                version: string;
                published: string;
                inputs: string[];
                period: string;
                geography_method: string;
                validation: string[];
                limits: {
                    es: string;
                    en: string;
                };
                review: {
                    es: string;
                    en: string;
                };
            };
            editions_method: {
                id: string;
                version: string;
                published: string;
                baseline: string;
                comparison: string;
                limits: {
                    es: string;
                    en: string;
                };
            };
            review: {
                baseline: string;
                compared_with: null | string;
                url: {
                    es: string;
                    en: string;
                };
                saved_url: {
                    es: string;
                    en: string;
                };
            };
            current: {
                from: string;
                to: string;
            };
            previous: {
                from: string;
                to: string;
            };
            latest: {
                dataset: string;
                territory: string;
                period: string;
            }[];
            territories: {
                id: string;
                name: string;
                measures: components["schemas"]["ActivityFigures"][];
                analysis: components["schemas"]["HousingReading"];
                households: components["schemas"]["ReturnType"];
                edition_changes: components["schemas"]["Awaited_4"];
            }[];
            sources: components["schemas"]["Provenance"][];
        };
        HousingReading: {
            /** @enum {string} */
            status: "available" | "incompatible_geography";
            method: string;
            conclusion: components["schemas"]["Localized"];
            implication: components["schemas"]["Localized"];
            pattern: ("contracting" | "expanding" | "projects_ahead" | "sales_ahead" | "unchanged") | null;
            persistence: {
                consecutive_transitions: number;
                available_transitions: number;
            } | null;
            observations: {
                measure: components["schemas"]["ActivityMeasure"];
                current: number;
                previous: number;
                change: number;
                direction: components["schemas"]["Direction"];
            }[];
            hypotheses: {
                /** @enum {string} */
                id: "buyer_demand" | "delivery_timing" | "development_constraints";
                status: components["schemas"]["HypothesisStatus"];
                title: components["schemas"]["Localized"];
                assessment: components["schemas"]["Localized"];
                evidence_needed: components["schemas"]["Localized"];
            }[];
        };
        /** @enum {string} */
        Direction: "down" | "unchanged" | "up";
        /** @enum {string} */
        HypothesisStatus: "compatible" | "not_corroborated" | "untested";
        ReturnType: {
            reading: {
                es: string;
                en: string;
            };
            status: string;
        } | {
            works: {
                homes_permitted: number;
                homes_completed: number;
            };
            reading: {
                es: string;
                en: string;
            };
            implication: {
                es: string;
                en: string;
            };
            evidence_needed: {
                es: string;
                en: string;
            };
            status: string;
            latest: string;
            period: {
                from: string;
                to: string;
            };
            endpoints: {
                from: string;
                to: string;
                start_status: string;
                end_status: string;
            };
            total: {
                previous: number;
                current: number;
                change: number;
            };
            groups: {
                /** @enum {string} */
                id: "four_or_more" | "one_person" | "three_people" | "two_people";
                previous: number;
                current: number;
                change: number;
                previous_share_pct: null | number;
                current_share_pct: null | number;
                share_change_pp: null | number;
            }[];
        };
        Array_2: ({
            review: {
                es: string;
                en: string;
            };
            status: string;
            dataset: string;
            current: {
                id: string;
                retrieved: string;
            };
        } | {
            review: {
                es: string;
                en: string;
            };
            status: string;
            dataset: string;
            current: {
                id: string;
                retrieved: string;
            };
        } | {
            review: {
                es: string;
                en: string;
            };
            previous: {
                id: string;
                retrieved: string;
            };
            status: string;
            dataset: string;
            current: {
                id: string;
                retrieved: string;
            };
        } | {
            review: {
                es: string;
                en: string;
            };
            status: string;
            previous: {
                id: string;
                retrieved: string;
            };
            dataset: string;
            current: {
                id: string;
                retrieved: string;
            };
        } | {
            review: {
                es: string;
                en: string;
            };
            new_periods: string[];
            historical_additions: string[];
            removed_periods: string[];
            revised: {
                period: string;
                changes: {
                    column: string;
                    label: components["schemas"]["Localized"];
                    /** @enum {string} */
                    kind: "measure" | "qualifier";
                    before: components["schemas"]["Cell"];
                    after: components["schemas"]["Cell"];
                }[];
            }[];
            previous: {
                id: string;
                retrieved: string;
            };
            status: string;
            dataset: string;
            current: {
                id: string;
                retrieved: string;
            };
        })[];
        Awaited_4: components["schemas"]["Array_2"];
        __object_13: {
            regulations: {
                id: string;
                source: {
                    name: string;
                    url: string;
                };
                consolidated_at: string;
                links: {
                    json: string;
                    method: string;
                    gravity: string;
                    es: string;
                    en: string;
                };
                regulation_id: string;
                kind: string;
                country: string;
                jurisdiction: {
                    es: string;
                    en: string;
                };
                reviewed_at: string;
                published_at: string;
                effective_from: string;
                context_id: string;
                title: {
                    es: string;
                    en: string;
                };
                summary: {
                    es: string;
                    en: string;
                };
                territorial_scope: {
                    es: string;
                    en: string;
                };
                limitation: {
                    es: string;
                    en: string;
                };
            }[];
        };
        ReturnType_1: components["schemas"]["__object_13"];
        __object_14: {
            id: string;
            source: {
                name: string;
                url: string;
            };
            consolidated_at: string;
            context: {
                url: string;
                page: {
                    es: string;
                    en: string;
                };
                id: string;
                kind: string;
                country: string;
                reviewed_at: string;
                consolidated_at: string;
                source: {
                    name: string;
                    url: string;
                };
                title: {
                    es: string;
                    en: string;
                };
                scope: {
                    es: string;
                    en: string;
                };
                conditions: {
                    article: string;
                    url: string;
                    text: {
                        es: string;
                        en: string;
                    };
                }[];
                limitation: {
                    es: string;
                    en: string;
                };
            };
            links: {
                json: string;
                method: string;
                gravity: string;
                es: string;
                en: string;
            };
            regulation_id: string;
            kind: string;
            country: string;
            jurisdiction: {
                es: string;
                en: string;
            };
            reviewed_at: string;
            published_at: string;
            effective_from: string;
            context_id: string;
            title: {
                es: string;
                en: string;
            };
            summary: {
                es: string;
                en: string;
            };
            territorial_scope: {
                es: string;
                en: string;
            };
            sections: {
                article: string;
                url: string;
                title: {
                    es: string;
                    en: string;
                };
                text: {
                    es: string;
                    en: string;
                };
            }[];
            limitation: {
                es: string;
                en: string;
            };
        };
        Regulation: components["schemas"]["__object_14"];
    };
    responses: {
        /** @description Problem details (RFC 9457) */
        Problem: {
            headers: {
                [name: string]: unknown;
            };
            content: {
                "application/problem+json": components["schemas"]["Problem"];
            };
        };
        /** @description More than 120 requests in 60 seconds */
        TooManyRequests: {
            headers: {
                "Retry-After"?: number;
                [name: string]: unknown;
            };
            content: {
                "application/problem+json": components["schemas"]["Problem"];
            };
        };
    };
    parameters: never;
    requestBodies: never;
    headers: never;
    pathItems: never;
}
export type $defs = Record<string, never>;
export interface operations {
    getOpenApi: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OpenAPI document */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        openapi: string;
                        info: {
                            [key: string]: unknown;
                        };
                        paths: {
                            [key: string]: unknown;
                        };
                        servers: {
                            [key: string]: unknown;
                        }[];
                    } & {
                        [key: string]: unknown;
                    };
                };
            };
            429: components["responses"]["TooManyRequests"];
        };
    };
    getCapabilities: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Public machine-readable capabilities */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        name: string;
                        api_version: string;
                        authentication: string;
                        free: boolean;
                        read_only: boolean;
                        interfaces: {
                            rest: string;
                            openapi: string;
                            mcp: string;
                            a2a: string;
                        };
                        rate_limit: {
                            limit: number;
                            windowSeconds: number;
                            scope: string;
                            retry_header: string;
                        };
                        pagination: {
                            kind: string;
                            default_rows: number;
                            max_rows: number;
                        };
                        formats: string[];
                        tools: {
                            name: string;
                            title: string;
                            description: string;
                            inputSchema: components["schemas"]["Record"];
                            outputSchema?: components["schemas"]["Record_1"];
                            annotations: {
                                readOnlyHint: boolean;
                                destructiveHint: boolean;
                                idempotentHint: boolean;
                                openWorldHint: boolean;
                            };
                        }[];
                        clients: {
                            repository: string;
                            sdk: {
                                package: string;
                                version: string;
                                npm_published: boolean;
                            };
                            cli: {
                                package: string;
                                executable: string;
                                version: string;
                                npm_published: boolean;
                            };
                        };
                        links: {
                            documentation: string;
                            auth: string;
                            index: string;
                            full: string;
                            schema_feed: string;
                        };
                        limitations: string[];
                    };
                };
            };
            429: components["responses"]["TooManyRequests"];
        };
    };
    screenMarkets: {
        parameters: {
            query?: {
                /** @description country */
                country?: "ES";
                /** @description level */
                level?: "province";
                /** @description method */
                method?: "market-screening-v1";
                /** @description to */
                to?: string;
                /** @description JSON-encoded value; see the screen_markets input schema. */
                filters?: string;
                /** @description order_by */
                order_by?: "homes_permitted" | "homes_completed" | "sales_new";
                /** @description order_field */
                order_field?: "current" | "change" | "change_pct";
                /** @description order */
                order?: "asc" | "desc";
                /** @description limit */
                limit?: number;
                /** @description offset */
                offset?: number;
                /** @description JSON-encoded value; see the screen_markets input schema. */
                compare?: string;
                /** @description JSON-encoded value; see the screen_markets input schema. */
                editions?: string;
                /** @description json (default), csv or markdown */
                format?: string;
                /** @description en (default) or es, for exports */
                lang?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Source-pinned market evidence */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        query: {
                            /**
                             * @default ES
                             * @constant
                             */
                            country: "ES";
                            /**
                             * @default province
                             * @constant
                             */
                            level: "province";
                            /**
                             * @default market-screening-v1
                             * @constant
                             */
                            method: "market-screening-v1";
                            to?: string;
                            /**
                             * @default [
                             *       {
                             *         "measure": "homes_permitted",
                             *         "field": "change",
                             *         "op": "gt",
                             *         "value": 0
                             *       },
                             *       {
                             *         "measure": "sales_new",
                             *         "field": "change",
                             *         "op": "lt",
                             *         "value": 0
                             *       }
                             *     ]
                             */
                            filters: {
                                /** @enum {string} */
                                measure: "homes_permitted" | "homes_completed" | "sales_new";
                                /** @enum {string} */
                                field: "current" | "change" | "change_pct";
                                /** @enum {string} */
                                op: "gt" | "gte" | "lt" | "lte" | "eq";
                                value: number;
                            }[];
                            /**
                             * @default sales_new
                             * @enum {string}
                             */
                            order_by: "homes_permitted" | "homes_completed" | "sales_new";
                            /**
                             * @default change
                             * @enum {string}
                             */
                            order_field: "current" | "change" | "change_pct";
                            /**
                             * @default asc
                             * @enum {string}
                             */
                            order: "asc" | "desc";
                            /** @default 10 */
                            limit: number;
                            /** @default 0 */
                            offset: number;
                            /** @default [] */
                            compare: string[];
                            editions?: {
                                [key: string]: string;
                            };
                        };
                        current: {
                            from: string;
                            to: string;
                        };
                        previous: {
                            from: string;
                            to: string;
                        };
                        available_periods: string[];
                        coverage: {
                            universe: number;
                            eligible: number;
                            matched: number;
                            nonmatching: number;
                            excluded: {
                                id: string;
                                name: string;
                                reason: {
                                    es: string;
                                    en: string;
                                };
                            }[];
                        };
                        rows: {
                            id: string;
                            name: string;
                            matches: boolean;
                            measures: {
                                /** @enum {string} */
                                id: "homes_permitted" | "homes_completed" | "sales_new";
                                current: number;
                                previous: number;
                                change: number;
                                change_pct: number | null;
                                percent_reason: "zero_base" | null;
                                history: {
                                    period: string;
                                    value: number;
                                    partial: boolean;
                                }[];
                            }[];
                            reading: {
                                es: string;
                                en: string;
                            };
                            implication: {
                                es: string;
                                en: string;
                            };
                            persistence: {
                                consecutive_transitions: number;
                                available_transitions: number;
                            };
                            hypotheses: {
                                title: {
                                    es: string;
                                    en: string;
                                };
                                assessment: {
                                    es: string;
                                    en: string;
                                };
                                evidence_needed: {
                                    es: string;
                                    en: string;
                                };
                            }[];
                        }[];
                        map: {
                            id: string;
                            name: string;
                            /** @enum {string} */
                            status: "match" | "nonmatch" | "excluded";
                        }[];
                        comparison: {
                            id: string;
                            name: string;
                            matches: boolean;
                            measures: {
                                /** @enum {string} */
                                id: "homes_permitted" | "homes_completed" | "sales_new";
                                current: number;
                                previous: number;
                                change: number;
                                change_pct: number | null;
                                percent_reason: "zero_base" | null;
                                history: {
                                    period: string;
                                    value: number;
                                    partial: boolean;
                                }[];
                            }[];
                            reading: {
                                es: string;
                                en: string;
                            };
                            implication: {
                                es: string;
                                en: string;
                            };
                            persistence: {
                                consecutive_transitions: number;
                                available_transitions: number;
                            };
                            hypotheses: {
                                title: {
                                    es: string;
                                    en: string;
                                };
                                assessment: {
                                    es: string;
                                    en: string;
                                };
                                evidence_needed: {
                                    es: string;
                                    en: string;
                                };
                            }[];
                        }[];
                        sources: {
                            id: string;
                            title: {
                                es: string;
                                en: string;
                            };
                            /** Format: uri */
                            url: string;
                            revision: string;
                            retrieved: string;
                            last_checked?: string;
                            license: {
                                es: string;
                                en: string;
                            };
                            attribution: {
                                es: string;
                                en: string;
                            };
                            /** Format: uri */
                            evidence: string;
                        }[];
                        method: {
                            /** @constant */
                            id: "market-screening-v1";
                            /** Format: uri */
                            url: string;
                            limits: {
                                es: string;
                                en: string;
                            };
                        };
                        links: {
                            fixed: {
                                es: string;
                                en: string;
                            };
                            live: {
                                es: string;
                                en: string;
                            };
                            csv: {
                                es: string;
                                en: string;
                            };
                            markdown: {
                                es: string;
                                en: string;
                            };
                            /** Format: uri */
                            json: string;
                            /** Format: uri */
                            gravity: string;
                        };
                    };
                    "text/csv": string;
                    "text/markdown": string;
                };
            };
            400: components["responses"]["Problem"];
            429: components["responses"]["TooManyRequests"];
        };
    };
    listRegulations: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Reviewed regulatory records */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ReturnType_1"];
                };
            };
            400: components["responses"]["Problem"];
            429: components["responses"]["TooManyRequests"];
        };
    };
    getRegulation: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Exact id returned by /regulations */
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Reviewed regulation with its versioned reading and contextual evidence */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Regulation"];
                };
            };
            400: components["responses"]["Problem"];
            404: components["responses"]["Problem"];
            429: components["responses"]["TooManyRequests"];
        };
    };
    getFlexLivingContext: {
        parameters: {
            query?: {
                /** @description Spanish municipality covered by an INE tourist point; omit for the labelled Madrid example. Supported places are returned in the report. */
                territory?: string;
                /** @description Exact published YYYY-MM; default latest source month */
                period?: string;
                /** @description Complete dataset-to-SHA256 JSON mapping from a saved report; requires territory. Unknown or incomplete editions fail. */
                editions?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Source-pinned report, calendar values, unmeasured indicators and evidence links */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["FlexLiving"];
                };
            };
            400: components["responses"]["Problem"];
            429: components["responses"]["TooManyRequests"];
        };
    };
    getHousingTrends: {
        parameters: {
            query?: {
                /** @description A dataset returned in indicators. Default appraised value where covered, otherwise the first covered housing source. */
                dataset?: string;
                /** @description One to three comma-separated Spanish municipality IDs. Omit for a labelled Madrid/Barcelona/Gijon example. */
                territories?: string;
                /** @description Exact published period; default latest complete period in the focused source */
                period?: string;
                /** @description Complete dataset-to-SHA256 JSON mapping returned by a saved report; requires explicit municipalities. Unknown editions fail. */
                editions?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Evidence-pinned Trends report, including chart-ready values and source links */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Trends"];
                };
            };
            400: components["responses"]["Problem"];
            429: components["responses"]["TooManyRequests"];
        };
    };
    getMunicipalOutlook2027: {
        parameters: {
            query: {
                /** @description One to three comma-separated Spanish municipality IDs */
                territories: string;
                /** @description Optional complete dataset-to-SHA256 JSON mapping. Pins local observations; the method already pins the separate national projection. */
                editions?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Municipal outlook, scenarios, national context and complete source evidence */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Awaited_3"];
                };
            };
            400: components["responses"]["Problem"];
            429: components["responses"]["TooManyRequests"];
        };
    };
    listMunicipalMarkets: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Municipal coverage, not an assumed national universe */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Awaited_2"];
                };
            };
            429: components["responses"]["TooManyRequests"];
        };
    };
    getMunicipalMarket: {
        parameters: {
            query: {
                /** @description One to three comma-separated municipality IDs in the same country */
                territories: string;
                /** @description Optional JSON object of dataset IDs to retained SHA-256 editions. Pins the complete report dataset set; unknown editions fail. */
                editions?: string;
                /** @description Default json; csv includes missingness and provenance */
                format?: "json" | "csv";
                /** @description CSV language; default en */
                lang?: "es" | "en";
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Municipal context, method, exact source editions and download links */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MunicipalMarket"];
                    "text/csv": string;
                };
            };
            400: components["responses"]["Problem"];
            429: components["responses"]["TooManyRequests"];
        };
    };
    getProvincialOutlook2027: {
        parameters: {
            query?: {
                /** @description Spanish province ID; lists its municipalities with public data */
                province?: string;
                /** @description Spanish municipal ID; adds current municipal evidence and derives its province if omitted */
                municipality?: string;
                /** @description Default json; csv includes observations and exclusions */
                format?: "json" | "csv";
                /** @description CSV language; default en */
                lang?: "es" | "en";
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Fixed provincial report with methods and provenance */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ProvincialOutlook"];
                    "text/csv": string;
                };
            };
            400: components["responses"]["Problem"];
            429: components["responses"]["TooManyRequests"];
        };
    };
    getIndex: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Links */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        name: string;
                        version: string;
                        license: string;
                        rate_limit: {
                            limit: number;
                            windowSeconds: number;
                        };
                        links: components["schemas"]["Record_2"];
                    };
                };
            };
            429: components["responses"]["TooManyRequests"];
        };
    };
    listCountries: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Countries */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        countries: (components["schemas"]["Country"] & {
                            datasets: number;
                            territories: number;
                        })[];
                    };
                };
            };
            429: components["responses"]["TooManyRequests"];
        };
    };
    getHousingCycle: {
        parameters: {
            query?: {
                /** @description Optional 1–3 comma-separated reviewed country codes; default all */
                countries?: string;
                /** @description Default real; nominal does not discount consumer-price inflation */
                mode?: "real" | "nominal";
                /** @description Exact common quarter, YYYY-Qn; default earliest common observation */
                from?: string;
                /** @description Exact common quarter, YYYY-Qn; default latest common observation */
                to?: string;
                /** @description Optional retained SHA-256 edition; unavailable editions fail */
                revision?: string;
                /** @description Default json; csv includes calculation inputs and provenance */
                format?: "json" | "csv";
                /** @description CSV language; default en */
                lang?: "es" | "en";
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description National cycle with calculation and provenance */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HousingCycle"];
                    "text/csv": string;
                };
            };
            400: components["responses"]["Problem"];
            429: components["responses"]["TooManyRequests"];
        };
    };
    listSeries: {
        parameters: {
            query?: {
                /** @description Optional dataset ID */
                dataset?: string;
                /** @description Optional retained SHA-256 edition; needs dataset */
                revision?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Datasets, or descriptor with territories and provenance */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        territories: components["schemas"]["SeriesPlace"][];
                        source: components["schemas"]["Dataset"];
                        id: string;
                        title: components["schemas"]["Localized"];
                        description: components["schemas"]["Localized"];
                        topic: string;
                        countries: string[];
                        /** @enum {string} */
                        kind: "projection" | "series";
                        measures: components["schemas"]["Column"][];
                        periods: string[];
                        territory_count: number;
                        revision: string;
                    } | {
                        datasets: components["schemas"]["Awaited"];
                    };
                };
            };
            400: components["responses"]["Problem"];
            429: components["responses"]["TooManyRequests"];
        };
    };
    getSeries: {
        parameters: {
            query: {
                /** @description Dataset from /series/catalog */
                dataset: string;
                /** @description Declared numeric measure */
                measure: string;
                /** @description 1–3 comma-separated distinct IDs, same country and level */
                territories: string;
                /** @description Exact first period from the descriptor */
                from?: string;
                /** @description Exact last period from the descriptor */
                to?: string;
                /** @description Retained SHA-256 evidence edition; current if omitted */
                revision?: string;
                /** @description json (default) or csv */
                format?: string;
                /** @description CSV locale: en (default) or es */
                lang?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Series or Excel-compatible CSV, retaining nulls and source metadata */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DataSeries"];
                    "text/csv": string;
                };
            };
            400: components["responses"]["Problem"];
            429: components["responses"]["TooManyRequests"];
        };
    };
    listAtlas: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Explicit supported map and dataset coverage */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Awaited_1"];
                };
            };
            429: components["responses"]["TooManyRequests"];
        };
    };
    getAtlas: {
        parameters: {
            query: {
                /** @description Supported dataset from /atlas/catalog */
                dataset: string;
                /** @description Declared numeric measure */
                measure: string;
                /** @description Registered map id from /atlas/catalog */
                map: string;
                /** @description value (default), share (declared household categories only), or change */
                mode?: string;
                /** @description Exact observation period; latest if omitted */
                period?: string;
                /** @description Exact reference date, only for change; first period if omitted */
                baseline?: string;
                /** @description Retained SHA-256 edition; current if omitted */
                revision?: string;
                /** @description json (default) or csv */
                format?: string;
                /** @description CSV locale: en (default) or es */
                lang?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Map values or Excel-compatible CSV with source inputs and evidence edition */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Atlas"];
                    "text/csv": string;
                };
            };
            400: components["responses"]["Problem"];
            429: components["responses"]["TooManyRequests"];
        };
    };
    getHouseholdProfile: {
        parameters: {
            query?: {
                /** @description Optional retained household dataset edition */
                revision?: string;
            };
            header?: never;
            path: {
                /** @description Exact territorial id */
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Counts, shares, percentage-point changes and source evidence */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HouseholdProfile"];
                };
            };
            400: components["responses"]["Problem"];
            404: components["responses"]["Problem"];
            429: components["responses"]["TooManyRequests"];
        };
    };
    listDatasets: {
        parameters: {
            query?: {
                /** @description ISO 3166-1 alpha-2 code */
                country?: string;
                /** @description Topic */
                topic?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Datasets */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        count: number;
                        datasets: {
                            links: {
                                self: string;
                                page: string;
                            };
                            update_pending?: components["schemas"]["Localized"];
                            last_checked?: string;
                            id: string;
                            title: components["schemas"]["Localized"];
                            description: components["schemas"]["Localized"];
                            topic: string;
                            countries: string[];
                            period: components["schemas"]["Localized"];
                            grain: components["schemas"]["Localized"];
                            rows: number;
                            source: string;
                            license: components["schemas"]["Localized"];
                            retrieved: string;
                            revision: components["schemas"]["DataRevision"];
                        }[];
                    };
                };
            };
            429: components["responses"]["TooManyRequests"];
        };
    };
    getDataset: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Dataset id, for example es-fixed-mortgage-rate */
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Dataset */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Dataset"];
                };
            };
            404: components["responses"]["Problem"];
            429: components["responses"]["TooManyRequests"];
        };
    };
    queryDataset: {
        parameters: {
            query?: {
                /** @description Comma separated columns to return */
                columns?: string;
                /** @description Column to sort by */
                order_by?: string;
                /** @description asc or desc */
                order?: string;
                /** @description Rows per page; default 100 */
                limit?: number;
                /** @description Rows to skip */
                offset?: number;
            };
            header?: never;
            path: {
                /** @description Dataset id, for example es-fixed-mortgage-rate */
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Rows with the provenance of the dataset */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["QueryResult"];
                };
            };
            400: components["responses"]["Problem"];
            404: components["responses"]["Problem"];
            429: components["responses"]["TooManyRequests"];
        };
    };
    downloadCsv: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Dataset id, for example es-fixed-mortgage-rate */
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description CSV */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "text/csv": string;
                };
            };
            404: components["responses"]["Problem"];
            429: components["responses"]["TooManyRequests"];
        };
    };
    downloadJson: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Dataset id, for example es-fixed-mortgage-rate */
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Dataset and rows */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        dataset: components["schemas"]["Dataset"];
                        rows: components["schemas"]["Row"][];
                    };
                };
            };
            404: components["responses"]["Problem"];
            429: components["responses"]["TooManyRequests"];
        };
    };
    listDatasetRevisions: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Dataset identifier */
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Revision hashes, retrieval dates, periods and fixed download addresses */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        dataset: string;
                        revisions: ({
                            retrieved: string;
                            period: components["schemas"]["Localized"];
                            /** @description Hash of the source, metadata and CSV together. Never a moving version alias. */
                            id: string;
                            data_sha256: string;
                        } & {
                            metadata: string;
                            csv: string;
                        })[];
                    };
                };
            };
            404: components["responses"]["Problem"];
            429: components["responses"]["TooManyRequests"];
        };
    };
    getDatasetRevision: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Dataset identifier */
                id: string;
                /** @description Evidence SHA-256 identifier */
                revision: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Archived description, source, licence and CSV fingerprint */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        format: number;
                        dataset: components["schemas"]["Dataset_1"];
                        publisher: components["schemas"]["Source"];
                        revision: components["schemas"]["DataRevision"];
                        links: {
                            csv: string;
                            current: string;
                            corrections: string;
                        };
                    };
                };
            };
            404: components["responses"]["Problem"];
            429: components["responses"]["TooManyRequests"];
        };
    };
    downloadDatasetRevision: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Dataset identifier */
                id: string;
                /** @description Evidence SHA-256 identifier */
                revision: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Archived CSV */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "text/csv": string;
                };
            };
            404: components["responses"]["Problem"];
            429: components["responses"]["TooManyRequests"];
        };
    };
    findTerritories: {
        parameters: {
            query?: {
                /** @description Name or part of it */
                q?: string;
                /** @description ISO 3166-1 alpha-2 code */
                country?: string;
                /** @description Maximum matches. Search is capped, not paginated; no offset is supported. */
                limit?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Territories */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        count: number;
                        territories: components["schemas"]["Territory"][];
                    };
                };
            };
            429: components["responses"]["TooManyRequests"];
        };
    };
    getTerritory: {
        parameters: {
            query?: {
                /** @description Only this dataset */
                dataset?: string;
            };
            header?: never;
            path: {
                /** @description Territory id as country:scheme:code, for example ES:ine:28079 */
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Territory and facts */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        territory: components["schemas"]["Territory"];
                        facts: components["schemas"]["Fact"][];
                    };
                };
            };
            404: components["responses"]["Problem"];
            429: components["responses"]["TooManyRequests"];
        };
    };
    getHousingActivity: {
        parameters: {
            query?: {
                /** @description Up to two distinct other province ids, comma-separated */
                compare?: string;
                /** @description Optional saved public-edition token returned in review.baseline. Unknown or malformed ids fail; no fallback baseline is selected. */
                baseline?: string;
                /** @description JSON by default; Markdown brief or Excel-compatible UTF-8 CSV with the same sourced observations. CSV uses semicolons/decimal commas for es and commas/decimal points for en. */
                format?: "json" | "markdown" | "csv";
                /** @description Language of the download; JSON remains bilingual */
                lang?: "es" | "en";
            };
            header?: never;
            path: {
                /** @description Province covered by both monthly datasets, for example ES:ine-prov:08 */
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The same provincial evidence as JSON or as a downloadable, sourced market brief */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HousingActivity"];
                    "text/markdown": string;
                    "text/csv": string;
                };
            };
            400: components["responses"]["Problem"];
            404: components["responses"]["Problem"];
            429: components["responses"]["TooManyRequests"];
        };
    };
    getHouseholdsAndCompletions: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Supported Spanish region or province, for example ES:ine-prov:28; municipalities are not supported */
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Annual counts, latest common year, cumulative changes, source editions, method and limitations */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HouseholdsAndCompletions"];
                };
            };
            404: components["responses"]["Problem"];
            429: components["responses"]["TooManyRequests"];
        };
    };
    getDefinitions: {
        parameters: {
            query: {
                /** @description ISO 3166-1 alpha-2 code */
                country: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Definitions */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        country: string;
                        definitions: components["schemas"]["Definition"][];
                    };
                };
            };
            404: components["responses"]["Problem"];
            429: components["responses"]["TooManyRequests"];
        };
    };
    listFindings: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Findings */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        count: number;
                        findings: components["schemas"]["Finding"][];
                    };
                };
            };
            429: components["responses"]["TooManyRequests"];
        };
    };
    getFinding: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Finding slug */
                slug: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Finding */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Finding"];
                };
            };
            404: components["responses"]["Problem"];
            429: components["responses"]["TooManyRequests"];
        };
    };
}
