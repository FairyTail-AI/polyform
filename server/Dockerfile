FROM python:3.11.1-slim-bullseye

WORKDIR /app

# Copy .env from root directory
COPY .env /app/.env

# Copy requirements
COPY server/pyproject.toml server/poetry.lock /app/

# Install Specified Poetry Version
RUN pip install poetry==1.7.1

RUN poetry config virtualenvs.create false
RUN poetry install --no-interaction

# Copy the rest of the application code
COPY server /app

EXPOSE 8000

CMD ["python", "main.py"]