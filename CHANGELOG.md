# Changelog

## [MINOR] Add competitions module with seed data

- `Competition` entity with unique constraint `(name, season)`
- `GET /admin/competitions`, `GET /admin/competitions/:id`, `POST /admin/competitions` (JWT-protected)
- Prisma seed: Premier League, LaLiga, Serie A, Ligue 1, Bundesliga (2024/25)
- Unit tests for `CompetitionsService` (4 cases)

## [MINOR] Initialize repository
