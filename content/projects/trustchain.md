---
title: TrustChain
headline: "TrustChain: tracing a certificate back to its issuer"
description: A certificate registry for institutions and verifiers. Our team won the Smart India Hackathon 2025 national grand finale with TrustChain.
category: Digital credentials
order: 2
featured: true
tags: [Hyperledger, Blockchain]
links: []
---

## A degree certificate reaches an employer

A candidate submits a degree certificate. The employer needs to establish two facts: did the university issue it, and do the details still match what it issued? Manually contacting registrars takes time, especially when institutions keep their records in different systems.

## From issuance to verification

1. **Issue.** An authorized institution authenticates to the platform and issues a certificate.
2. **Register.** The platform records the certificate information through a Hyperledger-backed workflow. This gives verifiers an issuance record they can check later.
3. **Verify.** A third party compares the presented certificate with its registered details. A mismatch flags a possible alteration. A missing record leaves the certificate unverified and calls for follow-up with the issuer.

## Why we chose Hyperledger

We wanted a central place to manage certificates while making changes to issuance records detectable. If someone altered a detail in an ordinary application database, a verifier could still check it against the registered record. The institution's authority to issue the original credential remains essential.

## Outcome

Our team built TrustChain for Smart India Hackathon 2025 and won the national grand finale.
