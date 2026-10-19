# Experiences

## GET /experiences

Used by the ExploreModal screen (featured carousel and the "All experiences" list).

**Query**: none. The app filters by category and search text on the client for now (`GET /experiences?category=&q=` is
the natural next step once the list is paged).

**Response 200** (`ExperiencesResponse`, `src/types/Experience.ts`)

```json
{
  "items": [
    {
      "id": "1",
      "title": "Sunrise hike to Mount Batur",
      "place": "Bali, Indonesia",
      "category": "Adventure",
      "price": 68,
      "rating": "4.92",
      "hours": 6,
      "emoji": "🌋",
      "gradient": ["gradientPeach", "gradientRust"],
      "isRefundable": true
    }
  ],
  "featuredIds": ["3", "1", "2"]
}
```

`category` is one of Adventure, Food, Nature, Wellness. `gradient` holds theme color keys (a real backend would send two
colors; the app maps them). `featuredIds` are ids from `items`, in carousel order.

**Errors handled**: 4xx, 5xx (message from `message`, else generic), timeout, network/connection error, cancelled request.

**Pagination**: none (5 items).

**App usage**: thunk `ExperiencesActions.fetchExperiences` (`src/redux/experiences`), slice `experiences`
(`status`, `items`, `featuredIds`, `error`), ExploreModal.

**Mock modes**: `ok` answers the example after 350 ms, `slow` after 2 s, `empty` answers `{ "items": [], "featuredIds": [] }`,
`error` answers 500 `{ "message": "Mock server error" }`.
