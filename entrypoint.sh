#!/bin/sh

ENV_FILE="/app/public/env/env-config.js"

echo "Generating runtime environment variables for the browser..."
echo "const __ENV__ = {" > "$ENV_FILE"

env | grep '^NEXT_PUBLIC' | sort | while read -r line; do
  key=$(echo "$line" | cut -d'=' -f1)
  value=$(echo "$line" | cut -d'=' -f2-)
  escaped_value=$(echo "$value" | sed 's/\\/\\\\/g' | sed 's/"/\\"/g')
  echo "  \"$key\": \"$escaped_value\"," >> "$ENV_FILE"
done

echo "};" >> "$ENV_FILE"
echo "if (typeof window !== 'undefined') window.__ENV__ = __ENV__;" >> "$ENV_FILE"
echo "if (typeof self !== 'undefined') self.__ENV__ = __ENV__;" >> "$ENV_FILE"

exec node_modules/.bin/next start
