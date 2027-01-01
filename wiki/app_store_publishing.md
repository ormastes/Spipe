# App store registration and publishing facts

Facts behind the [app-store-publish skill](../plugin/skills/app-store-publish/SKILL.md).
Collected 2026-12-29 from search extracts of the linked official pages, not from
a full read of each page. Fees, deadlines and rules change: open the linked page
before the owner pays, chooses an account type or plans a date.

## Accounts

| Store | Fee | Account choice | Verification |
|---|---|---|---|
| Google Play | US$25 once; [not refunded when the information is invalid](https://support.google.com/googleplay/android-developer/answer/13628312) | Personal, or organization with a [D-U-N-S number](https://support.google.com/googleplay/android-developer/answer/13628312) (free, up to 30 days) | Identity; a new personal account also needs a [physical, non-rooted Android 10+ phone](https://support.google.com/googleplay/android-developer/answer/14316361) with the Play Console app |
| Apple (iOS, macOS) | [US$99 a year](https://developer.apple.com/programs/enroll/); waiver for eligible nonprofits, schools and governments | Individual, or [organization](https://developer.apple.com/help/account/membership/program-enrollment): legal entity, D-U-N-S number, website and work email on its own domain | Apple Account with two-factor authentication, legal age |
| Microsoft Store | [Individual: free](https://blogs.windows.com/windowsdeveloper/2025/09/10/free-developer-registration-for-individual-developers-on-microsoft-store/). [Company: free in the new flow](https://learn.microsoft.com/en-us/windows/apps/publish/whats-new-company-developer); older entry points and some markets still charge US$99 | [Individual cannot become company](https://learn.microsoft.com/en-us/windows/apps/publish/partner-center/open-a-developer-account); that needs a new account | Government ID and selfie (individual) |
| Samsung Galaxy Store | [No sign-up or annual fee](https://developer.samsung.com/galaxy-store/faq.html) | Selling needs commercial seller status | Not checked |
| Amazon Appstore | [Free](https://developer.amazon.com/docs/app-submission/submitting-apps-to-amazon-appstore) | Not checked | Not checked |
| Flathub | Not stated in the pages found | [Pull request to the Flathub organization](https://docs.flathub.org/docs/for-app-authors/submission) | [Domain or code-host login](https://docs.flathub.org/docs/for-app-authors/verification) for the verified mark |
| Snap Store | Not stated in the pages found | [Snap names cannot be changed](https://documentation.ubuntu.com/snapcraft/latest/how-to/publishing/publish-a-snap/) | Automated review of each upload |

Start Microsoft registration at `storedeveloper.microsoft.com` to get the free flow.

## Google Play

- **Inactive account.** Check the [closure notice](https://support.google.com/googleplay/android-developer/answer/11605267) and latest support reply. If Google permits re-enrollment, follow the instructions for that case. Use another email only when authorized. Resolve ambiguous notices with [Play support](https://support.google.com/googleplay/android-developer/gethelp) before paying.
- **Policy termination.** Accounts related to a terminated one are suspended and
  [new ones are closed without a refund](https://support.google.com/googleplay/android-developer/answer/9023898).
  Appeal first; do not pay for a replacement. "Closed for inactivity" and "cannot
  sign in to the Google account" are different cases: get the exact message.
- **New personal account** (created after 2023-11-13): production opens only after
  a [closed test with 12 testers opted in for 14 days in a row](https://support.google.com/googleplay/android-developer/answer/14151465).
  A tester who leaves starts again. Recruit more than 12. Production access is
  then requested and usually reviewed within 7 days.
- **Target API level.** New apps and updates need
  [API 36](https://support.google.com/googleplay/android-developer/answer/11926878)
  since 2026-08-31. API 37 is announced for August 2027.
- **Keys.** With [Play App Signing](https://support.google.com/googleplay/android-developer/answer/9842756)
  a lost *upload* key can be reset by the account owner. Without it a lost key
  ends updates of that app.
- **APK outside Play.** [Developer verification](https://developer.android.com/developer-verification)
  started 2026-09-30 in Brazil, Indonesia, Singapore and Thailand for apps from
  participating stores and is planned worldwide for 2027. A download page needs
  a plan for it.

## Apple

- Uploads need [Xcode 26 and the iOS 26 SDK or later](https://developer.apple.com/news/upcoming-requirements/?id=04282026a)
  since 2026-04-28. Read the [upcoming requirements](https://developer.apple.com/support/upcoming-requirements/)
  before each release.
- [TestFlight](https://developer.apple.com/help/app-store-connect/test-a-beta-version/testflight-overview/):
  100 internal and 10,000 external testers; a build works for 90 days; the first
  external build is reviewed.
- A [privacy policy URL](https://developer.apple.com/help/app-store-connect/manage-app-information/manage-app-privacy/)
  is required for iOS and macOS apps.
- [Export compliance](https://developer.apple.com/help/app-store-connect/manage-app-information/overview-of-export-compliance/)
  is a legal answer the owner gives. `ITSAppUsesNonExemptEncryption=NO` fits only
  apps with no, or only exempt, encryption.
- macOS outside the store needs a [Developer ID certificate](https://developer.apple.com/help/glossary/developer-id-certificate/)
  (paid membership) and [notarization](https://developer.apple.com/documentation/security/notarizing-macos-software-before-distribution)
  with `notarytool`; `altool` no longer works for that.

## Microsoft

- [MSIX](https://learn.microsoft.com/en-us/windows/apps/publish/publish-your-app/msix/app-package-requirements):
  the Store signs the package. MSI or EXE: sign the installer and its PE files
  with a certificate from the Microsoft Trusted Root Program; self-signed is refused.
- The [`msstore` CLI](https://learn.microsoft.com/en-us/windows/apps/publish/msstore-dev-cli/overview)
  updates an existing app. Create the app and publish it the first time in
  Partner Center. [CI](https://learn.microsoft.com/en-us/windows/apps/publish/msstore-dev-cli/github-actions)
  needs Entra ID credentials and the seller ID.

## Not confirmed

- Whether a free Play app can become paid: treat free as permanent until the
  current Play page says otherwise.
- Samsung commercial seller cost, and Flathub and Snap Store fees.
