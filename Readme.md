# SteamPulse Chart

A Cloudflare Workers application that tracks the global Steam Community Market price of the **Team Fortress 2 Mann Co. Supply Crate Key** across multiple regions and automatically publishes hourly updates to Telegram using the new **Rich Message API**.

The project retrieves live market prices from Steam, calculates taxes and net values, compares prices with historical data stored in Cloudflare KV, integrates local Iranian market information through a custom API, and renders everything into a modern Telegram table.

## ✨ Features

- 🌍 Multi-region Steam Market price tracking
- 🇮🇷 Iranian market integration
- 📈 Hourly price change calculation
- 💰 Net price and Steam tax calculation
- 🗄 Cloudflare KV history storage
- 🤖 Automatic hourly Telegram posts via Cron Triggers
- 📋 Rich Telegram tables using the new Rich Message API
- ⚡ Fully serverless architecture powered by Cloudflare Workers

## Regions

-  United States
-  United Kingdom	
-  Europe	
-  Argentina	
-  Turkiye	
-  Ukraine	
-  Russia	
-  India	
-  Kazakhstan	
-  China	
-  Japan	

## Tech Stack

- Cloudflare Workers
- Cloudflare KV
- Telegram Bot API (Rich Messages)
- Steam Community Market API
- JavaScript (ES Modules)

## Status

The project is actively maintained and continuously improved.
