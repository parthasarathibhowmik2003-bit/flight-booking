# Security Spec: SkyBound International Airport

## Data Invariants
1. **User Ownership**: A user profile (`/users/{userId}`) can only be created and managed by the authenticated user with matching `uid`.
2. **Booking Integrity**: A booking (`/bookings/{bookingId}`) must belong to the authenticated user who created it. `userId` must match `request.auth.uid`.
3. **Flight Read-Only**: Flights (`/flights/{flightId}`) are readable by anyone signed in, but writes are restricted to system admins.
4. **Terminal Integrity**: Once a booking is confirmed, only certain fields like `status` (for cancellation) can be updated.

## The Dirty Dozen (Attack Payloads)
1. **Identity Spoofing**: Attempting to create a user profile for someone else's UID.
2. **Shadow Field Injection**: Adding `isAdmin: true` to a user profile update.
3. **Orphaned Booking**: Creating a booking for a flight that doesn't exist.
4. **Price Manipulation**: Creating a booking with a custom `price` field if it were stored in bookings (we'll fetch from flights).
5. **ID Poisoning**: Injecting a 2KB string as a `flightId`.
6. **Cross-User Leak**: Attempting to list all bookings while signed in as a regular user.
7. **Terminal State Bypass**: Changing a 'Cancelled' booking back to 'Confirmed' without authorized payment sync.
8. **PII Scraping**: Attempting to read `/users` collection without filtering for own UID.
9. **Gate Jumping**: Attempting to update a flight status (e.g., set to 'Landed') as a regular user.
10. **Resource Exhaustion**: Sending a passport number that is 1MB in size.
11. **Email Spoofing**: Using an unverified email to access admin-only services.
12. **Future Booking**: Creating a booking with a `createdAt` date in the future.

## Test Runner (Logic Check)
We will ensure that all 'allow' blocks include `isValidId()` and `isValid[Entity]()` checks.
