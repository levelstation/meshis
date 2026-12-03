"""Prepare MeshCore v1.19.0 plus the owned Meshis/LU-Alert overlay. Compile only."""
from pathlib import Path
import subprocess,shutil,hashlib,json
ROOT=Path(__file__).resolve().parents[1];upstream=ROOT/'upstream'
PIN='a2921870ce519bc05db29e1a8aa6d717ba19624c'
if not upstream.exists():
 subprocess.run(['git','clone','https://github.com/meshcore-dev/MeshCore.git',str(upstream)],check=True)
 subprocess.run(['git','-C',str(upstream),'checkout','--detach',PIN],check=True)
assert subprocess.check_output(['git','-C',str(upstream),'rev-parse','HEAD'],text=True).strip()==PIN,'Different checkout: preserve it and prepare a separate pinned source folder.'
def git_apply(*args):return subprocess.run(['git','-C',str(upstream),'apply',*args],capture_output=True,text=True)
heltec=ROOT/'patches/heltec-v119.patch'
if git_apply('--reverse','--check',str(heltec)).returncode==0:
 subprocess.run(['git','-C',str(upstream),'apply','--reverse',str(heltec)],check=True)
patch=ROOT/'patches/meshis-v119.patch'
if git_apply('--check',str(patch)).returncode==0:
 subprocess.run(['git','-C',str(upstream),'apply',str(patch)],check=True)
else:
 result=git_apply('--reverse','--check',str(patch))
 assert result.returncode==0,'Owned v1.19 overlay conflicts with local edits; no reset performed: '+result.stderr
for folder in ['firmware/core','firmware/ui']:
 for source in (ROOT/folder).glob('*.h'):
  target=upstream/'src/helpers/ui/companion-new'/source.name
  if target.exists() and target.read_bytes()!=source.read_bytes():
   backup=ROOT/'build/source-backups'/hashlib.sha256(target.read_bytes()).hexdigest()/target.relative_to(upstream);backup.parent.mkdir(parents=True,exist_ok=True);shutil.copy2(target,backup)
  shutil.copy2(source,target)
for source in (ROOT/'firmware/display').glob('*'):
 if source.suffix in ['.h','.cpp']:shutil.copy2(source,upstream/'src/helpers/ui'/source.name)
config='[env:meshis2_wio_l1_pro]\nextends = env:WioTrackerL1_companion_radio_ble\nextra_scripts = ${nrf52_base.extra_scripts}\n  pre:../tools/protect_storage.py\nbuild_flags = ${env:WioTrackerL1_companion_radio_ble.build_flags}\n  -D LORA_CR=8\n  -D BRAND_CLASSIC_UI=1\n  -D LU_ALERT_PRESERVE_STORAGE=1\n  -D MESHIS_V2=1\n  -D MESHIS_MESHCORE_119=1\n  -I examples/companion_radio\n  -D MESHIS_LIVE_RADIO=1\n  "-ffile-prefix-map=@BUILD_HOME@=/build-user"\n  "-fdebug-prefix-map=@BUILD_HOME@=/build-user"\n  -D MESHIS_BOARD=1\n  -D MESHIS_DEFAULT_PET=0\n  -D FIRMWARE_VERSION=\'"v0.2.0-alpha-rc9"\'\n  -D FIRMWARE_BUILD_DATE=\'"3 Dec 2026"\'\n'
config=config.replace('@BUILD_HOME@',str(Path.home()))
target=upstream/'platformio.local.ini'
if target.exists() and target.read_text()!=config:
 backup=ROOT/'build/source-backups'/hashlib.sha256(target.read_bytes()).hexdigest()/'platformio.local.ini';backup.parent.mkdir(parents=True,exist_ok=True);shutil.copy2(target,backup)
target.write_text(config)
print('PASS: MeshCore v1.19.0 application sources prepared; no device access or upload.')
