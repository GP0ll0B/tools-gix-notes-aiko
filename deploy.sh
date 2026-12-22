#!/usr/bin/env bash
set -e

echo "===================================================="
echo " Cloudflare Pages Automated Build & Deploy Pipeline"
echo "===================================================="

# 1. Run Route Isolation Verification Test Suite
echo "--> Step 1: Running Route Isolation Boundary Suite..."
python3 scripts/verify-route-isolation.py

# 2. Build for Cloudflare OpenNext
echo "--> Step 2: Compiling OpenNext Cloudflare bundle..."
bunx opennextjs-cloudflare build

# 3. Deploy to Cloudflare Pages via Wrangler
echo "--> Step 3: Deploying to Cloudflare Pages..."
npx wrangler pages deploy .open-next/assets --project-name=tools-gix-notes --commit-dirty=true

echo "--> Success! Deployed successfully to Cloudflare Pages."
