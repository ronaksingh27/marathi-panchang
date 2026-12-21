#!/usr/bin/env bash
# Builds Swiss Ephemeris (JNI) and the generator, then writes data/*.json.
# Needs: JDK 17+, a C compiler. Engine source: $ENGINE (default ../JyotishCalc).
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
ENGINE="${ENGINE:-$ROOT/../JyotishCalc}"
OUT="$ROOT/generator/build"; mkdir -p "$OUT"
KOTLINC="${KOTLINC:-kotlinc}"
if ! command -v "$KOTLINC" >/dev/null; then
  [ -x "$OUT/kotlinc/bin/kotlinc" ] || { curl -sSL -o "$OUT/kc.zip" https://github.com/JetBrains/kotlin/releases/download/v2.1.21/kotlin-compiler-2.1.21.zip && unzip -qo "$OUT/kc.zip" -d "$OUT"; }
  KOTLINC="$OUT/kotlinc/bin/kotlinc"
fi
JH="$(dirname "$(dirname "$(readlink -f "$(command -v javac)")")")"
if [ ! -f "$OUT/libswe.so" ] || [ "$ENGINE/native/swe_jni.c" -nt "$OUT/libswe.so" ]; then
  cc -O2 -w -shared -fPIC -I"$JH/include" -I"$JH/include/linux" -I"$ENGINE/native" \
     "$ENGINE/native/swe_jni.c" "$ENGINE"/native/swisseph/{swedate,swehouse,swejpl,swemmoon,swemplan,sweph,swephlib,swecl,swehel}.c \
     -o "$OUT/libswe.so" -lm
fi
"$KOTLINC" "$ENGINE/engine/src/main/kotlin" "$ROOT/generator/src" -include-runtime -d "$OUT/gen.jar" 2>&1 | grep -v "^warning" || true
java -Djava.library.path="$OUT" -cp "$OUT/gen.jar" panchang.MainKt "$ROOT" "$ENGINE/app/src/main/assets/ephe"
