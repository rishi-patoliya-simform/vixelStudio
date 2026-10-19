# API handoff reports

One report per endpoint group for the backend team. The app calls every endpoint through a Redux thunk built with
`createAsyncThunkWithCancelToken`; until a backend exists the calls are answered by the mock transport in `src/mocks`
(`EXPO_PUBLIC_USE_MOCK_API=false` goes live, the mock mode is in `src/mocks/mode.json`: `ok`, `empty`, `error`, `slow`).

| Group       | Endpoints        | Report                           |
| ----------- | ---------------- | -------------------------------- |
| auth        | POST /auth/login | [auth.md](auth.md)               |
| experiences | GET /experiences | [experiences.md](experiences.md) |

Add a report with each endpoint.
