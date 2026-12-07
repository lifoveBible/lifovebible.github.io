# data/*.lfa의 MD5로 data/updatelist.txt를 만든다. lfa를 고치거나 새로 올릴 때마다 push 전에 실행한다:
#   python tools/make-updatelist.py
# 앱(7.7.0~)은 기기의 <코드>.lfa MD5가 이 목록과 다르면 업데이트 대상으로 본다.
# 해시를 다시 만들지 않고 올리면 사용자가 받아도 계속 다르게 보여 업데이트가 반복해서 뜬다.
# 줄바꿈은 biblelist.txt와 같은 CRLF. 형식: 파일 이름(.lfa 뺀 것, 대소문자 그대로),MD5(소문자 16진수)
import hashlib, os, sys

root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
data = os.path.join(root, "data")
lines = []
for name in sorted(os.listdir(data)):
    if not name.lower().endswith(".lfa"):
        continue
    h = hashlib.md5()
    with open(os.path.join(data, name), "rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""):
            h.update(chunk)
    lines.append("%s,%s" % (name[:-4], h.hexdigest()))

with open(os.path.join(data, "updatelist.txt"), "w", encoding="utf-8", newline="") as out:
    out.write("\r\n".join(lines) + "\r\n")
print("%d entries" % len(lines))
