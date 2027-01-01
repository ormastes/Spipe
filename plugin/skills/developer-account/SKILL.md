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
