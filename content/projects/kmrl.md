---
title: KMRL
description: A bilingual document portal for Kochi Metro, with a proposed AWS workflow for classifying uploads and routing them to department collections.
category: Document management
order: 4
tags: [React, Amazon S3, AWS Step Functions]
links:
  - { label: Frontend, url: "https://github.com/Sriram484/SIH2025_KMRL_Frontend" }
---

## Getting a document to the right department

At Kochi Metro Rail Limited, an incoming document can require someone to open it, identify its type, and choose a destination. As uploads accumulate, that decision has to be repeated for every file. We designed the Intelligent Document Segregation System around that handoff.

## The portal

The English and Malayalam interface supports document uploads, search, and PDF viewing. Amazon S3 holds the uploaded files. A staff member can find a document and read it in the portal while working in their preferred language.

## The proposed processing workflow

1. **Receive.** An upload places the original document in S3 and triggers a processing workflow.
2. **Extract and classify.** A processing task reads the information needed to determine the document category. The classifier returns that category for routing.
3. **Route.** A choice state selects the destination associated with the category. A storage task places the document in the appropriate collection.

## Why Step Functions

We proposed AWS Step Functions to keep extraction, classification, and routing visible as separate stages. If a processing task fails temporarily, the workflow can retry that stage. If processing succeeds but routing fails, the execution history shows the handoff that needs attention. This structure also lets the team change a routing rule independently of the extraction logic.
