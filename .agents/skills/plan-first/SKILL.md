---
name: plan-first
description: Mandatory workflow rule for MarketDesk. Before changing any code, configuration, database schema, or UI file, always generate a clear implementation plan and ask the user for explicit approval every single time.
---

# Plan-First Approval Workflow (Mandatory)

Before editing, creating, or deleting any code, schema, config, or UI file in this repository:

1. **Investigate First (Read-Only):** Read relevant files and inspect DB/state only with read-only operations so the plan is 100% accurate and grounded in real facts.
2. **Present a Concise Implementation Plan:**
   - List each planned change and the exact files involved.
   - Note any trade-offs, risks, or DB changes.
   - Keep it crisp and easy to scan.
3. **Wait for Explicit Approval:** Ask the user directly ("Do you approve this plan?") and **do NOT edit code until they approve**.
4. **Implement & Verify:** After approval, apply only the approved changes, verify with checks (`tsc`, `lint`, `build`, or relevant smoke tests), and report the results clearly.

Exceptions: Pure Q&A or read-only lookups require no plan. Every change to files requires a plan and approval first.
