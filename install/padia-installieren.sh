#!/bin/bash
# Installiert Padia in einen Obsidian-Vault (macOS und Linux).
# Installs Padia into an Obsidian vault (macOS and Linux).
#
#   bash padia-installieren.sh ["/Pfad/zum/Vault"]
#
# Das Skript kopiert nur die drei Plugin-Dateien. Einstellungen (data.json) bleiben erhalten.
# The script only copies the three plugin files. Settings (data.json) are kept.
#
# macOS liefert bash 3.2 mit, deshalb verzichtet das Skript auf neuere Funktionen.

PLUGIN_ID="padia"
FILES="main.js manifest.json styles.css"
SOURCE="$(cd "$(dirname "$0")" && pwd)/$PLUGIN_ID"

case "${LC_ALL:-${LC_MESSAGES:-$LANG}}" in
	de*) GERMAN=1 ;;
	*) GERMAN=0 ;;
esac
# text "Deutsch" "English"
text() { if [ "$GERMAN" = 1 ]; then printf '%s' "$1"; else printf '%s' "$2"; fi; }
fail() { printf '✗ %s\n' "$1" >&2; exit 1; }

# Obsidian merkt sich die geöffneten Vaults in obsidian.json.
find_vaults() {
	for config in \
		"$HOME/Library/Application Support/obsidian/obsidian.json" \
		"${XDG_CONFIG_HOME:-$HOME/.config}/obsidian/obsidian.json" \
		"$HOME/.var/app/md.obsidian.Obsidian/config/obsidian/obsidian.json" \
		"$HOME/snap/obsidian/current/.config/obsidian/obsidian.json"; do
		[ -f "$config" ] || continue
		grep -oE '"path":[[:space:]]*"([^"\\]|\\.)*"' "$config" |
			sed -E 's/^"path":[[:space:]]*"//; s/"$//; s/\\(["\\\/])/\1/g'
	done
}

printf '\nPadia\n\n'
for file in $FILES; do
	[ -f "$SOURCE/$file" ] || fail "$(text "Datei fehlt" "Missing file"): $SOURCE/$file"
done

VAULT="$1"
if [ -z "$VAULT" ]; then
	VAULTS=()
	while IFS= read -r path; do
		[ -d "$path" ] && VAULTS+=("$path")
	done <<EOF
$(find_vaults | sort -u)
EOF
	if [ "${#VAULTS[@]}" -gt 0 ]; then
		text "Gefundene Vaults:" "Vaults found:"
		echo
		number=1
		for path in "${VAULTS[@]}"; do
			printf '  %d) %s\n' "$number" "$path"
			number=$((number + 1))
		done
		printf '  0) %s\n\n' "$(text "anderer Ordner" "another folder")"
		read -r -p "$(text "Nummer" "Number") [1]: " choice || exit 1
		choice="${choice:-1}"
		case "$choice" in
			*[!0-9]*) fail "$(text "Ungültige Nummer" "Invalid number"): $choice" ;;
		esac
		[ "$choice" -le "${#VAULTS[@]}" ] || fail "$(text "Ungültige Nummer" "Invalid number"): $choice"
		[ "$choice" -gt 0 ] && VAULT="${VAULTS[$((choice - 1))]}"
	fi
fi
if [ -z "$VAULT" ]; then
	text "Vault-Ordner in dieses Fenster ziehen oder Pfad eingeben, dann Enter:" \
		"Drag the vault folder into this window or type its path, then press Enter:"
	echo
	# Ohne -r entfernt read die Backslashes, die macOS beim Hineinziehen vor Leerzeichen setzt.
	# shellcheck disable=SC2162
	read VAULT || exit 1
	# Linux-Terminals setzen den Pfad stattdessen in Anführungszeichen.
	VAULT="$(printf '%s' "$VAULT" | sed -E "s/^'(.*)'\$/\\1/; s/^\"(.*)\"\$/\\1/")"
	case "$VAULT" in
		"~"/*) VAULT="$HOME/${VAULT#"~/"}" ;;
	esac
fi

[ -d "$VAULT" ] || fail "$(text "Ordner nicht gefunden" "Folder not found"): $VAULT"
[ -d "$VAULT/.obsidian" ] ||
	fail "$(text "Kein Vault, der Ordner .obsidian fehlt. Öffnen Sie den Vault zuerst in Obsidian" \
		"Not a vault, the .obsidian folder is missing. Open the vault in Obsidian first"): $VAULT"

TARGET="$VAULT/.obsidian/plugins/$PLUGIN_ID"
mkdir -p "$TARGET" || fail "$(text "Ordner kann nicht angelegt werden" "Cannot create folder"): $TARGET"
for file in $FILES; do
	cp "$SOURCE/$file" "$TARGET/$file" || fail "$(text "Kopieren fehlgeschlagen" "Copying failed"): $file"
done

VERSION="$(sed -nE 's/.*"version":[[:space:]]*"([^"]*)".*/\1/p' "$TARGET/manifest.json")"
printf '\n✓ Padia %s: %s\n\n' "$VERSION" "$TARGET"
if [ -d "$VAULT/.obsidian/plugins/obsidian-padia" ]; then
	text "Hinweis: Die alte Version „Obsidian-padia“ ist noch da. Löschen Sie den Ordner obsidian-padia." \
		"Note: The old version \"Obsidian-padia\" is still there. Delete the folder obsidian-padia."
	printf '\n\n'
fi
text "Nächster Schritt: Starten Sie Obsidian neu und schalten Sie Padia ein" "Next step: Restart Obsidian and turn on Padia"
echo
text "(Einstellungen → Externe Erweiterungen)." "(Settings → Community plugins)."
printf '\n\n'
