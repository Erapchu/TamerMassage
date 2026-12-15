// Each row preserves the Russian source alongside its English and Arabic translations.
const translationRows = [
  ['Т', 'T', 'ت'],
  ['К содержанию', 'Skip to content', 'انتقل إلى المحتوى'],
  ['Тамер', 'Tamer', 'تامر'],
  ['массаж & восстановление', 'massage & recovery', 'التدليك والتعافي'],
  ['О мастере', 'About Tamer', 'عن تامر'],
  ['Услуги', 'Services', 'الخدمات'],
  ['Как проходит сеанс', 'Your session', 'كيف تجري الجلسة'],
  ['Записаться', 'Book a session', 'احجز جلسة'],
  ['Сертифицированный мастер массажа', 'Certified massage therapist', 'أخصائي تدليك معتمد'],
  ['Тело умеет', 'Your body knows', 'جسمك يعرف كيف'],
  ['восстанавливаться.', 'how to recover.', 'يستعيد عافيته.'],
  ['Помогаю снять напряжение, вернуть лёгкость движения и почувствовать себя лучше — внимательно и без шаблонных решений.', 'I help ease tension, restore freedom of movement and help you feel better, with attentive care tailored to you.', 'أساعدك على تخفيف التوتر واستعادة سهولة الحركة والشعور بتحسن، بعناية واهتمام يناسبان احتياجاتك.'],
  ['Обсудить сеанс', 'Discuss a session', 'تحدث عن جلستك'],
  ['Посмотреть услуги', 'Explore services', 'استعرض الخدمات'],
  ['лет практики', 'years of practice', 'عاماً من الخبرة'],
  ['индивидуальный подход', 'personal approach', 'عناية فردية'],
  ['минут на полный сеанс', 'minutes per full session', 'دقيقة للجلسة الكاملة'],
  ['Спокойная работа', 'Calm, attentive care', 'عناية هادئة'],
  ['с вниманием к телу', 'for your body', 'واهتمام بجسمك'],
  ['массаж · восстановление · движение', 'massage · recovery · movement', 'تدليك · تعافٍ · حركة'],
  ['Здравствуйте, меня зовут Тамер', 'Hello, my name is Tamer', 'مرحباً، اسمي تامر'],
  ['Не просто массаж —', 'More than a massage —', 'أكثر من مجرد تدليك،'],
  ['вдумчивая работа с вашим запросом.', 'thoughtful care for your needs.', 'عناية مدروسة باحتياجاتك.'],
  ['Более 14 лет я помогаю людям справляться с болью и мышечным напряжением. Основам профессии я учился у немецкого профессора в Хургаде, а квалификацию подтвердил сертификатом Американского университета в Каире.', 'For over 14 years, I have helped people manage pain and muscle tension. I learned the foundations of my practice from a German professor in Hurghada and earned a certificate from the American University in Cairo.', 'منذ أكثر من 14 عاماً أساعد الناس على التعامل مع الألم والتوتر العضلي. تعلمت أساسيات المهنة على يد أستاذ ألماني في الغردقة، وحصلت على شهادة من الجامعة الأمريكية بالقاهرة.'],
  ['В работе использую массажные и мануальные техники. После сеанса даю понятные рекомендации: какие упражнения добавить в повседневную жизнь и как поддержать результат.', 'I use massage and manual techniques. After your session, I offer clear advice on exercises to include in everyday life and ways to maintain the results.', 'أستخدم تقنيات التدليك والعلاج اليدوي. وبعد الجلسة أقدم إرشادات واضحة حول التمارين التي يمكنك إضافتها إلى حياتك اليومية وكيفية الحفاظ على النتيجة.'],
  ['«Эффект массажа — естественная восстанавливающая сила организма, сила жизни»', '“The effect of massage is the body’s natural restorative power, the force of life.”', '«أثر التدليك هو قوة الجسم الطبيعية على التعافي، قوة الحياة»'],
  ['Гиппократ', 'Hippocrates', 'أبقراط'],
  ['Подходящий формат', 'The right approach', 'العناية المناسبة'],
  ['для вашего тела', 'for your body', 'لجسمك'],
  ['Начинаем не с готовой схемы, а с разговора: что беспокоит, где чувствуется напряжение и какого результата вы ждёте.', 'We begin with a conversation about what is bothering you, where you feel tension and what you hope to achieve.', 'نبدأ بحوار حول ما يزعجك، وأماكن التوتر، والنتيجة التي تتطلع إليها.'],
  ['Массаж', 'Massage', 'التدليك'],
  ['Аппаратные процедуры', 'Device treatments', 'جلسات بالأجهزة'],
  ['Комплексы', 'Combined sessions', 'جلسات متكاملة'],
  ['Специализированный лечебный массаж', 'Specialised therapeutic massage', 'تدليك علاجي متخصص'],
  ['Только руки, без аппаратов: глубокая и точная работа с зонами напряжения под ваш запрос.', 'Hands only, no devices: deep, precise work on areas of tension, tailored to your needs.', 'باليدين فقط ودون أجهزة: عمل عميق ودقيق على مناطق التوتر بما يناسب احتياجك.'],
  ['40 минут', '40 minutes', '40 دقيقة'],
  ['Лечебный массаж', 'Therapeutic massage', 'تدليك علاجي'],
  ['Полный сеанс с проработкой зон напряжения и вниманием к вашему самочувствию.', 'A full session focused on areas of tension and your wellbeing.', 'جلسة كاملة تركز على مناطق التوتر مع الاهتمام براحتك.'],
  ['Лечебный плюс', 'Therapeutic Plus', 'تدليك علاجي بلس'],
  ['Расширенный формат для более глубокой и продолжительной работы с телом.', 'An extended approach for deeper, sustained bodywork.', 'جلسة موسعة للعمل على الجسم بعمق أكبر وعناية مستمرة.'],
  ['Детский массаж', 'Children’s massage', 'تدليك للأطفال'],
  ['Бережный формат для детей до 10 лет.', 'A gentle approach for children under 10.', 'عناية لطيفة للأطفال دون سن العاشرة.'],
  ['90 минут', '90 minutes', '90 دقيقة'],
  ['60 минут', '60 minutes', '60 دقيقة'],
  ['30 минут', '30 minutes', '30 دقيقة'],
  ['45 минут', '45 minutes', '45 دقيقة'],
  ['Роликовый массаж — лицо', 'Roller massage — face', 'مساج رولر — الوجه'],
  ['Виброкомпрессионная процедура для тонуса, микроциркуляции и ухода за кожей.', 'A compressive microvibration treatment for skin tone, microcirculation and skincare.', 'جلسة بالاهتزاز والضغط للعناية بالبشرة ودعم مرونتها والدورة الدموية الدقيقة.'],
  ['Роликовый массаж — тело', 'Roller massage — body', 'مساج رولر — الجسم'],
  ['Работа с мышечной усталостью, тонусом и контурами тела.', 'Focused care for muscle fatigue, tone and body contours.', 'عناية بإجهاد العضلات وتماسكها وشكل الجسم.'],
  ['HI-FEM — живот', 'HI-FEM — abdomen', 'HI-FEM — البطن'],
  ['Высокоинтенсивная электромагнитная стимуляция для тонуса мышц.', 'High-intensity electromagnetic stimulation for muscle tone.', 'تحفيز كهرومغناطيسي عالي الكثافة لدعم تماسك العضلات.'],
  ['HI-FEM — ягодицы / руки', 'HI-FEM — glutes / arms', 'HI-FEM — الأرداف / الذراعان'],
  ['Локальная стимуляция выбранной зоны.', 'Targeted stimulation of your chosen area.', 'تحفيز موضعي للمنطقة المختارة.'],
  ['от 1 800 ₽', 'from 1 800 ₽', 'ابتداءً من 1 800 ₽'],
  ['от 3 500 ₽', 'from 3 500 ₽', 'ابتداءً من 3 500 ₽'],
  ['Лечебный + EMS + HI-FEM + RF', 'Therapeutic + EMS + HI-FEM + RF', 'تدليك علاجي + EMS + HI-FEM + RF'],
  ['Массаж и аппаратная работа с одной выбранной зоной.', 'Massage and device treatment for one chosen area.', 'تدليك وجلسة بالأجهزة لمنطقة واحدة مختارة.'],
  ['Лечебный + роликовый массаж', 'Therapeutic + roller massage', 'تدليك علاجي + مساج رولر'],
  ['Ручная и аппаратная работа в одном полноценном сеансе.', 'Hands-on and device treatments in one full session.', 'عناية يدوية وبالأجهزة في جلسة واحدة متكاملة.'],
  ['Живот + роликовый массаж лица', 'Abdomen + facial roller massage', 'البطن + مساج رولر للوجه'],
  ['EMS, HI-FEM и RF для тела плюс аппаратный уход для лица.', 'EMS, HI-FEM and RF for the body, plus a facial device treatment.', 'EMS وHI-FEM وRF للجسم، بالإضافة إلى عناية للوجه بالأجهزة.'],
  ['Комплекс на тело и лицо', 'Body and face combination', 'جلسة متكاملة للجسم والوجه'],
  ['Выбранная зона тела и расширенная процедура роликового массажа.', 'Your chosen body area and an extended roller massage treatment.', 'عناية بمنطقة مختارة من الجسم وجلسة مساج رولر موسعة.'],
  ['Точный формат процедуры Тамер подбирает после короткой консультации.', 'Tamer recommends the right treatment after a short consultation.', 'يختار تامر الجلسة المناسبة بعد استشارة قصيرة.'],
  ['Ваш сеанс', 'Your session', 'جلستك'],
  ['Спокойный кабинет · музыка · удобный стол', 'A calm room · music · a comfortable table', 'غرفة هادئة · موسيقى · سرير مريح'],
  ['Всё начинается с разговора', 'It starts with a conversation', 'كل شيء يبدأ بحوار'],
  ['Понятно.', 'Clear.', 'بوضوح.'],
  ['Бережно.', 'Gentle.', 'بلطف.'],
  ['Постепенно.', 'Gradual.', 'بالتدريج.'],
  ['Определяем запрос', 'Understand your needs', 'نحدد احتياجاتك'],
  ['Обсуждаем, что беспокоит, где ощущается боль или скованность и как давно.', 'We discuss your concerns, where you feel pain or stiffness and how long it has been present.', 'نتحدث عما يزعجك، وأماكن الألم أو التيبس، والمدة التي تشعر فيها بذلك.'],
  ['Снимаем напряжение', 'Ease the tension', 'نخفف التوتر'],
  ['Начинаем с широких плавных движений, чтобы успокоить нервную систему.', 'We start with broad, flowing movements to help calm the nervous system.', 'نبدأ بحركات واسعة وانسيابية للمساعدة على تهدئة الجهاز العصبي.'],
  ['Работаем глубже', 'Work deeper', 'نعمل بعمق أكبر'],
  ['Давление увеличивается постепенно — ровно настолько, насколько это комфортно.', 'Pressure increases gradually, always within your comfort level.', 'نزيد الضغط تدريجياً مع مراعاة مستوى راحتك دائماً.'],
  ['Закрепляем результат', 'Maintain the results', 'نحافظ على النتيجة'],
  ['После сеанса вы получаете рекомендации по воде, движению и упражнениям.', 'After the session, you receive advice on hydration, movement and exercises.', 'بعد الجلسة تحصل على إرشادات حول شرب الماء والحركة والتمارين.'],
  ['Как подготовиться к сеансу', 'How to prepare for your session', 'كيف تستعد للجلستك'],
  ['Приходите за 5 минут до начала — чтобы спокойно войти в ритм.', 'Arrive 5 minutes early so you can ease into the rhythm.', 'احضر قبل الموعد بخمس دقائق لتدخل في إيقاع هادئ.'],
  ['Не ешьте плотно за час до сеанса — так телу легче расслабиться.', 'Avoid a heavy meal an hour before your session — it helps your body relax.', 'تجنّب الوجبات الثقيلة قبل الجلسة بساعة — فهذا يساعد جسمك على الاسترخاء.'],
  ['Расскажите о боли, травмах и лекарствах — я подстрою технику.', 'Tell me about pain, injuries and medication — I will adapt the technique.', 'أخبرني عن الألم أو الإصابات أو الأدوية — وسأعدّل التقنية.'],
  ['Оставьте телефон на беззвучном — этот час только для вас.', 'Put your phone on silent — this hour is just for you.', 'ضع هاتفك على الصامت — فهذه الساعة لك وحدك.'],
  ['Технологии', 'Technology', 'التقنيات'],
  ['Когда ручной работы недостаточно', 'When hands-on care needs support', 'عندما تحتاج العناية اليدوية إلى دعم'],
  ['дополняют массаж.', 'complement massage.', 'تكمّل التدليك.'],
  ['EMS, HI-FEM, RF и роликовый массаж помогают сфокусироваться на выбранной зоне, поддержать тонус мышц и дополнить программу работы с телом.', 'EMS, HI-FEM, RF and roller massage help focus on a chosen area, support muscle tone and complement your bodywork programme.', 'تساعد تقنيات EMS وHI-FEM وRF ومساج الرولر على التركيز على منطقة مختارة ودعم تماسك العضلات واستكمال برنامج العناية بالجسم.'],
  ['Для тех, кто дочитал до конца', 'For those who stayed to the end', 'لمن تابع القراءة حتى النهاية'],
  ['Знакомьтесь,', 'Meet', 'تعرّفوا على'],
  ['это Рой.', 'Roy.', 'روي.'],
  ['Рой — мой верный друг и спутник на прогулках. Он помогает мне отдохнуть и восстановить силы после рабочего дня. Обычно во время сеанса Рой находится рядом. Если вам будет комфортнее без него, на время массажа он побудет в другом месте.', 'Roy is my loyal friend and walking companion. He helps me unwind and recharge after a day’s work. Roy is usually nearby during sessions. If you would feel more comfortable without him, he will stay elsewhere during your massage.', 'روي صديقي الوفي ورفيقي في المشي. يساعدني على الاسترخاء واستعادة نشاطي بعد يوم العمل. عادةً ما يكون روي قريباً أثناء الجلسة. إذا كنت تشعر براحة أكبر من دونه، فسيبقى في مكان آخر أثناء التدليك.'],
  ['Запись и консультация', 'Booking & consultation', 'الحجز والاستشارة'],
  ['Давайте начнём', 'Let’s start', 'لنبدأ'],
  ['с вашего запроса.', 'with your needs.', 'باحتياجاتك.'],
  ['Напишите Тамеру: расскажите, что беспокоит, и он поможет выбрать подходящий формат и время.', 'Write to Tamer: tell him what is bothering you and he will help you choose the right format and time.', 'راسل تامر: أخبره بما يزعجك وسيساعدك في اختيار الصيغة والوقت المناسبين.'],
  ['Как записаться', 'How to book', 'كيفية الحجز'],
  ['Адрес', 'Address', 'العنوان'],
  ['Приморский район.', 'Primorsky district.', 'حي بريمورسكي.'],
  ['Комендантский проспект', 'Komendantsky Prospekt', 'شارع كومندانتسكي'],
  ['Напишите, чтобы записаться.', 'Write to book your session.', 'اكتب لحجز جلستك.'],
  ['Фрагмент сеанса', 'A moment from a session', 'لحظة من الجلسة'],
  ['RF-процедура на бедре', 'RF treatment on the thigh', 'جلسة RF على الفخذ'],
  ['HI-FEM-процедура на животе', 'HI-FEM treatment on the abdomen', 'جلسة HI-FEM على البطن'],
  ['Роликовый массаж лица', 'Roller massage for the face', 'مساج رولر للوجه'],
  ['Аппаратный массаж лица', 'Device facial massage', 'تدليك الوجه بالجهاز'],
  ['Отзывы клиентов', 'Client reviews', 'آراء العملاء'],
  ['Предыдущие отзывы', 'Previous reviews', 'الآراء السابقة'],
  ['Следующие отзывы', 'Next reviews', 'الآراء التالية'],
  ['Скриншот отзыва клиента', 'Screenshot of a client review', 'لقطة شاشة لرأي عميل'],
  ['спина перестала болеть', 'back pain gone', 'اختفى ألم الظهر'],
  ['ушли зажимы в шее', 'neck finally free', 'تحرّرت الرقبة'],
  ['легко и свободно', 'light and free', 'خفّة وحرية'],
  ['золотые руки', 'golden hands', 'يدان ذهبيتان'],
  ['наконец выспалась', 'finally slept well', 'نمت أخيراً بعمق'],
  ['хожу курсом', 'on a course now', 'أواصل الجلسات'],
  ['чувствую себя заново собранной', 'feels put back together', 'أشعر أنني عُدت كما كنت'],
  ['Оставить отзыв в VK', 'Leave a review on VK', 'اترك رأيًا على VK'],
  ['QR-код на страницу VK с отзывами', 'QR code for the VK reviews page', 'رمز QR لصفحة الآراء على VK'],
  ['Наведите камеру,', 'Point your camera,', 'وجّه الكاميرا،'],
  ['чтобы открыть VK', 'to open VK', 'لفتح VK'],
  ['Ваш отзыв важен для нас', 'Your feedback matters to us', 'رأيك مهم بالنسبة لنا'],
  ['Позвонить', 'Call', 'اتصل'],
  ['Telegram', 'Telegram', 'تيليجرام'],
  ['WhatsApp', 'WhatsApp', 'واتساب'],
  ['Отзыв клиента', 'Client review', 'رأي عميل'],
  ['Закрыть отзыв', 'Close review', 'إغلاق الرأي'],
  ['Сертификат', 'Gift certificate', 'شهادة هدية'],
  ['Подарочный сертификат', 'Gift certificate', 'شهادة هدية'],
  ['Подарите не вещь,', 'Give an experience,', 'أهدِ تجربة،'],
  ['а хорошее самочувствие.', 'not an object.', 'لا شيئاً مادياً.'],
  ['Сертификат Тамера — это конкретная забота: время тишины, тёплые руки и тело, которое наконец выдохнуло. Действует 3 месяца, оформляется за пару минут в Telegram.', 'A Tamer certificate is care you can hand over: quiet time, warm hands and a body that finally exhales. Valid for 3 months, arranged in a couple of minutes on Telegram.', 'شهادة تامر هي عناية تُهديها: وقت من الهدوء، ويدان دافئتان، وجسم يستريح أخيراً. صالحة لمدة 3 أشهر، وتُطلب خلال دقائق عبر تيليجرام.'],
  ['Один сеанс', 'One session', 'جلسة واحدة'],
  ['Лечебный массаж, 90 минут', 'Therapeutic massage, 90 minutes', 'تدليك علاجي، 90 دقيقة'],
  ['Комплекс', 'Combined session', 'جلسة متكاملة'],
  ['Массаж и аппаратная процедура, 90 минут', 'Massage and a device treatment, 90 minutes', 'تدليك وجلسة بالأجهزة، 90 دقيقة'],
  ['Два сеанса', 'Two sessions', 'جلستان'],
  ['Два лечебных сеанса, 90 минут каждый', 'Two therapeutic sessions, 90 minutes each', 'جلستان علاجيتان، 90 دقيقة لكل منهما'],
  ['Выбрать', 'Choose', 'اختر'],
  ['Действует 3 месяца · оформляется в Telegram', 'Valid for 3 months · arranged in Telegram', 'صالحة لمدة 3 أشهر · تُطلب عبر تيليجرام'],
  ['лет заботы', 'years of care', 'عاماً من العناية'],
  ['Скачайте готовый сертификат', 'Download a ready certificate', 'حمّل شهادة جاهزة'],
  ['Подарок за пару минут', 'A gift in a couple of minutes', 'هدية خلال دقائق'],
  ['Впишите имена — и отправьте картинку тому, кого хотите порадовать.', 'Add the names and send the image to the person you want to treat.', 'أضف الأسماء وأرسل الصورة إلى من تريد إسعاده.'],
  ['Выберите сеанс и количество, впишите имена — и отправьте картинку тому, кого хотите порадовать.', 'Choose a session and how many, add the names and send the image to the person you want to treat.', 'اختر الجلسة وعددها، وأضف الأسماء، ثم أرسل الصورة إلى من تريد إسعاده.'],
  ['Выберите сеанс, количество и дату, впишите имена — и отправьте картинку тому, кого хотите порадовать.', 'Choose a session, how many and the date, add the names and send the image to the person you want to treat.', 'اختر الجلسة وعددها والتاريخ، وأضف الأسماء، ثم أرسل الصورة إلى من تريد إسعاده.'],
  ['Выберите шаблон, сеанс, количество и дату, впишите имена — и отправьте картинку тому, кого хотите порадовать.', 'Choose a template, a session, how many and the date, add the names and send the image to the person you want to treat.', 'اختر القالب والجلسة وعددها والتاريخ، وأضف الأسماء، ثم أرسل الصورة إلى من تريد إسعاده.'],
  ['Шаблон', 'Template', 'القالب'],
  ['С днём рождения', 'Birthday', 'عيد ميلاد'],
  ['Годовщина', 'Anniversary', 'ذكرى سنوية'],
  ['Без повода', 'Just because', 'بدون مناسبة'],
  ['С днём рождения!', 'Happy birthday!', 'عيد ميلاد سعيد!'],
  ['С годовщиной!', 'Happy anniversary!', 'ذكرى سنوية سعيدة!'],
  ['Сеанс', 'Session', 'الجلسة'],
  ['Количество', 'Number of sessions', 'عدد الجلسات'],
  ['Итого', 'Total', 'الإجمالي'],
  ['Стоимость', 'Price', 'القيمة'],
  ['Дата', 'Date', 'التاريخ'],
  ['от', 'from', 'ابتداءً من'],
  ['Кому', 'To', 'إلى'],
  ['От кого', 'From', 'من'],
  ['Имя', 'Name', 'الاسم'],
  ['Скачать сертификат', 'Download certificate', 'تحميل الشهادة'],
  ['Создать сертификат', 'Create certificate', 'إنشاء الشهادة'],
  ['Скачать PNG', 'Download PNG', 'تحميل PNG'],
  ['Отправить', 'Share', 'مشاركة'],
  ['Готовый подарочный сертификат', 'Ready gift certificate', 'شهادة هدية جاهزة'],
  ['Нажмите на картинку, чтобы открыть её и сохранить.', 'Tap the image to open it and save it.', 'اضغط على الصورة لفتحها وحفظها.'],
  ['Сертификат скопирован — вставьте его в чат или письмо.', 'Certificate copied — paste it into a chat or an email.', 'تم نسخ الشهادة — الصقها في محادثة أو بريد إلكتروني.'],
  ['Сертификат скачивается. Если файл не появился, откройте картинку и сохраните её.', 'The certificate is downloading. If the file did not appear, open the image and save it.', 'جارٍ تنزيل الشهادة. إذا لم يظهر الملف، افتح الصورة واحفظها.'],
  ['Ваш сертификат', 'Your certificate', 'شهادتك'],
  ['На телефоне удерживайте картинку, на компьютере — правая кнопка и «Сохранить изображение».', 'On a phone, press and hold the image; on a computer, right-click and choose “Save image”.', 'على الهاتف اضغط على الصورة مع الاستمرار، وعلى الحاسوب انقر بالزر الأيمن واختر «حفظ الصورة».'],
  ['Закрыть', 'Close', 'إغلاق'],
  ['Открыть сертификат крупным планом', 'Open the certificate full screen', 'افتح الشهادة بحجم أكبر'],
  ['Подарочный сертификат на массаж от Тамера', 'Gift certificate for a massage from Tamer', 'شهادة هدية لجلسة مساج من تامر'],
  ['Чтобы активировать сертификат, отправьте его копию Тамеру, оплатите и получите чек.', 'To activate the certificate, send a copy to Tamer, pay, and receive your receipt.', 'لتفعيل الشهادة، أرسل نسخة منها إلى تامر، ثم ادفع واحصل على الإيصال.'],
  ['На сеанс массажа', 'For a massage session', 'لجلسة تدليك'],
  ['Действует 3 месяца', 'Valid for 3 months', 'صالحة لمدة 3 أشهر'],
  ['Как воспользоваться сертификатом', 'How to use your certificate', 'كيف تستخدم شهادة الهدية'],
  ['Выберите сеанс и удобное время.', 'Choose a session and a convenient time.', 'اختر الجلسة والوقت المناسب.'],
  ['Напишите Тамеру в Telegram или позвоните.', 'Message Tamer on Telegram or call.', 'راسل تامر عبر تيليجرام أو اتصل به.'],
  ['Покажите сертификат перед сеансом — с телефона или в распечатанном виде.', 'Show the certificate before your session — on your phone or printed.', 'أظهر الشهادة قبل الجلسة — من الهاتف أو مطبوعة.'],
  ['Заявка на сеанс', 'Booking request', 'طلب حجز'],
  ['Ваше имя', 'Your name', 'اسمك'],
  ['Как к вам обращаться', 'What should we call you?', 'كيف نناديك؟'],
  ['Услуга', 'Service', 'الخدمة'],
  ['Выберите день', 'Choose a day', 'اختر اليوم'],
  ['Время', 'Time', 'الوقت'],
  ['Сначала выберите день', 'Choose a day first', 'اختر اليوم أولاً'],
  ['На этот день окон нет', 'No slots left on this day', 'لا توجد مواعيد متاحة في هذا اليوم'],
  ['Время указано по Москве', 'Times are shown in Moscow time', 'الأوقات بتوقيت موسكو'],
  ['Добавить в календарь', 'Add to calendar', 'أضف إلى التقويم'],
  ['Google Calendar', 'Google Calendar', 'تقويم Google'],
  ['Время предварительное — подтвердим в переписке.', 'The time is tentative — we will confirm in chat.', 'الوقت مبدئي — سنؤكده في المحادثة.'],
  ['Комментарий', 'Comment', 'ملاحظة'],
  ['Что беспокоит или пожелания', 'What bothers you, or any requests', 'ما الذي يزعجك أو أي طلبات'],
  ['Отправить в WhatsApp', 'Send via WhatsApp', 'أرسل عبر واتساب'],
  ['Отправить в VK', 'Send via VK', 'أرسل عبر VK'],
  ['Отправить в MAX', 'Send via MAX', 'أرسل عبر MAX'],
  ['Текст заявки готов. Если он не появился в чате, вставьте его или скопируйте ниже.', 'The booking text is ready. If it did not appear in the chat, paste it or copy it below.', 'نص الطلب جاهز. إذا لم يظهر في المحادثة، الصقه أو انسخه من الأسفل.'],
  ['Сообщение скопировано. Если оно не появилось в чате, вставьте его.', 'Message copied. If it did not appear in the chat, paste it.', 'تم نسخ الرسالة. إذا لم تظهر في المحادثة، الصقها.'],
  ['Скопируйте сообщение и вставьте его в чат.', 'Copy the message and paste it into the chat.', 'انسخ الرسالة والصقها في المحادثة.'],
  ['Текст заявки', 'Booking text', 'نص الطلب'],
  ['Скопировать текст заявки', 'Copy booking text', 'انسخ نص الطلب'],
  ['Откроется мессенджер с готовым сообщением — останется только отправить. Если текст не подставился, он скопирован: вставьте его в чат. Время подтвердим в переписке.', 'A messenger will open with a ready-to-send message — just press send. If the text does not appear there, it is copied: paste it into the chat. We will confirm the time in chat.', 'سيفتح تطبيق المراسلة برسالة جاهزة — كل ما عليك فعله هو الإرسال. إذا لم يظهر النص هناك، فقد تم نسخه: الصقه في المحادثة. سنؤكد الوقت في المحادثة.'],
  ['Пн–Пт и Вс 12:00–22:00 · сб — выходной', 'Mon–Fri & Sun 12:00–22:00 · Sat closed', 'الاثنين–الجمعة والأحد \u206612:00–22:00\u2069 · السبت مغلق'],
  ['Санкт-Петербург', 'St Petersburg', 'سانت بطرسبرغ'],
  ['о движении', 'for movement', 'بالحركة'],
  ['Индивидуальная работа с телом', 'Bodywork tailored to you', 'عناية بالجسم تناسبك'],
  ['Тамер — на главную', 'Tamer — home', 'تامر — الصفحة الرئيسية'],
  ['Открыть меню', 'Open menu', 'افتح القائمة'],
  ['Закрыть меню', 'Close menu', 'أغلق القائمة'],
  ['Основная навигация', 'Main navigation', 'التنقل الرئيسي'],
  ['Коротко о мастере', 'Tamer at a glance', 'نبذة عن تامر'],
  ['Категории услуг', 'Service categories', 'فئات الخدمات'],
  ['Язык сайта', 'Site language', 'لغة الموقع'],
  ['Тема сайта', 'Site theme', 'مظهر الموقع'],
  ['Светлая', 'Light', 'فاتح'],
  ['Тёмная', 'Dark', 'داكن'],
  ['Массажист Тамер', 'Tamer, massage therapist', 'تامر، أخصائي التدليك'],
  ['Тамер проводит сеанс массажа в светлом кабинете', 'Tamer giving a massage in a bright treatment room', 'تامر يقدم جلسة تدليك في غرفة مضيئة'],
  ['Аппаратная процедура для мышц живота', 'Device treatment for abdominal muscles', 'جلسة بالأجهزة لعضلات البطن'],
  ['Аппарат EMSculpt во время процедуры', 'EMSculpt device during a treatment', 'جهاز EMSculpt أثناء الجلسة'],
  ['Аппаратная процедура для ягодичных мышц', 'Device treatment for gluteal muscles', 'جلسة بالأجهزة لعضلات الأرداف'],
  ['Овчарка Рой в лесу', 'Roy the shepherd dog in the woods', 'روي، كلب الراعي، في الغابة'],
  ['Тамер и его собака Рой', 'Tamer and his dog Roy', 'تامر وكلبه روي'],
  ['Тамер — массаж и работа с телом', 'Tamer — massage & bodywork', 'تامر — التدليك والعناية بالجسم'],
  ['Массаж у Тамера — сертифицированного мастера с опытом более 14 лет. Индивидуальная работа с телом и аппаратные процедуры.', 'Massage with Tamer, a certified therapist with over 14 years of experience. Personalised bodywork and device treatments.', 'تدليك مع تامر، أخصائي معتمد بخبرة تزيد عن 14 عاماً. عناية فردية بالجسم وجلسات بالأجهزة.'],
  ['Подбор формата', 'Find your format', 'اختر صيغتك'],
  ['Две минуты — и понятно', 'Two minutes to clarity', 'دقيقتان ووضوح'],
  ['Не знаете,', 'Not sure', 'لا تعرف'],
  ['что выбрать?', 'what to choose?', 'ماذا تختار؟'],
  ['Ответьте на два коротких вопроса — покажу формат, который подойдёт именно вашему телу. Без записи и обязательств.', 'Answer two short questions and I will suggest the format that suits your body. No booking, no obligation.', 'أجب عن سؤالين قصيرين وسأقترح الصيغة التي تناسب جسمك. دون حجز أو التزام.'],
  ['Вопрос 1 из 2', 'Question 1 of 2', 'السؤال 1 من 2'],
  ['Вопрос 2 из 2', 'Question 2 of 2', 'السؤال 2 من 2'],
  ['Готово', 'Done', 'تم'],
  ['Ваш формат', 'Your match', 'صيغتك المناسبة'],
  ['Что беспокоит?', 'What bothers you?', 'ما الذي يزعجك؟'],
  ['Зона беспокойства', 'Area of concern', 'منطقة الانزعاج'],
  ['Шея и плечи', 'Neck and shoulders', 'الرقبة والكتفان'],
  ['Зажимы, тяжесть, «каменные» плечи', 'Tension, heaviness, rock-hard shoulders', 'شدّ وثقل وكتفان متيبستان'],
  ['Спина', 'Back', 'الظهر'],
  ['Напряжение в пояснице, скованность', 'Lower-back tension and stiffness', 'توتر في أسفل الظهر وتيبس'],
  ['Ноги', 'Legs', 'الساقان'],
  ['Тяжесть, отёчность, усталость после дня на ногах', 'Heaviness and swelling after a long day on your feet', 'ثقل وتورّم وإجهاد بعد يوم طويل على القدمين'],
  ['Общая усталость', 'General fatigue', 'إجهاد عام'],
  ['Всё тело просит паузы и восстановления', 'Your whole body is asking for rest and recovery', 'جسمك كله يطلب الراحة والتعافي'],
  ['Какой формат ближе?', 'Which format suits you?', 'أي صيغة تناسبك؟'],
  ['Формат сеанса', 'Session format', 'صيغة الجلسة'],
  ['Только массаж', 'Massage only', 'تدليك فقط'],
  ['Ручная работа, без аппаратов', 'Hands-on work, no devices', 'عمل يدوي دون أجهزة'],
  ['Массаж + аппарат', 'Massage + device', 'تدليك + جهاز'],
  ['Руки и технологии для выбранной зоны', 'Hands and technology for your chosen area', 'يدان وتقنيات للمنطقة المختارة'],
  ['Максимальный комплекс', 'Full programme', 'برنامج متكامل'],
  ['Всё лучшее в одном сеансе', 'The best of everything in one session', 'أفضل ما لدينا في جلسة واحدة'],
  ['Назад', 'Back', 'رجوع'],
  ['Записаться в Telegram', 'Book on Telegram', 'احجز عبر تيليجرام'],
  ['Заполнить заявку', 'Fill in the request', 'املأ نموذج الطلب'],
  ['Пройти заново', 'Start over', 'ابدأ من جديد'],
  ['Шея и плечи любят постепенность: сначала мягко снимаем поверхностное напряжение, затем работаем глубже — без резких движений.', 'Neck and shoulders respond best to a gradual approach: first we ease the surface tension, then work deeper without sudden movements.', 'الرقبة والكتفان تحتاجان إلى التدرّج: نبدأ بتخفيف التوتر السطحي بلطف، ثم نعمل بعمق أكبر دون حركات مفاجئة.'],
  ['Спине нужен полный сеанс: прогреваем мышцы, прорабатываем вдоль позвоночника и закрепляем результат спокойным дыханием.', 'Your back needs a full session: we warm the muscles, work along the spine and settle the result with calm breathing.', 'الظهر يحتاج إلى جلسة كاملة: ندفّئ العضلات، ونعمل على طول العمود الفقري، ونثبّت النتيجة بتنفّس هادئ.'],
  ['Ногам помогает сочетание ручной проработки и аппаратной стимуляции — уходит тяжесть, возвращается лёгкость шага.', 'Legs benefit from hands-on work combined with device stimulation: heaviness fades and your step feels light again.', 'تستفيد الساقان من الجمع بين العمل اليدوي والتحفيز بالأجهزة: يزول الثقل وتعود خفة الخطوة.'],
  ['Когда устало всё тело, важнее не сила, а ритм: спокойный сеанс помогает нервной системе переключиться и выдохнуть.', 'When your whole body is tired, rhythm matters more than force: a calm session helps the nervous system switch off and exhale.', 'عندما يكون الجسم كله متعباً، يكون الإيقاع أهم من القوة: جلسة هادئة تساعد الجهاز العصبي على الاسترخاء والتنفّس.'],
  ['Вопросы и ответы', 'Questions & answers', 'الأسئلة والأجوبة'],
  ['Перед первым визитом', 'Before your first visit', 'قبل زيارتك الأولى'],
  ['Спокойно', 'Calm', 'بهدوء'],
  ['и без сюрпризов.', 'and no surprises.', 'ودون مفاجآت.'],
  ['Коротко о том, как всё устроено: что будет на первом сеансе, что взять с собой и когда лучше подождать.', 'A short guide to how it all works: what happens at your first session, what to bring and when it is better to wait.', 'دليل موجز لما يحدث: ماذا ينتظرك في الجلسة الأولى، وماذا تأخذ معك، ومتى يُفضّل الانتظار.'],
  ['Как проходит первый визит?', 'How does the first visit work?', 'كيف تتم زيارتك الأولى؟'],
  ['Мы начинаем с короткого разговора: что беспокоит, как давно и чего вы ждёте от сеанса. Затем Тамер подбирает формат и работает в комфортном для вас темпе. После сеанса — несколько минут на отдых и понятные рекомендации.', 'We start with a short conversation: what is bothering you, how long it has been going on and what you hope to get from the session. Then Tamer chooses the right format and works at a pace that feels comfortable for you. Afterwards, you get a few minutes to rest and clear aftercare advice.', 'نبدأ بحوار قصير: ما الذي يزعجك، ومنذ متى، وما تتوقعه من الجلسة. بعد ذلك يختار تامر الصيغة المناسبة ويعمل بالإيقاع الذي يريحك. وبعد الجلسة تحصل على بضع دقائق للراحة وإرشادات واضحة.'],
  ['Что взять с собой?', 'What should I bring?', 'ماذا تأخذ معك؟'],
  ['Ничего особенного не нужно. Достаточно удобной одежды, которую не жалко, и хорошего настроения. Полотенца, масла и всё необходимое для сеанса уже есть. Если у вас есть свежие обследования или заключения врача — возьмите их, это поможет точнее подобрать работу.', 'Nothing special. Comfortable clothes you do not mind and a good mood are enough. Towels, oils and everything needed for the session are already here. If you have recent tests or a doctor’s report, bring them along — they help us choose the right approach more precisely.', 'لا تحتاج إلى شيء خاص. يكفي أن ترتدي ملابس مريحة لا تمانع في استخدامها، وأن تأتي بروح معنوية جيدة. المناشف والزيوت وكل ما تحتاجه الجلسة متوفر لدينا. وإذا كانت لديك فحوصات أو تقارير طبية حديثة، فأحضرها معك؛ ستساعد على اختيار العمل المناسب بدقة أكبر.'],
  ['Есть ли противопоказания?', 'Are there any contraindications?', 'هل هناك موانع للجلسة؟'],
  ['Да, как у любого массажа. Мы не проводим сеанс при высокой температуре, острых воспалениях, открытых ранах, кровотечениях, онкологии в активной фазе и некоторых заболеваниях кожи. Если есть хронические диагнозы или вы недавно перенесли операцию — обязательно скажите об этом до записи. Тамер честно скажет, если сеанс лучше отложить или сначала обратиться к врачу.', 'Yes, as with any massage. We do not hold a session during a high fever, acute inflammation, open wounds, bleeding, active cancer or certain skin conditions. If you have chronic diagnoses or have recently had surgery, please tell us before booking. Tamer will be honest if it is better to postpone the session or see a doctor first.', 'نعم، كما هو الحال مع أي تدليك. لا نُجري الجلسة في حال ارتفاع الحرارة، أو الالتهابات الحادة، أو الجروح المفتوحة، أو النزيف، أو الأورام في مرحلتها النشطة، أو بعض أمراض الجلد. إذا كانت لديك تشخيصات مزمنة أو أجريت عملية جراحية حديثاً، فأخبرنا بذلك قبل الحجز. سيخبرك تامر بصراحة إذا كان من الأفضل تأجيل الجلسة أو مراجعة الطبيب أولاً.'],
  ['Сколько нужно сеансов?', 'How many sessions do I need?', 'كم جلسة تحتاج؟'],
  ['Зависит от запроса. Иногда достаточно одного сеанса, чтобы снять напряжение после долгой недели. Для устойчивого результата при хроническом напряжении или боли обычно нужен курс из 3–5 сеансов с интервалом 5–7 дней. Точнее скажем после первого визита — без навязывания курса.', 'It depends on your needs. Sometimes one session is enough to release the tension of a long week. For a lasting result with chronic tension or pain, a course of 3–5 sessions every 5–7 days is usually recommended. We will be more precise after your first visit — with no pressure to book a course.', 'يعتمد ذلك على احتياجك. أحياناً تكفي جلسة واحدة لتخفيف التوتر بعد أسبوع طويل. وللحصول على نتيجة مستدامة مع التوتر المزمن أو الألم، تحتاج عادةً إلى دورة من 3–5 جلسات بفاصل 5–7 أيام. سنحدد ذلك بدقة أكبر بعد الزيارة الأولى، دون فرض دورة كاملة.'],
  ['Важно', 'Important', 'مهم'],
  ['Когда лучше отложить сеанс', 'When to postpone your session', 'متى يُفضّل تأجيل الجلسة'],
  ['Высокая температура или острое воспаление', 'A high fever or acute inflammation', 'ارتفاع الحرارة أو التهاب حاد'],
  ['Открытые раны, свежие травмы, кровотечения', 'Open wounds, recent injuries or bleeding', 'جروح مفتوحة أو إصابات حديثة أو نزيف'],
  ['Онкология в активной фазе', 'Active cancer', 'الأورام في مرحلتها النشطة'],
  ['Тромбоз и острые сосудистые состояния', 'Thrombosis and acute vascular conditions', 'الجلطات والحالات الوعائية الحادة'],
  ['Грибковые и гнойничковые заболевания кожи', 'Fungal or purulent skin conditions', 'الأمراض الفطرية والتقيحية للجلد'],
  ['Беременность — только после согласования с врачом', 'Pregnancy — only after consulting your doctor', 'الحمل — فقط بعد استشارة الطبيب'],
  ['Это не медицинская консультация. При сомнениях сначала обратитесь к своему врачу — а Тамер подскажет, когда можно вернуться к массажу.', 'This is not medical advice. If you are unsure, see your doctor first — Tamer will tell you when you can return to massage.', 'هذه ليست استشارة طبية. عند الشك، راجع طبيبك أولاً، وسيخبرك تامر متى يمكنك العودة إلى التدليك.'],
  ['Задать вопрос в Telegram', 'Ask a question on Telegram', 'اطرح سؤالاً عبر تيليجرام'],
  ['Как воспользоваться сертификатом?', 'How do I use the certificate?', 'كيف أستخدم شهادة الهدية؟'],
  ['Выберите подходящий сеанс, напишите Тамеру в Telegram или позвоните — он подскажет свободное время. Перед визитом покажите сертификат с телефона или в распечатанном виде. Сертификат действует 3 месяца с даты оформления.', 'Choose the session you would like, message Tamer on Telegram or call — he will suggest a free time. Before your visit, show the certificate on your phone or printed. The certificate is valid for 3 months from the date it was issued.', 'اختر الجلسة التي تريدها، وراسل تامر عبر تيليجرام أو اتصل به — وسيقترح لك وقتاً متاحاً. قبل الزيارة، أظهر الشهادة من هاتفك أو مطبوعة. الشهادة صالحة لمدة 3 أشهر من تاريخ إصدارها.'],
  ['Что если нужно перенести или отменить запись?', 'What if I need to reschedule or cancel?', 'ماذا لو احتجت إلى تأجيل الموعد أو إلغائه؟'],
  ['Просто напишите или позвоните минимум за 24 часа до сеанса — перенесём на удобное время без вопросов. Если отменить нужно в день визита, предупредите как можно раньше: это поможет сохранить окно для другого клиента.', 'Just message or call at least 24 hours before your session and we will move it to a convenient time, no questions asked. If you need to cancel on the day of your visit, let us know as early as possible so the slot can be offered to someone else.', 'فقط راسلنا أو اتصل بنا قبل 24 ساعة على الأقل من الجلسة، وسننقلها إلى وقت يناسبك دون أي أسئلة. إذا احتجت إلى الإلغاء في يوم الزيارة، فأخبرنا في أقرب وقت ممكن حتى نتيح الموعد لشخص آخر.'],
  ['Безопасность', 'Safety', 'السلامة'],
  ['Перед записью', 'Before booking', 'قبل الحجز'],
  ['Массаж помогает,', 'Massage helps', 'التدليك يساعد'],
  ['когда он уместен.', 'when it is right for you.', 'عندما يكون مناسباً لك.'],
  ['Отметьте пункты, которые относятся к вам. Это не диагностика — короткая проверка, чтобы сеанс был безопасным и полезным.', 'Tick the points that apply to you. This is not a diagnosis — just a short check to keep your session safe and helpful.', 'حدد البنود التي تنطبق عليك. هذا ليس تشخيصاً، بل مراجعة قصيرة لتبقى الجلسة آمنة ومفيدة.'],
  ['Есть ли что-то из этого?', 'Does any of this apply to you?', 'هل ينطبق عليك أي من هذه؟'],
  ['Недавняя операция или перелом', 'Recent surgery or a fracture', 'عملية جراحية حديثة أو كسر'],
  ['Сбросить выбор', 'Clear selection', 'مسح الاختيار'],
  ['Отмечено: 0 из 7', 'Selected: 0 of 7', 'المحدد: 0 من 7'],
  ['Проверка пройдена', 'Check complete', 'تمت المراجعة'],
  ['Явных противопоказаний нет', 'No obvious contraindications', 'لا توجد موانع واضحة'],
  ['Если ни один пункт не относится к вам, можно выбирать время. Если сомневаетесь — напишите Тамеру, он подскажет.', 'If none of these apply to you, you can pick a time. If you are unsure, message Tamer and he will advise.', 'إذا لم ينطبق عليك أي بند، يمكنك اختيار الوقت. وإذا كنت متردداً، راسل تامر وسينصحك.'],
  ['Спросить в Telegram', 'Ask on Telegram', 'اسأل عبر تيليجرام'],
];

const translations = new Map(translationRows.map((row) => [row[0], row]));
let currentLanguage = 'ru';
function translate(source) {
  return translations.get(source)?.[{ ru: 0, en: 1, ar: 2 }[currentLanguage]] ?? source;
}

// Keep the original text nodes so switching languages never replaces links or markup.
const translatedNodes = [];
const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
while (walker.nextNode()) {
  const node = walker.currentNode;
  if (node.parentElement.closest('script, style, #language-select option')) continue;
  if (translations.has(node.textContent.trim())) {
    translatedNodes.push({ node, source: node.textContent.trim(), original: node.textContent });
  }
}
const translatedAttributes = [];
document.querySelectorAll('[aria-label], img[alt], meta[name="description"], input[placeholder], textarea[placeholder]').forEach((element) => {
  ['aria-label', 'alt', 'content', 'placeholder'].forEach((attribute) => {
    if (element.hasAttribute(attribute)) translatedAttributes.push({ element, attribute, source: element.getAttribute(attribute) });
  });
});
const originalTitle = document.title;
const languageSelect = document.querySelector('#language-select');
const languagePicker = document.querySelector('.language-picker');
const languageOptions = document.querySelector('#language-options');
const languageButtons = [...languageOptions.querySelectorAll('[data-language]')];

function closeLanguagePicker() {
  languageOptions.hidden = true;
  languageSelect.setAttribute('aria-expanded', 'false');
}

function updateMenuLabel() {
  const button = document.querySelector('.menu-toggle');
  button.setAttribute('aria-label', translate(button.getAttribute('aria-expanded') === 'true' ? 'Закрыть меню' : 'Открыть меню'));
}

function setLanguage(language) {
  currentLanguage = ['ru', 'en', 'ar'].includes(language) ? language : 'ru';
  document.documentElement.lang = currentLanguage;
  document.documentElement.dir = currentLanguage === 'ar' ? 'rtl' : 'ltr';
  translatedNodes.forEach(({ node, source, original }) => {
    node.textContent = original.replace(source, () => translate(source));
  });
  translatedAttributes.forEach(({ element, attribute, source }) => element.setAttribute(attribute, translate(source)));
  document.title = translate(originalTitle);
  const canonical = document.getElementById('canonical');
  if (canonical) {
    const canonicalUrl = new URL('https://tamelmawardy.github.io/TamerMassage/');
    if (currentLanguage !== 'ru') canonicalUrl.searchParams.set('lang', currentLanguage);
    canonical.href = canonicalUrl.href;
  }
  const selectedLanguage = languageButtons.find((button) => button.dataset.language === currentLanguage);
  languageSelect.querySelector('.language-flag').src = selectedLanguage.querySelector('img').getAttribute('src');
  const languageName = languageSelect.querySelector('.language-name');
  languageName.textContent = selectedLanguage.querySelector('span').textContent;
  languageName.lang = currentLanguage;
  languageSelect.setAttribute('aria-label', translate('Язык сайта') + ': ' + languageName.textContent);
  languageButtons.forEach((button) => button.setAttribute('aria-pressed', String(button === selectedLanguage)));
  updateMenuLabel();
  window.updateServiceLinks?.();
  window.refreshQuiz?.();
  window.refreshGiftForm?.();
  window.refreshGiftStatus?.();
  window.refreshBookingForm?.();
  window.refreshSafety?.();
  window.fixPriceSpacing?.();
  try { localStorage.setItem('tamer-language', currentLanguage); } catch { /* Storage may be disabled. */ }
  try {
    const url = new URL(location.href);
    if (currentLanguage === 'ru') url.searchParams.delete('lang');
    else url.searchParams.set('lang', currentLanguage);
    history.replaceState(null, '', url);
  } catch { /* History may be unavailable. */ }
}

languageSelect.addEventListener('click', () => {
  const open = languageOptions.hidden;
  languageOptions.hidden = !open;
  languageSelect.setAttribute('aria-expanded', String(open));
});
languageButtons.forEach((button) => button.addEventListener('click', () => {
  setLanguage(button.dataset.language);
  closeLanguagePicker();
  languageSelect.focus();
}));
languagePicker.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeLanguagePicker();
    languageSelect.focus();
  }
  if (['ArrowDown', 'ArrowUp'].includes(event.key)) {
    event.preventDefault();
    languageOptions.hidden = false;
    languageSelect.setAttribute('aria-expanded', 'true');
    const index = languageButtons.indexOf(document.activeElement);
    const next = index < 0 ? languageButtons.findIndex((button) => button.dataset.language === currentLanguage) : (index + (event.key === 'ArrowDown' ? 1 : -1) + languageButtons.length) % languageButtons.length;
    languageButtons[next].focus();
  }
});
document.addEventListener('click', (event) => {
  if (!languagePicker.contains(event.target)) closeLanguagePicker();
});
languagePicker.addEventListener('focusout', (event) => {
  if (!languagePicker.contains(event.relatedTarget)) closeLanguagePicker();
});
let savedLanguage = 'ru';
try { savedLanguage = localStorage.getItem('tamer-language') || 'ru'; } catch { /* Russian remains the default. */ }
try {
  const requested = new URLSearchParams(location.search).get('lang');
  if (['ru', 'en', 'ar'].includes(requested)) savedLanguage = requested;
} catch { /* Keep the saved language. */ }
setLanguage(savedLanguage);
