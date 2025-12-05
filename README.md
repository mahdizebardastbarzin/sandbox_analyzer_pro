
# 🛡️ Sandbox Analyzer Pro

![📸 Preview Screenshot](https://github.com/mahdizebardastbarzin/sandbox_analyzer_pro/blob/main/sandbox_analyzer_pro.jpg)

## 🇺🇸 English Description
A professional, multi-file sandbox analyzer that **simulates and visualizes file behavior safely**. Generates a detailed report of suspicious content, entropy analysis, extracted strings, and behavioral timeline.

## 🇮🇷 توضیح فارسی
یک تحلیل‌گر حرفه‌ای سندباکس با چند فایل که رفتار فایل‌ها را **به صورت ایمن شبیه‌سازی و نمایش می‌دهد**. گزارش مفصل شامل محتوای مشکوک، تحلیل انتروپی، رشته‌های استخراج‌شده و جدول زمانی رفتاری ایجاد می‌کند.

---

# 🚀 Features | قابلیت‌ها

### 🇺🇸 Features
* 🗂️ File upload and **safe static analysis**
* 🔢 **Entropy calculation** and suspicious keyword detection
* 📜 **Extract readable strings** from binaries
* ⏱️ **Behavioral timeline simulation** with severity levels
* 🎨 Graphical visualization of **packet flow** between Client, Gateway, and Server
* 📥 **JSON report generation and download**
* 💻 Multi-platform (Python + Web front-end)

### 🇮🇷 قابلیت‌ها
* 🗂️ آپلود فایل و **آنالیز استاتیک ایمن**
* 🔢 محاسبه **انتروپی** و تشخیص کلمات کلیدی مشکوک
* 📜 استخراج **رشته‌های قابل خواندن** از فایل‌ها
* ⏱️ شبیه‌سازی جدول زمانی رفتاری با سطوح شدت
* 🎨 نمایش گرافیکی **جریان پکت‌ها** بین Client، Gateway و Server
* 📥 تولید و دانلود گزارش **JSON**
* 💻 چندسکویی (پایتون + رابط وب)

---

# 📦 Installation | نصب

### 🇺🇸 English
```bash
pip install sounddevice numpy wavio SpeechRecognition cryptography
```

### 🇮🇷 فارسی
```bash
pip install sounddevice numpy wavio SpeechRecognition cryptography
```

---

# 📁 Project Structure | ساختار پروژه

```
sandbox_analyzer_pro/
│── listener.py
│── index.html
│── style.css
│── script.js
│── ALERT_YYYYMMDD_HHMMSS.enc   (encrypted alerts)
│── ALERT_YYYYMMDD_HHMMSS.txt   (readable alerts)
│── key.txt                     (encryption key)
```

---

# 🛠 Usage | نحوه اجرا

### 🇺🇸 English
1. Edit `DEVICE_ID` in the Python script (1, 12, or 16)
2. Run the server:
```bash
python listener.py
```
3. Open web interface at http://127.0.0.1:8080
4. Upload file and view **analysis report**
5. Download JSON report or open in a new window

### 🇮🇷 فارسی
1. شناسه `DEVICE_ID` را در اسکریپت پایتون تغییر دهید (1، 12 یا 16)
2. سرور را اجرا کنید:
```bash
python listener.py
```
3. مرورگر را باز کرده و به http://127.0.0.1:8080 بروید
4. فایل را آپلود کرده و **گزارش تحلیل** را مشاهده کنید
5. دانلود گزارش JSON یا باز کردن در پنجره جدید

---

# ⚙️ How It Works | سازوکار

## 🔹 File Analysis
### 🇺🇸 English
* Reads file bytes safely
* Calculates SHA256, MD5, file size, entropy
* Extracts readable strings
* Checks for suspicious keywords
* Generates a behavioral timeline simulation

### 🇮🇷 فارسی
* خواندن ایمن بایت‌های فایل
* محاسبه SHA256، MD5، حجم فایل و انتروپی
* استخراج رشته‌های قابل خواندن
* بررسی کلمات کلیدی مشکوک
* ایجاد شبیه‌سازی جدول زمانی رفتاری

## 🔹 Keyword Detection
### 🇺🇸 English
**Trigger words:** CreateProcess, WinExec, System32, Runtime, exec(, eval(, system(, popen, cmd.exe, powershell, base64, http://, https://  
**Language:** English & common scripting terms  
**Sensitivity:** Case-insensitive, partial match

### 🇮🇷 فارسی
**کلمات فعال‌ساز:** CreateProcess, WinExec, System32, Runtime, exec(, eval(, system(, popen, cmd.exe, powershell, base64, http://, https://  
**زبان:** انگلیسی و دستورات رایج اسکریپت‌ها  
**حساسیت:** عدم حساسیت به بزرگی/کوچکی حروف، تطابق جزئی

---

# 📄 Technical Details | جزئیات فنی

```python
# Configuration Parameters | پارامترهای پیکربندی
PORT = 8080
HOST = '127.0.0.1'
DEVICE_ID = 1
BUFFER_DURATION = 10
SUSPICIOUS_KEYWORDS = [b'CreateProcess', b'WinExec', b'System32', b'Runtime', b'exec(', b'eval(', b'system(', b'popen', b'cmd.exe', b'\powershell', b'base64', b'http://', b'https://']
```

---

# ⚠️ Limitations | محدودیت‌ها
### 🇺🇸 English
* Requires Python 3.8+
* Windows only for certain stealth operations
* Dependent on microphone or input file quality
* Internet connection required for online components

### 🇮🇷 فارسی
* نیازمند پایتون 3.8 به بالا
* برخی عملیات مخفی فقط در ویندوز
* وابسته به کیفیت فایل یا ورودی
* اتصال اینترنت برای بخش‌های آنلاین مورد نیاز است

---

# 🔐 Security Warning | هشدار امنیتی

### 🇺🇸 English
⚠️ **WARNING: FOR EDUCATIONAL PURPOSES ONLY**  
Unauthorized file analysis on real systems may be **illegal**. Use only in controlled environments.

### 🇮🇷 فارسی
⚠️ **هشدار: فقط برای اهداف آموزشی**  
آنالیز فایل در سیستم‌های واقعی بدون اجازه **غیرقانونی** است. تنها در محیط‌های کنترل‌شده استفاده شود.

---

# 🗺 Roadmap | برنامه آینده
* Offline analysis capabilities
* Multi-language support
* Cloud sync for reports
* Advanced visualization options
* Encrypted file streaming

---

# 📜 License | مجوز
**Educational Use Only - Not for Real-World Deployment**  
این کد فقط برای مقاصد آموزشی است و در محیط واقعی نباید استفاده شود.

---

# 🔧 Troubleshooting | عیب‌یابی
### English
* File not recognized → check path and DEVICE_ID
* Errors connecting → check internet / firewall / dependencies

### فارسی
* فایل شناسایی نشد → مسیر و DEVICE_ID را بررسی کنید
* خطای اتصال → اینترنت، فایروال یا وابستگی‌ها را بررسی کنید

