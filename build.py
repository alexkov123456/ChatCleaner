"""From the repository root run python build.py with Node.js 20+ available."""
import json, subprocess, zipfile
from pathlib import Path
src = Path("extension")
manifest = json.loads((src/"manifest.json").read_text(encoding="utf-8"))
assert manifest["manifest_version"] == 3
assert set(manifest["permissions"]) == {"activeTab", "scripting"}
assert not manifest.get("host_permissions")
assert 'id="files" type="checkbox" checked' not in (src/"panel.js").read_text(encoding="utf-8")
files = set(manifest["icons"].values()) | {"manifest.json", "panel.js", "worker.js"}
for locale in ('en','ru'):
    name = f'_locales/{locale}/messages.json'
    messages = json.loads((src/name).read_text(encoding='utf-8'))
    assert all(messages[key]['message'] for key in ('description','openPanel','closePanel','refreshTab'))
    files.add(name)
for f in src.glob("*.js"):
    subprocess.run(["node", "--check", str(f)], check=True)
for t in sorted(Path("tests").glob("*.cjs")):
    subprocess.run(["node", str(t)], check=True)
Path("dist").mkdir(exist_ok=True)
target = Path("dist") / ("ChatCleaner-"+manifest["version"]+"-Edge.zip")
with zipfile.ZipFile(target,"w",zipfile.ZIP_DEFLATED) as z:
    for name in sorted(files):
        z.write(src/name, name)
print(target)
