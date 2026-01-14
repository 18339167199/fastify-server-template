#!/bin/bash

# 定义支持的架构列表
SUPPORTED_ARCHITECTURES=("linux/arm/v7" "linux/amd64" "linux/aarch64")
ARCH_MAPPING=(
    "linux/arm/v7:armv7"
    "linux/amd64:amd64" 
    "linux/aarch64:aarch64"
)

# 镜像配置
BASE_IMAGE_NAME="ghcr.io/suikasan/ha-smart-home-addon"
VERSION_FILE="./version"
ENV="dev"

# 颜色输出
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# 打印带颜色的消息
print_message() {
    local color="$1"
    local message="$2"
    echo -e "${color}${message}${NC}"
}

# 读取版本号
get_version() {
    if [[ -f "$VERSION_FILE" ]]; then
        local version
        version=$(cat "$VERSION_FILE" | tr -d '\n\r' | xargs)
        if [[ -n "$version" ]]; then
            echo "$version"
        else
            print_message "$RED" "版本文件 $VERSION_FILE 为空"
            exit 1
        fi
    else
        print_message "$RED" "版本文件 $VERSION_FILE 不存在"
        exit 1
    fi
}

# 获取架构对应的构建参数
get_build_arg() {
    local platform="$1"
    local mapping
    for mapping in "${ARCH_MAPPING[@]}"; do
        if [[ "$mapping" == "$platform":* ]]; then
            echo "${mapping#*:}"
            return
        fi
    done
}

# 获取架构对应的镜像名称
get_image_name() {
    local arch="$1"
    echo "${BASE_IMAGE_NAME}-${arch}"
}

# 显示支持的架构列表
show_architectures() {
    print_message "$BLUE" "支持的架构列表："
    local i
    for i in "${!SUPPORTED_ARCHITECTURES[@]}"; do
        echo "  $((i+1)). ${SUPPORTED_ARCHITECTURES[$i]}"
    done
}

# 选择架构 - 修复版本，直接返回选择的架构数组
select_architectures() {
    local selected_archs=()
    local choices choice
    
    echo
    print_message "$YELLOW" "请选择要构建的架构 (多选请用空格分隔，如: 1 2 3):"
    show_architectures
    echo -n "请输入选择: "
    read -r choices
    
    # 解析用户选择
    for choice in $choices; do
        if [[ "$choice" =~ ^[0-9]+$ ]] && [ "$choice" -ge 1 ] && [ "$choice" -le ${#SUPPORTED_ARCHITECTURES[@]} ]; then
            selected_archs+=("${SUPPORTED_ARCHITECTURES[$((choice-1))]}")
        else
            print_message "$RED" "无效选择: $choice" >&2
            return 1
        fi
    done
    
    if [ ${#selected_archs[@]} -eq 0 ]; then
        print_message "$RED" "没有选择任何架构！" >&2
        return 1
    fi
    
    # 将结果存储到全局数组变量中
    SELECTED_ARCHS=("${selected_archs[@]}")
    return 0
}

# 构建单个架构镜像
build_single_arch() {
    local platform="$1"
    local version="$2"
    local build_arg image_name
    
    build_arg=$(get_build_arg "$platform")
    image_name=$(get_image_name "$build_arg")
    
    print_message "$BLUE" "正在构建 $platform 架构..."
    print_message "$YELLOW" "构建参数: TARGETARCH=$build_arg"
    print_message "$YELLOW" "构建参数: ENV=$ENV"
    print_message "$YELLOW" "镜像名称: $image_name"
    print_message "$YELLOW" "版本标签: latest, $version"
    
    # 构建并推送两个标签
    if docker buildx build \
        --platform "$platform" \
        --build-arg "TARGETARCH=$build_arg" \
        --build-arg "ENV=$ENV" \
        --tag "$image_name:latest" \
        --tag "$image_name:$version" \
        --push \
        .; then
        print_message "$GREEN" "✓ $platform 构建成功"
        print_message "$GREEN" "  推送标签: $image_name:latest"
        print_message "$GREEN" "  推送标签: $image_name:$version"
        return 0
    else
        print_message "$RED" "✗ $platform 构建失败"
        return 1
    fi
}

# 构建所有架构镜像
build_all_architectures() {
    local architectures=("$@")
    local version arch success_count total_count
    
    version=$(get_version)
    success_count=0
    total_count=${#architectures[@]}
    
    print_message "$BLUE" "开始构建所有选定的架构..."
    print_message "$YELLOW" "版本号: $version"
    echo
    
    for arch in "${architectures[@]}"; do
        if build_single_arch "$arch" "$version"; then
            ((success_count++))
        fi
        echo
    done
    
    print_message "$BLUE" "构建完成: $success_count/$total_count 成功"
    
    if [ "$success_count" -eq "$total_count" ]; then
        print_message "$GREEN" "所有架构构建成功！"
        
        # 显示构建的镜像列表
        print_message "$BLUE" "构建的镜像列表："
        for arch in "${architectures[@]}"; do
            local build_arg image_name
            build_arg=$(get_build_arg "$arch")
            image_name=$(get_image_name "$build_arg")
            echo "  • $image_name:latest"
            echo "  • $image_name:$version"
        done
    else
        print_message "$YELLOW" "部分架构构建失败，请检查日志"
        return 1
    fi
}

# 主函数
main() {
    local mode_choice version
    
    print_message "$BLUE" "=== Docker 多架构构建脚本 ==="
    
    # 检查版本文件
    version=$(get_version)
    print_message "$GREEN" "读取到版本号: $version"
    
    # 检查buildx是否可用
    if ! docker buildx version >/dev/null 2>&1; then
        print_message "$RED" "错误: docker buildx 不可用，请先安装并启用 buildx"
        exit 1
    fi
    
    # 创建并使用buildx构建器
    print_message "$YELLOW" "设置 buildx 构建器..."
    docker buildx create --name multi-arch-builder --use 2>/dev/null || docker buildx use multi-arch-builder
    
    echo
    print_message "$YELLOW" "请选择构建模式："
    echo "1. 构建所有支持的架构"
    echo "2. 选择特定架构构建"
    echo -n "请输入选择 (1-2): "
    read -r mode_choice
    
    case "$mode_choice" in
        1)
            print_message "$GREEN" "选择: 构建所有架构"
            build_all_architectures "${SUPPORTED_ARCHITECTURES[@]}"
            ;;
        2)
            print_message "$GREEN" "选择: 选择特定架构构建"
            if select_architectures; then
                if [ ${#SELECTED_ARCHS[@]} -gt 0 ]; then
                    print_message "$BLUE" "已选择架构: ${SELECTED_ARCHS[*]}"
                    build_all_architectures "${SELECTED_ARCHS[@]}"
                fi
            else
                print_message "$RED" "架构选择失败"
                exit 1
            fi
            ;;
        *)
            print_message "$RED" "无效选择！"
            exit 1
            ;;
    esac
    
    print_message "$GREEN" "=== 构建脚本执行完成 ==="
}

# 全局变量用于存储选择的架构
SELECTED_ARCHS=()

# 脚本入口
main "$@"