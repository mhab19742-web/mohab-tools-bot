/* مسار تعليم الأمان — بيانات اختبارات المراحل (٥ أسئلة لكل مرحلة، عربي/إنجليزي) */
window.LEARN_QUIZ = {
  s1: [
    { q: { ar: 'إيه اللي بيحوّل اسم الموقع (زي example.com) لرقم IP؟', en: 'What turns a site name like example.com into an IP address?' },
      o: [{ ar: 'المتصفح', en: 'The browser' }, { ar: 'الراوتر', en: 'The router' }, { ar: 'DNS', en: 'DNS' }, { ar: 'الفايروول', en: 'The firewall' }], c: 2 },
    { q: { ar: 'الـ IP الخاص معناه إيه؟', en: 'What does a private IP address mean?' },
      o: [{ ar: 'عنوان جوه الشبكة المحلية ومش بيتوجّه على الإنترنت مباشرة', en: 'An address inside the local network that does not route directly on the internet' }, { ar: 'عنوان ثابت لكل موقع', en: 'A fixed address for every website' }, { ar: 'عنوان بيستخدمه السيرفر بس', en: 'An address only servers use' }, { ar: 'نفس عنوان جهازك على الإنترنت', en: 'The same address your device has on the internet' }], c: 0 },
    { q: { ar: 'كود الحالة 404 معناه إيه؟', en: 'What does status code 404 mean?' },
      o: [{ ar: 'الطلب نجح', en: 'The request succeeded' }, { ar: 'السيرفر وقع', en: 'The server crashed' }, { ar: 'الدخول ممنوع', en: 'Access is forbidden' }, { ar: 'الصفحة مش موجودة', en: 'The page does not exist' }], c: 3 },
    { q: { ar: 'القفل في المتصفح (HTTPS) معناه إيه؟', en: 'What does the browser padlock (HTTPS) mean?' },
      o: [{ ar: 'الموقع مضمون ومأمّن', en: 'The site is safe and trustworthy' }, { ar: 'الاتصال مشفّر، ومش دليل إن الموقع أمين', en: 'The connection is encrypted, which does not prove the site is honest' }, { ar: 'الموقع بيراقب بياناتك', en: 'The site is watching your data' }, { ar: 'الموقع بيدفع لشركة أمان', en: 'The site pays a security company' }], c: 1 },
    { q: { ar: 'منين تشوف طلبات الصفحة في المتصفح؟', en: 'Where do you see the page requests in the browser?' },
      o: [{ ar: 'إعدادات اللغة', en: 'Language settings' }, { ar: 'صفحة السجل', en: 'History page' }, { ar: 'تبويب Network في أدوات المطور (F12)', en: 'The Network tab in developer tools (F12)' }, { ar: 'مدير الباسوردات', en: 'The password manager' }], c: 2 }
  ],
  s2: [
    { q: { ar: 'أمر يعرض الملفات المخفية مع التفاصيل؟', en: 'Which command lists hidden files with details?' },
      o: [{ ar: 'ls -la', en: 'ls -la' }, { ar: 'cat', en: 'cat' }, { ar: 'mkdir', en: 'mkdir' }, { ar: 'rm', en: 'rm' }], c: 0 },
    { q: { ar: 'chmod 755 معناه إيه؟', en: 'What does chmod 755 mean?' },
      o: [{ ar: 'الملف اتشال', en: 'The file was deleted' }, { ar: 'الملف اتنسخ', en: 'The file was copied' }, { ar: 'كل الناس تقدر تكتب فيه', en: 'Everyone can write to it' }, { ar: 'المالك يقرأ ويكتب وينفّذ، والباقي يقرأ وينفّذ', en: 'Owner reads, writes and executes; everyone else reads and executes' }], c: 3 },
    { q: { ar: 'إيه الأمر اللي بيوريك البورتات المفتوحة؟', en: 'Which command shows open ports?' },
      o: [{ ar: 'cd', en: 'cd' }, { ar: 'ss -tulpn', en: 'ss -tulpn' }, { ar: 'pwd', en: 'pwd' }, { ar: 'chown', en: 'chown' }], c: 1 },
    { q: { ar: 'الرمز > بيعمل إيه؟', en: 'What does the > symbol do?' },
      o: [{ ar: 'بيبعت مخرجات الأمر لملف', en: 'Sends command output to a file' }, { ar: 'بيوقف الأمر', en: 'Stops the command' }, { ar: 'بيبحث جوه الملف', en: 'Searches inside a file' }, { ar: 'بيغير صلاحيات الملف', en: 'Changes file permissions' }], c: 0 },
    { q: { ar: 'إزاي تدوّر على نص جوه ملف؟', en: 'How do you search for text inside a file?' },
      o: [{ ar: 'grep', en: 'grep' }, { ar: 'mkdir', en: 'mkdir' }, { ar: 'ping', en: 'ping' }, { ar: 'mv', en: 'mv' }], c: 0 }
  ],
  s3: [
    { q: { ar: 'IDOR معناه إيه؟', en: 'What is IDOR?' },
      o: [{ ar: 'تغيير معرّف في الطلب عشان توصل لبيانات مش بتاعتك', en: 'Changing an id in a request to reach data that is not yours' }, { ar: 'تشفير قاعدة البيانات', en: 'Encrypting the database' }, { ar: 'ضغط الصور', en: 'Compressing images' }, { ar: 'إيقاف السيرفر', en: 'Shutting the server down' }], c: 0 },
    { q: { ar: 'الفرق بين authentication و authorization؟', en: 'What is the difference between authentication and authorization?' },
      o: [{ ar: 'مفيش فرق', en: 'There is no difference' }, { ar: 'الأولى مين إنت، والتانية إنت مسموح لك تعمل إيه', en: 'The first is who you are, the second is what you are allowed to do' }, { ar: 'الأولى للسيرفرات والتانية للموبايل', en: 'The first is for servers, the second for mobile' }, { ar: 'الاتنين نفس الخطوة', en: 'They are the same step' }], c: 1 },
    { q: { ar: 'Burp Repeater بيعمل إيه؟', en: 'What does Burp Repeater do?' },
      o: [{ ar: 'بيحمّل الفايروول', en: 'Installs a firewall' }, { ar: 'بيولّد باسوردات', en: 'Generates passwords' }, { ar: 'بتعدّل الطلب وتبعته تاني وتشوف الرد', en: 'You edit a request, resend it and read the response' }, { ar: 'بيخفي الآثار', en: 'Hides traces' }], c: 2 },
    { q: { ar: 'XSS إيه؟', en: 'What is XSS?' },
      o: [{ ar: 'تنفيذ سكربت مش مقصود جوه متصفح المستخدم', en: 'Running unintended script inside the user browser' }, { ar: 'سرقة كابل الشبكة', en: 'Stealing a network cable' }, { ar: 'نسخ احتياطي', en: 'A backup' }, { ar: 'بروتوكول بريد', en: 'A mail protocol' }], c: 0 },
    { q: { ar: 'OWASP Top 10 بيستخدم في إيه؟', en: 'What is the OWASP Top 10 used for?' },
      o: [{ ar: 'قايمة بأسعار الأدوات', en: 'A price list of tools' }, { ar: 'مرجع لأشهر ١٠ مخاطر على تطبيقات الويب', en: 'A reference for the ten most common web application risks' }, { ar: 'كتالوج أجهزة', en: 'A hardware catalogue' }, { ar: 'شهادة رسمية', en: 'An official certificate' }], c: 1 }
  ],
  s4: [
    { q: { ar: 'في تحديات CTF، الـ flag إيه؟', en: 'In CTF challenges, what is the flag?' },
      o: [{ ar: 'اسم الفريق', en: 'The team name' }, { ar: 'نص أو كود بيقول إنك حلّيت التحدي', en: 'A string or code that proves you solved the challenge' }, { ar: 'برنامج بتستخدمه', en: 'A program you use' }, { ar: 'سيرفر التدريب', en: 'The training server' }], c: 1 },
    { q: { ar: 'أول خطوة في أي تحدي؟', en: 'What is the first step in any challenge?' },
      o: [{ ar: 'تقرا المعطيات وتعرف المطلوب', en: 'Read what you are given and identify what is asked' }, { ar: 'تكتب سكربت على طول', en: 'Write a script right away' }, { ar: 'تسأل حد على الحل', en: 'Ask someone for the answer' }, { ar: 'تجرب تخمين', en: 'Guess' }], c: 0 },
    { q: { ar: 'التدريب على الأجهزة والمواقع بيبقى على إيه؟', en: 'Practice on machines and sites should be on what?' },
      o: [{ ar: 'أي موقع تلاقيه', en: 'Any site you find' }, { ar: 'أجهزة صحابك', en: 'Your friends machines' }, { ar: 'سيرفرات الشركات', en: 'Company servers' }, { ar: 'أجهزة مسموح لك بيها، أو منصات تدريب مخصصة', en: 'Machines you are allowed to use, or dedicated training platforms' }], c: 3 },
    { q: { ar: 'ليه بتسجّل خطواتك في نوتة؟', en: 'Why write your steps in notes?' },
      o: [{ ar: 'عشان الفلوس', en: 'For the money' }, { ar: 'عشان تحتاجها في التقرير وفي إعادة المحاولة', en: 'Because you need them for the report and for retrying' }, { ar: 'عشان الوقت', en: 'For timing' }, { ar: 'مش محتاجة', en: 'You do not need to' }], c: 1 },
    { q: { ar: 'لو لقيت ثغرة على موقع حقيقي؟', en: 'If you find a weakness on a real site?' },
      o: [{ ar: 'تستغلها عشان تورّي مهارتك', en: 'Exploit it to show your skill' }, { ar: 'تنشر تفاصيلها', en: 'Publish the details' }, { ar: 'تبلّغ عن طريق security.txt أو برنامج مكافآت، ومش تستغلها', en: 'Report it via security.txt or a bug bounty program, and do not exploit it' }, { ar: 'متعملش حاجة', en: 'Do nothing' }], c: 2 }
  ],
  s5: [
    { q: { ar: 'ليه تكرار الباسورد أخطر من باسورد ضعيف؟', en: 'Why is reusing a password worse than a weak password?' },
      o: [{ ar: 'تسريب واحد بيفتح كل حساباتك', en: 'One breach opens every account you own' }, { ar: 'بيبطّأ الجهاز', en: 'It slows the device' }, { ar: 'بيستهلك نت', en: 'It uses data' }, { ar: 'مفيش فرق', en: 'There is no difference' }], c: 0 },
    { q: { ar: 'إيه الأقوى في التحقق بخطوتين؟', en: 'What is strongest for two factor authentication?' },
      o: [{ ar: 'رسالة SMS', en: 'An SMS code' }, { ar: 'سؤال سري', en: 'A secret question' }, { ar: 'تطبيق مصادقة أو مفتاح أمان', en: 'An authenticator app or a security key' }, { ar: 'كود على الإيميل', en: 'A code by email' }], c: 2 },
    { q: { ar: 'قاعدة ٣-٢-١ للباك أب معناها؟', en: 'What does the 3-2-1 backup rule mean?' },
      o: [{ ar: '٣ نسخ، على ٢ وسائط مختلفة، وواحدة برّا المكان', en: 'Three copies, on two different media, one off site' }, { ar: '٣ مرات في اليوم', en: 'Three times a day' }, { ar: '٢ نسخ بس', en: 'Two copies only' }, { ar: 'نسخة واحدة كفاية', en: 'One copy is enough' }], c: 0 },
    { q: { ar: 'Have I Been Pwned بيعمل إيه؟', en: 'What does Have I Been Pwned do?' },
      o: [{ ar: 'بيولّد باسوردات', en: 'Generates passwords' }, { ar: 'بيفحص إيميلك لو ظهر في تسريب معروف', en: 'Checks whether your email appeared in a known breach' }, { ar: 'بيشفّر الملفات', en: 'Encrypts files' }, { ar: 'بيمنع الإعلانات', en: 'Blocks ads' }], c: 1 },
    { q: { ar: 'باسورد الأدمن بتاع راوتر البيت؟', en: 'The home router admin password?' },
      o: [{ ar: 'سيبه زي ما هو', en: 'Leave it as it is' }, { ar: 'غيّره من الافتراضي، وحاول تحدّث الراوتر', en: 'Change it from the default and keep the router updated' }, { ar: 'اكتبه على باب الشقة', en: 'Write it on the flat door' }, { ar: 'خليه admin/admin', en: 'Keep it admin/admin' }], c: 1 }
  ],
  s6: [
    { q: { ar: 'أهم جزء في تقرير الضعف؟', en: 'The most important part of a vulnerability report?' },
      o: [{ ar: 'اسمك', en: 'Your name' }, { ar: 'خطوات إعادة الإنتاج', en: 'The reproduction steps' }, { ar: 'لون الصفحة', en: 'The page color' }, { ar: 'عدد الأدوات', en: 'How many tools you used' }], c: 1 },
    { q: { ar: 'CVSS بيقيس إيه؟', en: 'What does CVSS measure?' },
      o: [{ ar: 'سرعة النت', en: 'Connection speed' }, { ar: 'عدد المستخدمين', en: 'How many users' }, { ar: 'شدة الثغرة', en: 'The severity of the weakness' }, { ar: 'حجم الملف', en: 'File size' }], c: 2 },
    { q: { ar: 'التقرير بيتكتب لمين؟', en: 'Who is the report written for?' },
      o: [{ ar: 'للمطوّر أو الفريق اللي هيصلّح', en: 'The developer or team who will fix it' }, { ar: 'للمدير بس', en: 'Only the manager' }, { ar: 'للسوشيال ميديا', en: 'Social media' }, { ar: 'لنفسك', en: 'Yourself' }], c: 0 },
    { q: { ar: 'الفريق بيعرف يعيد الثغرة لو التقرير فيه إيه؟', en: 'What lets the team reproduce the issue?' },
      o: [{ ar: 'رأي شخصي', en: 'A personal opinion' }, { ar: 'خطوات مرتّبة + الطلب والرد', en: 'Ordered steps plus the request and response' }, { ar: 'صور بس', en: 'Only screenshots' }, { ar: 'شرح طويل', en: 'A long essay' }], c: 1 },
    { q: { ar: 'قبل ما تكتب التقرير، أهم حاجة تعملها؟', en: 'Before writing the report, what matters most?' },
      o: [{ ar: 'تنشر الثغرة', en: 'Publish the weakness' }, { ar: 'تتأكد إنها قابلة للتكرار وإنك مش بتضر حد', en: 'Confirm it is reproducible and that you are not harming anyone' }, { ar: 'تجرّب أدوات تانية', en: 'Try other tools' }, { ar: 'تنسى المكان اللي لقيتها فيه', en: 'Forget where you found it' }], c: 1 }
  ]
};
