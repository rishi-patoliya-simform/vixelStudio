# Auth

## POST /auth/login

Used by the WelcomeBack screen ("Log in").

**Request body** (`LoginRequest`, `src/types/Auth.ts`)

| Field      | Type   | Rules                                                 |
| ---------- | ------ | ----------------------------------------------------- |
| `email`    | string | required, valid email (placeholder `you@example.com`) |
| `password` | string | required (placeholder "Your password")                |

**Response 200** (`UserResponse`, `src/types/UserResponse.ts`)

```json
{ "id": "u_1", "email": "you@example.com", "displayName": "Ava Mitchell" }
```

**Response 401** (wrong credentials, the screen shows `message` in its error banner): `{ "message": "That email and password don’t match." }`.
The mock answers it for the password `wrongpass` (the mockup's demo error trigger).

**Errors handled** (message shown from `message`, else a generic text): 4xx client error, 5xx server error, timeout,
network/connection error, cancelled request.

**Pagination**: none.

**App usage**: thunk `AuthActions.loginRequest` (`src/redux/auth/AuthSlice.ts`), slice `auth`
(`status`/`isLoading`, `error`, `user`), WelcomeBack screen (built by its own task).

**Mock modes**: `ok` returns the example above after 350 ms, `slow` after 2 s, `error` answers 500
`{ "message": "Mock server error" }`, `empty` behaves like `ok` (no list).

**Open question for the backend**: the mockup shows no token; the response shape above only mirrors the kit's
`UserResponse`. Add the session token fields when the contract is agreed.
