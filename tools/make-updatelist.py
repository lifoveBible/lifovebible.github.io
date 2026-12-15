# data/*.lfa의 MD5로 data/updatelist.txt를 만든다. lfa를 고치거나 새로 올릴 때마다 push 전에 실행한다:
#   python tools/make-updatelist.py
# 앱(7.7.0~)은 기기의 <코드>.lfa MD5가 이 목록과 다르면 업데이트 대상으로 본다.
# 해시를 다시 만들지 않고 올리면 사용자가 받아도 계속 다르게 보여 업데이트가 반복해서 뜬다.
# 줄바꿈은 CRLF. 형식: 파일 이름(.lfa 뺀 것, 대소문자 그대로),MD5(소문자 16진수)
#
# 같이 data/biblelist.txt 각 줄의 여섯째 칸에 파일 크기(바이트)를 적는다(2026-12-15, 앱 8.0.0의 데이터 받기 화면이
# 받기 전에 크기를 보인다). 꼴: 코드,주소,이름,언어,종류,크기. 종류(다섯째 칸, 주석이면 commentary)가 없는 줄은
# 빈 칸을 넣는다. 앱(7.8.x)은 다섯째 칸까지, 옛 앱과 웹은 넷째 칸까지만 읽어 여섯째 칸이 있어도 그대로 동작한다.
# 주소의 파일(data/<이름>.lfa)이 저장소에 없으면 크기 칸을 비운다. 첫 줄(수)·빈 줄·빈 줄 뒤의 숨긴 역본·줄바꿈(LF)은 그대로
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

# --- biblelist.txt 크기 칸 ---
bl = os.path.join(data, "biblelist.txt")
with open(bl, "rb") as f:
    raw = f.read().decode("utf-8")
nl = "\r\n" if "\r\n" in raw else "\n"
out_lines = []
sized = 0
for i, line in enumerate(raw.split(nl)):
    f = line.split(",")
    if i == 0 or len(f) < 2 or "/data/" not in f[1]:
        out_lines.append(line)
        continue
    f = f + [""] * (6 - len(f)) if len(f) < 6 else f
    path = os.path.join(data, f[1].split("/data/", 1)[1])
    f[5] = str(os.path.getsize(path)) if os.path.isfile(path) else ""
    if f[5]:
        sized += 1
    out_lines.append(",".join(f[:6]))
with open(bl, "w", encoding="utf-8", newline="") as out:
    out.write(nl.join(out_lines))
print("biblelist sizes: %d" % sized)
