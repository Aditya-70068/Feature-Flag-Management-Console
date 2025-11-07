#!/bin/sh
# Wait for a service to be ready

TIMEOUT=${TIMEOUT:-30}
HOST=${1}
PORT=${2}

echo "Waiting for $HOST:$PORT to be ready..."

for i in $(seq 1 $TIMEOUT); do
  nc -z $HOST $PORT > /dev/null 2>&1
  if [ $? -eq 0 ]; then
    echo "$HOST:$PORT is ready!"
    exit 0
  fi
  echo "Waiting for $HOST:$PORT... ($i/$TIMEOUT)"
  sleep 1
done

echo "Timeout waiting for $HOST:$PORT"
exit 1

