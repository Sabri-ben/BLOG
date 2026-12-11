#!/bin/sh

set -e

echo "Migration de la base de donnees..."
node scripts/migrate.mjs

echo "Demarrage de MonBlog..."
exec node server.js
