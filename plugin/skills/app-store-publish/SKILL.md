---
name: app-store-publish
description: Register developer accounts and publish apps on Google Play, the Apple App Store and TestFlight, Microsoft Store and other stores. Use for account signup or recovery, store fees and verification, signing keys, listings, test tracks, review submission, or a direct APK, DMG or installer download.
---

# Register with stores and publish an app

Read the [store facts](../../wiki/app_store_publishing.md) first and check the
linked official page for every fee, deadline and account rule you rely on.
Version, candidate and tag rules stay with the `software-release` skill.

## Who does what

The owner alone, in the store's own pages: passwords, recovery answers,
two-factor codes, identity documents, payments, agreements and legal
declarations (privacy, encryption export, content rating, trader status).
Open the page, say what it will ask and what it costs, then wait. Never ask for
a secret or document in chat.

The agent: requirements, builds, signing setup, checks, listing drafts, test
runs, evidence.

Ask separately for each of these, every time: first upload, review submission,
public release. Approval of one is not approval of the next.

## 1. Account

1. Follow [developer-account](../developer-account/SKILL.md) for signup and
   local-only handling of account records. Ask for access status only.
   Recover before creating.
2. Have the owner check the exact notice privately and report the category. If a Play developer account was
   *terminated*, appeal; do not open or pay for another one.
3. Settle before paying: individual or organization, the public developer name,
   country, and free or paid app.
4. Start slow items early: D-U-N-S number, identity check, a physical Android
   phone, 12 or more testers.
5. Without a website, hold the store listing. Never invent a privacy or support
   address.

## 2. App identity and keys

1. Confirm the application ID with the owner. It is permanent after the first
   upload.
2. Create upload and signing keys outside every repository. Do not print their
   paths or passwords. The owner keeps a second copy elsewhere.
3. Raise the version for every upload; a store refuses a used build number.

## 3. Build and check the exact file

Build once from a merged commit, then run every check on that same file:

- signature, application ID, version, target API or SDK, permissions, no debug flag;
- no home folder, user name, email, key or token inside it (search the
  *unpacked* native libraries too);
- GUI system tests on a clean device: first start, main tasks, import and
  export, rotation, font size, back, restart with data kept, offline;
- on iOS also a new simulator, where first-use keyboard hints cover the keys.

Record source commit, SHA-256, devices and results. State what was not tested.
An emulator is not a phone, and a simulated update is not a store update.

## 4. Publish in steps

| Store | Order |
|---|---|
| Google Play | internal test → closed test (12 testers, 14 days for new personal accounts) → production access → staged production |
| Apple | archive → App Store Connect → internal TestFlight → external TestFlight (reviewed) → App Review → release |
| Microsoft | reserve name and first submission in Partner Center → certification → later updates with `msstore` |
| Direct download | pre-release with SHA-256 → download it again and compare → install test |

The listing, screenshots and privacy answers must describe this build. Install
from the store afterwards and check the version. "Uploaded", "in review",
"approved" and "public" are different states: report the one you verified.

## 5. When it goes wrong

- Rejected: quote the reason, fix the cause, raise the version, ask again
  before resubmitting.
- Bad release: halt the rollout and ship a higher version. Users cannot be
  moved back to an older build.
- Lost Play upload key: the owner requests a reset. Leaked key: stop and tell
  the owner first.

Write new store facts, with link and date, into the wiki page. Keep account
names, team IDs and app-specific state in the project's own private notes.
