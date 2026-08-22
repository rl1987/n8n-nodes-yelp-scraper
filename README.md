# n8n-nodes-yelp-scraper

An [n8n](https://n8n.io/) community node that searches Yelp local businesses by location and search term via Yelp's mobile API. It is backed by the [Yelp API Scraper](https://apify.com/rl1987/yelp-api-scraper) on [Apify](https://apify.com) and bills per event, so there are no subscriptions and no minimums.

[Installation](#installation) · [Credentials](#credentials) · [Operations](#operations) · [Output](#output) · [Example workflows](#example-workflows) · [Pricing](#pricing) · [Resources](#resources)

## What it does

Give the node a search term and a location and it returns one item per Yelp business with name, rating, review count, price level, phone, address, and URL. Optionally enrich every result with full business-detail-page data and/or reviews. It also works as an **AI Agent tool**, so an agent can look up local businesses on demand. Good for **lead generation**, competitor/reputation tracking, and local-business catalog or listing feeds.

- Search by term and location, e.g. `coffee` in `San Francisco, CA`
- Optionally fetch full business detail and/or reviews per result
- Choose how much data to return per result: Simplified, Raw, or Selected Fields

## Installation

Follow the n8n [community nodes installation guide](https://docs.n8n.io/integrations/community-nodes/installation/):

1. In n8n, open **Settings > Community Nodes**.
2. Select **Install**.
3. Enter `n8n-nodes-yelp-scraper` as the npm package name.
4. Agree to the risks of using community nodes, then select **Install**.

After it installs, the **Yelp Business Scraper** node appears in the nodes panel.

> n8n Cloud only allows verified community nodes. Until this node is verified, install it on a self-hosted n8n instance.

## Credentials

You need a free [Apify account](https://apify.com) and an API token.

1. Sign in to the [Apify Console](https://console.apify.com).
2. Open **Settings > Integrations** and copy your **Personal API token**.
3. In n8n, create a new **Apify API** credential and paste the token.
4. Use the credential's **Test** button to confirm it works.

The node also supports **Apify OAuth2** if you prefer to connect that way.

## Operations

**Business > Search** returns businesses for a search term and location.

| Parameter | Description |
| --- | --- |
| Search Term | What to search for, e.g. `coffee`, `plumbers`, `sushi`. |
| Location | City, neighborhood, address, or ZIP, e.g. `San Francisco, CA`. |
| Include Full Business Detail | Fetch full business-detail-page fields. Off by default for speed; enriched businesses are billed as an additional event. |
| Include Reviews | Fetch reviews for each business. Off by default for speed; businesses with reviews are billed as an additional event. |
| Max Items | Maximum number of businesses to scrape. 0 = as many as the API paginates. |
| Output | How much data to return: Simplified, Raw, or Selected Fields. |

## Output

Each business is returned as its own n8n item. The **Output** parameter lets you choose how much to return:

- **Simplified** (default): `name`, `rating`, `review_count`, `price`, `phone`, `address`, `city`, `url`. This mode is also used automatically when the node runs as an AI Agent tool, to keep responses small.
- **Raw**: every field the API returns for each business, using the original field names below.
- **Selected Fields**: pick exactly which fields to include.

### Fields (Raw and Selected Fields)

| Field | Type | Description |
| --- | --- | --- |
| `id` | string | Yelp business identifier |
| `alias` | string | Yelp URL alias/slug |
| `name` | string | Business name |
| `rating` | number | Average star rating |
| `review_count` | number | Number of reviews |
| `price` | string | Price level, for example `$$` |
| `phone` | string | Phone number |
| `address` | string | Street address |
| `address2` | string | Secondary address line |
| `city` | string | City |
| `state` | string | State/region code |
| `zip` | string | Postal/ZIP code |
| `country` | string | Country code |
| `url` | string | Yelp business page URL |
| `categories` | array | Business categories |
| `photo_count` | number | Number of photos |
| `primary_photo` | string | Primary photo URL |
| `latitude` | number | Latitude |
| `longitude` | number | Longitude |
| `is_closed` | boolean | Whether the business is permanently closed |

## Example workflows

### 1. Build a leads list

1. **Yelp Business Scraper**: Search Term `plumbers`, Location `Austin, TX`.
2. **Filter**: keep businesses with `review_count` above a threshold.
3. **Google Sheets**: append `name`, `phone`, `address`, `url` as new leads.

### 2. Track a competitor's rating over time

1. **Schedule Trigger** (daily).
2. **Yelp Business Scraper**: Search Term matching the competitor's name, Location set to their city.
3. **Postgres**: append `rating` and `review_count` to a time-series table.

### 3. Let an AI Agent find highly rated places

1. **AI Agent** node.
2. Attach **Yelp Business Scraper** as a tool.
3. Ask "Find highly rated sushi places near me in Seattle." The agent calls the node (in Simplified mode) and returns matching businesses.

## Pricing

This node calls the [Yelp API Scraper](https://apify.com/rl1987/yelp-api-scraper) on Apify, which is billed **pay-per-event**: $0.001 per business result, $0.001 per business with details, and $0.001 per business with reviews. No subscription, no minimums. Apify also includes a free monthly usage tier that covers typical volumes. See the [Actor page](https://apify.com/rl1987/yelp-api-scraper) for current rates.

## Resources

- [Yelp API Scraper on Apify](https://apify.com/rl1987/yelp-api-scraper)
- [n8n community nodes documentation](https://docs.n8n.io/integrations/community-nodes/)
- [Apify n8n integration guide](https://docs.apify.com/platform/integrations/n8n)

## License

[MIT](LICENSE.md)
