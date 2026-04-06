# HE Cluster 2 Proposal Drafter

AI-powered tool for drafting **Horizon Europe Cluster 2** (Culture, Creativity and Inclusive Society) proposals using the **Work Programme 2026-2027**.

## Features

- **54 topics** across 4 calls and 3 Destinations (Democracy & Governance, Cultural Heritage & CCIs, Social & Economic Transformations)
- **7-phase workflow**: from project idea to complete proposal draft
  - Phase 0: Welcome & Orientation
  - Phase 1: Idea Input & Call Matching
  - Phase 2: Verbatim Call Description
  - Phase 3: In-Depth Requirements Analysis
  - Phase 4: Guided Requirements Questionnaire
  - Phase 5: Project Concept Generation
  - Phase 6: Proposal Section Drafting (Excellence, Impact, Quality & Implementation)
  - Phase 7: Admin-Only Internal Assessment (password-protected)
- **Interactive topic browser** with filtering by destination, action type, and call
- **AI-powered** via Claude API (Anthropic) for intelligent drafting and analysis
- **Action-type aware**: adapts all guidance for RIA, IA, and CSA proposals
- **Evaluation criteria** aligned with HE RIA/IA/CSA Evaluation Form V4.0

## Tech Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS
- Anthropic Claude API

## Getting Started

### Prerequisites

- Node.js 18+
- An [Anthropic API key](https://console.anthropic.com/settings/keys)

### Installation

```bash
git clone https://github.com/catalinilie-bit/he-cl2-proposal-drafter.git
cd he-cl2-proposal-drafter
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) and enter your Anthropic API key in Settings.

### Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/catalinilie-bit/he-cl2-proposal-drafter)

## Data Sources

- **Work Programme**: EC Decision C(2025) 8493 of 11 December 2025 - Horizon Europe Work Programme 2026-2027, Part 5
- **Evaluation Form**: HE RIA, IA and CSA Evaluation Form V4.0 (12 November 2025)

## License

MIT
