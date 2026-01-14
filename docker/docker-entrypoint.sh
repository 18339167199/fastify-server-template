#!/usr/bin/env bashio

# 设置 bashio 日志级别为 info，确保所有日志都能显示
export __BASHIO_LOG_LEVEL=5

bashio::log.info "os info: "
OS=$(bashio::os)
bashio::log.info "$OS"
BOARD=$(echo "$OS" | jq -r '.board')
bashio::log.info "Current Board: $BOARD"

bashio::log.info "Node version: $(node --version)"
bashio::log.info "Npm version: $(npm --version)"
bashio::log.info "Current Add-on version is $(bashio::addon.version)"

# Check whether it is launched in an iHost environment
IN_IHOST=1
if [ "$BOARD" != "ihost" ]; then
    IN_IHOST=0
    bashio::log.info "We are not in iHost environment, current board: $BOARD"
fi

# Check if MQTT service is available
if ! bashio::services.available "mqtt"; then
    bashio::log.warning "MQTT service not found!"
    bashio::log.info "Installing Mosquitto Addon..."
    if ! bashio::addon.install "core_mosquitto"; then 
        bashio::log.fatal "Mosquitto Addon fail"
    fi
    bashio::log.info "Mosquitto Addon install success"
    # sleep 20
    bashio::addons.reload
    bashio::log.info "Mosquitto Addon start..."
fi

STATE=$(bashio::addon.state "core_mosquitto")

if [[ $STATE != "started" ]]; then
    bashio::log.warning "Mosquitto not running, current state: $(bashio::addon.state "core_mosquitto")"
    bashio::addon.start "core_mosquitto"
    bashio::addons.reload
    sleep 20
fi

MQTT_HOST=$(bashio::services mqtt "host")
MQTT_PORT=$(bashio::services mqtt "port")
MQTT_USERNAME=$(bashio::services mqtt "username")
MQTT_PASSWORD=$(bashio::services mqtt "password")

bashio::log.info "In iHost: ${IN_IHOST}"
bashio::log.info "Host: ${MQTT_HOST}"
bashio::log.info "Port: ${MQTT_PORT}"
bashio::log.info "Username: ${MQTT_USERNAME}"
bashio::log.info "SSL: $(bashio::services 'mqtt' 'ssl')"

bashio::log.info "$(bashio::addon.version)"


if bashio::var.true "$(bashio::services 'mqtt' 'ssl')"; then
    export MQTT_SERVER="mqtts://$MQTT_HOST:$MQTT_PORT"
else
    export MQTT_SERVER="mqtt://$MQTT_HOST:$MQTT_PORT"
fi

export ADD_ON_VERSION=$(bashio::addon.version)
export MQTT_USERNAME MQTT_PASSWORD
export IN_IHOST

bashio::log.info "Starting application..."

exec "$@"