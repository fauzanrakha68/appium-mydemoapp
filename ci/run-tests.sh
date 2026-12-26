#!/bin/bash
set -e

adb install "$(ls apk/*.apk | head -n 1)"

appium > appium.log 2>&1 &

# tunggu server Appium siap
for i in $(seq 1 30); do
  curl -s http://127.0.0.1:4723/status > /dev/null && break
  sleep 2
done

mkdir -p screenshots
npm test