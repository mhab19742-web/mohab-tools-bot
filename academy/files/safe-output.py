# مثال تعليمي: الاستعلام الصح + ترميز المخرجات الصح.
# شغّله على قاعدة بيانات تجريبية عندك (مش على بيانات ناس).
import sqlite3, html

con = sqlite3.connect(":memory:")
con.execute("CREATE TABLE users (name TEXT, bio TEXT)")
con.execute("INSERT INTO users VALUES (?, ?)", ("مهاب", "<b>أهلاً</b>"))

def find_user(name):
    # Prepared statement: المدخل بيتعامل كبيانات، مش كأمر SQL
    cur = con.execute("SELECT name, bio FROM users WHERE name = ?", (name,))
    return cur.fetchone()

u = find_user("مهاب")
print("في HTML:", html.escape(u[1]))       # ترميز حسب السياق (HTML)
print("في JS:  ", u[1].replace("\\", "\\\\").replace("'", "\\'"))
print("في URL: ", __import__("urllib.parse").parse.quote(u[1]))
