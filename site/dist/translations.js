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
  ['Более 12 лет я помогаю людям справляться с болью и мышечным напряжением. Основам профессии я учился у немецкого профессора в Хургаде, а квалификацию подтвердил сертификатом Американского университета в Каире.', 'For over 12 years, I have helped people manage pain and muscle tension. I learned the foundations of my practice from a German professor in Hurghada and earned a certificate from the American University in Cairo.', 'منذ أكثر من 12 عاماً أساعد الناس على التعامل مع الألم والتوتر العضلي. تعلمت أساسيات المهنة على يد أستاذ ألماني في الغردقة، وحصلت على شهادة من الجامعة الأمريكية بالقاهرة.'],
  ['В работе использую массажные и мануальные техники. После сеанса даю понятные рекомендации: какие упражнения добавить в повседневную жизнь и как поддержать результат.', 'I use massage and manual techniques. After your session, I offer clear advice on exercises to include in everyday life and ways to maintain the results.', 'أستخدم تقنيات التدليك والعلاج اليدوي. وبعد الجلسة أقدم إرشادات واضحة حول التمارين التي يمكنك إضافتها إلى حياتك اليومية وكيفية الحفاظ على النتيجة.'],
  ['«Эффект массажа — естественная восстанавливающая сила организма, сила жизни»', '“The effect of massage is the body’s natural restorative power, the force of life.”', '«أثر التدليك هو قوة الجسم الطبيعية على التعافي، قوة الحياة»'],
  ['Гиппократ', 'Hippocrates', 'أبقراط'],
  ['Подходящий формат', 'The right approach', 'العناية المناسبة'],
  ['для вашего тела', 'for your body', 'لجسمك'],
  ['Начинаем не с готовой схемы, а с разговора: что беспокоит, где чувствуется напряжение и какого результата вы ждёте.', 'We begin with a conversation about what is bothering you, where you feel tension and what you hope to achieve.', 'نبدأ بحوار حول ما يزعجك، وأماكن التوتر، والنتيجة التي تتطلع إليها.'],
  ['Массаж', 'Massage', 'التدليك'],
  ['Аппаратные процедуры', 'Device treatments', 'جلسات بالأجهزة'],
  ['Комплексы', 'Combined sessions', 'جلسات متكاملة'],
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
  ['Эндосфера — лицо', 'Endospheres — face', 'إندوسفير — الوجه'],
  ['Виброкомпрессионная процедура для тонуса, микроциркуляции и ухода за кожей.', 'A compressive microvibration treatment for skin tone, microcirculation and skincare.', 'جلسة بالاهتزاز والضغط للعناية بالبشرة ودعم مرونتها والدورة الدموية الدقيقة.'],
  ['Эндосфера — тело', 'Endospheres — body', 'إندوسفير — الجسم'],
  ['Работа с мышечной усталостью, тонусом и контурами тела.', 'Focused care for muscle fatigue, tone and body contours.', 'عناية بإجهاد العضلات وتماسكها وشكل الجسم.'],
  ['HI-FEM — живот', 'HI-FEM — abdomen', 'HI-FEM — البطن'],
  ['Высокоинтенсивная электромагнитная стимуляция для тонуса мышц.', 'High-intensity electromagnetic stimulation for muscle tone.', 'تحفيز كهرومغناطيسي عالي الكثافة لدعم تماسك العضلات.'],
  ['HI-FEM — ягодицы / руки', 'HI-FEM — glutes / arms', 'HI-FEM — الأرداف / الذراعان'],
  ['Локальная стимуляция выбранной зоны.', 'Targeted stimulation of your chosen area.', 'تحفيز موضعي للمنطقة المختارة.'],
  ['от 1 800 ₽', 'from 1 800 ₽', 'ابتداءً من 1 800 ₽'],
  ['от 3 500 ₽', 'from 3 500 ₽', 'ابتداءً من 3 500 ₽'],
  ['Лечебный + EMS + HI-FEM + RF', 'Therapeutic + EMS + HI-FEM + RF', 'تدليك علاجي + EMS + HI-FEM + RF'],
  ['Массаж и аппаратная работа с одной выбранной зоной.', 'Massage and device treatment for one chosen area.', 'تدليك وجلسة بالأجهزة لمنطقة واحدة مختارة.'],
  ['Лечебный + эндосфера', 'Therapeutic + Endospheres', 'تدليك علاجي + إندوسفير'],
  ['Ручная и аппаратная работа в одном полноценном сеансе.', 'Hands-on and device treatments in one full session.', 'عناية يدوية وبالأجهزة في جلسة واحدة متكاملة.'],
  ['Живот + эндосфера лица', 'Abdomen + facial Endospheres', 'البطن + إندوسفير للوجه'],
  ['EMS, HI-FEM и RF для тела плюс аппаратный уход для лица.', 'EMS, HI-FEM and RF for the body, plus a facial device treatment.', 'EMS وHI-FEM وRF للجسم، بالإضافة إلى عناية للوجه بالأجهزة.'],
  ['Комплекс на тело и лицо', 'Body and face combination', 'جلسة متكاملة للجسم والوجه'],
  ['Выбранная зона тела и расширенная процедура эндосферы.', 'Your chosen body area and an extended Endospheres treatment.', 'عناية بمنطقة مختارة من الجسم وجلسة إندوسفير موسعة.'],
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
  ['Технологии', 'Technology', 'التقنيات'],
  ['Когда ручной работы недостаточно', 'When hands-on care needs support', 'عندما تحتاج العناية اليدوية إلى دعم'],
  ['дополняют массаж.', 'complement massage.', 'تكمّل التدليك.'],
  ['EMS, HI-FEM, RF и эндосфера помогают сфокусироваться на выбранной зоне, поддержать тонус мышц и дополнить программу работы с телом.', 'EMS, HI-FEM, RF and Endospheres help focus on a chosen area, support muscle tone and complement your bodywork programme.', 'تساعد تقنيات EMS وHI-FEM وRF وإندوسفير على التركيز على منطقة مختارة ودعم تماسك العضلات واستكمال برنامج العناية بالجسم.'],
  ['Для тех, кто дочитал до конца', 'For those who stayed to the end', 'لمن تابع القراءة حتى النهاية'],
  ['Знакомьтесь,', 'Meet', 'تعرّفوا على'],
  ['это Рой.', 'Roy.', 'روي.'],
  ['Рой — мой верный друг и спутник на прогулках. Он помогает мне отдохнуть и восстановить силы после рабочего дня. Обычно во время сеанса Рой находится рядом. Если вам будет комфортнее без него, на время массажа он побудет в другом месте.', 'Roy is my loyal friend and walking companion. He helps me unwind and recharge after a day’s work. Roy is usually nearby during sessions. If you would feel more comfortable without him, he will stay elsewhere during your massage.', 'روي صديقي الوفي ورفيقي في المشي. يساعدني على الاسترخاء واستعادة نشاطي بعد يوم العمل. عادةً ما يكون روي قريباً أثناء الجلسة. إذا كنت تشعر براحة أكبر من دونه، فسيبقى في مكان آخر أثناء التدليك.'],
  ['Запись и консультация', 'Booking & consultation', 'الحجز والاستشارة'],
  ['Давайте начнём', 'Let’s start', 'لنبدأ'],
  ['с вашего запроса.', 'with your needs.', 'باحتياجاتك.'],
  ['Позвоните Тамеру: расскажите, что беспокоит, и он поможет выбрать подходящий формат и время.', 'Call Tamer: tell him what is bothering you and he will help you choose the right format and time.', 'اتصل بتامر: أخبره بما يزعجك وسيساعدك في اختيار الصيغة والوقت المناسبين.'],
  ['Как записаться', 'How to book', 'كيفية الحجز'],
  ['Адрес', 'Address', 'العنوان'],
  ['Приморский район.', 'Primorsky district.', 'حي بريمورسكي.'],
  ['Комендантский проспект', 'Komendantsky Prospekt', 'شارع كومندانتسكي'],
  ['Позвоните, чтобы записаться.', 'Call to book your session.', 'اتصل للحجز.'],
  ['Фрагмент сеанса', 'A moment from a session', 'لحظة من الجلسة'],
  ['RF-процедура на бедре', 'RF treatment on the thigh', 'جلسة RF على الفخذ'],
  ['HI-FEM-процедура на животе', 'HI-FEM treatment on the abdomen', 'جلسة HI-FEM على البطن'],
  ['Эндосфера для лица', 'Endosphere treatment for the face', 'جلسة إندوسفير للوجه'],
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
  ['Отзыв клиента', 'Client review', 'رأي عميل'],
  ['Закрыть отзыв', 'Close review', 'إغلاق الرأي'],
  ['Сертификат', 'Gift certificate', 'شهادة هدية'],
  ['Подарочный сертификат', 'Gift certificate', 'شهادة هدية'],
  ['Подарите не вещь,', 'Give an experience,', 'أهدِ تجربة،'],
  ['а хорошее самочувствие.', 'not an object.', 'لا شيئاً مادياً.'],
  ['Сертификат Тамера — это конкретная забота: время тишины, тёплые руки и тело, которое наконец выдохнуло. Действует 6 месяцев, оформляется за пару минут в Telegram.', 'A Tamer certificate is care you can hand over: quiet time, warm hands and a body that finally exhales. Valid for 6 months, arranged in a couple of minutes on Telegram.', 'شهادة تامر هي عناية تُهديها: وقت من الهدوء، ويدان دافئتان، وجسم يستريح أخيراً. صالحة لمدة 6 أشهر، وتُطلب خلال دقائق عبر تيليجرام.'],
  ['Один сеанс', 'One session', 'جلسة واحدة'],
  ['Лечебный массаж, 90 минут', 'Therapeutic massage, 90 minutes', 'تدليك علاجي، 90 دقيقة'],
  ['Комплекс', 'Combined session', 'جلسة متكاملة'],
  ['Массаж и аппаратная процедура, 90 минут', 'Massage and a device treatment, 90 minutes', 'تدليك وجلسة بالأجهزة، 90 دقيقة'],
  ['Два сеанса', 'Two sessions', 'جلستان'],
  ['Два лечебных сеанса, 90 минут каждый', 'Two therapeutic sessions, 90 minutes each', 'جلستان علاجيتان، 90 دقيقة لكل منهما'],
  ['Выбрать', 'Choose', 'اختر'],
  ['Действует 6 месяцев · оформляется в Telegram', 'Valid for 6 months · arranged in Telegram', 'صالحة لمدة 6 أشهر · تُطلب عبر تيليجرام'],
  ['лет заботы', 'years of care', 'عاماً من العناية'],
  ['Скачайте готовый сертификат', 'Download a ready certificate', 'حمّل شهادة جاهزة'],
  ['Подарок за пару минут', 'A gift in a couple of minutes', 'هدية خلال دقائق'],
  ['Впишите имена — и отправьте картинку тому, кого хотите порадовать.', 'Add the names and send the image to the person you want to treat.', 'أضف الأسماء وأرسل الصورة إلى من تريد إسعاده.'],
  ['Выберите сеанс и количество, впишите имена — и отправьте картинку тому, кого хотите порадовать.', 'Choose a session and how many, add the names and send the image to the person you want to treat.', 'اختر الجلسة وعددها، وأضف الأسماء، ثم أرسل الصورة إلى من تريد إسعاده.'],
  ['Выберите сеанс, количество и дату, впишите имена — и отправьте картинку тому, кого хотите порадовать.', 'Choose a session, how many and the date, add the names and send the image to the person you want to treat.', 'اختر الجلسة وعددها والتاريخ، وأضف الأسماء، ثم أرسل الصورة إلى من تريد إسعاده.'],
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
  ['На телефоне нажмите на картинку и удерживайте — затем «Сохранить изображение».', 'On a phone, press and hold the image, then choose “Save image”.', 'على الهاتف، اضغط على الصورة مع الاستمرار ثم اختر «حفظ الصورة».'],
  ['На сеанс массажа', 'For a massage session', 'لجلسة تدليك'],
  ['Действует 6 месяцев', 'Valid for 6 months', 'صالحة لمدة 6 أشهر'],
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
  ['Массаж у Тамера — сертифицированного мастера с опытом более 12 лет. Индивидуальная работа с телом и аппаратные процедуры.', 'Massage with Tamer, a certified therapist with over 12 years of experience. Personalised bodywork and device treatments.', 'تدليك مع تامر، أخصائي معتمد بخبرة تزيد عن 12 عاماً. عناية فردية بالجسم وجلسات بالأجهزة.'],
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
  ['Пройти заново', 'Start over', 'ابدأ من جديد'],
  ['Шея и плечи любят постепенность: сначала мягко снимаем поверхностное напряжение, затем работаем глубже — без резких движений.', 'Neck and shoulders respond best to a gradual approach: first we ease the surface tension, then work deeper without sudden movements.', 'الرقبة والكتفان تحتاجان إلى التدرّج: نبدأ بتخفيف التوتر السطحي بلطف، ثم نعمل بعمق أكبر دون حركات مفاجئة.'],
  ['Спине нужен полный сеанс: прогреваем мышцы, прорабатываем вдоль позвоночника и закрепляем результат спокойным дыханием.', 'Your back needs a full session: we warm the muscles, work along the spine and settle the result with calm breathing.', 'الظهر يحتاج إلى جلسة كاملة: ندفّئ العضلات، ونعمل على طول العمود الفقري، ونثبّت النتيجة بتنفّس هادئ.'],
  ['Ногам помогает сочетание ручной проработки и аппаратной стимуляции — уходит тяжесть, возвращается лёгкость шага.', 'Legs benefit from hands-on work combined with device stimulation: heaviness fades and your step feels light again.', 'تستفيد الساقان من الجمع بين العمل اليدوي والتحفيز بالأجهزة: يزول الثقل وتعود خفة الخطوة.'],
  ['Когда устало всё тело, важнее не сила, а ритм: спокойный сеанс помогает нервной системе переключиться и выдохнуть.', 'When your whole body is tired, rhythm matters more than force: a calm session helps the nervous system switch off and exhale.', 'عندما يكون الجسم كله متعباً، يكون الإيقاع أهم من القوة: جلسة هادئة تساعد الجهاز العصبي على الاسترخاء والتنفّس.'],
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
document.querySelectorAll('[aria-label], img[alt], meta[name="description"], input[placeholder]').forEach((element) => {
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
