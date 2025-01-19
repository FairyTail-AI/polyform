FROM python:3.11.1-slim-bullseye

WORKDIR /app

# Copy requirements from server directory
COPY ./server/pyproject.toml ./server/poetry.lock ./

# Install Specified Poetry Version
RUN pip install poetry==1.7.1

RUN poetry config virtualenvs.create false
RUN poetry install --no-interaction

# Copy the rest of the application code
COPY ./server/ .
COPY .env .

EXPOSE 8000

CMD ["python", "main.py"]