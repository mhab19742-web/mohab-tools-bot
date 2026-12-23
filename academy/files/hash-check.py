# تجزئة باسورد صح: PBKDF2-SHA256 + salt عشوائي + مقارنة بوقت ثابت.
# في الإنتاج استخدم argon2id أو bcrypt من مكتبة معتمدة.
import hashlib, hmac, os, base64

ITER = 600_000

def hash_password(pw: str) -> str:
    salt = os.urandom(16)
    h = hashlib.pbkdf2_hmac("sha256", pw.encode(), salt, ITER)
    return "pbkdf2$%d$%s$%s" % (ITER, base64.b64encode(salt).decode(), base64.b64encode(h).decode())

def verify(pw: str, stored: str) -> bool:
    try:
        _, it, salt_b64, hash_b64 = stored.split("$")
        salt = base64.b64decode(salt_b64)
        h = hashlib.pbkdf2_hmac("sha256", pw.encode(), salt, int(it))
        return hmac.compare_digest(h, base64.b64decode(hash_b64))
    except Exception:
        return False

if __name__ == "__main__":
    s = hash_password("كلمة-سر-قوية")
    print("stored:", s[:24] + "...")
    print("صح :", verify("كلمة-سر-قوية", s))
    print("غلط:", verify("كلمة-تانية", s))
