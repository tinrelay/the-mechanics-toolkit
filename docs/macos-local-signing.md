# Stable macOS local signing

Ad-hoc signing gives each changed application a designated requirement tied to that exact build.
macOS therefore treats each newly patched build as a different requester when it accesses an
existing Keychain item or another permission remembered by code identity.

A persistent local code-signing identity gives successive patched builds the same designated
requirement: the `com.openai.codex` signing identifier plus the local certificate. That can preserve
permissions whose policy is based on the designated requirement. It is not a universal Keychain
workaround: Codex's current Storage Key also has a separate `partition_id` policy containing exact
code hashes, so that item may still prompt after a changed build.

Create a private self-signed **Code Signing** identity in the local Keychain using Keychain Access's
Certificate Assistant, then confirm its exact name with:

```sh
security find-identity -v -p codesigning
```

Put that name in the ignored configuration:

```json
{
  "signingIdentity": "Your Local Codex Signing Identity"
}
```

For the default fleet, the setting is optional. Omitting it or using `"-"` preserves ad-hoc signing.
The optional `macos-computer-use-service` repair requires a persistent certificate and rejects
ad-hoc signing. Reuse the same certificate on that machine for successive builds; do not generate
a new identity for each update. Screen Recording/Accessibility permissions then remain bound to
the same designated requirement.

On the first vendor-to-local helper transition, `tmtk-restart` resets only that helper's stale
Screen Recording and Accessibility grants before launch, allowing macOS to bind new consent to
the current certificate. Same-signer updates and ordinary restarts preserve those grants. Users
still grant macOS access themselves; TMTK neither writes the TCC database nor fabricates consent.
If macOS refuses the targeted reset, TMTK records that Computer Use remains unready and still
launches Desktop; an optional permission repair must not become a Desktop startup outage.

Screen capture by terminal descendants may instead be attributed to the responsible **main app**,
`com.openai.codex`. Helper consent does not authorize that separate identity. With the optional
Computer Use repair selected, staging also validates that the main app has a stable certificate
requirement. After a verified app replacement, the macOS adapter compares the displaced and new
main-app requirements. A certificate-based identity transition resets only the main app's
`ScreenCapture` grant; matching identities preserve it. Plain restarts do not run this migration.
The adoption receipt records `screenCapturePermission`, including a failed reset; permission
failure does not roll back a valid Desktop replacement. The default ad-hoc fleet has no
privacy-grant continuity guarantee.

An older installation may already have the same local signer on disk while its saved macOS grant
still requires the vendor signer. The old/new app comparison cannot detect that stale database
entry. Once a TCC validation log confirms this mismatch, an operator can authorize the one-time
supported repair `tccutil reset ScreenCapture com.openai.codex`, then grant the current app access
in macOS. Do not repeat this command on ordinary updates. A checked Settings entry alone is not
proof that its stored signing requirement matches. Qualify preflight and actual capture through
the affected execution chain, then repeat capture after a changed build with the same certificate.

## Trust boundary

This does not make the patched application OpenAI-signed or restore OpenAI's Team ID. It establishes
a private identity trusted only where its certificate is deliberately installed. Each machine or
ship should create its own identity; never publish or exchange the private key. The existing native
app-tools peer-authorization repair remains necessary because a local identity still lacks the
vendor Team ID.

The current Desktop's direct MCP binding also checks App Server ancestry. TMTK leaves that gate
intact and omits its binding advertisement, selecting the stock bundled app-tools stdio server.
Native task messaging therefore does not require an external bridge or a permissive MCP socket.

Anyone holding the private key could sign another `com.openai.codex` bundle that satisfies the same
local designated requirement. Keep the key non-exportable when practical and protected by the
login Keychain. To retire the identity, first remove the optional Computer Use service repair
from the selection, return `signingIdentity` to `"-"`, and stage/adopt a fresh candidate. Remove the
certificate and private key only after replacing applications that use them. Restoring the vendor
helper changes its identity again and may require fresh macOS consent.
