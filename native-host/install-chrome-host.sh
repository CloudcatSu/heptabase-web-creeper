#!/bin/bash
# Installs the Heptabase Web Creeper native messaging host for Google Chrome (macOS).
# Usage: ./install-chrome-host.sh [extension-id]
set -euo pipefail

HOST_NAME="com.firewatersmithy.heptabase_creeper"
DEFAULT_EXT_ID="gipnkngdjjhddpkddbifbbppaiidoane"
EXT_ID="${1:-$DEFAULT_EXT_ID}"

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
HOST_JS="$SCRIPT_DIR/heptabase_creeper_host.js"

NODE_BIN="$(command -v node || true)"
if [ -z "$NODE_BIN" ]; then
	echo "Error: node not found. Please install Node.js first." >&2
	exit 1
fi

INSTALL_DIR="$HOME/Library/Application Support/HeptabaseWebCreeper"
mkdir -p "$INSTALL_DIR"
cp "$HOST_JS" "$INSTALL_DIR/heptabase_creeper_host.js"

# Chrome launches the host without a login shell, so hardcode the node path.
WRAPPER="$INSTALL_DIR/heptabase_creeper_host.sh"
cat > "$WRAPPER" <<EOF
#!/bin/bash
exec "$NODE_BIN" "$INSTALL_DIR/heptabase_creeper_host.js"
EOF
chmod +x "$WRAPPER"

MANIFEST_DIR="$HOME/Library/Application Support/Google/Chrome/NativeMessagingHosts"
mkdir -p "$MANIFEST_DIR"
cat > "$MANIFEST_DIR/$HOST_NAME.json" <<EOF
{
	"name": "$HOST_NAME",
	"description": "Heptabase Web Creeper native messaging host",
	"path": "$WRAPPER",
	"type": "stdio",
	"allowed_origins": ["chrome-extension://$EXT_ID/"]
}
EOF

echo "Installed native messaging host:"
echo "  host:     $WRAPPER"
echo "  manifest: $MANIFEST_DIR/$HOST_NAME.json"
echo "  allowed extension: $EXT_ID"
echo "Restart Chrome for the change to take effect."
