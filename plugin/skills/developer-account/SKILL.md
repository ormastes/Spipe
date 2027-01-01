---
name: developer-account
description: Prepare, recover or verify publisher accounts and local signing access for Apple, Google Play, Microsoft Store, Ubuntu and Simple Package Manager. Use for onboarding, Android Developer Console closure, and Google Play signup. Use app-store-publish for the release itself.
---

# Prepare developer accounts

Read [store facts](../../wiki/app_store_publishing.md) and confirm current fees,
eligibility and verification steps on the provider's official page before
the owner commits. Work on independent targets while an approval is pending.

## Identify the publisher

Read the package and platform manifests for the intended product. Confirm the
distribution channel, individual or organization, country, public publisher
name, and free or paid distribution. Reuse confirmed decisions. Ask the owner
to check existing membership and invitations privately before enrolling.
Recover a lost login or request an invitation to the existing team. Appeal a
terminated account with the provider. Never create a replacement to evade it.

## Enroll or request access

Use the owner's local browser. Explain each step before handing control to the
owner for sign-in, two-factor verification, identity documents, contracts,
payments and legal declarations. Pause screen capture and automation first.
Resume after the owner confirms the result without sending account details.

| Channel | Owner action and readiness evidence |
|---|---|
| macOS and iPhone | Check the team at [Apple Developer](https://developer.apple.com/account/). [Enroll](https://developer.apple.com/programs/enroll/) once if needed. Check active membership, app access and the correct signing entitlement separately for each bundle ID. Distinguish Developer ID distribution from Mac App Store distribution. |
| Android | In [Play Console](https://play.google.com/console/), select or register the developer, finish verification and check app permissions. Confirm package ownership and compare the registered upload certificate locally before using a key. |
| Windows | Follow [Microsoft enrollment](https://learn.microsoft.com/en-us/windows/apps/publish/partner-center/open-a-developer-account) and verify access to the intended product in Partner Center. Check the package identity against the reservation before signing. |
| Ubuntu | Determine whether the owner wants Snap, a private repository or direct packages. For [Snap](https://snapcraft.io/account), sign in and check publisher or collaborator access to the intended name. Direct packages need no Snap registration. |
| SPM | Resolve the registry and namespace from project configuration. Use that registry's documented enrollment or request scoped publish access from its administrator. If none is configured, report the missing endpoint. Local packaging alone proves no registry access. |

Get explicit owner agreement before reserving a new name or binding an app
identifier. Leave a pending review pending. A login alone proves neither
membership nor upload permission.

## Choose the Android console

1. Confirm the destination before registration. Use [Play Console signup](https://play.google.com/console/signup) for internal testing, store releases, or both Play and direct distribution. [Android Developer Console](https://developer.android.com/developer-verification/guides) handles verification and package registration for distribution outside Play. Its verification email does not establish Play access.
2. Check the Google Play account history guidance in the store facts above before paying. Confirm the selected Google account on the signup screen even when a link suggests an email. If the browser cannot show the account, ask the owner to check it locally. Avoid private identifiers in screenshots or logs.
3. Confirm personal or organization enrollment. Fill only verified fields. Ask the owner to supply declarations about prior accounts and experience. Record signup, identity verification, device verification, and release permissions separately.
4. If the owner requests Android Developer Console closure, follow [Google's closure instructions](https://support.google.com/android-developer-console/answer/16641416) and use the [support form](https://support.google.com/android-developer-console/contact/developer_verification_issue). Check for registered packages and flag any distribution impact first. Select the existing account and Other when applicable. Match the owner email, developer account ID, and payments profile ID to that account. Include the registration fee transaction reference in the description. Keep the profile ID and transaction reference distinct.
5. Limit the request to the specified console. Ask about refund eligibility only when requested. Track the support receipt, confirmed closure, and refund separately. Never require closure as a prerequisite for Play signup.

## Resume Play enrollment privately

A disabled Google login alone does not establish why Play access ended.
For an inactivity closure, follow the latest Play support instructions about
using a different email. If the notice indicates policy termination, stop
and appeal. If the reason is unclear or notices conflict, ask Play support
to clarify before registering or paying.

Open the plain signup link above. Even if the owner previously supplied an
email, leave it out of URLs, tool inputs and shared notes. Let the owner select
the intended profile locally and complete sign-in and two-step verification.
Ask only which screen or enrollment state appeared. If a developer profile
already exists, check its status before starting another registration or
paying again. Resume an incomplete application where available.

Keep the account mapping, contact details, support correspondence, payment
references and verification receipts on the owner's device only. Prefer
leaving documents in the provider portal over downloading extra copies.
If a local record is needed, have the owner create it as described below.
Check that sync and cloud backup are disabled for that location first.
If privacy cannot be confirmed, save nothing. Never use a repository,
including ignored files, for these records.

Shared handovers may say "Play enrollment pending owner verification" and
give the next action. Omit identifiers, private links, screenshots, raw error
messages and local file locations. Apply this rule to issues and PRs too.

## After Google Play registration

Read the owner's local Play status note, if available, before resuming.
On macOS the optional note is under the user's Application Support directory
at `SPipe/developer-account/google-play.sdn`. Keep it outside version control.
Record only non-sensitive observations with their date and source. Never
include private identifiers, contact or payment details, credentials, codes,
documents or receipts. Treat missing observations as unknown. The current
Console dashboard takes precedence over a prior observation.

- Separate registration and fee completion from verification, developer name
  review, app creation and release access. Resume outstanding actions without
  repeating signup or payment. A temporary public name can differ from the
  requested developer name and the app title.
- Have the owner complete [identity and contact checks](https://support.google.com/googleplay/android-developer/answer/10841920)
  directly in Console. Respect the order and prerequisites shown there.
- Leave the [trader declaration](https://support.google.com/googleplay/android-developer/answer/17594752)
  to the owner. Personal enrollment, hobby use and lack of earnings do not
  decide the answer. Signup responses do not replace app content declarations.
- For [personal account device verification](https://support.google.com/googleplay/android-developer/answer/14316361),
  use the owner profile in the Play Console mobile app on a real, non-rooted
  Android 10 or newer device. An emulator test does not satisfy this check.
- Recheck outstanding actions and app permissions before release work.
  Keep the [closed test for production access](https://support.google.com/googleplay/android-developer/answer/14151465)
  separate from the first internal test. Obtain separate upload authorization.

## Keep credentials local

Use a private, unsynced directory outside all repositories with owner-only
access (0700 directory, 0600 files, or equivalent Windows ACLs). The owner
places login material and signing keys there using a local editor or provider
tool. Never copy them to chat, Git, CI, shared volumes, logs, command arguments
or environment variables. Avoid printing paths, identifiers and fingerprints.
Keep credentials separate by target. Never replace a production key during setup.

If the Simple checkout provides `src/app/spm/deploy.shs`, inspect its local
contract before use. Initialize missing profiles only when safe. Review each
adapter before running a read-only check. Confirm it uses local files, avoids
credential output and performs no uploads. Distinguish a file check from
provider verification. Never run publish as a connectivity test.

Report each target's channel, verified state, missing permission or next
owner action, and signing readiness. Keep private evidence local. Hand off
to [app-store-publish](../app-store-publish/SKILL.md) for release approval.
