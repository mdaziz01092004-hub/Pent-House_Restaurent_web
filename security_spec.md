# Security Specification for Penthouse Reservations

## Data Invariants
1. A reservation must belong to the user who created it (`userId` matches `request.auth.uid`).
2. `createdAt` must be set to `request.time` and remains immutable.
3. `status` defaults to 'pending' upon creation; only admins can change it to 'confirmed'.
4. `guests` must be between 1 and 10.
5. All string fields must have strict size limits to prevent resource exhaustion.
6. IDs must match standard regex patterns.

## The Dirty Dozen (Attack Vectors)
| ID | Attack Description | Expected Result | Rule Pillar |
|---|---|---|---|
| 1 | Create reservation with another user's UID | Denied | Identity Integrity |
| 2 | Create reservation with 1000 guests | Denied | Validation Blueprints |
| 3 | Update an existing reservation's `userId` | Denied | Immortality Rule |
| 4 | Set status to 'confirmed' on create | Denied | Action-Based Update |
| 5 | Update `createdAt` after creation | Denied | Immortality Rule |
| 6 | Delete a reservation belonging to another user | Denied | Identity Integrity |
| 7 | List all reservations without filtering by owner | Denied | Secure List Queries |
| 8 | Inject 1MB string into `requests` | Denied | Denial of Wallet |
| 9 | Omit required field `phone` | Denied | Strict Keys |
| 10 | Use invalid characters ($#@) in document ID | Denied | Path Variable Hardening |
| 11 | Spoof admin email in profile but not verified | Denied | Verified Users |
| 12 | Shadow update with 'isVIP: true' field | Denied | Anti-Update-Gap |
