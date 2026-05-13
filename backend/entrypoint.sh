#!/bin/bash

echo "Starting entrypoint script..."

# 1. Основная БД (alembic.ini лежит в корне backend, т.е. в /app)
echo "Upgrading main database..."
poetry run alembic upgrade head

# 2. Аналитика БД
echo "Upgrading analytics database..."
poetry run alembic -c /app/analytics_alembic/alembic.ini upgrade head

echo "Migrations complete. Starting Uvicorn..."

# 3. Запуск сервера
# Важно: app.main:app означает "из папки app импортировать файл main и взять объект app"
exec poetry run uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
