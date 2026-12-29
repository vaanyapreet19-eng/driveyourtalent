# Security policy

## Current status

This repository is an early MVP foundation. It has not undergone an independent security audit and must not be described as security-certified or fully production-ready.

## Reporting a vulnerability

Do not post secrets, account data or exploit details in a public issue. Once GitHub Private Vulnerability Reporting is enabled for this repository, use that channel. Until then, contact the repository owner privately through a verified contact method.

## Security design

- Browser code may contain only the Supabase anon/publishable key.
- Supabase service-role keys, database passwords and AI provider keys must remain server-side.
- Row Level Security is enabled for user profile and lesson progress tables.
- User-owned rows are scoped to the authenticated user ID.
- Do not collect unnecessary personal information.
- AI requests must be added through a server-side function with authentication, rate limits, logging minimisation and age-appropriate safety controls.

## Before a public launch

Run dependency and secret scanning, test RLS with multiple accounts, configure Auth abuse protections, complete privacy and consent review, and establish account deletion and data export procedures.
