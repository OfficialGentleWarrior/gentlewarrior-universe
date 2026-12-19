# Gentle Warrior - Community Hub Architecture and Development Handover

Version: 1.0
Date: December 19, 2026
Phase: 1B.1 - Planning and Architecture
Status: Planning baseline. Implementation and testing pending.

## 1. Project Identity

- Gentle Warrior Year 2 Edition.
- Soft Heart. Strong Spirit.
- Real Utility. Real Purpose. Real Impact.
- Every Little Win Matters.
- Premium fantasy gaming identity: Royal Emerald, Metallic Gold, Dark Emerald and Black.
- Preserve all 24 approved artwork assets.

## 2. Reference Documents

- docs/gaming-artwork-manifest.md
- docs/security/firestore-community-hub-draft.rules
- docs/year2-gaming-architecture.md
- docs/warrior-referrals-and-legacy-quests.md

## 3. Audit Findings

- Forge is a frontend task prototype with a minimal health-check backend. Reuse suitable UI and proof preview logic. Exclude SPARK.
- Preserve the existing Burning Well Admin Portal and working operations.
- Legacy game collections allow public writes. Do not import untrusted scores into new progression.
- Preserve Little Wins owner-only Firestore and Storage rules.
- Facebook, Google and Email/Password authentication providers are enabled. Login testing pending.
- Firebase project: gentle-warrior. Preserve existing deployed functions.
- Proposed separate community-hub-backend folder, community-hub codebase, communityHubApi function and asia-southeast1 region.

## 4. Community Hub Navigation

- Overview: official hero artwork, community statistics, Warrior summary and quick actions.
- Quests: Legacy, Daily, Weekly and Epic Quests.
- Hall of Warriors: weekly and all-time global XP rankings.
- Warrior Profile: Warrior ID, Collection, Referrals and settings.
- Gaming Hub: individual games, lobbies and game leaderboards.
- Responsive desktop navigation and mobile bottom navigation.
- Public information visible to guests; private player features require registration.

## 5. Registration and Early Access

- Facebook primary login and Google alternative. Preserve existing Email/Password access.
- Wave 1: verified founding supporters. Wave 2: selected community members. Wave 3: public registration.
- Single-use, expiring and revocable invitation codes.
- Registration modes: Closed, Invite Only and Public.
- Community Welcome presents Baby Leam Facebook, Gentle Warrior Facebook, Spotify and YouTube. Social engagement remains voluntary.
- One unified Warrior account with secure provider linking.
- Wallet linking optional for general registration and gameplay.
- Existing Little Wins accounts do not automatically become registered Warriors.

## 6. Identity and Number Assignment

- Separate Firebase UID, stable Warrior ID and permanent Warrior Number.
- Assign Warrior Number only upon successful registration.
- Use server-side atomic transactions, protected counters and a unique number registry.
- Account creation, number reservation and invitation redemption must be atomic.
- Repeated requests return the existing account and number.
- Never recycle numbers or allow unauthorized modifications.
- Test concurrent registrations, retries and duplicate invitation redemption.

<!-- END PART 1 -->

## 7. Proposed Database Architecture

- gw_warriors: private accounts, progression, badge and quest submission records.
- gw_warrior_numbers, gw_counters, gw_invitations: identity and registration.
- gw_wallet_links: verified unique wallet links.
- gw_quests, gw_reward_events, gw_game_runs: verified activities and rewards.
- gw_leaderboards, gw_public_stats, gw_public_profiles: sanitized published information.
- gw_admin_roles, gw_audit_logs: protected administration.
- Separate internal authorization and audit fields from user-readable documents.
- Finalize exact schemas and indexes before implementing relevant features.

## 8. Progression and Gaming Economy

- New Warriors begin at Level 1, Little Warrior rank and zero XP, Gems, Forge Credits and Streak.
- Warrior XP is earned, cannot be spent and determines level and rank progression.
- Warrior Gems support regular gameplay items and upgrades.
- Forge Credits remain non-transferable, non-tradable and generated only by eligible permanent GWAR burns.
- All balances, progression and rewards are server-controlled.
- Require idempotent reward events and verified gameplay.
- Warrior Collection includes earned rank badges and community recognition badges.
- Six community badge eligibility rules follow the official artwork manifest.
- Emerald Holder requires a verified minimum 100000 GWAR balance.
- Historical rank badges remain in the collection. Conditional badges reflect current eligibility.

## 9. Fresh Leaderboards and Games

- Separate weekly and all-time leaderboards for each game.
- Hall of Warriors ranks verified weekly and lifetime Warrior XP.
- Do not combine raw scores across different games.
- Proposed weekly period: Monday 00:00 Asia/Manila. Preserve historical weekly results.
- Do not migrate untrusted legacy scores into fresh leaderboards or Warrior progression.
- Phase 2A reorganizes game folders and shared architecture.
- Phase 2B builds Gaming Hub and common game lobbies.
- Preserve working game URLs and test upgraded games individually.

## 10. Warrior Referrals and Quests

- Single-level direct referral system with permanent attribution.
- Initial proposed bonus: 5 percent of eligible verified direct recruit Warrior Gems earnings.
- Ongoing referral rewards remain subject to program eligibility and economy balancing.
- No XP or Forge Credits referral commissions. No deductions from recruit balances.
- Both parties must complete required foundational Legacy Quests before referral activation.
- No self-referrals, retroactive switching or duplicate reward credits.
- Exclude referral bonuses, rewarded ads, Daily Blessings, gifts, purchases and token burns from referral calculations initially.
- Optional Legacy Quests remain available until completed, with one verified reward per Warrior per quest.
- Daily, Weekly and Epic Quests support ongoing engagement.
- Admin-managed quest links, instructions, proof submission, approval and rejection.
- Four priority channels: Baby Leam Facebook, Gentle Warrior Facebook, Spotify and YouTube.
- Social follows and subscriptions remain voluntary and independent of reward eligibility.
- Future rewarded ads require provider review and verified completion. No ordinary ad-click rewards.

## 11. Community Statistics and Sponsor Analytics

- Public counts: valid registrations, online Warriors and active Warriors within 30 days.
- Personal Warrior Number is permanent registration placement, not competitive ranking.
- Online presence uses authenticated and deduplicated recent activity.
- Proposed heartbeat: 2 minutes; online activity window: 5 minutes. Subject to testing.
- Admin analytics include registration growth, retention, verified gameplay and quest participation.
- Sponsor reports include measured impressions, unique reach, outbound clicks and verified completions.
- Exclude test and fraudulent records. Do not fabricate metrics.
- Publish aggregated statistics only. Protect private accounts, wallet information and proof screenshots.

<!-- END PART 2 -->

## 12. Unified Admin Portal and Security

- Preserve existing Burning Well Dashboard, Burning Events and Revenue and Funds tabs.
- Add Community Hub as the fourth main admin tab with independent permissions.
- Owner initially has exclusive Community Hub administrative access. Additional scoped roles remain optional.
- Require verified authentication and server-side authorization for every sensitive operation.
- Admin roles cannot be self-assigned. Record responsible administrator identity and audit events.
- Protect uploaded proofs with private storage, file validation and restricted reviewer access.
- Deny direct client writes to Warrior identity, ranks, balances, badges and published statistics.
- Approved safe migration Option A: do not deploy restrictive draft rules before secure game replacements are ready.
- Legacy public-write risk remains until successful migration and production cutover.
- Use isolated emulator testing before production deployment.

## 13. Approved Development Sequence

- Phase 0: Official Links Hub - Complete.
- Phase 1A: Repository and Firebase Audit - Complete.
- Phase 1A.1: Core Artwork and Visual Identity - Complete.
- Phase 1A.2: Asset Verification and Optimization - Complete.
- Phase 1A.3: Warrior Badges and Legacy Recognition - Complete.
- Phase 1B.1: Community Hub Planning and Architecture.
- Phase 1B: Secure backend foundation, authentication, registration, Warrior Number, profiles, collection, statistics and referral attribution.
- Phase 1C: Unified Admin Portal, invitations, badge management, quest review and analytics.
- Phase 2A: Existing Games Audit, Reorganization and Shared Gaming Architecture.
- Phase 2B: Gaming Hub and Common Game Lobbies.
- Phase 2.5: Warrior Forge System.
- Phase 3: Heart Defender V2.
- Phase 4: Rewards, Quests and Progression.
- Phase 5: Remaining Games Upgrade.
- Phase 6: Messenger Integration.
- Phase 7: Community Expansion.

## 14. Pending Decisions and Release Gates

- Final XP thresholds, level balancing, gem rewards, prices and Forge Credits conversion rates.
- Final streak mechanics, welcome rewards, referral caps and activation thresholds.
- Final quest catalog, invitation expiry and account recovery policies.
- Age eligibility, privacy and data retention requirements.
- Final collection schemas, indexes, responsive UI details and game-specific scoring.
- End-to-end authentication, concurrent registration, role permissions, abuse prevention and regression testing required.
- No unapproved production configuration changes or live deployments.
- Implement in small reviewed increments. Preserve unrelated repository changes.

## 15. Development Handover

Phase 1B.1 planning baseline is documented. Implementation and technical verification remain pending.

Next action: begin Phase 1B Community Hub implementation with repository preflight and isolated backend foundation.

<!-- END PART 3 -->
