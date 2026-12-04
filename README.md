# PickLeague

Platforma do typowania wyników sportowych z prywatnymi ligami.

## Struktura

```
FullstackInit/
├── pick-league/        # Backend — NestJS + Prisma + PostgreSQL
└── pick-league-web/    # Frontend — Next.js 15 + Tailwind
```

## Wymagania

- Node.js 18+
- Docker (do PostgreSQL)

## Start

### 1. Baza danych

Dodaj się do grupy docker (jednorazowo, wymaga ponownego logowania):
```bash
sudo usermod -aG docker $USER
# wyloguj się i zaloguj ponownie
```

Uruchom PostgreSQL:
```bash
cd pick-league
docker compose up -d
```

### 2. Backend

```bash
cd pick-league
cp .env .env   # już istnieje, sprawdź DATABASE_URL
npx prisma migrate dev --name init
npm run start:dev
# API dostępne na http://localhost:3000
```

### 3. Frontend

```bash
cd pick-league-web
npm run dev
# UI dostępne na http://localhost:3001
```

## API (etap 1)

| Metoda | Endpoint | Opis |
|--------|----------|------|
| POST | `/auth/register` | Rejestracja |
| POST | `/auth/login` | Logowanie, zwraca JWT |
| GET | `/auth/me` | Dane zalogowanego użytkownika |
| GET | `/auth/google` | Redirect do Google OAuth |
| GET | `/auth/google/callback` | Callback OAuth |

## Google OAuth

W `.env` uzupełnij:
```
GOOGLE_CLIENT_ID=twój_client_id
GOOGLE_CLIENT_SECRET=twój_client_secret
```

Credentials tworzysz w [Google Cloud Console](https://console.cloud.google.com/) →
APIs & Services → Credentials → OAuth 2.0 Client ID.
Authorized redirect URI: `http://localhost:3000/auth/google/callback`.

## Następne etapy

- Etap 2: Mecze i drużyny (Match, Team, Competition CRUD + admin endpointy)
- Etap 3: Typowanie (Prediction — blokada po starcie meczu)
- Etap 4: Rozliczanie punktów (ScoringService — logika domenowa)
- Etap 5: Ligi i zaproszenia
- Etap 6: Ranking i statystyki
