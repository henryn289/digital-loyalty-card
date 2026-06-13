---
name: project-vision
description: Henry's digital loyalty card app — business context, real use case, and Sprint 2+ goals
metadata:
  type: project
---

Henry owns nail salons and is building this loyalty card app for real use, not just as a course exercise.

**Why:** Wants to replace physical stamp cards and eventually plug in customer data from a 3rd-party salon CRM — so the DB will arrive pre-populated, not hand-entered. Phone normalisation (strip non-digits, convert `64` → `0`) is important because CRM exports will have inconsistent formats.

**How to apply:** Sprint 2 suggestions should include CRM import flow, phone normalisation at write time in `addCustomer`, and multi-establishment support. Don't treat this as a toy project — production-quality decisions are worth making even in early sprints.
