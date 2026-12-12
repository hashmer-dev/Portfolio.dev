# Security Specification — Your Words Guestbook (`guestbook_notes`)

## 1. Data Invariants
1. Every document in `/guestbook_notes/{noteId}` MUST be authored by an authenticated user (`request.auth != null`, including Firebase Anonymous Auth) whose `request.auth.uid` matches `authorUid`.
2. `authorName` MUST be a non-empty string with length `1..50` (trimmed non-whitespace).
3. `message` MUST be a non-empty string with length `1..200` (strictly capped at 200 characters).
4. `visibility` MUST equal `"public"` so list queries can enforce `resource.data.visibility == "public"` without blanket reads.
5. `createdAt` MUST equal `request.time` (server timestamp).
6. Documents are strictly immutable and permanent (`update` and `delete` are both denied for everyone).
7. No ghost/shadow fields are permitted (`keys().hasOnly(['authorName', 'message', 'authorUid', 'visibility', 'createdAt'])`).

## 2. "Dirty Dozen" Adversarial Payloads (Must Return PERMISSION_DENIED)
1. Unauthenticated create (`request.auth == null`).
2. Message exceeding 200 characters (`message.size() == 201`).
3. Empty message (`message == ""`).
4. Empty authorName (`authorName == ""`).
5. AuthorName exceeding 50 characters (`authorName.size() == 51`).
6. Identity spoofing (`authorUid != request.auth.uid`).
7. Shadow/ghost field injection (`isAdmin: true`).
8. Missing required `createdAt` or forged client timestamp (`createdAt != request.time`).
9. Wrong data type (`message: 12345`).
10. Invalid `visibility` value (`visibility: "private"`).
11. Poisoned document ID (`noteId` > 128 chars or containing invalid symbols).
12. Unauthorized update or delete by a different user (`existing().authorUid != request.auth.uid`).
