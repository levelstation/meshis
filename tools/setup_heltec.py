"""Prepare Heltec V4.3 OLED preview compile targets, no device access."""
from pathlib import Path
import subprocess,shutil
root=Path(__file__).resolve().parents[1];u=root/'upstream'
subprocess.run(['python3',str(root/'tools/setup_firmware.py')],check=True)
patch=root/'patches/heltec-v119.patch'
result=subprocess.run(['git','-C',str(u),'apply','--check',str(patch)],capture_output=True,text=True)
assert result.returncode==0,'Heltec overlay conflict; no reset performed: '+result.stderr
subprocess.run(['git','-C',str(u),'apply',str(patch)],check=True)
config=(root/'firmware/targets/heltec.ini').read_text().replace('@BUILD_HOME@',str(Path.home()))
with (u/'platformio.local.ini').open('a') as f:f.write('\n'+config)
print('Prepared Heltec R2/R8 OLED preview compile targets. Hardware remains UNTESTED; no upload.')
