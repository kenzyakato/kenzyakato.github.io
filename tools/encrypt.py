# 非公開作品の暗号化
# 用法: python3 tools/encrypt.py <密码> portfolio/vault.js private-plain.js
# private-plain.js（window.SITE_PRIVATE = {...}）是明文，不要提交到仓库。
import sys, os, json, base64, hashlib
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
pw, out, *srcs = sys.argv[1:]
code = "\n;\n".join(open(p, encoding="utf-8").read() for p in srcs)
salt, iv, it = os.urandom(16), os.urandom(12), 600000
key = hashlib.pbkdf2_hmac("sha256", pw.encode(), salt, it, 32)
ct = AESGCM(key).encrypt(iv, code.encode(), None)
b = lambda x: base64.b64encode(x).decode()
open(out, "w").write("/* 非公開作品の暗号データ。パスワードなしでは読めません。 */\nwindow.VAULT=" + json.dumps({"v":2,"iter":it,"salt":b(salt),"iv":b(iv),"ct":b(ct)}) + ";\n")
