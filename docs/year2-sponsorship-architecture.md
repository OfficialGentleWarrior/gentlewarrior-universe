# Gentle Warrior - Year 2 Sponsorship Architecture

Date: December 20, 2026
Version: 1.0
Status: Approved and locked framework.
Reference: year2-sponsorship-plan.md

## Architecture Objectives

- Reuse the existing gentle-warrior Firebase project.
- Maintain isolated sponsorship modules.
- Preserve existing production functionality.
- Minimize administrative workload.
- Support recurring annual fundraising campaigns.

## Public Sponsorship Page

- Dedicated route: /sponsorship/.
- Entry point: Our Impact, Sponsors and Partners.
- No additional main navigation tab required.
- Display campaign overview, historical impact, live tracker, funding breakdown, sponsorship packages and benefits comparison.
- Display actual game sponsorship previews, Community Hub engagement benefits, active partners and individual supporters.
- Provide sponsorship applications, proposal PDF, FAQ and terms.

## Centralized Funding Tracker

- Display compact tracker on homepage.
- Display campaign overview in Our Impact.
- Display full tracker on the sponsorship page.
- Use one shared verified public campaign data source.
- Display funds raised, base goal, stretch goal, remaining amount, progress, confirmed contributors, expenses and available balance.
- Update public data automatically after admin verification.

## Financial Integrity

- Count verified business sponsorships and individual contributions.
- Include only Creator Rewards, Burning Well revenue and fundraising proceeds specifically allocated to the campaign.
- Exclude Baby Leam Therapy Fund and other restricted funds.
- Exclude pledges and pending payments.
- Record in-kind contributions separately.
- Prevent duplicate transaction counting.
- Use integer centavos for financial calculations.
- Expenses reduce available balance, not historical funds raised.
- Maintain refund, correction and audit records.
- Financial updates must use authorized server-side logic.

## Sponsorship Management Admin Portal

- Reuse the existing Burning Well Admin Portal.
- Add sponsorship dashboard and campaign management.
- Application review and mandatory business approval.
- Sponsor and supporter management.
- Manual sponsor registration.
- Payment verification and expense management.
- Game placement management.
- Sponsored Quest management.
- Digital certificates, reports and historical archives.
- Administrative audit records.

## Application Security

- Separate business and individual application forms.
- No Warrior ID account requirement.
- Unique reference and secure application status access.
- Validate all submitted data, logos and payment proofs.
- Business approval before payment instructions.
- Manual verification of actual received funds.
- Duplicate payment reference protection.
- Form abuse protection and rate limiting.
- Manual registration must follow the same approval and verification controls.
- Never expose private sponsor contacts or payment proof URLs.

## Shared Sponsor Engine

- Build sponsor-ready architecture during upcoming game upgrades.
- Heart Defender uses reusable branded power-up templates.
- Memory Game uses reusable branded matching card templates.
- Pillar Match uses reusable branded tile templates.
- Each template contains a dynamic sponsor logo layer.
- Firestore stores approved sponsor metadata, eligibility and placement dates.
- Firebase Storage stores validated and optimized sponsor logos.
- Admin uploads approved logos and configures eligible placements.
- Shared sponsor loader retrieves eligible active placements.
- Preload and cache logos before gameplay.
- Do not request Firebase data for every game object spawn.
- Rotate approved sponsors fairly.
- Apply logo changes on the next game session.
- Automatically exclude expired or deactivated placements.
- Use default game artwork when sponsor assets fail to load.
- No gameplay or leaderboard advantage.
- No intrusive advertising.
- Track verified impressions when analytics are available.
- Once implemented, adding sponsors must not require per-sponsor code changes, Git commits or game redeployment.

## Game Placement Duration

- Heart Partner: Three months in Heart Defender.
- Guardian Partner: Six months in Heart Defender and Memory Game.
- Legacy Partner: Twelve months in all three games.
- Each placement duration starts on the actual activation date.
- Payment date must not start the countdown prematurely.

## Sponsored Community Quests

- Guardian Partner: One sponsored quest.
- Legacy Partner: Two sponsored quests in total.
- Recommended duration: Seven to fourteen days per quest.
- Approved awareness, sponsor education and trivia activities.
- Rewards subject to economy balancing and abuse prevention.
- No mandatory purchase or unnecessary personal information.
- No engagement activities violating external platform policies.

## Data Architecture

- Planned data domains: campaigns, private applications, sponsors, supporters, financial ledger, expenses, public campaign summaries, public sponsor profiles, game placements, sponsored quests, certificates and audit logs.
- Exact collection names and schemas will be finalized during SP1 after repository and Firebase architecture review.
- Separate public and private data.
- Public records are read-only to ordinary clients.
- Server-controlled administrative and financial writes.
- Use idempotent transaction processing and audit logs.

## Integrated Development Pipeline

- Preserve existing approved gaming phase numbering.
- Complete Community Hub foundation.
- Complete Gaming Hub foundation.
- Implement shared game infrastructure and Sponsor Engine.
- Upgrade Heart Defender, Memory Game and Pillar Match.
- Complete remaining game upgrades.
- Complete analytics, integration and security testing.
- Complete sponsorship system and launch materials.
- Launch fundraising from March to October 2027, subject to readiness.
- Conduct the Second Anniversary Community Event in November 2027.

## Sponsorship Development Phases

- SP0: Approved program planning.
- SP1: Database architecture and security.
- SP2: Public sponsorship page.
- SP3: Admin sponsorship management.
- SP4: Live tracker and financial records.
- SP5: Applications and payment verification.
- SP6: Certificates and reporting.
- SP7: Sponsored Community Quests.
- SP8: Game placement integration.
- SP9: Analytics, renewals and future campaigns.

## Launch Readiness

- Community Hub, Gaming Hub and upgraded games ready.
- Shared Sponsor Engine tested.
- Player analytics verified.
- Funding calculations and approval workflow tested.
- Security and privacy controls tested.
- Sponsorship terms and compliance reviewed.
- Actual game screenshots and proposal materials completed.

Planning only. No production deployment without explicit approval.
