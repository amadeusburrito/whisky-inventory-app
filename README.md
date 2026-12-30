# Stillroom

Stillroom is a Kotlin Spring Boot whisky inventory app with a server-rendered web interface and a JSON REST API. Inventory is stored in a local file-backed H2 database.

## Requirements

- JDK 17 or newer
- Gradle 8.12

## Run locally

From the project directory:

```powershell
gradle bootRun
```

Open [http://localhost:8080](http://localhost:8080). The app seeds a sample collection the first time it starts and stores database files under `data/`.

To create a Gradle wrapper once Gradle is installed:

```powershell
gradle wrapper --gradle-version 8.12
.\gradlew.bat bootRun
```

## Build and test

```powershell
gradle test
gradle bootJar
```

The executable jar is written to `build/libs/`.

## Inventory features

- Search by whisky, distillery, region, or category
- Filter by Scotch, Bourbon, Rye, and Japanese whisky
- Add expressions and adjust bottle counts
- Track release and distillation years, age, ABV, region, and quantity
- View total bottles, expressions, and low-stock expressions

## REST API

- `GET /api/whiskies?search=...&category=SCOTCH` — list and filter inventory
- `GET /api/whiskies/{id}` — retrieve one expression
- `POST /api/whiskies` — add an expression
- `PATCH /api/whiskies/{id}/bottles` — change its quantity
- `DELETE /api/whiskies/{id}` — remove an expression

Example request body for `POST /api/whiskies`:

```json
{
  "bottleName": "Highland Reserve",
  "distillery": "North Glen Distillery",
  "yearReleased": 2019,
  "yearDistilled": 2007,
  "age": 12,
  "abv": 46.0,
  "region": "Speyside, Scotland",
  "category": "SCOTCH",
  "bottles": 4
}
```

For `PATCH /api/whiskies/{id}/bottles`, send `{"change": 1}` or `{"change": -1}`.
