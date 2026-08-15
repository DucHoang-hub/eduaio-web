#!/bin/sh

BUILD_DIR="/usr/share/nginx/html/loyalty-inside/assets"

echo "VITE_BASE_API: ${VITE_BASE_API}"
echo "VITE_BASE_PATH: ${VITE_BASE_PATH}"

sed -i "s|__BASE_PATH__|${VITE_BASE_PATH}|g" /usr/share/nginx/html/loyalty-inside/index.html

if [ -d "$BUILD_DIR" ]; then
    for file in $BUILD_DIR/*; do
        if [ -f "$file" ]; then
            sed -i'' "s|__VITE_BASE_API__|${VITE_BASE_API}|g" "$file"
            sed -i'' "s|__BASE_PATH__|${VITE_BASE_PATH}|g" "$file"
        fi
    done
else
    echo "Thư mục $BUILD_DIR không tồn tại"
fi

nginx -g "daemon off;"
