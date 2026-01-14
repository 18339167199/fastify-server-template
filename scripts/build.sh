#!/bin/bash
set -Eeuo pipefail

build_version=$(cat ./version)

rm -rf build && mkdir build

npx lerna run build

cp -r packages/server/dist build/src
cp packages/server/package.json .npmrc build

cp -r packages/web/dist build/public

cp scripts/push.sh build
cp scripts/push-prod.sh build
cp -r docker/* build
cp version build

# 使用 javascript-obfuscator 对服务端代码进行扰码
OBFUSCATED_DIR="build/.obfuscated-src"
rm -rf "$OBFUSCATED_DIR"
if ! npx --yes javascript-obfuscator build/src \
    --output "$OBFUSCATED_DIR" \
    --compact true \
    --control-flow-flattening true \
    --self-defending true \
    --rename-globals false \
    --seed 0; then
    echo "JavaScript 扰码失败，请检查上面的错误信息。" >&2
    exit 1
fi

if [ -d build/src ]; then
    if ! rm -rf build/src; then
    echo "删除 build/src 目录失败，请确认没有进程占用该目录。" >&2
    exit 1
    fi
    if [ -d build/src ]; then
    echo "删除 build/src 目录失败，目录仍然存在。" >&2
    exit 1
    fi
fi

if ! mv "$OBFUSCATED_DIR" build/src; then
    echo "替换 build/src 目录失败，请检查文件占用情况并重试。" >&2
    exit 1
fi

# 把 coolkit-api/dist 下的内容平移到 coolkit-api
if [ -d "build/src/lib/coolkit-api/dist" ]; then
    mv build/src/lib/coolkit-api/dist/* build/src/lib/coolkit-api/
    rmdir build/src/lib/coolkit-api/dist || true
fi

# 把 coolkit-ws/dist 下的内容平移到 coolkit-ws
if [ -d "build/src/lib/coolkit-ws/dist" ]; then
    mv build/src/lib/coolkit-ws/dist/* build/src/lib/coolkit-ws/
    rmdir build/src/lib/coolkit-ws/dist || true
fi

cat << EOF > ./build/buildinfo
Build Version: $build_version
Build Date: $(date '+%F %T')
EOF
