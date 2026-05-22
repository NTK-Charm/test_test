FROM wordpress:6.4-php8.2-apache

RUN useradd -m -d /home/appuser -s /bin/bash appuser && \
    chown -R appuser:appuser /var/www/html && \
    chmod -R 755 /var/www/html
USER appuser
EXPOSE 80
