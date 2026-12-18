from pathlib import Path

path = Path("android/app/src/main/AndroidManifest.xml")
xml = path.read_text(encoding="utf-8")

perms = [
    '<uses-permission android:name="android.permission.BLUETOOTH" android:maxSdkVersion="30" />',
    '<uses-permission android:name="android.permission.BLUETOOTH_ADMIN" android:maxSdkVersion="30" />',
    '<uses-permission android:name="android.permission.BLUETOOTH_CONNECT" />',
    '<uses-permission android:name="android.permission.BLUETOOTH_SCAN" android:usesPermissionFlags="neverForLocation" />',
]
missing = [p for p in perms if p not in xml]
if missing:
    xml = xml.replace("<application", "\n    ".join(missing) + "\n\n    <application", 1)

if 'android:name="ru.a402d.rawbtprinter"' not in xml:
    queries = '<queries>\n        <package android:name="ru.a402d.rawbtprinter" />\n    </queries>\n\n    '
    xml = xml.replace("<application", queries + "<application", 1)

path.write_text(xml, encoding="utf-8")
print("Updated AndroidManifest.xml successfully.")
