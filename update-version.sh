#!/bin/bash
# Setzt Cache-Busting-Version für CSS/JS vor dem Deploy
# Verhindert, dass veraltete Styles beim ersten Laden angezeigt werden

VERSION=$(date +%s)
echo "Setting cache-busting version: $VERSION"

for file in index.html impressum.html datenschutz.html; do
    if [ -f "$file" ]; then
        if [[ "$OSTYPE" == "darwin"* ]]; then
            sed -i '' "s/\(?v=\)[0-9]*/\1$VERSION/g" "$file"
        else
            sed -i "s/\(?v=\)[0-9]*/\1$VERSION/g" "$file"
        fi
        echo "  Updated $file"
    fi
done
