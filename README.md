# SEN 310 - Mention Autocomplete

## Team Members
- Njoku Anomchinobi .G.
- Anyiam George

## Project Description
This project implements a mention autocomplete feature in a comment editor using Django.

When a user types '@' followed by at least two characters, the application searches for matching users and displays suggestions.

## Features
- Comment editor
- User mention autocomplete
- Minimum query length validation (2 characters)
- Maximum of 5 search results
- Active users only
- API tests

## Technologies Used
- Python
- Django
- HTML
- CSS
- JavaScript
- SQLite

## How to Run

1. Clone the repository.
2. Create and activate a virtual environment.
3. Install Django.

```
pip install django
```

4. Apply migrations.

```
python manage.py migrate
```

5. Start the server.

```
python manage.py runserver
```

## API Endpoint

```
GET /api/users/search/?q=<query>
```

Example:

```
GET /api/users/search/?q=ez
```

Response:

```json
[
    {
        "id": 4,
        "username": "ezekiel"
    }
]
```