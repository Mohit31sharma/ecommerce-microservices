# Stage 1 - Build stage
FROM python:3.11-slim AS builder

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir --user -r requirements.txt

# Stage 2 - Production stage
FROM python:3.11-slim

WORKDIR /app

# Copy installed packages from builder
COPY --from=builder /root/.local /root/.local

# Copy app code
COPY app/ .

ENV PATH=/root/.local/bin:$PATH
ENV PORT=5001

EXPOSE 5001

CMD ["python", "main.py"]