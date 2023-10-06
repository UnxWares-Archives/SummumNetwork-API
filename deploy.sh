#!/bin/bash

if [ $# -eq 0 ]; then
  echo "Building all apps"

  APPS=$(ls apps)

  for APP in $APPS; do
    pwd
    ./deploy.sh "$APP" &
  done
  wait

else
  echo "Building $1 app"

  pnpm build "$1"
  cp ./package.json ./dist/apps/"$1"

  cp ./apps/"$1"/prisma/schema.prisma ./dist/apps/"$1"/
  cp -r ./apps/"$1"/prisma/migrations ./dist/apps/"$1"/migrations

  EXAMPLES=$(find apps/"$1" -type f -name "*.example")
  for EXAMPLE in $EXAMPLES; do
    cp "$EXAMPLE" ./apps/"$1"/
  done
fi