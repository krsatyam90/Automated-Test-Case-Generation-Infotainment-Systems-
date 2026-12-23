FROM python:3.12-alpine
WORKDIR /site
COPY index.html .
USER 10001
CMD ["python", "-m", "http.server", "8080"]
