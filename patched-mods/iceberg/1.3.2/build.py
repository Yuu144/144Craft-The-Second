# Usage: python build.py  -> writes patched.jar from original.jar
# Drops stale "azurelib.*" mixins (target classes gone in AzureLib 3.1.11).
import zipfile,re
src,dst='original.jar','patched.jar'
with zipfile.ZipFile(src) as zi, zipfile.ZipFile(dst,'w',zipfile.ZIP_DEFLATED) as zo:
    for i in zi.infolist():
        d=zi.read(i.filename)
        if i.filename=='iceberg.mixins.json':
            s=d.decode(); s2=re.sub(r'\s*"azurelib\.\w+",?','',s); assert s!=s2; d=s2.encode()
        zo.writestr(i,d)
